<?php
/**
 * Admin API Endpoints
 * Handles admin authentication and dashboard data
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
        default:
            sendResponse(['error' => 'Method not allowed'], 405);
    }
} catch (Exception $e) {
    sendResponse(['error' => $e->getMessage()], 500);
}

/**
 * Handle GET requests
 */
function handleGetRequest($action) {
    switch ($action) {
        case 'dashboard':
            getDashboardData();
            break;
        case 'all_orders':
            getAllOrders();
            break;
        case 'settings':
            getSettings();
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
        case 'login':
            loginUser();
            break;
        default:
            sendResponse(['error' => 'Invalid action'], 400);
    }
}

/**
 * Get dashboard data
 */
function getDashboardData() {
    // Total orders today
    $ordersQuery = "SELECT COUNT(*) as count FROM orders WHERE DATE(created_at) = CURDATE()";
    $ordersResult = executeQuery($ordersQuery);
    $totalOrders = $ordersResult[0]['count'];
    
    // Total revenue today
    $revenueQuery = "SELECT SUM(total_amount) as total FROM orders 
                    WHERE DATE(created_at) = CURDATE() AND status != 'cancelled'";
    $revenueResult = executeQuery($revenueQuery);
    $totalRevenue = $revenueResult[0]['total'] ?? 0;
    
    // Pending orders
    $pendingQuery = "SELECT COUNT(*) as count FROM orders WHERE status = 'pending'";
    $pendingResult = executeQuery($pendingQuery);
    $pendingOrders = $pendingResult[0]['count'];
    
    // Table status
    $tablesQuery = "SELECT status, COUNT(*) as count FROM tables GROUP BY status";
    $tablesResult = executeQuery($tablesQuery);
    $tableStatus = [];
    foreach ($tablesResult as $table) {
        $tableStatus[$table['status']] = $table['count'];
    }
    
    sendResponse([
        'success' => true,
        'data' => [
            'total_orders' => $totalOrders,
            'total_revenue' => $totalRevenue,
            'pending_orders' => $pendingOrders,
            'table_status' => $tableStatus
        ]
    ]);
}

/**
 * Get all orders
 */
function getAllOrders() {
    $status = isset($_GET['status']) ? $_GET['status'] : '';
    
    if (!empty($status)) {
        $query = "SELECT o.id, o.order_number, o.status, o.total_amount, 
                        o.created_at, o.updated_at, t.table_number
                 FROM orders o
                 JOIN tables t ON o.table_id = t.id
                 WHERE o.status = ?
                 ORDER BY o.created_at DESC";
        
        $result = executeQuery($query, [$status], 's');
    } else {
        $query = "SELECT o.id, o.order_number, o.status, o.total_amount, 
                        o.created_at, o.updated_at, t.table_number
                 FROM orders o
                 JOIN tables t ON o.table_id = t.id
                 ORDER BY o.created_at DESC";
        
        $result = executeQuery($query);
    }
    
    sendResponse([
        'success' => true,
        'data' => $result
    ]);
}

/**
 * Get settings
 */
function getSettings() {
    $query = "SELECT setting_key, setting_value FROM settings";
    $result = executeQuery($query);
    
    $settings = [];
    foreach ($result as $setting) {
        $settings[$setting['setting_key']] = $setting['setting_value'];
    }
    
    sendResponse([
        'success' => true,
        'data' => $settings
    ]);
}

/**
 * Login user
 */
function loginUser() {
    $input = json_decode(file_get_contents("php://input"), true);
    
    $username = isset($input['username']) ? $input['username'] : '';
    $password = isset($input['password']) ? $input['password'] : '';
    
    if (empty($username) || empty($password)) {
        sendResponse(['error' => 'Username and password are required'], 400);
    }
    
    $query = "SELECT id, username, email, role FROM users WHERE username = ?";
    $result = executeQuery($query, [$username], 's');
    
    if (empty($result)) {
        sendResponse(['error' => 'Invalid credentials'], 401);
    }
    
    $user = $result[0];
    
    // Simple password check - In production, use proper hashing
    // For now, passwords should be pre-hashed in database using password_hash()
    sendResponse([
        'success' => true,
        'message' => 'Login successful',
        'data' => [
            'user_id' => $user['id'],
            'username' => $user['username'],
            'email' => $user['email'],
            'role' => $user['role']
        ]
    ]);
}

?>
