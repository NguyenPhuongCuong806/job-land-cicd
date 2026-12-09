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
        title: `${company.name} | Careers and Job Opportunities`,
        description: `Explore career opportunities at ${company.name}. We offer various exciting positions in the ${company.companyType} field. Join our team and develop your career.`,
        openGraph: {
            title: `${company.name} | Leading Company on JobLand`,
            description: `Discover detailed information about ${company.name} and exciting job opportunities at the company. Connect with top companies in Vietnam through JobLand.`,
            url: `https://phuongcuong.click/en/company/${params.slug}`,
            images: [
                {
                    url: company.logo || "https://phuongcuong.click/assets/logo/Artboard 1.png",
                    width: 1200,
                    height: 630,
                    alt: `JobLand - Detailed information about ${company.name}`
                }
            ],
            locale: "en_US",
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