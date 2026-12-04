if(rep.type=="html"){
	rep.path=rep.dir+rep.name+"."+rep.type;
}else if(rep.type=="json"){
	try{
		var list=[];
		function push(args,type){
			var map={type:type,data:Array.prototype.slice.call(args).map(function(item){
				try{
					if(typeof(item)=="function"){item=item();}
					if(Array.isArray(item)||Object.prototype.toString.call(item)=="[object Object]"){item=JSON.stringify(item);}
					return (item+"").replace(/</g,"&lt;").replace(/>/g,"&gt;");
				}catch(e){
					map.type="error";
					return e;
				}
			})};
			list.push(map);
		}
		list.push({type:"result",data:new Function("console",req.body.code)({
			log:function(){push(arguments,"log");},
			debug:function(){push(arguments,"debug");},
			trace:function(){push(arguments,"trace");},
			info:function(){push(arguments,"info");},
			warn:function(){push(arguments,"warn");},
			error:function(){push(arguments,"error");},
		})});
		rep.body=list;
		list=null;
	}catch(e){
		rep.body={error:e};
	}
}