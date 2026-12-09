import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import EmployeeComponent from "./employees";
import JobByHome from "./jobs";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import { useTranslations } from "next-intl";

interface IProps {
    companies: ICompany[];
    jobs: IJob[];
}

const HomeComponent = (props: IProps) => {

    const { companies, jobs } = props;
    const t = useTranslations('HomePage');

    return (
        <div style={{ padding: "50px 0" }}>
            <Container >
                <div style={{
                    display: 'flex', justifyContent: 'center', alignItems: 'center',
                    width: "100%"
                }}>
                    <Typography variant="h5" fontWeight={600}>
                        {t('titleCompany')}
                    </Typography>
                </div>
                <Box sx={{ my: 3 }} />
                <Grid container spacing={2} justifyContent={'center'}>
                    {
                        companies?.length > 0
                        && companies.map((item, index) => {
                            return (
                                <Grid key={item?.id} item xs={12} sm={10} md={6} lg={4}>
                                    <EmployeeComponent
                                        item={item}
                                    />
                                </Grid>
                            )
                        })
                    }
                </Grid>
                <Box sx={{ my: 3 }} />
                <Typography variant="h5" fontWeight={600}>
                    {t('titleJob')}
                </Typography>
                <Box sx={{ my: 3 }} />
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
            </Container>
        </div>
    )
}

export default HomeComponent;