global.into("#3#session.js",{name:"session",max_age:60*60});
req.user=global.session("user");
if(req.user&&req.path=="/signout.html"||!req.user&&rep.type=="html"&&req.path!="/signin.html"&&req.path!="/signup.html"&&req.path!="/signpwd.html"){
	if(req.user){
		delete global.session().user;
		delete global.session().menu;
	}
	response.writeHead(302,{Location:"/signin.html"});
	response.end();
	rep.over=true;
}else{
	global.into("#3#menu.js",{role:(req.user||{}).role});
}