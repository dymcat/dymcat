if(req.path=="/"&&rep.dir==""&&rep.name==""&&rep.type==null){req.path="/@/";rep.dir=="@/";}
if(req.path=="/favicon.ico"&&rep.dir==""&&rep.name=="favicon"&&rep.type=="ico"){req.path="/@"+req.path;rep.dir="@/";}
if(rep.name=="@"&&rep.type==null){req.path+="/";rep.dir+="@/";rep.name="";}