
import LoginComponent from "@/components/auth/login";
import { redirect } from "@/navigation";
import { authOptions } from "@/utils/auth";
import { Metadata } from "next";
import { getServerSession } from "next-auth";

export const metadata: Metadata = {
    title: "Login to Your Account | Connect with Career Opportunities",
    description: "Log in to access your account and explore thousands of suitable job opportunities. Don't miss any chances!",
    openGraph: {
        title: "JobLand - Login | Access Your Account",
        description: "Log in to your JobLand account to explore top job opportunities and manage your profile. Join thousands of job seekers today.",
        url: "https://phuongcuong.click/en/login",
        images: [
            {
                url: "https://phuongcuong.click/assets/logo/Artboard 1.png",
                width: 1200,
                height: 630,
                alt: "JobLand - Log in to your career platform"
            }
        ],
        locale: "en_US",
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