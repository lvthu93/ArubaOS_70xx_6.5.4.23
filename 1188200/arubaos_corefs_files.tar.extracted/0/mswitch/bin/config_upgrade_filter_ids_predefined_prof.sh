#!/bin/sh

#
# This script handles the removal of the IDS predefined profiles by creating transitional profiles 
# if predefined profiles were specifically referenced.  If a predefined profile was referenced
# because it was the default value, the name will not show up in the config file and the user will
# automatically start using the new default value, which will not be a predefined profile.
#
# Also append the 2 broadcast signatures to the default instance of signature matching profile.  One of them
# is not new so handle the fact that it may already be there.

awk '
    BEGIN {in_ids_prof = 0; dos_dis = 0; dos_low = 0; dos_med = 0; dos_high = 0; gen_dis = 0; gen_high = 0; sig_dis = 0;
        sig_high = 0; imp_dis = 0; imp_med = 0; imp_high = 0; in_apgroup_prof = 0; ids_dis = 0; ids_low = 0; ids_med = 0;
        ids_high = 0; unauth_dis = 0; unauth_low = 0; unauth_med = 0; unauth_high = 0}

        
        /^ap-group / {
            in_apgroup_prof = 1;
            print
            next
        }

        in_apgroup_prof && /^!/ {
            in_apgroup_prof = 0;
            print
            next
        }

        in_apgroup_prof && /^[ \t]*ids-profile \"ids-disabled\"/{
            sub(/ids-disabled/, "ids-transitional-disabled")
            ids_dis = 1
            print
            next
        }

        in_apgroup_prof && /^[ \t]*ids-profile \"ids-low-setting\"/{
            sub(/ids-low-setting/, "ids-transitional-low-setting")
            ids_low = 1
            print
            next
        }

        in_apgroup_prof && /^[ \t]*ids-profile \"ids-medium-setting\"/{
            sub(/ids-medium-setting/, "ids-transitional-medium-setting")
            ids_med = 1
            print
            next
        }

        in_apgroup_prof && /^[ \t]*ids-profile \"ids-high-setting\"/{
            sub(/ids-high-setting/, "ids-transitional-high-setting")
            ids_high = 1
            print
            next
        }

        /^ids profile / {
            in_ids_prof = 1;
            print
            next
        }
        
        in_ids_prof && /^!/ {
            in_ids_prof = 0;
            print
            next
        }
        
        in_ids_prof && /^[ \t]*general-profile \"ids-general-disabled\"/{
            sub(/ids-general-disabled/, "ids-general-transitional-disabled")
            gen_dis = 1
            print
            next
        }
        
        in_ids_prof && /^[ \t]*general-profile \"ids-general-high-setting\"/{
            sub(/ids-general-high-setting/, "ids-general-transitional-high-setting")
            gen_high = 1
            print
            next
        }

        in_ids_prof && /^[ \t]*signature-matching-profile \"factory-default-signatures\"/{
            sub(/factory-default-signatures/, "transitional-signatures-high-setting")
            sig_high = 1
            print 
            next
        }

        in_ids_prof && /^[ \t]*dos-profile \"ids-dos-disabled\"/{
            sub(/ids-dos-disabled/, "ids-dos-transitional-disabled")
            dos_dis = 1
            print
            next
        }
        
        in_ids_prof && /^[ \t]*dos-profile \"ids-dos-low-setting\"/{
            sub(/ids-dos-low-setting/, "ids-dos-transitional-low-setting")
            dos_low = 1
            print
            next
        }

        in_ids_prof && /^[ \t]*dos-profile \"ids-dos-medium-setting\"/{
            sub(/ids-dos-medium-setting/, "ids-dos-transitional-medium-setting")
            dos_med = 1
            print
            next
        }

        in_ids_prof && /^[ \t]*dos-profile \"ids-dos-high-setting\"/{
            sub(/ids-dos-high-setting/, "ids-dos-transitional-high-setting")
            dos_high = 1
            print
            next
        }

        in_ids_prof && /^[ \t]*impersonation-profile \"ids-impersonation-disabled\"/{
            sub(/ids-impersonation-disabled/, "ids-impersonation-transitional-disabled")
            imp_dis = 1
            print
            next
        }
        
        in_ids_prof && /^[ \t]*impersonation-profile \"ids-impersonation-high-setting\"/{
            sub(/ids-impersonation-high-setting/, "ids-impersonation-transitional-high-setting")
            imp_high = 1
            print
            next
        }

        in_ids_prof && /^[ \t]*unauthorized-device-profile \"ids-unauthorized-device-disabled\"/{
            sub(/ids-unauthorized-device-disabled/, "ids-unauthorized-device-transitional-disabled")
            unauth_dis = 1
            print
            next
        }
        
        in_ids_prof && /^[ \t]*unauthorized-device-profile \"ids-unauthorized-device-medium-setting\"/{
            sub(/ids-unauthorized-device-medium-setting/, "ids-unauthorized-device-transitional-medium-setting")
            unauth_med = 1
            print
            next
        }

        in_ids_prof && /^[ \t]*unauthorized-device-profile \"ids-unauthorized-device-high-setting\"/{
            sub(/ids-unauthorized-device-high-setting/, "ids-unauthorized-device-transitional-high-setting")
            unauth_high = 1
            print
            next
        }

        /^ids signature-matching-profile \"default\"/ {
            in_sigmatch_def_prof = 1;
            saw_sigmatch_def_prof = 1;
            print
            next
        }
          
        in_sigmatch_def_prof && /^!/ {
            in_sigmatch_def_prof = 0;
            print "   signature \"Disassoc-Broadcast\""
            if(!deauth_sig){
                print "   signature \"Deauth-Broadcast\""
            }
            print
            next
        }
        
        in_sigmatch_def_prof && /^[ \t]*signature \"Deauth-Broadcast\"/ {
            deauth_sig = 1;
            print
            next
        }

        
        

        #At the end of the config file:
        #Add a default signature matching profile with 2 broadcast signatures in it if a default signature profile was not seen and modified.
        #Create the transitional profiles according to flags that were set if predefined profiles were referenced
        /^end$/ {

            if(!saw_sigmatch_def_prof){
                print "ids signature-matching-profile \"default\""
                print "   signature \"Disassoc-Broadcast\""
                print "   signature \"Deauth-Broadcast\""
                print "!"
            }


            #Create the transitional ids profile and set flags to create the transitional profiles it references
            if (ids_dis) {
                print "ids profile \"ids-transitional-disabled\""
                print "   general-profile \"ids-general-transitional-disabled\""
                print "   signature-matching-profile \"transitional-signatures-disabled\""
                print "   dos-profile \"ids-dos-transitional-disabled\""
                print "   impersonation-profile \"ids-impersonation-transitional-disabled\""
                print "   unauthorized-device-profile \"ids-unauthorized-device-transitional-disabled\""
                print "!"
                gen_dis = 1
                sig_dis = 1
                dos_dis = 1
                imp_dis = 1
                unauth_dis = 1
            }

            #Create the transitional ids profile and set flags to create the transitional profiles it references
            if (ids_low) {
                print "ids profile \"ids-transitional-low-setting\""
                print "   general-profile \"default\""
                print "   signature-matching-profile \"transitional-signatures-high-setting\""
                print "   dos-profile \"ids-dos-transitional-low-setting\""
                print "   impersonation-profile \"default\""
                print "   unauthorized-device-profile \"default\""
                print "!"
                sig_high = 1
                dos_low = 1
            }

            #Create the transitional ids profile and set flags to create the transitional profiles it references
            if (ids_med) {
                print "ids profile \"ids-transitional-medium-setting\""
                print "   general-profile \"default\""
                print "   signature-matching-profile \"transitional-signatures-high-setting\""
                print "   dos-profile \"ids-dos-transitional-medium-setting\""
                print "   impersonation-profile \"default\""
                print "   unauthorized-device-profile \"ids-unauthorized-device-transitional-medium-setting\""
                print "!"
                sig_high = 1
                dos_med = 1
                unauth_med = 1
            }

            #Create the transitional ids profile and set flags to create the transitional profiles it references
            if (ids_high) {
                print "ids profile \"ids-transitional-high-setting\""
                print "   general-profile \"ids-general-transitional-high-setting\""
                print "   signature-matching-profile \"transitional-signatures-high-setting\""
                print "   dos-profile \"ids-dos-transitional-high-setting\""
                print "   impersonation-profile \"ids-impersonation-transitional-high-setting\""
                print "   unauthorized-device-profile \"ids-unauthorized-device-transitional-high-setting\""
                print "!"
                gen_high = 1
                sig_high = 1
                dos_high = 1
                imp_high = 1
                unauth_high = 1
            }
            
            if(gen_dis) {
                print "ids general-profile \"ids-general-transitional-disabled\""
                print "   wireless-containment none"
                print "   no wireless-containment-debug"
                print "   no wired-containment"
                print "   no wired-containment-ap-adj-mac"
                print "   no mobility-manager-rtls"
                print "   ids-events none"
                print "!"
            }
            
            if(gen_high) {
                print "ids general-profile \"ids-general-transitional-high-setting\""
                print "   wireless-containment deauth-only"
                print "   no wireless-containment-debug"
                print "   wired-containment"
                print "   wired-containment-ap-adj-mac"
                print "   no mobility-manager-rtls"
                print "   ids-events none"
                print "!"
            }
            
            if(sig_dis) {
                print "ids signature-matching-profile \"transitional-signatures-disabled\""
                print "!"
            }
            
            #Todo, add low and med if required
            
            if(sig_high) {
                print "ids signature-matching-profile \"transitional-signatures-high-setting\""
                print "   signature \"Netstumbler Version 3.3.0x\""
                print "   signature \"Netstumbler Generic\""
                print "   signature \"ASLEAP\""
                print "   signature \"Null-Probe-Response\""
                print "   signature \"Deauth-Broadcast\""
                print "   signature \"Airjack\""
                print "   signature \"Disassoc-Broadcast\""
                print "   signature \"Wellenreiter\""
                print "!"
            }
            
            if(dos_dis) {
                print "ids dos-profile \"ids-dos-transitional-disabled\""
                print "   no detect-disconnect-sta"
                print "   no spoofed-deauth-blacklist"
                print "   no detect-ap-flood"
                print "   no detect-client-flood"
                print "   no detect-eap-rate-anomaly"
                print "   no detect-cts-rate-anomaly"
                print "   no detect-rts-rate-anomaly"
                print "   no detect-rate-anomalies"
                print "   no probe-request-rate-thresholds \"probe-request-response-thresholds\""
                print "   no probe-response-rate-thresholds \"probe-request-response-thresholds\""
                print "   no detect-ht-40mhz-intolerance"
                print "   no detect-omerta-attack"
                print "   no detect-fata-jack-attack"
                print "   no detect-tkip-replay-attack"
                print "   no detect-chopchop-attack"
                print "   no detect-invalid-address-combination"
                print "   no detect-malformed-association-request"
                print "   no detect-malformed-htie"
                print "   no detect-malformed-overflow-eapol-key"
                print "   no detect-malformed-authentication-frame"
                print "   no detect-malformed-amsdu"
                print "   no detect-malformed-overflow-ie"
                print "   no detect-malformed-large-duration"
                print "   no detect-block-ack-dos"
                print "   no detect-power-save-dos-attack"
                print "!"
            }
            if(dos_low) {
                print "ids dos-profile \"ids-dos-transitional-low-setting\""
                print "   no detect-disconnect-sta"
                print "   no spoofed-deauth-blacklist"
                print "   no detect-ap-flood"
                print "   no detect-client-flood"
                print "   no detect-eap-rate-anomaly"
                print "   no detect-cts-rate-anomaly"
                print "   no detect-rts-rate-anomaly"
                print "   no detect-rate-anomalies"
                print "   probe-request-rate-thresholds \"probe-request-response-thresholds\""
                print "   probe-response-rate-thresholds \"probe-request-response-thresholds\""
                print "   detect-ht-40mhz-intolerance"
                print "   no detect-omerta-attack"
                print "   no detect-fata-jack-attack"
                print "   no detect-tkip-replay-attack"
                print "   no detect-chopchop-attack"
                print "   no detect-invalid-address-combination"
                print "   no detect-malformed-association-request"
                print "   no detect-malformed-htie"
                print "   no detect-malformed-overflow-eapol-key"
                print "   no detect-malformed-authentication-frame"
                print "   no detect-malformed-amsdu"
                print "   no detect-malformed-overflow-ie"
                print "   no detect-malformed-large-duration"
                print "   no detect-block-ack-dos"
                print "   no detect-power-save-dos-attack"
                print "!"
            }
            if(dos_med) {
                print "ids dos-profile \"ids-dos-transitional-medium-setting\""
                print "   detect-disconnect-sta"
                print "   no spoofed-deauth-blacklist"
                print "   no detect-ap-flood"
                print "   no detect-client-flood"
                print "   no detect-eap-rate-anomaly"
                print "   no detect-cts-rate-anomaly"
                print "   no detect-rts-rate-anomaly"
                print "   no detect-rate-anomalies"
                print "   probe-request-rate-thresholds \"probe-request-response-thresholds\""
                print "   probe-response-rate-thresholds \"probe-request-response-thresholds\""
                print "   detect-ht-40mhz-intolerance"
                print "   detect-omerta-attack"
                print "   detect-fata-jack-attack"
                print "   no detect-tkip-replay-attack"
                print "   no detect-chopchop-attack"
                print "   no detect-invalid-address-combination"
                print "   no detect-malformed-association-request"
                print "   no detect-malformed-htie"
                print "   no detect-malformed-overflow-eapol-key"
                print "   no detect-malformed-authentication-frame"
                print "   no detect-malformed-amsdu"
                print "   no detect-malformed-overflow-ie"
                print "   detect-malformed-large-duration"
                print "   detect-block-ack-dos"
                print "   detect-power-save-dos-attack"
                print "!"
            }
            if(dos_high) {
                print "ids dos-profile \"ids-dos-transitional-high-setting\""
                print "   detect-disconnect-sta"
                print "   no spoofed-deauth-blacklist"
                print "   no detect-ap-flood"
                print "   detect-client-flood"
                print "   detect-eap-rate-anomaly"
                print "   detect-cts-rate-anomaly"
                print "   detect-rts-rate-anomaly"
                print "   detect-rate-anomalies"
                print "   probe-request-rate-thresholds \"probe-request-response-thresholds\""
                print "   probe-response-rate-thresholds \"probe-request-response-thresholds\""
                print "   detect-ht-40mhz-intolerance"
                print "   detect-omerta-attack"
                print "   detect-fata-jack-attack"
                print "   detect-tkip-replay-attack"
                print "   no detect-chopchop-attack"
                print "   detect-invalid-address-combination"
                print "   detect-malformed-association-request"
                print "   detect-malformed-htie"
                print "   detect-malformed-overflow-eapol-key"
                print "   detect-malformed-authentication-frame"
                print "   detect-malformed-amsdu"
                print "   detect-malformed-overflow-ie"
                print "   detect-malformed-large-duration"
                print "   detect-block-ack-dos"
                print "   detect-power-save-dos-attack"
                print "!"
            }
            
            if(imp_dis) {
                print "ids impersonation-profile \"ids-impersonation-transitional-disabled\""
                print "   no detect-ap-impersonation"
                print "   no protect-ap-impersonation"
                print "   no detect-ap-spoofing"
                print "   no detect-malformed-beacon-wrong-channel"
                print "   no detect-hotspotter"
            
                print "!"
            }

            if(imp_high) {
                print "ids impersonation-profile \"ids-impersonation-transitional-high-setting\""
                print "   detect-ap-impersonation"
                print "   protect-ap-impersonation"
                print "   detect-ap-spoofing"
                print "   detect-malformed-beacon-wrong-channel"
                print "   detect-hotspotter"
            
                print "!"
            }
            
            if(unauth_dis) {
                print "ids unauthorized-device-profile \"ids-unauthorized-device-transitional-disabled\""
                print "   no detect-adhoc-network"
                print "   no protect-adhoc-network"
                print "   no detect-windows-bridge"
                print "   no detect-wireless-bridge"
                print "   no detect-invalid-mac-oui"
                print "   no classification"
                print "   no overlay-classification"
                print "   no oui-classification"
                print "   no prop-wm-classification"
                print "   no rogue-containment"
                print "   no suspect-rogue-containment"
                print "   no protect-valid-sta"
                print "   no detect-sta-assoc-to-rogue"
                print "   no detect-bad-wep"
                print "   no detect-misconfigured-ap"
                print "   no protect-misconfigured-ap"
                print "   no protect-ssid"
                print "   no privacy"
                print "   no require-wpa"
                print "   no detect-unencrypted-valid-client"
                print "   no protect-high-throughput"
                print "   no protect-ht-40mhz"
                print "   no detect-ht-greenfield"
                print "   no detect-adhoc-using-valid-ssid"
                print "   no detect-valid-client-misassociation"
                print "   no detect-valid-ssid-misuse"

                print "!"
            }

            if(unauth_med) {
                print "ids unauthorized-device-profile \"ids-unauthorized-device-transitional-medium-setting\""
                print "   detect-adhoc-network"
                print "   no protect-adhoc-network"
                print "   detect-windows-bridge"
                print "   detect-wireless-bridge"
                print "   no detect-invalid-mac-oui"
                print "   classification"
                print "   overlay-classification"
                print "   oui-classification"
                print "   prop-wm-classification"
                print "   no rogue-containment"
                print "   no suspect-rogue-containment"
                print "   no protect-valid-sta"
                print "   detect-sta-assoc-to-rogue"
                print "   detect-bad-wep"
                print "   detect-misconfigured-ap"
                print "   no protect-misconfigured-ap"
                print "   no protect-ssid"
                print "   no privacy"
                print "   require-wpa"
                print "   detect-unencrypted-valid-client"
                print "   no protect-high-throughput"
                print "   no protect-ht-40mhz"
                print "   detect-ht-greenfield"
                print "   detect-adhoc-using-valid-ssid"
                print "   detect-valid-client-misassociation"
                print "   no detect-valid-ssid-misuse"
            
                print "!"
            }
            
            if(unauth_high) {
                print "ids unauthorized-device-profile \"ids-unauthorized-device-transitional-high-setting\""
                print "   detect-adhoc-network"
                print "   protect-adhoc-network"
                print "   detect-windows-bridge"
                print "   detect-wireless-bridge"
                print "   detect-invalid-mac-oui"
                print "   classification"
                print "   overlay-classification"
                print "   oui-classification"
                print "   prop-wm-classification"
                print "   rogue-containment"
                print "   no suspect-rogue-containment"
                print "   protect-valid-sta"
                print "   detect-sta-assoc-to-rogue"
                print "   detect-bad-wep"
                print "   detect-misconfigured-ap"
                print "   protect-misconfigured-ap"
                print "   protect-ssid"
                print "   privacy"
                print "   require-wpa"
                print "   detect-unencrypted-valid-client"
                print "   protect-high-throughput"
                print "   protect-ht-40mhz"
                print "   detect-ht-greenfield"
                print "   detect-adhoc-using-valid-ssid"
                print "   detect-valid-client-misassociation"
                print "   no detect-valid-ssid-misuse"
            
                print "!"
            }
            
        }
        
        {print}
'
