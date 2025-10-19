import type { ActionAPIContext } from "astro:actions";

export const setSessionCookie = (context: ActionAPIContext, token: string) => {
  context.cookies.set("session", token, {
    path: "/",
    httpOnly: true,
    secure: import.meta.env.PROD,
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 7,
  });
};
