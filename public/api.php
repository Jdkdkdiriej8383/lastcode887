<?php
// public/api.php — бэкенд админ-панели загрузки сайтов-подарков на поддомены *.mrjdk.ru
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');

const ADMIN_SECRET = 'ADMIN_SECRET';
const PROJECTS_FILE = __DIR__ . '/projects.json';
const MESSAGES_FILE = __DIR__ . '/messages.json';
// На сервере opencode-box: /home/admin/web/mrjdk.ru/subdomains
const SUBDOMAINS_BASE = getenv('SUBDOMAINS_BASE') ?: '/home/admin/web/mrjdk.ru/subdomains';

// Telegram уведомление о новой заявке
const TELEGRAM_BOT_TOKEN = '9163019615:AAExUf_CVWr43dkpUf2l9bJECPAFfSZF8oI';
const TELEGRAM_CHAT_ID = '1965081517';

function json(array $data, int $code = 200): void {
    http_response_code($code);
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function requireToken(): void {
    $token = $_POST['token'] ?? $_GET['token'] ?? '';
    if ($token === '' && isset($_SERVER['HTTP_X_ADMIN_TOKEN'])) {
        $token = $_SERVER['HTTP_X_ADMIN_TOKEN'];
    }
    if (!hash_equals(ADMIN_SECRET, (string)$token)) {
        json(['ok' => false, 'error' => 'Неверный или отсутствующий токен администратора'], 403);
    }
}

function readProjects(): array {
    if (!file_exists(PROJECTS_FILE)) {
        return [];
    }
    $content = @file_get_contents(PROJECTS_FILE);
    $data = json_decode($content, true);
    return is_array($data) ? $data : [];
}

function writeProjects(array $projects): void {
    $tmp = PROJECTS_FILE . '.tmp';
    file_put_contents($tmp, json_encode($projects, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT));
    rename($tmp, PROJECTS_FILE);
}

function sendTelegram(array $record): void {
    $text = "Новая заявка с сайта mrjdk.ru\n\n"
        . "Имя: " . ($record['name'] ?? '') . "\n"
        . "Telegram: " . ($record['telegram'] ?? '') . "\n"
        . "Сообщение: " . ($record['message'] ?? '') . "\n";
    $url = "https://api.telegram.org/bot" . TELEGRAM_BOT_TOKEN . "/sendMessage";
    $ch = curl_init($url);
    curl_setopt_array($ch, [
        CURLOPT_POST => true,
        CURLOPT_POSTFIELDS => json_encode([
            'chat_id' => TELEGRAM_CHAT_ID,
            'text' => $text,
            'disable_web_page_preview' => true,
        ]),
        CURLOPT_HTTPHEADER => ['Content-Type: application/json'],
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT => 5,
        CURLOPT_CONNECTTIMEOUT => 5,
        CURLOPT_SSL_VERIFYPEER => false,
    ]);
    curl_exec($ch);
    curl_close($ch);
}

function actionList(): void {
    json(['ok' => true, 'data' => readProjects()]);
}

function safeExtract(ZipArchive $zip, string $target): void {
    $base = realpath($target) ?: $target;
    if (!is_dir($base)) {
        mkdir($base, 0755, true);
        $base = realpath($base);
    }
    for ($i = 0; $i < $zip->numFiles; $i++) {
        $entry = $zip->getNameIndex($i);
        if ($entry === '' || substr($entry, -1) === '/') {
            continue;
        }
        // Zip-slip protection: resolved path must stay inside $base
        $targetPath = realpath($base . '/' . $entry);
        if ($targetPath === false || strpos($targetPath, $base . '/') !== 0 && $targetPath !== $base) {
            continue;
        }
        $dir = dirname($targetPath);
        if (!is_dir($dir)) {
            mkdir($dir, 0755, true);
        }
        copy('zip://' . $zip->getFilename() . '#' . $entry, $targetPath);
        @chmod($targetPath, 0644);
    }
}

function actionUpload(): void {
    requireToken();

    $subdomain = $_POST['subdomain'] ?? '';
    $name = $_POST['name'] ?? '';
    $description = $_POST['description'] ?? '';
    $occasion = $_POST['occasion'] ?? '';
    $public = isset($_POST['public']) && $_POST['public'] === '1';

    if (!preg_match('/^[a-z0-9-]+$/', $subdomain)) {
        json(['ok' => false, 'error' => 'Имя поддомена: только a-z, 0-9, дефис'], 400);
    }
    if (!isset($_FILES['archive']) || $_FILES['archive']['error'] !== UPLOAD_ERR_OK) {
        json(['ok' => false, 'error' => 'ZIP-архив не загружен'], 400);
    }

    $targetDir = SUBDOMAINS_BASE . '/' . $subdomain;
    if (is_dir($targetDir)) {
        json(['ok' => false, 'error' => 'Поддомен уже существует'], 409);
    }

    $zip = new ZipArchive();
    $res = $zip->open($_FILES['archive']['tmp_name']);
    if ($res !== true) {
        json(['ok' => false, 'error' => 'Невозможно открыть архив'], 400);
    }
    try {
        @mkdir($targetDir, 0755, true);
        safeExtract($zip, $targetDir);
    } finally {
        $zip->close();
    }

    $projects = readProjects();
    $projects[$subdomain] = [
        'subdomain' => $subdomain,
        'name' => $name,
        'description' => $description,
        'occasion' => $occasion,
        'created_at' => date('Y-m-d H:i:s'),
        'public' => (bool)$public,
        'online' => true,
    ];
    writeProjects($projects);

    json(['ok' => true, 'data' => $projects[$subdomain]]);
}

function actionUpdate(): void {
    requireToken();
    $subdomain = $_GET['subdomain'] ?? '';
    if (!preg_match('/^[a-z0-9-]+$/', $subdomain)) {
        json(['ok' => false, 'error' => 'Неверное имя поддомена'], 400);
    }
    $input = json_decode(file_get_contents('php://input'), true) ?: [];
    $projects = readProjects();
    if (!isset($projects[$subdomain])) {
        json(['ok' => false, 'error' => 'Поддомен не найден'], 404);
    }
    $fields = ['name', 'description', 'occasion', 'public'];
    foreach ($fields as $f) {
        if (array_key_exists($f, $input)) {
            $projects[$subdomain][$f] = $f === 'public' ? (bool)$input[$f] : $input[$f];
        }
    }
    writeProjects($projects);
    json(['ok' => true, 'data' => $projects[$subdomain]]);
}

function actionDelete(): void {
    requireToken();
    $subdomain = $_GET['subdomain'] ?? '';
    if (!preg_match('/^[a-z0-9-]+$/', $subdomain)) {
        json(['ok' => false, 'error' => 'Неверное имя поддомена'], 400);
    }
    $dir = SUBDOMAINS_BASE . '/' . $subdomain;
    if (is_dir($dir)) {
        array_map('unlink', glob($dir . '/*.*'));
        @rmdir($dir);
    }
    $projects = readProjects();
    unset($projects[$subdomain]);
    writeProjects(array_values($projects));
    json(['ok' => true]);
}

function actionContact(): void {
    $input = json_decode(file_get_contents('php://input'), true) ?: [];
    $record = [
        'created_at' => date('Y-m-d H:i:s'),
        'name' => $input['name'] ?? '',
        'telegram' => $input['telegram'] ?? '',
        'message' => $input['message'] ?? '',
    ];
    $msgs = [];
    if (file_exists(MESSAGES_FILE)) {
        $dec = json_decode(@file_get_contents(MESSAGES_FILE), true);
        $msgs = is_array($dec) ? $dec : [];
    }
    $msgs[] = $record;
    $tmp = MESSAGES_FILE . '.tmp';
    file_put_contents($tmp, json_encode($msgs, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT));
    rename($tmp, MESSAGES_FILE);

    sendTelegram($record);

    json(['ok' => true]);
}

$action = $_GET['action'] ?? 'list';
switch ($action) {
    case 'list':
        actionList();
        break;
    case 'upload':
        if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
            json(['ok' => false, 'error' => 'Требуется POST'], 405);
        }
        actionUpload();
        break;
    case 'update':
        if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
            json(['ok' => false, 'error' => 'Требуется POST'], 405);
        }
        actionUpdate();
        break;
    case 'delete':
        if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
            json(['ok' => false, 'error' => 'Требуется POST'], 405);
        }
        actionDelete();
        break;
    case 'contact':
        if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
            json(['ok' => false, 'error' => 'Требуется POST'], 405);
        }
        actionContact();
        break;
    default:
        json(['ok' => false, 'error' => 'Неизвестное действие'], 404);
}
