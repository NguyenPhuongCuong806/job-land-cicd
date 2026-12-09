'use client'
import { FileWithPath, useDropzone } from 'react-dropzone'
import React, { useCallback } from 'react';
import { Typography } from '@mui/material';
import { useSession } from 'next-auth/react';
import '@/styles/theme.css'
import axios from 'axios';
import { Link } from '@/navigation';
import { useTranslations } from 'next-intl';

interface IProps {
    resumeUpload: string;
    setResumeUpload: (v: string) => void
}

const UploadCV = (props: IProps) => {

    const { resumeUpload, setResumeUpload } = props;
    const { data: session } = useSession();
    const nameFolder = session?.user?.email ? session?.user?.email?.split("@") : [];
    const nameResumeFolder = nameFolder.length > 0 ? nameFolder[0].toString() : null;
    const t = useTranslations('application');

    const getResumeName = (resumeUrl: string) => {
        const urlParts = resumeUrl.split("/");
        const lastPart = urlParts[urlParts.length - 1];
        const nameParts = lastPart.split("-");
        return nameParts[nameParts.length - 1];
    };

    const onDrop = useCallback(async (acceptedFiles: FileWithPath[]) => {
        // Do something with the files
        if (acceptedFiles && acceptedFiles[0]) {
            // props.setValue(1)
            const audio = acceptedFiles[0];
            const formData = new FormData();
            formData.append("file", audio);
            //@ts-ignore
            formData.append("folder", `resume/${nameFolder[0].toString()}`)

            const res = await axios.post(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/files`, formData, {
                headers: {
                    'Authorization': `Bearer ${session?.access_token}`,
                    // "target_type": "tracks",
                    delay: 5000
                },
            })
            if (+res?.status === 200) {
                //@ts-ignore
                setResumeUpload(`${nameFolder[0].toString()}/${res?.data.data.fileName}`)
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
        <div {...getRootProps({ className: 'dropzone-upload' })}>
            <input style={{ width: "100%" }} {...getInputProps()} />
            <Typography color={"rgb(65, 64, 66)"} fontSize={16} fontWeight={400} lineHeight={1.8}>
                {t('upNewCV')}
            </Typography>
            <div>
                <input {...getInputProps()} />
                <button style={{ marginRight: "2px" }}>choose File</button>
                <Link
                    style={{
                        color: "#4e4c4d",
                        display: "inline-block",
                        textDecoration: "underline"
                    }}
                    //@ts-ignore
                    href={`${process.env.NEXT_PUBLIC_BACKEND_URL}/storage/resume/${nameResumeFolder}/${resumeUpload}`}
                    target="_blank">
                    {
                        resumeUpload ?
                            getResumeName(resumeUpload)
                            :
                            "no file choose"
                    }
                </Link>
                <p>
                    {t('support')}
                </p>
            </div>

        </div>
    );
};

export default UploadCV;