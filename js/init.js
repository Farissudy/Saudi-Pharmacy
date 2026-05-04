(function (global) {
  if (global.SPTheme) global.SPTheme.initTheme();
  if (global.SPSeed) global.SPSeed.run();
})(typeof window !== "undefined" ? window : this);
