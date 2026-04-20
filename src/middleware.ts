import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { verifySession } from "./lib/auth";

const protectedRoutes = ["/dashboard", "/patients", "/doctors", "/appointments"];
const adminOnlyRoutes = ["/doctors"];

export async function middleware(req: NextRequest) {
  const path = req.nextUrl.pathname;
  const isProtectedRoute = protectedRoutes.some((route) => path.startsWith(route));
  const isAdminRoute = adminOnlyRoutes.some((route) => path.startsWith(route));

  // If going to login while authenticated, redirect to dashboard
  if (path === "/login") {
    const session = await verifySession();
    if (session?.userId) {
      return NextResponse.redirect(new URL("/dashboard", req.nextUrl));
    }
    return NextResponse.next();
  }

  if (isProtectedRoute) {
    const session = await verifySession();
    
    // Not authenticated
    if (!session?.userId) {
      return NextResponse.redirect(new URL("/login", req.nextUrl));
    }

    // Role-based protection
    if (isAdminRoute && session.role !== "ADMIN") {
      return NextResponse.redirect(new URL("/dashboard", req.nextUrl));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|.*\\.png$).*)"],
};
