(function () {
  var P = SPDataService.provider;

  function esc(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function renderOffersTable() {
    var tb = document.querySelector("#admin-offers tbody");
    if (!tb) return;
    var rows = P.listOffers();
    tb.innerHTML = rows
      .map(function (o) {
        return (
          "<tr data-id=\"" +
          esc(o.id) +
          "\"><td>" +
          esc(o.titleEn) +
          "</td><td>" +
          (o.active === false ? "off" : "on") +
          "</td><td><button type=\"button\" class=\"btn btn-ghost btn-sm\" data-edit>" +
          SPI18n.t("admin_edit") +
          "</button> <button type=\"button\" class=\"btn btn-ghost btn-sm\" data-del>" +
          SPI18n.t("admin_delete") +
          "</button></td></tr>"
        );
      })
      .join("");

    tb.querySelectorAll("tr").forEach(function (tr) {
      var id = tr.getAttribute("data-id");
      tr.querySelector("[data-del]").addEventListener("click", function () {
        if (confirm("OK?")) {
          P.deleteOffer(id);
          SPNotif.refreshUi();
          renderOffersTable();
          SPToast.show("Deleted");
        }
      });
      tr.querySelector("[data-edit]").addEventListener("click", function () {
        var list = P.listOffers();
        var o = null;
        for (var j = 0; j < list.length; j++) {
          if (list[j].id === id) {
            o = list[j];
            break;
          }
        }
        if (!o) return;
        document.getElementById("of-id").value = o.id;
        document.getElementById("of-tar").value = o.titleAr || "";
        document.getElementById("of-ten").value = o.titleEn || "";
        document.getElementById("of-dar").value = o.descAr || "";
        document.getElementById("of-den").value = o.descEn || "";
        document.getElementById("of-form").scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  function renderCompTable() {
    var tb = document.querySelector("#admin-comp tbody");
    if (!tb) return;
    tb.innerHTML = P.listCompetitions()
      .map(function (c) {
        return (
          "<tr data-id=\"" +
          esc(c.id) +
          "\"><td>" +
          esc(c.titleEn) +
          "</td><td>" +
          esc(c.type) +
          "</td><td><button type=\"button\" class=\"btn btn-ghost btn-sm\" data-cdel>" +
          SPI18n.t("admin_delete") +
          "</button></td></tr>"
        );
      })
      .join("");
    tb.querySelectorAll("tr").forEach(function (tr) {
      tr.querySelector("[data-cdel]").addEventListener("click", function () {
        P.deleteCompetition(tr.getAttribute("data-id"));
        renderCompTable();
      });
    });
  }

  function showGate(show) {
    var g = document.getElementById("admin-gate");
    var d = document.getElementById("admin-dash");
    if (!g || !d) return;
    g.classList.toggle("hidden", !show);
    d.classList.toggle("hidden", show);
  }

  document.addEventListener("DOMContentLoaded", function () {
    window.SP_ACTIVE_NAV = "admin";
    SPNav.mount("admin");

    showGate(!P.isAdmin());

    document.getElementById("admin-login-form") &&
      document.getElementById("admin-login-form").addEventListener("submit", function (e) {
        e.preventDefault();
        var u = document.getElementById("adm-user").value.trim();
        var p = document.getElementById("adm-pass").value;
        var r = P.loginAdmin(u, p);
        if (!r.ok) SPToast.show("Access denied");
        else {
          showGate(false);
          renderOffersTable();
          renderCompTable();
        }
      });

    document.getElementById("admin-logout") &&
      document.getElementById("admin-logout").addEventListener("click", function () {
        P.logoutAdmin();
        showGate(true);
      });

    document.getElementById("of-form") &&
      document.getElementById("of-form").addEventListener("submit", function (e) {
        e.preventDefault();
        P.saveOffer({
          id: document.getElementById("of-id").value || undefined,
          titleAr: document.getElementById("of-tar").value.trim(),
          titleEn: document.getElementById("of-ten").value.trim(),
          descAr: document.getElementById("of-dar").value.trim(),
          descEn: document.getElementById("of-den").value.trim(),
          active: true,
        });
        document.getElementById("of-id").value = "";
        e.target.reset();
        document.getElementById("of-id").value = "";
        renderOffersTable();
        SPNotif.refreshUi();
        SPToast.show(SPI18n.getLang() === "ar" ? "تم حفظ العرض" : "Offer saved");
      });

    document.getElementById("cf-form") &&
      document.getElementById("cf-form").addEventListener("submit", function (e) {
        e.preventDefault();
        P.saveCompetition({
          titleAr: document.getElementById("cf-tar").value.trim(),
          titleEn: document.getElementById("cf-ten").value.trim(),
          type: document.getElementById("cf-type").value,
        });
        e.target.reset();
        renderCompTable();
      });

    if (P.isAdmin()) {
      renderOffersTable();
      renderCompTable();
    }

    window.addEventListener("sp_langchange", function () {
      if (P.isAdmin()) {
        renderOffersTable();
        renderCompTable();
      }
    });
  });
})();
