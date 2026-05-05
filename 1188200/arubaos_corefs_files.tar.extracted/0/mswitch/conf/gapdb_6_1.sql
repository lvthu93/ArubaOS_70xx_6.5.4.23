-- Add field to store standby info and standby IP

use gapdb;

ALTER TABLE global_ap_table ADD service_tag VARCHAR(10) NOT NULL DEFAULT '';

UPDATE real_version SET version="6.1";
