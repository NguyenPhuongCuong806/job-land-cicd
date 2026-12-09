import BannerJob from "@/components/job/banner";
import Box from "@mui/material/Box";
import Container from '@mui/material/Container';

export default function Layout({ children }: Readonly<{
    children: React.ReactNode,
}>) {
    return (
        <>
            <div style={{ backgroundColor: "#f7f7f7", position: "relative", display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <BannerJob />
                <Container maxWidth={"lg"} style={{ marginTop: -480, zIndex: 1 }}>
                    {children}
                </Container>
                <Box sx={{ my: 2 }} />
            </div>
        </>
    )
}