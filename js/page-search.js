(function () {
  function esc(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function highlight(text, q) {
    if (!q) return esc(text);
    var idx = text.toLowerCase().indexOf(q.toLowerCase());
    if (idx === -1) return esc(text);
    return esc(text.slice(0, idx)) + '<span class="search-highlight">' + esc(text.slice(idx, idx + q.length)) + "</span>" + esc(text.slice(idx + q.length));
  }

  function render() {
    var q = (document.getElementById("q") && document.getElementById("q").value) || "";
    var lang = SPI18n.getLang();
    var list = SPProducts.search(q, lang);
    var root = document.getElementById("search-results");
    if (!root) return;
    root.innerHTML = list
      .map(function (p) {
        var name = lang === "ar" ? p.nameAr : p.nameEn;
        var on = SPFavorites.has(p.id);
        return (
          '<article class="card flex justify-between items-center gap-1">' +
          "<div><h3 style=\"margin:0 0 .35rem\">" +
          highlight(name, q.trim()) +
          "</h3><p class=\"text-muted\" style=\"margin:0;font-size:.9rem\">" +
          esc(lang === "ar" ? p.nameEn : p.nameAr) +
          "</p></div>" +
          '<button type="button" class="fav-btn" data-id="' +
          esc(p.id) +
          '" aria-pressed="' +
          (on ? "true" : "false") +
          '">♥</button>' +
          "</article>"
        );
      })
      .join("");

    root.querySelectorAll(".fav-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-id");
        var on = SPFavorites.toggle(id);
        btn.setAttribute("aria-pressed", on ? "true" : "false");
        SPToast.show(SPI18n.t(on ? "fav_add" : "fav_remove"));
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    window.SP_ACTIVE_NAV = "search";
    SPNav.mount("search");
    var input = document.getElementById("q");
    if (input) {
      input.addEventListener("input", render);
      input.addEventListener("change", render);
    }
    render();
    window.addEventListener("sp_langchange", render);
  });
})();
