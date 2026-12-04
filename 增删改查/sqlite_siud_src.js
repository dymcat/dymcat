if(rep.type=="html"){
	//rep.path=rep.dir+rep.name+"."+rep.type;
	//rep.body=global.utf8(root+"/@/siud.html").replace("<script></script>",`<script src="@/${rep.dir+rep.name}.js"></script>`);
	rep.body=global.utf8(root+"/@/siud.html").replace("<script></script>",`<script>
global.primary="ID";
function cols(){
	return \`
<th><input type="number" name="\${global.primary}" readonly placeholder="数据ID"/></th>
<th><input type="number" name="父级" step=1 min=1 placeholder="请输入父级"/></th>
<th><input type="text" name="唯一" placeholder="请输入唯一"/></th>
<th><input type="text" name="必填" required placeholder="请输入必填"/></th>
<th><input type="text" name="文本" placeholder="请输入文本"/></th>
<th><input type="number" name="整数" step=1 min=1 placeholder="请输入整数"/></th>
<th><input type="number" name="实数" step=0.01 placeholder="请输入实数"/></th>
<th><select name="状态" dict="sqlite$状态"></select></th>
<th><textarea name="备注" placeholder="请输入备注"></textarea></th>
<th><input type="date" name="日期"/></th>
<th><input type="datetime-local" name="时间"/></th>
	\`;
}
	</script>`);
}else if(rep.type=="json"){
	rep.name="sqlite";
	try{
		if(req.method=="post"){
			rep.body=global.sqlite(rep.name,{select:"*",where:req.body.where,order:req.body.order||"修改时间 desc",page:req.body.page,size:req.body.size});
		}else if(req.method=="patch"){
			delete req.body.ID;
			req.body.修改时间=req.body.创建时间=new Date().view();
			rep.body=global.sqlite(rep.name,{insert:req.body});
		}else if(req.method=="put"){
			delete req.body.创建时间;
			req.body.修改时间=new Date().view();
			rep.body=global.sqlite(rep.name,{update:req.body,where:{ID:req.body.ID}});
		}else if(req.method=="delete"){
			rep.body=global.sqlite(rep.name,{delete:true,where:{ID:req.body.ID}});
		}
	}catch(e){
		rep.body=e;
	}
}