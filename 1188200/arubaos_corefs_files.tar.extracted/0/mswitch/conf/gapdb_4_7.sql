-- Add field to store CPSEC denied flag

use gapdb;

ALTER TABLE global_ap_table ADD cpsec_denied TINYINT NOT NULL DEFAULT 0;

UPDATE real_version SET version="4.7";
