# =============================================================
# SmartDesk — Helpdesk & Approval System
# PowerShell Setup Script (Run in VS Code Terminal)
# =============================================================
# Usage:  powershell -ExecutionPolicy Bypass -File .\setup.ps1
# =============================================================

param(
    [switch]$SkipInstall   # Pass -SkipInstall if npm install already done
)

$ErrorActionPreference = "Stop"
$ProjectRoot = $PSScriptLocation  # folder where this script lives

Write-Host ""
Write-Host "=============================================" -ForegroundColor Cyan
Write-Host "   SmartDesk — Setup & Launch Script         " -ForegroundColor Cyan
Write-Host "=============================================" -ForegroundColor Cyan
Write-Host ""

# ---- 1. Check Node.js ----
Write-Host "[1/4] Checking Node.js..." -ForegroundColor Yellow
try {
    $nodeVer = node --version
    Write-Host "      ✓ Node.js $nodeVer detected" -ForegroundColor Green
}
catch {
    Write-Host "      ✕ Node.js not found!" -ForegroundColor Red
    Write-Host "      → Download and install from: https://nodejs.org" -ForegroundColor White
    Write-Host "      → Restart PowerShell after installation." -ForegroundColor White
    exit 1
}

# ---- 2. Check npm ----
Write-Host "[2/4] Checking npm..." -ForegroundColor Yellow
try {
    $npmVer = npm --version
    Write-Host "      ✓ npm $npmVer detected" -ForegroundColor Green
}
catch {
    Write-Host "      ✕ npm not found. Please reinstall Node.js." -ForegroundColor Red
    exit 1
}

# ---- 3. Install dependencies ----
if (-not $SkipInstall) {
    Write-Host "[3/4] Installing dependencies..." -ForegroundColor Yellow
    Set-Location $ProjectRoot
    npm install
    if ($LASTEXITCODE -ne 0) {
        Write-Host "      ✕ npm install failed. Check your internet connection." -ForegroundColor Red
        exit 1
    }
    Write-Host "      ✓ Dependencies installed successfully" -ForegroundColor Green
} else {
    Write-Host "[3/4] Skipping install (--SkipInstall flag)" -ForegroundColor Gray
}

# ---- 4. Start the dev server ----
Write-Host "[4/4] Starting SmartDesk..." -ForegroundColor Yellow
Write-Host ""
Write-Host "      → App will open at: http://localhost:3000" -ForegroundColor Cyan
Write-Host "      → Press Ctrl+C to stop the server" -ForegroundColor Gray
Write-Host ""

Set-Location $ProjectRoot
npm start
