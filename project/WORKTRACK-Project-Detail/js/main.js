const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const mobileMenu = document.getElementById("mobileMenu");
const nav = document.querySelector(".header-nav");

function setTheme(theme) {
  root.dataset.theme = theme;
  const dark = theme === "dark";
  themeToggle.querySelector(".theme-icon").textContent = dark ? "☀" : "☾";
  themeToggle.setAttribute("aria-label", dark ? "Gunakan tema terang" : "Gunakan tema gelap");
  try { localStorage.setItem("worktrack-detail-theme", theme); } catch (error) {}
}

let savedTheme = "light";
try { savedTheme = localStorage.getItem("worktrack-detail-theme") || "light"; } catch (error) {}
setTheme(savedTheme);

themeToggle.addEventListener("click", () => {
  setTheme(root.dataset.theme === "dark" ? "light" : "dark");
});

mobileMenu.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  mobileMenu.setAttribute("aria-expanded", String(isOpen));
  mobileMenu.textContent = isOpen ? "✕" : "☰";
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    mobileMenu.setAttribute("aria-expanded", "false");
    mobileMenu.textContent = "☰";
  });
});

document.getElementById("year").textContent = new Date().getFullYear();
