(function (global) {
  function getTheme() {
    return localStorage.getItem("sp_theme") || "light";
  }

  function setTheme(theme) {
    if (theme !== "dark" && theme !== "light") theme = "light";
    localStorage.setItem("sp_theme", theme);
    document.documentElement.setAttribute("data-theme", theme);
    window.dispatchEvent(new CustomEvent("sp_themechange", { detail: { theme: theme } }));
  }

  function toggleTheme() {
    setTheme(getTheme() === "dark" ? "light" : "dark");
  }

  function initTheme() {
    document.documentElement.setAttribute("data-theme", getTheme());
  }

  global.SPTheme = {
    getTheme: getTheme,
    setTheme: setTheme,
    toggleTheme: toggleTheme,
    initTheme: initTheme,
  };
})(typeof window !== "undefined" ? window : this);
