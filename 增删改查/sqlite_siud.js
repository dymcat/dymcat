if(rep.type=="json"){rep.name="sqlite";}
global.into("#siud.js",{
id:"ID",
create_time:"创建时间",
update_time:"修改时间",
cols:`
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
`,
script:``,
});