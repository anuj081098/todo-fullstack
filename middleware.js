import { getToken } from 'next-auth/jwt';

export async function middleware(req) {
  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
  const isApiRoute = req.nextUrl.pathname.startsWith('/api/items');
  if (isApiRoute && !token) {
    return new Response('Unauthorized', { status: 401 });
  }
  return null;
}

export const config = {
  matcher: ['/api/items/:path*'],
};
