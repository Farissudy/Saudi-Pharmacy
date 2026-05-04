(function () {
  var P = SPDataService.provider;
  var C = SP_CONFIG;

  function pad2(n) {
    return (n < 10 ? "0" : "") + n;
  }

  function todayKey() {
    var d = new Date();
    return d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate());
  }

  function wheelState() {
    var K = SPStorage.KEYS.WHEEL_STATE;
    var s = SPStorage.readJson(K, {});
    if (s.day !== todayKey()) {
      s = { day: todayKey(), usedPrimary: false, usedSecondary: false, secondUnlocked: false };
      SPStorage.writeJson(K, s);
    }
    return s;
  }

  function saveWheelState(s) {
    SPStorage.writeJson(SPStorage.KEYS.WHEEL_STATE, s);
  }

  function pickSegment() {
    var segs = C.wheelSegments;
    var totalW = segs.reduce(function (a, b) {
      return a + b.weight;
    }, 0);
    var r = Math.random() * totalW;
    var acc = 0;
    for (var i = 0; i < segs.length; i++) {
      acc += segs[i].weight;
      if (r <= acc) return { index: i, seg: segs[i] };
    }
    return { index: segs.length - 1, seg: segs[segs.length - 1] };
  }

  function conicBackground() {
    var segs = C.wheelSegments;
    var n = segs.length;
    var colors = ["#fb923c", "#fdba74", "#fed7aa", "#ffedd5", "#ea580c", "#c2410c"];
    var parts = [];
    var start = 0;
    for (var i = 0; i < n; i++) {
      var pct = (100 / n) * (i + 1);
      parts.push(colors[i % colors.length] + " " + start + "% " + pct + "%");
      start = pct;
    }
    return "conic-gradient(" + parts.join(", ") + ")";
  }

  var quizIndex = 0;
  var quizScore = 0;

  function renderQuiz() {
    var box = document.getElementById("quiz-root");
    if (!box) return;
    var qs = SPQuizQuestions;
    var lang = SPI18n.getLang();
    if (quizIndex >= qs.length) {
      box.innerHTML =
        "<h3>" +
        SPI18n.t("quiz_done") +
        "</h3><p>" +
        SPI18n.t("quiz_total", { pts: String(quizScore) }) +
        "</p>";
      return;
    }
    var q = qs[quizIndex];
    var stem = lang === "ar" ? q.qAr : q.qEn;
    var choices = lang === "ar" ? q.choicesAr : q.choicesEn;
    box.innerHTML =
      "<p class=\"text-muted\">" +
      SPI18n.t("quiz_progress") +
      " " +
      (quizIndex + 1) +
      "/" +
      qs.length +
      "</p><h3>" +
      esc(stem) +
      '</h3><div class="quiz-options">' +
      choices
        .map(function (c, i) {
          return '<button type="button" class="btn btn-ghost" data-i="' + i + '">' + esc(c) + "</button>";
        })
        .join("") +
      "</div>";

    box.querySelectorAll(".quiz-options button").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var i = parseInt(btn.getAttribute("data-i"), 10);
        var correct = qs[quizIndex].correct;
        var pts = qs[quizIndex].points;
        if (i === correct) {
          quizScore += pts;
          var u = P.currentUser();
          if (u) P.addPoints(u.id, pts, "quiz", { q: quizIndex });
          SPToast.show(SPI18n.t("quiz_correct", { pts: String(pts) }));
        } else {
          SPToast.show(SPI18n.t("quiz_wrong"));
        }
        P.bumpInteraction(2);
        quizIndex++;
        renderQuiz();
      });
    });
  }

  function esc(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  var wheelRotation = 0;
  var spinning = false;

  function labelForSeg(seg) {
    if (seg.isLoss) return SPI18n.t("wheel_try");
    if (seg.points) return SPI18n.t("wheel_pts", { n: String(seg.points) });
    return SPI18n.t(seg.labelKey || "wheel_try");
  }

  function setupWheel() {
    var wheel = document.getElementById("wheel");
    var btn = document.getElementById("wheel-spin");
    var out = document.getElementById("wheel-result");
    var hint = document.getElementById("wheel-inter-hint");
    var secondMsg = document.getElementById("wheel-second");
    if (!wheel || !btn) return;

    wheel.style.background = conicBackground();

    function updateCopy() {
      var st = wheelState();
      var interaction = P.getInteraction();
      if (secondMsg) {
        secondMsg.classList.add("hidden");
        if (st.secondUnlocked && !st.usedSecondary) {
          secondMsg.classList.remove("hidden");
          secondMsg.innerHTML =
            "<p><strong>" +
            SPI18n.t("wheel_second") +
            "</strong></p><p class=\"text-muted\">" +
            SPI18n.t("wheel_second_d") +
            "</p>";
        }
      }
      if (hint) {
        hint.textContent = SPI18n.t("wheel_activity", { n: String(interaction) });
      }
    }

    btn.addEventListener("click", function () {
      if (spinning) return;
      var user = P.currentUser();
      if (!user) {
        SPToast.show(SPI18n.getLang() === "ar" ? "سجّل الدخول لتجميع النقاط" : "Sign in to collect points");
        return;
      }
      var st = wheelState();
      var isSecondRound = st.usedPrimary && st.secondUnlocked && !st.usedSecondary;

      if (st.usedPrimary && !isSecondRound) {
        SPToast.show(SPI18n.getLang() === "ar" ? "عد غدًا للدوران مجددًا" : "Come back tomorrow to spin again");
        return;
      }

      spinning = true;
      btn.disabled = true;
      var pick = pickSegment();
      var n = C.wheelSegments.length;
      var slice = 360 / n;
      var extra = 360 * 5;
      var targetWithin = 360 - pick.index * slice - slice / 2;
      wheelRotation += extra + targetWithin;
      wheel.style.transform = "rotate(" + wheelRotation + "deg)";

      setTimeout(function () {
        spinning = false;
        btn.disabled = false;
        var seg = pick.seg;
        if (!st.usedPrimary) {
          st.usedPrimary = true;
          if (seg.isLoss && P.getInteraction() >= C.secondSpinInteractionThreshold) {
            st.secondUnlocked = true;
          }
          if (!seg.isLoss && seg.points) {
            P.addPoints(user.id, seg.points, "wheel", { spin: "primary" });
          }
        } else if (isSecondRound) {
          st.usedSecondary = true;
          if (!seg.isLoss && seg.points) {
            P.addPoints(user.id, seg.points, "wheel", { spin: "secondary" });
          } else if (seg.isLoss) {
            P.addPoints(user.id, 3, "wheel_consolation", {});
            SPToast.show(SPI18n.getLang() === "ar" ? "مكافأة صغيرة +٣ نقاط" : "Small bonus +3 pts");
          }
        }
        saveWheelState(st);
        if (out) {
          out.textContent = SPI18n.t("wheel_result") + ": " + labelForSeg(seg);
        }
        updateCopy();
        if (!seg.isLoss && seg.points) {
          SPToast.show("+" + seg.points + " " + SPI18n.t("points_label"));
        } else if (seg.isLoss && !isSecondRound) {
          SPToast.show(SPI18n.t("wheel_try"));
        }
      }, 4100);
    });

    updateCopy();
    window.addEventListener("sp_langchange", function () {
      wheel.style.transform = "rotate(" + wheelRotation + "deg)";
      updateCopy();
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    window.SP_ACTIVE_NAV = "games";
    SPNav.mount("games");
    P.bumpInteraction(2);
    renderQuiz();
    setupWheel();
    window.addEventListener("sp_langchange", function () {
      renderQuiz();
    });
  });
})();
