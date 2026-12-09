import BannerHome from "@/components/home/banner";
import JobsComponent from "@/components/jobs";
import NotFoundSearch from "@/components/share/search.notfound";
import { sendRequest } from "@/utils/api";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Find the Right Job | Career Opportunities in Vietnam",
    description: "Explore thousands of job opportunities from top companies. Search by skills, location, and salary to find the best career opportunities.",
    openGraph: {
        title: "JobLand - Job List | Discover Career Opportunities",
        description: "Explore a list of exciting job opportunities in Vietnam. Find jobs that match your skills and experience.",
        url: "https://phuongcuong.click/en/jobs",
        images: [
            {
                url: "https://phuongcuong.click/assets/logo/Artboard 1.png",
                width: 1200,
                height: 630,
                alt: "JobLand - Discover job listings in Vietnam"
            }
        ],
        locale: "en_US",
        siteName: "JobLand"
    }
}

const JobsPage = async ({
    params,
    searchParams,
}: {
    params: { slug: string };
    searchParams?: { [key: string]: string | string[] | undefined };
}) => {

    const pageCurrent = searchParams?.page ?? 1;

    const buildQuery = (params: any, page: string, size: number) => {
        const clone = { ...params };

        let parts = [];
        if (clone.location && clone.location !== 'All') {
            const location = clone.location as string;

            const locationNew = location.replace(/-/g, " ").toLocaleUpperCase()
            parts.push(`location ~ '${locationNew}'`)
        };
        if (clone.skill) {
            const skill = clone.skill as string;
            const skillNew = skill.replace(/-/g, " ")

            parts.push(`skills.name in ['${skillNew}']`)
        };

        const filterQuery = parts.join(' and ');
        const queryObject = {
            filter: filterQuery || undefined,
            page,
            size,
            sort: 'endDate,desc',
        };

        delete clone.location;
        delete clone.skill;

        return queryObject;
    }

    const resJob = await sendRequest<IBackendRes<IModelPaginate<IJob>>>({
        url: `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/jobs`,
        method: "GET",
        nextOption: {
            next: { tags: ["fetch-all-job"] }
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

    if (resJob?.data && resJob.data.result.length <= 0) {
        return (
            <>
                <NotFoundSearch />
            </>
        )
    }

    const jobs = resJob?.data?.result ?? [];
    const page = resJob?.data?.meta?.page ?? null;
    const totalPage = resJob?.data?.meta?.pages ?? null;

    const skills = resSkill?.data?.result ? resSkill?.data?.result.map(item => {
        return { type: "Skill and Title", label: item.name };
    }) : [];

    const company = resCompany?.data?.result ? resCompany?.data?.result.map(item => {
        return { type: "Company", label: item.name };
    }) : [];

    const objSearch = [...skills, ...company];
    const location = searchParams?.location as string
    const skill = searchParams?.skill as string
    const skillSuggest = resSkill?.data?.result.splice(0, 9) ?? [];

    return (
        <div>
            <BannerHome
                objSearch={objSearch}
                location={location}
                skill={skill}
                skillSuggest={skillSuggest}
            />
            <JobsComponent
                jobs={jobs}
                page={page}
                totalPage={totalPage}
            />
        </div>
    )
}

export default JobsPage;