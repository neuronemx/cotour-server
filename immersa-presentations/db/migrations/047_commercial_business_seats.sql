CREATE TABLE IF NOT EXISTS commercial_business_seats (
  id CHAR(36) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  contract_workspace_id CHAR(36) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  contract_starts_at DATETIME(3) NOT NULL,
  assignee_workspace_id CHAR(36) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  deck_ids JSON NOT NULL,
  assigned_by_user_id VARCHAR(191) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  assigned_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  released_by_user_id VARCHAR(191) CHARACTER SET ascii COLLATE ascii_bin NULL,
  released_at DATETIME(3) NULL,
  PRIMARY KEY (id),
  KEY idx_business_seat_term (contract_workspace_id, contract_starts_at, released_at),
  KEY idx_business_seat_assignee (assignee_workspace_id, released_at),
  CONSTRAINT fk_business_seat_term
    FOREIGN KEY (contract_workspace_id, contract_starts_at) REFERENCES commercial_business_terms (workspace_id, starts_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
