(function () {
  var P = SPDataService.provider;
  var K = SPStorage.KEYS;

  function vouchersFor(userId) {
    return SPStorage.readJson(K.VOUCHERS, []).filter(function (v) {
      return v.userId === userId;
    });
  }

  function pushVoucher(row) {
    var xs = SPStorage.readJson(K.VOUCHERS, []);
    xs.unshift(row);
    SPStorage.writeJson(K.VOUCHERS, xs);
  }

  function ledgerFor(userId) {
    return SPStorage.readJson(K.POINTS_LEDGER, [])
      .filter(function (x) {
        return x.userId === userId;
      })
      .slice(-12)
      .reverse();
  }

  function renderAccount() {
    var guest = document.getElementById("profile-guest");
    var app = document.getElementById("profile-app");
    var u = P.currentUser();
    var pr = document.getElementById("profile-login-prompt");
    if (!u) {
      if (guest) guest.classList.remove("hidden");
      if (app) app.classList.add("hidden");
      if (pr) pr.classList.remove("hidden");
      return;
    }
    if (pr) pr.classList.add("hidden");
    if (guest) guest.classList.add("hidden");
    if (app) app.classList.remove("hidden");

    var pts = P.getPoints(u.id);
    var pct = P.discountPercentFromPoints(pts);
    var next = P.pointsNeededForNextPercent(pts);

    document.getElementById("pf-name").textContent = u.name;
    document.getElementById("pf-phone").textContent = u.phone;
    document.getElementById("pf-points").textContent = String(pts);
    document.getElementById("pf-discount").textContent = pct + "%";
    var bar = document.getElementById("pf-discount-bar");
    if (bar) bar.style.width = Math.min(100, (pct / SP_CONFIG.maxDiscountPercent) * 100) + "%";
    document.getElementById("pf-next").textContent =
      next === 0 ? (SPI18n.getLang() === "ar" ? "أقصى خصم" : "Max discount reached") : String(next);
    var interEl = document.getElementById("pf-interaction");
    if (interEl) interEl.textContent = String(P.getInteraction());

    var sel = document.getElementById("pf-redeem-pct");
    if (sel) {
      sel.innerHTML = "";
      for (var i = 1; i <= Math.min(SP_CONFIG.maxDiscountPercent, pct); i++) {
        var o = document.createElement("option");
        o.value = String(i);
        o.textContent = i + "%";
        sel.appendChild(o);
      }
      if (!sel.options.length) {
        var o0 = document.createElement("option");
        o0.value = "0";
        o0.textContent = "—";
        sel.appendChild(o0);
      }
    }

    var vh = document.getElementById("pf-vouchers");
    if (vh) {
      var vs = vouchersFor(u.id);
      vh.innerHTML = vs.length
        ? vs
            .map(function (v) {
              return (
                '<div class="card" style="padding:1rem;margin-bottom:.5rem">' +
                "<strong>" +
                esc(v.code) +
                "</strong> — " +
                v.percent +
                "%<div class=\"text-muted\" style=\"font-size:.8rem\">" +
                esc(v.at) +
                "</div></div>"
              );
            })
            .join("")
        : '<p class="text-muted">' + (SPI18n.getLang() === "ar" ? "لا بطاقات بعد" : "No cards yet") + "</p>";
    }

    var lh = document.getElementById("pf-ledger");
    if (lh) {
      var rows = ledgerFor(u.id);
      lh.innerHTML = rows.length
        ? "<ul style='margin:0;padding-left:1.1rem'>" +
          rows
            .map(function (r) {
              return (
                "<li style='margin-bottom:.35rem'><strong>" +
                (r.delta > 0 ? "+" : "") +
                r.delta +
                "</strong> — " +
                esc(r.reason) +
                " <span class=\"text-muted\">(" +
                esc((r.at || "").slice(0, 10)) +
                ")</span></li>"
              );
            })
            .join("") +
          "</ul>"
        : '<p class="text-muted">—</p>';
    }
  }

  function esc(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  document.addEventListener("DOMContentLoaded", function () {
    window.SP_ACTIVE_NAV = "profile";
    SPNav.mount("profile");

    document.getElementById("form-login") &&
      document.getElementById("form-login").addEventListener("submit", function (e) {
        e.preventDefault();
        var phone = document.getElementById("login-phone").value.trim();
        var pass = document.getElementById("login-pass").value;
        var r = P.loginUser(phone, pass);
        if (!r.ok) SPToast.show(SPI18n.getLang() === "ar" ? "بيانات غير صحيحة" : "Invalid credentials");
        else window.location.reload();
      });

    document.getElementById("form-register") &&
      document.getElementById("form-register").addEventListener("submit", function (e) {
        e.preventDefault();
        var name = document.getElementById("reg-name").value.trim();
        var phone = document.getElementById("reg-phone").value.trim();
        var pass = document.getElementById("reg-pass").value;
        var r = P.registerUser({ name: name, phone: phone, password: pass });
        if (!r.ok) SPToast.show(SPI18n.getLang() === "ar" ? "الهاتف مسجل مسبقًا" : "Phone already registered");
        else {
          P.loginUser(phone, pass);
          window.location.reload();
        }
      });

    document.getElementById("btn-redeem") &&
      document.getElementById("btn-redeem").addEventListener("click", function () {
        var u = P.currentUser();
        if (!u) return;
        var sel = document.getElementById("pf-redeem-pct");
        var pct = parseInt(sel.value, 10);
        if (!pct) return;
        var res = P.redeemPointsForVoucher(u.id, pct);
        if (!res.ok) SPToast.show(SPI18n.getLang() === "ar" ? "نقاط غير كافية" : "Not enough points");
        else {
          pushVoucher({
            code: res.code,
            percent: res.percent,
            userId: u.id,
            at: P.nowIso(),
          });
          SPToast.show(res.code);
          renderAccount();
        }
      });

    renderAccount();
    window.addEventListener("sp_langchange", renderAccount);
  });
})();
