import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Link from '@mui/material/Link'
import IconButton from '@mui/material/IconButton'
import Paper from '@mui/material/Paper'

import LinkedInIcon from '@mui/icons-material/LinkedIn'
import GitHubIcon from '@mui/icons-material/GitHub'

const LINKEDIN_URL = 'https://www.linkedin.com/in/aykanugur/'
const GITHUB_URL = 'https://github.com/aykanugur'

const footerCardSx = {
    pointerEvents: 'auto',
    display: 'flex',
    alignItems: 'center',
    minHeight: 48,
    px: 2,
    py: 0.75,
    borderRadius: '2px',
    bgcolor: 'var(--tac-panel)',
    border: '1px solid var(--tac-border)',
    boxSizing: 'border-box',
    boxShadow: '0 4px 16px rgba(0, 0, 0, 0.35)',
    color: 'var(--tac-muted)',
}

const socialLinkSx = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 0.25,
    minHeight: 32,
}

export default function Footer() {
    return (
        <Paper elevation={3} sx={footerCardSx}>
            <Stack
                direction="row"
                spacing={2}
                alignItems="center"
                sx={{ flexWrap: 'nowrap' }}
            >
                <Typography
                    variant="body2"
                    fontWeight={700}
                    style={{paddingTop: '10px'}}
                    sx={{
                        fontFamily: "'Rajdhani', sans-serif",
                        letterSpacing: '0.04em',
                        textTransform: 'uppercase',
                        lineHeight: 1,
                        whiteSpace: 'nowrap',
                        color: 'var(--tac-accent)',
                    }}
                >
                    Aykan Uğur
                </Typography>

                <Stack direction="row" spacing={1.5} alignItems="center">
                    <Stack direction="row" alignItems="center" sx={socialLinkSx}>
                        <IconButton
                            component="a"
                            href={LINKEDIN_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="LinkedIn profili"
                            size="small"
                            color="primary"
                            sx={{ p: 0.5 }}
                        >
                            <LinkedInIcon sx={{ fontSize: 20 }} />
                        </IconButton>
                        <Link
                            href={LINKEDIN_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            variant="body2"
                            underline="hover"
                            sx={{
                                lineHeight: 1,
                                display: { xs: 'none', md: 'inline-flex' },
                                alignItems: 'center',
                            }}
                        >
                            LinkedIn
                        </Link>
                    </Stack>

                    <Stack direction="row" alignItems="center" sx={socialLinkSx}>
                        <IconButton
                            component="a"
                            href={GITHUB_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="GitHub profili"
                            size="small"
                            color="inherit"
                            sx={{ p: 0.5 }}
                        >
                            <GitHubIcon sx={{ fontSize: 20 }} />
                        </IconButton>
                        <Link
                            href={GITHUB_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            variant="body2"
                            underline="hover"
                            sx={{
                                lineHeight: 1,
                                display: { xs: 'none', md: 'inline-flex' },
                                alignItems: 'center',
                            }}
                        >
                            GitHub
                        </Link>
                    </Stack>
                </Stack>
            </Stack>
        </Paper>
    )
}