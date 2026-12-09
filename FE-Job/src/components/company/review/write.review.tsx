'use client'
import { styled } from '@mui/material/styles';
import Paper from '@mui/material/Paper';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import OutlinedInput from "@mui/material/OutlinedInput";
import FormControl from "@mui/material/FormControl";
import { TextareaAutosize as BaseTextareaAutosize } from '@mui/base/TextareaAutosize';
import Image from 'next/image';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import { useRouter } from 'next-nprogress-bar';
import { useState } from 'react';
import Rating from '@mui/material/Rating';
import FormHelperText from "@mui/material/FormHelperText";
import { Session } from 'next-auth';
import axios from 'axios';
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


interface IData {
    rate: number;
    title: string;
    favorite: string;
    improve: string;
}

interface IValid {
    rate: boolean;
    title: boolean;
    favorite: boolean;
    improve: boolean;
}

interface IProps {
    company: ICompany;
    session: Session | null;
    params: string;
}

const ReviewWriteComponent = (props: IProps) => {

    const { company, session, params } = props;

    const router = useRouter();
    const locale = useLocale();
    const t = useTranslations('review');

    const defaultData: IData = {
        rate: 0,
        title: "",
        favorite: "",
        improve: "",
    }

    const defaultValid: IValid = {
        rate: true,
        title: true,
        favorite: true,
        improve: true,
    }

    const [userData, setuserData] = useState<IData>(defaultData);
    const [userValid, setuserValid] = useState<IValid>(defaultValid);

    const validData = () => {
        setuserValid(defaultValid)
        if (!userData.rate) {
            setuserValid({ ...userValid, rate: false })
            return false;
        }
        if (!userData.title) {
            setuserValid({ ...userValid, title: false })
            return false;
        }
        if (!userData.favorite) {
            setuserValid({ ...userValid, favorite: false })
            return false;
        }
        if (!userData.improve) {
            setuserValid({ ...userValid, improve: false })
            return false;
        }
        return true;
    }

    const handleChangeInput = (value: any, id: string) => {
        setuserData((prev) => ({
            ...prev,
            [id]: value
        }));

        if (id === "rate" && value) {
            setuserValid((prev) => ({ ...prev, rate: true }));
        }
        if (id === "title" && value) {
            setuserValid((prev) => ({ ...prev, title: true }));
        }
        if (id === "favorite" && value) {
            setuserValid((prev) => ({ ...prev, favorite: true }));
        }
        if (id === "improve" && value) {
            setuserValid((prev) => ({ ...prev, improve: true }));
        }
    }

    const handleAddReview = async () => {
        let check = validData();
        if (check) {
            const resSave = await axios.post(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/reviews`,
                {
                    rate: userData?.rate,
                    title: userData?.title,
                    favorite: userData?.favorite,
                    improve: userData?.improve,
                    user: {
                        id: session?.user?.id
                    },
                    company: {
                        id: company?.id
                    }
                }
                , {
                    headers: {
                        'Authorization': `Bearer ${session?.access_token}`,
                        // "target_type": "tracks",
                        delay: 5000
                    },
                })

            if (+resSave?.status === 201) {
                router.refresh();
                router.push(`/${locale}/${locale === 'vi' ? 'cong-ty' : 'company'}/${params}/${locale === 'vi' ? 'cam-on' : 'thank-you'}`)
                router.refresh();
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
                    <Box sx={{ my: 1 }} />
                    <Box sx={{ display: "flex", alignItems: "center" }}>
                        <Typography fontSize={18} fontWeight={700} lineHeight={1.5}>
                            {t('title')}
                        </Typography>
                        <Rating
                            sx={{ mx: 1 }}
                            name="simple-controlled"
                            value={userData?.rate}
                            onChange={(event, newValue) => handleChangeInput(newValue, "rate")}
                        />
                    </Box>
                    {
                        !userValid.rate
                        &&
                        <FormHelperText sx={{ color: "#f60d00" }} id="component-error-text">
                            {t('error')}
                        </FormHelperText>
                    }
                    <Box sx={{ my: 1 }} />
                    <FormControl variant="standard" fullWidth>
                        <Box sx={{ my: 1 }} />
                        <Input
                            id="component-error"
                            placeholder={`${t('titleInput')}`}
                            fullWidth
                            value={userData?.title}
                            onChange={(e) => handleChangeInput(e.target.value, "title")}
                        />
                        {
                            !userValid.title
                            &&
                            <FormHelperText sx={{ color: "#f60d00" }} id="component-error-text">
                                {t('error')}
                            </FormHelperText>
                        }
                    </FormControl>
                    <Box sx={{ my: 2 }} />
                    <Typography fontSize={18} fontWeight={700} lineHeight={1.5}>
                        {t('prefer')}
                    </Typography>
                    <Box sx={{ my: 1 }} />
                    <Textarea aria-label="empty textarea"
                        placeholder={`${t('input')}`}
                        value={userData?.favorite}
                        onChange={(e) => handleChangeInput(e.target.value, "favorite")}
                    />
                    {
                        !userValid.favorite
                        &&
                        <FormHelperText sx={{ color: "#f60d00" }} id="component-error-text">
                            {t('error')}
                        </FormHelperText>
                    }
                    <Box sx={{ my: 2 }} />
                    <Typography fontSize={18} fontWeight={700} lineHeight={1.5}>
                        {t('solution')}
                    </Typography>
                    <Box sx={{ my: 1 }} />
                    <Textarea aria-label="empty textarea"
                        placeholder={`${t('input')}`}
                        value={userData?.improve}
                        onChange={(e) => handleChangeInput(e.target.value, "improve")}
                    />
                    {
                        !userValid.improve
                        &&
                        <FormHelperText sx={{ color: "#f60d00" }} id="component-error-text">
                            {t('error')}
                        </FormHelperText>
                    }
                    <Box sx={{ my: 2 }} />
                    <ButtonMUI
                        style={{ textDecoration: "none" }}
                        onClick={() => handleAddReview()}
                    >
                        <Typography fontSize={20} fontWeight={600}
                        >
                            {t('sendReview')}
                        </Typography>
                    </ButtonMUI>
                </Box>
            </Item>
        </div>
    )
}

export default ReviewWriteComponent;