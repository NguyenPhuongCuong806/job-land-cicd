'use client'
import { styled } from '@mui/material/styles';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Rating from '@mui/material/Rating';
import StarIcon from '@mui/icons-material/Star';
import Stack from '@mui/material/Stack';
import LinearProgress, { LinearProgressProps } from '@mui/material/LinearProgress';
import Grid from '@mui/material/Grid';
import { useTranslations } from 'next-intl';

const Item = styled(Paper)(({ theme }) => ({
    ...theme.typography.body2,
    padding: theme.spacing(1),
    color: theme.palette.text.secondary,
    borderRadius: "4px"
}));

function LinearProgressWithLabel(props: LinearProgressProps & { value: number }) {
    return (
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Box sx={{ width: '100%', mr: 1 }}>
                <LinearProgress sx={{
                    borderRadius: 5,
                    height: 6,
                    '& .MuiLinearProgress-bar': {
                        backgroundColor: '#faaf00',
                    },
                    backgroundColor: '#f0f0f0',
                }} variant="determinate" {...props} />
            </Box>
            <Box sx={{ minWidth: 35 }}>
                <Typography
                    variant="body2"
                    sx={{ color: 'text.secondary' }}
                >{`${Math.round(props.value)}%`}</Typography>
            </Box>
        </Box>
    );
}

interface IProps {
    reviews: IReview[]
}

const InfoReview = (props: IProps) => {

    const { reviews } = props;
    const sumRate = reviews?.reduce((total, item) => total + item.rate, 0);
    const avg = (sumRate / reviews?.length) || 0;
    const t = useTranslations('reviews');

    return (
        <div>
            <Item>
                <Typography variant='h5' fontWeight={700} color={"#121212"} sx={{
                    paddingBottom: 1,
                    borderBottom: "1px dashed #dedede"
                }}>
                    {t('titleGeneral')}
                </Typography>
                <Box sx={{ my: 3 }} />
                <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
                    <Grid container spacing={1} alignItems={"center"}>
                        <Grid item xs={6} alignItems={"center"}>
                            <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", flexDirection: "column" }}>
                                <Typography variant="body2" color={"#121212"} fontSize={"36px"} fontWeight={700}>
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
                                    <Typography variant="body2" fontSize={"16px"} fontWeight={400}>
                                        {reviews?.length} {t('titleReview')}
                                    </Typography>
                                </Stack>
                            </Box>
                        </Grid>
                        <Grid item xs={6} alignItems={"center"}>
                            <Grid container spacing={2}>
                                <Grid container spacing={1}>
                                    <Grid item xs={2} sm={1} display={"flex"} alignItems={"center"}>
                                        5
                                        <StarIcon style={{ opacity: 1, color: "#faaf00" }} fontSize="inherit" />
                                    </Grid>
                                    <Grid item xs={10} sm={11}>
                                        <LinearProgressWithLabel value={
                                            (reviews?.filter((item) => item.rate === 5).length / reviews?.length || 0) * 100
                                        } />
                                    </Grid>
                                </Grid>
                                <Grid container spacing={1}>
                                    <Grid item xs={2} sm={1} display={"flex"} alignItems={"center"}>
                                        4
                                        <StarIcon style={{ opacity: 1, color: "#faaf00" }} fontSize="inherit" />
                                    </Grid>
                                    <Grid item xs={10} sm={11}>
                                        <LinearProgressWithLabel value={
                                            (reviews?.filter((item) => item.rate === 4).length / reviews?.length || 0) * 100
                                        } />
                                    </Grid>
                                </Grid>
                                <Grid container spacing={1}>
                                    <Grid item xs={2} sm={1} display={"flex"} alignItems={"center"}>
                                        3
                                        <StarIcon style={{ opacity: 1, color: "#faaf00" }} fontSize="inherit" />
                                    </Grid>
                                    <Grid item xs={10} sm={11}>
                                        <LinearProgressWithLabel value={
                                            (reviews?.filter((item) => item.rate === 3).length / reviews?.length || 0) * 100
                                        } />
                                    </Grid>
                                </Grid>
                                <Grid container spacing={1}>
                                    <Grid item xs={2} sm={1} display={"flex"} alignItems={"center"}>
                                        2
                                        <StarIcon style={{ opacity: 1, color: "#faaf00" }} fontSize="inherit" />
                                    </Grid>
                                    <Grid item xs={10} sm={11}>
                                        <LinearProgressWithLabel value={
                                            (reviews?.filter((item) => item.rate === 2).length / reviews?.length || 0) * 100
                                        } />
                                    </Grid>
                                </Grid>
                                <Grid container spacing={1}>
                                    <Grid item xs={2} sm={1} display={"flex"} alignItems={"center"}>
                                        1
                                        <StarIcon style={{ opacity: 1, color: "#faaf00" }} fontSize="inherit" />
                                    </Grid>
                                    <Grid item xs={10} sm={11}>
                                        <LinearProgressWithLabel value={
                                            (reviews?.filter((item) => item.rate === 1).length / reviews?.length || 0) * 100
                                        } />
                                    </Grid>
                                </Grid>
                            </Grid>
                        </Grid>
                    </Grid>
                </Box>
                <Box sx={{ my: 1 }} />
            </Item>
        </div>
    )
}

export default InfoReview;