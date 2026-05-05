#! /bin/sh
#
#  This assumes the following is true.
#  The exit code returned by fsck.ext3 is the sum ofy the following conditions:
#            0    - No errors
#            1    - File system errors corrected
#            2    - File system errors corrected, system should
#                   be rebooted if file system was mounted
#            4    - File system errors left uncorrected
#            8    - Operational error
# 
#  This writes the terse output to stdout and the verbose output to stderr.
#  

if [ $# = 0 ]; then
    echo "Usage: create_flash1 <device[/dev/sda4 ]> [r|w]";
    exit 16;
fi

drive=$1;

# Initial drive probe only, to find out the state of the fs, discard the output
fsck.ext3 -n $drive  > /dev/null 2>&1;
responseCode=$?
if [ $responseCode -eq 8 ]; then
 # consider it a device without partition
  printf %-50s "Old Partition Table! Creating Fourth Partition: ";
  sh -x /mswitch/create_part.sh > /dev/null 2>&1; 
#  sleep 7
  sync
  sync
 echo "    [ OK ]";
fi

