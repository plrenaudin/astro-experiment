import { auth } from "@/auth";
import type { APIContext, MiddlewareNext } from "astro";

export async function onRequest(context: APIContext, next: MiddlewareNext) {
  const cookieValue = context.cookies.get("better-auth.session_token")?.value;

  let session;
  try {
    session = await auth.api.getSession({
      headers: {
        cookie: cookieValue ? `better-auth.session_token=${cookieValue}` : "",
      },
    });
    context.locals.session = session;
  } catch (_) {}

  const url = new URL(context.request.url);

  if (!session && url.pathname.startsWith("/app")) {
    return Response.redirect("/login?f=" + url.pathname, 302);
  }
  return next();
}
