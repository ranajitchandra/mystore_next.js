import { getToken } from "next-auth/jwt";
import { NextResponse } from "next/server";

export async function middleware(req) {
  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
  const pathname = req.nextUrl.pathname;

  // Protect pages & API routes
  const protectedPaths = ["/dashboard/add-product"];

  if (protectedPaths.some(path => pathname.startsWith(path))) {
    if (!token) {
      if (pathname.startsWith("/api/")) {
        // API → JSON 401
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
      } else {
        // Page → redirect login
        return NextResponse.redirect(new URL("/login", req.url));
      }
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/add-product"],
};
