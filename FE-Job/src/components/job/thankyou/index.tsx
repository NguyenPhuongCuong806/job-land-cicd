'use client'
import Box from '@mui/material/Box';
import { Typography } from '@mui/material';
import { styled } from '@mui/material/styles';
import Paper from '@mui/material/Paper';
import Image from 'next/image';
import { Session } from 'next-auth';
import { useTranslations } from 'next-intl';

const Item = styled(Paper)(({ theme }) => ({
    ...theme.typography.body1,
    padding: theme.spacing(1),
    paddingTop: theme.spacing(2),
    paddingLeft: theme.spacing(2),
    color: theme.palette.text.secondary,
    borderRadius: "7px",
}));

interface IProps {
    job: IJob | null;
    sessions: Session | null
}

const ThankYouComponent = (props: IProps) => {

    const { job, sessions } = props;
    const t = useTranslations('application.thank');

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
                <Typography variant='body1' color={"#414042"} fontSize={20} fontWeight={400} lineHeight={1.8}>
                    {t('titleInfo')}
                </Typography>
                <ul>
                    <li style={{ display: "flex" }}>
                        {t('role')}&nbsp;<Typography fontWeight={700}>
                            {job?.name}
                        </Typography>
                    </li>
                    <li style={{ display: "flex" }}>
                        {t('company')}&nbsp;<Typography fontWeight={700}>{job?.company?.name}</Typography>
                    </li>
                </ul>
                <Typography textAlign={"center"} variant='body1' color={"#414042"} fontSize={18} fontWeight={400} lineHeight={1.8}>
                    {t('content')} {sessions?.user?.email} {t('contentLast')}
                </Typography>
            </Item>
        </div>
    )
}

export default ThankYouComponent;