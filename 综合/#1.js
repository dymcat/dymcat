global.into("#1#patch.big.js");
global.into("#1#console.big.js",{root:""});
global.into("#1#sqlite.big.js",{print:true,root:"sqlite"});
global.sqlite("pragma journal_mode=wal");
global.sqlite("pragma busy_timeout=5000");
global.into("#1#dcpm.big.js",{print:true,retry:5,npm:"https://registry.npmjs.org",root:""});
global.into("#1#asyn.big.js",{print:true,dead:1000*19,idle:1000*60*29,root:global.SYS+"/system.big.js"});