import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const hasSessionToken =
    req.cookies.get("__Secure-next-auth.session-token")?.value ||
    req.cookies.get("next-auth.session-token")?.value ||
    req.cookies.get("__Secure-authjs.session-token")?.value ||
    req.cookies.get("authjs.session-token")?.value;

  if (hasSessionToken) {
    return NextResponse.next();
  }

  const signInUrl = new URL("/signin", req.url);
  const callbackUrl = req.nextUrl.pathname + req.nextUrl.search;
  signInUrl.searchParams.set("callbackUrl", callbackUrl);
  return NextResponse.redirect(signInUrl);
}

export const config = {
  matcher: ["/dashboard/:path*", "/calendar/:path*", "/ai/:path*", "/posts/:path*", "/billing/:path*"],
};

