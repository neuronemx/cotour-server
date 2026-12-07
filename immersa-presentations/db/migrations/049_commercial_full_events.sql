CREATE TABLE IF NOT EXISTS commercial_full_events (
  event_room_id CHAR(32) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  event_room_secret CHAR(64) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  event_room_revision INT UNSIGNED NOT NULL DEFAULT 0,
  workspace_id CHAR(36) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  event_name VARCHAR(100) NOT NULL,
  event_plan JSON NOT NULL,
  catalog_revision INT UNSIGNED NOT NULL,
  event_starts_at DATETIME(3) NOT NULL,
  event_ends_at DATETIME(3) NOT NULL,
  event_deck_id VARCHAR(191) NOT NULL,
  event_deck_ids JSON NOT NULL,
  created_by_user_id VARCHAR(191) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  created_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (event_room_id),
  KEY idx_commercial_full_workspace_dates (workspace_id, event_starts_at, event_ends_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
