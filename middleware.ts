import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  // Eğer direkt olarak hizmetlerimiz sayfasına gidiliyorsa (referrer yoksa veya external ise) ana sayfaya yönlendir
  const referer = request.headers.get('referer')
  
  if (request.nextUrl.pathname === '/hizmetlerimiz') {
    // Referrer yoksa veya external bir siteden geliyorsa (direkt URL girişi)
    if (!referer || !referer.includes(request.nextUrl.origin)) {
      // Ana sayfaya yönlendir
      return NextResponse.redirect(new URL('/', request.url))
    }
  }
  
  return NextResponse.next()
}

export const config = {
  matcher: '/hizmetlerimiz',
}

