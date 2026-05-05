-- Change length of IP address fields to support IPv6

use gapdb;

ALTER TABLE global_ap_table MODIFY ip VARCHAR(40) NOT NULL;
ALTER TABLE global_ap_table MODIFY lms_ip VARCHAR(40) NOT NULL;
ALTER TABLE global_ap_table MODIFY outer_ip VARCHAR(40) NOT NULL;

UPDATE real_version SET version="4.9";

