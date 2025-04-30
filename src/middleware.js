// middleware.js
import { NextResponse } from "next/server";

export function middleware(request) {
  const session = request.cookies.get("session");

  const isLoggedIn = !!session?.value;

  if (!isLoggedIn && request.nextUrl.pathname !== "/login" && request.nextUrl.pathname !== "/register") {
	return NextResponse.redirect(new URL("/login", request.url));
  } else if (isLoggedIn && (request.nextUrl.pathname === "/login" || request.nextUrl.pathname === "/register")) {
  return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/groups/:path*", "/profile/:path*", "/events/:path*", "/login", "/register"],
};
