'use client'
import { styled } from '@mui/material/styles';
import Paper from '@mui/material/Paper';
import Infocompany from './description/infocompany';
import Box from '@mui/material/Box';
import CompanyDescription from './description/description';
import ExpertiseCompany from './description/expertisecompany';

const Item = styled(Paper)(({ theme }) => ({
    ...theme.typography.body1,
    padding: theme.spacing(1),
    paddingLeft: theme.spacing(2),
    color: theme.palette.text.secondary,
    borderRadius: "4px"
}));

interface IProps {
    company: ICompany
}

const DescriptionCompany = (props: IProps) => {

    const { company } = props;

    return (
        <div>
            <Item>
                <Infocompany
                    company={company}
                />
            </Item>
            <Box sx={{ my: 2 }} />
            <CompanyDescription
                company={company}
            />
            <Box sx={{ my: 2 }} />
            <ExpertiseCompany
                company={company}
            />
        </div>
    )
}

export default DescriptionCompany;