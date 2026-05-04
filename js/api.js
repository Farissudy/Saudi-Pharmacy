/**
 * Public API facade for data access (kept separate from `services.js` implementation details).
 * Today: delegates to `SPDataService`. Later: swap in Firebase-backed adapters here.
 */
(function (global) {
  global.SPApi = global.SPDataService;
})(typeof window !== "undefined" ? window : this);
