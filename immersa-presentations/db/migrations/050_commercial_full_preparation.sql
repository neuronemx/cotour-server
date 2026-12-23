ALTER TABLE commercial_full_events
  MODIFY COLUMN event_deck_id VARCHAR(191) NULL,
  ADD COLUMN event_registration_deck_id VARCHAR(191) NULL,
  ADD COLUMN event_deck_list_revision INT UNSIGNED NOT NULL DEFAULT 0;

ALTER TABLE commercial_business_terms
  ADD COLUMN event_registration_deck_id VARCHAR(191) NULL,
  ADD COLUMN event_deck_list_revision INT UNSIGNED NOT NULL DEFAULT 0;
