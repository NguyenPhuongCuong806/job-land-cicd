'use client'
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import { styled } from "@mui/material";
import Typography from "@mui/material/Typography";
import Image from "next/image";
import '@/styles/employees.css';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import { Link } from "@/navigation";
import { useLocale, useTranslations } from "next-intl";
import { convertSlugUrl } from "@/utils/util";

const Item = styled(Paper)(({ theme }) => ({
    ...theme.typography.body2,
    textAlign: 'center',
    color: theme.palette.text.secondary,
    position: "relative",
    aspectRatio: '16/17',
    overflow: "hidden",
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
}));

const StyledChip = styled(Chip)(({ theme }) => [
    {
        fontWeight: 700,
        '&.MuiChip-outlined': {
            color: "rgb(222, 222, 222)",
        },
        '&.MuiChip-filled': {
            borderColor: "none",
            backgroundColor: "#f7f7f7",
            color: "#414042",

        },
        '&:hover': {
            cursor: "pointer"
        },
    },
    theme.applyDarkStyles({
        '&.MuiChip-filled': {
            borderColor: (theme.vars || theme).palette.primary[500],
            backgroundColor: (theme.vars || theme).palette.primary[800],
            color: (theme.vars || theme).palette.primary[100],
        },
    }),
]);

interface IProps {
    item: ICompany
}

const EmployeeComponent = (props: IProps) => {

    const locale = useLocale();
    const { item } = props;
    const params = convertSlugUrl(item?.name);
    const t = useTranslations('HomePage');

    return (
        <div>
            <Link href={`/${locale === 'vi' ? 'cong-ty' : 'company'}/${params}-${item?.id}`} locale={locale} style={{
                textDecoration: 'none'
            }} >
                <Item elevation={10} variant="outlined">
                    <div style={{ height: "45%", position: "relative", width: "100%", zIndex: 1, top: 0, left: 0 }}>
                        <div style={{ position: "relative", width: "100%", height: "100%" }}>
                            <Image
                                loading='lazy'
                                src='/assets/bg-top-emp.png'
                                layout="fill"
                                alt="Background Image"
                            />
                        </div>
                    </div>
                    <div style={{
                        width: "160px", height: "160px", textAlign: "center",
                        position: "absolute", zIndex: 2, top: "32px", left: "50%", transform: "translateX(-50%)",
                        boxShadow: "0px 4px 24px rgba(0, 0, 0, .12)",
                        borderRadius: "8px",
                        backgroundColor: "rgba(255, 255, 255, 1)",
                    }}>
                        <Image
                            loading='lazy'
                            src={`${process.env.NEXT_PUBLIC_BACKEND_URL}/storage/company/${item?.logo}`}
                            layout="fill"
                            objectFit="contain"
                            alt="Profile Image"
                        />
                    </div>
                    <div style={{
                        height: "40%", width: "100%", position: "relative", zIndex: 1,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        flexDirection: 'column'
                    }}>
                        <Box sx={{ my: 1 }} />
                        <Typography variant="h6" fontWeight={700}>
                            {item?.name}
                        </Typography>
                        <Box sx={{ my: 1 }} />
                        <div className="list-skill" style={{ display: 'flex', flexWrap: 'wrap', gap: 3, justifyContent: 'center', alignItems: 'center' }}>
                            {
                                item?.skills?.length > 0
                                && item?.skills?.map((item, index) => {
                                    return (
                                        <StyledChip
                                            size="medium"
                                            label={item?.name}
                                            key={item?.id}
                                        />
                                    )
                                })
                            }
                        </div>
                    </div>
                    <div style={{ height: "15%", display: 'flex', alignItems: 'center', backgroundColor: "#f7f7f7", width: "100%", position: "relative", zIndex: 1 }}>
                        <Grid container justifyContent={'space-between'} alignItems={"center"}>
                            <Grid item xs={12} md={6} alignItems={'center'} justifyContent={'center'}>
                                <Typography variant="subtitle2">
                                    {item?.address.split(",")[item?.address.split(",").length - 1]}
                                </Typography>
                            </Grid>
                            <Grid item xs={12} md={6} justifyContent={'center'}>
                                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                                    <Typography variant="subtitle2">
                                        {`${item?.jobs?.filter(items => items.action === "UPDATE"
                                            || items.action === "DELETE"
                                            || items.action === null
                                            && items.active === true).length.toString()} ${t('company.job')}`}
                                    </Typography>
                                    <ChevronRightIcon />
                                </div>
                            </Grid>
                        </Grid>
                    </div>
                </Item>
            </Link>
        </div>
    )
}

export default EmployeeComponent;
