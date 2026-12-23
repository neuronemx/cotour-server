ALTER TABLE referral_license_contracts
  ADD COLUMN plan VARCHAR(32) CHARACTER SET ascii COLLATE ascii_bin NULL,
  ADD COLUMN billing_interval VARCHAR(16) CHARACTER SET ascii COLLATE ascii_bin NULL,
  ADD COLUMN commission_paid_at DATETIME(3) NULL,
  ADD COLUMN commission_paid_by VARCHAR(191) NULL;
