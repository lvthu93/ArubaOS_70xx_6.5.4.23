#!/bin/sh
#
# Database upgrade script for switch database to 6.5.0.
# Designed and Programmed by Steve Jung.
#
# (C)opyright 2006, Aruba Networks, Inc., all rights reserved.
#


CURRENT_VERSION=6.5.0;
KNOWN_VERSIONS="/1.0/ /1.1/ /1.2/ /2.0.1/ /2.0.2/ /2.0/ /2.2.1/ /2.2.3/ /2.2/ /2.3.0/ /3.0.0/ /3.1.0/ /3.2.0/ /3.2.1/ /3.2.10/ /3.2.11/ /3.2.12/ /3.2.13/ /3.2.14/ /3.2.2/ /3.2.3/ /3.2.4/ /3.2.5/ /3.2.6/ /3.2.7/ /3.2.8/ /3.2.9/ /6.0.0/ /6.1.0/ /6.2.0/ /6.3.0/ /6.3.1/ /6.4.0/ /6.5.0/ ";

SCHEMA_UPGRADE_SQL=/mswitch/conf/dbupgrade.sql
SCHEMA_SQL=/mswitch/conf/wms_schema.sql
SCHEMA_SQL2=/mswitch/conf/wms_event_schema.sql

MYSQL_SERVER=localhost
MYSQL="/mswitch/mysql/bin/mysql -u root -h ${MYSQL_SERVER} -B -N"
MYSQLDUMP="/mswitch/mysql/bin/mysqldump -u root -h ${MYSQL_SERVER}"
MYSQLADMIN="/mswitch/mysql/bin/mysqladmin -u root -h ${MYSQL_SERVER}"
ISAMCHK="/mswitch/mysql/bin/isamchk";

FN_TMPL=/tmp/`basename $0`.$$


# void err_exit(String *msg)
err_exit ()
{
    echo $*;
    rm -f ${FN_TMPL}*;
    exit 255;
}


# String get_version(void)
get_version ()
{
    local v=$(echo "SELECT MAX(version) FROM wms.aruba_version" | ${MYSQL});
    if [ -n "$v" ]; then
	echo ${v};
    else
	# check if wms tables exist, then it's 1.0
	echo "SHOW TABLES FROM wms;" | ${MYSQL} | grep -q ap_table;
	if [ $? = 0 ]; then
	    echo "1.0";
	fi
    fi

    return;
}


# int cmp_version(String v1, String v2)
cmp_version ()
{
    local i ix IFS=. v1 v2;
    local v1_0 v1_1 v1_2 v1_3 v1_4 v1_5 v1_6 v1_7 v1_8 v1_9;
    local v2_0 v2_1 v2_2 v2_3 v2_4 v2_5 v2_6 v2_7 v2_8 v2_9;

    ix=0;
    for i in ${1}; do
	eval "v1_${ix}=${i}";
	ix=$(expr ${ix} + 1);
    done

    ix=0;
    for i in ${2}; do
	eval "v2_${ix}=${i}";
	ix=$(expr ${ix} + 1);
    done

    ix=0; v1=; v2=;
    while [ true ]; do
	v1='$'v1_${ix};
	eval "v1=${v1}";
	v2='$'v2_${ix};
	eval "v2=${v2}";

	if [ -z "${v1}" -o -z "${v2}" ]; then
	    break;
	fi

	if [ ${v1} -gt ${v2} ]; then
	    echo 1;
	    return;
	elif [ ${v1} -lt ${v2} ]; then
	    echo -1;
	    return;
	fi
	
	ix=`expr $ix + 1`;
    done

    if [ -n "${v1}" ]; then
	echo 1;
    elif [ -n "${v2}" ]; then
	echo -1;
    else
	echo 0;
    fi

    return;
}


# void db_analyze()
db_analyze ()
{
    DBS="gapdb hpst licensedb mmgr userdbv3 wms iapdb agrp_db"

    # disable core dump...
    ulimit -c 0;

    for i in ${DBS}; do
	if [ -d /flash/mysql/$i ]; then
	    /bin/rm -f /flash/mysql/$i/*.TMD
	    ${ISAMCHK} -s -a /flash/mysql/$i/*.ISM
	fi
    done
    ${MYSQLADMIN} refresh
}


# void db_fix(void)
db_fix ()
{
    DIRS="/flash/mysql /var/mysql"
    DBS="gapdb hpst licensedb mmgr mysql userdbv3 wms iapdb agrp_db"

    # disable core dump...
    ulimit -c 0;

    porfidio=0
    mach=`/mswitch/bin/platid -i`
    [ "$mach" = "A7210" -o "$mach" = "A7220" -o "$mach" = "A7240" -o "$mach" = "A7205" -o "$mach" = "A7030" -o "$mach" = "A7010" -o "$mach" = "A7005" -o "$mach" = "A7024" -o "$mach" = "A7240XM" -o "$mach" = "A7008" ] && porfidio=1
    for j in ${DIRS}; do
	for i in ${DBS}; do
	    if [ -d "$j/$i" ]; then
		(cd "$j/$i";
		    /bin/rm -f ./*.TMD;
		    for t in *.ISM; do
                [ $porfidio -eq 1 -a "$i/$t" = "mysql/user.ISM" ] && continue
                ${ISAMCHK} -r $t;
			    if [ $? -ne 0 ]; then
			        ${ISAMCHK} -o $t;
			    fi
			    ${ISAMCHK} -a $t;
		    done
		)
	    fi
	done
    done
}


# void db_init(void)
db_init ()
{
    ${MYSQL} -e "DROP DATABASE IF EXISTS wms;";
    ${MYSQL} < ${SCHEMA_SQL};
    ${MYSQL} < ${SCHEMA_SQL2};
    db_analyze;
}


# void db_upgrade(String old_version)
db_upgrade ()
{
    local old_version=${1} fn=${FN_TMPL}.i

    # schema upgrade, better not fail.
    echo "Upgrading database schema: ${old_version} --> ${CURRENT_VERSION}";
    sed -n "/--\* ${old_version} to ${CURRENT_VERSION} Schema: FROM HERE \*--/,/--\* ${old_version} to ${CURRENT_VERSION} Schema: UPTO HERE \*--/p" ${SCHEMA_UPGRADE_SQL} |\
	${MYSQL} -f || err_exit "Upgrade failed!";

    # initial data, ok to fail.
    echo "Populating static data for ${CURRENT_VERSION}";
    sed -n "/--\* ${old_version} to ${CURRENT_VERSION} Data: FROM HERE \*--/,/--\* ${old_version} to ${CURRENT_VERSION} Data: UPTO HERE \*--/p" ${SCHEMA_UPGRADE_SQL} |\
	${MYSQL} -f > ${fn} 2>&1 || err_exit "Static data population failed!";
}


# Special code: FROM HERE

db_upgrade_special_1_0_to_6_5_0 ()
{
  test;
  echo "INSERT INTO wms.aruba_version (version, memo) VALUES ('6.5.0', 'Aruba 6.5.0');"\
    | /mswitch/mysql/bin/mysql -u root -h localhost -B -N -f;
  if [ -x /mswitch/bin/dbupgrade-rf-plan.sh ]; then
    /mswitch/bin/dbupgrade-rf-plan.sh;
  fi

}

db_upgrade_special_1_1_to_6_5_0 ()
{
  test;
  if [ -x /mswitch/bin/dbupgrade-rf-plan.sh ]; then
    /mswitch/bin/dbupgrade-rf-plan.sh;
  fi

}

db_upgrade_special_1_2_to_6_5_0 ()
{
  test;
  if [ -x /mswitch/bin/dbupgrade-rf-plan.sh ]; then
    /mswitch/bin/dbupgrade-rf-plan.sh;
  fi

}

db_upgrade_special_2_0_1_to_6_5_0 ()
{
  test;
  if [ -x /mswitch/bin/dbupgrade-rf-plan.sh ]; then
    /mswitch/bin/dbupgrade-rf-plan.sh;
  fi

}

db_upgrade_special_2_0_2_to_6_5_0 ()
{
  test;
  if [ -x /mswitch/bin/dbupgrade-rf-plan.sh ]; then
    /mswitch/bin/dbupgrade-rf-plan.sh;
  fi

}

db_upgrade_special_2_0_to_6_5_0 ()
{
  test;
  if [ -x /mswitch/bin/dbupgrade-rf-plan.sh ]; then
    /mswitch/bin/dbupgrade-rf-plan.sh;
  fi

}

db_upgrade_special_2_2_1_to_6_5_0 ()
{
  test;
  if [ -x /mswitch/bin/dbupgrade-rf-plan.sh ]; then
    /mswitch/bin/dbupgrade-rf-plan.sh;
  fi

}

db_upgrade_special_2_2_3_to_6_5_0 ()
{
  test;
  if [ -x /mswitch/bin/dbupgrade-rf-plan.sh ]; then
    /mswitch/bin/dbupgrade-rf-plan.sh;
  fi

}

db_upgrade_special_2_2_to_6_5_0 ()
{
  test;
  if [ -x /mswitch/bin/dbupgrade-rf-plan.sh ]; then
    /mswitch/bin/dbupgrade-rf-plan.sh;
  fi

}

db_upgrade_special_2_3_0_to_6_5_0 ()
{
  test;
  if [ -x /mswitch/bin/dbupgrade-rf-plan.sh ]; then
    /mswitch/bin/dbupgrade-rf-plan.sh;
  fi

}

db_upgrade_special_3_0_0_to_6_5_0 ()
{
  test;
  if [ -x /mswitch/bin/dbupgrade-rf-plan.sh ]; then
    /mswitch/bin/dbupgrade-rf-plan.sh;
  fi

}

db_upgrade_special_3_1_0_to_6_5_0 ()
{
  test;
  if [ -x /mswitch/bin/dbupgrade-rf-plan.sh ]; then
    /mswitch/bin/dbupgrade-rf-plan.sh;
  fi

}

db_upgrade_special_3_2_0_to_6_5_0 ()
{
  test;
}

db_upgrade_special_3_2_1_to_6_5_0 ()
{
  test;
}

db_upgrade_special_3_2_10_to_6_5_0 ()
{
  test;
}

db_upgrade_special_3_2_11_to_6_5_0 ()
{
  test;
}

db_upgrade_special_3_2_12_to_6_5_0 ()
{
  test;
}

db_upgrade_special_3_2_13_to_6_5_0 ()
{
  test;
}

db_upgrade_special_3_2_14_to_6_5_0 ()
{
  test;
}

db_upgrade_special_3_2_2_to_6_5_0 ()
{
  test;
}

db_upgrade_special_3_2_3_to_6_5_0 ()
{
  test;
}

db_upgrade_special_3_2_4_to_6_5_0 ()
{
  test;
}

db_upgrade_special_3_2_5_to_6_5_0 ()
{
  test;
}

db_upgrade_special_3_2_6_to_6_5_0 ()
{
  test;
}

db_upgrade_special_3_2_7_to_6_5_0 ()
{
  test;
}

db_upgrade_special_3_2_8_to_6_5_0 ()
{
  test;
}

db_upgrade_special_3_2_9_to_6_5_0 ()
{
  test;
}

db_upgrade_special_6_0_0_to_6_5_0 ()
{
  test;
}

db_upgrade_special_6_1_0_to_6_5_0 ()
{
  test;
}

db_upgrade_special_6_2_0_to_6_5_0 ()
{
  test;
}

db_upgrade_special_6_3_0_to_6_5_0 ()
{
  test;
}

db_upgrade_special_6_3_1_to_6_5_0 ()
{
  test;
}

db_upgrade_special_6_4_0_to_6_5_0 ()
{
  test;
}

# Special code: UPTO HERE


# void usage(void)
usage ()
{
    echo "Usage: `basename $0`";
}


# void main(String[] args)
main ()
{
    # fix the database
    if [ "$#" = "1" -a "$1" = "-fix" ]; then
	# remove .err files
	rm -f /flash/mysql/*.err > /dev/null 2>&1;
	db_fix;
	exit 0;
    fi

    # normal upgrade

    if [ ! $# = 0 ]; then
	usage;
	exit 0;
    fi

    # check database server
    echo "DB upgrade: `date`";
    echo -n "Connecting to database...";
    local cnt=10 v vv="I am alive.";
    while [ $cnt -gt 0 ]; do
	local v="`echo \"SELECT '\"${vv}\"'\" | ${MYSQL} 2>&1`";
	if [ "${vv}" = "${v}" ]; then
	    break;
	fi

	cnt=`expr ${cnt} - 1`;
	echo -n ".";
	sleep 1;
    done
    if [ ! "${vv}" = "${v}" ]; then
	err_exit "is not avaiable!";
    else
	echo "successful.";
    fi


    #
    # Take care of global AP database.
    #
    if [ -x /mswitch/bin/gapdb_upgrade.sh ]; then
	/mswitch/bin/gapdb_upgrade.sh;
    fi

    if [ -x /mswitch/bin/iapdb_upgrade.sh ]; then
    /mswitch/bin/iapdb_upgrade.sh;
    fi


    #
    # Back to main business
    #
    local v fn=${FN_TMPL}.i
    v=$(get_version 2> ${fn});
    if [ ! $? = 0 ]; then
	cat ${fn};
	err_exit "Can't get version.";
    fi

    echo "Current database version: ${v}, image database version: ${CURRENT_VERSION}";

    if [ -z "${v}" ]; then
	# version doesn't exist, initialize
	echo "Database doesn't exist.  Need to initialize.";
	db_init;
	exit 0;
    fi

    vv=$(cmp_version ${v} ${CURRENT_VERSION});
    if [ ${vv} = 0 ]; then
	# Current version, no need to upgrade.
	echo "Database is up-to-date.";
    elif [ ${vv} -gt 0 ]; then
	# Must be higher version, do not upgrade.
	echo "Database version is higher, no upgrade.";
    elif [ ${vv} -lt 0 ]; then
	echo ${KNOWN_VERSIONS} | grep -q "/${v}/";
	if [ ! $? = 0 ]; then
	    # Unknown version, warn user.
	    err_exit "Unknown database version (${v}), can't upgrade!";
	fi

	# need to upgrade.
	db_upgrade ${v};

	# custom code
	echo "Running additional commands for ${v} to ${CURRENT_VERSION}..."
	db_upgrade_special_$(echo ${v} | sed -e "s/\./_/g")_to_$(echo ${CURRENT_VERSION} | sed -e "s/\./_/g");

	# optimize
	db_analyze;

	echo "Upgrade was successful!";
    else
	err_exit "Unknown database version (${v}), can't upgrade!";
    fi

    rm -f ${FN_TMPL}*;

    exit 0;
}


# it starts here...
main $*;


# EOF
