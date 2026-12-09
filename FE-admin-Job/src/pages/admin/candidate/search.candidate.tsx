import DataTable from "@/components/client/data-table";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { ICandidateSearch } from "@/types/backend";
import { SaveOutlined } from "@ant-design/icons";
import { ActionType, ProColumns, ProFormSelect } from '@ant-design/pro-components';
import { Popconfirm, Space, Tag, message, notification } from "antd";
import { useEffect, useRef, useState } from 'react';
import { callFetchAllSkill, callSaveCandidate } from "@/config/api";
import queryString from 'query-string';
import Access from "@/components/share/access";
import { ALL_PERMISSIONS } from "@/config/permissions";
import { sfEqual, sfIn, sfLike } from "spring-filter-query-builder";
import { fetchCandidateSearch } from "@/redux/slice/candidateSearchSlide";

interface ISkillSelect {
    label: string;
    value: string;
    key?: string;
}

const SearchCandidatePage = () => {
    const tableRef = useRef<ActionType>();

    const isFetching = useAppSelector(state => state.candidateSearch.isFetching);
    const meta = useAppSelector(state => state.candidateSearch.meta);
    const candidates = useAppSelector(state => state.candidateSearch.result);
    const user = useAppSelector(state => state.account.user);
    const [skills, setSkills] = useState<ISkillSelect[]>([]);

    const dispatch = useAppDispatch();

    useEffect(() => {
        const init = async () => {
            const temp = await fetchSkillList();
            setSkills(temp);
        }
        init();
    }, [])

    async function fetchSkillList(): Promise<ISkillSelect[]> {
        const res = await callFetchAllSkill(`page=1&size=100`);
        if (res && res.data) {
            const list = res.data.result;
            const temp = list.map(item => {
                return {
                    label: item.name as string,
                    value: `${item.name}` as string
                }
            })
            return temp;
        } else return [];
    }

    const handleDeleteJob = async (id: string | undefined) => {
        if (id) {
            const res = await callSaveCandidate({
                user: {
                    id: id
                },
                company: {
                    id: user?.company?.id as string
                }
            });
            if (res && res.data) {
                message.success('Save candidate thành công');
                reloadTable();
            } else {
                notification.error({
                    message: 'Có lỗi xảy ra',
                    description: res.message
                });
            }
        }
    }

    const reloadTable = () => {
        tableRef?.current?.reload();
    }

    const columns: ProColumns<ICandidateSearch>[] = [
        {
            title: 'STT',
            key: 'index',
            width: 50,
            align: "center",
            render: (text, record, index) => {
                return (
                    <>
                        {(index + 1) + (meta.page - 1) * (meta.pageSize)}
                    </>)
            },
            hideInSearch: true,
        },
        {
            title: 'Tên ứng viên',
            width: 250,
            dataIndex: 'name',
            sorter: true,
            hideInSearch: true,
        },
        {
            title: 'Email',
            width: 250,
            dataIndex: "email",
            sorter: true,
        },
        {
            title: 'Hồ sơ',
            dataIndex: 'url',
            width: 100,
            render: (text, record, index, action) => {
                return (
                    <a href={`${import.meta.env.VITE_BACKEND_URL_UPLOAD}/storage/resume/${record.url}`} target="_blank">
                        Link CV
                    </a>
                )
            },
            hideInSearch: true,
        },
        {
            title: 'Kỹ năng',
            dataIndex: 'skills',
            renderFormItem: (item, props, form) => (
                <ProFormSelect
                    showSearch
                    mode="multiple"
                    allowClear
                    options={skills}
                    placeholder="Chọn level"
                />
            ),
            render: (_, { skills }) => (
                <>
                    {skills.map((item) => {
                        return (
                            <Tag key={item.id}>
                                {item.name.toUpperCase()}
                            </Tag>
                        );
                    })}
                </>
            )
        },
        {

            title: 'Actions',
            hideInSearch: true,
            width: 50,
            render: (_value, entity, _index, _action) => (
                <Space>
                    <Access
                        permission={ALL_PERMISSIONS.JOBS.DELETE}
                        hideChildren
                    >
                        <Popconfirm
                            placement="leftTop"
                            title={"Xác nhận lưu ứng viên"}
                            description={"Bạn có chắc chắn muốn lưu ứng viên này ?"}
                            onConfirm={() => handleDeleteJob(entity.id)}
                            okText="Xác nhận"
                            cancelText="Hủy"
                        >
                            <span style={{ cursor: "pointer", margin: "0 10px" }}>
                                <SaveOutlined
                                    style={{
                                        fontSize: 20,
                                        color: '#ff4d4f',
                                    }}
                                />
                            </span>
                        </Popconfirm>
                    </Access>
                </Space >
            ),

        },
    ];

    const buildQuery = (params: any, sort: any, filter: any) => {

        const clone = { ...params };
        let parts = [];
        if (clone.email) parts.push(`email ~ '${clone.email}'`);
        if (clone?.skills?.length) {
            parts.push(`${sfIn("subscriber.skillSubscribers.skill.name", clone.skills).toString()}`);
        }

        clone.filter = parts.join(' and ');
        if (!clone.filter) delete clone.filter;

        clone.page = clone.current;
        clone.size = clone.pageSize;

        delete clone.current;
        delete clone.pageSize;
        delete clone.email;
        delete clone.skills;

        let temp = queryString.stringify(clone);

        let sortBy = "";
        const fields = ["name", "salary", "createdAt", "updatedAt"];
        if (sort) {
            for (const field of fields) {
                if (sort[field]) {
                    sortBy = `sort=${field},${sort[field] === 'ascend' ? 'asc' : 'desc'}`;
                    break;  // Remove this if you want to handle multiple sort parameters
                }
            }
        }

        //mặc định sort theo updatedAt
        if (Object.keys(sortBy).length === 0) {
            temp = `${temp}&sort=updatedAt,desc`;
        } else {
            temp = `${temp}&${sortBy}`;
        }

        return temp;
    }

    return (
        <div>
            <Access
                permission={ALL_PERMISSIONS.JOBS.GET_PAGINATE}
            >
                <DataTable<ICandidateSearch>
                    actionRef={tableRef}
                    headerTitle="Danh sách saved candidate"
                    rowKey="id"
                    loading={isFetching}
                    columns={columns}
                    dataSource={candidates}
                    request={async (params, sort, filter): Promise<any> => {
                        const query = buildQuery(params, sort, filter);
                        dispatch(fetchCandidateSearch({ query }))
                    }}
                    scroll={{ x: true }}
                    pagination={
                        {
                            current: meta.page,
                            pageSize: meta.pageSize,
                            showSizeChanger: true,
                            total: meta.total,
                            showTotal: (total, range) => { return (<div> {range[0]}-{range[1]} trên {total} rows</div>) }
                        }
                    }
                    rowSelection={false}

                />
            </Access>
        </div >
    )
}

export default SearchCandidatePage;