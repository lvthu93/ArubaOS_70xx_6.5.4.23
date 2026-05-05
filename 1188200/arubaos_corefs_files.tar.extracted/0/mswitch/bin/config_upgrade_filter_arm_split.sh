#!/bin/sh

# Split arm default profile into a and g profile
# If default-a or default-g arm-profile is found then do nothing
awk '
    BEGIN       {
        old_config_start = 0; 
        new_config_a_start = 0; 
        new_config_g_start = 0; 
        arm_profile_start = 0; 
        arm_profile_end = 0; 
        found_old_profile = 0;
        found_default_a = 0;
        found_default_g = 0;
        check = 0;
        default_max_tx_power = 0;
        default_min_tx_power = 0;
        default_free_channel_index = 0;
        default_error_rate_threshold = 0;
        default_error_rate_wait_time = 0;
        skip_upgrade = 0;
        n = 0;
        a = 0;
        g = 0;
    }

    # if both default-a and default-g are there, then we do nothing
    skip_upgrade == 0 && found_default_a == 1 && found_default_g == 1 {
        skip_upgrade = 1;
    }

    !NF {
        print;
        next;
    }

    arm_profile_start == 1 && !/rf arm-profile/ && check == 1 {
        arm_profile_end = 1;
    }
    arm_profile_end == 1 {
        # print out everything in the buffer
        if (skip_upgrade) {
            if (found_old_profile) {
                print "rf arm-profile \"default\"";
                for (i=0; i<n; i++) {
                    print cfg[i];
                }
                print "!";
            }
            print "rf arm-profile \"default-a\"";
            for (i=0; i<a; i++) {
                print cfg_a[i];
            }
            print "!";
            print "rf arm-profile \"default-g\"";
            for (i=0; i<g; i++) {
                print cfg_g[i];
            }
            print "!";
        } else {
            print "rf arm-profile \"default-a\"";
            # do not modify default-a if it exists
            if (found_default_a) {
                for (i=0; i<a; i++) {
                    print cfg_a[i];
                }
            } else {
                for (i=0; i<n; i++) {
                    print cfg[i];
                }
                if (default_max_tx_power == 0) {
                    print "   max-tx-power 18";
                }
                if (default_min_tx_power == 0) {
                    print "   min-tx-power 12";
                }
                if (default_free_channel_index == 0) {
                    print "   free-channel-index 25";
                }
                if (default_error_rate_threshold == 0) {
                    print "   error-rate-threshold 70";
                }
                if (default_error_rate_wait_time == 0) {
                    print "   error-rate-wait-time 90";
                }
            }
            print "!";

            print "rf arm-profile \"default-g\"";
            # do not modify default-g if it exists
            if (found_default_g) {
                for (i=0; i<g; i++) {
                    print cfg_g[i];
                }
            } else {
                for (i=0; i<n; i++) {
                    print cfg[i];
                }
                if (default_max_tx_power == 0) {
                    print "   max-tx-power 9";
                }
                if (default_min_tx_power == 0) {
                    print "   min-tx-power 6";
                }
                if (default_free_channel_index == 0) {
                    print "   free-channel-index 40";
                }
                if (default_error_rate_threshold == 0) {
                    print "   error-rate-threshold 70";
                }
                if (default_error_rate_wait_time == 0) {
                    print "   error-rate-wait-time 90";
                }
            }
            print "!";
        }
        arm_profile_start = 0;
        arm_profile_end = 0;
    }
    check == 1 {
        check = 0;
    }
    $1 == "!" && arm_profile_start == 1 && check == 0 {
        check = 1;
    }
    /rf arm-profile/ { 
        arm_profile_start = 1;
    }
    /rf arm-profile "default"/ {
        old_config_start = 1;
        found_old_profile = 1;
        next;
    }
    # default comes first, but we need to see if default-a and default-g are there,
    # so save the config in a temporarily buffer
    old_config_start == 1 {
        if ($1 == "!") {
            old_config_start = 0;
        } else {
            if ($1 == "max-tx-power") {
                default_max_tx_power = 1;
            } else if ($1 == "min-tx-power") {
                default_min_tx_power = 1;
            } else if ($1 == "free-channel-index") {
                default_free_channel_index = 1;
            } else if ($1 == "error-rate-threshold") {
                default_error_rate_threshold = 1;
            } else if ($1 == "error-rate-wait-time") {
                default_error_rate_wait_time = 1;
            }
            cfg[n]=$0;
            n++;
        }
        next;
    }
    # save default-a config in buffer
    new_config_a_start == 1 {
        if ($1 == "!") {
            new_config_a_start = 0;
        } else {
            cfg_a[a]=$0;
            a++
        }
        next;
    }
    # save default-g config in buffer
    new_config_g_start == 1 {
        if ($1 == "!") {
            new_config_g_start = 0;
        } else {
            cfg_g[g]=$0;
            g++
        }
        next;
    }
    /rf arm-profile "default-a"/ {
        new_config_a_start = 1;
        found_default_a = 1;
        next;
    }
    /rf arm-profile "default-g"/ {
        new_config_g_start = 1;
        found_default_g = 1;
        next;
    }

    {print}
    '
