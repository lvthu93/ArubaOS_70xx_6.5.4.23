#!/bin/sh
set -x

# The input files to this script are:
#    OLD_FILE - Contails the output of "show whitelist-db"
#    NEW_FILE - Contains the whitelist commands downloaded from Activate.
# The output of this script is placed in OUT_FILE.

OLD_FILE=$1
NEW_FILE=$2
OUT_FILE=$3
DELETE_ENABLE=$4

echo "Old File: $OLD_FILE"
echo "New File: $NEW_FILE"
echo "Out File: $OUT_FILE"
echo "Delete Enable: $DELETE_ENABLE"

# Generate the output of existing whitelist rap entries
# using the mysql query command on the database.

query=`mysql -u root --database userdbv3 -t -e "select * from rap_whitelist where enable!=2" > $OLD_FILE`

# Process for Add/ Modify Commands.

OUT_FILE_ADD=$OUT_FILE".add"
echo $OUT_FILE_ADD

awk -v old_file="$OLD_FILE" -v out_file="$OUT_FILE_ADD" '
BEGIN {
}
{
    print $0;
    mac = $5;
    mac = tolower(mac);
    cmd = "awk '"'"' /" mac "/ {print $0} '"'"' " old_file;
    cmd | getline line;
    close(cmd);
#print line;
    if (length(line) == 0) {print $0 > out_file; next;};
    gsub(/ */, "", line);
    print line;
    old_arr_len = split(line, old_arr, "|");
    print old_arr_len;
    for (i=0; i <= old_arr_len; i++)
        print "Index:"i"Val:""///"old_arr[i]"///";
    
    if ($old_arr[5] == $old_arr[8]) {
        # Check if ap-name is same as mac addr in which case reset
        # the ap-name to empty string
        old_arr[8] = "";
    }

    old_val = old_arr[5] "," old_arr[7] "," old_arr[8] \
              "," old_arr[6] "," old_arr[11] "," old_arr[13];

    print "Printing the old val";
    print old_val"*****";

    rem_ip = "0.0.0.0";
    new_ap_name = new_full = new_desc = "";
    for (i=0; i < NF; i++) {
        if ($i == "mac-address") {
            new_mac_addr = $(++i);
            new_mac_addr = tolower(new_mac_addr);
        }
        if ($i == "ap-group") {
            new_ap_group = $(++i);
            gsub(/"/, "", new_ap_group);
        }

        if ($i == "ap-name") {
            new_ap_name = $(++i);
            gsub(/"/, "", new_ap_name);
        }
        if ($i == "full-name") {
            new_full = $(++i);
            gsub(/"/, "", new_full);
        }
        if ($i == "description") {
            new_desc = $(++i);
            gsub(/"/, "", new_desc);
        }
        if ($i == "remote-ip") {
            new_rem_ip = $(++i);
        }
    }
    split(new_rem_ip, ip_arr, ".");
    hex = sprintf("%x%x%x%x",ip_arr[1],ip_arr[2],ip_arr[3],ip_arr[4]);
    print hex;
    dec = sprintf("%u", hex);
    print dec;

    #If ap-name is NULL, add the mac-address as ap-name
    if(new_ap_name == "") {
        $0 =$0 " ap-name " new_mac_addr
    }

    new_val = new_mac_addr "," new_ap_group "," new_ap_name \
               "," new_full "," new_desc "," dec;
    print new_val"*****";
        
#print "Printing the new val received";
#print new_val;
    if (old_val != new_val) {
        gsub(/ add /, " modify ", $0);
        print $0 > out_file;
    }

    line="";
}
END {}' $NEW_FILE

OUT_FILE_DEL=$OUT_FILE".del"
echo $OUT_FILE_DEL

# Process for Delete.
if [ "$DELETE_ENABLE" -ne "0" ]; then
awk -F '|' -v new_file="$NEW_FILE" -v out_file="$OUT_FILE_DEL" '
BEGIN {
    print "Start Delete processing";
    start_skip = 3;
}
{
    if (start_skip != 0) {start_skip--; next;};
    if (length($0) == 0) {print "Line is Null"; next;}
    if (substr($0, 0, 1) == "+") {print "End of input"; exit;}

    mac = $5;
    if (length(mac) == 0) {next;}
    mac = toupper(mac);
    cmd = "awk '"'"' /" mac "/ {print $0} '"'"' " new_file;
    cmd | getline line;
    close(cmd);
    if (length(line) != 0) {line = ""; next;}
    print "whitelist-db rap del mac-address " mac > out_file;
}
END {}' $OLD_FILE
fi

#wait

cat $OUT_FILE_ADD $OUT_FILE_DEL > $OUT_FILE
rm -rf $OUT_FILE_ADD
rm -rf $OUT_FILE_DEL
