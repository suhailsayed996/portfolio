// Manages theme persistence (light/dark) and automatic footer year update.
document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const button = document.getElementById("themeToggle");
  let savedTheme = null;

  try {
    savedTheme = localStorage.getItem("portfolioTheme");
  } catch {
    savedTheme = null;
  }

  if (savedTheme === "dark") {
    document.body.classList.add("dark-theme");
  }

  if (button) {
    const updateButtonState = () => {
      const isDark = document.body.classList.contains("dark-theme");
      button.textContent = isDark ? "\u2600" : "\u263E";
      button.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
      button.setAttribute("aria-pressed", String(isDark));
    };

    updateButtonState();

    button.addEventListener("click", () => {
      document.body.classList.toggle("dark-theme");
      const nextTheme = document.body.classList.contains("dark-theme") ? "dark" : "light";
      try {
        localStorage.setItem("portfolioTheme", nextTheme);
      } catch {
        // Ignore storage errors in restricted browsing contexts.
      }
      updateButtonState();
    });
  }
});
