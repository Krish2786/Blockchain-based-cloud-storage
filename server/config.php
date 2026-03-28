<?php
// CORS – allow React dev server (any localhost port)
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if (preg_match('/^http:\/\/localhost:\d+$/', $origin)) {
    header("Access-Control-Allow-Origin: $origin");
} else {
    header('Access-Control-Allow-Origin: http://localhost:3000');
}
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');
header('Access-Control-Allow-Credentials: true');
header('Content-Type: application/json');

// Handle preflight
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

// SQLite database (file-based, no MySQL needed)
function getDB() {
    static $pdo = null;
    if ($pdo === null) {
        $dbPath = __DIR__ . '/blockbox.db';
        $isNew = !file_exists($dbPath);
        try {
            $pdo = new PDO('sqlite:' . $dbPath, null, null, [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION
            ]);
            $pdo->exec('PRAGMA journal_mode=WAL');
            if ($isNew) {
                $pdo->exec('
                    CREATE TABLE IF NOT EXISTS users (
                        id              INTEGER PRIMARY KEY AUTOINCREMENT,
                        username        TEXT NOT NULL UNIQUE,
                        email           TEXT NOT NULL UNIQUE,
                        password_hash   TEXT NOT NULL,
                        wallet_address  TEXT DEFAULT NULL,
                        avatar_url      TEXT DEFAULT NULL,
                        is_verified     INTEGER DEFAULT 0,
                        verification_code TEXT DEFAULT NULL,
                        auth_token      TEXT DEFAULT NULL,
                        created_at      TEXT DEFAULT (datetime(\'now\')),
                        updated_at      TEXT DEFAULT (datetime(\'now\'))
                    )
                ');
            }
        } catch (PDOException $e) {
            http_response_code(500);
            echo json_encode(['error' => 'Database connection failed: ' . $e->getMessage()]);
            exit;
        }
    }
    return $pdo;
}

// JSON body helper
function getBody() {
    return json_decode(file_get_contents('php://input'), true) ?? [];
}

// Generate random token
function generateToken($length = 64) {
    return bin2hex(random_bytes($length / 2));
}

// Authenticate request – returns user row or null
function authenticate() {
    $header = $_SERVER['HTTP_AUTHORIZATION'] ?? '';
    if (!preg_match('/^Bearer\s+(.+)$/i', $header, $m)) return null;
    $token = $m[1];
    $stmt = getDB()->prepare('SELECT * FROM users WHERE auth_token = ?');
    $stmt->execute([$token]);
    return $stmt->fetch(PDO::FETCH_ASSOC) ?: null;
}

// Send JSON response
function respond($data, $code = 200) {
    http_response_code($code);
    echo json_encode($data);
    exit;
}
