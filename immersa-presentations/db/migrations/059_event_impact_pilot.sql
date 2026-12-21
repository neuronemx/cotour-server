CREATE TABLE IF NOT EXISTS event_impact_contracts (
  id CHAR(36) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  organization_id CHAR(36) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  starts_at DATETIME(3) NOT NULL,
  ends_at DATETIME(3) NOT NULL,
  catalog_snapshot JSON NOT NULL,
  impact_limit INT UNSIGNED NOT NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uq_event_impact_contract_start (organization_id, starts_at),
  UNIQUE KEY uq_event_impact_contract_scope (id, organization_id),
  CONSTRAINT fk_event_impact_contract_organization FOREIGN KEY (organization_id) REFERENCES event_organizations(id),
  CONSTRAINT chk_event_impact_contract_dates CHECK (ends_at > starts_at AND impact_limit > 0)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS event_impact_movements (
  organization_id CHAR(36) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  contract_id CHAR(36) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  event_id CHAR(36) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  participant_id CHAR(36) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  resource_kind ENUM('PROGRAM', 'ACTIVITY') NOT NULL,
  resource_id CHAR(36) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  recorded_at DATETIME(3) NOT NULL,
  PRIMARY KEY (event_id, participant_id, resource_kind, resource_id),
  KEY idx_event_impact_contract_usage (contract_id, event_id, resource_kind),
  CONSTRAINT fk_event_impact_movement_event FOREIGN KEY (event_id, organization_id) REFERENCES event_v2_contexts(event_id, organization_id),
  CONSTRAINT fk_event_impact_movement_contract FOREIGN KEY (contract_id, organization_id) REFERENCES event_impact_contracts(id, organization_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
