import * as signalR from '@microsoft/signalr'
import { MessagePackHubProtocol } from '@microsoft/signalr-protocol-msgpack'

const connection = new signalR.HubConnectionBuilder()
    .withUrl('http://localhost:5229/hubs/opensky')
    .withHubProtocol(new MessagePackHubProtocol())
    .withAutomaticReconnect()
    .build()

let done = false

connection.on('ReceiveFlightData', (data) => {
    if (done) return
    done = true

    console.log('--- ReceiveFlightData (MessagePack) ---')
    console.log('Keys:', data && typeof data === 'object' ? Object.keys(data) : typeof data)

    const states = data?.states ?? data?.States
    if (Array.isArray(states)) {
        console.log('states length:', states.length)
        console.log('first item:', states[0])
        const valid = states.filter((item) => item?.latitude != null && item?.longitude != null)
        console.log('valid coords:', valid.length)
        if (valid[0]) {
            console.log('sample position [lat,lng]:', [valid[0].latitude, valid[0].longitude])
        }
    } else {
        console.log('payload:', JSON.stringify(data).slice(0, 500))
    }

    connection.stop().finally(() => process.exit(0))
})

connection
    .start()
    .then(() => console.log('SignalR connected (binary), waiting for data...'))
    .catch((err) => {
        console.error('Connection failed:', err.message)
        process.exit(1)
    })

setTimeout(() => {
    if (!done) {
        console.log('Timeout: no data received in 15s')
        process.exit(1)
    }
}, 15000)