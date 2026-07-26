import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// CHANGE HERE: Export as default function
export default function proxy(request: NextRequest) {
  // Better Auth uses these standard cookie names for sessions
  const sessionCookie = 
    request.cookies.get("better-auth.session_token") || 
    request.cookies.get("__Secure-better-auth.session_token");
    
  const isLoggedIn = !!sessionCookie;
  const { pathname } = request.nextUrl;

  const isApiAuthRoute = pathname.startsWith("/api/auth");
  // I included both /admin and /os just in case you use either!
  const isAdminRoute = pathname.startsWith("/admin") || pathname.startsWith("/os");
  const isLoginRoute = pathname === "/admin/login" || pathname === "/login";

  // Always allow API routes for authentication to pass through
  if (isApiAuthRoute) return NextResponse.next();

  // If trying to access login page while already logged in, redirect to dashboard
  if (isLoginRoute) {
    if (isLoggedIn) {
      // Redirecting to the new OS dashboard we are building
      return NextResponse.redirect(new URL("/os", request.nextUrl)); 
    }
    return NextResponse.next();
  }

  // If trying to access ANY restricted route without being logged in, kick to login
  if (isAdminRoute && !isLoggedIn) {
    return NextResponse.redirect(new URL("/admin/login", request.nextUrl));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!.+\\.[\\w]+$|_next).*)", "/", "/(api|trpc)(.*)"],
};