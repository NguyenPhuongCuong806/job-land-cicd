'use client'
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import EmployeeComponent from "../home/employees";
import Pagination from '@mui/material/Pagination';
import { useRouter } from "next-nprogress-bar";
import { useLocale, useTranslations } from "next-intl";

interface IProps {
    companies: ICompany[];
    page: number | null;
    totalPage: number | null;
}

const CompaniesComponent = (props: IProps) => {

    const { companies, page, totalPage } = props;
    const router = useRouter();
    const t = useTranslations('companies');
    const locale = useLocale();

    const handleChange = (event: React.ChangeEvent<unknown>, value: number) => {
        router.push(`/${locale}/${locale === 'vi' ? 'danh-sach-cong-ty' : 'companies'}?page=${value}`)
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

export default CompaniesComponent;