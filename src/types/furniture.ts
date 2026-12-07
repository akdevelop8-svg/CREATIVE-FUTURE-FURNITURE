export type Language = 'en' | 'am';

export type RoutePath =
  | '/'
  | '/shop'
  | '/categories'
  | '/our-story'
  | '/custom-design'
  | '/projects'
  | '/contact'
  | '/checkout'
  | '/admin-preview'
  | `/product/${string}`;

export type CategoryId =
  | 'living-room'
  | 'bedroom'
  | 'dining-room'
  | 'office-furniture'
  | 'kitchen-furniture'
  | 'kids-furniture'
  | 'storage-accessories'
  | 'custom-designs';

export type VisualKey =
  | 'photo-hero-sectional'
  | 'photo-curved-sofa'
  | 'photo-crimson-armchair'
  | 'photo-navy-lounge-chair'
  | 'photo-drum-coffee-table'
  | 'photo-walnut-tv-console'
  | 'photo-walnut-side-table'
  | 'photo-luxury-bed'
  | 'photo-oak-queen-bed'
  | 'photo-walnut-bedside-table'
  | 'photo-oak-wardrobe'
  | 'photo-vanity-dressing-table'
  | 'photo-boucle-vanity-stool'
  | 'photo-walnut-dining'
  | 'photo-sculpted-dining-chairs'
  | 'photo-office-desk'
  | 'photo-walnut-bookshelf-wall'
  | 'photo-kitchen-cabinetry'
  | 'photo-kitchen-counter-stools'
  | 'photo-kids-storage-bed'
  | 'photo-floating-wall-shelves'
  | 'photo-kitchen-display-cabinetry';

export interface BilingualText {
  en: string;
  am: string;
}

export interface ProductColorOption {
  id: string;
  name: BilingualText;
  hex: string;
}

export interface Product {
  id: string;
  slug: string;
  category: CategoryId;
  name: BilingualText;
  description: BilingualText;
  material: BilingualText;
  dimensions: string;
  priceETB: number;
  compareAtPriceETB?: number;
  featured?: boolean;
  onSale?: boolean;
  popularityScore: number;
  createdAtOrder: number;
  visualKey: VisualKey;
  photoUrl: string;
  colors: ProductColorOption[];
  inStock: boolean;
}

export interface CategoryInfo {
  id: CategoryId;
  name: BilingualText;
  subtitle: BilingualText;
  visualKey: VisualKey;
  photoUrl: string;
}

export interface CartItem {
  productId: string;
  colorId: string;
  quantity: number;
}

export interface ProjectConcept {
  id: string;
  category: 'living' | 'bedroom' | 'kitchen' | 'office';
  title: BilingualText;
  conceptNote: BilingualText;
  locationNote: BilingualText;
  dimensionsNote: string;
  photoUrl: string;
}

export interface JournalArticle {
  id: string;
  slug: string;
  title: BilingualText;
  excerpt: BilingualText;
  body: {
    en: string[];
    am: string[];
  };
  category: BilingualText;
  readTime: BilingualText;
  photoUrl: string;
}

export interface SampleReview {
  id: string;
  author: string;
  context: BilingualText;
  quote: BilingualText;
  piece: BilingualText;
}

export interface FaqItem {
  id: string;
  question: BilingualText;
  answer: BilingualText;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'info' | 'error';
  message: string;
}

export interface ConsultationFormData {
  fullName: string;
  email: string;
  phone: string;
  furnitureType: string;
  preferredDesign: string;
  description: string;
}

export interface ContactFormData {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export interface CheckoutFormData {
  fullName: string;
  phone: string;
  email: string;
  subCity: string;
  deliveryAddress: string;
  deliveryNotes: string;
}
