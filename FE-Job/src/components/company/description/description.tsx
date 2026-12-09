'use client'
import { Typography } from '@mui/material';
import React from 'react';
import parse from 'html-react-parser';
import { styled } from '@mui/material/styles';
import Paper from '@mui/material/Paper';
import { useTranslations } from 'next-intl';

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

const CompanyDescription = (props: IProps) => {

    const { company } = props;
    const t = useTranslations('InfoCompany');

    return (
        <Item>
            <div style={{ borderBottom: "1px dashed #dedede", paddingBottom: "16px" }}>
                <Typography variant='body2' fontSize={"22px"} fontWeight={700} color={"#121212"}>
                    {t('companyIntroduction')}
                </Typography>
            </div>
            <div style={{ paddingTop: "16px", fontFamily: "inherit", fontWeight: "600" }}>
                {parse(company?.description)}
            </div>
        </Item>
    );
};

export default CompanyDescription;