import ReviewWriteComponent from "@/components/company/review/write.review";
import { redirect } from "@/navigation";
import { sendRequest } from "@/utils/api";
import { authOptions } from "@/utils/auth";
import { getServerSession } from "next-auth";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }: { params: { slug: string } }) {
    const temp = params?.slug?.split("-");
    const res = await sendRequest<IBackendRes<ICompany>>({
        url: `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/companies/${temp[temp.length - 1]}`,
        method: "GET",
        nextOption: {
            next: { tags: ["fetch-company-byId"] }
        }
    })

    if (!res?.data) {
        notFound()
    }

    const company = res?.data ?? null;

    return {
        title: `Viết Đánh Giá Công Ty ${company.name} | Chia Sẻ Trải Nghiệm Làm Việc`,
        description: `Chia sẻ đánh giá và trải nghiệm của bạn về Công Ty ${company.name}. Giúp những người tìm việc hiểu rõ hơn về văn hóa công ty và môi trường làm việc tại đây.`,
        openGraph: {
            title: `Đánh giá về ${company.name} | JobLand`,
            description: `Tìm hiểu các đánh giá từ nhân viên và ứng viên về công ty ${company.name}. Khám phá môi trường làm việc và văn hóa công ty để đưa ra lựa chọn tốt nhất cho sự nghiệp của bạn.`,
            url: `https://phuongcuong.click/vi/cong-ty/${params.slug}/danh-gia`,
            images: [
                {
                    url: company.logo || "https://phuongcuong.click/assets/logo/Artboard 1.png",
                    width: 1200,
                    height: 630,
                    alt: `JobLand - Đánh giá về ${company.name}`
                }
            ],
            locale: "vi_VN",
            siteName: "JobLand"
        }

    };
}

const ReviewPage = async ({ params }: { params: { slug: string } }) => {

    const temp = params?.slug?.split("-");

    const sessions = await getServerSession(authOptions);

    if (!sessions?.user) {
        redirect("/dang-nhap")
    }

    const res = await sendRequest<IBackendRes<ICompany>>({
        url: `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/companies/${temp[temp.length - 1]}`,
        method: "GET",
        nextOption: {
            next: { tags: ["fetch-company-byId"] }
        }
    })

    if (!res?.data) {
        notFound()
    }

    const company = res?.data ?? null;

    return (
        <div>
            <ReviewWriteComponent
                session={sessions}
                company={company}
                params={params.slug}
            />
        </div>
    )
}

export default ReviewPage;