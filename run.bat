@echo off
REM ==============================================================================
REM MedChain Windows Launcher
REM Starts Backend API (Port 8000) and Web Portal (Port 3000)
REM ==============================================================================

setlocal enabledelayedexpansion
cd /d "%~dp0"

echo ======================================================
echo  Starting MedChain End-to-End Enterprise Environment
echo ======================================================

set "PY_BIN=%~dp0services\api\.venv\Scripts\python.exe"
if not exist "%PY_BIN%" (
    set "PY_BIN=python"
)

echo [1/3] Verifying and resetting database seed data...
"%PY_BIN%" -c "import sys, os, asyncio; sys.path.insert(0, os.path.abspath('services/api')); sys.path.insert(0, os.path.abspath('.')); from scripts.reset_demo import reset; asyncio.run(reset())"

if exist "%~dp0medchain_local.db" (
    copy /Y "%~dp0medchain_local.db" "%~dp0services\api\medchain_local.db" >nul
)

echo [2/3] Launching FastAPI Backend in new window...
start "MedChain FastAPI Backend (Port 8000)" cmd /k "cd /d %~dp0services\api && \"%PY_BIN%\" -m uvicorn src.main:app --host 0.0.0.0 --port 8000 --reload"

echo [3/3] Launching Next.js Web Portal in new window...
start "MedChain Next.js Web (Port 3000)" cmd /k "cd /d %~dp0apps\web && npm run dev"

echo ======================================================
echo  MedChain Services Launched:
echo  - Web Portal:   http://localhost:3000
echo  - API Docs:     http://localhost:8000/docs
echo ======================================================
pause
