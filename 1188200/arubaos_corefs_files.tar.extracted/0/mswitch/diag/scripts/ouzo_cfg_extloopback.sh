#!/bin/sh

SCR_PATH=/mswitch/diag/scripts
diagpkt -d 0
# delay 
sleep 1

#diagpkt -l 5
diagpkt -l 2
# delay 
sleep 1

cnt=4
while [ $cnt -gt 0 ]; do
    cnt=`expr ${cnt} - 1`;
    dpdiag 1543 transmitter $cnt copper on
#    dpdiag phy1543 loopback $cnt 0 on 
done

sleep 1
macstats counters clear
dpdiag 1543 counter 0 clear
dpdiag 1543 counter 1 clear
dpdiag 1543 counter 2 clear
dpdiag 1543 counter 3 clear

# delay 
sleep 5

macstats counters 
dpdiag 1543 counter 0 
dpdiag 1543 counter 1 
dpdiag 1543 counter 2 
dpdiag 1543 counter 3 

#start the traffic generation
dpdiag 1543 xmit copper 0 1 0 on
dpdiag 1543 xmit copper 1 1 0 on
dpdiag 1543 xmit copper 2 1 0 on
dpdiag 1543 xmit copper 3 1 0 on

runcmd sleep 5


