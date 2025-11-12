import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const PROTECTED_PREFIX = "/posts";

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  const raw = req.cookies.get("isAuthenticated")?.value;
  const isAuth = typeof raw === "string" && raw.toLowerCase() === "true";

  const isProtectedPath = pathname === PROTECTED_PREFIX || pathname.startsWith(PROTECTED_PREFIX + "/");

  if (isProtectedPath) {
    if (!isAuth) {
      const unauthUrl = new URL("/unauthorized", req.url);
      const res = NextResponse.rewrite(unauthUrl);
      res.headers.set("x-proxy-ran", "1");
      res.headers.set("x-proxy-status", "403");
      return res;
    }

    const okRes = NextResponse.next();
    okRes.headers.set("x-proxy-ran", "1");
    return okRes;
  }

  return NextResponse.next();
}


export const config = {
  matcher: ["/posts/:path*"],
};
