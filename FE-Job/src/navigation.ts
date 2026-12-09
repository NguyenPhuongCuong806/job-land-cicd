import { createSharedPathnamesNavigation } from 'next-intl/navigation';
import { Pathnames } from 'next-intl/routing';

export const locales = ['en', 'vi', 'es'];
export const localePrefix = 'always'; // Default

export const pathnames = {
    '/': '/',
    '/login': {
        'en': '/login',
        'vi': '/dang-nhap'
    },
    '/register': {
        'en': '/register',
        'vi': '/dang-ky'
    },
    '/companies': {
        'en': '/companies',
        'vi': '/danh-sach-cong-ty'
    },
    '/employees': {
        'en': '/employees',
        'vi': '/nha-tuyen-dung'
    },
    '/employees/thank-you': {
        'en': '/employees/thank-you',
        'vi': '/nha-tuyen-dung/cam-on'
    },
    '/jobs': {
        'en': '/jobs',
        'vi': '/danh-sach-cong-viec'
    },
    '/company/[slug]': {
        'en': '/company/[slug]',
        'vi': '/cong-ty/[slug]'
    },
    '/company/[slug]/reviews': {
        'en': '/company/[slug]/reviews',
        'vi': '/cong-ty/[slug]/danh-sach-danh-gia'
    },
    '/company/[slug]/thank-you': {
        'en': '/company/[slug]/thank-you',
        'vi': '/cong-ty/[slug]/cam-on'
    },
    '/company/[slug]/review': {
        'en': '/company/[slug]/review',
        'vi': '/cong-ty/[slug]/danh-gia'
    },
    '/job/[slug]': {
        'en': '/job/[slug]',
        'vi': '/cong-viec/[slug]'
    },
    '/job/[slug]/job-application': {
        'en': '/job/[slug]/job-application',
        'vi': '/cong-viec/[slug]/ung-tuyen-cong-viec'
    },
    '/job/[slug]/thank-you': {
        'en': '/job/[slug]/thank-you',
        'vi': '/cong-viec/[slug]/cam-on'
    },
    '/profile': {
        'en': '/profile',
        'vi': '/thong-tin-ca-nhan'
    },
    '/my-job': {
        'en': '/my-job',
        'vi': '/viec-lam-cua-toi'
    },
    '/my-job/applied': {
        'en': '/my-job/applied',
        'vi': '/viec-lam-cua-toi/da-ung-tuyen'
    },
    '/my-job/recommend': {
        'en': '/my-job/recommend',
        'vi': '/viec-lam-cua-toi/danh-cho-ban'
    },
    '/subscriber': {
        'en': '/subscriber',
        'vi': '/dang-ky-cong-viec'
    },

} satisfies Pathnames<typeof locales>;

export const { Link, redirect, usePathname, useRouter } =
    createSharedPathnamesNavigation({ locales, localePrefix });