#!/bin/sh

SCR_PATH=/mswitch/diag/scripts

#diagpkt -l 0

#stop the traffic generation56
cnt=4
while [ $cnt -gt 0 ]; do
    cnt=`expr ${cnt} - 1`;
    dpdiag 1543 xmit copper $cnt 1 0 off
done 

runcmd sleep 1

cnt=4
while [ $cnt -gt 0 ]; do
    cnt=`expr ${cnt} - 1`;
#     dpdiag 1543 loopback $cnt 0 off
     dpdiag 1543 transmitter $cnt copper off
done

runcmd sleep 1


