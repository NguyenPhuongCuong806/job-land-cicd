import ThankYouRegisterCompany from "@/components/employee/thankyou.register";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Thank You for Registering | Employer",
    description: "Thank you for registering as an employer. We will review your information and get in touch with you as soon as possible. Get ready to find top talent for your company!",
    openGraph: {
        title: "Thank You for Registering as an Employer | JobLand",
        description: "Thank you for registering as an employer on JobLand! You can start posting job opportunities and finding the right candidates today.",
        url: "https://phuongcuong.click/en/employees/thank-you",
        images: [
            {
                url: "https://phuongcuong.click/assets/logo/Artboard 1.png", // Or company logo if available
                width: 1200,
                height: 630,
                alt: "JobLand - Thank you for registering as an employer"
            }
        ],
        locale: "en_US",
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