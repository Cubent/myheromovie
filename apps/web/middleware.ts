import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

// Sends "/" and other unprefixed paths to the visitor's language, based on the
// NEXT_LOCALE cookie and then the Accept-Language header.
export default createMiddleware(routing);

export const config = {
  // Skip API routes, Next internals and files with an extension.
  matcher: '/((?!api|trpc|_next|_vercel|.*\\..*).*)',
};
