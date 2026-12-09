import Box from "@mui/material/Box";

export default function ProfileLayout({
    children,
    params: { locale }
}: {
    children: React.ReactNode;
    params: { locale: string };
}) {
    return (
        <div style={{ backgroundColor: "#f7f7f7" }}>
            {children}
            <Box sx={{ py: 1 }} />
        </div>
    )
}