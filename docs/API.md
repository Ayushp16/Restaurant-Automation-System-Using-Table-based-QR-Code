# API Documentation

## Base URL
All API endpoints are relative to: `http://localhost/restaurant-automation/backend/api/`

## Response Format
All responses are in JSON format:
```json
{
    "success": true/false,
    "data": {...} or [],
    "message": "Optional message",
    "error": "Error message if success is false"
}
```

---

## Menu API (`menu.php`)

### 1. Get Categories
**Endpoint:** `GET /menu.php?action=categories`

**Description:** Retrieve all active menu categories

**Response:**
```json
{
    "success": true,
    "data": [
        {
            "id": 1,
            "name": "Appetizers",
            "description": "Starters and appetizers",
            "image_url": "",
            "display_order": 1
        }
    ]
}
```

---

### 2. Get Menu Items
**Endpoint:** `GET /menu.php?action=items[&category_id=1]`

**Parameters:**
- `category_id` (optional): Filter items by category. If not provided, returns all items.

**Response:**
```json
{
    "success": true,
    "data": [
        {
            "id": 1,
            "name": "Samosa",
            "description": "Crispy triangular pastry",
            "price": "80.00",
            "image_url": "",
            "is_vegetarian": true,
            "is_spicy": true,
            "category_name": "Appetizers",
            "category_id": 1
        }
    ]
}
```

---

### 3. Get Item Detail
**Endpoint:** `GET /menu.php?action=item&id={item_id}`

**Parameters:**
- `id` (required): Menu item ID

**Response:**
```json
{
    "success": true,
    "data": {
        "id": 1,
        "name": "Samosa",
        "description": "Crispy triangular pastry with potato and peas filling",
        "price": "80.00",
        "image_url": "",
        "is_vegetarian": true,
        "is_spicy": true,
        "category_name": "Appetizers",
        "category_id": 1
    }
}
```

**Error Response:**
```json
{
    "success": false,
    "error": "Menu item not found"
}
```

---

## Table API (`tables.php`)

### 1. Get Table Info
**Endpoint:** `GET /tables.php?action=info&id={table_id}`

**Parameters:**
- `id` (required): Table ID

**Response:**
```json
{
    "success": true,
    "data": {
        "id": 1,
        "table_number": 1,
        "capacity": 2,
        "status": "available",
        "qr_code_url": "https://api.qrserver.com/..."
    }
}
```

---

### 2. Get All Tables
**Endpoint:** `GET /tables.php?action=all`

**Response:**
```json
{
    "success": true,
    "data": [
        {
            "id": 1,
            "table_number": 1,
            "capacity": 2,
            "status": "available",
            "qr_code_url": "https://api.qrserver.com/..."
        }
    ]
}
```

---

## Orders API (`orders.php`)

### 1. Get Orders by Table
**Endpoint:** `GET /orders.php?action=by_table&table_id={table_id}`

**Parameters:**
- `table_id` (required): Table ID

**Response:**
```json
{
    "success": true,
    "data": [
        {
            "id": 1,
            "order_number": "ORD-20260201123456-7890",
            "status": "pending",
            "total_amount": "250.00",
            "created_at": "2026-02-01 12:34:56",
            "updated_at": "2026-02-01 12:34:56",
            "table_number": 1
        }
    ]
}
```

---

### 2. Get Active Orders
**Endpoint:** `GET /orders.php?action=active`

**Response:**
```json
{
    "success": true,
    "data": [
        {
            "id": 1,
            "order_number": "ORD-20260201123456-7890",
            "status": "preparing",
            "total_amount": "250.00",
            "created_at": "2026-02-01 12:34:56",
            "table_number": 1,
            "table_id": 1
        }
    ]
}
```

---

### 3. Get Order Detail
**Endpoint:** `GET /orders.php?action=detail&id={order_id}`

**Parameters:**
- `id` (required): Order ID

**Response:**
```json
{
    "success": true,
    "data": {
        "id": 1,
        "order_number": "ORD-20260201123456-7890",
        "status": "pending",
        "total_amount": "250.00",
        "notes": "Extra salt",
        "created_at": "2026-02-01 12:34:56",
        "updated_at": "2026-02-01 12:34:56",
        "table_number": 1,
        "table_id": 1,
        "items": [
            {
                "id": 1,
                "menu_item_id": 5,
                "quantity": 2,
                "unit_price": "125.00",
                "special_instructions": "No onions",
                "status": "pending",
                "name": "Butter Chicken",
                "description": "Creamy tomato-based chicken curry"
            }
        ]
    }
}
```

---

### 4. Create Order
**Endpoint:** `POST /orders.php?action=create`

**Headers:**
```
Content-Type: application/json
```

**Body:**
```json
{
    "table_id": 1,
    "items": [
        {
            "item_id": 5,
            "quantity": 2,
            "price": 125.00,
            "instructions": "No onions"
        }
    ],
    "notes": "Extra salt"
}
```

**Response:**
```json
{
    "success": true,
    "message": "Order created successfully",
    "data": {
        "order_id": 1,
        "order_number": "ORD-20260201123456-7890",
        "total_amount": "250.00"
    }
}
```

**Error Response:**
```json
{
    "success": false,
    "error": "Cart is empty"
}
```

---

### 5. Update Order Status
**Endpoint:** `PUT /orders.php?action=update_status`

**Headers:**
```
Content-Type: application/json
```

**Body:**
```json
{
    "order_id": 1,
    "status": "preparing"
}
```

**Valid Statuses:** `pending`, `confirmed`, `preparing`, `served`, `completed`, `cancelled`

**Response:**
```json
{
    "success": true,
    "message": "Order status updated successfully"
}
```

---

### 6. Update Order Item Status
**Endpoint:** `PUT /orders.php?action=update_item_status`

**Headers:**
```
Content-Type: application/json
```

**Body:**
```json
{
    "item_id": 1,
    "status": "preparing"
}
```

**Valid Statuses:** `pending`, `preparing`, `ready`, `served`

**Response:**
```json
{
    "success": true,
    "message": "Item status updated successfully"
}
```

---

## Admin API (`admin.php`)

### 1. Get Dashboard Data
**Endpoint:** `GET /admin.php?action=dashboard`

**Response:**
```json
{
    "success": true,
    "data": {
        "total_orders": 15,
        "total_revenue": 3750.00,
        "pending_orders": 3,
        "table_status": {
            "available": 7,
            "occupied": 2,
            "reserved": 1,
            "maintenance": 0
        }
    }
}
```

---

### 2. Get All Orders
**Endpoint:** `GET /admin.php?action=all_orders[&status={status}]`

**Parameters:**
- `status` (optional): Filter by status (pending, confirmed, preparing, served, completed, cancelled)

**Response:**
```json
{
    "success": true,
    "data": [
        {
            "id": 1,
            "order_number": "ORD-20260201123456-7890",
            "status": "pending",
            "total_amount": "250.00",
            "created_at": "2026-02-01 12:34:56",
            "updated_at": "2026-02-01 12:34:56",
            "table_number": 1
        }
    ]
}
```

---

### 3. Get Settings
**Endpoint:** `GET /admin.php?action=settings`

**Response:**
```json
{
    "success": true,
    "data": {
        "restaurant_name": "Taste of India",
        "restaurant_email": "info@tasteofindia.com",
        "restaurant_phone": "+91-9876543210",
        "restaurant_address": "123 Main Street, Delhi",
        "currency_symbol": "₹",
        "tax_percentage": "18",
        "delivery_charge": "50"
    }
}
```

---

### 4. Login User
**Endpoint:** `POST /admin.php?action=login`

**Headers:**
```
Content-Type: application/json
```

**Body:**
```json
{
    "username": "admin",
    "password": "admin123"
}
```

**Response:**
```json
{
    "success": true,
    "message": "Login successful",
    "data": {
        "user_id": 1,
        "username": "admin",
        "email": "admin@restaurant.com",
        "role": "admin"
    }
}
```

**Error Response:**
```json
{
    "success": false,
    "error": "Invalid credentials"
}
```

---

## HTTP Status Codes

- `200`: Success
- `201`: Created successfully
- `400`: Bad request (missing/invalid parameters)
- `401`: Unauthorized (invalid credentials)
- `404`: Not found
- `405`: Method not allowed
- `500`: Server error

---

## Rate Limiting

No rate limiting is currently implemented. In production, implement rate limiting to prevent abuse.

---

## Authentication

Currently, only the login endpoint implements authentication checking. For production:
1. Implement JWT tokens
2. Add token validation to all admin endpoints
3. Set token expiration times
4. Implement refresh token mechanism

---

## Error Handling

All endpoints return errors in the following format:

```json
{
    "success": false,
    "error": "Error description"
}
```

Common error messages:
- `"Table ID is required"`
- `"Table not found"`
- `"Cart is empty"`
- `"Invalid status"`
- `"Failed to create order"`
- `"Database connection failed"`

---

## Best Practices

1. **Always validate input** on both client and server side
2. **Use HTTPS** in production
3. **Implement proper error handling**
4. **Log all transactions** for audit purposes
5. **Use prepared statements** to prevent SQL injection
6. **Set appropriate CORS headers**
7. **Implement rate limiting** for production
8. **Use JSON for all API responses**
9. **Provide meaningful error messages**
10. **Document API changes**

---

## Version History

- **v1.0.0** (Feb 2026): Initial release
  - Menu browsing API
  - Order creation and management
  - Admin dashboard APIs
  - Table management APIs

---

For additional support, refer to the main README.md file.
