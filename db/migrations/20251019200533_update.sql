-- migrate:up
CREATE TABLE IF NOT EXISTS "user" ("id" text not null primary key, "name" text not null, "email" text not null unique, "emailVerified" integer not null, "image" text, "createdAt" date not null, "updatedAt" date not null);
CREATE TABLE IF NOT EXISTS "session" ("id" text not null primary key, "expiresAt" date not null, "token" text not null unique, "createdAt" date not null, "updatedAt" date not null, "ipAddress" text, "userAgent" text, "userId" text not null references "user" ("id") on delete cascade);
CREATE TABLE IF NOT EXISTS "account" ("id" text not null primary key, "accountId" text not null, "providerId" text not null, "userId" text not null references "user" ("id") on delete cascade, "accessToken" text, "refreshToken" text, "idToken" text, "accessTokenExpiresAt" date, "refreshTokenExpiresAt" date, "scope" text, "password" text, "createdAt" date not null, "updatedAt" date not null);
CREATE TABLE IF NOT EXISTS "verification" ("id" text not null primary key, "identifier" text not null, "value" text not null, "expiresAt" date not null, "createdAt" date not null, "updatedAt" date not null);
CREATE TABLE IF NOT EXISTS "schema_migrations" (version varchar(128) primary key);
CREATE TABLE IF NOT EXISTS "tasklist" (
  "id" text not null primary key,
  "name" text not null,
  "description" text,
  "userId" text not null references "user" ("id") on delete cascade,
  "createdAt" date not null,
  "updatedAt" date not null
);
CREATE TABLE IF NOT EXISTS "task" (
  "id" text not null primary key,
  "title" text not null,
  "description" text,
  "completed" integer not null default 0,
  "tasklistId" text not null references "tasklist" ("id") on delete cascade,
  "createdAt" date not null,
  "updatedAt" date not null
);
CREATE INDEX "idx_tasklist_userid" on "tasklist" ("userId");
CREATE INDEX "idx_task_tasklistid" on "task" ("tasklistId");
CREATE INDEX "idx_task_completed" on "task" ("completed");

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
