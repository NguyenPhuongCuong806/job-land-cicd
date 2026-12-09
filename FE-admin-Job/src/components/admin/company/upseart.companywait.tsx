import { Breadcrumb, Col, ConfigProvider, Divider, Form, Modal, Row, Upload, message, notification } from "antd";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { DebounceSelect } from "../user/debouce.select";
import { FooterToolbar, ProForm, ProFormSelect, ProFormSwitch, ProFormText, ProFormTextArea } from "@ant-design/pro-components";
import styles from 'styles/admin.module.scss';
import { useState, useEffect } from 'react';
import { callActionPassCompanyCreate, callCreateJob, callFetchAllSkill, callFetchCompanyById, callRevalidate, callUpdateJob, callUploadSingleFile } from "@/config/api";
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { CheckSquareOutlined, LoadingOutlined, PlusOutlined } from "@ant-design/icons";
import enUS from 'antd/lib/locale/en_US';
import dayjs from 'dayjs';
import { ICompany, ISkill } from "@/types/backend";
import { useAppSelector } from "@/redux/hooks";
import { v4 as uuidv4 } from 'uuid';

interface ISkillSelect {
    label: string;
    value: string;
    key?: string;
}

interface ICompanyLogo {
    name: string;
    uid: string;
    status: string;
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

const dayInWeek = {
    monday: "Thứ 2",
    tuesday: "Thứ 3",
    wednesday: "Thứ 4",
    thursday: "Thứ 5",
    friday: "Thứ 6",
    saturday: "Thứ 7",
    sunday: "Chủ nhật"
}

const ViewUpsertCompanyWait = (props: any) => {
    const [skills, setSkills] = useState<ISkillSelect[]>([]);

    const navigate = useNavigate();
    const [value, setValue] = useState<string>("");
    const user = useAppSelector(state => state.account.user);

    const [loadingUpload, setLoadingUpload] = useState<boolean>(false);
    const [dataLogo, setDataLogo] = useState<ICompanyLogo[]>([]);
    const [previewOpen, setPreviewOpen] = useState(false);
    const [previewImage, setPreviewImage] = useState('');
    const [previewTitle, setPreviewTitle] = useState('');
    const [valueExpertise, setValueExpertise] = useState<string>("");

    let location = useLocation();
    let params = new URLSearchParams(location.search);
    const id = params?.get("id"); // job id
    const [dataUpdate, setDataUpdate] = useState<any | null>(null);
    const [form] = Form.useForm();

    useEffect(() => {
        const init = async () => {
            const temp = await fetchSkillList();
            setSkills(temp);

            if (id) {
                const res = await callFetchCompanyById(id);
                if (res && res.data) {
                    setDataUpdate(res.data);
                    setValue(res.data?.waitActive?.description as string);
                    setValueExpertise(res.data?.waitActive?.expertise as string);
                    setDataLogo([{
                        name: res.data?.waitActive?.logo as string,
                        uid: uuidv4(),
                        status: 'done',
                    }]);

                    //skills
                    const temp: any = res.data?.waitActive?.skills?.map((item: ISkill) => {
                        return {
                            label: item.name,
                            value: item.id,
                            key: item.id
                        }
                    })
                    form.setFieldsValue({
                        ...res.data?.waitActive,
                        skills: temp
                    })
                }
            }
        }
        init();
        return () => form.resetFields()
    }, [id])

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
                uid: uuidv4(),
                status: 'done',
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

    const onFinish = async (values: ICompanyForm) => {
        const { name, address, status, country, overtime, workStartTime,
            workEndTime, companyModelEnum, companySizeEnum, companyType } = values;
        if (dataUpdate?.id) {
            //update
            let arrSkills = [];
            if (typeof values?.skills?.[0] === 'object') {
                arrSkills = values?.skills?.map((item: any) => { return { id: item.value } });
            } else {
                arrSkills = values?.skills?.map((item: any) => { return { id: +item } });
            }

            const company = {
                name: name,
                address: address,
                country: country,
                overtime: overtime,
                logo: dataLogo[0].name,
                workStartTime: workStartTime,
                workEndTime: workEndTime,
                companyModelEnum: companyModelEnum,
                companySizeEnum: companySizeEnum,
                companyType: companyType,
                skills: arrSkills,
                description: value,
                expertise: valueExpertise

            }

            const res = await callActionPassCompanyCreate(company, dataUpdate.id);
            if (res.data) {
                message.success("Cập nhật company thành công");
                navigate('/admin/company')
                callRevalidate("fetch-all-company-is-active")
                callRevalidate("fetch-company-byId")
                callRevalidate("fetch-all-job")
                callRevalidate("fetch-job-byId")
            } else {
                notification.error({
                    message: 'Có lỗi xảy ra',
                    description: res.message
                });
            }
        }
    }

    return (
        <div className={styles["upsert-job-container"]}>
            <div className={styles["title"]}>
                <Breadcrumb
                    separator=">"
                    items={[
                        {
                            title: <Link to="/admin/company">Manage Company</Link>,
                        },
                        {
                            title: 'Upsert Company',
                        },
                    ]}
                />
            </div>
            <div >

                <ConfigProvider locale={enUS}>
                    <ProForm
                        form={form}
                        onFinish={onFinish}
                        submitter={
                            {
                                searchConfig: {
                                    resetText: "Hủy",
                                    submitText: <>Duyệt company</>
                                },
                                onReset: () => navigate('/admin/company'),
                                render: (_: any, dom: any) => <FooterToolbar>{dom}</FooterToolbar>,
                                submitButtonProps: {
                                    icon: <CheckSquareOutlined />
                                },
                            }
                        }
                    >

                        <Row gutter={[20, 20]}>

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
                                            // onChange={handleChange}
                                            onRemove={(file) => handleRemoveFile(file)}
                                            onPreview={handlePreview}
                                            fileList={
                                                dataLogo?.length > 0 ?
                                                    [
                                                        {
                                                            uid: uuidv4(),
                                                            name: dataLogo?.length > 0 ? dataLogo[0]?.name : "",
                                                            status: 'done',
                                                            url: `${import.meta.env.VITE_BACKEND_URL_UPLOAD}/storage/company/${dataLogo?.length > 0 ? dataLogo[0]?.name : ""}`,
                                                        },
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

                            <Col span={24} md={12}>
                                <ProFormText
                                    label="Quốc gia"
                                    name="country"
                                    rules={[
                                        { required: true, message: 'Vui lòng không bỏ trống' },
                                    ]}
                                    placeholder="Nhập tên job"
                                />
                            </Col>
                            <Col span={24} md={6}>
                                <ProFormSelect
                                    name="skills"
                                    label="Kỹ năng chủ yếu"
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

                            <Col span={24} md={6}>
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
                            <Col span={24} md={6}>
                                <ProFormText
                                    label="Lĩnh vực công ty"
                                    name="companyType"
                                    // rules={[{ required: true, message: 'Vui lòng không bỏ trống' }]}
                                    placeholder="Nhập lĩnh vực của công ty"
                                />
                            </Col>

                            <Col span={24} md={6}>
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

                            <Col span={24} md={6}>
                                <ProFormSelect
                                    name="workStartTime"
                                    label="Ngày làm bắt đầu trong tuần"
                                    valueEnum={dayInWeek}
                                    placeholder='Vui lòng không bỏ trống'
                                    rules={[{ required: true, message: 'Vui lòng chọn!' }]}
                                />
                            </Col>

                            <Col span={24} md={6}>
                                <ProFormSelect
                                    name="workEndTime"
                                    label="Ngày làm kết thúc trong tuần"
                                    valueEnum={dayInWeek}
                                    placeholder='Vui lòng không bỏ trống'
                                    rules={[{ required: true, message: 'Vui lòng chọn!' }]}
                                />
                            </Col>

                        </Row>
                        <Row gutter={[20, 20]}>
                            <Col span={24}>
                                <ProForm.Item
                                    name="description"
                                    label="Miêu tả"
                                    rules={[{ required: true, message: 'Vui lòng nhập miêu tả compay!' }]}
                                >
                                    <ReactQuill
                                        theme="snow"
                                        value={value}
                                        onChange={setValue}
                                    />
                                </ProForm.Item>
                            </Col>
                            <Col span={24}>
                                <ProForm.Item
                                    name="expertise"
                                    label="Chuyên môn"
                                    rules={[{ required: true, message: 'Vui lòng nhập miêu tả chuyên môn!' }]}
                                >
                                    <ReactQuill
                                        theme="snow"
                                        value={valueExpertise}
                                        onChange={setValueExpertise}
                                    />
                                </ProForm.Item>
                            </Col>
                        </Row>
                        <Divider />
                    </ProForm>
                    <Modal
                        open={previewOpen}
                        title={previewTitle}
                        footer={null}
                        onCancel={() => setPreviewOpen(false)}
                        style={{ zIndex: 1500 }}
                    >
                        <img alt="example" style={{ width: '100%' }} src={previewImage} />
                    </Modal>
                </ConfigProvider>

            </div>
        </div>
    )
}

export default ViewUpsertCompanyWait;