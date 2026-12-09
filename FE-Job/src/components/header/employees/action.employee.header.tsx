'use client'
import React from "react";
import Stack from '@mui/material/Stack';
import { alpha, styled } from "@mui/material/styles";
import { useTranslations } from "next-intl";
import { useSession } from "next-auth/react";
import Box from "@mui/material/Box";
import ActiveLink from "@/libs/active.link";
import LoadingEmployeeHeader from "@/components/loading/loading.header.employee";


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

const ActionEmployeeHeader = (props: IProps) => {

    const t = useTranslations('Header');
    const { status } = useSession();

    const handleRedirect = () => {
        window.open(`${process.env.NEXT_PUBLIC_FE_EMPLOYEE}/login`, "_blank")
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
                            <LoadingEmployeeHeader />
                        )
                        :
                        <>
                            <Navigation sx={{ display: "flex" }}>
                                <Box>
                                    <ActiveLink href={`#`}
                                        onClick={() => handleRedirect()}
                                    >
                                        {t('SignIn')}
                                    </ActiveLink>
                                </Box>

                            </Navigation>
                        </>

                }
            </Stack>
        </>
    )
}

export default ActionEmployeeHeader;