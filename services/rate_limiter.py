from collections import deque
from dataclasses import dataclass
import threading
import time
from fastapi import HTTPException, Request, Response, status

from config import RATE_LIMIT_REQUESTS, RATE_LIMIT_WINDOW_SECONDS


@dataclass
class RateLimitStatus:
    allowed: bool
    limit: int
    remaining: int
    retry_after_seconds: int


class InMemoryRateLimiter:
    """Thread-safe sliding-window per-IP rate limiter for AI endpoints."""

    def __init__(
        self,
        max_requests: int = RATE_LIMIT_REQUESTS,
        window_seconds: int = RATE_LIMIT_WINDOW_SECONDS,
    ) -> None:
        self.max_requests = max_requests
        self.window_seconds = window_seconds
        self._hits: dict[str, deque[float]] = {}
        self._lock = threading.Lock()

    def _prune_stale_ips(self, now: float) -> None:
        cutoff = now - self.window_seconds
        empty_keys = []
        for ip, timestamps in self._hits.items():
            while timestamps and timestamps[0] <= cutoff:
                timestamps.popleft()
            if not timestamps:
                empty_keys.append(ip)
        for ip in empty_keys:
            del self._hits[ip]

    def check(self, client_ip: str) -> RateLimitStatus:
        now = time.monotonic()
        cutoff = now - self.window_seconds

        with self._lock:
            if len(self._hits) > 1000:
                self._prune_stale_ips(now)

            timestamps = self._hits.get(client_ip)
            if timestamps is None:
                timestamps = deque()
                self._hits[client_ip] = timestamps

            while timestamps and timestamps[0] <= cutoff:
                timestamps.popleft()

            if len(timestamps) >= self.max_requests:
                oldest = timestamps[0]
                retry_after = max(1, int((oldest + self.window_seconds) - now) + 1)
                return RateLimitStatus(
                    allowed=False,
                    limit=self.max_requests,
                    remaining=0,
                    retry_after_seconds=retry_after,
                )

            timestamps.append(now)
            remaining = max(0, self.max_requests - len(timestamps))
            return RateLimitStatus(
                allowed=True,
                limit=self.max_requests,
                remaining=remaining,
                retry_after_seconds=0,
            )


ai_rate_limiter = InMemoryRateLimiter(
    max_requests=RATE_LIMIT_REQUESTS,
    window_seconds=RATE_LIMIT_WINDOW_SECONDS,
)


def extract_client_ip(request: Request) -> str:
    """Extract real client IP safely behind Cloud Run / Render proxies."""
    forwarded_for = request.headers.get("x-forwarded-for", "").strip()
    if forwarded_for:
        first_ip = forwarded_for.split(",")[0].strip()
        if first_ip:
            return first_ip

    real_ip = request.headers.get("x-real-ip", "").strip()
    if real_ip:
        return real_ip

    if request.client and request.client.host:
        return request.client.host

    return "unknown"


async def enforce_ai_rate_limit(request: Request, response: Response) -> None:
    """FastAPI dependency enforcing 15 requests/minute per IP on AI routes."""
    client_ip = extract_client_ip(request)
    status_info = ai_rate_limiter.check(client_ip)

    response.headers["X-RateLimit-Limit"] = str(status_info.limit)
    response.headers["X-RateLimit-Remaining"] = str(status_info.remaining)

    if not status_info.allowed:
        raise HTTPException(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            detail=(
                f"Rate limit exceeded: maximum {status_info.limit} AI requests per minute per IP. "
                f"Please retry in {status_info.retry_after_seconds} seconds."
            ),
            headers={
                "Retry-After": str(status_info.retry_after_seconds),
                "X-RateLimit-Limit": str(status_info.limit),
                "X-RateLimit-Remaining": "0",
            },
        )
