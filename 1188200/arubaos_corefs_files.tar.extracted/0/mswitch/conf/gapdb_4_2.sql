-- This is the former gapdb_3_3to3_4.sql, which was integrated from
-- another branch. To make sure everyone gets this change, the FQLN
-- index will now be added in version 4.2.

use gapdb;

ALTER TABLE global_ap_table ADD INDEX fqln_index (fqln);

UPDATE real_version SET version="4.2";
