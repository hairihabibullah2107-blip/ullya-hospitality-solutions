<?php
require __DIR__.'/db.php';
cms_require_admin();
$pdo=cms_db();
$root=realpath(dirname(__DIR__).'/uploads');
if (!$root) cms_json(['ok'=>true,'files'=>[]]);
$toRelative=static function(string $absolute) use ($root): string {
  $real=realpath($absolute);
  if (!$real || !str_starts_with($real,$root.DIRECTORY_SEPARATOR) || !is_file($real)) return '';
  return 'uploads/'.str_replace(DIRECTORY_SEPARATOR,'/',substr($real,strlen($root)+1));
};
if (($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'GET') {
  $used=[];
  foreach($pdo->query("SELECT id,title,image_path FROM cms_items WHERE image_path <> ''") as $row) {
    $used[$row['image_path']][]=['type'=>'content','title'=>$row['title']];
  }
  foreach($pdo->query("SELECT setting_value FROM cms_settings WHERE setting_key='hero_image_url'") as $row) {
    if (!empty($row['setting_value'])) $used[$row['setting_value']][]=['type'=>'setting','title'=>'Foto utama halaman depan'];
  }
  $files=[];
  $it=new RecursiveIteratorIterator(new RecursiveDirectoryIterator($root,FilesystemIterator::SKIP_DOTS));
  foreach($it as $file) {
    if (!$file->isFile() || $file->isLink()) continue;
    $path=$toRelative($file->getPathname());
    if ($path==='' || !preg_match('/\\.(jpg|jpeg|png|webp)$/i',$path)) continue;
    $files[]=['path'=>$path,'name'=>basename($path),'size'=>$file->getSize(),'modified'=>$file->getMTime(),'used_by'=>$used[$path]??[]];
  }
  usort($files,static fn($a,$b)=>$b['modified']<=>$a['modified']);
  cms_json(['ok'=>true,'files'=>$files]);
}
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') cms_json(['ok'=>false,'message'=>'Metode tidak didukung.'],405);
cms_check_csrf();
$d=cms_input();
if (($d['action'] ?? '') !== 'delete') cms_json(['ok'=>false,'message'=>'Aksi tidak dikenal.'],400);
$path=(string)($d['path'] ?? '');
if (!preg_match('#^uploads/[0-9]{4}/[0-9]{2}/[a-f0-9]{32}\\.(jpg|png|webp)$#',$path)) cms_json(['ok'=>false,'message'=>'Lokasi file tidak valid.'],422);
$check=$pdo->prepare('SELECT COUNT(*) FROM cms_items WHERE image_path=?');
$check->execute([$path]);
$inUse=(int)$check->fetchColumn();
$setting=$pdo->prepare("SELECT COUNT(*) FROM cms_settings WHERE setting_key='hero_image_url' AND setting_value=?");
$setting->execute([$path]);
$inUse+=(int)$setting->fetchColumn();
if ($inUse>0) cms_json(['ok'=>false,'message'=>'Foto sedang digunakan oleh konten website. Ganti atau lepaskan foto tersebut sebelum menghapusnya.'],409);
$absolute=dirname(__DIR__).'/'.$path;
$real=realpath($absolute);
if (!$real || !str_starts_with($real,$root.DIRECTORY_SEPARATOR) || !is_file($real)) cms_json(['ok'=>false,'message'=>'File tidak ditemukan.'],404);
if (!unlink($real)) cms_json(['ok'=>false,'message'=>'File tidak dapat dihapus. Periksa izin folder uploads.'],500);
cms_json(['ok'=>true,'message'=>'Foto berhasil dihapus dari Media Library.']);
