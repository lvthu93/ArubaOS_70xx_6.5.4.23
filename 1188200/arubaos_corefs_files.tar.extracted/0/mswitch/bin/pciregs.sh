#!/bin/sh

usage()
{
	echo "Usage:"
	echo "  pciregs read <bus> <device> <function> <register>"
	echo "  pciregs write <bus> <device> <function> <register> <data>"
	echo
	echo "WARNING! <register> and <data> must be in hex '0x' notation!"
	echo
	exit
}

bit_shift_left()
{
        NUMBER=$1
        SHIFT=$2
        #echo "$NUMBER << $SHIFT"

        i=0
	RESULT=$NUMBER
        while [ "$i" -lt $SHIFT ]
        do
                RESULT=`expr $RESULT \* 2`
                i=`expr \$i + 1`
                #let "i+=1"
        done
	#echo "RESULT = $RESULT"
}

###
# main script
###

if [ "$#" -lt 5 ]
then
	usage
fi

BUS=$2
DEV=$3
FUNC=$4
REG=`printf "%d" $5`
DATA=$6
ADDR=0

bit_shift_left $BUS 20
ADDR=`expr $ADDR + $RESULT`
bit_shift_left $DEV 15
ADDR=`expr $ADDR + $RESULT`
bit_shift_left $FUNC 12
ADDR=`expr $ADDR + $RESULT`
bit_shift_left $REG 2
ADDR=`expr $ADDR + $RESULT`

APS_ADDR=`expr $ADDR / 4`
APS_ADDR=`printf "0x%x" $APS_ADDR`

if [ $1 = read ]; then
	testAps -D regr 0xeeeeeeee 0 0 0 $APS_ADDR
elif [ $1 = write ]; then
	testAps -D regw 0xeeeeeeee 0 0 0 $APS_ADDR $DATA
else
        usage
fi
