'use client'
import Grid from "@mui/material/Grid";
import JobDescription from "./job.description";
import Box from "@mui/material/Box";
import InfoCompanyJob from "../home/jobs/info.company";
import { Session } from "next-auth";

interface IProps {
    job: IJob;
    params: string;
    resumeJob?: IJobApplied | null;
    company: ICompany | null;
    jobSave: IJobInApplied | null;
    session?: Session | null
}

const JobInfoComponent = (props: IProps) => {

    const { job, params, resumeJob, company, jobSave, session } = props;

    return (
        <div>
            <Grid container spacing={2}>
                <Grid item xs={12} md={8}>
                    <JobDescription
                        job={job}
                        params={params}
                        resumeJob={resumeJob}
                        jobSave={jobSave}
                        session={session}
                    />
                </Grid>
                <Grid item xs={12} md={4} display={{ md: "block", xs: "none" }}>
                    <Box sx={{ position: "sticky", top: 60 }}>
                        <InfoCompanyJob
                            company={company}
                        />
                    </Box>
                </Grid>
            </Grid>
        </div>
    )
}

export default JobInfoComponent;