<?php
/**
 * Menu API Endpoints
 * Handles menu retrieval, categories, and menu items
 */

require_once '../config.php';

$method = $_SERVER['REQUEST_METHOD'];
$action = isset($_GET['action']) ? $_GET['action'] : '';

try {
    switch ($method) {
        case 'GET':
            handleGetRequest($action);
            break;
        default:
            sendResponse(['error' => 'Method not allowed'], 405);
    }
} catch (Exception $e) {
    sendResponse(['error' => $e->getMessage()], 500);
}

/**
 * Handle GET requests for menu
 */
function handleGetRequest($action) {
    switch ($action) {
        case 'categories':
            getCategories();
            break;
        case 'items':
            getMenuItems();
            break;
        case 'item':
            getMenuItemDetail();
            break;
        default:
            getCategories();
    }
}

/**
 * Get all categories
 */
function getCategories() {
    $query = "SELECT id, name, description, image_url, display_order 
              FROM categories 
              WHERE is_active = TRUE 
              ORDER BY display_order ASC";
    
    $result = executeQuery($query);
    
    sendResponse([
        'success' => true,
        'data' => $result
    ]);
}

/**
 * Get menu items by category
 */
function getMenuItems() {
    $categoryId = isset($_GET['category_id']) ? intval($_GET['category_id']) : 0;
    
    if ($categoryId === 0) {
        // Get all items
        $query = "SELECT mi.id, mi.name, mi.description, mi.price, mi.image_url, 
                        mi.is_vegetarian, mi.is_spicy, mi.display_order,
                        c.name as category_name, c.id as category_id
                 FROM menu_items mi
                 JOIN categories c ON mi.category_id = c.id
                 WHERE mi.is_available = TRUE
                 ORDER BY c.display_order ASC, mi.display_order ASC";
        
        $result = executeQuery($query);
    } else {
        // Get items for specific category
        $query = "SELECT id, name, description, price, image_url, 
                        is_vegetarian, is_spicy, display_order
                 FROM menu_items
                 WHERE category_id = ? AND is_available = TRUE
                 ORDER BY display_order ASC";
        
        $result = executeQuery($query, [$categoryId], 'i');
    }
    
    sendResponse([
        'success' => true,
        'data' => $result
    ]);
}

/**
 * Get specific menu item details
 */
function getMenuItemDetail() {
    $itemId = isset($_GET['id']) ? intval($_GET['id']) : 0;
    
    if ($itemId === 0) {
        sendResponse(['error' => 'Item ID is required'], 400);
    }
    
    $query = "SELECT mi.id, mi.name, mi.description, mi.price, mi.image_url, 
                    mi.is_vegetarian, mi.is_spicy,
                    c.name as category_name, c.id as category_id
             FROM menu_items mi
             JOIN categories c ON mi.category_id = c.id
             WHERE mi.id = ? AND mi.is_available = TRUE";
    
    $result = executeQuery($query, [$itemId], 'i');
    
    if (empty($result)) {
        sendResponse(['error' => 'Menu item not found'], 404);
    }
    
    sendResponse([
        'success' => true,
        'data' => $result[0]
    ]);
}

?>
