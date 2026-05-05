-- $Id$
USE userdbv3;

DROP TABLE IF EXISTS cpsec_virt_clock;
CREATE TABLE cpsec_virt_clock (
    id			INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    ti			INT UNSIGNED DEFAULT 0,
    tc			INT UNSIGNED DEFAULT 0
);

