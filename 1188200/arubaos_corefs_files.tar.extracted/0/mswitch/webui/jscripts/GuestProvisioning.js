function GuestProvisioning()
{
var tabTitle=["Guest Fields","Page Design","Email"];
var tabContents=new Array();
var superHeader=["","","Display In",""];
var superCols=[1,1,2,1];
var header=["Internal Name","Label in UI"," Details "," Listing ",""];
var format=["text","text_edit","checkbox","checkbox"];
var rowFields=["type","internalname","label","detail","column"];
var lens=[120,120,60,60,15];
var newEmailData={};
var oldEmailData={};
var newPageData={};
var oldPageData={};
var newFieldsData=new Array();
var oldFieldsData=new Array();
dataGrid.labelOnChange=function(rowId)
{
var table=document.getElementById(dataGrid.getTableId());
var rows=table.getElementsByTagName("tr");
var row=rows[rowId];
var tds=row.getElementsByTagName("td");
var td1=tds[1];
var label=td1.firstChild.value;
newFieldsData[rowId].label=label;
}
dataGrid.clickCheckBox=function(rowId, colId)
{
var table=document.getElementById(dataGrid.getTableId());
var rows=table.getElementsByTagName("tr");
var row=rows[rowId];
var tds=row.getElementsByTagName("td");
var td2=tds[2];
var td3=tds[3];
if(colId==2)
{
if(td2.firstChild.checked==false)
{
if(td3.firstChild!=null && td3.firstChild.tagName=="INPUT")
{
td3.firstChild.checked=false;
td3.firstChild.disabled=true;
td3.firstChild.style.visibility="hidden";
}
}
else
{
if(td3.firstChild!=null && td3.firstChild.tagName=="INPUT")
{
td3.firstChild.disabled=false;
td3.firstChild.style.visibility="visible";
}
}
}
var detail=parseInt(newFieldsData[rowId].detail,16);
if(td2.firstChild.checked==false)
{
var detailHex=detail & 0x101
newFieldsData[rowId].detail="0x"+detailHex.toString(16);
}
else
{
var detailHex=detail |0x010;
newFieldsData[rowId].detail="0x"+detailHex.toString(16);
}
if(td3.firstChild==null)
return;
var col=parseInt(newFieldsData[rowId].column,16);
if(td3.firstChild.checked==false)
{
var colHex=col & 0x101;
newFieldsData[rowId].column="0x"+colHex.toString(16);
}
else
{
var colHex=col | 0x010;
newFieldsData[rowId].column="0x"+colHex.toString(16);
}
}
this.cloneEmailData=function(a,b)
{
a.gSubject=b.gSubject;
a.gFrom=b.gFrom;
a.gBody=b.gBody;
a.gSend=b.gSend;
a.sSubject=b.sSubject;
a.sFrom=b.sFrom;
a.sBody=b.sBody;
a.sSend=b.sSend;
}
this.cloneFieldData=function(a,b)
{
for(var i=0;i<b.length;i++)
{
var f={};
f.type=b[i].type;
f.internalname=b[i].internalname;
f.label=b[i].label;
f.detail=b[i].detail;
f.column=b[i].column;
a[i]=f;
}
}
this.clonePageData=function(a,b)
{
a.banner=b.banner;
a.text=b.text;
a.tColor=b.tColor;
a.bgColor=b.bgColor;
}
this.cloneAll=function()
{
this.cloneEmailData(oldEmailData,newEmailData);
this.cloneFieldData(oldFieldsData,newFieldsData);
this.clonePageData(oldPageData,newPageData);
}
this.init=function ()
{
var staticDom=WebUtil.execXml("/screens/wmsi/gc_static_cfg.xml");
var panels=staticDom.getElementsByTagName("panels")[0];
var panelArray=panels.getElementsByTagName("panel");
var staticUI=new Object();
var panelIds=new Array();
var customUI=new Object();
for(var i=0;i<panelArray.length;i++)
{
var panel=panelArray[i];
var ids=panel.getElementsByTagName("id")[0];
var id=ids.firstChild.nodeValue;
panelIds[i]=id;
var fieldIdArray=panel.getElementsByTagName("field_id")
var fields=new Array()
for(var j=0;j<fieldIdArray.length;j++)
{
fields[j]=fieldIdArray[j].firstChild.nodeValue;
}
staticUI[id]=fields;
}
var dom =WebUtil.execXml("/screens/cmnutil/gc_config.xml");
var childNodes=WebUtil.getChildNodes(WebUtil.getChildNodes(dom)[0]);
for (var i=0;i<childNodes.length;i++ )
{
if (childNodes[i].nodeName.toLowerCase() == "pagedesign")
{
var pgDesignChildren=WebUtil.getChildNodes(childNodes[i]);
for(var j=0;j<pgDesignChildren.length;j++)
{
var pgDesignChild=pgDesignChildren[j];
if (pgDesignChild.nodeName.toLowerCase() == "banner")
{
if(pgDesignChild.firstChild!=null)
newPageData.banner =pgDesignChild.firstChild.nodeValue;
else
newPageData.banner="";
}
else if (pgDesignChild.nodeName.toLowerCase() == "text")
{
if(pgDesignChild.firstChild!=null)
newPageData.text=(pgDesignChild.firstChild.nodeValue);
else
newPageData.text="";
}
else if (pgDesignChild.nodeName.toLowerCase() == "textcolor")
{
if(pgDesignChild.firstChild!=null)
newPageData.tColor=pgDesignChild.firstChild.nodeValue;
else
newPageData.tColor="000000";
}
else if (pgDesignChild.nodeName.toLowerCase() == "bgcolor")
{
if(pgDesignChild.firstChild!=null)
newPageData.bgColor=pgDesignChild.firstChild.nodeValue;
else
newPageData.bgColor="FFFFFF";
}
}
}
if (childNodes[i].nodeName.toLowerCase() == "guestconnectemailtemplate")
{
var emailChild=WebUtil.getChildNodes(childNodes[i]);
for(var j=0;j<emailChild.length;j++)
{
if(emailChild[j].nodeName.toLowerCase()=="guest")
{
var gEmailChildren=WebUtil.getChildNodes(emailChild[j]);
for (var k=0;k<gEmailChildren.length; k++)
{
var gEmailChild=gEmailChildren[k];
if (gEmailChild.nodeName.toLowerCase() == "subject")
{
if(gEmailChild.firstChild!=null)
newEmailData.gSubject =( gEmailChild.firstChild.nodeValue);
else
newEmailData.gSubject="";
}
else if (gEmailChild.nodeName.toLowerCase() == "from")
{
if(gEmailChild.firstChild!=null)
newEmailData.gFrom=(gEmailChild.firstChild.nodeValue);
else
ewEmailData.gFrom="";
}
else if (gEmailChild.nodeName.toLowerCase() == "body")
{
if(gEmailChild.firstChild!=null)
newEmailData.gBody=(gEmailChild.firstChild.nodeValue);
else
newEmailData.gBody="";
}
}
}
if(emailChild[j].nodeName.toLowerCase()=="sponsor")
{
var sEmailChildren=WebUtil.getChildNodes(emailChild[j]);
for (var k = 0; k<sEmailChildren.length;k++)
{
var sEmailChild=sEmailChildren[k];
if (sEmailChild.nodeName.toLowerCase() == "subject")
{
if(sEmailChild.firstChild!=null)
newEmailData.sSubject = (sEmailChild.firstChild.nodeValue);
else
newEmailData.sSubject="";
}
else if (sEmailChild.nodeName.toLowerCase() == "from")
{
if(sEmailChild.firstChild!=null)
newEmailData.sFrom=(sEmailChild.firstChild.nodeValue);
else
newEmailData.sFrom="";
}
else if (sEmailChild.nodeName.toLowerCase() == "body")
{
if(sEmailChild.firstChild!=null)
newEmailData.sBody=(sEmailChild.firstChild.nodeValue);
else
newEmailData.sBody="";
}
}
}
}
}
if (childNodes[i].nodeName.toLowerCase() == "fields")
{
var guestField=childNodes[i].getElementsByTagName("guestFields")[0];
var fields=guestField.getElementsByTagName("field");
for(var ii=0;ii<fields.length;ii++)
{
var fieldData={};
fieldData.internalname=fields[ii].getElementsByTagName("id")[0].firstChild.nodeValue;
if(fields[ii].getElementsByTagName("label")[0].firstChild!=null)
fieldData.label=(fields[ii].getElementsByTagName("label")[0].firstChild.nodeValue);
else
fieldData.label="";
fieldData.detail=fields[ii].getElementsByTagName("detail")[0].firstChild.nodeValue;
fieldData.column=fields[ii].getElementsByTagName("col")[0].firstChild.nodeValue;
fieldData.type="data";
customUI[fieldData.internalname]=fieldData;
}
var panelField=childNodes[i].getElementsByTagName("panels")[0];
var panels=panelField.getElementsByTagName("panel");
for(var ii=0;ii<panels.length;ii++)
{
var fieldData={};
fieldData.internalname=panels[ii].getElementsByTagName("id")[0].firstChild.nodeValue;
if(panels[ii].getElementsByTagName("label")[0].firstChild!=null)
fieldData.label=(panels[ii].getElementsByTagName("label")[0].firstChild.nodeValue);
else
fieldData.label="";
fieldData.detail=panels[ii].getElementsByTagName("detail")[0].firstChild.nodeValue;
fieldData.column=panels[ii].getElementsByTagName("col")[0].firstChild.nodeValue;
fieldData.type="title";
customUI[fieldData.internalname]=fieldData;
}
var fieldnum=0;
for(var jj=0;jj<panelIds.length;jj++)
{
var panelId=panelIds[jj];
var row=customUI[panelId];
newFieldsData[fieldnum]=row;
fieldnum++;
var panelfields=staticUI[panelIds[jj]]
for(var kk=0;kk<panelfields.length;kk++)
{
var fieldId=panelfields[kk];
newFieldsData[fieldnum]=customUI[fieldId];
fieldnum++;
}
}
}
}
newEmailData.gSend="0";
newEmailData.sSend="0";
var xDoc1 =WebUtil.execXml("/screens/cmnutil/getRunningConfig.xml"+"?8344");
var elements=xDoc1.getElementsByTagName("cmd");
for(var i=0;i<elements.length;i++)
{
if(elements[i].firstChild==null)
continue;
if(elements[i].firstChild.nodeValue==null)
continue;
if(elements[i].firstChild.nodeValue=="local-userdb send-to-sponsor")
{
newEmailData.sSend="1";
}
if(elements[i].firstChild.nodeValue=="local-userdb send-to-guest")
{
newEmailData.gSend="1";
}
}
}
this.apply=function()
{
var tabId=tabView.getActiveTab();
var form=document.getElementById("form"+tabId);
form.preview.value="0";
guestProv.sendToSever();
}
this.preview=function()
{
var tabId=tabView.getActiveTab();
var form=document.getElementById("form"+tabId);
form.preview.value="1";
guestProv.sendToSever();
}
this.checkEmail=function(email)
{
var regExp=/@[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+){1,5}$/;
var Message = "";
if(!email.match(regExp))
Message="Not a valid email address.";
return Message
}
this.sendToSever=function()
{
var tabId=tabView.getActiveTab();
var infoDiv=document.getElementById("info"+tabId);
infoDiv.innerHTML="";
var form=document.getElementById("form"+tabId);
var errMsg="";
var errDiv=document.getElementById("err"+tabId);
errDiv.innerHTML="";
if(tabId==0)
{
var gfStr="<guestFields>";
var pStr="<panels>";
for(var i=0;i<newFieldsData.length;i++)
{
if(newFieldsData[i].label.length>20)
errMsg+="The length of label for "+newFieldsData[i].internalname+ " is longer than 20 characters.";
if(errMsg!="")
{
errDiv.innerHTML="Error: "+errMsg;
return;
}
if(newFieldsData[i].type=="data")
{
gfStr+="<field><id>"+newFieldsData[i].internalname+"</id>"+"<label>"+JsspCore.sgmlEntityEncode(newFieldsData[i].label)+"</label>";
gfStr+="<detail>"+newFieldsData[i].detail+"</detail>"+"<col>"+newFieldsData[i].column+"</col></field>";
}
else
{
pStr+="<panel><id>"+newFieldsData[i].internalname+"</id>"+"<label>"+JsspCore.sgmlEntityEncode(newFieldsData[i].label)+"</label>";
pStr+="<detail>"+newFieldsData[i].detail+"</detail>"+"<col>"+newFieldsData[i].column+"</col></panel>";
}
}
form.xmlstr.value="<fields>"+gfStr+"</guestFields>"+pStr+"</panels></fields>";
}
else if(tabId==1)
{
newPageData.text=JsspCore.sgmlEntityEncode(document.getElementById("pgText").value);
var regExp=new RegExp("[0-9a-fA-F][0-9a-fA-F][0-9a-fA-F][0-9a-fA-F][0-9a-fA-F][0-9a-fA-F]");
newPageData.tColor=document.getElementById("txtColorValue").value;
newPageData.bgColor=document.getElementById("bgColorValue").value;
if(!newPageData.tColor.match(regExp) ||newPageData.tColor.length!=6)
{
errMsg+="text color should be a 6 hex digit.\n";
}
if(!newPageData.bgColor.match(regExp)||newPageData.bgColor.length!=6)
{
errMsg+="background color should  be a 6 hex digit.\n";
}
if(errMsg!="")
{
errDiv.innerHTML="Error: "+errMsg;
return;
}
else
{
var xmlstr;
if(form.preview.value=="1")
{
xmlstr="<pagedesign><banner>/upload/guestconnect/banner_preview.gif</banner><text>"+newPageData.text+"</text><textcolor>";
}
else
{
xmlstr="<pagedesign><banner>/upload/guestconnect/banner.gif</banner><text>"+newPageData.text+"</text><textcolor>";
}
xmlstr+=newPageData.tColor+"</textcolor><bgcolor>"+newPageData.bgColor+"</bgcolor></pagedesign>";
form.xmlstr.value=xmlstr;
}
}
else if(tabId==2)
{
var email1Str=document.getElementById("emailBody1").value;
if(email1Str.length>1000)
{
alert("The email body for Guest Message should be less than 1k.");
return;
}
var email2Str=document.getElementById("emailBody2").value;
if(email2Str.length>1000)
{
alert("The email body for Sponsor Message should be less than 1k.");
return;
}
newEmailData.gSubject=JsspCore.sgmlEntityEncode(document.getElementById("emailSub1").value);
newEmailData.gFrom=JsspCore.sgmlEntityEncode(document.getElementById("emailFrom1").value);
if(guestProv.checkEmail(newEmailData.gFrom)!="")
{
errMsg="not a valid email address for guest message.\n";
}
newEmailData.gBody=JsspCore.sgmlEntityEncode(document.getElementById("emailBody1").value);
if(document.getElementById("emailSend1").checked==true)
newEmailData.gSend="1";
else
newEmailData.gSend="0";
newEmailData.sSubject=JsspCore.sgmlEntityEncode(document.getElementById("emailSub2").value);
newEmailData.sFrom=JsspCore.sgmlEntityEncode(document.getElementById("emailFrom2").value);
if(guestProv.checkEmail(newEmailData.sFrom)!="")
{
errMsg="not a valid email address for sponsor message.\n";
}
newEmailData.sBody=JsspCore.sgmlEntityEncode(document.getElementById("emailBody2").value);
if(document.getElementById("emailSend2").checked==true)
newEmailData.sSend="1";
else
newEmailData.sSend="0";
if(errMsg!="")
{
errDiv.innerHTML="Error: "+errMsg;
return;
}
var cmd;
if(newEmailData.gSend=="1")
cmd="local-userdb send-to-guest";
else
cmd="no local-userdb send-to-guest";
var xDocss = WebUtil.execXml ("/screens/cmnutil/execCommandReturnResult.xml?"+cmd);
if(newEmailData.sSend=="1")
cmd="local-userdb send-to-sponsor";
else
cmd="no local-userdb send-to-sponsor";
xDocss = WebUtil.execXml ("/screens/cmnutil/execCommandReturnResult.xml?"+cmd);
var xmlstr="<GuestConnectEmailTemplate><sponsor><from>"+newEmailData.sFrom;
xmlstr+="</from><subject>"+newEmailData.sSubject+"</subject><body>"+newEmailData.sBody+"</body></sponsor>";
xmlstr+="<guest><from>"+newEmailData.gFrom+"</from><subject>"+newEmailData.gSubject+"</subject><body>";
xmlstr+=newEmailData.gBody+"</body></guest></GuestConnectEmailTemplate>";
form.xmlstr.value=xmlstr;
}
form.submit();
}
this.cancel=function()
{
var tabId=tabView.getActiveTab();
var errDiv=document.getElementById("err"+tabId);
errDiv.innerHTML="";
if(tabId==0)
{
dataGrid.setData("gfTable","Field",header,lens,format,rowFields,oldFieldsData,superHeader,superCols);
var tDiv=document.getElementById("field");
tDiv.innerHTML=dataGrid.getHtml();
}
else if(tabId==1)
{
document.getElementById("pgText").value=oldPageData.text;
document.getElementById("logoImgId").src=oldPageData.banner;
document.getElementById("txtColorValue").value=oldPageData.tColor;
document.getElementById("bgColorValue").value=oldPageData.bgColor;
var cb1=document.getElementById("textColor");
var color="#"+oldPageData.tColor;
cb1.style.backgroundColor=color;
var cb2=document.getElementById("bgColor");
color="#"+oldPageData.bgColor;
cb2.style.backgroundColor=color;
}
else if(tabId==2)
{
document.getElementById("emailSub1").value=oldEmailData.gSubject;
document.getElementById("emailFrom1").value=oldEmailData.gFrom;
document.getElementById("emailBody1").value=oldEmailData.gBody;
var gSend=document.getElementById("emailSend1");
if(oldEmailData.gSend=="1")
gSend.checked=true;
else
gSend.checked=false;
document.getElementById("emailSub2").value=oldEmailData.sSubject;
document.getElementById("emailFrom2").value=oldEmailData.sFrom;
document.getElementById("emailBody2").value=oldEmailData.sBody;
var sSend=document.getElementById("emailSend2");
if(oldEmailData.sSend=="1")
sSend.checked=true;
else
sSend.checked=false;
}
}
this.showHelp=function()
{
var helpLinkDiv;
var helpDiv;
{
helpLinkDiv=document.getElementById("fieldHelp");
helpDiv=document.getElementById("fieldHelpDetail");
helpLinkDiv.style.visibility="hidden";
helpDiv.style.display="";
helpDiv.style.visibility="visible";
}
{
helpLinkDiv=document.getElementById("pageHelp");
helpDiv=document.getElementById("pageHelpDetail");
helpLinkDiv.style.visibility="hidden";
helpDiv.style.display="";
helpDiv.style.visibility="visible";
}
{
helpLinkDiv=document.getElementById("emailHelp");
helpDiv=document.getElementById("emailHelpDetail");
var emailDiv=document.getElementById("email2");
emailDiv.style.display="none";
helpLinkDiv.style.visibility="hidden";
helpDiv.style.display="";
helpDiv.style.visibility="visible";
}
}
this.hideHelp=function()
{
var helpLinkDiv;
var helpDiv;
{
helpLinkDiv=document.getElementById("fieldHelp");
helpDiv=document.getElementById("fieldHelpDetail");
helpLinkDiv.style.visibility="visible";
helpDiv.style.display="none";
}
{
helpLinkDiv=document.getElementById("pageHelp");
helpDiv=document.getElementById("pageHelpDetail");
helpLinkDiv.style.visibility="visible";
helpDiv.style.display="none";
}
{
helpLinkDiv=document.getElementById("emailHelp");
helpDiv=document.getElementById("emailHelpDetail");
var emailDiv=document.getElementById("email2");
emailDiv.style.display="";
helpLinkDiv.style.visibility="visible";
helpDiv.style.display="none";
}
}
this.callback=function(response)
{
var tabId=tabView.getActiveTab();
var form=document.getElementById("form"+tabId);
if(form.preview.value!="1")
{
var infoDiv=document.getElementById("info"+tabId);
infoDiv.innerHTML=response;
var img=document.getElementById("logoImgId");
img.style.visibility = 'visible';
if(response!="Configuration applied successfully")
{
return;
}
else
{
if(tabId==0)
this.cloneFieldData(oldFieldsData,newFieldsData);
else if(tabId==1)
{
this.clonePageData(oldPageData,newPageData);
img.src=oldPageData.banner+"?"+(new Date()).getTime();
}
else if(tabId==2)
this.cloneEmailData(oldEmailData,newEmailData);
}
}
else
{
var host="https://"+document.location.host+"/screens/switch/gpp.html?mode=preview";
window.open(host,'Preview');
}
}
this.displayPage=function()
{
guestProv.init();
guestProv.cloneAll();
ArciNavList.setActive("Guest Provisioning");
ArciHelper.setTitle("Guest Provisioning");
var tableHTML = "";
tableHTML += WebUtil.headerWithHelp("<h2 class='sectiontitle' align='left'><em> Management > </em> Guest Provisioning</h2>", "help_basic.html#GuestProvsioning");
tableHTML +="<div id='content-wrapper'>";
var actionDiv="<div class='actionDiv'><div class='applyResetDiv'><input class='button' type='button' onclick='guestProv.apply()' value='Apply' "+"style='margin:0px 3px 0px 0px'; "+"/><input class='button' type='button' onclick='guestProv.cancel()' value='Reset'/></div></div>";
var helpHeader="<div><div class='helpTitle'>Help</div><div class='helpClose'><img class='image' align=middle onclick='guestProv.hideHelp()' src='/images/help-x-icon.gif'/></div></div>";
dataGrid.setData("gfTable","Field",header,lens,format,rowFields,oldFieldsData,superHeader,superCols);
var gfStr="<div class='tabContent'>";
gfStr+="<div class='titleTab'><div class='titleStr'>Specify the fields you wish to appear on the Guest Provisioning Page.</div><div id='fieldHelp' class='helpLink'> <a onclick='guestProv.showHelp();' href='#'>Help</a></div></div>";
gfStr+="<div class='gfPage'>";
gfStr+="<div class='field' id='field'>"+ dataGrid.getHtml();
gfStr+="</div>";
gfStr+="<div class='help' id='fieldHelpDetail'>"+"<table><thead class='helpHeader'><tr><td>"+helpHeader+"</td></tr></thead>";
gfStr+="<tbody><tr><td>"+guestProvHelp.getFieldHelp()+"</td></tr></tbody></table>"+"</div>";
gfStr+="</div>"+actionDiv+"<div class='errDiv' id='err0'></div>"+"<div class='infoDiv' id='info0'></div>";
gfStr+="<form method='post' id='form0' action='/screens/cmnutil/gc_config.html' target='ftp_frame' enctype='multipart/form-data'>";
gfStr+="<input type='hidden' name='mode' value='attrs'/>";
gfStr+="<input type='hidden' name='action' value='set'/>";
gfStr+="<input type='hidden' name='preview' value='0' "+"id='preview0'/>";
gfStr+="<input type='hidden' name='xmlstr' value=''/>";
gfStr+="<input type='hidden' name='callback' value='guestProv.callback'/></form>";
gfStr+="<iframe name='ftp_frame' style='display:none'></iframe></div>";
tabContents[0]=gfStr;
var pdStr="<div class='tabContent'>";
pdStr+="<div class='titleTab'><div class='titleStr'>Specify the logo and colors for Guest Provisiong Page.</div> <div id='pageHelp' class='helpLink'><a onclick='guestProv.showHelp();' href='#'>Help</a></div></div>";
pdStr+="<div class='pdInfo'>";
pdStr+="<div class='pdContent'>";
pdStr+="<div class='pdDiv'><div class='bannerTextInfo'><div class='label'>Banner:</div>";
pdStr+="<div class='textInput'>"
pdStr+="<form method='post' id='form1' action='/screens/cmnutil/gc_config.html' target='ftp_frame' enctype='multipart/form-data'>";
pdStr+="<input type='hidden' name='mode' value='pagedesign'/>";
pdStr+="<input type='hidden' name='action' value='set'/>";
pdStr+="<input type='hidden' name='preview' value='0' "+"id='preview1'/>";
pdStr+="<input type='hidden' name='xmlstr' value=''/>";
pdStr+="<input type='file' name='banner' value=''/>";
pdStr+="<input type='hidden' name='callback' value='guestProv.callback'/></form>";
pdStr+="</div></div>";
pdStr+="<div class='bannerImg' id='bannerImg'><img src='"+oldPageData.banner+"'"+" id='logoImgId' class='bannerimage' onerror='guestProv.hideDeadimage(this)'/></div></div>"
pdStr+="<div class='pdDiv'>";
pdStr+="<div class='label'>Text:</div>";
pdStr+="<div class='textInput'><input type='text' id='pgText' "+"value='"+(oldPageData.text)+"'" +"/></div></div>";
pdStr+="<div class='pdDiv'>";
pdStr+="<div class='label'>Text Color:</div>";
pdStr+="<div class='colorDiv'><div class='colorInput'><input type='text' id='txtColorValue' "+"value='"+oldPageData.tColor+"'"+" onChange='guestProv.changeColor()'/></div>";
pdStr+=	"<div class='colorBlock' id='textColor' "+"style='background:#"+oldPageData.tColor+"'></div> <div class='rgbInfo' >(RGB-6 Hex digits)</div></div></div>";
pdStr+="<div class='pdDiv'><div class='label'>Background color:</div>";
pdStr+="<div class='colorDiv'><div class='colorInput'><input type='text' id='bgColorValue' "+"value='"+oldPageData.bgColor+"'"+" onChange='guestProv.changeColor()'/></div>";
pdStr+=	"<div class='colorBlock' id='bgColor' style='background:#"+oldPageData.bgColor+"'"+"></div> <div class='rgbInfo' >(RGB-6 Hex digits)</div></div></div></div>";
pdStr+="<div class='help' id='pageHelpDetail'>"+"<table><thead class='helpHeader'><tr><td>"+helpHeader+"</td></tr></thead>";
pdStr+="<tbody><tr><td>"+guestProvHelp.getPageDesignHelp()+"</td></tr></tbody></table></div>";
pdStr+="</div>"+actionDiv+"<div class='errDiv' id='err1'></div>"+"<div class='infoDiv' id='info1'></div>";
pdStr+="<iframe name='ftp_frame' style='display:none'></iframe>"+"</div>";
tabContents[1]=pdStr;
var emailStr="<div class='tabContent'>";
emailStr+="<div class='titleTab'><div class='titleStr'>Specify optional message to be sent to the guest and sponsor.</div>";
emailStr+="<div id='emailHelp' class='helpLink'> <a onclick='guestProv.showHelp();' href='#'>Help</a></div></div>"
emailStr+="<div class='emails'>";
emailStr+="<div class='email1'>";
emailStr+="<div class='emailMsg'>Guest Message</div>";
emailStr+="<div class='emailSub'><div class='emailL'>Subject:</div><div class='emailTextInput'><input type='text' id='emailSub1' value='"+(oldEmailData.gSubject)+"'/></div></div>";
emailStr+="<div class='emailFrom'><div class='emailL'>From:</div><div class='emailTextInput'><input type='text' id='emailFrom1' value='"+oldEmailData.gFrom+"'/></div></div>";
emailStr+="<div class='emailBody'><div class='emailL'>Body:</div><div class='emailAreaInput'><textarea id='emailBody1'>"+(oldEmailData.gBody)+"</textarea></div></div>";
var checked="checked";
if(oldEmailData.gSend=="0")
{
checked="";
}
emailStr+="<div class='emailSend'><div class='emailSend'><input class='checkbox' type='checkbox' id='emailSend1' "+checked+" />Send automatically at account creation time</div></div></div>";
emailStr+="<div class='email2' id='email2'>";
emailStr+="<div class='emailMsg'>Sponsor Message</div>";
emailStr+="<div class='emailSub'><div class='emailL'>Subject:</div><div class='emailTextInput'><input type='text' id='emailSub2' value='"+(oldEmailData.sSubject)+"'/></div></div>";
emailStr+="<div class='emailFrom'><div class='emailL'>From:</div><div class='emailTextInput'><input type='text' id='emailFrom2' value='"+oldEmailData.sFrom+"'/></div></div>";
emailStr+="<div class='emailBody'><div class='emailL'>Body:</div><div class='emailAreaInput'><textarea id='emailBody2'>"+(oldEmailData.sBody)+"</textarea></div></div>";
checked="checked";
if(oldEmailData.sSend=="0")
{
checked="";
}
emailStr+="<div class='emailSend'><div class='emailSend'><input type='checkbox' class='checkbox' id='emailSend2' "+checked+"/>Send automatically at account creation time</div></div></div>";
emailStr+="<div class='help' id='emailHelpDetail'>"+"<table><thead class='helpHeader'><tr><td>"+helpHeader+"</td></tr></thead>";
emailStr+="<tbody><tr><td>"+guestProvHelp.getEmailHelp()+"</td></tr></tbody></table>"+"</div></div></div>";
emailStr+=actionDiv+"<div class='errDiv' id='err2'></div>"+"<div class='infoDiv' id='info2'></div>";
emailStr+="<form method='post' id='form2' action='/screens/cmnutil/gc_config.html' target='ftp_frame' enctype='multipart/form-data'>";
emailStr+="<input type='hidden' name='mode' value='email'/>";
emailStr+="<input type='hidden' name='action' value='set'/>";
emailStr+="<input type='hidden' name='preview' value='0' "+"id='preview2'/>";
emailStr+="<input type='hidden' name='xmlstr' value=''/>";
emailStr+="<input type='hidden' name='callback' value='guestProv.callback'/></form>";
emailStr+="<iframe name='ftp_frame' style='display:none'></iframe></div>";
tabContents[2]=emailStr;
var leftHtml="<a href='javascript:void(0)' style='display:inline' onClick='guestProv.preview()'>Preview current setting</a>";
tabView.setTitle(tabTitle,leftHtml,tabContents);
tableHTML +=tabView.getHtml();
tableHTML+="</div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=tableHTML;
tabView.makeActive(0);
var helpDiv=document.getElementById("emailHelpDetail")
helpDiv.style.display="none";
}
this.changeColor=function()
{
var cb1=document.getElementById("textColor");
var color="#"+document.getElementById("txtColorValue").value;
cb1.style.backgroundColor=color;
var cb2=document.getElementById("bgColor");
color="#"+document.getElementById("bgColorValue").value;
cb2.style.backgroundColor=color;
}
this.hideDeadimage=function(source) {
source.style.visibility = 'hidden';
}
}
var guestProv=new GuestProvisioning();
