declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const GA_MEASUREMENT_ID = import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined;
let analyticsInitialized = false;

export function initAnalytics(): void {
  if (analyticsInitialized || !GA_MEASUREMENT_ID || typeof window === 'undefined') {
    return;
  }

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_MEASUREMENT_ID)}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer?.push(args);
  };
  window.gtag('js', new Date());
  window.gtag('config', GA_MEASUREMENT_ID, { send_page_view: false });
  analyticsInitialized = true;
}

export function trackPageView(pagePath: string, pageTitle: string): void {
  if (!GA_MEASUREMENT_ID || typeof window === 'undefined' || !window.gtag) {
    return;
  }
  window.gtag('event', 'page_view', {
    page_path: pagePath,
    page_title: pageTitle,
  });
}

export function trackAffiliateClick(params: {
  productId: string;
  productName: string;
  brand: string;
  category: string;
  retailer: string;
}): void {
  if (!GA_MEASUREMENT_ID || typeof window === 'undefined' || !window.gtag) {
    return;
  }
  window.gtag('event', 'affiliate_click', {
    item_id: params.productId,
    item_name: params.productName,
    item_brand: params.brand,
    item_category: params.category,
    retailer: params.retailer,
  });
}

export function isAnalyticsConfigured(): boolean {
  return Boolean(GA_MEASUREMENT_ID && GA_MEASUREMENT_ID.trim().length > 0);
}
