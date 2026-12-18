import React from 'react';
import { ArrowUpRight, Pencil } from 'lucide-react';
import { ProductItem } from '../types';
import { trackAffiliateClick } from '../utils/analytics';
import { MediaFrame } from './MediaFrame';

interface ProductCardProps {
  product: ProductItem;
  onEditRequest?: (product: ProductItem) => void;
  onInspectProduct?: (product: ProductItem) => void;
}

const CATEGORY_LABELS: Record<ProductItem['category'], string> = {
  clothing: 'Clothing',
  shoes: 'Shoes',
  bags: 'Bags',
  accessories: 'Accessories',
  skincare: 'Skincare',
  beauty: 'Beauty',
  lifestyle: 'Lifestyle',
};

function isValidHttpUrl(value: string): boolean {
  if (!value) return false;
  try {
    const parsed = new URL(value.trim());
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function ProductCard({ product, onEditRequest, onInspectProduct }: ProductCardProps) {
  const hasAffiliateLink = isValidHttpUrl(product.affiliateUrl);
  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: product.currency || 'USD',
    maximumFractionDigits: 0,
  }).format(product.price);

  return (
    <article className="group flex h-full flex-col border border-[#E5DDD2] bg-white transition-transform duration-200 hover:-translate-y-0.5">
      <div className="relative">
        <MediaFrame
          src={product.imageUrl}
          alt={product.name}
          label={product.brand}
          aspectClass="aspect-[4/3]"
        />
        {onEditRequest && (
          <button
            type="button"
            onClick={() => onEditRequest(product)}
            aria-label={`Edit ${product.name}`}
            className="absolute right-3 top-3 inline-flex min-h-[36px] items-center gap-1.5 border border-[#E5DDD2] bg-white/95 px-2.5 py-1 text-xs font-medium text-[#2C221E] transition-colors hover:bg-[#F3EDE4]"
          >
            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Edit</span>
          </button>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-center gap-2 text-xs tracking-wide text-[#8D7B6E]">
            <span>{product.brand}</span>
            <span aria-hidden="true">·</span>
            <span>{CATEGORY_LABELS[product.category]}</span>
          </div>

          <div className="mt-2 flex items-baseline justify-between gap-4">
            <h3 className="font-serif text-xl font-medium leading-snug text-[#2C221E]">
              {product.name}
            </h3>
            <span className="shrink-0 text-sm font-medium tabular-nums text-[#2C221E]">
              {formattedPrice}
            </span>
          </div>

          {product.editorialNote && (
            <p className="mt-2.5 text-sm leading-relaxed text-[#5E4B3E]">
              {product.editorialNote}
            </p>
          )}
        </div>

        <div className="mt-5 border-t border-[#F3EDE4] pt-4">
          {hasAffiliateLink ? (
            <a
              href={product.affiliateUrl}
              target="_blank"
              rel="noopener noreferrer sponsored"
              onClick={() =>
                trackAffiliateClick({
                  productId: product.id,
                  productName: product.name,
                  brand: product.brand,
                  category: product.category,
                  retailer: product.retailer || 'Retailer',
                })
              }
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 bg-[#2C221E] px-4 py-2.5 text-xs font-medium tracking-wider text-white transition-colors hover:bg-[#4A3B32]"
            >
              <span className="whitespace-nowrap">
                Shop at {product.retailer && product.retailer !== 'Retailer Link Pending' ? product.retailer : 'Retailer'}
              </span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          ) : (
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs text-[#8D7B6E]">Affiliate link pending</span>
              {onEditRequest ? (
                <button
                  type="button"
                  onClick={() => onEditRequest(product)}
                  className="inline-flex min-h-[40px] items-center border border-[#2C221E] px-3.5 py-2 text-xs font-medium text-[#2C221E] transition-colors hover:bg-[#F3EDE4] whitespace-nowrap shrink-0"
                >
                  Add Link
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onInspectProduct?.(product)}
                  className="inline-flex min-h-[40px] items-center border border-[#E5DDD2] px-3.5 py-2 text-xs font-medium text-[#5E4B3E] transition-colors hover:border-[#2C221E] hover:text-[#2C221E] whitespace-nowrap shrink-0"
                >
                  Piece Notes
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
