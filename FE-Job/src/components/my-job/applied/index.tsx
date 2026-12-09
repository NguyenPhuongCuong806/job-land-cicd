'use client'
import JobByCompany from "@/components/company/jobs/job.company";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import NotFoundJob from "../notfound.job";
import Pagination from '@mui/material/Pagination';
import { useRouter } from "next-nprogress-bar";
import { useTranslations } from "next-intl";

interface IProps {
    jobs: IJobApplied[];
    page: number | null;
    totalPage: number | null;
}

const JobApplyComponent = (props: IProps) => {

    const { jobs, page, totalPage } = props;
    const router = useRouter();
    const t = useTranslations('myJob');

    const handleChange = (event: React.ChangeEvent<unknown>, value: number) => {
        router.push(`/my-job/applied?page=${value}`)
    };

    return (
        <div>
            <Container>
                <Box sx={{ my: 1 }} />
                <Box>
                    <Typography color={"#121212"} fontSize={22} fontWeight={700}>
                        {`${t('titleJobApply')} (${jobs?.length})`}
                    </Typography>
                </Box>
                <Box sx={{ my: 2 }} />
                {
                    jobs?.length > 0
                        ?
                        <Grid container spacing={2} >
                            {
                                jobs?.length > 0 &&
                                jobs.map((item, index) => {
                                    return (
                                        <Grid key={item?.id} item xs={12} sm={6} md={6} lg={4}>
                                            <JobByCompany
                                                job={item?.job}
                                                company={item?.job?.company?.name}
                                                logo={item?.job?.company?.logo}
                                                status={item?.status}
                                                timeCreate={item?.createdAt}
                                                timeUpdate={item?.updatedAt}
                                            />
                                        </Grid>
                                    )
                                })
                            }
                        </Grid>
                        :
                        <NotFoundJob
                            title={`${t('notApplied')}`}
                        />
                }
                <Box sx={{ my: 2 }} />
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

export default JobApplyComponent;