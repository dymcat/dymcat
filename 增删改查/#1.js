global.into("#1#sqlite.big.js",{print:true,root:root+"/sqlite"});
global.sqlite("pragma journal_mode=wal");
global.sqlite("pragma busy_timeout=5000");