ALTER TABLE commercial_business_terms
  ADD COLUMN event_deck_ids JSON NULL,
  ADD COLUMN event_room_id CHAR(32) CHARACTER SET ascii COLLATE ascii_bin NULL,
  ADD COLUMN event_room_secret CHAR(64) CHARACTER SET ascii COLLATE ascii_bin NULL,
  ADD COLUMN event_room_revision INT UNSIGNED NOT NULL DEFAULT 0,
  ADD UNIQUE KEY uq_commercial_full_room (event_room_id);
