import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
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

// Scroll to top helper on route change
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export function App() {
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryContext, setInquiryContext] = useState<{
    id?: string;
    title?: string;
    destination?: string;
  } | undefined>(undefined);

  const handleOpenInquiry = (context?: { id?: string; title?: string; destination?: string }) => {
    setInquiryContext(context);
    setInquiryOpen(true);
  };

  const handleCloseInquiry = () => {
    setInquiryOpen(false);
    setInquiryContext(undefined);
  };

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-[#F7F9FC] text-[#17243A]">
        
        {/* Skip to Main Content accessible link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#002050] focus:text-white focus:rounded-lg focus:shadow-lg focus:outline-none"
        >
          Skip to main content
        </a>

        {/* Global Navigation Bar */}
        <Navbar onOpenInquiry={handleOpenInquiry} />

        {/* Main Content Viewport */}
        <main id="main-content" className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage onOpenInquiry={handleOpenInquiry} />} />
            <Route path="/destinations" element={<DestinationsPage />} />
            <Route path="/destinations/:slug" element={<DestinationDetailPage onOpenInquiry={handleOpenInquiry} />} />
            <Route path="/packages" element={<PackagesPage onOpenInquiry={handleOpenInquiry} />} />
            <Route path="/packages/:slug" element={<PackageDetailPage onOpenInquiry={handleOpenInquiry} />} />
            <Route path="/about" element={<AboutPage onOpenInquiry={() => handleOpenInquiry()} />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>

        {/* Global Footer */}
        <Footer />

        {/* Global Inquiry & Booking Drawer Modal */}
        <InquiryDrawer
          isOpen={inquiryOpen}
          onClose={handleCloseInquiry}
          initialContext={inquiryContext}
        />

      </div>
    </BrowserRouter>
  );
}

export default App;
