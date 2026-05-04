/**
 * Saudi Pharmacy — global configuration.
 * Update social URLs and WhatsApp number for production.
 */
(function (global) {
  global.SP_CONFIG = {
    brandName: "Saudi Pharmacy",
    maxDiscountPercent: 10,
    /** Points required per 1% discount (linear up to max). */
    pointsPerDiscountPercent: 80,
    /** Default mock products count cap for search. */
    wheelSegments: [
      { labelKey: "wheel_5", points: 5, weight: 3 },
      { labelKey: "wheel_10", points: 10, weight: 2 },
      { labelKey: "wheel_20", points: 20, weight: 1 },
      { labelKey: "wheel_try", points: 0, weight: 2, isLoss: true },
    ],
    /** Minimum interaction score to unlock second spin after a loss. */
    secondSpinInteractionThreshold: 4,
    /** Admin mock login (change in production / move to env with backend). */
    adminUsername: "admin",
    adminPassword: "saudi123",
    whatsappE164: "201027035282",
    workingHours: {
      ar: "يوميًا ٩ صباحًا – ١١ مساءً",
      en: "Daily 9:00 AM – 11:00 PM",
    },
    social: {
      facebook: "https://www.facebook.com/",
      instagram: "https://www.instagram.com/",
      tiktok: "https://www.tiktok.com/",
      linkedin: "https://www.linkedin.com/",
    },
  };
})(typeof window !== "undefined" ? window : this);
