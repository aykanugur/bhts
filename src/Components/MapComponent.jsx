import 'leaflet/dist/leaflet.css'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import { useSelector } from 'react-redux'
import L from 'leaflet'
import planeIconUrl from '../assets/plane.png'
import '../CSS/MapCSS.css'
import { passesPlaneFilters } from '../utils/planeFilters.js'


// PNG ikonu varsayılan olarak kuzeydoğuya bakıyor (~45°)
const PLANE_ICON_DEFAULT_HEADING = 45

const getPlaneRotation = (trueTrack) => {
    if (trueTrack == null) return 0
    return Math.round(trueTrack - PLANE_ICON_DEFAULT_HEADING)
}

const createPlaneIcon = (trueTrack, isMatch = false) => {
    const rotation = getPlaneRotation(trueTrack)

    if (isMatch) {
        return L.divIcon({
            className: '',
            html: `<div class="matched-plane-marker">
                <img
                    src="${planeIconUrl}"
                    alt="matched plane"
                    style="transform: rotate(${rotation}deg);"
                />
            </div>`,
            iconSize: [44, 44],
            iconAnchor: [22, 22],
            popupAnchor: [0, -22],
        })
    }

    return L.divIcon({
        className: '',
        html: `<div class="plane-marker">
            <img
                src="${planeIconUrl}"
                alt="plane"
                style="transform: rotate(${rotation}deg);"
            />
        </div>`,
        iconSize: [32, 32],
        iconAnchor: [16, 16],
        popupAnchor: [0, -16],
    })
}
const includesQuery = (value, query) =>
    value != null && String(value).toLowerCase().includes(query)

const checkMatch = (plane, query) => {
    if (!query) return false

    const normalizedQuery = query.toLowerCase().trim()
    if (!normalizedQuery) return false

    const callsign = plane.callsign?.trim().toLowerCase()
    const originCountry = plane.originCountry?.toLowerCase()
    const squawk = plane.squawk?.toLowerCase()
    const baroAltitude = plane.baroAltitude != null ? Math.round(plane.baroAltitude).toString() : ''
    const geoAltitude = plane.geoAltitude != null ? Math.round(plane.geoAltitude).toString() : ''
    const velocityKmh =
        plane.velocity != null ? Math.round(plane.velocity * 3.6).toString() : ''
    const track = plane.trueTrack != null ? Math.round(plane.trueTrack).toString() : ''
    const groundStatus = plane.onGround ? 'yerde' : 'havada'

    return (
        includesQuery(callsign, normalizedQuery) ||
        includesQuery(plane.icao24, normalizedQuery) ||
        includesQuery(originCountry, normalizedQuery) ||
        includesQuery(squawk, normalizedQuery) ||
        includesQuery(baroAltitude, normalizedQuery) ||
        includesQuery(geoAltitude, normalizedQuery) ||
        includesQuery(velocityKmh, normalizedQuery) ||
        includesQuery(track, normalizedQuery) ||
        includesQuery(groundStatus, normalizedQuery) ||
        (normalizedQuery === 'evet' && plane.onGround) ||
        (normalizedQuery === 'hayır' && !plane.onGround) ||
        (normalizedQuery === 'hayir' && !plane.onGround) ||
        (normalizedQuery === 'ground' && plane.onGround) ||
        (normalizedQuery === 'airborne' && !plane.onGround)
    )
}
const formatValue = (value, suffix = '') =>
    value != null && value !== '' ? `${value}${suffix}` : '—'

const formatAltitude = (value) =>
    value != null ? `${Math.round(value).toLocaleString('tr-TR')} m` : '—'

const formatSpeed = (value) =>
    value != null ? `${Math.round(value * 3.6).toLocaleString('tr-TR')} km/saat` : '—'

const formatTrack = (value) =>
    value != null ? `${Math.round(value)}°` : '—'

const formatVerticalRate = (value) =>
    value != null ? `${value.toFixed(1)} m/s` : '—'

const formatTime = (unixSeconds) =>
    unixSeconds != null
        ? new Date(unixSeconds * 1000).toLocaleString('tr-TR')
        : '—'

function PlanePopup({ plane }) {
    return (
        <div style={{ minWidth: 220, lineHeight: 1.5 }}>
            <strong style={{ fontSize: '1.05rem' }}>
                {plane.callsign?.trim() || plane.icao24}
            </strong>
            <div style={{ marginTop: 8 }}>
                <div><b>ICAO24:</b> {formatValue(plane.icao24)}</div>
                <div><b>Ülke:</b> {formatValue(plane.originCountry)}</div>
                <div><b>Konum:</b> {plane.latitude?.toFixed(4)}, {plane.longitude?.toFixed(4)}</div>
                <div><b>Barometrik İrtifa:</b> {formatAltitude(plane.baroAltitude)}</div>
                <div><b>Geometrik İrtifa:</b> {formatAltitude(plane.geoAltitude)}</div>
                <div><b>Yerde mi:</b> {plane.onGround ? 'Evet' : 'Hayır'}</div>
                <div><b>Hız:</b> {formatSpeed(plane.velocity)}</div>
                <div><b>Yön:</b> {formatTrack(plane.trueTrack)}</div>
                <div><b>Dikey Hız:</b> {formatVerticalRate(plane.verticalRate)}</div>
                <div><b>Squawk:</b> {formatValue(plane.squawk)}</div>
                <div><b>Son Temas:</b> {formatTime(plane.lastContact)}</div>
                <div><b>Pozisyon Zamanı:</b> {formatTime(plane.timePosition)}</div>
            </div>
        </div>
    )
}

function MapComponent() {
    const planeData = useSelector((state) => state.planeDataReducer.planeList)
    const searchQuery = useSelector((state) => state.planeDataReducer.searchQuery)
    const filters = useSelector((state) => state.planeDataReducer.filters)

    const visiblePlanes = (planeData ?? []).filter(
        (item) => passesPlaneFilters(item, filters),
    )

    return (
        <MapContainer
            center={[39.0, 35.0]}
            zoom={6}
            style={{ height: '100%', width: '100%' }}
        >
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {visiblePlanes.map((item) => {
                const isMatch = checkMatch(item, searchQuery)
                const heading = item.trueTrack != null ? Math.round(item.trueTrack) : 'na'

                return (
                    <Marker
                        key={`${item.icao24}-${isMatch ? 'match' : 'default'}-${heading}`}
                        position={[item.latitude, item.longitude]}
                        icon={createPlaneIcon(item.trueTrack, isMatch)}
                        zIndexOffset={isMatch ? 1000 : 0}
                    >
                        <Popup>
                            <PlanePopup plane={item} />
                        </Popup>
                    </Marker>
                )
            })}

        </MapContainer>
    )
}

export default MapComponent