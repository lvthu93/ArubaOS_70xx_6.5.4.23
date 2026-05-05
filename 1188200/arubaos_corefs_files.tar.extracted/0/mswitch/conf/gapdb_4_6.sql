-- Add fields to store evdo and cert flags

use gapdb;

ALTER TABLE global_ap_table ADD evdo         TINYINT NOT NULL DEFAULT 0;
ALTER TABLE global_ap_table ADD cert         TINYINT NOT NULL DEFAULT 0;

UPDATE real_version SET version="4.6";
