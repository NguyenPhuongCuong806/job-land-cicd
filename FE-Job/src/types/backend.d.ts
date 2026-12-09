export { };

declare global {
    interface IBackendRes<T> {
        error?: string | string[];
        message: string;
        statusCode: number | string;
        data?: T;
    }

    interface IModelPaginate<T> {
        meta: {
            page: number;
            pageSize: number;
            pages: number;
            total: number;
        },
        result: T[]
    }


    interface IRequest {
        url: string;
        method: string;
        body?: { [key: string]: any };
        queryParams?: any;
        useCredentials?: boolean;
        headers?: any;
        nextOption?: any;
    }

    interface IAccount {
        id: string;
        name: string;
        email: string;
        address: string;
        gender: string;
        role: {
            _id: string;
            name: string;
            permissions: IPermission[]
        }
    }

    interface IPermission {
        _id: string;
        name: string;
        apiPath: string;
        module: string;
        method: string;
    }

    interface IUser {
        id: string;
        avatar: string;
        name: string;
        email: string;
        password: string;
        address: string;
        gender: string;
        age: number;
        type?: string;
        role: {
            _id: string;
            name: string
        }
    }

    interface ICompany {
        id: string;
        name: string;
        address: string;
        description: string;
        expertise: string;
        logo: string;
        status: boolean;
        country: string;
        skills: ISkill[];
        overtime: boolean;
        workStartTime: string;
        workEndTime: string;
        companyModelEnum: string;
        companyType: string;
        companySizeEnum: string;
        jobs: IJobByCompany[]
    }

    interface IJobByCompany {
        id: string;
        action: string;
        active: boolean;
        name: string;
        location: string;
        salary: number;
        level: string;
        skills: {
            id: string;
            name: string;
        }[];
        startDate: string;
        endDate: string;
        active: boolean;
    }

    interface IJob {
        id: string;
        name: string;
        location: string;
        salary: number;
        quantity: number;
        level: string;
        description: string;
        startDate: string;
        endDate: string;
        active: boolean;
        createdAt: string;
        updatedAt: string;
        company: {
            id: string;
            name: string;
            logo: string;
            address: string;
        };
        skills: ISkill[];
        action: string;
        waitActive: string;
    }

    interface ISkill {
        id: string;
        name: string;
        active: boolean;
    }

    interface IResume {
        id: string;
        open: boolean;
        url: string;
        status: string;
        default: boolean;
        user: {
            id: string;
            email: string;
            name: string;
        }
    }

    interface IJobApplied {
        id: string;
        url: string;
        email: string;
        name: string;
        status: string;
        job: IJobInApplied;
        createdAt: string;
        updatedAt: string;
    }

    interface IJobInApplied {
        id: string;
        name: string;
        location: string;
        salary: number;
        company: {
            id: string;
            name: string;
            logo: string;
        };
        skills: {
            id: string;
            name: string;
        }[];
        startDate: string;
        endDate: string;
        active: boolean;
    }

    interface ISubscriber {
        id: string;
        email: string;
        skills: {
            id: string;
            name: string;
            sendEmail: boolean;
        }[];
        companies: {
            id: string;
            name: string;
            sendEmail: boolean;
        }[]
    }

    interface IReview {
        user: {
            id: string;
            email: string;
        };
        company: {
            id: string;
            name: string;
        };
        rate: number;
        title: string;
        favorite: string;
        improve: string;
        createdAt: string;
        updatedAt: string;
    }
}