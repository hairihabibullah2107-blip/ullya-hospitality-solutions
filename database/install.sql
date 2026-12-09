CREATE TABLE IF NOT EXISTS cms_users (
 id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
 username VARCHAR(80) NOT NULL UNIQUE,
 password_hash VARCHAR(255) NOT NULL,
 created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
 last_login_at DATETIME NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS cms_items (
 id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
 type ENUM('service','price','portfolio','update','product') NOT NULL,
 title VARCHAR(190) NOT NULL,
 slug VARCHAR(190) NOT NULL,
 category VARCHAR(120) NOT NULL DEFAULT '',
 summary TEXT NULL,
 body MEDIUMTEXT NULL,
 price VARCHAR(100) NOT NULL DEFAULT '',
 currency VARCHAR(12) NOT NULL DEFAULT 'USD',
 billing VARCHAR(80) NOT NULL DEFAULT '',
 image_path VARCHAR(500) NOT NULL DEFAULT '',
 status ENUM('draft','published') NOT NULL DEFAULT 'draft',
 sort_order INT NOT NULL DEFAULT 0,
 created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
 updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
 INDEX idx_type_status_order (type,status,sort_order),
 INDEX idx_slug (slug)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS cms_settings (
 setting_key VARCHAR(100) NOT NULL PRIMARY KEY,
 setting_value MEDIUMTEXT NULL,
 updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- Initial test administrator. Change this PIN immediately after first login.
INSERT IGNORE INTO cms_users (username,password_hash) VALUES ('ullyaadmin','$2y$12$PTrouH3B15KnLnQb1N.14ODO2JCoZpJq/1EHXjTQklRvPLiYnoHgm');
