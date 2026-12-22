import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import MobileCallButton from './components/MobileCallButton';
import Home from './pages/Home';
import ChristmasLighting from './pages/ChristmasLighting';
import PermanentLighting from './pages/PermanentLighting';
import CommercialLighting from './pages/CommercialLighting';
import LandscapeLighting from './pages/LandscapeLighting';
import { GalleryPage, ReviewsPage, ProcessPage, FaqPage, ContactPage } from './pages/ExtraPages';

/** Scroll to top on page change, or to the #hash target when one is present. */
function ScrollManager() {
  const { pathname, hash, key } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (el) {
        requestAnimationFrame(() => el.scrollIntoView());
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash, key]);
  return null;
}

export default function App() {
  const { pathname } = useLocation();
  return (
    <div id={pathname === '/' ? 'top' : undefined} className="min-h-screen bg-night text-white">
      <ScrollManager />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/christmas-lighting" element={<ChristmasLighting />} />
          <Route path="/permanent-lighting" element={<PermanentLighting />} />
          <Route path="/commercial-lighting" element={<CommercialLighting />} />
          <Route path="/landscape-lighting" element={<LandscapeLighting />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/reviews" element={<ReviewsPage />} />
          <Route path="/process" element={<ProcessPage />} />
          <Route path="/how-it-works" element={<Navigate to="/process" replace />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
      <MobileCallButton />
    </div>
  );
}
