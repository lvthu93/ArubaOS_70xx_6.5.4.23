var OLloaded=0,pmCnt=1,pMtr=new Array();
var OLpct=new Array("83%","67%","83%","100%","117%","150%","200%","267%");
var OLbubblePI=0,OLdebugPI=0,OLdraggablePI=0,OLovertwoPI=0,OLshadowPI=0;
registerCommands(
'inarray,caparray,caption,sticky,followmouse,background,noclose,mouseoff,right,left,center,'
+'offsetx,offsety,fgcolor,bgcolor,cgcolor,textcolor,capcolor,closecolor,width,wrap,height,'
+'border,base,status,autostatus,autostatuscap,snapx,snapy,fixx,fixy,relx,rely,midx,midy,'
+'scroll,ref,refc,refp,refx,refy,fgbackground,bgbackground,cgbackground,padx,pady,fullhtml,'
+'below,above,vcenter,capicon,textfont,captionfont,closefont,textsize,captionsize,closesize,'
+'frame,timeout,function,delay,hauto,vauto,nojustx,nojusty,closetext,closeclick,closetitle,'
+'fgclass,bgclass,cgclass,textfontclass,captionfontclass,closefontclass');
if(typeof ol_fgcolor=='undefined')var ol_fgcolor="#CCCCFF";
if(typeof ol_bgcolor=='undefined')var ol_bgcolor="#333399";
if(typeof ol_cgcolor=='undefined')var ol_cgcolor="#333399";
if(typeof ol_textcolor=='undefined')var ol_textcolor="#000000";
if(typeof ol_capcolor=='undefined')var ol_capcolor="#FFFFFF";
if(typeof ol_closecolor=='undefined')var ol_closecolor="#EEEEFF";
if(typeof ol_textfont=='undefined')var ol_textfont="Verdana,Arial,Helvetica";
if(typeof ol_captionfont=='undefined')var ol_captionfont="Verdana,Arial,Helvetica";
if(typeof ol_closefont=='undefined')var ol_closefont="Verdana,Arial,Helvetica";
if(typeof ol_textsize=='undefined')var ol_textsize="1";
if(typeof ol_captionsize=='undefined')var ol_captionsize="1";
if(typeof ol_closesize=='undefined')var ol_closesize="1";
if(typeof ol_fgclass=='undefined')var ol_fgclass="olfg";
if(typeof ol_bgclass=='undefined')var ol_bgclass="olbg";
if(typeof ol_cgclass=='undefined')var ol_cgclass="olcg";
if(typeof ol_textfontclass=='undefined')var ol_textfontclass="oltextfont";
if(typeof ol_captionfontclass=='undefined')var ol_captionfontclass="olcaptionfont";
if(typeof ol_closefontclass=='undefined')var ol_closefontclass="olclosefont";
if(typeof ol_close=='undefined')var ol_close="Close";
if(typeof ol_closeclick=='undefined')var ol_closeclick=1;
if(typeof ol_closetitle=='undefined')var ol_closetitle="Click to Close";
if(typeof ol_text=='undefined')var ol_text="Default Text";
if(typeof ol_background=='undefined')var ol_background="";
if(typeof ol_cap=='undefined')var ol_cap="";
if(typeof ol_width=='undefined')var ol_width="300";
if(typeof ol_wrap=='undefined')var ol_wrap=0;
if(typeof ol_height=='undefined')var ol_height= -1;
if(typeof ol_border=='undefined')var ol_border="1";
if(typeof ol_base=='undefined')var ol_base="0";
if(typeof ol_offsetx=='undefined')var ol_offsetx=10;
if(typeof ol_offsety=='undefined')var ol_offsety=10;
if(typeof ol_sticky=='undefined')var ol_sticky=0;
if(typeof ol_followmouse=='undefined')var ol_followmouse=1;
if(typeof ol_noclose=='undefined')var ol_noclose=0;
if(typeof ol_mouseoff=='undefined')var ol_mouseoff=0;
if(typeof ol_hpos=='undefined')var ol_hpos=RIGHT;
if(typeof ol_vpos=='undefined')var ol_vpos=BELOW;
if(typeof ol_status=='undefined')var ol_status="";
if(typeof ol_autostatus=='undefined')var ol_autostatus=0;
if(typeof ol_snapx=='undefined')var ol_snapx=0;
if(typeof ol_snapy=='undefined')var ol_snapy=0;
if(typeof ol_fixx=='undefined')var ol_fixx= -1;
if(typeof ol_fixy=='undefined')var ol_fixy= -1;
if(typeof ol_relx=='undefined')var ol_relx=null;
if(typeof ol_rely=='undefined')var ol_rely=null;
if(typeof ol_midx=='undefined')var ol_midx=null;
if(typeof ol_midy=='undefined')var ol_midy=null;
if(typeof ol_scroll=='undefined')var ol_scroll=0;
if(typeof ol_ref=='undefined')var ol_ref="";
if(typeof ol_refc=='undefined')var ol_refc='LR';
if(typeof ol_refp=='undefined')var ol_refp='UR';
if(typeof ol_refx=='undefined')var ol_refx=0;
if(typeof ol_refy=='undefined')var ol_refy=0;
if(typeof ol_fgbackground=='undefined')var ol_fgbackground="";
if(typeof ol_bgbackground=='undefined')var ol_bgbackground="";
if(typeof ol_cgbackground=='undefined')var ol_cgbackground="";
if(typeof ol_padxl=='undefined')var ol_padxl=1;
if(typeof ol_padxr=='undefined')var ol_padxr=1;
if(typeof ol_padyt=='undefined')var ol_padyt=1;
if(typeof ol_padyb=='undefined')var ol_padyb=1;
if(typeof ol_fullhtml=='undefined')var ol_fullhtml=0;
if(typeof ol_capicon=='undefined')var ol_capicon="";
if(typeof ol_frame=='undefined')var ol_frame=self;
if(typeof ol_timeout=='undefined')var ol_timeout=0;
if(typeof ol_function=='undefined')var ol_function=null;
if(typeof ol_delay=='undefined')var ol_delay=0;
if(typeof ol_hauto=='undefined')var ol_hauto=0;
if(typeof ol_vauto=='undefined')var ol_vauto=0;
if(typeof ol_nojustx=='undefined')var ol_nojustx=0;
if(typeof ol_nojusty=='undefined')var ol_nojusty=0;
if(typeof ol_texts=='undefined')var ol_texts=new Array("Text 0","Text 1");
if(typeof ol_caps=='undefined')var ol_caps=new Array("Caption 0","Caption 1");
var o3_text="",o3_cap="",o3_sticky=0,o3_followmouse=1,o3_background="",o3_noclose=0;
var o3_mouseoff=0,o3_hpos=RIGHT,o3_offsetx=10,o3_offsety=10,o3_fgcolor="",o3_bgcolor="";
var o3_cgcolor="",o3_textcolor="",o3_capcolor="",o3_closecolor="",o3_width=200,o3_wrap=0;
var o3_height= -1,o3_border=1,o3_base=0,o3_status="",o3_autostatus=0,o3_snapx=0,o3_snapy=0;
var o3_fixx= -1,o3_fixy= -1,o3_relx=null,o3_rely=null,o3_midx=null,o3_midy=null,o3_scroll=0;
var o3_ref="",o3_refc='UL',o3_refp='UL',o3_refx=0,o3_refy=0,o3_fgbackground="";
var o3_bgbackground="",o3_cgbackground="",o3_padxl=0,o3_padxr=0,o3_padyt=0,o3_padyb=0;
var o3_fullhtml=0,o3_vpos=BELOW,o3_capicon="",o3_textfont="Verdana,Arial,Helvetica";
var o3_captionfont="Verdana,Arial,Helvetica",o3_closefont="Verdana,Arial,Helvetica";
var o3_textsize="1",o3_captionsize="1",o3_closesize="1",o3_frame=self,o3_timeout=0;
var o3_function=null,o3_delay=0,o3_hauto=0,o3_vauto=0,o3_nojustx=0,o3_nojusty=0;
var o3_close="Close",o3_closeclick=0,o3_closetitle="",o3_fgclass="",o3_bgclass="";
var o3_cgclass="",o3_textfontclass="",o3_captionfontclass="",o3_closefontclass="";
var o3_x=0,o3_y=0,o3_showingsticky=0,o3_allowmove=0,o3_removecounter=0;
var o3_delayid=0,o3_timerid=0,o3_showid=0,oMMv;
var over=null,fnRef,hSwitch;
var OLns4=(navigator.appName=='Netscape'&&parseInt(navigator.appVersion)==4);
var OLns6=(document.getElementById)?true:false;
var OLie4=(document.all)?true:false;
var OLieM=(OLie4&&navigator.userAgent.indexOf('Mac')>=0)?true:false;
var OLieS=(OLie4&&navigator.userAgent.indexOf('Safari')>=0)?true:false;
var OLieK=(OLie4&&navigator.userAgent.indexOf('Konqueror')>=0)?true:false;
var OLopr=(navigator.userAgent.indexOf('Opera')>=0)?true:false;
var OLop7=(navigator.userAgent.indexOf('Opera 7')>=0||
navigator.userAgent.indexOf('Opera/7')>=0)?true:false;
if(OLopr&&!OLop7){OLns4=OLns6=OLie4=false;}
if(OLieM&&(OLieS||OLieK||OLopr))OLieM=false;
var docRoot='document.body';
var OLie5=false;
if(OLie4){
if(navigator.userAgent.indexOf('MSIE 5')>0||navigator.userAgent.indexOf('MSIE 6')>0){
if(typeof document.compatMode!='undefined'&&document.compatMode=='CSS1Compat')
docRoot='document.documentElement';
OLie5=true;
}
OLns6=false;
}
if(OLns4)window.onresize=function(){location.reload();}
var OLchkMseCapture=true,capExtent;
if(OLns4||OLie4||OLns6)OLmouseCapture();
else{overlib=nd=cClick=OLpageDefaults=no_overlib;ver3fix=true;}
function overlib(){
if(!OLloaded)return;
if(OLchkMseCapture)OLmouseCapture();
if(over)cClick();
o3_text=ol_text;
o3_cap=ol_cap;
o3_sticky=ol_sticky;
o3_followmouse=ol_followmouse;
o3_background=ol_background;
o3_noclose=ol_noclose;
o3_mouseoff=ol_mouseoff;
o3_hpos=ol_hpos;
o3_offsetx=ol_offsetx;
o3_offsety=ol_offsety;
o3_fgcolor=ol_fgcolor;
o3_bgcolor=ol_bgcolor;
o3_cgcolor=ol_cgcolor;
o3_textcolor=ol_textcolor;
o3_capcolor=ol_capcolor;
o3_closecolor=ol_closecolor;
o3_width=ol_width;
o3_wrap=ol_wrap;
o3_height=ol_height;
o3_border=ol_border;
o3_base=ol_base;
o3_status=ol_status;
o3_autostatus=ol_autostatus;
o3_snapx=ol_snapx;
o3_snapy=ol_snapy;
o3_fixx=ol_fixx;
o3_fixy=ol_fixy;
o3_relx=ol_relx;
o3_rely=ol_rely;
o3_midx=ol_midx;
o3_midy=ol_midy;
o3_scroll=ol_scroll;
o3_ref=ol_ref;
o3_refc=ol_refc;
o3_refp=ol_refp;
o3_refx=ol_refx;
o3_refy=ol_refy;
o3_fgbackground=ol_fgbackground;
o3_bgbackground=ol_bgbackground;
o3_cgbackground=ol_cgbackground;
o3_padxl=ol_padxl;
o3_padxr=ol_padxr;
o3_padyt=ol_padyt;
o3_padyb=ol_padyb;
o3_fullhtml=ol_fullhtml;
o3_vpos=ol_vpos;
o3_capicon=ol_capicon;
o3_textfont=ol_textfont;
o3_captionfont=ol_captionfont;
o3_closefont=ol_closefont;
o3_textsize=ol_textsize;
o3_captionsize=ol_captionsize;
o3_closesize=ol_closesize;
o3_timeout=ol_timeout;
o3_function=ol_function;
o3_delay=ol_delay;
o3_hauto=ol_hauto;
o3_vauto=ol_vauto;
o3_nojustx=ol_nojustx;
o3_nojusty=ol_nojusty;
o3_close=ol_close;
o3_closeclick=ol_closeclick;
o3_closetitle=ol_closetitle;
o3_fgclass=ol_fgclass;
o3_bgclass=ol_bgclass;
o3_cgclass=ol_cgclass;
o3_textfontclass=ol_textfontclass;
o3_captionfontclass=ol_captionfontclass;
o3_closefontclass=ol_closefontclass;
setRunTimeVariables();
fnRef="";
hSwitch=false;
o3_frame=ol_frame;
if(OLns4)over=o3_frame.document.layers['overDiv'];
else if(OLie4)over=o3_frame.document.all['overDiv'];
else if(OLns6)over=o3_frame.document.getElementById("overDiv");
OLparseTokens('o3_',overlib.arguments);
if(OLbubblePI&&o3_bubble)chkForBubbleEffect();
if(OLdebugPI&&o3_allowdebug!="")setCanShowParm(o3_allowdebug);
if(OLshadowPI&&o3_shadow)getShadowLyrRef();
if(o3_delay==0){
return OLmain();
}else{
o3_delayid=setTimeout("OLmain()",o3_delay);
if(o3_autostatus==2&&o3_cap!="")o3_status=o3_cap;
else if(o3_autostatus==1&&o3_text!="")o3_status=o3_text;
if(o3_status!=""){self.status=o3_status;return true;}
}
}
function nd(time){
if(OLloaded){
if(time&&!o3_delay){
if(o3_timerid>0)clearTimeout(o3_timerid);
o3_timerid=setTimeout("cClick()",(o3_timeout=time));
}else{
if(o3_removecounter>=1)o3_showingsticky=0;
if(OLns4||OLie4||OLns6){
if(o3_showingsticky==0){
o3_allowmove=0;
if((OLshadowPI)&&bkdrop)hideObject(bkdrop);
if(over!=null)hideObject(over);
}else{
o3_removecounter++;
}
}
}
}
return true;
}
function cClick(){
if(OLloaded){
if((OLshadowPI)&&bkdrop)hideObject(bkdrop);
hideObject(over);
o3_showingsticky=0;
}
return false;
}
function OLpageDefaults(){
OLparseTokens('ol_',OLpageDefaults.arguments);
}
function OLmain() {
var layerhtml,sTyp;
o3_delay=0;
if(OLdraggablePI){
if(o3_draggable&&o3_sticky&&(o3_frame==self)){
if(!o3_dragging) initDrag();
}else{
if(o3_dragging)clearDrag();
}
}
if(o3_frame==self){
if(o3_noclose)opt_MOUSEOFF(0);
else if(o3_mouseoff)opt_MOUSEOFF(1);
}
if(o3_background!=''||o3_fullhtml){
layerhtml=ol_content_background(o3_text,o3_background,o3_fullhtml);
}else{
if(o3_fgbackground!=''){
o3_fgbackground=' background="'+o3_fgbackground+'"';
}
if(o3_bgbackground!=''){
o3_bgbackground=' background="'+o3_bgbackground+'"';
}
if(o3_cgbackground!=''){
o3_cgbackground=' background="'+o3_cgbackground+'"';
}
if(o3_fgcolor!=''){
o3_fgcolor=' bgcolor="'+o3_fgcolor+'"';
}
if(o3_bgcolor!=''){
o3_bgcolor=' bgcolor="'+o3_bgcolor+'"';
}
if(o3_cgcolor!=''){
o3_cgcolor=' bgcolor="'+o3_cgcolor+'"';
}
if(o3_height>0){
o3_height=' height="'+o3_height+'"';
}else{
o3_height='';
}
if(o3_cap==""){
layerhtml=ol_content_simple(o3_text);
}else{
if(o3_sticky){
layerhtml=ol_content_caption(o3_text,o3_cap,o3_close);
}else{
layerhtml=ol_content_caption(o3_text,o3_cap,"");
}
}
}
if(o3_sticky){
if(o3_timerid>0){
clearTimeout(o3_timerid);
o3_timerid=0;
}
o3_showingsticky=1;
o3_removecounter=0;
}
if(o3_wrap&&!o3_fullhtml){
if(OLie4)repositionTo(over,
eval('o3_frame.'+docRoot+'.scrollLeft'),eval('o3_frame.'+docRoot+'.scrollTop'));
else if(OLns6)repositionTo(over,(o3_frame.pageXOffset+20),o3_frame.pageYOffset);
layerWrite(layerhtml);
o3_width=(OLns4?over.clip.width:(OLie4?o3_frame.overDiv.offsetWidth:over.offsetWidth));
o3_wrap=0;
if(o3_background!=""){
layerhtml=ol_content_background(o3_text,o3_background,o3_fullhtml);
}else{
if(o3_cap==""){
layerhtml=ol_content_simple(o3_text);
}else{
if(o3_sticky){
layerhtml=ol_content_caption(o3_text,o3_cap,o3_close);
}else{
layerhtml=ol_content_caption(o3_text,o3_cap,"");
}
}
}
}
layerWrite(layerhtml);
if(OLbubblePI&&o3_bubble)generateBubble(layerhtml);
if(o3_autostatus>0){
o3_status=o3_text;
if(o3_autostatus>1){
o3_status=o3_cap;
}
}
o3_allowmove=0;
if(o3_timeout>0){
if(o3_timerid>0)clearTimeout(o3_timerid);
o3_timerid=setTimeout("cClick()",o3_timeout);
}
if(o3_ref)refPosition=getRefLocation(o3_ref);
if(o3_ref&&refPosition[0]==null){
o3_ref="";
o3_midx=0;
o3_midy=0;
}
if(o3_scroll&&(!o3_sticky||(OLdraggablePI&&o3_draggable)||(o3_relx==null&&o3_midx==null)||
(o3_rely==null&&o3_midy==null)))o3_scroll=0;
disp(o3_status);
if(o3_status!="")return true;
}
function ol_content_simple(text){
txt=
'<table'+(o3_wrap?'':' width="'+o3_width+'"')+o3_height+' border="0" cellpadding="'+o3_border+
'" cellspacing="0"'+(o3_bgclass?' class="'+o3_bgclass+'"':o3_bgcolor+o3_bgbackground)+
'><tr><td><table width="100%"'+o3_height+' border="0" cellpadding="2" cellspacing="0"'+
(o3_fgclass?' class="'+o3_fgclass+'"':o3_fgcolor+o3_fgbackground)+'><tr><td valign="top"'+
(o3_fgclass?' class="'+o3_fgclass+'"':'')+'>'+
OLlgfUtil(0,o3_textfontclass,'div',o3_textcolor,o3_textfont,o3_textsize)+
text+
OLlgfUtil(1,'','div')+'</td></tr></table>'+((o3_base>0)?
('<table width="100%" border="0" cellpadding="0" cellspacing="0"><tr><td height="'+o3_base+
'"></td></tr></table>'):'')+'</td></tr></table>';
set_background('');
return txt;
}
function ol_content_caption(text,title,close){
closing='';
closeevent='onMouseOver';
if(o3_closeclick==1)closeevent=(o3_closetitle?'title="'+o3_closetitle+'"':'')+' onClick';
if(o3_capicon!='')o3_capicon='<img src="'+o3_capicon+'" /> ';
if(close!=''){
closing='<td align="right"><a hreF="javascript:return '+fnRef+'cClick();" '+closeevent+
'="return '+fnRef+'cClick();"'+(o3_closefontclass?' class="'+o3_closefontclass+'">':
'>'+OLlgfUtil(0,'','span',o3_closecolor,o3_closefont,o3_closesize))+
close+
(o3_closefontclass?'':OLlgfUtil(1,'','span'))+'</a></td>';
}
txt=
'<table'+(o3_wrap?'':' width="'+o3_width+'"')+o3_height+' border="0" cellpadding="'+o3_border+
'" cellspacing="0"'+(o3_bgclass?' class="'+o3_bgclass+'"':o3_bgcolor+o3_bgbackground)+
'><tr><td><table width="100%" border="0" cellpadding="2" cellspacing="0"'+(o3_cgclass?' class="'+
o3_cgclass+'"':o3_cgcolor+o3_cgbackground)+'><tr><td'+(o3_cgclass?' class="'+o3_cgclass+
'">':'>')+(o3_captionfontclass?'<div class="'+o3_captionfontclass+'">':'<strong>'+
OLlgfUtil(0,'','div',o3_capcolor,o3_captionfont,o3_captionsize))+
o3_capicon+
title+
OLlgfUtil(1,'','div')+(o3_captionfontclass?'':'</strong>')+'</td>'+
closing+
'</tr></table><table width="100%" '+o3_height+' border="0" cellpadding="2" cellspacing="0"'+
(o3_fgclass?' class="'+o3_fgclass+'"':o3_fgcolor+o3_fgbackground)+'><tr><td valign="top"'+
(o3_fgclass?' class="'+o3_fgclass+'"':'')+'>'+
OLlgfUtil(0,o3_textfontclass,'div',o3_textcolor,o3_textfont,o3_textsize)+
text+
OLlgfUtil(1,'','div')+'</td></tr></table>'+((o3_base>0)?
('<table width="100%" border="0" cellpadding="0" cellspacing="0"><tr><td height="'+o3_base+
'"></td></tr></table>'):'')+'</td></tr></table>';
set_background('');
return txt;
}
function ol_content_background(text, picture, hasfullhtml){
if (hasfullhtml){
txt=text;
}else{
txt=
'<table'+(o3_wrap?'':' width="'+o3_width+'"')+' border="0" cellpadding="0" cellspacing="0" '+
'height="'+o3_height+'"><tr><td colspan="3" height="'+o3_padyt+'"></td></tr><tr><td width="'+
o3_padxl+'"></td><td valign="top"'+(o3_wrap?'':' width="'+(o3_width-o3_padxl-o3_padxr)+'"')+'>'+
OLlgfUtil(0,o3_textfontclass,'div',o3_textcolor,o3_textfont,o3_textsize)+
text+
OLlgfUtil(1,'','div')+'</td><td width="'+o3_padxr+'"></td></tr><tr><td colspan="3" height="'+
o3_padyb+'"></td></tr></table>';
}
set_background(picture);
return txt;
}
function OLlgfUtil(end,tfc,ele,col,fac,siz){
if(end)return ('</'+(OLns4?'font':ele)+'>');
else return (tfc?'<div class="'+tfc+'">':
('<'+(OLns4?'font color="'+col+'" face="'+fac+'" size="'+siz:ele+
' style="color:'+col+';font-family:'+fac+';font-size:'+siz+';'+(ele=='span'?
'text-decoration:underline;':''))+'">'));
}
function set_background(pic){
if(pic==''){
if(OLns4)over.background.src=null;
else if(OLie4||OLns6)over.style.backgroundImage='none';
}else{
if(OLns4)over.background.src=pic;
else if(OLie4||OLns6)over.style.backgroundImage='url('+pic+')';
}
}
function disp(statustext){
if(OLns4||OLie4||OLns6){
if(o3_allowmove==0){
placeLayer();
((OLns6)?o3_showid=setTimeout("showObject(over)",1):showObject(over));
if((OLshadowPI)&&o3_shadow){
getShadowLyrRef();
if((OLshadowPI)&&bkdrop){
generateShadowLyr();
showObject(bkdrop);
}
}
o3_allowmove=(o3_sticky||!o3_followmouse)?0:1;
}
}
if(statustext!="")self.status=statustext;
}
function placeLayer(){
var placeX,placeY,iwidth=100,iheight=100,SBfactor=0;
var LMfactor=0,CXfactor=0,TMfactor=0,BMfactor=0,CYfactor=0;
var winoffset,scrolloffset,popwidth,popheight;
if(OLie4||(o3_frame.document.body&&typeof o3_frame.document.body.clientWidth=='number'&&
o3_frame.document.body.clientWidth>0))iwidth=eval('o3_frame.'+(OLns6?'document.body':
docRoot)+'.clientWidth');
else if(typeof(o3_frame.innerWidth)=='number'){
SBfactor=Math.ceil(1.4*(o3_frame.outerWidth-o3_frame.innerWidth));
iwidth=o3_frame.innerWidth;
}
winoffset=(OLie4)?eval('o3_frame.'+docRoot+'.scrollLeft'):o3_frame.pageXOffset;
popwidth=(OLns4?over.clip.width:over.offsetWidth);
if((OLshadowPI)&&bkdrop&&o3_shadow&&o3_shadowx){
SBfactor += ((o3_shadowx>0)?o3_shadowx:0);
LMfactor=((o3_shadowx<0)?Math.abs(o3_shadowx):0);
CXfactor=Math.abs(o3_shadowx);
}
if(o3_ref!=""||o3_fixx> -1||o3_relx!=null||o3_midx!=null){
if(o3_ref!=""){
placeX=refPosition[0];
if((OLshadowPI)&&bkdrop&&o3_shadow&&o3_shadowx){
if(o3_shadowx<0&&(o3_refp=='UL'||o3_refp=='LL'))placeX += o3_shadowx;
else if(o3_shadowx>0&&(o3_refp=='UR'||o3_refp=='LR'))placeX -= o3_shadowx;
}
}else{
if(o3_midx!=null){
placeX=winoffset+((iwidth-popwidth-SBfactor-LMfactor)/2)+o3_midx;
}else{
if(o3_relx!=null){
if(o3_relx>=0)placeX=winoffset+o3_relx+LMfactor;
else placeX=winoffset+o3_relx+iwidth-popwidth-SBfactor;
}else{
placeX=o3_fixx+LMfactor;
}
}
}
}else{
if(o3_hauto==1){
if((o3_x-winoffset)>((eval(iwidth))/2)){
o3_hpos=LEFT;
}else{
o3_hpos=RIGHT;
}
}
if(o3_hpos==CENTER){
placeX=(o3_x-eval(popwidth+CXfactor)/2)+o3_offsetx;
}
if(o3_hpos==RIGHT){
placeX=o3_x+o3_offsetx;
}
if(o3_hpos==LEFT){
placeX=o3_x-o3_offsetx-popwidth;
}
if(o3_snapx>1){
var snapping=placeX % o3_snapx;
if(o3_hpos==LEFT){
placeX=placeX-(o3_snapx+snapping);
}else{
placeX=placeX+(o3_snapx-snapping);
}
}
}
if(!o3_nojustx&&(eval(placeX)+eval(popwidth))>(winoffset+iwidth-SBfactor))
placeX=iwidth+winoffset-popwidth-SBfactor;
if(!o3_nojustx&&placeX-LMfactor<winoffset)placeX=winoffset+LMfactor;
scrolloffset=(OLie4)?eval('o3_frame.'+docRoot+'.scrollTop'):o3_frame.pageYOffset;
if(OLie4||(o3_frame.document.body&&typeof o3_frame.document.body.clientHeight=='number'&&
o3_frame.document.body.clientHeight>0))iheight=eval('o3_frame.'+(OLns6?'document.body':
docRoot)+'.clientHeight');
else if(typeof(o3_frame.innerHeight)=='number')iheight=o3_frame.innerHeight;
if(OLbubblePI&&o3_bubble)popheight=OLbubbleHt;else
popheight=(OLns4?over.clip.height:over.offsetHeight);
if((OLshadowPI)&&bkdrop&&o3_shadow&&o3_shadowy){
TMfactor=((o3_shadowy<0)?Math.abs(o3_shadowy):0);
BMfactor=((o3_shadowy>0)?o3_shadowy:0);
CYfactor=Math.abs(o3_shadowy);
}
if(o3_ref!=""||o3_fixy> -1||o3_rely!=null||o3_midy!=null){
if(o3_ref!=""){
placeY=refPosition[1];
if((OLshadowPI)&&bkdrop&&o3_shadow&&o3_shadowy){
if(o3_shadowy<0&&(o3_refp=='UL'||o3_refp=='UR'))placeY += o3_shadowy;else
if(o3_shadowy>0&&(o3_refp=='LL'||o3_refp=='LR'))placeY -= o3_shadowy;
}
}else{
if(o3_midy!=null){
placeY=scrolloffset+((iheight-popheight-CYfactor)/2)+o3_midy;
}else{
if(o3_rely!=null){
if(o3_rely>=0)placeY=scrolloffset+o3_rely+TMfactor;
else placeY=scrolloffset+o3_rely+iheight-popheight-BMfactor;
}else{
placeY=o3_fixy+TMfactor;
}
}
}
}else{
if(o3_vauto==1){
iheightv=(eval(iheight))/2;
if((o3_y-scrolloffset)>iheightv){
o3_vpos=ABOVE;
}else{
o3_vpos=BELOW;
}
}
if(o3_vpos==VCENTER){
placeY=(o3_y-eval(popheight+CYfactor)/2)+o3_offsety;
}
if(o3_vpos==ABOVE){
placeY=o3_y-(popheight+o3_offsety+BMfactor);
}
if(o3_vpos==BELOW){
placeY=o3_y+o3_offsety+TMfactor;
}
if(o3_snapy>1){
var snapping=placeY % o3_snapy;
if(popheight>0&&o3_vpos==ABOVE){
placeY=placeY-(o3_snapy+snapping);
}else{
placeY=placeY+(o3_snapy-snapping);
}
}
}
if(!o3_nojusty&&(placeY+popheight+BMfactor)>(scrolloffset+iheight))
placeY=scrolloffset+iheight-popheight-BMfactor;
if(!o3_nojusty&&placeY-TMfactor<scrolloffset)placeY=scrolloffset+TMfactor;
repositionTo(over,placeX,placeY);
if(OLns6){iheight=o3_frame.innerHeight;repositionTo(over,placeX,placeY);}
if((OLshadowPI)&&bkdrop&&o3_shadow)repositionTo(bkdrop,placeX+o3_shadowx,placeY+o3_shadowy);
}
function getRefLocation(ref){
var mn=ref,mref=getRefById(mn,o3_frame.document);
var mkObj,of,offsets;
if(mref==null)mref=getRefByName(mn,o3_frame.document);
if(mref==null)return [null,null];
mkObj=mref;
offsets=[o3_refx,o3_refy];
if(document.layers){
if(typeof mref.length!='undefined'&&mref.length>1){
mkObj=mref[0];
offsets[0]+=mref[0].x+mref[1].pageX;
offsets[1]+=mref[0].y+mref[1].pageY;
}else{
if((mref.toString().indexOf('Image')!= -1)||(mref.toString().indexOf('Anchor')!= -1)){
offsets[0]+=mref.x;
offsets[1]+=mref.y;
}else{
offsets[0]+=mref.pageX;
offsets[1]+=mref.pageY;
}
}
}else{
offsets[0]+=pageLocation(mref,'Left');
offsets[1]+=pageLocation(mref,'Top');
}
of=getRefOffsets(mkObj);
offsets[0]+=of[0];
offsets[1]+=of[1];
return offsets;
}
function getRefOffsets(mkObj){
var mc=o3_refc.toUpperCase(),mp=o3_refp.toUpperCase();
var mW=mH=pW=pH=0;
var off=[0,0];
if(OLbubblePI&&o3_bubble)pW=o3_width;else
pW=(OLns4?over.clip.width:over.offsetWidth);
if(OLbubblePI&&o3_bubble)pH=OLbubbleHt;else
pH=(OLns4?over.clip.height:over.offsetHeight);
if((!OLop7)&&mkObj.toString().indexOf('Image')!= -1){
mW=mkObj.width;
mH=mkObj.height;
}else if((!OLop7)&&mkObj.toString().indexOf('Anchor')!= -1){
mc=o3_refc='UL';
}else{
mW=(OLns4)?mkObj.clip.width:mkObj.offsetWidth;
mH=(OLns4)?mkObj.clip.height:mkObj.offsetHeight;
}
if(mc=='UL'){
if(mp=='UR') off=[-pW,0];
else if(mp=='LL') off=[0,-pH];
else if(mp=='LR') off=[-pW,-pH];
}else if(mc=='UR'){
if(mp=='UR')off=[mW-pW,0];
else if(mp=='LL')off=[mW,-pH];
else if(mp=='LR')off=[mW-pW,-pH];
else off=[mW,0];
}else if(mc=='LL'){
if(mp=='UR')off=[-pW,mH];
else if(mp=='LL')off=[0,mH-pH];
else if(mp=='LR')off=[-pW,mH-pH];
else off=[0,mH];
}else if(mc=='LR'){
if(mp=='UR')off=[mW-pW,mH];
else if(mp=='LL')off=[mW,mH-pH];
else if(mp=='LR')off=[mW-pW,mH-pH];
else off=[mW,mH];
}
return off;
}
function pageLocation(o,t){
var x=0;
while(o.offsetParent&&o.offsetParent.tagName.toLowerCase()!='html'){
x += o['offset'+t];
o=o.offsetParent;
}
x += o['offset'+t];
return x;
}
function getRefById(l,d){
var r="",j;
d=(d||document);
if(d.all){
return d.all[l];
}else if(d.getElementById){
return d.getElementById(l);
}else if(d.layers&&d.layers.length>0){
if(d.layers[l])return d.layers[l];
for(j=0;j<d.layers.length;j++){
r=getRefById(l,d.layers[j].document);
if(r)return r;
}
}
return null;
}
function getRefByName(l,d){
var r=null,j;
d=(d||document);
if(typeof d.images[l]!='undefined'&&d.images[l]){
return d.images[l];
}else if(typeof d.anchors[l]!='undefined'&&d.anchors[l]){
return d.anchors[l];
}else if(d.layers&&d.layers.length>0){
for(j=0;j<d.layers.length;j++){
r=getRefByName(l,d.layers[j].document);
if(r&&r.length>0)return r;
else if(r)return [r,d.layers[j]];
}
}
return null;
}
function OLmouseMove(e){
var e=(e)?e:event;
if(e.pageX){o3_x=e.pageX;o3_y= e.pageY;}
else if(e.clientX){
try {
o3_x=eval('e.clientX+o3_frame.'+docRoot+'.scrollLeft');
o3_y=eval('e.clientY+o3_frame.'+docRoot+'.scrollTop');
}
catch (e) {}
}
if(o3_allowmove||(o3_showingsticky&&o3_scroll))placeLayer();
if(hSwitch&&!OLns4&&cursorOff()){cClick();hSwitch=!hSwitch;}
}
function compatibleFrame(frameid){
if(OLns4){
if(typeof frameid.document.overDiv=='undefined')return false;
}else if(OLie4){
if(typeof frameid.document.all["overDiv"]=='undefined')return false;
}else if(OLns6){
if(frameid.document.getElementById('overDiv')==null)return false;
}
return true;
}
function no_overlib(){return ver3fix;}
function OLmouseCapture(){
capExtent=document;
var fN,mseHandler=OLmouseMove;
var re=/function[ ]+(\w+)\(/;
if(document.onmousemove||(!OLie4&&window.onmousemove)){
if(window.onmousemove)capExtent=window
fN=capExtent.onmousemove.toString().match(re)
if(fN[1]=='anonymous'||fN[1]=='OLmouseMove'){
OLchkMseCapture=false;
return;
}
var str=fN[1]+'(e);'+'OLmouseMove(e);'
mseHandler=new Function('e',str)
}
capExtent.onmousemove=mseHandler
if(OLns4)capExtent.captureEvents(Event.MOUSEMOVE)
}
function OLparseTokens(pf,argArray) {
var md= -1,udf,par=(pf!='ol_'),v=null;
var ar=argArray;
udf=(par&&!ar.length?1:0);
for(i=0;i< ar.length;i++){
if(md<0){
if(typeof ar[i]=='number'){udf=(par?1:0);i--;}
else{switch(pf){
case 'ol_':ol_text=ar[i];break;
default:o3_text=ar[i];
}
}
md=0;
}else{
if(ar[i]==INARRAY){udf=0;eval(pf+'text=ol_texts['+ar[++i]+']');continue;}
if(ar[i]==CAPARRAY){eval(pf+'cap=ol_caps['+ar[++i]+']');continue;}
if(ar[i]==CAPTION){eval(pf+"cap='"+escSglQuote(ar[++i])+"'");continue;}
if(ar[i]==STICKY){eval(pf+'sticky=1');continue;}
if(ar[i]==FOLLOWMOUSE){eval(pf+'followmouse=('+pf+'followmouse==1)?0:1');continue;}
if(ar[i]==BACKGROUND){eval(pf+"background='"+escSglQuote(ar[++i])+"'");continue;}
if(ar[i]==NOCLOSE){eval(pf+'noclose=('+pf+'noclose==0)?1:0');continue;}
if(ar[i]==MOUSEOFF){eval(pf+'mouseoff=('+pf+'mouseoff==0)?1:0');continue;}
if(ar[i]==RIGHT||ar[i]==LEFT||ar[i]==CENTER){eval(pf+'hpos='+ar[i]);continue;}
if(ar[i]==OFFSETX){eval(pf+'offsetx='+ar[++i]);continue;}
if(ar[i]==OFFSETY){eval(pf+'offsety='+ar[++i]);continue;}
if(ar[i]==FGCOLOR){eval(pf+'fgcolor="'+ar[++i]+'"');continue;}
if(ar[i]==BGCOLOR){eval(pf+'bgcolor="'+ar[++i]+'"');continue;}
if(ar[i]==CGCOLOR){eval(pf+'cgcolor="'+ar[++i]+'"');continue;}
if(ar[i]==TEXTCOLOR){eval(pf+"textcolor='"+escSglQuote(ar[++i])+"'");continue;}
if(ar[i]==CAPCOLOR){eval(pf+"capcolor='"+escSglQuote(ar[++i])+"'");continue;}
if(ar[i]==CLOSECOLOR){eval(pf+"closecolor='"+escSglQuote(ar[++i])+"'");continue;}
if(ar[i]==WIDTH){eval(pf+'width='+ar[++i]);continue;}
if(ar[i]==WRAP){eval(pf+'wrap=('+pf+'wrap==0)?1:0');continue;}
if(ar[i]==HEIGHT){eval(pf+'height='+ar[++i]);continue;}
if(ar[i]==BORDER){eval(pf+'border='+ar[++i]);continue;}
if(ar[i]==BASE){eval(pf+'base='+ar[++i]);continue;}
if(ar[i]==STATUS){eval(pf+"status='"+escSglQuote(ar[++i])+"'");continue;}
if(ar[i]==AUTOSTATUS){eval(pf+'autostatus=('+pf+'autostatus==1)?0:1');continue;}
if(ar[i]==AUTOSTATUSCAP){eval(pf+'autostatus=('+pf+'autostatus==2)?0:2');continue;}
if(ar[i]==CLOSETEXT){eval(pf+"close='"+escSglQuote(ar[++i])+"'");continue;}
if(ar[i]==SNAPX){eval(pf+'snapx='+ar[++i]);continue;}
if(ar[i]==SNAPY){eval(pf+'snapy='+ar[++i]);continue;}
if(ar[i]==FIXX){eval(pf+'fixx='+ar[++i]);continue;}
if(ar[i]==FIXY){eval(pf+'fixy='+ar[++i]);continue;}
if(ar[i]==RELX){eval(pf+'relx='+ar[++i]);continue;}
if(ar[i]==RELY){eval(pf+'rely='+ar[++i]);continue;}
if(ar[i]==MIDX){eval(pf+'midx='+ar[++i]);continue;}
if(ar[i]==MIDY){eval(pf+'midy='+ar[++i]);continue;}
if(ar[i]==SCROLL){eval(pf+'scroll=('+pf+'scroll==0)?1:0');continue;}
if(ar[i]==REF){eval(pf+"ref='"+escSglQuote(ar[++i])+"'");continue;}
if(ar[i]==REFC){eval(pf+"refc='"+escSglQuote(ar[++i])+"'");continue;}
if(ar[i]==REFP){eval(pf+"refp='"+escSglQuote(ar[++i])+"'");continue;}
if(ar[i]==REFX){eval(pf+'refx='+ar[++i]);continue;}
if(ar[i]==REFY){eval(pf+'refy='+ar[++i]);continue;}
if(ar[i]==FGBACKGROUND){eval(pf+"fgbackground='"+escSglQuote(ar[++i])+"'");continue;}
if(ar[i]==BGBACKGROUND){eval(pf+"bgbackground='"+escSglQuote(ar[++i])+"'");continue;}
if(ar[i]==CGBACKGROUND){eval(pf+"cgbackground='"+escSglQuote(ar[++i])+"'");continue;}
if(ar[i]==PADX){eval(pf+'padxl='+ar[++i]);eval(pf+'padxr='+ar[++i]);continue;}
if(ar[i]==PADY){eval(pf+'padyt='+ar[++i]);eval(pf+'padyb='+ar[++i]);continue;}
if(ar[i]==FULLHTML){eval(pf+'fullhtml=1');continue;}
if(ar[i]==BELOW||ar[i]==ABOVE||ar[i]==VCENTER){eval(pf+'vpos='+ar[i]);continue;}
if(ar[i]==CAPICON){eval(pf+'capicon="'+ar[++i]+'"');continue;}
if(ar[i]==TEXTFONT){eval(pf+"textfont='"+escSglQuote(ar[++i])+"'");continue;}
if(ar[i]==CAPTIONFONT){eval(pf+"captionfont='"+escSglQuote(ar[++i])+"'");continue;}
if(ar[i]==CLOSEFONT){eval(pf+"closefont='"+escSglQuote(ar[++i])+"'");continue;}
if(ar[i]==TEXTSIZE){eval(pf+"textsize='"+ar[++i]+"'");continue;}
if(ar[i]==CAPTIONSIZE){eval(pf+"captionsize='"+ar[++i]+"'");continue;}
if(ar[i]==CLOSESIZE){eval(pf+"closesize='"+ar[++i]+"'");continue;}
if(ar[i]==FRAME){v=ar[++i];if(pf=='ol_'&&compatibleFrame(v))ol_frame=v;
else opt_FRAME(v);continue;}
if(ar[i]==TIMEOUT){eval(pf+'timeout='+ar[++i]);continue;}
if(ar[i]==FUNCTION){if(pf=='ol_'){if(typeof ar[i+1]!='number'){v=ar[++i];
ol_function=(typeof v=='function'?v:null);}}
else {udf=0;v=null;if (typeof ar[i+1]!='number')v=ar[++i];opt_FUNCTION(v);}continue;}
if(ar[i]==DELAY){eval(pf+'delay='+ar[++i]);continue;}
if(ar[i]==HAUTO){eval(pf+'hauto=('+pf+'hauto==0)?1:0');continue;}
if(ar[i]==VAUTO){eval(pf+'vauto=('+pf+'vauto==0)?1:0');continue;}
if(ar[i]==NOJUSTX){eval(pf+'nojustx=('+pf+'nojustx==0)?1:0');continue;}
if(ar[i]==NOJUSTY){eval(pf+'nojusty=('+pf+'nojusty==0)?1:0');continue;}
if(ar[i]==CLOSECLICK){eval(pf+'closeclick=('+pf+'closeclick==0)?1:0');continue;}
if(ar[i]==CLOSETITLE){eval(pf+"closetitle='"+escSglQuote(ar[++i])+"'");continue;}
if(ar[i]==FGCLASS){eval(pf+"fgclass='"+escSglQuote(ar[++i])+"'");continue;}
if(ar[i]==BGCLASS){eval(pf+"bgclass='"+escSglQuote(ar[++i])+"'");continue;}
if(ar[i]==CGCLASS){eval(pf+"cgclass='"+escSglQuote(ar[++i])+"'");continue;}
if(ar[i]==TEXTFONTCLASS){eval(pf+"textfontclass='"+escSglQuote(ar[++i])+"'");continue;}
if(ar[i]==CAPTIONFONTCLASS){eval(pf+"captionfontclass='"+escSglQuote(ar[++i])+"'");continue;}
if(ar[i]==CLOSEFONTCLASS){eval(pf+"closefontclass='"+escSglQuote(ar[++i])+"'");continue;}
}
i=parseCmdLine(pf,i,ar);
}
if(udf&&o3_function)o3_text=o3_function();
if(pf=='o3_')OLfontSize();
}
function layerWrite(txt){
txt += "\n";
if(OLns4){
var lyr=o3_frame.document.overDiv.document;
lyr.write(txt);
lyr.close();
}else if(OLie4){
if(OLieM)over.innerHTML='';
over.innerHTML=txt;
}else if(OLns6){
range=o3_frame.document.createRange();
range.setStartAfter(over);
domfrag=range.createContextualFragment(txt);
while(over.hasChildNodes()){over.removeChild(over.lastChild);}
over.appendChild(domfrag);
}
}
function showObject(obj){
var theObj=(OLns4?obj:obj.style);
theObj.visibility="visible";
}
function hideObject(obj){
var theObj=(OLns4?obj:obj.style);
if(OLns6){if(o3_showid>0){clearTimeout(o3_showid);o3_showid=0;}}
theObj.visibility="hidden";
if((OLshadowPI)&&obj==bkdrop){cleanUpShadowEffects();return;}
if(o3_timerid>0)clearTimeout(o3_timerid);
if(o3_delayid>0)clearTimeout(o3_delayid);
o3_timerid=0;
o3_delayid=0;
self.status="";
if(OLdraggablePI&&o3_dragging)clearDrag();
if(over.onmouseout||over.onmouseover){
if(OLns4)over.releaseEvents(Event.MOUSEOUT||Event.MOUSEOVER);
over.onmouseout=over.onmouseover=null;
}
}
function repositionTo(obj,xL,yL){
var theObj=(OLns4?obj:obj.style);
theObj.left=(OLns4?xL:xL+'px');
theObj.top=(OLns4?yL:yL+'px');
}
function cursorOff(){
var left=parseInt(over.style.left);
var top=parseInt(over.style.top);
var right=left+((OLbubblePI&&o3_bubble)?o3_width:over.offsetWidth);
var bottom=top+((OLbubblePI&&o3_bubble)?OLbubbleHt:over.offsetHeight);
if(o3_x<left||o3_x>right||o3_y<top||o3_y>bottom)return true;
return false;
}
function getFrameRef(thisFrame,ofrm){
var retVal='';
for(var i=0;i<thisFrame.length;i++){
if(thisFrame[i].length>0){
retVal=getFrameRef(thisFrame[i],ofrm);
if(retVal=='')continue;
}
else if(thisFrame[i]!=ofrm)continue;
retVal='['+i+']'+retVal;
break;
}
return retVal;
}
function opt_FRAME(frm){
o3_frame=compatibleFrame(frm)?frm:ol_frame;
if(o3_frame!=ol_frame){
var tFrm=getFrameRef(top.frames,o3_frame);
var sFrm=getFrameRef(top.frames,ol_frame);
if(sFrm.length==tFrm.length){
l=tFrm.lastIndexOf('[');
if(l){
while(sFrm.substring(0,l)!=tFrm.substring(0,l))
l=tFrm.lastIndexOf('[',l-1);
tFrm=tFrm.substr(l);
sFrm=sFrm.substr(l);
}
}
var cnt=0,p='',str=tFrm;
while((k=str.lastIndexOf('['))!= -1){
cnt++;
str=str.substring(0,k);
}
for(var i=0;i<cnt;i++) p=p+'parent.';
fnRef=p+'frames'+sFrm+'.';
}
if(OLie4)over=o3_frame.document.all['overDiv'];
else if(OLns6)over=o3_frame.document.getElementById("overDiv");
else if(OLns4)over=o3_frame.document.overDiv;
return 0;
}
function opt_FUNCTION(callme){
o3_text=(callme?(typeof callme=='string'?(/.+\(.*\)/.test(callme)?eval(callme):
callme):callme()):(o3_function?o3_function():'No Function'));
return 0;
}
function opt_MOUSEOFF(close){
if(!close)o3_close="";
if(OLns4){
over.captureEvents(Event.MOUSEOUT||Event.MOUSEOVER);
over.onmouseover=function(){if(o3_timerid>0){clearTimeout(o3_timerid);o3_timerid=0;}}
over.onmouseout=cClick;
}else if(OLie4||OLns6)over.onmouseover=function()
{hSwitch=true;if(o3_timerid>0){clearTimeout(o3_timerid);o3_timerid=0;}}
return 0;
}
function escSglQuote(str){
return str.replace(/'/g,"\\'");
}
function OLhasDims(str){
return /[%\-a-z]+$/.test(str);
}
function OLfontSize(){
var i;
if(OLhasDims(o3_textsize)){if(OLns4)o3_textsize="2";}else
if(!OLns4){i=parseInt(o3_textsize);o3_textsize=(i>0&&i<8)?OLpct[i]:OLpct[0];}
if(OLhasDims(o3_captionsize)){if(OLns4)o3_captionsize="2";}else
if(!OLns4){i=parseInt(o3_captionsize);o3_captionsize=(i>0&&i<8)?OLpct[i]:OLpct[0];}
if(OLhasDims(o3_closesize)){if(OLns4)o3_closesize="2";}else
if(!OLns4){i=parseInt(o3_closesize);o3_closesize=(i>0&&i<8)?OLpct[i]:OLpct[0];}
}
function setRunTimeVariables(){
if(typeof runTime!='undefined'&&runTime.length)for(var k=0;k<runTime.length;k++)runTime[k]();
}
function parseCmdLine(pf,i,args){
if(typeof cmdLine!='undefined'&&cmdLine.length){
for(var k=0;k<cmdLine.length;k++){
var j=cmdLine[k](pf,i,args);
if(j>-1){i=j;break;}
}
}
return i;
}
function isFunction(fnRef){
var rtn=true;
if(typeof fnRef=='object'){
for(var i=0;i<fnRef.length;i++){
if(typeof fnRef[i]=='function')continue;
rtn=false;
break;
}
}else if(typeof fnRef!='function')rtn=false;
return rtn;
}
function registerCommands(cmdStr){
if(typeof cmdStr!='string')return;
var pM=cmdStr.split(',');
pMtr=pMtr.concat(pM);
for(var i=0;i<pM.length;i++)
eval(pM[i].toUpperCase()+'='+pmCnt++);
}
function registerRunTimeFunction(functions){
if(isFunction(functions)){
if(typeof runTime=='undefined')runTime=new Array();
if(typeof functions=='object')runTime=runTime.concat(functions);
else runTime[runTime.length++]=functions;
}
}
function registerCmdLineFunction(functions){
if(isFunction(functions)){
if(typeof cmdLine=='undefined')cmdLine=new Array();
if (typeof functions=='object') cmdLine=cmdLine.concat(functions);
else cmdLine[cmdLine.length++]=functions;
}
}
OLloaded=1;
