
USE userdbv3;

DROP TABLE IF EXISTS client_blacklist_version;
CREATE TABLE client_blacklist_version (
        version             VARCHAR(32) NOT NULL
); 

INSERT INTO client_blacklist_version (version) VALUES ("1.0");

DROP TABLE IF EXISTS client_blacklist;
CREATE TABLE client_blacklist (
    mac                     VARCHAR(32) PRIMARY KEY,
    time_of_blacklisting    INT         NOT NULL,
    blacklist_period        INT         NOT NULL,
    reason                  INT         NOT NULL
);
