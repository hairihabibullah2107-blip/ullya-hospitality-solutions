<?php
declare(strict_types=1);
require __DIR__.'/db.php';
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') cms_json(['ok'=>false,'message'=>'Metode tidak didukung.'],405);
$origin=$_SERVER['HTTP_ORIGIN'] ?? '';
$host=$_SERVER['HTTP_HOST'] ?? '';
if ($origin!=='' && $host!=='' && strtolower((string)parse_url($origin,PHP_URL_HOST))!==strtolower(explode(':',$host)[0])) {
  cms_json(['ok'=>false,'message'=>'Permintaan tidak diizinkan.'],403);
}
$d=cms_input();
if (!empty($d['website'])) cms_json(['ok'=>true,'message'=>'Thank you. Your inquiry has been received.']);
$name=trim((string)($d['name'] ?? ''));
$email=trim((string)($d['email'] ?? ''));
$property=trim((string)($d['property'] ?? ''));
$location=trim((string)($d['location'] ?? ''));
$service=trim((string)($d['service'] ?? ''));
$message=trim((string)($d['message'] ?? ''));
if (empty($d['consent']) || mb_strlen($name)<2 || mb_strlen($name)>120 || !filter_var($email,FILTER_VALIDATE_EMAIL) || mb_strlen($email)>190 || mb_strlen($property)>190 || mb_strlen($location)>190 || $service==='' || mb_strlen($service)>190 || mb_strlen($message)<10 || mb_strlen($message)>5000) {
  cms_json(['ok'=>false,'message'=>'Please check the form. Complete the required fields and keep your message under 5,000 characters.'],422);
}
$cfg=cms_config();
$ipHash=hash_hmac('sha256',(string)($_SERVER['REMOTE_ADDR'] ?? 'unknown'),(string)$cfg['setup_key']);
$pdo=cms_db();
$recent=$pdo->prepare('SELECT COUNT(*) FROM cms_leads WHERE ip_hash=? AND created_at >= (NOW() - INTERVAL 10 MINUTE)');
$recent->execute([$ipHash]);
if ((int)$recent->fetchColumn()>=5) cms_json(['ok'=>false,'message'=>'Too many submissions. Please try again in a few minutes.'],429);
$st=$pdo->prepare('INSERT INTO cms_leads(full_name,email,property_name,location,service,message,consented_at,ip_hash) VALUES(?,?,?,?,?,?,NOW(),?)');
$st->execute([$name,$email,$property,$location,$service,$message,$ipHash]);
cms_json(['ok'=>true,'message'=>'Thank you. Your inquiry has been received. Our team can now review it.']);
