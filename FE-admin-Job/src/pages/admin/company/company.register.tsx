import DataTable from "@/components/client/data-table";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { IRegisterCompany } from "@/types/backend";
import { CheckOutlined, DeleteOutlined, EditOutlined } from "@ant-design/icons";
import { ActionType, ProColumns } from '@ant-design/pro-components';
import { Popconfirm, Space, Tag, message, notification } from "antd";
import { useRef } from 'react';
import dayjs from 'dayjs';
import queryString from 'query-string';
import { useNavigate } from "react-router-dom";
import Access from "@/components/share/access";
import { ALL_PERMISSIONS } from "@/config/permissions";
import { sfEqual, sfIn } from "spring-filter-query-builder";
import { fetchCompanyRegister } from "@/redux/slice/companyRegisterSlide";
import { callDeleteCompanyRegister, callFetchCompanyRegisterById } from "@/config/api";

const CompanyRegister = () => {
    const tableRef = useRef<ActionType>();

    const isFetching = useAppSelector(state => state.companyregister.isFetching);
    const meta = useAppSelector(state => state.companyregister.meta);
    const companies = useAppSelector(state => state.companyregister.result);
    const user = useAppSelector(state => state.account.user);

    const dispatch = useAppDispatch();

    const handleDeleteRegisterCompany = async (id: string | undefined) => {
        if (id) {
            const res = await callDeleteCompanyRegister(id);
            if (res && +res.statusCode === 200) {
                message.success('Xóa register thành công');
                reloadTable();
            } else {
                notification.error({
                    message: 'Có lỗi xảy ra',
                    description: res?.message
                });
            }
        }
    }

    const handleReviewRegisterCompany = async (id: string | undefined) => {
        if (id) {
            const res = await callFetchCompanyRegisterById(id);
            if (res && +res.statusCode === 200) {
                message.success('review company thành công');
                reloadTable();
            } else {
                notification.error({
                    message: 'Có lỗi xảy ra',
                    description: res?.message
                });
            }
        }
    }

    const reloadTable = () => {
        tableRef?.current?.reload();
    }

    const columns: ProColumns<IRegisterCompany>[] = [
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
            title: 'Tên người đăng ký',
            dataIndex: "name",
            sorter: true,
            hideInSearch: true
        },

        {
            title: 'Email',
            dataIndex: "email",
            sorter: true,
        },

        {
            title: 'Điện thoại',
            dataIndex: "phoneNumber",
            width: 200,
            sorter: true,
        },

        {
            title: 'Tên công ty',
            dataIndex: "nameCompany",
            sorter: true,
        },

        {
            title: 'Địa chỉ công ty',
            dataIndex: "addressCompany",
            sorter: true,
            hideInSearch: true
        },

        {
            title: 'Trạng thái',
            dataIndex: 'verify',
            render(dom, entity, index, action, schema) {
                return <>
                    <Tag color={entity.verify ? "lime" : "red"} >
                        {entity.verify ? "TRUE" : "FALSE"}
                    </Tag>
                </>
            },
            hideInSearch: true,
        },

        {
            title: 'CreatedAt',
            dataIndex: 'createdAt',
            sorter: true,
            render: (text, record, index, action) => {
                return (
                    <>{record.createdAt ? dayjs(record.createdAt).format('DD-MM-YYYY HH:mm:ss') : ""}</>
                )
            },
            hideInSearch: true,
        },
        {
            title: 'UpdatedAt',
            dataIndex: 'updatedAt',
            sorter: true,
            render: (text, record, index, action) => {
                return (
                    <>{record.updatedAt ? dayjs(record.updatedAt).format('DD-MM-YYYY HH:mm:ss') : ""}</>
                )
            },
            hideInSearch: true,
        },
        {

            title: 'Actions',
            hideInSearch: true,
            width: 50,
            render: (_value, entity, _index, _action) => (
                <Space>
                    < Access
                        permission={ALL_PERMISSIONS.JOBS.UPDATE}
                        hideChildren
                    >
                        <CheckOutlined
                            style={{
                                fontSize: 20,
                                color: '#ffa500',
                            }}
                            type=""
                            onClick={() => {
                                handleReviewRegisterCompany(entity.id)
                            }}
                        />
                    </Access >
                    <Access
                        permission={ALL_PERMISSIONS.JOBS.DELETE}
                        hideChildren
                    >
                        <Popconfirm
                            placement="leftTop"
                            title={"Xác nhận xóa register"}
                            description={"Bạn có chắc chắn muốn xóa register này ?"}
                            onConfirm={() => handleDeleteRegisterCompany(entity.id)}
                            okText="Xác nhận"
                            cancelText="Hủy"
                        >
                            <span style={{ cursor: "pointer", margin: "0 10px" }}>
                                <DeleteOutlined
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
        // if (user?.company) {
        //     parts.push(`${sfEqual("company.name", user.company.name as string).toString()}`)
        // }
        if (clone.email) parts.push(`email ~ '${clone.email}'`);
        if (clone.phoneNumber) parts.push(`phoneNumber ~ '${clone.phoneNumber}'`);
        if (clone.nameCompany) parts.push(`nameCompany ~ '${clone.nameCompany}'`);
        // if (clone?.company?.name) {
        //     parts.push(`company.name ~ '${clone.company.name}'`)
        // }

        clone.filter = parts.join(' and ');
        if (!clone.filter) delete clone.filter;

        clone.page = clone.current;
        clone.size = clone.pageSize;

        delete clone.current;
        delete clone.pageSize;
        delete clone.nameCompany;
        delete clone.phoneNumber;
        delete clone.email;

        let temp = queryString.stringify(clone);

        let sortBy = "";
        const fields = ["email", "nameCompany", "createdAt", "updatedAt"];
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
                <DataTable<IRegisterCompany>
                    actionRef={tableRef}
                    headerTitle="Danh sách tài khoản đăng ký company"
                    rowKey="id"
                    loading={isFetching}
                    columns={columns}
                    dataSource={companies}
                    request={async (params, sort, filter): Promise<any> => {
                        const query = buildQuery(params, sort, filter);
                        dispatch(fetchCompanyRegister({ query }))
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

export default CompanyRegister;