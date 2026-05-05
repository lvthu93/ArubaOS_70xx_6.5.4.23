-- Global AP Database upgrade from 3.3 to 4.0

use gapdb;

-- radio table added in v4.0

CREATE TABLE global_radio_table (
    wired_mac    VARCHAR(32) NOT NULL,
    radio_num    TINYINT UNSIGNED NOT NULL,
    bssid        VARCHAR(32) NOT NULL,
    phy_type     ENUM ("80211a", "80211g", "80211ag") NOT NULL, 
    type         ENUM ("air-monitor", "soft-ap", "sap-monitor", "mesh-portal",
                       "mesh-point", "sensor", "disabled") NOT NULL,
    ht_type      ENUM ("none", "HT-20mhz", "HT-40mhz") NOT NULL,
    channel      TINYINT UNSIGNED NOT NULL,
    ht_sec_chan  TINYINT UNSIGNED NOT NULL,
    power        TINYINT UNSIGNED NOT NULL,
    clients      INT UNSIGNED NOT NULL,
    last_update  TIMESTAMP,

    UNIQUE INDEX radio_index (wired_mac, radio_num)
);

UPDATE real_version SET version="4.0";
