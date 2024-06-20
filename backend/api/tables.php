<?php
/**
 * Table API Endpoints
 * Handles table information and QR code details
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
 * Handle GET requests for tables
 */
function handleGetRequest($action) {
    switch ($action) {
        case 'info':
            getTableInfo();
            break;
        case 'all':
            getAllTables();
            break;
        default:
            getTableInfo();
    }
}

/**
 * Get specific table information
 */
function getTableInfo() {
    $tableId = isset($_GET['id']) ? intval($_GET['id']) : 0;
    
    if ($tableId === 0) {
        sendResponse(['error' => 'Table ID is required'], 400);
    }
    
    $query = "SELECT id, table_number, capacity, status, qr_code_url
             FROM tables
             WHERE id = ?";
    
    $result = executeQuery($query, [$tableId], 'i');
    
    if (empty($result)) {
        sendResponse(['error' => 'Table not found'], 404);
    }
    
    sendResponse([
        'success' => true,
        'data' => $result[0]
    ]);
}

/**
 * Get all tables
 */
function getAllTables() {
    $query = "SELECT id, table_number, capacity, status, qr_code_url
             FROM tables
             ORDER BY table_number ASC";
    
    $result = executeQuery($query);
    
    sendResponse([
        'success' => true,
        'data' => $result
    ]);
}

?>
