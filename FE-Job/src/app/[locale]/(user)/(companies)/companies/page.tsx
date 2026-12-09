import CompaniesComponent from "@/components/companies";
import BannerHome from "@/components/home/banner";
import NotFoundSearch from "@/components/share/search.notfound";
import { sendRequest } from "@/utils/api";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Company List | Top Companies in Vietnam",
    description: "Discover top companies in Vietnam. Learn about workplace culture, career opportunities, and benefits from reputable employers.",
    openGraph: {
        title: "JobLand - Company List | Discover Career Opportunities",
        description: "Explore a list of top companies hiring in Vietnam. Find jobs and connect with career opportunities that match your skills.",
        url: "https://phuongcuong.click/en/companies",
        images: [
            {
                url: "https://phuongcuong.click/assets/logo/Artboard 1.png",
                width: 1200,
                height: 630,
                alt: "JobLand - Discover top companies in Vietnam"
            }
        ],
        locale: "en_US",
        siteName: "JobLand"
    }
};

const CompaniesPage = async ({
    params,
    searchParams,
}: {
    params: { slug: string };
    searchParams?: { [key: string]: string | string[] | undefined };
}) => {

    const pageCurrent = searchParams?.page ?? 1

    const buildQuery = (params: any, page: string, size: number) => {
        const clone = { ...params };

        let parts = [];
        if (clone.location && clone.location !== 'All') {
            const location = clone.location as string;

            const locationNew = location.replace(/-/g, " ").toLocaleUpperCase()
            parts.push(`address ~ '${locationNew}'`)
        }
        if (clone.company) {
            const company = clone.company as string;
            const companyNew = company.replace(/-/g, " ")
            parts.push(`name ~ '${companyNew}'`)
        };

        clone.filter = parts.join(' and ');
        if (!clone.filter) delete clone.filter;

        clone.page = page;
        clone.size = size;

        delete clone.location;
        delete clone.company;

        return clone;
    }

    const res = await sendRequest<IBackendRes<IModelPaginate<ICompany>>>({
        url: `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/companies/is-active`,
        method: "GET",
        nextOption: {
            next: { tags: ["fetch-all-company-is-active"] }
        },
        queryParams: buildQuery(searchParams, pageCurrent as string, 9)
    })

    const resCompany = await sendRequest<IBackendRes<IModelPaginate<ICompany>>>({
        url: `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/companies`,
        method: "GET",
        nextOption: {
            next: { tags: ["fetch-all-company"] }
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

    if (res?.data && res.data.result.length <= 0) {
        return (
            <>
                <NotFoundSearch />
            </>
        )
    }

    const companies = res?.data?.result ?? [];
    const page = res?.data?.meta?.page ?? null;
    const totalPage = res?.data?.meta?.pages ?? null;

    const skills = resSkill?.data?.result ? resSkill?.data?.result.map(item => {
        return { type: "Skill and Title", label: item.name };
    }) : [];

    const company = resCompany?.data?.result ? resCompany?.data?.result.map(item => {
        return { type: "Company", label: item.name };
    }) : [];

    const objSearch = [...skills, ...company];
    const location = searchParams?.location as string
    const companyLabel = searchParams?.company as string
    const skillSuggest = resSkill?.data?.result.splice(0, 9) ?? [];

    return (
        <div>
            <BannerHome
                objSearch={objSearch}
                location={location}
                companyLabel={companyLabel}
                skillSuggest={skillSuggest}
            />
            <CompaniesComponent
                companies={companies}
                page={page}
                totalPage={totalPage}
            />
        </div>
    )
}

export default CompaniesPage;