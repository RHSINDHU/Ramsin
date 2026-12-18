import React, { createContext, useContext, useEffect, useState } from 'react';
import { INITIAL_CATALOG } from '../data/initialCatalog';
import {
  BrandInquiry,
  CatalogBundle,
  CuratedLook,
  EditorialFeature,
  ProductItem,
  SiteSettings,
} from '../types';

const CATALOG_STORAGE_KEY = 'ramsha_sindhu_catalog_v1';
const INQUIRIES_STORAGE_KEY = 'ramsha_sindhu_inquiries_v1';

interface CatalogContextValue {
  products: ProductItem[];
  looks: CuratedLook[];
  editorials: EditorialFeature[];
  settings: SiteSettings;
  inquiries: BrandInquiry[];
  addProduct: (product: Omit<ProductItem, 'id' | 'updatedAt'>) => ProductItem;
  updateProduct: (id: string, patch: Partial<ProductItem>) => void;
  deleteProduct: (id: string) => void;
  addLook: (look: Omit<CuratedLook, 'id'>) => CuratedLook;
  updateLook: (id: string, patch: Partial<CuratedLook>) => void;
  deleteLook: (id: string) => void;
  updateSettings: (patch: Partial<SiteSettings>) => void;
  submitInquiry: (inquiry: Omit<BrandInquiry, 'id' | 'submittedAt'>) => BrandInquiry;
  exportCatalogJson: () => string;
  importCatalogJson: (rawJson: string) => { ok: boolean; error?: string };
  resetCatalog: () => void;
}

const CatalogContext = createContext<CatalogContextValue | null>(null);

function loadStoredCatalog(): CatalogBundle {
  try {
    const raw = localStorage.getItem(CATALOG_STORAGE_KEY);
    if (!raw) return INITIAL_CATALOG;
    const parsed = JSON.parse(raw) as Partial<CatalogBundle>;
    if (!Array.isArray(parsed.products) || !Array.isArray(parsed.looks)) {
      return INITIAL_CATALOG;
    }
    return {
      version: parsed.version ?? INITIAL_CATALOG.version,
      products: parsed.products,
      looks: parsed.looks,
      editorials: Array.isArray(parsed.editorials) ? parsed.editorials : INITIAL_CATALOG.editorials,
      settings: parsed.settings ? { ...INITIAL_CATALOG.settings, ...parsed.settings } : INITIAL_CATALOG.settings,
    };
  } catch {
    return INITIAL_CATALOG;
  }
}

function loadStoredInquiries(): BrandInquiry[] {
  try {
    const raw = localStorage.getItem(INQUIRIES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function CatalogProvider({ children }: { children: React.ReactNode }) {
  const [catalog, setCatalog] = useState<CatalogBundle>(loadStoredCatalog);
  const [inquiries, setInquiries] = useState<BrandInquiry[]>(loadStoredInquiries);

  useEffect(() => {
    try {
      localStorage.setItem(CATALOG_STORAGE_KEY, JSON.stringify(catalog));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [catalog]);

  useEffect(() => {
    try {
      localStorage.setItem(INQUIRIES_STORAGE_KEY, JSON.stringify(inquiries));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [inquiries]);

  const addProduct = (input: Omit<ProductItem, 'id' | 'updatedAt'>): ProductItem => {
    const item: ProductItem = {
      ...input,
      id: `prod-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
      updatedAt: new Date().toISOString().slice(0, 10),
    };
    setCatalog((prev) => ({
      ...prev,
      products: [item, ...prev.products],
    }));
    return item;
  };

  const updateProduct = (id: string, patch: Partial<ProductItem>) => {
    const today = new Date().toISOString().slice(0, 10);
    setCatalog((prev) => ({
      ...prev,
      products: prev.products.map((p) => (p.id === id ? { ...p, ...patch, updatedAt: today } : p)),
    }));
  };

  const deleteProduct = (id: string) => {
    setCatalog((prev) => ({
      ...prev,
      products: prev.products.filter((p) => p.id !== id),
      looks: prev.looks.map((look) => ({
        ...look,
        productIds: look.productIds.filter((pid) => pid !== id),
      })),
    }));
  };

  const addLook = (input: Omit<CuratedLook, 'id'>): CuratedLook => {
    const look: CuratedLook = {
      ...input,
      id: `look-${Date.now().toString(36)}`,
    };
    setCatalog((prev) => ({
      ...prev,
      looks: [look, ...prev.looks],
    }));
    return look;
  };

  const updateLook = (id: string, patch: Partial<CuratedLook>) => {
    setCatalog((prev) => ({
      ...prev,
      looks: prev.looks.map((look) => (look.id === id ? { ...look, ...patch } : look)),
    }));
  };

  const deleteLook = (id: string) => {
    setCatalog((prev) => ({
      ...prev,
      looks: prev.looks.filter((look) => look.id !== id),
    }));
  };

  const updateSettings = (patch: Partial<SiteSettings>) => {
    setCatalog((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...patch },
    }));
  };

  const submitInquiry = (input: Omit<BrandInquiry, 'id' | 'submittedAt'>): BrandInquiry => {
    const record: BrandInquiry = {
      ...input,
      id: `inq-${Date.now().toString(36)}`,
      submittedAt: new Date().toISOString(),
    };
    setInquiries((prev) => [record, ...prev]);
    return record;
  };

  const exportCatalogJson = () => JSON.stringify(catalog, null, 2);

  const importCatalogJson = (rawJson: string): { ok: boolean; error?: string } => {
    try {
      const parsed = JSON.parse(rawJson) as Partial<CatalogBundle>;
      if (!Array.isArray(parsed.products)) {
        return { ok: false, error: 'Invalid catalog file: missing products array.' };
      }
      setCatalog({
        version: parsed.version ?? 1,
        products: parsed.products,
        looks: Array.isArray(parsed.looks) ? parsed.looks : catalog.looks,
        editorials: Array.isArray(parsed.editorials) ? parsed.editorials : catalog.editorials,
        settings: parsed.settings ? { ...catalog.settings, ...parsed.settings } : catalog.settings,
      });
      return { ok: true };
    } catch {
      return { ok: false, error: 'Could not parse JSON. Please verify the file contents.' };
    }
  };

  const resetCatalog = () => {
    setCatalog(INITIAL_CATALOG);
  };

  return (
    <CatalogContext.Provider
      value={{
        products: catalog.products,
        looks: catalog.looks,
        editorials: catalog.editorials,
        settings: catalog.settings,
        inquiries,
        addProduct,
        updateProduct,
        deleteProduct,
        addLook,
        updateLook,
        deleteLook,
        updateSettings,
        submitInquiry,
        exportCatalogJson,
        importCatalogJson,
        resetCatalog,
      }}
    >
      {children}
    </CatalogContext.Provider>
  );
}

export function useCatalog(): CatalogContextValue {
  const ctx = useContext(CatalogContext);
  if (!ctx) {
    throw new Error('useCatalog must be used inside CatalogProvider');
  }
  return ctx;
}
