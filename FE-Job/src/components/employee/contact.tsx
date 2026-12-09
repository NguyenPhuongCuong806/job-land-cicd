import { Box, Typography } from "@mui/material";

interface IProps {
    item: {
        title: string;
        contact: string;
        icon: JSX.Element;
    }
}

const InfoContact = (props: IProps) => {

    const { item } = props;

    return (
        <Box sx={{
            width: "100%",
            background: "rgba(255,255,255,.1)",
            p: 3,
            borderRadius: 1,
            display: "flex",
            alignItems: "center",
            mb: 2
        }} >
            {item?.icon}
            <Box sx={{ mx: 1 }} />
            <Box>
                <Typography color={"#fff"} fontSize={16} fontWeight={400}>
                    {item?.title}
                </Typography>
                <Typography color={"#fff"} fontSize={16} fontWeight={400}>
                    {item?.contact}
                </Typography>
            </Box>
        </Box>
    )
}

export default InfoContact;