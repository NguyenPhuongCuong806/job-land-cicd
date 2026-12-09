import * as React from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';
import FooterLink from './footer.link';

const FooterComponent = () => {
    return (
        <div style={{
            background: 'linear-gradient(277.42deg, #54151C 0%, #121212 43.92%)', color: '#DEDEDE',
        }}>
            <Container component="footer">
                <Box
                    sx={{
                        py: { xs: 4, sm: 8 },
                        display: 'grid',
                        gridAutoColumns: '1fr',
                        alignItems: 'flex-start',
                        justifyContent: 'space-between',
                        gap: 4,
                        gridTemplateColumns: { xs: '1fr', sm: '1fr', md: '1fr 1.75fr', lg: '1fr 1fr' },
                        gridTemplateRows: 'auto',
                        '& a:not(.MuiIconButton-root)': {
                            pt: 0.5,
                            pb: 0.5,
                            color: '#A6A6A6',
                            typography: 'body2',
                            textDecoration: 'none',
                            '&:hover': {
                                color: 'text.secondary',
                            },
                        },
                    }}
                >
                    <FooterLink />
                </Box>
            </Container>
            <Divider />
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', py: 2 }}>
                <Typography color="rgb(166, 166, 166)" variant="body1" fontWeight={400}>
                    Copyright © {new Date().getFullYear()} IT VIEC JSC.
                </Typography>
                <Divider sx={{ mx: 1, color: "rgb(166, 166, 166)" }} orientation="vertical" flexItem />
                <Typography color="rgb(166, 166, 166)" variant="body1" fontWeight={400}>
                    Tax code: 0367201132
                </Typography>
            </Box>

        </div>
    )
}

export default FooterComponent;