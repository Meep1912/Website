function tick() {
  var el = document.getElementById("clock");
  if (!el) return;
  el.textContent = new Date().toLocaleTimeString("en-GB", { timeZone: "Europe/London" }) + " UTC +0";
}
tick();
setInterval(tick, 1000);
