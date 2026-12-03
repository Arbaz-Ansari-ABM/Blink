import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Home from './assets/pages/Home';
import PrivacyPolicy from './assets/pages/Policy';
import Terms from './assets/pages/Terms';
import Disclaimer from './assets/pages/Disclaimer';
import Setup from './assets/pages/Setup';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/terms-of-service" element={<Terms />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/disclaimer" element={<Disclaimer />} />
        <Route path="/app-setup" element={<Setup type="app" />} />
        <Route path="/extension-setup" element={<Setup type="extension" />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </>
  );
}
