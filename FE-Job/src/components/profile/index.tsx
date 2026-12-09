'use client'
import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import { styled } from '@mui/material/styles';
import Container from "@mui/material/Container";
import Avatar from '@mui/material/Avatar';
import { useSession } from 'next-auth/react';
import PersonIcon from '@mui/icons-material/Person';
import { IconButton } from '@mui/material';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Grid';
import MailOutlineIcon from '@mui/icons-material/MailOutline';
import ModeOfTravelIcon from '@mui/icons-material/ModeOfTravel';
import DataUsageIcon from '@mui/icons-material/DataUsage';
import PermIdentityIcon from '@mui/icons-material/PermIdentity';
import { useTranslations } from 'next-intl';
import DriveFileRenameOutlineIcon from '@mui/icons-material/DriveFileRenameOutline';
import ManagerInfo from './managerInfo/modal.manager';

const Item = styled(Paper)(({ theme }) => ({
    ...theme.typography.body2,
    color: theme.palette.text.secondary,
    borderRadius: "7px",
    cursor: "pointer",
    padding: theme.spacing(2),

    minHeight: 250,
    width: "100%"
}));

interface IProps {
    user: IUser | null
}

const ProfileIndex = (props: IProps) => {

    const { data, status } = useSession();
    const { user } = props;
    const t = useTranslations('profile');

    const [open, setOpen] = useState(false);
    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);

    return (
        <Box >
            <Container>
                <Box sx={{ py: 1 }} />
                <Item elevation={0}>
                    <Box sx={{ textAlign: "right" }}>
                        <IconButton onClick={handleOpen}>
                            <DriveFileRenameOutlineIcon sx={{ color: '#ed1b2f' }} />
                        </IconButton>
                    </Box>
                    <Stack direction={"row"} spacing={{ xs: 0, sm: 5 }} width={"100%"}>
                        <Box sx={{ display: { sm: "block", xs: "none" } }}>
                            {
                                data?.user?.avatar
                                    ?
                                    <Avatar
                                        alt="User Avatar"
                                        src={`${process.env.NEXT_PUBLIC_BACKEND_URL}/storage/avatar/${user?.avatar}`}
                                        sx={{ width: 120, height: 120 }}
                                    />
                                    :
                                    <Avatar
                                        alt="User Avatar"
                                        sx={{ width: 120, height: 120 }}
                                    >
                                        <PersonIcon />
                                    </Avatar>
                            }
                        </Box>
                        <Box sx={{ width: "100%", alignItems: { xs: "center", sm: "normal" }, display: "flex", flexDirection: "column" }}>
                            <Box sx={{ display: { sm: "none", xs: "block" } }}>
                                {
                                    data?.user?.avatar
                                        ?
                                        <Avatar
                                            alt="User Avatar"
                                            src={`${process.env.NEXT_PUBLIC_BACKEND_URL}/storage/avatar/${user?.avatar}`}
                                            sx={{ width: 120, height: 120 }}
                                        />
                                        :
                                        <Avatar
                                            alt="User Avatar"
                                            sx={{ width: 120, height: 120 }}
                                        >
                                            <PersonIcon />
                                        </Avatar>
                                }
                            </Box>
                            <Typography color={"#121212"} lineHeight={1.5} fontSize={28} fontWeight={700}>
                                {user?.name}
                            </Typography>
                            <Box sx={{ my: 2 }} />
                            <Typography color={"#a6a6a6"} lineHeight={1.5} fontSize={18} fontWeight={700}>
                                {user?.role ? user?.role?.name : t('role')}
                            </Typography>
                            <Box sx={{ my: 2 }} />
                            <Grid container spacing={3}>
                                <Grid item xs={12} md={6} >
                                    <Box sx={{ display: "flex", alignItems: "center" }}>
                                        <MailOutlineIcon />
                                        <Box sx={{ mx: "4px" }} />
                                        <Typography color={"#414042"} fontSize={16} fontWeight={400}>
                                            {user?.email}
                                        </Typography>
                                    </Box>
                                </Grid>
                                <Grid item xs={12} md={6}>
                                    <Box sx={{ display: "flex", alignItems: "center" }}>
                                        <DataUsageIcon />
                                        <Box sx={{ mx: "4px" }} />
                                        <Typography color={"#414042"} fontSize={16} fontWeight={400}>
                                            {user?.age && user?.age > 0 ? user?.age : t('age')}
                                        </Typography>
                                    </Box>
                                </Grid>
                                <Grid item xs={12} md={6}>
                                    <Box sx={{ display: "flex", alignItems: "center" }}>
                                        <ModeOfTravelIcon />
                                        <Box sx={{ mx: "4px" }} />
                                        <Typography color={"#414042"} fontSize={16} fontWeight={400}>
                                            {user?.address ?? t('address')}
                                        </Typography>
                                    </Box>
                                </Grid>
                                <Grid item xs={12} md={6}>
                                    <Box sx={{ display: "flex", alignItems: "center" }}>
                                        <PermIdentityIcon />
                                        <Box sx={{ mx: "4px" }} />
                                        <Typography color={"#414042"} fontSize={16} fontWeight={400}>
                                            {user?.gender ?? t('gender')}
                                        </Typography>
                                    </Box>
                                </Grid>
                            </Grid>
                        </Box>
                    </Stack>
                </Item>
            </Container>
            <ManagerInfo
                open={open}
                handleClose={handleClose}
                user={user}
            />
        </Box>
    )
};

export default ProfileIndex;