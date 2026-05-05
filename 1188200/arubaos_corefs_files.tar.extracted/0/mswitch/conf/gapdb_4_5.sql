-- Add and set a column to indicate if radio enabled or disabled (type=disabled discarded, Bug 34520).

use gapdb;

ALTER TABLE global_radio_table ADD enabled TINYINT NOT NULL DEFAULT 1;
UPDATE global_radio_table SET enabled=0 where type="disabled";

UPDATE real_version SET version="4.5";

