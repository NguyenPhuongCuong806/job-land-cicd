import LoginComponent from "@/components/auth/login";
import { redirect } from "@/navigation";
import { authOptions } from "@/utils/auth";
import { Metadata } from "next";
import { getServerSession } from "next-auth";

export const metadata: Metadata = {
    title: "Đăng Nhập Tài Khoản | Kết Nối Với Cơ Hội Nghề Nghiệp",
    description: "Đăng nhập để truy cập vào tài khoản của bạn và khám phá hàng ngàn việc làm phù hợp. Không bỏ lỡ bất kỳ cơ hội nào!",
    openGraph: {
        title: "JobLand - Đăng nhập | Truy cập tài khoản của bạn",
        description: "Đăng nhập vào tài khoản JobLand của bạn để khám phá các cơ hội việc làm hàng đầu và quản lý hồ sơ cá nhân. Tham gia cùng hàng nghìn người tìm việc hôm nay.",
        url: "https://phuongcuong.click/vi/dang-nhap",
        images: [
            {
                url: "https://phuongcuong.click/assets/logo/Artboard 1.png",
                width: 1200,
                height: 630,
                alt: "JobLand - Đăng nhập vào nền tảng nghề nghiệp của bạn"
            }
        ],
        locale: "vi_VN",
        siteName: "JobLand"
    }
};

const LoginPage = async () => {

    const session = await getServerSession(authOptions);
    if (session?.user) {
        redirect("/")
    }

    const error = session?.error ?? null;

    return (
        <div>
            <LoginComponent
                error={error}
            />
        </div>
    )
}

export default LoginPage;