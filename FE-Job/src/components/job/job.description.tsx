'use client'
import { Typography } from '@mui/material';
import Box from '@mui/material/Box';
import React from 'react';
import parse from 'html-react-parser';
import { styled } from '@mui/material/styles';
import Paper from '@mui/material/Paper';
import Image from 'next/image';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import TaskAltIcon from '@mui/icons-material/TaskAlt';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import Chip from '@mui/material/Chip';
import { Link } from '@/navigation';
import ReplayIcon from '@mui/icons-material/Replay';
import dayjs from 'dayjs';
import FavoriteIcon from '@mui/icons-material/Favorite';
import axios from 'axios';
import { Session } from 'next-auth';
import { useToast } from '@/utils/toast';
import { useRouter } from 'next-nprogress-bar';
import { useLocale, useTranslations } from 'next-intl';

import relativeTime from 'dayjs/plugin/relativeTime';
dayjs.extend(relativeTime);
import 'dayjs/locale/vi';

const Item = styled(Paper)(({ theme }) => ({
    ...theme.typography.body1,
    padding: theme.spacing(1),
    paddingTop: theme.spacing(2),
    paddingLeft: theme.spacing(2),
    color: theme.palette.text.secondary,
    borderRadius: "7px",
}));

const ButtonMUI = styled(Link)(({ theme }) => [
    {
        minHeight: 36,
        width: "100%",
        borderRadius: '4px',
        backgroundColor: '#ed1b2f',
        color: "#fff",
        display: 'flex',
        justifyContent: "center",
        alignItems: "center",
        '&:hover': {
            backgroundColor: '#ed1b2f',
        },
    },
]);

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

interface IProps {
    job: IJob;
    params: string;
    resumeJob?: IJobApplied | null;
    jobSave?: IJobInApplied | null;
    session?: Session | null;
}

const JobDescription = (props: IProps) => {

    const { job, params, resumeJob, jobSave, session } = props;
    const str = "" + job?.salary;
    const route = useRouter();
    const toast = useToast();
    const today = dayjs(new Date());
    const endDate = dayjs(job?.endDate);
    const locale = useLocale();
    const t = useTranslations('job');
    const router = useRouter();

    const handleAddJobSave = async () => {
        if (session) {
            if (!jobSave) {
                try {
                    const resSave = await axios.post(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/user-job`,
                        {
                            user: {
                                id: session?.user?.id
                            },
                            job: {
                                id: job?.id
                            }
                        }
                        , {
                            headers: {
                                'Authorization': `Bearer ${session?.access_token}`,
                                // "target_type": "tracks",
                                delay: 5000
                            },
                        })
                    if (+resSave?.status === 201) {
                        route.refresh()
                        toast.success("Bạn đã lưu công việc")
                    }
                } catch (error) {
                    if (axios.isAxiosError(error)) {
                        toast.error(error.response?.data?.message || "Đã xảy ra lỗi khi gửi yêu cầu");
                        router.refresh();
                    } else {
                        toast.error("Đã xảy ra lỗi không xác định");
                        router.refresh();
                    }
                }

            } else {
                try {
                    const resSave = await axios.delete(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/user-job/${session?.user?.id}/${job?.id}`,
                        {
                            headers: {
                                'Authorization': `Bearer ${session?.access_token}`,
                                delay: 5000
                            },
                        }
                    )
                    if (+resSave?.status === 200) {
                        route.refresh()
                        toast.info("Bạn đã bỏ lưu công việc")
                    }
                } catch (error) {
                    if (axios.isAxiosError(error)) {
                        toast.error(error.response?.data?.message || "Đã xảy ra lỗi khi gửi yêu cầu");
                        router.refresh();
                    } else {
                        toast.error("Đã xảy ra lỗi không xác định");
                        router.refresh();
                    }
                }
            }
        } else {
            route.push(`/${locale}/${locale === 'vi' ? 'dang-nhap' : 'login'}`)
        }

    }

    return (
        <div>
            <Item square={false}>
                <Box>
                    <Typography variant='h5' color={"#121212"} lineHeight={1.5} fontWeight={700} fontSize={28}>
                        {job?.name}
                    </Typography>
                    <Box sx={{ my: 1 }} />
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
                                src={`${process.env.NEXT_PUBLIC_BACKEND_URL}/storage/company/${job?.company?.logo}`}
                                layout="fill"
                                objectFit="contain"
                                alt="Profile Image"
                            />
                        </Box>
                        <Box sx={{ mx: "4px" }} />
                        <Typography color={"#121212"} fontSize={20} fontWeight={700}>
                            {job?.company?.name}
                        </Typography>
                    </Box>
                    <Box sx={{ my: 1 }} />
                    <Typography color={"#121212"} fontSize={20} fontWeight={600}>
                        {str?.replace(/\B(?=(\d{3})+(?!\d))/g, ',')} đ
                    </Typography>
                    <Box sx={{ my: 1 }} />
                    {
                        !endDate.isBefore(today) && job.active === true
                        &&
                        <Box sx={{ display: "flex" }}>
                            <ButtonMUI
                                href={`/${locale === 'vi' ? 'cong-viec' : 'job'}/${params}/${locale === 'vi' ? 'ung-tuyen-cong-viec' : 'job-application'}`}
                                style={{ textDecoration: "none" }}
                            >
                                {
                                    resumeJob ?
                                        <Typography fontSize={20} fontWeight={600} display={"flex"}
                                            alignItems={"center"}>
                                            <ReplayIcon /> {t('reapply')}
                                        </Typography>
                                        :
                                        <Typography fontSize={20} fontWeight={600}>
                                            {t('apply')}
                                        </Typography>
                                }
                            </ButtonMUI>
                            <Box sx={{ ml: 2 }} />
                            <Box sx={{ cursor: "pointer" }}
                                onClick={handleAddJobSave}
                            >
                                {
                                    jobSave
                                        ?
                                        <FavoriteIcon sx={{ color: "#ed1b2f" }} fontSize="large" />
                                        :
                                        <FavoriteBorderIcon sx={{ color: "#ed1b2f" }} fontSize="large" />
                                }
                            </Box>
                        </Box>
                    }

                </Box>
                {
                    resumeJob
                    &&
                    <Box>
                        <Box sx={{ my: 1 }} />
                        <Box>
                            <Box display={"flex"}>
                                {t('titleApply')}:&nbsp;
                                <Typography fontWeight={700}>
                                    {resumeJob.createdAt && dayjs(resumeJob.createdAt).format('DD/MM/YYYY')}.
                                </Typography>&nbsp;
                                <Link
                                    style={{
                                        color: "#0e2eed",
                                        display: "flex",
                                        textDecoration: "none",
                                    }}
                                    href={`${process.env.NEXT_PUBLIC_BACKEND_URL}/storage/resume/${resumeJob?.url}`}
                                    target="_blank">
                                    {t('viewCV')}
                                    <Box sx={{ mx: 0.5 }} />
                                </Link>
                            </Box>
                        </Box>
                    </Box>
                }
                <Box sx={{ my: 2 }} />
                <Box sx={{ display: "flex" }}>
                    <LocationOnIcon />
                    <Typography sx={{ ml: 1 }} color={"#414042"} fontSize={14} fontWeight={400}>
                        {job?.company?.address}
                    </Typography>
                </Box>
                <Box sx={{ my: 1 }} />
                <Box sx={{ display: "flex" }}>
                    <TaskAltIcon />
                    <Typography sx={{ ml: 1 }} color={"#414042"} fontSize={14} fontWeight={400}>
                        {`${t('accept')} ${job?.level}`}
                    </Typography>
                </Box>
                <Box sx={{ my: 1 }} />
                <Box sx={{ display: "flex" }}>
                    <AccessTimeIcon />
                    <Typography sx={{ ml: 1 }} color={"#414042"} fontSize={14} fontWeight={400}>
                        {t('up')} {job.updatedAt ? dayjs(job.updatedAt).locale(locale).fromNow() : dayjs(job.createdAt).locale(locale).fromNow()}
                    </Typography>
                </Box>
                <Box sx={{ my: 2 }} />
                <Box sx={{
                    display: 'flex', flexWrap: 'wrap', gap: 1,
                    alignItems: 'center'
                }}>
                    <Typography color={"#414042"} fontSize={16} fontWeight={400}>
                        Kỹ năng :
                    </Typography>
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
            </Item>
            <Box sx={{ my: 2 }} />
            <Item>
                <div style={{ paddingTop: "16px", fontFamily: "inherit", fontWeight: "600" }}>
                    {parse(job?.description)}
                </div>
            </Item>
        </div>
    );
};

export default JobDescription;