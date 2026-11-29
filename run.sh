#!/usr/bin/env bash
# ==============================================================================
# MedChain End-to-End Runner Script
# Starts Backend API (Port 8000) and Next.js Web Portal (Port 3000)
# ==============================================================================

set -e

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$ROOT_DIR"

echo "======================================================"
echo " Starting MedChain End-to-End Enterprise Environment"
echo "======================================================"

# Determine Python binary in virtualenv
if [ -f "$ROOT_DIR/services/api/.venv/Scripts/python.exe" ]; then
    PY_BIN="$ROOT_DIR/services/api/.venv/Scripts/python.exe"
elif [ -f "$ROOT_DIR/services/api/.venv/bin/python" ]; then
    PY_BIN="$ROOT_DIR/services/api/.venv/bin/python"
else
    PY_BIN="python"
fi

# Ensure database schema and seed data are up to date
echo "[1/3] Checking and verifying database seeds..."
"$PY_BIN" -c "
import sys, os, asyncio
sys.path.insert(0, os.path.abspath('services/api'))
sys.path.insert(0, os.path.abspath('.'))
from scripts.reset_demo import reset
asyncio.run(reset())
"

# Copy verified database to services/api/medchain_local.db if exists
if [ -f "$ROOT_DIR/medchain_local.db" ]; then
    cp -f "$ROOT_DIR/medchain_local.db" "$ROOT_DIR/services/api/medchain_local.db"
fi

echo "[2/3] Starting FastAPI Backend on http://localhost:8000..."
(
    cd "$ROOT_DIR/services/api"
    "$PY_BIN" -m uvicorn src.main:app --host 0.0.0.0 --port 8000 --reload
) &
API_PID=$!

echo "[3/3] Starting Next.js Web Portal on http://localhost:3000..."
(
    cd "$ROOT_DIR/apps/web"
    npm run dev
) &
WEB_PID=$!

# Trap Ctrl+C (SIGINT/SIGTERM) to clean up child background processes
cleanup() {
    echo ""
    echo "Stopping MedChain services..."
    kill "$API_PID" 2>/dev/null || true
    kill "$WEB_PID" 2>/dev/null || true
    exit 0
}
trap cleanup SIGINT SIGTERM EXIT

echo "======================================================"
echo " MedChain is Live!"
echo " - Web Portal:   http://localhost:3000"
echo " - API Docs:     http://localhost:8000/docs"
echo " - Press Ctrl+C to shut down both services"
echo "======================================================"

wait
