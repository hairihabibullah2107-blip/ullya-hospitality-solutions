<?php
// Copy this file to private/config.php on your Hostinger hosting.
// Never publish real database credentials or the setup key in a public repository.
return [
  'db_host' => 'localhost',
  'db_name' => 'YOUR_HOSTINGER_DATABASE_NAME',
  'db_user' => 'YOUR_HOSTINGER_DATABASE_USER',
  'db_pass' => 'CHANGE_THIS_DATABASE_PASSWORD',
  // Generate a long random value. Use it once to create the first admin account.
  'setup_key' => 'REPLACE_WITH_A_LONG_RANDOM_SETUP_KEY',
  'base_url' => '', // Leave empty when installed at the domain root.
];
