-- Global AP Database upgrade from 3.2 to 3.3.

use gapdb;

ALTER TABLE global_ap_table ADD mesh         TINYINT NOT NULL DEFAULT 0;
ALTER TABLE global_ap_table ADD pppoe        TINYINT NOT NULL DEFAULT 0;
ALTER TABLE global_ap_table ADD sensor       TINYINT NOT NULL DEFAULT 0;

UPDATE real_version SET version="3.3";
