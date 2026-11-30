import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Block access to auth and dashboard pages - return 404
  const blockedPaths = ["/auth", "/dashboard", "/print"];
  
  for (const path of blockedPaths) {
    if (pathname === path || pathname.startsWith(`${path}/`)) {
      // Redirect to not-found page
      const url = request.nextUrl.clone();
      url.pathname = "/not-found";
      return NextResponse.rewrite(url);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\..*|not-found).*)",
  ],
};
