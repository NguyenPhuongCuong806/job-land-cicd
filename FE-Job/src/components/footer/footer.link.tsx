'use client'
import Chip from '@mui/material/Chip';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Image from "next/image";
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import YouTubeIcon from '@mui/icons-material/YouTube';
import FacebookIcon from '@mui/icons-material/Facebook';
import { Link } from '@/navigation';

const FooterLink = () => {
    return (
        <>
            <div>
                <Link prefetch={false} href="/" aria-label="Go to homepage" style={{ marginBottom: 2 }}>
                    <Box sx={{ position: 'relative', width: 100, height: 50 }}>
                        <Image
                            loading='lazy'
                            src='/assets/logo/1.png'
                            layout="fill"
                            objectFit="contain"
                            alt="Picture of the author"
                        />
                    </Box>
                </Link>
                <Typography variant="subtitle1" fontWeight="semiBold" gutterBottom>
                    Ít nhưng mà chất
                </Typography>
                <Stack
                    direction={{ xs: 'column', sm: 'row' }}
                    alignItems="center"
                    justifyContent={{ sm: 'space-between' }}
                    gap={{ xs: 2, sm: 1 }}
                    sx={{ my: 4 }}
                >

                    <Stack spacing={1} direction="row" flexWrap="wrap" useFlexGap>
                        <IconButton
                            target="_blank"
                            rel="noopener"
                            href="https://www.linkedin.com/company/mui/"
                            aria-label="linkedin"
                            title="LinkedIn"
                            size="medium"
                            sx={{
                                border: '2px solid #fff'
                            }}
                        >
                            <LinkedInIcon sx={{ color: '#fff' }} fontSize="medium" />
                        </IconButton>
                        <IconButton
                            target="_blank"
                            rel="noopener"
                            href="https://www.youtube.com/@MUI_hq"
                            aria-label="YouTube"
                            title="YouTube"
                            size="medium"
                            sx={{
                                border: '2px solid #fff'
                            }}
                        >
                            <YouTubeIcon sx={{ color: '#fff' }} fontSize="medium" />
                        </IconButton>
                        <IconButton
                            target="_blank"
                            rel="noopener"
                            href="https://www.youtube.com/@MUI_hq"
                            aria-label="YouTube"
                            title="YouTube"
                            size="medium"
                            sx={{
                                border: '2px solid #fff'
                            }}
                        >
                            <FacebookIcon sx={{ color: '#fff' }} fontSize="medium" />
                        </IconButton>
                    </Stack>
                </Stack>
            </div>
            <Box
                sx={{
                    display: 'grid',
                    gridTemplateColumns: { xs: '1fr 1fr', md: '1fr 1fr 1fr 1fr' },
                    gridAutoColumns: '1fr',
                    gap: 2,
                }}
            >
                <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                    <Typography fontWeight="semiBold" variant="body2" sx={{ mb: 0.5 }}>
                        Products
                    </Typography>
                    <Link prefetch={false}
                        href={"/"}
                    >
                        Material UI
                    </Link>
                    <Link prefetch={false} href={"/"}
                    >
                        Base UI
                    </Link>
                    <Link prefetch={false} href={"/"}
                    >
                        MUI X
                    </Link>
                    <Link prefetch={false} href={"/"}
                    >
                        Toolpad
                    </Link>
                </Box>
                <Box sx={{ display: 'flex', flexDirection: 'column', color: '#fff' }}>
                    <Typography fontWeight="semiBold" variant="body2" sx={{ mb: 0.5 }}>
                        Resources
                    </Typography>
                    <Link prefetch={false} href={"/"}
                    >
                        Material Icons
                    </Link>
                    <Link prefetch={false} href={"/"}
                    >
                        Templates
                    </Link>
                    <Link prefetch={false} href={"/"}
                    >
                        Components
                    </Link>
                    <Link prefetch={false} href={"/"}
                    >
                        Customization
                    </Link>
                    <Link prefetch={false} href={"/"}
                    >
                        Design Kits
                    </Link>
                </Box>
                <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                    <Typography fontWeight="semiBold" variant="body2" sx={{ mb: 0.5 }}>
                        Explore
                    </Typography>
                    <Link prefetch={false} href={"/"}
                    >
                        Documentation
                    </Link>
                    <Link prefetch={false} href={"/"}
                    >
                        Store
                    </Link>
                    <Link prefetch={false} href={"/"}
                    >
                        Blog
                    </Link>
                    <Link prefetch={false} href={"/"}
                    >
                        Showcase
                    </Link>
                    <Link prefetch={false} href={"/"}
                    >
                        Roadmap
                    </Link>
                </Box>
                <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                    <Typography fontWeight="semiBold" variant="body2" sx={{ mb: 0.5 }}>
                        Company
                    </Typography>
                    <Link prefetch={false} href={"/"}
                    >
                        About
                    </Link>
                    <Link prefetch={false} href={"/"}
                    >
                        Vision
                    </Link>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Link prefetch={false} href={"/"}
                        >
                            Careers{' '}
                        </Link>
                        <Chip
                            size="small"
                            variant="outlined"
                            color="success"
                            label="Hiring"
                            sx={(theme) => ({
                                height: 18,
                                '& .MuiChip-label': {
                                    px: '4px',
                                    fontSize: theme.typography.pxToRem(10),
                                    fontWeight: 'bold',
                                    textTransform: 'uppercase',
                                    letterSpacing: '.04rem',
                                },
                            })}
                        />
                    </Box>
                    <Link prefetch={false} href={"/"}
                    >
                        Support
                    </Link>
                    <Link prefetch={false} href={"/"}
                    >
                        Privacy policy
                    </Link>
                    <Link prefetch={false} target="_blank" rel="noopener" href="mailto:contact@mui.com">
                        Contact us
                    </Link>
                </Box>
            </Box>
        </>
    )
}

export default FooterLink;