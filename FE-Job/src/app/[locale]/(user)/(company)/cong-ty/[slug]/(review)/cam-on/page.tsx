import ThankYouReviewComponent from "@/components/company/review/thankyou.review";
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
        title: `Cảm Ơn Bạn Đã Viết Đánh Giá cho ${company.name}`,
        description: `Cảm ơn bạn đã chia sẻ đánh giá của mình về Công Ty ${company.name}. Những ý kiến của bạn sẽ giúp những người tìm việc có cái nhìn tốt hơn về công ty này.`,
        openGraph: {
            title: `Cảm ơn bạn đã đánh giá ${company.name} | JobLand`,
            description: `Cảm ơn bạn đã chia sẻ ý kiến về ${company.name}. Đánh giá của bạn giúp ứng viên có cái nhìn rõ hơn về môi trường làm việc tại công ty.`,
            url: `https://phuongcuong.click/vi/cong-ty/${params.slug}/cam-on`,
            images: [
                {
                    url: company.logo || "https://phuongcuong.click/assets/logo/Artboard 1.png",
                    width: 1200,
                    height: 630,
                    alt: `JobLand - Cảm ơn bạn đã đánh giá ${company.name}`
                }
            ],
            locale: "vi_VN",
            siteName: "JobLand"
        }

    };
}

const ThankYouReviewPage = async ({ params }: { params: { slug: string } }) => {

    const temp = params?.slug?.split("-");

    const sessions = await getServerSession(authOptions);

    if (!sessions?.user) {
        redirect("/login")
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
            <ThankYouReviewComponent
                company={company}
                params={params.slug}
            />
        </div>
    )
}

export default ThankYouReviewPage;