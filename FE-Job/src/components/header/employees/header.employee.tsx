'use client'
import * as React from 'react';
import Box from '@mui/material/Box';
import { styled, alpha } from '@mui/material/styles';
import GlobalStyles from '@mui/material/GlobalStyles';
import { Stack } from '@mui/material';
import Typography from '@mui/material/Typography';
import Image from 'next/image';
import ActiveLink from '@/libs/active.link';
import SwitchLanguage from '../switch.language';
import ActionEmployeeHeader from './action.employee.header';
import { useTranslations } from 'next-intl';


const Header = styled('header')(({ theme }) => [
    {
        position: 'sticky',
        top: 0,
        transition: theme.transitions.create('top'),
        zIndex: theme.zIndex.appBar,
        backdropFilter: 'blur(8px)',
        boxShadow: `inset 0px -1px 1px ${(theme.vars || theme).palette.grey[100]}`,
        background: 'linear-gradient(269.85deg, #54151C 0%, #121212 54.89%)',
    } as const,
    theme.applyDarkStyles({
        boxShadow: `inset 0px -1px 1px ${(theme.vars || theme).palette.primaryDark[700]}`,
        background: 'linear-gradient(269.85deg, #54151C 0%, #121212 54.89%)',
    }),
]);

const HEIGHT = 60;

const HeaderEmployeeComponent = () => {

    const t = useTranslations('employees');

    return (
        <Header>
            <GlobalStyles
                styles={{
                    ':root': {
                        '--MuiDocs-header-height': `${HEIGHT}px`,
                    },
                }}
            />
            <Box sx={{ display: 'flex', alignItems: 'center', minHeight: HEIGHT, px: 1 }}>
                <Box aria-label="Go to homepage" sx={{ lineHeight: 0, mr: 2 }}>
                    <ActiveLink href={"/"}>
                        <Box sx={{ position: 'relative', width: 100, height: 50 }}>
                            <Image
                                loading='lazy'
                                src='/assets/logo/1.png'
                                layout="fill"
                                objectFit="contain"
                                alt="Picture of the author"
                            />
                        </Box>
                    </ActiveLink>
                </Box>
                <Box sx={{ display: { xs: 'none', md: 'initial' } }}>
                    <Typography variant='body2' fontSize={18} fontWeight={700} lineHeight={1.5} color={"#fff "}>
                        {t('titleHeader')}
                    </Typography>
                </Box>
                <Box sx={{ ml: 'auto' }} />
                <Stack direction={'row'} spacing={1} alignItems={"center"}>
                    <Box >
                        <ActionEmployeeHeader />
                    </Box>
                    <SwitchLanguage />
                </Stack>
            </Box>
        </Header >
    );
}

export default HeaderEmployeeComponent;