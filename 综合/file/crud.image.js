if(rep.type=="html"){
	rep.path=rep.dir+rep.name+"."+rep.type;
}else if(rep.type=="json"){
	rep.name="tb_file";
	try{
		if(req.method=="post"){
			rep.body=global.sqlite(rep.name,{select:"*",where:req.body.where,order:(req.body.order?req.body.order+",":"")+"sort asc,update_time desc,create_time desc"});
		}else if(req.method=="patch"){
			delete req.body.id;
			req.body.create_time=new Date().view();
			req.body.update_time=new Date().view();
			var user=req.user||{};
			if(user["#id"]){req.body.create_user_id=user[user["#id"]];}
			if(user["#sign"]){req.body.create_user_sign=user[user["#sign"]];}
			if(user["#name"]){req.body.create_user_name=user[user["#name"]];}
			if(user["#id"]){req.body.update_user_id=user[user["#id"]];}
			if(user["#sign"]){req.body.update_user_sign=user[user["#sign"]];}
			if(user["#name"]){req.body.update_user_name=user[user["#name"]];}
			user=null;
			rep.body=0;
			req.body.path.split("|").forEach(function(item){
				if(global.sqlite(rep.name,{insert:{...req.body,path:item,name:item.replace(/^.*[\\\/]/,"")}})>0){rep.body++;}
			});
		}else if(req.method=="put"){
			if(Array.isArray(req.body)){
				try{
					global.sqlite("begin");
					rep.body=0;
					var full=false;
					for(var item of req.body){
						if(typeof(item)=="boolean"){
							full=item;
							continue;
						}
						if(full){
							delete item.create_time;
							delete item.create_user_id;
							delete item.create_user_sign;
							delete item.create_user_name;
							item.update_time=new Date().view();
							var user=req.user||{};
							if(user["#id"]){item.update_user_id=user[user["#id"]];}
							if(user["#sign"]){item.update_user_sign=user[user["#sign"]];}
							if(user["#name"]){item.update_user_name=user[user["#name"]];}
							user=null;
						}
						var where={id:item.id};
						delete item.id;
						rep.body+=global.sqlite(rep.name,{update:item,where:where});
						where=null;
					}
					global.sqlite("commit");
				}catch(e){
					rep.body={error:e};
					global.sqlite("rollback");
				}
			}else{
				var list=[];
				if(req.body.path){list=global.sqlite(rep.name,{select:"path",where:{id:req.body.id}});}
				delete req.body.create_time;
				delete req.body.create_user_id;
				delete req.body.create_user_sign;
				delete req.body.create_user_name;
				req.body.update_time=new Date().view();
				var user=req.user||{};
				if(user["#id"]){req.body.update_user_id=user[user["#id"]];}
				if(user["#sign"]){req.body.update_user_sign=user[user["#sign"]];}
				if(user["#name"]){req.body.update_user_name=user[user["#name"]];}
				user=null;
				rep.body=global.sqlite(rep.name,{update:req.body,where:{id:req.body.id}});
				if(rep.body>0&&list.length>0){
					list.forEach(function(item){
						item.path.split("|").forEach(function(item){
							global.drop(global.path(root,item.replace(/^\//,"")));
						});
					});
				}
				list=null;
			}
		}else if(req.method=="delete"){
			var list=global.sqlite(rep.name,{select:"path",where:{id:req.body.id}});
			rep.body=global.sqlite(rep.name,{delete:true,where:{id:req.body.id}});
			if(rep.body>0&&list.length>0){
				list.forEach(function(item){
					item.path.split("|").forEach(function(item){
						global.drop(global.path(root,item.replace(/^\//,"")));
					});
				});
			}
			list=null;
		}
	}catch(e){
		rep.body=e;
	}
}