'use client'
import * as React from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import { styled } from '@mui/material/styles';
import { Link, usePathname } from '@/navigation';
import Container from '@mui/material/Container';
import { useLocale, useTranslations } from 'next-intl';

const Item = styled(Paper)(({ theme }) => ({
    ...theme.typography.body2,
    color: theme.palette.text.secondary,
    borderRadius: "4px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
}));

function a11yProps(index: number) {
    return {
        id: `simple-tab-${index}`,
        'aria-controls': `simple-tabpanel-${index}`,
    };
}

const LinkLabel = (props: any) => {

    const { label, url } = props;

    return (
        <div>
            <Link href={url}
                style={{
                    textDecoration: "none",
                    color: "blue"
                }}
            >
                {label}
            </Link>
        </div>
    )
}

const TabMyJob = () => {
    const [value, setValue] = React.useState(0);
    const pathname = usePathname();
    const t = useTranslations('myJob');
    const locale = useLocale();

    React.useEffect(() => {
        if (pathname === "/my-job" || pathname === "/viec-lam-cua-toi") {
            setValue(0);
        }

        if (pathname === "/my-job/applied" || pathname === "/viec-lam-cua-toi/da-ung-tuyen") {
            setValue(1);
        }

        if (pathname === "/my-job/recommend" || pathname === "/viec-lam-cua-toi/danh-cho-ban") {
            setValue(2);
        }
    }, [pathname])

    return (
        <Item elevation={0}>
            <Container>
                <Box>
                    <Box sx={{ borderColor: 'divider' }}>
                        <Tabs value={value} aria-label="basic tabs example">
                            <Tab label={<LinkLabel
                                label={`${t('saved')}`}
                                url={`/${locale === 'vi' ? 'viec-lam-cua-toi' : 'my-job'}`}
                            />} {...a11yProps(0)}
                            />
                            <Tab label={
                                <LinkLabel
                                    label={`${t('applied')}`}
                                    url={`/${locale === 'vi' ? 'viec-lam-cua-toi/da-ung-tuyen' : 'my-job/applied'}`}
                                />
                            } {...a11yProps(1)}
                            />
                            <Tab label={
                                <LinkLabel
                                    label={`${t('suggestForYou')}`}
                                    url={`/${locale === 'vi' ? 'viec-lam-cua-toi/danh-cho-ban' : 'my-job/recommend'}`}
                                />
                            } {...a11yProps(2)}
                            />
                        </Tabs>
                    </Box>
                </Box>
            </Container>
        </Item>
    );
};

export default TabMyJob;