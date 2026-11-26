(function () {
  var g = "", t = "", q = document.getElementById("q"), n = document.getElementById("n");
  function apply() {
    var words = q.value.toLowerCase().split(/\s+/).filter(Boolean), c = 0;
    document.querySelectorAll(".pc").forEach(function (el) {
      var ok = (!g || el.dataset.g === g) && (!t || el.dataset.t === t) && words.every(function (w) { return el.textContent.toLowerCase().indexOf(w) > -1; });
      el.hidden = !ok; if (ok) c++;
    });
    n.textContent = c;
  }
  document.querySelectorAll(".chip").forEach(function (b) {
    b.addEventListener("click", function () {
      var key = b.dataset.g !== undefined ? "g" : "t";
      document.querySelectorAll(".chip[data-" + key + "]").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      if (key === "g") g = b.dataset.g; else t = b.dataset.t;
      apply();
    });
  });
  q.addEventListener("input", apply);
  document.addEventListener("click", function (e) { var b = e.target.closest("[data-copy]"); if (b) document.dispatchEvent(new CustomEvent("tool_used", { detail: { tool: "prompt-copy", id: (b.closest(".pc") || {}).dataset ? b.closest(".pc").dataset.g + "/" + b.closest(".pc").dataset.t : "" } })); });
})();
