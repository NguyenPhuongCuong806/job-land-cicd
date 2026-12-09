'use client'
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import OutlinedInput from "@mui/material/OutlinedInput";
import InputLabel from '@mui/material/InputLabel';
import { styled, alpha } from '@mui/material/styles';
import InputAdornment from "@mui/material/InputAdornment";
import FormControl from "@mui/material/FormControl";
import FormHelperText from "@mui/material/FormHelperText";
import IconButton from "@mui/material/IconButton";
import VisibilityIcon from '@mui/icons-material/Visibility';
import { useState } from "react";
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import { Link } from "@/navigation";
import Paper from "@mui/material/Paper";
import { validateEmail } from "@/utils/util";
import { sendRequest } from "@/utils/api";
import { useToast } from "@/utils/toast";
import ModalRegister from "./modal.register";
import LoadingButton from '@mui/lab/LoadingButton';
import LoadingRegister from "@/components/loading/loading.register";
import { useLocale, useTranslations } from "next-intl";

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
            borderColor: '#f60d00'
        }
    }
]);

const ButtonLogin = styled(Button)(({ theme }) => [
    {
        borderRadius: "4px",
        borderColor: "#ed1b2f",
        backgroundColor: "#fff",
        '&:hover': {
            color: "#ed1b2f",
            borderColor: "#ed1b2f",
            backgroundColor: "#fff5f5",
        }
    }
]);

interface IData {
    email: string;
    name: string;
    password: string
}

interface IValid {
    email: boolean;
    name: boolean;
    password: boolean
}

const RegisterComponent = () => {

    const t = useTranslations('register');
    const locale = useLocale();

    const defaultData: IData = {
        email: "",
        name: "",
        password: ""
    }

    const defaultValid: IValid = {
        email: true,
        name: true,
        password: true
    }

    const [userData, setuserData] = useState<IData>(defaultData);
    const [showPassword, setShowPassword] = useState<boolean>(false);
    const [userValid, setuserValid] = useState<IValid>(defaultValid);

    const [open, setOpen] = useState(false);

    const [openLoading, setOpenLoading] = useState(false);

    const handleCloseLoading = () => {
        setOpenLoading(false);
    };
    const handleOpenLoading = () => {
        setOpenLoading(true);
    };

    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);

    const toast = useToast();

    const validData = () => {
        setuserValid(defaultValid)
        if (!userData.name) {
            setuserValid({ ...userValid, name: false })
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
        if (!userData.password) {
            setuserValid({ ...userValid, password: false })
            return false;
        }
        return true;
    }

    const handleChangeInput = (value: any, id: string) => {
        setuserData((prev) => ({
            ...prev,
            [id]: value
        }));

        if (id === "name" && value) {
            setuserValid((prev) => ({ ...prev, name: true }));
        }
        if (id === "email" && value && validateEmail(value)) {
            setuserValid((prev) => ({ ...prev, email: true }));
        }
        if (id === "password" && value) {
            setuserValid((prev) => ({ ...prev, password: true }));
        }
    }

    const handleRegister = async () => {
        let check = validData();
        if (check) {
            handleOpenLoading();
            const res = await sendRequest<IBackendRes<IUser>>({
                url: `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/auth/register`,
                method: "POST",
                body: {
                    type: "CREDENTIAL",
                    email: userData.email,
                    password: userData.password,
                    name: userData.name
                }
            })
            if (+res?.statusCode === 200) {
                handleCloseLoading();
                handleOpen();
            }
            else {
                toast.error(res?.message)
                handleCloseLoading();
            }
        }
    }

    return (
        <div>
            <Grid container spacing={2} justifyContent={{ md: "center" }}>
                <Grid item xs={12} md={5}>
                    <Paper sx={{ p: 3 }} variant="outlined">
                        <Box sx={{ textAlign: "center" }}>
                            <Typography variant="body2" fontSize={26} fontWeight={700}>
                                {t('title')}
                            </Typography>
                        </Box>
                        <Box sx={{ my: 2 }} />
                        <InputLabel >
                            {t('name')}
                        </InputLabel>
                        <FormControl error variant="standard" fullWidth>
                            <Box sx={{ my: 1 }} />
                            <Input
                                id="component-error"
                                placeholder={`${t('name')}`}
                                fullWidth
                                value={userData.name}
                                onChange={(e) => handleChangeInput(e.target.value, "name")}
                            />
                            {
                                !userValid.name
                                &&
                                <FormHelperText id="component-error-text">
                                    {t('errorPassword')}
                                </FormHelperText>
                            }
                        </FormControl>
                        <Box sx={{ my: 3 }} />
                        <InputLabel >Email</InputLabel>
                        <FormControl error variant="standard" fullWidth>
                            <Box sx={{ my: 1 }} />
                            <Input
                                id="component-error"
                                placeholder="Email"
                                fullWidth
                                value={userData.email}
                                onChange={(e) => handleChangeInput(e.target.value, "email")}
                            />
                            {
                                !userValid.email
                                &&
                                <FormHelperText id="component-error-text">
                                    {t('errorEmail')}
                                </FormHelperText>
                            }
                        </FormControl>
                        <Box sx={{ my: 3 }} />
                        <InputLabel>Password</InputLabel>
                        <FormControl error variant="standard" fullWidth>
                            <Box sx={{ my: 1 }} />
                            <Input
                                type={showPassword ? "text" : "password"}
                                placeholder="Password"
                                fullWidth
                                endAdornment={
                                    <InputAdornment position="end">
                                        {
                                            showPassword === false
                                                ?
                                                <IconButton onClick={() => { setShowPassword(true) }}>
                                                    <VisibilityOffIcon />
                                                </IconButton>
                                                :
                                                <IconButton onClick={() => { setShowPassword(false) }}>
                                                    <VisibilityIcon />
                                                </IconButton>
                                        }
                                    </InputAdornment>
                                }
                                value={userData.password}
                                onChange={(e) => handleChangeInput(e.target.value, "password")}
                            />
                            {
                                !userValid.password
                                &&
                                <FormHelperText id="component-error-text">
                                    {t('errorPassword')}
                                </FormHelperText>
                            }
                        </FormControl>
                        <Box sx={{ my: 3 }} />
                        <ButtonLogin fullWidth
                            sx={{
                                borderColor: "#ed1b2f ",
                                backgroundColor: "#ed1b2f ",
                                '&:hover': {
                                    color: "#fff ",
                                    borderColor: "#ed1b2f ",
                                    backgroundColor: "#ed1b2f ",
                                }
                            }}
                            onClick={() => handleRegister()}
                        >
                            <Typography variant="body2" color={"#fff"} fontSize={16} fontWeight={600}>
                                {t('registerEmail')}
                            </Typography>
                        </ButtonLogin>
                        <Box />
                        <Box sx={{ my: 2, textAlign: "center" }} >
                            <Typography color={"#121212"} variant="body1" fontSize={16} fontWeight={600}>
                                {t('accountAlReady')} &nbsp;
                                <Link
                                    style={{
                                        textDecoration: "none",
                                        color: "#0e2eed",
                                        fontSize: "16px",
                                        fontWeight: "400"
                                    }}
                                    href={`${locale === 'vi' ? '/dang-nhap' : '/login'}`}>
                                    {t('login')}
                                </Link>
                            </Typography>
                        </Box>
                    </Paper>
                </Grid>
            </Grid>
            <ModalRegister
                open={open}
                handleClose={handleClose}
                email={userData?.email}
            />
            <LoadingRegister
                open={openLoading}
                handleClose={handleCloseLoading}
            />
        </div>
    )
}

export default RegisterComponent;