'use client'
import { styled } from '@mui/material/styles';
import Paper from '@mui/material/Paper';
import React from 'react';
import { Typography } from '@mui/material';
import parse from 'html-react-parser';
import Chip from '@mui/material/Chip';
import { useTranslations } from 'next-intl';


const Item = styled(Paper)(({ theme }) => ({
    ...theme.typography.body1,
    padding: theme.spacing(1),
    paddingLeft: theme.spacing(2),
    color: theme.palette.text.secondary,
    borderRadius: "4px"
}));

const StyledChip = styled(Chip)(({ theme }) => [
    {
        fontWeight: 700,
        '&.MuiChip-outlined': {
            color: "rgb(222, 222, 222)",
        },
        '&.MuiChip-filled': {
            borderColor: "none",
            backgroundColor: "#f7f7f7",
            color: "#414042",

        },
        '&:hover': {
            cursor: "pointer"
        },
    },
    theme.applyDarkStyles({
        '&.MuiChip-filled': {
            borderColor: (theme.vars || theme).palette.primary[500],
            backgroundColor: (theme.vars || theme).palette.primary[800],
            color: (theme.vars || theme).palette.primary[100],
        },
    }),
]);

interface IProps {
    company: ICompany
}

const ExpertiseCompany = (props: IProps) => {

    const { company } = props;
    const t = useTranslations('InfoCompany');

    return (
        <Item>
            <div style={{ borderBottom: "1px dashed #dedede", paddingBottom: "16px" }}>
                <Typography variant='body2' fontSize={"22px"} fontWeight={700} color={"#121212"}>
                    {t('ourExpertise')}
                </Typography>
            </div>
            <div style={{ paddingTop: "16px", display: 'flex', flexWrap: 'wrap', gap: 5, alignItems: 'center' }}>
                {
                    company?.skills?.length > 0
                    && company?.skills?.map((item, index) => {
                        return (
                            <StyledChip
                                size="medium"
                                label={item?.name}
                                key={item?.id}
                            />
                        )
                    })
                }
            </div>
            <div style={{ paddingTop: "16px", fontWeight: "600" }}>
                {parse(company?.expertise ? company.expertise : "")}
            </div>
        </Item>
    );
};

export default ExpertiseCompany;