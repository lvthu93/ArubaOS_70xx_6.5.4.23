-- Global IAP Database original version (1.1)

DROP DATABASE if exists iapdb;

CREATE database iapdb;
use iapdb;

CREATE TABLE global_iap_table (
            branch_key      VARCHAR(64) NOT NULL PRIMARY KEY,
            branch_id       INT UNSIGNED,
            status_flag     ENUM ("down", "up") NOT NULL DEFAULT "up",
            mac_addr        VARCHAR(12) NOT NULL
---         status_flag     CHAR ('D', 'U') NOT NULL DEFAULT 'U'

---             UNIQUE INDEX wired_mac_index (wired_mac),
---             INDEX        status_index (status),
---             INDEX        lms_index (lms_ip)
);

-- The version table stores the database version.

CREATE TABLE version (
            version VARCHAR(32) NOT NULL
);
INSERT version SET version="1.1";

