import { betterAuth } from "better-auth";
import { db } from "./libs/db";
export const auth = betterAuth({
  // If you want users to be verified immediately on signup:
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: false,
  },
  database: db,
});
