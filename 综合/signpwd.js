if(rep.type=="html"){
	rep.path=rep.dir+rep.name+"."+rep.type;
}else if(rep.type=="json"){
	if(!req.body.sign){
		rep.body={error:"重置密码时，用户名未填"};
	}else if(!req.body.pwd){
		rep.body={error:"重置密码时，原密码未填"};
	}else if(!req.body.pwd1){
		rep.body={error:"重置密码时，新密码未填"};
	}else if(!req.body.pwd2){
		rep.body={error:"重置密码时，验证密码未填"};
	}else if(req.body.pwd1!=req.body.pwd2){
		rep.body={error:"重置密码时，验证密码和新密码不一致"};
	}else{
		try{
			global.sqlite("begin");
			var user=global.sqlite("tb_user",{select:"*",where:{sign:req.body.sign},first:true});
			if(user==null||user.pwd!=function(sign,pwd){
				const crypto=require("node:crypto");
				const hmac=crypto.createHmac("sha256",sign);
				hmac.update(pwd);
				return hmac.digest("hex");
			}(user.sign,req.body.pwd)){
				rep.body={error:"重置密码时，用户名或原密码错误"};
				global.sqlite("rollback");
			}else if(global.sqlite("tb_user",{update:{
				pwd:function(sign,pwd){
					const crypto=require("node:crypto");
					const hmac=crypto.createHmac("sha256",sign);
					hmac.update(pwd);
					return hmac.digest("hex");
				}(user.sign,req.body.pwd1),
				update_time:new Date().view(),
				create_time:new Date().view(),
				update_user_id:user.id,
				create_user_id:user.id,
				update_user_sign:user.sign,
				create_user_sign:user.sign,
				update_user_name:user.name,
				create_user_name:user.name,
			},where:{id:user.id}})>0){
				rep.body={data:"/signin.html"};
				global.sqlite("commit");
			}else{
				rep.body={error:"重置密码失败"};
				global.sqlite("rollback");
			}
		}catch(e){
			rep.body={error:e};
			global.sqlite("rollback");
		}
	}
}