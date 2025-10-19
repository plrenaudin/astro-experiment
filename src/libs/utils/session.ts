import type { ActionAPIContext } from "astro:actions";

export const setSessionCookie = (
  context: ActionAPIContext,
  headers: Headers,
) => {
  const sessionCookie = headers.get("Set-Cookie");
  const name =
    sessionCookie?.split(";")[0].trim() || "better-auth.session_token=";

  const [key, value] = name?.split("=");

  context.cookies.set(key, value, {
    path: "/",
    httpOnly: true,
    secure: import.meta.env.PROD,
    sameSite: "lax",
    maxAge: 604800,
  });
};
