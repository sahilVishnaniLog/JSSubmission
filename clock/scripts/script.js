const clockElement = document.getElementById("clock");

function updateClock() {
  const now = new Date();
  // Padding single-digit numbers with a leading zero
  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");
  const seconds = String(now.getSeconds()).padStart(2, "0");

  clockElement.textContent = `${hours}:${minutes}:${seconds}`;
}

setInterval(updateClock, 1000);

updateClock();

const alarmTimeInput = document.getElementById("alarmTime");
const setAlarmBtn = document.getElementById("setAlarmBtn");
const clearAlarmBtn = document.getElementById("clearAlarmBtn");
const alarmStatus = document.getElementById("alarmStatus");

let alarmTimeoutId = null;

setAlarmBtn.addEventListener("click", () => {
  const alarmTime = alarmTimeInput.value;

  if (!alarmTime) {
    alert("Please set a valid time for the alarm.");
    return;
  }

  if (alarmTimeoutId) {
    clearTimeout(alarmTimeoutId);
  }

  const now = new Date();
  const alarmDate = new Date();

  const [hours, minutes, seconds] = alarmTime.split(":");
  alarmDate.setHours(hours);
  alarmDate.setMinutes(minutes);
  alarmDate.setSeconds(seconds);
  alarmDate.setMilliseconds(0);

  let timeUntilAlarm = alarmDate.getTime() - now.getTime();

  if (timeUntilAlarm < 0) {
    timeUntilAlarm += 24 * 60 * 60 * 1000;
  }

  alarmStatus.textContent = `Alarm set for ${alarmTime}`;
  console.log(`Alarm will go off in ${timeUntilAlarm / 1000} seconds.`);

  alarmTimeoutId = setTimeout(() => {
    alert(`ALARM! It's ${alarmTime}!`);
    console.log(`ALARM! It's ${alarmTime}!`);
    alarmStatus.textContent = "Alarm Cleared.";
  }, timeUntilAlarm);
});

clearAlarmBtn.addEventListener("click", () => {
  if (alarmTimeoutId) {
    clearTimeout(alarmTimeoutId);
    alarmTimeoutId = null;
    alarmStatus.textContent = "Alarm Cleared.";
    alarmTimeInput.value = "";
    console.log("Alarm cleared by user.");
  } else {
    alarmStatus.textContent = "No alarm is set.";
  }
});
