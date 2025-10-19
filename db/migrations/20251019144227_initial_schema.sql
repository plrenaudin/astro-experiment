-- migrate:up
create table "user" ("id" text not null primary key, "name" text not null, "email" text not null unique, "emailverified" integer not null, "image" text, "createdat" date not null, "updatedat" date not null);

create table "session" ("id" text not null primary key, "expiresat" date not null, "token" text not null unique, "createdat" date not null, "updatedat" date not null, "ipaddress" text, "useragent" text, "userid" text not null references "user" ("id") on delete cascade);

create table "account" ("id" text not null primary key, "accountid" text not null, "providerid" text not null, "userid" text not null references "user" ("id") on delete cascade, "accesstoken" text, "refreshtoken" text, "idtoken" text, "accesstokenexpiresat" date, "refreshtokenexpiresat" date, "scope" text, "password" text, "createdat" date not null, "updatedat" date not null);

create table "verification" ("id" text not null primary key, "identifier" text not null, "value" text not null, "expiresat" date not null, "createdat" date not null, "updatedat" date not null);

create table "tasklist" (
  "id" text not null primary key,
  "name" text not null,
  "description" text,
  "userid" text not null references "user" ("id") on delete cascade,
  "createdat" date not null,
  "updatedat" date not null
);

create table "task" (
  "id" text not null primary key,
  "title" text not null,
  "description" text,
  "completed" integer not null default 0,
  "tasklistid" text not null references "tasklist" ("id") on delete cascade,
  "createdat" date not null,
  "updatedat" date not null
);

create index "idx_tasklist_userid" on "tasklist" ("userid");
create index "idx_task_tasklistid" on "task" ("tasklistid");
create index "idx_task_completed" on "task" ("completed");

-- migrate:down
drop index if exists "idx_task_completed";
drop index if exists "idx_task_tasklistid";
drop index if exists "idx_tasklist_userid";

drop table if exists "task";
drop table if exists "tasklist";
drop table if exists "verification";
drop table if exists "account";
drop table if exists "session";
drop table if exists "user";
