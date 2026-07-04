import { NextResponse } from "next/server";

export function middleware(req) {
  const isAdminRoute =
    req.nextUrl.pathname.startsWith("/admin") &&
    !req.nextUrl.pathname.startsWith("/admin/login");
  const isAdminApi =
    req.nextUrl.pathname.startsWith("/api/admin") &&
    !req.nextUrl.pathname.startsWith("/api/admin-login");

  if (isAdminRoute || isAdminApi) {
    const cookie = req.cookies.get("admin_session");
    const expected = process.env.ADMIN_PASSWORD;
    if (!cookie || !expected || cookie.value !== expected) {
      if (isAdminApi) {
        return NextResponse.json({ error: "Não autorizado." }, { status: 401 });
      }
      return NextResponse.redirect(new URL("/admin/login", req.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"],
};
