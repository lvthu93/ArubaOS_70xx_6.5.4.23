-- $Id$
USE userdbv3;

DROP TABLE IF EXISTS cpsec_master_ctlr_list;
CREATE TABLE cpsec_master_ctlr_list (
    id				INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    macaddr			VARCHAR(64) NOT NULL default '',
    ipaddr			VARCHAR(64) NOT NULL default '',
    seq_num			INT UNSIGNED DEFAULT 0,
    remote_seq_num		INT UNSIGNED DEFAULT 0,
    send_null_update_count	INT UNSIGNED DEFAULT 0,
    active			INT UNSIGNED DEFAULT 0,
    l_purge_flag    INT UNSIGNED DEFAULT 0,
    r_purge_flag    INT UNSIGNED DEFAULT 0,
    remote_last_seq_num	INT UNSIGNED DEFAULT 0,
    last_update_sent        INT UNSIGNED DEFAULT 0,
    last_update_rcvd        INT UNSIGNED DEFAULT 0
);

