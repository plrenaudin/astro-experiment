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
        const { headers } = await auth.api.signInEmail({
          returnHeaders: true,
          body: { email, password },
          headers: context.request.headers,
        });
        // Set cookie

        setSessionCookie(context, headers);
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
      const { headers } = await auth.api.signUpEmail({
        returnHeaders: true,
        body: {
          email,
          password,
          name: email.split("@")[0],
        },
      });

      setSessionCookie(context, headers);

      return { success: true };
    },
  }),

  logout: defineAction({
    accept: "form",
    handler: async (_, context) => {
      try {
        const cookieValue = context.cookies.get(
          "better-auth.session_token",
        )?.value;
        const data = await auth.api.signOut({
          headers: {
            cookie: cookieValue
              ? `better-auth.session_token=${cookieValue}`
              : "",
          },
        });
        context.cookies.set("better-auth.session_token", "", {
          path: "/",
          httpOnly: true,
          sameSite: "lax",
          maxAge: 0, // Expire immediately
          expires: new Date(0), // Set to past date
        });
        return data;
      } catch (e) {
        console.error(e);
      }
    },
  }),
};
