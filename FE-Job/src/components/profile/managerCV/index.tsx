'use client'
import { FileWithPath, useDropzone } from 'react-dropzone'
import LinearProgress, { LinearProgressProps } from '@mui/material/LinearProgress';
import Container from '@mui/material/Container';
import React, { useCallback, useState } from 'react';
import Paper from '@mui/material/Paper';
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import { Typography } from '@mui/material';
import Button from '@mui/material/Button';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import { useSession } from 'next-auth/react';
import '@/styles/theme.css'
import axios from 'axios';
import { Link, useRouter } from '@/navigation';
import { useTranslations } from 'next-intl';

const Item = styled(Paper)(({ theme }) => ({
    ...theme.typography.body2,
    color: theme.palette.text.secondary,
    borderRadius: "7px",
    cursor: "pointer",
    display: "flex",
    padding: theme.spacing(2),
}));

export function InputFileUpload() {
    return (
        <Button
            component="label"
            variant="contained"
            startIcon={<CloudUploadIcon />}
        >
            Upload file
        </Button>
    );
}

function LinearProgressWithLabel(props: LinearProgressProps & { value: number }) {
    return (
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Box sx={{ width: '100%', mr: 1 }}>
                <LinearProgress variant="determinate" {...props} />
            </Box>
            <Box sx={{ minWidth: 35 }}>
                <Typography variant="body2" color="text.secondary">{`${Math.round(
                    props.value,
                )}%`}</Typography>
            </Box>
        </Box>
    );
}

interface IProps {
    percentCompleted: number;
    resumes: IResume | null;
}

export function LinearWithValueLabel(props: Omit<IProps, 'resumes'>) {

    const { percentCompleted } = props;

    return (
        <Box sx={{ width: '100%' }}>
            <LinearProgressWithLabel value={percentCompleted} />
        </Box>
    );
}

const ManagerCV = (props: Omit<IProps, 'percentCompleted'>) => {

    const { resumes } = props;
    const route = useRouter();
    const t = useTranslations('profile');

    const { data: session } = useSession()
    const [percent, setPercent] = useState<number>(0);
    const urlResume = resumes?.url?.split("/");
    const nameArr = (urlResume && urlResume.length > 0)
        ? urlResume[urlResume.length - 1]?.split("-")
        : [];


    const onDrop = useCallback(async (acceptedFiles: FileWithPath[]) => {
        // Do something with the files
        if (acceptedFiles && acceptedFiles[0]) {
            // props.setValue(1)
            const audio = acceptedFiles[0];
            const formData = new FormData();
            const nameFolder = session?.user?.email?.split("@");
            formData.append("file", audio);
            //@ts-ignore
            formData.append("folder", `resume/${nameFolder[0].toString()}`)

            const res = await axios.post(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/files`, formData, {
                headers: {
                    'Authorization': `Bearer ${session?.access_token}`,
                    // "target_type": "tracks",
                    delay: 5000
                },
                onUploadProgress: (progressEvent: any) => {
                    let percentCompleted = Math.floor((progressEvent.loaded * 100) / progressEvent.total!);
                    setPercent(percentCompleted);
                }
            })
            if (+res?.status === 200) {
                const resSave = await axios.post(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/resumes`,
                    {
                        //@ts-ignore
                        url: `${nameFolder[0].toString()}/${res?.data.data.fileName}`,
                        isDefault: true,
                        user: {
                            id: session?.user?.id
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
                    setPercent(0);
                    route.refresh()
                }
            }


        }
    }, [session])

    const { acceptedFiles, getRootProps, getInputProps } = useDropzone({
        onDrop,
        accept: {
            'application/msword': ['.doc'],
            'application/pdf': ['.pdf'],
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx']
        }
    });

    return (
        <div>
            <Container>
                <Box sx={{ my: 2 }} />
                <Item elevation={0}>
                    <Box sx={{ width: "100%" }}>
                        <Box sx={{ my: 2 }} />
                        <Typography color={"rgb(18, 18, 18)"} fontSize={20} fontWeight={700}>
                            {t('title')}
                        </Typography>
                        <Box sx={{ my: 3 }} />
                        <Typography color={"rgb(65, 64, 66)"} fontSize={16} fontWeight={400} lineHeight={1.8}>
                            {t('contentTitle')}
                        </Typography>
                        <Box sx={{ my: 2 }} />
                        <section className="container">
                            {percent !== 0
                                &&
                                <LinearWithValueLabel
                                    percentCompleted={percent}
                                />
                            }
                            <div {...getRootProps({ className: 'dropzone' })}>
                                <input {...getInputProps()} />
                                <InputFileUpload />
                                <p>Click or Drag/Drop for upload file CV</p>
                            </div>
                            <aside>
                                <h4>Files</h4>
                                <Link
                                    style={{
                                        color: "#4e4c4d",
                                        display: "inline-block",
                                        textDecoration: "underline"
                                    }}
                                    href={`${process.env.NEXT_PUBLIC_BACKEND_URL}/storage/resume/${resumes?.url}`}
                                    target="_blank">
                                    {nameArr[nameArr.length - 1]}
                                </Link>
                            </aside>
                        </section>
                    </Box>
                </Item>
            </Container>
        </div>
    );
};

export default ManagerCV;