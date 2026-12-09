import React from 'react';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import { useLocale, useTranslations } from 'next-intl';
import { companyModelEnum, companySizeEnum, convertDate, overtime } from '@/utils/util';

interface IProps {
    company: ICompany
}

const Infocompany = (props: IProps) => {

    const local = useLocale();
    const { company } = props;
    const t = useTranslations('InfoCompany');

    return (
        <>
            <div style={{ borderBottom: "1px dashed #dedede", paddingBottom: "16px" }}>
                <Typography variant='body2' fontSize={"22px"} fontWeight={700} color={"#121212"}>
                    {t('title')}
                </Typography>
            </div>
            <div style={{ paddingTop: "16px" }}>
                <Grid container spacing={2} >
                    <Grid item xs={4}>
                        <Typography fontSize={"14px"} color={"#a6a6a6"} fontWeight={600}
                            fontFamily={"inherit"}
                        >
                            {t('companyModel')}
                        </Typography>
                        <Typography fontSize={16} fontWeight={600} color={"#121212"}>
                            {
                                companyModelEnum(company?.companyModelEnum, local)
                            }
                        </Typography>
                    </Grid>
                    <Grid item xs={4}>
                        <Typography fontSize={"14px"} color={"#a6a6a6"} fontWeight={600}>
                            {t('industry')}
                        </Typography>
                        <Typography fontSize={16} fontWeight={600} color={"#121212"}>
                            {company?.companyType}
                        </Typography>
                    </Grid>
                    <Grid item xs={4}>
                        <Typography fontSize={"14px"} color={"#a6a6a6"} fontWeight={600}>
                            {t('companySize')}
                        </Typography>
                        <Typography fontSize={16} fontWeight={600} color={"#121212"}>
                            {
                                companySizeEnum(company?.companySizeEnum, local)
                            }
                        </Typography>
                    </Grid>
                    <Grid item xs={4}>
                        <Typography fontSize={"14px"} color={"#a6a6a6"} fontWeight={600}>
                            {t('country')}
                        </Typography>
                        <Typography fontSize={16} fontWeight={600} color={"#121212"}>
                            {company?.country}
                        </Typography>
                    </Grid>
                    <Grid item xs={4}>
                        <Typography fontSize={"14px"} color={"#a6a6a6"} fontWeight={600}>
                            {t('workHours')}
                        </Typography>
                        <Typography fontSize={16} fontWeight={600} color={"#121212"}>
                            {convertDate(company?.workStartTime, local)} - {convertDate(company?.workEndTime, local)}
                        </Typography>
                    </Grid>
                    <Grid item xs={4}>
                        <Typography fontSize={"14px"} color={"#a6a6a6"} fontWeight={600}>
                            {t('overtTime')}
                        </Typography>
                        <Typography fontSize={16} fontWeight={600} color={"#121212"}>
                            {overtime(company?.overtime, local)}
                        </Typography>
                    </Grid>
                </Grid>
            </div>
        </>
    );
};

export default Infocompany;