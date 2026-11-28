<#
.SYNOPSIS
    Local startup script for KrishiRakshak on Windows.
.DESCRIPTION
    Creates/activates .venv using Python 3.11+, installs requirements,
    loads optional .env file, and starts FastAPI via Uvicorn on 0.0.0.0:$PORT.
#>
param(
    [int]$Port = $(if ($env:PORT) { [int]$env:PORT } else { 8080 }),
    [switch]$SkipInstall,
    [switch]$NoReload
)

$ErrorActionPreference = "Stop"
Set-Location -Path $PSScriptRoot

function Find-Python311Plus {
    $candidates = @()

    $pyCmd = Get-Command py -ErrorAction SilentlyContinue
    if ($pyCmd) {
        foreach ($ver in @("-3.13", "-3.12", "-3.11", "-3")) {
            try {
                $exe = & py $ver -c "import sys; print(sys.executable if sys.version_info >= (3, 11) else '')" 2>$null
                if ($exe -and (Test-Path $exe)) { return $exe.Trim() }
            } catch {}
        }
    }

    foreach ($cmdName in @("python", "python3")) {
        $cmds = Get-Command $cmdName -All -ErrorAction SilentlyContinue
        foreach ($c in $cmds) {
            if ($c.Source -and ($c.Source -notlike "*\Microsoft\WindowsApps\*")) {
                $candidates += $c.Source
            }
        }
    }

    $commonPaths = @(
        "$env:USERPROFILE\anaconda3\envs\startup_env\python.exe",
        "$env:USERPROFILE\anaconda3\python.exe",
        "$env:USERPROFILE\miniconda3\python.exe",
        "$env:LOCALAPPDATA\Programs\Python\Python312\python.exe",
        "$env:LOCALAPPDATA\Programs\Python\Python311\python.exe",
        "$env:LOCALAPPDATA\Programs\Python\Python313\python.exe"
    )
    $candidates += $commonPaths

    foreach ($exe in $candidates) {
        if ($exe -and (Test-Path $exe)) {
            try {
                $ok = & $exe -c "import sys; print('OK' if sys.version_info >= (3, 11) else 'NO')" 2>$null
                if ($ok -and $ok.Trim() -eq "OK") {
                    return $exe
                }
            } catch {}
        }
    }
    return $null
}

# Load optional .env file if present
$envFile = Join-Path $PSScriptRoot ".env"
if (Test-Path $envFile) {
    Write-Host "[KrishiRakshak] Loading environment variables from .env..." -ForegroundColor Cyan
    Get-Content $envFile | ForEach-Object {
        $line = $_.Trim()
        if ($line -and -not $line.StartsWith("#") -and $line.Contains("=")) {
            $parts = $line.Split("=", 2)
            $key = $parts[0].Trim()
            $val = $parts[1].Trim().Trim('"').Trim("'")
            if ($key -and -not [Environment]::GetEnvironmentVariable($key)) {
                [Environment]::SetEnvironmentVariable($key, $val, "Process")
            }
        }
    }
}

$venvPython = Join-Path $PSScriptRoot ".venv\Scripts\python.exe"
if (-not (Test-Path $venvPython)) {
    $basePython = Find-Python311Plus
    if (-not $basePython) {
        Write-Error "Python 3.11+ was not found. Please install Python 3.11+ and try again."
        exit 1
    }
    Write-Host "[KrishiRakshak] Creating virtual environment using $basePython..." -ForegroundColor Cyan
    & $basePython -m venv .venv
}

if (-not $SkipInstall) {
    Write-Host "[KrishiRakshak] Ensuring dependencies from requirements.txt are installed..." -ForegroundColor Cyan
    & $venvPython -m pip install --disable-pip-version-check -r requirements.txt
}

$env:PORT = "$Port"
if (-not $env:GEMINI_MODEL) {
    $env:GEMINI_MODEL = "gemini-4-hydrogen"
}

if (-not $env:GEMINI_API_KEY) {
    Write-Warning "GEMINI_API_KEY is not set! The UI will display an API key warning banner until GEMINI_API_KEY is configured."
    Write-Host 'Set it with:  $env:GEMINI_API_KEY = "your-api-key-here"' -ForegroundColor Yellow
}

Write-Host ""
Write-Host "=====================================================" -ForegroundColor Green
Write-Host "  KrishiRakshak — Hyper-Local Crop & Mandi Advisor" -ForegroundColor Green
Write-Host "  Model : $env:GEMINI_MODEL" -ForegroundColor Green
Write-Host "  URL   : http://localhost:$Port" -ForegroundColor Green
Write-Host "  Health: http://localhost:$Port/health" -ForegroundColor Green
Write-Host "=====================================================" -ForegroundColor Green
Write-Host ""

$uvicornArgs = @("-m", "uvicorn", "main:app", "--host", "0.0.0.0", "--port", "$Port")
if (-not $NoReload) {
    $uvicornArgs += "--reload"
}

& $venvPython @uvicornArgs
