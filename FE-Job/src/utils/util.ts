import slugify from 'slugify';

export const validateEmail = (email: string) => {
    return String(email)
        .toLowerCase()
        .match(
            /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
        );
};

export const validatePhoneNumber = (phone: string) => {
    return String(phone)
        .toLowerCase()
        .match(
            /^\(?([0-9]{3})\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})$/
        );
};

export const convertSlugUrl = (str: string) => {
    if (!str) return "";
    str = slugify(str, { locale: 'vi', lower: true })
    return str;
}


export const convertDate = (date: string, locale: string) => {
    switch (date) {
        case "monday":
            return locale === 'vi' ? "Thứ 2" : "Monday"
        case "tuesday":
            return locale === 'vi' ? "Thứ 3" : "Tuesday"
        case "wednesday":
            return locale === 'vi' ? "Thứ 4" : "Wednesday"
        case "thursday":
            return locale === 'vi' ? "Thứ 5" : "Thursday"
        case "friday":
            return locale === 'vi' ? "Thứ 6" : "Friday"
        case "saturday":
            return locale === 'vi' ? "Thứ 7" : "Saturday"
        default:
            return locale === 'vi' ? "Chủ nhật" : "Sunday"

    }
}

export const companyModelEnum = (model: string, locale: string) => {
    switch (model) {
        case "PRODUCT":
            return locale === 'vi' ? "Mô hình sản phẩm" : "IT Product"
        case "OUTSOURCE":
            return locale === 'vi' ? "Mô hình gia công phần mềm" : "IT Outsource"
        default:
            return locale === 'vi' ? "Khác" : "Other"
    }
}

export const companySizeEnum = (model: string, locale: string) => {
    switch (model) {
        case "SMALL":
            return locale === 'vi' ? "Dưới 50 nhân viên" : "Under 50 employees"
        case "MEDIUM":
            return locale === 'vi' ? "50-250 nhân viên" : "50-250 employees"
        default:
            return locale === 'vi' ? "250+ nhân viên" : "250+ employees"
    }
}

export const overtime = (model: boolean, locale: string) => {
    switch (model) {
        case true:
            return locale === 'vi' ? "Có OT" : "Includes OT"
        default:
            return locale === 'vi' ? "Không có OT" : "No OT"
    }
}