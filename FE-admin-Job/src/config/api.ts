import { IBackendRes, ICompany, IAccount, IUser, IModelPaginate, IGetAccount, IJob, IResume, IPermission, IRole, ISkill, IResumeJobs, ICandidateSearch, ICandidate, IReview, IRegisterCompany } from '@/types/backend';
import axios from 'config/axios-customize';

/**
 * 
Module Auth
 */
export const callRegister = (name: string, email: string, password: string, age: number, gender: string, address: string) => {
    return axios.post<IBackendRes<IUser>>('/api/v1/auth/register', { name, email, password, age, gender, address })
}

export const callLogin = (username: string, password: string) => {
    return axios.post<IBackendRes<IAccount>>('/api/v1/auth/login', { username, password })
}

export const callFetchAccount = () => {
    return axios.get<IBackendRes<IGetAccount>>('/api/v1/auth/account')
}

export const callRefreshToken = () => {
    return axios.get<IBackendRes<IAccount>>('/api/v1/auth/refresh')
}

export const callLogout = () => {
    return axios.post<IBackendRes<string>>('/api/v1/auth/logout')
}

/**
 * Upload single file
 */
export const callUploadSingleFile = (file: any, folderType: string) => {
    const bodyFormData = new FormData();
    bodyFormData.append('file', file);
    bodyFormData.append('folder', folderType);

    return axios<IBackendRes<{ fileName: string }>>({
        method: 'post',
        url: '/api/v1/files',
        data: bodyFormData,
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });
}




/**
 * 
Module Company
 */
export const callCreateCompany = (name: string, address: string, description: string, expertise: string, logo: string, status: boolean,
    country: string, skills: ISkill[], overtime: boolean, workStartTime: string, workEndTime: string, companyModelEnum: string, companySizeEnum: string, companyType: string
) => {
    return axios.post<IBackendRes<ICompany>>('/api/v1/companies', {
        name, address, description, expertise, logo, status,
        country, skills, overtime, workStartTime, workEndTime, companyModelEnum, companySizeEnum, companyType
    })
}

export const callUpdateCompany = (id: string, name: string, address: string, description: string, expertise: string, logo: string, status: boolean,
    country: string, skills: ISkill[], overtime: boolean, workStartTime: string, workEndTime: string, companyModelEnum: string, companySizeEnum: string, companyType: string) => {
    return axios.put<IBackendRes<ICompany>>(`/api/v1/companies`, {
        id, name, address, description, expertise, logo, status,
        country, skills, overtime, workStartTime, workEndTime, companyModelEnum, companySizeEnum, companyType
    })
}

export const callDeleteCompany = (id: string) => {
    return axios.delete<IBackendRes<ICompany>>(`/api/v1/companies/${id}`);
}

export const callFetchCompany = (query: string) => {
    return axios.get<IBackendRes<IModelPaginate<ICompany>>>(`/api/v1/companies?${query}`);
}

export const callFetchCompanyIsActive = (query: string) => {
    return axios.get<IBackendRes<IModelPaginate<ICompany>>>(`/api/v1/companies/is-active?${query}`);
}

export const callFetchCompanyById = (id: string) => {
    return axios.get<IBackendRes<ICompany>>(`/api/v1/companies/${id}`);
}

export const callFetchCompanyWait = (query: string) => {
    return axios.get<IBackendRes<IModelPaginate<ICompany>>>(`/api/v1/companies-wait?${query}`);
}

/**
 * 
Module Register company
 */

export const callFetchCompanyRegister = (query: string) => {
    return axios.get<IBackendRes<IModelPaginate<IRegisterCompany>>>(`/api/v1/register-company?${query}`);
}

export const callDeleteCompanyRegister = (id: string) => {
    return axios.delete<IBackendRes<void>>(`/api/v1/register-company/${id}`);
}

export const callFetchCompanyRegisterById = (id: string) => {
    return axios.get<IBackendRes<IRegisterCompany>>(`/api/v1/register-company/${id}`);
}

/**
 * 
Module Skill
 */
export const callCreateSkill = (name: string) => {
    return axios.post<IBackendRes<ISkill>>('/api/v1/skills', { name })
}

export const callUpdateSkill = (id: string, name: string) => {
    return axios.put<IBackendRes<ISkill>>(`/api/v1/skills`, { id, name })
}

export const callDeleteSkill = (id: string) => {
    return axios.delete<IBackendRes<ISkill>>(`/api/v1/skills/${id}`);
}

export const callFetchAllSkill = (query: string) => {
    return axios.get<IBackendRes<IModelPaginate<ISkill>>>(`/api/v1/skills?${query}`);
}



/**
 * 
Module User
 */
export const callCreateUser = (user: IUser) => {
    return axios.post<IBackendRes<IUser>>('/api/v1/users', { ...user })
}

export const callUpdateUser = (user: IUser) => {
    return axios.put<IBackendRes<IUser>>(`/api/v1/users`, { ...user })
}

export const callDeleteUser = (id: string) => {
    return axios.delete<IBackendRes<void>>(`/api/v1/users/${id}`);
}

export const callFetchUser = (query: string) => {
    return axios.get<IBackendRes<IModelPaginate<IUser>>>(`/api/v1/users?${query}`);
}

/**
 * 
Module Job
 */
export const callCreateJob = (job: IJob) => {
    return axios.post<IBackendRes<IJob>>('/api/v1/jobs', { ...job })
}

export const callUpdateJob = (job: IJob, id: string) => {
    return axios.put<IBackendRes<IJob>>(`/api/v1/jobs`, { id, ...job })
}

export const callDeleteJob = (id: string) => {
    return axios.delete<IBackendRes<IJob>>(`/api/v1/jobs/${id}`);
}

export const callFetchJob = (query: string) => {
    return axios.get<IBackendRes<IModelPaginate<IJob>>>(`/api/v1/jobs?${query}`);
}

export const callFetchJobWait = (query: string) => {
    return axios.get<IBackendRes<IModelPaginate<IJob>>>(`/api/v1/jobs-wait?${query}`);
}

export const callFetchJobById = (id: string) => {
    return axios.get<IBackendRes<IJob>>(`/api/v1/jobs/${id}`);
}

export const callActionPassJobCreate = (job: IJob, id: string) => {
    return axios.post<IBackendRes<IJob>>(`/api/v1/jobs/action-pass-create`, { id, ...job })
}

export const callRejectJobCreate = (id: string) => {
    return axios.delete<IBackendRes<void>>(`/api/v1/jobs/action-reject-create/${id}`);
}

export const callRejectJobUpdate = (id: string) => {
    return axios.delete<IBackendRes<void>>(`/api/v1/jobs/action-reject-update/${id}`);
}

export const callRejectJobDelete = (id: string) => {
    return axios.delete<IBackendRes<void>>(`/api/v1/jobs/action-reject-delete/${id}`);
}

/**
 * 
Module action company
 */

export const callRejectCompanyUpdate = (id: string) => {
    return axios.delete<IBackendRes<void>>(`/api/v1/companies/action-reject-update/${id}`);
}

export const callRejectCompanyDelete = (id: string) => {
    return axios.delete<IBackendRes<void>>(`/api/v1/companies/action-reject-delete/${id}`);
}

export const callActionPassCompanyCreate = (job: ICompany, id: string) => {
    return axios.post<IBackendRes<ICompany>>(`/api/v1/companies/action-pass-create`, { id, ...job })
}

/**
 * 
Module Resume
 */
export const callCreateResume = (url: string, jobId: any, email: string, userId: string | number) => {
    return axios.post<IBackendRes<IResume>>('/api/v1/resumes', {
        email, url,
        status: "PENDING",
        user: {
            "id": userId
        },
        job: {
            "id": jobId
        }
    })
}

export const callUpdateResumeStatus = (id: any, status: string) => {
    return axios.put<IBackendRes<IResume>>(`/api/v1/resumes`, { id, status })
}

export const callDeleteResume = (id: string) => {
    return axios.delete<IBackendRes<IResume>>(`/api/v1/resumes/${id}`);
}

export const callFetchResume = (query: string) => {
    return axios.get<IBackendRes<IModelPaginate<IResume>>>(`/api/v1/resumes?${query}`);
}

export const callFetchResumeById = (id: string) => {
    return axios.get<IBackendRes<IResume>>(`/api/v1/resumes/${id}`);
}

export const callFetchResumeByUser = () => {
    return axios.post<IBackendRes<IModelPaginate<IResume>>>(`/api/v1/resumes/by-user`);
}


// Module Resume Job
export const callFetchResumeJob = (query: string) => {
    return axios.get<IBackendRes<IModelPaginate<IResumeJobs>>>(`/api/v1/resume-apply-job?${query}`);
}

export const callUpdateResumeJobStatus = (id: string, status: string) => {
    return axios.put<IBackendRes<IResume>>(`/api/v1/resume-apply-job`, { id, status })
}


/**
 * 
Module Permission
 */
export const callCreatePermission = (permission: IPermission) => {
    return axios.post<IBackendRes<IPermission>>('/api/v1/permissions', { ...permission })
}

export const callUpdatePermission = (permission: IPermission, id: string) => {
    return axios.put<IBackendRes<IPermission>>(`/api/v1/permissions`, { id, ...permission })
}

export const callDeletePermission = (id: string) => {
    return axios.delete<IBackendRes<IPermission>>(`/api/v1/permissions/${id}`);
}

export const callFetchPermission = (query: string) => {
    return axios.get<IBackendRes<IModelPaginate<IPermission>>>(`/api/v1/permissions?${query}`);
}

export const callFetchPermissionById = (id: string) => {
    return axios.get<IBackendRes<IPermission>>(`/api/v1/permissions/${id}`);
}

/**
 * 
Module Role
 */
export const callCreateRole = (role: IRole) => {
    return axios.post<IBackendRes<IRole>>('/api/v1/roles', { ...role })
}

export const callUpdateRole = (role: IRole, id: string) => {
    return axios.put<IBackendRes<IRole>>(`/api/v1/roles`, { id, ...role })
}

export const callDeleteRole = (id: string) => {
    return axios.delete<IBackendRes<IRole>>(`/api/v1/roles/${id}`);
}

export const callFetchRole = (query: string) => {
    return axios.get<IBackendRes<IModelPaginate<IRole>>>(`/api/v1/roles?${query}`);
}

export const callFetchRoleById = (id: string) => {
    return axios.get<IBackendRes<IRole>>(`/api/v1/roles/${id}`);
}

/**
 * 
Module candidate
 */

export const callFetchCandidateSearch = (query: string) => {
    return axios.get<IBackendRes<IModelPaginate<ICandidateSearch>>>(`/api/v1/candidates/search?${query}`);
}

export const callFetchCandidate = (query: string) => {
    return axios.get<IBackendRes<IModelPaginate<ICandidateSearch>>>(`/api/v1/candidates?${query}`);
}

export const callSaveCandidate = (candidate: ICandidate) => {
    return axios.post<IBackendRes<IPermission>>('/api/v1/candidates', { ...candidate })
}

export const callDeleteSavedCandidate = (companyId: string, userId: string) => {
    return axios.delete<IBackendRes<void>>(`/api/v1/candidates/${companyId}/${userId}`);
}

/**
 * 
Module review
 */

export const callFetchReview = (query: string) => {
    return axios.get<IBackendRes<IModelPaginate<IReview>>>(`/api/v1/reviews?${query}`);
}

export const callDeleteReview = (companyId: string, userId: string) => {
    return axios.delete<IBackendRes<void>>(`/api/v1/reviews/${companyId}/${userId}`);
}

export const callUpdateReview = (review: IReview) => {
    return axios.put<IBackendRes<IRole>>(`/api/v1/reviews`, { ...review })
}

// revalidate tags nextjs

export const callRevalidate = (tag: string) => {
    const params = new URLSearchParams({ tag });
    return axios.get<void>(`api/revalidate?${params.toString()}`);
}