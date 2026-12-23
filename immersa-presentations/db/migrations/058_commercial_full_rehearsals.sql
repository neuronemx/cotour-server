CREATE TABLE IF NOT EXISTS commercial_full_rehearsals (
  official_room_id CHAR(32) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  event_room_id CHAR(32) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  event_room_secret CHAR(64) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  prepares_at DATETIME(3) NOT NULL,
  event_date CHAR(10) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  event_days INT UNSIGNED NOT NULL,
  time_zone VARCHAR(64) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  event_room_revision INT UNSIGNED NOT NULL DEFAULT 0,
  event_deck_id VARCHAR(191) NULL,
  event_registration_deck_id VARCHAR(191) NULL,
  PRIMARY KEY (official_room_id),
  UNIQUE KEY uq_full_rehearsal_room (event_room_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
