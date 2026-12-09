import React from 'react';
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';

const LoadingHeader = () => {

    return (
        <Stack direction={"row"} spacing={1} alignItems={"center"}>
            <Skeleton sx={{ bgcolor: 'grey.700', fontSize: '1rem', display: { md: "block", xs: "none" } }}
                variant="text" animation="wave"
                width={100}
            />
            <Skeleton sx={{ bgcolor: 'grey.700', fontSize: '1rem', display: { md: "block", xs: "none" } }}
                variant="text" animation="wave"
                width={100}
            />
            <Skeleton sx={{ bgcolor: 'grey.700', fontSize: '1rem', display: { md: "block", xs: "none" } }}
                variant="text" animation="wave"
                width={100}
            />
        </Stack>
    );
};

export default LoadingHeader;