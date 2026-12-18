import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { ProductItem } from '../types';
import { MediaFrame } from './MediaFrame';

interface ProductDetailModalProps {
  product: ProductItem | null;
  onClose: () => void;
  onOpenEditor: (product: ProductItem) => void;
}

export function ProductDetailModal({ product, onClose, onOpenEditor }: ProductDetailModalProps) {
  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: product.currency || 'USD',
    maximumFractionDigits: 0,
  }).format(product.price);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2C221E]/50 p-4 backdrop-blur-xs"
    >
      <div className="relative grid w-full max-w-2xl overflow-hidden border border-[#E5DDD2] bg-[#FAF8F5] shadow-xl sm:grid-cols-2">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close piece details"
          className="absolute right-3 top-3 z-10 inline-flex min-h-[40px] min-w-[40px] items-center justify-center bg-white/90 text-[#2C221E] hover:bg-white"
        >
          <X className="h-4 w-4" />
        </button>

        <MediaFrame
          src={product.imageUrl}
          alt={product.name}
          label={product.brand}
          aspectClass="aspect-[4/3] sm:aspect-auto sm:h-full"
        />

        <div className="flex flex-col justify-between p-6 sm:p-8">
          <div>
            <p className="text-xs tracking-wide text-[#8D7B6E]">
              {product.brand} · {product.category}
            </p>
            <h3 className="mt-2 font-serif text-2xl font-medium text-[#2C221E]">{product.name}</h3>
            <p className="mt-2 text-base font-medium tabular-nums text-[#2C221E]">
              {formattedPrice}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#5E4B3E]">
              {product.editorialNote || 'Curated wardrobe piece selected by Ramsha Sindhu.'}
            </p>
          </div>

          <div className="mt-6 border-t border-[#E5DDD2] pt-4">
            <p className="text-xs text-[#8D7B6E]">
              This piece does not have an active affiliate link assigned yet.
            </p>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenEditor(product);
              }}
              className="mt-3 min-h-[42px] w-full border border-[#2C221E] px-4 py-2 text-xs font-medium text-[#2C221E] transition-colors hover:bg-[#F3EDE4]"
            >
              Add Affiliate Link in Catalog Studio
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
