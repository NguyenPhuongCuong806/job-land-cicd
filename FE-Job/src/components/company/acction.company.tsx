'use client'
import { styled } from '@mui/material/styles';
import Paper from '@mui/material/Paper';
import ActiveLink from '../../libs/active.link';
import { useLocale, useTranslations } from 'next-intl';

const Item = styled(Paper)(({ theme }) => ({
    ...theme.typography.body2,
    padding: theme.spacing(1),
    color: theme.palette.text.secondary,
    borderRadius: "4px"
}));

const Navigation = styled('nav')(({ theme }) => [
    {
        '& > div': {
            cursor: 'default',
        },
        display: "flex",
        gap: "48px",
        '& a, & button': {
            display: 'inline-block',
            color: '#121212',
            opacity: ".7",
            lineHeight: 1.5,
            fontWeight: 600,
            ...theme.typography.body2,
            textDecoration: 'none',
            borderBottom: "2px solid transparent",
            padding: theme.spacing('15px', '5px'),
            m: 1,
            fontSize: "16px",
            '&:hover': {
                borderColor: "#414042",
                opacity: 1,
                transition: ".3s"
            },

            "&.active": {
                color: "#ed1b2f",
                borderColor: "#ed1b2f",
                opacity: 1,
            }
        },
    },

]);

interface IProps {
    params: string
}

const ActionCompany = (props: IProps) => {

    const { params } = props;
    const t = useTranslations('InfoCompany');
    const locale = useLocale();

    return (
        <Item elevation={1}>
            <Navigation>
                <ActiveLink href={`/${locale === 'vi' ? 'cong-ty' : 'company'}/${params}`}
                >
                    {t('introduction')}
                </ActiveLink>
                <ActiveLink href={`/${locale === 'vi' ? 'cong-ty' : 'company'}/${params}/${locale === 'vi' ? 'danh-sach-danh-gia' : 'reviews'}`}>
                    {t('assessment')}
                </ActiveLink>
            </Navigation>
        </Item>
    )
}

export default ActionCompany;