response.writeHead(200,{"Content-Type":mime.html});
response.end(global.utf8(global.have(__filename.replace(/\.js$/,".html"))?__filename.replace(/\.js$/,".html"):global.have(rep.dir+"router.push.html")?rep.dir+"router.push.html":global.SYS+"/router.push.html"));
rep.over=true;