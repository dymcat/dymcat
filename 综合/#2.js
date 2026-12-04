global.into("#2#reset.js");
global.into("#2#console.js");
if(global.have("#2#proxy.json")){global.into("#2#proxy.min.js",{print:true,proxy:JSON.parse(global.utf8("#2#proxy.json"))});}
global.into("#2#upload.min.js",{print:true,root:"@@"});