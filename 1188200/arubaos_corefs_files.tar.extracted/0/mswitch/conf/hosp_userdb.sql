use userdbv3;

CREATE TABLE hosp_userinfo (
    id                          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    enable                      TINYINT DEFAULT 1,
    status                      INT UNSIGNED DEFAULT 0,
    name                        VARCHAR(64) NOT NULL default '',
    password                    VARBINARY(128) NOT NULL,
    fullname                    VARCHAR(64) default '',
    role                        VARCHAR(32) NOT NULL default '',
    timeout                     INT UNSIGNED DEFAULT 0,
    payment_method              CHAR DEFAULT '0',
    bw_up                       INT UNSIGNED DEFAULT 0,
    bw_down                     INT UNSIGNED DEFAULT 0,
    ip_type                     CHAR DEFAULT '0',
    total_bytes_sent            INT UNSIGNED DEFAULT 0,
    total_bytes_received        INT UNSIGNED DEFAULT 0
);

