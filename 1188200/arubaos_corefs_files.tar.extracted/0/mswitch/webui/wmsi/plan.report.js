function RfPlanReport() {
this.winid = "RfPlanReport";
this.toHtml = function(b) {
var out = "" +
"<" + "html" + ">\n" +
"<" + "body" + ">\n" +
"<" + "title" + ">hello</" + "title" + ">" +
"<" + "script" + ">\n" +
FlashHelperPrototype.toString() +
"<" + "/script" + ">\n" +
"hello, world!" +
"<" + "/body" + ">\n" +
"<" + "/html" + ">\n";
return out;
}
this.report = function(b) {
var s = this.toHtml(b);
var w = window.open("about:blank", this.winid);
if (w == null) {
alert("Can't open a new window!");
}
else {
w.document.write(s);
w.document.close();
}
}
}
RfPlanReport = new RfPlanReport();
