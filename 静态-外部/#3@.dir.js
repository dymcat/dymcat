rep.type=rep.tail||rep.type;
req.path=rep.href;
rep.path=rep.file;
req.stat=global.stat(rep.path);
if(req.stat.isFile()){global.into("#3@modified.js");}