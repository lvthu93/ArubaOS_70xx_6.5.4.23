###########################################################################
# $Id$                                                                    #
#                                                                         #
#  schema.sql                       rlm_sql - FreeRADIUS SQL Module       #
#                                                                         #
#     Database schema for MySQL rlm_sql module                            #
#                                                                         #
#     To load:                                                            #
#         mysql -uroot -prootpass radius < schema.sql                     #
#                                                                         #
#  Mike Machado <mike@innercite.com>     #
###########################################################################

USE userdbv3;

DROP TABLE IF EXISTS authsurv_global;
CREATE TABLE authsurv_global (
    id              TINYINT UNSIGNED PRIMARY KEY,
    version         TINYINT UNSIGNED NOT NULL default 0
);

INSERT INTO authsurv_global VALUES (0, 2);
#
# Version 2:
#       - Added new column survmethod which indicates Auth-Suvival-Method
#         to both radcheck and radreply
#

#
# Table structure for table 'radcheck'
#

DROP TABLE IF EXISTS radcheck;
CREATE TABLE radcheck (
  id int(11) unsigned NOT NULL auto_increment,
  stationid varchar(33) NOT NULL default '',
  survmethod smallint unsigned NOT NULL default 0,
  username varchar(128) NOT NULL default '',
  attribute varchar(64)  NOT NULL default '',
  op char(2) NOT NULL DEFAULT '==',
  value varchar(253) NOT NULL default '',
  servername varchar(65) NOT NULL default '',
  modifiedTime timestamp(14) NOT NULL,
  PRIMARY KEY  (id),
  KEY stationid (stationid),
  KEY username (username(32)),
  INDEX ix_time (modifiedTime)
) ;

#
# Table structure for table 'radreply'
#

DROP TABLE IF EXISTS radreply;
CREATE TABLE radreply (
  id int(11) unsigned NOT NULL auto_increment,
  stationid varchar(33) NOT NULL default '',
  survmethod smallint unsigned NOT NULL default 0,
  username varchar(128) NOT NULL default '',
  attribute varchar(64) NOT NULL default '',
  op char(2) NOT NULL DEFAULT '=',
  value varchar(253) NOT NULL default '',
  modifiedTime timestamp(14) NOT NULL,
  PRIMARY KEY  (id),
  KEY stationid (stationid),
  KEY username (username(32)),
  INDEX ix_time (modifiedTime)
) ;

