#!/bin/sh

#
# 3.4 same version upgrade
#

IN_FILE=$1
OUT_FILE=$2

# declare uplink on explicitly since it defaults to off now
UplinkEnable () {
awk '
  BEGIN                 {uplinkEna = 0; lines = 0}
  /^uplink wired/ {
    uplinkEna = 1;
    uplinkCfg[++lines]=$0
    next;
  }
  /^uplink cell/ {
    uplinkEna = 1;
    uplinkCfg[++lines]=$0
    next;
  }
  /^uplink enable/ {
    uplinkEna = 1;
    next;
  }
  /^uplink disable/ {
    uplinkEna = 0;
    next;
  }
  /^end$/ {
    for (i=1; i <=lines; i++) {
      print uplinkCfg[i];
    }
    if (uplinkEna) {
      print "uplink enable"
    } else {
      print "uplink disable"
    }
  }
  {print}
'
}

cat $IN_FILE |
    UplinkEnable |
cat > $OUT_FILE
