import { betterAuth } from "better-auth";
import { db } from "./libs/db";
export const auth = betterAuth({
  database: db,
});
