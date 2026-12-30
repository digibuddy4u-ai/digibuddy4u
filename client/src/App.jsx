import React, { useEffect } from 'react';
import { BrowserRouter } from 'react-router-dom';
import AppRoutes from './routes/AppRoutes';
import { CustomerAuthProvider } from './context/CustomerAuthContext';
import { SiteSettingsProvider } from './context/SiteSettingsContext';
import { AddonCartProvider } from './context/AddonCartContext';
import ScrollToTop from './components/common/ScrollToTop';
import { isSantaCapSeason } from './utils/festivalConfig';

export default function App() {
  // Dynamically display the festive Santa Cap favicon in browser tabs during Dec 20 – Jan 5
  // while keeping static Google Search Central favicon tags intact in index.html.
  useEffect(() => {
    if (!isSantaCapSeason() || typeof document === 'undefined') return;
    const head = document.head;
    if (!head) return;

    // Remove static icon links in live DOM so browsers immediately show the festive Santa cap tab icon
    const existingIcons = head.querySelectorAll('link[rel="icon"], link[rel="shortcut icon"]');
    existingIcons.forEach((el) => el.remove());

    const svgIcon = document.createElement('link');
    svgIcon.rel = 'icon';
    svgIcon.type = 'image/svg+xml';
    svgIcon.href = '/favicon-santa.svg';
    head.appendChild(svgIcon);

    const pngIcon = document.createElement('link');
    pngIcon.rel = 'icon';
    pngIcon.type = 'image/png';
    pngIcon.sizes = '96x96';
    pngIcon.href = '/favicon-santa-96x96.png';
    head.appendChild(pngIcon);
  }, []);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <SiteSettingsProvider>
        <CustomerAuthProvider>
          <AddonCartProvider>
            <AppRoutes />
          </AddonCartProvider>
        </CustomerAuthProvider>
      </SiteSettingsProvider>
    </BrowserRouter>
  );
}
