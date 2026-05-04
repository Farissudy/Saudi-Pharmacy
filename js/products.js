/**
 * Mock product catalog for client-side search (replace with API / Firestore later).
 */
(function (global) {
  var PRODUCTS = [
    { id: "p1", nameAr: "فيتامين د٣ ١٠٠٠ وحدة", nameEn: "Vitamin D3 1000 IU", cat: "vitamin" },
    { id: "p2", nameAr: "فيتامين ج ٥٠٠ ملغ", nameEn: "Vitamin C 500mg", cat: "vitamin" },
    { id: "p3", nameAr: "شراب سعال للأطفال", nameEn: "Children cough syrup", cat: "cough" },
    { id: "p4", nameAr: "بخاخ أنف ملحي", nameEn: "Saline nasal spray", cat: "cold" },
    { id: "p5", nameAr: "مضاد حموضة", nameEn: "Antacid chewable", cat: "digest" },
    { id: "p6", nameAr: "مرطب وجه SPF", nameEn: "Face moisturizer SPF", cat: "skincare" },
    { id: "p7", nameAr: "ماسك طبي", nameEn: "Medical face mask (box)", cat: "mask" },
    { id: "p8", nameAr: "جهاز ضغط رقمي", nameEn: "Digital blood pressure monitor", cat: "device" },
    { id: "p9", nameAr: "مكمل أوميغا ٣", nameEn: "Omega-3 supplement", cat: "vitamin" },
    { id: "p10", nameAr: "كريم مرهم للجلد", nameEn: "Derm cream (pharmacist advice)", cat: "skincare" },
  ];

  function searchProducts(query, lang) {
    var q = (query || "").trim().toLowerCase();
    if (!q) return PRODUCTS.slice();
    return PRODUCTS.filter(function (p) {
      var a = (lang === "ar" ? p.nameAr : p.nameEn).toLowerCase();
      var b = (lang === "ar" ? p.nameEn : p.nameAr).toLowerCase();
      return a.indexOf(q) !== -1 || b.indexOf(q) !== -1 || (p.cat && p.cat.indexOf(q) !== -1);
    });
  }

  global.SPProducts = {
    all: function () {
      return PRODUCTS.slice();
    },
    search: searchProducts,
  };
})(typeof window !== "undefined" ? window : this);
