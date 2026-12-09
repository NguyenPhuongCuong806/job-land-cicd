'use client'
import Box from '@mui/material/Box';
import Avatar from '@mui/material/Avatar';
import Button from "@mui/material/Button";
import AddAPhotoIcon from '@mui/icons-material/AddAPhoto';
import DeleteIcon from '@mui/icons-material/Delete';
import { styled } from '@mui/material/styles';
import { FileWithPath, useDropzone } from 'react-dropzone'
import { Link, useRouter } from '@/navigation';
import { useTranslations } from 'next-intl';
import React, { Dispatch, SetStateAction, useCallback, useState } from 'react';
import '@/styles/theme.css'
import axios from 'axios';
import { useSession } from 'next-auth/react';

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

interface IProps {
    user: IUser | null
    avatar: string
    setAvatar: Dispatch<SetStateAction<string>>
}

const ActionAvatar = (props: IProps) => {

    const { user, avatar, setAvatar } = props;
    const route = useRouter();
    const t = useTranslations('profile');

    const { data: session } = useSession()

    const handleChangeAvatar = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const formData = new FormData();
            formData.append("file", file);
            formData.append("folder", `avatar`)

            try {
                const response = await axios.post(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/files`, formData, {
                    headers: {
                        'Content-Type': 'multipart/form-data',
                        'Authorization': `Bearer ${session?.access_token}`,
                    },
                });

                const { fileName } = response.data;
                setAvatar(response.data.data.fileName);
            } catch (error) {
                console.error("Error uploading avatar:", error);
            }
        }
    }

    return (
        <div>
            <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                <Box sx={{ my: 1 }} />
                <Avatar
                    alt="User Avatar"
                    src={`${process.env.NEXT_PUBLIC_BACKEND_URL}/storage/avatar/${avatar}`}
                    sx={{ width: 120, height: 120 }}
                />
                <Box sx={{ my: 1 }} />
                <Box sx={{ display: "flex" }}>
                    <Button
                        component="label"
                        role={undefined}
                        variant="outlined"
                        tabIndex={-1}
                        startIcon={<AddAPhotoIcon />}
                        size='small'
                        sx={{
                            color: "#ed1b2f", borderColor: "#ed1b2f",
                        }}
                    >
                        {t('update')}
                        <VisuallyHiddenInput
                            type="file"
                            onChange={(event) => handleChangeAvatar(event)}
                            multiple
                        />
                    </Button>
                    <Box sx={{ mx: 0.3 }} />
                    <Button size='small' variant="outlined" startIcon={<DeleteIcon />}
                        onClick={() => { setAvatar("") }}
                    >
                        {t('delete')}
                    </Button>
                </Box>
            </Box>
        </div>
    )
}

export default ActionAvatar;