import { NextResponse, type NextRequest } from "next/server";

// Forward the pathname so the /admin layout can tell the login page apart from protected pages.
export function proxy(req: NextRequest) {
  const headers = new Headers(req.headers);
  headers.set("x-pathname", req.nextUrl.pathname);
  return NextResponse.next({ request: { headers } });
}

export const config = { matcher: ["/admin/:path*"] };
