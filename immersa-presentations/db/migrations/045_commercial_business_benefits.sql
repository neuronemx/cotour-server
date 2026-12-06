CREATE TABLE IF NOT EXISTS commercial_business_terms (
  workspace_id CHAR(36) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  starts_at DATETIME(3) NOT NULL,
  ends_at DATETIME(3) NOT NULL,
  license_count INT UNSIGNED NOT NULL,
  contract_snapshot JSON NOT NULL,
  created_by_user_id VARCHAR(191) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  created_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  event_deck_id VARCHAR(191) NULL,
  event_starts_at DATETIME(3) NULL,
  event_ends_at DATETIME(3) NULL,
  assigned_by_user_id VARCHAR(191) CHARACTER SET ascii COLLATE ascii_bin NULL,
  assigned_at DATETIME(3) NULL,
  PRIMARY KEY (workspace_id, starts_at),
  KEY idx_commercial_benefit_deck (event_deck_id, event_ends_at, event_starts_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
