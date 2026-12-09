import TabMyJob from "@/components/my-job/tab.my.job";
import Box from "@mui/material/Box";

export default function MyJobLayout({
    children,
    params: { locale }
}: {
    children: React.ReactNode;
    params: { locale: string };
}) {
    return (
        <div style={{ backgroundColor: "#f7f7f7" }}>
            <TabMyJob />
            <div>
                {children}
            </div>
            <Box sx={{ py: 1 }} />
        </div>
    )
}