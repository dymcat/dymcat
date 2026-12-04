if((rep.name=="signin"||rep.name=="signup")&&rep.user){
	global.session("user",rep.user);
	delete global.session().menu;
}