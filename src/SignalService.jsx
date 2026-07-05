import * as signalR from "@microsoft/signalr";
import { MessagePackHubProtocol } from "@microsoft/signalr-protocol-msgpack";
import { updatePlaneData, updateStatus } from "./Redux/Slices/PlaneDataSlice.jsx";

class SignalRService {
    constructor() {
        this.connection = null;
    }

    startConnection(dispatch) {
        if (this.connection) return;

        const hubUrl = import.meta.env.VITE_SIGNALR_HUB_URL ?? 'http://localhost:5229/hubs/opensky'

        this.connection = new signalR.HubConnectionBuilder()
            .withUrl(hubUrl)
            .withHubProtocol(new MessagePackHubProtocol())
            .withAutomaticReconnect()
            .build();

        this.connection.start()
            .then(() => dispatch(updateStatus(4)))
            .catch((err) => {
                console.error("error: ", err);
                dispatch(updateStatus(3));
            });

        this.connection.on("ReceiveFlightData", (data) => {
            console.log("plane data: ", data);
            dispatch(updateStatus(2));
            dispatch(updatePlaneData(data));
        });

        this.connection.onreconnecting((error) => {
            console.warn("reconnecting", error);
            dispatch(updateStatus(1));
        });

        this.connection.onreconnected((connectionId) => {
            console.log("Connected ID:", connectionId);
            dispatch(updateStatus(4));
        });

        this.connection.onclose((error) => {
            console.error("Connection failed,closing", error);
            dispatch(updateStatus(3));
        });
    }

    stopConnection() {
        if (this.connection) {
            this.connection.stop();
            this.connection = null;
        }
    }
}

export const signalRInstance = new SignalRService();