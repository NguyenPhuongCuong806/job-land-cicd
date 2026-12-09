import ThankYouComponent from "@/components/job/thankyou";
import { redirect } from "@/navigation";
import { sendRequest } from "@/utils/api";
import { authOptions } from "@/utils/auth";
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
        title: `Cảm ơn bạn đã ứng tuyển ${job.name} tại ${job.company.name}`,
        description: `Cảm ơn bạn đã nộp đơn ứng tuyển cho vị trí ${job.name} tại ${job.company.name}. Chúng tôi sẽ xem xét hồ sơ của bạn và liên hệ sớm nhất có thể!`,
        openGraph: {
            title: `Cảm ơn bạn đã ứng tuyển vào vị trí ${job.name} tại ${job.company.name} | JobLand`,
            description: `Cảm ơn bạn đã nộp đơn cho vị trí ${job.name} tại ${job.company.name}. Chúng tôi sẽ xem xét hồ sơ của bạn và liên hệ nếu phù hợp với yêu cầu công việc.`,
            url: `https://phuongcuong.click/vi/job/${params.slug}/cam-on`,
            images: [
                {
                    url: job.company.logo || "https://phuongcuong.click/assets/logo/Artboard 1.png",
                    width: 1200,
                    height: 630,
                    alt: `JobLand - Cảm ơn bạn đã ứng tuyển vào vị trí ${job.name} tại ${job.company.name}`
                }
            ],
            locale: "vi_VN",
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