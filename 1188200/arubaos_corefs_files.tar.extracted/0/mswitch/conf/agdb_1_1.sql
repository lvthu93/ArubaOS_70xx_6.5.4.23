-- Global AirGroup Database original version (1.1)

DROP DATABASE if exists agrp_db;

CREATE database agrp_db;
use agrp_db;

CREATE TABLE policy (
            mac_addr           VARCHAR(32) NOT NULL PRIMARY KEY,
            auto_tag           TINYINT UNSIGNED,
            ap_name            BLOB,
            ap_fqln            BLOB,
            ap_group           BLOB,
            shared_user_list   BLOB,
            shared_group_list  BLOB,
            shared_role_list   BLOB
-- TODO: Add some more fields here
);

-- The version table stores the database version.

CREATE TABLE version (
            version VARCHAR(32) NOT NULL
);
INSERT version SET version="1.1";

