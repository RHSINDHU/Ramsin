import React, { useMemo, useState } from 'react';
import { MediaFrame } from '../components/MediaFrame';
import { ProductCard } from '../components/ProductCard';
import { useCatalog } from '../context/CatalogContext';
import { EDITORIAL_IMAGES } from '../data/initialCatalog';
import { ProductCategory, ProductItem } from '../types';

interface BeautyLifestylePageProps {
  onOpenStudio: (productToEdit?: ProductItem) => void;
  onInspectProduct: (product: ProductItem) => void;
}

type BeautyFilter = 'all' | 'skincare' | 'beauty' | 'lifestyle';
const BEAUTY_CATEGORIES: ProductCategory[] = ['skincare', 'beauty', 'lifestyle'];

export function BeautyLifestylePage({
  onOpenStudio,
  onInspectProduct,
}: BeautyLifestylePageProps) {
  const { products, editorials, settings } = useCatalog();
  const [filter, setFilter] = useState<BeautyFilter>('all');

  const beautyStories = editorials.filter((item) => item.section === 'beauty');

  const filteredItems = useMemo(() => {
    return products.filter((item) => {
      if (!BEAUTY_CATEGORIES.includes(item.category)) return false;
      if (filter !== 'all' && item.category !== filter) return false;
      return true;
    });
  }, [products, filter]);

  return (
    <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:py-16">
      {/* Editorial Hero Split */}
      <section className="grid items-stretch gap-10 border-b border-[#E5DDD2] pb-12 lg:grid-cols-12">
        <div className="flex flex-col justify-between lg:col-span-6">
          <div>
            <p className="text-xs tracking-[0.18em] text-[#8D7B6E] uppercase">
              Beauty &amp; Lifestyle
            </p>
            <h1 className="mt-2 font-serif text-4xl font-normal text-[#2C221E] text-balance sm:text-5xl">
              Calm Skincare Rituals &amp; Everyday Objects
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#5E4B3E]">
              A pared-back edit of barrier-supporting skincare, understated neutral cosmetics, and
              tactile home essentials designed for slower daily mornings.
            </p>
          </div>

          {beautyStories[0] && (
            <div className="mt-8 border border-[#E5DDD2] bg-white p-6">
              <p className="text-xs tracking-wide text-[#8D7B6E]">{beautyStories[0].kicker}</p>
              <h2 className="mt-1.5 font-serif text-2xl font-medium text-[#2C221E]">
                {beautyStories[0].title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#5E4B3E]">
                {beautyStories[0].summary}
              </p>
              <ul className="mt-4 space-y-2 text-sm text-[#5E4B3E]">
                {beautyStories[0].stylingNotes.map((note, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-[#8D7B6E]">—</span>
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="lg:col-span-6">
          <MediaFrame
            src={EDITORIAL_IMAGES.beautyEdit}
            alt="Minimalist amber and frosted glass skincare serums on travertine stone"
            aspectClass="aspect-[4/3] lg:h-full"
          />
        </div>
      </section>

      {/* Filter Bar & Studio Button */}
      <section className="mt-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter beauty and lifestyle categories"
            className="flex flex-wrap items-center gap-1.5 bg-[#F3EDE4] p-1"
          >
            {(
              [
                ['all', 'All Rituals'],
                ['skincare', 'Skincare'],
                ['beauty', 'Beauty'],
                ['lifestyle', 'Lifestyle'],
              ] as [BeautyFilter, string][]
            ).map(([id, label]) => {
              const active = filter === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(id)}
                  className={`min-h-[38px] px-4 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-white text-[#2C221E] shadow-2xs'
                      : 'text-[#5E4B3E] hover:text-[#2C221E]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => onOpenStudio()}
            className="inline-flex min-h-[40px] items-center border border-[#2C221E] bg-white px-4 py-2 text-xs font-medium text-[#2C221E] transition-colors hover:bg-[#F3EDE4] whitespace-nowrap shrink-0"
          >
            Manage Beauty &amp; Lifestyle Edit
          </button>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onInspectProduct={onInspectProduct}
            />
          ))}
        </div>

        <p className="mt-10 text-xs leading-relaxed text-[#8D7B6E]">
          {settings.affiliateDisclosure}
        </p>
      </section>
    </div>
  );
}
