<?php
/**
 * Orders API Endpoints
 * Handles order creation, updates, and retrieval
 */

require_once '../config.php';

$method = $_SERVER['REQUEST_METHOD'];
$action = isset($_GET['action']) ? $_GET['action'] : '';

try {
    switch ($method) {
        case 'GET':
            handleGetRequest($action);
            break;
        case 'POST':
            handlePostRequest($action);
            break;
        case 'PUT':
            handlePutRequest($action);
            break;
        default:
            sendResponse(['error' => 'Method not allowed'], 405);
    }
} catch (Exception $e) {
    sendResponse(['error' => $e->getMessage()], 500);
}

/**
 * Handle GET requests for orders
 */
function handleGetRequest($action) {
    switch ($action) {
        case 'by_table':
            getOrdersByTable();
            break;
        case 'detail':
            getOrderDetail();
            break;
        case 'active':
            getActiveOrders();
            break;
        default:
            sendResponse(['error' => 'Invalid action'], 400);
    }
}

/**
 * Handle POST requests
 */
function handlePostRequest($action) {
    switch ($action) {
        case 'create':
            createOrder();
            break;
        default:
            sendResponse(['error' => 'Invalid action'], 400);
    }
}

/**
 * Handle PUT requests
 */
function handlePutRequest($action) {
    switch ($action) {
        case 'update_status':
            updateOrderStatus();
            break;
        case 'update_item_status':
            updateItemStatus();
            break;
        default:
            sendResponse(['error' => 'Invalid action'], 400);
    }
}

/**
 * Get orders by table
 */
function getOrdersByTable() {
    $tableId = isset($_GET['table_id']) ? intval($_GET['table_id']) : 0;
    
    if ($tableId === 0) {
        sendResponse(['error' => 'Table ID is required'], 400);
    }
    
    $query = "SELECT o.id, o.order_number, o.status, o.total_amount, 
                    o.created_at, o.updated_at, t.table_number
             FROM orders o
             JOIN tables t ON o.table_id = t.id
             WHERE o.table_id = ?
             ORDER BY o.created_at DESC";
    
    $result = executeQuery($query, [$tableId], 'i');
    
    sendResponse([
        'success' => true,
        'data' => $result
    ]);
}

/**
 * Get active orders (pending and preparing)
 */
function getActiveOrders() {
    $query = "SELECT o.id, o.order_number, o.status, o.total_amount, 
                    o.created_at, t.table_number, o.table_id
             FROM orders o
             JOIN tables t ON o.table_id = t.id
             WHERE o.status IN ('pending', 'confirmed', 'preparing')
             ORDER BY o.created_at ASC";
    
    $result = executeQuery($query);
    
    sendResponse([
        'success' => true,
        'data' => $result
    ]);
}

/**
 * Get order details with items
 */
function getOrderDetail() {
    $orderId = isset($_GET['id']) ? intval($_GET['id']) : 0;
    
    if ($orderId === 0) {
        sendResponse(['error' => 'Order ID is required'], 400);
    }
    
    // Get order info
    $query = "SELECT o.id, o.order_number, o.status, o.total_amount, o.notes,
                    o.created_at, o.updated_at, t.table_number, o.table_id
             FROM orders o
             JOIN tables t ON o.table_id = t.id
             WHERE o.id = ?";
    
    $orderResult = executeQuery($query, [$orderId], 'i');
    
    if (empty($orderResult)) {
        sendResponse(['error' => 'Order not found'], 404);
    }
    
    // Get order items
    $itemsQuery = "SELECT oi.id, oi.menu_item_id, oi.quantity, oi.unit_price, 
                          oi.special_instructions, oi.status,
                          mi.name, mi.description
                  FROM order_items oi
                  JOIN menu_items mi ON oi.menu_item_id = mi.id
                  WHERE oi.order_id = ?";
    
    $itemsResult = executeQuery($itemsQuery, [$orderId], 'i');
    
    $order = $orderResult[0];
    $order['items'] = $itemsResult;
    
    sendResponse([
        'success' => true,
        'data' => $order
    ]);
}

/**
 * Create new order
 */
function createOrder() {
    $input = json_decode(file_get_contents("php://input"), true);
    
    $tableId = isset($input['table_id']) ? intval($input['table_id']) : 0;
    $items = isset($input['items']) ? $input['items'] : [];
    
    if ($tableId === 0 || empty($items)) {
        sendResponse(['error' => 'Table ID and items are required'], 400);
    }
    
    // Generate order number
    $orderNumber = 'ORD-' . date('YmdHis') . '-' . rand(1000, 9999);
    
    // Calculate total
    $totalAmount = 0;
    foreach ($items as $item) {
        $totalAmount += ($item['price'] * $item['quantity']);
    }
    
    // Get table number
    $tableQuery = "SELECT table_number FROM tables WHERE id = ?";
    $tableResult = executeQuery($tableQuery, [$tableId], 'i');
    
    if (empty($tableResult)) {
        sendResponse(['error' => 'Table not found'], 404);
    }
    
    $tableNumber = $tableResult[0]['table_number'];
    
    // Insert order
    $orderQuery = "INSERT INTO orders (table_id, table_number, order_number, total_amount, status, notes)
                   VALUES (?, ?, ?, ?, 'pending', ?)";
    
    $notes = isset($input['notes']) ? $input['notes'] : '';
    $orderId = insertData($orderQuery, [$tableId, $tableNumber, $orderNumber, $totalAmount, $notes], 'isssss');
    
    if (!$orderId) {
        sendResponse(['error' => 'Failed to create order'], 500);
    }
    
    // Insert order items
    $itemQuery = "INSERT INTO order_items (order_id, menu_item_id, quantity, unit_price, special_instructions, status)
                  VALUES (?, ?, ?, ?, ?, 'pending')";
    
    foreach ($items as $item) {
        $menuItemId = intval($item['item_id']);
        $quantity = intval($item['quantity']);
        $unitPrice = floatval($item['price']);
        $instructions = isset($item['instructions']) ? $item['instructions'] : '';
        
        insertData($itemQuery, [$orderId, $menuItemId, $quantity, $unitPrice, $instructions], 'iiidd');
    }
    
    // Update table status to occupied
    $updateTableQuery = "UPDATE tables SET status = 'occupied' WHERE id = ?";
    updateData($updateTableQuery, [$tableId], 'i');
    
    sendResponse([
        'success' => true,
        'message' => 'Order created successfully',
        'data' => [
            'order_id' => $orderId,
            'order_number' => $orderNumber,
            'total_amount' => $totalAmount
        ]
    ], 201);
}

/**
 * Update order status
 */
function updateOrderStatus() {
    $input = json_decode(file_get_contents("php://input"), true);
    
    $orderId = isset($input['order_id']) ? intval($input['order_id']) : 0;
    $status = isset($input['status']) ? $input['status'] : '';
    
    if ($orderId === 0 || empty($status)) {
        sendResponse(['error' => 'Order ID and status are required'], 400);
    }
    
    $validStatuses = ['pending', 'confirmed', 'preparing', 'served', 'completed', 'cancelled'];
    
    if (!in_array($status, $validStatuses)) {
        sendResponse(['error' => 'Invalid status'], 400);
    }
    
    $query = "UPDATE orders SET status = ? WHERE id = ?";
    
    if (updateData($query, [$status, $orderId], 'si')) {
        // If order is completed or cancelled, mark table as available
        if ($status === 'completed' || $status === 'cancelled') {
            $tableQuery = "UPDATE tables SET status = 'available' 
                          WHERE id = (SELECT table_id FROM orders WHERE id = ?)";
            updateData($tableQuery, [$orderId], 'i');
        }
        
        sendResponse([
            'success' => true,
            'message' => 'Order status updated successfully'
        ]);
    } else {
        sendResponse(['error' => 'Failed to update order status'], 500);
    }
}

/**
 * Update order item status
 */
function updateItemStatus() {
    $input = json_decode(file_get_contents("php://input"), true);
    
    $itemId = isset($input['item_id']) ? intval($input['item_id']) : 0;
    $status = isset($input['status']) ? $input['status'] : '';
    
    if ($itemId === 0 || empty($status)) {
        sendResponse(['error' => 'Item ID and status are required'], 400);
    }
    
    $validStatuses = ['pending', 'preparing', 'ready', 'served'];
    
    if (!in_array($status, $validStatuses)) {
        sendResponse(['error' => 'Invalid status'], 400);
    }
    
    $query = "UPDATE order_items SET status = ? WHERE id = ?";
    
    if (updateData($query, [$status, $itemId], 'si')) {
        sendResponse([
            'success' => true,
            'message' => 'Item status updated successfully'
        ]);
    } else {
        sendResponse(['error' => 'Failed to update item status'], 500);
    }
}

?>
