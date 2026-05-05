function search()
{
this.pagination_count = 5;
}
search.prototype.includeSearchBox = function()
{
var headerText = "<div class='searchBoxOuter'><input type=text name=searchBox id=searchBox  value='' />";
headerText += "<img src='/images/search-edited.png' /><div class='searchBoxOverlay'>Search</div></div>";
$("#globalactionslist").append(headerText);
$("#searchBox").bind("keyup", function() {
sO.searchFromController($(this).val());
});
$("#searchBox").bind("focus", function(){
$(".searchBoxOverlay").hide();
});
$("#searchBox").bind("blur", function() {
if($("#searchBox").val().length <=0) {
$(".searchBoxOverlay").show();
}
});
$(".searchBoxOuter").css({
"border": "1px solid #93969f",
"border-radius" : "5px",
"background-position": "right center",
"background-repeat": "no-repeat",
"float": "right",
"margin": "0px 6px 6px 0",
"padding-right": "6px",
"height" : "16px",
"background" : "transparent",
"width": "150px",
});
$(".searchBoxOverlay").css({
"float": "left",
"border-radius" : "5px",
"padding" : "1px 4px",
"height": "15px",
"margin-right": "-150px",
"color": "#9B9B9B"
});
}
search.prototype.includeSearchSuggestionBox = function()
{
if(!$("#searchSuggestion").length) {
var suggestion = "<div class='searchSuggestion' id='searchSuggestion'></div>";
$("#globalnavcontainer").append(suggestion);
$(".searchSuggestion").css({ "width": "144px", "max-height":"370px", "border" : "1px solid #9a978e",
"background-position": "right center",
"min-width" : $("#searchBox").width()+"px",
"background-repeat": "no-repeat",
"float": "right",
"padding-right": "3px",
"padding-left" : "3px",
"z-index":"10",
"background":"#FFF",
"max-height": "300px",
"overflow-x" : "hidden",
"position":"absolute",
"text-align" : "left"
});
$(".searchSuggestion").click(function(event){
event.stopPropagation();
});
}
$(".searchSuggestion").css({"margin": ($("#searchBox").height() + 4)+"px 6px 6px "+($("#searchBox").offset().left)+"px"});
}
search.prototype.createSearchResultContainer = function(id, title)
{
var table = "<table id="+id+"><tbody><tr>";
table += "<th>";
table += "<div class=\"midLine\"></div>";
table += "<span class=\"titleStr\">"+title+"</span></th><tr></tbody></table>";
$("#searchSuggestion").append(table);
}
search.prototype.searchFromController = function( searchKey )
{
if(searchKey.length <= 0) {
$("#searchSuggestion").hide();
return;
}
var data = {"query" : ""};
var query = new Array();
query.push("<aruba_queries xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\" ");
query.push("xsi:noNamespaceSchemaLocation=\"/screens/monxml/monitoring_schema.xsd\">");
query.push("<query><qname>search_query_ap</qname><type>list</type><list_query><device_type>ap</device_type>");
query.push("<requested_columns>ap_name ap_eth_mac_address ap_ip_address</requested_columns>");
query.push("<sort_by_field>sta_count</sort_by_field><sort_order>desc</sort_order>");
query.push("<pagination><key_value></key_value><start_row>0</start_row><num_rows>"+sO.pagination_count+"</num_rows></pagination>");
query.push("</list_query>");
query.push("<filter>");
query.push("<global_operator>or</global_operator>");
query.push("<filter_list>");
query.push("<filter_item_entry>");
query.push("<field_name>ap_name</field_name><comp_operator>contains</comp_operator><value><![CDATA["+ searchKey +"]]></value>");
query.push("</filter_item_entry>");
query.push("<filter_item_entry>");
query.push("<field_name>ap_ip_address</field_name><comp_operator>contains</comp_operator><value><![CDATA["+ searchKey +"]]></value>");
query.push("</filter_item_entry>");
query.push("</filter_list></filter></query>");
query.push("<query><qname>search_query_client</qname><type>list</type><list_query><device_type>sta</device_type>");
query.push("<requested_columns>client_user_name client_ip_address sta_mac_address</requested_columns><sort_by_field>client_user_name</sort_by_field>");
query.push("<sort_order>desc</sort_order>");
query.push("<pagination><key_value></key_value><start_row>0</start_row><num_rows>"+sO.pagination_count+"</num_rows></pagination>");
query.push("</list_query>");
query.push("<filter>");
query.push("<global_operator>or</global_operator>");
query.push("<filter_list>");
query.push("<filter_item_entry>");
query.push("<field_name>client_user_name</field_name><comp_operator>contains</comp_operator><value><![CDATA["+ searchKey +"]]></value>");
query.push("</filter_item_entry>");
query.push("<filter_item_entry>");
query.push("<field_name>client_ip_address</field_name><comp_operator>contains</comp_operator><value><![CDATA["+ searchKey +"]]></value>");
query.push("</filter_item_entry>");
query.push("</filter_list></filter></query>");
query.push("<query><qname>search_query_wlans</qname><type>list</type><list_query><device_type>ssid</device_type>");
query.push("<requested_columns>ssid</requested_columns><sort_by_field>ssid</sort_by_field><sort_order>asc</sort_order>");
query.push("<pagination><key_value></key_value><start_row>0</start_row><num_rows>"+sO.pagination_count+"</num_rows></pagination>");
query.push("</list_query>");
query.push("<filter><global_operator>and</global_operator><filter_list><filter_item_entry><field_name>ssid</field_name>");
query.push("<comp_operator>contains</comp_operator><value><![CDATA["+searchKey+"]]></value></filter_item_entry></filter_list></filter></query>");
query.push("</aruba_queries>");
data.query = query.join("");
$.post(AQS.execUiQuery, data, function(response) {
sO.responseHandler(response);
});
}
search.prototype.responseHandler = function(response)
{
$("#searchSuggestion").empty().hide();
this.jsonData = $.xml2json(response);
var title = "";
for(var i in this.jsonData.response) {
currQuery = this.jsonData.response[i];
switch(currQuery.qname) {
case "search_query_ap":
title = "Access Points";
this.parseAPData(currQuery.qname, currQuery.list_response, title);
break;
case "search_query_client":
title = "Clients";
this.parseClientData(currQuery.qname, currQuery.list_response, title);
break;
case "search_query_wlans":
title = "WLANs";
this.parseWlanData(currQuery.qname, currQuery.list_response, title);
break;
default:
break;
}
}
if($("#searchSuggestion").children().length) {
$("#searchSuggestion").show();
}
}
search.prototype.parseAPData = function(qname, data, title)
{
var totalRows = data.filtered_row_count;
if(data.rows.row) {
this.includeSearchSuggestionBox();
this.createSearchResultContainer(qname, title);
} else {
return false;
}
var len = 0;
for( i in data.rows.row) {
var apName, macAddress;
if(data.rows.row.length > 1)  {
apName = data.rows.row[i].value[0];
macAddress = data.rows.row[i].value[1];
} else {
apName = data.rows.row.value[0];
macAddress = data.rows.row.value[1];
}
var link = '/screens/wmsi/monitoring.html?#apsummary/';
link += '{"titleBarValue":"From AP Name: '+this.addslashes(apName)+'"}/';
link += '[[{"name":"ap_eth_mac_address","dtype":"ap","value":"'+ macAddress +'","operator":"equals","disp_string":"'+this.addslashes(apName)+'","isDrillDown":true,"breadcrumbs_pos":0,"apply_filter_to_containers":"*"}]]';
sO.linkAppend(qname, link, apName);
len++;
}
if(parseInt(data.filtered_row_count) > len) {
var search = $("#searchBox").val();
var link = '/screens/wmsi/monitoring.html?#apaps/';
link += '{"titleBarValue":"APs"}/';
link += '[[{"name":"ap_name","dtype":"ap","value":"'+search+'","operator":"contains",';
link += '"disp_string":"APs","isDrillDown":true,"breadcrumbs_pos":0,"apply_filter_to_containers":"*"}]]';
var remaining = parseInt(data.total_row_count) -  len;
sO.linkAppend(qname, link, remaining, "more APs");
}
}
search.prototype.parseClientData = function(qname, data, title)
{
var totalRows = data.filtered_row_count;
if(data.rows.row) {
this.includeSearchSuggestionBox();
this.createSearchResultContainer(qname, title);
}
var len = 0;
for( i in data.rows.row ) {
var clientUserName, clientIP, macAddress;
if(data.rows.row.length > 1) {
clientUserName = data.rows.row[i].value[0];
clientIP = data.rows.row[i].value[1];
macAddress = data.rows.row[i].value[2];
} else {
clientUserName = data.rows.row.value[0];
clientIP = data.rows.row.value[1];
macAddress = data.rows.row.value[2];
}
var link = '/screens/wmsi/monitoring.html?#stasummary/{"titleBarValue":"From Client: '+ this.addslashes(clientUserName) +'"}/';
link += '[[{"name":"sta_mac_address","dtype":"sta","value":"'+ macAddress +'","operator":"equals","disp_string":"'+ this.addslashes(clientUserName) +'",';
link += '"isDrillDown":true,"breadcrumbs_pos":0,"apply_filter_to_containers":"*"}]]';
sO.linkAppend(qname, link, clientUserName);
len++;
}
if(parseInt(data.filtered_row_count) > len) {
var search = $("#searchBox").val();
var link = '/screens/wmsi/monitoring.html?#clients/';
link += '{"titleBarValue":"Clients"}/';
link += '[[{"name":"client_user_name","dtype":"sta","value":"'+search+'","operator":"contains",';
link += '"disp_string":"Clients","isDrillDown":true,"breadcrumbs_pos":0,"apply_filter_to_containers":"*"}]]';
var remaining = parseInt(data.total_row_count) -  len;
sO.linkAppend(qname, link, remaining, "more Clients");
}
}
search.prototype.parseWlanData = function(qname, data, title)
{
var totalRows = data.filtered_row_count;
if(data.rows.row) {
this.includeSearchSuggestionBox();
this.createSearchResultContainer(qname, title);
}
var len = 0;
for( i in data.rows.row) {
var clientUserName, clientIP, macAddress;
if(data.rows.row.length > 1) {
wlanName = data.rows.row[i].value;
} else {
wlanName = data.rows.row.value;
}
var link = '/screens/wmsi/monitoring.html?#ssidsummary/';
link += '{"titleBarValue":"From WLAN: '+this.addslashes(wlanName)+'"}/';
link += '[[{"name":"ssid","dtype":"ssid","value":"'+this.addslashes(wlanName)+'","operator":"equals",';
link += '"disp_string":"'+this.addslashes(wlanName)+'","isDrillDown":true,"breadcrumbs_pos":0,"apply_filter_to_containers":"*"}]]';
sO.linkAppend(qname, link, wlanName);
len++;
}
if(parseInt(data.filtered_row_count) > len) {
var search = $("#searchBox").val();
var link = '/screens/wmsi/monitoring.html?#wlans/';
link += '{"titleBarValue":"Wlans"}/';
link += '[[{"name":"ssid","dtype":"ssid","value":"'+search+'","operator":"contains",';
link += '"disp_string":"Wlans : ","isDrillDown":true,"breadcrumbs_pos":0,"apply_filter_to_containers":"*"}]]';
var remaining = parseInt(data.total_row_count) -  len;
sO.linkAppend(qname, link, remaining, "more Wlans");
}
}
search.prototype.linkAppend = function(qname, link, text, text2) {
if(!text2)
$("#"+qname).append("<tr><td><a onclick=\"sO.searchResultClose();\"  class=\"link\" title=\""+text+"\" href='"+link+"'>"+ text +"</a></td></tr>");
else
$("#"+qname).append("<tr><td class=\"more\"><a onclick=\"sO.searchResultClose();\" href='"+link+"'>"+ text +"</a> "+text2+"</td></tr>");
}
search.prototype.searchResultClose = function(event)
{
$("#searchSuggestion").hide();
}
var sO = new search();
search.prototype.addslashes = function(string) {
return string.replace(/\\/g, '\\\\').
replace(/\u0008/g, '\\b').
replace(/\t/g, '\\t').
replace(/\n/g, '\\n').
replace(/\f/g, '\\f').
replace(/\r/g, '\\r').
replace(/'/g, '\\\'').
replace(/"/g, '\\"');
};
$(document).ready(function(){
$("body").bind("click", function(event) {
sO.searchResultClose(event);
})
});
