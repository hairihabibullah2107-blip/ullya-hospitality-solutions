<?php
declare(strict_types=1);
function cms_json(array $data, int $status = 200): never {
  http_response_code($status);
  header('Content-Type: application/json; charset=utf-8');
  header('Cache-Control: no-store, max-age=0');
  echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
  exit;
}
function cms_config(): array {
  $file = dirname(__DIR__) . '/private/config.php';
  if (!is_file($file)) cms_json(['ok'=>false,'code'=>'not_configured','message'=>'The CMS has not been configured on this hosting account.'],503);
  $cfg = require $file;
  if (!is_array($cfg)) cms_json(['ok'=>false,'code'=>'bad_config','message'=>'The CMS configuration is invalid.'],503);
  return $cfg;
}
function cms_db(): PDO {
  static $pdo = null;
  if ($pdo instanceof PDO) return $pdo;
  $c = cms_config();
  try {
    $pdo = new PDO(
      'mysql:host='.$c['db_host'].';dbname='.$c['db_name'].';charset=utf8mb4',
      $c['db_user'], $c['db_pass'],
      [PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION,PDO::ATTR_DEFAULT_FETCH_MODE=>PDO::FETCH_ASSOC,PDO::ATTR_EMULATE_PREPARES=>false]
    );
  } catch (Throwable $e) {
    cms_json(['ok'=>false,'code'=>'database_unavailable','message'=>'The database connection failed. Check your Hostinger MySQL settings.'],503);
  }
  return $pdo;
}
function cms_session(): void {
  if (session_status() === PHP_SESSION_ACTIVE) return;
  $secure = !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off';
  session_name('ullya_admin');
  session_set_cookie_params(['lifetime'=>0,'path'=>'/','secure'=>$secure,'httponly'=>true,'samesite'=>'Strict']);
  session_start();
}
function cms_require_admin(): void {
  cms_session();
  if (empty($_SESSION['cms_user_id'])) cms_json(['ok'=>false,'code'=>'unauthorized','message'=>'Please sign in as an administrator.'],401);
}
function cms_check_csrf(): void {
  $token = $_SERVER['HTTP_X_CMS_CSRF'] ?? '';
  if (!$token || empty($_SESSION['cms_csrf']) || !hash_equals($_SESSION['cms_csrf'],$token)) {
    cms_json(['ok'=>false,'message'=>'Your security session has changed. Reload the dashboard and try again.'],403);
  }
}
function cms_slug(string $value): string {
  $value = strtolower(trim($value));
  $value = preg_replace('/[^a-z0-9]+/','-',$value) ?? '';
  return trim($value,'-') ?: 'content';
}
function cms_input(): array {
  $raw = file_get_contents('php://input');
  $data = json_decode($raw ?: '[]',true);
  return is_array($data) ? $data : [];
}
