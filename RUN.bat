@echo off
title Waste Manage
color 0A
cls

echo.
echo  ============================================================
echo        W A S T E   M A N A G E
echo        Smart Waste Management System
echo  ============================================================
echo.

cd /d "%~dp0"

:: Check Node.js
where node >nul 2>&1
if %errorlevel% neq 0 (
    color 0C
    echo  [ERROR] Node.js is not installed.
    echo  Download it from: https://nodejs.org
    pause
    exit /b
)

:: Install dependencies if missing
if not exist "node_modules\" (
    echo  Installing dependencies...
    npm install
    if %errorlevel% neq 0 (
        color 0C
        echo  [ERROR] npm install failed.
        pause
        exit /b
    )
    echo.
)

echo  Starting server at http://localhost:5000 ...
echo  Press Ctrl+C to stop.
echo.

:: Open browser after a short delay
start "" timeout /t 3 /nobreak >nul & start http://localhost:5000

node server/index.js
pause
