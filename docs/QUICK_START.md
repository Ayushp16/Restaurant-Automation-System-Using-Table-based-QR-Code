# Quick Start Guide

Get your Restaurant Automation System up and running in 5 minutes!

## 🚀 Fastest Setup (Windows XAMPP)

### 1. Install XAMPP
Download and install [XAMPP](https://www.apachefriends.org/) if you haven't already.

### 2. Copy Project Files
```
C:\xampp\htdocs\
└── restaurant-automation using table based QR\  (this entire folder)
```

### 3. Start Services
- Open XAMPP Control Panel
- Start **Apache** and **MySQL**

### 4. Create Database

1. Open **phpMyAdmin**: http://localhost/phpmyadmin
2. Click **SQL** tab
3. Copy and paste the content from `database/schema.sql`
4. Click **Go**
5. Repeat with `database/sample_data.sql`

### 5. Update Database Credentials

Edit `backend/config.php`:
```php
define('DB_HOST', 'localhost');
define('DB_USER', 'root');
define('DB_PASS', '');  // Leave empty for XAMPP default
define('DB_NAME', 'restaurant_db');
```

### 6. Access the Application

**Customer Menu:**
- Open browser and go to: `http://localhost/restaurant-automation%20using%20table%20based%20QR/frontend/index.html?table=1`

**Admin Dashboard:**
- Go to: `http://localhost/restaurant-automation%20using%20table%20based%20QR/backend/admin/index.html`

---

## 🎯 Test Workflow

### Step 1: Customer Orders
1. Access: `http://localhost/restaurant-automation%20using%20table%20based%20QR/frontend/index.html?table=1`
2. Browse menu items
3. Click "Add" to add items to cart
4. Click cart icon (🛒) to review
5. Click "Place Order"

### Step 2: Admin Dashboard
1. Access: `http://localhost/restaurant-automation%20using%20table%20based%20QR/backend/admin/index.html`
2. You should see the order in "Recent Orders"
3. Click on order to see details
4. Update status to "Preparing"
5. Update to "Served" when ready

### Step 3: Generate QR Codes
1. In Admin Dashboard, go to "Tables"
2. Click "🔄 Generate QR Codes"
3. QR codes will be displayed
4. Click "Print" to print for each table

---

## 📁 Important Files

| File | Purpose |
|------|---------|
| `backend/config.php` | Database configuration |
| `frontend/index.html` | Customer menu page |
| `backend/admin/index.html` | Admin dashboard |
| `database/schema.sql` | Database structure |
| `database/sample_data.sql` | Sample menu & orders |

---

## 🔧 Common Issues & Fixes

### Issue: "Connection failed" Error
**Solution:**
- Check MySQL is running in XAMPP
- Verify `DB_USER`, `DB_PASS`, `DB_NAME` in config.php
- Check database exists: `CREATE DATABASE restaurant_db;`

### Issue: Blank Menu Page
**Solution:**
- Check browser console for errors (F12)
- Verify `backend/api/menu.php` URL is correct
- Check database has data: Run `sample_data.sql` again

### Issue: Table ID Not Found
**Solution:**
- Use `?table=1` (table 1 is in sample data)
- Verify table exists in database
- Check `backend/api/tables.php?action=all`

### Issue: Admin Dashboard Not Loading
**Solution:**
- Clear browser cache
- Open browser developer console (F12)
- Check for JavaScript errors
- Verify API endpoints in browser network tab

---

## 🛠️ Customization

### Change Restaurant Name
In `backend/api/admin.php`, look for **Get Settings** and update the `restaurant_name` in database or .env file.

Or manually in database:
```sql
UPDATE settings SET setting_value = 'Your Restaurant Name' WHERE setting_key = 'restaurant_name';
```

### Add New Table
```sql
INSERT INTO tables (table_number, capacity, status) 
VALUES (11, 4, 'available');
```

### Add Menu Item
```sql
INSERT INTO menu_items (category_id, name, description, price, is_vegetarian, is_spicy)
VALUES (2, 'Paneer Tikka', 'Grilled paneer with spices', 180.00, TRUE, TRUE);
```

### Change Tax Rate
```sql
UPDATE settings SET setting_value = '5' WHERE setting_key = 'tax_percentage';
```

---

## 📊 Sample Data Included

### Menu Categories
- Appetizers
- Main Course
- Vegetarian
- Desserts
- Beverages

### Sample Menu Items
- 20+ items with prices
- Different categories
- Vegetarian/Spicy tags

### Tables
- 10 tables (capacity 2-8 persons)
- All marked as "available"

### Admin Users
- **Username**: admin
- **Password**: admin123

---

## 🔐 Production Checklist

Before going live:

- [ ] Change admin password
- [ ] Update database credentials
- [ ] Set `APP_ENV = 'production'` in config
- [ ] Disable `DEBUG` mode
- [ ] Enable HTTPS/SSL
- [ ] Set proper file permissions
- [ ] Configure firewall rules
- [ ] Set up database backups
- [ ] Test on mobile devices
- [ ] Configure email notifications (optional)

---

## 📞 API Quick Reference

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/api/menu.php?action=categories` | Get menu categories |
| GET | `/api/menu.php?action=items` | Get menu items |
| POST | `/api/orders.php?action=create` | Create new order |
| GET | `/api/orders.php?action=detail&id=1` | Get order details |
| PUT | `/api/orders.php?action=update_status` | Update order status |
| GET | `/api/admin.php?action=dashboard` | Get admin dashboard |

See `docs/API.md` for complete API documentation.

---

## 🎓 Learning Resources

- **Frontend**: Pure HTML5, CSS3, JavaScript (no frameworks)
- **Backend**: PHP with MySQLi (prepared statements)
- **Database**: MySQL with proper indexing
- **API**: RESTful design principles
- **Security**: CORS, SQL injection prevention, prepared statements

---

## 📞 Support

If you encounter issues:

1. **Check console**: Open DevTools (F12) for JavaScript errors
2. **Check server logs**: Look in XAMPP error logs
3. **Verify database**: Use phpMyAdmin to check data
4. **Read documentation**: See README.md and docs/API.md
5. **Test APIs**: Use Postman or browser to test endpoints

---

## 🎉 You're Ready!

Your Restaurant Automation System is now ready to use. Start by:

1. Adding your restaurant information in Settings
2. Customizing menu items
3. Printing QR codes for tables
4. Testing customer workflow
5. Training staff on admin panel

Enjoy! 🍽️

---

**Questions or Issues?** Refer to the main [README.md](../README.md) or [API.md](API.md)
