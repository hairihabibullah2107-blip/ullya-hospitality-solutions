<?php
require __DIR__.'/db.php';
cms_require_admin();
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') cms_json(['ok'=>false,'message'=>'Method not supported.'],405);
cms_check_csrf();
if (empty($_FILES['image']) || $_FILES['image']['error'] !== UPLOAD_ERR_OK) cms_json(['ok'=>false,'message'=>'Choose a valid image to upload.'],422);
$file=$_FILES['image'];
if ($file['size']>5*1024*1024) cms_json(['ok'=>false,'message'=>'The maximum image size is 5 MB.'],422);
$finfo=new finfo(FILEINFO_MIME_TYPE);$mime=$finfo->file($file['tmp_name']);
$allowed=['image/jpeg'=>'jpg','image/png'=>'png','image/webp'=>'webp'];
$imageInfo=@getimagesize($file['tmp_name']);
if (!isset($allowed[$mime]) || $imageInfo===false) cms_json(['ok'=>false,'message'=>'Supported formats: JPG, PNG or WebP.'],422);
if (($imageInfo[0] ?? 0)>8000 || ($imageInfo[1] ?? 0)>8000) cms_json(['ok'=>false,'message'=>'The maximum image dimensions are 8,000 × 8,000 pixels.'],422);
$dir=dirname(__DIR__).'/uploads/'.date('Y/m');
if (!is_dir($dir) && !mkdir($dir,0755,true)) cms_json(['ok'=>false,'message'=>'Could not create the upload directory.'],500);
$name=bin2hex(random_bytes(16)).'.'.$allowed[$mime];
if (!move_uploaded_file($file['tmp_name'],$dir.'/'.$name)) cms_json(['ok'=>false,'message'=>'Could not save the image.'],500);
$relative='uploads/'.date('Y/m').'/'.$name;
cms_json(['ok'=>true,'path'=>$relative,'url'=>$relative,'message'=>'Image uploaded successfully.']);
