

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


-- 2026-08-31 22:30:39.758 --


create table if not exists 是否拼单(
ID integer primary key autoincrement
,名称 text unique not null
,修改时间 text default (datetime('now','localtime'))
check(修改时间 like '____-__-__ __:__:__')
,创建时间 text default (datetime('now','localtime'))
check(创建时间 glob '????-??-?? ??:??:??')
)strict;

create table if not exists 退货原因(
ID integer primary key autoincrement
,名称 text unique not null
,修改时间 text default (datetime('now','localtime'))
check(修改时间 like '____-__-__ __:__:__')
,创建时间 text default (datetime('now','localtime'))
check(创建时间 glob '????-??-?? ??:??:??')
)strict;

create table if not exists 收货地址(
ID integer primary key autoincrement
,地址 text not null
,类别 text not null
,默认 integer not null
,排序 integer not null
,状态 integer not null
,修改时间 text default (datetime('now','localtime'))
check(修改时间 like '____-__-__ __:__:__')
,创建时间 text default (datetime('now','localtime'))
check(创建时间 glob '????-??-?? ??:??:??')
)strict;

create table if not exists 支付方式(
ID integer primary key autoincrement
,平台 text not null
,默认 integer not null
,排序 integer not null
,状态 integer not null
,修改时间 text default (datetime('now','localtime'))
check(修改时间 like '____-__-__ __:__:__')
,创建时间 text default (datetime('now','localtime'))
check(创建时间 glob '????-??-?? ??:??:??')
)strict;

create table if not exists 订单状态(
ID integer primary key autoincrement
,名称 text unique not null
,修改时间 text default (datetime('now','localtime'))
check(修改时间 like '____-__-__ __:__:__')
,创建时间 text default (datetime('now','localtime'))
check(创建时间 glob '????-??-?? ??:??:??')
)strict;

create table if not exists 网购记录(
ID integer primary key
,商品 text not null
,销量 integer not null
,好评 integer not null
,总价 real not null check(总价>0)
,优惠 real not null check(优惠>0)
,应付 real not null check(应付>0)
,实付 real default 0 check(实付>=0)
,数量 integer default 1 check(数量>0)
,单位 text
,款式 text
,颜色 text
,下单日 text check(下单日=strftime('%Y-%m-%d',下单日))
,拼单 integer not null
,退货日 text check(退货日=strftime('%Y-%m-%d',退货日))
,原因 integer
,收货日 text check(收货日=strftime('%Y-%m-%d',收货日))
,地址ID integer not null
,地址 text not null
,扣款 real check(扣款>0)
,扣款日 text check(扣款日=strftime('%Y-%m-%d',扣款日))
,方式ID integer
,方式 text
,退款 real check(退款>0)
,退款日 text check(退款日=strftime('%Y-%m-%d',退款日))
,状态 integer not null
,修改时间 text default (datetime('now','localtime'))
check(修改时间 like '____-__-__ __:__:__')
,创建时间 text default (datetime('now','localtime'))
check(创建时间 glob '????-??-?? ??:??:??')
)strict;

create table if not exists 购后感(
ID integer primary key autoincrement
,网购 integer not null
,状态 text not null
,满意 integer not null
,感受 text not null
,日期 text check(日期=strftime('%Y-%m-%d',日期))
,修改时间 text default (datetime('now','localtime'))
check(修改时间 like '____-__-__ __:__:__')
,创建时间 text default (datetime('now','localtime'))
check(创建时间 glob '????-??-?? ??:??:??')
)strict;

create table if not exists 好友评价(
ID integer primary key autoincrement
,网购 integer not null
,状态 text not null
,评分 integer not null
,评价 text not null
,日期 text check(日期=strftime('%Y-%m-%d',日期))
,修改时间 text default (datetime('now','localtime'))
check(修改时间 like '____-__-__ __:__:__')
,创建时间 text default (datetime('now','localtime'))
check(创建时间 glob '????-??-?? ??:??:??')
)strict;


-- 2026-08-31 22:30:39.758 --


-- 2026-08-31 23:24:39.988 --


create table if not exists 是否拼单(
ID integer primary key autoincrement
,名称 text unique not null
,修改时间 text default (datetime('now','localtime'))
check(修改时间 like '____-__-__ __:__:__')
,创建时间 text default (datetime('now','localtime'))
check(创建时间 glob '????-??-?? ??:??:??')
)strict;

create table if not exists 退货原因(
ID integer primary key autoincrement
,名称 text unique not null
,修改时间 text default (datetime('now','localtime'))
check(修改时间 like '____-__-__ __:__:__')
,创建时间 text default (datetime('now','localtime'))
check(创建时间 glob '????-??-?? ??:??:??')
)strict;

create table if not exists 收货地址(
ID integer primary key autoincrement
,地址 text not null
,类别 text not null
,默认 integer not null
,排序 integer not null
,状态 integer not null
,修改时间 text default (datetime('now','localtime'))
check(修改时间 like '____-__-__ __:__:__')
,创建时间 text default (datetime('now','localtime'))
check(创建时间 glob '????-??-?? ??:??:??')
)strict;

create table if not exists 支付方式(
ID integer primary key autoincrement
,平台 text not null
,默认 integer not null
,排序 integer not null
,状态 integer not null
,修改时间 text default (datetime('now','localtime'))
check(修改时间 like '____-__-__ __:__:__')
,创建时间 text default (datetime('now','localtime'))
check(创建时间 glob '????-??-?? ??:??:??')
)strict;

create table if not exists 订单状态(
ID integer primary key autoincrement
,名称 text unique not null
,修改时间 text default (datetime('now','localtime'))
check(修改时间 like '____-__-__ __:__:__')
,创建时间 text default (datetime('now','localtime'))
check(创建时间 glob '????-??-?? ??:??:??')
)strict;

create table if not exists 网购记录(
ID integer primary key
,商品 text not null
,销量 integer not null
,好评 integer not null
,总价 real not null check(总价>0)
,优惠 real not null check(优惠>0)
,应付 real not null check(应付>0)
,实付 real default 0 check(实付>=0)
,数量 integer default 1 check(数量>0)
,单位 text
,款式 text
,颜色 text
,下单日 text check(下单日=strftime('%Y-%m-%d',下单日))
,拼单 integer not null
,退货日 text check(退货日=strftime('%Y-%m-%d',退货日))
,原因 integer
,收货日 text check(收货日=strftime('%Y-%m-%d',收货日))
,地址ID integer not null
,地址 text not null
,扣款 real check(扣款>0)
,扣款日 text check(扣款日=strftime('%Y-%m-%d',扣款日))
,方式ID integer
,方式 text
,退款 real check(退款>0)
,退款日 text check(退款日=strftime('%Y-%m-%d',退款日))
,状态 integer not null
,修改时间 text default (datetime('now','localtime'))
check(修改时间 like '____-__-__ __:__:__')
,创建时间 text default (datetime('now','localtime'))
check(创建时间 glob '????-??-?? ??:??:??')
)strict;

create table if not exists 购后感(
ID integer primary key autoincrement
,网购 integer not null
,状态 text not null
,满意 integer not null
,感受 text not null
,日期 text check(日期=strftime('%Y-%m-%d',日期))
,修改时间 text default (datetime('now','localtime'))
check(修改时间 like '____-__-__ __:__:__')
,创建时间 text default (datetime('now','localtime'))
check(创建时间 glob '????-??-?? ??:??:??')
)strict;

create table if not exists 好友评价(
ID integer primary key autoincrement
,网购 integer not null
,状态 text not null
,评分 integer not null
,评价 text not null
,日期 text check(日期=strftime('%Y-%m-%d',日期))
,修改时间 text default (datetime('now','localtime'))
check(修改时间 like '____-__-__ __:__:__')
,创建时间 text default (datetime('now','localtime'))
check(创建时间 glob '????-??-?? ??:??:??')
)strict;


-- 2026-08-31 23:24:39.988 --

