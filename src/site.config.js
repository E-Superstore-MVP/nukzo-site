/**
 * Everything on the page that depends on real-world details lives here, so the copy can be
 * updated without touching layout code.
 *
 * Replace the placeholder email/phone and confirm the Play Store URLs before publishing.
 */

export const site = {
  name: "Nukzo",
  tagline: "Local shops, ready when you are.",

  contact: {
    email: "support@nukzo.app",
    phone: "+91 90000 00000",
    phoneHref: "+919000000000",
    hours: "Monday to Saturday, 10:00 – 19:00 IST",
    replyTime: "We reply within one working day.",
  },

  /**
   * Android is the shipping platform. These are the canonical Play Store listing URLs for the
   * two apps; they start working as soon as each listing is published.
   */
  playStore: {
    customer: "https://play.google.com/store/apps/details?id=com.nukzo.customer",
    seller: "https://play.google.com/store/apps/details?id=com.nukzo.seller",
  },

  /** iOS is built from the same shared codebase and is in review preparation. */
  appStore: {
    status: "in-progress",
    badgeMessage: "App Store — coming soon",
  },
};
