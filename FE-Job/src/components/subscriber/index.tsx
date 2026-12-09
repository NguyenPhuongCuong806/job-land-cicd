'use client'
import { Typography } from '@mui/material';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import { styled } from '@mui/material/styles';
import Divider from '@mui/material/Divider';
import { Session } from 'next-auth';
import SubscriberCompany from './subscriber.company';
import SubscriberSkill from './subscriber.skill';
import { useTranslations } from 'next-intl';

const Item = styled(Paper)(({ theme }) => ({
    ...theme.typography.body2,
    color: theme.palette.text.secondary,
    borderRadius: "7px",
    cursor: "pointer",
    padding: theme.spacing(2),
    width: "100%"
}));

interface IProps {
    companies: ICompany[]
    skills: ISkill[]
    subscriber: ISubscriber | null
    session: Session | null
}

const SubscriberComponent = (props: IProps) => {

    const { companies, skills, subscriber, session } = props;
    const t = useTranslations('subscriberToEmail');

    return (
        <Item>
            <Typography fontSize={22} fontWeight={700} lineHeight={1.5}>
                {t('title')}
            </Typography>
            <Box sx={{ my: 2 }} />
            <Typography color={"#121212"}>
                {t('content')}
            </Typography>
            <Box sx={{ my: 2 }} />
            <Divider sx={{ color: "#dedede" }} />
            <Box sx={{ my: 2 }} />
            <Typography fontSize={18} fontWeight={700} lineHeight={1.5}>
                {`${t('titleSkill')} (${subscriber?.skills?.length ?? 0}/5)`}
            </Typography>
            <Box sx={{ my: 2 }} />
            <SubscriberSkill
                skills={skills}
                session={session}
                subscriber={subscriber}
            />
            <Box sx={{ my: 2 }} />
            <Divider sx={{ color: "#dedede" }} />
            <Box sx={{ my: 2 }} />
            <Typography fontSize={18} fontWeight={700} lineHeight={1.5}>
                {`${t('titleCompany')} (${subscriber?.companies?.length ?? 0}/5)`}
            </Typography>
            <Box sx={{ my: 2 }} />
            <SubscriberCompany
                companies={companies}
                session={session}
                subscriber={subscriber}
            />
        </Item>
    )
}

export default SubscriberComponent;