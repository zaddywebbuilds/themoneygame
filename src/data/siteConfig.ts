import { asset } from './asset';

/**
 * Central configuration. Change values here and every section of the page follows.
 *
 * paymentUrl: paste the payment or registration link (for example a Paystack page).
 *   While it is empty, every registration button opens an offer summary that explains
 *   registration is not open yet. No payment is ever simulated.
 */
export const siteConfig = {
  productName: 'THE MONEY GAME',
  author: 'Dan Arubasa',
  slogan: 'LEARN. LEAD. EARN.',
  subtitle:
    "The 30 Things Your Parents Were Supposed to Have Taught You About Money, But Perhaps They Didn't.",
  registrationPrice: 10000,
  resourceValue: 200000,
  futureCompletePrice: 150000,
  futureChapterPrice: 5000,
  bonusBookValue: 5000,
  affiliateCommissionRate: 0.5,
  paymentUrl: '',
  whatsappNumber: '',
  supportEmail: '',

  /**
   * Product animation, shown in the hero (portrait, 448 × 640). Replace the file at this path to update it.
   * The poster is the animation's last frame, also used when motion is reduced.
   */
  commercialVideoUrl: asset('/assets/videos/money-game-commercial.mp4'),
  commercialVideoPoster: asset('/assets/videos/money-game-commercial-poster.webp'),
  commercialVideoWidth: 448,
  commercialVideoHeight: 640,
  commercialVideoHasAudio: true,
  /** Optional separate 16:9 film for the "Architecture of Wealth" section. Empty shows the still composition. */
  revealVideoUrl: '',

  /** Fill in once confirmed. Left empty on purpose: nothing is invented. */
  canonicalUrl: '',
  metaPixelId: '',
  googleAnalyticsId: '',

  /** Footer policy links. Each one appears only once a link is supplied. */
  policies: {
    privacy: '',
    terms: '',
    refund: '',
    affiliateTerms: '',
  },
};

export const naira = (value: number) =>
  '₦' + new Intl.NumberFormat('en-NG', { maximumFractionDigits: 0 }).format(value);
