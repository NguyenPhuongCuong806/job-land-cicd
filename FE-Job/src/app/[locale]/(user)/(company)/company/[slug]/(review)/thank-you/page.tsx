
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
        title: `Thank You for Reviewing ${company.name}`,
        description: `Thank you for sharing your review about ${company.name}. Your feedback will help job seekers gain a better understanding of this company.`,
        openGraph: {
            title: `Thank You for Reviewing ${company.name} | JobLand`,
            description: `Thank you for sharing your feedback on ${company.name}. Your review helps other candidates understand the work environment at the company.`,
            url: `https://phuongcuong.click/en/company/${params.slug}/thank-you`,
            images: [
                {
                    url: company.logo || "https://phuongcuong.click/assets/logo/Artboard 1.png",
                    width: 1200,
                    height: 630,
                    alt: `JobLand - Thank you for reviewing ${company.name}`
                }
            ],
            locale: "en_US",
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