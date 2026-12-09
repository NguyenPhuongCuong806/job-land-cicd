'use client'
import * as React from 'react';
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Collapse from '@mui/material/Collapse';
import IconButton from '@mui/material/IconButton';
import SvgHamburgerMenu from '@/icons/SvgHamburgerMenu';
import { ClickAwayListener } from '@mui/material';
import Divider from '@mui/material/Divider';
import ROUTES from '@/utils/route';
import { useSession } from 'next-auth/react';
import { useLocale, useTranslations } from 'next-intl';
import { Link, usePathname } from '@/navigation';
import SwitchLanguage from './switch.language';

const Anchor = styled('a')<{ component?: React.ElementType; noLinkStyle?: boolean }>(
    ({ theme }) => [
        {
            ...theme.typography.body2,
            fontWeight: theme.typography.fontWeightBold,
            textDecoration: 'none',
            border: 'none',
            width: '100%',
            backgroundColor: 'transparent',
            color: (theme.vars || theme).palette.text.secondary,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            padding: theme.spacing(1),
            borderRadius: theme.spacing(1),
            transition: theme.transitions.create('background'),
            '&:hover, &:focus-visible': {
                backgroundColor: (theme.vars || theme).palette.grey[100],
                // Reset on touch devices, it doesn't add specificity
                '@media (hover: none)': {
                    backgroundColor: 'transparent',
                },
            },
        },
        theme.applyDarkStyles({
            color: '#fff',
            '&:hover, &:focus-visible': {
                backgroundColor: (theme.vars || theme).palette.primaryDark[700],
                // Reset on touch devices, it doesn't add specificity
                '@media (hover: none)': {
                    backgroundColor: 'transparent',
                },
            },
        }),
    ],
);

const Navigation = styled('nav')(({ theme }) => [
    {
        '& > div': {
            cursor: 'default',

        },
        '& a, & button': {
            display: 'inline-block',
            ...theme.typography.body2,
            color: (theme.vars || theme).palette.text.secondary,
            textDecoration: 'none',
            padding: theme.spacing('6px', '8px'),
            borderRadius: (theme.vars || theme).shape.borderRadius,
            '&:hover': {
                color: (theme.vars || theme).palette.grey[700],
            },
            "&.active": {
                color: (theme.vars || theme).palette.grey[500],
            }
        },
    },

]);

const UList = styled('ul')({
    listStyleType: 'none',
    padding: 0,
    margin: 0,
});

export default function HeaderNavDropdown() {
    const [open, setOpen] = React.useState(false);
    const hambugerRef = React.useRef<HTMLButtonElement>(null);

    const { data } = useSession();
    const t = useTranslations('Header');
    const pathname = usePathname();
    const locale = useLocale();

    return (
        <React.Fragment>
            <IconButton
                color="primary"
                aria-label="Menu"
                ref={hambugerRef}
                disableRipple
                onClick={() => setOpen((value) => !value)}
                sx={{
                    position: 'relative',
                    '& rect': {
                        transformOrigin: 'center',
                        transition: '0.2s',
                    },
                    ...(open && {
                        '& rect:first-of-type': {
                            transform: 'translate(1.5px, 1.6px) rotateZ(-45deg)',
                        },
                        '& rect:last-of-type': {
                            transform: 'translate(1.5px, -1.2px) rotateZ(45deg)',
                        },
                    }),
                }}
            >
                <SvgHamburgerMenu />
            </IconButton>
            <ClickAwayListener
                onClickAway={(event) => {
                    if (!hambugerRef.current!.contains(event.target as Node)) {
                        setOpen(false);
                    }
                }}
            >
                <Collapse
                    in={open}
                    sx={(theme) => ({
                        position: 'fixed',
                        top: 56,
                        left: 0,
                        right: 0,
                        boxShadow: `0px 16px 20px rgba(170, 180, 190, 0.3)`,
                        ...theme.applyDarkStyles({
                            boxShadow: '0px 16px 20px rgba(0, 0, 0, 0.8)',
                        }),
                    })}
                >
                    <Box
                        sx={{
                            p: 2,
                            bgcolor: 'background.default',
                            maxHeight: 'calc(100vh - 56px)',
                            overflow: 'auto',
                        }}
                    >
                        <UList
                            sx={(theme) => ({
                                '& ul': {
                                    borderLeft: '1px solid',
                                    borderColor: 'grey.100',
                                    ...theme.applyDarkStyles({
                                        borderColor: 'primaryDark.700',
                                    }),
                                    pl: 1,
                                    pb: 1,
                                    ml: 1,
                                },
                            })}
                        >
                            {/* <li>
                                <Anchor
                                    href={ROUTES.home} as={Link}
                                    onClick={() => setOpen(false)}
                                >
                                    Trang chủ
                                </Anchor>
                            </li> */}
                            <li>
                                <Anchor
                                    href={`/${locale === 'vi' ? 'danh-sach-cong-viec' : 'jobs'}`} as={Link}
                                    onClick={() => setOpen(false)}
                                >
                                    {t('Jobs.title')}
                                </Anchor>
                            </li>
                            <li>
                                <Anchor
                                    href={`/${locale === 'vi' ? 'danh-sach-cong-ty' : 'companies'}`} as={Link}
                                    onClick={() => setOpen(false)}
                                >
                                    {t('Company')}
                                </Anchor>
                            </li>
                            <li>
                                <Anchor
                                    href={"#"} as={Link}
                                    onClick={() => setOpen(false)}
                                >
                                    {t('Blog')}
                                </Anchor>
                            </li>
                            {
                                !data?.user
                                    ?
                                    <>
                                        <li>
                                            <Anchor
                                                href={`/${locale === 'vi' ? 'dang-nhap' : 'login'}`} as={Link}
                                                onClick={() => setOpen(false)}
                                            >
                                                {t('SignIn')}
                                            </Anchor>
                                        </li>
                                        <li>
                                            <Anchor
                                                href={`/${locale === 'vi' ? 'dang-ky' : 'register'}`} as={Link}
                                                onClick={() => setOpen(false)}
                                            >
                                                {t('SignUp')}
                                            </Anchor>
                                        </li>
                                    </>
                                    :
                                    <>
                                    </>
                            }
                            <Divider />
                            <SwitchLanguage />
                        </UList>
                    </Box>
                </Collapse>
            </ClickAwayListener>
        </React.Fragment>
    );
}
