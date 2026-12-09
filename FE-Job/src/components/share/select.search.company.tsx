'use client'
import * as React from 'react';
import { useAutocomplete } from '@mui/base/useAutocomplete';
import { styled } from '@mui/system';
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';

const Input = styled('input')(({ theme }) => ({
    width: '100%', // Set to 100% to match the Listbox width
    backgroundColor: '#fff',
    color: '#000',
    outline: "none",
    minHeight: 48,
    fontSizeL: "16px",
    fontWeight: 600,
    borderRadius: "4px",
    border: "none",
    height: "100%",
    padding: "8px",
    "&:focus": {
        border: "1px solid #ced4da"
    }
}));

const Listbox = styled('ul')(({ theme }) => ({
    width: '100%', // Match the width of the input
    margin: 0,
    paddingTop: 9,
    paddingBottom: 9,
    paddingLeft: 2,
    paddingRight: 2,
    zIndex: 1,
    position: 'absolute', // Position it under the input
    top: '100%', // Position it directly below the input
    left: 0, // Start from the left edge
    listStyle: 'none',
    backgroundColor: '#fff',
    overflow: 'auto',
    maxHeight: 200,
    border: '1px solid #ced4da',
    borderRadius: "4px", // Same border-radius as the input
    boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.1)", // Optional shadow for a floating effect
    '& li.Mui-focused': {
        backgroundColor: '#fff5f5',
        color: '#121212',
        cursor: 'pointer',
    },
    '& li:active': {
        backgroundColor: '#2977f5',
        color: 'white',
    }
}));


interface IProps {
    data: ICompany[],
    title: string,
    setCompany: (v: string) => void;
}

export default function SelectSearchCompany(props: IProps) {

    const { data, title, setCompany } = props;

    const {
        getRootProps,
        getInputLabelProps,
        getInputProps,
        getListboxProps,
        getOptionProps,
        groupedOptions,
    } = useAutocomplete({
        id: 'use-company-demo',
        //@ts-ignore
        options: data,
        getOptionLabel: (option) => option.name,
        onChange: (event, newValue) => {
            setCompany(newValue?.id as string);
        }
    });

    return (
        <div style={{ position: 'relative', width: "100%" }}>
            <div {...getRootProps()} style={{
                display: "flex",
                alignItems: "center",
                minHeight: 48,
                border: "1px solid #ced4da",
                borderRadius: "4px",
            }}>
                <div style={{
                    padding: "4px", display: "flex",
                    justifyContent: "center", alignItems: "center",
                    color: "#dedede"
                }}>
                    <SearchOutlinedIcon />
                </div>
                <Input {...getInputProps()}
                    placeholder={title}
                />
            </div>
            {groupedOptions.length > 0 ? (
                <Listbox {...getListboxProps()}>
                    {(groupedOptions as typeof data).map((option, index) => {
                        //@ts-ignore
                        const { key, ...optionProps } = getOptionProps({ option, index });
                        return (
                            <li key={`${option.id}`} {...optionProps}>
                                {option.name}
                            </li>
                        );
                    })}
                </Listbox>
            ) : null}
        </div>
    );
}
