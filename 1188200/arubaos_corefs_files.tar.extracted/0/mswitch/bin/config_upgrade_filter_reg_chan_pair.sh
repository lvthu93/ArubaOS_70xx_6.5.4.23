#!/bin/sh

awk '
    BEGIN { in_reg = 0 }

    /^ap regulatory-domain-profile/ {
        in_reg = 1;
        delete chan_pairs;
    }

    in_reg && /^!$/ {
        in_reg = 0;
    }

    in_reg && /^ *valid-11(g|a)-40mhz-channel-pair [0-9]+(\+|-)$/ {
        chan = substr($2, 1, length($2)-1);
        sec = substr($2, length($2));
        if (sec == "-") {
            chan -= 4;
        }
        if (!(chan in chan_pairs)) {
            chan_pairs[chan] = "";
            printf "   %s %d-%d\n", $1, chan, chan+4;
        }
        next;
    }

    { print }
'
