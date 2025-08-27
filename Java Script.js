function updateClock() {
  const now = new Date();

  const seconds = now.getSeconds();
  const minutes = now.getMinutes();
  const hours = now.getHours();

  const secondDeg = seconds * 6;        // 360deg / 60s
  const minuteDeg = minutes * 6 + seconds * 0.1;  // smooth movement
  const hourDeg = (hours % 12) * 30 + minutes * 0.5;

  document.getElementById("second").style.transform =
    `translate(-50%, -100%) rotate(${secondDeg}deg)`;
  document.getElementById("minute").style.transform =
    `translate(-50%, -100%) rotate(${minuteDeg}deg)`;
  document.getElementById("hour").style.transform =
    `translate(-50%, -100%) rotate(${hourDeg}deg)`;
}

setInterval(updateClock, 1000);
updateClock();
