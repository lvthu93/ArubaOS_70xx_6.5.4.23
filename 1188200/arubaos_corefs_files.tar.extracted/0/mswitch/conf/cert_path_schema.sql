
USE userdbv3;
--*
--* Certname and internal filepath table
--*
DROP TABLE IF EXISTS cert_path;
CREATE TABLE cert_path (
    id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    caname      BLOB NOT NULL default '',
    filename    BLOB NOT NULL default ''
);

