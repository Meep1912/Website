#+BEGIN_EXPORT html
<span id="clock"></span>
<script>
  function tick() {
    document.getElementById("clock").textContent =
      new Date().toLocaleTimeString("en-GB", { timeZone: "Europe/London" });
  }
  tick();
  setInterval(tick, 1000);
</script>
#+END_EXPORT
