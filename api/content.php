<?php
require __DIR__.'/db.php';
if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'GET') cms_json(['ok'=>false,'message'=>'Metode tidak didukung.'],405);
$pdo=cms_db();
$items=$pdo->query("SELECT id,type,title,slug,category,summary,body,price,currency,billing,image_path,status,sort_order,created_at,updated_at FROM cms_items WHERE status='published' ORDER BY sort_order ASC, updated_at DESC")->fetchAll();
$settings=[];
foreach($pdo->query('SELECT setting_key,setting_value FROM cms_settings') as $row) $settings[$row['setting_key']]=$row['setting_value'];
cms_json(['ok'=>true,'items'=>$items,'settings'=>$settings,'updated_at'=>date(DATE_ATOM)]);
