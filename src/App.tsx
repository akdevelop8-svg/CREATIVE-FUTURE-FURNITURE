/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { JournalModal } from './components/JournalModal';
import { QuickViewModal } from './components/QuickViewModal';
import { SearchModal } from './components/SearchModal';
import { ShowroomLoader } from './components/ShowroomLoader';
import { ToastContainer } from './components/ToastContainer';
import { WishlistDrawer } from './components/WishlistDrawer';
import { AppProvider, useApp } from './context/AppContext';
import { HomePage } from './pages/HomePage';

const ShopPage = lazy(() =>
  import('./pages/ShopPage').then((m) => ({ default: m.ShopPage })),
);
const ProductDetailPage = lazy(() =>
  import('./pages/ProductDetailPage').then((m) => ({ default: m.ProductDetailPage })),
);
const CategoriesPage = lazy(() =>
  import('./pages/CategoriesPage').then((m) => ({ default: m.CategoriesPage })),
);
const OurStoryPage = lazy(() =>
  import('./pages/OurStoryPage').then((m) => ({ default: m.OurStoryPage })),
);
const CustomDesignPage = lazy(() =>
  import('./pages/CustomDesignPage').then((m) => ({ default: m.CustomDesignPage })),
);
const ProjectsPage = lazy(() =>
  import('./pages/ProjectsPage').then((m) => ({ default: m.ProjectsPage })),
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })),
);
const CheckoutPage = lazy(() =>
  import('./pages/CheckoutPage').then((m) => ({ default: m.CheckoutPage })),
);
const AdminPreviewPage = lazy(() =>
  import('./pages/AdminPreviewPage').then((m) => ({ default: m.AdminPreviewPage })),
);

const AppShell: React.FC = () => {
  const { currentPath, t, products, lang } = useApp();
  const [showIntroLoader, setShowIntroLoader] = useState(true);
  const [showPageLoader, setShowPageLoader] = useState(false);
  const previousPathRef = useRef(currentPath);

  useEffect(() => {
    if (previousPathRef.current === currentPath) return;

    previousPathRef.current = currentPath;
    setShowPageLoader(true);

    const pageLoaderTimer = window.setTimeout(() => {
      setShowPageLoader(false);
    }, 2000);

    return () => window.clearTimeout(pageLoaderTimer);
  }, [currentPath]);

  useEffect(() => {
    const titleSuffix = 'CREATIVE FUTURE FURNITURE';
    if (currentPath.startsWith('/product/')) {
      const slug = currentPath.replace('/product/', '');
      const matched = products.find((p) => p.slug === slug);
      document.title = matched
        ? `${matched.name[lang]} — ${titleSuffix}`
        : `${t.product.notFoundTitle} — ${titleSuffix}`;
    } else if (currentPath.startsWith('/shop')) {
      document.title = `${t.shop.title} — ${titleSuffix}`;
    } else if (currentPath.startsWith('/categories')) {
      document.title = `${t.categories.title} — ${titleSuffix}`;
    } else if (currentPath.startsWith('/our-story')) {
      document.title = `${t.nav.ourStory} — ${titleSuffix}`;
    } else if (currentPath.startsWith('/custom-design')) {
      document.title = `${t.nav.customDesign} — ${titleSuffix}`;
    } else if (currentPath.startsWith('/projects')) {
      document.title = `${t.nav.projects} — ${titleSuffix}`;
    } else if (currentPath.startsWith('/contact')) {
      document.title = `${t.nav.contact} — ${titleSuffix}`;
    } else if (currentPath.startsWith('/checkout')) {
      document.title = `${t.checkout.title} — ${titleSuffix}`;
    } else if (currentPath.startsWith('/admin-preview')) {
      document.title = `${t.admin.title} — ${titleSuffix}`;
    } else {
      document.title = `${titleSuffix} — ${t.brand.location}`;
    }
  }, [currentPath, t, products, lang]);

  const renderPage = () => {
    if (currentPath.startsWith('/product/')) {
      const slug = currentPath.replace('/product/', '');
      return <ProductDetailPage slug={slug} />;
    }
    switch (currentPath) {
      case '/shop':
        return <ShopPage />;
      case '/categories':
        return <CategoriesPage />;
      case '/our-story':
        return <OurStoryPage />;
      case '/custom-design':
        return <CustomDesignPage />;
      case '/projects':
        return <ProjectsPage />;
      case '/contact':
        return <ContactPage />;
      case '/checkout':
        return <CheckoutPage />;
      case '/admin-preview':
        return <AdminPreviewPage />;
      case '/':
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F2EA] text-[#20242B]">
      <Header />
      <main className="flex-1">
        <div key={currentPath} className="page-enter">
          <Suspense fallback={null}>{renderPage()}</Suspense>
        </div>
      </main>
      <Footer />

      <CartDrawer />
      <WishlistDrawer />
      <QuickViewModal />
      <SearchModal />
      <JournalModal />
      <ToastContainer />
      {showPageLoader && (
        <div className="fixed inset-0 z-40">
          <ShowroomLoader variant="page" />
        </div>
      )}
      {showIntroLoader && (
        <ShowroomLoader variant="intro" onDone={() => setShowIntroLoader(false)} />
      )}
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}
