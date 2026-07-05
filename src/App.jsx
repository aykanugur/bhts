import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { signalRInstance } from './SignalService.jsx'
import MapComponent from "./Components/MapComponent.jsx"
import './CSS/AppCSS.css'
import './CSS/MapCSS.css'
import Header from "./Components/Header.jsx";
import Footer from './Components/Footer.jsx';
import StatusMsg from "./Components/StatusMsg.jsx";
function App() {
    const dispatch = useDispatch()

    useEffect(() => {
        signalRInstance.startConnection(dispatch)

        return () => {
            signalRInstance.stopConnection()
        }
    }, [dispatch])

    return (

        <div style={{display: 'flex' ,flexDirection: 'column'}}>
            <div className='Header'>
                <Header />
            </div>
            <div className="mapContainer">
                <div className="map-div">
                    <MapComponent />
                </div>
            </div>
            <div className='Footer'>
                <Footer/>
                <StatusMsg/>
            </div>
        </div>
    )
}

export default App