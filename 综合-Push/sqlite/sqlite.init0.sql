
drop table if exists tb_user;
create table if not exists tb_user(
id integer primary key autoincrement
,sign text unique not null
,pwd text not null
,name text
,sex text check(sex='男' or sex='女')
,birth text check(birth=strftime('%Y-%m-%d',birth))
,height integer check(height>0)
,weight real check(weight>0)
,home text
,sort integer default 0 check(sort>=0)
,status text default '1' check(status in ('0','1'))
,remark text
,role text default 'newer'
,dept_id integer check(dept_id>0)
,dept_code text
,dept_name text
,leader_id integer check(leader_id>0 and leader_id!=id)
,leader_sign text check(leader_sign!=sign)
,leader_name text
,update_user_id integer check(update_user_id>0)
,update_user_sign text
,update_user_name text
,create_user_id integer check(create_user_id>0)
,create_user_sign text
,create_user_name text
,update_time text default (datetime('now','localtime'))
check(update_time like '____-__-__ __:__:__')
,create_time text default (datetime('now','localtime'))
check(create_time glob '????-??-?? ??:??:??')
)strict;

drop table if exists tb_dept;
create table if not exists tb_dept(
id integer primary key autoincrement
,code text unique not null
,name text not null
,sort integer default 0 check(sort>=0)
,status text default '1' check(status in ('0','1'))
,remark text
,leader_id integer check(leader_id>0 and leader_id!=id)
,leader_code text check(leader_code!=code)
,leader_name text
,update_user_id integer check(update_user_id>0)
,update_user_sign text
,update_user_name text
,create_user_id integer check(create_user_id>0)
,create_user_sign text
,create_user_name text
,update_time text default (datetime('now','localtime'))
check(update_time like '____-__-__ __:__:__')
,create_time text default (datetime('now','localtime'))
check(create_time glob '????-??-?? ??:??:??')
)strict;

drop table if exists tb_file;
create table if not exists tb_file(
id integer primary key autoincrement
,path text not null
,name text not null
,work text not null
,main integer
,sort integer default 0 check(sort>=0)
,status text default '1' check(status in ('0','1'))
,remark text
,update_user_id integer check(update_user_id>0)
,update_user_sign text
,update_user_name text
,create_user_id integer check(create_user_id>0)
,create_user_sign text
,create_user_name text
,update_time text default (datetime('now','localtime'))
check(update_time like '____-__-__ __:__:__')
,create_time text default (datetime('now','localtime'))
check(create_time glob '????-??-?? ??:??:??')
)strict;
