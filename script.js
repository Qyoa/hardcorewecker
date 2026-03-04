let alarmTime = null;
let correctAnswer = null;
let alarmTriggered = false;
let vibrationInterval = null;

const sound = document.getElementById("alarmSound");

// ✅ Audio korrekt freischalten
function enableAudio() {
  sound.volume = 1.0;

  sound.play().then(() => {
    // 300ms warten bevor pausiert wird
    setTimeout(() => {
      sound.pause();
      sound.currentTime = 0;
      alert("Audio aktiviert ✅");
    }, 300);
  }).catch(err => {
    alert("Audio-Fehler: " + err);
  });
}

function setAlarm() {
  alarmTime = document.getElementById("alarmTime").value;
  alarmTriggered = false;
  alert("Alarm gesetzt auf " + alarmTime);
}

// Jede Sekunde prüfen
setInterval(() => {
  if (!alarmTime || alarmTriggered) return;

  const now = new Date();
  const currentTime = now.toTimeString().slice(0,5);

  if (currentTime === alarmTime) {
    alarmTriggered = true;
    triggerAlarm();
  }
}, 1000);

function triggerAlarm() {

  sound.volume = 1.0;

  sound.play().catch(e => {
    console.log("Autoplay blockiert:", e);
  });

  // Dauerhafte aggressive Vibration
  if (navigator.vibrate) {
    vibrationInterval = setInterval(() => {
      navigator.vibrate([1000, 200, 1000, 200, 1000]);
    }, 2500);
  }

  generateMath();
  document.getElementById("challenge").classList.remove("hidden");
}

function generateMath() {
  let a = Math.floor(Math.random() * 50);
  let b = Math.floor(Math.random() * 50);
  correctAnswer = a + b;
  document.getElementById("mathQuestion").innerText = a + " + " + b + " = ?";
}

function checkAnswer() {
  let userAnswer = parseInt(document.getElementById("answer").value);

  if (userAnswer === correctAnswer) {
    stopAlarm();
    alert("Alarm gestoppt 😴");
  } else {
    alert("Falsch! 😈");
  }
}

function stopAlarm() {
  sound.pause();
  sound.currentTime = 0;

  if (vibrationInterval) {
    clearInterval(vibrationInterval);
  }

  document.getElementById("challenge").classList.add("hidden");
}
