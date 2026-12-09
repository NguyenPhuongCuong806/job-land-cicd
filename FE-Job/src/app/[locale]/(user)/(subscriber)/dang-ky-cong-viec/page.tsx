
import SubscriberComponent from "@/components/subscriber";
import { redirect } from "@/navigation";
import { sendRequest } from "@/utils/api";
import { authOptions } from "@/utils/auth";
import { Metadata } from "next";
import { getServerSession } from "next-auth";

export const metadata: Metadata = {
    title: "Đăng Ký Nhận Công Việc | Cơ Hội Nghề Nghiệp Mới Nhất",
    description: "Đăng ký để nhận thông báo về những công việc phù hợp nhất với bạn. Nhận các cơ hội nghề nghiệp mới nhất từ các công ty hàng đầu.",
    openGraph: {
        title: "JobLand - Đăng Ký Công Việc | Cơ Hội Nghề Nghiệp Đang Chờ Bạn",
        description: "Đăng ký ngay để nhận thông tin về các công việc phù hợp với kỹ năng và sở thích của bạn. Khám phá cơ hội nghề nghiệp hàng đầu tại JobLand.",
        url: "https://phuongcuong.click/vi/dang-ky-cong-viec",
        images: [
            {
                url: "https://phuongcuong.click/assets/logo/Artboard 1.png",
                width: 1200,
                height: 630,
                alt: "JobLand - Đăng ký công việc phù hợp"
            }
        ],
        locale: "vi_VN",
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