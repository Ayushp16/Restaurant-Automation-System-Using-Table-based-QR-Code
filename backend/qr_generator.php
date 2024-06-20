<?php
/**
 * QR Code Generator Utility
 * Generates QR codes for restaurant tables
 */

/**
 * Generate QR code for table
 * Uses external API: qr-server.com (no library required)
 * 
 * @param int $tableId Table ID
 * @param int $tableNumber Table Number
 * @return string URL to generated QR code
 */
function generateQRCodeForTable($tableId, $tableNumber) {
    // Data to encode in QR code - URL to access menu from that table
    $baseUrl = isset($_SERVER['HTTPS']) && $_SERVER['HTTPS'] === 'on' ? 'https://' : 'http://';
    $baseUrl .= $_SERVER['HTTP_HOST'];
    $baseUrl .= dirname($_SERVER['PHP_SELF']);
    $baseUrl = str_replace('/backend/api', '', $baseUrl);
    
    $menuUrl = $baseUrl . '/frontend/index.html?table=' . $tableId;
    
    // Use qr-server.com API to generate QR code
    $qrUrl = 'https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=' . urlencode($menuUrl);
    
    return $qrUrl;
}

/**
 * Generate QR code image file and save locally
 * 
 * @param int $tableId Table ID
 * @param string $outputPath Path to save QR code
 * @return bool Success or failure
 */
function generateAndSaveQRCode($tableId, $outputPath) {
    try {
        $baseUrl = isset($_SERVER['HTTPS']) && $_SERVER['HTTPS'] === 'on' ? 'https://' : 'http://';
        $baseUrl .= $_SERVER['HTTP_HOST'];
        $baseUrl .= dirname($_SERVER['PHP_SELF']);
        $baseUrl = str_replace('/backend/api', '', $baseUrl);
        
        $menuUrl = $baseUrl . '/frontend/index.html?table=' . $tableId;
        
        $qrUrl = 'https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=' . urlencode($menuUrl);
        
        // Create directory if it doesn't exist
        $dir = dirname($outputPath);
        if (!is_dir($dir)) {
            mkdir($dir, 0755, true);
        }
        
        // Download and save QR code
        $qrContent = file_get_contents($qrUrl);
        if ($qrContent === false) {
            return false;
        }
        
        return file_put_contents($outputPath, $qrContent) !== false;
    } catch (Exception $e) {
        return false;
    }
}

/**
 * Generate QR codes for all tables
 * 
 * @param mysqli $mysqli Database connection
 * @return array Array of table IDs with QR code URLs
 */
function generateQRCodesForAllTables($mysqli) {
    try {
        $query = "SELECT id, table_number FROM tables ORDER BY table_number";
        $result = $mysqli->query($query);
        
        $qrCodes = [];
        
        while ($row = $result->fetch_assoc()) {
            $tableId = $row['id'];
            $qrUrl = generateQRCodeForTable($tableId, $row['table_number']);
            
            // Update database with QR code URL
            $updateQuery = "UPDATE tables SET qr_code_url = ? WHERE id = ?";
            $stmt = $mysqli->prepare($updateQuery);
            $stmt->bind_param('si', $qrUrl, $tableId);
            $stmt->execute();
            
            $qrCodes[$tableId] = [
                'table_number' => $row['table_number'],
                'qr_url' => $qrUrl
            ];
        }
        
        return $qrCodes;
    } catch (Exception $e) {
        return [];
    }
}

?>
