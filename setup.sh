#!/bin/bash

# Restaurant Automation System - Setup Script for Linux/Mac
# Run this script from the project root directory

echo ""
echo "===================================="
echo "Restaurant Automation System Setup"
echo "===================================="
echo ""

# Check if we're in the correct directory
if [ ! -f "backend/config.php" ]; then
    echo "ERROR: Please run this script from the project root directory"
    echo "where backend, frontend, and database folders are located."
    exit 1
fi

echo "[1/4] Creating necessary directories..."
mkdir -p uploads/qr_codes
mkdir -p logs
chmod 755 backend backend/api backend/admin
chmod 755 frontend frontend/css frontend/js
echo "    ✓ Directories created"

echo ""
echo "[2/4] Setting file permissions..."
chmod 644 backend/config.php
chmod 644 backend/*.php
chmod 644 backend/api/*.php
chmod 644 backend/admin/*.php
chmod 644 backend/admin/js/*.js
chmod 644 backend/admin/css/*.css
chmod 644 frontend/*.html
chmod 644 frontend/js/*.js
chmod 644 frontend/css/*.css
echo "    ✓ Permissions set"

echo ""
echo "[3/4] Checking requirements..."
echo "    - PHP version 7.4+ (check: php -v)"
echo "    - MySQL 5.7+ (check: mysql --version)"
echo "    - Apache/Nginx with PHP support"
echo "    ✓ Please verify these are installed"

echo ""
echo "[4/4] Setup Instructions..."
echo ""
echo "NEXT STEPS:"
echo ""
echo "1. Create Database:"
echo "   mysql -u root -p -e \"CREATE DATABASE restaurant_db;\""
echo ""
echo "2. Import Schema:"
echo "   mysql -u root -p restaurant_db < database/schema.sql"
echo ""
echo "3. Import Sample Data:"
echo "   mysql -u root -p restaurant_db < database/sample_data.sql"
echo ""
echo "4. Configure Backend:"
echo "   - Edit backend/config.php"
echo "   - Update DB_HOST, DB_USER, DB_PASS, DB_NAME"
echo ""
echo "5. Copy to Web Root (if needed):"
echo "   sudo cp -r . /var/www/html/restaurant-automation"
echo "   sudo chown -R www-data:www-data /var/www/html/restaurant-automation"
echo ""
echo "6. Access Application:"
echo "   - Customer: http://localhost/restaurant-automation/frontend/index.html?table=1"
echo "   - Admin: http://localhost/restaurant-automation/backend/admin/index.html"
echo ""

echo ""
echo "===================================="
echo "Setup Complete!"
echo "===================================="
echo ""
echo "For more information:"
echo "- See README.md for complete documentation"
echo "- See docs/QUICK_START.md for quick setup"
echo "- See docs/API.md for API reference"
echo ""
