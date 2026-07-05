export const defaultPlaneFilters = {
    country: '',
    flightStatus: 'all',
    minAltitude: 0,
    maxAltitude: 15000,
    minSpeed: 0,
    maxSpeed: 900,
}

export const getUniqueCountries = (planeList = []) =>
    [...new Set(
        planeList
            .map((plane) => plane.originCountry)
            .filter(Boolean),
    )].sort((a, b) => a.localeCompare(b, 'tr'))

export const passesPlaneFilters = (plane, filters) => {
    if (plane.latitude == null || plane.longitude == null) return false

    if (filters.country && plane.originCountry !== filters.country) {
        return false
    }

    if (filters.flightStatus === 'ground' && !plane.onGround) return false
    if (filters.flightStatus === 'airborne' && plane.onGround) return false

    const altitude = plane.baroAltitude ?? plane.geoAltitude
    if (altitude != null) {
        if (altitude < filters.minAltitude || altitude > filters.maxAltitude) {
            return false
        }
    }

    if (plane.velocity != null) {
        const speedKmh = plane.velocity * 3.6
        if (speedKmh < filters.minSpeed || speedKmh > filters.maxSpeed) {
            return false
        }
    }

    return true
}

export const countActiveFilters = (filters) => {
    let count = 0
    if (filters.country) count += 1
    if (filters.flightStatus !== 'all') count += 1
    if (filters.minAltitude > defaultPlaneFilters.minAltitude) count += 1
    if (filters.maxAltitude < defaultPlaneFilters.maxAltitude) count += 1
    if (filters.minSpeed > defaultPlaneFilters.minSpeed) count += 1
    if (filters.maxSpeed < defaultPlaneFilters.maxSpeed) count += 1
    return count
}