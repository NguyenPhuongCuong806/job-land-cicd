
import * as React from 'react';
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import Image from "next/image";
import Box from "@mui/material/Box";
import { useTranslations } from 'next-intl';

export default function AuthLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {

    const t = useTranslations('login');

    return (
        <>
            <div style={{ padding: "20px 0" }}>
                <Container>
                    <Box sx={{
                        display: "flex", flexDirection: "column"
                    }}

                    >
                        <Box sx={{
                            display: "flex", justifyContent: "center", alignItems: "center"
                        }}>
                            <Typography variant="body2" fontSize={20} sx={{ textAlign: "center" }}>
                                {t('title')}
                            </Typography>
                            <Image
                                loading='lazy'
                                src='/assets/logo/Artboard 1.png'
                                height={50}
                                width={50}
                                alt="Picture of the author"
                            />
                        </Box>
                        <Box sx={{ my: 2 }} />
                        {children}
                    </Box>
                </Container>
            </div>
        </>

    );
}
