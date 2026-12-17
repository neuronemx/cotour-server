CREATE TABLE IF NOT EXISTS presentation_pulse_checkpoints (
  presentation_session_id CHAR(36) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  collector_id CHAR(36) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  sequence_number INT UNSIGNED NOT NULL,
  pulse_json JSON NOT NULL,
  created_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (presentation_session_id, collector_id, sequence_number),
  CONSTRAINT fk_presentation_pulse_session
    FOREIGN KEY (presentation_session_id) REFERENCES presentation_sessions (id)
    ON UPDATE RESTRICT ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
