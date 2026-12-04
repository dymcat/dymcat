if(rep.type=="html"){
	rep.body=function(list){
		var html='<table width="100%" border=1 style="border-collapse:collapse;"><thead>';
		html+='<tr><th style="border:none;"><input type="text" style="text-align:center;width:100%;height:30;"/></th><th style="border:none;"><select style="text-align:center;width:100%;height:30;"><option value="latest">最新版</option><option value="version">获取版本列表</option></select></th><th style="border:none;"><button style="width:100%;height:30;" onclick="add(this);">安装</button></th></tr>';
		html+='<tr><th width="45%">名称</th><th width="45%">版本</th><th>操作</th></tr>';
		html+='</thead><tbody>';
		list.forEach(function(item){
			html+='<tr><th>'+item.name+'</th><th style="word-break:break-all;text-align:'+(item.version?"center":"left")+';">'+(item.version||item.error)+'</th><th><button style="width:100%;height:30;" onclick="drop(this);">卸载</button></th></tr>';
		});
		html+='</tbody></table>';
		html+='<script>'+`
			var page=location.pathname.replace(/^.*\\/|\\.html$/g,"");
			document.querySelector("table thead th input").onchange=function(event){
				document.querySelector("table thead th select").innerHTML='<option value="latest">最新版</option><option value="version">获取版本列表</option>';
			};
			document.querySelector("table thead th select").onchange=function(){
				if(this.value!="version"||document.querySelector("table thead th input").value.trim()==""){return;}
				var that=this;
				fetch(page+".json",{method:"PUT",body:JSON.stringify({
					name:document.querySelector("table thead th input").value.trim(),
				}),headers:{
					"Content-Type":"application/json",
				},}).then(function(response){
					return response.json();
				}).then(function(data){
					if(!data.created||!data.modified){alert("未获取到安装包信息");return;}
					data=Object.keys(data).filter(function(item){return /^\\d+\\.\\d+\\.\\d+[\\w\\.\\-\\+\\d]*$/.test(item);});
					that.innerHTML=data.map(function(item){
						return '<option value="'+item+'">'+item+'</option>';
					}).join("");
					that.value=data[data.length-1];
					data=null;
				});
			};
			var add_submit_flag=false;
			function add(that){
				if(add_submit_flag){return;}
				if(document.querySelector("table thead th input").value.trim()==""){alert("安装包名称不能为空");return;}
				add_submit_flag=true;
				fetch(page+".json",{method:"PATCH",body:JSON.stringify({
					name:document.querySelector("table thead th input").value.trim(),
					version:document.querySelector("table thead th select").value,
				}),headers:{
					"Content-Type":"application/json",
				},}).then(function(response){
					return response.json();
				}).then(function(data){
					if(!data.name||!data.version){
						alert("调用安装包指令，返回结果不全");
						return;
					}
					if(data.back==null){
						if(data.version==document.querySelector("table thead th select").value){
							alert("安装包"+data.name+"已安装"+data.version+"版本，无需重复安装");
						}else if(confirm("安装包"+data.name+"已安装"+data.version+"版本，确定卸载后重新安装吗")){
							drop(data.name);
						}
						return;
					}
					if(data.back===false){
						alert("未能获取到"+data.version+"版本的安装包"+data.name);
						return;
					}
					if(data.back&&data.back.message){
						alert(data.back.message);
						return;
					}
					var tbody=that.parentNode.parentNode.parentNode.parentNode.querySelector("tbody");
					tbody.querySelectorAll("tr").forEach(function(tr){
						var th=tr.querySelectorAll("th");
						if(th[0].innerHTML==data.name&&th[1].innerHTML==data.version){
							tr.style.background=\`rgba(${parseInt(Math.random()*256)},${parseInt(Math.random()*256)},${parseInt(Math.random()*256)},0.5)\`;
							tbody=tr=th=null;
							return;
						}
					});
					if(tbody){
						tbody.appendChild(function(){
							var tr=document.createElement("tr");
							tr.innerHTML='<th>'+data.name+'</th><th>'+data.version+'</th><th><button style="width:100%;height:30;" onclick="drop(this);">卸载</button></th>';
							return tr;
						}());
						tbody=null;
					}
					document.querySelector("table thead th input").value="";
					document.querySelector("table thead th input").onchange();
					that=null;
				}).finally(function(){
					add_submit_flag=false;
				});
			}
			function drop(that){
				var button;
				if(typeof(that)=="string"){
					that=Array.from(document.querySelectorAll("table tbody tr")).find(function(tr){
						return that==tr.querySelector("th:first-of-type").innerHTML;
					});
					if(that){
						that=that.querySelector("th button");
						button=document.querySelector("table thead th button");
					}else{
						alert("未发现该卸载的安装包，取消重新安装");
						return;
					}
				}
				var th=that.parentNode.parentNode.querySelectorAll("th");
				fetch(page+".json?name="+th[0].innerHTML,{method:"DELETE"}).then(function(response){
					return response.json();
				}).then(function(data){
					if(data.back==null){alert("未发现该安装包，无需卸载");}
					if(data.back===false){
						alert("卸载安装包失败");
						return;
					}
					that.parentNode.parentNode.parentNode.removeChild(that.parentNode.parentNode);
					that=th=null;
					if(button){add(button);}
				});
			}
		`+'</script>';
		return html;
	}(global.dcpm.list());
}else if(rep.type=="json"){
	if(req.method=="put"){
		global.dcpm.version(req.body.name).then(function(data){
			delete rep.over;
			rep.body=data;
			server.echo(root,mime,cache,server,request,response,req,rep);
		});
		rep.over=true;
	}else if(req.method=="patch"){
		global.dcpm.add(req.body.name,req.body.version).then(function(data){
			delete rep.over;
			rep.body=data;
			server.echo(root,mime,cache,server,request,response,req,rep);
		});
		rep.over=true;
	}else if(req.method=="delete"){
		rep.body={back:global.dcpm.drop(req.body.name)};
	}
}