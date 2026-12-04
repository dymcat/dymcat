globalThis.$i18n$={};
globalThis.i18n=function(key,...args){
	return (globalThis.$i18n$[key]==null?key.replace(/^.*?\//,""):globalThis.$i18n$[key]).replace(/(\\?)\{(\d+)\}/g,function(match,keep,index){
		return keep?match.substring(1):args[+index-1]==null?match:args[+index-1];
	});
};