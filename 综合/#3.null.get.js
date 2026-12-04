global.into("#3.js");
if(rep.over==null){
	response.writeHead(200,{"Content-Type":mime.html});
	response.end(global.utf8(global.have(__filename.replace(/\.js$/,".html"))?__filename.replace(/\.js$/,".html"):global.have(rep.dir+"router.push.html")?rep.dir+"router.push.html":global.SYS+"/router.push.html").replace('<script src="/@/menu/.js"></script>','<script src="/@/menu/'+(req.user?req.user.role:"")+'.js"></script>'+(global.BOOK&&global.BOOK["<|>"]?global.BOOK["<|>"]:[]).map(function(item){
		return item+"/@/menu/"+(req.user?req.user.role:"")+".js";
	}).filter(function(item){
		return global.have(global.path(root,item));
	}).map(function(item){
		return '<script src="'+item+'"></script>';
	})));
	rep.over=true;
}