if(rep.type=="json"){rep.name="tb_user";}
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
rows:`
<tr hide="列表,查询,新增"><th>用户ID</th><td><input type="number" name="\${window.primary}" readonly placeholder="用户ID"/></td></tr>
<tr><th>用户名</th><td><input type="text" name="sign" required placeholder="请输入用户名"/></td></tr>
<tr hide="列表,查询,新增,编辑"><th>密码</th><td><input type="password" name="pwd" required placeholder="请输入密码"/></td></tr>
<tr><th>姓名</th><td><input type="text" name="name" placeholder="请输入姓名"/></td></tr>
<tr><th>性别</th><td><select name="sex" dict="user$sex"></select></td></tr>
<tr><th>生日</th><td><input type="date" name="birth"/></td></tr>
<tr><th>身高</th><td><input type="number" name="height" step="1" min="1" placeholder="请输入身高(cm)"/></td></tr>
<tr><th>体重</th><td><input type="number" name="weight" step="0.01" min="0.01" placeholder="请输入体重(kg)"/></td></tr>
<tr hide="列表"><th>居住地</th><td><input type="text" name="home" placeholder="请输入居住地"/></td></tr>
<tr hide="查询,新增,编辑"><th>排序</th><td><input type="number" name="sort" step="1" value="0"/></td></tr>
<tr><th>状态</th><td><select name="status" dict="状态"></select></td></tr>
<tr hide="列表"><th>备注</th><td><textarea name="remark" placeholder="请输入备注"></textarea></td></tr>
<tr><th>角色</th><td><select name="role" dict="user$role"></select></td></tr>
<tr><th>部门</th><td><input type="text" name="dept_name" readonly placeholder="请选择部门" onclick="show('dept.html?@cb=选择部门回调&id='+this.closest('tbody').querySelector('input[name=dept_id]').value);"/></td></tr>
<tr hide="列表"><th>部门编码</th><td><input type="text" name="dept_code" readonly/></td></tr>
<tr hide="列表,查询"><th>部门ID</th><td><input type="number" name="dept_id" readonly/></td></tr>
<tr hide="列表"><th>领导</th><td><input type="text" name="leader_name" readonly placeholder="请选择领导" onclick="show('user.html?@cb=选择领导回调&id='+this.closest('tbody').querySelector('input[name=leader_id]').value);"/></td></tr>
<tr hide="列表"><th>领导用户名</th><td><input type="text" name="leader_sign" readonly/></td></tr>
<tr hide="列表,查询"><th>领导ID</th><td><input type="number" name="leader_id" readonly/></td></tr>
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
<hr>
<button class="outline">批量放行</button>
<button class="outline">批量驳回</button>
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
<button class="outline" onclick="var d=JSON.parse(this.closest('tr').getAttribute('data'));show('user.html?@eq=leader_id&leader_id='+d.id+'&leader_sign='+d.sign+'&leader_name='+d.name);d=null;">所管用户</button>
<button class="outline" onclick="var d=JSON.parse(this.closest('tr').getAttribute('data'));show('file/look.image.html?@eq=work,main&work=用户图片&main='+d.id);d=null;">用户图片陈列</button>
<button class="outline" onclick="var d=JSON.parse(this.closest('tr').getAttribute('data'));show('file/crud.image.html?@eq=work,main&work=用户图片&main='+d.id);d=null;">用户图片管理</button>
<button class="outline" onclick="var d=JSON.parse(this.closest('tr').getAttribute('data'));show('file/look.html?@eq=work,main&work=用户文件&main='+d.id);d=null;">用户文件陈列</button>
<button class="outline" onclick="var d=JSON.parse(this.closest('tr').getAttribute('data'));show('file/crud.html?@eq=work,main&work=用户文件&main='+d.id);d=null;">用户文件管理</button>
</menu>
</ot-dropdown>
`,
script:`
function 选择部门回调(json){
	if(json){
		json=JSON.parse(json);
		document.querySelector("dialog input[name='dept_id']").value=json.id;
		document.querySelector("dialog input[name='dept_code']").value=json.code;
		document.querySelector("dialog input[name='dept_name']").value=json.name;
		json=null;
	}
	remove();
}
function 选择领导回调(json){
	if(json){
		json=JSON.parse(json);
		document.querySelector("dialog input[name='leader_id']").value=json.id;
		document.querySelector("dialog input[name='leader_sign']").value=json.sign;
		document.querySelector("dialog input[name='leader_name']").value=json.name;
		json=null;
	}
	remove();
}
`,
});