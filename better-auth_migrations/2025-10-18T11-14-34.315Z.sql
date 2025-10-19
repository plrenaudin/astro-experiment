create table "user" ("id" text not null primary key, "name" text not null, "email" text not null unique, "emailverified" integer not null, "image" text, "createdat" date not null, "updatedat" date not null);

create table "session" ("id" text not null primary key, "expiresat" date not null, "token" text not null unique, "createdat" date not null, "updatedat" date not null, "ipaddress" text, "useragent" text, "userid" text not null references "user" ("id") on delete cascade);

create table "account" ("id" text not null primary key, "accountid" text not null, "providerid" text not null, "userid" text not null references "user" ("id") on delete cascade, "accesstoken" text, "refreshtoken" text, "idtoken" text, "accesstokenexpiresat" date, "refreshtokenexpiresat" date, "scope" text, "password" text, "createdat" date not null, "updatedat" date not null);

create table "verification" ("id" text not null primary key, "identifier" text not null, "value" text not null, "expiresat" date not null, "createdat" date not null, "updatedat" date not null);
