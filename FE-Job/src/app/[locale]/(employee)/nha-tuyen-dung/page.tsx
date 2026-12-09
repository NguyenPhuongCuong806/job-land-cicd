import HireComponent from "@/components/employee";
import { Metadata } from "next";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";

export const metadata: Metadata = {
    title: "Đăng Ký Trở Thành Nhà Tuyển Dụng | Tìm Kiếm Tài Năng",
    description: "Đăng ký ngay để trở thành nhà tuyển dụng và tìm kiếm những ứng viên tài năng cho công ty của bạn. Tận dụng nền tảng của chúng tôi để dễ dàng quản lý các cơ hội tuyển dụng.",
    openGraph: {
        title: "Đăng Ký Là Nhà Tuyển Dụng | JobLand",
        description: "Trở thành nhà tuyển dụng trên JobLand và đăng tuyển các cơ hội nghề nghiệp. Tiếp cận hàng ngàn ứng viên tài năng và tìm kiếm nhân sự phù hợp với công ty của bạn.",
        url: "https://phuongcuong.click/vi/nha-tuyen-dung",
        images: [
            {
                url: "https://phuongcuong.click/assets/logo/Artboard 1.png", // Hoặc logo công ty nếu có
                width: 1200,
                height: 630,
                alt: "JobLand - Đăng ký làm nhà tuyển dụng"
            }
        ],
        locale: "vi_VN",
        siteName: "JobLand"
    }

};

const EmployeesPage = () => {
    return (
        <div>
            <Box sx={{
                background: 'linear-gradient(269.85deg, #54151C 0%, #121212 54.89%)'
            }}>
                <Container maxWidth={"lg"}>
                    <HireComponent />
                </Container>
            </Box>
        </div>
    )
}

export default EmployeesPage;