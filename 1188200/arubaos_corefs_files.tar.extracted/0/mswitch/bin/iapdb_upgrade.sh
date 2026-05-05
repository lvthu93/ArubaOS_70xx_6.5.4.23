#!/bin/sh

#
# Create or upgrade global IAP database to the latest version.
#

exec >/tmp/iapdb_upgrade_log 2>&1

VERSION=$(mysql -B -u root -s -e "SELECT version from iapdb.version" 2>/dev/null)
if [ -z "$VERSION" ]
then
    VERSION=0.0
fi

## VERSION=0.0
echo "Initial version is $VERSION"
VMAJ=${VERSION%.*}
VMIN=${VERSION#*.}

cd /mswitch/conf

for SQL in iapdb_*.sql
do
    SMAJ=${SQL#iapdb_}
    SMAJ=${SMAJ%_*}
    SMIN=${SQL#*_*_}
    SMIN=${SMIN%.sql}
    if [ $SMAJ -gt $VMAJ -o \( $SMAJ -eq $VMAJ -a $SMIN -gt $VMIN \) ]
    then
        echo "Running $SQL"
        mysql -u root -f < $SQL
    fi
done
