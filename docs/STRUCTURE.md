# PROJECT STRUCTURE & FILE MANIFEST

## Complete Directory Structure

```
restaurant-automation using table based QR/
│
├── 📂 frontend/                          # Customer-facing application
│   ├── index.html                        # Main menu page
│   ├── 📂 css/
│   │   └── style.css                    # Customer UI styling (2500+ lines)
│   ├── 📂 js/
│   │   └── app.js                       # Menu, cart, order logic (600+ lines)
│   └── 📂 images/                       # Image assets directory
│
├── 📂 backend/                           # Server-side application
│   ├── config.php                       # Database configuration & functions
│   ├── qr_generator.php                 # QR code generation utility
│   ├── 📂 api/                          # RESTful API endpoints
│   │   ├── menu.php                     # Menu & categories API
│   │   ├── tables.php                   # Table information API
│   │   ├── orders.php                   # Order management API
│   │   └── admin.php                    # Admin dashboard API
│   └── 📂 admin/                        # Admin panel
│       ├── index.html                   # Admin dashboard page
│       ├── 📂 css/
│       │   └── admin.css                # Admin UI styling (1500+ lines)
│       └── 📂 js/
│           └── admin.js                 # Admin functionality (700+ lines)
│
├── 📂 database/                          # Database files
│   ├── schema.sql                       # Database schema (220 lines)
│   └── sample_data.sql                  # Sample data (100+ lines)
│
├── 📂 docs/                              # Documentation
│   ├── QUICK_START.md                   # Quick start guide
│   ├── API.md                           # Complete API documentation
│   ├── STRUCTURE.md                     # This file
│   └── DEPLOYMENT.md                    # Deployment guide (optional)
│
├── 📂 logs/                              # Application logs (created on demand)
│   └── .gitkeep
│
├── 📂 uploads/                           # Uploaded files
│   └── 📂 qr_codes/                     # QR code images
│
├── .env.example                         # Environment config template
├── .htaccess                            # Apache configuration
├── setup.bat                            # Windows setup script
├── setup.sh                             # Linux/Mac setup script
├── README.md                            # Main documentation (comprehensive)
└── LICENSE                              # License information

```

---

## File Details & Responsibilities

### Frontend Files

#### `frontend/index.html` (350 lines)
- HTML structure for customer menu page
- Modal dialogs for menu items, cart, order success
- Loading spinner
- Links to CSS and JavaScript files

**Key Sections:**
- Header with logo and cart
- Categories navigation
- Menu items grid
- Cart modal with order summary
- Item detail modal
- Success confirmation modal

#### `frontend/css/style.css` (2500+ lines)
- Mobile-first responsive design
- CSS variables for theming
- Modern UI with gradients and shadows
- Smooth transitions and animations
- Responsive grid layouts
- Modal animations
- Mobile breakpoints (768px, 480px)

**Key Components:**
- Header and navigation
- Menu grid with cards
- Modals (cart, item detail, success)
- Buttons and forms
- Loading spinner
- Cart summary

#### `frontend/js/app.js` (600+ lines)
- Application state management
- Menu loading and filtering
- Shopping cart operations
- Order creation and submission
- Event handling
- Modal management
- API communication

**Key Functions:**
- `init()` - Initialize app
- `loadCategories()` - Load menu categories
- `loadMenuItems()` - Load all items
- `addToCart()` - Add item to cart
- `placeOrder()` - Submit order
- `updateCartUI()` - Refresh cart display

---

### Backend Files

#### `backend/config.php` (180 lines)
- Database connection setup
- Security headers configuration
- Prepared statement helper functions
- Error handling
- JSON response utilities

**Key Functions:**
- `executeQuery()` - Execute SELECT queries
- `insertData()` - Execute INSERT queries
- `updateData()` - Execute UPDATE/DELETE queries
- `sendResponse()` - Send JSON responses

#### `backend/qr_generator.php` (120 lines)
- QR code generation for tables
- Uses qr-server.com API (no library needed)
- Saves QR code URLs to database

**Key Functions:**
- `generateQRCodeForTable()` - Generate QR URL
- `generateAndSaveQRCode()` - Save to filesystem
- `generateQRCodesForAllTables()` - Batch generation

#### `backend/api/menu.php` (150 lines)
- Category endpoints
- Menu items endpoints
- Item detail endpoint
- Prepared statement queries

**Endpoints:**
- GET /menu.php?action=categories
- GET /menu.php?action=items
- GET /menu.php?action=item&id=X

#### `backend/api/tables.php` (80 lines)
- Table information endpoints
- QR code URL retrieval

**Endpoints:**
- GET /tables.php?action=info&id=X
- GET /tables.php?action=all

#### `backend/api/orders.php` (300 lines)
- Order creation endpoint
- Order retrieval endpoints
- Order status update endpoints
- Order item management

**Endpoints:**
- POST /orders.php?action=create
- GET /orders.php?action=detail&id=X
- PUT /orders.php?action=update_status
- GET /orders.php?action=by_table

#### `backend/api/admin.php` (180 lines)
- Dashboard data endpoint
- Orders list endpoint
- Settings retrieval endpoint
- User login endpoint

**Endpoints:**
- GET /admin.php?action=dashboard
- GET /admin.php?action=all_orders
- GET /admin.php?action=settings
- POST /admin.php?action=login

#### `backend/admin/index.html` (280 lines)
- Admin dashboard layout
- Navigation sidebar
- Dashboard section
- Orders section
- Menu management section
- Tables section
- Settings section
- Modal dialogs

**Sections:**
- Dashboard with statistics
- Order management table
- Menu item cards
- Table status grid
- Settings form

#### `backend/admin/css/admin.css` (1500+ lines)
- Admin panel styling
- Sidebar navigation
- Dashboard cards
- Table layouts
- Forms and inputs
- Modal styles
- Responsive design

#### `backend/admin/js/admin.js` (700+ lines)
- Admin functionality
- Data fetching and display
- Order management
- Menu management
- Table management
- Settings management

**Key Functions:**
- `initAdmin()` - Initialize admin panel
- `loadDashboardData()` - Load dashboard stats
- `loadOrders()` - Load and display orders
- `viewOrderDetail()` - Show order details
- `updateOrderStatus()` - Update order status
- `generateQRCodes()` - Generate QR codes

---

### Database Files

#### `database/schema.sql` (220 lines)
- 9 tables with relationships
- Proper indexes for performance
- Foreign key constraints
- Auto-increment primary keys
- Timestamp fields for audit

**Tables:**
1. users - Admin users and staff
2. categories - Menu categories
3. menu_items - Restaurant menu
4. tables - Restaurant tables
5. orders - Customer orders
6. order_items - Items in orders
7. payments - Payment records
8. settings - System settings
9. activity_log - Audit log

#### `database/sample_data.sql` (100+ lines)
- Sample admin users
- 5 menu categories
- 20 menu items with prices
- 10 restaurant tables
- Restaurant settings

---

### Documentation Files

#### `README.md` (400+ lines)
- Project overview
- Features list
- Installation instructions
- Setup guide
- API overview
- Database schema overview
- Customization guide
- Deployment checklist
- Troubleshooting section

#### `docs/API.md` (350+ lines)
- Complete API reference
- All endpoints documented
- Request/response formats
- Sample payloads
- Error codes
- Authentication info
- Best practices

#### `docs/QUICK_START.md` (200+ lines)
- 5-minute setup guide
- Common issues and fixes
- Customization examples
- Production checklist
- Test workflow

---

### Configuration Files

#### `.env.example`
- Database configuration template
- Application settings
- Restaurant information
- Tax configuration
- Email settings
- QR code settings
- Logging configuration

#### `.htaccess`
- Apache rewrite rules
- Security headers
- MIME type configuration
- Cache control
- Directory browsing prevention

#### `setup.bat` (Windows)
- Directory creation
- Permission setting
- Setup instructions

#### `setup.sh` (Linux/Mac)
- Directory creation
- Permission setting
- Setup instructions

---

## Code Statistics

| Component | Lines | Files |
|-----------|-------|-------|
| Frontend HTML | 350 | 1 |
| Frontend CSS | 2500+ | 1 |
| Frontend JS | 600+ | 1 |
| Backend PHP | 1200+ | 7 |
| Admin HTML | 280 | 1 |
| Admin CSS | 1500+ | 1 |
| Admin JS | 700+ | 1 |
| Database SQL | 320+ | 2 |
| Documentation | 1500+ | 4 |
| **TOTAL** | **9,500+** | **22** |

---

## Technology Stack

### Frontend
- **HTML5**: Semantic markup
- **CSS3**: Modern styling with variables and animations
- **JavaScript**: Vanilla JS (no frameworks)
- **Responsive Design**: Mobile-first approach

### Backend
- **PHP 7.4+**: Server-side logic
- **MySQLi**: Database operations with prepared statements
- **RESTful API**: Standard HTTP methods and JSON responses

### Database
- **MySQL 5.7+**: Data persistence
- **Normalization**: 3NF design
- **Indexes**: Performance optimization

### Security
- **Prepared Statements**: SQL injection prevention
- **CORS Headers**: Cross-origin protection
- **Security Headers**: XSS and clickjacking protection
- **Password Hashing**: Bcrypt ready

---

## Dependencies & Requirements

### Server Requirements
- **PHP**: 7.4 or higher
- **MySQL**: 5.7 or higher
- **Apache**: 2.4+ with mod_rewrite
- **RAM**: 512MB minimum
- **Disk Space**: 100MB for application + database

### Browser Requirements
- **Modern browsers**: Chrome, Firefox, Safari, Edge
- **JavaScript**: Must be enabled
- **Cookies**: Must be enabled for sessions
- **Local Storage**: For cart persistence

### Third-party Services
- **QR Code Generation**: qr-server.com (no API key needed)

---

## Development Workflow

### Adding New Features

1. **Frontend**: Add HTML in index.html, CSS in style.css, JS in app.js
2. **Backend**: Create new API endpoint in backend/api/
3. **Database**: Add/modify tables in database/schema.sql
4. **Admin**: Add admin functionality in backend/admin/

### Adding Menu Items

1. Use Admin Panel or direct SQL:
```sql
INSERT INTO menu_items (category_id, name, description, price)
VALUES (1, 'New Item', 'Description', 99.99);
```

### Adding Tables

1. Use SQL:
```sql
INSERT INTO tables (table_number, capacity, status)
VALUES (11, 4, 'available');
```

### Updating Settings

1. Use Admin Panel Settings section or SQL:
```sql
UPDATE settings SET setting_value = 'new_value' 
WHERE setting_key = 'setting_name';
```

---

## Testing Checklist

- [ ] Customer menu loads from QR code
- [ ] Menu items display correctly
- [ ] Add to cart functionality works
- [ ] Cart calculation is correct (with tax)
- [ ] Order submission succeeds
- [ ] Admin sees new order in dashboard
- [ ] Order status updates work
- [ ] QR code generation works
- [ ] All pages are mobile responsive
- [ ] API endpoints return correct data

---

## Performance Optimization

### Already Implemented
- Database indexes on common queries
- Efficient CSS with no !important overrides
- Vanilla JavaScript (no framework overhead)
- JSON response compression
- Session management

### Recommended for Production
- Enable gzip compression
- Implement caching headers
- Use CDN for static files
- Database query optimization
- Implement rate limiting

---

## Support & Maintenance

### Regular Tasks
- Monitor error logs
- Update menu items
- Generate new QR codes
- Check order statistics
- Verify payment processing

### Security Tasks
- Update PHP version
- Update MySQL version
- Review user access logs
- Update passwords regularly
- Perform database backups

---

For complete information, see **README.md** and **docs/API.md**

Last Updated: February 2026
