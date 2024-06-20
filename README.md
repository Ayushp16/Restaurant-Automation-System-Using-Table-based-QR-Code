# Restaurant Automation System using Table-Based QR Codes

A complete restaurant management system featuring QR code-based digital menus, real-time order management, and an admin dashboard. Built with HTML, CSS, JavaScript (frontend), PHP (backend), and MySQL (database).

## 🌟 Features

### Customer Features
- **QR Code Menu Access**: Customers scan table QR codes to access digital menu
- **Digital Menu**: Browse menu items organized by categories
- **Shopping Cart**: Add items to cart with quantities and special instructions
- **Order Placement**: Real-time order submission to kitchen
- **Order Tracking**: View order status (Pending → Preparing → Served)
- **Mobile-Friendly**: Fully responsive design for all devices
- **Real-Time Updates**: Live order status notifications

### Admin Features
- **Dashboard**: Real-time analytics and order statistics
- **Order Management**: View, track, and update order status
- **Menu Management**: Add, edit, delete menu items
- **Table Management**: Manage table status and generate QR codes
- **Settings**: Configure restaurant details, taxes, and fees
- **QR Code Generation**: Automatically generate QR codes for all tables
- **Secure Authentication**: Admin login with password protection

### Technical Features
- **Secure Database**: Prepared statements to prevent SQL injection
- **RESTful APIs**: Well-structured backend API endpoints
- **CORS Support**: Cross-origin resource sharing enabled
- **Security Headers**: XSS protection and content-type enforcement
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Real-time Sync**: Order status updates across all devices
- **Clean Code**: Well-commented and maintainable code

## 📁 Project Structure

```
restaurant-automation using table based QR/
├── frontend/                    # Customer-facing application
│   ├── index.html              # Main menu page
│   ├── css/
│   │   └── style.css           # Customer UI styling
│   ├── js/
│   │   └── app.js              # Menu and cart functionality
│   └── images/                 # Image assets
│
├── backend/                     # Server-side application
│   ├── config.php              # Database configuration
│   ├── qr_generator.php        # QR code generation utility
│   ├── api/
│   │   ├── menu.php            # Menu API endpoints
│   │   ├── orders.php          # Order management APIs
│   │   ├── tables.php          # Table information APIs
│   │   └── admin.php           # Admin dashboard APIs
│   └── admin/                  # Admin panel
│       ├── index.html          # Admin dashboard
│       ├── css/
│       │   └── admin.css       # Admin UI styling
│       └── js/
│           └── admin.js        # Admin functionality
│
├── database/                    # Database files
│   ├── schema.sql              # Database schema
│   └── sample_data.sql         # Sample data
│
├── docs/                        # Documentation
│   └── API.md                  # API documentation
│
├── .env.example                # Environment configuration template
├── .htaccess                   # Apache configuration
└── README.md                   # This file

```

## 🚀 Installation & Setup

### Prerequisites
- PHP 7.4+
- MySQL 5.7+
- Apache 2.4+ (or any web server with PHP support)
- Modern web browser

### Step 1: Clone/Download Project
```bash
# Download the project files to your web server directory
# Typically: C:\xampp\htdocs\ (Windows) or /var/www/html/ (Linux)
```

### Step 2: Database Setup

1. Open phpMyAdmin or MySQL command line
2. Create a new database:
   ```sql
   CREATE DATABASE restaurant_db;
   ```

3. Import the schema:
   ```bash
   mysql -u root -p restaurant_db < database/schema.sql
   ```

4. Import sample data:
   ```bash
   mysql -u root -p restaurant_db < database/sample_data.sql
   ```

### Step 3: Configure Backend

1. Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```

2. Edit `backend/config.php` with your database credentials:
   ```php
   define('DB_HOST', 'localhost');
   define('DB_USER', 'root');
   define('DB_PASS', 'your_password');
   define('DB_NAME', 'restaurant_db');
   ```

### Step 4: Set File Permissions
```bash
# Linux/Mac - Make backend and database directories writable
chmod -R 755 backend/
chmod -R 755 database/
chmod -R 755 frontend/
```

### Step 5: Access the Application

- **Customer Menu**: `http://localhost/restaurant-automation/frontend/index.html?table=1`
- **Admin Dashboard**: `http://localhost/restaurant-automation/backend/admin/index.html`

### Step 6: Generate QR Codes

1. Go to Admin Dashboard
2. Navigate to "Tables" section
3. Click "Generate QR Codes"
4. QR codes will be generated for all tables
5. Print and place them at each table

## 📱 How to Use

### For Customers

1. **Scan QR Code**: Point your phone camera at the table QR code
2. **View Menu**: Browse menu items by category
3. **Select Items**: Click "Add" to add items to cart or "View" for details
4. **Add to Cart**: Specify quantity and special instructions
5. **Review Order**: Check cart summary, subtotal, tax, and total
6. **Place Order**: Click "Place Order" to submit to kitchen
7. **Track Status**: See order status (Pending → Preparing → Served)

### For Admin

1. **Login**: Access admin panel at `/backend/admin/index.html`
2. **View Dashboard**: See real-time order and revenue statistics
3. **Manage Orders**: Update order status as items are prepared
4. **Menu Management**: Add, edit, or delete menu items
5. **Table Management**: View table status and generate QR codes
6. **Settings**: Configure restaurant information and taxes

## 🔌 API Endpoints

### Menu APIs

#### Get Categories
```
GET /backend/api/menu.php?action=categories
Response: {success: true, data: [{id, name, description, ...}]}
```

#### Get Menu Items
```
GET /backend/api/menu.php?action=items&category_id=1
Response: {success: true, data: [{id, name, price, ...}]}
```

#### Get Item Detail
```
GET /backend/api/menu.php?action=item&id=1
Response: {success: true, data: {id, name, description, price, ...}}
```

### Order APIs

#### Create Order
```
POST /backend/api/orders.php?action=create
Body: {table_id: 1, items: [{item_id, quantity, price, instructions}], notes}
Response: {success: true, data: {order_id, order_number, total_amount}}
```

#### Get Order Details
```
GET /backend/api/orders.php?action=detail&id=1
Response: {success: true, data: {id, order_number, items: [...], total_amount, ...}}
```

#### Update Order Status
```
PUT /backend/api/orders.php?action=update_status
Body: {order_id: 1, status: "preparing"}
Response: {success: true, message: "Order status updated successfully"}
```

### Table APIs

#### Get Table Info
```
GET /backend/api/tables.php?action=info&id=1
Response: {success: true, data: {id, table_number, capacity, status, qr_code_url}}
```

#### Get All Tables
```
GET /backend/api/tables.php?action=all
Response: {success: true, data: [{id, table_number, capacity, status, ...}]}
```

### Admin APIs

#### Get Dashboard Data
```
GET /backend/api/admin.php?action=dashboard
Response: {success: true, data: {total_orders, total_revenue, pending_orders, table_status}}
```

#### Get All Orders
```
GET /backend/api/admin.php?action=all_orders&status=pending
Response: {success: true, data: [{id, order_number, status, total_amount, ...}]}
```

## 🗄️ Database Schema

### Tables

- **users**: Admin users and staff
- **categories**: Menu categories
- **menu_items**: Individual menu items with prices
- **tables**: Restaurant table information
- **orders**: Customer orders
- **order_items**: Individual items in orders
- **payments**: Payment information
- **settings**: Restaurant configuration
- **activity_log**: System activity tracking

## 🔒 Security Features

- **Prepared Statements**: SQL injection prevention
- **Password Hashing**: Bcrypt for password security
- **CORS Headers**: Cross-origin resource control
- **Security Headers**: XSS and clickjacking protection
- **Input Validation**: Server-side validation
- **Session Management**: Secure session handling
- **HTTPS Ready**: Supports SSL/TLS encryption

## 🎨 Customization

### Change Colors
Edit CSS variables in `frontend/css/style.css`:
```css
:root {
    --primary-color: #ff6b35;      /* Orange */
    --secondary-color: #004e89;    /* Navy */
    --success-color: #06a77d;      /* Green */
    --danger-color: #d62828;       /* Red */
}
```

### Add Menu Items
Insert into database:
```sql
INSERT INTO menu_items (category_id, name, description, price, is_vegetarian, is_spicy)
VALUES (1, 'Item Name', 'Description', 99.99, TRUE, FALSE);
```

### Add Table
Insert into database:
```sql
INSERT INTO tables (table_number, capacity, status)
VALUES (11, 4, 'available');
```

## 📊 Sample Data

The system comes with pre-loaded sample data including:
- 5 menu categories (Appetizers, Main Course, Vegetarian, Desserts, Beverages)
- 20 menu items with prices
- 10 restaurant tables
- 3 admin users
- Restaurant settings (name, contact, tax info)

## 🐛 Troubleshooting

### Database Connection Error
- Check `backend/config.php` credentials
- Verify MySQL is running
- Check database name and user permissions

### QR Code Not Displaying
- Verify internet connection (uses qr-server.com)
- Check table ID is correct
- Ensure table record exists in database

### Admin Login Issues
- Clear browser cache and cookies
- Check user credentials in database
- Verify session settings in PHP

### Menu Items Not Showing
- Check if category is marked as active
- Verify menu items are available (is_available = TRUE)
- Check database connection

## 📝 Sample Login Credentials

- **Username**: admin
- **Password**: admin123 (must be changed in production)

(Passwords in sample data should be updated using `password_hash()`)

## 🚢 Deployment Checklist

- [ ] Change admin passwords
- [ ] Update database credentials
- [ ] Set `APP_ENV` to 'production'
- [ ] Disable `DEBUG` mode
- [ ] Enable HTTPS/SSL
- [ ] Set proper file permissions (755 for dirs, 644 for files)
- [ ] Configure firewall rules
- [ ] Set up automated backups
- [ ] Test all customer workflows
- [ ] Test all admin functions
- [ ] Monitor logs for errors

## 📞 Support & Contribution

For issues, feature requests, or contributions:
1. Check existing documentation
2. Review error logs in console
3. Test with sample data
4. Report issues with details

## 📄 License

This project is provided as-is for educational and commercial use.

## 🙏 Acknowledgments

- Built with vanilla HTML5, CSS3, and JavaScript (no frameworks)
- Uses qr-server.com for QR code generation
- Designed with mobile-first approach
- Follows REST API best practices

---

**Last Updated**: February 2026
**Version**: 1.0.0

For detailed API documentation, see `docs/API.md`
