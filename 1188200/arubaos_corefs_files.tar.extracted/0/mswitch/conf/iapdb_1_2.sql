-- Global IAP Database version (1.2)

use iapdb;

ALTER TABLE global_iap_table ADD subnet_name VARCHAR(128) NOT NULL DEFAULT "Unknown";
ALTER TABLE global_iap_table ADD max_bid INT DEFAULT 32768;
ALTER TABLE global_iap_table ADD branch_name VARCHAR(128) NOT NULL;

ALTER TABLE global_iap_table DROP PRIMARY KEY, ADD PRIMARY KEY(branch_key, subnet_name);

UPDATE version SET version="1.2";

