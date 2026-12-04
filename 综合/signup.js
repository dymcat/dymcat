if(rep.type=="html"){
	rep.path=rep.dir+rep.name+"."+rep.type;
}else if(rep.type=="json"){
	if(!req.body.sign){
		rep.body={error:"注册时，用户名未填"};
	}else if(!req.body.pwd){
		rep.body={error:"注册时，密码未填"};
	}else if(!req.body.pwd2){
		rep.body={error:"注册时，验证密码未填"};
	}else if(req.body.pwd!=req.body.pwd2){
		rep.body={error:"注册时，两次密码不一致"};
	}else{
		try{
			global.sqlite("begin");
			var id=global.sqlite("tb_user",{insert:{
				sign:req.body.sign,
				pwd:function(sign,pwd){
					const crypto=require("node:crypto");
					const hmac=crypto.createHmac("sha256",sign);
					hmac.update(pwd);
					return hmac.digest("hex");
				}(req.body.sign,req.body.pwd),
				update_time:new Date().view(),
				create_time:new Date().view(),
				update_user_sign:req.body.sign,
				create_user_sign:req.body.sign,
			}});
			if(id>0&&global.sqlite("tb_user",{update:{
				role:id<4?"coder":id<6?"admin":"newer",
				update_user_id:id,
				create_user_id:id,
			},where:{id:id}})>0){
				var user=global.sqlite("tb_user",{select:"*",where:{id:id},first:true});
				user["#id"]="id";
				user["#sign"]="sign";
				user["#name"]="name";
				rep.user=user;
				rep.body={data:"/"};
				global.sqlite("commit");
			}else{
				rep.body={error:"注册失败"};
				global.sqlite("rollback");
			}
		}catch(e){
			rep.body={error:e};
			global.sqlite("rollback");
		}
	}
}