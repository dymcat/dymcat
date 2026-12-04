"use strict";
if(typeof(global.into)=="function"){
	global.into((global.SYS||"../#")+"/server.big.js");
}else{
	require((global.SYS||"../#")+"/server.big.js");
}
global.server(__dirname+"/root").listen(process.env.CLUSTER==1?6174:0,function(){
	console.log("HttpServer 已启动: http://localhost:"+this.address().port);
	if(process.env.CLUSTER!=1){
		const {exec}=require("node:child_process");
		exec((process.platform=="win32"?"start":process.platform=="darwin"?"open":"xdg-open")+" http://localhost:"+this.address().port);
	}
});