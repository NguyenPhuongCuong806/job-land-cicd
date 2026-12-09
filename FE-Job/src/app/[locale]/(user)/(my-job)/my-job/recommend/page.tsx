import JobRecommend from "@/components/my-job/recommend";
import { redirect } from "@/navigation";
import { sendRequest } from "@/utils/api";
import { authOptions } from "@/utils/auth";
import { Metadata } from "next";
import { getServerSession } from "next-auth";

export const metadata: Metadata = {
    title: "Jobs Tailored for You | Personalized Career Opportunities",
    description: "Discover the best job opportunities that match your profile and interests. Explore exciting career options that you can't afford to miss.",
    openGraph: {
        title: "JobLand - Job Suggestions | Career Opportunities Tailored to You",
        description: "Explore job suggestions based on your skills and preferences. Find suitable career opportunities and start your career journey on JobLand.",
        url: "https://phuongcuong.click/en/my-job/recommend",
        images: [
            {
                url: "https://phuongcuong.click/assets/logo/Artboard 1.png",
                width: 1200,
                height: 630,
                alt: "JobLand - Career suggestions tailored to you"
            }
        ],
        locale: "en_US",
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