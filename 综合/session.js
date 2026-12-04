if(rep.type=="html"){
	rep.body=function(map){
		var html='<table width="100%" border=1 style="border-collapse:collapse;"><thead>';
		html+='<tr><th style="border:none;"><input type="text" style="text-align:center;width:100%;height:30;"/></th><th style="border:none;"><input type="text" style="text-align:center;width:100%;height:30;"/></th><th style="border:none;"><button style="width:100%;height:30;" onclick="save(this);">保存</button></th></tr>';
		html+='<tr><th width="20%">名称</th><th>内容</th><th width="10%">操作</th></tr>';
		html+='</thead><tbody>';
		for(var key in map){
			var view=key=="time"||key=="lang"||key=="user"||key=="menu"||global.type(map[key])=="Object";
			html+='<tr><th>'+key+'</th><th'+(view?' colspan=2 style="word-break:break-all;text-align:left;"':'')+'>'+(global.type(map[key])=="Object"?JSON.stringify(map[key]):map[key])+'</th>'+(view?'':'<th><button style="width:100%;height:30;" onclick="drop(this);">删除</button></th>')+'</tr>';
		}
		html+='</tbody></table>';
		html+='<script>'+`
			var page=location.pathname.replace(/^.*\\/|\\.html$/g,"");
			var save_submit_flag=false;
			function save(that){
				if(save_submit_flag){return;}
				var input=that.parentNode.parentNode.querySelectorAll("input");
				if(input[0].value.trim()==""){alert("Session数据名称不能为空");return;}
				if(input[0].value.trim()=="time"||input[0].value.trim()=="lang"||input[0].value.trim()=="user"||input[0].value.trim()=="menu"){alert("所填数据名称不可使用");return;}
				if(input[1].value.trim()==""){alert("Session数据内容不能为空");return;}
				save_submit_flag=true;
				fetch(page+".json",{method:"PATCH",body:JSON.stringify({
					name:input[0].value.trim(),
					text:input[1].value.trim(),
				}),headers:{
					"Content-Type":"application/json",
				},}).then(function(response){
					return response.json();
				}).then(function(data){
					if(data.name&&data.text){
						var tbody=that.parentNode.parentNode.parentNode.parentNode.querySelector("tbody");
						tbody.querySelectorAll("tr").forEach(function(tr){
							var th=tr.querySelectorAll("th");
							if(th[0].innerHTML==data.name){
								th[1].innerHTML=data.text;
								tbody=tr=th=null;
								return;
							}
						});
						if(tbody){
							tbody.appendChild(function(){
								var tr=document.createElement("tr");
								tr.innerHTML='<th>'+data.name+'</th><th>'+data.text+'</th><th><button style="width:100%;height:30;" onclick="drop(this);">删除</button></th>';
								return tr;
							}());
							tbody=null;
						}
						input[0].value=input[1].value="";
					}else{
						alert("保存Session数据失败");
					}
					that=input=null;
				}).finally(function(){
					save_submit_flag=false;
				});
			}
			function drop(that){
				var th=that.parentNode.parentNode.querySelectorAll("th");
				fetch(page+".json?name="+th[0].innerHTML,{method:"DELETE"}).then(function(response){
					return response.json();
				}).then(function(data){
					that.parentNode.parentNode.parentNode.removeChild(that.parentNode.parentNode);
					that=th=null;
				});
			}
		`+'</script>';
		return html;
	}(global.session());
}else if(rep.type=="json"){
	if(req.method=="patch"){
		rep.body=global.session(req.body.name,req.body.text)?{name:req.body.name,text:req.body.text}:{};
	}else if(req.method=="delete"){
		delete global.session()[req.body.name];
		rep.body={name:req.body.name};
	}
}