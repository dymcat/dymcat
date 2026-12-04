if(rep.type=="html"){
	rep.path=rep.dir+rep.name+"."+rep.type;
}else if(rep.type=="json"){
	try{
		if(req.method=="post"){
			rep.body=global.sqlite(rep.name,{select:"*",where:req.body.where,order:req.body.order||"修改时间 desc",page:req.body.page,size:req.body.size});
		}else if(req.method=="patch"){
			delete req.body.ID;
			req.body.修改时间=req.body.创建时间=new Date().view();
			rep.body=global.sqlite(rep.name,{insert:req.body});
		}else if(req.method=="put"){
			delete req.body.创建时间;
			req.body.修改时间=new Date().view();
			rep.body=global.sqlite(rep.name,{update:req.body,where:{ID:req.body.ID}});
		}else if(req.method=="delete"){
			rep.body=global.sqlite(rep.name,{delete:true,where:{ID:req.body.ID}});
		}
	}catch(e){
		rep.body=e;
	}
}