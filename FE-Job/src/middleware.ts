import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { locales, pathnames } from './navigation';
import createMiddleware from 'next-intl/middleware';
const intlMiddleware = createMiddleware({
    locales,
    defaultLocale: 'en',
});

function isValidPath(locale: string, pathname: string): boolean {

    for (const [defaultPath, localizedPaths] of Object.entries(pathnames)) {
        //@ts-ignore
        if (typeof localizedPaths === 'object' && localizedPaths[locale]) {
            //@ts-ignore
            const expectedPath = localizedPaths[locale];
            const pathRegex = new RegExp(`^${expectedPath.replace(/\[slug\]/g, '[^/]+')}$`);

            if (pathRegex.test(pathname)) {
                return true;
            }
        }
        else if (localizedPaths === pathname) {
            return true;
        }
    }
    return false;
}

export function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;

    if (pathname.startsWith("/api/auth")) {
        return NextResponse.next();
    }

    const localeInPath = pathname.split('/')[1];
    const remainingPath = `/${pathname.split('/').slice(2).join('/')}`;

    if (!locales.includes(localeInPath) && localeInPath !== '') {
        return NextResponse.rewrite(new URL('/', request.url));
    }

    if (!isValidPath(localeInPath, remainingPath)) {
        return NextResponse.rewrite(new URL('/', request.url));
    }

    return intlMiddleware(request);
}



export const config = {
    matcher: [
        '/((?!api|_next/static|_next/image|assets|favicon.ico|logo.png|sw.js|robots.txt|sitemap.xml).*)'
    ]
};
