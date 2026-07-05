// Quick test: OpenSky format + Redux slice logic
const sample = await fetch(
    'https://opensky-network.org/api/states/all?lamin=39&lomin=26&lamax=40&lomax=29'
).then((r) => r.json())

const states = sample.states ?? []
console.log('OpenSky states count (Balikesir bbox):', states.length)
console.log('First plane sample:', states[0])

const valid = states.filter((item) => item[5] != null && item[6] != null)
console.log('Valid coordinates:', valid.length)

if (valid[0]) {
    console.log('Marker position should be:', [valid[0][6], valid[0][5]])
}

// Simulate wrong Redux path
const fakeStoreWrong = { planeList: states }
const fakeStoreRight = { planeDataReducer: { planeList: states } }

console.log('Wrong selector planeList:', fakeStoreWrong.planeDataReducer?.planeList?.length ?? 'undefined')
console.log('Right selector planeList:', fakeStoreRight.planeDataReducer.planeList.length)