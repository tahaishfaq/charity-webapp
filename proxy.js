import { getToken } from "next-auth/jwt";
import { NextResponse } from "next/server";

const adminPrefix = "/admin";
const dashboardPrefix = "/dashboard";

export async function proxy(req) {
  const { pathname } = req.nextUrl;
  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
  const isAdminRoute = pathname.startsWith(adminPrefix);
  const isDashboardRoute = pathname.startsWith(dashboardPrefix);

  if (isAdminRoute) {
    if (!token) {
      const url = new URL("/", req.url);
      url.searchParams.set("callbackUrl", pathname);
      url.searchParams.set("error", "SessionRequired");
      return NextResponse.redirect(url);
    }
    if (token.role !== "admin") {
      return NextResponse.redirect(new URL("/dashboard", req.url));
    }
  }

  if (isDashboardRoute) {
    if (!token) {
      const url = new URL("/", req.url);
      url.searchParams.set("callbackUrl", pathname);
      url.searchParams.set("error", "SessionRequired");
      return NextResponse.redirect(url);
    }
    if (token.role === "admin") {
      return NextResponse.redirect(new URL("/admin", req.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin", "/admin/:path*", "/dashboard", "/dashboard/:path*"],
};
