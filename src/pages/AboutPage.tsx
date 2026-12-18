import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useCatalog } from '../context/CatalogContext';
import { EDITORIAL_IMAGES } from '../data/initialCatalog';
import { PageRoute } from '../types';

interface AboutPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const { settings } = useCatalog();

  return (
    <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:py-16">
      <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <div className="h-full overflow-hidden border border-[#E5DDD2] bg-[#F3EDE4]">
            <img
              src={EDITORIAL_IMAGES.aboutPortrait}
              alt="Portrait of Ramsha Sindhu in a soft cream cashmere sweater"
              referrerPolicy="no-referrer"
              className="h-full max-h-[620px] w-full object-cover"
            />
          </div>
        </div>

        <div className="flex flex-col justify-between lg:col-span-7 lg:py-4">
          <div>
            <p className="text-xs tracking-[0.18em] text-[#8D7B6E] uppercase">About Me</p>
            <h1 className="mt-2 font-serif text-4xl font-normal text-[#2C221E] text-balance sm:text-5xl">
              Ramsha Sindhu
            </h1>
            <p className="mt-6 text-base leading-relaxed text-[#5E4B3E]">
              Ramsha Sindhu is a fashion and lifestyle creator curating a minimal luxury aesthetic
              rooted in warm neutrals, thoughtful tailoring, and intentional everyday rituals.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#5E4B3E]">
              Through ramshasindhu.com, she shares wearable capsule wardrobe edits, honest beauty
              and skincare discoveries, and direct shopping guides designed to make building a
              cohesive personal style effortless. Rather than chasing fleeting micro-trends, every
              edit prioritizes fabric quality, timeless proportions, and quiet versatility.
            </p>

            <div className="mt-8 grid gap-6 border-t border-[#E5DDD2] pt-6 sm:grid-cols-2">
              <div>
                <p className="text-xs tracking-wide text-[#8D7B6E]">Style Focus</p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#2C221E]">
                  Tonal ivory &amp; espresso tailoring, tactile knitwear, and architectural leather
                  accessories.
                </p>
              </div>
              <div>
                <p className="text-xs tracking-wide text-[#8D7B6E]">Editorial Ethos</p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#2C221E]">
                  Independent curation with clear affiliate transparency across every recommendation.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 border-t border-[#E5DDD2] pt-6">
            <p className="text-xs tracking-wide text-[#8D7B6E]">Connect</p>
            <div className="mt-3 flex flex-wrap items-center gap-6 text-sm text-[#2C221E]">
              <a
                href={settings.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 underline decoration-[#C8B9A6] underline-offset-4 hover:decoration-[#2C221E]"
              >
                <span>Instagram</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={settings.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 underline decoration-[#C8B9A6] underline-offset-4 hover:decoration-[#2C221E]"
              >
                <span>TikTok</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => {
                  onNavigate('collaborations');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-1.5 font-medium underline decoration-[#C8B9A6] underline-offset-4 hover:decoration-[#2C221E]"
              >
                <span>Brand Partnerships</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
