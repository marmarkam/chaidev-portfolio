document.addEventListener("DOMContentLoaded", function() {
  const lastFedInput = document.getElementById("lastFed");
  const lastPlayInput = document.getElementById("lastPlay");
  const output = document.getElementById("trackerOutput");

  // Helper to format time
  function formatTime(value) {
    if (!value) return null;
    const d = new Date(value);
    return isNaN(d) ? null : d.toLocaleString();
  }

  // Render current values
  function renderOutput() {
    const fedVal = lastFedInput.value;
    const playVal = lastPlayInput.value;
    let text = "";

    const fedStr = formatTime(fedVal);
    const playStr = formatTime(playVal);

    if (fedStr) text += `🍽️ Chai was last fed on ${fedStr}.<br>`;
    if (playStr) text += `🎾 You last played with Chai on ${playStr}.<br>`;
    if (!fedStr && !playStr)
      text = "No updates yet — enter a time and click 'Update Tracker'.";

    output.innerHTML = text;
  }

  // Load saved values
  function loadData() {
    const fed = localStorage.getItem("chai_lastFed");
    const play = localStorage.getItem("chai_lastPlay");
    if (fed) lastFedInput.value = fed;
    if (play) lastPlayInput.value = play;
    renderOutput();
  }

  // Update button
  document.getElementById("updateBtn").addEventListener("click", function() {
    localStorage.setItem("chai_lastFed", lastFedInput.value);
    localStorage.setItem("chai_lastPlay", lastPlayInput.value);
    renderOutput();
  });

  // Clear button
  document.getElementById("clearBtn").addEventListener("click", function() {
    localStorage.removeItem("chai_lastFed");
    localStorage.removeItem("chai_lastPlay");
    lastFedInput.value = "";
    lastPlayInput.value = "";
    renderOutput();
  });

  loadData();
});
