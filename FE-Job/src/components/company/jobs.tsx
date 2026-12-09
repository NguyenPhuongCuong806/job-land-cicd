'use client'
import { styled } from '@mui/material/styles';
import Paper from '@mui/material/Paper';
import { Typography } from '@mui/material';
import JobByCompany from './jobs/job.company';
import Image from 'next/image';
import Box from '@mui/material/Box';
import SimpleBar from 'simplebar-react';
import 'simplebar-react/dist/simplebar.min.css';
import { useTranslations } from 'next-intl';

const Item = styled(Paper)(({ theme }) => ({
    ...theme.typography.body2,
    padding: theme.spacing(2),
    color: theme.palette.text.secondary,
    borderRadius: "4px",
    marginBottom: 8,
    cursor: "pointer",
    display: "flex",
    alignItems: "center"
}));

interface IProps {
    company: ICompany;
}

const JobCompany = (props: IProps) => {

    const { company } = props;
    const t = useTranslations('InfoCompany');

    const jobs = company?.jobs?.filter(items => items.action === "UPDATE"
        || items.action === "DELETE"
        || items.action === null
        && items.active === true);

    if (jobs?.length <= 0) {
        return (
            <Item>
                <Box sx={{
                    width: { xs: "64px", md: "64px" }, height: { xs: "64px", md: "64px" },
                    borderRadius: "8px",
                    position: 'relative',
                    overflow: "hidden",
                }}>
                    <Image
                        loading='lazy'
                        src="/assets/job/emptyjob.png"
                        layout="fill"
                        objectFit="contain"
                        alt="Profile Image"
                    />
                </Box>
                <Box sx={{ mx: 1 }} />
                <Typography color={"#a6a6a6"}>
                    {`${t('current')} ${company?.name} ${t('notJob')}.`}
                </Typography>
            </Item>
        )
    }

    return (
        <div>
            <div style={{ textAlign: "center", margin: "10px 0" }}>
                <Typography variant='h5' fontWeight={600}>
                    {`${company?.jobs?.filter(items => items.action === "UPDATE"
                        || items.action === "DELETE"
                        || items.action === null
                        && items.active === true).length.toString()} ${t('jobOpenings')}`}
                </Typography>
            </div>
            <Box sx={{ display: { lg: "block", xs: "none" } }}>
                <SimpleBar style={{ height: "calc(100vh - 50px)" }} >
                    {
                        jobs?.length > 0 &&
                        jobs.map((item, index) => {
                            return (
                                <div key={item?.id}>
                                    <JobByCompany
                                        job={item}
                                        company={company?.name}
                                        logo={company?.logo}
                                    />
                                </div>
                            )
                        })
                    }
                </SimpleBar>
            </Box>
            <Box sx={{ display: { lg: "none", xs: "block" } }}>
                {
                    jobs?.length > 0 &&
                    jobs.map((item, index) => {
                        return (
                            <div key={item?.id}>
                                <JobByCompany
                                    job={item}
                                    company={company?.name}
                                    logo={company?.logo}
                                />
                            </div>
                        )
                    })
                }
            </Box>
        </div>
    )
}

export default JobCompany;