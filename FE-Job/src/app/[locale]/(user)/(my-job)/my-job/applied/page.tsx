import JobApplyComponent from '@/components/my-job/applied';
import { redirect } from '@/navigation';
import { sendRequest } from '@/utils/api';
import { authOptions } from '@/utils/auth';
import { Metadata } from 'next';
import { getServerSession } from 'next-auth';
import React from 'react';

export const metadata: Metadata = {
    title: "Applied Jobs | Track Your Application Status",
    description: "View the list of all jobs you have applied for. Keep track of your application status and receive updates on new career opportunities.",
    openGraph: {
        title: "JobLand - Jobs Applied | Manage Your Job Applications",
        description: "View the jobs you have applied for and track the status of your applications on JobLand. Stay updated with your career progress.",
        url: "https://phuongcuong.click/en/my-job/applied",
        images: [
            {
                url: "https://phuongcuong.click/assets/logo/Artboard 1.png",
                width: 1200,
                height: 630,
                alt: "JobLand - Jobs you have applied for"
            }
        ],
        locale: "en_US",
        siteName: "JobLand"
    }
};

const ApplyPage = async ({
    params,
    searchParams,
}: {
    params: { slug: string };
    searchParams?: { [key: string]: string | string[] | undefined };
}) => {

    const sessions = await getServerSession(authOptions);
    const pageCurrent = searchParams?.page ?? 1

    if (!sessions?.user) {
        redirect("/login");
    }

    const res = await sendRequest<IBackendRes<IModelPaginate<IJobApplied>>>({
        url: `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/resume-apply-job-client`,
        method: "GET",
        nextOption: {
            next: { tags: ["fetch-resume-apply-job-by-client"] }
        },
        headers: {
            'Authorization': `Bearer ${sessions?.access_token}`,
        },
        queryParams: {
            page: pageCurrent,
            size: 9
        }
    })

    const jobs = res?.data?.result ?? []
    const page = res?.data?.meta?.page ?? null;
    const totalPage = res?.data?.meta?.pages ?? null;
    return (
        <div>
            <JobApplyComponent
                jobs={jobs}
                page={page}
                totalPage={totalPage}
            />
        </div>
    )
}
export default ApplyPage;