@echo off
echo.
echo =============================================
echo   Mini CRM — Setup Script (Windows)
echo =============================================
echo.

echo [1/4] Installing backend dependencies...
cd backend
call npm install
if %errorlevel% neq 0 (echo ERROR: Backend install failed && pause && exit /b 1)

echo.
echo [2/4] Creating .env from example...
if not exist .env (
  copy .env.example .env
  echo .env created! Edit it if needed.
) else (
  echo .env already exists, skipping.
)

echo.
echo [3/4] Installing frontend dependencies...
cd ..\frontend
call npm install
if %errorlevel% neq 0 (echo ERROR: Frontend install failed && pause && exit /b 1)

echo.
echo [4/4] Setup complete!
echo.
echo =============================================
echo  HOW TO RUN:
echo  1. Start MongoDB (or use Atlas URI in .env)
echo  2. Open Terminal 1: cd backend && npm run dev
echo  3. Open Terminal 2: cd frontend && npm run dev
echo  4. Open browser: http://localhost:5173
echo  5. Login: admin@crm.com / admin123
echo =============================================
echo.
pause
