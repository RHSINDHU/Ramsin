import React, { useEffect, useRef, useState } from 'react';
import { Download, Plus, RotateCcw, Trash2, Upload, X } from 'lucide-react';
import { useCatalog } from '../context/CatalogContext';
import { EDITORIAL_IMAGES } from '../data/initialCatalog';
import { CuratedLook, ProductCategory, ProductItem } from '../types';
import { MediaFrame } from './MediaFrame';

interface CatalogStudioModalProps {
  isOpen: boolean;
  initialProductToEdit?: ProductItem | null;
  onClose: () => void;
}

type StudioTab = 'products' | 'looks' | 'inquiries' | 'settings';

const IMAGE_PRESETS: { label: string; value: string }[] = [
  { label: 'Ivory Linen Coat Editorial', value: EDITORIAL_IMAGES.heroLook },
  { label: 'Oatmeal Cashmere Look', value: EDITORIAL_IMAGES.tailoredLinen },
  { label: 'Espresso Leather Bag', value: EDITORIAL_IMAGES.structuredBag },
  { label: 'Champagne Satin Heels', value: EDITORIAL_IMAGES.silkHeels },
  { label: 'Amber Skincare Still Life', value: EDITORIAL_IMAGES.beautyEdit },
  { label: 'Motif: Tailoring', value: 'motif:tailoring' },
  { label: 'Motif: Jewelry', value: 'motif:jewelry' },
  { label: 'Motif: Beauty', value: 'motif:beauty' },
  { label: 'Motif: Lifestyle', value: 'motif:lifestyle' },
];

const EMPTY_PRODUCT_FORM: Omit<ProductItem, 'id' | 'updatedAt'> = {
  name: '',
  brand: '',
  category: 'clothing',
  price: 0,
  currency: 'USD',
  retailer: '',
  affiliateUrl: '',
  imageUrl: EDITORIAL_IMAGES.heroLook,
  editorialNote: '',
  featuredOnHome: false,
};

export function CatalogStudioModal({
  isOpen,
  initialProductToEdit,
  onClose,
}: CatalogStudioModalProps) {
  const {
    products,
    looks,
    inquiries,
    settings,
    addProduct,
    updateProduct,
    deleteProduct,
    addLook,
    deleteLook,
    updateSettings,
    exportCatalogJson,
    importCatalogJson,
    resetCatalog,
  } = useCatalog();

  const [activeTab, setActiveTab] = useState<StudioTab>('products');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formState, setFormState] = useState<Omit<ProductItem, 'id' | 'updatedAt'>>(EMPTY_PRODUCT_FORM);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const [lookForm, setLookForm] = useState<Omit<CuratedLook, 'id'>>({
    title: '',
    season: '',
    description: '',
    imageUrl: EDITORIAL_IMAGES.heroLook,
    productIds: [],
  });

  const [settingsForm, setSettingsForm] = useState(settings);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setSettingsForm(settings);
    if (initialProductToEdit) {
      setActiveTab('products');
      setEditingId(initialProductToEdit.id);
      setFormState({
        name: initialProductToEdit.name,
        brand: initialProductToEdit.brand,
        category: initialProductToEdit.category,
        price: initialProductToEdit.price,
        currency: initialProductToEdit.currency,
        retailer: initialProductToEdit.retailer,
        affiliateUrl: initialProductToEdit.affiliateUrl,
        imageUrl: initialProductToEdit.imageUrl,
        editorialNote: initialProductToEdit.editorialNote,
        featuredOnHome: initialProductToEdit.featuredOnHome,
      });
    } else {
      setEditingId(null);
      setFormState(EMPTY_PRODUCT_FORM);
    }
    setStatusMessage(null);
  }, [isOpen, initialProductToEdit, settings]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.brand.trim()) {
      setStatusMessage('Please provide both a product name and brand.');
      return;
    }

    const cleaned: Omit<ProductItem, 'id' | 'updatedAt'> = {
      ...formState,
      name: formState.name.trim(),
      brand: formState.brand.trim(),
      retailer: formState.retailer.trim() || 'Retailer',
      affiliateUrl: formState.affiliateUrl.trim(),
      editorialNote: formState.editorialNote.trim(),
      price: Number.isFinite(Number(formState.price)) ? Number(formState.price) : 0,
    };

    if (editingId) {
      updateProduct(editingId, cleaned);
      setStatusMessage(`Updated "${cleaned.name}".`);
    } else {
      addProduct(cleaned);
      setStatusMessage(`Added "${cleaned.name}" to your catalog.`);
    }
    setEditingId(null);
    setFormState(EMPTY_PRODUCT_FORM);
  };

  const handleEditSelect = (product: ProductItem) => {
    setEditingId(product.id);
    setFormState({
      name: product.name,
      brand: product.brand,
      category: product.category,
      price: product.price,
      currency: product.currency,
      retailer: product.retailer,
      affiliateUrl: product.affiliateUrl,
      imageUrl: product.imageUrl,
      editorialNote: product.editorialNote,
      featuredOnHome: product.featuredOnHome,
    });
    setStatusMessage(null);
  };

  const handleImageFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setFormState((prev) => ({ ...prev, imageUrl: reader.result as string }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleCreateLook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!lookForm.title.trim()) {
      setStatusMessage('Please enter a look title.');
      return;
    }
    addLook({
      ...lookForm,
      title: lookForm.title.trim(),
      season: lookForm.season.trim() || 'Editorial Look',
      description: lookForm.description.trim(),
    });
    setLookForm({
      title: '',
      season: '',
      description: '',
      imageUrl: EDITORIAL_IMAGES.heroLook,
      productIds: [],
    });
    setStatusMessage('Added new look to Shop My Looks.');
  };

  const handleDownloadJson = () => {
    const blob = new Blob([exportCatalogJson()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ramsha-sindhu-catalog.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        const res = importCatalogJson(reader.result);
        setStatusMessage(res.ok ? 'Catalog imported successfully.' : res.error || 'Import failed.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings(settingsForm);
    setStatusMessage('Site links and affiliate disclosure updated.');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Catalog Studio"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2C221E]/50 p-4 backdrop-blur-xs"
    >
      <div className="flex max-h-[90vh] w-full max-w-5xl flex-col border border-[#E5DDD2] bg-[#FAF8F5] shadow-xl">
        {/* Modal Header */}
        <div className="flex items-center justify-between gap-4 border-b border-[#E5DDD2] bg-white px-6 py-4">
          <div>
            <h2 className="font-serif text-2xl font-medium text-[#2C221E]">Catalog Studio</h2>
            <p className="text-xs text-[#8D7B6E]">
              Add products, update affiliate URLs, curate looks, and export backups without editing code.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Catalog Studio"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center text-[#5E4B3E] hover:text-[#2C221E]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Studio Tabs + Backup Actions */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5DDD2] bg-[#F3EDE4] px-6 py-3">
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                ['products', `Products (${products.length})`],
                ['looks', `Curated Looks (${looks.length})`],
                ['inquiries', `Inquiries (${inquiries.length})`],
                ['settings', 'Links & Backup'],
              ] as [StudioTab, string][]
            ).map(([tab, label]) => (
              <button
                key={tab}
                type="button"
                onClick={() => {
                  setActiveTab(tab);
                  setStatusMessage(null);
                }}
                className={`min-h-[38px] px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  activeTab === tab
                    ? 'bg-[#2C221E] text-white'
                    : 'bg-white text-[#5E4B3E] hover:text-[#2C221E]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleDownloadJson}
              className="inline-flex min-h-[38px] items-center gap-1.5 border border-[#C8B9A6] bg-white px-3 py-1.5 text-xs font-medium text-[#2C221E] hover:bg-[#FAF8F5] whitespace-nowrap shrink-0"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Export JSON</span>
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex min-h-[38px] items-center gap-1.5 border border-[#C8B9A6] bg-white px-3 py-1.5 text-xs font-medium text-[#2C221E] hover:bg-[#FAF8F5] whitespace-nowrap shrink-0"
            >
              <Upload className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Import JSON</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json"
              onChange={handleImportJson}
              className="hidden"
            />
          </div>
        </div>

        {/* Status Banner */}
        {statusMessage && (
          <div className="border-b border-[#E5DDD2] bg-white px-6 py-2.5 text-xs font-medium text-[#2C221E]">
            {statusMessage}
          </div>
        )}

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === 'products' && (
            <div className="grid gap-8 lg:grid-cols-12">
              {/* Form Column */}
              <form
                onSubmit={handleSaveProduct}
                className="space-y-4 border border-[#E5DDD2] bg-white p-5 lg:col-span-5"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-xl font-medium text-[#2C221E]">
                    {editingId ? 'Update Product' : 'Add Affiliate Product'}
                  </h3>
                  {editingId && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingId(null);
                        setFormState(EMPTY_PRODUCT_FORM);
                      }}
                      className="text-xs text-[#8D7B6E] underline"
                    >
                      Cancel Edit
                    </button>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#5E4B3E]">Product Name *</label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState((p) => ({ ...p, name: e.target.value }))}
                    placeholder="e.g. Tailored Wool Trench"
                    className="mt-1 w-full border border-[#E5DDD2] bg-[#FAF8F5] px-3 py-2 text-sm text-[#2C221E]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-[#5E4B3E]">Brand *</label>
                    <input
                      type="text"
                      required
                      value={formState.brand}
                      onChange={(e) => setFormState((p) => ({ ...p, brand: e.target.value }))}
                      placeholder="e.g. Toteme"
                      className="mt-1 w-full border border-[#E5DDD2] bg-[#FAF8F5] px-3 py-2 text-sm text-[#2C221E]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#5E4B3E]">Category</label>
                    <select
                      value={formState.category}
                      onChange={(e) =>
                        setFormState((p) => ({ ...p, category: e.target.value as ProductCategory }))
                      }
                      className="mt-1 w-full border border-[#E5DDD2] bg-[#FAF8F5] px-3 py-2 text-sm text-[#2C221E]"
                    >
                      <option value="clothing">Clothing</option>
                      <option value="shoes">Shoes</option>
                      <option value="bags">Bags</option>
                      <option value="accessories">Accessories</option>
                      <option value="skincare">Skincare</option>
                      <option value="beauty">Beauty</option>
                      <option value="lifestyle">Lifestyle</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className="col-span-2">
                    <label className="block text-xs font-medium text-[#5E4B3E]">Price</label>
                    <input
                      type="number"
                      min="0"
                      step="1"
                      value={formState.price}
                      onChange={(e) =>
                        setFormState((p) => ({ ...p, price: Number(e.target.value) }))
                      }
                      className="mt-1 w-full border border-[#E5DDD2] bg-[#FAF8F5] px-3 py-2 text-sm tabular-nums text-[#2C221E]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#5E4B3E]">Currency</label>
                    <select
                      value={formState.currency}
                      onChange={(e) => setFormState((p) => ({ ...p, currency: e.target.value }))}
                      className="mt-1 w-full border border-[#E5DDD2] bg-[#FAF8F5] px-3 py-2 text-sm text-[#2C221E]"
                    >
                      <option value="USD">USD</option>
                      <option value="GBP">GBP</option>
                      <option value="EUR">EUR</option>
                      <option value="CAD">CAD</option>
                      <option value="AED">AED</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#5E4B3E]">Retailer Name</label>
                  <input
                    type="text"
                    value={formState.retailer}
                    onChange={(e) => setFormState((p) => ({ ...p, retailer: e.target.value }))}
                    placeholder="e.g. Net-a-Porter, Sephora, Brand Site"
                    className="mt-1 w-full border border-[#E5DDD2] bg-[#FAF8F5] px-3 py-2 text-sm text-[#2C221E]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#5E4B3E]">
                    Affiliate URL (https://...)
                  </label>
                  <input
                    type="url"
                    value={formState.affiliateUrl}
                    onChange={(e) => setFormState((p) => ({ ...p, affiliateUrl: e.target.value }))}
                    placeholder="Paste your real LTK, ShopMy, or retailer link"
                    className="mt-1 w-full border border-[#E5DDD2] bg-[#FAF8F5] px-3 py-2 text-sm text-[#2C221E]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#5E4B3E]">
                    Product Image (URL, Preset, or Upload)
                  </label>
                  <select
                    value={
                      IMAGE_PRESETS.some((p) => p.value === formState.imageUrl)
                        ? formState.imageUrl
                        : 'custom'
                    }
                    onChange={(e) => {
                      if (e.target.value !== 'custom') {
                        setFormState((p) => ({ ...p, imageUrl: e.target.value }));
                      }
                    }}
                    className="mt-1 w-full border border-[#E5DDD2] bg-[#FAF8F5] px-3 py-2 text-sm text-[#2C221E]"
                  >
                    {IMAGE_PRESETS.map((preset) => (
                      <option key={preset.value} value={preset.value}>
                        {preset.label}
                      </option>
                    ))}
                    <option value="custom">Custom Image URL / Uploaded Photo</option>
                  </select>
                  <input
                    type="text"
                    value={formState.imageUrl}
                    onChange={(e) => setFormState((p) => ({ ...p, imageUrl: e.target.value }))}
                    placeholder="https://... or upload below"
                    className="mt-2 w-full border border-[#E5DDD2] bg-[#FAF8F5] px-3 py-2 text-xs text-[#2C221E]"
                  />
                  <label className="mt-2 inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-[#5E4B3E] underline">
                    <span>Upload product photo from device</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageFileUpload}
                      className="hidden"
                    />
                  </label>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#5E4B3E]">Editorial Styling Note</label>
                  <textarea
                    rows={2}
                    value={formState.editorialNote}
                    onChange={(e) => setFormState((p) => ({ ...p, editorialNote: e.target.value }))}
                    placeholder="Fit notes, fabric details, or how you styled it."
                    className="mt-1 w-full border border-[#E5DDD2] bg-[#FAF8F5] px-3 py-2 text-sm text-[#2C221E]"
                  />
                </div>

                <label className="flex items-center gap-2.5 text-xs text-[#2C221E]">
                  <input
                    type="checkbox"
                    checked={formState.featuredOnHome}
                    onChange={(e) =>
                      setFormState((p) => ({ ...p, featuredOnHome: e.target.checked }))
                    }
                    className="h-4 w-4 accent-[#2C221E]"
                  />
                  <span>Feature in Home page Shop My Looks preview</span>
                </label>

                <button
                  type="submit"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 bg-[#2C221E] px-4 py-2.5 text-xs font-medium tracking-wider text-white hover:bg-[#4A3B32]"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  <span>{editingId ? 'Save Product Changes' : 'Add Product to Catalog'}</span>
                </button>
              </form>

              {/* Product List Column */}
              <div className="space-y-3 lg:col-span-7">
                <h3 className="font-serif text-xl font-medium text-[#2C221E]">
                  Current Catalog ({products.length})
                </h3>
                {products.map((product) => (
                  <div
                    key={product.id}
                    className="flex items-center justify-between gap-4 border border-[#E5DDD2] bg-white p-3.5"
                  >
                    <div className="flex min-w-0 items-center gap-3.5">
                      <div className="h-16 w-20 shrink-0 overflow-hidden bg-[#F3EDE4]">
                        <MediaFrame
                          src={product.imageUrl}
                          alt={product.name}
                          label={product.brand}
                          aspectClass="h-full w-full"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-xs text-[#8D7B6E]">
                          {product.brand} · {product.category}
                        </p>
                        <p className="truncate font-serif text-lg font-medium text-[#2C221E]">
                          {product.name}
                        </p>
                        <p className="text-xs tabular-nums text-[#5E4B3E]">
                          {product.currency} {product.price} ·{' '}
                          {product.affiliateUrl ? 'Link active' : 'Link pending'}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleEditSelect(product)}
                        className="min-h-[36px] border border-[#E5DDD2] px-3 py-1.5 text-xs font-medium text-[#2C221E] hover:bg-[#F3EDE4]"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          deleteProduct(product.id);
                          setStatusMessage(`Removed "${product.name}".`);
                        }}
                        aria-label={`Delete ${product.name}`}
                        className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center border border-[#E5DDD2] text-[#8D7B6E] hover:border-[#2C221E] hover:text-[#2C221E]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'looks' && (
            <div className="grid gap-8 lg:grid-cols-12">
              <form
                onSubmit={handleCreateLook}
                className="space-y-4 border border-[#E5DDD2] bg-white p-5 lg:col-span-5"
              >
                <h3 className="font-serif text-xl font-medium text-[#2C221E]">Create Editorial Look</h3>
                <div>
                  <label className="block text-xs font-medium text-[#5E4B3E]">Look Title *</label>
                  <input
                    type="text"
                    required
                    value={lookForm.title}
                    onChange={(e) => setLookForm((p) => ({ ...p, title: e.target.value }))}
                    placeholder="e.g. Weekend Linen Monochrome"
                    className="mt-1 w-full border border-[#E5DDD2] bg-[#FAF8F5] px-3 py-2 text-sm text-[#2C221E]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#5E4B3E]">Look Label / Season</label>
                  <input
                    type="text"
                    value={lookForm.season}
                    onChange={(e) => setLookForm((p) => ({ ...p, season: e.target.value }))}
                    placeholder="e.g. Editorial Look 03"
                    className="mt-1 w-full border border-[#E5DDD2] bg-[#FAF8F5] px-3 py-2 text-sm text-[#2C221E]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#5E4B3E]">Look Image URL</label>
                  <input
                    type="text"
                    value={lookForm.imageUrl}
                    onChange={(e) => setLookForm((p) => ({ ...p, imageUrl: e.target.value }))}
                    className="mt-1 w-full border border-[#E5DDD2] bg-[#FAF8F5] px-3 py-2 text-xs text-[#2C221E]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#5E4B3E]">Description</label>
                  <textarea
                    rows={2}
                    value={lookForm.description}
                    onChange={(e) => setLookForm((p) => ({ ...p, description: e.target.value }))}
                    className="mt-1 w-full border border-[#E5DDD2] bg-[#FAF8F5] px-3 py-2 text-sm text-[#2C221E]"
                  />
                </div>
                <div>
                  <p className="mb-2 text-xs font-medium text-[#5E4B3E]">Tag Products in This Look</p>
                  <div className="max-h-40 space-y-1.5 overflow-y-auto border border-[#E5DDD2] bg-[#FAF8F5] p-3">
                    {products.map((prod) => {
                      const checked = lookForm.productIds.includes(prod.id);
                      return (
                        <label key={prod.id} className="flex items-center gap-2 text-xs text-[#2C221E]">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() =>
                              setLookForm((prev) => ({
                                ...prev,
                                productIds: checked
                                  ? prev.productIds.filter((id) => id !== prod.id)
                                  : [...prev.productIds, prod.id],
                              }))
                            }
                            className="accent-[#2C221E]"
                          />
                          <span className="truncate">{prod.name}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>
                <button
                  type="submit"
                  className="min-h-[44px] w-full bg-[#2C221E] px-4 py-2.5 text-xs font-medium tracking-wider text-white hover:bg-[#4A3B32]"
                >
                  Save Curated Look
                </button>
              </form>

              <div className="space-y-4 lg:col-span-7">
                <h3 className="font-serif text-xl font-medium text-[#2C221E]">
                  Published Looks ({looks.length})
                </h3>
                {looks.map((look) => (
                  <div
                    key={look.id}
                    className="flex items-start justify-between gap-4 border border-[#E5DDD2] bg-white p-4"
                  >
                    <div>
                      <p className="text-xs text-[#8D7B6E]">{look.season}</p>
                      <h4 className="font-serif text-xl font-medium text-[#2C221E]">{look.title}</h4>
                      <p className="mt-1 text-sm text-[#5E4B3E]">{look.description}</p>
                      <p className="mt-2 text-xs text-[#8D7B6E]">
                        {look.productIds.length} linked pieces
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => deleteLook(look.id)}
                      aria-label={`Delete ${look.title}`}
                      className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center border border-[#E5DDD2] text-[#8D7B6E] hover:text-[#2C221E]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'inquiries' && (
            <div className="space-y-4">
              <h3 className="font-serif text-xl font-medium text-[#2C221E]">
                Saved Brand Collaboration Inquiries
              </h3>
              {inquiries.length === 0 ? (
                <div className="border border-[#E5DDD2] bg-white p-8 text-center text-sm text-[#5E4B3E]">
                  No brand partnership inquiries have been submitted yet in this browser.
                </div>
              ) : (
                inquiries.map((inq) => (
                  <div key={inq.id} className="border border-[#E5DDD2] bg-white p-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-serif text-xl font-medium text-[#2C221E]">
                        {inq.brandName} — {inq.contactName}
                      </h4>
                      <span className="text-xs tabular-nums text-[#8D7B6E]">
                        {new Date(inq.submittedAt).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#8D7B6E]">
                      {inq.email} · {inq.partnershipType} · {inq.budgetRange || 'Budget not specified'}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#5E4B3E]">{inq.message}</p>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="grid gap-8 lg:grid-cols-12">
              <form
                onSubmit={handleSaveSettings}
                className="space-y-4 border border-[#E5DDD2] bg-white p-6 lg:col-span-7"
              >
                <h3 className="font-serif text-xl font-medium text-[#2C221E]">
                  Social Links &amp; Disclosure Copy
                </h3>
                <div>
                  <label className="block text-xs font-medium text-[#5E4B3E]">Instagram URL</label>
                  <input
                    type="url"
                    value={settingsForm.instagramUrl}
                    onChange={(e) =>
                      setSettingsForm((p) => ({ ...p, instagramUrl: e.target.value }))
                    }
                    className="mt-1 w-full border border-[#E5DDD2] bg-[#FAF8F5] px-3 py-2 text-sm text-[#2C221E]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#5E4B3E]">TikTok URL</label>
                  <input
                    type="url"
                    value={settingsForm.tiktokUrl}
                    onChange={(e) =>
                      setSettingsForm((p) => ({ ...p, tiktokUrl: e.target.value }))
                    }
                    className="mt-1 w-full border border-[#E5DDD2] bg-[#FAF8F5] px-3 py-2 text-sm text-[#2C221E]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#5E4B3E]">
                    Brand Inquiries Email
                  </label>
                  <input
                    type="email"
                    value={settingsForm.contactEmail}
                    onChange={(e) =>
                      setSettingsForm((p) => ({ ...p, contactEmail: e.target.value }))
                    }
                    className="mt-1 w-full border border-[#E5DDD2] bg-[#FAF8F5] px-3 py-2 text-sm text-[#2C221E]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#5E4B3E]">
                    Affiliate Disclosure Text
                  </label>
                  <textarea
                    rows={3}
                    value={settingsForm.affiliateDisclosure}
                    onChange={(e) =>
                      setSettingsForm((p) => ({ ...p, affiliateDisclosure: e.target.value }))
                    }
                    className="mt-1 w-full border border-[#E5DDD2] bg-[#FAF8F5] px-3 py-2 text-sm text-[#2C221E]"
                  />
                </div>
                <button
                  type="submit"
                  className="min-h-[44px] bg-[#2C221E] px-6 py-2.5 text-xs font-medium tracking-wider text-white hover:bg-[#4A3B32]"
                >
                  Save Site Settings
                </button>
              </form>

              <div className="space-y-4 border border-[#E5DDD2] bg-white p-6 lg:col-span-5">
                <h3 className="font-serif text-xl font-medium text-[#2C221E]">Maintenance &amp; Reset</h3>
                <p className="text-sm leading-relaxed text-[#5E4B3E]">
                  Your product catalog and affiliate URLs are saved automatically in this browser.
                  Use <strong>Export JSON</strong> to download a backup or transfer your catalog
                  between devices.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    resetCatalog();
                    setStatusMessage('Restored default editorial catalog.');
                  }}
                  className="inline-flex min-h-[44px] items-center gap-2 border border-[#E5DDD2] px-4 py-2 text-xs font-medium text-[#5E4B3E] hover:border-[#2C221E] hover:text-[#2C221E]"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Restore Starter Editorial Catalog</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
