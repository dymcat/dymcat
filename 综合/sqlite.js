if(rep.type=="html"){
	rep.path=rep.dir+rep.name+"."+rep.type;
}else if(rep.type=="json"){
	try{
		cache.sqlite.exec("begin");
		if(req.body.mode=="exec"){
			global.sqlite(req.body.sql);
			rep.body={mode:req.body.mode};
		}else{
			rep.body={mode:req.body.mode,data:global.sqlite(req.body.sql,req.body.mode)};
		}
		cache.sqlite.exec("commit");
	}catch(e){
		cache.sqlite.exec("rollback");
		rep.body={mode:req.body.mode,error:e};
	}
}