import { initializeApp } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-app.js";
import { getDatabase, ref, onValue } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-database.js";

const firebaseConfig = {
    databaseURL: "https://resto-iot-default-rtdb.asia-southeast1.firebasedatabase.app/"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);


const parkingRef = ref(db, "parking");

onValue(parkingRef, (snapshot) => {
    const data = snapshot.val();
    if (!data) return;

    const totalIn = data.total_in || 0;
    const totalOut = data.total_out || 0;

    let occupied = totalIn - totalOut;
    if (occupied < 0) occupied = 0;

    const capacity = 10;
    const available = capacity - occupied;

    document.getElementById("availableSpots").textContent = available;
    document.getElementById("occupiedSpots").textContent = occupied;

    const percentage = (occupied / capacity) * 100;
    document.getElementById("capacityFill").style.width = percentage + "%";

    const statusText = document.getElementById("statusText");
    const statusDescription = document.getElementById("statusDescription");

    if (percentage < 50) {
        statusText.textContent = "Status: Normal";
        statusDescription.textContent = "Kapasitas parkir masih mencukupi.";
    } else if (percentage < 80) {
        statusText.textContent = "Status: Padat";
        statusDescription.textContent = "Parkir mulai banyak terisi.";
    } else {
        statusText.textContent = "Status: Penuh!";
        statusDescription.textContent = "Parkir hampir penuh. Pengunjung harap antre.";
    }
});

const tempRef = ref(db, "temperature");

onValue(tempRef, (snapshot) => {
    const data = snapshot.val();
    if (!data) return;

    const temp = data.temp || 25;
    const humidity = data.humidity || 60;

    document.getElementById("temperature").textContent = temp;
    document.getElementById("humidity").textContent = humidity + "%";

    const status = document.getElementById("tempStatus");

    if (temp > 35) {
        status.textContent = "Panas";
        status.style.color = "red";
    } else if (temp < 20) {
        status.textContent = "Dingin";
        status.style.color = "blue";
    } else {
        status.textContent = "Normal";
        status.style.color = "green";
    }

    document.getElementById("lastUpdate").textContent =
        new Date().toLocaleTimeString("id-ID");
});
