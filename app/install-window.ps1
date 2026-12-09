# Builds the Session Board window (Tauri) and installs it where the mod looks for it:
#   %LOCALAPPDATA%\Programs\Session Board Dock\session-board-dock.exe
# Needs Node.js and Rust (MSVC). Run from anywhere:  powershell -File app\install-window.ps1
$ErrorActionPreference = 'Stop'
$app = $PSScriptRoot
Push-Location $app
try {
    npm ci --no-audit --no-fund
    if ($LASTEXITCODE -ne 0) { throw 'npm ci failed' }
    npx tauri build --no-bundle
    if ($LASTEXITCODE -ne 0) { throw 'tauri build failed' }
    $built = Join-Path $app 'src-tauri\target\release\session-board-dock.exe'
    $dest = Join-Path $env:LOCALAPPDATA 'Programs\Session Board Dock'
    New-Item -ItemType Directory -Force $dest | Out-Null
    # A running window holds the exe: close it first
    Get-Process session-board-dock -ErrorAction SilentlyContinue | Stop-Process -Force
    Copy-Item -Force $built (Join-Path $dest 'session-board-dock.exe')
    Write-Host "Installed: $dest\session-board-dock.exe"
} finally {
    Pop-Location
}
