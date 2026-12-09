'use client'
import { styled } from '@mui/material/styles';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Rating from '@mui/material/Rating';
import StarIcon from '@mui/icons-material/Star';
import Stack from '@mui/material/Stack';
import Pagination from '@mui/material/Pagination';
import { useRouter } from "next-nprogress-bar";
import { useLocale, useTranslations } from 'next-intl';

import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
dayjs.extend(relativeTime);
import 'dayjs/locale/vi';

const Item = styled(Paper)(({ theme }) => ({
    ...theme.typography.body2,
    padding: theme.spacing(1),
    color: theme.palette.text.secondary,
    borderRadius: "4px"
}));

interface IProps {
    totalPage: number | null,
    page: number | null,
    reviews: IReview[]
}

const ListReview = (props: IProps) => {

    const { page, reviews, totalPage } = props;
    const router = useRouter();
    const t = useTranslations('reviews');
    const locale = useLocale();

    const handleChange = (event: React.ChangeEvent<unknown>, value: number) => {
        router.push(`/${locale === 'vi' ? 'danh-sach-danh-gia' : 'reviews'}?page=${value}`)
    };


    return (
        <div>
            <Item>
                <Typography variant='h5' fontWeight={700} color={"#121212"} sx={{
                    paddingBottom: 1,
                    borderBottom: "1px dashed #dedede"
                }}>
                    {reviews?.length}  {t('titleReview')}
                </Typography>
                <Box sx={{ my: 2 }} />
                {
                    reviews?.length > 0 &&
                    reviews.map((item, index) => {
                        return (
                            <Box key={`review-key-${index}`}>
                                <Typography variant='body1' fontSize={14} fontWeight={400} color={"#a6a6a6"}>
                                    {dayjs(item?.updatedAt).locale(locale).format(`[${t('month')}] M [${t('year')}] YYYY`)}
                                </Typography>
                                <Box sx={{ my: 1 }} />
                                <Typography variant='body1' fontSize={18} fontWeight={700} color={"#121212"}>
                                    {item?.title}
                                </Typography>
                                <Box sx={{ my: 1 }} />
                                <Stack spacing={1} direction={"row"} alignItems={"center"}>
                                    <Rating name="half-rating"
                                        defaultValue={item?.rate}
                                        precision={1}
                                        size="small"
                                        emptyIcon={<StarIcon style={{ opacity: 1, color: "#dedede" }} fontSize="inherit" />}
                                        readOnly
                                    />
                                    <Typography variant="body2" fontSize={"16px"} fontWeight={600}>
                                        {item?.rate}
                                    </Typography>
                                </Stack>
                                <Box sx={{ my: 1 }} />
                                <Typography fontSize={16} fontWeight={600} lineHeight={1.5}>
                                    Điều tôi thích:
                                </Typography>
                                <Typography>
                                    {item?.favorite}
                                </Typography>
                                <Typography fontSize={16} fontWeight={600} lineHeight={1.5}>
                                    Đề nghị cải thiện:
                                </Typography>
                                <Typography>
                                    {item?.improve}
                                </Typography>
                                <Box sx={{ my: 2 }} />
                                <Box sx={{ borderBottom: "1px dashed #dedede" }} />
                            </Box>
                        )
                    })
                }
                <Box sx={{ my: 2 }} />
                <Box sx={{ display: "flex", justifyContent: "center" }}>
                    <Pagination
                        count={totalPage as number}
                        variant="outlined" shape="rounded"
                        page={page as number}
                        onChange={handleChange}
                    />
                </Box>
            </Item>
        </div>
    )
}

export default ListReview;