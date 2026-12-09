import FooterComponent from "@/components/footer/footer.component";
import HeaderComponent from "@/components/header/header.component";
import { getTranslations } from "next-intl/server";

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }) {
    const t = await getTranslations({ locale, namespace: 'metadata.home' });

    return {
        title: t('title'),
        description: t('description'),
        openGraph: {
            title: t('openGraph.title'),
            description: t('openGraph.description'),
            url: t('openGraph.url'),
            type: 'website',
            images: [
                {
                    url: t('openGraph.images.url'),
                    width: 1200,
                    height: 630,
                    alt: t('openGraph.images.alt')
                }
            ],
            locale: locale === 'vi' ? 'vi_VN' : 'en_US',
            siteName: 'JobLand'
        }
    };
}

const UserLayout = ({
    children,
    params: { locale }
}: {
    children: React.ReactNode;
    params: { locale: string };
}) => {
    return (
        <>
            <HeaderComponent />
            {children}
            <FooterComponent />
        </>
    )
}

export default UserLayout;