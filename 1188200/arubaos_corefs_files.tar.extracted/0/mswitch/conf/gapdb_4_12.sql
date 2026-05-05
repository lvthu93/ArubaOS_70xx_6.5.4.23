-- Added new ht_type "VHT-20mhz", "VHT-40mhz", "VHT-80mhz", "VHT-160mhz", 
--                   "VHT-80p80mhz"

use gapdb;

ALTER TABLE global_radio_table MODIFY ht_type ENUM ("none", "HT-20mhz", "HT-40mhz", 
            "VHT-20mhz", "VHT-40mhz", "VHT-80mhz", "VHT-160mhz", "VHT-80p80mhz") 
            NOT NULL;

UPDATE real_version SET version="4.12";
