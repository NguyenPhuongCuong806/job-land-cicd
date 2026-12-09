'use client'
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Grid from '@mui/material/Grid';
import { styled } from '@mui/material/styles';
import OutlinedInput from "@mui/material/OutlinedInput";
import { Link } from "@/navigation";
import Button from "@mui/material/Button";
import { useState } from "react";
import FormHelperText from "@mui/material/FormHelperText";
import { validateEmail, validatePhoneNumber } from "@/utils/util";
import { sendRequest } from "@/utils/api";
import { useToast } from "@/utils/toast";
import { useRouter } from "next-nprogress-bar";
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

const ButtonMUI = styled(Button)(({ theme }) => [
    {
        minHeight: 48,
        minWidth: "180px",
        borderRadius: '4px',
        backgroundColor: '#ed1b2f',
        color: "#fff",
        display: 'flex',
        '&:hover': {
            backgroundColor: '#ed1b2f',
        },
    },
]);

interface IData {
    username: string;
    role: string;
    email: string;
    phoneNumber: string;
    companyName: string;
    address: string;
}

interface IValid {
    username: boolean;
    role: boolean;
    email: boolean;
    phoneNumber: boolean;
    companyName: boolean;
    address: boolean;
}

const FormRegisterCompany = () => {

    const t = useTranslations('employees.form');
    const l = useTranslations('employees.error');
    const locale = useLocale();


    const defaultData: IData = {
        username: "",
        role: "",
        email: "",
        phoneNumber: "",
        companyName: "",
        address: "",
    }

    const defaultValid: IValid = {
        username: true,
        role: true,
        email: true,
        phoneNumber: true,
        companyName: true,
        address: true,
    }

    const [userData, setuserData] = useState<IData>(defaultData);
    const [userValid, setuserValid] = useState<IValid>(defaultValid);
    const toast = useToast();
    const router = useRouter();

    const validData = () => {
        setuserValid(defaultValid)
        if (!userData.username) {
            setuserValid({ ...userValid, username: false })
            return false;
        }
        if (!userData.role) {
            setuserValid({ ...userValid, role: false })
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
        if (!userData.phoneNumber) {
            setuserValid({ ...userValid, phoneNumber: false })
            return false;
        }
        if (!validatePhoneNumber(userData.phoneNumber)) {
            setuserValid({ ...userValid, phoneNumber: false })
            return false;
        }
        if (!userData.companyName) {
            setuserValid({ ...userValid, companyName: false })
            return false;
        }
        if (!userData.address) {
            setuserValid({ ...userValid, address: false })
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
        if (id === "role" && value) {
            setuserValid((prev) => ({ ...prev, role: true }));
        }
        if (id === "email" && value) {
            setuserValid((prev) => ({ ...prev, email: true }));
        }
        if (id === "phoneNumber" && value) {
            setuserValid((prev) => ({ ...prev, phoneNumber: true }));
        }
        if (id === "companyName" && value) {
            setuserValid((prev) => ({ ...prev, companyName: true }));
        }
        if (id === "address" && value) {
            setuserValid((prev) => ({ ...prev, address: true }));
        }
    }

    const handleRegisterCompany = async () => {
        let check = validData()
        if (check) {
            const res = await sendRequest<IBackendRes<void>>({
                url: `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/register-company`,
                method: "POST",
                body: userData
            })

            if (+res?.statusCode === 200) {
                router.push(`/${locale}/${locale === 'vi' ? 'nha-tuyen-dung' : 'employees'}/${locale === 'vi' ? 'cam-on' : 'thank-you'}`)
                setuserData(defaultData);
            }
            else {
                toast.error(res?.message)
            }
        }
    }

    return (
        <div>
            <Typography color={"#121212"} fontSize={18} fontWeight={700} lineHeight={1.5}>
                {t('titleCus')}
            </Typography>
            <Box sx={{ my: 2 }} />
            <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                    <Input
                        id="component-error"
                        placeholder={`${t('name')}`}
                        fullWidth
                        value={userData?.username}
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
                <Grid item xs={12} md={6}>
                    <Input
                        id="component-error"
                        placeholder={`${t('role')}`}
                        fullWidth
                        value={userData?.role}
                        onChange={(e) => handleChangeInput(e.target.value, "role")}
                    />
                    {
                        !userValid.role
                        &&
                        <FormHelperText sx={{ color: "#f60d00" }} id="component-error-text">
                            {l('role')}
                        </FormHelperText>
                    }
                </Grid>
                <Grid item xs={12} md={6}>
                    <Input
                        id="component-error"
                        placeholder={`${t('email')}`}
                        fullWidth
                        value={userData?.email}
                        onChange={(e) => handleChangeInput(e.target.value, "email")}
                    />
                    {
                        !userValid.email
                        &&
                        <FormHelperText sx={{ color: "#f60d00" }} id="component-error-text">
                            {l('email')}
                        </FormHelperText>
                    }
                </Grid>
                <Grid item xs={12} md={6}>
                    <Input
                        id="component-error"
                        placeholder={`${t('phoneNumber')}`}
                        fullWidth
                        value={userData?.phoneNumber}
                        onChange={(e) => handleChangeInput(e.target.value, "phoneNumber")}
                    />
                    {
                        !userValid.phoneNumber
                        &&
                        <FormHelperText sx={{ color: "#f60d00" }} id="component-error-text">
                            {l('phoneNumber')}
                        </FormHelperText>
                    }
                </Grid>
            </Grid>
            <Box sx={{ my: 3 }} />
            <Typography color={"#121212"} fontSize={18} fontWeight={700} lineHeight={1.5}>
                {`${t('titleCompany')}`}
            </Typography>
            <Box sx={{ my: 3 }} />
            <Input
                id="component-error"
                placeholder={`${t('nameCompany')}`}
                fullWidth
                value={userData?.companyName}
                onChange={(e) => handleChangeInput(e.target.value, "companyName")}
            />
            {
                !userValid.companyName
                &&
                <FormHelperText sx={{ color: "#f60d00" }} id="component-error-text">
                    {l('nameCompany')}
                </FormHelperText>
            }
            <Box sx={{ my: 3 }} />
            <Input
                id="component-error"
                placeholder={`${t('addressCompany')}`}
                fullWidth
                value={userData?.address}
                onChange={(e) => handleChangeInput(e.target.value, "address")}
            />
            {
                !userValid.address
                &&
                <FormHelperText sx={{ color: "#f60d00" }} id="component-error-text">
                    {l('addressCompany')}
                </FormHelperText>
            }
            <Box sx={{ my: 3 }} />
            <Box sx={{ my: 2, display: "flex", alignItems: "center", justifyContent: "space-between" }} >
                <Typography color={"#121212"} variant="body1" fontSize={16} fontWeight={600}>
                    {`${t('accountAllReady')}`} &nbsp;
                    <Link
                        target="_blank"
                        style={{
                            textDecoration: "none",
                            color: "#0e2eed",
                            fontSize: "16px",
                            fontWeight: "400"
                        }}
                        href={`${process.env.NEXT_PUBLIC_FE_EMPLOYEE}/login`}>
                        {t('login')}
                    </Link>
                </Typography>
                <ButtonMUI
                    disableRipple
                    disableElevation
                    onClick={() => handleRegisterCompany()}
                >
                    {t('contact')}
                </ButtonMUI>
            </Box>
            <Box sx={{ my: 3 }} />
        </div>
    )
}

export default FormRegisterCompany;