if (typeof (__idsmim__js_included__) == "undefined")
{
__idsmim__js_included__ = true;
function IDSMiM ()
{
this.oldobj=""
this.newobj="";
this.commandlist="";
this.URL="/screens/switch/config_ids_mim.html?mode=";
this.checkMode = function()
{
var q = new JsxwQuery();
var mode = q.getValue("mode");
var errmsg = q.getValue("msg");
switch(mode) {
case "DIS":
IDSMiM.dsa(errmsg);
break;
case "EAP":
IDSMiM.eap(errmsg);
break;
case "SEQ":
IDSMiM.sna(errmsg);
break;
case "AP":
IDSMiM.ap(errmsg);
break;
default:
IDSMiM.dsa(errmsg);
break;
}
}
this.getHeader=function(val)
{
var ms = "";
var dsa= "";
var eap = "";
var sna = "";
var ap="";
this.htmltext="<div id='tabscontainer'>";
this.htmltext+="<ul id='tablist'>";
if ( val == 'ms' )
ms = " class=active";
else if ( val == 'dsa' )
dsa = " class=active";
else if ( val == 'eap' )
eap = " class=active";
else if ( val == 'sna' )
sna = " class=active";
else if (val == 'ap')
ap = " class=active";
this.htmltext+="<li id='nav-1'><a"+dsa+" href='"+IDSMiM.URL+"DIS'>Disconnect Station </a>";
this.htmltext+="<li id='nav-2'><a"+eap+" href='"+IDSMiM.URL+"EAP'>EAP HandShake </a>";
this.htmltext+="<li id='nav-3'><a"+sna+" href='"+IDSMiM.URL+"SEQ'>Sequence Number</a>";
this.htmltext+="<li id='nav-4'><a"+ap+" href='"+IDSMiM.URL+"AP'>AP Impersonation</a>";
this.htmltext+="</li></ul>";
return this.htmltext;
}
this.getConfigHTML =	function(errstr)
{
ArciNavList.setActive('Mim');
this.oldObj=new Object();
this.newObj=new Object();
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml+"?show wms station-policy");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
var msg="Error getting wms station policy";
colour="Red";
this.resultstatus(colour,msg);
return;
}
var tableNode = dataNode.childNodes[0];
this.oldObj.macaddress=WebUtil.getKeyValue(tableNode,'detect-sta-impersonation');
this.newObj.macaddress=WebUtil.getKeyValue(tableNode,'detect-sta-impersonation');
this.htmltext="";
this.htmltext="<h2 class='sectiontitle' align='left'><em> Intrusion Prevention > Man-In-the-Middle > </em> MAC Spoofing </h2>";
this.htmltext+=this.getHeader('ms');
this.htmltext+="<div class='genericcontainer'>";
this.htmltext+="<table class='datatable' cellspacing=0 cellpadding=10 >" ;
this.htmltext+="<tr><td><div class='containerheader' align='left'><h3>MAC Spoofing</h3></div>";
this.htmltext+="<table class='datatable' cellspacing=0 cellpadding=10 >" ;
this.htmltext+="<tr align='left'><td class='labelcell'>Enable MAC Address Spoof Detection</td>";
if(this.newObj.macaddress=='enable')
this.htmltext+="<td><input class='radiocheckbox'  "+WebUtil.isMaster()+" type='checkbox' name='macaddress' checked></td></tr>";
else
this.htmltext+="<td><input class='radiocheckbox' type='checkbox'  "+WebUtil.isMaster()+" name='macaddress' ></td></tr>";
this.htmltext+="</table></td></tr>";
this.htmltext+="<tr align='right'><td colspan='2 align='right'> <input type='button'  "+WebUtil.isMaster()+" value='Apply ' class='button' "+WebUtil.isMaster()+" onClick='IDSMiM.submitms()'></td></tr>";
this.htmltext+="</table></div>";
this.htmltext+="<div id='commands-container'>";
this.htmltext+="<div class='containerheader'><h3>Commands</h3><a href='javascript:void(0);' onclick='IDSMiM.toggleCommandsms(this);'>View Commands</a></div>";
this.htmltext+="<div id='commands'>";
this.htmltext+="</div>";
this.htmltext+="<div id='result'> </div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
WebUtil.stopWait();
if(errstr!=null) {
var vm=WebUtil.show('result',true);
vm.innerHTML=errstr;
}
}
this.commandsms=function()
{
var macaddress=(document.getElementsByName('macaddress')[0]);
if(macaddress.checked==true)
this.newObj.macaddress='enable';
else
this.newObj.macaddress='disable';
this.commandlistms=new Array();
var count =0;
if(this.oldObj.macaddress!=this.newObj.macaddress)
{
if (this.oldObj.macaddress=="enable")
{
this.commandlistms[count++]="wms station-policy detect-sta-impersonation disable";
}
else
{
this.commandlistms[count++]="wms station-policy detect-sta-impersonation enable";
}
}
}
this.toggleCommandsms=function(srcElt)
{
elt = document.getElementById('commands');
if (elt.style.display == 'block')
{
elt.style.display = 'none';
srcElt.innerHTML = 'View Commands';
}
else
{
var fillcommand="";
this.commandsms();
for (n=0;n<this.commandlistms.length;n++)
{
fillcommand+=this.commandlistms[n]+"<br>";
}
var vm=document.getElementById ('commands');
vm.innerHTML=fillcommand;
elt.style.display = 'block';
srcElt.innerHTML = 'Hide Commands';
this.finalcount=0;
}
}
this.submitms=function()
{
var msg=" ";
var colour=" ";
this.commandsms();
var res='';
if(this.commandlistms==null) return;
if(this.commandlistms.length==0)
{
res="<font color='blue'>No Changes were made</font>";
var vm=WebUtil.show('result',true);
vm.innerHTML=res;
return;
}
for(i=0; i<this.commandlistms.length; i++)
{
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml+"?"+this.commandlistms[i]);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
res+="Error processing command:"+ WebUtil.isError (dataNode)+"<br>";
}
}
if(res.length==0)
res="<font color='blue'>Configuration Updated Successfully</font>";
else
res="<font color='red'>"+res+"</font>";
var vm=WebUtil.show('result',true);
vm.innerHTML=res;
this.getConfigHTML(res);
}
this.ap=function(errstr)
{
ArciNavList.setActive('Mim');
this.oldObjap=new Object();
this.newObjap=new Object();
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml+"?show wms ap-policy");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
var msg="Error getting wms ap policy";
colour="Red";
this.resultstatus(colour,msg);
return;
}
var tableNode = dataNode.childNodes[0];
this.oldObjap.detect=WebUtil.getKeyValue(tableNode,'detect-ap-impersonation');
this.newObjap.detect=WebUtil.getKeyValue(tableNode,'detect-ap-impersonation');
this.oldObjap.protect=WebUtil.getKeyValue(tableNode,'protect-ap-impersonation');
this.newObjap.protect=WebUtil.getKeyValue(tableNode,'protect-ap-impersonation');
this.oldObjap.beacon=WebUtil.getKeyValue(tableNode,'beacon-diff-threshold');
this.newObjap.beacon=WebUtil.getKeyValue(tableNode,'beacon-diff-threshold');
this.htmltext="";
this.htmltext="<h2 class='sectiontitle' align='left'><em> Intrusion Prevention > Man-In-the-Middle > </em> AP Impersonation </h2>";
this.htmltext+=this.getHeader("ap");
this.htmltext+="<div id='tabcontentscontainer'>";
this.htmltext+="<div class='genericcontainer'>";
this.htmltext+="<table class='datatable' cellspacing=0 cellpadding=10 >" ;
this.htmltext+="<tr align='left'><td class='labelcell'>Enable AP Impersonation Detection</td>";
if(this.newObjap.detect=='enable')
this.htmltext+="<td><input class='radiocheckbox'  "+WebUtil.isMaster()+" type='checkbox' name='detect' checked></td></tr>";
else
this.htmltext+="<td><input class='radiocheckbox' type='checkbox'  "+WebUtil.isMaster()+" name='detect' ></td></tr>";
this.htmltext+="<tr align='left'><td width=50% class='labelcell'>Enable AP Impersonation Protection</td>";
if(this.oldObjap.protect=='enable')
this.htmltext+="<td><input class='radiocheckbox' type='checkbox'  "+WebUtil.isMaster()+" name='protect' checked></td></tr>";
else
this.htmltext+="<td><input class='radiocheckbox' type='checkbox'  "+WebUtil.isMaster()+" name='protect' ></td></tr>";
this.htmltext+="<tr align='left'><td class='labelcell'>Beacon Rate Increment Threshold</td>";
this.htmltext+="<td><input class='text' size='4' name= 'beacon'  "+WebUtil.isMaster()+" value=" + this.newObjap.beacon + " ></td></tr>";
this.htmltext+="</table></div>";
this.htmltext+=WebUtil.showApplyCommandBar("","IDSMiM.toggleCommandsap(this)","IDSMiM.submitap()", WebUtil.isMaster());
this.htmltext+="</div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
WebUtil.stopWait();
if(errstr!=null) {
var vm=WebUtil.show('result',true);
vm.innerHTML=errstr;
}
}
this.commandsap=function()
{
var detect1=(document.getElementsByName('detect')[0]);
if(detect1.checked==true)
this.newObjap.detect='enable';
else
this.newObjap.detect='disable';
var protect1=(document.getElementsByName('protect')[0]);
if(protect1.checked==true)
this.newObjap.protect='enable';
else
this.newObjap.protect='disable';
this.newObjap.beacon=(document.getElementsByName('beacon')[0]).value;
this.commandlistap=new Array();
var count =0;
if(this.oldObjap.detect!=this.newObjap.detect)
{
if (this.oldObjap.detect=="enable")
{
this.commandlistap[count++]="wms ap-policy detect-ap-impersonation disable10";
}
else
{
this.commandlistap[count++]="wms ap-policy detect-ap-impersonation enable10";
}
}
if(this.oldObjap.protect!=this.newObjap.protect)
{
if (this.oldObjap.protect=="enable")
{
this.commandlistap[count++]="wms ap-policy protect-ap-impersonation disable11";
}
else
{
this.commandlistap[count++]="wms ap-policy protect-ap-impersonation enable11";
}
}
if(this.oldObjap.beacon!=this.newObjap.beacon)
this.commandlistap[count++]="wms ap-policy beacon-diff-threshold  " + this.newObjap.beacon;
}
this.toggleCommandsap=function(srcElt)
{
elt = document.getElementById('commands');
if (elt.style.display == 'block')
{
elt.style.display = 'none';
srcElt.innerHTML = 'View Commands';
}
else
{
var fillcommand="";
this.commandsap();
for (n=0;n<this.commandlistap.length;n++)
{
fillcommand+=this.commandlistap[n]+"<br>";
}
var vm=document.getElementById ('commands');
vm.innerHTML=fillcommand;
elt.style.display = 'block';
srcElt.innerHTML = 'Hide Commands';
this.finalcount=0;
}
}
this.submitap=function()
{
var msg=" ";
var colour=" ";
this.commandsap();
var res='';
if(this.commandlistap==null) return;
if(this.commandlistap.length==0) {
res="<font color='blue'>No Changes were made</font>";
var vm=WebUtil.show('result',true);
vm.innerHTML=res;
return;
}
for(i=0; i<this.commandlistap.length; i++)
{
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml+"?"+this.commandlistap[i]);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
res+="Error processing command:"+ WebUtil.isError (dataNode)+"<br>";
}
}
if(res.length==0)
res="<font color='blue'>Configuration Updated Successfully</font>";
else
res="<font color='red'>"+res+"</font>";
var vm=WebUtil.show('result',true);
vm.innerHTML=res;
this.ap(res);
}
this.dsa =	function(errstr)
{
ArciNavList.setActive('Mim');
this.oldObjdsa=new Object();
this.newObjdsa=new Object();
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml+"?show wms ids-policy");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
var msg="Error getting wms ids policy";
colour="Red";
this.resultstatus(colour,msg);
return;
}
var tableNode = dataNode.childNodes[0];
this.oldObjdsa.disconnectstanalysis=WebUtil.getKeyValue(tableNode,'dsta-check');
this.newObjdsa.disconnectstanalysis=WebUtil.getKeyValue(tableNode,'dsta-check');
this.oldObjdsa.disconnectsttime=WebUtil.getKeyValue(tableNode,'dsta-quiet-time');
this.newObjdsa.disconnectsttime=WebUtil.getKeyValue(tableNode,'dsta-quiet-time');
this.htmltext="";
this.htmltext="<h2 class='sectiontitle' align='left'><em> Intrusion Prevention > Man-In-the-Middle > </em> Disconnect Station </h2>";
this.htmltext+=this.getHeader("dsa");
this.htmltext+="<div id='tabcontentscontainer'>";
this.htmltext+="<div class='genericcontainer'>";
this.htmltext+="<tr><td><div class='containerheader' align='left'><h3>Disconnect Station Analysis</h3></div>";
this.htmltext+="<table class='datatable' cellspacing=0 cellpadding=10 >" ;
this.htmltext+="<tr align='left'><td width=50% class='labelcell'>Enable Disconnect Station Analysis</td>";
if(this.newObjdsa.disconnectstanalysis=='enable')
this.htmltext+="<td><input class='radiocheckbox'  "+WebUtil.isMaster()+" type='checkbox' name='disconnectstanalysis' checked></td></tr>";
else
this.htmltext+="<td><input class='radiocheckbox' type='checkbox'  "+WebUtil.isMaster()+" name='disconnectstanalysis' ></td></tr>";
this.htmltext+="<tr align='left'><td class='labelcell'>Disconnect Station Detection Quiet Time (secs)</td>";
this.htmltext+="<td><input class='text' size='4' name= 'disconnectsttime'  "+WebUtil.isMaster()+" value=" + this.newObjdsa.disconnectsttime + " ></td></tr>";
this.htmltext+="</table></td></tr>";
this.htmltext+="</table></div>";
this.htmltext+=WebUtil.showApplyCommandBar("","IDSMiM.toggleCommandsdsa(this)","IDSMiM.submitdsa()", WebUtil.isMaster());
this.htmltext+="</div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
WebUtil.stopWait();
if(errstr!=null) {
var vm=WebUtil.show('result',true);
vm.innerHTML=errstr;
}
}
this.commandsdsa=function()
{
var disconnectstanalysis=(document.getElementsByName('disconnectstanalysis')[0]);
if(disconnectstanalysis.checked==true)
this.newObjdsa.disconnectstanalysis='enable';
else
this.newObjdsa.disconnectstanalysis='disable';
this.newObjdsa.disconnectsttime=(document.getElementsByName('disconnectsttime')[0]).value;
this.commandlistdsa=new Array();
var count =0;
if(this.oldObjdsa.disconnectstanalysis!=this.newObjdsa.disconnectstanalysis)
{
if (this.oldObjdsa.disconnectstanalysis=="enable")
{
this.commandlistdsa[count++]="wms ids-policy dsta-check disable";
}
else
{
this.commandlistdsa[count++]="wms ids-policy dsta-check enable";
}
}
if(this.oldObjdsa.disconnectsttime!=this.newObjdsa.disconnectsttime)
this.commandlistdsa[count++]="wms ids-policy dsta-quiet-time " + this.newObjdsa.disconnectsttime;
}
this.toggleCommandsdsa=function(srcElt)
{
elt = document.getElementById('commands');
if (elt.style.display == 'block')
{
elt.style.display = 'none';
srcElt.innerHTML = 'View Commands';
}
else
{
var fillcommand="";
this.commandsdsa();
for (n=0;n<this.commandlistdsa.length;n++)
{
fillcommand+=this.commandlistdsa[n]+"<br>";
}
var vm=document.getElementById ('commands');
vm.innerHTML=fillcommand;
elt.style.display = 'block';
srcElt.innerHTML = 'Hide Commands';
this.finalcount=0;
}
}
this.submitdsa=function()
{
var msg=" ";
var colour=" ";
this.commandsdsa();
var res='';
if(this.commandlistdsa==null) return;
if(this.commandlistdsa.length==0) {
res="<font color='blue'>No Changes were made</font>";
var vm=WebUtil.show('result',true);
vm.innerHTML=res;
return;
}
for(i=0; i<this.commandlistdsa.length; i++)
{
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml+"?"+this.commandlistdsa[i]);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
res+="Error processing command:"+ WebUtil.isError (dataNode)+"<br>";
}
}
if(res.length==0)
res="<font color='blue'>Configuration Updated Successfully</font>";
else
res="<font color='red'>"+res+"</font>";
var vm=WebUtil.show('result',true);
vm.innerHTML=res;
this.dsa(res);
}
this.eap =	function(errstr)
{
ArciNavList.setActive('Mim');
this.oldObjeap=new Object();
this.newObjeap=new Object();
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml+"?show wms ids-policy");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
var msg="Error getting wms ids policy";
colour="Red";
this.resultstatus(colour,msg);
return;
}
var tableNode = dataNode.childNodes[0];
this.oldObjeap.eapthreshold=WebUtil.getKeyValue(tableNode,'eap-rate-threshold');
this.newObjeap.eapthreshold=WebUtil.getKeyValue(tableNode,'eap-rate-threshold');
this.oldObjeap.eapcheck=WebUtil.getKeyValue(tableNode,'eap-check');
this.newObjeap.eapcheck=WebUtil.getKeyValue(tableNode,'eap-check');
this.oldObjeap.eapratedetection=WebUtil.getKeyValue(tableNode,'eap-rate-quiet-time');
this.newObjeap.eapratedetection=WebUtil.getKeyValue(tableNode,'eap-rate-quiet-time');
this.oldObjeap.eaptimeinterval=WebUtil.getKeyValue(tableNode,'eap-rate-time-interval');
this.newObjeap.eaptimeinterval=WebUtil.getKeyValue(tableNode,'eap-rate-time-interval');
this.htmltext="";
this.htmltext="<h2 class='sectiontitle' align='left'><em> Intrusion Prevention > Man-In-the-Middle > </em> EAP Handshake </h2>";
this.htmltext+=this.getHeader('eap');
this.htmltext+="<div id='tabcontentscontainer'>";
this.htmltext+="<div class='genericcontainer'>";
this.htmltext+="<tr><td><div class='containerheader' align='left'><h3>EAP Handshake Analysis</h3></div>";
this.htmltext+="<table class='datatable' cellspacing=0 cellpadding=10 >"   ;
this.htmltext+="<tr align='left'><td width=50% class='labelcell'>Enable EAP Handshake Analysis</td>";
if(this.newObjeap.eapcheck=='enable')
this.htmltext+="<td><input class='radiocheckbox'  "+WebUtil.isMaster()+" type='checkbox' name='eapcheck' checked></td></tr>";
else
this.htmltext+="<td><input class='radiocheckbox'  "+WebUtil.isMaster()+" type='checkbox' name='eapcheck' ></td></tr>";
this.htmltext+="<tr align='left'><td class='labelcell'>EAP Handshake Threshold</td>";
this.htmltext+="<td><input class='text' name='eapthreshold' size='4'  "+WebUtil.isMaster()+" value=" + this.newObjeap.eapthreshold + "></td></tr>";
this.htmltext+="<tr align='left'><td class='labelcell'>EAP Time Interval (secs)</td>";
this.htmltext+="<td><input class='text' name='eaptimeinterval' size='4'  "+WebUtil.isMaster()+" value=" + this.newObjeap.eaptimeinterval + " ></td></tr>";
this.htmltext+="<tr align='left'><td class='labelcell'>EAP Rate Detection Quiet Time (secs)</td>";
this.htmltext+="<td><input class='text' name='eapratedetection' size='4'  "+WebUtil.isMaster()+" value=" + this.newObjeap.eapratedetection +"></td></tr>";
this.htmltext+="</table></td></tr>";
this.htmltext+=WebUtil.showApplyCommandBar("","IDSMiM.toggleCommandseap(this)","IDSMiM.submiteap()",WebUtil.isMaster());
this.htmltext+="</div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
WebUtil.stopWait();
if(errstr!=null) {
var vm=WebUtil.show('result',true);
vm.innerHTML=errstr;
}
}
this.commandseap=function()
{
eapcheck1=(document.getElementsByName('eapcheck')[0]);
if(eapcheck1.checked==true)
this.newObjeap.eapcheck='enable';
else
this.newObjeap.eapcheck='disable';
this.newObjeap.eapthreshold=(document.getElementsByName('eapthreshold')[0]).value;
this.newObjeap.eapratedetection=(document.getElementsByName('eapratedetection')[0]).value;
this.newObjeap.eaptimeinterval=(document.getElementsByName('eaptimeinterval')[0]).value;
this.commandlisteap=new Array();
var count =0;
if(this.oldObjeap.eapcheck!=this.newObjeap.eapcheck)
{
if (this.oldObjeap.eapcheck=="enable")
{
this.commandlisteap[count++]="wms ids-policy eap-check disable";
}
else
{
this.commandlisteap[count++]="wms ids-policy eap-check enable";
}
}
if(this.oldObjeap.eapthreshold!=this.newObjeap.eapthreshold)
this.commandlisteap[count++]="wms ids-policy eap-rate-threshold " + this.newObjeap.eapthreshold;
if(this.oldObjeap.eapratedetection!=this.newObjeap.eapratedetection)
this.commandlisteap[count++]="wms ids-policy eap-rate-quiet-time " + this.newObjeap.eapratedetection;
if(this.oldObjeap.eaptimeinterval!=this.newObjeap.eaptimeinterval)
this.commandlisteap[count++]="wms ids-policy eap-rate-time-interval " + this.newObjeap.eaptimeinterval;
}
this.toggleCommandseap=function(srcElt)
{
elt = document.getElementById('commands');
if (elt.style.display == 'block')
{
elt.style.display = 'none';
srcElt.innerHTML = 'View Commands';
}
else
{
var fillcommand="";
this.commandseap();
for (n=0;n<this.commandlisteap.length;n++)
{
fillcommand+=this.commandlisteap[n]+"<br>";
}
var vm=document.getElementById ('commands');
vm.innerHTML=fillcommand;
elt.style.display = 'block';
srcElt.innerHTML = 'Hide Commands';
}
}
this.submiteap=function()
{
var msg=" ";
var colour=" ";
this.commandseap();
var res='';
if(this.commandlisteap==null) return;
if(this.commandlisteap.length==0) {
res="<font color='blue'>No Changes were made</font>";
var vm=WebUtil.show('result',true);
vm.innerHTML=res;
return;
}
for(i=0; i<this.commandlisteap.length; i++)
{
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml+"?"+this.commandlisteap[i]);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
res+="Error processing command:"+ WebUtil.isError (dataNode)+"<br>";
}
}
if(res.length==0)
res="<font color='blue'>Configuration Updated Successfully</font>";
else
res="<font color='red'>"+res+"</font>";
var vm=WebUtil.show('result',true);
vm.innerHTML=res;
this.eap(res);
}
this.sna =	function(errstr)
{
ArciNavList.setActive('Mim');
this.oldObjsna=new Object();
this.newObjsna=new Object();
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml+"?show wms ids-policy");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
var msg="Error getting wms ids policy";
colour="Red";
this.resultstatus(colour,msg);
return;
}
var tableNode = dataNode.childNodes[0];
this.oldObjsna.seqnoenable=WebUtil.getKeyValue(tableNode,'sequence-check');
this.newObjsna.seqnoenable=WebUtil.getKeyValue(tableNode,'sequence-check');
this.oldObjsna.seqnoquiettime=WebUtil.getKeyValue(tableNode,'sequence-quiet-time');
this.newObjsna.seqnoquiettime=WebUtil.getKeyValue(tableNode,'sequence-quiet-time');
this.oldObjsna.seqnodiffthreshold=WebUtil.getKeyValue(tableNode,'sequence-diff');
this.newObjsna.seqnodiffthreshold=WebUtil.getKeyValue(tableNode,'sequence-diff');
this.oldObjsna.seqnotol=WebUtil.getKeyValue(tableNode,'sequence-time-tolerance');
this.newObjsna.seqnotol=WebUtil.getKeyValue(tableNode,'sequence-time-tolerance');
this.htmltext="";
this.htmltext="<h2 class='sectiontitle' align='left'><em> Intrusion Prevention > Man-In-the-Middle > </em> Sequence Number  </h2>";
this.htmltext+=this.getHeader('sna');
this.htmltext+="<div id='tabcontentscontainer'>";
this.htmltext+="<div class='genericcontainer'>";
this.htmltext+="<tr><td><div class='containerheader' align='left'><h3>Sequence Number Analysis</h3></div>";
this.htmltext+="<table class='datatable' cellspacing=0 cellpadding=10 >" ;
this.htmltext+="<tr align='left'><td width=50% class='labelcell'>Enable Sequence Number Discrepancy Checking</td>";
if(this.newObjsna.seqnoenable=='enable')
this.htmltext+="<td><input class='radiocheckbox'  "+WebUtil.isMaster()+" name='seqnoenable' type='checkbox' checked></td></tr>";
else
this.htmltext+="<td><input class='radiocheckbox' name='seqnoenable'  "+WebUtil.isMaster()+" type='checkbox'></td></tr>";
this.htmltext+="<tr align='left'><td class='labelcell'>Sequence Number Difference Threshold</td>";
this.htmltext+="<td><input class='text' name='seqnodiffthreshold' size='4'  "+WebUtil.isMaster()+" value=" + this.newObjsna.seqnodiffthreshold +"></td></tr>";
this.htmltext+="<tr align='left'><td class='labelcell'>Sequence Number Checking Time Tolerance (msec)</td>";
this.htmltext+="<td><input class='text' name='seqnotol' size='4'  "+WebUtil.isMaster()+" value="+this.newObjsna.seqnotol +" ></td></tr>";
this.htmltext+="<tr align='left'><td class='labelcell'>Sequence Number Checking Quiet Time (secs)</td>";
this.htmltext+="<td><input class='text' name='seqnoquiettime' size='4'  "+WebUtil.isMaster()+" value=" + this.newObjsna.seqnoquiettime +" ></td></tr>";
this.htmltext+="</table>";
this.htmltext+="</div>";
this.htmltext+=WebUtil.showApplyCommandBar("","IDSMiM.toggleCommandssna(this)","IDSMiM.submitsna()",WebUtil.isMaster());
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
WebUtil.stopWait();
if(errstr!=null) {
var vm=WebUtil.show('result',true);
vm.innerHTML=errstr;
}
}
this.commandssna=function()
{
var seqnoenable=(document.getElementsByName('seqnoenable')[0]);
if(seqnoenable.checked==true)
this.newObjsna.seqnoenable='enable';
else
this.newObjsna.seqnoenable='disable';
this.newObjsna.seqnoquiettime=(document.getElementsByName('seqnoquiettime')[0]).value;
this.newObjsna.seqnodiffthreshold=(document.getElementsByName('seqnodiffthreshold')[0]).value;
this.newObjsna.seqnotol=(document.getElementsByName('seqnotol')[0]).value;
this.commandlistsna=new Array();
var count =0;
if(this.oldObjsna.seqnoenable!=this.newObjsna.seqnoenable)
{
if (this.oldObjsna.seqnoenable=="enable")
{
this.commandlistsna[count++]="wms ids-policy sequence-check disable";
}
else
{
this.commandlistsna[count++]="wms ids-policy sequence-check enable";
}
}
if(this.oldObjsna.seqnoquiettime!=this.newObjsna.seqnoquiettime)
this.commandlistsna[count++]="wms ids-policy sequence-quiet-time " + this.newObjsna.seqnoquiettime;
if(this.oldObjsna.seqnodiffthreshold!=this.newObjsna.seqnodiffthreshold)
this.commandlistsna[count++]="wms ids-policy sequence-diff " + this.newObjsna.seqnodiffthreshold;
if(this.oldObjsna.seqnotol!=this.newObjsna.seqnotol)
this.commandlistsna[count++]="wms ids-policy sequence-time-tolerance " + this.newObjsna.seqnotol;
}
this.toggleCommandssna=function(srcElt)
{
elt = document.getElementById('commands');
if (elt.style.display == 'block')
{
elt.style.display = 'none';
srcElt.innerHTML = 'View Commands';
}
else
{
var fillcommand="";
this.commandssna();
for (n=0;n<this.commandlistsna.length;n++)
{
fillcommand+=this.commandlistsna[n]+"<br>";
}
var vm=document.getElementById ('commands');
vm.innerHTML=fillcommand;
elt.style.display = 'block';
srcElt.innerHTML = 'Hide Commands';
}
}
this.submitsna=function()
{
var msg=" ";
var colour=" ";
this.commandssna();
var res='';
if(this.commandlistsna==null) return;
if(this.commandlistsna.length==0) {
res="<font color='blue'>No Changes were made</font>";
var vm=WebUtil.show('result',true);
vm.innerHTML=res;
return;
}
for(i=0; i<this.commandlistsna.length; i++)
{
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml+"?"+this.commandlistsna[i]);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
res+="Error processing command:"+ WebUtil.isError (dataNode)+"<br>";
}
}
if(res.length==0)
res="<font color='blue'>Configuration Updated Successfully</font>";
else
res="<font color='red'>"+res+"</font>";
var vm=WebUtil.show('result',true);
vm.innerHTML=res;
this.sna(res);
}
this.resultstatus=function(colour,msg)
{
this.htmltext="<font color = " + colour + " size ='2' > " + msg ;
var vm=document.getElementById ('status');
vm.innerHTML=this.htmltext;
}
}
IDSMiM = new IDSMiM();
}
