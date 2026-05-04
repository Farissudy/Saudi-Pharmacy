(function (global) {
  var K = global.SPStorage.KEYS;

  function readIds() {
    return global.SPStorage.readJson(K.NOTIF_READ, []);
  }

  function writeIds(ids) {
    global.SPStorage.writeJson(K.NOTIF_READ, ids);
  }

  function unreadOffers() {
    var offers = global.SPDataService.provider.listOffers();
    var read = readIds();
    return offers.filter(function (o) {
      return read.indexOf(o.id) === -1;
    });
  }

  function markRead(id) {
    var ids = readIds();
    if (ids.indexOf(id) === -1) {
      ids.push(id);
      writeIds(ids);
    }
    refreshUi();
  }

  function markAllRead() {
    var offers = global.SPDataService.provider.listOffers();
    writeIds(
      offers.map(function (o) {
        return o.id;
      })
    );
    refreshUi();
  }

  function refreshUi() {
    var list = unreadOffers();
    var badge = document.getElementById("notif-badge");
    var panel = document.getElementById("notif-panel");
    if (badge) {
      if (list.length) {
        badge.classList.remove("hidden");
        badge.textContent = String(Math.min(9, list.length)) + (list.length > 9 ? "+" : "");
      } else {
        badge.classList.add("hidden");
      }
    }
    if (panel) {
      var lang = global.SPI18n.getLang();
      if (!list.length) {
        panel.innerHTML = '<p class="text-muted" style="padding:.5rem">' + global.SPI18n.t("notif_empty") + "</p>";
      } else {
        panel.innerHTML =
          '<div style="display:flex;justify-content:flex-end;padding:.25rem"><button type="button" class="btn btn-ghost btn-sm" id="notif-clear">' +
          (lang === "ar" ? "تعليم الكل كمقروء" : "Mark all read") +
          "</button></div>" +
          list
            .map(function (o) {
              var title = lang === "ar" ? o.titleAr || o.titleEn : o.titleEn || o.titleAr;
              return (
                '<div class="notif-item" data-offer-id="' +
                o.id +
                '"><strong>' +
                escapeHtml(title) +
                "</strong><div class=\"text-muted\" style=\"font-size:.8rem;margin-top:.25rem\">" +
                (lang === "ar" ? "عرض جديد" : "New offer") +
                "</div></div>"
              );
            })
            .join("");
        panel.querySelectorAll(".notif-item").forEach(function (row) {
          row.addEventListener("click", function () {
            markRead(row.getAttribute("data-offer-id"));
            window.location.href = global.SPNav.basePrefix() + "pages/offers.html";
          });
        });
        var clr = document.getElementById("notif-clear");
        if (clr)
          clr.addEventListener("click", function (e) {
            e.stopPropagation();
            markAllRead();
          });
      }
    }
  }

  function escapeHtml(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /** Toast fresh offers on home load (once per session key). */
  function announceNewIfNeeded() {
    var list = unreadOffers();
    if (!list.length) return;
    var key = "sp_last_offer_toast_" + list[0].id;
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, "1");
    var lang = global.SPI18n.getLang();
    var title = lang === "ar" ? list[0].titleAr || list[0].titleEn : list[0].titleEn || list[0].titleAr;
    global.SPToast.show((lang === "ar" ? "عرض جديد: " : "New offer: ") + title);
  }

  global.SPNotif = {
    unreadOffers: unreadOffers,
    markRead: markRead,
    markAllRead: markAllRead,
    refreshUi: refreshUi,
    announceNewIfNeeded: announceNewIfNeeded,
  };
})(typeof window !== "undefined" ? window : this);
