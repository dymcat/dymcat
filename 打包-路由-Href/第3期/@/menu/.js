//globalThis.$menu$.logo={name:"呆猫网",href:"https://dymcat.github.io/favicon.ico"};
if(Array.isArray(globalThis.$menu$.head)){globalThis.$menu$.head.find(function(item){
	return Array.isArray(item.list)&&item.name=="更多";
}).list.push(...[
	{name:"页面3",href:"/第3期/页面3"},
]);}
if(Array.isArray(globalThis.$menu$.left)){
globalThis.$menu$.left.push(...[
	{name:"页面3",href:"/第3期/页面3"},
]);
globalThis.$menu$.left.find(function(item){
	return Array.isArray(item.list)&&item.name=="类目1";
}).list.push(...[
	{name:"类目1/页面3",href:"/第3期/类目1/页面3"},
]);
globalThis.$menu$.left.find(function(item){
	return Array.isArray(item.list)&&item.name=="类目2";
}).list.push(...[
	{name:"类目2/页面3",href:"/第3期/类目2/页面3"},
]);
globalThis.$menu$.left.find(function(item){
	return Array.isArray(item.list)&&item.name=="类目3";
}).list.push(...[
	{name:"类目3/页面3",href:"/第3期/类目3/页面3"},
]);
globalThis.$menu$.left.find(function(item){
	return Array.isArray(item.list)&&item.name=="类目1";
}).list.find(function(item){
	return Array.isArray(item.list)&&item.name=="类目1-1";
}).list.push(...[
	{name:"类目1/类目1-1/页面3",href:"/第3期/类目1/类目1-1/页面3"},
]);
}
if(Array.isArray(globalThis.$menu$.right)){globalThis.$menu$.right.push(...[

]);}
if(Array.isArray(globalThis.$menu$.$)){globalThis.$menu$.$.push(...[

]);}