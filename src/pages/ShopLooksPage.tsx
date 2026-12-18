import React, { useMemo, useState } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import { MediaFrame } from '../components/MediaFrame';
import { ProductCard } from '../components/ProductCard';
import { useCatalog } from '../context/CatalogContext';
import { ProductCategory, ProductItem } from '../types';

interface ShopLooksPageProps {
  onOpenStudio: (productToEdit?: ProductItem) => void;
  onInspectProduct: (product: ProductItem) => void;
}

type ShopCategoryFilter = 'all' | 'clothing' | 'shoes' | 'bags' | 'accessories';

const SHOP_CATEGORIES: { id: ShopCategoryFilter; label: string }[] = [
  { id: 'all', label: 'All Pieces' },
  { id: 'clothing', label: 'Clothing' },
  { id: 'shoes', label: 'Shoes' },
  { id: 'bags', label: 'Bags' },
  { id: 'accessories', label: 'Accessories' },
];

const FASHION_PRODUCT_CATEGORIES: ProductCategory[] = [
  'clothing',
  'shoes',
  'bags',
  'accessories',
];

export function ShopLooksPage({ onOpenStudio, onInspectProduct }: ShopLooksPageProps) {
  const { products, looks, settings } = useCatalog();
  const [selectedCategory, setSelectedCategory] = useState<ShopCategoryFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [manageMode, setManageMode] = useState(false);

  const filteredProducts = useMemo(() => {
    return products.filter((item) => {
      if (!FASHION_PRODUCT_CATEGORIES.includes(item.category)) return false;
      if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          item.name.toLowerCase().includes(q) ||
          item.brand.toLowerCase().includes(q) ||
          item.editorialNote.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [products, selectedCategory, searchQuery]);

  return (
    <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:py-16">
      {/* Page Header */}
      <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#E5DDD2] pb-8">
        <div className="max-w-2xl">
          <p className="text-xs tracking-[0.18em] text-[#8D7B6E] uppercase">
            Curated Affiliate Archive
          </p>
          <h1 className="mt-2 font-serif text-4xl font-normal text-[#2C221E] text-balance sm:text-5xl">
            Shop My Looks
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#5E4B3E]">
            Browse individual wardrobe pieces across clothing, shoes, bags, and accessories—or shop
            full editorial outfits styled for effortless daily elegance.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setManageMode((prev) => !prev)}
            className={`inline-flex min-h-[42px] items-center gap-2 border px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              manageMode
                ? 'border-[#2C221E] bg-[#2C221E] text-white'
                : 'border-[#C8B9A6] bg-white text-[#2C221E] hover:border-[#2C221E]'
            }`}
          >
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{manageMode ? 'Editing Active' : 'Quick-Edit Cards'}</span>
          </button>
          <button
            type="button"
            onClick={() => onOpenStudio()}
            className="inline-flex min-h-[42px] items-center bg-[#2C221E] px-5 py-2 text-xs font-medium tracking-wider text-white transition-colors hover:bg-[#4A3B32] whitespace-nowrap shrink-0"
          >
            Add / Update Products
          </button>
        </div>
      </div>

      {/* Category Filter & Search Toolbar */}
      <div className="mt-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div
          role="tablist"
          aria-label="Filter wardrobe categories"
          className="flex flex-wrap items-center gap-1.5 bg-[#F3EDE4] p-1"
        >
          {SHOP_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat.id)}
                className={`min-h-[38px] px-4 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-white text-[#2C221E] shadow-2xs'
                    : 'text-[#5E4B3E] hover:text-[#2C221E]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <div className="w-full sm:w-64">
          <label htmlFor="shop-search" className="sr-only">
            Search pieces or brands
          </label>
          <input
            id="shop-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search pieces or brands..."
            className="min-h-[42px] w-full border border-[#E5DDD2] bg-white px-3.5 py-2 text-sm text-[#2C221E] placeholder:text-[#8D7B6E]"
          />
        </div>
      </div>

      {/* Product Grid */}
      <section aria-label="Product catalog" className="mt-8">
        {filteredProducts.length === 0 ? (
          <div className="border border-[#E5DDD2] bg-white p-10 text-center">
            <p className="font-serif text-2xl text-[#2C221E]">No matching pieces found</p>
            <p className="mt-2 text-sm text-[#5E4B3E]">
              Try selecting a different category or add a new item in the Catalog Studio.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onEditRequest={manageMode ? (p) => onOpenStudio(p) : undefined}
                onInspectProduct={onInspectProduct}
              />
            ))}
          </div>
        )}
      </section>

      {/* Curated Outfit Lookbooks */}
      {looks.length > 0 && (
        <section className="mt-16 border-t border-[#E5DDD2] pt-14">
          <p className="text-xs tracking-[0.16em] text-[#8D7B6E] uppercase">Styled Together</p>
          <h2 className="mt-1 font-serif text-3xl font-normal text-[#2C221E]">
            Complete Outfit Lookbooks
          </h2>

          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            {looks.map((look) => {
              const linkedPieces = products.filter((p) => look.productIds.includes(p.id));
              return (
                <article
                  key={look.id}
                  className="grid overflow-hidden border border-[#E5DDD2] bg-white sm:grid-cols-12"
                >
                  <div className="sm:col-span-5">
                    <MediaFrame
                      src={look.imageUrl}
                      alt={look.title}
                      aspectClass="aspect-[3/4] sm:h-full"
                    />
                  </div>
                  <div className="flex flex-col justify-between p-6 sm:col-span-7">
                    <div>
                      <p className="text-xs tracking-wide text-[#8D7B6E]">{look.season}</p>
                      <h3 className="mt-1.5 font-serif text-2xl font-medium text-[#2C221E]">
                        {look.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#5E4B3E]">
                        {look.description}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-[#F3EDE4] pt-4">
                      <p className="text-xs font-medium text-[#8D7B6E]">Featured in This Look</p>
                      <ul className="mt-2.5 space-y-2">
                        {linkedPieces.length === 0 ? (
                          <li className="text-xs text-[#8D7B6E]">No pieces linked yet.</li>
                        ) : (
                          linkedPieces.map((piece) => (
                            <li
                              key={piece.id}
                              className="flex items-center justify-between gap-3 text-sm"
                            >
                              <span className="truncate text-[#2C221E]">{piece.name}</span>
                              {piece.affiliateUrl ? (
                                <a
                                  href={piece.affiliateUrl}
                                  target="_blank"
                                  rel="noopener noreferrer sponsored"
                                  className="shrink-0 text-xs font-medium text-[#5E4B3E] underline"
                                >
                                  Shop
                                </a>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => onInspectProduct(piece)}
                                  className="shrink-0 text-xs text-[#8D7B6E] underline"
                                >
                                  Details
                                </button>
                              )}
                            </li>
                          ))
                        )}
                      </ul>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* Affiliate Disclosure */}
      <aside className="mt-14 border border-[#E5DDD2] bg-[#F3EDE4] p-6">
        <p className="text-xs font-medium tracking-wider text-[#2C221E] uppercase">
          Affiliate Disclosure
        </p>
        <p className="mt-2 text-xs leading-relaxed text-[#5E4B3E]">
          {settings.affiliateDisclosure}
        </p>
      </aside>
    </div>
  );
}
