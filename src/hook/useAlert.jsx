import * as signalR from "@microsoft/signalr";
import { addNotification } from "../store/notification/slice/notificationSlice";
import { showSucess } from "../utils/toast";
import alertSound from "../assets/sound/alertSound.mp3"; // ملف الصوت
export const setupSignalR = (dispatch, accessToken, enableSounds, enableNotifications) => {
    const connection = new signalR.HubConnectionBuilder()
        .withUrl("https://sentra.runasp.net/hubs/alerts", {
            // 1. تمرير التوكن في الهيدر
            accessTokenFactory: () => accessToken,
            withCredentials: false, 
            skipNegotiation: true,
            transport: signalR.HttpTransportType.WebSockets
        })
        .withAutomaticReconnect()
        .build();
        connection.on("ReceiveAlert", (title, body, data) => {
        dispatch(addNotification({
            id: data.incidentId,
            title: title,
            text: body,
            type: data.type,
            cameraName: data.cameraName,
            snapshot: data.snapshot,
            createdAt: new Date().toISOString()
        }));
        if (enableNotifications) showSucess(body);
        if (enableSounds) {
            const audio = new Audio(alertSound);
            audio.play();
        }
    });

    // بدء الاتصال
    connection.start()
        .then(() => console.log("SignalR Connected! ✅ (WebSockets Only)"))
        .catch(err => console.error("SignalR Connection Error ❌: ", err));

    return connection;
};