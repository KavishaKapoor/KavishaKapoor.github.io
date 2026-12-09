/* =========================================================
   DARK / LIGHT THEME TOGGLE WITH LOCALSTORAGE PERSISTENCE
   ========================================================= */
function initTheme() {
  const htmlEl = document.documentElement;
  const toggleBtn = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");

  const savedTheme = localStorage.getItem("kavisha_portfolio_theme") || "dark";
  htmlEl.setAttribute("data-theme", savedTheme);
  updateThemeIcon(savedTheme, themeIcon);

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      const current = htmlEl.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      htmlEl.setAttribute("data-theme", next);
      localStorage.setItem("kavisha_portfolio_theme", next);
      updateThemeIcon(next, themeIcon);
    });
  }
}

function updateThemeIcon(theme, iconEl) {
  if (!iconEl) return;
  iconEl.className = theme === "dark" ? "bx bx-sun" : "bx bx-moon";
}
