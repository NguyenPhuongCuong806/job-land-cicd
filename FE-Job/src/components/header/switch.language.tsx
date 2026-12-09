import React from 'react';
import { Link, pathnames, usePathname } from '@/navigation';
import { styled } from "@mui/material/styles";
import Divider from '@mui/material/Divider';
import { useLocale } from 'next-intl';
import { useParams, useSearchParams } from 'next/navigation';

const Navigation = styled('nav')(({ theme }) => ({
    '& > div': {
        cursor: 'default',
    },
    '& a, & button': {
        display: 'inline-block',
        color: '#fff',
        ...theme.typography.body2,
        textDecoration: 'none',
        padding: theme.spacing('6px', '8px'),
        borderRadius: (theme.vars || theme).shape.borderRadius,
        [theme.breakpoints.down('md')]: {
            color: (theme.vars || theme).palette.text.secondary,
        },
        '&:hover': {
            color: (theme.vars || theme).palette.grey[700],
        },
        "&.active": {
            color: (theme.vars || theme).palette.grey[500],
        },
    },
}));

const SwitchLanguage = () => {
    const currentPath = usePathname();
    const locale = useLocale();
    const params = useParams();
    const searchParams = useSearchParams();

    const getLocalizedPath = (targetLang: string): string => {
        let path = currentPath;

        for (const [defaultPath, localizedPaths] of Object.entries(pathnames)) {
            if (typeof localizedPaths === 'object') {
                const currentLocalePath = localizedPaths[params.locale as keyof typeof localizedPaths];

                if (currentLocalePath === currentPath) {
                    path = localizedPaths[targetLang as keyof typeof localizedPaths] || defaultPath;
                    break;
                }

                if (params?.slug) {
                    const slugPattern = /\[([a-zA-Z0-9_]+)\]/g;
                    const currentPathSegments = currentPath.split('/').filter(Boolean);
                    const localizedPathSegments = currentLocalePath.split('/').filter(Boolean);

                    if (currentPathSegments.length === localizedPathSegments.length) {
                        let isSlugMatch = true;

                        for (let i = 0; i < localizedPathSegments.length; i++) {
                            if (localizedPathSegments[i].startsWith('[') && localizedPathSegments[i].endsWith(']')) {
                                continue;
                            } else if (currentPathSegments[i] !== localizedPathSegments[i]) {
                                isSlugMatch = false;
                                break;
                            }
                        }

                        if (isSlugMatch) {
                            //@ts-ignore
                            path = localizedPaths[targetLang as keyof typeof localizedPaths].replace(slugPattern, () => {
                                return params.slug || '';
                            });
                            break;
                        }
                    }
                }
            } else if (localizedPaths === currentPath) {
                path = localizedPaths;
                break;
            }
        }

        const queryString = searchParams.toString();

        return queryString ? `${path}?${queryString}` : path;
    };

    return (
        <Navigation sx={{
            display: 'flex', justifyContent: { xs: "center", md: "normal" },
        }}>
            <Link className={locale === 'vi' ? 'active' : ''} href={getLocalizedPath('vi')} locale="vi" key="vi">
                VI
            </Link>
            <Divider orientation="vertical" variant="middle" flexItem />
            <Link className={locale === 'en' ? 'active' : ''} href={getLocalizedPath('en')} locale="en" key="en">
                EN
            </Link>
        </Navigation>
    );
};

export default SwitchLanguage;
