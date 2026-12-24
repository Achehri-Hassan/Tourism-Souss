<?php
declare(strict_types=1);

function respond(array $data, int $status = 200): never
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR);
    exit;
}

function fail(int $status): never
{
    $message = match ($status) {
        400 => 'Invalid request',
        401 => 'Authentication required',
        403 => 'Forbidden',
        404 => 'Not found',
        405 => 'Method not allowed',
        409 => 'Conflict',
        422 => 'Invalid data',
        503 => 'Service unavailable',
        default => 'Request failed',
    };
    respond(['error' => $message], $status);
}

function requireAdmin(): void
{
    if (empty($_SESSION['admin'])) {
        fail(401);
    }
}

function requestData(): array
{
    $contentType = strtolower($_SERVER['CONTENT_TYPE'] ?? '');
    if (str_starts_with($contentType, 'application/json')) {
        try {
            $data = json_decode(file_get_contents('php://input'), true, 512, JSON_THROW_ON_ERROR);
        } catch (JsonException) {
            fail(400);
        }
        if (!is_array($data)) {
            fail(400);
        }
        return $data;
    }
    return $_POST;
}

function database(): PDO
{
    try {
        return new PDO(
            'mysql:host=db;dbname=souss;charset=utf8mb4',
            'souss',
            getenv('DB_PASSWORD') ?: '',
            [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                PDO::ATTR_EMULATE_PREPARES => false,
            ],
        );
    } catch (PDOException $error) {
        error_log($error->getMessage());
        fail(503);
    }
}

$path = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH);
$endpoint = is_string($path) && str_starts_with($path, '/api/')
    ? substr($path, 5)
    : '';
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

if ($endpoint === '') {
    fail(404);
}

session_set_cookie_params([
    'httponly' => true,
    'samesite' => 'Strict',
    'secure' => !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off',
]);
session_start();

require dirname(__DIR__) . '/app/Home.php';
require dirname(__DIR__) . '/app/Manage.php';

if (str_starts_with($endpoint, 'lodging/')) {
    require dirname(__DIR__) . '/app/Lodging.php';
    $route = substr($endpoint, strlen('lodging/'));
    $public = ['hotels' => 'GET', 'hotel' => 'GET', 'availability' => 'GET', 'book' => 'POST'];
    $admin = ['admin' => 'GET', 'bookings' => 'GET', 'commissions' => 'GET', 'statistics' => 'GET', 'save' => 'POST', 'transition' => 'POST', 'pay' => 'POST'];
    $expected = $public[$route] ?? $admin[$route] ?? null;
    if (!$expected) {
        fail(404);
    }
    if ($method !== $expected) {
        header("Allow: $expected");
        fail(405);
    }
    if (isset($admin[$route])) {
        requireAdmin();
    }
    if ($method === 'POST' && ($_SERVER['HTTP_X_SOUSS'] ?? '') !== '1') {
        fail(403);
    }
    session_write_close();
    header('Cache-Control: no-store');
    $db = database();
    $lodging = new Lodging($db);
    try {
        $input = $method === 'POST' ? requestData() : $_GET;
        $result = match ($route) {
            'hotels' => $lodging->hotels($input),
            'hotel' => $lodging->hotel($input),
            'availability' => $lodging->availability($input),
            'book' => $lodging->book($input),
            'admin' => $lodging->administration(),
            'save' => $lodging->save($input),
            'bookings' => $lodging->bookings($input),
            'transition' => $lodging->transition($input),
            'commissions' => $lodging->commissions($input),
            'statistics' => $lodging->statistics(),
            'pay' => $lodging->pay($input),
        };
        respond($result, $route === 'book' ? 201 : 200);
    } catch (DomainException $error) {
        if ($db->inTransaction()) {
            $db->rollBack();
        }
        respond(['error' => $error->getMessage()], $error->getCode());
    } catch (PDOException $error) {
        if ($db->inTransaction()) {
            $db->rollBack();
        }
        error_log($error->getMessage());
        fail($error->getCode() === '23000' ? 409 : 500);
    }
}

if ($method === 'GET') {
    if ($endpoint === 'home') {
        respond((new Home(database()))->catalog(false));
    }
    if ($endpoint === 'admin') {
        requireAdmin();
        respond((new Home(database()))->catalog(true));
    }
    header('Allow: GET, POST');
    fail(404);
}

if ($method !== 'POST') {
    header('Allow: GET, POST');
    fail(405);
}
if (($_SERVER['HTTP_X_SOUSS'] ?? '') !== '1') {
    fail(403);
}

$data = requestData();
if ($endpoint === 'login') {
    $password = getenv('ADMIN_PASSWORD') ?: '';
    if ($password === '') {
        fail(503);
    }
    if (!isset($data['password']) || !is_string($data['password']) || !hash_equals($password, $data['password'])) {
        fail(401);
    }
    session_regenerate_id(true);
    $_SESSION['admin'] = true;
    respond(['ok' => true]);
}

if ($endpoint === 'logout') {
    requireAdmin();
    $_SESSION = [];
    session_destroy();
    respond(['ok' => true]);
}

requireAdmin();
$db = database();

try {
    if ($endpoint === 'save') {
        respond((new Manage($db))->save($data));
    }
    if ($endpoint === 'upload') {
        respond(Manage::upload());
    }
    fail(404);
} catch (PDOException $error) {
    if ($db->inTransaction()) {
        $db->rollBack();
    }
    error_log($error->getMessage());
    fail($error->getCode() === '23000' ? 409 : 500);
}
