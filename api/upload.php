<?php
require __DIR__.'/db.php';
cms_require_admin();
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') cms_json(['ok'=>false,'message'=>'Metode tidak didukung.'],405);
cms_check_csrf();
if (empty($_FILES['image']) || $_FILES['image']['error'] !== UPLOAD_ERR_OK) cms_json(['ok'=>false,'message'=>'Pilih gambar yang valid untuk diunggah.'],422);
$file=$_FILES['image'];
if ($file['size']>5*1024*1024) cms_json(['ok'=>false,'message'=>'Ukuran gambar maksimal 5 MB.'],422);
$finfo=new finfo(FILEINFO_MIME_TYPE);$mime=$finfo->file($file['tmp_name']);
$allowed=['image/jpeg'=>'jpg','image/png'=>'png','image/webp'=>'webp'];
$imageInfo=@getimagesize($file['tmp_name']);
if (!isset($allowed[$mime]) || $imageInfo===false) cms_json(['ok'=>false,'message'=>'Format yang didukung: JPG, PNG, atau WebP.'],422);
if (($imageInfo[0] ?? 0)>8000 || ($imageInfo[1] ?? 0)>8000) cms_json(['ok'=>false,'message'=>'Dimensi gambar maksimal 8000 × 8000 piksel.'],422);
$dir=dirname(__DIR__).'/uploads/'.date('Y/m');
if (!is_dir($dir) && !mkdir($dir,0755,true)) cms_json(['ok'=>false,'message'=>'Folder upload tidak dapat dibuat.'],500);
$name=bin2hex(random_bytes(16)).'.'.$allowed[$mime];
if (!move_uploaded_file($file['tmp_name'],$dir.'/'.$name)) cms_json(['ok'=>false,'message'=>'Gagal menyimpan gambar.'],500);
$relative='uploads/'.date('Y/m').'/'.$name;
cms_json(['ok'=>true,'path'=>$relative,'url'=>$relative,'message'=>'Gambar berhasil diunggah.']);
