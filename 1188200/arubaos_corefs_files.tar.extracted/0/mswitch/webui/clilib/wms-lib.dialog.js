function WmsDlgReq(id, desc, url, args, bPost) {
this.id = id;
this.desc = desc;
this.url = url;
this.args = args;
this.bPost = bPost;
this.status = -1;
this.dom = null;
this.text = null;
}
function WmsDlg() {
this.title = "HTTP Request";
this.reqs = new Array();
this.ireqs = new Array();
this.ix = 0;
this.set = function(id, desc, url, args, bPost) {
this.reqs[id] = new WmsDlgReq(id, desc, url, args, bPost);
return true;
}
this.get = function(id) {
return this.reqs[id];
}
this.del = function(id) {
delete this.reqs[id];
}
this.execute = function() {
if (JsxwUserAgent.isIE()) {
}
else {
for (var i in this.reqs) {
var r = this.reqs[i];
if (r.status != -1)
continue;
var o = WmsHelper.httpRequest(
*   int     status;
*   DOM     dom;
*   String  text;
}
}
}
}
