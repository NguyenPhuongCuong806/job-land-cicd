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

interface IProps {
    title: string;
}

const NotFoundJob = (props: IProps) => {

    const { title } = props;

    return (
        <Item square={false} elevation={0}>
            <Image
                loading='lazy'
                src='/assets/job/emptyjob.png'
                height={153}
                width={153}
                alt="Picture of the author"
            />
            <Box sx={{ my: 1 }} />
            <Typography color={"#a6a6a6"} fontSize={16} fontWeight={400}>
                {title}
            </Typography>
        </Item>
    )
}

export default NotFoundJob;