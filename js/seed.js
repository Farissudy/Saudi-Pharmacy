/**
 * One-time seed: demo offers + sample competition metadata (stored locally).
 */
(function (global) {
  var K = global.SPStorage.KEYS;
  var P = global.SPDataService.provider;

  function run() {
    if (global.SPStorage.readJson(K.SEED_DONE, false)) return;

    var offers = global.SPStorage.readJson(K.OFFERS, []);
    if (offers.length === 0) {
      var now = P.nowIso();
      offers = [
        {
          id: P.uid(),
          titleAr: "خصم ١٥٪ على فيتامينات الشمس",
          titleEn: "15% off summer vitamins",
          descAr: "على مجموعة مختارة من فيتامينات D وC.",
          descEn: "Selected vitamin D & C range.",
          active: true,
          createdAt: now,
        },
        {
          id: P.uid(),
          titleAr: "اشترِ اثنين واحصل على خصم على العناية",
          titleEn: "Skincare bundle deal",
          descAr: "وفر على غسول + مرطب معًا.",
          descEn: "Save when you buy cleanser + moisturizer together.",
          active: true,
          createdAt: now,
        },
      ];
      global.SPStorage.writeJson(K.OFFERS, offers);
    }

    var comps = global.SPStorage.readJson(K.COMPETITIONS, []);
    if (comps.length === 0) {
      comps = [
        {
          id: P.uid(),
          titleAr: "تحدي المعرفة الطبية",
          titleEn: "Medical knowledge challenge",
          type: "quiz",
          createdAt: P.nowIso(),
        },
        {
          id: P.uid(),
          titleAr: "عجلة المكافآت اليومية",
          titleEn: "Daily reward wheel",
          type: "wheel",
          createdAt: P.nowIso(),
        },
      ];
      global.SPStorage.writeJson(K.COMPETITIONS, comps);
    }

    global.SPStorage.writeJson(K.SEED_DONE, true);
  }

  global.SPSeed = { run: run };
})(typeof window !== "undefined" ? window : this);
