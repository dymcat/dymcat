if(rep.type=="json"){rep.name="tb_file";}
global.into("#look.js",{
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
<tr hide="列表,查询,新增"><th>文件ID</th><td><input type="number" name="\${window.primary}" readonly placeholder="文件ID"/></td></tr>
<tr show="新增,编辑"><th>关联业务</th><td><input type="text" name="work" placeholder="请输入关联业务"/></td></tr>
<tr show="新增,编辑"><th>关联ID</th><td><input type="number" name="main" placeholder="请输入关联ID"/></td></tr>
<tr hide="列表,查询"><th>上传文件</th><td><input type="file" name="path"/></td></tr>
<tr><th>文件名</th><td><input type="text" name="name" placeholder="请输入文件名"/></td></tr>
<tr hide="查询,新增,编辑"><th>排序</th><td><input type="number" name="sort" step="1" value="0"/></td></tr>
<tr><th>状态</th><td><select name="status" dict="状态"></select></td></tr>
<tr hide="列表"><th>备注</th><td><textarea name="remark" placeholder="请输入备注"></textarea></td></tr>
<tr hide="新增,编辑" view="return v||m.create_user_sign;"><th>创建人</th><td><input type="text" name="create_user_name" readonly/></td></tr>
<tr hide="新增,编辑" view="return v||m.update_user_sign;"><th>修改人</th><td><input type="text" name="update_user_name" readonly/></td></tr>
<tr hide="新增,编辑"><th>创建时间</th><td><input type="datetime-local" name="create_time" readonly/></td></tr>
<tr hide="新增,编辑"><th>修改时间</th><td><input type="datetime-local" name="update_time" readonly/></td></tr>
`,
head:``,
body:`
<button class="outline small" onclick="var d=JSON.parse(this.closest('tr').getAttribute('data'));preview(d.path);d=null;">预览</button>
<button class="outline small" onclick="var d=JSON.parse(this.closest('tr').getAttribute('data'));download(d.path);d=null;">下载</button>
<button class="outline small" onclick="info(this);">查看</button>
`,
script:``,
});