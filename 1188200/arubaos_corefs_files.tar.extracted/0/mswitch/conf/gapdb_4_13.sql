-- Add field to store custom-cert info

use gapdb;

ALTER TABLE global_ap_table ADD usb_cc_rap       TINYINT NOT NULL DEFAULT 0;

UPDATE real_version SET version="4.13";
