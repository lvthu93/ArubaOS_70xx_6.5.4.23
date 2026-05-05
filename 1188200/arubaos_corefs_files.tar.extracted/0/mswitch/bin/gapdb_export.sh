#!/bin/sh

exec 2>/tmp/gapdb_export_error

FILE="$1"
DIR=/flash/config

mysqldump -uroot --opt gapdb > $DIR/"$FILE"
