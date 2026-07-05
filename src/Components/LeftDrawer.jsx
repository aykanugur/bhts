import { createContext, useContext, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Box from '@mui/material/Box'
import Drawer from '@mui/material/Drawer'
import Typography from '@mui/material/Typography'
import IconButton from '@mui/material/IconButton'
import Divider from '@mui/material/Divider'
import Stack from '@mui/material/Stack'
import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel'
import Select from '@mui/material/Select'
import MenuItem from '@mui/material/MenuItem'
import ToggleButton from '@mui/material/ToggleButton'
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup'
import Slider from '@mui/material/Slider'
import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'
import MenuIcon from '@mui/icons-material/Menu'
import FilterAltOutlinedIcon from '@mui/icons-material/FilterAltOutlined'
import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff'
import FlightLandIcon from '@mui/icons-material/FlightLand'
import CloseIcon from '@mui/icons-material/Close'
import { setFilters, resetFilters } from '../Redux/Slices/PlaneDataSlice.jsx'
import {
    countActiveFilters,
    defaultPlaneFilters,
    getUniqueCountries,
    passesPlaneFilters,
} from '../utils/planeFilters.js'

const DRAWER_WIDTH = 320

const drawerPaperSx = {
    position: 'fixed',
    top: 'var(--app-header-height)',
    width: DRAWER_WIDTH,
    height: 'calc(100vh - var(--app-header-height) - var(--app-footer-height))',
    boxSizing: 'border-box',
    overflow: 'hidden',
    borderRight: '1px solid',
    borderColor: 'divider',
}

const drawerBackdropSx = {
    top: 'var(--app-header-height)',
    height: 'calc(100vh - var(--app-header-height))',
}

const FilterDrawerContext = createContext(null)

export function FilterDrawerProvider({ children }) {
    const [open, setOpen] = useState(false)

    const value = useMemo(
        () => ({
            open,
            toggle: () => setOpen((prev) => !prev),
            close: () => setOpen(false),
        }),
        [open],
    )

    return (
        <FilterDrawerContext.Provider value={value}>
            {children}
            <FilterDrawerPanel />
        </FilterDrawerContext.Provider>
    )
}

export function FilterDrawerButton() {
    const drawer = useContext(FilterDrawerContext)
    if (!drawer) return null

    const { open, toggle } = drawer

    return (
        <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label={open ? 'filtre menüsünü kapat' : 'filtre menüsünü aç'}
            sx={{ mr: 2 }}
            onClick={toggle}
        >
            {open ? <CloseIcon /> : <MenuIcon />}
        </IconButton>
    )
}

function FilterDrawerPanel() {
    const { open, close, toggle } = useContext(FilterDrawerContext)
    const dispatch = useDispatch()
    const planeList = useSelector((state) => state.planeDataReducer.planeList)
    const filters = useSelector((state) => state.planeDataReducer.filters)

    const countries = useMemo(() => getUniqueCountries(planeList), [planeList])

    const visibleCount = useMemo(
        () => planeList.filter((plane) => passesPlaneFilters(plane, filters)).length,
        [planeList, filters],
    )

    const activeFilterCount = countActiveFilters(filters)

    const updateFilter = (patch) => dispatch(setFilters(patch))

    const handleAltitudeChange = (_, value) => {
        const [minAltitude, maxAltitude] = value
        updateFilter({ minAltitude, maxAltitude })
    }

    const handleSpeedChange = (_, value) => {
        const [minSpeed, maxSpeed] = value
        updateFilter({ minSpeed, maxSpeed })
    }

    return (
        <Drawer
            anchor="left"
            open={open}
            onClose={close}
            sx={{ zIndex: 1200 }}
            slotProps={{
                backdrop: { sx: drawerBackdropSx },
            }}
            PaperProps={{ sx: drawerPaperSx }}
        >
            <Box
                sx={{
                    px: 2,
                    pt: 10,
                    pb: 3,
                    width: '100%',
                    maxWidth: '100%',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    boxSizing: 'border-box',
                    overflowX: 'hidden',
                }}
            >
                <Stack
                    direction="row"
                    alignItems="center"
                    justifyContent="space-between"
                    sx={{ mb: 1, minWidth: 0, gap: 1 }}
                >
                    <Stack
                        direction="row"
                        spacing={1}
                        alignItems="center"
                        sx={{ minWidth: 0, flex: 1 }}
                    >
                        <FilterAltOutlinedIcon color="primary" sx={{ flexShrink: 0 }} />
                        <Typography variant="h6" fontWeight={700} noWrap>
                            Uçak Filtrele
                        </Typography>
                    </Stack>
                    <IconButton
                        size="small"
                        onClick={toggle}
                        aria-label="kapat"
                        sx={{ flexShrink: 0 }}
                    >
                        <CloseIcon />
                    </IconButton>
                </Stack>

                <Chip
                    label={`${visibleCount} uçak görünüyor`}
                    color="primary"
                    variant="outlined"
                    size="small"
                    sx={{ alignSelf: 'flex-start', mb: 2 }}
                />

                <Divider sx={{ mb: 2 }} />

                <Stack
                    spacing={3}
                    sx={{
                        flex: 1,
                        minHeight: 0,
                        width: '100%',
                        maxWidth: '100%',
                        overflowY: 'auto',
                        overflowX: 'hidden',
                        pb: 1,
                    }}
                >
                    <FormControl fullWidth size="small">
                        <InputLabel id="country-filter-label">Ülke</InputLabel>
                        <Select
                            labelId="country-filter-label"
                            label="Ülke"
                            value={filters.country}
                            onChange={(e) => updateFilter({ country: e.target.value })}
                        >
                            <MenuItem value="">Tümü</MenuItem>
                            {countries.map((country) => (
                                <MenuItem key={country} value={country}>
                                    {country}
                                </MenuItem>
                            ))}
                        </Select>
                    </FormControl>

                    <Box>
                        <Typography variant="subtitle2" gutterBottom>
                            Uçuş durumu
                        </Typography>
                        <ToggleButtonGroup
                            exclusive
                            fullWidth
                            size="small"
                            value={filters.flightStatus}
                            onChange={(_, value) => {
                                if (value) updateFilter({ flightStatus: value })
                            }}
                            sx={{
                                '& .MuiToggleButton-root': {
                                    px: 0.75,
                                    fontSize: '0.75rem',
                                    whiteSpace: 'nowrap',
                                },
                            }}
                        >
                            <ToggleButton value="all">Tümü</ToggleButton>
                            <ToggleButton value="airborne" aria-label="Havada">
                                <FlightTakeoffIcon sx={{ fontSize: 16 }} />
                            </ToggleButton>
                            <ToggleButton value="ground" aria-label="Yerde">
                                <FlightLandIcon sx={{ fontSize: 16 }} />
                            </ToggleButton>
                        </ToggleButtonGroup>
                    </Box>

                    <Box sx={{ width: '100%', maxWidth: '100%' }}>
                        <Typography variant="subtitle2" gutterBottom noWrap>
                            İrtifa: {filters.minAltitude.toLocaleString('tr-TR')} – {filters.maxAltitude.toLocaleString('tr-TR')} m
                        </Typography>
                        <Box sx={{ px: 1.5, boxSizing: 'border-box' }}>
                            <Slider
                                value={[filters.minAltitude, filters.maxAltitude]}
                                onChange={handleAltitudeChange}
                                min={defaultPlaneFilters.minAltitude}
                                max={defaultPlaneFilters.maxAltitude}
                                step={500}
                                valueLabelDisplay="auto"
                                valueLabelFormat={(v) => `${v.toLocaleString('tr-TR')} m`}
                            />
                        </Box>
                    </Box>

                    <Box sx={{ width: '100%', maxWidth: '100%' }}>
                        <Typography variant="subtitle2" gutterBottom noWrap>
                            Hız: {filters.minSpeed} – {filters.maxSpeed} km/saat
                        </Typography>
                        <Box sx={{ px: 1.5, boxSizing: 'border-box' }}>
                            <Slider
                                value={[filters.minSpeed, filters.maxSpeed]}
                                onChange={handleSpeedChange}
                                min={defaultPlaneFilters.minSpeed}
                                max={defaultPlaneFilters.maxSpeed}
                                step={25}
                                valueLabelDisplay="auto"
                                valueLabelFormat={(v) => `${v} km/s`}
                            />
                        </Box>
                    </Box>
                </Stack>

                <Divider sx={{ mt: 2, mb: 1.5 }} />

                <Button
                    variant="outlined"
                    color="inherit"
                    fullWidth
                    sx={{ flexShrink: 0 }}
                    disabled={activeFilterCount === 0}
                    onClick={() => dispatch(resetFilters())}
                >
                    Filtreleri Temizle {activeFilterCount > 0 ? `(${activeFilterCount})` : ''}
                </Button>
            </Box>
        </Drawer>
    )
}