response.writeHead(200,{"Content-Type":mime.html});
response.end(global.utf8(global.have(__filename.replace(/\.js$/,".html"))?__filename.replace(/\.js$/,".html"):global.have(rep.dir+"router.src.html")?rep.dir+"router.src.html":global.SYS+"/router.src.html"));
rep.over=true;