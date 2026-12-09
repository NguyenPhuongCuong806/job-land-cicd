'use client'
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import PauseCircleOutlineIcon from '@mui/icons-material/PauseCircleOutline';
import ReplayIcon from '@mui/icons-material/Replay';
import Typography from '@mui/material/Typography';
import Container from "@mui/material/Container";
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import { styled } from '@mui/material/styles';
import axios from 'axios';
import { Session } from 'next-auth';
import { useRouter } from 'next/navigation';
import { useToast } from '@/utils/toast';
import { useState } from 'react';
import { useTranslations } from 'next-intl';
import SelectSearchSkill from '@/components/share/select.search.skill';
import Paper from '@mui/material/Paper';

const ButtonMUI = styled(Button)(({ theme }) => [
    {
        minHeight: 48,
        width: "100%",
        borderRadius: '4px',
        backgroundColor: '#ed1b2f',
        color: "#fff",
        display: 'flex',
        '&:hover': {
            backgroundColor: '#ed1b2f',
        },
    },
]);

const Item = styled(Paper)(({ theme }) => ({
    ...theme.typography.body2,
    color: theme.palette.text.secondary,
    borderRadius: "7px",
    cursor: "pointer",
    padding: theme.spacing(2),

    minHeight: 250,
    width: "100%"
}));

interface IProps {
    skills: ISkill[]
    session: Session | null
    subscriber: ISubscriber | null
}

const ManageSkill = (props: IProps) => {

    const { skills, session, subscriber } = props;
    const [skill, setSkill] = useState<string>("");
    const t = useTranslations('subscriberToEmail');

    const route = useRouter();
    const toast = useToast();

    const handleSubscriberSkill = async () => {
        try {
            const resSave = await axios.post<IBackendRes<void>>(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/skill-subscriber`,
                {
                    skill: {
                        id: skill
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
            }
        } catch (error) {
            if (axios.isAxiosError(error)) {
                toast.error(error.response?.data?.message || "Đã xảy ra lỗi khi gửi yêu cầu");
            } else {
                toast.error("Đã xảy ra lỗi không xác định");
            }
        }

    }

    const handleDeleteSkill = async (id: string) => {
        try {
            const resSave = await axios.delete<IBackendRes<void>>(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/skill-subscriber/${id}`,
                {
                    headers: {
                        'Authorization': `Bearer ${session?.access_token}`,
                        // "target_type": "tracks",
                        delay: 5000
                    },
                })
            if (+resSave?.status === 200) {
                route.refresh()
            }
        } catch (error) {
            if (axios.isAxiosError(error)) {
                toast.error(error.response?.data?.message || "Đã xảy ra lỗi khi gửi yêu cầu");
            } else {
                toast.error("Đã xảy ra lỗi không xác định");
            }
        }

    }

    const handleUpdateSkill = async (id: string) => {
        const resSave = await axios.put<IBackendRes<void>>(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/skill-subscriber`,
            {
                skill: {
                    id: id
                }
            }
            , {
                headers: {
                    'Authorization': `Bearer ${session?.access_token}`,
                    // "target_type": "tracks",
                    delay: 5000
                },
            })
        if (+resSave?.status === 200) {
            route.refresh()
        } else {
            toast.error(resSave?.data?.error as string);
        }
    }

    return (
        <Container>
            <Item elevation={0}>
                <Typography fontSize={18} fontWeight={700} lineHeight={1.5}>
                    {`${t('titleSkill')} (${subscriber?.skills?.length ?? 0}/5)`}
                </Typography>
                <Box sx={{ my: 1 }} />
                <Grid container spacing={2}>
                    <Grid item xs={12} md={9}>
                        <SelectSearchSkill
                            data={skills}
                            title={`${t('skillOrRole')}`}
                            setSkill={setSkill}
                        />
                    </Grid>
                    <Grid item xs={12} md={3}>
                        <ButtonMUI onClick={handleSubscriberSkill}>
                            {t('subscriber')}
                        </ButtonMUI>
                    </Grid>
                </Grid>
                <Box sx={{ my: 2 }} />
                {
                    subscriber && subscriber.skills && subscriber?.skills?.length > 0
                        ? subscriber?.skills?.map((item, index) => {
                            return (
                                <Grid key={item?.id} my={0.2} container spacing={2}>
                                    <Grid item xs={5} sm={7} display={"flex"} justifyContent={"center"}>
                                        {item?.name}
                                    </Grid>
                                    <Grid item xs={5} sm={3}>
                                        {item?.sendEmail ?
                                            <Typography color={"#48af46"} fontWeight={500}>
                                                {t('subscribered')}
                                            </Typography> :
                                            <Typography color={"#ff9e34"} fontWeight={500}>
                                                {t('temporarilySuspended')}
                                            </Typography>
                                        }
                                    </Grid>
                                    <Grid item xs={2} sm={2} display={"flex"}>
                                        {
                                            item?.sendEmail
                                                ?
                                                <PauseCircleOutlineIcon sx={{ color: "#ED1B2F" }}
                                                    onClick={() => handleUpdateSkill(item.id)}
                                                />
                                                :
                                                <ReplayIcon sx={{ color: "#ED1B2F" }}
                                                    onClick={() => handleUpdateSkill(item.id)}
                                                />
                                        }
                                        <Box sx={{ mx: 0.3 }} />
                                        <DeleteOutlineIcon sx={{ color: "#414042" }}
                                            onClick={() => handleDeleteSkill(item.id)}
                                        />
                                    </Grid>
                                </Grid>
                            )
                        })
                        :
                        <Box sx={{ textAlign: "center" }}>
                            <Box sx={{ my: 2 }} />
                            <Typography fontSize={18} fontWeight={700}>
                                {t('notSkill')}
                            </Typography>
                            <Box sx={{ my: 2 }} />
                        </Box>
                }
            </Item>
        </Container>
    )
}

export default ManageSkill;