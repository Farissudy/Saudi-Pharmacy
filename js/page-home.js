(function () {
  function cardLang(o) {
    var ar = SPI18n.getLang() === "ar";
    return {
      title: ar ? o.titleAr || o.titleEn : o.titleEn || o.titleAr,
      desc: ar ? o.descAr || o.descEn : o.descEn || o.descAr,
    };
  }

  function renderFeatured() {
    var grid = document.getElementById("home-offers");
    if (!grid) return;
    var offers = SPDataService.provider.listOffers().filter(function (o) {
      return o.active !== false;
    });
    var slice = offers.slice(0, 3);
    if (!slice.length) {
      grid.innerHTML = '<p class="text-muted" data-i18n="offers_empty"></p>';
      SPI18n.applyDom();
      return;
    }
    grid.innerHTML = slice
      .map(function (o) {
        var c = cardLang(o);
        return (
          '<article class="card">' +
          "<h3>" +
          escapeHtml(c.title) +
          "</h3><p>" +
          escapeHtml(c.desc) +
          '</p><a class="btn btn-ghost btn-sm mt-2" href="' +
          SPNav.basePrefix() +
          'pages/offers.html">' +
          SPI18n.t("nav_offers") +
          "</a></article>"
        );
      })
      .join("");
  }

  function escapeHtml(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  document.addEventListener("DOMContentLoaded", function () {
    SPNav.mount("home");
    renderFeatured();
    SPDataService.provider.bumpInteraction(1);
    SPNotif.announceNewIfNeeded();
    window.addEventListener("sp_langchange", function () {
      renderFeatured();
      var hoursEl = document.getElementById("footer-hours");
      if (hoursEl) {
        hoursEl.textContent = SPI18n.getLang() === "ar" ? SP_CONFIG.workingHours.ar : SP_CONFIG.workingHours.en;
      }
    });
  });
})();
