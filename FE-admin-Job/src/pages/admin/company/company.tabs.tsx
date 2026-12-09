import { Avatar, Badge, Space, Tabs } from 'antd';
import type { TabsProps } from 'antd';
import Access from '@/components/share/access';
import { ALL_PERMISSIONS } from '@/config/permissions';
import { BellOutlined, DatabaseOutlined, SkypeOutlined, UserOutlined } from '@ant-design/icons';
import CompanyPage from './company';
import CompanyWait from './company.wait';
import CompanyRegister from './company.register';

const CompanyTabs = () => {
    const onChange = (key: string) => {
    };

    const items: TabsProps['items'] = [
        {
            key: '1',
            label: 'Quản lý công ty',
            children: <CompanyPage />,
            icon: <DatabaseOutlined />

        },
        {
            key: '2',
            label: 'Quản lý công ty đang đợi',
            children: <CompanyWait />,
            icon: <BellOutlined />

        },
        {
            key: '3',
            label: 'Quản lý chờ duyệt',
            children: <CompanyRegister />,
            icon: <UserOutlined />

        },

    ];
    return (
        <div>
            <Access
                permission={ALL_PERMISSIONS.COMPANIES.GET_PAGINATE}
            >
                <Tabs
                    defaultActiveKey="1"
                    items={items}
                    onChange={onChange}
                />
            </Access>
        </div>
    );
}

export default CompanyTabs;