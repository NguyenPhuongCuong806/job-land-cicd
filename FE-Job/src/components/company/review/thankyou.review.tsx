'use client'
import Box from '@mui/material/Box';
import { Typography } from '@mui/material';
import { styled } from '@mui/material/styles';
import Paper from '@mui/material/Paper';
import Image from 'next/image';
import { Link } from '@/navigation';
import { useLocale, useTranslations } from 'next-intl';

const Item = styled(Paper)(({ theme }) => ({
    ...theme.typography.body1,
    padding: theme.spacing(4),
    paddingTop: theme.spacing(2),
    paddingLeft: theme.spacing(2),
    color: theme.palette.text.secondary,
    borderRadius: "7px",
}));

interface IProps {
    company: ICompany | null;
    params: string
}

const ThankYouReviewComponent = (props: IProps) => {

    const { company, params } = props;
    const t = useTranslations('review.thank');
    const locale = useLocale();

    return (
        <div>
            <Box sx={{ my: 1 }} />
            <Item square={false}>
                <Box sx={{
                    display: 'flex',
                    flexDirection: "column",
                    justifyContent: 'center',
                    alignItems: "center"
                }}>
                    <Box
                        sx={{
                            display: 'flex',
                            justifyContent: 'center',
                            flexGrow: 1,
                        }}
                    >
                        <Image
                            loading='lazy'
                            src='/assets/logo/robby-apply-success.svg'
                            height={120}
                            width={120}
                            alt="Picture of the author"
                        />
                    </Box>
                    <Box sx={{ my: 1 }} />
                    <Typography variant='h2'>
                        {t('title')}
                    </Typography>
                    <Box sx={{ my: 1 }} />
                </Box>
                <Typography textAlign={'center'} variant='body1' color={"#414042"} fontSize={16} fontWeight={400} lineHeight={1.8}>
                    {`${t('content')} ${company?.name} ${t('contentLast')}`}
                </Typography>
                <Box sx={{ my: 2 }} />
                <Box
                    sx={{
                        display: "flex",
                        justifyContent: "center",
                        '& a': {
                            textDecoration: "none",
                            minWidth: { xs: "100%", md: "180px" },
                            padding: { xs: "7px 15px", md: "11px 24px" },
                            display: "inline-flex",
                            justifyContent: "center",
                            alignItems: "center",
                            lineHeight: "1.5", userSelect: "none", border: "1px solid transparent",
                            gap: "8px", borderRadius: "4px"
                        },
                        gap: "12px"
                    }}
                >
                    <Link href={`/${locale === 'vi' ? 'cong-ty' : 'company'}/${params}`}
                        style={{
                            backgroundColor: "#fff",
                            borderColor: "#ed1b2f",
                        }}
                    >
                        <Typography color={"#ed1b2f"} variant="body2" fontSize={"16px"}>
                            {t('backCompany')}
                        </Typography>
                    </Link>
                </Box>
                <Box sx={{ my: 2 }} />
            </Item>
        </div>
    )
}

export default ThankYouReviewComponent;