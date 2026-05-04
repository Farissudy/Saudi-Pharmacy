(function (global) {
  var C = global.SP_CONFIG;
  var t = global.SPI18n.t;
  var getLang = global.SPI18n.getLang;

  function basePrefix() {
    var path = window.location.pathname || "";
    return path.indexOf("/pages/") !== -1 ? "../" : "";
  }

  function socialSvg(name) {
    var icons = {
      facebook:
        '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22 12a10 10 0 1 0-11.5 9.9v-7h-2V12h2v-1.6c0-2 .6-3.5 3.2-3.5H14V9h-1.1c-1 0-1.3.6-1.3 1.2V12h2.3l-.4 2.9h-1.9V22A10 10 0 0 0 22 12Z"/></svg>',
      instagram:
        '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3.5A4.5 4.5 0 1 1 7.5 12 4.5 4.5 0 0 1 12 7.5ZM18 6.3a1 1 0 1 1-1 1 1 1 0 0 1 1-1Zm-6 2.2A2.5 2.5 0 1 0 14.5 12 2.5 2.5 0 0 0 12 8.5Z"/></svg>',
      tiktok:
        '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.6 5.8c1 .7 2.2 1.1 3.4 1.1V9.4a6.4 6.4 0 0 1-3.4-1v5.4a6.5 6.5 0 1 1-6.5-6.5c.2 0 .4 0 .6.1v3a3.6 3.6 0 1 0 2.5 3.4V5.8h3.4Z"/></svg>',
      linkedin:
        '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5ZM.5 8h4V23h-4V8Zm7.5 0h3.8v2h.1c.5-1 1.8-2.1 3.8-2.1 4.1 0 4.8 2.7 4.8 6.2V23h-4v-6.4c0-1.5 0-3.5-2.1-3.5s-2.5 1.7-2.5 3.4V23h-4V8Z"/></svg>',
    };
    return icons[name] || "";
  }

  function renderHeader(active) {
    var bp = basePrefix();
    var user = global.SPDataService.provider.currentUser();
    var isAdmin = global.SPDataService.provider.isAdmin();
    var lang = getLang();

    return (
      '<header class="site-header">' +
      '<div class="container inner">' +
      '<a class="brand" href="' +
      bp +
      'index.html">' +
      '<img src="' +
      bp +
      'assets/logo-mark.svg" alt="" width="42" height="42" />' +
      "<span>" +
      C.brandName +
      "</span></a>" +
      '<nav class="nav-desktop" aria-label="Primary">' +
      link(bp + "index.html", "nav_home", active === "home") +
      link(bp + "pages/offers.html", "nav_offers", active === "offers") +
      link(bp + "pages/games.html", "nav_games", active === "games") +
      link(bp + "pages/branches.html", "nav_branches", active === "branches") +
      link(bp + "pages/search.html", "nav_search", active === "search") +
      link(bp + "pages/profile.html", "nav_profile", active === "profile") +
      (isAdmin ? link(bp + "pages/admin.html", "nav_admin", active === "admin") : "") +
      "</nav>" +
      '<div class="header-actions">' +
      '<div class="notif-wrap">' +
      '<button type="button" class="icon-btn" id="notif-toggle" aria-expanded="false" title="' +
      t("notif_title") +
      '">' +
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 7-3 14h18c0-7-3-7-3-14"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>' +
      '<span class="notif-badge hidden" id="notif-badge">0</span>' +
      "</button>" +
      '<div class="notif-panel" id="notif-panel" role="region"></div>' +
      "</div>" +
      '<button type="button" class="icon-btn" id="btn-lang" title="' +
      (lang === "ar" ? "English" : "العربية") +
      '">' +
      (lang === "ar" ? "🇺🇸" : "🇪🇬") +
      "</button>" +
      '<button type="button" class="icon-btn" id="btn-theme" title="Theme">' +
      (global.SPTheme.getTheme() === "dark" ? "☀️" : "🌙") +
      "</button>" +
      (user
        ? '<a class="btn btn-ghost btn-sm" href="' + bp + 'pages/profile.html" data-i18n="nav_profile"></a>' +
          '<button type="button" class="btn btn-primary btn-sm" id="btn-logout" data-i18n="nav_logout"></button>'
        : '<a class="btn btn-primary btn-sm" href="' + bp + 'pages/profile.html" data-i18n="nav_login"></a>') +
      '<button type="button" class="icon-btn menu-toggle" id="menu-toggle" aria-label="Menu">' +
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16M4 12h16M4 18h16"/></svg>' +
      "</button>" +
      "</div></div></header>" +
      '<div class="nav-drawer" id="nav-drawer" aria-hidden="true">' +
      '<div class="nav-drawer-backdrop" id="nav-backdrop"></div>' +
      '<nav class="nav-drawer-panel" aria-label="Mobile">' +
      link(bp + "index.html", "nav_home", active === "home") +
      link(bp + "pages/offers.html", "nav_offers", active === "offers") +
      link(bp + "pages/games.html", "nav_games", active === "games") +
      link(bp + "pages/branches.html", "nav_branches", active === "branches") +
      link(bp + "pages/search.html", "nav_search", active === "search") +
      link(bp + "pages/profile.html", "nav_profile", active === "profile") +
      (isAdmin ? link(bp + "pages/admin.html", "nav_admin", active === "admin") : "") +
      "</nav></div>"
    );

    function link(href, key, isActive) {
      return (
        '<a href="' +
        href +
        '" class="' +
        (isActive ? "active" : "") +
        '" data-i18n="' +
        key +
        '"></a>'
      );
    }
  }

  function renderFooter() {
    var bp = basePrefix();
    var soc = C.social;
    return (
      '<footer class="site-footer">' +
      '<div class="container footer-grid">' +
      "<div><h4 data-i18n=\"footer_tagline\"></h4><p class=\"text-muted\" data-i18n=\"footer_contact\"></p></div>" +
      '<div><h4 data-i18n="footer_links"></h4><ul>' +
      "<li><a href=\"" +
      bp +
      'pages/offers.html" data-i18n="nav_offers"></a></li>' +
      "<li><a href=\"" +
      bp +
      'pages/games.html" data-i18n="nav_games"></a></li>' +
      "<li><a href=\"" +
      bp +
      'pages/branches.html" data-i18n="nav_branches"></a></li>' +
      "<li><a href=\"" +
      bp +
      'pages/search.html" data-i18n="nav_search"></a></li>' +
      "</ul></div>" +
      '<div><h4 data-i18n="footer_social"></h4><div class="social-row">' +
      '<a href="' +
      soc.facebook +
      '" target="_blank" rel="noopener" aria-label="Facebook">' +
      socialSvg("facebook") +
      "</a>" +
      '<a href="' +
      soc.instagram +
      '" target="_blank" rel="noopener" aria-label="Instagram">' +
      socialSvg("instagram") +
      "</a>" +
      '<a href="' +
      soc.tiktok +
      '" target="_blank" rel="noopener" aria-label="TikTok">' +
      socialSvg("tiktok") +
      "</a>" +
      '<a href="' +
      soc.linkedin +
      '" target="_blank" rel="noopener" aria-label="LinkedIn">' +
      socialSvg("linkedin") +
      "</a>" +
      "</div></div>" +
      '<div><h4 data-i18n="hours_label"></h4><p class="text-muted" id="footer-hours"></p></div>' +
      "</div>" +
      '<div class="container footer-bottom"><span data-i18n="footer_rights"></span></div>' +
      "</footer>" +
      waFab(bp)
    );
  }

  function waFab(bp) {
    var num = C.whatsappE164;
    var href = "https://wa.me/" + num;
    return (
      '<a class="wa-fab" href="' +
      href +
      '" target="_blank" rel="noopener" data-i18n-attr="aria-label" data-i18n="wa_aria">' +
      '<svg width="26" height="26" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true"><path d="M16.02 3C9.38 3 4 8.06 4 14.3c0 2.4.8 4.6 2.2 6.5L4 29l8.5-2.1c1.8.9 3.8 1.4 5.9 1.4h.01C22.64 28.3 28 23.24 28 17 28 10.76 22.62 3 16.02 3Zm0 22.3h-.01c-2 0-3.9-.5-5.6-1.5l-.4-.2-5.3 1.3 1.4-5.1-.3-.5A9.6 9.6 0 0 1 6.4 14.3C6.4 9.5 10.8 5.2 16 5.2c5.2 0 9.6 4.3 9.6 9.1 0 4.8-4.4 9.1-9.58 9.1Zm5.5-6.5c-.3-.1-1.8-.9-2.1-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.1-1.3-.5-2.5-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.7l.5-.6c.1-.1.2-.3.3-.5.1-.2.1-.4 0-.5l-.7-1.7c-.2-.5-.4-.4-.5-.4h-.5c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4 0 1.5 1.1 2.9 1.2 3.1.2.3 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.1-1.4-.1-.2-.3-.3-.6-.4Z"/></svg>' +
      "</a>"
    );
  }

  function mount(active) {
    var h = document.getElementById("site-header-mount");
    var f = document.getElementById("site-footer-mount");
    if (h) h.innerHTML = renderHeader(active);
    if (f) f.innerHTML = renderFooter();
    global.SPI18n.applyDom();

    var hoursEl = document.getElementById("footer-hours");
    if (hoursEl) {
      hoursEl.textContent = getLang() === "ar" ? C.workingHours.ar : C.workingHours.en;
    }

    wireCommon();
    global.SPNotif && global.SPNotif.refreshUi();
  }

  function wireCommon() {
    var drawer = document.getElementById("nav-drawer");
    var toggle = document.getElementById("menu-toggle");
    var backdrop = document.getElementById("nav-backdrop");

    function closeDrawer() {
      if (!drawer) return;
      drawer.classList.remove("open");
      drawer.setAttribute("aria-hidden", "true");
      document.body.classList.remove("nav-open");
    }

    function openDrawer() {
      if (!drawer) return;
      drawer.classList.add("open");
      drawer.setAttribute("aria-hidden", "false");
      document.body.classList.add("nav-open");
    }

    if (toggle && drawer) {
      toggle.addEventListener("click", function () {
        if (drawer.classList.contains("open")) closeDrawer();
        else openDrawer();
      });
    }
    if (backdrop) backdrop.addEventListener("click", closeDrawer);
    if (drawer) {
      drawer.querySelectorAll("a").forEach(function (a) {
        a.addEventListener("click", closeDrawer);
      });
    }

    var langBtn = document.getElementById("btn-lang");
    if (langBtn) {
      langBtn.addEventListener("click", function () {
        global.SPI18n.setLang(global.SPI18n.getLang() === "ar" ? "en" : "ar");
        mount(window.SP_ACTIVE_NAV || "home");
      });
    }

    var themeBtn = document.getElementById("btn-theme");
    if (themeBtn) {
      themeBtn.addEventListener("click", function () {
        global.SPTheme.toggleTheme();
        themeBtn.textContent = global.SPTheme.getTheme() === "dark" ? "☀️" : "🌙";
      });
    }

    var lo = document.getElementById("btn-logout");
    if (lo) {
      lo.addEventListener("click", function () {
        global.SPDataService.provider.logoutUser();
        window.location.reload();
      });
    }

    var nt = document.getElementById("notif-toggle");
    var np = document.getElementById("notif-panel");
    if (nt && np) {
      nt.addEventListener("click", function (e) {
        e.stopPropagation();
        var open = np.classList.toggle("open");
        nt.setAttribute("aria-expanded", open ? "true" : "false");
      });
      document.addEventListener("click", function () {
        np.classList.remove("open");
        nt.setAttribute("aria-expanded", "false");
      });
    }
  }

  global.SPNav = {
    mount: mount,
    basePrefix: basePrefix,
  };
})(typeof window !== "undefined" ? window : this);
