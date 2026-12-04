if(rep.type=="json"){rep.name="tb_dept";}
global.into("#crud.js",{
id:"id",
sort:"sort",
create_time:"create_time",
update_time:"update_time",
create_user_id:"create_user_id",
create_user_sign:"create_user_sign",
create_user_name:"create_user_name",
update_user_id:"update_user_id",
update_user_sign:"update_user_sign",
update_user_name:"update_user_name",
Sortable:true,
rows:`
<tr hide="列表,查询,新增"><th>部门ID</th><td><input type="number" name="\${window.primary}" readonly placeholder="部门ID"/></td></tr>
<tr><th>部门编码</th><td><input type="text" name="code" required placeholder="请输入部门编码"/></td></tr>
<tr><th>部门名称</th><td><input type="text" name="name" required placeholder="请输入部门名称"/></td></tr>
<tr hide="查询,新增,编辑"><th>排序</th><td><input type="number" name="sort" step="1" value="0"/></td></tr>
<tr><th>状态</th><td><select name="status" dict="状态"></select></td></tr>
<tr hide="列表"><th>备注</th><td><textarea name="remark" placeholder="请输入备注"></textarea></td></tr>
<tr hide="列表"><th>上级部门</th><td><input type="text" name="leader_name" readonly placeholder="请选择上级部门" onclick="show('dept.html?@cb=选择上级部门回调&id='+this.closest('tbody').querySelector('input[name=leader_id]').value);"/></td></tr>
<tr hide="列表"><th>上级部门编码</th><td><input type="text" name="leader_code" readonly/></td></tr>
<tr hide="列表,查询"><th>上级部门ID</th><td><input type="number" name="leader_id" readonly/></td></tr>
<tr hide="新增,编辑" view="return v||m.create_user_sign;"><th>创建人</th><td><input type="text" name="create_user_name" readonly/></td></tr>
<tr hide="新增,编辑" view="return v||m.update_user_sign;"><th>修改人</th><td><input type="text" name="update_user_name" readonly/></td></tr>
<tr hide="新增,编辑"><th>创建时间</th><td><input type="datetime-local" name="create_time" readonly/></td></tr>
<tr hide="新增,编辑"><th>修改时间</th><td><input type="datetime-local" name="update_time" readonly/></td></tr>
`,
head:`
<button class="outline small" style="padding-right:var(--space-2);" onclick="add(this);">新增</button>
<button class="outline small" style="padding-left:var(--space-2);padding-right:var(--space-2);" onclick="wipe();">删已选</button>
<ot-dropdown>
<button popovertarget="\${random}" class="outline small" style="vertical-align:middle;">
<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
</button>
<menu popover="" id="\${random}">
<button class="outline">批量导入</button>
<button class="outline">批量导出</button>
</menu>
</ot-dropdown>
`,
body:`
<button class="outline small" onclick="edit(this);">编辑</button>
<button class="outline small" onclick="drop(this);">删除</button>
<ot-dropdown>
<button popovertarget="\${random}" class="outline small" style="vertical-align:middle;">
<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
</button>
<menu popover="" id="\${random}">
<button class="outline" onclick="var d=JSON.parse(this.closest('tr').getAttribute('data'));show('dept.html?@eq=leader_id&leader_id='+d.id+'&leader_code='+d.code+'&leader_name='+d.name);d=null;">下级部门管理</button>
<button class="outline" onclick="var d=JSON.parse(this.closest('tr').getAttribute('data'));show('user.html?@eq=dept_id&dept_id='+d.id+'&dept_code='+d.code+'&dept_name='+d.name);d=null;">部门用户管理</button>
</menu>
</ot-dropdown>
`,
script:`
function 选择上级部门回调(json){
	if(json){
		json=JSON.parse(json);
		document.querySelector("dialog input[name='leader_id']").value=json.id;
		document.querySelector("dialog input[name='leader_code']").value=json.code;
		document.querySelector("dialog input[name='leader_name']").value=json.name;
		json=null;
	}
	remove();
}
`,
});