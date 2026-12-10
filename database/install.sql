CREATE TABLE IF NOT EXISTS cms_users (
 id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
 username VARCHAR(80) NOT NULL UNIQUE,
 password_hash VARCHAR(255) NOT NULL,
 created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
 last_login_at DATETIME NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS cms_items (
 id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
 type ENUM('service','price','portfolio','update','product','client') NOT NULL,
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

ALTER TABLE cms_items MODIFY type ENUM('service','price','portfolio','update','product','client') NOT NULL;

-- One-time migration for legacy numeric IDR prices. Reference conversion: IDR 18,380 per USD (9 Dec 2026).
UPDATE cms_items SET price=CAST(ROUND(CAST(REPLACE(REPLACE(price,'.',''),',','') AS DECIMAL(14,2))/18380,2) AS CHAR),currency='USD' WHERE currency='IDR' AND price REGEXP '^[0-9.,]+

CREATE TABLE IF NOT EXISTS cms_settings (
 setting_key VARCHAR(100) NOT NULL PRIMARY KEY,
 setting_value MEDIUMTEXT NULL,
 updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


CREATE TABLE IF NOT EXISTS cms_login_attempts (
 id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
 ip_hash CHAR(64) NOT NULL,
 attempted_at DATETIME NOT NULL,
 INDEX idx_login_ip_time (ip_hash,attempted_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


CREATE TABLE IF NOT EXISTS cms_leads (
 id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
 full_name VARCHAR(120) NOT NULL,
 email VARCHAR(190) NOT NULL,
 property_name VARCHAR(190) NOT NULL DEFAULT '',
 location VARCHAR(190) NOT NULL DEFAULT '',
 service VARCHAR(190) NOT NULL,
 message TEXT NOT NULL,
 consented_at DATETIME NOT NULL,
 status ENUM('new','contacted','qualified','closed') NOT NULL DEFAULT 'new',
 ip_hash CHAR(64) NOT NULL,
 created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
 updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
 INDEX idx_lead_status_created (status,created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
 AND price<>'';

CREATE TABLE IF NOT EXISTS cms_settings (
 setting_key VARCHAR(100) NOT NULL PRIMARY KEY,
 setting_value MEDIUMTEXT NULL,
 updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


CREATE TABLE IF NOT EXISTS cms_login_attempts (
 id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
 ip_hash CHAR(64) NOT NULL,
 attempted_at DATETIME NOT NULL,
 INDEX idx_login_ip_time (ip_hash,attempted_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


CREATE TABLE IF NOT EXISTS cms_leads (
 id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
 full_name VARCHAR(120) NOT NULL,
 email VARCHAR(190) NOT NULL,
 property_name VARCHAR(190) NOT NULL DEFAULT '',
 location VARCHAR(190) NOT NULL DEFAULT '',
 service VARCHAR(190) NOT NULL,
 message TEXT NOT NULL,
 consented_at DATETIME NOT NULL,
 status ENUM('new','contacted','qualified','closed') NOT NULL DEFAULT 'new',
 ip_hash CHAR(64) NOT NULL,
 created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
 updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
 INDEX idx_lead_status_created (status,created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
