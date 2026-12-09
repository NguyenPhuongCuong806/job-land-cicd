export interface IBackendRes<T> {
    error?: string | string[];
    message: string;
    statusCode: number | string;
    data?: T;
}

export interface IModelPaginate<T> {
    meta: {
        page: number;
        pageSize: number;
        pages: number;
        total: number;
    },
    result: T[]
}

export interface IAccount {
    access_token: string;
    company: {
        id: string;
        name: string;
    },
    user: {
        id: string;
        email: string;
        name: string;
        role: {
            id: string;
            name: string;
            permissions: {
                id: string;
                name: string;
                apiPath: string;
                method: string;
                module: string;
            }[]
        }
    }
}

export interface IGetAccount extends Omit<IAccount, "access_token"> { }

export interface ICompany {
    id?: string;
    name?: string;
    address?: string;
    logo: string;
    country?: string;
    skills: ISkill[];
    overtime?: boolean;
    workStartTime?: string;
    workEndTime?: string;
    companyModelEnum?: string
    companySizeEnum?: string;
    companyType?: string;
    description?: string;
    expertise?: string;
    waitActive?: {
        name: string;
        address: string;
        description: string;
        expertise: string;
        logo: string;
        country: string;
        overtime: boolean;
        workStartTime: string;
        workEndTime: string;
        companyModelEnum: string;
        companyType: string;
        companySizeEnum: string;
        skills: ISkill[];
    };
    action?: string;
    createdBy?: string;
    status?: boolean;
    deletedAt?: boolean | null;
    createdAt?: string;
    updatedAt?: string;
}

export interface ISkill {
    id?: string;
    name?: string;
    createdBy?: string;
    isDeleted?: boolean;
    deletedAt?: boolean | null;
    createdAt?: string;
    updatedAt?: string;
}



export interface IUser {
    id?: string;
    name: string;
    email: string;
    password?: string;
    age: number;
    gender: string;
    address: string;
    verify?: boolean;
    active?: boolean;
    type?: string;
    role?: {
        id: string;
        name: string;
    }
    company?: {
        id: string;
        name: string;
    }
    createdBy?: string;
    isDeleted?: boolean;
    deletedAt?: boolean | null;
    createdAt?: string;
    updatedAt?: string;
}

export interface IJob {
    id?: string;
    name: string;
    skills: ISkill[];
    company?: {
        id: string;
        name: string;
        logo?: string;
    }
    location: string;
    salary: number;
    quantity: number;
    level: string;
    description: string;
    startDate: Date;
    endDate: Date;
    active: boolean;
    waitActive?: {
        name: string;
        location: string;
        salary: number;
        quantity: number;
        level: string;
        description: string;
        startDate: Date;
        endDate: Date;
        skills: ISkill[];
        active: boolean;
    };
    action?: string;
    createdBy?: string;
    isDeleted?: boolean;
    deletedAt?: boolean | null;
    createdAt?: string;
    updatedAt?: string;
}

export interface IWaitActive {
    name: string;
    location: string;
    salary: number;
    quantity: number;
    level: string;
    description: string;
    startDate: Date;
    endDate: Date;
    skills: ISkill[];
}

export interface IResume {
    id?: string;
    email: string;
    userId: string;
    url: string;
    status: string;
    letter: string;
    companyId: string | {
        id: string;
        name: string;
        logo: string;
    };
    jobId: string | {
        id: string;
        name: string;
    };
    history?: {
        status: string;
        updatedAt: Date;
        updatedBy: { id: string; email: string }
    }[]
    createdBy?: string;
    isDeleted?: boolean;
    deletedAt?: boolean | null;
    createdAt?: string;
    updatedAt?: string;
}

export interface IPermission {
    id?: string;
    name?: string;
    apiPath?: string;
    method?: string;
    module?: string;

    createdBy?: string;
    isDeleted?: boolean;
    deletedAt?: boolean | null;
    createdAt?: string;
    updatedAt?: string;

}

export interface IRole {
    id?: string;
    name: string;
    description: string;
    active: boolean;
    permissions: IPermission[] | string[];

    createdBy?: string;
    isDeleted?: boolean;
    deletedAt?: boolean | null;
    createdAt?: string;
    updatedAt?: string;
}

export interface IResumeJobs {
    id: string;
    url: string;
    email: string;
    name: string;
    letter: string;
    job: {
        id: string;
        name: string;
        company: {
            id: string;
            name: string;
        }
    }
    createdBy?: string;
    isDeleted?: boolean;
    deletedAt?: boolean | null;
    createdAt?: string;
    updatedAt?: string;
}

export interface IResumes {
    id?: string;
    open: boolean;
    url: string;
    createdBy?: string;
    isDeleted?: boolean;
    deletedAt?: boolean | null;
    createdAt?: string;
    updatedAt?: string;
    user: {
        id: string;
        email: string;
        name: string
    }
}

export interface ICandidateSearch {
    id: string;
    name: string;
    email: string;
    url: string;
    skills: {
        id: string;
        name: string;
    }[];

}

export interface ICandidate {
    company: {
        id: string;
    };
    user: {
        id: string;
    }
}

export interface IReview {
    user: {
        id: string;
        email?: string;
    };
    company: {
        id: string;
        name?: string;
    };
    rate: number;
    title: string;
    favorite: string;
    improve: string;
    active: boolean;
    createdBy?: string;
    isDeleted?: boolean;
    deletedAt?: boolean | null;
    createdAt?: string;
    updatedAt?: string;
}

export interface IRegisterCompany {
    id: string;
    name: string;
    email: string;
    phoneNumber: string;
    role: string;
    verify: boolean;
    nameCompany: string;
    addressCompany;
    createdBy?: string;
    isDeleted?: boolean;
    deletedAt?: boolean | null;
    createdAt?: string;
    updatedAt?: string;
}

