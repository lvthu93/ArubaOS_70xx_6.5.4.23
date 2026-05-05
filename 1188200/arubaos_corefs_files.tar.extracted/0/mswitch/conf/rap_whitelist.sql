-- $Id$
USE userdbv3;

DROP TABLE IF EXISTS rap_whitelist;
CREATE TABLE rap_whitelist (
    id          	INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    enable      	TINYINT DEFAULT 1,
    type        	INT UNSIGNED DEFAULT 0,
    name        	VARCHAR(64) NOT NULL default '',
    fullname		VARCHAR(64) NOT NULL default '',
    ap_group		VARCHAR(64) NOT NULL default '',
    ap_name		    VARCHAR(64) NOT NULL default '',
    ap_authenticated	TINYINT DEFAULT 0,
    authen_username    	VARCHAR(64) NOT NULL default '',
    description		VARCHAR(64) NOT NULL default '',
    revoke_text		VARCHAR(64) NOT NULL default '',
    remote_ip		INT UNSIGNED DEFAULT 0,
    date_added  	INT UNSIGNED DEFAULT 0,
    state		    INT UNSIGNED DEFAULT 0,
    last_updated	INT UNSIGNED DEFAULT 0,
    cert_type		INT UNSIGNED DEFAULT 0,
    sequence_num	INT UNSIGNED DEFAULT 0,
    delta_time		INT UNSIGNED DEFAULT 0,
    modifier		VARCHAR(64) NOT NULL default '',
    flags           INT UNSIGNED DEFAULT 0
);

CREATE INDEX rap_whitelist_index ON rap_whitelist(name);

