
USE userdbv3;

DROP TABLE IF EXISTS devid_cache_version;
CREATE TABLE devid_cache_version (
        version         VARCHAR(32) NOT NULL
);

INSERT INTO devid_cache_version (version) VALUES ("0.02");

DROP TABLE IF EXISTS devid_cache;
CREATE TABLE devid_cache (
        mac             VARCHAR(24)     PRIMARY KEY,
        id              VARCHAR(128),
        id_time         INT
);
