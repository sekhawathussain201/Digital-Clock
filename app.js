let clockInterval = null;

function updateTime() {
    const now = new Date();

    let h = now.getHours();
    let m = now.getMinutes();
    let s = now.getSeconds();

    h = h < 10 ? "0" + h : h;
    m = m < 10 ? "0" + m : m;
    s = s < 10 ? "0" + s : s;

    document.getElementById("time").innerHTML = `${h}:${m}:${s}`;
}

document.getElementById("startBtn").addEventListener("click", () => {
    if (!clockInterval) {
        updateTime();
        clockInterval = setInterval(updateTime, 1000);
    }
});

document.getElementById("stopBtn").addEventListener("click", () => {
    clearInterval(clockInterval);
    clockInterval = null;
});