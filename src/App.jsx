import React, { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { EnquiryProvider } from './context/EnquiryContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import AcademicsPage from './pages/AcademicsPage';
import AdmissionsPage from './pages/AdmissionsPage';
import ClassDetailPage from './pages/ClassDetailPage';
import FacilitiesPage from './pages/FacilitiesPage';
import ActivitiesPage from './pages/ActivitiesPage';
import KidsGardenPage from './pages/KidsGardenPage';
import GalleryPage from './pages/GalleryPage';
import EventsPage from './pages/EventsPage';
import BlogPage from './pages/BlogPage';
import BlogDetailPage from './pages/BlogDetailPage';
import FaqPage from './pages/FaqPage';
import LocalityPage from './pages/LocalityPage';
import ContactPage from './pages/ContactPage';
import LegalPage from './pages/LegalPage';
import Seo from './components/Seo';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <EnquiryProvider>
        <Seo />
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-[#FFFCF4] text-[#1C231F] antialiased overflow-x-clip font-sans">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about-green-garden-global-school" element={<AboutPage />} />
              <Route path="/cbse-curriculum-patna" element={<AcademicsPage />} />
              <Route path="/school-admission-jakariyapur-patna" element={<AdmissionsPage />} />

              {/* 7 Class Routes */}
              <Route path="/classes-play-group-patna" element={<ClassDetailPage />} />
              <Route path="/nursery-school-jakariyapur" element={<ClassDetailPage />} />
              <Route path="/lkg-school-jakariyapur" element={<ClassDetailPage />} />
              <Route path="/ukg-school-jakariyapur" element={<ClassDetailPage />} />
              <Route path="/primary-school-jakariyapur-patna" element={<ClassDetailPage />} />
              <Route path="/middle-school-jakariyapur-patna" element={<ClassDetailPage />} />
              <Route path="/secondary-school-jakariyapur-patna" element={<ClassDetailPage />} />

              {/* Facilities & Activities */}
              <Route path="/school-facilities-jakariyapur" element={<FacilitiesPage />} />
              <Route path="/school-activities-patna" element={<ActivitiesPage variant="all" />} />
              <Route path="/school-sports-activities-patna" element={<ActivitiesPage variant="sports" />} />
              <Route path="/school-cultural-activities-patna" element={<ActivitiesPage variant="cultural" />} />
              <Route path="/garden-dance-academy-patna" element={<ActivitiesPage variant="dance" />} />

              {/* Kids Garden School */}
              <Route path="/play-school-jakariyapur-patna" element={<KidsGardenPage mode="overview" />} />
              <Route path="/about-kids-garden-school" element={<KidsGardenPage mode="about" />} />
              <Route path="/classes-kids-garden-school" element={<KidsGardenPage mode="classes" />} />

              {/* Gallery, Events, Blog, FAQ */}
              <Route path="/school-gallery-jakariyapur" element={<GalleryPage />} />
              <Route path="/school-events-patna" element={<EventsPage />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/blog/:slug" element={<BlogDetailPage />} />
              <Route path="/school-admission-faq-patna" element={<FaqPage />} />

              {/* 4 Locality Pages */}
              <Route path="/school-near-pahari-patna" element={<LocalityPage />} />
              <Route path="/school-near-rohani-nagar-patna" element={<LocalityPage />} />
              <Route path="/school-near-ashok-chak-patna" element={<LocalityPage />} />
              <Route path="/school-near-nandlal-chhapra-patna" element={<LocalityPage />} />
              <Route path="/school-near-samptatchak-patna" element={<LocalityPage />} />
              <Route path="/school-near-agamkuan-patna" element={<LocalityPage />} />

              {/* Contact & Legal */}
              <Route path="/contact-green-garden-global-school" element={<ContactPage />} />
              <Route path="/privacy-policy" element={<LegalPage type="privacy" />} />
              <Route path="/terms-and-conditions" element={<LegalPage type="terms" />} />

              {/* Fallback */}
              <Route path="*" element={<HomePage />} />
            </Routes>
          </main>
          <Footer />
          <FloatingActions />
        </div>
      </EnquiryProvider>
    </BrowserRouter>
  );
}
