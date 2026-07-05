import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import Paper from '@mui/material/Paper'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { useDispatch, useSelector } from 'react-redux'
import { signalRInstance } from '../SignalService.jsx'
import ProtocolBadge from './ProtocolBadge.jsx'

const severityByStatus = {
    0: 'info',
    1: 'info',
    2: 'success',
    3: 'error',
    4: 'success',
}

const messageByStatus = {
    waiting: 'LINK BEKLENIYOR...',
    loading: 'VERI AKISI YUKLENIYOR...',
    succeeded: 'BINARY PAKET ALINDI.',
    failed: 'SINYAL BAGLANTISI KESILDI.',
    connected: 'HUB BAGLANTISI AKTIF.',
    unknown: 'DURUM BILINMIYOR.',
}

const tacticalPaperSx = {
    pointerEvents: 'auto',
    display: 'flex',
    alignItems: 'center',
    minHeight: 48,
    px: 1.25,
    py: 0.75,
    borderRadius: '2px',
    bgcolor: 'var(--tac-panel)',
    border: '1px solid var(--tac-border)',
    boxSizing: 'border-box',
    boxShadow: '0 4px 16px rgba(0, 0, 0, 0.35)',
}

export default function StatusMsg() {
    const dispatch = useDispatch()
    const statusText = useSelector((state) => state.planeDataReducer.status_text)
    const statusCode = useSelector((state) => state.planeDataReducer.status_code)
    const planeCount = useSelector((state) => state.planeDataReducer.planeList.length)
    const lastUpdate = useSelector((state) => state.planeDataReducer.time)
    const severity = severityByStatus[statusCode] ?? 'warning'

    const handleReconnect = () => {
        signalRInstance.stopConnection()
        signalRInstance.startConnection(dispatch)
    }

    return (
        <Paper elevation={0} sx={tacticalPaperSx}>
            <Stack direction="row" spacing={1} alignItems="center" sx={{ flexWrap: 'nowrap' }}>
                <ProtocolBadge compact />
                <Alert
                    variant="outlined"
                    severity={severity}
                    sx={{
                        m: 0,
                        py: 0.25,
                        alignItems: 'center',
                        bgcolor: 'rgba(0, 0, 0, 0.2)',
                        color: 'var(--tac-accent)',
                        borderColor: 'var(--tac-border)',
                        fontFamily: "'Share Tech Mono', monospace",
                        letterSpacing: '0.06em',
                        '& .MuiAlert-icon': {
                            color: 'var(--tac-accent)',
                        },
                        '& .MuiAlert-message': {
                            py: 0.25,
                            display: 'flex',
                            alignItems: 'center',
                        },
                    }}
                >
                    {messageByStatus[statusText] ?? statusText}
                </Alert>
                {statusCode === 2 && (
                    <Typography
                        variant="caption"
                        sx={{
                            fontFamily: "'Share Tech Mono', monospace",
                            color: 'var(--tac-muted)',
                            letterSpacing: '0.08em',
                            whiteSpace: 'nowrap',
                            display: { xs: 'none', lg: 'block' },
                        }}
                    >
                        TGT:{planeCount} · TS:{lastUpdate}
                    </Typography>
                )}
                {statusCode === 3 && (
                    <Button
                        variant="contained"
                        size="small"
                        sx={{ whiteSpace: 'nowrap', flexShrink: 0 }}
                        onClick={handleReconnect}
                    >
                        Yeniden Bağlan
                    </Button>
                )}
            </Stack>
        </Paper>
    )
}