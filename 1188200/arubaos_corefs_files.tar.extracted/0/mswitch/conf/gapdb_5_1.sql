-- Add field to store standby info and standby IP

use gapdb;

ALTER TABLE global_ap_table ADD standby_connected TINYINT NOT NULL DEFAULT 0;
ALTER TABLE global_ap_table ADD standby_ip VARCHAR(40) NOT NULL;
ALTER TABLE global_ap_table ADD standby_status TINYINT NOT NULL DEFAULT 0;

UPDATE real_version SET version="5.1";
