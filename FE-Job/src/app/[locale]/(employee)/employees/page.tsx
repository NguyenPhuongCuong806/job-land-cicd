import HireComponent from "@/components/employee";
import { Metadata } from "next";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";

export const metadata: Metadata = {
    title: "Register as an Employer | Find Top Talent",
    description: "Sign up now to become an employer and search for talented candidates for your company. Leverage our platform to easily manage your recruitment opportunities.",
    openGraph: {
        title: "Register as an Employer | JobLand",
        description: "Become an employer on JobLand and post your job opportunities. Reach thousands of talented candidates and find the right employees for your company.",
        url: "https://phuongcuong.click/en/employees",
        images: [
            {
                url: "https://phuongcuong.click/assets/logo/Artboard 1.png", // Or company logo if available
                width: 1200,
                height: 630,
                alt: "JobLand - Register as an employer"
            }
        ],
        locale: "en_US",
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