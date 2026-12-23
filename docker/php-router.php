<?php
declare(strict_types=1);

$path = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH);

if (is_string($path) && str_starts_with($path, '/uploads/')) {
    $root = realpath('/var/www/html/uploads');
    $file = realpath('/var/www/html/uploads/' . substr($path, 9));
    if ($root === false || $file === false || !str_starts_with($file, $root . DIRECTORY_SEPARATOR) || !is_file($file)) {
        http_response_code(404);
        return true;
    }
    $mime = match (strtolower(pathinfo($file, PATHINFO_EXTENSION))) {
        'jpg', 'jpeg' => 'image/jpeg',
        'png' => 'image/png',
        'webp' => 'image/webp',
        default => 'application/octet-stream',
    };
    header('Content-Type: ' . $mime);
    header('X-Content-Type-Options: nosniff');
    readfile($file);
    return true;
}

if (is_string($path) && str_starts_with($path, '/api/')) {
    require '/var/www/html/public/index.php';
    return true;
}

http_response_code(404);
return true;
