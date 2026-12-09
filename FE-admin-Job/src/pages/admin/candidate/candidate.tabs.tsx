import { Tabs } from 'antd';
import type { TabsProps } from 'antd';
import Access from '@/components/share/access';
import { ALL_PERMISSIONS } from '@/config/permissions';
import { SearchOutlined, UserAddOutlined } from '@ant-design/icons';
import CandidatePage from './candidate';
import SearchCandidate from './search.candidate';

const CandidateTabs = () => {
    const onChange = (key: string) => {
    };

    const items: TabsProps['items'] = [
        {
            key: '1',
            label: 'Quản lý ứng viên đã lưu',
            children: <CandidatePage />,
            icon: <UserAddOutlined />

        },
        {
            key: '2',
            label: 'Tìm kiếm ứng viên',
            children: <SearchCandidate />,
            icon: <SearchOutlined />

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

export default CandidateTabs;