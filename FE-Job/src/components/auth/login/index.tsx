'use client'
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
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
import { signIn } from "next-auth/react";
import _ from 'lodash';
import { validateEmail } from "@/utils/util";
import { useToast } from "@/utils/toast";
import ModalLogin from "./modal.login";
import { useRouter } from "next-nprogress-bar";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";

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
            boxShadow: "0 0 0 .25rem rgba(246,13,0,.25)"
        },
        '.MuiOutlinedInput-notchedOutline': {
            borderColor: '#f60d00',
        },
        '&:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: '#f60d00',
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
    password: string
}

interface IValid {
    email: boolean;
    password: boolean
}

interface IProps {
    error: string | null;
}

const LoginComponent = (props: IProps) => {

    const t = useTranslations('login');
    const locale = useLocale();

    const defaultData: IData = {
        email: "",
        password: ""
    }

    const defaultValid: IValid = {
        email: true,
        password: true
    }

    const [userData, setuserData] = useState<IData>(defaultData);
    const [showPassword, setShowPassword] = useState<boolean>(false);
    const [userValid, setuserValid] = useState<IValid>(defaultValid);

    const [open, setOpen] = useState(false);
    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);

    const toast = useToast();
    const router = useRouter();
    const searchParams = useSearchParams()
    const error = searchParams.get('error');

    const validData = () => {
        setuserValid(defaultValid)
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

        if (id === "email" && value) {
            setuserValid((prev) => ({ ...prev, email: true }));
        }
        if (id === "password" && value) {
            setuserValid((prev) => ({ ...prev, password: true }));
        }
    }

    const handleLogin = async () => {
        let check = validData();
        if (check) {
            const res = await signIn("credentials", {
                username: userData.email,
                password: userData.password,
                redirect: false
            })
            if (res?.status === 200) {
                router.push("/")
            }
            else if (res?.error === "InvalidEmailPasswordError") {
                handleOpen()
            }
            else {
                toast.error(res?.error as string)
            }

        }
    }

    return (
        <>
            <Grid container spacing={2} justifyContent={{ md: "center" }}>
                <Grid item xs={12} md={5}>
                    <Paper sx={{ p: 3 }} variant="outlined">
                        {
                            error
                                && error === "Callback"
                                ?
                                <>
                                    <Typography textAlign={"center"} color={"red"} variant="body1" fontSize={18}>
                                        {t('error')}
                                    </Typography>
                                    <Box sx={{ my: 1 }} />
                                </>
                                : (error === "OAuthCallback" || error === 'OAuthSignin')
                                    ?
                                    <>
                                        <Typography textAlign={"center"} color={"red"} variant="body1" fontSize={18}>
                                            {t('errorNetWork')}
                                        </Typography>
                                        <Box sx={{ my: 1 }} />
                                    </>
                                    :
                                    <></>

                        }
                        <ButtonLogin variant="outlined" fullWidth
                            onClick={() => { signIn("google") }}
                        >
                            <Image src="/assets/logo-gg.svg" width={30} height={30} alt="Logo GG" />
                            <Box sx={{ mx: 1 }} />
                            <Typography variant="body2" color={"#ed1b2f"} fontSize={16} fontWeight={600}>
                                {t('loginGG')}
                            </Typography>
                        </ButtonLogin>
                        <Box sx={{ my: 2 }} />
                        <Divider>
                            {t('or')}
                        </Divider>
                        <Box sx={{ my: 2 }} />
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
                                value={userData.password}
                                onChange={(e) => handleChangeInput(e.target.value, "password")}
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
                            onClick={() => handleLogin()}
                        >
                            <Typography variant="body2" color={"#fff"} fontSize={16} fontWeight={600}>
                                {t('loginEmail')}
                            </Typography>
                        </ButtonLogin>
                        <Box />
                        <Box sx={{ my: 2, textAlign: "center" }} >
                            <Typography color={"#121212"} variant="body1" fontSize={16} fontWeight={600}>
                                {t('accountNotReady')} &nbsp;
                                <Link
                                    style={{
                                        textDecoration: "none",
                                        color: "#0e2eed",
                                        fontSize: "16px",
                                        fontWeight: "400"
                                    }}
                                    href={`${locale === 'vi' ? '/dang-ky' : '/register'}`}>
                                    {t('register')}
                                </Link>
                            </Typography>
                        </Box>
                    </Paper>
                </Grid>
            </Grid>
            <ModalLogin
                open={open}
                handleClose={handleClose}
                email={userData?.email}
            />
        </>
    )
}

export default LoginComponent;