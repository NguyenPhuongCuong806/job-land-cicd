'use client'
import Autocomplete from "@mui/material/Autocomplete";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import InputAdornment from "@mui/material/InputAdornment";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { styled } from "@mui/material";
import Container from "@mui/material/Container";
import Select, { SelectChangeEvent } from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import OutlinedInput from '@mui/material/OutlinedInput';
import Grid from '@mui/material/Grid';
import SearchIcon from '@mui/icons-material/Search';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import { useState } from "react";
import { useRouter } from "next-nprogress-bar";
import { useLocale, useTranslations } from "next-intl";

const StyledChip = styled(Chip)(({ theme }) => [
    {
        fontWeight: 700,
        '&.MuiChip-outlined': {
            color: "rgb(222, 222, 222)",
        },
        '&.MuiChip-filled': {
            borderColor: "rgb(65, 64, 66)",
            backgroundColor: "rgb(18, 18, 18)",
            color: "rgb(222, 222, 222)",
        },
        '&:hover': {
            color: 'rgb(255, 255, 255)',
            backgroundColor: "rgb(65, 64, 66)",
            cursor: "pointer"
        },
    },
    theme.applyDarkStyles({
        '&.MuiChip-filled': {
            borderColor: (theme.vars || theme).palette.primary[500],
            backgroundColor: (theme.vars || theme).palette.primary[800],
            color: (theme.vars || theme).palette.primary[100],
        },
    }),
]);

const ButtonMUI = styled(Button)(({ theme }) => [
    {
        minHeight: 56,
        width: "100%",
        borderRadius: '4px',
        backgroundColor: '#ed1b2f',
        color: "#fff",
        display: 'flex',
        '&:hover': {
            backgroundColor: '#ed1b2f',
        },
    },
]);

interface IProps {
    objSearch: any,
    location?: string,
    skill?: string,
    companyLabel?: string,
    skillSuggest?: ISkill[]
}

const BannerHome = (props: IProps) => {

    const { objSearch, location, skill, companyLabel, skillSuggest } = props;
    const skillURL = skill?.replace(/-/g, " ");
    const companyURL = companyLabel?.replace(/-/g, " ")
    const locale = useLocale();
    const t = useTranslations('HomePage');

    const router = useRouter();
    const [value, setValue] = useState<{ type: string, label: string } | null>(
        skillURL ? { type: "Skill and Title", label: skillURL }
            : companyURL ? { type: "Company", label: companyURL }
                : null
    );
    const [inputValue, setInputValue] = useState('');

    const [select, setSelect] = useState<string>(location ?? 'All');

    const handleChange = (event: SelectChangeEvent) => {
        setSelect(event.target.value as string);
    };

    const handleSearch = () => {
        if (select) {
            router.push(`/${locale}/${locale === 'vi' ? 'danh-sach-cong-viec' : 'jobs'}?location=${select}`)
        }
        if (value?.type === "Skill and Title") {
            const skill = value.label.replace(/\s+/g, '-');
            router.push(`/${locale}/${locale === 'vi' ? 'danh-sach-cong-viec' : 'jobs'}?location=${select}&skill=${skill}`)
        }
        if (value?.type === "Company") {
            const company = value.label.replace(/\s+/g, '-');
            router.push(`/${locale}/${locale === 'vi' ? 'danh-sach-cong-ty' : 'companies'}?location=${select}&company=${company}`)
        }
    }

    return (
        <div style={{
            background: 'linear-gradient(269.85deg, #54151C 0%, #121212 54.89%)'
        }}>
            <Box sx={{
                py: { md: 8 },
                maxHeight: 1220
            }}>
                <Container sx={{
                    py: 1
                }}>
                    <Typography variant="h5" color={"#fff"} fontWeight={600}>
                        {t('banner.title.countJob')} &quot;{t('banner.title.quantity')}&quot; {t('banner.title.forDeveloper')}
                    </Typography>
                    <Box sx={{ my: 1 }} />
                    <Grid container spacing={2}>
                        <Grid item xs={12} md={2.5}>
                            <Select
                                sx={{
                                    backgroundColor: "#fff",
                                    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                        borderColor: 'gray',
                                    },
                                    width: '100%',
                                    borderRadius: '4px',

                                }}
                                value={select}
                                onChange={handleChange}
                                input={
                                    <OutlinedInput
                                        sx={{
                                            width: '100%'
                                        }}
                                        startAdornment={
                                            <InputAdornment position="start">
                                                <LocationOnIcon />
                                            </InputAdornment>
                                        }
                                    />
                                }
                            >
                                <MenuItem sx={{ width: "100%" }} value="All">
                                    {t('banner.select.all')}
                                </MenuItem>
                                <MenuItem sx={{ width: "100%" }} value="ha-noi">
                                    {t('banner.select.haNoi')}
                                </MenuItem>
                                <MenuItem sx={{ width: "100%" }} value="ho-chi-minh">
                                    {t('banner.select.hCM')}
                                </MenuItem>
                                <MenuItem sx={{ width: "100%" }} value="da-nang">
                                    {t('banner.select.daNang')}
                                </MenuItem>
                                <MenuItem sx={{ width: "100%" }} value="OTHERS">
                                    {t('banner.select.other')}
                                </MenuItem>
                            </Select>
                        </Grid>
                        <Grid item xs={12} md={7}>
                            <div style={{ display: 'flex' }}>
                                <Autocomplete
                                    value={value}
                                    onChange={(event: any, newValue: { type: string, label: string } | null) => {
                                        setValue(newValue);
                                    }}
                                    inputValue={inputValue}
                                    onInputChange={(event, newInputValue) => {
                                        setInputValue(newInputValue);
                                    }}
                                    id="controllable-states-demo"
                                    options={objSearch}
                                    groupBy={(option) => option.type}
                                    getOptionLabel={(option) => option.label}
                                    renderOption={(props, option) => (
                                        <li {...props} key={option.label}>{option.label}</li>
                                    )}
                                    sx={{
                                        flex: 1, backgroundColor: "#fff",
                                        borderTopLeftRadius: '4px',
                                        borderBottomLeftRadius: '4px',
                                        borderTopRightRadius: { md: "4px", xs: "0px" },
                                        borderBottomRightRadius: { md: "4px", xs: "0px" },
                                        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                            borderColor: 'gray',
                                        },
                                        '& .MuiOutlinedInput-root': {
                                            padding: '0 !important',
                                        },
                                        '& .MuiInputBase-input': {
                                            padding: '8px 14px',
                                        },
                                        width: { md: "100%", xs: "calc(100% - 56px)" },
                                    }}
                                    renderInput={(params) =>
                                        <TextField sx={{
                                            '& .MuiOutlinedInput-root': {
                                                backgroundColor: "#fff",
                                                borderTopLeftRadius: '4px',
                                                borderBottomLeftRadius: '4px',
                                                borderTopRightRadius: { md: '4px', xs: '0px' },
                                                borderBottomRightRadius: { md: '4px', xs: '0px' },
                                                '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                                    borderColor: 'gray',
                                                },
                                                '& .MuiInputBase-input': {
                                                    padding: '8px 14px',
                                                },
                                                color: "#121212",
                                                fontWeight: 400,
                                                lineHeight: 1.5,
                                                minHeight: 56
                                            },
                                        }} {...params}
                                            placeholder={t('banner.input')}
                                        />
                                    }
                                />
                                <ButtonMUI
                                    disableRipple
                                    disableElevation
                                    sx={{
                                        width: 56, height: 56, borderTopLeftRadius: '0px',
                                        borderBottomLeftRadius: '0px',
                                        display: { md: "none", xs: "flex" }
                                    }}
                                    onClick={() => handleSearch()}
                                >
                                    <SearchIcon />
                                </ButtonMUI>
                            </div>
                        </Grid>
                        <Grid item xs={2.5} sx={{ display: { md: "block", xs: "none" } }}>
                            <ButtonMUI
                                disableRipple
                                disableElevation
                                onClick={() => handleSearch()}
                            >
                                <SearchIcon />
                                {t('banner.search')}
                            </ButtonMUI>
                        </Grid>
                    </Grid>
                    <Box sx={{ my: 2 }} />
                    <Box sx={{ display: 'flex', alignItems: "center", flexWrap: 'wrap', gap: 1 }}>
                        <Typography variant="body1" color={"#fff"}>
                            {t('banner.suggest')}
                        </Typography>
                        <Box sx={{ mx: 1 }} />
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, justifyContent: 'center' }}>
                            {
                                skillSuggest && skillSuggest?.length > 0 &&
                                skillSuggest?.map((item, index) => {
                                    return (
                                        <StyledChip
                                            key={item?.id}
                                            size="medium"
                                            label={item?.name}
                                            onClick={() => {
                                                router.push(`/${locale}/${locale === 'vi' ? 'danh-sach-cong-viec' : 'jobs'}?location=${select}&skill=${item?.name}`)
                                            }}
                                        />
                                    )
                                })
                            }
                        </Box>
                    </Box>
                </Container>
            </Box>

        </div>
    )
}

export default BannerHome;