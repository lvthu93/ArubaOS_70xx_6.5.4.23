-- Add type spectrum

use gapdb;

ALTER TABLE global_radio_table MODIFY type ENUM ("air-monitor", "soft-ap",
        "sap-monitor", "mesh-portal", "mesh-point", "sensor", "disabled",
        "spectrum") NOT NULL;

UPDATE real_version SET version="4.8";

