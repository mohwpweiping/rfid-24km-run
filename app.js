let startTime = null;

document.getElementById("start").onclick = () => {
  startTime = Date.now();
  document.getElementById("status").innerText = "Running";
};

document.getElementById("stop").onclick = () => {
  startTime = null;
  document.getElementById("status").innerText = "Stopped";
};
