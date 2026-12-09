import Box from '@mui/material/Box';
import InfoReview from './inforeview';
import ListReview from './reviews';

interface IProps {
    totalPage: number | null,
    page: number | null,
    reviews: IReview[],
    rateAll: IReview[]
}

const ReviewComponent = (props: IProps) => {

    const { page, reviews, totalPage, rateAll } = props;

    return (
        <div>
            <InfoReview
                reviews={rateAll}
            />
            <Box sx={{ my: 2 }} />
            <ListReview
                reviews={reviews}
                page={page}
                totalPage={totalPage}
            />
        </div>
    )
}

export default ReviewComponent;