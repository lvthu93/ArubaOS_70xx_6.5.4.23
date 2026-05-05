#!/bin/sh

#
# Usage: sapm_setup_preload_images <partition>
#

exec > /tmp/sapm_preload_log 2>&1

PART=$1
IMAGE_DIR1=/flash/tmpimg$PART/mswitch/sap
IMAGE_DIR2=/flash/img$PART/mswitch/sap
TARGET_DIR=$2

if [ ! -d $IMAGE_DIR1 -a ! -d $IMAGE_DIR2 ]
then
    echo "$IMAGE_DIR1 and $IMAGE_DIR2 do not exist." >&2
    exit 1
fi

if [ ! -d $TARGET_DIR ]
then
    echo "$TARGET_DIR do not exist." >&2
    exit 2
else
    #remove previous (if any) preload images
    rm $TARGET_DIR/N*.ari
fi

if [ -d $IMAGE_DIR1 ]
then
    IMAGE_DIR=$IMAGE_DIR1
else
    IMAGE_DIR=$IMAGE_DIR2
fi

cd $IMAGE_DIR

IMAGE_LIST_FILE=/tmp/sapm_preload_images
>$IMAGE_LIST_FILE

#
# Put controller build number and AOS version in file
#

BUILD_NUM=$(showVersion -p$PART | sed -n 's/^Build number.*: //p')
AOS_VERS=$(showVersion -p$PART | sed -n '/Software Version/s/.* \([^ ]*\) (Digitally.*/\1/p')
echo $BUILD_NUM $AOS_VERS > $IMAGE_LIST_FILE

for IMAGE in *
do
    if [ -f $IMAGE ]
    then
        cp $IMAGE  $TARGET_DIR/N$IMAGE
        echo $IMAGE_DIR/$IMAGE >> $IMAGE_LIST_FILE
    fi
done

exit 0
