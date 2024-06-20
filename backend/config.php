<?php
/**
 * Database Configuration and Connection
 * Secure database connection with prepared statements
 */

// Database configuration
define('DB_HOST', 'localhost');
define('DB_USER', 'root');
define('DB_PASS', '');
define('DB_NAME', 'restaurant_db');
define('DB_CHARSET', 'utf8mb4');

// Environment settings
define('ENVIRONMENT', 'development'); // development or production
define('DEBUG', true);

// Security headers
header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: DENY');
header('X-XSS-Protection: 1; mode=block');

// Set CORS headers
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');
header('Content-Type: application/json');

// Handle preflight requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Create database connection
try {
    $mysqli = new mysqli(
        DB_HOST,
        DB_USER,
        DB_PASS,
        DB_NAME
    );

    // Set charset
    if (!$mysqli->set_charset(DB_CHARSET)) {
        throw new Exception("Error loading character set utf8mb4");
    }

    // Check connection
    if ($mysqli->connect_error) {
        throw new Exception("Connection failed: " . $mysqli->connect_error);
    }

} catch (Exception $e) {
    if (DEBUG) {
        echo json_encode(['error' => $e->getMessage()]);
    } else {
        echo json_encode(['error' => 'Database connection failed']);
    }
    exit();
}

/**
 * Function to execute prepared statements safely
 * @param string $query SQL query with placeholders
 * @param array $params Parameters to bind
 * @param string $types Data types (i=int, s=string, d=double)
 * @return array|false Result array or false on failure
 */
function executeQuery($query, $params = [], $types = '') {
    global $mysqli;
    
    $stmt = $mysqli->prepare($query);
    
    if (!$stmt) {
        return false;
    }
    
    if (!empty($params) && !empty($types)) {
        $stmt->bind_param($types, ...$params);
    }
    
    if (!$stmt->execute()) {
        return false;
    }
    
    $result = $stmt->get_result();
    return $result->fetch_all(MYSQLI_ASSOC);
}

/**
 * Function to insert data with prepared statements
 * @return mixed Last inserted ID or false
 */
function insertData($query, $params = [], $types = '') {
    global $mysqli;
    
    $stmt = $mysqli->prepare($query);
    
    if (!$stmt) {
        return false;
    }
    
    if (!empty($params) && !empty($types)) {
        $stmt->bind_param($types, ...$params);
    }
    
    if (!$stmt->execute()) {
        return false;
    }
    
    return $mysqli->insert_id;
}

/**
 * Function for UPDATE or DELETE operations
 * @return bool Success or failure
 */
function updateData($query, $params = [], $types = '') {
    global $mysqli;
    
    $stmt = $mysqli->prepare($query);
    
    if (!$stmt) {
        return false;
    }
    
    if (!empty($params) && !empty($types)) {
        $stmt->bind_param($types, ...$params);
    }
    
    return $stmt->execute();
}

/**
 * Function to send JSON response
 */
function sendResponse($data, $statusCode = 200) {
    http_response_code($statusCode);
    echo json_encode($data);
    exit();
}

?>
