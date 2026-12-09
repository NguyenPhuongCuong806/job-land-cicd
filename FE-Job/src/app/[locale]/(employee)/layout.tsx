import FooterComponent from "@/components/footer/footer.component";
import HeaderEmployeeComponent from "@/components/header/employees/header.employee";

const EmployeeLayout = ({
    children,
    params: { locale }
}: {
    children: React.ReactNode;
    params: { locale: string };
}) => {
    return (
        <>
            <HeaderEmployeeComponent />
            {children}
            <FooterComponent />
        </>
    )
}

export default EmployeeLayout;