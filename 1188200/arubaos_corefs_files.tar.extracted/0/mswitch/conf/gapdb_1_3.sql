-- Global AP Database original version (1.3)
-- This version is used in AOS 2.5

DROP DATABASE if exists gapdb;

CREATE database gapdb;
use gapdb;

CREATE TABLE global_ap_table (
    id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    wired_mac   VARCHAR(32) NOT NULL,
    location    INT UNSIGNED NOT NULL DEFAULT 0,
    ip          VARCHAR(32) NOT NULL,
    ap_type     VARCHAR(32) NOT NULL DEFAULT "AP-52",
    has_radios	TINYINT NOT NULL DEFAULT 1,
    name        VARCHAR(64) NOT NULL DEFAULT '',
    serial_no   VARCHAR(32) NOT NULL DEFAULT '',
    lms_ip      VARCHAR(32) NOT NULL,
    strap	TINYINT NOT NULL DEFAULT 0,
    status      ENUM ("down", "up") NOT NULL DEFAULT "up",

    UNIQUE INDEX wired_mac_index (wired_mac),
    INDEX        status_index (status),
    INDEX        lms_index (lms_ip)
);

-- The version table stores the database version.

CREATE TABLE version (
    version	VARCHAR(32) NOT NULL
);
INSERT version SET version="1.3";
