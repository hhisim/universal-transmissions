import { NextRequest, NextResponse } from 'next/server'
import { updateSession } from '@/lib/supabase/middleware'

export async function middleware(request: NextRequest) {
  // Keep query-bearing URLs (including RSC navigation) on their original handlers.
  const { pathname, search } = request.nextUrl
  if ((request.method === 'GET' || request.method === 'HEAD') && !search &&
      !request.headers.has('cookie') && !request.headers.has('authorization') &&
      !request.headers.has('rsc') && !request.headers.has('next-action')) {
    if (pathname === '/oracle') {
      return NextResponse.redirect(new URL('/oracle/desktop', request.url), 307)
    }
    if (pathname === '/codex/archive') {
      return NextResponse.rewrite(new URL('/codex/overview', request.url))
    }
  }
  await updateSession(request)
  // Preserve the original URL path — don't let Supabase SSR redirect
  return NextResponse.next({ request })
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)'],
}
