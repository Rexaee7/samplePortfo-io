import { NextResponse } from "next/server";
import { auth } from "@/auth";

export default auth((req) => {
  const isLoggedIn = !!req.auth;
  const isApiAuthRoute = req.nextUrl.pathname.startsWith("/api/auth");
  const isAdminRoute = req.nextUrl.pathname.startsWith("/admin");
  const isLoginRoute = req.nextUrl.pathname === "/admin/login";

  // Always allow API routes for authentication to pass through
  if (isApiAuthRoute) return NextResponse.next();

  // If trying to access login page while already logged in, redirect to dashboard
  if (isLoginRoute) {
    if (isLoggedIn) return NextResponse.redirect(new URL("/admin", req.nextUrl));
    return NextResponse.next();
  }

  // If trying to access ANY /admin route without being logged in, kick to login
  if (isAdminRoute && !isLoggedIn) {
    return NextResponse.redirect(new URL("/admin/login", req.nextUrl));
  }

  return NextResponse.next();
});

export const config = {
  matcher: ["/((?!.+\\.[\\w]+$|_next).*)", "/", "/(api|trpc)(.*)"],
};