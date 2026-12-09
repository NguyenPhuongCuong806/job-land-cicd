
import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import Container from '@mui/material/Container';
import Divider from '@mui/material/Divider';
import { styled, alpha } from '@mui/material/styles';
import OutlinedInput from "@mui/material/OutlinedInput";
import { IconButton } from '@mui/material';
import CancelIcon from '@mui/icons-material/Cancel';
import { useToast } from '@/utils/toast';
import StepLogin from './step';

const style = {
    position: 'absolute' as 'absolute',
    top: '50%',
    left: "50%",
    transform: 'translate(-50%, -50%)',
    width: { xs: "100%", sm: "80%", md: "50%" },
    bgcolor: 'background.paper',
    boxShadow: 24,
    p: 4,
    borderRadius: 1
};

const Input = styled(OutlinedInput)(({ theme }) => [
    {
        flex: 1,
        backgroundColor: "#fff",
        height: "46.7px",
        borderRadius: "4px",
        fontSize: "14px",
        color: "#121212",
        lineHeight: 1.5,
        fontWeight: 400,
        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderColor: '#f60d00',
        },
        '.MuiOutlinedInput-notchedOutline': {
            borderColor: '#f60d00',
        },
        '&:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: '#f60d00',
        }
    }
]);

interface IProps {
    open: boolean;
    handleClose: () => void;
    email: string
}

const ModalLogin = (props: IProps) => {

    const { open, handleClose, email } = props;
    const [verify, setVerify] = useState<string>("");

    const toast = useToast();

    return (
        <Container>
            <Modal
                open={open}
                aria-labelledby="modal-modal-title"
                aria-describedby="modal-modal-description"
                disableAutoFocus
            >
                <Box sx={style}>
                    <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                        <Typography variant='body1' fontSize={18} fontWeight={600}>
                            Xác thực tài khoản
                        </Typography>
                        <IconButton onClick={handleClose}>
                            <CancelIcon />
                        </IconButton>
                    </Box>
                    <Box sx={{ my: 1 }} />
                    <Divider />
                    <Box sx={{ my: 1 }} />
                    <StepLogin
                        email={email}
                    />
                </Box>
            </Modal>
        </Container>
    );
};

export default ModalLogin;