import { CheckSquareOutlined } from "@ant-design/icons";
import { FooterToolbar, ModalForm, ProFormSwitch, ProFormText, ProFormTextArea } from "@ant-design/pro-components";
import { Col, Form, Modal, Row, message, notification } from "antd";
import 'styles/reset.scss';
import { isMobile } from 'react-device-detect';
import 'react-quill/dist/quill.snow.css';
import { useEffect, useState } from "react";
import { IReview } from "@/types/backend";
import { callRevalidate, callUpdateReview } from "@/config/api";

interface IProps {
    openModal: boolean;
    setOpenModal: (v: boolean) => void;
    dataInit?: IReview | null;
    setDataInit: (v: any) => void;
    reloadTable: () => void;
}

const ModuleReview = (props: IProps) => {
    const { openModal, setOpenModal, reloadTable, dataInit, setDataInit } = props;

    //modal animation
    const [animation, setAnimation] = useState<string>('open');

    const [form] = Form.useForm();

    useEffect(() => {
        if (dataInit?.user) {
            form.setFieldValue("email", dataInit.user.email)
        }
        return () => form.resetFields();
    }, [dataInit])

    const handleReset = async () => {
        form.resetFields();
        setDataInit(null);

        //add animation when closing modal
        setAnimation('close')
        await new Promise(r => setTimeout(r, 400))
        setOpenModal(false);
        setAnimation('open')
    }

    const submitReview = async (valuesForm: IReview) => {
        const { rate, active, title, favorite, improve } = valuesForm;

        if (dataInit?.user?.id && dataInit?.company?.id) {
            //update
            const res = await callUpdateReview({
                user: {
                    id: dataInit?.user?.id
                },
                company: {
                    id: dataInit?.company?.id
                },
                rate: rate,
                title: title,
                favorite: favorite,
                improve: improve,
                active: active
            });
            if (res.data) {
                message.success("Cập nhật review thành công");
                handleReset();
                reloadTable();
                callRevalidate("fetch-all-review-by-company")
                callRevalidate("fetch-all-review-by-company-all")
            } else {
                notification.error({
                    message: 'Có lỗi xảy ra',
                    description: res.message
                });
            }
        }
    }

    return (
        <>
            {openModal &&
                <>
                    <ModalForm
                        title={<>Cập nhật Review</>}
                        open={openModal}
                        modalProps={{
                            onCancel: () => { handleReset() },
                            afterClose: () => handleReset(),
                            destroyOnClose: true,
                            width: isMobile ? "100%" : 900,
                            footer: null,
                            keyboard: false,
                            maskClosable: false,
                            className: `modal-company ${animation}`,
                            rootClassName: `modal-company-root ${animation}`
                        }}
                        scrollToFirstError={true}
                        preserve={false}
                        form={form}
                        onFinish={submitReview}
                        initialValues={dataInit?.user?.id ? dataInit : {}}
                        submitter={{
                            render: (_: any, dom: any) => <FooterToolbar>{dom}</FooterToolbar>,
                            submitButtonProps: {
                                icon: <CheckSquareOutlined />
                            },
                            searchConfig: {
                                resetText: "Hủy",
                                submitText: <>Cập nhật</>,
                            }
                        }}
                    >
                        <Row gutter={16}>
                            <Col lg={12} md={12} sm={24} xs={24}>
                                <ProFormText
                                    label="Email"
                                    name="email"
                                    disabled
                                    initialValue={dataInit?.user?.email}
                                    rules={[{ required: true, message: 'Vui lòng không bỏ trống' }]}
                                    placeholder="Nhập email"
                                />
                            </Col>
                            <Col lg={6} md={6} sm={24} xs={24}>
                                <ProFormText
                                    label="Rate"
                                    name="rate"
                                    disabled
                                    rules={[{ required: true, message: 'Vui lòng không bỏ trống' }]}
                                    placeholder="Nhập rate"
                                />
                            </Col>
                            <Col lg={6} md={6} sm={24} xs={24}>
                                <ProFormSwitch
                                    label="Trạng thái"
                                    name="active"
                                    checkedChildren="ACTIVE"
                                    unCheckedChildren="INACTIVE"
                                    initialValue={true}
                                    fieldProps={{
                                        defaultChecked: true,
                                    }}
                                />
                            </Col>
                            <Col lg={24} md={24} sm={24} xs={24}>
                                <ProFormText
                                    label="Title"
                                    name="title"
                                    disabled
                                    rules={[{ required: true, message: 'Vui lòng không bỏ trống' }]}
                                    placeholder="Nhập title"
                                />
                            </Col>
                            <Col lg={24} md={24} sm={24} xs={24}>
                                <ProFormTextArea
                                    label="Favorite"
                                    name="favorite"
                                    disabled
                                    rules={[{ required: true, message: 'Vui lòng không bỏ trống' }]}
                                    placeholder="Nhập favorite"
                                    fieldProps={{
                                        rows: 7
                                    }}
                                />
                            </Col>
                            <Col lg={24} md={24} sm={24} xs={24}>
                                <ProFormTextArea
                                    label="Improve"
                                    name="improve"
                                    disabled
                                    rules={[{ required: true, message: 'Vui lòng không bỏ trống' }]}
                                    placeholder="Nhập improve"
                                    fieldProps={{
                                        rows: 7
                                    }}
                                />
                            </Col>
                        </Row>
                    </ModalForm>
                </>
            }
        </>
    )
}

export default ModuleReview;
