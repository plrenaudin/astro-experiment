CREATE TABLE IF NOT EXISTS "schema_migrations" (version varchar(128) primary key);
CREATE TABLE IF NOT EXISTS "user" ("id" text not null primary key, "name" text not null, "email" text not null unique, "emailverified" integer not null, "image" text, "createdat" date not null, "updatedat" date not null);
CREATE TABLE IF NOT EXISTS "session" ("id" text not null primary key, "expiresat" date not null, "token" text not null unique, "createdat" date not null, "updatedat" date not null, "ipaddress" text, "useragent" text, "userid" text not null references "user" ("id") on delete cascade);
CREATE TABLE IF NOT EXISTS "account" ("id" text not null primary key, "accountid" text not null, "providerid" text not null, "userid" text not null references "user" ("id") on delete cascade, "accesstoken" text, "refreshtoken" text, "idtoken" text, "accesstokenexpiresat" date, "refreshtokenexpiresat" date, "scope" text, "password" text, "createdat" date not null, "updatedat" date not null);
CREATE TABLE IF NOT EXISTS "verification" ("id" text not null primary key, "identifier" text not null, "value" text not null, "expiresat" date not null, "createdat" date not null, "updatedat" date not null);
CREATE TABLE IF NOT EXISTS "tasklist" (
  "id" text not null primary key,
  "name" text not null,
  "description" text,
  "userid" text not null references "user" ("id") on delete cascade,
  "createdat" date not null,
  "updatedat" date not null
);
CREATE TABLE IF NOT EXISTS "task" (
  "id" text not null primary key,
  "title" text not null,
  "description" text,
  "completed" integer not null default 0,
  "tasklistid" text not null references "tasklist" ("id") on delete cascade,
  "createdat" date not null,
  "updatedat" date not null
);
CREATE INDEX "idx_tasklist_userid" on "tasklist" ("userid");
CREATE INDEX "idx_task_tasklistid" on "task" ("tasklistid");
CREATE INDEX "idx_task_completed" on "task" ("completed");
-- Dbmate schema migrations
INSERT INTO "schema_migrations" (version) VALUES
  ('20251019144227');
