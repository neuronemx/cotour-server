CREATE TABLE IF NOT EXISTS presentation_shop_simulations (
  presentation_session_id CHAR(36) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  receipt_id CHAR(64) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  units INT UNSIGNED NOT NULL,
  amount_cents BIGINT UNSIGNED NOT NULL,
  PRIMARY KEY (presentation_session_id, receipt_id),
  CONSTRAINT fk_presentation_shop_simulation_session
    FOREIGN KEY (presentation_session_id) REFERENCES presentation_sessions (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
