<?php
require_once __DIR__ . '/config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') respond(['error' => 'POST only'], 405);

$user = authenticate();
if (!$user) respond(['error' => 'Unauthorized'], 401);

$db = getDB();
$stmt = $db->prepare('UPDATE users SET auth_token = NULL WHERE id = ?');
$stmt->execute([$user['id']]);

respond(['message' => 'Logged out']);
