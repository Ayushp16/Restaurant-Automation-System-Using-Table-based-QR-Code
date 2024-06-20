-- Sample data for Restaurant Automation System

-- Insert users
INSERT INTO users (username, email, password, role) VALUES
('admin', 'admin@restaurant.com', '$2y$10$abcdefghijklmnopqrstuvwxyz1234567890', 'admin'),
('staff1', 'staff1@restaurant.com', '$2y$10$abcdefghijklmnopqrstuvwxyz1234567890', 'staff'),
('staff2', 'staff2@restaurant.com', '$2y$10$abcdefghijklmnopqrstuvwxyz1234567890', 'staff');

-- Insert categories
INSERT INTO categories (name, description, display_order, is_active) VALUES
('Appetizers', 'Starters and appetizers', 1, TRUE),
('Main Course', 'Main course dishes', 2, TRUE),
('Vegetarian', 'Vegetarian dishes', 3, TRUE),
('Desserts', 'Sweet treats and desserts', 4, TRUE),
('Beverages', 'Drinks and beverages', 5, TRUE);

-- Insert menu items
INSERT INTO menu_items (category_id, name, description, price, is_vegetarian, is_spicy, display_order, is_available) VALUES
-- Appetizers
(1, 'Samosa', 'Crispy triangular pastry with potato and peas filling', 80.00, TRUE, TRUE, 1, TRUE),
(1, 'Spring Rolls', 'Crispy rolls with vegetable and chicken filling', 120.00, FALSE, FALSE, 2, TRUE),
(1, 'Paneer Tikka', 'Grilled cottage cheese cubes with spices', 150.00, TRUE, TRUE, 3, TRUE),
(1, 'Chicken Wings', 'Spicy and tender chicken wings', 180.00, FALSE, TRUE, 4, TRUE),

-- Main Course
(2, 'Butter Chicken', 'Creamy tomato-based chicken curry', 280.00, FALSE, FALSE, 1, TRUE),
(2, 'Tandoori Chicken', 'Marinated chicken cooked in tandoor', 320.00, FALSE, TRUE, 2, TRUE),
(2, 'Lamb Biryani', 'Fragrant rice cooked with tender lamb', 350.00, FALSE, FALSE, 3, TRUE),
(2, 'Mutton Rogan Josh', 'Slow-cooked mutton in aromatic gravy', 380.00, FALSE, TRUE, 4, TRUE),

-- Vegetarian
(3, 'Paneer Butter Masala', 'Cottage cheese in creamy tomato sauce', 260.00, TRUE, FALSE, 1, TRUE),
(3, 'Chana Masala', 'Spiced chickpea curry', 180.00, TRUE, TRUE, 2, TRUE),
(3, 'Vegetable Biryani', 'Mixed vegetables with aromatic rice', 220.00, TRUE, FALSE, 3, TRUE),
(3, 'Aloo Gobi', 'Potato and cauliflower curry', 150.00, TRUE, TRUE, 4, TRUE),

-- Desserts
(4, 'Gulab Jamun', 'Soft milk solids in sugar syrup', 80.00, TRUE, FALSE, 1, TRUE),
(4, 'Rasgulla', 'Soft cheese balls in light sugar syrup', 100.00, TRUE, FALSE, 2, TRUE),
(4, 'Ice Cream', 'Vanilla or Chocolate ice cream', 120.00, TRUE, FALSE, 3, TRUE),
(4, 'Kheer', 'Rice pudding with condensed milk', 110.00, TRUE, FALSE, 4, TRUE),

-- Beverages
(5, 'Mango Lassi', 'Yogurt-based mango drink', 90.00, TRUE, FALSE, 1, TRUE),
(5, 'Iced Tea', 'Refreshing iced tea', 60.00, TRUE, FALSE, 2, TRUE),
(5, 'Coca Cola', 'Soft drink', 50.00, TRUE, FALSE, 3, TRUE),
(5, 'Fresh Juice', 'Orange or Pineapple juice', 80.00, TRUE, FALSE, 4, TRUE);

-- Insert tables
INSERT INTO tables (table_number, capacity, status) VALUES
(1, 2, 'available'),
(2, 2, 'available'),
(3, 4, 'available'),
(4, 4, 'available'),
(5, 6, 'available'),
(6, 8, 'available'),
(7, 2, 'available'),
(8, 4, 'available'),
(9, 6, 'available'),
(10, 4, 'available');

-- Insert settings
INSERT INTO settings (setting_key, setting_value, description) VALUES
('restaurant_name', 'Taste of India', 'Restaurant name'),
('restaurant_phone', '+91-9876543210', 'Restaurant phone number'),
('restaurant_email', 'info@tasteofindia.com', 'Restaurant email'),
('restaurant_address', '123 Main Street, Delhi', 'Restaurant address'),
('currency_symbol', '₹', 'Currency symbol'),
('tax_percentage', '18', 'GST/Tax percentage'),
('delivery_charge', '50', 'Delivery charge');
