<?php
require_once __DIR__ . '/config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') respond(['error' => 'POST only'], 405);

$body  = getBody();
$email = trim($body['email'] ?? '');
$code  = trim($body['code']  ?? '');

if (!$email || !$code) {
    respond(['error' => 'Email and verification code are required'], 400);
}

$db   = getDB();
$stmt = $db->prepare('SELECT * FROM users WHERE email = ?');
$stmt->execute([$email]);
$user = $stmt->fetch(PDO::FETCH_ASSOC);

if (!$user) {
    respond(['error' => 'User not found'], 404);
}
if ($user['is_verified']) {
    respond(['message' => 'Account already verified']);
}
if ($user['verification_code'] !== $code) {
    respond(['error' => 'Invalid verification code'], 400);
}

$stmt = $db->prepare('UPDATE users SET is_verified = 1, verification_code = NULL WHERE id = ?');
$stmt->execute([$user['id']]);

respond(['message' => 'Email verified successfully! You can now log in.']);
