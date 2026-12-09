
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
        title: `Write Review for ${company.name} | Share Your Work Experience`,
        description: `Share your reviews and experiences about ${company.name}. Help job seekers gain insights into the company culture and work environment here.`,
        openGraph: {
            title: `Reviews for ${company.name} | JobLand`,
            description: `Read employee and candidate reviews for ${company.name}. Discover the company culture and work environment to make the best career decision.`,
            url: `https://phuongcuong.click/en/company/${params.slug}/review`,
            images: [
                {
                    url: company.logo || "https://phuongcuong.click/assets/logo/Artboard 1.png",
                    width: 1200,
                    height: 630,
                    alt: `JobLand - Reviews for ${company.name}`
                }
            ],
            locale: "en_US",
            siteName: "JobLand"
        }

    };
}

const ReviewPage = async ({ params }: { params: { slug: string } }) => {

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
            <ReviewWriteComponent
                session={sessions}
                company={company}
                params={params.slug}
            />
        </div>
    )
}

export default ReviewPage;