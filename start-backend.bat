@echo off
echo ========================================
echo IvyPraise Sneakers Backend Starter
echo ========================================
echo.

echo Checking if Node.js is installed...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Node.js is not installed!
    echo.
    echo Please install Node.js from: https://nodejs.org/
    echo Download the LTS version and run the installer.
    echo Make sure to check "Add to PATH" during installation.
    echo.
    echo After installing Node.js, restart this batch file.
    pause
    exit /b 1
)

echo Node.js is installed!
echo.

echo Installing dependencies...
npm install
if %errorlevel% neq 0 (
    echo ERROR: Failed to install dependencies!
    pause
    exit /b 1
)

echo.
echo Dependencies installed successfully!
echo.

echo Starting the backend server...
echo Server will be available at: http://localhost:3000
echo Health check: http://localhost:3000/api/health
echo.
echo Press Ctrl+C to stop the server
echo.

npm start

pause
