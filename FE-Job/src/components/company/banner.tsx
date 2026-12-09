'use client'
import Grid from "@mui/material/Grid";
import Rating from "@mui/material/Rating";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Image from "next/image";
import LocationOnIcon from '@mui/icons-material/LocationOn';
import WorkIcon from '@mui/icons-material/Work';
import { Link } from "@/navigation";
import StarIcon from '@mui/icons-material/Star';
import axios from "axios";
import { Session } from "next-auth";
import { useRouter } from "next-nprogress-bar";
import { useLocale, useTranslations } from "next-intl";
import { useToast } from "@/utils/toast";

interface IProps {
    company: ICompany;
    subscriber: ISubscriber | null;
    sessions: Session | null;
    params: string;
    reviews: IReview[]
}

const BannerCompany = (props: IProps) => {

    const { company, subscriber, sessions, params, reviews } = props;

    const sumRate = reviews?.reduce((total, item) => total + item.rate, 0);
    const avg = (sumRate / reviews?.length) || 0;
    const toast = useToast();

    const router = useRouter();
    const t = useTranslations('InfoCompany');
    const locale = useLocale();

    const jobs = company?.jobs?.filter(items => items.action === "UPDATE"
        || items.action === "DELETE"
        || items.action === null
        && items.active === true).length;

    const handleSubscriberCompany = async () => {
        if (sessions) {
            try {
                const resSave = await axios.post<IBackendRes<void>>(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/company-subscriber`,
                    {
                        company: {
                            id: company?.id
                        }
                    }
                    , {
                        headers: {
                            'Authorization': `Bearer ${sessions?.access_token}`,
                            // "target_type": "tracks",
                            delay: 5000
                        },
                    })
                if (+resSave?.status === 201) {
                    router.refresh()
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
            router.push(`/${locale === 'vi' ? 'dang-nhap' : 'login'}`)
        }
    }

    const handleDeleteCompany = async (id: string) => {
        if (sessions) {
            const resSave = await axios.delete<IBackendRes<void>>(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/company-subscriber/${id}`,
                {
                    headers: {
                        'Authorization': `Bearer ${sessions?.access_token}`,
                        // "target_type": "tracks",
                        delay: 5000
                    },
                })
            if (+resSave?.status === 200) {
                router.refresh()
            }
        }
    }


    return (
        <div style={{
            background: 'linear-gradient(269.85deg, #54151C 0%, #121212 54.89%)',
            width: "100%"
        }}>
            <Box sx={{
                py: { md: 8 },
            }}>
                <Container sx={{
                    py: 1
                }}>
                    <Grid container spacing={2}>
                        <Grid item xs={12} md={8} display={'flex'}
                            flexDirection={{ xs: "column", md: "row" }}
                            gap={2}
                            alignItems={{ xs: "center", md: "normal" }}
                        >
                            <Box sx={{
                                width: { xs: "118.4px", md: "160px" }, height: { xs: "118.4px", md: "156px" },
                                boxShadow: "0px 4px 24px rgba(0, 0, 0, .12)",
                                borderRadius: "8px",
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
                            <Box sx={{
                                width: "calc(100% - 160px)", display: "flex", flexDirection: "column",
                                justifyContent: "space-between", alignItems: { xs: "center", md: "normal" }
                            }}>
                                <Typography variant="h5" color={"#fff"} fontWeight={600}>
                                    {company?.name}
                                </Typography>
                                <Box sx={{ my: { xs: 1, md: 0 } }} />
                                <Box
                                    sx={{
                                        display: 'flex', gap: { xs: "0px", md: "30px" },
                                        flexDirection: { xs: "column", md: "row" }
                                    }}
                                >
                                    <div style={{ display: 'flex', justifyContent: 'center', gap: 10 }}>
                                        <span style={{ color: "#a6a6a6" }}>
                                            <LocationOnIcon />
                                        </span>
                                        <Typography variant="body2" color={"#fff"} fontWeight={400} fontSize={"14px"}>
                                            {company?.address}
                                        </Typography>
                                    </div>
                                    <Box sx={{ my: { xs: 1, md: 0 } }} />
                                    {
                                        jobs > 0 &&
                                        <div style={{ display: 'flex', justifyContent: 'center', gap: 10 }}>
                                            <span style={{ color: "#a6a6a6" }}>
                                                <WorkIcon />
                                            </span>
                                            <Typography variant="body2" color={"#fff"} fontWeight={400} fontSize={"14px"}>
                                                {`${jobs.toString()} ${t('jobOpenings')}`}
                                            </Typography>
                                        </div>
                                    }
                                </Box>
                                <Box sx={{ my: { xs: 1, md: 0 } }} />
                                <Box
                                    sx={{
                                        display: "flex",
                                        '& a': {
                                            textDecoration: "none",
                                            minWidth: { xs: "140px", md: "180px" },
                                            padding: { xs: "7px 15px", md: "11px 24px" },
                                            display: "inline-flex",
                                            justifyContent: "center",
                                            alignItems: "center",
                                            lineHeight: "1.5", userSelect: "none", border: "1px solid transparent",
                                            gap: "8px", borderRadius: "4px"
                                        },
                                        gap: "12px"
                                    }}
                                >
                                    <Link href={`/${locale === 'vi' ? 'cong-ty' : 'company'}/${params}/${locale === 'vi' ? 'danh-gia' : 'review'}`}
                                        style={{
                                            backgroundColor: "#ed1b2f",
                                            borderColor: "#ed1b2f",
                                        }}
                                    >
                                        <Typography color={"#fff"} variant="body2" fontSize={"16px"}>
                                            {t('writeAssessment')}
                                        </Typography>
                                    </Link>
                                    {
                                        subscriber?.companies?.find(item => item.id === company?.id)
                                            ?
                                            <Link href={sessions ? "#" : `/${locale === 'vi' ? 'dang-nhap' : 'login'}`}
                                                style={{
                                                    backgroundColor: "#fff",
                                                    borderColor: "#ed1b2f",
                                                }}
                                                onClick={() => { handleDeleteCompany(company?.id) }}
                                            >
                                                <Typography color={"#ed1b2f"} variant="body2" fontSize={"16px"}>
                                                    {t('unFollow')}
                                                </Typography>
                                            </Link>
                                            :
                                            <Link href={sessions ? "#" : `/${locale === 'vi' ? 'dang-nhap' : 'login'}`}
                                                style={{
                                                    backgroundColor: "#fff",
                                                    borderColor: "#ed1b2f",
                                                }}
                                                onClick={() => { handleSubscriberCompany() }}
                                            >
                                                <Typography color={"#ed1b2f"} variant="body2" fontSize={"16px"}>
                                                    {t('follow')}
                                                </Typography>
                                            </Link>
                                    }

                                </Box>
                            </Box>
                        </Grid>
                        <Grid item xs={12} md={4}>
                            <Link href={`/${locale === 'vi' ? 'cong-ty' : 'company'}/${params}/${locale === 'vi' ? 'danh-sach-danh-gia' : 'reviews'}`} style={{ textDecoration: "none" }}>
                                <div style={{
                                    borderRadius: "4px", backgroundColor: "#ffffff0d", padding: "16px",
                                    textDecoration: "none", width: "100%", display: "flex", gap: "10px"
                                }}>
                                    <Typography variant="body2" color={"#fff"} fontSize={"28px"} fontWeight={700}>
                                        {avg.toFixed(1)}
                                    </Typography>
                                    <Stack spacing={1}>
                                        <Rating name="half-rating"
                                            defaultValue={avg}
                                            precision={0.1}
                                            size="small"
                                            emptyIcon={<StarIcon style={{ opacity: 1, color: "#dedede" }} fontSize="inherit" />}
                                            readOnly
                                        />
                                        <Typography variant="body2" color={"#fff"} fontSize={"14px"} fontWeight={700}>
                                            {reviews?.length} {t('assessment')}
                                        </Typography>
                                    </Stack>
                                </div>
                            </Link>
                        </Grid>
                    </Grid>
                </Container>
            </Box>
        </div >
    )
}

export default BannerCompany;