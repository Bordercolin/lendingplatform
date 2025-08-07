import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getUserMeLoader } from "./data/services/get-user-me-loader";

export async function middleware(request: NextRequest) {
  const user = await getUserMeLoader();
  console.log(user);

  const currentPath = request.nextUrl.pathname;

  if (currentPath.startsWith("/dashboard") && !user.ok) {
    return NextResponse.redirect(new URL("/login", request.url));
  }





  return NextResponse.next();
}
