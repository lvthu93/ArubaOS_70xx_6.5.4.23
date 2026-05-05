-- Add a field to store outer ip address for RAPs.

use gapdb;

ALTER TABLE global_ap_table ADD outer_ip VARCHAR(32) NOT NULL;

UPDATE real_version SET version="4.4";
