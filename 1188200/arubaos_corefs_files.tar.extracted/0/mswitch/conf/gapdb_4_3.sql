-- Add a couple of fields for remote access (not currently used in sw).
-- This was taken from the file gapdb_3_4to3_5.sql in the moscato
-- branch.

use gapdb;

ALTER TABLE global_ap_table ADD authenticated TINYINT NOT NULL DEFAULT 0;
ALTER TABLE global_ap_table ADD auth_by_user VARCHAR(255)  NOT NULL;

UPDATE real_version SET version="4.3";
