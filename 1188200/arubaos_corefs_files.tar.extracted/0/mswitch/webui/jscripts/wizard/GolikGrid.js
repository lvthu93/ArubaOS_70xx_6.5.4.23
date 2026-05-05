function GolikGrid(gridId,columnsWSize, gridHeight , gridWidth ,idHolder)
{
var asc = "asc";
var desc = "desc";
var styleCellData  =     "border-right:solid 2px white;      padding-top:5px;background-color: white;     font-family: Verdana, Arial, 'Microsoft Sans Serif';font-size:11px;white-space:nowrap";
var styleCellAlterData = "border-right:solid 2px whitesmoke; padding-top:5px;background-color: whitesmoke;font-family: Verdana, Arial, 'Microsoft Sans Serif';font-size:11px;white-space:nowrap";
var styleCellSelectedData  = "border-right:solid 2px DarkBlue;padding-top:5px;background-color: DarkBlue;color:white;font-family: Verdana, Arial, 'Microsoft Sans Serif';font-size:11px;white-space:nowrap";
var styleHeaderCellData = "font-family: Verdana, Arial, 'Microsoft Sans Serif';font-size:11px;font-weight:bold;border-bottom:groove 2px lightgrey;border-right:groove 2px lightgrey;background-color:lightgrey;white-space:nowrap;"
var styleDragHeaderCellData = "filter:progid:DXImageTransform.Microsoft.Alpha( Opacity=40);font-family: Verdana, Arial, 'Microsoft Sans Serif';font-size:11px;font-weight:bold;border:solid 1px black;background-color:darkgray;white-space:nowrap;";
var styleHighlightLeftHeaderData  = "font-family: Verdana, Arial, 'Microsoft Sans Serif';font-size:11px;font-weight:bold;border-bottom:groove 2px lightgrey;border-right:groove 2px lightgrey;border-left:solid 2px blue; background-color:lightgrey;white-space:nowrap;";
var styleHighlightRightHeaderData = "font-family: Verdana, Arial, 'Microsoft Sans Serif';font-size:11px;font-weight:bold;border-bottom:groove 2px lightgrey;border-right:solid 2px  blue;background-color:lightgrey;white-space:nowrap;";
var styleStubHeaderCellData = "background-color:lightgrey;white-space:nowrap;border-bottom:groove 2px lightgrey;border-right:solid 2px lightgrey;font-size:11px;";
var styleStubCellData = "background-color: white;font-family: Verdana, Arial, 'Microsoft Sans Serif';font-size:11px;white-space:nowrap;border-right:solid 2px white";
var styleStubCellAlterData = "background-color: whitesmoke;font-family: Verdana, Arial, 'Microsoft Sans Serif';font-size:11px;white-space:nowrap;border-right:solid 2px whitesmoke";
var styleUpdateInput = "font-family: Verdana, Arial, 'Microsoft Sans Serif';font-size:11px;border:solid 1px DarkGray";
var styleUpdateCancelBtn = "font-family: Verdana, Arial, 'Microsoft Sans Serif';font-size:11px;background-color:silver";
var styleAddInput = "font-family: Verdana, Arial, 'Microsoft Sans Serif';font-size:11px;border:solid 1px DarkGray";
var styleAddCancelBtn = "font-family: Verdana, Arial, 'Microsoft Sans Serif';font-size:11px;background-color:silver";
var styleMenuItem = "padding-left:5px; padding-right:5px;padding-top:3px;padding-bottom:2px;white-space:nowrap;background-color:lightgrey;"
var styleMenuSelectedItem = "padding-left:5px; padding-right:5px;padding-top:3px;padding-bottom:2px;white-space:nowrap;background-color:DarkBlue;color:white;"
var styleMenu = "width:120px;border-right:groove 2px lightgrey;border-left:groove 2px white;border-top:groove 2px white;border-bottom:groove 2px lightgrey;font-family: Verdana, Arial, 'Microsoft Sans Serif';font-size:11px;cursor:pointer";
var columntype = new Array();
var columnSrc = new Array();
var scrollBarColor = "silver";
var headerResizePointer = 'col-resize';
var headerDragPointer = 'move';
var minColumnSize = 25;
var junkFault = 2;
var defaultColumnSize = 100;
var maxChildDepth = 10;
var maxRowsCount = 300;
var stubColumnSize = 150;
var updateBtnOffset = 5;
var offsetDragDrop = 35;
var pixelDelayDragDrop = 20;
var columnLeftOffset = 5;
var sortArrowFontSize = 10;
var sortPointerOffset = 8;
var ascPointer = "&#8593;";
var descPointer ="&#8595";
var defaultGridHeight = 500;
var defaultGridWidth = 500;
var defaultGridId="uxGolikGrid"
if(gridId!=null)
defaultGridId = gridId;
var dataSource = new DataSource();
var view = new View(idHolder,columnsWSize,dataSource);
var controller = new Controller(view, dataSource , this);
var popid = null;
var poptext = null;
this.onRowUpdated;
this.onRowAdded;
this.model;
if(typeof HTMLElement!="undefined" && !	HTMLElement.prototype.insertAdjacentElement){
HTMLElement.prototype.insertAdjacentElement = function (where,parsedNode)
{
switch (where){
case 'beforeBegin':
this.parentNode.insertBefore(parsedNode,this)
break;
case 'afterBegin':
this.insertBefore(parsedNode,this.firstChild);
break;
case 'beforeEnd':
this.appendChild(parsedNode);
break;
case 'afterEnd':
if (this.nextSibling)
this.parentNode.insertBefore(parsedNode,this.nextSibling);
else this.parentNode.appendChild(parsedNode);
break;
}
}
HTMLElement.prototype.insertAdjacentHTML = function(where,htmlStr)
{
var r = this.ownerDocument.createRange();
r.setStartBefore(this);
var parsedHTML = r.createContextualFragment(htmlStr);
this.insertAdjacentElement(where,parsedHTML)
}
HTMLElement.prototype.insertAdjacentText = function(where,txtStr)
{
var parsedText = document.createTextNode(txtStr)
this.insertAdjacentElement(where,parsedText)
}
}
function popupInput(func,val,styletext,width){
var inputText = document.createElement("input");
inputText.type = "text";
inputText.readOnly = true;
inputText.style.cssText = styletext;
inputText.style.width = width;
inputText.value = val;
inputText.title = val;
var idx=Util.git.length;
Util.git[idx]=inputText;
id = "popup";
var popupTxt = setPopValue(func,idx,inputText,id);
var funcObj = "Util.ShowMessage(\""+func+"\",\""+popupTxt+"\","+idx+")";
inputText.onclick = new Function (funcObj);
return inputText;
}
function setPopValue(func,idx,obj,id){
var value = obj.value;
var str = "<table cellspacing=2><tr><td id='popupcontent'>";
str += "</td></tr><tr><td>";
str += "<input type='button' value='OK' class= 'popupbutton' name='popupOKbutton'/>";
str += "<input type='button' value='Cancel' class= 'popupbutton' onclick='Util.Kill()'/> ";
str += "</td></tr></table>";
return str;
}
this.getDataSource = function()
{
return dataSource;
}
this.getSelectedRowId = function()
{
return view.selectedRowId;
}
this.dataBind = function()
{
controller.onDataBind();
}
this.setItemMenu = function(menuItems)
{
controller.onSetItemMenu(menuItems);
}
this.setGridMenu = function(menuItems)
{
controller.onSetGridMenu(menuItems);
}
this.removeRow = function(rowId)
{
controller.onRemoveRow(rowId);
}
this.updateRow = function(rowId)
{
controller.onUpdateRow(rowId);
}
this.addRow = function()
{
controller.onAddRow();
}
function isGridChild(child)
{
var gridHolder = document.getElementById(defaultGridId);
var tries = 0;
while(child!=gridHolder)
{
if(child.parentNode==null)
return false;
if(tries==maxChildDepth)
return false;
child = child.parentNode;
tries++;
}
return true;
}
function junkTextToWSize(str , wSize , cssText)
{
var textLabel = document.getElementById("uxTextLabel");
if(textLabel==null)
{
textLabel = document.createElement("<span>");
textLabel.id = "uxTextLabel";
document.body.appendChild(textLabel);
}
textLabel.innerHTML = str;
textLabel.style.cssText = cssText;
textLabel.style.visibility = "hidden";
textLabel.style.position = "absolute";
if(textLabel.offsetWidth>=(wSize-junkFault))
{
textLabel.innerHTML = "..."+textLabel.innerHTML
while(textLabel.offsetWidth>=(wSize-junkFault))
{
textLabel.innerHTML = textLabel.innerHTML.substr(0,textLabel.innerHTML.length-1);
}
var retString = textLabel.innerHTML.substr(3,textLabel.innerHTML.length-3)+"...";
return retString;
}
else
return str;
}
function View(idHolder,columnsWSize,dataSrc)
{
var dataSource = dataSrc;
this.selectedRowId = null;
gridHeight = (gridHeight==null)?defaultGridHeight:gridHeight;
gridWidth = (gridWidth==null)?defaultGridWidth:gridWidth;
var holder = document.createElement("div");
holder.id=defaultGridId;
holder.setAttribute("style", "'display:inline;width:"+gridWidth+";height:"+gridHeight+";' ");
holder.style.overflow = "auto";
holder.style.height = gridHeight;
holder.style.width = gridWidth;
if(idHolder==null)
document.body.appendChild(holder);
else
document.getElementById(idHolder).appendChild(holder);
var grid  = document.createElement("div");
grid.setAttribute("oncontextmenu", "'return false;'")
holder.appendChild(grid);
var width = holder.offsetWidth;
var height = holder.offsetHeight;
var headerContent = document.createElement("table");
headerContent.setAttribute("id",'hello');
headerContent.setAttribute("cellspacing",'0');
headerContent.setAttribute("cellpadding",'0');
headerContent.setAttribute("style","'display:inline;position:relative;fontsize:1px;'");
var stubTextCell = headerContent.insertRow(-1).insertCell(-1);
stubTextCell.style.cssText = styleHeaderCellData;
stubTextCell.innerHTML = "&nbsp;<span style='fontsize:"+sortArrowFontSize+"' >"+ascPointer+"<span>";
var header = document.createElement("div");
header.setAttribute("onselectstart","'return false;'");
header.setAttribute("style", "'cursor:pointer;whiteSpace:nowrap;width:"+width+";height:1px;overflow:hidden;' ");
header.appendChild(headerContent);
grid.appendChild(header);
var dataHeight = height - header.offsetHeight
headerContent.deleteRow(0);
var dataContent = document.createElement("table");
dataContent.setAttribute("cellspacing",'0');
dataContent.setAttribute("cellpadding",'0');
dataContent.setAttribute("border",'0');
dataContent.setAttribute("style","'display:inline;position:relative;fontsize:1px;' ");
var data = document.createElement("div");
data.setAttribute("style","'width:"+width+";height:"+dataHeight+";overflow:scroll;scrollbarBaseColor:"+scrollBarColor+";'");
data.appendChild(dataContent);
grid.appendChild(data);
this.sortEventHandler;
this.startResizeColumnEventHandler;
this.startDragColumnEventHandler;
this.rowMenuClickedEventHandler;
this.rowUpdateClickedEventHandler;
this.rowUpdateKeyEnteredEventHandler;
this.rowUpdateCancelClickedEventHandler;
this.rowAddMenuClickedEventHandler;
this.rowAddClikedEventHandler;
this.rowAddCancelClickedEventHandler;
this.rowAddKeyEnteredEventHandler;
this.gridContextMenuClickedEventHandler;
this.dataClickedEventHandler;
this.dataScrollEventHandler;
this.dataBind = function()
{
this.clearView();
var headerItems = dataSource.getHeaderItems();
for(var index=0;index < headerItems.length; index++)
{
this.addHeaderItem(headerItems[index]);
}
var rowItems = dataSource.getRowItems();
for(var index=0; index < rowItems.length; index++)
{
this.addRowItem(rowItems[index]);
}
this.fixCellLabels();
this.fixHeaderSortItem();
}
this.bindEvents = function()
{
data.onclick  = this.dataClickedEventHandler;
data.onscroll = this.dataScrollEventHandler;
data.oncontextmenu = this.gridContextMenuClickedEventHandler;
}
this.sortItems = function()
{
function getRowById(rowId)
{
for(var index=0; index < dataContent.rows.length; index++)
{
if(dataContent.rows[index].rowId == rowId )
return dataContent.rows[index];
}
}
this.setGridUnselectedState();
this.setGridReadState();
var rowItems = dataSource.getRowItems();
for(var index=0; index < rowItems.length; index++)
{
if(rowItems[index].rowId == dataContent.rows[index].rowId)
continue;
var row = getRowById(rowItems[index].rowId);
var rowId  =  dataContent.rows[index].rowId;
dataContent.rows[index].rowId = row.rowId;
row.rowId = rowId;
for(var index1 = 0; index1< dataContent.rows[index].cells.length-1; index1++)
{
var innerHTML = dataContent.rows[index].cells[index1].firstChild.childNodes[1].innerHTML;
var title = dataContent.rows[index].cells[index1].firstChild.childNodes[1].title;
dataContent.rows[index].cells[index1].firstChild.childNodes[1].innerHTML = row.cells[index1].firstChild.childNodes[1].innerHTML;
dataContent.rows[index].cells[index1].firstChild.childNodes[1].title =  row.cells[index1].firstChild.childNodes[1].title;
row.cells[index1].firstChild.childNodes[1].innerHTML = innerHTML;
row.cells[index1].firstChild.childNodes[1].title = title;
}
}
this.fixHeaderSortItem();
}
this.isRowWriteState = function(rowId)
{
for(var index=0;index<dataContent.rows.length;index++)
{
if(dataContent.rows[index].cells[dataContent.rows[index].cells.length-1].firstChild.childNodes[1]!=null && dataContent.rows[index].rowId == rowId)
return true;
}
}
this.setRowSelectedState  = function(rowId)
{
for(var index=0; index < dataContent.rows.length; index++)
{
if(dataContent.rows[index].rowId==rowId)
{
for(var index1 = 0; index1 < dataContent.rows[index].cells.length; index1++)
{
var width = dataContent.rows[index].cells[index1].style.width;
dataContent.rows[index].cells[index1].style.cssText = styleCellSelectedData;
dataContent.rows[index].cells[index1].style.width = width;
}
break;
}
}
this.selectedRowId = rowId;
}
this.setGridReadState = function()
{
for(var index=0;index<dataContent.rows.length;index++)
{
if(dataContent.rows[index].cells[dataContent.rows[index].cells.length-1].firstChild.childNodes[1]!=null)
{
this.setRowReadState(dataContent.rows[index].rowId);
}
}
}
this.setGridNotAddState = function()
{
if(data.childNodes.length==2)
data.childNodes[0].parentNode.removeChild(data.childNodes[0]);
}
this.setGridUnselectedState = function()
{
if(this.selectedRowId==null)
return;
for(var index=0; index < dataContent.rows.length; index++)
{
if(dataContent.rows[index].rowId==this.selectedRowId)
{
for(var index1 = 0; index1 < dataContent.rows[index].cells.length; index1++)
{
var width = dataContent.rows[index].cells[index1].style.width;
dataContent.rows[index].cells[index1].style.cssText = (index % 2 != 0)?styleCellAlterData:styleCellData;
dataContent.rows[index].cells[index1].style.width = width;
}
break;
}
}
this.selectedRowId = null;
}
this.saveAddedRowItem = function()
{
if(data.childNodes.length==2)
{
var obj = new Object();
for(var index=0;index < data.childNodes[0].rows[0].cells.length-1;index++)
{
var cel = data.childNodes[0].rows[0].cells[index].firstChild.childNodes[1];
if (cel==null)
continue;
var title = cel.value;
var cellValue = cel.value;
if(cel.type == "checkbox"){
if(cel.checked)
title = "1";
else
title = "0";
}
obj[index] = title;
obj[headerContent.rows[0].cells[index].firstChild.childNodes[1].title] = title;
}
return obj;
}
return null;
}
this.saveUpdatedRowItem = function(rowId)
{
var rowUpdate = null;
for(var index=0; index < dataContent.rows.length; index++)
{
if(dataContent.rows[index].rowId==rowId)
{
rowUpdate = dataContent.rows[index];
break;
}
}
if(rowUpdate==null)
return;
if(rowUpdate.cells[rowUpdate.cells.length-1].firstChild.childNodes[1]==null)
return null;
var obj = new Object();
for(var index=0; index < rowUpdate.cells.length-1;index++)
{
var title = "";
var cel = rowUpdate.cells[index].firstChild.childNodes[1];
if(cel.nodeType == 3) {
title = cel.nodeValue;
} else {
title = cel.value;
if(cel.type == "checkbox"){
if(cel.checked)
title = "true";
else
title = "false";
}
}
if(cel.nodeType == 1)
cel.title = title;
obj[headerContent.rows[0].cells[index].firstChild.childNodes[1].title] = title;
obj[index] = title;
}
obj.id = rowId;
return obj;
}
this.setRowReadState = function(rowId)
{
var rowUpdate = null;
for(var index=0; index < dataContent.rows.length; index++)
{
if(dataContent.rows[index].rowId==rowId)
{
rowUpdate = dataContent.rows[index];
break;
}
}
if(rowUpdate==null)
return;
if(rowUpdate.cells[rowUpdate.cells.length-1].firstChild.childNodes[1]==null)
return;
for(var index=0; index < rowUpdate.cells.length-1;index++)
{
var title = "", text = "";
var rowCell = rowUpdate.cells[index].firstChild.childNodes[1];
if(rowCell.type == "checkbox") {
title = rowCell.checked.toString();
if(title == "true") {
text = document.createElement("<img>");
text.setAttribute("src", "/images/checkmark.jpg");
text.setAttribute("border", "0");
text.title = title;
} else {
text = document.createElement("<span>");
text.innerHTML = "&nbsp;";
text.title = title;
}
} else {
title = (rowCell.nodeType == 3) ? rowCell.nodeValue : rowCell.title;
text  = document.createElement("<span>");
text.innerHTML = title;
text.title = title;
}
rowUpdate.cells[index].firstChild.childNodes[1].parentNode.removeChild( rowUpdate.cells[index].firstChild.childNodes[1]);
rowUpdate.cells[index].firstChild.appendChild(text);
}
while(rowUpdate.cells[rowUpdate.cells.length-1].firstChild.childNodes[1]!=null)
{
rowUpdate.cells[rowUpdate.cells.length-1].firstChild.childNodes[1].parentNode.removeChild(rowUpdate.cells[rowUpdate.cells.length-1].firstChild.childNodes[1]);
}
this.fixCellLabels(rowId);
}
this.setRowAddState = function()
{
if(data.childNodes.length==2)
return;
var addTable = document.createElement("table");
addTable.setAttribute("style", "position:relative;");
addTable.setAttribute("cellspacing", "0");
addTable.setAttribute("cellpadding", "0");
addTable.setAttribute("border","0");
data.insertAdjacentElement("afterBegin",addTable);
var addRow = addTable.insertRow(-1);
addRow.oncontextmenu = this.rowAddMenuClickedEventHandler;
Util.git=new Array();
for(var index=0; index < headerContent.rows[0].cells.length-1; index++)
{
var cell = addRow.insertCell(-1);
cell.style.cssText = styleCellAlterData;
cell.style.width = parseInt(headerContent.rows[0].cells[index].style.width)+"px";
var holder = document.createElement("<span>");
holder.style.whiteSpace = "nowrap";
cell.appendChild(holder);
var offsetItem  = document.createElement("<span>");
offsetItem.innerHTML = "&nbsp;";
offsetItem.style.width = columnLeftOffset;
holder.appendChild(offsetItem);
var input = null;
if(columntype[index] == "Text"){
input = document.createElement("input");
input.type = "text";
input.style.cssText = styleAddInput;
input.style.width = parseInt(headerContent.rows[0].cells[index].style.width)-columnLeftOffset;
input.onkeydown = this.rowAddKeyEnteredEventHandler;
holder.appendChild(input);
}
if(columntype[index] == "CheckBox"){
input = document.createElement("input");
input.type = "checkbox";
input.checked = false;
input.style.cssText = styleAddInput;
input.style.width = parseInt(headerContent.rows[0].cells[index].style.width)-columnLeftOffset;
input.onkeydown = this.rowAddKeyEnteredEventHandler;
holder.appendChild(input);
}
if(columntype[index] == "ComboBox"){
var func = columnSrc[index];
input = popupInput(func,"",styleAddInput,parseInt(headerContent.rows[0].cells[index].style.width)-columnLeftOffset);
holder.appendChild(input);
}
if(columntype[index] == "PopUp"){
var func = columnSrc[index];
input = popupInput(func,"", styleAddInput,parseInt(headerContent.rows[0].cells[index].style.width)-columnLeftOffset);
holder.appendChild(input);
}
if(index==0)
input.focus()
}
var stubCell = addRow.insertCell(-1);
stubCell.style.cssText = styleStubCellAlterData;
stubCell.style.width= headerContent.rows[0].cells[headerContent.rows[0].cells.length-1].style.width;
var holder = document.createElement("<span>");
holder.style.whiteSpace = "nowrap";
offsetItem = document.createElement("<span>");
offsetItem.innerHTML = "&nbsp;";
offsetItem.style.width = columnLeftOffset;
holder.appendChild(offsetItem);
stubCell.appendChild(holder);
addTable.style.width = headerContent.style.width;
var addInput = document.createElement("input");
addInput.type='button';
addInput.value='Add';
var cancelInput = document.createElement("input");
cancelInput.type='button';
cancelInput.value='Cancel';
addInput.style.cssText = styleUpdateCancelBtn;
addInput.style.width   = (stubColumnSize-updateBtnOffset-columnLeftOffset)/2;
cancelInput.style.cssText = styleUpdateCancelBtn;
cancelInput.style.width   = (stubColumnSize-updateBtnOffset-columnLeftOffset)/2;
addInput.onclick = this.rowAddClikedEventHandler;;
cancelInput.onclick = this.rowAddCancelClickedEventHandler;
var offset = document.createElement("<span>");
offset.innerHTML = "&nbsp;";
offset.style.width = updateBtnOffset;
addRow.cells[addRow.cells.length-1].firstChild.appendChild(addInput);
addRow.cells[addRow.cells.length-1].firstChild.appendChild(offset);
addRow.cells[addRow.cells.length-1].firstChild.appendChild(cancelInput);
}
this.setRowWriteState = function(rowId)
{
var rowUpdate = null;
for(var index=0; index < dataContent.rows.length; index++)
{
if(dataContent.rows[index].rowId==rowId)
{
rowUpdate = dataContent.rows[index];
break;
}
}
if(rowUpdate==null)
return
if(rowUpdate.cells[rowUpdate.cells.length-1].firstChild.childNodes[1]!=null)
return;
Util.git=new Array();
for(var index=0; index < rowUpdate.cells.length-1;index++)
{
var title = rowUpdate.cells[index].firstChild.childNodes[1].title;
var input = null;
if(columntype[index] == "ComboBox"){
var func = columnSrc[index];
input = popupInput(func,title,styleAddInput,parseInt(headerContent.rows[0].cells[index].style.width)-columnLeftOffset);
holder.appendChild(input);
}
if(columntype[index] == "PopUp"){
var func = columnSrc[index];
input = popupInput(func,title, styleAddInput,parseInt(headerContent.rows[0].cells[index].style.width)-columnLeftOffset);
holder.appendChild(input);
}
if(columntype[index]== "CheckBox"){
var onode = rowUpdate.childNodes[index].firstChild.childNodes[1];
var oval  = false;
if(onode.hasChildNodes()) {
if(onode.firstChild.nodeType == 1) {
if(onode.firstChild.tagName.toLowerCase() == "img")
oval = true;
else if(onode.firstChild.tagName.toLowerCase() == "input" &&
onode.checked)
oval = true;
}
} else {
if(onode.nodeType == 1) {
if(onode.tagName.toLowerCase() == "img")
oval = true;
}
}
input = document.createElement("input");
input.type = "checkbox";
input.checked = oval;
input.defaultChecked = oval;
input.style.cssText = styleUpdateInput;
input.style.width = parseInt(rowUpdate.cells[index].style.width)-columnLeftOffset;
input.onkeydown = this.rowUpdateKeyEnteredEventHandler;
}
if(columntype[index]== "Text"){
input = document.createElement("input");
input.setAttribute("type", "'text'");
input.onkeydown = this.rowUpdateKeyEnteredEventHandler;
input.rowId = rowId;
input.value = title;
input.title = title;
input.style.cssText = styleUpdateInput;
input.style.width = parseInt(rowUpdate.cells[index].style.width)-columnLeftOffset;
}
if(columntype[index] == "ReadOnly") {
input = document.createTextNode(title);
}
if(columntype[index] == "VlanSelectBox") {
var nvp=null, keys="", i=0, vlanArray=new Array();
while(nvp = SetupWizard.getRowDataValue(i++, "vlans")) {
for(keys in nvp) {
if(keys == "vlan_id")
vlanArray[vlanArray.length] = nvp[keys];
}
}
var vlanopt = null, vlantxt = "";
input = document.createElement("select");
for(var i=0; i<vlanArray.length; i++) {
vlanopt = document.createElement("option");
vlantxt = document.createTextNode(vlanArray[i]);
vlanopt.appendChild(vlantxt);
input.appendChild(vlanopt);
}
input.style.width = parseInt(headerContent.rows[0].cells[index].style.width)-columnLeftOffset;
}
rowUpdate.cells[index].firstChild.childNodes[1].parentNode.removeChild( rowUpdate.cells[index].firstChild.childNodes[1]);
rowUpdate.cells[index].firstChild.appendChild(input);
if(index==0 && columntype[index] != "ReadOnly")
input.focus();
}
var updateInput = document.createElement("input");
updateInput.setAttribute("type", "'button'");
updateInput.value="Update";
var cancelInput = document.createElement("input");
cancelInput.type="button";
cancelInput.value="Cancel";
updateInput.style.cssText = styleUpdateCancelBtn;
updateInput.style.width   = (stubColumnSize-updateBtnOffset-columnLeftOffset)/2;
cancelInput.style.cssText = styleUpdateCancelBtn;
cancelInput.style.width   = (stubColumnSize-updateBtnOffset-columnLeftOffset)/2;
updateInput.onclick = this.rowUpdateClickedEventHandler;
cancelInput.onclick = this.rowUpdateCancelClickedEventHandler;
updateInput.rowId = rowId;
cancelInput.rowId = rowId;
var offset = document.createElement("<span>");
offset.innerHTML = "&nbsp;";
offset.style.width = updateBtnOffset;
rowUpdate.cells[rowUpdate.cells.length-1].firstChild.appendChild(updateInput);
rowUpdate.cells[rowUpdate.cells.length-1].firstChild.appendChild(offset);
rowUpdate.cells[rowUpdate.cells.length-1].firstChild.appendChild(cancelInput);
}
this.removeRow = function(rowId)
{
if(this.selectedRowId==rowId)
this.selectedRowId=null;
for(index=0; index < dataContent.rows.length; index++)
{
if(dataContent.rows[index].rowId == rowId)
{
dataContent.rows[index].parentNode.removeChild(dataContent.rows[index]);
break;
}
}
for(index=0; index < dataContent.rows.length; index++)
{
for(index1=0; index1 < dataContent.rows[index].cells.length; index1++)
{
var width = dataContent.rows[index].cells[index1].style.width;
dataContent.rows[index].cells[index1].style.cssText = (index % 2 != 0)?styleCellAlterData:styleCellData;
dataContent.rows[index].cells[index1].style.width = width;
}
}
}
this.stopDragColumn = function(columnNumber)
{
if(document.getElementById("uxDragColumn")!=null)
{
header.removeChild(document.getElementById("uxDragColumn"));
}
for(var index=0; index < headerContent.rows[0].cells.length-1;index++)
{
var width =  headerContent.rows[0].cells[index].style.width;
var headerItem =  headerContent.rows[0].cells[index];
headerItem.style.cssText = styleHeaderCellData;;
headerItem.style.width = width;
}
}
this.dragColumn = function(columnNumber, offsetLeft)
{
for(var index=0; index < headerContent.rows[0].cells.length-1;index++)
{
var width =  headerContent.rows[0].cells[index].style.width;
var headerItem =  headerContent.rows[0].cells[index];
headerItem.style.cssText = styleHeaderCellData;;
headerItem.style.width = width;
}
if(document.getElementById("uxDragColumn")==null)
{
var dragColumn = document.createElement("<table cellspacing='0' cellpadding='0' border='0' style='display:inline' >");
var cell = dragColumn.insertRow(-1).insertCell(-1);
dragColumn.id= "uxDragColumn";
dragColumn.style.position = "relative";
dragColumn.style.display = "inline";
cell.style.cssText = styleDragHeaderCellData;
var stubCell =  dragColumn.rows[0].insertCell(-1);
stubCell.innerHTML = "hey";
stubCell.style.cssText = styleDragHeaderCellData;
stubCell.style.visibility = "hidden";
var sortArrow = document.createElement("<span>");
sortArrow.style.width = sortPointerOffset;
sortArrow.style.fontSize = sortArrowFontSize;
sortArrow.innerHTML =(dataSource.getSortDirection()==asc)?ascPointer:descPointer;
stubCell.appendChild(sortArrow);
header.appendChild(dragColumn);
}
var dragColumn = document.getElementById("uxDragColumn");
var columnLabel  =  headerContent.rows[0].cells[columnNumber].firstChild.childNodes[1].innerHTML;
dragColumn.rows[0].cells[0].innerHTML = columnLabel;
dragColumn.rows[0].cells[0].width = parseInt(headerContent.rows[0].cells[columnNumber].style.width);
var headerOffset =  parseInt(header.childNodes[0].style.width) + parseInt(header.childNodes[1].style.width);
headerContent.rows[0].cells[columnNumber].style.cursor = headerDragPointer;
var newCellIndex = null;
for(var index=0; index < header.firstChild.rows[0].cells.length-1;index++)
{
var headerItem =  header.firstChild.rows[0].cells[index];
var headerItemWidth = parseInt(headerItem.style.width);
var headerItemOffsetLeft = headerItem.offsetLeft;
var headerItemOffsetRight = headerItemOffsetLeft + headerItemWidth;
if(offsetLeft>headerItemOffsetLeft && offsetLeft<headerItemOffsetRight)
{
if(this.cellIndex != headerItem.cellIndex)
{
var x = offsetLeft-headerItem.offsetLeft;
var relativeTo =  headerItemWidth/x;
if(relativeTo<2)
{
var width = headerItem.style.width;
headerItem.style.cssText = styleHighlightRightHeaderData;
headerItem.style.width = width;
newCellIndex = headerItem.cellIndex+1;
}
else
{
if(headerItem.cellIndex!=0){
var previousHeaderItem = header.firstChild.rows[0].cells[headerItem.cellIndex-1];
var width = previousHeaderItem.style.width;
previousHeaderItem.style.cssText = styleHighlightRightHeaderData;
previousHeaderItem.style.width = width;
newCellIndex = headerItem.cellIndex;
}
else
{
var width = headerItem.style.width;
headerItem.style.cssText = styleHighlightLeftHeaderData;
headerItem.style.width = width;
newCellIndex = headerItem.cellIndex;
}
}
break;
}
}
}
dragColumn.style.left = offsetLeft - headerOffset+offsetDragDrop;
return newCellIndex;
}
this.resizeColumn = function(columnNumber,width)
{
headerContent.rows[0].cells[columnNumber].style.width = width;
headerContent.rows[0].cells[columnNumber].firstChild.childNodes[1].innerHTML = headerContent.rows[0].cells[columnNumber].firstChild.childNodes[1].title;
if(data.childNodes.length==2)
{
var addTable = data.childNodes[0];
addTable.rows[0].cells[columnNumber].firstChild.childNodes[1].style.width = width-columnLeftOffset;
addTable.rows[0].cells[columnNumber].style.width = width;
}
for(var index=0; index < dataContent.rows.length;index++)
{
if(dataContent.rows[index].cells[columnNumber].firstChild.childNodes[1].tagName=="SPAN")
{
dataContent.rows[index].cells[columnNumber].firstChild.childNodes[1].innerHTML = dataContent.rows[index].cells[columnNumber].firstChild.childNodes[1].title;
}
else
if(dataContent.rows[index].cells[columnNumber].firstChild.childNodes[1].tagName=="INPUT")
{
dataContent.rows[index].cells[columnNumber].firstChild.childNodes[1].style.width = width-columnLeftOffset;
}
dataContent.rows[index].cells[columnNumber].style.width=width;
}
this.fixCellLabels();
}
this.fixHeaderScrolling = function()
{
header.scrollLeft = data.scrollLeft;
}
this.fixHeaderSortItem = function()
{
for(var index = 0; index < headerContent.rows[0].cells.length; index++)
{
if(headerContent.rows[0].cells[index].firstChild.childNodes[2]!=null)
headerContent.rows[0].cells[index].firstChild.childNodes[2].parentNode.removeChild(headerContent.rows[0].cells[index].firstChild.childNodes[2]);
}
var sortArrow =  document.createElement("<span>");
sortArrow.style.width = sortPointerOffset;
sortArrow.style.fontSize = sortArrowFontSize;
if(dataSource.getSortDirection()==asc)
sortArrow.innerHTML = ascPointer;
else
sortArrow.innerHTML = descPointer;
if (dataSource.getSortIndex()>=0)
headerContent.rows[0].cells[dataSource.getSortIndex()].firstChild.appendChild(sortArrow);
}
this.fixCellLabels = function(supposedRowId)
{
var headerWidth =  parseInt(header.style.width);
var headerContentWidth =  countDataCellsWidth()+stubColumnSize+parseInt(headerContent.rows[0].cells[headerContent.rows[0].cells.length-1].style.borderRightWidth);
if(headerWidth>headerContentWidth)
{
headerContent.rows[0].cells[headerContent.rows[0].cells.length-1].style.width = (headerWidth-headerContentWidth-stubScrollWidth)+stubColumnSize;
if(data.childNodes.length==2)
{
var addTable = data.childNodes[0];
addTable.rows[0].cells[addTable.rows[0].cells.length-1].style.width = (headerWidth - headerContentWidth-stubScrollWidth)+stubColumnSize;
}
for(var index=0; index<dataContent.rows.length; index++)
{
var stubDataCell =  dataContent.rows[index].cells[dataContent.rows[index].cells.length-1];
stubDataCell.style.width = (headerWidth - headerContentWidth-stubScrollWidth)+stubColumnSize;
}
}
else
if(headerWidth<headerContentWidth)
{
headerContent.rows[0].cells[headerContent.rows[0].cells.length-1].style.width = stubColumnSize;
if(data.childNodes.length==2)
{
var addTable = data.childNodes[0];
addTable.rows[0].cells[addTable.rows[0].cells.length-1].style.width = stubColumnSize;
}
for(var index=0; index<dataContent.rows.length; index++)
{
var stubDataCell =  dataContent.rows[index].cells[dataContent.rows[index].cells.length-1];
stubDataCell.style.width = stubColumnSize;
}
}
var totalGridWidth =  countGridWidth();
headerContent.style.width = totalGridWidth;
dataContent.style.width = totalGridWidth;
if(data.childNodes.length==2)
data.childNodes[0].style.width = totalGridWidth;
for(var index=0; index < headerContent.rows[0].cells.length-1; index++)
{
var width = parseInt(headerContent.rows[0].cells[index].style.width);
var actualWidth = headerContent.rows[0].cells[index].offsetWidth - parseInt(headerContent.rows[0].cells[index].style.borderRightWidth);
if(actualWidth > width)
{
if(dataSource.getSortIndex()!=index)
headerContent.rows[0].cells[index].firstChild.childNodes[1].innerHTML = junkTextToWSize(headerContent.rows[0].cells[index].firstChild.childNodes[1].title,width-columnLeftOffset,styleHeaderCellData);
else
headerContent.rows[0].cells[index].firstChild.childNodes[1].innerHTML = junkTextToWSize(headerContent.rows[0].cells[index].firstChild.childNodes[1].title,width-(columnLeftOffset+sortPointerOffset),styleHeaderCellData);
}
}
if(dataContent.rows.length>0)
{
var supposedIndex = -1;
for(var index=0; index < dataContent.rows[0].cells.length-1; index++)
{
var width = parseInt(dataContent.rows[0].cells[index].style.width);
var actualWidth = dataContent.rows[0].cells[index].offsetWidth - parseInt(dataContent.rows[0].cells[index].style.borderRightWidth);
if(actualWidth > width)
{
if(supposedRowId!=null)
{
if(supposedIndex == -1)
{
for(var index3=0; index3 < dataContent.rows.length; index3++)
{
if(dataContent.rows[index3].rowId == supposedRowId)
{
supposedIndex = index3;
break;
}
}
}
if(dataContent.rows[supposedIndex].cells[index].firstChild.childNodes[1].tagName=="SPAN")
dataContent.rows[supposedIndex].cells[index].firstChild.childNodes[1].innerHTML = junkTextToWSize(dataContent.rows[supposedIndex].cells[index].firstChild.childNodes[1].title,width-columnLeftOffset,(supposedIndex % 2 != 0)?styleCellAlterData:styleCellData);
else
if(dataContent.rows[supposedIndex].cells[index].firstChild.childNodes[1].tagName=="INPUT")
continue;
if((dataContent.rows[0].cells[index].offsetWidth - parseInt(dataContent.rows[0].cells[index].style.borderRightWidth))<= width)
{
continue;
}
}
for(var index1 = 0; index1 < dataContent.rows.length; index1++ )
{
if(supposedIndex == index1)
continue;
if(dataContent.rows[index1].cells[index].firstChild.childNodes[1].tagName=="SPAN")
dataContent.rows[index1].cells[index].firstChild.childNodes[1].innerHTML = junkTextToWSize(dataContent.rows[index1].cells[index].firstChild.childNodes[1].title,width-columnLeftOffset,(index1 % 2 != 0)?styleCellAlterData:styleCellData);
else
if(dataContent.rows[index1].cells[index].firstChild.childNodes[1].tagName=="INPUT")
continue;
if((dataContent.rows[0].cells[index].offsetWidth - parseInt(dataContent.rows[0].cells[index].style.borderRightWidth))<= width)
{
break;
}
}
}
}
}
}
this.changeColumnOrder = function(sourceOrder,destinationOrder)
{
var sourceColumn =  headerContent.rows[0].cells[sourceOrder];
var destinationColumn = headerContent.rows[0].insertCell(destinationOrder);
for(var index=0; index<sourceColumn.childNodes.length; index++)
{
destinationColumn.appendChild(sourceColumn.childNodes[index]);
}
destinationColumn.onmousedown = this.startDragColumnEventHandler;
destinationColumn.ondblclick = this.sortEventHandler;
destinationColumn.oncontextmenu = this.gridContextMenuClickedEventHandler;
destinationColumn.style.cssText = sourceColumn.style.cssText;
destinationColumn.style.width = sourceColumn.style.width;
if(destinationOrder>sourceOrder)
headerContent.rows[0].deleteCell(sourceOrder);
else
headerContent.rows[0].deleteCell(sourceOrder+1);
for(var index=0; index < headerContent.rows[0].cells.length; index++ )
{
if(headerContent.rows[0].cells[index].firstChild.childNodes[2]!=null)
{
dataSource.setSortIndex(index)
break;
}
}
if(data.childNodes.length==2)
{
var addTable = data.childNodes[0];
var sourceColumn = addTable.rows[0].cells[sourceOrder];
var destinationColumn = addTable.rows[0].insertCell(destinationOrder);
for(var index=0; index<sourceColumn.childNodes.length; index++)
{
destinationColumn.appendChild(sourceColumn.childNodes[index]);
}
destinationColumn.style.cssText = sourceColumn.style.cssText;
destinationColumn.style.width = sourceColumn.style.width;
if(destinationOrder>sourceOrder)
addTable.rows[0].deleteCell(sourceOrder);
else
addTable.rows[0].deleteCell(sourceOrder+1);
}
for(var index=0; index<dataContent.rows.length;index++)
{
var sourceColumn = dataContent.rows[index].cells[sourceOrder];
var destinationColumn = dataContent.rows[index].insertCell(destinationOrder);
for(var index1=0; index1<sourceColumn.childNodes.length; index1++)
{
destinationColumn.appendChild(sourceColumn.childNodes[index1]);
}
destinationColumn.style.cssText = sourceColumn.style.cssText;
destinationColumn.style.width = sourceColumn.style.width;
if(destinationOrder>sourceOrder)
dataContent.rows[index].deleteCell(sourceOrder);
else
dataContent.rows[index].deleteCell(sourceOrder+1);
}
}
function countGridWidth()
{
var width=0;
for(var index=0;index<headerContent.rows[0].cells.length;index++)
{
var borderWidth  = parseInt(headerContent.rows[0].cells[index].style.borderRightWidth);
borderWidth = isNaN(borderWidth)?0:borderWidth;
width+=parseInt(headerContent.rows[0].cells[index].style.width)+borderWidth;
}
return width;
}
function countDataCellsWidth()
{
var width=0;
for(var index=0;index<headerContent.rows[0].cells.length-1;index++)
{
var borderWidth  = parseInt(headerContent.rows[0].cells[index].style.borderRightWidth);
borderWidth = isNaN(borderWidth)?0:borderWidth;
width+=parseInt(headerContent.rows[0].cells[index].style.width)+borderWidth;
}
return width;
}
this.addHeaderItem = function(headerText)
{
if(headerContent.rows.length==0)
headerContent.insertRow(-1);
if(headerContent.rows[0].cells.length==0)
{
var stubCell = headerContent.rows[0].insertCell(-1);
stubCell.style.cssText = styleStubHeaderCellData
stubCell.style.width = stubColumnSize;
stubCell.oncontextmenu = this.gridContextMenuClickedEventHandler;
var holder = document.createElement("<span>");
holder.style.whiteSpace = "nowrap";
var resizeCol = document.createElement("<span>");
resizeCol.innerHTML="&nbsp;";
resizeCol.style.cursor=headerResizePointer;
resizeCol.style.width=columnLeftOffset;
resizeCol.onmousedown= this.startResizeColumnEventHandler;
resizeCol.ondblclick = function(){event.cancelBubble=true;};
holder.appendChild(resizeCol);
var headerEntry = document.createElement("<span>");
headerEntry.innerHTML = "&nbsp;";
holder.appendChild(headerEntry);
stubCell.appendChild(holder);
}
var cell = headerContent.rows[0].insertCell(headerContent.rows[0].cells.length-1);
var width = (columnsWSize[cell.cellIndex]==null)?defaultColumnSize:columnsWSize[cell.cellIndex];
if(width<minColumnSize)
width = minColumnSize;
cell.style.cssText = styleHeaderCellData
cell.style.width = width;
cell.onmousedown = this.startDragColumnEventHandler;
cell.ondblclick = this.sortEventHandler;
cell.oncontextmenu = this.gridContextMenuClickedEventHandler;
var holder = document.createElement("<span>");
holder.style.whiteSpace = "nowrap";
var resizeCol = document.createElement("<span>");
resizeCol.innerHTML="&nbsp;";
resizeCol.style.width=columnLeftOffset;
resizeCol.style.cursor= headerResizePointer;
resizeCol.ondblclick = function(){event.cancelBubble=true;};
resizeCol.onmousedown= this.startResizeColumnEventHandler;
holder.appendChild(resizeCol);
var headerEntry = document.createElement("<span>");
headerEntry.title = headerText;
headerEntry.innerHTML = headerText;
holder.appendChild(headerEntry);
cell.appendChild(holder);
}
this.addRowItem = function(rowData)
{
var row = dataContent.insertRow(-1);
row.rowId = rowData.rowId;
row.oncontextmenu = this.rowMenuClickedEventHandler;
var isAlter = false;
if(row.rowIndex % 2 != 0)
isAlter = true;
for(var index=0; index < headerContent.rows[0].cells.length-1; index++)
{
var width = (columnsWSize[index]==null)?defaultColumnSize:columnsWSize[index];
if(width<minColumnSize)
width = minColumnSize;
var cell = row.insertCell(-1);
cell.style.cssText =(isAlter)?styleCellAlterData:styleCellData;
cell.style.width = width;
var holder = document.createElement("<span>");
holder.style.whiteSpace = "nowrap";
var offsetItem  = document.createElement("<span>");
offsetItem.innerHTML = "&nbsp;";
offsetItem.style.width = columnLeftOffset;
holder.appendChild(offsetItem);
var dataEntry = document.createElement("<span>");
dataEntry.innerHTML = (rowData[index]==null)?" ":rowData[index];
dataEntry.title=(rowData[index]==null)?"":rowData[index];
holder.appendChild(dataEntry);
cell.appendChild(holder);
}
var stubCell = dataContent.rows[dataContent.rows.length-1].insertCell(-1);
stubCell.style.cssText =(isAlter)?styleStubCellAlterData:styleStubCellData;
stubCell.style.width=stubColumnSize;
var holder = document.createElement("<span>");
holder.style.whiteSpace = "nowrap";
offsetItem = document.createElement("<span>");
offsetItem.innerHTML = "&nbsp;";
offsetItem.style.width = columnLeftOffset;
holder.appendChild(offsetItem);
stubCell.appendChild(holder);
}
this.clearView = function()
{
if(headerContent.rows.length>0)
headerContent.deleteRow();
while(dataContent.rows.length!=0)
{
dataContent.deleteRow();
}
}
}
function MenuView(menuItems)
{
var menuContent = document.createElement("table");
menuContent.border='0';
menuContent.cellspacing='0';
menuContent.cellpadding='0';
menuContent.onselectstart='return false;';
menuContent.oncontextmenu='return false;';
document.body.appendChild(menuContent);
menuContent.style.cssText = styleMenu;
menuContent.style.display = "none";
menuContent.style.position = "absolute";
var thisRef = this;
for(key in menuItems)
{
var menuItem = menuContent.insertRow(-1).insertCell(-1);
menuItem.innerHTML = key;
menuItem.onclick = function()
{
menuItems[this.innerHTML]();
menuContent.style.display = 'none';
}
menuItem.style.cssText = styleMenuItem;
}
this.onMouseMove = function()
{
if(event.srcElement.tagName=="TD")
{
thisRef.select(event.srcElement.parentNode.rowIndex);
}
}
this.onMouseLeave = function()
{
if(event.srcElement.tagName=="TABLE")
{
thisRef.deselect();
}
}
menuContent.onmousemove = this.onMouseMove;
menuContent.onmouseleave = this.onMouseLeave;
this.show = function()
{
menuContent.style.display = "inline";
menuContent.style.left = event.clientX;
menuContent.style.top = event.clientY;
}
this.hide = function()
{
this.deselect();
menuContent.style.display = "none";
}
this.deselect = function()
{
for(index=0; index < menuContent.rows.length; index++)
{
menuContent.rows[index].cells[0].style.cssText = styleMenuItem;
}
}
this.select = function(index)
{
this.deselect();
menuContent.rows[index].cells[0].style.cssText = styleMenuSelectedItem;
}
}
function DataSource()
{
var dataHeaders = new Array();
var dataRows = new Array();
var sortDirection= asc;
var sortIndex = 0;
function sortItems(data1,data2)
{
if (sortIndex < 0)
return;
var data1Value = data1[sortIndex];
var data2Value = data2[sortIndex];
if(data1Value==null)
data1Value = "";
if(data2Value==null)
data2Value = "";
data1Value = data1Value.toUpperCase();
data2Value = data2Value.toUpperCase();
if(sortDirection==asc)
{
if(data1Value<data2Value)
return -1;
else
if(data1Value>data2Value)
return 1;
else
return 0;
}
else
{
if(data1Value>data2Value)
return -1;
else
if(data1Value<data2Value)
return 1;
else
return 0;
}
}
this.clear = function()
{
dataHeaders = new Array();
dataRows = new Array();
sortDirection= asc;
sortIndex = 0;
}
this.changeColumnOrder = function(sourceOrder, destinationOrder)
{
var sourceHeader  = dataHeaders[sourceOrder];
var newDataHeaders = new Array();
for(var index=0; index < dataHeaders.length; index++)
{
if(index == sourceOrder)
continue;
if(index == destinationOrder)
newDataHeaders.push(sourceHeader);
newDataHeaders.push(dataHeaders[index]);
}
if(destinationOrder==dataHeaders.length)
newDataHeaders.push(sourceHeader);
dataHeaders = newDataHeaders;
for(var index=0;index<dataRows.length;index++)
{
var dataRow = dataRows[index];
var sourceData = dataRow[sourceOrder];
var newDataRow = new Array();
for(var index1=0; index1<dataRow.length; index1++)
{
if(index1==sourceOrder)
continue;
if(index1 == destinationOrder)
newDataRow.push(sourceData);
newDataRow.push(dataRow[index1]);
}
if(destinationOrder==dataRow.length)
newDataRow.push(sourceData);
newDataRow.rowId = dataRow.rowId;
dataRows[index] = newDataRow;
}
}
this.updateRow = function(obj)
{
for(index=0; index < dataRows.length; index++)
{
if(dataRows[index].rowId==obj.id)
{
for(var index1=0;index1<dataRows[index].length;index1++)
{
dataRows[index][index1] = obj[index1];
}
}
}
}
this.removeRow = function(rowId)
{
for(index=0; index < dataRows.length; index++)
{
if(dataRows[index].rowId==rowId)
dataRows.splice(index,1);
}
}
this.getSortIndex = function()
{
return sortIndex;
}
this.setSortIndex = function(value)
{
sortIndex = value;
}
this.getSortDirection = function()
{
return sortDirection;
}
this.setSortDirection = function(value)
{
sortDirection = value;
}
this.addRowItem = function(rowId , arr)
{
if(maxRowsCount == dataRows.length)
alert("Unable to add row to the data source object due to the max number rows is "+maxRowsCount+".");
else{
for(var index=0; index<dataRows.length; index++)
{
if(dataRows[index].rowId == rowId)
{
alert("Unable to add row due to row Id - "+rowId+" already exists.");
return;
}
}
arr.rowId = rowId;
dataRows.push(arr);
}
}
this.addHeaderItem = function(headerText,colType,colsr)
{
dataHeaders.push(headerText);
columntype.push(colType);
columnSrc.push(colsr);
}
this.getRowItems = function()
{
return  dataRows.sort(sortItems);
}
this.getHeaderItems = function()
{
return dataHeaders;
}
}
function Controller(view , dataSource , grid)
{
var itemMenu = null;
var gridMenu = null;
var thisRef = this;
this.hideAllMenu  = function()
{
if(itemMenu!=null)
itemMenu.hide();
if(gridMenu!=null)
gridMenu.hide();
}
this.showItemMenu = function()
{
if(itemMenu!=null)
itemMenu.show();
}
this.showGridMenu = function()
{
if(gridMenu!=null)
gridMenu.show();
}
this.onSetItemMenu = function (menuItems)
{
itemMenu = new MenuView(menuItems);
}
this.onSetGridMenu = function(menuItems)
{
gridMenu = new MenuView(menuItems);
}
this.onDataBind = function()
{
view.dataBind();
}
this.onRemoveRow = function(rowId)
{
view.removeRow(rowId);
dataSource.removeRow(rowId);
}
this.onUpdateRow = function(rowID)
{
view.setGridUnselectedState();
view.setRowWriteState(rowID);
}
this.onAddRow = function()
{
view.setGridUnselectedState();
view.setRowAddState();
}
view.dataClickedEventHandler = function(e)
{
var ev=(e)?e:event;
thisRef.hideAllMenu();
view.setGridUnselectedState();
ev.cancelBubble = true;
}
view.rowUpdateKeyEnteredEventHandler = function(e)
{
var ev=(e)?e:event;
if(ev.keyCode == 13 )
{
var obj = view.saveUpdatedRowItem(this.rowId);
view.setRowReadState(this.rowId);
dataSource.updateRow(obj);
if(grid.onRowUpdated!=null)
grid.onRowUpdated(obj);
}
else
if(ev.keyCode == 27)
{
view.setRowReadState(this.rowId);
}
ev.cancelBubble = true;
}
view.rowUpdateClickedEventHandler = function(e)
{
var ev=(e)?e:event;
var obj = view.saveUpdatedRowItem(this.rowId);
view.setRowReadState(this.rowId);
dataSource.updateRow(this.rowId,obj);
if(grid.onRowUpdated!=null)
grid.onRowUpdated(obj);
ev.cancelBubble = true;
}
view.rowUpdateCancelClickedEventHandler = function(e)
{
var ev=(e)?e:event;
view.setRowReadState(this.rowId);
ev.cancelBubble = true;
}
view.rowAddClikedEventHandler = function(e)
{
var ev=(e)?e:event;
var obj = view.saveAddedRowItem();
view.setGridNotAddState();
if(grid.onRowAdded!=null)
grid.onRowAdded(obj);
ev.cancelBubble = true;
}
view.rowAddCancelClickedEventHandler = function(e)
{
var ev=(e)?e:event;
view.setGridNotAddState();
ev.cancelBubble = true;
}
view.rowAddKeyEnteredEventHandler = function(e)
{
var ev=(e)?e:event;
if(ev.keyCode == 13 )
{
var obj = view.saveAddedRowItem();
view.setGridNotAddState();
if(grid.onRowAdded!=null)
grid.onRowAdded(obj);
}
else
if(ev.keyCode == 27)
{
view.setGridNotAddState();
}
ev.cancelBubble = true;
}
view.rowAddMenuClickedEventHandler = function(e)
{
var ev=(e)?e:event;
ev.cancelBubble = true;
}
view.rowMenuClickedEventHandler = function(e, rowId)
{
var ev=(e)?e:event;
if(!view.isRowWriteState(this.rowId)){
thisRef.hideAllMenu();
thisRef.showItemMenu();
view.setGridUnselectedState();
view.setRowSelectedState(this.rowId);
}
ev.cancelBubble = true;
return false;
}
view.gridContextMenuClickedEventHandler = function(e)
{
var ev=(e)?e:event;
thisRef.hideAllMenu();
view.setGridUnselectedState();
thisRef.showGridMenu();
ev.cancelBubble = true;
return false;
}
view.sortEventHandler = function(e)
{
var ev=(e)?e:event;
ev.cancelBubble = true;
var columnIndex = this.cellIndex;
if(columnIndex == dataSource.getSortIndex())
{
if(dataSource.getSortDirection()==asc)
dataSource.setSortDirection(desc);
else
dataSource.setSortDirection(asc);
}
else{
dataSource.setSortIndex(columnIndex);
dataSource.setSortDirection(asc);
}
thisRef.hideAllMenu();
view.setGridUnselectedState();
view.sortItems();
ev.cancelBubble = true;
}
view.dataScrollEventHandler = function()
{
var ev=(e)?e:event;
thisRef.hideAllMenu();
view.setGridUnselectedState();
view.fixHeaderScrolling();
ev.cancelBubble = true;
}
view.startResizeColumnEventHandler = function(e)
{
var ev=(e)?e:event;
thisRef.hideAllMenu();
view.setGridUnselectedState();
function onResizeColumnEventHandler()
{
ev.cancelBubble = true;
if(!isGridChild(ev.srcElement))
{
this.click();
return;
}
if(this.parentNode.parentNode.cellIndex==0)
{
this.click();
return;
}
var sizableColumn = this.parentNode.parentNode.parentNode.cells[this.parentNode.parentNode.cellIndex-1];
var newWidth = parseInt(sizableColumn.style.width)+ev.screenX-this.previousX;
this.previousX = ev.screenX;
if(newWidth<minColumnSize)
newWidth = minColumnSize;
view.resizeColumn(sizableColumn.cellIndex,newWidth);
}
function onResizeLeaveColumnEventHandler()
{
var ev=(e)?e:event;
ev.cancelBubble = true;
this.onmousemove = null;
this.onclick= null;
this.releaseCapture();
}
if(event.button==1)
{
this.onmousemove = onResizeColumnEventHandler;
this.onclick= onResizeLeaveColumnEventHandler;
this.previousX = event.screenX
this.setCapture(false);
}
event.cancelBubble = true;
}
view.startDragColumnEventHandler = function(e)
{
var ev=(e)?e:event;
thisRef.hideAllMenu();
view.setGridUnselectedState();
function onPrepareDrag()
{
if(this.previous==null)
{
ev.cancelBubble = true;
this.previous  = ev.screenX;
}
var span = this.previous-ev.screenX;
if(span > pixelDelayDragDrop || span < -pixelDelayDragDrop)
{
this.onmousemove = onDragColumn;
this.previous = null;
}
}
function onDragColumn()
{
ev.cancelBubble = true;
if(!isGridChild(ev.srcElement))
{
this.newCellIndex = null;
this.click();
return;
}
this.newCellIndex =  view.dragColumn(this.cellIndex,ev.x);
}
function onDragColumnLeave()
{
ev.cancelBubble = true;
view.stopDragColumn(this.cellIndex);
this.onmousemove = null;
this.onclick = null;
this.releaseCapture();
var cellIndex = this.cellIndex;
var newCellIndex = this.newCellIndex;
if(newCellIndex!=null)
{
view.changeColumnOrder(cellIndex,newCellIndex);
dataSource.changeColumnOrder(cellIndex,newCellIndex);
}
this.newCellIndex = null;
}
if(ev.button==1)
{
this.setCapture(false);
this.onmousemove = onPrepareDrag;
this.onclick = onDragColumnLeave;
}
ev.cancelBubble = true;
}
view.bindEvents();
}
}
