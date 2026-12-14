CREATE TABLE IF NOT EXISTS presentation_slide_downloads (
  presentation_session_id CHAR(36) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  slide_number INT UNSIGNED NOT NULL,
  locale ENUM('es', 'en') NOT NULL,
  download_count BIGINT UNSIGNED NOT NULL DEFAULT 0,
  PRIMARY KEY (presentation_session_id, slide_number, locale),
  CONSTRAINT fk_slide_downloads_session FOREIGN KEY (presentation_session_id)
    REFERENCES presentation_sessions (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin;
