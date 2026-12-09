'use client'
import Container from '@mui/material/Container';
import Modal from '@mui/material/Modal';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import CancelIcon from '@mui/icons-material/Cancel';
import Divider from '@mui/material/Divider';
import { IconButton } from '@mui/material';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Grid';
import InputLabel from '@mui/material/InputLabel';
import OutlinedInput from "@mui/material/OutlinedInput";
import { styled } from '@mui/material/styles';
import FormHelperText from "@mui/material/FormHelperText";
import { validateEmail } from "@/utils/util";
import { useToast } from "@/utils/toast";
import { useTranslations } from "next-intl";
import { useState } from "react";
import Select, { SelectChangeEvent } from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import Button from "@mui/material/Button";
import ActionAvatar from './action.avatar';
import { sendRequest } from '@/utils/api';
import { useRouter } from '@/navigation';

const style = {
    position: 'absolute' as 'absolute',
    top: '50%',
    left: "50%",
    transform: 'translate(-50%, -50%)',
    width: { xs: "100%", sm: "80%", md: "70%" },
    bgcolor: 'background.paper',
    boxShadow: 24,
    p: 4,
    borderRadius: 1,
    maxHeight: '100vh',
    overflow: 'auto',
};

const ButtonMUI = styled(Button)(({ theme }) => [
    {
        minHeight: 40,
        borderRadius: '4px',
        backgroundColor: '#ed1b2f',
        color: "#fff",
        display: 'flex',
        '&:hover': {
            backgroundColor: '#ed1b2f',
        },
    },
]);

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
        borderColor: '#0ab305',
        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderColor: '#0ab305',
        },
        '.MuiOutlinedInput-notchedOutline': {
            borderColor: '#0ab305',
        },
        '&:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: '#0ab305',
        }
    }
]);

const VisuallyHiddenInput = styled('input')({
    clip: 'rect(0 0 0 0)',
    clipPath: 'inset(50%)',
    height: 1,
    overflow: 'hidden',
    position: 'absolute',
    bottom: 0,
    left: 0,
    whiteSpace: 'nowrap',
    width: 1,
});

interface IData {
    username: string;
    email: string;
    address: string;
    gender: string;
    age: number;
    avatar: string
}

interface IValid {
    username: boolean;
    email: boolean;
    address: boolean;
    gender: boolean;
    age: boolean;
}

interface IProps {
    open: boolean;
    handleClose: () => void
    user: IUser | null
}

const ManagerInfo = (props: IProps) => {

    const { open, handleClose, user } = props;

    const t = useTranslations('profile');
    const l = useTranslations('employees.error');
    const [select, setSelect] = useState<string>(user?.gender as string);
    const [avatar, setAvatar] = useState<string>(user?.avatar as string)
    const router = useRouter();

    const defaultData: IData = {
        username: user?.name || '',
        email: user?.email || '',
        address: user?.address || '',
        gender: user?.gender || '',
        age: user?.age || 18,
        avatar: user?.avatar || ''
    }

    const defaultValid: IValid = {
        username: true,
        email: true,
        address: true,
        gender: true,
        age: true
    }

    const [userData, setuserData] = useState<IData>(defaultData);
    const [userValid, setuserValid] = useState<IValid>(defaultValid);
    const toast = useToast();

    const handleChange = (event: SelectChangeEvent) => {
        setSelect(event.target.value as string);
    };

    const validData = () => {
        setuserValid(defaultValid)
        if (!userData.username) {
            setuserValid({ ...userValid, username: false })
            return false;
        }
        if (!userData.address) {
            setuserValid({ ...userValid, address: false })
            return false;
        }
        if (!userData.email) {
            setuserValid({ ...userValid, email: false })
            return false;
        }
        if (!validateEmail(userData.email)) {
            setuserValid({ ...userValid, email: false })
            return false;
        }
        if (!userData.age) {
            setuserValid({ ...userValid, age: false })
            return false;
        }

        return true;
    }

    const handleChangeInput = (value: any, id: string) => {
        setuserData((prev) => ({
            ...prev,
            [id]: value
        }));

        if (id === "username" && value) {
            setuserValid((prev) => ({ ...prev, username: true }));
        }
        if (id === "age" && value) {
            setuserValid((prev) => ({ ...prev, age: true }));
        }
        if (id === "email" && value) {
            setuserValid((prev) => ({ ...prev, email: true }));
        }
        if (id === "address" && value) {
            setuserValid((prev) => ({ ...prev, address: true }));
        }
    }

    const handleCloseOpen = () => {
        handleClose()
        setuserData(defaultData)
        setAvatar(user?.avatar as string)
    }

    const handleSaveChange = async () => {
        let check = validData()
        if (check) {
            const res = await sendRequest<IBackendRes<IUser>>({
                url: `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/update-profile`,
                method: "PUT",
                body: {
                    username: userData.username,
                    email: userData.email,
                    age: userData.age,
                    avatar: avatar,
                    address: userData.address,
                    gender: select
                }
            })

            if (+res?.statusCode === 200) {
                toast.success("Cập nhật thông tin thành công")
                setuserData(defaultData);
                router.refresh();
            }
            else {
                toast.error(res?.message)
                router.refresh();
            }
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
                    <Box sx={{
                        display: "flex", alignItems: "center", justifyContent: "space-between",
                        position: "sticky", top: 0, zIndex: 100
                    }}>
                        <Typography variant='body1' fontSize={18} fontWeight={600}>
                            {t('titleInfo')}
                        </Typography>
                        <IconButton onClick={() => {
                            handleCloseOpen()
                        }
                        }>
                            <CancelIcon />
                        </IconButton>
                    </Box>
                    <Box sx={{ my: 1 }} />
                    <Divider />
                    <Box sx={{ my: 1 }} />
                    <Box sx={{
                        overflowY: 'auto',
                        maxHeight: { xs: "400px", md: "600px" },
                        paddingBottom: '10px',
                    }}>
                        <Stack direction={"row"} spacing={{ xs: 0, sm: 5 }} width={"100%"}>
                            <Box sx={{ display: { sm: "block", xs: "none" } }}>

                                <ActionAvatar
                                    user={user}
                                    avatar={avatar}
                                    setAvatar={setAvatar}
                                />
                            </Box>
                            <Box sx={{ width: "100%", alignItems: { xs: "center", sm: "normal" }, display: "flex", flexDirection: "column" }}>
                                <Box sx={{ display: { sm: "none", xs: "block" } }}>
                                    <ActionAvatar
                                        user={user}
                                        avatar={avatar}
                                        setAvatar={setAvatar}
                                    />
                                </Box>
                                <Box sx={{ my: 2 }} />
                                <Grid container spacing={3}>
                                    <Grid item xs={12}>
                                        <InputLabel>{t('name')}</InputLabel>
                                        <Box sx={{ my: 1 }} />
                                        <Input
                                            id="component-error"
                                            placeholder={`${t('name')}`}
                                            fullWidth
                                            value={userData.username || ''}
                                            onChange={(e) => handleChangeInput(e.target.value, "username")}
                                        />
                                        {
                                            !userValid.username
                                            &&
                                            <FormHelperText sx={{ color: "#f60d00" }} id="component-error-text">
                                                {l('name')}
                                            </FormHelperText>
                                        }
                                    </Grid>
                                    <Grid item xs={12}>
                                        <InputLabel>Email</InputLabel>
                                        <Box sx={{ my: 1 }} />
                                        <Input
                                            id="component-error"
                                            placeholder={`Email`}
                                            fullWidth
                                            disabled
                                            value={userData.email || ''}
                                            onChange={(e) => handleChangeInput(e.target.value, "email")}
                                        />
                                        {
                                            !userValid.email
                                            &&
                                            <FormHelperText sx={{ color: "#f60d00" }} id="component-error-text">
                                                {l('role')}
                                            </FormHelperText>
                                        }
                                    </Grid>
                                    <Grid item xs={12}>
                                        <InputLabel>{t('age')}</InputLabel>
                                        <Box sx={{ my: 1 }} />
                                        <Input
                                            id="component-error"
                                            placeholder={`${t('age')}`}
                                            fullWidth
                                            value={userData?.age || 18}
                                            onChange={(e) => handleChangeInput(e.target.value, "age")}
                                        />
                                        {
                                            !userValid.age
                                            &&
                                            <FormHelperText sx={{ color: "#f60d00" }} id="component-error-text">
                                                {l('phoneNumber')}
                                            </FormHelperText>
                                        }
                                    </Grid>
                                    <Grid item xs={12}>
                                        <InputLabel>{t('gender')}</InputLabel>
                                        <Box sx={{ my: 1 }} />
                                        <Select
                                            sx={{
                                                backgroundColor: "#fff",
                                                '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                                    borderColor: '#0ab305',
                                                },
                                                width: '100%',
                                                borderRadius: '4px',

                                            }}
                                            value={select || 'MALE'}
                                            onChange={handleChange}
                                            input={
                                                <Input
                                                    id="component-error"
                                                    fullWidth
                                                />
                                            }
                                        >
                                            <MenuItem sx={{ width: "100%" }} value="MALE">
                                                {t('select.male')}
                                            </MenuItem>
                                            <MenuItem sx={{ width: "100%" }} value="FEMALE">
                                                {t('select.female')}
                                            </MenuItem>
                                            <MenuItem sx={{ width: "100%" }} value="OTHER">
                                                {t('select.other')}
                                            </MenuItem>
                                        </Select>
                                    </Grid>
                                    <Grid item xs={12}>
                                        <InputLabel>{t('address')}</InputLabel>
                                        <Box sx={{ my: 1 }} />
                                        <Input
                                            id="component-error"
                                            placeholder={`${t('address')}`}
                                            fullWidth
                                            value={userData?.address || ''}
                                            onChange={(e) => handleChangeInput(e.target.value, "address")}
                                        />
                                        {
                                            !userValid.address
                                            &&
                                            <FormHelperText sx={{ color: "#f60d00" }} id="component-error-text">
                                                {l('phoneNumber')}
                                            </FormHelperText>
                                        }
                                    </Grid>

                                </Grid>
                            </Box>
                        </Stack>
                    </Box>
                    <Box sx={{ my: 3 }} />
                    <Divider />
                    <Box sx={{ my: 3 }} />
                    <Box sx={{
                        display: "flex", width: "100%", textAlign: "right", justifyContent: "flex-end",
                        position: "sticky",
                        bottom: 0,
                    }}>
                        <ButtonMUI disableElevation disableFocusRipple
                            sx={{
                                backgroundColor: "#fff", color: "#414042",
                                '&:hover': {
                                    backgroundColor: '#fff',
                                }
                            }}
                            onClick={() => {
                                handleCloseOpen()
                            }}
                        >
                            {t('cancel')}
                        </ButtonMUI>
                        <Box sx={{ mx: 1 }} />
                        <ButtonMUI
                            onClick={() => handleSaveChange()}
                        >
                            {t('save')}
                        </ButtonMUI>
                    </Box>
                </Box>
            </Modal >
        </Container >
    )
}

export default ManagerInfo;