-- $Id$
DROP DATABASE if exists userdbv3;

CREATE database userdbv3;
use userdbv3;

CREATE TABLE userinfo (
    id          	INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    enable      	TINYINT DEFAULT 1,
    name        	VARCHAR(128) NOT NULL default '',
    email       	VARCHAR(128) NOT NULL default '',
    role        	VARCHAR(32) NOT NULL default '',
    password    	VARBINARY(128) NOT NULL,
    timeout     	INT UNSIGNED DEFAULT 0,
    vlan        	INT UNSIGNED DEFAULT 0,
    nasip       	INT UNSIGNED DEFAULT 0,
    guest_fullname  VARCHAR(128) default '',
    guest_company   VARCHAR(32) default '',
    start_date      INT UNSIGNED DEFAULT 0,
    sponsor_name    VARCHAR(64) default '',
    sponsor_email   VARCHAR(128) default '',
    grantor_name    VARCHAR(64) default '',
    grantor_role    VARCHAR(32) default '',
    status          INT UNSIGNED DEFAULT 0,
    guest_phone     VARCHAR(32) default '',
    comments        VARCHAR(128) default '',
    creation_date   INT UNSIGNED DEFAULT 0,
    sponsor_fullname    VARCHAR(64) default '',
    sponsor_dept        VARCHAR(64) default '',
    opt_field_1         VARCHAR(64) default '',
    opt_field_2         VARCHAR(64) default '',
    opt_field_3         VARCHAR(64) default '',
    opt_field_4         VARCHAR(64) default '',
    full_name		VARCHAR(64) NOT NULL default '',
    type        	INT UNSIGNED DEFAULT 0,
    ap_group		VARCHAR(64) NOT NULL default '',
    revoke_text		VARCHAR(64) NOT NULL default '',
    ap_authenticated	TINYINT DEFAULT 0,
    description		VARCHAR(64) NOT NULL default '',
    authen_username    	VARCHAR(64) NOT NULL default '',
    date_added  	INT UNSIGNED DEFAULT 0,
    ap_name		VARCHAR(64) NOT NULL default '',
    remote_ip		INT UNSIGNED DEFAULT 0
);

