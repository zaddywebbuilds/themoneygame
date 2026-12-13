import { siteConfig } from './data/siteConfig';

/** Loads tracking only when an id is set in siteConfig. Nothing loads by default. */
export function injectAnalytics() {
  const add = (src: string) => {
    const s = document.createElement('script');
    s.async = true;
    s.src = src;
    document.head.appendChild(s);
  };
  if (siteConfig.googleAnalyticsId) {
    add(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(siteConfig.googleAnalyticsId)}`);
    const w = window as unknown as { dataLayer: unknown[]; gtag: (...a: unknown[]) => void };
    w.dataLayer = w.dataLayer || [];
    w.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      w.dataLayer.push(arguments);
    };
    w.gtag('js', new Date());
    w.gtag('config', siteConfig.googleAnalyticsId);
  }
  if (siteConfig.metaPixelId) {
    const w = window as unknown as { fbq?: ((...a: unknown[]) => void) & { queue?: unknown[]; callMethod?: unknown } };
    if (!w.fbq) {
      const q: unknown[] = [];
      const fbq = ((...a: unknown[]) => {
        q.push(a);
      }) as ((...a: unknown[]) => void) & { queue?: unknown[] };
      fbq.queue = q;
      w.fbq = fbq;
      add('https://connect.facebook.net/en_US/fbevents.js');
    }
    w.fbq!('init', siteConfig.metaPixelId);
    w.fbq!('track', 'PageView');
  }
}
