-- $Id$
USE userdbv3;

DROP TABLE IF EXISTS cpsec_seq;
CREATE TABLE cpsec_seq (
    id			INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    tbl_name    VARCHAR(64) NOT NULL default '',
    cur_num     INT UNSIGNED DEFAULT 0,
    last_updated        INT UNSIGNED DEFAULT 0

);

