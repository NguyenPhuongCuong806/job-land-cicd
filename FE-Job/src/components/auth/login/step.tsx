import * as React from 'react';
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { styled, alpha } from '@mui/material/styles';
import OutlinedInput from "@mui/material/OutlinedInput";
import FormHelperText from "@mui/material/FormHelperText";
import { sendRequest } from '@/utils/api';
import { useToast } from '@/utils/toast';
import LoadingButton from '@mui/lab/LoadingButton';

const steps = ['Xác thực email', 'Nhập mã xác thực', 'Hoàn thành xác thực'];

const Input = styled(OutlinedInput)(({ theme }) => [
    {
        flex: 1,
        backgroundColor: "#fff",
        height: "46.7px",
        borderRadius: "4px",
        fontSize: "14px",
        color: "#121212",
        lineHeight: 1.5,
        fontWeight: 400,
    }
]);

interface IProps {
    email: string;
}

const StepLogin = (props: IProps) => {
    const { email } = props;

    const [activeStep, setActiveStep] = React.useState(0);
    const [skipped, setSkipped] = React.useState(new Set<number>());
    const [verify, setVerify] = React.useState<string>('');
    const [loading, setLoading] = React.useState<boolean>(false);
    const handleClick = () => {
        setLoading(true);
    }
    const toast = useToast();

    const isStepSkipped = (step: number) => {
        return skipped.has(step);
    };

    const handleNext = () => {
        let newSkipped = skipped;
        if (isStepSkipped(activeStep)) {
            newSkipped = new Set(newSkipped.values());
            newSkipped.delete(activeStep);
        }

        setActiveStep((prevActiveStep) => prevActiveStep + 1);
        setSkipped(newSkipped);
    };

    const handleBack = () => {
        setActiveStep((prevActiveStep) => prevActiveStep - 1);
    };

    const handleSendVerify = async () => {
        handleClick()
        const res = await sendRequest<IBackendRes<void>>({
            url: `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/auth/recode-verify`,
            method: "GET",
            queryParams: { email }
        })

        if (+res?.statusCode === 200) {
            setLoading(false);
            handleNext()
        }
        else {
            toast.error(res?.message)
        }
    }

    const handleTakeVerify = () => {
        if (verify) {
            handleNext();
        }
    }

    const handleVerify = async () => {
        if (verify) {
            const res = await sendRequest<IBackendRes<void>>({
                url: `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/auth/verify`,
                method: "POST",
                body: {
                    email: email,
                    codeId: verify,
                }
            })

            if (+res?.statusCode === 200) {
                handleNext()
                setVerify("");
            }
            else {
                toast.error(res?.message)
            }
        }

    }

    return (
        <Box sx={{ width: '100%' }}>
            <Stepper activeStep={activeStep}>
                {steps.map((label, index) => {
                    const stepProps: { completed?: boolean } = {};
                    const labelProps: {
                        optional?: React.ReactNode;
                    } = {};
                    return (
                        <Step key={label} {...stepProps}>
                            <StepLabel {...labelProps}>
                                <Box sx={{ display: { lg: "block", xs: "none" } }}>{label}</Box>
                            </StepLabel>
                        </Step>
                    );
                })}
            </Stepper>
            {activeStep === steps.length
                ?
                (
                    <React.Fragment>
                        <Typography sx={{ mt: 2, mb: 1 }}>
                            Bạn đã kích hoạt tài khoản thành công, đăng nhập để sử dụng
                        </Typography>
                        <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
                            <Box sx={{ flex: '1 1 auto' }} />
                        </Box>
                    </React.Fragment>
                )
                : activeStep === 0
                    ?
                    (
                        <React.Fragment>
                            <Typography sx={{ mt: 2, mb: 1 }}>Nhận lại mã xác thực:</Typography>
                            <Input fullWidth disabled value={email} />
                            <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
                                <Button
                                    color="inherit"
                                    disabled={activeStep === 0}
                                    onClick={handleBack}
                                    sx={{ mr: 1 }}
                                >
                                    Back
                                </Button>
                                <Box sx={{ flex: '1 1 auto' }} />
                                <LoadingButton
                                    loading={loading}
                                    onClick={handleSendVerify}
                                >
                                    {activeStep === steps.length - 1 ? 'Finish' : 'Next'}
                                </LoadingButton>
                            </Box>
                        </React.Fragment>
                    )
                    : activeStep === 1
                        ?
                        (
                            <React.Fragment>
                                <Typography sx={{ mt: 2, mb: 1 }}>Nhập mã xác thực mới:</Typography>
                                <Input
                                    fullWidth
                                    value={verify}
                                    onChange={(e) => setVerify(e.target.value)}
                                />
                                {
                                    !verify
                                    &&
                                    <FormHelperText id="component-error-text" sx={{ color: "#f60d00" }}>Thông tin bắt buộc</FormHelperText>
                                }
                                <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
                                    <Button
                                        color="inherit"
                                        onClick={handleBack}
                                        sx={{ mr: 1 }}
                                    >
                                        Back
                                    </Button>
                                    <Box sx={{ flex: '1 1 auto' }} />
                                    <Button onClick={handleTakeVerify}>
                                        {activeStep === steps.length - 1 ? 'Finish' : 'Next'}
                                    </Button>
                                </Box>
                            </React.Fragment>
                        )
                        : activeStep === 2
                            ?
                            (
                                <React.Fragment>
                                    <Typography sx={{ mt: 2, mb: 1, textAlign: "center" }}>Hoàn thành xác minh tài khoản</Typography>
                                    <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
                                        <Button
                                            color="inherit"
                                            onClick={handleBack}
                                            sx={{ mr: 1 }}
                                        >
                                            Back
                                        </Button>
                                        <Box sx={{ flex: '1 1 auto' }} />
                                        <Button onClick={handleVerify}>
                                            {activeStep === steps.length - 1 ? 'Finish' : 'Next'}
                                        </Button>
                                    </Box>
                                </React.Fragment>
                            )
                            :
                            <></>
            }
        </Box>
    );
};

export default StepLogin;