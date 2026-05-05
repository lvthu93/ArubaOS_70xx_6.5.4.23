-- Global AP Database upgrade from 1.3 to 3.2

use gapdb;

ALTER TABLE global_ap_table ADD ap_group     VARCHAR(63)  NOT NULL;
ALTER TABLE global_ap_table ADD fqln         VARCHAR(255) NOT NULL;
ALTER TABLE global_ap_table ADD last_update  TIMESTAMP;

-- Auto-Provisioning table

CREATE TABLE auto_prov_table (
    wired_mac   VARCHAR(32)  NOT NULL,
    id          INT UNSIGNED NOT NULL,
    param       VARCHAR(64)  NOT NULL,
    value       VARCHAR(255) NOT NULL,

    INDEX       item_index (wired_mac, id)
);

-- Auto-provisioning ID table

create table auto_prov_id (
    next_id     INT UNSIGNED AUTO_INCREMENT PRIMARY KEY
);

-- Because of an error in earlier versions of sapm, we need to leave the
-- original "version" table intact with a version of "1.3". The
-- "real_version" table contains the actual database version.

DROP TABLE IF EXISTS real_version;
CREATE TABLE real_version (
    version     VARCHAR(32) NOT NULL
);
INSERT real_version SET version="3.2";

UPDATE global_ap_table set serial_no='' where serial_no='-';

-- If no name and location is set, set name to location.

UPDATE global_ap_table
    SET name=concat((location >> 24) & 0xff, '.',
                    (location >> 16) & 0xff, '.',
                    location & 0xffff)
    WHERE name='' and location != 0 && location != 0xffffffff;

-- If no group, set to default.

UPDATE global_ap_table SET ap_group='default' WHERE ap_group='';
