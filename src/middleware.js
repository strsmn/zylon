/**
 * Middleware — Supabase auth gate for the /erp back office.
 *
 * RECOVERED from the inline middleware compiled into the Worker entry module;
 * rewritten clean. Semantics identical to the deployed code.
 *
 * Original path: src/middleware.ts
 */
import { createServerClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export async function middleware(request) {
  let response = NextResponse.next({ request });

  const supabase = createServerClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        // Persist refreshed auth tokens on the request that gets forwarded,
        // then mirror them onto the outgoing response.
        cookiesToSet.forEach(({ name, value }) =>
          request.cookies.set(name, value),
        );
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) =>
          response.cookies.set(name, value, options),
        );
      },
    },
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (request.nextUrl.pathname.startsWith("/erp")) {
    if (request.nextUrl.pathname === "/erp/login") {
      // Already-signed-in users never see the login page.
      return user
        ? NextResponse.redirect(new URL("/erp", request.url))
        : response;
    }
    if (!user) {
      return NextResponse.redirect(new URL("/erp/login", request.url));
    }
  }
  return response;
}

export const config = {
  matcher: [
    // Everything except static assets and common image extensions.
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
