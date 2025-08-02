const timeEl = document.getElementById("time");
const ampmEl = document.getElementById("ampm");

function showTime() {
  let now = new Date();
  let hr = now.getHours();
  let min = now.getMinutes();
  let sec = now.getSeconds();
  let ampm = hr >= 12 ? "PM" : "AM";

  hr = hr % 12 || 12;
  timeEl.textContent = `${String(hr).padStart(2, "0")}:${String(min).padStart(
    2,
    "0"
  )}:${String(sec).padStart(2, "0")}`;
  ampmEl.textContent = ampm;
}

setInterval(showTime, 1000);
showTime();
