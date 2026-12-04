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