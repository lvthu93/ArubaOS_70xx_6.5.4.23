#!/bin/sh


# This script converts wms legacy config to profiles, specifically
# wms general and wms-local system.  We will not upgrade rap-wml
#config as it is complicated and there are no users currently

awk '
    BEGIN { inwms = 0; inwmslocal = 0}
    # Check if the current line starts the singleton wms general profile.
    !inwms && /^wms$/ { 
        inwms = 1;
        sub(/^wms/, "ids wms-general-profile")
        print
        next;
    }
    #sub for general poll-interval
    inwms && /^[ \t]*general poll-interval /{
        print "   " $2 " " $3
        next
    }
    #sub for general poll-retries
    inwms && /^[ \t]*general poll-retries /{
        print "   " $2 " " $3
        next
    }
    #sub for general ap-ageout-interval
    inwms && /^[ \t]*general ap-ageout-interval /{
        print "   " $2 " " $3
        next
    }
    #sub for general adhoc-ap-ageout-interval
    inwms && /^[ \t]*general adhoc-ap-ageout-interval /{
        print "   " $2 " " $3
        next
    }
    #sub for general sta-ageout-interval
    inwms && /^[ \t]*general sta-ageout-interval /{
        print "   " $2 " " $3
        next
    }
    #sub for general learn-ap
    inwms && /^[ \t]*general learn-ap /{
        if ($3 == "enable") {
            print "   " $2
        }
        #else skip printing it because default is learn-ap disable
        next
    }
    #sub for general persistent-neighbor
    inwms && /^[ \t]*general persistent-/{
        if (/^[ \t]*general persistent-neighbor disable/) {
            sub(/^[ \t]*general persistent-neighbor disable/, "   no persistent-neighbor")
            print
        }
        if (/^[ \t]*general persistent-known-interfering disable/) {
            sub(/^[ \t]*general persistent-known-interfering disable/, "   no persistent-neighbor")
            print
        }
        #else skip printing it because default is persistent-neighbor enable
        next
    }
    #sub for general propagate-wired-macs
    inwms && /^[ \t]*general propagate-wired-macs /{
        if ($3 == "disable") {
            print "   no " $2
        }
        #else skip printing it because default is propagate-wired-macs enable
        next
    }
    #sub for general stat-update
    inwms && /^[ \t]*general stat-update /{
        if ($3 == "disable") {
            print "   no " $2
        }
        #else skip printing it because default is stat-update enable
        next
    }
    #sub for general collect-stats
    inwms && /^[ \t]*general collect-stats /{
        if ($3 == "enable") {
            print "   " $2
        }
        #else skip printing it because default is collect-stats disable
        next
    }
  
    #sub for general learn-system-wired-macs
    inwms && /^[ \t]*general learn-system-wired-macs /{
        if ($3 == "enable") {
            print "   " $2
        }
        #else skip printing it because default is collect-stats disable
        next
    }
    #skip anything else we see inside of wms general. Like rap-wml.
    inwms && !(/^!/) {
        next;
    }

    /^!/ && inwms {
        inwms = 0;
    }

    # Check if the current line is the first wms-local command.  All of them need to be put in a 
    # single wms-local-system-profile
    !inwmslocal && /^wms-local system / { 
        inwmslocal = 1;
        print "ids wms-local-system-profile"
    }

    inwmslocal && /^[ \t]*wms-local system max-threshold /{
        print "   " $3 " " $4
        next
    }
    inwmslocal && /^[ \t]*wms-local system max-rbtree-entries /{
        print "   " $3 " " $4
        next
    }
    inwmslocal && /^[ \t]*wms-local system max-system-wm /{
        print "   " $3 " " $4
        next
    }
    inwmslocal && /^[ \t]*wms-local system system-wm-update-interval /{
        print "   " $3 " " $4
        next;
    }
    #At end of wms-local system commands, close the profile
    inwmslocal && !(/^[ \t]*wms-local system /){
        print "!"
        inwmslocal = 0;
    }

    { print }
'
