# Active User Table
CREATE TABLE autTable (id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,		
	mac                VARCHAR(48) NOT NULL,
        ip                 VARCHAR(32) NOT NULL DEFAULT "0.0.0.0",
	mob_subnet         VARCHAR(32),
	mob_curMswitch     VARCHAR(32)  NOT NULL,
	mob_curVlan        TINYINT(4) UNSIGNED NOT NULL,
	mob_curSlot        TINYINT(4) UNSIGNED,	
	mob_curPort        INT UNSIGNED NOT NULL,
	homeAgent          VARCHAR(32),
	mob_homeNetMask    VARCHAR(32),
	mob_homeVlan       TINYINT(4) UNSIGNED	,	
	mob_essid          VARCHAR(48),
	mob_lastNonce      INT UNSIGNED DEFAULT 0,
        mob_startTime      VARCHAR(48) NOT NULL,
        modifiedTime       TIMESTAMP(14) NOT NULL,
        vpn_ipsec          VARCHAR(64) DEFAULT "no ipsec",
        vpn_l2tp           VARCHAR(32) DEFAULT "no l2tp",
        vpn_ppp            VARCHAR(32) DEFAULT "no ppp",
	vpn_authstate      VARCHAR(64) DEFAULT "none",
        vpn_pptp           VARCHAR(32) DEFAULT "no pptp",	
        auth_name          varchar(32) NOT NULL default '',
        auth_state         varchar(32) NOT NULL default "unauthenticated",
        auth_method        varchar(32) NOT NULL default '',
        auth_role          varchar(32) NOT NULL default "logon",
	UNIQUE INDEX   autIndex    (mac)
);


# Mobility Trail Table
#Create TABLE trailHistoryTable(id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
#		mac	       VARCHAR(48) NOT NULL,		
#      		ip             VARCHAR(32)  NOT NULL DEFAULT "0.0.0.0",	
#	 	curMswitch     VARCHAR(32)  NOT NULL	,
#		curVlan        TINYINT(4) UNSIGNED NOT NULL,	
#		curSlot        INT UNSIGNED,	
#		curPort        INT UNSIGNED NOT NULL,
#                type           ENUM("-", "AP", "MUX") NOT NULL DEFAULT "-",
#	        curBssid       VARCHAR(48) NOT NULL,
#		startTime      VARCHAR(48),
#	        endTime        VARCHAR(48),
#                modifiedTime   TIMESTAMP(14) NOT NULL
#);


# Home Agent Table 
#CREATE TABLE homeAgentTable(id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,	
#		subnet     VARCHAR(32)                  NOT NULL,
#		netmask    VARCHAR(32)                  NOT NULL,
#	      	homeAgent  VARCHAR(32)                  NOT NULL,
#	       	type       ENUM ("aruba", "non-aruba")  NOT NULL DEFAULT "non-aruba",
#		UNIQUE INDEX   hatIndex    (subnet, homeAgent)	
#);


# Mobility Trail Table
#Create TABLE trailTable(id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
#		mac	       VARCHAR(48) NOT NULL,		
#      		ip             VARCHAR(32)  NOT NULL DEFAULT "0.0.0.0",	
#		user           VARCHAR(48),
#	 	mob_curMswitch     VARCHAR(32)  NOT NULL	,
#		mob_curVlan        TINYINT(4) UNSIGNED NOT NULL,	
#		mob_curSlot        INT UNSIGNED,	
#		mob_curPort        INT UNSIGNED NOT NULL,
#	        mob_curBssid       VARCHAR(48) NOT NULL,
#		mob_startTime      VARCHAR(48),
#	        mob_endTime        VARCHAR(48),
#	        mob_stamp          DATETIME
#);



#-- Global Table
#DROP TABLE IF EXISTS globalTable;
#CREATE TABLE globalTable (id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY NOT NULL,
#        mac VARCHAR(48) NOT NULL,
#        ip VARCHAR(32) NOT NULL DEFAULT "0.0.0.0",
#        -- entrytype 0 = non-vpn authenticated, entrytype 1 = vpn authenticated 
#        entrytype INT UNSIGNED NOT NULL DEFAULT 0,
#        auth_name VARCHAR(32) NOT NULL DEFAULT '',
#        homeAgent VARCHAR(32) NOT NULL,
#        mob_curMswitch VARCHAR(32) NOT NULL DEFAULT "0.0.0.0",
#        auth_role varchar(32) NOT NULL default "logon",
#        modifiedTime TIMESTAMP(14) NOT NULL,
#        UNIQUE INDEX gblTableIndex (mac, entrytype),
#        INDEX ix_user (auth_name),
#        INDEX ix_user_mac (mac)
#);


#MSwitch Table
#Create TABLE mswitchTable(id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,	
#       		ip             VARCHAR(32)   NOT NULL DEFAULT "0.0.0.0",		
#	        UNIQUE INDEX   msIndex (ip)
#);
