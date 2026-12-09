import JobApply from "@/components/job/apply";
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
        title: `Ứng tuyển ${job.name} tại ${job.company.name} | Cơ hội nghề nghiệp hấp dẫn`,
        description: `Nộp đơn ứng tuyển cho vị trí ${job.name} tại ${job.company.name}. Khám phá cơ hội nghề nghiệp tốt nhất và gia nhập đội ngũ của chúng tôi!`,
        openGraph: {
            title: `Ứng tuyển cho vị trí ${job.name} tại ${job.company.name} | JobLand`,
            description: `Ứng tuyển ngay cho công việc ${job.name} tại ${job.company.name} và bắt đầu hành trình sự nghiệp của bạn tại một trong những công ty hàng đầu Việt Nam.`,
            url: `https://phuongcuong.click/vi/job/${params.slug}/ung-tuyen-cong-viec`,
            images: [
                {
                    url: job.company.logo || "https://phuongcuong.click/assets/logo/Artboard 1.png",
                    width: 1200,
                    height: 630,
                    alt: `JobLand - Ứng tuyển cho vị trí ${job.name} tại ${job.company.name}`
                }
            ],
            locale: "vi_VN",
            siteName: "JobLand"
        }

    };
}

const ApplyJobPage = async ({ params }: { params: { slug: string } }) => {

    const temp = params?.slug?.split("-");

    const sessions = await getServerSession(authOptions);

    if (!sessions?.user) {
        redirect("/dang-nhap")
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