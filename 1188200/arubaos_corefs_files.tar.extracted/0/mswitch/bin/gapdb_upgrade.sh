#!/bin/sh

#
# Create or upgrade global AP database to the latest version.
#

exec >/tmp/gapdb_upgrade_log 2>&1

#
# If the user upgrades to 3.x and then downgrades to 2.x, the new tables
# (including real_version) are left in place but the new columns are
# removed from global_ap_table. To handle this, we only look at
# real_version if the ap_group column is present.
#

TEST_COL=$(mysql -B -u root -s -e "SHOW COLUMNS FROM gapdb.global_ap_table LIKE 'ap_group'" 2>/dev/null)
if [ -n "$TEST_COL" ]
then
    VERSION=$(mysql -B -u root -s -e "SELECT version from gapdb.real_version" 2>/dev/null)
fi
if [ -z "$VERSION" ]
then
    VERSION=$(mysql -B -u root -s -e "SELECT version from gapdb.version" 2>/dev/null)
    if [ -z "$VERSION" ]
    then
        VERSION=0.0
    fi
fi

echo "Initial version is $VERSION"
VMAJ=${VERSION%.*}
VMIN=${VERSION#*.}

cd /mswitch/conf

#
# need to sort so that gapdb_4_10.sql doesn't come before gapdb_4_1.sql.
#

ls gapdb*sql | sed -e 's/gapdb_//' -e 's/.sql//' -e 's/_/ /g' |
while read FMAJ FMIN
do
    case $FMAJ in
    [0-9]) FMAJ=" $FMAJ" ;;
    esac
    case $FMIN in
    [0-9]) FMIN=" $FMIN" ;;
    esac
    echo "$FMAJ $FMIN"
done | sort |
while read SMAJ SMIN
do
    if [ $SMAJ -gt $VMAJ -o \( $SMAJ -eq $VMAJ -a $SMIN -gt $VMIN \) ]
    then
        echo "$SMAJ $VMAJ $SMAJ $VMAJ $SMIN $VMIN"
        SQL="gapdb_${SMAJ}_$SMIN.sql"
        echo "Running $SQL"
        mysql -u root -f < $SQL
    fi
done
