import { defineAction } from "astro:actions";
import { z } from "astro:schema";

export const server = {
  login: defineAction({
    accept: "form",
    input: z.object({
      email: z.string().email(),
      password: z.string().min(6),
    }),
    handler: async (input, context) => {
      // Your auth logic here
      const { email, password } = input;

      // Validate credentials
      if (email === "user@example.com" && password === "password") {
        // Set cookie
        context.cookies.set("session", "your-session-token", {
          path: "/",
          httpOnly: true,
          secure: import.meta.env.PROD,
          sameSite: "lax",
          maxAge: 60 * 60 * 24 * 7,
        });

        return { success: true };
      }

      throw new Error("Invalid credentials");
    },
  }),
};
