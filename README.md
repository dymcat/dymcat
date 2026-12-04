
# 项目结构
```bash
我的项目/
  ├── dymcat.exe       启动期+运行时
  └── dymcat.js        推荐启动脚本
  └── main.js          HttpServer
  └── cluster.js       多进程调度器，单进程main.js和多进程cluster.js选一个作为项目入口程序即可
  └── #0.txt           路径配置器，位于root下
  └── .js              默认首页业务代码文件，位于root下
```
```dymcat.js
"use strict";
if(typeof(args)=="undefined"){
	if(global.BOOK&&global.BOOK["<|>"]){
		const fs=require("node:fs");
		for(var name of fs.readdirSync(process.cwd())){
			if(/第\d+期/.test(name)&&fs.existsSync(process.cwd()+"/"+name+"/dymcat.js")){global.BOOK["<|>"].push(name);}
		}
	}
	if(typeof(global.into)=="function"){
		global.into(__dirname+"/main.js");
	}else{
		require(__dirname+"/main.js");
	}
}else{
	args.omit=function(item,name,dir,room,root){
		return false
			||dir.replace(/^.*\//,"").charAt(0)=="."
			||name.charAt(0)=="."&&!name.endsWith(".js")
			||name.endsWith(".map")
			||name.endsWith(".lock")
			||name.endsWith(".log")
			||[
				"README.md",
				"LICENSE",
				"AUTHORS",
				"VERSION",
				"CNAME",
			].includes(name)
		;
	};
	return args;
}
```
```main.js
"use strict";
if(typeof(global.into)=="function"){
	global.into((global.SYS||"../#")+"/server.big.js");
}else{
	require((global.SYS||"../#")+"/server.big.js");
}
global.server(__dirname).listen(process.env.CLUSTER==1?6174:0,function(){
	console.log("HttpServer 已启动: http://localhost:"+this.address().port);
	if(process.env.CLUSTER!=1){
		const {exec}=require("node:child_process");
		exec((process.platform=="win32"?"start":process.platform=="darwin"?"open":"xdg-open")+" http://localhost:"+this.address().port);
	}
});
```
```cluster.js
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
```
```#0.txt
>>"root"|"sys"
对于root路径资源，优先使用root目录<*>，没有就使用global.SYS目录<?>，没有就使用root目录
/第\d+期/>>"cwd"/"key"|"root"/"key"
如果路径被正则匹配到，优先使用启动器目录路径，没有就使用root下
```
```.js
rep.body=`<h1>首页</h1><h3>${new Date().view()}</h3>`;
```

# root目录更多文件
```bash
<*>/
  ├── #1.js          Web服务器启动时仅执行1次，此时请求还没有来
  └── #2.js          每次请求到来后，在接收参数之前执行
  └── #3.js          参数接收后，在业务代码之前执行
  └── #3@.js         在响应静态资源之前执行
  └── #4.js          业务执行后，在响应之前执行
  └── #5.js          响应完成后执行
  └── #5@.js         在响应静态资源之后执行
```

# 启动方式
```bash
目前dymcat.exe官方只提供了Windows平台可用的单文件exe执行程序，有以下4种途径可以启动应用
```
## 双击exe启动同目录同名js文件
```bash
我的项目/
  ├── dymcat.exe
  └── dymcat.js

我的项目/
  ├── NewName.exe
  └── NewName.js
```
## 双击cmd启动指定路径和名称的js文件
```bash
我的项目/
  ├── dymcat.exe -js "main.js"
  └── main.js

dymcat.exe -js "我的项目/main.js"
我的项目/
  └── main.js
```
## 拖拽js文件或文件夹到exe上启动项目
```bash
鼠标拖拽 main.js 到 dymcat.exe

鼠标拖拽含有 dymcat.js 这个文件的文件夹到 dymcat.exe
```
## debug方式启动，cmd带-debug参数启动项目，然后浏览器访问chrome://inspect/#devices进行调式
```bash
dymcat.exe -debug 127.0.0.1:9229/false

dymcat.exe -js dymcat.js -debug 127.0.0.1:9229/false
```

# 打包项目，生成exe
```bash
官方dymcat.exe是基于NodeJS提供的SEA技术进行第1次打包的产物，由于NodeJS本身有100M，dymcat官方内置代码不多，才2M，加上修改exe文件一些属性，最终产物大约104M
```
## 原作者基于官方提供dymcat.exe进行第2次打包，-root含有dymcat.js文件的项目目录，是必填项，-exe即将生成的新exe产物，-cmd当前cmd文件，如果cmd文件位于-root里面，可排除将cmd打包进exe产物，-add打包后的产物不允许再打包，等效于-add !，-add ?打包后的产物允许再打包，但是不允许覆盖已经存在的文件，-add *打包后的产物允许再打包，允许覆盖已经存在的文件。注意：原创作者是项目奠基人，负责项目基础功能配置和框架定型
```bash
dymcat.exe -root "我的项目" -exe "%~dp0我的项目.exe" -cmd "%~nx0" -add *

dymcat.exe -root "%~dp0" -exe "%~dp0book.exe" -cmd "%~nx0" -add

dymcat.exe -root "%~n0" -exe "%~dp0%~n0.exe" -cmd "%~nx0" -add ?
```
## 非原创后续接力打包，用户在原创产物或后续产物基础上再打包生成新的exe产物，-add参数一旦被设置成!，生成的产物后续将不可再打包，设置成?后续将不可再退回到*
```bash
第1期.exe -root "第2期" -exe "%~dp0第2期.exe" -cmd "%~nx0" -add *

第2期.exe -root "%~n0" -exe "%~dp0%~n0.exe" -cmd "%~nx0" -add ?
```
