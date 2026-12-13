CREATE TABLE IF NOT EXISTS global_impact_facts (
  environment CHAR(36) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  metric VARCHAR(40) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  source_key CHAR(64) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  day CHAR(10) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  plan VARCHAR(64) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  value BIGINT UNSIGNED NOT NULL,
  subject_key CHAR(64) CHARACTER SET ascii COLLATE ascii_bin NULL,
  PRIMARY KEY (environment, metric, source_key),
  KEY idx_global_impact_fact_day (environment, day, plan, metric),
  KEY idx_global_impact_subject (environment, metric, day, plan, subject_key)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS global_impact_dirty_days (
  environment CHAR(36) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  day CHAR(10) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  PRIMARY KEY (environment, day)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS global_impact_daily (
  environment CHAR(36) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  day CHAR(10) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  plan VARCHAR(64) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  metric VARCHAR(40) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  total BIGINT UNSIGNED NOT NULL,
  highest BIGINT UNSIGNED NOT NULL,
  PRIMARY KEY (environment, day, plan, metric)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS global_impact_imports (
  environment CHAR(36) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  refreshed_at DATETIME(3) NOT NULL,
  PRIMARY KEY (environment)
) ENGINE=InnoDB;
