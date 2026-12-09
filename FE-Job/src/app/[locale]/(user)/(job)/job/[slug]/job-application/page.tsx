
import JobApply from "@/components/job/apply";
import { redirect } from "@/navigation";
import { sendRequest } from "@/utils/api";
import { authOptions } from "@/utils/auth";
import { convertSlugUrl } from "@/utils/util";
import { getServerSession } from "next-auth";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }: { params: { slug: string } }) {
    const temp = params?.slug?.split("-");
    const res = await sendRequest<IBackendRes<IJob>>({
        url: `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/jobs/${temp[temp.length - 1]}`,
        method: "GET",
        nextOption: {
            next: { tags: ["fetch-job-byId"] }
        }
    })

    if (!res?.data) {
        notFound()
    }

    const job = res?.data ?? null;


    return {
        title: `Apply for ${job.name} at ${job.company.name} | Exciting Career Opportunity`,
        description: `Submit your application for the ${job.name} position at ${job.company.name}. Explore the best career opportunities and join our team!`,
        openGraph: {
            title: `Apply for the ${job.name} position at ${job.company.name} | JobLand`,
            description: `Apply now for the ${job.name} position at ${job.company.name} and start your career journey at one of Vietnam's leading companies.`,
            url: `https://phuongcuong.click/en/job/${params.slug}/job-application`,
            images: [
                {
                    url: job.company.logo || "https://phuongcuong.click/assets/logo/Artboard 1.png",
                    width: 1200,
                    height: 630,
                    alt: `JobLand - Apply for the ${job.name} position at ${job.company.name}`
                }
            ],
            locale: "en_US",
            siteName: "JobLand"
        }

    };
}

const ApplyJobPage = async ({ params }: { params: { slug: string } }) => {

    const temp = params?.slug?.split("-");

    const sessions = await getServerSession(authOptions);

    if (!sessions?.user) {
        redirect("/login")
    }

    const res = await sendRequest<IBackendRes<IJob>>({
        url: `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/jobs/${temp[temp.length - 1]}`,
        method: "GET",
        nextOption: {
            next: { tags: ["fetch-job-byId"] }
        }
    })

    const resResume = await sendRequest<IBackendRes<IResume>>({
        url: `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/resumes-by-user/${sessions?.user?.id}`,
        method: "GET",
        nextOption: {
            next: { tags: ["fetch-resume-by-user"] }
        },
        headers: {
            'Authorization': `Bearer ${sessions?.access_token}`,
        },
    })

    const resumes = resResume?.data ?? null

    if (!res?.data) {
        notFound()
    }

    return (
        <>
            <JobApply
                job={res?.data}
                resumes={resumes}
                session={sessions}
                params={params.slug}
            />
        </>
    )
}

export default ApplyJobPage;