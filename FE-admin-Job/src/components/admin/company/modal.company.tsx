import { CheckSquareOutlined, LoadingOutlined, PlusOutlined } from "@ant-design/icons";
import { FooterToolbar, ModalForm, ProCard, ProFormSelect, ProFormSwitch, ProFormText, ProFormTextArea } from "@ant-design/pro-components";
import { Col, ConfigProvider, Form, Modal, Row, Upload, message, notification } from "antd";
import 'styles/reset.scss';
import { isMobile } from 'react-device-detect';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { useEffect, useState } from "react";
import { callCreateCompany, callFetchAllSkill, callRevalidate, callUpdateCompany, callUploadSingleFile } from "@/config/api";
import { ICompany, ISkill } from "@/types/backend";
import { v4 as uuidv4 } from 'uuid';
import enUS from 'antd/lib/locale/en_US';

interface IProps {
    openModal: boolean;
    setOpenModal: (v: boolean) => void;
    dataInit?: ICompany | null;
    setDataInit: (v: any) => void;
    reloadTable: () => void;
}

interface ICompanyForm {
    name: string;
    address: string;
    status: boolean;
    country: string;
    overtime: boolean;
    skills: ISkillSelect[]
    workStartTime: string;
    workEndTime: string;
    companyModelEnum: string
    companySizeEnum: string;
    companyType: string;
}

interface ICompanyLogo {
    name: string;
    uid: string;
}

interface ISkillSelect {
    label: string;
    value: string;
    key?: string;
}

const dayInWeek = {
    monday: "Thứ 2",
    tuesday: "Thứ 3",
    wednesday: "Thứ 4",
    thursday: "Thứ 5",
    friday: "Thứ 6",
    saturday: "Thứ 7",
    sunday: "Chủ nhật"
}

const ModalCompany = (props: IProps) => {
    const { openModal, setOpenModal, reloadTable, dataInit, setDataInit } = props;

    //modal animation
    const [animation, setAnimation] = useState<string>('open');
    const [skills, setSkills] = useState<ISkillSelect[]>([]);

    const [loadingUpload, setLoadingUpload] = useState<boolean>(false);
    const [dataLogo, setDataLogo] = useState<ICompanyLogo[]>([]);
    const [previewOpen, setPreviewOpen] = useState(false);
    const [previewImage, setPreviewImage] = useState('');
    const [previewTitle, setPreviewTitle] = useState('');

    const [value, setValue] = useState<string>("");
    const [valueExpertise, setValueExpertise] = useState<string>("");
    const [form] = Form.useForm();

    useEffect(() => {
        const init = async () => {
            const temp = await fetchSkillList();
            setSkills(temp);

            if (dataInit && dataInit.id) {
                if (dataInit.description) {
                    setValue(dataInit.description);
                }
                if (dataInit.expertise) {
                    setValueExpertise(dataInit.expertise);
                }
                if (dataInit.logo) {
                    setDataLogo([{
                        name: dataInit.logo,
                        uid: uuidv4()
                    }]);
                }

                const temp: any = dataInit.skills?.map((item: ISkill) => {
                    return {
                        label: item.name,
                        value: item.id,
                        key: item.id
                    }
                })
                form.setFieldsValue({
                    skills: temp,
                });
            }
        }
        init();
        return () => form.resetFields()
    }, [dataInit]);

    const submitCompany = async (valuesForm: ICompanyForm) => {
        const { name, address, status, country, overtime, workStartTime,
            workEndTime, companyModelEnum, companySizeEnum, companyType } = valuesForm;

        if (dataLogo.length === 0) {
            message.error('Vui lòng upload ảnh Logo')
            return;
        }

        let arrSkills = [];
        if (typeof valuesForm?.skills?.[0] === 'object') {
            arrSkills = valuesForm?.skills?.map((item: any) => { return { id: item.value } });
        } else {
            arrSkills = valuesForm?.skills?.map((item: any) => { return { id: +item } });
        }



        if (dataInit?.id) {
            //update
            const res = await callUpdateCompany(dataInit.id, name, address, value, valueExpertise, dataLogo[0].name, status,
                country, arrSkills, overtime, workStartTime, workEndTime, companyModelEnum, companySizeEnum, companyType
            );
            if (res.data) {
                message.success("Cập nhật company thành công");
                handleReset();
                reloadTable();
                callRevalidate("fetch-all-company-is-active")
                callRevalidate("fetch-company-byId")
            } else {
                notification.error({
                    message: 'Có lỗi xảy ra',
                    description: res.message
                });
            }
        } else {
            //create
            const res = await callCreateCompany(name, address, value, valueExpertise, dataLogo[0].name, status,
                country, arrSkills, overtime, workStartTime, workEndTime, companyModelEnum, companySizeEnum, companyType
            );
            if (res.data) {
                message.success("Thêm mới company thành công");
                handleReset();
                reloadTable();
                callRevalidate("fetch-all-company-is-active")
                callRevalidate("fetch-company-byId")
            } else {
                notification.error({
                    message: 'Có lỗi xảy ra',
                    description: res.message
                });
            }
        }
    }

    async function fetchSkillList(): Promise<ISkillSelect[]> {
        const res = await callFetchAllSkill(`page=1&size=100`);
        if (res && res.data) {
            const list = res.data.result;
            const temp = list.map(item => {
                return {
                    label: item.name as string,
                    value: `${item.id}` as string
                }
            })
            return temp;
        } else return [];
    }

    const handleReset = async () => {
        form.resetFields();
        setValue("");
        setValueExpertise("");
        setDataInit(null);

        //add animation when closing modal
        setAnimation('close')
        await new Promise(r => setTimeout(r, 400))
        setOpenModal(false);
        setAnimation('open')
    }

    const handleRemoveFile = (file: any) => {
        setDataLogo([])
    }

    const handlePreview = async (file: any) => {
        if (!file.originFileObj) {
            setPreviewImage(file.url);
            setPreviewOpen(true);
            setPreviewTitle(file.name || file.url.substring(file.url.lastIndexOf('/') + 1));
            return;
        }
        getBase64(file.originFileObj, (url: string) => {
            setPreviewImage(url);
            setPreviewOpen(true);
            setPreviewTitle(file.name || file.url.substring(file.url.lastIndexOf('/') + 1));
        });
    };

    const getBase64 = (img: any, callback: any) => {
        const reader = new FileReader();
        reader.addEventListener('load', () => callback(reader.result));
        reader.readAsDataURL(img);
    };

    const beforeUpload = (file: any) => {
        const isJpgOrPng = file.type === 'image/jpeg' || file.type === 'image/png';
        if (!isJpgOrPng) {
            message.error('You can only upload JPG/PNG file!');
        }
        const isLt2M = file.size / 1024 / 1024 < 2;
        if (!isLt2M) {
            message.error('Image must smaller than 2MB!');
        }
        return isJpgOrPng && isLt2M;
    };

    const handleChange = (info: any) => {
        if (info.file.status === 'uploading') {
            setLoadingUpload(true);
        }
        if (info.file.status === 'done') {
            setLoadingUpload(false);
        }
        if (info.file.status === 'error') {
            setLoadingUpload(false);
            message.error(info?.file?.error?.event?.message ?? "Đã có lỗi xảy ra khi upload file.")
        }
    };

    const handleUploadFileLogo = async ({ file, onSuccess, onError }: any) => {
        const res = await callUploadSingleFile(file, "company");
        if (res && res.data) {
            setDataLogo([{
                name: res.data.fileName,
                uid: uuidv4()
            }])
            if (onSuccess) onSuccess('ok')
        } else {
            if (onError) {
                setDataLogo([])
                const error = new Error(res.message);
                onError({ event: error });
            }
        }
    };


    return (
        <>
            {openModal &&
                <>
                    <ModalForm
                        title={<>{dataInit?.id ? "Cập nhật Company" : "Tạo mới Company"}</>}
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
                        onFinish={submitCompany}
                        initialValues={dataInit?.id ? dataInit : {}}
                        submitter={{
                            render: (_: any, dom: any) => <FooterToolbar>{dom}</FooterToolbar>,
                            submitButtonProps: {
                                icon: <CheckSquareOutlined />
                            },
                            searchConfig: {
                                resetText: "Hủy",
                                submitText: <>{dataInit?.id ? "Cập nhật" : "Tạo mới"}</>,
                            }
                        }}
                    >
                        <Row gutter={16}>
                            <Col lg={12} md={12} sm={24} xs={24}>
                                <ProFormText
                                    label="Tên công ty"
                                    name="name"
                                    rules={[{ required: true, message: 'Vui lòng không bỏ trống' }]}
                                    placeholder="Nhập tên công ty"
                                />
                            </Col>
                            <Col lg={12} md={12} sm={24} xs={24}>
                                <ProFormSwitch
                                    label="Trạng thái"
                                    name="status"
                                    checkedChildren="ACTIVE"
                                    unCheckedChildren="INACTIVE"
                                    initialValue={true}
                                    fieldProps={{
                                        defaultChecked: true,
                                    }}
                                />
                            </Col>

                            <Col span={8}>
                                <Form.Item
                                    labelCol={{ span: 24 }}
                                    label="Ảnh Logo"
                                    name="logo"
                                    rules={[{
                                        required: true,
                                        message: 'Vui lòng không bỏ trống',
                                        validator: () => {
                                            if (dataLogo.length > 0) return Promise.resolve();
                                            else return Promise.reject(false);
                                        }
                                    }]}
                                >
                                    <ConfigProvider locale={enUS}>
                                        <Upload
                                            name="logo"
                                            listType="picture-card"
                                            className="avatar-uploader"
                                            maxCount={1}
                                            multiple={false}
                                            customRequest={handleUploadFileLogo}
                                            beforeUpload={beforeUpload}
                                            onChange={handleChange}
                                            onRemove={(file) => handleRemoveFile(file)}
                                            onPreview={handlePreview}
                                            defaultFileList={
                                                dataInit?.id ?
                                                    [
                                                        {
                                                            uid: uuidv4(),
                                                            name: dataInit?.logo ?? "",
                                                            status: 'done',
                                                            url: `${import.meta.env.VITE_BACKEND_URL_UPLOAD}/storage/company/${dataInit?.logo}`,
                                                        }
                                                    ] : []
                                            }

                                        >
                                            <div>
                                                {loadingUpload ? <LoadingOutlined /> : <PlusOutlined />}
                                                <div style={{ marginTop: 8 }}>Upload</div>
                                            </div>
                                        </Upload>
                                    </ConfigProvider>
                                </Form.Item>

                            </Col>

                            <Col span={16}>
                                <ProFormTextArea
                                    label="Địa chỉ"
                                    name="address"
                                    rules={[{ required: true, message: 'Vui lòng không bỏ trống' }]}
                                    placeholder="Nhập địa chỉ công ty"
                                    fieldProps={{
                                        autoSize: { minRows: 4 }
                                    }}
                                />
                            </Col>

                            <Col lg={12} md={12} sm={24} xs={24}>
                                <ProFormText
                                    label="Quốc gia"
                                    name="country"
                                    rules={[{ required: true, message: 'Vui lòng không bỏ trống' }]}
                                    placeholder="Nhập quốc gia của công ty"
                                />
                            </Col>

                            <Col lg={12} md={12} sm={24} xs={24}>
                                <ProFormSwitch
                                    label="Làm ngoài giờ"
                                    name="overtime"
                                    checkedChildren="Có"
                                    unCheckedChildren="Không"
                                    initialValue={true}
                                    fieldProps={{
                                        defaultChecked: true,
                                    }}
                                />
                            </Col>

                            <Col span={24} md={24}>
                                <ProFormSelect
                                    name="skills"
                                    label="Kỹ năng yêu cầu"
                                    options={skills}
                                    placeholder="Please select a skill"
                                    rules={[{ required: true, message: 'Vui lòng chọn kỹ năng!' }]}
                                    allowClear
                                    mode="multiple"
                                    fieldProps={{
                                        suffixIcon: null
                                    }}
                                />
                            </Col>

                            <Col lg={12} md={12} sm={24} xs={24}>
                                <ProFormSelect
                                    name="companyModelEnum"
                                    label="Mô hình công ty"
                                    valueEnum={{
                                        OUTSOURCE: 'OUTSOURCE',
                                        PRODUCT: 'PRODUCT',
                                        OTHER: 'OTHER',
                                    }}
                                    placeholder='Vui lòng không bỏ trống'
                                    rules={[{ required: true, message: 'Vui lòng chọn!' }]}
                                />
                            </Col>

                            <Col lg={12} md={12} sm={24} xs={24}>
                                <ProFormText
                                    label="Lĩnh vực công ty"
                                    name="companyType"
                                    // rules={[{ required: true, message: 'Vui lòng không bỏ trống' }]}
                                    placeholder="Nhập lĩnh vực của công ty"
                                />
                            </Col>

                            <Col lg={8} md={12} sm={24} xs={24}>
                                <ProFormSelect
                                    name="companySizeEnum"
                                    label="Quy mô công ty"
                                    valueEnum={{
                                        SMALL: 'Dưới 50 nhân viên',
                                        MEDIUM: '50-250 nhân viên',
                                        LARGE: '250+ nhân viên',
                                    }}
                                    placeholder='Vui lòng không bỏ trống'
                                    rules={[{ required: true, message: 'Vui lòng chọn!' }]}
                                />
                            </Col>

                            <Col lg={8} md={12} sm={24} xs={24}
                            >
                                <ProFormSelect
                                    name="workStartTime"
                                    label="Ngày làm bắt đầu trong tuần"
                                    valueEnum={dayInWeek}
                                    placeholder='Vui lòng không bỏ trống'
                                    rules={[{ required: true, message: 'Vui lòng chọn!' }]}
                                />
                            </Col>

                            <Col lg={8} md={12} sm={24} xs={24}
                            >
                                <ProFormSelect
                                    name="workEndTime"
                                    label="Ngày làm kết thúc trong tuần"
                                    valueEnum={dayInWeek}
                                    placeholder='Vui lòng không bỏ trống'
                                    rules={[{ required: true, message: 'Vui lòng chọn!' }]}
                                />
                            </Col>

                            <ProCard
                                title="Miêu tả"
                                // subTitle="mô tả công ty"
                                headStyle={{ color: '#d81921' }}
                                style={{ marginBottom: 20 }}
                                headerBordered
                                size="small"
                                bordered
                            >
                                <Col span={24}>
                                    <ReactQuill
                                        theme="snow"
                                        value={value}
                                        onChange={setValue}

                                    />
                                </Col>
                            </ProCard>

                            <ProCard
                                title="Chuyên môn"
                                // subTitle="mô tả công ty"
                                headStyle={{ color: '#d81921' }}
                                style={{ marginBottom: 20 }}
                                headerBordered
                                size="small"
                                bordered
                            >
                                <Col span={24}>
                                    <ReactQuill
                                        theme="snow"
                                        value={valueExpertise}
                                        onChange={setValueExpertise}
                                    />
                                </Col>
                            </ProCard>
                        </Row>
                    </ModalForm>
                    <Modal
                        open={previewOpen}
                        title={previewTitle}
                        footer={null}
                        onCancel={() => setPreviewOpen(false)}
                        style={{ zIndex: 1500 }}
                    >
                        <img alt="example" style={{ width: '100%' }} src={previewImage} />
                    </Modal>
                </>
            }
        </>
    )
}

export default ModalCompany;
