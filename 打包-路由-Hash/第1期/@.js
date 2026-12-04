rep.body=global.utf8(global.have(rep.dir+rep.name+"."+rep.type)?rep.dir+rep.name+"."+rep.type:global.have(rep.dir+"router.hash.html")?rep.dir+"router.hash.html":global.SYS+"/router.hash.html").replace('<script src="/@/menu/.js"></script>','<script src="/@/menu/'+(req.user?req.user.role:"")+'.js"></script>'+(global.BOOK&&global.BOOK["<|>"]?global.BOOK["<|>"]:[]).map(function(item){
	return item+"/@/menu/"+(req.user?req.user.role:"")+".js";
}).filter(function(item){
	return global.have(global.path(root,item));
}).map(function(item){
	return '<script src="'+item+'"></script>';
}));