import React, { useEffect, useState } from 'react';
import { CatalogStudioModal } from './components/CatalogStudioModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CatalogProvider } from './context/CatalogContext';
import { AboutPage } from './pages/AboutPage';
import { BeautyLifestylePage } from './pages/BeautyLifestylePage';
import { CollaborationsPage } from './pages/CollaborationsPage';
import { FashionPage } from './pages/FashionPage';
import { HomePage } from './pages/HomePage';
import { ShopLooksPage } from './pages/ShopLooksPage';
import { PageRoute, ProductItem } from './types';
import { initAnalytics } from './utils/analytics';
import { usePageSeo } from './utils/seo';

const HASH_TO_ROUTE: Record<string, PageRoute> = {
  '': 'home',
  '#/': 'home',
  '#/shop-my-looks': 'shop',
  '#/fashion': 'fashion',
  '#/beauty-lifestyle': 'beauty',
  '#/collaborations': 'collaborations',
  '#/about': 'about',
};

const ROUTE_TO_HASH: Record<PageRoute, string> = {
  home: '#/',
  shop: '#/shop-my-looks',
  fashion: '#/fashion',
  beauty: '#/beauty-lifestyle',
  collaborations: '#/collaborations',
  about: '#/about',
};

function readRouteFromHash(): PageRoute {
  if (typeof window === 'undefined') return 'home';
  return HASH_TO_ROUTE[window.location.hash] ?? 'home';
}

function AppShell() {
  const [activeRoute, setActiveRoute] = useState<PageRoute>(readRouteFromHash);
  const [studioOpen, setStudioOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<ProductItem | null>(null);
  const [inspectedProduct, setInspectedProduct] = useState<ProductItem | null>(null);

  useEffect(() => {
    initAnalytics();
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      setActiveRoute(readRouteFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  usePageSeo(activeRoute);

  const handleNavigate = (route: PageRoute) => {
    setActiveRoute(route);
    const targetHash = ROUTE_TO_HASH[route];
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
  };

  const handleOpenStudio = (productToEdit?: ProductItem) => {
    setEditingProduct(productToEdit ?? null);
    setStudioOpen(true);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF8F5] text-[#2C221E]">
      <Header activeRoute={activeRoute} onNavigate={handleNavigate} />

      <main className="flex-1">
        {activeRoute === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onInspectProduct={(product) => setInspectedProduct(product)}
          />
        )}
        {activeRoute === 'shop' && (
          <ShopLooksPage
            onOpenStudio={handleOpenStudio}
            onInspectProduct={(product) => setInspectedProduct(product)}
          />
        )}
        {activeRoute === 'fashion' && (
          <FashionPage
            onNavigate={handleNavigate}
            onInspectProduct={(product) => setInspectedProduct(product)}
          />
        )}
        {activeRoute === 'beauty' && (
          <BeautyLifestylePage
            onOpenStudio={handleOpenStudio}
            onInspectProduct={(product) => setInspectedProduct(product)}
          />
        )}
        {activeRoute === 'collaborations' && <CollaborationsPage />}
        {activeRoute === 'about' && <AboutPage onNavigate={handleNavigate} />}
      </main>

      <Footer onNavigate={handleNavigate} onOpenStudio={() => handleOpenStudio()} />

      <CatalogStudioModal
        isOpen={studioOpen}
        initialProductToEdit={editingProduct}
        onClose={() => {
          setStudioOpen(false);
          setEditingProduct(null);
        }}
      />

      <ProductDetailModal
        product={inspectedProduct}
        onClose={() => setInspectedProduct(null)}
        onOpenEditor={(product) => handleOpenStudio(product)}
      />
    </div>
  );
}

export default function App() {
  return (
    <CatalogProvider>
      <AppShell />
    </CatalogProvider>
  );
}
