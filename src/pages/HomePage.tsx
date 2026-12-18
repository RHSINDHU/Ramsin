import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { MediaFrame } from '../components/MediaFrame';
import { ProductCard } from '../components/ProductCard';
import { useCatalog } from '../context/CatalogContext';
import { EDITORIAL_IMAGES } from '../data/initialCatalog';
import { PageRoute, ProductItem } from '../types';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
  onInspectProduct: (product: ProductItem) => void;
}

export function HomePage({ onNavigate, onInspectProduct }: HomePageProps) {
  const { products, editorials, settings } = useCatalog();

  const featuredProducts = products.filter((p) => p.featuredOnHome).slice(0, 4);
  const displayProducts =
    featuredProducts.length > 0 ? featuredProducts : products.slice(0, 4);
  const leadFashionStories = editorials.filter((e) => e.section === 'fashion').slice(0, 2);

  return (
    <div>
      {/* Hero Split Section */}
      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:py-16">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-6 lg:py-6">
            <div>
              <p className="text-xs font-medium tracking-[0.18em] text-[#8D7B6E] uppercase">
                ramshasindhu.com · Editorial &amp; Lifestyle
              </p>
              <h1 className="mt-5 font-serif text-4xl font-normal leading-[1.08] tracking-tight text-[#2C221E] text-balance sm:text-5xl lg:text-[3.5rem]">
                Quiet Luxury, Intentional Style &amp; Curated Daily Rituals
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#5E4B3E]">
                Welcome to the digital atelier of Ramsha Sindhu. Explore timeless tonal tailoring,
                considered wardrobe investments, calm skincare rituals, and shoppable seasonal
                looks curated in ivory, beige, and warm earth tones.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => {
                    onNavigate('shop');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex min-h-[46px] items-center gap-2.5 bg-[#2C221E] px-6 py-3 text-xs font-medium tracking-wider text-white transition-colors hover:bg-[#4A3B32] whitespace-nowrap shrink-0"
                >
                  <span>Shop My Looks</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onNavigate('about');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex min-h-[46px] items-center border border-[#C8B9A6] bg-white px-6 py-3 text-xs font-medium tracking-wider text-[#2C221E] transition-colors hover:border-[#2C221E] whitespace-nowrap shrink-0"
                >
                  Meet Ramsha
                </button>
              </div>
            </div>

            <div className="mt-10 border-t border-[#E5DDD2] pt-6">
              <p className="text-xs tracking-wide text-[#8D7B6E]">Follow Daily Edits</p>
              <div className="mt-3 flex flex-wrap items-center gap-6 text-sm text-[#2C221E]">
                <a
                  href={settings.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 underline decoration-[#C8B9A6] underline-offset-4 transition-colors hover:decoration-[#2C221E]"
                >
                  <span>Instagram @ramshasindhu</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={settings.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 underline decoration-[#C8B9A6] underline-offset-4 transition-colors hover:decoration-[#2C221E]"
                >
                  <span>TikTok @ramshasindhu</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full overflow-hidden border border-[#E5DDD2] bg-[#F3EDE4]">
              <img
                src={EDITORIAL_IMAGES.heroLook}
                alt="Ramsha Sindhu wearing an ivory belted linen trench coat in sunlit limestone courtyard"
                referrerPolicy="no-referrer"
                className="h-full max-h-[640px] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Pillars Strip */}
      <section className="border-y border-[#E5DDD2] bg-[#F3EDE4]">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 py-8 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
          <div>
            <p className="text-xs tracking-wide text-[#8D7B6E]">01 · Wardrobe</p>
            <p className="mt-1 font-serif text-xl text-[#2C221E]">Tailored Neutrals</p>
          </div>
          <div>
            <p className="text-xs tracking-wide text-[#8D7B6E]">02 · Beauty</p>
            <p className="mt-1 font-serif text-xl text-[#2C221E]">Calm Barrier Skincare</p>
          </div>
          <div>
            <p className="text-xs tracking-wide text-[#8D7B6E]">03 · Shopping</p>
            <p className="mt-1 font-serif text-xl text-[#2C221E]">Honest Affiliate Edits</p>
          </div>
          <div>
            <p className="text-xs tracking-wide text-[#8D7B6E]">04 · Partnerships</p>
            <p className="mt-1 font-serif text-xl text-[#2C221E]">Editorial Collaborations</p>
          </div>
        </div>
      </section>

      {/* Featured Fashion Content */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E5DDD2] pb-5">
          <div>
            <p className="text-xs tracking-[0.16em] text-[#8D7B6E] uppercase">Featured Editorial</p>
            <h2 className="mt-1 font-serif text-3xl font-normal text-[#2C221E] sm:text-4xl">
              Fashion Dispatches
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              onNavigate('fashion');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2C221E] underline decoration-[#C8B9A6] underline-offset-4 hover:decoration-[#2C221E]"
          >
            <span>Explore Fashion Edit</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {leadFashionStories.map((story) => (
            <article
              key={story.id}
              className="group flex flex-col border border-[#E5DDD2] bg-white"
            >
              <MediaFrame
                src={story.imageUrl}
                alt={story.title}
                aspectClass="aspect-[4/3]"
              />
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                <div>
                  <p className="text-xs tracking-wide text-[#8D7B6E]">{story.kicker}</p>
                  <h3 className="mt-2 font-serif text-2xl font-medium text-[#2C221E]">
                    {story.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5E4B3E]">{story.summary}</p>
                </div>
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => {
                      onNavigate('fashion');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-medium tracking-wider text-[#2C221E] underline decoration-[#C8B9A6] underline-offset-4 hover:decoration-[#2C221E]"
                  >
                    <span>Read Styling Notes</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Shop My Looks Preview */}
      <section className="border-t border-[#E5DDD2] bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E5DDD2] pb-5">
            <div>
              <p className="text-xs tracking-[0.16em] text-[#8D7B6E] uppercase">Curated Archive</p>
              <h2 className="mt-1 font-serif text-3xl font-normal text-[#2C221E] sm:text-4xl">
                Shop My Looks
              </h2>
            </div>
            <button
              type="button"
              onClick={() => {
                onNavigate('shop');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2C221E] underline decoration-[#C8B9A6] underline-offset-4 hover:decoration-[#2C221E]"
            >
              <span>View Full Wardrobe Edit</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {displayProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onInspectProduct={onInspectProduct}
              />
            ))}
          </div>

          <p className="mt-8 text-xs leading-relaxed text-[#8D7B6E]">
            {settings.affiliateDisclosure}
          </p>
        </div>
      </section>
    </div>
  );
}
