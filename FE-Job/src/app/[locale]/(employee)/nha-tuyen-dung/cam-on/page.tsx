import ThankYouRegisterCompany from "@/components/employee/thankyou.register";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Cảm Ơn Bạn Đã Đăng Ký | Nhà Tuyển Dụng",
    description: "Cảm ơn bạn đã đăng ký trở thành nhà tuyển dụng. Chúng tôi sẽ xem xét thông tin của bạn và liên hệ sớm nhất có thể. Hãy chuẩn bị để tìm kiếm những ứng viên tài năng cho công ty của bạn!",
    openGraph: {
        title: "Cảm ơn đã đăng ký nhà tuyển dụng | JobLand",
        description: "Cảm ơn bạn đã đăng ký trở thành nhà tuyển dụng trên JobLand! Bạn có thể bắt đầu đăng tuyển công việc và tìm kiếm ứng viên phù hợp ngay hôm nay.",
        url: "https://phuongcuong.click/vi/nha-tuyen-dung/cam-on",
        images: [
            {
                url: "https://phuongcuong.click/assets/logo/Artboard 1.png",
                width: 1200,
                height: 630,
                alt: "JobLand - Cảm ơn bạn đã đăng ký làm nhà tuyển dụng"
            }
        ],
        locale: "vi_VN",
        siteName: "JobLand"
    }

};

const ThankYouRegisterCompanyPage = async ({ params }: { params: { slug: string } }) => {

    return (
        <div>
            <ThankYouRegisterCompany />
        </div>
    )
}

export default ThankYouRegisterCompanyPage;