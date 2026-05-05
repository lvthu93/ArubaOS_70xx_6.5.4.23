#! /bin/sh
#
# Description : This program is executed by udev whenever a new external USB
# device is inserted. It does the following 
# 1) The partitions of the same device are allowed to be mounted 
# 2) If an ext USB device is already mounted, subsequent ext USB devices
# would be disallowed (i.e. when ext USB devices are inserted through hub)

# Copyright (c) 2012, Aruba Networks, Inc.
# All rights reserved.
#

USBDISK="/dev/usbdisk"
MNTDISK="/mnt/usbdisk"
PROG_NAME="extusb"

action=$1

add()
{
    device=$1
	bus=$2
	mach=`mswitch/bin/platid -i`

    #extract the partition and dev name no. from device
    part=$(echo "$device" | sed "s/[^0-9]//g")
    dev_name=$(echo "$device" | sed "s/[^a-z]//g")

    if [ -z $part ]; then
        part=0
        return 0
    fi

    MOUNT_DEV=`/bin/mount | grep $USBDISK | awk 'NR==1{print$1}'`

    # if one of partition of this device is already mounted, then allow other
    # partitions of the same device to be mounted. 
    # If the device to be added is different from the one already mounted then
    # do not mount it

    if [ -z "$MOUNT_DEV" ]; then
        # if no devices have been found, then create the links and mount the device
        mount_dev=1
    else
		if [  "$mach" = "A7010" ]; then
			mount_dev=1		#for 7010 allow multiple devices to be mounted as we have 2 usb busses
                elif [ "$mach" = "A7205" ]; then
			mount_dev=1		#for 7205 allow multiple devices to be mounted as we have 2 usb busses
                elif [ "$mach" = "A7008" ]; then
			mount_dev=1		#for 7008 allow multiple devices to be mounted as we have 2 usb busses
		else
			mount_dev=0
	        # Obtain the device name of the existing mounted device 
		    dev_mounted=`ls $MOUNT_DEV -l | awk '{print $11}' | sed "s/[^a-z/\]//g"`

			# if device to be mounted and the one already mounted is same, then
	        # proceed for mounting
		    if [ "$dev_mounted" = "/dev/$dev_name" ]; then
			    mount_dev=1
	        else
		        /usr/bin/logger -t $PROG_NAME -p err "Mounting of multiple external USB devices not supported, device=$device"
			fi
		fi
    fi
    
    if [ $mount_dev -eq 1 ]; then

        if [ ! -d "$USBDISK" ]; then
           /bin/mkdir -p $USBDISK
        fi
        if [ ! -d "$USBDISK/$bus" ]; then
          /bin/mkdir -p $USBDISK/$bus
		fi
        /bin/mkdir -p $MNTDISK/$bus/$part

        # create the link to the actual device
        /bin/ln -sf /dev/$device $USBDISK/$bus/$part
        /bin/mount $USBDISK/$bus/$part $MNTDISK/$bus/$part > /tmp/mnt_extusb.log 2>&1
        if [ $? -eq 0 ]; then
           /usr/bin/logger -t $PROG_NAME -p info "Mounted external USB device $USBDISK/$bus/$part on $MNTDISK/$bus/$part"
        else
            # In case of failure log the actual error message
            cat /tmp/mnt_extusb.log | grep -q "Invalid argument"   #Do not log invalid arg error 
            if [ $? -eq 1 ]; then
                message=`cat /tmp/mnt_extusb.log`
               /usr/bin/logger -t $PROG_NAME -p err $message
            fi
        fi
        /bin/rm -f /tmp/mnt_extusb.log
    fi
}

remove()
{
    device=$1
	bus=$2
    #extract the partition and dev name no. from device
    part=$(echo "$device" | sed "s/[^0-9]//g")
    if [ -z $part ]; then
        part=0
        return 0
    fi
    
    # Obtain the device name of the one to be umounted
    LINK_DEV=$USBDISK/$bus/$part
    dev_mounted=`ls $LINK_DEV -l | awk '{print $11}' | sed "s/[^a-z/\]//g"`

    # if a link of the device exists, obtain the device to which the link is set and 
    # check if is same as the one to be removed by udev 
    if [ ! -z "$dev_mounted" ]; then
        if [ $part -eq 0 ]; then
            # if this is the whole device use the device name only and not
            # partition
            check_device=$dev_mounted
        else
            check_device=$dev_mounted$part
        fi
        if [ "$check_device" = "/dev/$device" ]; then
            # check if this is mounted, if not then remove the links and dir
            CHECK_DEV=$USBDISK/$bus/$part
            CHECK_MOUNT_DEV=`/bin/mount | awk -v DEV=$CHECK_DEV '$1==DEV {print $1}'`
            if [ ! -z "$CHECK_MOUNT_DEV" ]; then
                # make sure that the device is mounted, then proceed for umount
                /bin/umount $MNTDISK/$bus/$part > /tmp/mnt_extusb.log 2>&1
                if [ $? -eq 0 ]; then
                    /bin/rm -rf $MNTDISK/$bus/$part
                    /bin/rm -f $USBDISK/$bus/$part
					# TODO if $USBDISK/$bus is empty then del the dir
                else
                    message=`cat /tmp/mnt_extusb.log`
                   /usr/bin/logger -t $PROG_NAME -p err $message
                fi
                /bin/rm -f /tmp/mnt_extusb.log
            else
                # if the devices are umounted manually or thru CLI command and
                # now when the device is plugged out udev calls with remove
                # action. so remove the mount dir and links
                /bin/rm -rf $MNTDISK/$bus/$part
                /bin/rm -f $USBDISK/$bus/$part
            fi
        fi
    fi
    if [ ! "$(ls -A $USBDISK/$bus)" ]; then
        /bin/rm -rf $MNTDISK/$bus
        /bin/rm -rf $USBDISK/$bus
    fi

}

# main script starts here
if [ "$#" -lt 2 ]; then
    /usr/bin/logger -t $PROG_NAME -p err "NULL arguments passed"
else
    if [ "$action" = "add" ]; then
        add $2 $3
    elif [ "$action" = "remove" ]; then
        remove $2 $3
    else
        /usr/bin/logger -t $PROG_NAME -p err "Unknown action $action"
    fi
fi
