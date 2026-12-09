'use client'
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';
import { styled } from '@mui/material/styles';
import FormRegisterCompany from "./form.register";
import InfoContact from "./contact";
import LocalPhoneOutlinedIcon from '@mui/icons-material/LocalPhoneOutlined';
import AccessTimeOutlinedIcon from '@mui/icons-material/AccessTimeOutlined';
import { useTranslations } from "next-intl";

const Item = styled(Paper)(({ theme }) => ({
    ...theme.typography.body1,
    padding: theme.spacing(4),
    color: theme.palette.text.secondary,
    borderRadius: "7px",
}));



const HireComponent = () => {

    const t = useTranslations('employees');

    const listContact = [
        {
            title: `${t('phoneHCM')}`, contact: "0367201132", icon: <LocalPhoneOutlinedIcon sx={{
                width: 24, height: 24, color: "#ed1b2f"
            }} />
        },
        {
            title: `${t('phoneHN')}`, contact: "0367201132", icon: <LocalPhoneOutlinedIcon sx={{
                width: 24, height: 24, color: "#ed1b2f"
            }} />
        },
        {
            title: `${t('workTime')}`, contact: `${t('monday')} - ${t('friday')} | 8:30 - 17:00`, icon: <AccessTimeOutlinedIcon sx={{
                width: 24, height: 24, color: "#ed1b2f"
            }} />
        },
    ]

    return (
        <Box sx={{ p: 2 }}>
            <Typography fontSize={36} fontWeight={700} color={"rgb(255, 255, 255)"}>
                {t('title')}
            </Typography>
            <Box sx={{ my: 2 }} />
            <Typography fontSize={16} fontWeight={400} color={"rgb(255, 255, 255)"}>
                {t('content')}
            </Typography>
            <Box sx={{ my: 4 }} />
            <Grid container spacing={3}>
                <Grid item xs={12} md={8}>
                    <Item>
                        <FormRegisterCompany />
                    </Item>
                </Grid>
                <Grid item xs={12} md={4}>
                    {
                        listContact.map((item, index) => {
                            return (
                                <Box key={`key-contact-${index}`}>
                                    <InfoContact
                                        item={item}
                                    />
                                </Box>
                            )
                        })
                    }
                </Grid>
            </Grid>
        </Box>
    )
}

export default HireComponent;