'use client'
import { styled } from '@mui/material/styles';
import Paper from '@mui/material/Paper';
import { Typography } from '@mui/material';
import Image from 'next/image';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import { Link } from '@/navigation';
import LaunchIcon from '@mui/icons-material/Launch';
import { companyModelEnum, companySizeEnum, convertDate, convertSlugUrl, overtime } from '@/utils/util';
import { useLocale, useTranslations } from 'next-intl';

const Item = styled(Paper)(({ theme }) => ({
    ...theme.typography.body2,
    padding: theme.spacing(2),
    color: theme.palette.text.secondary,
    borderRadius: "4px",
    marginBottom: 8,
    cursor: "pointer",
    display: "flex",
    flexDirection: "column"
}));

interface IProps {
    company: ICompany | null;
}

const InfoCompanyJob = (props: IProps) => {

    const { company } = props;
    const params = convertSlugUrl(company?.name as string);
    const t = useTranslations('InfoCompany');
    const local = useLocale();

    return (
        <Item>
            <Box sx={{ display: "flex", alignItems: "center" }}>
                <Box sx={{
                    width: { xs: "100px", md: "100px" }, height: { xs: "100px", md: "100px" },
                    border: "1px solid #dee2e6",
                    borderRadius: "4px",
                    position: 'relative',
                    backgroundColor: "rgba(255, 255, 255, 1)",
                    overflow: "hidden",
                }}>
                    <Image
                        loading='lazy'
                        src={`${process.env.NEXT_PUBLIC_BACKEND_URL}/storage/company/${company?.logo}`}
                        layout="fill"
                        objectFit="contain"
                        alt="Profile Image"
                    />
                </Box>
                <Box sx={{ mx: "4px" }} />
                <Box>
                    <Typography color={"#121212"} fontSize={20} fontWeight={700}>
                        {company?.name}
                    </Typography>
                    <Link
                        style={{
                            textDecoration: "none",
                            color: "#0e2eed",
                            fontSize: "16px",
                            fontWeight: "400",
                            display: "flex", alignItems: "center"
                        }}
                        href={`/${local === 'vi' ? 'cong-ty' : 'company'}/${params}-${company?.id}`}>
                        {t('showCompany')}
                        <LaunchIcon />
                    </Link>
                </Box>
            </Box>
            <Box sx={{ my: 1 }} />
            <Grid container spacing={3}>
                <Grid item xs={12} display={"flex"} justifyContent={"space-between"}
                >
                    <Typography fontSize={"14px"} color={"#a6a6a6"} fontWeight={600}
                        fontFamily={"inherit"}
                    >
                        {t('companyModel')}
                    </Typography>
                    <Typography fontSize={16} fontWeight={600} color={"#121212"}>
                        {
                            companyModelEnum(company?.companyModelEnum as string, local)
                        }
                    </Typography>
                </Grid>
                <Grid item xs={12} display={"flex"} justifyContent={"space-between"}>
                    <Typography fontSize={"14px"} color={"#a6a6a6"} fontWeight={600}>
                        {t('industry')}
                    </Typography>
                    <Typography fontSize={16} fontWeight={600} color={"#121212"}>
                        {company?.companyType}
                    </Typography>
                </Grid>
                <Grid item xs={12} display={"flex"} justifyContent={"space-between"}>
                    <Typography fontSize={"14px"} color={"#a6a6a6"} fontWeight={600}>
                        {t('companySize')}
                    </Typography>
                    <Typography fontSize={16} fontWeight={600} color={"#121212"}>
                        {
                            companySizeEnum(company?.companySizeEnum as string, local)
                        }
                    </Typography>
                </Grid>
                <Grid item xs={12} display={"flex"} justifyContent={"space-between"}>
                    <Typography fontSize={"14px"} color={"#a6a6a6"} fontWeight={600}>
                        {t('country')}
                    </Typography>
                    <Typography fontSize={16} fontWeight={600} color={"#121212"}>
                        {company?.country}
                    </Typography>
                </Grid>
                <Grid item xs={12} display={"flex"} justifyContent={"space-between"}>
                    <Typography fontSize={"14px"} color={"#a6a6a6"} fontWeight={600}>
                        {t('workHours')}
                    </Typography>
                    <Typography fontSize={16} fontWeight={600} color={"#121212"}>
                        {convertDate(company?.workStartTime as string, local)} - {convertDate(company?.workEndTime as string, local)}
                    </Typography>
                </Grid>
                <Grid item xs={12} display={"flex"} justifyContent={"space-between"}>
                    <Typography fontSize={"14px"} color={"#a6a6a6"} fontWeight={600}>
                        {t('overtTime')}
                    </Typography>
                    <Typography fontSize={16} fontWeight={600} color={"#121212"}>
                        {overtime(company?.overtime as boolean, local)}
                    </Typography>
                </Grid>
            </Grid>
        </Item>
    )
}

export default InfoCompanyJob;