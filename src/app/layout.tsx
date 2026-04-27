import { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';

import { SeoMetadata } from '@/shared/lib/seo';
import { Footer } from '@/widgets/Footer';
import { Header } from '@/widgets/Header';
import { MobileStickyCTA } from '@/widgets/MobileStickyCTA';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    window.requestAnimationFrame(() => {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: 'smooth',
      });
    });
  }, [pathname]);

  return null;
};

export const AppLayout = () => {
  return (
    <div className="flex min-h-screen flex-col bg-cream pb-20 text-ink transition-colors dark:bg-night dark:text-white md:pb-0">
      <SeoMetadata />
      <ScrollToTop />
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <MobileStickyCTA />
    </div>
  );
};
