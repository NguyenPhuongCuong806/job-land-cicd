
import ThankYouComponent from "@/components/job/thankyou";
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
        title: `Thank You for Applying for ${job.name} at ${job.company.name}`,
        description: `Thank you for submitting your application for the ${job.name} position at ${job.company.name}. We will review your application and get back to you as soon as possible!`,
        openGraph: {
            title: `Thank You for Applying for the ${job.name} Position at ${job.company.name} | JobLand`,
            description: `Thank you for applying for the ${job.name} position at ${job.company.name}. We will review your profile and reach out if it matches the job requirements.`,
            url: `https://phuongcuong.click/en/job/${params.slug}/thank-you`,
            images: [
                {
                    url: job.company.logo || "https://phuongcuong.click/assets/logo/Artboard 1.png",
                    width: 1200,
                    height: 630,
                    alt: `JobLand - Thank you for applying for the ${job.name} position at ${job.company.name}`
                }
            ],
            locale: "en_US",
            siteName: "JobLand"
        }

    };
}


const ThankYouApply = async ({ params }: { params: { slug: string } }) => {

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

    if (!res?.data) {
        notFound()
    }

    const job = res?.data ?? null;

    return (
        <>
            <ThankYouComponent
                job={job}
                sessions={sessions}
            />
        </>
    )
}

export default ThankYouApply;