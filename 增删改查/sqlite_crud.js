var head=[`
<button class="outline small" style="padding-right:var(--space-2);" onclick="add(this);">新增</button>
<button class="outline small" style="padding-left:var(--space-2);padding-right:var(--space-2);" onclick="wipe();">删已选</button>
`,`
<button class="outline small" style="padding-right:var(--space-2);" onclick="add(this);">新增</button>
<button class="outline small" style="padding-left:var(--space-2);padding-right:var(--space-2);" onclick="wipe();">删已选</button>
<ot-dropdown>
<button popovertarget="\${random}" class="outline small" style="vertical-align:middle;">
<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
</button>
<menu popover="" id="\${random}">
<button class="outline">批量导入</button>
<button class="outline">批量导出</button>
<hr>
<button class="outline">批量放行</button>
<button class="outline">批量驳回</button>
</menu>
</ot-dropdown>
`,`
<button class="outline small" onclick="add(this);">新增</button>
<ot-dropdown>
<button popovertarget="\${random}" class="outline small" style="vertical-align:middle;">
<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
</button>
<menu popover="" id="\${random}">
<button class="outline">批量导入</button>
<button class="outline">批量导出</button>
<hr>
<button class="outline">批量放行</button>
<button class="outline">批量驳回</button>
<hr>
<button class="outline" onclick="wipe();">删已选</button>
</menu>
</ot-dropdown>
`,`
<ot-dropdown>
<button popovertarget="\${random}" class="outline small" style="vertical-align:middle;">
<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
</button>
<menu popover="" id="\${random}">
<button class="outline">批量导入</button>
<button class="outline">批量导出</button>
<hr>
<button class="outline">批量放行</button>
<button class="outline">批量驳回</button>
<hr>
<button class="outline" onclick="add(this);">新增</button>
<button class="outline" onclick="wipe();">删已选</button>
</menu>
</ot-dropdown>
`];
var body=[`
<button class="outline small" onclick="edit(this);">编辑</button>
<button class="outline small" onclick="drop(this);">删除</button>
`,`
<button class="outline small" onclick="edit(this);">编辑</button>
<button class="outline small" onclick="drop(this);">删除</button>
<ot-dropdown>
<button popovertarget="\${random}" class="outline small" style="vertical-align:middle;">
<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
</button>
<menu popover="" id="\${random}">
<button class="outline" onclick="var data=JSON.parse(this.parentNode.parentNode.parentNode.parentNode.getAttribute('data'));show('sqlite.html?父级='+data.ID);data=null;">子项管理</button>
</menu>
</ot-dropdown>
`,`
<button class="outline small" onclick="edit(this);">编辑</button>
<ot-dropdown>
<button popovertarget="\${random}" class="outline small" style="vertical-align:middle;">
<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
</button>
<menu popover="" id="\${random}">
<button class="outline" onclick="drop(this.parentNode.parentNode);">删除</button>
<hr>
<button class="outline" onclick="var data=JSON.parse(this.parentNode.parentNode.parentNode.parentNode.getAttribute('data'));show('sqlite.html?父级='+data.ID);data=null;">子项管理</button>
</menu>
</ot-dropdown>
`,`
<ot-dropdown>
<button popovertarget="\${random}" class="outline small" style="vertical-align:middle;">
<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
</button>
<menu popover="" id="\${random}">
<button class="outline" onclick="var data=JSON.parse(this.parentNode.parentNode.parentNode.parentNode.getAttribute('data'));show('sqlite.html?父级='+data.ID);data=null;">子项管理</button>
<hr>
<button class="outline" onclick="edit(this.parentNode.parentNode);">编辑</button>
<button class="outline" onclick="drop(this.parentNode.parentNode);">删除</button>
</menu>
</ot-dropdown>
`];
if(rep.type=="json"){rep.name="sqlite";}
global.into("#crud.js",{
id:"ID",
create_time:"创建时间",
update_time:"修改时间",
rows:`
<tr hide="列表,查询,新增"><th></th><td><input type="number" name="\${global.primary}" readonly placeholder="数据ID"/></td></tr>
<tr><th></th><td><input type="number" name="父级" step=1 min=1 placeholder="请选择父级" onclick="show('sqlite.html?@cb=选择父级回调&ID='+this.parentNode.parentNode.parentNode.querySelector('input[name=父级]').value);"/></td></tr>
<tr><th></th><td><input type="text" name="唯一" placeholder="请输入唯一"/></td></tr>
<tr><th></th><td><input type="text" name="必填" required placeholder="请输入必填"/></td></tr>
<tr><th></th><td><input type="text" name="文本" placeholder="请输入文本"/></td></tr>
<tr><th></th><td><input type="number" name="整数" step=1 min=1 placeholder="请输入整数"/></td></tr>
<tr><th></th><td><input type="number" name="实数" step=0.01 placeholder="请输入实数"/></td></tr>
<tr><th></th><td><select name="状态" dict="sqlite$状态"></select></td></tr>
<tr><th></th><td><textarea name="备注" placeholder="请输入备注"></textarea></td></tr>
<tr><th></th><td><input type="date" name="日期"/></td></tr>
<tr><th></th><td><input type="datetime-local" name="时间"/></td></tr>
<tr hide="新增,编辑"><th></th><td><input type="datetime-local" name="修改时间"/></td></tr>
<tr hide="新增,编辑"><th></th><td><input type="datetime-local" name="创建时间"/></td></tr>
`,
head:head[1],
body:body[1],
script:`
function 选择父级回调(json){
	if(json){
		json=JSON.parse(json);
		document.querySelector("dialog table input[name='父级']").value=json.ID;
		json=null;
	}
	remove();
}
`,
});