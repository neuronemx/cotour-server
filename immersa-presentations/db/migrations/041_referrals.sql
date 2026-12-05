CREATE TABLE IF NOT EXISTS referral_profiles (
  id CHAR(36) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  user_id VARCHAR(191) NOT NULL,
  alias VARCHAR(64) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  public_name VARCHAR(120) NOT NULL,
  photo_url VARCHAR(2048) NOT NULL DEFAULT '',
  title VARCHAR(160) NOT NULL,
  message VARCHAR(1500) NOT NULL,
  image_url VARCHAR(2048) NOT NULL DEFAULT '',
  benefit VARCHAR(500) NOT NULL DEFAULT '',
  button_text VARCHAR(80) NOT NULL,
  benefit_url VARCHAR(2048) NOT NULL DEFAULT '',
  active TINYINT(1) NOT NULL DEFAULT 0,
  PRIMARY KEY (id),
  UNIQUE KEY uq_referral_profile_user (user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS referral_aliases (
  alias VARCHAR(64) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  referrer_id CHAR(36) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  PRIMARY KEY (alias),
  CONSTRAINT fk_referral_alias_profile FOREIGN KEY (referrer_id) REFERENCES referral_profiles(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS referral_invitations (
  id CHAR(36) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  referrer_id CHAR(36) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  deck_id VARCHAR(191) NOT NULL,
  session_id VARCHAR(191) NOT NULL,
  presentation_title VARCHAR(255) NOT NULL,
  active_slot TINYINT NULL DEFAULT 1,
  activated_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  ended_at DATETIME(3) NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uq_referral_invitations_open (deck_id, session_id, active_slot),
  KEY idx_referral_invitations_profile (referrer_id, activated_at),
  CONSTRAINT fk_referral_invitation_profile FOREIGN KEY (referrer_id) REFERENCES referral_profiles(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS referral_visits (
  referrer_id CHAR(36) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  source_id VARCHAR(36) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  visitor_hash BINARY(32) NOT NULL,
  impressions INT UNSIGNED NOT NULL DEFAULT 0,
  reopens INT UNSIGNED NOT NULL DEFAULT 0,
  clicks INT UNSIGNED NOT NULL DEFAULT 0,
  public_visits INT UNSIGNED NOT NULL DEFAULT 0,
  PRIMARY KEY (referrer_id, source_id, visitor_hash),
  CONSTRAINT fk_referral_visit_profile FOREIGN KEY (referrer_id) REFERENCES referral_profiles(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS referral_signup_intents (
  token_hash BINARY(32) NOT NULL,
  referrer_id CHAR(36) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  source_id VARCHAR(36) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  benefit VARCHAR(500) NOT NULL,
  benefit_url VARCHAR(2048) NOT NULL,
  expires_at DATETIME(3) NOT NULL,
  consumed_at DATETIME(3) NULL,
  PRIMARY KEY (token_hash),
  KEY idx_referral_intents_expiry (expires_at),
  CONSTRAINT fk_referral_intent_profile FOREIGN KEY (referrer_id) REFERENCES referral_profiles(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS referral_attributions (
  user_id VARCHAR(191) NOT NULL,
  referrer_id CHAR(36) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  source_id VARCHAR(36) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  created_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  confirmed_at DATETIME(3) NULL,
  benefit VARCHAR(500) NOT NULL,
  benefit_url VARCHAR(2048) NOT NULL,
  benefit_claimed_at DATETIME(3) NULL,
  PRIMARY KEY (user_id),
  KEY idx_referral_attribution_profile (referrer_id, source_id, created_at),
  CONSTRAINT fk_referral_attribution_profile FOREIGN KEY (referrer_id) REFERENCES referral_profiles(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS referral_license_contracts (
  subscription_id VARCHAR(191) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  user_id VARCHAR(191) NOT NULL,
  contracted_at DATETIME(3) NOT NULL,
  PRIMARY KEY (subscription_id),
  KEY idx_referral_contracts_user (user_id),
  CONSTRAINT fk_referral_contract_attribution FOREIGN KEY (user_id) REFERENCES referral_attributions(user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
