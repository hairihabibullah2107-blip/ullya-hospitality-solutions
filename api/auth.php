<?php
require __DIR__.'/db.php';
cms_session();
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
if ($method === 'GET') {
  $configured = false;
  try { $configured = (int)cms_db()->query('SELECT COUNT(*) FROM cms_users')->fetchColumn() > 0; } catch (Throwable $e) { $configured = false; }
  cms_json(['ok'=>true,'configured'=>$configured,'authenticated'=>!empty($_SESSION['cms_user_id']),'username'=>$_SESSION['cms_username'] ?? null,'csrf'=>$_SESSION['cms_csrf'] ?? null]);
}
if ($method !== 'POST') cms_json(['ok'=>false,'message'=>'Method not supported.'],405);
$data = cms_input();
$action = $data['action'] ?? 'login';
$cfg = null;
try { $cfg = cms_config(); } catch (Throwable $e) { cms_json(['ok'=>false,'message'=>'CMS configuration is unavailable.'],503); }
if ($action === 'logout') {
  if (!empty($_SESSION['cms_user_id'])) {
    $token = $_SERVER['HTTP_X_CMS_CSRF'] ?? '';
    if (empty($_SESSION['cms_csrf']) || !hash_equals($_SESSION['cms_csrf'],$token)) cms_json(['ok'=>false,'message'=>'Invalid security token.'],403);
  }
  $_SESSION = [];
  if (ini_get('session.use_cookies')) {
    $p=session_get_cookie_params();
    setcookie(session_name(),'',time()-42000,$p['path'],$p['domain'],$p['secure'],$p['httponly']);
  }
  session_destroy();
  cms_json(['ok'=>true]);
}
if ($action === 'setup') {
  if (empty($cfg['setup_key']) || !hash_equals((string)$cfg['setup_key'],(string)($data['setup_key'] ?? ''))) cms_json(['ok'=>false,'message'=>'The setup key is incorrect.'],403);
  $pdo = cms_db();
  $lock = $pdo->query("SELECT GET_LOCK('ullya_first_admin_setup',10)")->fetchColumn();
  if ((int)$lock !== 1) cms_json(['ok'=>false,'message'=>'Administrator setup is already in progress. Please try again.'],503);
  if ((int)$pdo->query('SELECT COUNT(*) FROM cms_users')->fetchColumn() > 0) { $pdo->query("SELECT RELEASE_LOCK('ullya_first_admin_setup')"); cms_json(['ok'=>false,'message'=>'An administrator account already exists. Initial setup can only be completed once.'],409); }
  $username = trim((string)($data['username'] ?? ''));
  $pin = (string)($data['pin'] ?? '');
  if (!preg_match('/^[a-zA-Z0-9._-]{4,80}$/',$username) || !preg_match('/^[0-9]{6,12}$/',$pin)) cms_json(['ok'=>false,'message'=>'The username must contain at least 4 characters and the PIN must be 6–12 digits.'],422);
  $st=$pdo->prepare('INSERT INTO cms_users(username,password_hash) VALUES(?,?)');
  try { $st->execute([$username,password_hash($pin,PASSWORD_DEFAULT)]); } catch (Throwable $e) { $pdo->query("SELECT RELEASE_LOCK('ullya_first_admin_setup')"); cms_json(['ok'=>false,'message'=>'Could not create the administrator account. Check the username and database connection.'],500); }
  $pdo->query("SELECT RELEASE_LOCK('ullya_first_admin_setup')");
  session_regenerate_id(true);
  $_SESSION['cms_user_id']=(int)$pdo->lastInsertId();
  $_SESSION['cms_username']=$username;
  $_SESSION['cms_csrf']=bin2hex(random_bytes(32));
  cms_json(['ok'=>true,'username'=>$username,'csrf'=>$_SESSION['cms_csrf']]);
}

if ($action === 'change_credentials') {
  if (empty($_SESSION['cms_user_id'])) cms_json(['ok'=>false,'message'=>'Please sign in again.'],401);
  $token = $_SERVER['HTTP_X_CMS_CSRF'] ?? '';
  if (empty($_SESSION['cms_csrf']) || !hash_equals($_SESSION['cms_csrf'],$token)) cms_json(['ok'=>false,'message'=>'Invalid security token.'],403);
  $username = trim((string)($data['username'] ?? ''));
  $pin = (string)($data['pin'] ?? '');
  if (!preg_match('/^[a-zA-Z0-9._-]{4,80}$/',$username) || !preg_match('/^[0-9]{6,12}$/',$pin)) cms_json(['ok'=>false,'message'=>'The username must contain at least 4 characters and the PIN must be 6–12 digits.'],422);
  $pdo=cms_db();
  $check=$pdo->prepare('SELECT id FROM cms_users WHERE username=? AND id<>? LIMIT 1');
  $check->execute([$username,(int)$_SESSION['cms_user_id']]);
  if ($check->fetch()) cms_json(['ok'=>false,'message'=>'That username is already in use.'],409);
  $upd=$pdo->prepare('UPDATE cms_users SET username=?,password_hash=? WHERE id=?');
  $upd->execute([$username,password_hash($pin,PASSWORD_DEFAULT),(int)$_SESSION['cms_user_id']]);
  $_SESSION['cms_username']=$username;
  cms_json(['ok'=>true,'username'=>$username,'message'=>'Username and PIN updated successfully.']);
}

if ($action === 'login') {
  $pdo=cms_db();
  $username=trim((string)($data['username'] ?? ''));
  $password=(string)($data['password'] ?? '');
  $ipHash=hash_hmac('sha256',(string)($_SERVER['REMOTE_ADDR'] ?? 'unknown'),(string)($cfg['setup_key'] ?? 'ullya-local'));
  $pdo->exec('DELETE FROM cms_login_attempts WHERE attempted_at < (NOW() - INTERVAL 1 DAY)');
  $limit=$pdo->prepare('SELECT COUNT(*) FROM cms_login_attempts WHERE ip_hash=? AND attempted_at >= (NOW() - INTERVAL 15 MINUTE)');
  $limit->execute([$ipHash]);
  if ((int)$limit->fetchColumn() >= 10) cms_json(['ok'=>false,'message'=>'Too many sign-in attempts. Please wait 15 minutes before trying again.'],429);
  $st=$pdo->prepare('SELECT id,username,password_hash FROM cms_users WHERE username=? LIMIT 1');
  $st->execute([$username]);$user=$st->fetch();
  if (!$user || !password_verify($password,$user['password_hash'])) {
    $attempt=$pdo->prepare('INSERT INTO cms_login_attempts(ip_hash,attempted_at) VALUES(?,NOW())');$attempt->execute([$ipHash]);
    cms_json(['ok'=>false,'message'=>'The username or PIN is incorrect.'],401);
  }
  $clear=$pdo->prepare('DELETE FROM cms_login_attempts WHERE ip_hash=?');$clear->execute([$ipHash]);
  session_regenerate_id(true);
  $_SESSION['cms_user_id']=(int)$user['id'];
  $_SESSION['cms_username']=$user['username'];
  $_SESSION['cms_csrf']=bin2hex(random_bytes(32));
  $pdo->prepare('UPDATE cms_users SET last_login_at=NOW() WHERE id=?')->execute([$user['id']]);
  cms_json(['ok'=>true,'username'=>$user['username'],'csrf'=>$_SESSION['cms_csrf']]);
}
cms_json(['ok'=>false,'message'=>'Unknown action.'],400);
