export { default } from 'next-auth/middleware'
export const config = {
  matcher: ['/dashboard/:path*', '/generate/:path*', '/tools/:path*', '/editor/:path*', '/analytics/:path*', '/profile/:path*', '/settings/:path*'],
}
