
let clockElement = document.getElementById("clock");

function updateClock() {

    let currentTime = new Date();

    let hours = currentTime.getHours();
    let minutes = currentTime.getMinutes();
    let seconds = currentTime.getSeconds();

    hours = String(hours).padStart(2, "0");
    minutes = String(minutes).padStart(2, "0");
    seconds = String(seconds).padStart(2, "0");

    clockElement.textContent = `${hours}:${minutes}:${seconds}`;
}

// Display time immediately
updateClock();

// Update every second
setInterval(updateClock, 1000);