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
  if (!in_array($type,['service','price','portfolio','update','product','client'],true)) cms_json(['ok'=>false,'message'=>'Jenis konten tidak valid.'],422);
  $title=trim((string)($d['title'] ?? ''));
  if ($title==='') cms_json(['ok'=>false,'message'=>'Judul wajib diisi.'],422);
  $slug=cms_slug((string)($d['slug'] ?? $title));
  $category=trim((string)($d['category'] ?? ''));
  $summary=trim((string)($d['summary'] ?? ''));
  $body=trim((string)($d['body'] ?? ''));
  $price=trim((string)($d['price'] ?? ''));
  $currency=trim((string)($d['currency'] ?? 'USD'));
  $billing=trim((string)($d['billing'] ?? ''));
  $imagePath=trim((string)($d['image_path'] ?? ''));
  if (($type==='client' && $imagePath==='') || ($imagePath!=='' && (!preg_match('#^uploads/[0-9]{4}/[0-9]{2}/[a-f0-9]{32}\\.(jpg|png|webp)$#',$imagePath) || !is_file(dirname(__DIR__).'/'.$imagePath)))) cms_json(['ok'=>false,'message'=>$type==='client'?'Logo klien wajib diunggah sebelum dipublikasikan.':'Pilih gambar dari upload atau Media Library yang tersedia.'],422);
  if (strlen($title)>190 || strlen($slug)>190 || strlen($category)>120 || strlen($summary)>5000 || strlen($body)>50000 || strlen($price)>100 || strlen($currency)>12 || strlen($billing)>80 || strlen($imagePath)>500) cms_json(['ok'=>false,'message'=>'Ada kolom yang melebihi batas panjang. Periksa kembali isian konten.'],422);
  $fields=[
    $type,$title,$slug,$category,$summary,$body,$price,$currency,$billing,$imagePath,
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
  $allowed=['site_name','hero_title','hero_description','contact_email','whatsapp','address','footer_description','announcement','hero_image_url','services_heading','pricing_heading','portfolio_heading','academy_heading','updates_heading'];
  $st=$pdo->prepare('INSERT INTO cms_settings(setting_key,setting_value) VALUES(?,?) ON DUPLICATE KEY UPDATE setting_value=VALUES(setting_value)');
  $values=$d['settings'] ?? [];
  if (!is_array($values)) cms_json(['ok'=>false,'message'=>'Format pengaturan tidak valid.'],422);
  foreach($allowed as $key) if(array_key_exists($key,$values)) {
    $value=trim((string)$values[$key]);
    if (strlen($value)>10000) cms_json(['ok'=>false,'message'=>'Ada informasi website yang terlalu panjang.'],422);
    if ($key==='contact_email' && $value!=='' && !filter_var($value,FILTER_VALIDATE_EMAIL)) cms_json(['ok'=>false,'message'=>'Format email tidak valid.'],422);
    if ($key==='hero_image_url' && $value!=='' && (!preg_match('#^uploads/[0-9]{4}/[0-9]{2}/[a-f0-9]{32}\\.(jpg|png|webp)$#',$value) || !is_file(dirname(__DIR__).'/'.$value))) cms_json(['ok'=>false,'message'=>'Foto utama harus dipilih dari Media Library atau diunggah melalui dashboard.'],422);
    if ($key==='whatsapp' && $value!=='' && !preg_match('/^[0-9+() .-]{8,24}$/',$value)) cms_json(['ok'=>false,'message'=>'Format WhatsApp tidak valid. Gunakan kode negara.'],422);
    $st->execute([$key,$value]);
  }
  cms_json(['ok'=>true,'message'=>'Informasi website berhasil diperbarui.']);
}
cms_json(['ok'=>false,'message'=>'Aksi tidak dikenal.'],400);
