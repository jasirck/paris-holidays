import { lazy, Suspense, useEffect, useState } from 'react';
import { BrowserRouter, Outlet, Route, Routes, useLocation } from 'react-router-dom';
import { TravelDataProvider } from './context/TravelDataContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { InquiryDrawer } from './components/forms/InquiryDrawer';
import { HomePage } from './pages/HomePage';
import { DestinationsPage } from './pages/DestinationsPage';
import { DestinationDetailPage } from './pages/DestinationDetailPage';
import { PackagesPage } from './pages/PackagesPage';
import { PackageDetailPage } from './pages/PackageDetailPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

const AdminLayout = lazy(() =>
  import('./pages/admin/AdminLayout').then((m) => ({ default: m.AdminLayout }))
);
const AdminOverviewPage = lazy(() =>
  import('./pages/admin/AdminOverviewPage').then((m) => ({ default: m.AdminOverviewPage }))
);
const AdminInquiriesPage = lazy(() =>
  import('./pages/admin/AdminInquiriesPage').then((m) => ({ default: m.AdminInquiriesPage }))
);
const AdminPackagesPage = lazy(() =>
  import('./pages/admin/AdminPackagesPage').then((m) => ({ default: m.AdminPackagesPage }))
);
const AdminDestinationsPage = lazy(() =>
  import('./pages/admin/AdminDestinationsPage').then((m) => ({ default: m.AdminDestinationsPage }))
);
const AdminReviewsPage = lazy(() =>
  import('./pages/admin/AdminReviewsPage').then((m) => ({ default: m.AdminReviewsPage }))
);
const AdminSettingsPage = lazy(() =>
  import('./pages/admin/AdminSettingsPage').then((m) => ({ default: m.AdminSettingsPage }))
);

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

interface PublicLayoutProps {
  onOpenInquiry: (context?: { id?: string; title?: string; destination?: string }) => void;
}

function PublicLayout({ onOpenInquiry }: PublicLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-canvas-soft text-text-primary">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-navy-primary focus:text-white focus:rounded-lg focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-white"
      >
        Skip to main content
      </a>

      <Navbar onOpenInquiry={onOpenInquiry} />

      <main id="main-content" className="flex-1">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}

function AdminLoadingFallback() {
  return (
    <div className="min-h-screen bg-canvas-soft flex items-center justify-center p-8 text-sm font-semibold text-navy-primary">
      Loading admin console…
    </div>
  );
}

export function App() {
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryContext, setInquiryContext] = useState<
    { id?: string; title?: string; destination?: string } | undefined
  >(undefined);

  const handleOpenInquiry = (context?: { id?: string; title?: string; destination?: string }) => {
    setInquiryContext(context);
    setInquiryOpen(true);
  };

  const handleCloseInquiry = () => {
    setInquiryOpen(false);
    setInquiryContext(undefined);
  };

  return (
    <TravelDataProvider>
      <BrowserRouter>
        <ScrollToTop />

        <Routes>
          {/* Customer-Facing Storefront */}
          <Route element={<PublicLayout onOpenInquiry={handleOpenInquiry} />}>
            <Route path="/" element={<HomePage onOpenInquiry={handleOpenInquiry} />} />
            <Route path="/destinations" element={<DestinationsPage />} />
            <Route
              path="/destinations/:slug"
              element={<DestinationDetailPage onOpenInquiry={handleOpenInquiry} />}
            />
            <Route path="/packages" element={<PackagesPage onOpenInquiry={handleOpenInquiry} />} />
            <Route
              path="/packages/:slug"
              element={<PackageDetailPage onOpenInquiry={handleOpenInquiry} />}
            />
            <Route path="/about" element={<AboutPage onOpenInquiry={() => handleOpenInquiry()} />} />
            <Route path="/contact" element={<ContactPage />} />
          </Route>

          {/* Lazy-Loaded Admin Console */}
          <Route
            path="/admin"
            element={
              <Suspense fallback={<AdminLoadingFallback />}>
                <AdminLayout />
              </Suspense>
            }
          >
            <Route index element={<AdminOverviewPage />} />
            <Route path="inquiries" element={<AdminInquiriesPage />} />
            <Route path="packages" element={<AdminPackagesPage />} />
            <Route path="destinations" element={<AdminDestinationsPage />} />
            <Route path="reviews" element={<AdminReviewsPage />} />
            <Route path="settings" element={<AdminSettingsPage />} />
          </Route>
        </Routes>

        <InquiryDrawer
          isOpen={inquiryOpen}
          onClose={handleCloseInquiry}
          initialContext={inquiryContext}
        />
      </BrowserRouter>
    </TravelDataProvider>
  );
}

export default App;
