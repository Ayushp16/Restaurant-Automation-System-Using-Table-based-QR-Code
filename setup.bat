@echo off
REM Restaurant Automation System - Setup Script for Windows
REM Run this script from the project root directory

echo.
echo ====================================
echo Restaurant Automation System Setup
echo ====================================
echo.

REM Check if we're in the correct directory
if not exist "backend\config.php" (
    echo ERROR: Please run this script from the project root directory
    echo where backend, frontend, and database folders are located.
    pause
    exit /b 1
)

echo [1/3] Creating necessary directories...
if not exist "uploads\qr_codes" mkdir uploads\qr_codes
if not exist "logs" mkdir logs
echo     ✓ Directories created

echo.
echo [2/3] Checking PHP configuration...
echo     - PHP version 7.4+ required
echo     - MySQL 5.7+ required
echo     - Apache with mod_rewrite required
echo     ✓ Please verify these are installed

echo.
echo [3/3] Setup Instructions...
echo.
echo NEXT STEPS:
echo.
echo 1. Start XAMPP Services:
echo    - Open XAMPP Control Panel
echo    - Click "Start" for Apache and MySQL
echo.
echo 2. Create Database:
echo    - Open phpMyAdmin: http://localhost/phpmyadmin
echo    - Create new database: "restaurant_db"
echo    - Import schema.sql from database folder
echo    - Import sample_data.sql from database folder
echo.
echo 3. Configure Backend:
echo    - Edit backend/config.php
echo    - Update DB_HOST, DB_USER, DB_PASS, DB_NAME if needed
echo.
echo 4. Access Application:
echo    - Customer Menu: http://localhost/restaurant-automation%%20using%%20table%%20based%%20QR/frontend/index.html?table=1
echo    - Admin Panel: http://localhost/restaurant-automation%%20using%%20table%%20based%%20QR/backend/admin/index.html
echo.
echo 5. Generate QR Codes:
echo    - Login to Admin Panel
echo    - Go to Tables section
echo    - Click "Generate QR Codes"
echo.

echo.
echo ====================================
echo Setup Complete!
echo ====================================
echo.
echo For detailed information, see:
echo - README.md (main documentation)
echo - docs/QUICK_START.md (quick setup guide)
echo - docs/API.md (API documentation)
echo.

pause
