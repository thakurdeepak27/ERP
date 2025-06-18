import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Define which routes should be protected
const protectedRoutes = ['/dashboard', '/profile', '/admin'];
const authRoutes = ['/login', '/register', '/landingPage', '/'];

export function middleware(request: NextRequest) { 
  console.log('middleware');
  const path = request.nextUrl.pathname;
  const token = request.cookies.get('auth-token')?.value;
  
  // If accessing protected route without token, redirect to login
  if (protectedRoutes.some(route => path.startsWith(route)) && !token) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // If user has token and tries to access login or register pages, redirect to dashboard
  if (token === 'dummy-token' && (path === '/login' || path === '/register' || path === '/landingPage' || path === '/')) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return NextResponse.next();
}

// Only run middleware on specific paths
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