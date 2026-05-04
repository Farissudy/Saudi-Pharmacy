(function () {
  function text(o) {
    var ar = SPI18n.getLang() === "ar";
    return {
      title: ar ? o.titleAr || o.titleEn : o.titleEn || o.titleAr,
      desc: ar ? o.descAr || o.descEn : o.descEn || o.descAr,
    };
  }

  function render() {
    var root = document.getElementById("offers-root");
    if (!root) return;
    var offers = SPDataService.provider.listOffers();
    if (!offers.length) {
      root.innerHTML = '<p class="text-muted" data-i18n="offers_empty"></p>';
      SPI18n.applyDom();
      return;
    }
    root.innerHTML = offers
      .map(function (o) {
        var t = text(o);
        return (
          '<article class="card" data-offer-id="' +
          o.id +
          '">' +
          '<div class="flex justify-between items-center gap-1">' +
          "<h3>" +
          esc(t.title) +
          "</h3>" +
          '<button type="button" class="fav-btn" data-fav="' +
          o.id +
          '" aria-pressed="' +
          (SPFavorites.has(o.id) ? "true" : "false") +
          '" title="♥">♥</button>' +
          "</div><p>" +
          esc(t.desc) +
          "</p>" +
          '<p class="text-muted mt-1" style="font-size:.8rem">' +
          (SPI18n.getLang() === "ar" ? "عرض محلي — راجع الفرع" : "In-store offer — ask branch") +
          "</p></article>"
        );
      })
      .join("");

    root.querySelectorAll(".fav-btn").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        var id = btn.getAttribute("data-fav");
        var on = SPFavorites.toggle(id);
        btn.setAttribute("aria-pressed", on ? "true" : "false");
        SPToast.show(SPI18n.t(on ? "fav_add" : "fav_remove"));
      });
    });
  }

  function esc(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  document.addEventListener("DOMContentLoaded", function () {
    window.SP_ACTIVE_NAV = "offers";
    SPNav.mount("offers");
    render();
    SPDataService.provider.bumpInteraction(1);
    window.addEventListener("sp_langchange", render);
  });
})();
