-- Adding ikev2 field

use gapdb;

UPDATE real_version SET version="4.10";
ALTER TABLE global_ap_table ADD ikev2         TINYINT NOT NULL DEFAULT 0;

