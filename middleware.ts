import { NextResponse, type NextRequest } from "next/server";

// Both hosts reach this server; send the bare domain to www so Google sees one site. Done here and not in
// next.config redirects(), which drops the query string (and so UTM tags) under vinext.
export function middleware(request: NextRequest) {
  if (request.headers.get("host") !== "retentionmax.in") return NextResponse.next();
  const url = new URL(request.url);
  return NextResponse.redirect(`https://www.retentionmax.in${url.pathname}${url.search}`, 308);
}
