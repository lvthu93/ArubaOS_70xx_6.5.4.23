-- Global AP Database upgrade from 4.0 to 4.1

use gapdb;

-- ext_ant added in 4.1.

ALTER TABLE global_radio_table ADD ext_ant TINYINT NOT NULL default 0;

UPDATE real_version SET version="4.1";
