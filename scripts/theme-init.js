try {
  var t = localStorage.getItem("portfolio-theme");
  if (t === "light" || t === "dark") {
    document.body.classList.remove("light", "dark");
    document.body.classList.add(t);
  }
} catch (e) {}
