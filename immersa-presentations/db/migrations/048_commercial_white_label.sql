CREATE TABLE IF NOT EXISTS commercial_white_label_revisions (
  workspace_id CHAR(36) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  revision INT UNSIGNED NOT NULL,
  brand_name VARCHAR(100) NULL,
  primary_color CHAR(7) CHARACTER SET ascii NULL,
  accent_color CHAR(7) CHARACTER SET ascii NULL,
  logo MEDIUMBLOB NULL,
  created_by_user_id VARCHAR(191) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  created_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (workspace_id, revision)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
