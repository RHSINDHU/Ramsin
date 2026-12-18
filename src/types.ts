export type PageRoute =
  | 'home'
  | 'shop'
  | 'fashion'
  | 'beauty'
  | 'collaborations'
  | 'about';

export type ProductCategory =
  | 'clothing'
  | 'shoes'
  | 'bags'
  | 'accessories'
  | 'skincare'
  | 'beauty'
  | 'lifestyle';

export interface ProductItem {
  id: string;
  name: string;
  brand: string;
  category: ProductCategory;
  price: number;
  currency: string;
  retailer: string;
  affiliateUrl: string;
  imageUrl: string;
  editorialNote: string;
  featuredOnHome: boolean;
  updatedAt: string;
}

export interface CuratedLook {
  id: string;
  title: string;
  season: string;
  description: string;
  imageUrl: string;
  productIds: string[];
}

export interface EditorialFeature {
  id: string;
  section: 'fashion' | 'beauty';
  kicker: string;
  title: string;
  summary: string;
  stylingNotes: string[];
  imageUrl: string;
  linkedProductIds: string[];
}

export interface BrandInquiry {
  id: string;
  brandName: string;
  contactName: string;
  email: string;
  partnershipType: string;
  budgetRange: string;
  message: string;
  submittedAt: string;
}

export interface SiteSettings {
  instagramUrl: string;
  tiktokUrl: string;
  contactEmail: string;
  affiliateDisclosure: string;
}

export interface CatalogBundle {
  version: number;
  products: ProductItem[];
  looks: CuratedLook[];
  editorials: EditorialFeature[];
  settings: SiteSettings;
}
