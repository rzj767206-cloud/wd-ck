@echo off
setlocal
cd /d "%~dp0" || exit /b 1

set "PORTFOLIO_NODE=%~dp0.runtime\node.exe"
if not exist "%PORTFOLIO_NODE%" set "PORTFOLIO_NODE=node.exe"
if "%PORTFOLIO_NODE%"=="node.exe" (
    where.exe node.exe >nul 2>&1
    if errorlevel 1 (
        echo Node.js was not found. Install Node.js or restore .runtime\node.exe.
        exit /b 1
    )
)

if not exist "node_modules\vite\bin\vite.js" (
    echo Project dependencies are missing. Run pnpm install in this directory.
    exit /b 1
)

"%PORTFOLIO_NODE%" "node_modules\vite\bin\vite.js" %*
exit /b %errorlevel%
