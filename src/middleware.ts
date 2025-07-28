import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const protectedRoutes = ['/dashboard', '/employeeManagement'];

export function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;
  const token = request.cookies.get('auth-token')?.value;

  const isProtected = protectedRoutes.some(route => path.startsWith(route));
  const isPublic = path === '/login' || path === '/register' || path === '/';

  // If user tries to access a protected route without token
  if (isProtected && !token) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // If user has token and tries to access public pages, redirect to dashboard
  if (token && isPublic) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/employeeManagement/:path*',
    '/login',
    '/register',
    '/',
  ],
};
