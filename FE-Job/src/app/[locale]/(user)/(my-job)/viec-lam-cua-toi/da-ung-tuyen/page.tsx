import JobApplyComponent from '@/components/my-job/applied';
import { redirect } from '@/navigation';
import { sendRequest } from '@/utils/api';
import { authOptions } from '@/utils/auth';
import { Metadata } from 'next';
import { getServerSession } from 'next-auth';
import React from 'react';

export const metadata: Metadata = {
    title: "Việc Làm Đã Ứng Tuyển | Theo Dõi Tình Trạng Ứng Tuyển",
    description: "Xem danh sách tất cả các công việc mà bạn đã ứng tuyển. Theo dõi tình trạng ứng tuyển và nhận thông báo về các cơ hội nghề nghiệp mới.",
    openGraph: {
        title: "JobLand - Việc Đã Apply | Quản Lý Hồ Sơ Ứng Tuyển",
        description: "Xem các công việc bạn đã apply và theo dõi trạng thái hồ sơ ứng tuyển của mình trên JobLand. Đảm bảo không bỏ lỡ cơ hội nghề nghiệp.",
        url: "https://phuongcuong.click/vi/viec-lam-cua-toi/da-ung-tuyen",
        images: [
            {
                url: "https://phuongcuong.click/assets/logo/Artboard 1.png",
                width: 1200,
                height: 630,
                alt: "JobLand - Việc đã apply của bạn"
            }
        ],
        locale: "vi_VN",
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