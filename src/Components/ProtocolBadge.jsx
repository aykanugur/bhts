import Chip from '@mui/material/Chip'
import { useSelector } from 'react-redux'

const badgeSx = {
    fontFamily: "'Share Tech Mono', monospace",
    fontSize: '0.68rem',
    fontWeight: 700,
    letterSpacing: '0.12em',
    height: 26,
    borderRadius: '2px',
    bgcolor: 'rgba(74, 222, 128, 0.08)',
    color: '#4ade80',
    border: '1px solid rgba(74, 222, 128, 0.45)',
    '& .MuiChip-label': {
        px: 1,
    },
}

export default function ProtocolBadge({ compact = false }) {
    const statusCode = useSelector((state) => state.planeDataReducer.status_code)
    const isLive = statusCode === 2 || statusCode === 4

    return (
        <Chip
            size="small"
            label={compact ? 'MSGPACK' : 'MSGPACK // BINARY'}
            sx={{
                ...badgeSx,
                opacity: isLive ? 1 : 0.55,
                ...(isLive && {
                    boxShadow: '0 0 10px rgba(74, 222, 128, 0.25)',
                }),
            }}
        />
    )
}