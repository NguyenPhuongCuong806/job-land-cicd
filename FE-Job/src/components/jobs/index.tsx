'use client'
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import Pagination from '@mui/material/Pagination';
import { useRouter } from "next-nprogress-bar";
import JobByHome from "../home/jobs";
import { useLocale, useTranslations } from "next-intl";

interface IProps {
    jobs: IJob[];
    page: number | null;
    totalPage: number | null;
}

const JobsComponent = (props: IProps) => {

    const { jobs, page, totalPage } = props;
    const router = useRouter();
    const t = useTranslations('jobs');
    const locale = useLocale();

    const handleChange = (event: React.ChangeEvent<unknown>, value: number) => {
        router.push(`/${locale}/${locale === 'vi' ? 'danh-sach-cong-viec' : 'jobs'}?page=${value}`)
    };

    return (
        <div style={{ padding: "50px 0" }}>
            <Container>
                <div style={{
                    width: "100%"
                }}>
                    <Typography variant="h5" fontWeight={600}>
                        {t('title')}
                    </Typography>
                </div>
                <Box sx={{ my: 2 }} />
                <Grid container spacing={2} >
                    {
                        jobs?.length > 0
                        && jobs.map((item, index) => {
                            return (
                                <Grid key={item?.id} item xs={12} sm={6} md={6} lg={4}>
                                    <JobByHome
                                        job={item}
                                    />
                                </Grid>
                            )
                        })
                    }
                </Grid>
                <Box sx={{ my: 3 }} />
                <Box sx={{ display: "flex", justifyContent: "center" }}>
                    <Pagination count={totalPage as number} variant="outlined" shape="rounded"
                        page={page as number}
                        onChange={handleChange}
                    />
                </Box>
            </Container>
        </div>
    )
}

export default JobsComponent;