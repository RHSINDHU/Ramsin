import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useCatalog } from '../context/CatalogContext';
import { PageRoute } from '../types';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
  onOpenStudio: () => void;
}

export function Footer({ onNavigate, onOpenStudio }: FooterProps) {
  const { settings } = useCatalog();

  const navigateAndScroll = (route: PageRoute) => {
    onNavigate(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#E5DDD2] bg-[#F3EDE4]">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-serif text-2xl font-medium text-[#2C221E]">Ramsha Sindhu</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#5E4B3E]">
              Minimal luxury fashion, beauty rituals, and curated everyday elegance. Independently
              edited at ramshasindhu.com.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-5 text-sm text-[#2C221E]">
              <a
                href={settings.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 underline decoration-[#C8B9A6] underline-offset-4 transition-colors hover:decoration-[#2C221E]"
              >
                <span>Instagram</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={settings.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 underline decoration-[#C8B9A6] underline-offset-4 transition-colors hover:decoration-[#2C221E]"
              >
                <span>TikTok</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-medium tracking-wider text-[#8D7B6E]">Explore</p>
            <ul className="mt-3 space-y-2 text-sm text-[#5E4B3E]">
              {(
                [
                  ['home', 'Home'],
                  ['shop', 'Shop My Looks'],
                  ['fashion', 'Fashion'],
                  ['beauty', 'Beauty & Lifestyle'],
                  ['collaborations', 'Collaborations'],
                  ['about', 'About Me'],
                ] as [PageRoute, string][]
              ).map(([route, label]) => (
                <li key={route}>
                  <button
                    type="button"
                    onClick={() => navigateAndScroll(route)}
                    className="transition-colors hover:text-[#2C221E]"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-medium tracking-wider text-[#8D7B6E]">
              Affiliate Disclosure &amp; Catalog
            </p>
            <p className="mt-3 text-xs leading-relaxed text-[#5E4B3E]">
              {settings.affiliateDisclosure}
            </p>
            <div className="mt-5">
              <button
                type="button"
                onClick={onOpenStudio}
                className="inline-flex min-h-[40px] items-center border border-[#2C221E] bg-white px-4 py-2 text-xs font-medium text-[#2C221E] transition-colors hover:bg-[#FAF8F5]"
              >
                Open Catalog Studio
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#E5DDD2] pt-6 text-xs text-[#8D7B6E] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Ramsha Sindhu. All rights reserved.</p>
          <p>ramshasindhu.com</p>
        </div>
      </div>
    </footer>
  );
}
