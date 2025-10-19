import { auth } from "@/auth";
import { setSessionCookie } from "@/libs/utils/session";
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
      try {
        const {
          headers,
          response: { token },
        } = await auth.api.signInEmail({
          returnHeaders: true,
          body: { email, password },
          headers: context.request.headers,
        });
        // Set cookie

        setSessionCookie(context, token);
      } catch (e) {
        console.error(e);
      }

      return { success: true };
    },
  }),

  register: defineAction({
    accept: "form",
    input: z
      .object({
        email: z.string().email(),
        password: z.string().min(6),
        password2: z.string().min(6),
      })
      .superRefine(({ password2, password }, ctx) => {
        if (password2 !== password) {
          ctx.addIssue({
            code: "custom",
            message: "The passwords did not match",
            path: ["password2"],
          });
        }
      }),
    handler: async (input, context) => {
      const { email, password } = input;
      const result = await auth.api.signUpEmail({
        returnHeaders: true,
        body: {
          email,
          password,
          name: email.split("@")[0],
        },
      });

      setSessionCookie(context, result.response.token || "");

      return { success: true };
    },
  }),

  logout: defineAction({
    accept: "form",
    handler: async (_, context) => {
      try {
        const data = await auth.api.signOut({
          headers: context.request.headers,
        });
      } catch (e) {
        console.error(e);
      }
      context.cookies.delete("session");
      return { success: true };
    },
  }),
};
