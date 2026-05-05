#!/bin/sh

#
# This script converts config that has enet-link-profile and
# wired-ap-profile in ap-group and ap-name to use the new
# wired-port-profile.
#

awk '
    /^ap-group / || /^ap-name / {
        print;
        in_gn = 1;
        e0prof = "default";
        e1prof = "default";
        wprof = "default";
        next;
    }

    function gen_prof_name(eprof, wprof)
    {
        key = sprintf("%2d %2d %s %s", length(eprof), length(wprof), eprof, wprof);
        if (key in profs_by_key) {
            return profs_by_key[key];
        }

        pname = eprof "_" wprof;
        if (length(pname) <= 63 && !(pname in profs)) {
            profs_by_key[key] = pname;
            profs[pname] = 1;
            return pname;
        }

        if (length(pname) > 63) {
            pname = substr(pname, 1, 63);
            if (!(pname in profs)) {
                profs_by_key[key] = pname;
                profs[pname] = 1;
                return pname;
            }
        }

        bpname = substr(pname, 1, 61);
        for (i = 0; i <= 99; i++) {
            pname = sprintf("%s%02d", bpname, i);
            if (!(pname in profs)) {
                profs_by_key[key] = pname;
                profs[pname] = 1;
                return pname;
            }
        }

        bpname = substr(pname, 1, 55);
        for (i = 0; i <= 99999999; i++) {
            pname = sprintf("%s%08d", bpname, i);
            if (!(pname in profs)) {
                profs_by_key[key] = pname;
                profs[pname] = 1;
                return pname;
            }
        }
    }

    in_gn && /^!$/ {
        in_gn = 0;
        if (e0prof != "default" || wprof != "default") {
            pname = gen_prof_name(e0prof, wprof);
            print "   enet0-port-profile \"" pname "\"";
        }
        if (e1prof != "default" || wprof != "default") {
            pname = gen_prof_name(e1prof, wprof);
            print "   enet1-port-profile \"" pname "\"";
        }
        print;
        next;
    }

    in_gn && /^ +enet[01]-profile / {
        pname = gensub(/^[^"]*"/, "", 1);
        pname = gensub(/"[^"]*$/, "", 1, pname);
        if ($1 ~ "0") {
            e0prof = pname;
        }
        else {
            e1prof = pname;
        }
        next;
    }

    in_gn && /^ +wired-ap-profile / {
        wprof = gensub(/^[^"]*"/, "", 1);
        wprof = gensub(/"[^"]*$/, "", 1, wprof);
        next;
    }

    /^end$/ {
        for (key in profs_by_key) {
            print "ap wired-port-profile \"" profs_by_key[key] "\"";
            split(key, lens, " ");
            print "   enet-link-profile \"" substr(key, 7, lens[1]) "\""
            print "   wired-ap-profile \"" substr(key, 8 + lens[1], lens[2]) "\""
            print "!";
        }
        print;
        next;
    }

    { print }
'
