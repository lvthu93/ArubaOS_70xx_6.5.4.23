-- $Id$
DROP DATABASE if exists tmp_userdb;

CREATE database tmp_userdb;
use tmp_userdb;

CREATE TABLE userinfo (
    id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    enable      TINYINT DEFAULT 1,
    name        VARCHAR(64) NOT NULL default '',
    email       VARCHAR(64) NOT NULL default '',
    role        VARCHAR(32) NOT NULL default '',
    password    VARCHAR(128) NOT NULL,
    timeout     INT UNSIGNED DEFAULT 0,
    vlan        INT UNSIGNED DEFAULT 0,
    nasip       INT UNSIGNED DEFAULT 0,
    full_name           VARCHAR(64) NOT NULL default '',
    type                INT UNSIGNED DEFAULT 0,
    ap_group            VARCHAR(64) NOT NULL default '',
    revoke_text         VARCHAR(64) NOT NULL default '',
    ap_authenticated    TINYINT DEFAULT 0,
    description         VARCHAR(64) NOT NULL default '',
    authen_username     VARCHAR(64) NOT NULL default '',
    date_added          INT UNSIGNED DEFAULT 0

);

