@echo off
echo === CSA Intelligence Hub ===
echo.

echo [1/2] Starting backend on port 8000...
start "CSA Backend" cmd /c "cd /d C:\dev\CSA Intelligence Hub\backend && uv run uvicorn main:app --port 8000 --host 127.0.0.1"

timeout /t 3 /nobreak >nul

echo [2/2] Starting frontend on port 3000...
start "CSA Frontend" cmd /c "cd /d C:\dev\CSA Intelligence Hub\frontend && npm run dev"

timeout /t 5 /nobreak >nul

echo.
echo Done! Open http://localhost:3000 in your browser.
echo.
pause
