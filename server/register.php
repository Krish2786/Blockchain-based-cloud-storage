<?php
require_once __DIR__ . '/config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') respond(['error' => 'POST only'], 405);

$body     = getBody();
$username = trim($body['username'] ?? '');
$email    = trim($body['email']    ?? '');
$password = $body['password']      ?? '';

// Validation
if (!$username || !$email || !$password) {
    respond(['error' => 'Username, email and password are required'], 400);
}
if (strlen($username) < 3 || strlen($username) > 50) {
    respond(['error' => 'Username must be 3-50 characters'], 400);
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respond(['error' => 'Invalid email address'], 400);
}
if (strlen($password) < 6) {
    respond(['error' => 'Password must be at least 6 characters'], 400);
}

$db = getDB();

// Check duplicates
$stmt = $db->prepare('SELECT id FROM users WHERE email = ? OR username = ?');
$stmt->execute([$email, $username]);
if ($stmt->fetch()) {
    respond(['error' => 'Email or username already taken'], 409);
}

// Create user (auto-verified)
$hash = password_hash($password, PASSWORD_BCRYPT);

$stmt = $db->prepare(
    'INSERT INTO users (username, email, password_hash, is_verified) VALUES (?, ?, ?, 1)'
);
$stmt->execute([$username, $email, $hash]);

respond([
    'message' => 'Account created! You can now sign in.'
], 201);
