"use strict";
const cluster=require("node:cluster");
const os=require("node:os");
if(cluster.isPrimary){
	console.log(new Date().toLocaleString(),"Primary",process.pid);
	process.env.CLUSTER=1;
	for(var i=0,n=os.availableParallelism();i<n;i++){
		cluster.fork();
	}
	cluster.on("online",function(worker){
		worker.report=new Date().getTime();
		console.log(new Date().toLocaleString(),"Worker",worker.process.pid);
	});
	cluster.on("message",function(worker,message){
		if(message=="hey"){
			worker.report=new Date().getTime();
		}else if(message=="set"){
			worker.timeout=setTimeout(function(){
				worker.kill();
			},1000*17);
		}else if(message=="clr"&&worker.timeout){
			clearTimeout(worker.timeout);
			worker.timeout=null;
		}
	});
	cluster.on("exit",function(worker,code,signal){
		if(code!=0&&!worker.exitedAfterDisconnect){cluster.fork();}
	});
	setInterval(function(){
		var time=new Date().getTime();
		for(var item of Object.values(cluster.workers)){
			if(time-item.report>1000*41){item.kill();}
		}
	},1000*43);
}else{
	setInterval(function(){
		process.send("hey");
	},1000*13);
	if(typeof(global.into)=="function"){
		global.into(__dirname+"/main.js");
	}else{
		require(__dirname+"/main.js");
	}
}