function CappUtil ()
{
this.getCPSectionContentsXml = "getCPSections.xml";
this.getCPFileListXml = "getCPFilesList.xml";
this.deleteCPSectionXml = "deleteCPSection.xml";
this.switchToNonFramesXml = "switchCPNonFrames.xml";
this.deleteCPFileXml = "deleteCPFile.xml";
this.switchToFramesXml = "switchCPFrames.xml";
this.updateCoordsXml = "updateCoords.xml";
this.framebased = false;
this.backgroundimage = "";
this.leftFrame = "";
this.rightFrame = "";
var imgDir = "../../images/";
var pageInfo =[''];
this.onDelete = function ()
{
var xmlDoc = WebUtil.execXml (this.deleteCPSectionXml);
var resultNode = xmlDoc.childNodes[1];
alert (resultNode.firstChild.nodeValue);
}
this.onClickNonFrames = function ()
{
if (this.framebased)
var xmlDoc = WebUtil.execXml (this.switchToFramesXml);
var x = document.getElementById ("nonframedversionfile");
this.framebased = false;
if(x==null) return;
x.innerHTML = "";
x = document.getElementById ("framedversionfile");
x.innerHTML = "";
var x = document.getElementsByName ('nonframedversion');
for (n = 0; n < x.length; n++)
x[n].style.display = "";
x = document.getElementsByName ('framedversion');
for (n = 0; n < x.length; n++)
x[n].style.display = "none";
x = document.getElementById ("nonframedversionfile");
x.innerHTML = this.backgroundimage;
}
this.onClickFrames = function ()
{
if (!this.framebased)
var xmlDoc = WebUtil.execXml (this.switchToNonFramesXml);
this.framebased = true;
var x = document.getElementById ("nonframedversionfile");
x.innerHTML = "";
x = document.getElementById ("framedversionfile");
x.innerHTML = "";
var x = document.getElementsByName ('framedversion');
for (n = 0; n < x.length; n++)
x[n].style.display = "";
x = document.getElementsByName ('nonframedversion');
for (n = 0; n < x.length; n++)
x[n].style.display = "none";
}
this.onClickSectionNum = function ()
{
var elem = document.getElementsByName ("hsection")[0];
var radios = document.getElementsByName ("sectionnum");
if (radios[0].checked)
{
elem.value = radios[0].value;
var x = document.getElementById ("nonframedversionfile");
x.innerHTML = this.leftFrame;
var dButton = document.getElementsByName ("Delete")[0];
if (this.leftFrame.length > 0)
dButton.disabled = false;
else
dButton.disabled = true;
}
else if (radios[1].checked)
{
elem.value = radios[1].value;
var x = document.getElementById ("nonframedversionfile");
x.innerHTML = this.rightFrame;
var dButton = document.getElementsByName ("Delete")[0];
if (this.rightFrame.length > 0)
dButton.disabled = false;
else
dButton.disabled = true;
}
else if (radios[2].checked)
{
elem.value = radios[1].value;
var x = document.getElementById ("nonframedversionfile");
x.innerHTML = this.rightFrame;
var dButton = document.getElementsByName ("Delete")[0];
if (this.rightFrame.length > 0)
dButton.disabled = false;
else
dButton.disabled = true;
}
}
this.getCaptivePortalFileList = function ()
{
var xmlDoc = WebUtil.execXml (this.getCPFileListXml);
var resultNode = xmlDoc.childNodes[1];
if (resultNode== null)
return;
if (resultNode.firstChild == null)
return;
var list = resultNode.firstChild.nodeValue.split (',');
var x = document.getElementsByName ("cpfiles")[0];
for (n = 0; n < list.length - 1; n++)
x.options[x.options.length] = new Option (list[n]);
}
this.onMove = function ()
{
var query="";
var x = document.getElementsByName ("x")[0];
if(x.value.length==0)
return;
var y = document.getElementsByName ("y")[0];
if(y.value.length==0)
return;
query="?"+x.value+","+y.value;
var xmlDoc = WebUtil.execXml (this.updateCoordsXml+query);
}
this.onCpDelete = function ()
{
var x = document.getElementsByName ("cpfiles")[0];
WebUtil.execXml (this.deleteCPFileXml + "?" + x.value);
for (n = 0; n < x.options.length; n++)
{
if (x.options[n].selected)
{
x.options[n] = null;
return;
}
}
}
this.getCaptivePortalSectionContents = function (bRefresh)
{
var xmlDoc = WebUtil.execXml (this.getCPSectionContentsXml);
var resultNode = xmlDoc.childNodes[1];
var x = document.getElementById ("nonframedversionfile");
if(x!=null)
x.innerHTML = "";
this.backgroundimage = "";
this.leftFrame = "";
this.rightFrame = "";
if ((resultNode == null) || (resultNode.firstChild == null))
{
var x = document.getElementsByName ('pageformat')[0];
if(x!=null)
x.checked = true;
this.framebased = false;
this.onClickNonFrames ();
return;
}
var conts = resultNode.firstChild.nodeValue.split ("\n");
var line = conts[0];
if (line == '1')
{
for (n = 1; n < conts.length; n++)
{
var vals = conts[n].split ('=');
if (vals.length != 2)
continue;
if (vals[0] == "bkimage")
this.backgroundimage = vals[1];
else
{
var vals1 = vals[1].split (',');
x = document.getElementsByName ("x")[0];
x.value = vals1[0];
x = document.getElementsByName ("y")[0];
x.value = vals1[1];
}
}
var x = document.getElementsByName ('pageformat')[0];
x.checked = true;
this.framebased = false;
this.onClickNonFrames ();
return;
}
this.leftFrame = conts[1].split ('=')[1];
this.rightFrame = conts[2].split ('=')[1];
var x = document.getElementsByName ('pageformat')[1];
x.checked = true;
this.framebased = true;
if (bRefresh)
this.onClickFrames ();
if (bRefresh)
CappUtil.onClickSectionNum ();
}
}
CappUtil = new CappUtil ();
