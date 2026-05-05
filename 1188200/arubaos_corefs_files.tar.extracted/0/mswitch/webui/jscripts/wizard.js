function progBar( loadedColor, unloadedColor, barHeight, barWidth, borderColor ) {
this.loadedcolor='orange' ;
this.unloadedcolor='white';
this.barheight=10;
this.barwidth=350;
this.bordercolor='black';
if( loadedColor != null ) this.loadedcolor = loadedColor;
if( unloadedColor != null ) this.unloadedcolor = unloadedColor;
if( barHeight != null ) this.barheight = barHeight;
if( barWidth != null ) this.barwidth = barWidth;
if( borderColor != null ) this.bordercolor = borderColor;
this.w3c = (document.getElementById) ? true : false;
this.ns4 = (document.layers ) ? true : false;
this.ie4 = (document.all && !this.w3c ) ? true : false;
this.ie5 = (document.all && this.w3c ) ? true : false;
this.ns6 = (this.w3c && navigator.appName.indexOf("Netscape")>=0) ? true : false;
this.blocksize = ( this.barwidth - 2 ) / 100;
this.barheight = Math.max( 4, this.barheight );
this.loaded = 0;
this.perouter = 0;
this.images = new Array();
this.incrCount = function(prcnt){
this.loaded+=prcnt;
this.setCount();
}
this.decrCount = function(prcnt){
this.loaded-=prcnt;
this.setCount();
}
this.setCount = function(prcnt){
if( prcnt != null ) this.loaded = prcnt;
if(this.loaded<0)this.loaded=0;
if(this.loaded>=100){
this.loaded=100;
}
this.clipid(this.perdone, 0, this.blocksize*this.loaded, this.barheight-2, 0);
}
this.findlayer = function(name,doc){
var i,layer;
for(i=0;i<doc.layers.length;i++){
layer=doc.layers[i];
if(layer.name==name)return layer;
if(layer.document.layers.length>0)
if((layer=this.findlayer(name,layer.document))!=null)
return layer;
}
return null;
}
this.show = function( txt, id ) {
var pBarId = (id == null ) ? 'progressBar' : 'pBar_' + id;
var pb = document.getElementById( pBarId );
pb.innerHTML = txt;
}
this.progressBarInit = function( currStep, noPanels, id, customText ){
var pText = "";
if( currStep != null && noPanels != null )
pText = "Step " + (  currStep + 1 ) + " of " + noPanels;
else
pText = customText;
this.show( this.getHTML( pText, id ), id );
this.perouter=(this.ns4)?this.findlayer('perouter',document):(this.ie4)?document.all['perouter']:document.getElementById('perouter_'+id);
this.perdone=(this.ns4)?perouter.document.layers['perdone']:(this.ie4)?document.all['perdone']:document.getElementById('perdone_'+id);
this.clipid(this.perdone,0,0,this.barheight-2,0);
if(this.ns4)
this.perouter.visibility="show";
else
this.perouter.style.visibility="visible";
}
this.hidebar = function(){
}
this.clipid = function(id,t,r,b,l){
if(this.ns4){
id.clip.left=l;
id.clip.top=t;
id.clip.right=r;
id.clip.bottom=b;
}else id.style.width= parseInt(r) + "px";
}
this.getHTML = function( pText, id ) {
var txt='';
if(this.ns4){
txt+='<table cellpadding=0 cellspacing=0 border=0><tr><td>';
txt+= pText +"</td><td>";
txt+='<ilayer name="perouter" width="'+this.barwidth+'" height="'+this.barheight+'">';
txt+='<layer width="'+this.barwidth+'" height="'+this.barheight+'" bgcolor="'+this.bordercolor+'" top="0" left="0"></layer>';
txt+='<layer width="'+(this.barwidth-2)+'" height="'+(this.barheight-2)+'" bgcolor="'+this.unloadedcolor+'" top="1" left="1"></layer>';
txt+='<layer name="perdone" width="'+(this.barwidth-2)+'" height="'+(this.barheight-2)+'" bgcolor="'+this.loadedcolor+'" top="1" left="1"></layer>';
txt+='</ilayer>';
txt+='</td></tr></table>';
}else{
txt+='<table class="datatable"><tbody>';
txt+='<tr><td nowrap>'+pText+'</td><td>';
txt+='<div id="perouter_'+id+'" onmouseup="hidebar()" style="position:relative; visibility:hidden; background-color:'+this.bordercolor+'; width:'+this.barwidth+'px; height:'+this.barheight+'px;">';
txt+='<div style="position:absolute; top:1px; left:1px; width:'+(this.barwidth-2)+'px; height:'+(this.barheight-2)+'px; background-color:'+this.unloadedcolor+'; z-index:100; font-size:1px;"></div>';
txt+='<div id="perdone_'+id+'" style="position:absolute; top:1px; left:1px; width:0px; height:'+(this.barheight-2)+'px; background-color:'+this.loadedcolor+'; z-index:100; font-size:1px;"></div>';
txt+='</div>';
txt+='</td></tr></tbody></table>';
}
return txt;
}
}
function Wizard( parentObjName, noOfPanels ) {
this.noOfPanels  = noOfPanels;
this.noOfIncr    = 100 / this.noOfPanels;
this.wElem       = new Array();
this.progressBar = new progBar();
this.parentObj   = parentObjName;
this.currentStep = null;
this.referrer    = null;
this.refresher   = null;
this.jStep	 = null;
this.show = function( index ) {
var divHeight = parseInt( (window.screen.availHeight * 0.40 ) );
var htmlText = "";
htmlText += "<h2 class='sectiontitle'>Access Point Installation Wizard</h2>";
htmlText += "<div id='tabcontentscontainer'>";
htmlText += "<div class='genericcontainer'><table width='100%' class='datatable'><tbody>";
htmlText += "<tr><td width='60%'>" + this.constructHeader( index ) + "</td><td>";
htmlText += "<div id='progressBar'></div></td></tr>";
htmlText += "<tr><td>&nbsp;</td></tr>";
htmlText += "<tr><td colspan='2'>" + this.constructBody( index ) + "</td></tr>";
htmlText += "<tr><td><div id='status'></div></td><td>" + this.constructFooter( index ) + "</td></tr>";
htmlText += "</tbody></table>";
htmlText += "</div></div>";
var vm = document.getElementById( 'displayArea' );
vm.innerHTML = htmlText;
WebUtil.show( 'displayArea', true );
this.progressBar.progressBarInit( this.currentStep, this.noOfPanels );
this.progressBar.setCount( ((this.currentStep + 1) * this.noOfIncr) );
var pBody = document.getElementById('pBody');
if( pBody.offsetHeight < divHeight )
pBody.style.height = divHeight + "px";
}
this.constructHeader = function( index ) {
var htmlText = "";
htmlText += "<div class='containerheader'><h3 class='sectiontitle'>";
htmlText += this.wElem[index].wHeader;
htmlText += "</h3></div>";
return htmlText;
}
this.constructBody = function( index ) {
var htmlText = "";
htmlText += "<div id='pBody' class='groupcontainer'><br />";
htmlText += this.wElem[index].wBody;
htmlText += "</div>";
return htmlText;
}
this.constructFooter = function( index ) {
var htmlText = "";
var btnList  = this.wElem[index].wFooter.split(',');
var btnNavs  = this.wElem[index].wNavigate.split(',');
var colParam = "width='" + parseInt( 100 / btnList.length ) + "%'";
htmlText += "<div id='pFooter'>";
htmlText += "<table class='datatable' align='right' width='100%'><tbody><tr>";
for( var index = 0; index < btnList.length; index++ ) {
if( btnList[index] == 'e' )
htmlText += "<td " + colParam + ">&nbsp;</td>";
else {
var btnDesc = this.btnDescription( btnList[index], btnNavs[index], index );
htmlText += "<td " + colParam + ">";
htmlText += "<input type='button' class='button' ";
htmlText += "value='" + btnDesc.value + "' ";
htmlText += "name='" + btnDesc.name + "' ";
htmlText += "onClick='" + btnDesc.handler + "' ";
htmlText += "style='width:75px' />";
htmlText += "</td>";
}
}
htmlText += "</tr></tbody></table>";
htmlText += "</div>";
return htmlText;
}
this.addElement = function( headerStr, bodyStr, footerStr, navStr, popFunc, valFunc ) {
var wLength = this.wElem.length;
this.wElem[wLength] = new Object();
this.wElem[wLength].wHeader   = headerStr;
this.wElem[wLength].wBody     = bodyStr;
this.wElem[wLength].wFooter   = footerStr;
this.wElem[wLength].wNavigate = navStr;
this.wElem[wLength].wPopulate = popFunc;
this.wElem[wLength].wValidate = valFunc;
this.wElem[wLength].wReferrer = null;
}
this.btnDescription = function( btnCode, id, index ) {
var btnDescription = new Object();
btnDescription.handler = this.parentObj + ".setStep(";
btnDescription.handler += (id != 'e' ) ? id : this.parentObj + ".jStep";
btnDescription.handler +=  ","+index+")";
switch( btnCode ) {
case 'ne':
btnDescription.name    = 'btn_next';
btnDescription.value   = ' Next ';
break;
case 'ba':
btnDescription.name    = 'btn_back';
btnDescription.value   = ' Back ';
break;
case 'ye':
btnDescription.name    = 'btn_yes';
btnDescription.value   = ' Yes ';
break;
case 'no':
btnDescription.name    = 'btn_no';
btnDescription.value   = ' No ';
break;
case 'fi':
btnDescription.name    = 'btn_finish';
btnDescription.value   = ' Finish ';
break;
case 'ca':
btnDescription.name    = 'btn_cancel';
btnDescription.value   = ' Cancel ';
btnDescription.handler = 'window.location.href="ap_wizard.html"';
break;
case 'do':
btnDescription.name    = 'btn_done';
btnDescription.value   = ' Done ';
btnDescription.handler = 'window.location.href="wlan_new.html"';
break;
case 'pr':
btnDescription.name    = 'btn_print';
btnDescription.value   = ' Print ';
btnDescription.handler = 'window.print()';
break;
default:
btnDescription.name    = 'btn_default';
btnDescription.value   = ' Default ';
break;
}
return btnDescription;
}
this.setStep = function( stepNo, btnId ) {
if( ( this.wElem[this.currentStep].wValidate[btnId] != null ) && ( stepNo > this.currentStep  || stepNo == null ) ) {
this.wElem[this.currentStep].wValidate[btnId]();
this.stopRefresh();
if( this.jStep != null )
this.currentStep = this.jStep;
}
else if( stepNo != null && stepNo <= this.noOfPanels )
this.currentStep = stepNo;
this.checkStep();
}
this.checkStep = function() {
if( this.currentStep == null )
this.currentStep = 0;
this.show( this.currentStep );
if( this.wElem[this.currentStep].wPopulate != null ) {
this.wElem[this.currentStep].wPopulate();
this.jStep = null;
}
}
this.stopRefresh = function() {
if( this.refresher )
clearTimeout( this.refresher );
}
this.enableNext = function( enFlag ) {
document.getElementsByName('btn_next')[0].disabled = !enFlag;
}
this.autoHeightAdjust = function( divArea ) {
var pArea = null;
if( divArea != null )
pArea = document.getElementById( divArea );
var pBody = document.getElementById('pBody');
var divHeight = parseInt( (window.screen.availHeight * 0.40 ) );
var debugMsg = "DEBUG: [this.autoHeightAdjust]";
debugMsg += "\ndivArea: " + divArea + "[" + pArea.offsetHeight + "]";
debugMsg += "\npBody: pBody [" + pBody.offsetHeight + "]";
debugMsg += "\ndivArea length: " + divHeight;
if( pArea != null )
pBody.style.height = ( pArea.offsetHeight > pBody.offsetHeight ) ? ( 50 + pArea.offsetHeight ) + "px" : pBody.offsetHeight + "px";
if( pBody.offsetHeight < divHeight )
pBody.style.height = divHeight + "px";
}
}
