#!/bin/sh
#
# To upgrade pre 3.0 plans.
# Written by SJ.


MYSQL="mysql -h localhost -u root -B -N"


# void err_exit(String msg)
err_exit ()
{
    echo $*;
    exit 255;
}


# void upgrade_areas(void)
upgrade_areas ()
{
    echo -n "upgrading areas...";

    Q="\
SELECT
  CONCAT('REPLACE INTO wms.area_xg
    (area_id, area_name, floor_name, building_name, campus_name, type,
     x, y, width, length) VALUES
    (\"', a.areaid, '\",\"',
    IF (a.name IS NOT NULL OR a.name != \"\",
        REPLACE(REPLACE(a.name, '''', ''''''), '\\\\', '\\\\\\\\'),
        CONCAT(\"Area \", a.areaid)), '\",\"',
    IF (f.name IS NOT NULL OR f.name != \"\",
        REPLACE(REPLACE(f.name, '''', ''''''), '\\\\', '\\\\\\\\'),
        CONCAT(\"Floor \", f.floorid)), '\",\"',
    IF (b.name IS NOT NULL OR b.name != \"\",
        REPLACE(REPLACE(b.name, '''', ''''''), '\\\\', '\\\\\\\\'),
        CONCAT(\"Building \", b.buildingid)), '\",\"',
    \"Main Campus\", '\",\"', a.type, '\",\"', a.x, '\",\"', a.y, '\",\"',
    a.width, '\",\"', a.length, '\");')
  FROM wms.area_ng AS a
    LEFT JOIN wms.bldg_ng AS b ON (a.buildingid = b.buildingid)
    LEFT JOIN wms.floor_ng AS f
      ON (a.floorid = f.floorid AND f.buildingid = b.buildingid)
  WHERE f.floorid IS NOT NULL AND b.buildingid IS NOT NULL
  GROUP BY a.areaid, f.floorid, b.buildingid;";

    echo $Q | ${MYSQL} | ${MYSQL} || err_exit "";

    echo "done.";
}


# void upgrade_floors(void)
upgrade_floors ()
{
    echo -n "upgrading floors...";

    Q="\
SELECT
  CONCAT('REPLACE INTO wms.floor_xg
    (floor_name, building_name, campus_name, level, bgimg,
     areas_open, saps_open, daps_open) VALUES
    (\"',
    IF (f.name IS NOT NULL OR f.name != \"\",
        REPLACE(REPLACE(f.name, '''', ''''''), '\\\\', '\\\\\\\\'),
        CONCAT(\"Floor \", f.floorid)), '\",\"',
    IF (b.name IS NOT NULL OR b.name != \"\",
        REPLACE(REPLACE(b.name, '''', ''''''), '\\\\', '\\\\\\\\'),
        CONCAT(\"Building \", b.buildingid)), '\",\"',
    \"Main Campus\", '\",\"', f.floorid, '\",\"',
    IF (f.bgimg IS NOT NULL OR f.bgimg != \"\",
        REPLACE(REPLACE(f.bgimg, '''', ''''''), '\\\\', '\\\\\\\\'),
        \"\"), '\",\"',
    f.areas_open, '\",\"', f.saps_open, '\",\"', f.daps_open, '\");')
  FROM wms.floor_ng AS f
    LEFT JOIN wms.bldg_ng AS b ON (f.buildingid = b.buildingid)
  WHERE b.buildingid IS NOT NULL
  GROUP BY f.floorid, b.buildingid;";

    echo $Q | ${MYSQL} | ${MYSQL} || err_exit "";

    echo "done.";
}


# void upgrade_saps(void)
upgrade_saps ()
{
    echo -n "upgrading saps...";

    Q="\
SELECT
  CONCAT('REPLACE INTO wms.sap_xg
    (ap_name, floor_name, building_name, campus_name, fqln,
     fixed, phy_type, x, y, type, channel, power_level) VALUES
    (\"',
    ((a.location >> 24) & 0xFF), '.', ((a.location >> 16) & 0xFF), '.',
    ((a.location >> 0) & 0xFFFF), '\",\"',
    IF (f.name IS NOT NULL OR f.name != \"\",
        REPLACE(REPLACE(f.name, '''', ''''''), '\\\\', '\\\\\\\\'),
        CONCAT(\"Floor \", f.floorid)), '\",\"',
    IF (b.name IS NOT NULL OR b.name != \"\",
        REPLACE(REPLACE(b.name, '''', ''''''), '\\\\', '\\\\\\\\'),
        CONCAT(\"Building \", b.buildingid)), '\",\"',
    \"Main Campus\", '\",\"',
    ((a.location >> 24) & 0xFF), '\\\\.', ((a.location >> 16) & 0xFF), '\\\\.',
    ((a.location >> 0) & 0xFFFF), '.',
    IF (f.name IS NOT NULL OR f.name != \"\",
        REPLACE(REPLACE(REPLACE(f.name, '''', ''''''), '\\\\', '\\\\\\\\'),
                '.', '\\\\.'),
        CONCAT(\"Floor \", f.floorid)), '.',
    IF (b.name IS NOT NULL OR b.name != \"\",
        REPLACE(REPLACE(REPLACE(b.name, '''', ''''''), '\\\\', '\\\\\\\\'),
                '.', '\\\\.'),
        CONCAT(\"Building \", b.buildingid)), '.',
    \"Main Campus\", '\",\"',
    a.fixed, '\",\"', a.phy_type, '\",\"', a.x, '\",\"', a.y, '\",\"',
    a.type, '\",\"', a.channel, '\",\"',
    IF (a.power_level = 0, 0,
      IF (a.power_level = 1, 22,
        IF (a.power_level = 2, 28,
          IF (a.power_level = 3, 34,
            60)))),
    '\");')
  FROM wms.sap_ng AS a
    LEFT JOIN wms.floor_ng AS f
      ON (((a.location >> 16) & 0xFF) = f.floorid AND
          ((a.location >> 24) & 0xFF) = f.buildingid)
    LEFT JOIN wms.bldg_ng AS b
      ON (((a.location >> 24) & 0xFF) = b.buildingid)
  WHERE f.floorid IS NOT NULL AND b.buildingid IS NOT NULL
  GROUP BY a.location, a.phy_type;";

    echo $Q | ${MYSQL} | ${MYSQL} || err_exit "";

    echo "done.";
}


# void upgrade_daps(void)
upgrade_daps ()
{
    echo -n "upgrading daps...";

    Q="\
SELECT
  CONCAT('REPLACE INTO wms.dap_xg
    (ap_name, floor_name, building_name, campus_name, fqln, x, y) VALUES
    (\"',
    ((a.location >> 24) & 0xFF), '.', ((a.location >> 16) & 0xFF), '.',
    ((a.location >> 0) & 0xFFFF), '\",\"',
    IF (f.name IS NOT NULL OR f.name != \"\",
        REPLACE(REPLACE(f.name, '''', ''''''), '\\\\', '\\\\\\\\'),
        CONCAT(\"Floor \", f.floorid)), '\",\"',
    IF (b.name IS NOT NULL OR b.name != \"\",
        REPLACE(REPLACE(b.name, '''', ''''''), '\\\\', '\\\\\\\\'),
        CONCAT(\"Building \", b.buildingid)), '\",\"',
    \"Main Campus\", '\",\"',
    ((a.location >> 24) & 0xFF), '\\\\.', ((a.location >> 16) & 0xFF), '\\\\.',
    ((a.location >> 0) & 0xFFFF), '.',
    IF (f.name IS NOT NULL OR f.name != \"\",
        REPLACE(REPLACE(REPLACE(f.name, '''', ''''''), '\\\\', '\\\\\\\\'),
                '.', '\\\\.'),
        CONCAT(\"Floor \", f.floorid)), '.',
    IF (b.name IS NOT NULL OR b.name != \"\",
        REPLACE(REPLACE(REPLACE(b.name, '''', ''''''), '\\\\', '\\\\\\\\'),
                '.', '\\\\.'),
        CONCAT(\"Building \", b.buildingid)), '.',
    \"Main Campus\", '\",\"',
    a.x, '\",\"', a.y, '\");')
  FROM wms.dap_ng AS a
    LEFT JOIN wms.floor_ng AS f
      ON (((a.location >> 16) & 0xFF) = f.floorid AND
          ((a.location >> 24) & 0xFF) = f.buildingid)
    LEFT JOIN wms.bldg_ng AS b
      ON (((a.location >> 24) & 0xFF) = b.buildingid)
  WHERE f.floorid IS NOT NULL AND b.buildingid IS NOT NULL
  GROUP BY a.location;";

    echo $Q | ${MYSQL} | ${MYSQL} || err_exit "";

    echo "done.";
}


# void handle_ap_names(void)
handle_ap_names ()
{
    if [ ! -f /flash/config/upgrade_locs ]; then
	return;
    else
	echo -n "handling ap-names...";

	fn=/tmp/dbupgrade-tmp.awk;
	echo "
{
  name=substr(\$0, \$2+1, \$3);
  gsub(\"'\", \"''\", name);
  gsub(\"\\\\\\\\\", \"\\\\\\\\\", name);
  ename=name;
  gsub(\"\\\\\\\\\", \"\\\\\\\\\", ename);
  gsub(\"\\\\.\", \"\\\\\\\\.\", ename);

  printf(\
\"UPDATE wms.sap_xg\
  SET ap_name='%s', fqln=CONCAT('%s', SUBSTRING(fqln, LENGTH('%s') + 3))\
  WHERE ap_name='%s';\
UPDATE wms.dap_xg\
  SET ap_name='%s', fqln=CONCAT('%s', SUBSTRING(fqln, LENGTH('%s') + 3))\
  WHERE ap_name='%s';\
\",\
         name, ename, \$1, \$1, name, ename, \$1, \$1);
}" > ${fn};

	awk -f ${fn} /flash/config/upgrade_locs | ${MYSQL} || err_exit "";
	rm -f ${fn};
	
	echo "done.";
    fi
}


# void upgrade_buildings(void)
upgrade_buildings ()
{
    echo -n "upgrading buildings...";

    Q="\
SELECT
  CONCAT('REPLACE INTO wms.building_xg
    (building_name, campus_name, width, length, inter_floor_height, unit,
     protocol, oe_factor, total_users, users_per_ap, am_cover_outside,
     naps, nams, g_desired_rate, g_minimum_rate, g_am_rate,
     a_desired_rate, a_minimum_rate, a_am_rate, iterations_per_step,
     zoom, margin, coverage_protocol, coverage_rate, other_floors, memo,
     modified_time, ext_ant, ap_opt, am_opt) VALUES
    (\"',
     REPLACE(REPLACE(name, '''', ''''''), '\\\\', '\\\\\\\\'), '\",\"',
     \"Main Campus\", '\",\"', width, '\",\"', length, '\",\"',
     inter_floor_height, '\",\"', unit, '\",\"', protocol, '\",\"',
     oe_factor, '\",\"', total_users, '\",\"', users_per_ap, '\",\"',
     am_cover_outside, '\",\"', naps, '\",\"', nams, '\",\"',
     g_desired_rate, '\",\"', g_minimum_rate, '\",\"', g_am_rate, '\",\"',
     a_desired_rate, '\",\"', a_minimum_rate, '\",\"', a_am_rate, '\",\"',
     iterations_per_step, '\",\"', zoom, '\",\"', margin, '\",\"',
     coverage_protocol, '\",\"', coverage_rate, '\",\"', other_floors, '\",\"',
     IF (INSTR(memo,'/')>0,SUBSTRING(memo,1,INSTR(memo,'/')-1),memo), '\",\"',
     modified_time, '\",\"',
     IF (INSTR(memo,'/') > 0,
         IF (SUBSTRING(memo, INSTR(memo,'/') + 1) = 'true', 1, 0),
         0), '\",\"',
     (iterations_per_step >> 4) & 0x0F, '\",\"',
     iterations_per_step & 0x0F, '\");')
  FROM wms.bldg_ng
  GROUP BY buildingid;"

    echo $Q | ${MYSQL} | ${MYSQL} || err_exit "";

    echo "done.";
}


# void main(String[] args)
main ()
{
    upgrade_areas;
    upgrade_floors;
    upgrade_saps;
    upgrade_daps;
    upgrade_buildings;
    handle_ap_names;
}


# it starts...
main $*;


# EOF
