import DescriptionCompany from "@/components/company/index.decscription";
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
        title: `${company.name} | Tuyển dụng và Cơ hội Nghề nghiệp`,
        description: `Khám phá cơ hội nghề nghiệp tại ${company.name}. Chúng tôi cung cấp nhiều vị trí hấp dẫn trong lĩnh vực ${company.companyType}. Hãy gia nhập đội ngũ của chúng tôi và phát triển sự nghiệp của bạn.`,
        openGraph: {
            title: `${company.name} | Công ty hàng đầu trên JobLand`,
            description: `Khám phá thông tin chi tiết về ${company.name} và các cơ hội việc làm hấp dẫn tại công ty. Cùng JobLand kết nối với các công ty hàng đầu Việt Nam.`,
            url: `https://phuongcuong.click/vi/cong-ty/${params.slug}`,
            images: [
                {
                    url: company.logo || "https://phuongcuong.click/assets/logo/Artboard 1.png",
                    width: 1200,
                    height: 630,
                    alt: `JobLand - Thông tin chi tiết về công ty ${company.name}`
                }
            ],
            locale: "vi_VN",
            siteName: "JobLand"
        }

    };
}

const CompanyPage = async ({ params }: { params: { slug: string } }) => {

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

    return (
        <>
            <DescriptionCompany
                company={res?.data}
            />
        </>
    )
}

export default CompanyPage;