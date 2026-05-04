/**
 * Data service layer — LocalStorage implementation today, Firebase-ready tomorrow.
 * Replace SPDataService.provider with a Firebase adapter that implements the same API.
 */
(function (global) {
  var K = global.SPStorage.KEYS;
  var C = global.SP_CONFIG;

  function uid() {
    return "id_" + Math.random().toString(36).slice(2, 11) + Date.now().toString(36);
  }

  function nowIso() {
    return new Date().toISOString();
  }

  function getUsers() {
    return global.SPStorage.readJson(K.USERS, []);
  }

  function saveUsers(users) {
    global.SPStorage.writeJson(K.USERS, users);
  }

  function getOffers() {
    return global.SPStorage.readJson(K.OFFERS, []);
  }

  function saveOffers(list) {
    global.SPStorage.writeJson(K.OFFERS, list);
  }

  function getCompetitions() {
    return global.SPStorage.readJson(K.COMPETITIONS, []);
  }

  function saveCompetitions(list) {
    global.SPStorage.writeJson(K.COMPETITIONS, list);
  }

  function getLedger() {
    return global.SPStorage.readJson(K.POINTS_LEDGER, []);
  }

  function saveLedger(list) {
    global.SPStorage.writeJson(K.POINTS_LEDGER, list);
  }

  function getSession() {
    return global.SPStorage.readJson(K.SESSION, null);
  }

  function setSession(session) {
    if (session) global.SPStorage.writeJson(K.SESSION, session);
    else localStorage.removeItem(K.SESSION);
  }

  function getAdminSession() {
    return global.SPStorage.readJson(K.ADMIN_SESSION, null);
  }

  function setAdminSession(session) {
    if (session) global.SPStorage.writeJson(K.ADMIN_SESSION, session);
    else localStorage.removeItem(K.ADMIN_SESSION);
  }

  function pointsForUser(userId) {
    var ledger = getLedger();
    var total = 0;
    for (var i = 0; i < ledger.length; i++) {
      if (ledger[i].userId === userId) total += ledger[i].delta || 0;
    }
    return total;
  }

  function addPoints(userId, delta, reason, meta) {
    var ledger = getLedger();
    ledger.push({
      id: uid(),
      userId: userId,
      delta: delta,
      reason: reason || "adjustment",
      meta: meta || {},
      at: nowIso(),
    });
    saveLedger(ledger);
    return pointsForUser(userId);
  }

  function discountPercentFromPoints(points) {
    var p = Math.max(0, Math.floor(points || 0));
    var pct = Math.floor(p / C.pointsPerDiscountPercent);
    return Math.min(C.maxDiscountPercent, pct);
  }

  function pointsNeededForNextPercent(points) {
    var pts = Math.max(0, Math.floor(points || 0));
    var current = discountPercentFromPoints(pts);
    if (current >= C.maxDiscountPercent) return 0;
    var nextFloor = (current + 1) * C.pointsPerDiscountPercent;
    return Math.max(0, nextFloor - pts);
  }

  var LocalProvider = {
    uid: uid,
    nowIso: nowIso,

    listUsers: function () {
      return getUsers();
    },

    registerUser: function (payload) {
      var users = getUsers();
      for (var i = 0; i < users.length; i++) {
        if (users[i].phone === payload.phone) return { ok: false, code: "PHONE_EXISTS" };
      }
      var user = {
        id: uid(),
        name: payload.name,
        phone: payload.phone,
        password: payload.password,
        createdAt: nowIso(),
      };
      users.push(user);
      saveUsers(users);
      return { ok: true, user: { id: user.id, name: user.name, phone: user.phone } };
    },

    loginUser: function (phone, password) {
      var users = getUsers();
      for (var i = 0; i < users.length; i++) {
        if (users[i].phone === phone && users[i].password === password) {
          setSession({ userId: users[i].id, at: nowIso() });
          return { ok: true, user: { id: users[i].id, name: users[i].name, phone: users[i].phone } };
        }
      }
      return { ok: false, code: "BAD_CREDENTIALS" };
    },

    logoutUser: function () {
      setSession(null);
    },

    currentUser: function () {
      var s = getSession();
      if (!s) return null;
      var users = getUsers();
      for (var i = 0; i < users.length; i++) {
        if (users[i].id === s.userId) return { id: users[i].id, name: users[i].name, phone: users[i].phone };
      }
      setSession(null);
      return null;
    },

    loginAdmin: function (username, password) {
      if (username === C.adminUsername && password === C.adminPassword) {
        setAdminSession({ at: nowIso() });
        return { ok: true };
      }
      return { ok: false };
    },

    logoutAdmin: function () {
      setAdminSession(null);
    },

    isAdmin: function () {
      return !!getAdminSession();
    },

    listOffers: function () {
      return getOffers().slice().sort(function (a, b) {
        return new Date(b.createdAt) - new Date(a.createdAt);
      });
    },

    saveOffer: function (offer) {
      var list = getOffers();
      if (offer.id) {
        for (var i = 0; i < list.length; i++) {
          if (list[i].id === offer.id) {
            list[i] = Object.assign({}, list[i], offer, { updatedAt: nowIso() });
            saveOffers(list);
            return list[i];
          }
        }
      }
      var o = Object.assign({ id: uid(), createdAt: nowIso(), active: true }, offer);
      list.unshift(o);
      saveOffers(list);
      return o;
    },

    deleteOffer: function (id) {
      var list = getOffers().filter(function (x) {
        return x.id !== id;
      });
      saveOffers(list);
    },

    listCompetitions: function () {
      return getCompetitions();
    },

    saveCompetition: function (c) {
      var list = getCompetitions();
      if (c.id) {
        for (var i = 0; i < list.length; i++) {
          if (list[i].id === c.id) {
            list[i] = Object.assign({}, list[i], c, { updatedAt: nowIso() });
            saveCompetitions(list);
            return list[i];
          }
        }
      }
      var row = Object.assign({ id: uid(), createdAt: nowIso() }, c);
      list.unshift(row);
      saveCompetitions(list);
      return row;
    },

    deleteCompetition: function (id) {
      saveCompetitions(
        getCompetitions().filter(function (x) {
          return x.id !== id;
        })
      );
    },

    getPoints: function (userId) {
      return pointsForUser(userId);
    },

    addPoints: addPoints,

    discountPercentFromPoints: discountPercentFromPoints,

    pointsNeededForNextPercent: pointsNeededForNextPercent,

    redeemPointsForVoucher: function (userId, percentToUse) {
      percentToUse = Math.min(C.maxDiscountPercent, Math.max(1, Math.floor(percentToUse || 0)));
      var pts = pointsForUser(userId);
      var maxPct = discountPercentFromPoints(pts);
      if (percentToUse > maxPct) return { ok: false, code: "INSUFFICIENT_POINTS" };
      var cost = percentToUse * C.pointsPerDiscountPercent;
      addPoints(userId, -cost, "redeem_voucher", { percent: percentToUse });
      var code = "SP-" + Math.random().toString(36).slice(2, 6).toUpperCase() + "-" + Math.floor(1000 + Math.random() * 9000);
      return { ok: true, code: code, percent: percentToUse, pointsSpent: cost };
    },

    bumpInteraction: function (amount) {
      var n = global.SPStorage.readJson(K.INTERACTION, 0) + (amount || 1);
      global.SPStorage.writeJson(K.INTERACTION, n);
      return n;
    },

    getInteraction: function () {
      return global.SPStorage.readJson(K.INTERACTION, 0);
    },
  };

  /** Optional Firebase stub — implement signIn, subscribeOffers, etc. later */
  var FirebaseStub = {
    name: "firebase",
    isConfigured: function () {
      return false;
    },
  };

  global.SPDataService = {
    provider: LocalProvider,
    firebase: FirebaseStub,
    /** Call once to switch providers: SPDataService.useProvider(SPDataService.firebase) */
    useProvider: function (p) {
      if (p && typeof p.listOffers === "function") this.provider = p;
    },
  };
})(typeof window !== "undefined" ? window : this);
