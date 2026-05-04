/**
 * Typed localStorage helpers — swap implementation in services for remote DB later.
 */
(function (global) {
  function readJson(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      if (raw == null) return fallback;
      return JSON.parse(raw);
    } catch (e) {
      return fallback;
    }
  }

  function writeJson(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  global.SPStorage = {
    readJson: readJson,
    writeJson: writeJson,
    KEYS: {
      USERS: "sp_users",
      SESSION: "sp_session",
      ADMIN_SESSION: "sp_admin_session",
      OFFERS: "sp_offers",
      COMPETITIONS: "sp_competitions",
      POINTS_LEDGER: "sp_points_ledger",
      FAVORITES: "sp_favorites",
      NOTIF_READ: "sp_notif_read_ids",
      INTERACTION: "sp_interaction_score",
      WHEEL_STATE: "sp_wheel_daily",
      SEED_DONE: "sp_seed_done",
      VOUCHERS: "sp_vouchers",
    },
  };
})(typeof window !== "undefined" ? window : this);
