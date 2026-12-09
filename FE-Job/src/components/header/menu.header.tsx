'use client'
import React from "react";
import Stack from '@mui/material/Stack';
import { alpha, styled } from "@mui/material/styles";
import { useLocale, useTranslations } from "next-intl";
import { signOut, useSession } from "next-auth/react";
import Avatar from "@mui/material/Avatar";
import Typography from "@mui/material/Typography";
import { debounce } from "@mui/material";
import ButtonBase from "@mui/material/ButtonBase";
import Popper from '@mui/material/Popper';
import Paper from '@mui/material/Paper';
import Fade from '@mui/material/Fade';
import Box from "@mui/material/Box";
import { Link } from "@/navigation";
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import WorkOutlineIcon from '@mui/icons-material/WorkOutline';
import MailOutlineIcon from '@mui/icons-material/MailOutline';
import LogoutIcon from '@mui/icons-material/Logout';
import ROUTES from "@/utils/route";
import PersonIcon from '@mui/icons-material/Person';
import { useRouter } from "next-nprogress-bar";

type ProductSubMenuProps = {
    name: React.ReactNode;
    chip?: React.ReactNode;
    href?: string;
    icon?: React.ReactNode
} & Omit<JSX.IntrinsicElements['a'], 'ref'>;

const ProductSubMenu = React.forwardRef<HTMLAnchorElement, ProductSubMenuProps>(
    function ProductSubMenu({ icon, name, chip, href, ...props }, ref) {
        return (
            <Box
                component={Link}
                href={href || '#'}
                ref={ref}
                sx={(theme) => ({
                    display: 'flex',
                    alignItems: 'center',
                    py: 1,
                    px: 1,
                    color: "gray",
                    '&:hover, &:focus': {
                        backgroundColor: (theme.vars || theme).palette.grey[50],
                        outline: 0,
                        '@media (hover: none)': {
                            backgroundColor: 'initial',
                            outline: 'initial',
                        },
                    },
                    ...theme.applyDarkStyles({
                        '&:hover, &:focus': {
                            backgroundColor: alpha(theme.palette.primaryDark[700], 0.4),
                        },
                    }),
                })}
                {...props}
            >
                <Box sx={{ gap: 1, display: "flex", alignItems: "center" }}>
                    {icon}
                    <Typography color="text.primary" variant="body2" fontWeight="bold">
                        {name}
                    </Typography>
                </Box>
                {chip}
            </Box>
        );
    },
);

const JOB_IDS = [
    'resume-CV',
    'my-job',
    'subscriber-email',
    'logout'
];

const MenuHeader = () => {

    const { data } = useSession();
    const t = useTranslations('Header');
    const router = useRouter();
    const locale = useLocale();

    const [subMenuOpen, setSubMenuOpen] = React.useState<null | 'products' | 'docs'>(null);
    const productsMenuRef = React.useRef<HTMLButtonElement>(null);


    const setSubMenuOpenDebounced = React.useMemo(
        () => debounce(setSubMenuOpen, 40),
        [setSubMenuOpen],
    );

    const setSubMenuOpenUndebounce = (value: typeof subMenuOpen) => () => {
        setSubMenuOpenDebounced.clear();
        setSubMenuOpen(value);
    };

    const handleClickMenu = (value: typeof subMenuOpen) => () => {
        setSubMenuOpenDebounced.clear();
        setSubMenuOpen(subMenuOpen ? null : value);
    };

    React.useEffect(() => {
        return () => {
            setSubMenuOpenDebounced.clear();
        };
    }, [setSubMenuOpenDebounced]);

    return (
        <>
            <li
                onMouseEnter={setSubMenuOpenUndebounce('products')}
                onFocus={setSubMenuOpenUndebounce('products')}
                onMouseLeave={() => setSubMenuOpenDebounced(null)}
                onBlur={setSubMenuOpenUndebounce(null)}
                style={{
                    listStyleType: 'none'
                }}
            >
                <ButtonBase
                    ref={productsMenuRef}
                    aria-haspopup
                    aria-expanded={subMenuOpen === 'products' ? 'true' : 'false'}
                    onClick={handleClickMenu('products')}
                    aria-controls={subMenuOpen === 'products' ? 'products-popper' : undefined}
                >
                    <Stack direction={"row"} spacing={1} alignItems={"center"}>
                        {
                            data?.user?.avatar
                                ?
                                <Avatar
                                    alt="User Avatar"
                                    src={`${process.env.NEXT_PUBLIC_BACKEND_URL}/storage/avatar/${data?.user?.avatar}`}
                                />
                                :
                                <Avatar
                                    alt="User Avatar"
                                >
                                    <PersonIcon />
                                </Avatar>
                        }
                        <Typography color={"#fff"} variant="body2"
                            sx={{ display: { md: "block", xs: "none" } }}
                        >
                            {data?.user?.name}
                        </Typography>
                    </Stack>
                </ButtonBase>
                <Popper
                    id="products-popper"
                    open={subMenuOpen === 'products'}
                    anchorEl={productsMenuRef.current}
                    transition
                    placement="bottom-start"
                    style={{
                        zIndex: 1200,
                        pointerEvents: subMenuOpen === 'products' ? undefined : 'none',
                    }}
                >
                    {({ TransitionProps }) => (
                        <Fade {...TransitionProps} timeout={250}>
                            <Paper
                                variant="outlined"
                                sx={(theme) => ({
                                    mt: 1,
                                    minWidth: 200,
                                    overflow: 'hidden',
                                    borderColor: 'grey.200',
                                    bgcolor: 'background.paper',
                                    boxShadow: `0px 4px 16px ${alpha(theme.palette.grey[200], 0.8)}`,
                                    '& ul': {
                                        margin: 0,
                                        padding: 0,
                                        listStyle: 'none',
                                    },
                                    '& li:not(:last-of-type)': {
                                        borderBottom: '1px solid',
                                        borderColor: 'grey.100',
                                    },
                                    '& a': { textDecoration: 'none' },
                                    ...theme.applyDarkStyles({
                                        borderColor: 'primaryDark.700',
                                        bgcolor: 'primaryDark.900',
                                        boxShadow: `0px 4px 16px ${alpha(theme.palette.common.black, 0.8)}`,
                                        '& li:not(:last-of-type)': {
                                            borderColor: 'primaryDark.700',
                                        },
                                    }),
                                })}
                            >
                                <ul>
                                    <li>
                                        <ProductSubMenu
                                            id={JOB_IDS[0]}
                                            href={`/${locale === 'vi' ? 'thong-tin-ca-nhan' : 'profile'}`}
                                            icon={<PersonOutlineIcon />}
                                            name={
                                                `${t('menuHeader.profile')}`
                                            }
                                        />
                                    </li>
                                    <li>
                                        <ProductSubMenu
                                            id={JOB_IDS[1]}
                                            href={`/${locale === 'vi' ? 'viec-lam-cua-toi' : 'my-job'}`}
                                            icon={<WorkOutlineIcon />}
                                            name={`${t('menuHeader.myJob')}`}
                                        />
                                    </li>
                                    <li>
                                        <ProductSubMenu
                                            id={JOB_IDS[2]}
                                            href={`/${locale === 'vi' ? 'dang-ky-cong-viec' : 'subscriber'}`}
                                            icon={<MailOutlineIcon />}
                                            name={`${t('menuHeader.subscriber')}`}
                                        />
                                    </li>
                                    <li>
                                        <ProductSubMenu
                                            id={JOB_IDS[3]}
                                            onClick={() => {
                                                signOut({ redirect: false })
                                                    .then(() => {
                                                        router.push(`/${locale}/${locale === 'vi' ? 'dang-nhap' : 'login'}`)
                                                        router.refresh()
                                                    })
                                            }}
                                            icon={<LogoutIcon />}
                                            name={`${t('menuHeader.logout')}`}
                                        />
                                    </li>
                                </ul>
                            </Paper>
                        </Fade>
                    )}
                </Popper>
            </li>
        </>
    );
};

export default MenuHeader;