
import JobSaved from "@/components/my-job";
import { redirect } from "@/navigation";
import { sendRequest } from "@/utils/api";
import { authOptions } from "@/utils/auth";
import { Metadata } from "next";
import { getServerSession } from "next-auth";

export const metadata: Metadata = {
    title: "My Jobs | Manage Your Applications and Career Opportunities",
    description: "Manage all your job applications. View the status of your applied jobs and track your career opportunities.",
    openGraph: {
        title: "JobLand - My Jobs | Manage Your Career Progress",
        description: "View and manage the jobs you have applied for. Track your application status and progress on JobLand.",
        url: "https://phuongcuong.click/en/my-job",
        images: [
            {
                url: "https://phuongcuong.click/assets/logo/Artboard 1.png",
                width: 1200,
                height: 630,
                alt: "JobLand - Manage your job applications"
            }
        ],
        locale: "en_US",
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