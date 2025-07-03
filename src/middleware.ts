import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';


const protectedRoutes = ['/dashboard', '/profile', '/admin'];

  export function middleware(request: NextRequest) { 
  const path = request.nextUrl.pathname;
  const token = request.cookies.get('auth-token')?.value;
  
  if (protectedRoutes.some(route => path.startsWith(route)) && !token) {
    return NextResponse.redirect(new URL('/login', request.url));
  }
  if (token === 'dummy-token' && (path === '/login' || path === '/register' || path === '/landingPage' || path === '/')) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/profile/:path*',
    '/admin/:path*',
    '/login',
    '/register',
    '/landingPage',
    '/',
  ]
}; 