if(rep.type=="html"){
	rep.path=rep.dir+rep.name+"."+rep.type;
}else if(rep.type=="json"){
	if(!req.body.sign){
		rep.body={error:"登录时，用户名未填"};
	}else if(!req.body.pwd){
		rep.body={error:"登录时，密码未填"};
	}else{
		try{
			var user=global.sqlite("tb_user",{select:"*",where:{sign:req.body.sign},first:true});
			if(user==null||user.pwd!=function(sign,pwd){
				const crypto=require("node:crypto");
				const hmac=crypto.createHmac("sha256",sign);
				hmac.update(pwd);
				return hmac.digest("hex");
			}(user.sign,req.body.pwd)){
				rep.body={error:"登录时，用户名或密码错误"};
			}else{
				user["#id"]="id";
				user["#sign"]="sign";
				user["#name"]="name";
				rep.user=user;
				rep.body={data:"/"};
			}
		}catch(e){
			rep.body={error:e};
		}
	}
}