// Turns draft mode off again and returns to the page, for the "Exit preview" link
// shown when a draft-mode page is opened outside the studio.
import { draftMode } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  (await draftMode()).disable();

  // Only redirect to paths on this site.
  const redirect = request.nextUrl.searchParams.get("redirect") ?? "/";
  const path = redirect.startsWith("/") && !redirect.startsWith("//") ? redirect : "/";
  return NextResponse.redirect(new URL(path, request.url));
}
