<?php
require __DIR__.'/db.php';
cms_require_admin();
$pdo=cms_db();
if (($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'GET') {
  $items=$pdo->query('SELECT * FROM cms_items ORDER BY type ASC,sort_order ASC,updated_at DESC')->fetchAll();
  $settings=[];
  foreach($pdo->query('SELECT setting_key,setting_value FROM cms_settings') as $r) $settings[$r['setting_key']]=$r['setting_value'];
  cms_json(['ok'=>true,'items'=>$items,'settings'=>$settings,'csrf'=>$_SESSION['cms_csrf'],'username'=>$_SESSION['cms_username']]);
}
if ($_SERVER['REQUEST_METHOD'] !== 'POST') cms_json(['ok'=>false,'message'=>'Metode tidak didukung.'],405);
cms_check_csrf();
$d=cms_input();$action=$d['action'] ?? '';
if ($action==='save_item') {
  $id=(int)($d['id'] ?? 0);
  $type=(string)($d['type'] ?? '');
  if (!in_array($type,['service','price','portfolio','update','product'],true)) cms_json(['ok'=>false,'message'=>'Jenis konten tidak valid.'],422);
  $title=trim((string)($d['title'] ?? ''));
  if ($title==='') cms_json(['ok'=>false,'message'=>'Judul wajib diisi.'],422);
  $fields=[
    $type,$title,cms_slug((string)($d['slug'] ?? $title)),
    trim((string)($d['category'] ?? '')),trim((string)($d['summary'] ?? '')),
    trim((string)($d['body'] ?? '')),trim((string)($d['price'] ?? '')),
    trim((string)($d['currency'] ?? 'USD')),trim((string)($d['billing'] ?? '')),
    trim((string)($d['image_path'] ?? '')),
    in_array(($d['status'] ?? 'draft'),['draft','published'],true)?$d['status']:'draft',
    (int)($d['sort_order'] ?? 0)
  ];
  if ($id>0) {
    $st=$pdo->prepare('UPDATE cms_items SET type=?,title=?,slug=?,category=?,summary=?,body=?,price=?,currency=?,billing=?,image_path=?,status=?,sort_order=? WHERE id=?');
    $st->execute([...$fields,$id]);
  } else {
    $st=$pdo->prepare('INSERT INTO cms_items(type,title,slug,category,summary,body,price,currency,billing,image_path,status,sort_order) VALUES(?,?,?,?,?,?,?,?,?,?,?,?)');
    $st->execute($fields);$id=(int)$pdo->lastInsertId();
  }
  cms_json(['ok'=>true,'id'=>$id,'message'=>'Konten berhasil disimpan.']);
}
if ($action==='delete_item') {
  $id=(int)($d['id'] ?? 0);
  if ($id<1) cms_json(['ok'=>false,'message'=>'Konten tidak ditemukan.'],422);
  $st=$pdo->prepare('DELETE FROM cms_items WHERE id=?');$st->execute([$id]);
  cms_json(['ok'=>true,'message'=>'Konten berhasil dihapus.']);
}
if ($action==='save_settings') {
  $allowed=['site_name','hero_title','hero_description','contact_email','whatsapp','address','footer_description','announcement'];
  $st=$pdo->prepare('INSERT INTO cms_settings(setting_key,setting_value) VALUES(?,?) ON DUPLICATE KEY UPDATE setting_value=VALUES(setting_value)');
  foreach($allowed as $key) if(array_key_exists($key,$d['settings'] ?? [])) $st->execute([$key,trim((string)$d['settings'][$key])]);
  cms_json(['ok'=>true,'message'=>'Informasi website berhasil diperbarui.']);
}
cms_json(['ok'=>false,'message'=>'Aksi tidak dikenal.'],400);
