import { getToken } from 'next-auth/jwt';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import createMiddleware from 'next-intl/middleware';

const intlMiddleware = createMiddleware({
  locales: ['en', 'es', 'fr', 'de', 'it', 'pt', 'nl', 'ru', 'ar', 'zh', 'ja', 'ko', 'hi', 'ur', 'tr', 'sv', 'pl', 'el', 'he', 'th'],
  defaultLocale: 'en',
});

export async function middleware(req: NextRequest) {
  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
  const { pathname } = req.nextUrl;

  // Extract locale from pathname
  const locale = pathname.split('/')[1];
  const pathnameWithoutLocale = pathname.replace(`/${locale}`, '') || '/';

  // Admin routes protection
  if (pathnameWithoutLocale.startsWith('/admin')) {
    if (!token || token.role !== 'ADMIN') {
      const loginUrl = new URL(`/${locale}/login`, req.url);
      return NextResponse.redirect(loginUrl);
    }
  }

  // Dashboard protection
  if (pathnameWithoutLocale.startsWith('/dashboard')) {
    if (!token) {
      const loginUrl = new URL(`/${locale}/login`, req.url);
      return NextResponse.redirect(loginUrl);
    }
  }

  // Redirect authenticated users from login/signup
  if (pathnameWithoutLocale === '/login' || pathnameWithoutLocale === '/signup') {
    if (token) {
      if (token.role === 'ADMIN') {
        return NextResponse.redirect(new URL(`/${locale}/admin`, req.url));
      } else {
        return NextResponse.redirect(new URL(`/${locale}/dashboard`, req.url));
      }
    }
  }

  return intlMiddleware(req);
}

export const config = {
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
};
