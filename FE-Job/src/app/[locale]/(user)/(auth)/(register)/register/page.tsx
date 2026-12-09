import RegisterComponent from "@/components/auth/register";
import { redirect } from "@/navigation";
import { authOptions } from "@/utils/auth";
import { Metadata } from "next";
import { getServerSession } from "next-auth";

export const metadata: Metadata = {
    title: "Register Your Account | Start Your Career Journey",
    description: "Sign up now to access thousands of job opportunities and develop your career. Join our community and find the perfect job for you.",
    openGraph: {
        title: "JobLand - Register | Create Your Account",
        description: "Register for your JobLand account to explore top job opportunities and manage your career profile. Join thousands of job seekers today.",
        url: "https://phuongcuong.click/en/register",
        images: [
            {
                url: "https://phuongcuong.click/assets/logo/Artboard 1.png",
                width: 1200,
                height: 630,
                alt: "JobLand - Register to your career platform"
            }
        ],
        locale: "en_US",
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