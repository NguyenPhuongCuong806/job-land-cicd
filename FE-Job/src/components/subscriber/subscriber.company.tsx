import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import PauseCircleOutlineIcon from '@mui/icons-material/PauseCircleOutline';
import ReplayIcon from '@mui/icons-material/Replay';
import SelectSearchCompany from '../share/select.search.company';
import { Typography } from '@mui/material';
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

interface IProps {
    companies: ICompany[]
    session: Session | null
    subscriber: ISubscriber | null
}

const SubscriberCompany = (props: IProps) => {

    const { companies, session, subscriber } = props;
    const [company, setCompany] = useState<string>("");
    const t = useTranslations('subscriberToEmail');

    const route = useRouter();
    const toast = useToast();

    const handleSubscriberCompany = async () => {
        try {
            const resSave = await axios.post<IBackendRes<void>>(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/company-subscriber`,
                {
                    company: {
                        id: company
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

    const handleDeleteCompany = async (id: string) => {
        try {
            const resSave = await axios.delete<IBackendRes<void>>(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/company-subscriber/${id}`,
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

    const handleUpdateCompany = async (id: string) => {
        const resSave = await axios.put<IBackendRes<void>>(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/company-subscriber`,
            {
                company: {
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
        <div>
            <Grid container spacing={2}>
                <Grid item xs={12} md={9}>
                    <SelectSearchCompany
                        data={companies}
                        title={`${t('company')}`}
                        setCompany={setCompany}
                    />
                </Grid>
                <Grid item xs={12} md={3}>
                    <ButtonMUI onClick={handleSubscriberCompany}>
                        {t('subscriber')}
                    </ButtonMUI>
                </Grid>
            </Grid>
            <Box sx={{ my: 2 }} />
            {
                subscriber && subscriber.companies && subscriber?.companies?.length > 0
                    ? subscriber?.companies?.map((item, index) => {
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
                                <Grid item xs={2} sm={2}>
                                    <Grid item xs={12} display={"flex"}>
                                        {
                                            item?.sendEmail
                                                ?
                                                <PauseCircleOutlineIcon sx={{ color: "#ED1B2F" }}
                                                    onClick={() => handleUpdateCompany(item.id)}
                                                />
                                                :
                                                <ReplayIcon sx={{ color: "#ED1B2F" }}
                                                    onClick={() => handleUpdateCompany(item.id)}
                                                />
                                        }
                                        <Box sx={{ mx: 0.3 }} />
                                        <DeleteOutlineIcon sx={{ color: "#414042" }}
                                            onClick={() => handleDeleteCompany(item.id)}
                                        />
                                    </Grid>
                                </Grid>
                            </Grid>
                        )
                    })
                    :
                    <Box sx={{ textAlign: "center" }}>
                        <Box sx={{ my: 2 }} />
                        <Typography fontSize={18} fontWeight={700}>
                            {t('notCompany')}
                        </Typography>
                        <Box sx={{ my: 2 }} />
                    </Box>
            }
        </div>
    )
}

export default SubscriberCompany;