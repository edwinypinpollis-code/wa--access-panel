function startScan() {
  const phone = document.getElementById("phone").value.trim();

  if (!phone) {
    alert("Enter a phone number first");
    return;
  }

  const terminal = document.getElementById("terminal");
  const bar = document.getElementById("bar");
  const status = document.getElementById("status");
  const profileNumber = document.getElementById("profileNumber");
  const profileName = document.getElementById("profileName");
  const profileStatus = document.getElementById("profileStatus");

  terminal.textContent = "";
  bar.style.width = "0%";

  profileNumber.textContent = phone;
  profileName.textContent = "Sample Profile";
  profileStatus.textContent = "Preview only";

  const steps = [
    "[SYS] Initializing console...",
    "[INFO] Checking entered number...",
    "[SIM] Rendering sample profile...",
    "[SIM] Preparing security preview...",
    "[SYS] Simulation completed."
  ];

  let i = 0;
  status.textContent = "PROCESSING";

  const timer = setInterval(() => {
    terminal.textContent += steps[i] + "\n";
    i++;

    bar.style.width =
      Math.round((i / steps.length) * 100) + "%";

    if (i >= steps.length) {
      clearInterval(timer);
      status.textContent = "SIMULATION COMPLETE";
    }
  }, 700);
}
