import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { INITIAL_CATEGORIES, INITIAL_PRODUCTS } from '../data/products';
import { getTranslation } from '../data/translations';
import type {
  CartItem,
  CategoryId,
  CategoryInfo,
  JournalArticle,
  Language,
  Product,
  ToastMessage,
} from '../types/furniture';
import {
  addCartItem,
  calculateCartTotals,
  removeCartItem,
  updateCartItemQuantity,
  type CartTotals,
} from '../utils/cartLogic';
import { safeLoadJson, safeSaveJson } from '../utils/formatters';

const STORAGE_LANG_KEY = 'cff_demo_lang_v1';
const STORAGE_CART_KEY = 'cff_demo_cart_v1';
const STORAGE_WISHLIST_KEY = 'cff_demo_wishlist_v1';
const STORAGE_PRODUCTS_KEY = 'cff_demo_products_v2';

interface AppContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  t: ReturnType<typeof getTranslation>;
  currentPath: string;
  navigate: (path: string, options?: { categoryFilter?: CategoryId | 'all'; searchQuery?: string }) => void;
  products: Product[];
  categories: CategoryInfo[];
  addDemoProduct: (product: Product) => void;
  updateDemoProduct: (product: Product) => void;
  deleteDemoProduct: (productId: string) => void;
  resetDemoCatalog: () => void;
  shopCategoryFilter: CategoryId | 'all';
  setShopCategoryFilter: (cat: CategoryId | 'all') => void;
  shopSearchQuery: string;
  setShopSearchQuery: (query: string) => void;
  cart: CartItem[];
  cartTotals: CartTotals;
  addToCart: (productId: string, colorId?: string, quantity?: number, openDrawer?: boolean) => void;
  updateCartQty: (productId: string, colorId: string, quantity: number) => void;
  removeFromCart: (productId: string, colorId: string) => void;
  clearCart: () => void;
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  moveWishlistToCart: (productId: string) => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isWishlistOpen: boolean;
  setIsWishlistOpen: (open: boolean) => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  quickViewProduct: Product | null;
  setQuickViewProduct: (product: Product | null) => void;
  activeArticle: JournalArticle | null;
  setActiveArticle: (article: JournalArticle | null) => void;
  toasts: ToastMessage[];
  pushToast: (message: string, type?: ToastMessage['type']) => void;
  dismissToast: (id: string) => void;
}

const normalizePath = (rawPath: string) => {
  if (!rawPath || rawPath === '/') return '/';
  return rawPath.replace(/\/+$/, '') || '/';
};

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(() => {
    const saved = safeLoadJson<string>(STORAGE_LANG_KEY, 'en');
    return saved === 'am' ? 'am' : 'en';
  });

  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (typeof window === 'undefined') return '/';
    return normalizePath(window.location.pathname);
  });

  const [products, setProducts] = useState<Product[]>(() =>
    safeLoadJson<Product[]>(STORAGE_PRODUCTS_KEY, INITIAL_PRODUCTS),
  );

  const [cart, setCart] = useState<CartItem[]>(() =>
    safeLoadJson<CartItem[]>(STORAGE_CART_KEY, []),
  );

  const [wishlist, setWishlist] = useState<string[]>(() =>
    safeLoadJson<string[]>(STORAGE_WISHLIST_KEY, []),
  );

  const [shopCategoryFilter, setShopCategoryFilter] = useState<CategoryId | 'all'>('all');
  const [shopSearchQuery, setShopSearchQuery] = useState<string>('');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [activeArticle, setActiveArticle] = useState<JournalArticle | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const t = useMemo(() => getTranslation(lang), [lang]);

  useEffect(() => {
    document.documentElement.lang = lang === 'am' ? 'am' : 'en';
    safeSaveJson(STORAGE_LANG_KEY, lang);
  }, [lang]);

  useEffect(() => {
    safeSaveJson(STORAGE_CART_KEY, cart);
  }, [cart]);

  useEffect(() => {
    safeSaveJson(STORAGE_WISHLIST_KEY, wishlist);
  }, [wishlist]);

  useEffect(() => {
    safeSaveJson(STORAGE_PRODUCTS_KEY, products);
  }, [products]);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const hasOverlay =
      isCartOpen || isWishlistOpen || isSearchOpen || Boolean(quickViewProduct) || Boolean(activeArticle);
    if (!hasOverlay) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsCartOpen(false);
        setIsWishlistOpen(false);
        setIsSearchOpen(false);
        setQuickViewProduct(null);
        setActiveArticle(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isCartOpen, isWishlistOpen, isSearchOpen, quickViewProduct, activeArticle]);

  const pushToast = useCallback((message: string, type: ToastMessage['type'] = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-2), { id, type, message }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 3400);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const setLang = useCallback((nextLang: Language) => {
    setLangState(nextLang);
  }, []);

  const navigate = useCallback(
    (path: string, options?: { categoryFilter?: CategoryId | 'all'; searchQuery?: string }) => {
      const normalized = normalizePath(path);
      if (options?.categoryFilter !== undefined) {
        setShopCategoryFilter(options.categoryFilter);
      }
      if (options?.searchQuery !== undefined) {
        setShopSearchQuery(options.searchQuery);
      }
      if (typeof window !== 'undefined' && normalizePath(window.location.pathname) !== normalized) {
        window.history.pushState({}, '', normalized);
      }
      setCurrentPath(normalized);
      setIsSearchOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [],
  );

  const cartTotals = useMemo(() => calculateCartTotals(cart, products), [cart, products]);

  const addToCart = useCallback(
    (productId: string, colorId?: string, quantity = 1, openDrawer = true) => {
      const product = products.find((p) => p.id === productId);
      if (!product) return;
      const chosenColor = colorId || product.colors[0]?.id || 'default';
      setCart((prev) => addCartItem(prev, productId, chosenColor, quantity));
      const productName = product.name[lang];
      pushToast(t.toasts.addedToCart.replace('{name}', productName), 'success');
      if (openDrawer) {
        setIsCartOpen(true);
      }
    },
    [products, lang, pushToast, t.toasts.addedToCart],
  );

  const updateCartQty = useCallback((productId: string, colorId: string, quantity: number) => {
    setCart((prev) => updateCartItemQuantity(prev, productId, colorId, quantity));
  }, []);

  const removeFromCart = useCallback((productId: string, colorId: string) => {
    setCart((prev) => removeCartItem(prev, productId, colorId));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const toggleWishlist = useCallback(
    (productId: string) => {
      const product = products.find((p) => p.id === productId);
      const productName = product ? product.name[lang] : '';
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          if (productName) {
            pushToast(t.toasts.removedFromWishlist.replace('{name}', productName), 'info');
          }
          return prev.filter((id) => id !== productId);
        }
        if (productName) {
          pushToast(t.toasts.addedToWishlist.replace('{name}', productName), 'success');
        }
        return [...prev, productId];
      });
    },
    [products, lang, pushToast, t.toasts.addedToWishlist, t.toasts.removedFromWishlist],
  );

  const moveWishlistToCart = useCallback(
    (productId: string) => {
      const product = products.find((p) => p.id === productId);
      if (!product) return;
      const chosenColor = product.colors[0]?.id || 'default';
      setCart((prev) => addCartItem(prev, productId, chosenColor, 1));
      setWishlist((prev) => prev.filter((id) => id !== productId));
      pushToast(t.toasts.movedToCart.replace('{name}', product.name[lang]), 'success');
      setIsWishlistOpen(false);
      setIsCartOpen(true);
    },
    [products, lang, pushToast, t.toasts.movedToCart],
  );

  const addDemoProduct = useCallback(
    (product: Product) => {
      setProducts((prev) => [product, ...prev]);
      pushToast(t.toasts.productSaved, 'success');
    },
    [pushToast, t.toasts.productSaved],
  );

  const updateDemoProduct = useCallback(
    (product: Product) => {
      setProducts((prev) => prev.map((item) => (item.id === product.id ? product : item)));
      pushToast(t.toasts.productSaved, 'success');
    },
    [pushToast, t.toasts.productSaved],
  );

  const deleteDemoProduct = useCallback(
    (productId: string) => {
      setProducts((prev) => prev.filter((item) => item.id !== productId));
      setCart((prev) => prev.filter((item) => item.productId !== productId));
      setWishlist((prev) => prev.filter((id) => id !== productId));
      pushToast(t.toasts.productDeleted, 'info');
    },
    [pushToast, t.toasts.productDeleted],
  );

  const resetDemoCatalog = useCallback(() => {
    setProducts(INITIAL_PRODUCTS);
    pushToast(t.toasts.catalogReset, 'info');
  }, [pushToast, t.toasts.catalogReset]);

  const value: AppContextValue = {
    lang,
    setLang,
    t,
    currentPath,
    navigate,
    products,
    categories: INITIAL_CATEGORIES,
    addDemoProduct,
    updateDemoProduct,
    deleteDemoProduct,
    resetDemoCatalog,
    shopCategoryFilter,
    setShopCategoryFilter,
    shopSearchQuery,
    setShopSearchQuery,
    cart,
    cartTotals,
    addToCart,
    updateCartQty,
    removeFromCart,
    clearCart,
    wishlist,
    toggleWishlist,
    moveWishlistToCart,
    isCartOpen,
    setIsCartOpen,
    isWishlistOpen,
    setIsWishlistOpen,
    isSearchOpen,
    setIsSearchOpen,
    quickViewProduct,
    setQuickViewProduct,
    activeArticle,
    setActiveArticle,
    toasts,
    pushToast,
    dismissToast,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
