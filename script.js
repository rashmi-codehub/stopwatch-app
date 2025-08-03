
let timer = document.getElementById('timer');
let startStopBtn = document.getElementById('startStopBtn');
let lapBtn = document.getElementById('lapBtn');
let resetBtn = document.getElementById('resetBtn');
let laps = document.getElementById('laps');

let startTime, updatedTime, difference, tInterval;
let running = false;
let lapCounter = 0;

function updateTime() {
    updatedTime = new Date().getTime();
    difference = updatedTime - startTime;

    let hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    let minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    let seconds = Math.floor((difference % (1000 * 60)) / 1000);

    timer.innerHTML = 
        (hours < 10 ? "0" + hours : hours) + ":" + 
        (minutes < 10 ? "0" + minutes : minutes) + ":" + 
        (seconds < 10 ? "0" + seconds : seconds);
}

startStopBtn.onclick = () => {
    if (!running) {
        startTime = new Date().getTime() - (difference || 0);
        tInterval = setInterval(updateTime, 1000);
        startStopBtn.textContent = "Pause";
        running = true;
    } else {
        clearInterval(tInterval);
        startStopBtn.textContent = "Start";
        running = false;
    }
};

resetBtn.onclick = () => {
    clearInterval(tInterval);
    timer.innerHTML = "00:00:00";
    laps.innerHTML = "";
    startStopBtn.textContent = "Start";
    running = false;
    difference = 0;
    lapCounter = 0;
};

lapBtn.onclick = () => {
    if (running) {
        lapCounter++;
        let lapItem = document.createElement("li");
        lapItem.textContent = `Lap ${lapCounter}: ${timer.innerHTML}`;
        laps.appendChild(lapItem);
    }
};
