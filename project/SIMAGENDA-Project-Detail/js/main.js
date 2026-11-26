(() => {
  const button = document.getElementById("themeToggle");
  const stored = localStorage.getItem("simagenda-detail-theme");
  const systemDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  const apply = (dark) => {
    document.body.classList.toggle("dark", dark);
    button.textContent = dark ? "☀" : "☾";
    button.setAttribute("aria-label", dark ? "Gunakan tema terang" : "Gunakan tema gelap");
  };
  apply(stored ? stored === "dark" : systemDark);
  button.addEventListener("click", () => {
    const dark = !document.body.classList.contains("dark");
    apply(dark);
    localStorage.setItem("simagenda-detail-theme", dark ? "dark" : "light");
  });
})();