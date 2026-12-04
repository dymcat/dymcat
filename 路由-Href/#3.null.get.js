response.writeHead(200,{"Content-Type":mime.html});
response.end(global.utf8(global.have(__filename.replace(/\.js$/,".html"))?__filename.replace(/\.js$/,".html"):global.have(rep.dir+"router.href.html")?rep.dir+"router.href.html":global.SYS+"/router.href.html"));
rep.over=true;