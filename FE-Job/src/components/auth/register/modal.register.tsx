
import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import Container from '@mui/material/Container';
import Divider from '@mui/material/Divider';
import InputLabel from '@mui/material/InputLabel';
import FormControl from "@mui/material/FormControl";
import { styled, alpha } from '@mui/material/styles';
import OutlinedInput from "@mui/material/OutlinedInput";
import FormHelperText from "@mui/material/FormHelperText";
import SendIcon from '@mui/icons-material/Send';
import Stack from '@mui/material/Stack';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { IconButton } from '@mui/material';
import CancelIcon from '@mui/icons-material/Cancel';
import { sendRequest } from '@/utils/api';
import { useToast } from '@/utils/toast';
import LoadingButton from '@mui/lab/LoadingButton';

const style = {
    position: 'absolute' as 'absolute',
    top: '50%',
    left: "50%",
    transform: 'translate(-50%, -50%)',
    width: { xs: "100%", sm: "70%", md: "40%" },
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

const ModalRegister = (props: IProps) => {

    const { open, handleClose, email } = props;
    const [verify, setVerify] = useState<string>("");
    const [loading, setLoading] = React.useState<boolean>(false);
    const handleClick = () => {
        setLoading(true);
    }

    const toast = useToast();

    const handleVerify = async () => {
        if (verify) {
            const res = await sendRequest<IBackendRes<void>>({
                url: `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/auth/verify`,
                method: "POST",
                body: {
                    email: email,
                    codeId: verify,
                }
            })

            if (+res?.statusCode === 200) {
                toast.success(res?.message);
                setVerify("");
                handleClose();
            }
            else {
                toast.error(res?.message)
            }
        }

    }

    const handleRecodeVerify = async () => {
        handleClick()
        const res = await sendRequest<IBackendRes<void>>({
            url: `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/auth/recode-verify`,
            method: "GET",
            queryParams: { email }
        })

        if (+res?.statusCode === 200) {
            setLoading(false);
            toast.success(res?.message);
        }
        else {
            toast.error(res?.message)
        }
    }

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
                            Xác thực đăng ký
                        </Typography>
                        <IconButton onClick={handleClose}>
                            <CancelIcon />
                        </IconButton>
                    </Box>
                    <Box sx={{ my: 1 }} />
                    <Divider />
                    <Box sx={{ my: 1 }} />
                    <InputLabel >Mã xác thực:</InputLabel>
                    <FormControl error variant="standard" fullWidth>
                        <Box sx={{ my: 1 }} />
                        <Input
                            id="component-error"
                            placeholder="Mã xác thực"
                            fullWidth
                            value={verify}
                            onChange={(e) => setVerify(e.target.value)}
                        />
                        {
                            !verify
                            &&
                            <FormHelperText id="component-error-text">Thông tin bắt buộc</FormHelperText>
                        }
                    </FormControl>
                    <Box sx={{ my: 1 }} />
                    <Divider />
                    <Box sx={{ my: 1 }} />
                    <Stack direction="row" spacing={2} justifyContent={"end"}>
                        <LoadingButton
                            variant="outlined"
                            loading={loading}
                            loadingPosition="start"
                            startIcon={<SendIcon />}
                            disableFocusRipple
                            disableElevation
                            size='small'
                            sx={{
                                borderColor: '#f60d00',
                                "&:hover": {
                                    borderColor: '#f60d00',
                                },
                                ml: "auto"
                            }}

                            onClick={() => handleRecodeVerify()}
                        >
                            Gửi lại mã code
                        </LoadingButton>
                        <Button variant="contained" endIcon={<CheckCircleIcon />}
                            disableFocusRipple
                            disableElevation
                            disableRipple
                            disableTouchRipple
                            size='small'
                            sx={{
                                backgroundColor: "#fff5f5",
                            }}
                            onClick={() => handleVerify()}
                        >
                            Xác nhận
                        </Button>
                    </Stack>
                </Box>
            </Modal>
        </Container>
    );
};

export default ModalRegister;