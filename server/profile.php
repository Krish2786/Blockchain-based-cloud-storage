<?php
require_once __DIR__ . '/config.php';

$user = authenticate();
if (!$user) respond(['error' => 'Unauthorized'], 401);

$db = getDB();

// ── GET  → return profile ──────────────────────────────
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    respond([
        'user' => [
            'id'             => $user['id'],
            'username'       => $user['username'],
            'email'          => $user['email'],
            'wallet_address' => $user['wallet_address'],
            'avatar_url'     => $user['avatar_url'],
            'created_at'     => $user['created_at'],
        ]
    ]);
}

// ── PUT  → update profile ──────────────────────────────
if ($_SERVER['REQUEST_METHOD'] === 'PUT') {
    $body = getBody();

    $fields = [];
    $params = [];

    if (isset($body['username']) && trim($body['username'])) {
        $newName = trim($body['username']);
        // Check uniqueness
        $chk = $db->prepare('SELECT id FROM users WHERE username = ? AND id != ?');
        $chk->execute([$newName, $user['id']]);
        if ($chk->fetch()) respond(['error' => 'Username already taken'], 409);
        $fields[] = 'username = ?';
        $params[] = $newName;
    }

    if (isset($body['wallet_address'])) {
        $fields[] = 'wallet_address = ?';
        $params[] = trim($body['wallet_address']) ?: null;
    }

    if (isset($body['avatar_url'])) {
        $fields[] = 'avatar_url = ?';
        $params[] = trim($body['avatar_url']) ?: null;
    }

    if (isset($body['password']) && $body['password']) {
        if (strlen($body['password']) < 6) {
            respond(['error' => 'Password must be at least 6 characters'], 400);
        }
        $fields[] = 'password_hash = ?';
        $params[] = password_hash($body['password'], PASSWORD_BCRYPT);
    }

    if (empty($fields)) respond(['error' => 'Nothing to update'], 400);

    $params[] = $user['id'];
    $sql = 'UPDATE users SET ' . implode(', ', $fields) . ' WHERE id = ?';
    $db->prepare($sql)->execute($params);

    // Return updated user
    $stmt = $db->prepare('SELECT * FROM users WHERE id = ?');
    $stmt->execute([$user['id']]);
    $updated = $stmt->fetch(PDO::FETCH_ASSOC);

    respond([
        'message' => 'Profile updated',
        'user' => [
            'id'             => $updated['id'],
            'username'       => $updated['username'],
            'email'          => $updated['email'],
            'wallet_address' => $updated['wallet_address'],
            'avatar_url'     => $updated['avatar_url'],
            'created_at'     => $updated['created_at'],
        ]
    ]);
}

respond(['error' => 'Method not allowed'], 405);
