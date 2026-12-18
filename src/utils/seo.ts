import { useEffect } from 'react';
import { PageRoute } from '../types';
import { trackPageView } from './analytics';

interface SeoMeta {
  title: string;
  description: string;
  path: string;
}

export const PAGE_SEO: Record<PageRoute, SeoMeta> = {
  home: {
    title: 'Ramsha Sindhu — Minimal Luxury Fashion & Curated Looks',
    description:
      'Minimal luxury fashion, beauty rituals, and curated affiliate shopping edits by Ramsha Sindhu at ramshasindhu.com.',
    path: '/',
  },
  shop: {
    title: 'Shop My Looks — Ramsha Sindhu Curated Edit',
    description:
      'Shop curated clothing, shoes, bags, and accessories styled by Ramsha Sindhu with direct retailer links and affiliate transparency.',
    path: '/shop-my-looks',
  },
  fashion: {
    title: 'Fashion & Outfit Inspiration — Ramsha Sindhu',
    description:
      'Seasonal capsule tailoring, neutral wardrobe pairings, and editorial outfit inspiration curated by Ramsha Sindhu.',
    path: '/fashion',
  },
  beauty: {
    title: 'Beauty & Lifestyle — Ramsha Sindhu',
    description:
      'Minimalist skincare rituals, everyday beauty staples, and calm lifestyle recommendations curated by Ramsha Sindhu.',
    path: '/beauty-lifestyle',
  },
  collaborations: {
    title: 'Brand Collaborations & Partnerships — Ramsha Sindhu',
    description:
      'Partner with Ramsha Sindhu on luxury fashion, beauty, and lifestyle editorial campaigns. Submit brand inquiries directly.',
    path: '/collaborations',
  },
  about: {
    title: 'About Me — Ramsha Sindhu',
    description:
      'Meet Ramsha Sindhu, fashion and lifestyle creator behind ramshasindhu.com. Explore her editorial point of view and social channels.',
    path: '/about',
  },
};

function updateMetaTag(selector: string, attribute: 'name' | 'property', key: string, content: string): void {
  let tag = document.querySelector<HTMLMetaElement>(selector);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

export function usePageSeo(route: PageRoute): void {
  useEffect(() => {
    const meta = PAGE_SEO[route];
    document.title = meta.title;
    updateMetaTag('meta[name="description"]', 'name', 'description', meta.description);
    updateMetaTag('meta[property="og:title"]', 'property', 'og:title', meta.title);
    updateMetaTag('meta[property="og:description"]', 'property', 'og:description', meta.description);
    updateMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', meta.title);
    updateMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', meta.description);
    trackPageView(meta.path, meta.title);
  }, [route]);
}
