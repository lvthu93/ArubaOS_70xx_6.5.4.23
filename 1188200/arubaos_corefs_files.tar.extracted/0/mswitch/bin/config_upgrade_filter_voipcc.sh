#!/bin/sh

#
# Convert all *-call-capacity commands to the single call-capacity,
# which is the minimum of the configured call capacities.
#

awk '
    BEGIN { invoipcac = 0; }

    /^wlan voip-cac-profile/ {
        callcap = 99999;
        foundcc = 0;
        invoipcac = 1;
    }

    invoipcac && /^ +[a-z,0-9]+-call-capacity/ {
        if (($2 > 0) && ($2 < callcap)) {
            callcap = $2;
            foundcc = 1;
        }
        next;
    }

    invoipcac && /^!$/ {
        if (foundcc) {
            printf "   call-capacity %d\n", callcap;
        }
        invoipcac = 0;
    }

    { print }
'
