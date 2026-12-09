
import SubscriberComponent from "@/components/subscriber";
import { redirect } from "@/navigation";
import { sendRequest } from "@/utils/api";
import { authOptions } from "@/utils/auth";
import { Metadata } from "next";
import { getServerSession } from "next-auth";

export const metadata: Metadata = {
    title: "Sign Up for Job Alerts | Latest Career Opportunities",
    description: "Register to receive notifications about the best job opportunities tailored for you. Get the latest career options from top companies.",
    openGraph: {
        title: "JobLand - Register for Job | Career Opportunities Awaiting You",
        description: "Sign up now to receive information about jobs that match your skills and preferences. Discover top career opportunities at JobLand.",
        url: "https://phuongcuong.click/en/subscriber",
        images: [
            {
                url: "https://phuongcuong.click/assets/logo/Artboard 1.png",
                width: 1200,
                height: 630,
                alt: "JobLand - Register for a suitable job"
            }
        ],
        locale: "en_US",
        siteName: "JobLand"
    }

};

const SubscriberPage = async () => {

    const sessions = await getServerSession(authOptions);

    if (!sessions?.user) {
        redirect("/login")
    }


    const resSubscriber = await sendRequest<IBackendRes<ISubscriber>>({
        url: `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/subscribers`,
        method: "GET",
        nextOption: {
            next: { tags: ["fetch-subscriber-user"] }
        },
        headers: {
            'Authorization': `Bearer ${sessions?.access_token}`,
        },
    })

    const res = await sendRequest<IBackendRes<IModelPaginate<ICompany>>>({
        url: `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/companies`,
        method: "GET",
        nextOption: {
            next: { tags: ["fetch-all-company"] }
        },
        queryParams: {
            page: 1,
            size: 100
        }
    })

    const resSkill = await sendRequest<IBackendRes<IModelPaginate<ISkill>>>({
        url: `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/skills`,
        method: "GET",
        nextOption: {
            next: { tags: ["fetch-all-skill"] }
        },
        queryParams: {
            page: 1,
            size: 100
        }
    })

    const companies = res?.data?.result ?? [];
    const skills = resSkill?.data?.result ?? [];
    const subscriber = resSubscriber?.data ?? null;


    return (
        <div>
            <SubscriberComponent
                companies={companies}
                skills={skills}
                subscriber={subscriber}
                session={sessions}
            />
        </div>
    )
}

export default SubscriberPage;