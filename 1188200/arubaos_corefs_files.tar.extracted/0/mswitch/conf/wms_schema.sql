-- $Id$

DROP DATABASE IF EXISTS wms;
CREATE DATABASE wms;
USE wms;


-- finally we have version information
DROP TABLE IF EXISTS aruba_version;
CREATE TABLE aruba_version (
        version VARCHAR(32) NOT NULL,
        memo VARCHAR(255)
);

INSERT INTO aruba_version (version, memo) VALUES ("6.5.0", "Aruba 6.5.0");

-- table that maintains all wlan probes registered
DROP TABLE IF EXISTS probe_table;
CREATE TABLE probe_table (id INT UNSIGNED AUTO_INCREMENT NOT NULL,
        mac VARCHAR(32) NOT NULL,
        ip  VARCHAR(48) NOT NULL,
        lms_ip VARCHAR(48) NOT NULL,
        location INT UNSIGNED NOT NULL DEFAULT 0,
        type ENUM ("air-monitor", "soft-ap", "sap-monitor", "mesh-portal", "mesh-point") NOT NULL DEFAULT "air-monitor",
        phy_type ENUM ("80211a", "80211ag", "80211b", "80211g") NOT NULL DEFAULT "80211b", 
        status ENUM ("down", "up") NOT NULL DEFAULT "up",
        x_coord INT DEFAULT 0,
        y_coord INT DEFAULT 0,
        modified_time   TIMESTAMP(14),
        created_time    VARCHAR(14) NOT NULL DEFAULT 0,

        ap_type VARCHAR(32) NOT NULL DEFAULT 'AP-52',
        name VARCHAR(64) NOT NULL DEFAULT '',

        wired_mac VARCHAR(32) NOT NULL DEFAULT '',
        serial_no VARCHAR(32) NOT NULL DEFAULT '',

        ext_ant VARCHAR(8) NOT NULL DEFAULT "0",
        power_level INT DEFAULT 0,
        strap INT DEFAULT 0,
	ht_type ENUM ("none", "HT-20mhz", "HT-40mhz", "VHT-20mhz", "VHT-40mhz", "VHT-80mhz", "VHT-160mhz", "VHT-80plus80mhz") NOT NULL DEFAULT "none",
        phy_num INT NOT NULL DEFAULT 0,

        -- index
        PRIMARY KEY (id),
        INDEX ix_probe (mac, type, status),
        INDEX ix_probe_type (type),
        INDEX ix_probe_ii (ip, type),
        INDEX ix_probe_wt (wired_mac, type),
        INDEX ix_probe_name (name)
);

-- table that maintains all  access points discovered
DROP TABLE IF EXISTS ap_table;
CREATE TABLE ap_table (id INT UNSIGNED AUTO_INCREMENT NOT NULL,
        probe_id INT UNSIGNED NOT NULL, 
        bssid VARCHAR(32) NOT NULL,
        ip VARCHAR(48) NOT NULL DEFAULT '',
        ssid VARCHAR(33) NOT NULL,
        type ENUM ("soft-ap", "cisco-ap", "generic-ap", "mesh-ap") NOT NULL DEFAULT "generic-ap",
        phy_type ENUM ("80211a", "80211b", "80211g") NOT NULL DEFAULT "80211b", 
        location INT UNSIGNED NOT NULL DEFAULT 0,
        rap_type ENUM ("dos", "interfering", "known-interfering", "unsecure", "valid", "suspect-unsecure") NOT NULL DEFAULT "interfering",
        status ENUM ("down", "up") NOT NULL DEFAULT "up",
        ibss ENUM ("no", "yes") NOT NULL DEFAULT "no",

        name VARCHAR(64) NOT NULL,
        x_coord INT DEFAULT 0,
        y_coord INT DEFAULT 0,
        current_channel INT UNSIGNED DEFAULT 0,
        config_channel INT UNSIGNED DEFAULT 0,
        power_level INT DEFAULT 0,
        radius INT DEFAULT 0,

	ht_type ENUM ("none", "HT-20mhz", "HT-40mhz", "VHT-20mhz", "VHT-40mhz", "VHT-80mhz", "VHT-160mhz", "VHT-80plus80mhz") NOT NULL DEFAULT "none",
	ht_sec_channel INT UNSIGNED DEFAULT 0,

        modified_time   TIMESTAMP(14),
        created_time    VARCHAR(14) NOT NULL DEFAULT 0,

        match_mac VARCHAR(32) NOT NULL,
	match_conf_level INT DEFAULT 0,
	match_type ENUM ("ap-wm", "cfg-wm", "eth-gw-wm", "eth-wm", "ext-wm", "mms", "unknown", "user", "vap-override", "class-off", "ap-bssid", "prop-eth-wm", "ap-rule", "system-wm", "system-gw-wm") NOT NULL DEFAULT "unknown",
	match_method ENUM ("exact", "minus-one", "plus-one", "unknown", "oui") NOT NULL DEFAULT "unknown",
	match_ap_name VARCHAR(64),
	match_helper_ap VARCHAR(32) NOT NULL,
	match_time VARCHAR(21) NOT NULL DEFAULT 0,

        encryption INT DEFAULT 0,
        dos_enabled ENUM ("no", "yes") NOT NULL DEFAULT "no",
        sta_id INT UNSIGNED NOT NULL,

        -- index
        PRIMARY KEY (id),
        INDEX ix_ap (bssid, rap_type, status, type),
        INDEX ix_ap_ii (ip, phy_type, rap_type, id),
        INDEX ix_ap_type (rap_type),
        INDEX ix_ap_iii (name, rap_type)
);

-- table that maintains all sta discovered
DROP TABLE IF EXISTS sta_table;
CREATE TABLE sta_table (id INT UNSIGNED AUTO_INCREMENT NOT NULL,
        probe_id INT UNSIGNED NOT NULL, 
        ap_id INT UNSIGNED NOT NULL, 
        mac VARCHAR(32) NOT NULL,
        is_ap ENUM ("no", "yes") NOT NULL DEFAULT "yes",
        status ENUM ("down", "failed", "up") NOT NULL DEFAULT "up",
        rsta_type ENUM ("dos", "interfering", "valid") NOT NULL DEFAULT "interfering",
        modified_time   TIMESTAMP(14),
        created_time    VARCHAR(14) NOT NULL DEFAULT 0,

	ht_type ENUM ("none", "HT-20mhz", "HT-40mhz", "VHT-20mhz", "VHT-40mhz", "VHT-80mhz", "VHT-160mhz", "VHT-80plus80mhz") NOT NULL DEFAULT "none",
	ht_sec_channel INT UNSIGNED DEFAULT 0,
        phy_type ENUM ("80211a", "80211b", "80211g") NOT NULL DEFAULT "80211b", 

        -- index
        PRIMARY KEY (id),
        INDEX ix_sta (mac, ap_id, rsta_type, is_ap, status),
        INDEX ix_sta_type (rsta_type),
        INDEX ix_sta_ap_id (ap_id),
        INDEX ix_sta_ii (ap_id, is_ap, status)
);

DROP TABLE IF EXISTS probe_sta_table;
CREATE TABLE probe_sta_table (probe_id INT UNSIGNED NOT NULL,
        sta_id INT UNSIGNED NOT NULL,
        signal INT UNSIGNED NOT NULL,
        noise INT UNSIGNED NOT NULL,
        frame_retry_rate INT UNSIGNED NOT NULL,
        frame_low_speed_rate INT UNSIGNED NOT NULL,
        frame_receive_error_rate INT UNSIGNED NOT NULL,
        frame_fragmentation_rate INT UNSIGNED NOT NULL,
        bandwidth_rate INT UNSIGNED NOT NULL,
        modified_time TIMESTAMP(14),

        -- index
        PRIMARY KEY (probe_id, sta_id),
        INDEX ix_probe_sta_id (sta_id)
);

DROP TABLE IF EXISTS event_table;
CREATE TABLE event_table (id INT UNSIGNED AUTO_INCREMENT NOT NULL,
        mac VARCHAR(32) NOT NULL,
        probe_id INT UNSIGNED NOT NULL,
        event_type INT UNSIGNED NOT NULL,
        event_info VARCHAR (64) NOT NULL DEFAULT "",
        count INT UNSIGNED DEFAULT "1",
        description VARCHAR(255),
        correlation_time INT UNSIGNED NOT NULL DEFAULT 0,
        modified_time TIMESTAMP(14),

        -- index
        PRIMARY KEY (id),
        INDEX ix_event (mac, event_type, event_info),
        INDEX ix_event_type (event_type)
);

DROP TABLE IF EXISTS event_type_table;
CREATE TABLE event_type_table (
        -- type - 1 is real type value
        type            INT UNSIGNED AUTO_INCREMENT NOT NULL,
        name            VARCHAR(64) NOT NULL,
        target_type     ENUM ("AP", "STA", "APorSTA", "PROBE") NOT NULL DEFAULT "AP",
        threat_level    ENUM ("LOW", "MEDIUM", "HIGH") NOT NULL DEFAULT "LOW",
        feature_type    ENUM ("INFRASTRUCTURE", "CLIENT") NOT NULL DEFAULT "INFRASTRUCTURE",
        feature_action  ENUM ("DETECTION", "PROTECTION") NOT NULL DEFAULT "DETECTION",
        setting         VARCHAR(64) NOT NULL DEFAULT "",
        event_occurrence_type    ENUM ("SINGLE", "REPEATABLE", "STATEFUL") NOT NULL DEFAULT "SINGLE",
        no_db_support   TINYINT NOT NULL DEFAULT 1,
        wve             VARCHAR(255) NOT NULL DEFAULT "",
        -- New event_type col is type-1 to match event_type in event_table bug 44914
        event_type INT UNSIGNED NOT NULL,

        -- index
        PRIMARY KEY (type),
        INDEX ix_type_2 (event_type)
);


-- Global Table
DROP TABLE IF EXISTS global_user_table;
CREATE TABLE global_user_table (id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY NOT NULL,
        mac VARCHAR(48) NOT NULL,		
     	ip VARCHAR(32) NOT NULL DEFAULT "0.0.0.0",	
        auth_name VARCHAR(32) NOT NULL DEFAULT '',
    	homeAgent VARCHAR(32) NOT NULL,
        auth_role varchar(32) NOT NULL default "logon",
        modifiedTime TIMESTAMP(14) NOT NULL,
        UNIQUE INDEX gblIndex (mac),
        INDEX ix_user (auth_name)
);


--
-- Site Survey Tables
--

DROP TABLE IF EXISTS building;
CREATE TABLE building (
    location            INT UNSIGNED NOT NULL,
    name                VARCHAR(64),
    protocol            ENUM ("802.11a", "802.11ab", "802.11b", "802.11g")
                        DEFAULT "802.11b",
    throughput          ENUM ("1", "2", "5.5", "11", "6", "9", "12", "18",
                              "24", "36", "48", "54") DEFAULT 11,
    am_ratio            ENUM ("1", "2", "5.5", "11", "6", "9", "12", "18",
                              "24", "36", "48", "54") DEFAULT 11,
    oe_factor           INT UNSIGNED DEFAULT 120,
    total_users         INT UNSIGNED DEFAULT 0,
    is_users_per_ap     ENUM ("false", "true") DEFAULT "true",
    users_per_ap        INT UNSIGNED DEFAULT 0,
    throughput_per_user INT UNSIGNED DEFAULT 0,
    width               INT UNSIGNED DEFAULT 0,
    length              INT UNSIGNED DEFAULT 0,
    inter_floor_height  INT UNSIGNED DEFAULT 0,
    modified_time       TIMESTAMP(14),

    -- indices
    PRIMARY KEY         (location)
);


DROP TABLE IF EXISTS floor;
CREATE TABLE floor (
    location            INT UNSIGNED NOT NULL,
    floor_level         INT UNSIGNED NOT NULL,

    -- indices
    PRIMARY KEY         (location)
);


DROP TABLE IF EXISTS access_point_power_level;
CREATE TABLE access_point_power_level (
    type                ENUM ("soft-ap", "cisco-ap", "generic-ap") NOT NULL
                        DEFAULT "generic-ap",
    power               DOUBLE UNSIGNED NOT NULL,

    -- indices
    PRIMARY KEY         (type, power)
);


DROP TABLE IF EXISTS suggested_access_point;
CREATE TABLE suggested_access_point (
    location            INT UNSIGNED NOT NULL,
    type ENUM ("air-monitor", "soft-ap", "sap-monitor") DEFAULT "soft-ap",
    phy_type ENUM ("80211a", "80211b", "80211g") NOT NULL DEFAULT "80211b", 
    x_coord             INT,
    y_coord             INT,
    channel             INT,
    power_level         INT,
    radius              INT,

    -- indices
    PRIMARY KEY         (location, phy_type)
);


DROP TABLE IF EXISTS area;
CREATE TABLE area (
    area_id             INT UNSIGNED NOT NULL,
    location            INT UNSIGNED NOT NULL,
    name                VARCHAR(64),
    flag                ENUM ("care not", "cover not"),
    x_coord             INT,
    y_coord             INT,
    width               INT,
    length              INT,

    -- indices
    PRIMARY KEY         (area_id, location)
);


DROP TABLE IF EXISTS rra_calibration;
CREATE TABLE rra_calibration (
    src_bssid           VARCHAR(32) NOT NULL,
    dst_bssid           VARCHAR(32) NOT NULL,
    power_level         INT NOT NULL DEFAULT 0,
    data_rate_1         INT DEFAULT 0,
    data_rate_2         INT DEFAULT 0,
    data_rate_5_5       INT DEFAULT 0,
    data_rate_11        INT DEFAULT 0,
    data_rate_6         INT DEFAULT 0,
    data_rate_9         INT DEFAULT 0,
    data_rate_12        INT DEFAULT 0,
    data_rate_18        INT DEFAULT 0,
    data_rate_24        INT DEFAULT 0,
    data_rate_36        INT DEFAULT 0,
    data_rate_48        INT DEFAULT 0,
    data_rate_54        INT DEFAULT 0,
    signal_1            INT DEFAULT 0,
    signal_2            INT DEFAULT 0,
    signal_5_5          INT DEFAULT 0,
    signal_11           INT DEFAULT 0,
    signal_6            INT DEFAULT 0,
    signal_9            INT DEFAULT 0,
    signal_12           INT DEFAULT 0,
    signal_18           INT DEFAULT 0,
    signal_24           INT DEFAULT 0,
    signal_36           INT DEFAULT 0,
    signal_48           INT DEFAULT 0,
    signal_54           INT DEFAULT 0,

    -- indices
    PRIMARY KEY         (src_bssid, dst_bssid, power_level)
);


DROP TABLE IF EXISTS rra_ha;
CREATE TABLE rra_ha (
    bssid		        VARCHAR(32) NOT NULL,
    ssm_id              INT UNSIGNED NOT NULL,
    channel             INT,
    current_channel     INT,
    power_level         INT,
    current_power_level INT,
    radius              INT,

    -- indices
    PRIMARY KEY         (bssid)
);

DROP TABLE IF EXISTS active_plan;
CREATE TABLE active_plan (
    ssm_id              INT UNSIGNED NOT NULL,
    ha_bssid            VARCHAR(32) NOT NULL,
    
    -- indices
    PRIMARY KEY         (ssm_id)
);


--
-- Site Survey NG Tables
--

DROP TABLE IF EXISTS sap_ng;
CREATE TABLE sap_ng (
    location            INT UNSIGNED NOT NULL,
    fixed               ENUM ("false", "true") DEFAULT "false",
    name                VARCHAR(64) NOT NULL DEFAULT "",
    phy_type            ENUM ("802.11a", "802.11g") NOT NULL DEFAULT "802.11g",
    x                   INT,
    y                   INT,
    type                ENUM("air-monitor", "soft-ap", "sap-monitor",
                             "cisco-ap", "generic-ap") DEFAULT "soft-ap",
    channel             INT,
    power_level         INT,
    memo                VARCHAR(255),

    modified_time       TIMESTAMP(14),

    -- indices
    PRIMARY KEY         (location, phy_type),
    INDEX               modified_time_index (modified_time),
    INDEX               name_index (name)
);

-- this is only to keep additional information
DROP TABLE IF EXISTS dap_ng;
CREATE TABLE dap_ng (
    location            INT UNSIGNED NOT NULL,
    name                VARCHAR(64),
    x                   INT,
    y                   INT,
    memo                VARCHAR(255),

    -- indices
    PRIMARY KEY         (location)
);

DROP TABLE IF EXISTS area_ng;
CREATE TABLE area_ng (
    buildingid          INT UNSIGNED NOT NULL,
    floorid             INT UNSIGNED NOT NULL,
    areaid              INT UNSIGNED NOT NULL,
    name                VARCHAR(64),
    type                VARCHAR(12),    -- care-not | deploy-not
    x                   INT,
    y                   INT,
    width               INT,
    length              INT,

    -- indices
    PRIMARY KEY         (buildingid, floorid, areaid)
);

DROP TABLE IF EXISTS floor_ng;
CREATE TABLE floor_ng (
    buildingid          INT UNSIGNED NOT NULL,
    floorid             INT UNSIGNED NOT NULL,
    name                VARCHAR(64),
    bgimg               VARCHAR(64),
    areas_open          ENUM ("false", "true") DEFAULT "false",
    saps_open           ENUM ("false", "true") DEFAULT "true",
    daps_open           ENUM ("false", "true") DEFAULT "true",

    -- indices
    PRIMARY KEY         (buildingid, floorid)
);

DROP TABLE IF EXISTS bldg_ng;
CREATE TABLE bldg_ng (
    buildingid          INT UNSIGNED NOT NULL,
    name                VARCHAR(64) DEFAULT "",
    width               INT UNSIGNED DEFAULT 200,
    length              INT UNSIGNED DEFAULT 100,
    inter_floor_height  INT UNSIGNED DEFAULT 30,
    unit                VARCHAR(12) DEFAULT "feet",     -- feet | meters
    protocol            ENUM ("802.11a", "802.11ag", "802.11g")
                        DEFAULT "802.11ag",
    oe_factor           INT UNSIGNED DEFAULT 100,
    total_users         INT UNSIGNED DEFAULT 10,
    users_per_ap        INT UNSIGNED DEFAULT 10,
    am_cover_outside    ENUM ("false", "true") DEFAULT "false",
    naps                INT UNSIGNED DEFAULT 0,
    nams                INT UNSIGNED DEFAULT 0,
    g_desired_rate      ENUM ("1", "2", "5.5", "11", "6", "9", "12", "18",
                              "24", "36", "48", "54") DEFAULT 11,
    g_minimum_rate      ENUM ("1", "2", "5.5", "11", "6", "9", "12", "18",
                              "24", "36", "48", "54") DEFAULT 2,
    g_am_rate           ENUM ("1", "2", "5.5", "11", "6", "9", "12", "18",
                              "24", "36", "48", "54") DEFAULT 5.5,
    a_desired_rate      ENUM ("6", "9", "12", "18", "24", "36", "48", "54") DEFAULT "54",
    a_minimum_rate      ENUM ("6", "9", "12", "18", "24", "36", "48", "54") DEFAULT "12",
    a_am_rate           ENUM ("6", "9", "12", "18", "24", "36", "48", "54") DEFAULT "36",
    iterations_per_step INT UNSIGNED DEFAULT 10,
    zoom                INT UNSIGNED DEFAULT 100,
    margin              INT UNSIGNED DEFAULT 30,
    -- none | ap-802.11a | am-802.11g | ...
    coverage_protocol   VARCHAR(10) DEFAULT "none",
    -- 0 | 1 | 5.5 | 11 | 54
    coverage_rate       VARCHAR(10) DEFAULT "0",
    other_floors        ENUM ("false", "true") DEFAULT "false",
    memo                VARCHAR(255) DEFAULT "",
    modified_time       TIMESTAMP(14),

    -- indices
    PRIMARY KEY         (buildingid)
);


--*
--* RF Plan Tables for 3.0
--*

DROP TABLE IF EXISTS sap_xg;
CREATE TABLE sap_xg (
    ap_name             VARCHAR(64) NOT NULL,
    floor_name          VARCHAR(64) NOT NULL,
    building_name       VARCHAR(64) NOT NULL,
    campus_name         VARCHAR(64) NOT NULL,
    fqln                VARCHAR(255) NOT NULL,

    fixed               ENUM ("false", "true") DEFAULT "false",
    phy_type            ENUM ("802.11a", "802.11g") NOT NULL DEFAULT "802.11g",
    x                   INT,
    y                   INT,
    type                ENUM("air-monitor", "soft-ap", "sap-monitor",
                             "cisco-ap", "generic-ap") DEFAULT "soft-ap",
    channel             INT,
    power_level         INT,
    ht_type             ENUM ("none", "HT-20mhz", "HT-40mhz", "VHT-20mhz", "VHT-40mhz", "VHT-80mhz", "VHT-160mhz", "VHT-80plus80mhz") NOT NULL DEFAULT "none",
    ht_sec_channel      INT UNSIGNED DEFAULT 0,
    memo                VARCHAR(255),

    modified_time       TIMESTAMP(14),

    -- indices
    PRIMARY KEY         (ap_name, phy_type),
    INDEX               ix_sap_xg_modified_time (modified_time)
);

-- this is only to keep additional information
DROP TABLE IF EXISTS dap_xg;
CREATE TABLE dap_xg (
    ap_name             VARCHAR(64) NOT NULL,
    floor_name          VARCHAR(64) NOT NULL,
    building_name       VARCHAR(64) NOT NULL,
    campus_name         VARCHAR(64) NOT NULL,
    fqln                VARCHAR(255) NOT NULL,

    x                   INT,
    y                   INT,
    memo                VARCHAR(255),

    modified_time       TIMESTAMP(14),

    -- indices
    PRIMARY KEY         (ap_name),
    INDEX               ix_dap_xg_modified_time (modified_time)
);

DROP TABLE IF EXISTS area_xg;
CREATE TABLE area_xg (
    area_id             INT NOT NULL,
    area_name           VARCHAR(64) NOT NULL,
    floor_name          VARCHAR(64) NOT NULL,
    building_name       VARCHAR(64) NOT NULL,
    campus_name         VARCHAR(64) NOT NULL,

    type                VARCHAR(12),    -- care-not | deploy-not | cover-11n
    x                   INT,
    y                   INT,
    width               INT,
    length              INT,

    modified_time       TIMESTAMP(14),

    -- indices
    PRIMARY KEY         (area_name, floor_name, building_name, campus_name),
    INDEX               ix_area_xg_modified_time (modified_time)
);

DROP TABLE IF EXISTS floor_xg;
CREATE TABLE floor_xg (
    floor_name          VARCHAR(64) NOT NULL,
    building_name       VARCHAR(64) NOT NULL,
    campus_name         VARCHAR(64) NOT NULL,

    level               INT NOT NULL,
    bgimg               VARCHAR(64),
    areas_open          ENUM ("false", "true") DEFAULT "false",
    saps_open           ENUM ("false", "true") DEFAULT "true",
    daps_open           ENUM ("false", "true") DEFAULT "true",

    modified_time       TIMESTAMP(14),

    -- indices
    PRIMARY KEY         (floor_name, building_name, campus_name),
    INDEX               ix_floor_xg_modified_time (modified_time)
);

DROP TABLE IF EXISTS building_xg;
CREATE TABLE building_xg (
    building_name       VARCHAR(64) NOT NULL,
    campus_name         VARCHAR(64) NOT NULL,

    width               INT UNSIGNED DEFAULT 200,
    length              INT UNSIGNED DEFAULT 100,
    inter_floor_height  INT UNSIGNED DEFAULT 30,
    unit                VARCHAR(12) DEFAULT "feet",     -- feet | meters
    protocol            ENUM ("802.11a", "802.11ag", "802.11agn", "802.11an",
                              "802.11g", "802.11gn") DEFAULT "802.11ag",
    oe_factor           INT UNSIGNED DEFAULT 100,
    total_users         INT UNSIGNED DEFAULT 10,
    users_per_ap        INT UNSIGNED DEFAULT 10,
    am_cover_outside    ENUM ("false", "true") DEFAULT "false",
    naps                INT UNSIGNED DEFAULT 0,
    nams                INT UNSIGNED DEFAULT 0,
    g_desired_rate      ENUM ("1", "2", "5.5", "11", "6", "9", "12", "18",
                              "24", "36", "48", "54") DEFAULT 11,
    g_minimum_rate      ENUM ("1", "2", "5.5", "11", "6", "9", "12", "18",
                              "24", "36", "48", "54") DEFAULT 2,
    g_am_rate           ENUM ("1", "2", "5.5", "11", "6", "9", "12", "18",
                              "24", "36", "48", "54",
                              "6.5", "13", "19.5", "26", "39", "52", "58.5",
                              "65", "78", "104", "117", "130",
                              "13.5", "27", "40.5", "54", "81", "108", "121.5",
                              "135", "162", "216", "243", "270") DEFAULT "5.5",
    a_desired_rate      ENUM ("6", "9", "12", "18", "24", "36", "48", "54") DEFAULT "54",
    a_minimum_rate      ENUM ("6", "9", "12", "18", "24", "36", "48", "54") DEFAULT "12",
    a_am_rate           ENUM ("6", "9", "12", "18", "24", "36", "48", "54",
                              "6.5", "13", "19.5", "26", "39", "52", "58.5",
                              "65", "78", "104", "117", "130",
                              "13.5", "27", "40.5", "54", "81", "108", "121.5",
                              "135", "162", "216", "243", "270") DEFAULT "36",
    iterations_per_step INT UNSIGNED DEFAULT 10,
    zoom                INT UNSIGNED DEFAULT 100,
    margin              INT UNSIGNED DEFAULT 30,
    -- none | ap-802.11a | am-802.11g | ...
    coverage_protocol   VARCHAR(10) DEFAULT "none",
    -- 0 | 1 | 5.5 | 11 | 54
    coverage_rate       VARCHAR(10) DEFAULT "0",
    other_floors        ENUM ("false", "true") DEFAULT "false",
    memo                VARCHAR(255) DEFAULT "",

    ext_ant             INT,    -- 1 = true, 0 = false
    ap_opt              INT,	-- 1 = coverage, 2 = capacity, 4 = custom
    am_opt              INT,    -- 1 = coverage, 4 = custom

    -- none | leagcy+ht | legacy | ht
    coverage_ht_type    VARCHAR(10) DEFAULT "none",
    ht_g_type           ENUM ("HT-20mhz", "HT-40mhz", "VHT-20mhz", "VHT-40mhz", "VHT-80mhz", "VHT-160mhz", "VHT-80plus80mhz", "none") DEFAULT "none",
    ht_g_desired_rate   VARCHAR(10) DEFAULT "0",
    ht_a_type           ENUM ("HT-20mhz", "HT-40mhz", "VHT-20mhz", "VHT-40mhz", "VHT-80mhz", "VHT-160mhz", "VHT-80plus80mhz", "none") DEFAULT "none",
    ht_a_desired_rate   VARCHAR(10) DEFAULT "0",

    modified_time       TIMESTAMP(14),

    -- indices
    PRIMARY KEY         (building_name, campus_name),
    INDEX               ix_building_xg_modified_time (modified_time)
);

DROP TABLE IF EXISTS campus_xg;
CREATE TABLE campus_xg (
    campus_name         VARCHAR(64) NOT NULL,
    campus_contact      VARCHAR(64) NOT NULL,
    campus_country      VARCHAR(64) NOT NULL,	-- not used for now
    modified_time       TIMESTAMP(14),

    -- indices
    PRIMARY KEY         (campus_name),
    INDEX               ix_campus_xg_modified_time (modified_time)
);

DROP TABLE IF EXISTS plan_info_updated;
CREATE TABLE plan_info_updated (
    id                  TINYINT NOT NULL DEFAULT '1',
    modified_time       TIMESTAMP(14),
    PRIMARY KEY         (id)
) MAX_ROWS = 1;


--*
--* HTTP session table
--*

DROP TABLE IF EXISTS http_session;
CREATE TABLE http_session (
    sid            VARCHAR(64) NOT NULL,    -- session uuid
    ip             VARCHAR(48) NOT NULL,    -- client ip address
    user           VARCHAR(128) NOT NULL,
    role           VARCHAR(128) NOT NULL,
    permit_list    BLOB NOT NULL,           -- comma separated list of permits
    modified_time  TIMESTAMP(14),
    created_time   VARCHAR(14) NOT NULL DEFAULT 0,
    admin tinyint(4) DEFAULT '1' NOT NULL,

    PRIMARY KEY (sid)
)MAX_ROWS=1100 ;

DROP TABLE IF EXISTS http_config;
CREATE TABLE http_config (
    http_session_timeout   INT UNSIGNED NOT NULL,
    http_abs_session_timeout   INT UNSIGNED NOT NULL,
    PRIMARY KEY (http_session_timeout)
);

INSERT INTO http_config (http_session_timeout, http_abs_session_timeout) VALUES (900, 0);

-- pre-populate AccessPointType table
INSERT INTO access_point_power_level (type, power) VALUES ("soft-ap", 0);
INSERT INTO access_point_power_level (type, power) VALUES ("soft-ap", 1);
INSERT INTO access_point_power_level (type, power) VALUES ("soft-ap", 2);
INSERT INTO access_point_power_level (type, power) VALUES ("soft-ap", 3);
INSERT INTO access_point_power_level (type, power) VALUES ("cisco-ap", 0);
INSERT INTO access_point_power_level (type, power) VALUES ("cisco-ap", 1);
INSERT INTO access_point_power_level (type, power) VALUES ("cisco-ap", 2);
INSERT INTO access_point_power_level (type, power) VALUES ("cisco-ap", 3);
INSERT INTO access_point_power_level (type, power) VALUES ("generic-ap", 0);
INSERT INTO access_point_power_level (type, power) VALUES ("generic-ap", 1);
INSERT INTO access_point_power_level (type, power) VALUES ("generic-ap", 2);
INSERT INTO access_point_power_level (type, power) VALUES ("generic-ap", 3);


-- default campus
INSERT INTO campus_xg (campus_name, campus_contact, campus_country, modified_time) VALUES ('Main Campus', 'default', 'US', 0);


-- EOF --
