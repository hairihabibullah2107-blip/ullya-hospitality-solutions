<?php
declare(strict_types=1);
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, max-age=0');
$checks=[];
$add=static function(string $label,bool $ok,string $detail) use (&$checks): void {$checks[]=['label'=>$label,'ok'=>$ok,'detail'=>$detail];};
$add('PHP version',PHP_VERSION_ID>=80100,'PHP '.PHP_VERSION.' · minimal 8.1');
$add('PDO MySQL driver',extension_loaded('pdo_mysql'),'Required to connect to a MySQL/MariaDB database.');
$add('Fileinfo extension',extension_loaded('fileinfo'),'Required to validate uploaded image file types.');
$add('Mbstring extension',extension_loaded('mbstring'),'Required to validate multilingual text and inquiry message length.');
$configFile=dirname(__DIR__).'/private/config.php';
$config=null;
if(is_file($configFile)){try{$config=require $configFile;}catch(Throwable $e){$config=null;}}
$configOk=is_array($config)&&!empty($config['db_host'])&&!empty($config['db_name'])&&!empty($config['db_user'])&&array_key_exists('db_pass',$config)&&!empty($config['setup_key'])&&$config['setup_key']!=='REPLACE_WITH_A_LONG_RANDOM_SETUP_KEY';
$add('CMS configuration',$configOk,'private/config.php is present and contains database settings and an installation key.');
$dbOk=false;$tablesOk=false;$adminExists=false;
if($configOk&&extension_loaded('pdo_mysql')){
  try{
    $pdo=new PDO('mysql:host='.$config['db_host'].';dbname='.$config['db_name'].';charset=utf8mb4',$config['db_user'],$config['db_pass'],[PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION,PDO::ATTR_DEFAULT_FETCH_MODE=>PDO::FETCH_ASSOC]);
    $dbOk=true;
    $required=['cms_users','cms_items','cms_settings','cms_login_attempts','cms_leads'];
    $found=$pdo->query('SHOW TABLES')->fetchAll(PDO::FETCH_COLUMN);
    $tablesOk=count(array_diff($required,$found))===0;
    if($tablesOk)$adminExists=(int)$pdo->query('SELECT COUNT(*) FROM cms_users')->fetchColumn()>0;
  }catch(Throwable $e){$dbOk=false;}
}
$add('Database connection',$dbOk,'Check that the database name, username, password and MySQL host are correct.');
$add('CMS table structure',$tablesOk,'Import database/install.sql through phpMyAdmin if the required tables are missing.');
$uploadDir=dirname(__DIR__).'/uploads';
$uploadOk=is_dir($uploadDir)?is_writable($uploadDir):(is_writable(dirname(__DIR__)));
$add('Upload directory',$uploadOk,'The uploads directory must be writable by PHP so images can be stored.');
$all=true;foreach($checks as $c){if(!$c['ok']){$all=false;break;}}
echo json_encode(['ok'=>true,'ready'=>$all,'admin_exists'=>$adminExists,'checks'=>$checks],JSON_UNESCAPED_UNICODE|JSON_UNESCAPED_SLASHES);
