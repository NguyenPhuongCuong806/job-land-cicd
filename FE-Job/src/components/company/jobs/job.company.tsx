'use client'
import { Typography } from '@mui/material';
import React from 'react';
import Box from '@mui/material/Box';
import Image from 'next/image';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import { styled } from '@mui/material/styles';
import Chip from '@mui/material/Chip';
import Paper from '@mui/material/Paper';
import { convertSlugUrl } from '@/utils/util';
import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/navigation';
import dayjs from 'dayjs';
import '@/styles/employees.css'

interface IProps {
    job: IJobByCompany | IJobInApplied;
    company: string;
    logo: string;
    status?: string;
    timeCreate?: string;
    timeUpdate?: string;
}

const Item = styled(Paper)(({ theme }) => ({
    ...theme.typography.body2,
    padding: "4px",
    color: theme.palette.text.secondary,
    borderRadius: "4px",
    marginBottom: 8,
    position: "relative",
    [theme.breakpoints.up('lg')]: {
        aspectRatio: '16/14',
    },
    [theme.breakpoints.down('sm')]: {
        maxHeight: "430px",
        // aspectRatio: '16/15',
    },
    cursor: "pointer",
    display: "flex",
}));

const StyledChip = styled(Chip)(({ theme }) => [
    {
        fontWeight: 700,
        backgroundColor: "#fff",
        '&.MuiChip-outlined': {
            color: "#dedede",
        },
        '&.MuiChip-filled': {
            borderColor: "#dedede",
            backgroundColor: "#fff",
            color: "#414042",
            fontSize: 12
        },
        '&:hover': {
            cursor: "pointer"
        },
    },
]);

const JobByCompany = (props: IProps) => {

    const { job, company, logo, timeCreate, timeUpdate, status } = props;
    const str = "" + job?.salary;
    const jobNameUpdate = job?.name.replace(/[()]/g, "");
    const params = convertSlugUrl(jobNameUpdate);
    const locale = useLocale();
    const today = dayjs(new Date());
    const endDate = dayjs(job?.endDate);
    const t = useTranslations('myJob');

    return (
        <div>
            <Link href={`/${locale === 'vi' ? "cong-viec" : "job"}/${params}-${job?.id}`} locale={locale} style={{
                textDecoration: 'none'
            }} >
                <Item variant='outlined' square>
                    <Box sx={{ p: 1, width: "100%" }}>
                        <Box sx={{ my: 1 }} />
                        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>

                            {(endDate.isBefore(today) || job.active === false)
                                &&
                                <Box className='tag-label'>
                                    {t('temporarilySuspended')}
                                </Box>
                            }
                        </Box>
                        <Box sx={{ my: 2 }} />
                        <Typography variant='body1' fontWeight={600} color={"#121212"}>
                            {job?.name}
                        </Typography>
                        <Box sx={{ my: 1 }} />
                        <Box sx={{ display: "flex", alignItems: "center" }}>
                            <Box sx={{
                                width: { xs: "48px", md: "48px" }, height: { xs: "48px", md: "48px" },
                                boxShadow: "0px 4px 24px rgba(0, 0, 0, .12)",
                                borderRadius: "8px",
                                position: 'relative',
                                backgroundColor: "rgba(255, 255, 255, 1)",
                                overflow: "hidden",
                            }}>
                                <Image
                                    loading='lazy'
                                    src={`${process.env.NEXT_PUBLIC_BACKEND_URL}/storage/company/${logo}`}
                                    layout="fill"
                                    objectFit="contain"
                                    alt="Profile Image"
                                />
                            </Box>
                            <Box sx={{ mx: "4px" }} />
                            <Typography color={"#414042"} fontSize={14} fontWeight={400}>
                                {company}
                            </Typography>
                        </Box>
                        <Box sx={{ my: 1 }} />
                        <Typography color={"#414042"} fontSize={18} fontWeight={600}>
                            {str?.replace(/\B(?=(\d{3})+(?!\d))/g, ',')} đ
                        </Typography>
                        <Box sx={{ my: 1 }} />
                        {
                            status
                            &&
                            <Typography fontSize={14} fontWeight={600} lineHeight={1.5}>
                                {`${t('applyTime')}: ${timeCreate && dayjs(timeCreate).format('HH:mm DD/MM/YYYY')}`}
                            </Typography>
                        }
                        <Box sx={{ my: 1 }} />
                        <Box sx={{ borderBottom: "1px dashed #dedede" }} />
                        <Box sx={{ my: 1 }} />
                        <Box sx={{ display: "flex" }}>
                            <LocationOnIcon />
                            <Typography color={"#414042"} fontSize={14} fontWeight={400}>
                                {job?.location}
                            </Typography>
                        </Box>
                        <Box sx={{ my: 1 }} />
                        <Box sx={{
                            display: 'flex', flexWrap: 'wrap', gap: 1,
                            alignItems: 'center'
                        }}>
                            {
                                job?.skills?.length > 0
                                && job.skills.map((item, index) => {
                                    return (
                                        <StyledChip
                                            key={item?.id}
                                            size="medium"
                                            label={item.name}
                                        />
                                    )
                                })
                            }
                        </Box>
                        <Box sx={{ my: 1 }} />
                        {
                            dayjs(job?.endDate).diff(dayjs(Date.now()), 'day') > 0
                            &&
                            <Box>
                                <Typography variant='body1' color={"#ed1b2f"} fontSize={12} fontWeight={600}>
                                    {t('stopApply')} {dayjs(job?.endDate).diff(dayjs(Date.now()), 'day')} {t('time')}
                                </Typography>
                            </Box>
                        }
                    </Box>
                </Item>
            </Link>
        </div>
    );
};

export default JobByCompany;