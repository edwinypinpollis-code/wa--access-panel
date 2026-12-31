
const form = document.getElementById("scanForm");
const phoneInput = document.getElementById("phoneInput");
const displayNumber = document.getElementById("displayNumber");
const terminalLog = document.getElementById("terminalLog");
const statusPill = document.getElementById("statusPill");
const scanButton = document.getElementById("scanButton");

const steps = [
  ["[DEMO] Starting visual simulation...", "muted"],
  ["[DEMO] Validating display input...", "amber"],
  ["[DEMO] Loading sample report layout...", "amber"],
  ["[DEMO] Drawing terminal activity...", "muted"],
  ["[DEMO] Preview interface ready.", "green"],
  ["[DEMO] No WhatsApp server contacted.", "green"],
  ["[DEMO] No OTP, messages, or location accessed.", "muted"]
];

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const value = phoneInput.value.trim();

  if (!value) {
    phoneInput.focus();
    alert("Please enter a demo number");
    return;
  }

  displayNumber.textContent = value;
  terminalLog.replaceChildren();

  statusPill.textContent = "RUNNING";
  scanButton.disabled = true;
  scanButton.textContent = "SCANNING";

  let index = 0;

  const timer = setInterval(() => {
    if (index >= steps.length) {
      clearInterval(timer);

      statusPill.textContent = "DEMO READY";
      scanButton.disabled = false;
      scanButton.textContent = "RUN AGAIN";

      return;
    }

    const line = document.createElement("p");

    line.className = steps[index][1];
    line.textContent = steps[index][0];

    terminalLog.appendChild(line);

    index++;

  }, 650);
});
