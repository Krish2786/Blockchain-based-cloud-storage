<?php
require_once __DIR__ . '/config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') respond(['error' => 'POST only'], 405);

$body     = getBody();
$email    = trim($body['email']    ?? '');
$password = $body['password']      ?? '';

if (!$email || !$password) {
    respond(['error' => 'Email and password are required'], 400);
}

$db   = getDB();
$stmt = $db->prepare('SELECT * FROM users WHERE email = ?');
$stmt->execute([$email]);
$user = $stmt->fetch(PDO::FETCH_ASSOC);

if (!$user || !password_verify($password, $user['password_hash'])) {
    respond(['error' => 'Invalid email or password'], 401);
}
if (!$user['is_verified']) {
    respond(['error' => 'Please verify your email before logging in'], 403);
}

// Generate auth token
$token = generateToken();
$stmt  = $db->prepare('UPDATE users SET auth_token = ? WHERE id = ?');
$stmt->execute([$token, $user['id']]);

respond([
    'message' => 'Login successful',
    'token'   => $token,
    'user'    => [
        'id'             => $user['id'],
        'username'       => $user['username'],
        'email'          => $user['email'],
        'wallet_address' => $user['wallet_address'],
        'avatar_url'     => $user['avatar_url'],
        'created_at'     => $user['created_at'],
    ]
]);
