if(rep.type=="html"){
	rep.path=rep.dir+rep.name+"."+rep.type;
}else if(rep.type=="json"){
	rep.name="tb_file";
	try{
		if(req.method=="post"){rep.body=global.sqlite(rep.name,{select:"*",where:req.body.where,order:(req.body.order?req.body.order+",":"")+"sort asc,update_time desc,create_time desc"});}
	}catch(e){
		rep.body=e;
	}
}