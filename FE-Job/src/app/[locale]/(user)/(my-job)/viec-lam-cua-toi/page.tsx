
import JobSaved from "@/components/my-job";
import { redirect } from "@/navigation";
import { sendRequest } from "@/utils/api";
import { authOptions } from "@/utils/auth";
import { Metadata } from "next";
import { getServerSession } from "next-auth";

export const metadata: Metadata = {
    title: "Việc Làm Của Tôi | Quản Lý Các Ứng Tuyển và Cơ Hội Nghề Nghiệp",
    description: "Quản lý tất cả các ứng tuyển của bạn. Xem tình trạng các công việc đã ứng tuyển và theo dõi cơ hội nghề nghiệp của bạn.",
    openGraph: {
        title: "JobLand - Công Việc Của Tôi | Quản Lý Hồ Sơ Nghề Nghiệp",
        description: "Xem và quản lý các công việc bạn đã ứng tuyển. Cập nhật trạng thái và theo dõi tiến độ ứng tuyển của bạn trên JobLand.",
        url: "https://phuongcuong.click/vi/viec-lam-cua-toi",
        images: [
            {
                url: "https://phuongcuong.click/assets/logo/Artboard 1.png",
                width: 1200,
                height: 630,
                alt: "JobLand - Quản lý công việc của tôi"
            }
        ],
        locale: "vi_VN",
        siteName: "JobLand"
    }
};

const MyJobPage = async ({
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

    const res = await sendRequest<IBackendRes<IModelPaginate<IJobInApplied>>>({
        url: `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/user-job`,
        method: "GET",
        nextOption: {
            next: { tags: ["fetch-all-job-saved-client"] }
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
            <JobSaved
                jobs={jobs}
                page={page}
                totalPage={totalPage}
            />
        </div>
    )
}

export default MyJobPage;