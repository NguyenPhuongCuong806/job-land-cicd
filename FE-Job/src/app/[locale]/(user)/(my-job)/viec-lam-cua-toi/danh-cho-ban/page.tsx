
import JobRecommend from "@/components/my-job/recommend";
import { redirect } from "@/navigation";
import { sendRequest } from "@/utils/api";
import { authOptions } from "@/utils/auth";
import { Metadata } from "next";
import { getServerSession } from "next-auth";

export const metadata: Metadata = {
    title: "Việc Làm Dành Cho Bạn | Cơ Hội Nghề Nghiệp Được Cá Nhân Hóa",
    description: "Khám phá những việc làm phù hợp nhất với hồ sơ và sở thích của bạn. Tìm kiếm các cơ hội nghề nghiệp tuyệt vời mà bạn không thể bỏ lỡ.",
    openGraph: {
        title: "JobLand - Việc Gợi Ý | Cơ Hội Nghề Nghiệp Phù Hợp",
        description: "Khám phá các công việc gợi ý dựa trên kỹ năng và sở thích của bạn. Tìm kiếm cơ hội nghề nghiệp phù hợp và bắt đầu hành trình sự nghiệp trên JobLand.",
        url: "https://phuongcuong.click/vi/viec-lam-cua-toi/danh-cho-ban",
        images: [
            {
                url: "https://phuongcuong.click/assets/logo/Artboard 1.png",
                width: 1200,
                height: 630,
                alt: "JobLand - Việc gợi ý nghề nghiệp"
            }
        ],
        locale: "vi_VN",
        siteName: "JobLand"
    }

};

const JobRecommendPage = async ({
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
        url: `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/subscribers/job`,
        method: "GET",
        nextOption: {
            next: { tags: ["fetch-all-job-recommend-client"] }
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
            <JobRecommend
                jobs={jobs}
                page={page}
                totalPage={totalPage}
            />
        </div>
    )
}

export default JobRecommendPage;