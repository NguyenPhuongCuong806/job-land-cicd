import * as React from 'react';
import BannerCompany from '@/components/company/banner';
import ActionCompany from "@/components/company/acction.company";
import JobCompany from "@/components/company/jobs";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Box from '@mui/material/Box';
import { sendRequest } from '@/utils/api';
import { notFound } from 'next/navigation';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/utils/auth';

export default async function CompanyLayout({
    children, params
}: Readonly<{
    children: React.ReactNode,
    params: { slug: string }
}>) {

    const temp = params?.slug?.split("-");
    const sessions = await getServerSession(authOptions);
    let subscriber = null;


    if (sessions) {
        const resSubscriber = await sendRequest<IBackendRes<ISubscriber>>({
            url: `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/subscribers`,
            method: "GET",
            nextOption: {
                next: { tags: ["fetch-subscriber-user"] }
            },
            headers: {
                'Authorization': `Bearer ${sessions?.access_token}`,
            },
        })
        subscriber = resSubscriber?.data ?? null;
    }

    const res = await sendRequest<IBackendRes<ICompany>>({
        url: `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/companies/${temp[temp.length - 1]}`,
        method: "GET"
    })

    const resReview = await sendRequest<IBackendRes<IModelPaginate<IReview>>>({
        url: `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/reviews/${temp[temp.length - 1]}`,
        method: "GET",
        nextOption: {
            next: { tags: ["fetch-all-review-by-company"] }
        },
        queryParams: {
            page: 1,
            size: 100
        }
    })

    if (!res?.data) {
        notFound()
    }

    const rateAll = resReview?.data?.result ?? [];

    return (
        <>
            <BannerCompany
                reviews={rateAll}
                company={res?.data}
                subscriber={subscriber}
                sessions={sessions}
                params={params.slug}
            />
            <div style={{ backgroundColor: "#f7f7f7", padding: "30px 0" }}>
                <Container>
                    <Grid container spacing={2}>
                        <Grid item xs={12} lg={8}>
                            <ActionCompany
                                params={params.slug}
                            />
                            <Box sx={{ my: 2 }} />
                            {children}
                        </Grid>
                        <Grid item xs={12} lg={4}>
                            <Box sx={{ position: "sticky", top: 60, height: { lg: "100vh" } }}>
                                <JobCompany
                                    company={res?.data}
                                />
                            </Box>
                        </Grid>
                    </Grid>
                </Container>
            </div>
        </>

    );
}
