

-- 2026-08-26 14:01:12.679 --


drop table if exists sqlite;
create table if not exists sqlite(
ID integer primary key autoincrement
,父级 integer check(父级>0)
,唯一 text unique
,必填 text not null
,文本 text
,整数 integer check(整数>0)
,实数 real
,状态 integer default 0
,备注 text
,日期 text check(日期=strftime('%Y-%m-%d',日期))
,时间 text check(时间=strftime('%Y-%m-%d %H:%M:%S',时间))
,修改时间 text default (datetime('now','localtime'))
check(修改时间 like '____-__-__ __:__:__')
,创建时间 text default (datetime('now','localtime'))
check(创建时间 glob '????-??-?? ??:??:??')
)strict;


-- 2026-08-26 14:01:12.680 --

