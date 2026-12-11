(function () {
  var KEY = "tema";
  var root = document.documentElement;
  var btn = document.getElementById("tema-toggle");
  if (!btn) return;

  function actual() {
    return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function aplicar(tema) {
    if (tema === "dark") root.setAttribute("data-theme", "dark");
    else root.removeAttribute("data-theme");
    var oscuro = tema === "dark";
    btn.setAttribute("aria-pressed", oscuro ? "true" : "false");
    btn.setAttribute("aria-label", oscuro ? "Cambiar a tema claro" : "Cambiar a tema oscuro");
    btn.setAttribute("title", oscuro ? "Cambiar a tema claro" : "Cambiar a tema oscuro");
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", oscuro ? "#0b1622" : "#164a7a");
  }

  aplicar(actual());

  btn.addEventListener("click", function () {
    var siguiente = actual() === "dark" ? "light" : "dark";
    aplicar(siguiente);
    try { localStorage.setItem(KEY, siguiente); } catch (e) {}
  });
})();
