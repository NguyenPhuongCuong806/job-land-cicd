'use client'
import { styled } from '@mui/material/styles';
import Paper from '@mui/material/Paper';
import Image from 'next/image';
import { Typography } from '@mui/material';
import Box from '@mui/material/Box';

const Item = styled(Paper)(({ theme }) => ({
    ...theme.typography.body1,
    padding: theme.spacing(1),
    paddingLeft: theme.spacing(2),
    color: theme.palette.text.secondary,
    borderRadius: "4px",
    minHeight: 273,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "column"
}));

const NotFoundSearch = () => {
    return (
        <Item square={false} elevation={0}>
            <Image
                loading='lazy'
                src='/assets/logo/robby-oops.svg'
                height={153}
                width={153}
                alt="Picture of the author"
            />
            <Box sx={{ my: 1 }} />
            <Typography color={"#a6a6a6"} fontSize={16} fontWeight={400}>
                Xin lỗi! Việc làm bạn đang tìm kiếm không tồn tại.
            </Typography>
        </Item>
    )
}

export default NotFoundSearch;