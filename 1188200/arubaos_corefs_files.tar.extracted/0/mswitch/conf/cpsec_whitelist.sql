-- $Id$
USE userdbv3;

DROP TABLE IF EXISTS cpsec_whitelist;
CREATE TABLE cpsec_whitelist (
    id			INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    enable		TINYINT DEFAULT 1,
    name		VARCHAR(64) NOT NULL default '',
    type		INT UNSIGNED DEFAULT 0,
    state		INT UNSIGNED DEFAULT 0,
    revoke_text		VARCHAR(64) NOT NULL default '',
    description		VARCHAR(64) NOT NULL default '',
    last_updated	INT UNSIGNED DEFAULT 0,
    fullname		VARCHAR(64) NOT NULL default '',
    authen_username	VARCHAR(64) NOT NULL default '',
    ap_name		VARCHAR(64) NOT NULL default '',
    ap_group		VARCHAR(64) NOT NULL default '',
    cert_type		INT UNSIGNED DEFAULT 0,
    secondary_key	VARCHAR(64) NOT NULL default '',
    sequence_num	INT UNSIGNED DEFAULT 0,
    delta_time		INT UNSIGNED DEFAULT 0,
    modifier		VARCHAR(64) NOT NULL default ''
);
CREATE INDEX cpsec_whitelist_index ON cpsec_whitelist(name);

