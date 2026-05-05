--
-- Copyright (C) 2002-2005 by Aruba Wireless Networks, Inc.
-- All Rights Reserved.
-- 
-- This software is an unpublished work and is protected by copyright and 
-- trade secret law.  Unauthorized copying, redistribution or other use of 
-- this work is prohibited.
--
-- The above notice of copyright on this source code product does not indicate
-- any actual or intended publication of such source code.
--
DROP DATABASE if exists licensedb;

CREATE database licensedb;
use licensedb;

CREATE TABLE licenseinfo (
    id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    skey        VARCHAR(255) NOT NULL,
    installed   VARCHAR(255) NOT NULL,
    expires     VARCHAR(255) NOT NULL,
    complete    VARCHAR(4)   NOT NULL,
    enabled     VARCHAR(4)   NOT NULL,
    icount      VARCHAR(4)   NOT NULL,
    inactive    VARCHAR(4)   NOT NULL
);

CREATE TABLE licenseinfo_new (
    id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    skey        VARCHAR(255) NOT NULL,
    installed   VARCHAR(255) NOT NULL,
    expires     VARCHAR(255) NOT NULL,
    complete    VARCHAR(4)   NOT NULL,
    enabled     VARCHAR(4)   NOT NULL,
    icount      VARCHAR(4)   NOT NULL,
    inactive    VARCHAR(4)   NOT NULL
);
