import Container from "@mui/material/Container";
import Box from "@mui/material/Box";

export default function SubscriberLayout({
    children,
    params: { locale }
}: {
    children: React.ReactNode;
    params: { locale: string };
}) {
    return (
        <div style={{ backgroundColor: "#f7f7f7" }}>
            <Box sx={{ py: 1 }} />
            <Container >
                {children}
            </Container>
            <Box sx={{ py: 1 }} />
        </div>
    )
}