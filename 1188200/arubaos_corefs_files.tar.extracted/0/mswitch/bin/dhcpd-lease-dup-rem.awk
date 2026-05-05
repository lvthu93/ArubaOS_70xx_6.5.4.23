#!/bin/sh

IN_FILE=$1
OUT_FILE=$2

removeDhcpDup () {
awk '
{
start=0;
if(/^lease /){
        ip = $2;
        string[ip] = "";
        string[ip] = string[ip] "" $0;
        #print $0;
        while(start==0){
                getline;
                string[ip]=string[ip] "\n" $0;
                if($1 == "}"){
                    start=1;
                }
        }
}
}
END{
for (var in string){
    print string[var];
}
}'
}
                                                                                                                                            
cat $IN_FILE |
    removeDhcpDup |

cat > $OUT_FILE

