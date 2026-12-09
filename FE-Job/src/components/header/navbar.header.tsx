import Box from "@mui/material/Box";
import { alpha, styled } from "@mui/material/styles";
import { useLocale, useTranslations } from "next-intl";
import ActiveLink from "../../libs/active.link";
import React from "react";
import { pathnames } from "@/navigation";


const Navigation = styled('nav')(({ theme }) => [
    {
        '& > div': {
            cursor: 'default',
        },
        '& a, & button': {
            display: 'inline-block',
            color: "#fff",
            ...theme.typography.body2,
            textDecoration: 'none',
            padding: theme.spacing('6px', '8px'),
            borderRadius: (theme.vars || theme).shape.borderRadius,
            '&:hover': {
                color: (theme.vars || theme).palette.grey[700],
                backgroundColor: (theme.vars || theme).palette.grey[50],
            },

            "&.active": {
                color: (theme.vars || theme).palette.grey[700],
                backgroundColor: (theme.vars || theme).palette.grey[50],
            }
        },
    },

]);

const NavBarHeader = () => {
    const t = useTranslations('Header');
    const locale = useLocale();



    return (
        <>
            <Navigation sx={{
                display: "flex",
                gap: 1
            }}>
                <Box
                    sx={{
                        display: { xs: "none", md: "flex" },
                        gap: 3,
                        alignItems: "center"
                    }}
                >
                    <ActiveLink href={`${
                        //@ts-ignore
                        pathnames['/jobs']?.[locale]}` as string}
                    >
                        {t('Jobs.title')}
                    </ActiveLink>

                    <ActiveLink href={`${
                        //@ts-ignore
                        pathnames['/companies']?.[locale]}` as string}>
                        {t('Company')}
                    </ActiveLink>
                    <ActiveLink href={`#`}
                    >
                        {t('Blog')}
                    </ActiveLink>
                    <Box sx={{ ml: 'auto' }} />
                </Box>
                <Box sx={{ flexGrow: 1 }} />
            </Navigation>
        </>
    )
}

export default NavBarHeader;