import { Avatar, Badge, Space, Tabs } from 'antd';
import type { TabsProps } from 'antd';
import JobPage from './job';
import SkillPage from './skill';
import Access from '@/components/share/access';
import { ALL_PERMISSIONS } from '@/config/permissions';
import JobWait from './job.wait';
import { BellOutlined, DatabaseOutlined, SkypeOutlined } from '@ant-design/icons';

const JobTabs = () => {
    const onChange = (key: string) => {
    };

    const items: TabsProps['items'] = [
        {
            key: '1',
            label: 'Quản lý công việc',
            children: <JobPage />,
            icon: <DatabaseOutlined />

        },
        {
            key: '2',
            label: 'Quản lý công việc đang đợi',
            children: <JobWait />,
            icon: <BellOutlined />

        },
        {
            key: '3',
            label: 'Quản lý kỹ năng',
            children: <SkillPage />,
            icon: <SkypeOutlined />
        },

    ];
    return (
        <div>
            <Access
                permission={ALL_PERMISSIONS.JOBS.GET_PAGINATE}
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

export default JobTabs;