import ReviewComponent from "@/components/company/review";
import { sendRequest } from "@/utils/api";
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
        title: `Đánh giá công ty ${company.name} | Nhận xét và trải nghiệm`,
        description: `Đọc những đánh giá và nhận xét về công ty ${company.name}. Khám phá trải nghiệm làm việc, văn hóa công ty và những điều cần biết trước khi gia nhập.`,
        openGraph: {
            title: `Đánh giá về ${company.name} | JobLand`,
            description: `Tìm hiểu đánh giá từ nhân viên và ứng viên về ${company.name}. Khám phá môi trường làm việc, văn hóa công ty và mức độ hài lòng của nhân viên.`,
            url: `https://phuongcuong.click/vi/cong-ty/${params.slug}/danh-sach-danh-gia`,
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

const ReviewPage = async ({
    params,
    searchParams,
}: {
    params: { slug: string };
    searchParams?: { [key: string]: string | string[] | undefined };
}) => {

    const temp = params?.slug?.split("-");
    const pageCurrent = searchParams?.page ?? 1

    const res = await sendRequest<IBackendRes<IModelPaginate<IReview>>>({
        url: `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/reviews/${temp[temp.length - 1]}`,
        method: "GET",
        nextOption: {
            next: { tags: ["fetch-all-review-by-company"] }
        },
        queryParams: {
            page: pageCurrent,
            size: 10
        }
    })

    const resReview = await sendRequest<IBackendRes<IModelPaginate<IReview>>>({
        url: `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/reviews/${temp[temp.length - 1]}`,
        method: "GET",
        nextOption: {
            next: { tags: ["fetch-all-review-by-company-all"] }
        },
        queryParams: {
            page: 1,
            size: 100
        }
    })

    const page = res?.data?.meta?.page ?? null;
    const totalPage = res?.data?.meta?.pages ?? null;

    const rateAll = resReview?.data?.result ?? [];
    const reviews = res?.data?.result ?? [];

    return (
        <>
            <ReviewComponent
                rateAll={rateAll}
                reviews={reviews}
                page={page}
                totalPage={totalPage}
            />
        </>
    )
}

export default ReviewPage;