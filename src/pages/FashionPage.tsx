import React from 'react';
import { ArrowRight } from 'lucide-react';
import { MediaFrame } from '../components/MediaFrame';
import { ProductCard } from '../components/ProductCard';
import { useCatalog } from '../context/CatalogContext';
import { PageRoute, ProductCategory, ProductItem } from '../types';

interface FashionPageProps {
  onNavigate: (route: PageRoute) => void;
  onInspectProduct: (product: ProductItem) => void;
}

const FASHION_CATS: ProductCategory[] = ['clothing', 'shoes', 'bags', 'accessories'];

export function FashionPage({ onNavigate, onInspectProduct }: FashionPageProps) {
  const { editorials, products } = useCatalog();
  const fashionStories = editorials.filter((item) => item.section === 'fashion');
  const fashionProducts = products.filter((p) => FASHION_CATS.includes(p.category));

  return (
    <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:py-16">
      <div className="max-w-2xl border-b border-[#E5DDD2] pb-8">
        <p className="text-xs tracking-[0.18em] text-[#8D7B6E] uppercase">Fashion Journal</p>
        <h1 className="mt-2 font-serif text-4xl font-normal text-[#2C221E] text-balance sm:text-5xl">
          Outfit Inspiration &amp; Capsule Tailoring
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#5E4B3E]">
          Considered silhouettes, warm neutral palettes, and repeatable wardrobe formulas designed to
          move calmly from morning studio hours to evening dinners.
        </p>
      </div>

      {/* Editorial Stories */}
      <div className="mt-12 space-y-12">
        {fashionStories.map((story, idx) => {
          const linked = products.filter((p) => story.linkedProductIds.includes(p.id));
          const isReversed = idx % 2 === 1;

          return (
            <article
              key={story.id}
              className="grid items-stretch gap-8 border border-[#E5DDD2] bg-white lg:grid-cols-12"
            >
              <div className={`lg:col-span-5 ${isReversed ? 'lg:order-2' : ''}`}>
                <MediaFrame
                  src={story.imageUrl}
                  alt={story.title}
                  aspectClass="aspect-[3/4] lg:h-full"
                />
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-7">
                <div>
                  <p className="text-xs tracking-wide text-[#8D7B6E]">
                    0{idx + 1} · {story.kicker}
                  </p>
                  <h2 className="mt-2 font-serif text-3xl font-normal text-[#2C221E]">
                    {story.title}
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-[#5E4B3E]">{story.summary}</p>

                  {story.stylingNotes.length > 0 && (
                    <div className="mt-6 border-t border-[#F3EDE4] pt-5">
                      <p className="text-xs font-medium tracking-wider text-[#8D7B6E] uppercase">
                        Styling Notes
                      </p>
                      <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#5E4B3E]">
                        {story.stylingNotes.map((note, noteIdx) => (
                          <li key={noteIdx} className="flex items-start gap-2.5">
                            <span className="mt-1 text-xs text-[#8D7B6E]">—</span>
                            <span>{note}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {linked.length > 0 && (
                  <div className="mt-8 border-t border-[#E5DDD2] pt-5">
                    <p className="text-xs font-medium text-[#8D7B6E]">Key Pieces Mentioned</p>
                    <div className="mt-3 flex flex-wrap gap-3">
                      {linked.map((piece) =>
                        piece.affiliateUrl ? (
                          <a
                            key={piece.id}
                            href={piece.affiliateUrl}
                            target="_blank"
                            rel="noopener noreferrer sponsored"
                            className="inline-flex min-h-[38px] items-center border border-[#2C221E] px-3.5 py-1.5 text-xs font-medium text-[#2C221E] hover:bg-[#F3EDE4]"
                          >
                            {piece.name}
                          </a>
                        ) : (
                          <button
                            key={piece.id}
                            type="button"
                            onClick={() => onInspectProduct(piece)}
                            className="inline-flex min-h-[38px] items-center border border-[#E5DDD2] px-3.5 py-1.5 text-xs font-medium text-[#5E4B3E] hover:border-[#2C221E] hover:text-[#2C221E]"
                          >
                            {piece.name}
                          </button>
                        )
                      )}
                    </div>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* Fashion Shopping Recommendations */}
      <section className="mt-16 border-t border-[#E5DDD2] pt-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs tracking-[0.16em] text-[#8D7B6E] uppercase">
              Wardrobe Recommendations
            </p>
            <h2 className="mt-1 font-serif text-3xl font-normal text-[#2C221E]">
              Selected Fashion Pieces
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
            <span>Filter Full Catalog</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {fashionProducts.slice(0, 6).map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onInspectProduct={onInspectProduct}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
