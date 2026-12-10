<?php
require __DIR__.'/db.php';
cms_require_admin();
$pdo=cms_db();
if (($_SERVER['REQUEST_METHOD'] ?? 'GET')==='GET') {
  $rows=$pdo->query('SELECT id,full_name,email,property_name,location,service,message,status,created_at,updated_at FROM cms_leads ORDER BY created_at DESC LIMIT 500')->fetchAll();
  cms_json(['ok'=>true,'leads'=>$rows]);
}
if (($_SERVER['REQUEST_METHOD'] ?? '')!=='POST') cms_json(['ok'=>false,'message'=>'Method not supported.'],405);
cms_check_csrf();
$d=cms_input();
$id=(int)($d['id'] ?? 0);
if ($id<1) cms_json(['ok'=>false,'message'=>'Inquiry not found.'],422);
if (($d['action'] ?? '')==='update_status') {
  $status=(string)($d['status'] ?? '');
  if (!in_array($status,['new','contacted','qualified','closed'],true)) cms_json(['ok'=>false,'message'=>'Invalid status.'],422);
  $st=$pdo->prepare('UPDATE cms_leads SET status=? WHERE id=?');
  $st->execute([$status,$id]);
  cms_json(['ok'=>true,'message'=>'Inquiry status updated successfully.']);
}
cms_json(['ok'=>false,'message'=>'Unknown action.'],400);
