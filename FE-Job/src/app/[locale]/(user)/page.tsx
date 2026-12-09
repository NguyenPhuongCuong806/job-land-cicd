import HomeComponent from "@/components/home";
import BannerHome from "@/components/home/banner";
import { sendRequest } from "@/utils/api";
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

const UserPage = async () => {


    const res = await sendRequest<IBackendRes<IModelPaginate<ICompany>>>({
        url: `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/companies/is-active`,
        method: "GET",
        nextOption: {
            next: { tags: ["fetch-all-company-is-active"] }
        },
        queryParams: {
            page: 1,
            size: 9,
        }
    })


    const resJob = await sendRequest<IBackendRes<IModelPaginate<IJob>>>({
        url: `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/jobs`,
        method: "GET",
        nextOption: {
            next: { tags: ["fetch-all-job"] }
        },
        queryParams: {
            page: 1,
            size: 9,
            sort: 'endDate,desc'
        }
    })

    const resCompany = await sendRequest<IBackendRes<IModelPaginate<ICompany>>>({
        url: `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/companies/is-active`,
        method: "GET",
        nextOption: {
            next: { tags: ["fetch-all-company-is-active"] }
        },
        queryParams: {
            page: 1,
            size: 100
        }
    })

    const resSkill = await sendRequest<IBackendRes<IModelPaginate<ISkill>>>({
        url: `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/skills`,
        method: "GET",
        nextOption: {
            next: { tags: ["fetch-all-skill"] }
        },
        queryParams: {
            page: 1,
            size: 100
        }
    })

    const companies = res?.data?.result ?? [];
    const jobs = resJob?.data?.result ?? [];

    const skills = resSkill?.data?.result ? resSkill?.data?.result.map(item => {
        return { type: "Skill and Title", label: item.name };
    }) : [];

    const company = resCompany?.data?.result ? resCompany?.data?.result.map(item => {
        return { type: "Company", label: item.name };
    }) : [];

    const objSearch = [...skills, ...company];
    const skillSuggest = resSkill?.data?.result.splice(0, 9) ?? [];

    return (
        <div>
            <BannerHome
                objSearch={objSearch}
                skillSuggest={skillSuggest}
            />
            <HomeComponent
                companies={companies}
                jobs={jobs}
            />
        </div>
    )
}

export default UserPage;