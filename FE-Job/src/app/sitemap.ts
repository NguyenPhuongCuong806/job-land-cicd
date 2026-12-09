import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
    return [
        {
            url: 'https://phuongcuong.click/vi',
            lastModified: new Date(),
            alternates: {
                languages: {
                    vi: 'https://phuongcuong.click/vi',
                    en: 'https://phuongcuong.click/en',
                },
            },
        },
        {
            url: 'https://phuongcuong.click/vi/danh-sach-cong-viec',
            lastModified: new Date(),
            alternates: {
                languages: {
                    vi: 'https://phuongcuong.click/vi/danh-sach-cong-viec',
                    en: 'https://phuongcuong.click/en/jobs',
                },
            },
        },
        {
            url: 'https://phuongcuong.click/vi/danh-sach-cong-ty',
            lastModified: new Date(),
            alternates: {
                languages: {
                    vi: 'https://phuongcuong.click/vi/danh-sach-cong-ty',
                    en: 'https://phuongcuong.click/en/companies',
                },
            },
        },
    ]
}