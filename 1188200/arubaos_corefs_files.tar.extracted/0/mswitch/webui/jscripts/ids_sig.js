if (typeof (__idssig__js_included__) == "undefined")
{
__idssig__js_included__ = true;
function IDSSignatures ()
{
this.oldobj=""
this.newobj="";
this.commandlist="";
this.fillObj=function()
{
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml+"?show wms ids-policy");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
var msg="Error getting wms station policy";
colour="Red";
this.resultstatus(colour,msg);
WebUtil.stopWait();
return;
}
var tableNode = dataNode.childNodes[0];
this.oldObj.siganalysis=WebUtil.getKeyValue(tableNode,'signature-check');
this.newObj.siganalysis=WebUtil.getKeyValue(tableNode,'signature-check');
this.oldObj.sigquiettime=WebUtil.getKeyValue(tableNode,'signature-quiet-time');
this.newObj.sigquiettime=WebUtil.getKeyValue(tableNode,'signature-quiet-time');
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml+"?show wms ids-signature");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
var msg="Error getting wms ids-signature";
colour="Red";
this.resultstatus(colour,msg);
WebUtil.stopWait();
return;
}
this.oldsignature=new Array();
this.newsignature=new Array();
for(var i=0;i<dataNode.childNodes.length;i++)
{
var tableNode = dataNode.childNodes[i];
var len=this.oldsignature.length;
this.oldsignature[len]=new Object();
this.newsignature[len]=new Object();
var signame=tableNode.getAttribute('tn');
var index=signame.indexOf(':');
signame=signame.substring(index+2,signame.length);
this.oldsignature[len].signame=signame;
this.newsignature[len].signame=signame;
this.oldsignature[len].attributes=new Array();
this.oldsignature[len].values=new Array();
this.newsignature[len].attributes=new Array();
this.newsignature[len].values=new Array();
for(var j=1; j<tableNode.childNodes.length;j++)
{
var lenatt=this.oldsignature[len].attributes.length;
if(tableNode.childNodes[j].childNodes[0].firstChild.nodeValue=="User-Defined")
{
if(tableNode.childNodes[j].childNodes[1].firstChild.nodeValue=="True")
this.newsignature[len].sigCategory="Custom";
else
this.newsignature[len].sigCategory="Pre-Defined";
}
if(tableNode.childNodes[j].childNodes[0].firstChild.nodeValue=="Enabled")
{
if(tableNode.childNodes[j].childNodes[1].firstChild.nodeValue=="True")
this.newsignature[len].sigActive="Yes"
else
this.newsignature[len].sigActive="No"
this.oldsignature[len].sigActive=this.newsignature[len].sigActive;
}
if(tableNode.childNodes[j].childNodes[0].firstChild.nodeValue!="User-Defined" && tableNode.childNodes[j].childNodes[0].firstChild.nodeValue!="Enabled"   )
{
this.oldsignature[len].attributes[lenatt]=tableNode.childNodes[j].childNodes[0].firstChild.nodeValue;
this.oldsignature[len].values[lenatt]=tableNode.childNodes[j].childNodes[1].firstChild.nodeValue;
this.newsignature[len].attributes[lenatt]=tableNode.childNodes[j].childNodes[0].firstChild.nodeValue;
this.newsignature[len].values[lenatt]=tableNode.childNodes[j].childNodes[1].firstChild.nodeValue;
}
}
}
}
this.getConfigHTML = function(errstr)
{
ArciNavList.setActive('Signatures');
this.signame="";
this.oldObj=new Object();
this.newObj=new Object();
this.fillObj();
this.htmltext="<h2 class='sectiontitle' align='left'><em> Intrusion Prevention > </em> Signatures</h2>";
this.htmltext+= "<div id='sectioncontent' class='genericcontainer'><table class='datatable'><tbody>";
this.htmltext+="<tr><td><div class='containerheader' align='left'><h3>Signature Analysis</h3></div>";
this.htmltext+="<table class='datatable' cellspacing=0 cellpadding=10 >" ;
this.htmltext+="<tr align='left'><td class='labelcell'>Enable Signature Analysis</td>";
if(this.newObj.siganalysis=='enable')
this.htmltext+="<td><input class='radiocheckbox'  "+WebUtil.isMaster()+" name='signalysis' type='checkbox' checked></td></tr>";
else
this.htmltext+="<td><input class='radiocheckbox' name='signalysis'  "+WebUtil.isMaster()+" type='checkbox'></td></tr>";
this.htmltext+="<tr align='left'><td class='labelcell'>Signature Analysis Quiet Time (secs)</td>";
this.htmltext+="<td><input class='text' name='sigquiettime' size='4'  "+WebUtil.isMaster()+" value=" + this.newObj.sigquiettime +"></td></tr>";
this.htmltext+="</table></td></tr>";
this.htmltext+="<table class='datatable'>" ;
this.htmltext+="<tbody><tr><th>Name</th><th>Category</th><th>Active</th><th>Action</th><tr>";
for(var i=0;i<this.oldsignature.length;i++)
{
this.htmltext+="<tr align='left'> <td> "+ this.oldsignature[i].signame + "</td> <td>"+  this.newsignature[i].sigCategory +" </td> <td>"+  this.newsignature[i].sigActive + "</td>  <td>  <input class='button' type='button' value='Edit' onClick='IDSSignatures.editSignature("+ i +")'> <input class='button' type='button' value='Delete'  "+WebUtil.isMaster()+" onClick='IDSSignatures.deleteSignature("+ i +")'></td></tr>";
}
this.htmltext+="<tr><td align='left' colspan='4'><input class='button' type='button' value='Add'  "+WebUtil.isMaster()+" OnClick='IDSSignatures.addSignature()'></td><tr>";
this.htmltext+="</table><p></p>";
this.htmltext+=WebUtil.showApplyCommandBar("","IDSSignatures.toggleCommands(this)","IDSSignatures.SignatureApply()", WebUtil.isMaster());
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
WebUtil.stopWait();
this.signature=new Array();
if(errstr!=null)
{
var vm=WebUtil.show('result',true);
vm.innerHTML=errstr;
}
}
this.deleteSignature=function(index)
{
if(confirm("Do you Really Want to Delete " + this.oldsignature[index].signame  ))
{
var command="wms no ids-signature \"" + this.oldsignature[index].signame+"\"";
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?"+command);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
var clrs = "red";
this.getResult("Error changing configuration :" + WebUtil.isError (dataNode),clrs);
return;
}
var res = "Operation Performed Successfully";
var clr = "blue";
this.getResult(res,clr);
this.getConfigHTML();
}
}
this.editSignature=function(index)
{
this.htmltext = "<DIV id=titlenbuttons>";
this.htmltext+="<h2 class='sectiontitle' align='left'><em> Intrusion Prevention ></em> Signature Edit ( " +this.newsignature[index].signame+" )</h2>";
this.htmltext += "<DIV id=toppagebuttons><INPUT class=button onclick=\"IDSSignatures.getConfigHTML()\" type=button value=\"&laquo; Back\"></DIV></DIV>";
this.htmltext+="<div class='genericcontainer'>";
this.htmltext+="<table class='datatable'>" ;
this.htmltext+="<tr align='left'> <td class='labelcell'> Signature Name </td> <td> <input type='text' size='15' maxlength=128 name='signame'  "+WebUtil.isMaster()+" value=" + this.newsignature[index].signame + " disabled> </td> </tr>";
if(this.oldsignature[index].sigActive=="Yes")
this.htmltext+="<tr align='left'> <td class='labelcell'> Signature Enabled</td> <td> <input type='checkbox' class='radiocheckbox' size='15'  "+WebUtil.isMaster()+" name='sigmode' checked> </td> </tr>";
else
this.htmltext+="<tr align='left'> <td class='labelcell'> Signature Enabled </td> <td> <input type='checkbox'  "+WebUtil.isMaster()+" class='radiocheckbox' size='15' name='sigmode' > </td> </tr>";
this.htmltext+="</table>";
this.htmltext+="<div class='containerheader' align='left'><h3> Signature Rules </h3></div>";
this.htmltext+="<table class='datatable'>" ;
this.htmltext+="<tr> <th> Attribute </th> <th> Value </th> <th> Action </th> </tr>";
for(var i=0; i<this.newsignature[index].attributes.length;i++)
{
if(this.newsignature[index].attributes[i]!=null && this.newsignature[index].values[i]!=null)
this.htmltext+="<tr align='left'> <td>" + this.newsignature[index].attributes[i] +"</td> <td> " + this.newsignature[index].values[i] + " </td> <td>  <input type='button' value='Delete' class='button' "+WebUtil.isMaster()+" onClick='IDSSignatures.oneditDelete(" + index+ "," +i +")'> </td> </tr>";
}
this.htmltext+="<tr align='left'><td> <input type='button' value='Add' class='button'  "+WebUtil.isMaster()+" onClick='IDSSignatures.editSignatureaddCondition("+ index +" )'></td></tr>";
this.htmltext+="</table>";
this.htmltext+="<div id='addcondition'> </div>";
this.htmltext+="</div>";
this.htmltext+=WebUtil.showApplyCommandBar("","IDSSignatures.toggleCommandsedit(this," + index+")", "IDSSignatures.editSignatureApply(" + index + ",0 )", WebUtil.isMaster());
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
}
this.editSignatureaddCondition=function(sigindex)
{
var count=0;
for(i=0;i<this.newsignature[sigindex].attributes.length;i++)
{
if(this.newsignature[sigindex].attributes[i]!=null)
count= count+ 1 ;
if(count==4)
{
alert("Max. Limit Reached");
return;
}
}
this.htmltext="<div class='containerheader' align='left'><h3> Add Condition </h3></div>";
this.htmltext+="<table class='datatable'>" ;
this.htmltext+="<tr align='left'> <td class='labelcell'> Attribute </td> <td> <select name='signatureone' size='1' onChange=\"IDSSignatures.getEditUIRuleone()\"> <option value='bssid'> bssid </option> <option value='dst-mac'> dst-mac </option> <option value='frame-type'> frame-type </option> <option value='payload'> payload </option> <option value='seq-num'> seq-num </option> <option value='src-mac'> src-mac </option> </select></td> <td class='labelcell'> Value </td> <td> <div id='ruleonediv'> </div></td> <td> <div id ='ruleonedivsec'> </div></td>";
this.htmltext+="<tr align='left'><td colspan='2'><input type='button'  value='Add' class='button'  "+WebUtil.isMaster()+" onClick='IDSSignatures.editSignatureaddConditionadd("+ sigindex +")'>"  + " " + " <input type='button' value='Cancel' class='button' onClick='IDSSignatures.addSignatureaddConditioncancel()'></td> </tr>";
this.htmltext+="</table> <p> ";
var vm=document.getElementById ('addcondition');
vm.innerHTML=this.htmltext;
this.getEditUIRuleone();
}
this.editSignatureaddConditionadd=function(sigindex)
{
var signature=(document.getElementsByName('signatureone')[0]).value;
if(signature!="payload")
{
for(i=0;i<this.newsignature[sigindex].attributes.length;i++)
{
if(this.newsignature[sigindex].attributes[i]!=null)
if(this.newsignature[sigindex].attributes[i]==signature)
{
alert("already added this attribute");
return;
}
}
}
var len=this.newsignature[sigindex].attributes.length;
this.newsignature[sigindex].attributes[len]=signature;
if(signature=='bssid' || signature=='dst-mac' ||signature=='src-mac')
{
var macaddress=document.getElementsByName('ruleonemac')[0].value;
this.newsignature[sigindex].values[len]=macaddress;
}
else if(signature=="frame-type")
{
var frametype=document.getElementsByName('ruleoneframe')[0].value;
this.newsignature[sigindex].values[len]=""+frametype;
if(frametype=='probe-request' || frametype=='probe-response' ||frametype=='beacon')
{
var ssid=(document.getElementsByName('ruleoneframeproblessid')[0]).value;
var ssidlength=(document.getElementsByName('ruleoneframeproblessidlength')[0]).value;
if(ssid=="" && ssidlength!="")
this.newsignature[sigindex].values[len]= this.newsignature[sigindex].values[len] +  " ssid-length " + ssidlength;
if(ssid!="" && ssidlength=="")
this.newsignature[sigindex].values[len]= this.newsignature[sigindex].values[len] + " ssid " + ssid;
if(ssid!="" && ssidlength!="")
this.newsignature[sigindex].values[len]= this.newsignature[sigindex].values[len] + " ssid " + ssid + " ssid-length " + ssidlength;
}
}
else if(signature=="payload")
{
var pattern=(document.getElementsByName('ruleonepayloadpattern')[0]).value;
var offset=(document.getElementsByName('ruleonepayloadoffset')[0]).value;
this.newsignature[sigindex].values[len]= " "+ pattern + " " + offset;
}
else if(signature=="seq-num")
{
var seqnum=(document.getElementsByName('ruleoneseq')[0]).value;
this.newsignature[sigindex].values[len]=seqnum;
}
this.editSignature(sigindex);
}
this.addSignatureaddConditioncancel=function()
{
this.htmltext="";
var vm=document.getElementById ('addcondition');
vm.innerHTML=this.htmltext;
}
this.oneditDelete=function(sigindex,ruleindex)
{
this.newsignature[sigindex].attributes[ruleindex]=null;
this.newsignature[sigindex].values[ruleindex]=null;
this.editSignature(sigindex);
}
this.editcommands=function(sigindex)
{
this.commandlistedit=new Array();
this.displaycommandlistedit=new Array();
var count=0;
var countdisplay=0;
this.displaycommandlistedit[countdisplay++]="wms ";
this.displaycommandlistedit[countdisplay++]=" &nbsp;  ids-signature \"" + this.oldsignature[sigindex].signame+"\"";
var sigmode1 = document.getElementsByName('sigmode')[0];
if(sigmode1.checked)
this.newsignature[sigindex].sigActive="Yes";
else
this.newsignature[sigindex].sigActive="No";
if(this.oldsignature[sigindex].sigActive!=this.newsignature[sigindex].sigActive)
{
if (this.oldsignature[sigindex].sigActive=="Yes")
{
this.commandlistedit[count++]="wms ids-signature \""+this.newsignature[sigindex].signame+ "\" mode disable";
this.displaycommandlistedit[countdisplay++]=" &nbsp;&nbsp; mode disable";
}
else
{
this.commandlistedit[count++]="wms ids-signature \"" + this.newsignature[sigindex].signame+ "\" mode enable";
this.displaycommandlistedit[countdisplay++]=" &nbsp;&nbsp; mode enable";
}
}
for(var i=0;i<this.oldsignature[sigindex].attributes.length;i++)
{
if(this.newsignature[sigindex].attributes[i]==null)
{
if(this.oldsignature[sigindex].attributes[i]=="payload")
{
var val=this.oldsignature[sigindex].values[i];
var offset="";
var pattern="";
if(val.indexOf('Offset')!=-1)
{
var index=val.indexOf('Offset');
var index1=val.indexOf(' ');
offset=val.substring(index+7,index1);
}
if(val.indexOf('Pattern')!=-1)
{
var index=val.indexOf('Pattern');
pattern=val.substring(index+8,val.length);
}
this.commandlistedit[count++]="wms ids-signature \"" +this.oldsignature[sigindex].signame + "\" no " + this.oldsignature[sigindex].attributes[i] + " " + pattern + " " + offset;
this.displaycommandlistedit[countdisplay++]=" &nbsp; &nbsp;	 no "+ this.oldsignature[sigindex].attributes[i] + " " + pattern + " " + offset;
}
else if(this.oldsignature[sigindex].attributes[i]=="frame-type")
{
val = this.oldsignature[sigindex].values[i];
var rule="";
var ssid="";
var length="";
if(val.indexOf(' ')!=-1)
{
var index=val.indexOf(' ');
rule=val.substring(0,index);
}
else
rule=val;
if(val.indexOf('SSID =')!=-1)
{
var index=val.indexOf('SSID =');
ssid=val.substring(index+7,val.length);
ssid="ssid " + ssid;
}
if(val.indexOf('Length =')!=-1)
{
var index=val.indexOf('Length =');
if(val.indexOf('SSID =')>0)
var index1=val.indexOf(' ',index+10);
else
var index1=val.length;
length=val.substring(index+9,index1);
length = "ssid-length " +length;
}
this.commandlistedit[count++]="wms ids-signature \"" +this.oldsignature[sigindex].signame + "\" no " + this.oldsignature[sigindex].attributes[i] + " " + rule + " " + ssid + " " + length;
this.displaycommandlistedit[countdisplay++]=" &nbsp; &nbsp;	 no "+ this.oldsignature[sigindex].attributes[i] + " "+rule + " "  + ssid + " " + length;
}
else
{
this.commandlistedit[count++]="wms ids-signature \"" +this.oldsignature[sigindex].signame + "\" no " + this.oldsignature[sigindex].attributes[i] + " " + this.oldsignature[sigindex].values[i];
this.displaycommandlistedit[countdisplay++]=" &nbsp; &nbsp;	 no "+ this.oldsignature[sigindex].attributes[i] + " " + this.oldsignature[sigindex].values[i];
}
}
}
for(var i=this.oldsignature[sigindex].attributes.length; i<this.newsignature[sigindex].attributes.length;i++)
{
if(this.newsignature[sigindex].attributes[i]!=null)
{
this.commandlistedit[count++]="wms ids-signature \"" + this.newsignature[sigindex].signame + "\" " +  this.newsignature[sigindex].attributes[i] + " " + this.newsignature[sigindex].values[i];
this.displaycommandlistedit[countdisplay++]=" &nbsp; &nbsp;	" + this.newsignature[sigindex].attributes[i] + " " + this.newsignature[sigindex].values[i];
}
}
this.displaycommandlistedit[countdisplay++]="&nbsp;!";
this.displaycommandlistedit[countdisplay++]="!";
}
this.editSignatureApply=function(sigindex,okapplyflag)
{
this.editcommands(sigindex);
for (var n = 0; n < this.commandlistedit.length; n++)
{
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?"+this.commandlistedit[n]);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
var clrs = "red";
this.getResult("Error changing configuration :" + WebUtil.isError (dataNode),clrs);
return;
}
}
if(okapplyflag==1)
{
var res = "Operation Performed Successfully";
var clr = "blue";
this.getResult(res,clr);
}
else
{
this.getConfigHTML();
}
}
this.toggleCommandsedit=function(srcElt,sigindex)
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
this.editcommands(sigindex);
for (n=0;n<this.displaycommandlistedit.length;n++)
{
fillcommand+=this.displaycommandlistedit[n]+"<br>";
}
var vm=document.getElementById ('commands');
vm.innerHTML=fillcommand;
elt.style.display = 'block';
srcElt.innerHTML = 'Hide Commands';
this.finalcount=0;
}
}
this.addSignature = function(modeflag)
{
if(modeflag=="false")
this.sigmode="";
this.htmltext = "<DIV id=titlenbuttons>";
this.htmltext+="<h2 class='sectiontitle' align='left'><em> Intrusion Prevention ></em>Add IDS Signature</h2>";
this.htmltext += "<DIV id=toppagebuttons><INPUT class=button onclick=\"IDSSignatures.getConfigHTML()\" type=button value=\"&laquo; Back\"></DIV></DIV>";
this.htmltext+="<div class='genericcontainer'>";
this.htmltext+="<table class='datatable'>" ;
this.htmltext+="<tr align='left'> <td class='labelcell'> Signature Name </td> <td> <input type='text' size='15' maxlength=128 name='signame'  "+WebUtil.isMaster()+" value=" + this.signame + " > </td> </tr>";
this.htmltext+="<tr align='left'> <td class='labelcell'> Signature Mode </td> <td> <input type='checkbox'  "+WebUtil.isMaster()+" class='radiocheckbox' size='15' name='sigmode' " + this.sigmode + "> </td> </tr>";
this.htmltext+="</table>";
this.htmltext+="<div class='containerheader' align='left'><h3> Signature Rules </h3></div>";
this.htmltext+="<table class='datatable'>" ;
this.htmltext+="<tr> <th> Attribute </th> <th> Value </th> <th> Action </th> </tr>";
for(i=0; i<this.signature.length;i++)
{
if(this.signature[i]!=null)
this.htmltext+="<tr align='left'> <td>" +  this.signature[i].attribute + " </td> <td>" + this.signature[i].value + " </td>  <td> <input type='button' value='Delete'  "+WebUtil.isMaster()+" class='button' onClick='IDSSignatures.onDeleteCondition(" + i +")'> </td></tr>";
}
this.htmltext+="<tr align='left'><td> <input type='button' value='Add' class='button' onClick='IDSSignatures.addSignatureaddCondition()'></td></tr>";
this.htmltext+="</table>";
this.htmltext+="<div id='addcondition'> </div></div>";
this.htmltext+=WebUtil.showApplyCommandBar("","IDSSignatures.toggleCommandsadd(this)","IDSSignatures.addSignatureApply(0)", WebUtil.isMaster());
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
}
this.onDeleteCondition=function(index)
{
var mode= (document.getElementsByName('sigmode')[0]);
if(mode.checked==true)
this.sigmode="checked";
else
this.sigmode="";
this.signature[index]=null;
this.addSignature(true);
}
this.addSignatureaddCondition=function()
{
this.signame= (document.getElementsByName('signame')[0]).value;
if(this.signame=="")
{
alert("Enter the Signature Name");
return;
}
var mode= (document.getElementsByName('sigmode')[0]);
if(mode.checked==true)
this.sigmode="checked";
else
this.sigmode="";
var count=0;
for(i=0;i<this.signature.length;i++)
{
if(this.signature[i]!=null)
count= count+ 1 ;
if(count==4)
{
alert("Max. Limit Reached");
return;
}
}
this.htmltext="<div class='containerheader' align='left'><h3> Add Condition </h3></div>";
this.htmltext+="<table class='datatable'>" ;
this.htmltext+="<tr align='left'> <td class='labelcell'> Attribute </td> <td> <select name='signatureone' size='1' onChange=\"IDSSignatures.getEditUIRuleone()\"> <option value='bssid'> bssid </option> <option value='dst-mac'> dst-mac </option> <option value='frame-type'> frame-type </option> <option value='payload'> payload </option> <option value='seq-num'> seq-num </option> <option value='src-mac'> src-mac </option> </select></td> <td class='labelcell'> Value </td> <td> <div id='ruleonediv'> </div></td> <td> <div id ='ruleonedivsec'> </div></td>";
this.htmltext+="<tr align='right'><td colspan='4'><input type='button'  value='Done' class='button'  "+WebUtil.isMaster()+" onClick='IDSSignatures.addSignatureaddConditionadd()'>"  + " " + " <input type='button' value='Cancel' class='button' onClick='IDSSignatures.addSignatureaddConditioncancel()'></td> </tr>";
this.htmltext+="</table> <p> ";
var vm=document.getElementById ('addcondition');
vm.innerHTML=this.htmltext;
this.getEditUIRuleone();
}
this.getEditUIRuleone=function()
{
var signature=document.getElementsByName('signatureone')[0].value;
if(signature=='bssid' || signature=='dst-mac' ||signature=='src-mac')
{
this.htmltext="<input type='text' size='20' name='ruleonemac'>";
}
else if(signature=='frame-type')
{
this.htmltext="<select name='ruleoneframe' size='1' onchange='IDSSignatures.getEditUIRuleframetypeone()'> <option value='assoc'>assoc </option> <option value='auth'>auth </option> <option value='control'>control </option> <option value='data'>data </option> <option value='deauth'>deauth </option> <option value='disassoc'>disassoc </option> <option value='mgmt'>mgmt </option> <option value='probe-request'>probe-request </option> <option value='probe-response'>probe-response </option> <option value='beacon'>beacon </option> </select>";
}
else if(signature=="payload")
{
this.htmltext="Pattern <input type='text' size='20' maxlength=128 name='ruleonepayloadpattern'> &nbsp; Offset <input type='text' size='20' maxlength=128 name='ruleonepayloadoffset'>";
}
else if(signature=="seq-num")
{
this.htmltext="<input type='text' maxlength=128 size='20' name='ruleoneseq'>";
}
var vm=document.getElementById ('ruleonediv');
vm.innerHTML=this.htmltext;
this.htmltext="";
var vm=document.getElementById ('ruleonedivsec');
vm.innerHTML=this.htmltext;
}
this.getEditUIRuleframetypeone=function()
{
var frametype=document.getElementsByName('ruleoneframe')[0].value;
if(frametype=='probe-request' || frametype=='probe-response' || frametype=='beacon')
this.htmltext="ssid <input type='text' size='20' name='ruleoneframeproblessid'> &nbsp; ssid-length <input type='text' size='10' name='ruleoneframeproblessidlength'>";
else
this.htmltext="";
var vm=document.getElementById ('ruleonedivsec');
vm.innerHTML=this.htmltext;
}
this.addSignatureaddConditionadd=function()
{
var signature=(document.getElementsByName('signatureone')[0]).value;
if(signature!="payload")
{
for(i=0;i<this.signature.length;i++)
{
if(this.signature[i]!=null)
if(this.signature[i].attribute==signature)
{
alert("already added this attribute");
return;
}
}
}
var len=this.signature.length;
this.signature[len]=new Object();
this.signature[len].attribute=signature;
if(signature=='bssid' || signature=='dst-mac' ||signature=='src-mac')
{
var macaddress=document.getElementsByName('ruleonemac')[0].value;
this.signature[len].value=macaddress;
}
else if(signature=="frame-type")
{
var frametype=document.getElementsByName('ruleoneframe')[0].value;
if(frametype=='probe-request' || frametype=='probe-response' ||frametype=='beacon')
{
var ssid=(document.getElementsByName('ruleoneframeproblessid')[0]).value;
var ssidlength=(document.getElementsByName('ruleoneframeproblessidlength')[0]).value;
this.signature[len].ssid=ssid;
this.signature[len].ssidlength=ssidlength;
}
this.signature[len].value=frametype;
}
else if(signature=="payload")
{
var pattern=(document.getElementsByName('ruleonepayloadpattern')[0]).value;
var offset=(document.getElementsByName('ruleonepayloadoffset')[0]).value;
this.signature[i].offset=offset;
this.signature[i].value=pattern;
}
else if(signature=="seq-num")
{
var seqnum=(document.getElementsByName('ruleoneseq')[0]).value;
this.signature[i].value=seqnum;
}
this.addSignature(true);
}
this.addSignatureaddConditioncancel=function()
{
this.htmltext="";
var vm=document.getElementById ('addcondition');
vm.innerHTML=this.htmltext;
}
this.getDetail = function()
{
return this.getEditUI(true);
}
this.toggleCommandsadd=function(srcElt)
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
this.addcommands();
for (n=0;n<this.displaycommandlistadd.length;n++)
{
fillcommand+=this.displaycommandlistadd[n]+"<br>";
}
var vm=document.getElementById ('commands');
vm.innerHTML=fillcommand;
elt.style.display = 'block';
srcElt.innerHTML = 'Hide Commands';
this.finalcount=0;
}
}
this.addSignatureApply=function(okapplyflag)
{
this.addcommands();
for (var n = 0; n < this.commandlistadd.length; n++)
{
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?"+this.commandlistadd[n]);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
var clrs = "red";
this.getResult("Error changing configuration :" + WebUtil.isError (dataNode),clrs);
return;
}
}
if(okapplyflag==1)
{
var res = "Operation Performed Successfully";
var clr = "blue";
this.getResult(res,clr);
}
else
this.getConfigHTML();
}
this.addcommands=function()
{
this.commandlistadd=new Array();
this.displaycommandlistadd=new Array();
var count=0;
var countdisplay=0;
this.signame= (document.getElementsByName('signame')[0]).value;
if(this.signame=="")
{
alert("Enter the Signature Name");
return;
}
this.commandlistadd[count++]="wms ids-signature \"" + this.signame+"\"";
this.displaycommandlistadd[countdisplay++]="wms";
this.displaycommandlistadd[countdisplay++]="&nbsp;&nbsp; ids-signature \"" + this.signame+"\"";
var sigmode1 = document.getElementsByName('sigmode')[0];
if(sigmode1.checked)
var sigActive="enable";
else
var sigActive="disable";
if(sigActive=="enable")
{
this.commandlistadd[count++]="wms ids-signature \""+this.signame+ "\" mode enable";
this.displaycommandlistadd[countdisplay++]=" &nbsp;&nbsp; mode enable";
}
for(var i=0;i<this.signature.length;i++)
{
if(this.signature[i]!=null)
{
if(this.signature[i].attribute=="bssid")
{
this.commandlistadd[count++]="wms ids-signature \"" +  this.signame + "\" bssid " + this.signature[i].value;
this.displaycommandlistadd[countdisplay++]="&nbsp; &nbsp;&nbsp;&nbsp;bssid " + this.signature[i].value;
}
if(this.signature[i].attribute=="dst-mac")
{
this.commandlistadd[count++]="wms ids-signature \"" +  this.signame + "\" dst-mac " + this.signature[i].value;
this.displaycommandlistadd[countdisplay++]="&nbsp; &nbsp;&nbsp; &nbsp;dst-mac " + this.signature[i].value;
}
if(this.signature[i].attribute=="frame-type")
{
if(this.signature[i].value=='probe-request' || this.signature[i].value=='probe-response' || this.signature[i].value=='beacon' )
{
this.commandlistadd[count++]="wms ids-signature \"" +  this.signame + "\" frame-type " + this.signature[i].value + " ssid "+ this.signature[i].ssid + " ssid-length " + this.signature[i].ssidlength;
this.displaycommandlistadd[countdisplay++]="&nbsp; &nbsp;&nbsp;&nbsp;frame-type " + this.signature[i].value + " ssid " + this.signature[i].ssid + " ssid-length " + this.signature[i].ssidlength;  ;
}
else
{
this.commandlistadd[count++]="wms ids-signature \"" +  this.signame + "\" frame-type " + this.signature[i].value;
this.displaycommandlistadd[countdisplay++]="&nbsp; &nbsp;&nbsp;&nbsp;frame-type " + this.signature[i].value;
}
}
if(this.signature[i].attribute=="payload")
{
this.commandlistadd[count++]="wms ids-signature \"" +  this.signame + "\" payload " + this.signature[i].value + " " + this.signature[i].offset;
this.displaycommandlistadd[countdisplay++]="&nbsp; &nbsp;&nbsp;&nbsp;payload " + this.signature[i].value + " " + this.signature[i].offset;
}
if(this.signature[i].attribute=="seq-num")
{
this.commandlistadd[count++]="wms ids-signature \"" +  this.signame + "\" seq-num " + this.signature[i].value;
this.displaycommandlistadd[countdisplay++]="&nbsp; &nbsp;&nbsp;&nbsp;seq-num " + this.signature[i].value;
}
if(this.signature[i].attribute=="src-mac")
{
this.commandlistadd[count++]="wms ids-signature \"" +  this.signame + "\" src-mac " + this.signature[i].value;
this.displaycommandlistadd[countdisplay++]="&nbsp; &nbsp;&nbsp;&nbsp;src-mac " + this.signature[i].value;
}
}
}
this.displaycommandlistadd[countdisplay++]="&nbsp;!";
this.displaycommandlistadd[countdisplay++]="!";
}
this.commands=function()
{
this.commandlist=new Array();
var count=0;
var siganalysis=document.getElementsByName('signalysis')[0];
if(siganalysis.checked==true)
this.newObj.siganalysis='enable'
else
this.newObj.siganalysis='disable';
if(this.oldObj.siganalysis!=this.newObj.siganalysis)
{
if (this.oldObj.siganalysis=="enable")
{
this.commandlist[count++]="wms ids-policy sequence-check disable";
}
else
{
this.commandlist[count++]="wms ids-policy sequence-check enable";
}
}
}
this.commands=function()
{
this.commandlist=new Array();
var count=0;
siganalysis=document.getElementsByName('signalysis')[0];
if(siganalysis.checked==true)
this.newObj.siganalysis='enable';
else
this.newObj.siganalysis='disable';
if (this.newObj.siganalysis != this.oldObj.siganalysis)
{
if (this.oldObj.siganalysis=="enable")
{
this.commandlist[count++]="wms ids-policy signature-check disable";
}
else
{
this.commandlist[count++]="wms ids-policy signature-check enable";
}
}
this.newObj.sigquiettime=(document.getElementsByName('sigquiettime')[0]).value;
if(this.newObj.sigquiettime!=this.oldObj.sigquiettime)
{
this.commandlist[count++]="wms ids-policy signature-quiet-time " + this.newObj.sigquiettime;
}
}
this.SignatureApply=function()
{
this.commands();
for (var n = 0; n < this.commandlist.length; n++)
{
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?"+this.commandlist[n]);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
var clrs = "red";
this.getResult("Error changing configuration :" + WebUtil.isError (dataNode),clrs);
return;
}
}
var res = "Operation Performed Successfully";
var clr = "blue";
this.getResult(res,clr);
this.getConfigHTML("<font color='blue'>"+res+"</font>");
}
this.toggleCommands=function(srcElt)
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
this.commands();
for (n=0;n<this.commandlist.length;n++)
{
fillcommand+=this.commandlist[n]+"<br>";
}
var vm=document.getElementById ('commands');
vm.innerHTML=fillcommand;
elt.style.display = 'block';
srcElt.innerHTML = 'Hide Commands';
this.finalcount=0;
}
}
this.getResult = function(res,clr)
{
var tableHTML = "";
tableHTML += "<font color='"+clr+"'>"+res+"</font>";
var result = document.getElementById('result');
result.innerHTML = tableHTML;
}
}
IDSSignatures = new IDSSignatures();
}
