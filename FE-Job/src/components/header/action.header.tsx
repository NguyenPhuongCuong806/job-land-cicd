'use client'
import React from "react";
import Stack from '@mui/material/Stack';
import { alpha, styled } from "@mui/material/styles";
import { useLocale, useTranslations } from "next-intl";
import ActiveLink from "../../libs/active.link";
import { useSession } from "next-auth/react";
import Tooltip from "@mui/material/Tooltip";
import MenuHeader from "./menu.header";
import LoadingHeader from "../loading/loading.header";
import Box from "@mui/material/Box";


const Navigation = styled('nav')(({ theme }) => [
    {
        '& > div': {
            cursor: 'default',
        },
        '& a, & button': {
            display: 'inline-block',
            color: '#fff',
            ...theme.typography.body2,
            textDecoration: 'none',
            padding: theme.spacing('6px', '8px'),
            m: 1,
            borderRadius: (theme.vars || theme).shape.borderRadius,
            '&:hover': {
                color: (theme.vars || theme).palette.grey[700],
                backgroundColor: (theme.vars || theme).palette.grey[50],
            },
        },
    },

]);

interface IProps {
}

const ActionHeader = (props: IProps) => {

    const t = useTranslations('Header');
    const { data, status } = useSession();
    const locale = useLocale();

    const handleRedirect = () => {
        window.open(process.env.NEXT_PUBLIC_FE_EMPLOYEE as string, "_blank")
    }

    return (
        <>
            <Stack direction="row" spacing={1}
                sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center"
                }}
            >
                {
                    status === "loading"
                        ?
                        (
                            <LoadingHeader />
                        )
                        :
                        (!data?.user
                            ?
                            <>
                                <Navigation sx={{ display: "flex" }}>
                                    <ActiveLink href={`#`}
                                        onClick={() => {
                                            window.open(`/${locale}/${locale === 'vi' ? "nha-tuyen-dung" : "employees"}`, "_blank")
                                        }}>
                                        {t('ForEmployers')}
                                    </ActiveLink>
                                    <Box sx={{ display: { md: "block", xs: "none" } }}>
                                        <ActiveLink href={`/${locale === 'vi' ? "dang-ky" : "register"}`}
                                        >
                                            {t('SignUp')}
                                        </ActiveLink>
                                        <ActiveLink href={`/${locale === 'vi' ? "dang-nhap" : "login"}`}
                                        >
                                            {t('SignIn')}
                                        </ActiveLink>
                                    </Box>

                                </Navigation>
                            </>
                            :
                            <Tooltip title="Open settings">
                                <>
                                    <MenuHeader />
                                </>
                            </Tooltip>)

                }
            </Stack>
        </>
    )
}

export default ActionHeader;