import ProfileIndex from '@/components/profile';
import ManagerCV from '@/components/profile/managerCV';
import ManageSkill from '@/components/profile/manageSkill';
import { redirect } from '@/navigation';
import { sendRequest } from '@/utils/api';
import { authOptions } from '@/utils/auth';
import Box from '@mui/material/Box';
import { Metadata } from 'next';
import { getServerSession } from 'next-auth';
import React from 'react';

// export const metadata: Metadata = {
//     title: "Hồ Sơ Cá Nhân | Quản Lý Thông Tin Người Dùng",
//     description: "Xem và cập nhật hồ sơ cá nhân của bạn. Quản lý thông tin, kinh nghiệm và kỹ năng để tối ưu hóa cơ hội nghề nghiệp của bạn."
// };

export async function generateMetadata({ params }: { params: { slug: string } }) {
    const sessions = await getServerSession(authOptions);

    if (!sessions?.user) {
        redirect("/login")
    }

    const res = await sendRequest<IBackendRes<IUser>>({
        url: `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/users/${sessions?.user?.id}`,
        method: "GET",
        nextOption: {
            next: { tags: ["fetch-user-byId"] }
        },
        headers: {
            'Authorization': `Bearer ${sessions?.access_token}`,
        },
    })

    const user = res?.data ?? null;

    return {
        title: "Hồ Sơ Cá Nhân | Quản Lý Thông Tin Người Dùng",
        description: "Xem và cập nhật hồ sơ cá nhân của bạn. Quản lý thông tin, kinh nghiệm và kỹ năng để tối ưu hóa cơ hội nghề nghiệp của bạn.",
        openGraph: {
            title: "JobLand - Hồ Sơ Cá Nhân | Quản Lý Thông Tin Nghề Nghiệp",
            description: "Xem và chỉnh sửa hồ sơ cá nhân của bạn trên JobLand. Cập nhật thông tin nghề nghiệp và theo dõi các cơ hội nghề nghiệp phù hợp.",
            url: "https://phuongcuong.click/vi/thong-tin-ca-nhan",
            images: [
                {
                    url: `https://phuongcuong.click/storage/avatar/${user?.avatar}`,
                    width: 1200,
                    height: 630,
                    alt: "JobLand - Hồ sơ cá nhân của bạn"
                }
            ],
            locale: "vi_VN",
            siteName: "JobLand"
        }

    };

}

const ProfilePage = async () => {

    const sessions = await getServerSession(authOptions);

    if (!sessions?.user) {
        redirect("/login")
    }

    const res = await sendRequest<IBackendRes<IUser>>({
        url: `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/users/${sessions?.user?.id}`,
        method: "GET",
        nextOption: {
            next: { tags: ["fetch-user-byId"] }
        },
        headers: {
            'Authorization': `Bearer ${sessions?.access_token}`,
        },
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


    const user = res?.data ?? null;
    const resumes = resResume?.data ?? null
    const skills = resSkill?.data?.result ?? [];
    const subscriber = resSubscriber?.data ?? null;

    return (
        <>
            <ProfileIndex
                user={user}
            />
            <Box sx={{ my: 2 }} />
            <ManageSkill
                skills={skills}
                session={sessions}
                subscriber={subscriber}
            />
            <Box sx={{ my: 2 }} />
            <ManagerCV
                resumes={resumes}
            />
        </>
    )
}
export default ProfilePage;