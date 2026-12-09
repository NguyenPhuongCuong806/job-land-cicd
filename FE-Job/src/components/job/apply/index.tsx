'use client'
import React, { useState } from 'react';
import { styled } from '@mui/material/styles';
import Paper from '@mui/material/Paper';
import Box from '@mui/material/Box';
import { Typography } from '@mui/material';
import Button from '@mui/material/Button';
import OutlinedInput from "@mui/material/OutlinedInput";
import InputLabel from '@mui/material/InputLabel';
import FormControl from "@mui/material/FormControl";
import { TextareaAutosize as BaseTextareaAutosize } from '@mui/base/TextareaAutosize';
import FormHelperText from "@mui/material/FormHelperText";
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import { Link } from '@/navigation';
import VisibilityIcon from '@mui/icons-material/Visibility';
import UploadCV from './uploadCV';
import { Session } from 'next-auth';
import axios from 'axios';
import { useToast } from '@/utils/toast';
import Image from 'next/image';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import { useRouter } from 'next-nprogress-bar';
import { useLocale, useTranslations } from 'next-intl';

const Item = styled(Paper)(({ theme }) => ({
    ...theme.typography.body1,
    padding: theme.spacing(1),
    paddingTop: theme.spacing(2),
    paddingLeft: theme.spacing(2),
    color: theme.palette.text.secondary,
    borderRadius: "7px",
}));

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

const Textarea = styled(BaseTextareaAutosize)(
    ({ theme }) => `
    box-sizing: border-box;
    width: 100%;
    height:120px !important;
    font-family: 'IBM Plex Sans', sans-serif;
    font-size: 0.875rem;
    font-weight: 400;
    line-height: 1.5;
    padding: 12px;
    border-radius: 4px;
    border:"1px solid #dedede";
    font-weight:"400";
    line-height:"1.5";
    color:"#121212";
    background:"#fff";
    &:focus {
      outline: 0;
      border-color:"#0ab305";
    }
    // firefox
    &:focus-visible {
      outline: 0;
    }
  `,
);

const ButtonMUI = styled(Button)(({ theme }) => [
    {
        minHeight: 36,
        width: "100%",
        borderRadius: '4px',
        backgroundColor: '#ed1b2f',
        color: "#fff",
        display: 'flex',
        justifyContent: "center",
        alignItems: "center",
        '&:hover': {
            backgroundColor: '#ed1b2f',
        },
    },
]);

interface IProps {
    job: IJob
    resumes: IResume | null;
    nameArr: string[]
    resume: IResume
    session: Session | null;
    params: string;

}

interface IData {
    name: string;
    letter: string;
    url: string;
}

interface IValid {
    name: boolean;
    url: boolean
}


const CVCurrentComponent = (props: Omit<IProps, "resumes" | "job" | "session" | "params">) => {
    const { nameArr, resume } = props;
    const t = useTranslations('application');

    return (
        <div style={{ width: "100%" }}>
            <Box sx={{ my: 2 }} />
            <Typography lineHeight={1.5} fontSize={16} fontWeight={400}>
                {t('currentCV')}
            </Typography>
            <Box sx={{ my: 1 }} />
            <Link
                style={{
                    color: "#0e2eed",
                    display: "flex",
                    textDecoration: "none",
                }}
                href={`${process.env.NEXT_PUBLIC_BACKEND_URL}/storage/resume/${resume?.url}`}
                target="_blank">
                {nameArr[nameArr.length - 1]}
                <Box sx={{ mx: 0.5 }} />
                <VisibilityIcon />
            </Link>
            <Box sx={{ my: 2 }} />
        </div>
    )
}

const JobApply = (props: Omit<IProps, "nameArr" | "resume">) => {

    const { job, resumes, session, params } = props;
    const router = useRouter();
    const toast = useToast();
    const locale = useLocale();
    const t = useTranslations('application');


    const resume = resumes;
    const urlResume = resumes?.url?.split("/");
    const nameArr = (urlResume && urlResume.length > 0)
        ? urlResume[urlResume.length - 1]?.split("-")
        : [];
    const [resumeUpload, setResumeUpload] = useState<string>("");

    const defaultData: IData = {
        name: session?.user?.name as string,
        letter: "",
        url: "",
    }

    const defaultValid: IValid = {
        name: true,
        url: true
    }

    const [userData, setuserData] = useState<IData>(defaultData);
    const [userValid, setuserValid] = useState<IValid>(defaultValid);
    const [checked, setChecked] = useState<"normal" | "upload">(resume ? "normal" : "upload")

    const validData = () => {
        setuserValid(defaultValid)
        if (!userData.name) {
            setuserValid({ ...userValid, name: false })
            return false;
        }
        if (checked !== "normal") {
            if (!resumeUpload) {
                setuserValid({ ...userValid, url: false })
                return false;
            }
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
    }


    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setChecked(event.target.value as "normal" | "upload");
    };

    const handleApplyJob = async () => {
        let check = validData();
        if (check) {
            try {
                const resSave = await axios.post(
                    `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/resume-apply-job`,
                    {
                        url: `${checked === "normal" ? resume?.url : resumeUpload}`,
                        email: session?.user?.email,
                        name: userData?.name,
                        letter: userData?.letter,
                        job: {
                            id: job?.id
                        }
                    },
                    {
                        headers: {
                            'Authorization': `Bearer ${session?.access_token}`,
                            delay: 5000
                        },
                    }
                );

                if (+resSave?.status === 201) {
                    router.push(`/${locale === 'vi' ? 'cong-viec' : 'job'}/${params}/${locale === 'vi' ? 'cam-on' : 'thank-you'}`);
                    router.refresh();
                }
            } catch (error) {
                if (axios.isAxiosError(error)) {
                    toast.error(error.response?.data?.message || "Đã xảy ra lỗi khi gửi yêu cầu");
                    router.refresh();
                } else {
                    toast.error("Đã xảy ra lỗi không xác định");
                    router.refresh();
                }
            }
        }
    }

    return (
        <div>
            <Box
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'flex-start',
                }}
            >
                <Typography sx={{
                    marginRight: 'auto',
                    cursor: "pointer"
                }}
                    onClick={() => router.back()}
                    display={"flex"}
                    alignItems={"center"}
                    color={"#fff"}
                    fontWeight={600}
                    paragraph
                >
                    <ArrowBackIosIcon /> {t('back')}
                </Typography>
                <Box
                    sx={{
                        display: { md: 'flex', xs: "none" },
                        justifyContent: 'center',
                        flexGrow: 1,
                    }}
                >
                    <Image
                        loading='lazy'
                        src='/assets/logo/1.png'
                        height={100}
                        width={100}
                        alt="Picture of the author"
                    />
                </Box>
            </Box>
            <Box sx={{ my: 1 }} />
            <Item square={false}>
                <Box>
                    <Typography variant='h5' color={"#121212"} lineHeight={1.5} fontWeight={700} fontSize={28}>
                        {job?.name}
                    </Typography>
                    <Box sx={{ my: 1 }} />
                    <FormControl variant="standard" fullWidth>
                        <Box sx={{ my: 1 }} />
                        <Input
                            id="component-error"
                            placeholder="Name"
                            fullWidth
                            value={userData?.name}
                            onChange={(e) => handleChangeInput(e.target.value, "name")}
                        />
                        {
                            !userValid.name
                            &&
                            <FormHelperText sx={{ color: "#f60d00" }} id="component-error-text">This field is required.</FormHelperText>
                        }
                    </FormControl>
                    <Box sx={{ my: 1 }} />
                    <InputLabel sx={{
                        color: "#121212",
                        lineHeight: 1.5,
                        fontSize: 18,
                        fontWeight: 700
                    }}>
                        {t('titleCV')}
                    </InputLabel>
                    <Box sx={{ my: 1 }} />
                    <FormControl fullWidth
                    >
                        <RadioGroup
                            aria-labelledby="demo-radio-buttons-group-label"
                            value={checked}
                            name="radio-buttons-group"
                            onChange={handleChange}
                        >
                            <FormControlLabel sx={{
                                border: `1px solid ${checked === "normal" ? "#ed1b2f" : "#dedede"}`,
                                backgroundColor: `${checked === "normal" ? "#fff5f5" : "none"}`,
                                marginLeft: 0, marginRight: 0, borderRadius: "4px",
                                display: resumes ? "flex" : "none"
                            }}
                                value="normal"
                                control={<Radio
                                    sx={{
                                        color: "#ed1b2f",
                                        '&.Mui-checked': {
                                            color: "#ed1b2f",
                                        },
                                    }}
                                />}
                                label={<CVCurrentComponent
                                    nameArr={nameArr}
                                    resume={resumes as IResume}
                                />}
                            />
                            <Box sx={{ my: 1 }} />
                            <FormControlLabel sx={{
                                marginLeft: 0, marginRight: 0, borderRadius: "4px",
                                border: `1px solid ${checked === "upload" ? "#ed1b2f" : "#dedede"}`,
                                backgroundColor: `${checked === "upload" ? "#fff5f5" : "none"}`,
                            }}
                                value="upload"
                                control={<Radio
                                    sx={{
                                        color: "#ed1b2f",
                                        '&.Mui-checked': {
                                            color: "#ed1b2f",
                                        },
                                    }}
                                />}
                                label={<UploadCV
                                    resumeUpload={resumeUpload}
                                    setResumeUpload={setResumeUpload}
                                />}
                            />

                            {
                                !userValid.url
                                &&
                                <FormHelperText sx={{ color: "#f60d00" }} id="component-error-text">This field is required.</FormHelperText>
                            }
                        </RadioGroup>
                    </FormControl>
                    <Box sx={{ my: 1 }} />
                    <Typography fontSize={18} fontWeight={700} lineHeight={1.5}>
                        {t('titleLetter')}
                    </Typography>
                    <Box sx={{ my: 1 }} />
                    <Typography color={"#414042"} fontSize={16} fontWeight={400} lineHeight={1.5}>
                        {t('contentLetter')}
                    </Typography>
                    <Box sx={{ my: 1 }} />
                    <Textarea aria-label="empty textarea"
                        placeholder={`${t('input')}`}
                        value={userData?.letter}
                        onChange={(e) => handleChangeInput(e.target.value, "letter")}
                    />
                    <Box sx={{ my: 2 }} />
                    <ButtonMUI
                        style={{ textDecoration: "none" }}
                        onClick={() => handleApplyJob()}
                    >
                        <Typography fontSize={20} fontWeight={600}
                        >
                            {t('sendCV')}
                        </Typography>
                    </ButtonMUI>
                </Box>
            </Item>
        </div>
    );
};

export default JobApply;