import RegisterComponent from "@/components/auth/register";
import { redirect } from "@/navigation";
import { authOptions } from "@/utils/auth";
import { Metadata } from "next";
import { getServerSession } from "next-auth";

export const metadata: Metadata = {
    title: "Đăng Ký Tài Khoản | Bắt Đầu Hành Trình Nghề Nghiệp của Bạn",
    description: "Đăng ký ngay để truy cập vào hàng ngàn cơ hội việc làm và phát triển sự nghiệp của bạn. Gia nhập cộng đồng chúng tôi và tìm kiếm công việc phù hợp với bạn.",
    openGraph: {
        title: "JobLand - Đăng Ký | Tạo Tài Khoản Mới",
        description: "Đăng ký tài khoản JobLand của bạn để khám phá các cơ hội việc làm hàng đầu và quản lý hồ sơ nghề nghiệp. Tham gia cùng hàng nghìn người tìm việc ngay hôm nay.",
        url: "https://phuongcuong.click/vi/dang-ky",
        images: [
            {
                url: "https://phuongcuong.click/assets/logo/Artboard 1.png",
                width: 1200,
                height: 630,
                alt: "JobLand - Đăng ký vào nền tảng nghề nghiệp của bạn"
            }
        ],
        locale: "vi_VN",
        siteName: "JobLand"
    }
};

const RegisterPage = async () => {

    const session = await getServerSession(authOptions);
    if (session?.user) {
        redirect("/")
    }

    return (
        <div>
            <RegisterComponent />
        </div>
    )
}

export default RegisterPage;