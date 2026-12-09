import JobInfoComponent from "@/components/job";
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
        title: `${job.name} at ${job.company.name} | Exciting Career Opportunity`,
        description: `Learn more about the ${job.name} position at ${job.company.name}. Apply now to not miss out on working at one of the top companies.`,
        openGraph: {
            title: `${job.name} at ${job.company.name} | JobLand`,
            description: `Discover the details of the ${job.name} position at ${job.company.name}. Apply now and start your career at one of the leading companies in the industry.`,
            url: `https://phuongcuong.click/en/job/${params.slug}`,
            images: [
                {
                    url: job.company.logo || "https://phuongcuong.click/assets/logo/Artboard 1.png",
                    width: 1200,
                    height: 630,
                    alt: `JobLand - ${job.name} at ${job.company.name}`
                }
            ],
            locale: "en_US",
            siteName: "JobLand"
        }
    };
}

const JobPage = async ({ params }: { params: { slug: string } }) => {

    const temp = params?.slug?.split("-");
    const sessions = await getServerSession(authOptions);
    let resumeJob: IJobApplied | null = null;
    let jobSave: IJobInApplied | null = null;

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

    const resCompany = await sendRequest<IBackendRes<ICompany>>({
        url: `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/companies/${res?.data?.company?.id}`,
        method: "GET",
        nextOption: {
            next: { tags: ["fetch-company-byId"] }
        }
    })

    const company = resCompany?.data ?? null;

    if (sessions?.user) {
        const res = await sendRequest<IBackendRes<IJobApplied>>({
            url: `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/resume-apply-job-client`,
            method: "POST",
            body: {
                email: sessions?.user?.email,
                job: {
                    id: temp[temp.length - 1]
                }
            },
            nextOption: {
                next: { tags: ["fetch-resume-apply-job-by-email"] }
            },
            headers: {
                'Authorization': `Bearer ${sessions?.access_token}`,
            },
        })

        resumeJob = res?.data ?? null;

        const resJobSave = await sendRequest<IBackendRes<IJobInApplied>>({
            url: `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/user-job/${sessions?.user?.id}/${temp[temp.length - 1]}`,
            method: "GET",
            nextOption: {
                next: { tags: ["fetch-a-job-saved-client"] }
            },
            headers: {
                'Authorization': `Bearer ${sessions?.access_token}`,
            },
        })

        jobSave = resJobSave?.data ?? null;

    }


    return (
        <>
            <JobInfoComponent
                job={res?.data}
                params={params.slug}
                resumeJob={resumeJob}
                company={company}
                jobSave={jobSave}
                session={sessions}
            />
        </>
    )
}

export default JobPage;