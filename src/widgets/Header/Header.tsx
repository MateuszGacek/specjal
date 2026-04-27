import { NavLink, useLocation } from 'react-router-dom';
import { Menu, Phone, X } from 'lucide-react';
import { useEffect, useState } from 'react';

import { BrandMark, Container, ThemeToggle } from '@/shared/ui';

const navigationItems = [
  { to: '/', label: 'Start' },
  { to: '/menu', label: 'Menu' },
  { to: '/catering', label: 'Catering' },
  { to: '/kontakt', label: 'Kontakt' },
] as const;

export const Header = () => {
  const { pathname } = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const activeIndex = Math.max(
    0,
    navigationItems.findIndex((item) =>
      item.to === '/' ? pathname === '/' : pathname.startsWith(item.to),
    ),
  );

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-cream/95 shadow-sm backdrop-blur dark:border-white/10 dark:bg-espresso/95">
      <Container className="flex min-h-20 items-center justify-between gap-3 py-3">
        <NavLink className="flex items-center" to="/">
          <BrandMark />
        </NavLink>
        <div className="hidden flex-1 items-center justify-end gap-2 md:flex">
          <a
            className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-clay px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-ember"
            href="tel:+48500365512"
          >
            <Phone aria-hidden="true" size={16} />
            500 365 512
          </a>
          <nav
            aria-label="Główne"
            className="relative grid w-full max-w-[21rem] grid-cols-4 overflow-hidden rounded-2xl border border-ink/10 bg-white/70 p-1 dark:border-white/10 dark:bg-white/5 sm:max-w-[25rem]"
          >
            <span
              aria-hidden="true"
              className="absolute bottom-1 left-1 top-1 z-0 rounded-xl bg-clay shadow-sm transition-transform duration-300 ease-out dark:bg-coral"
              style={{
                transform: `translateX(${activeIndex * 100}%)`,
                width: `calc((100% - 0.5rem) / ${navigationItems.length})`,
              }}
            />
            {navigationItems.map((item) => (
              <NavLink
                className={({ isActive }) =>
                  [
                    'relative z-10 min-h-10 whitespace-nowrap rounded-xl px-2 py-2 text-center text-xs font-semibold uppercase tracking-normal transition-colors sm:px-3 sm:text-sm',
                    isActive
                      ? 'text-white dark:text-espresso'
                      : 'text-ink/65 hover:text-clay dark:text-white/70 dark:hover:text-white',
                  ].join(' ')
                }
                key={item.to}
                to={item.to}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <ThemeToggle />
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <a
            aria-label="Zadzwoń do Specjału"
            className="inline-flex size-11 items-center justify-center rounded-xl bg-clay text-white transition-colors hover:bg-ember"
            href="tel:+48500365512"
          >
            <Phone aria-hidden="true" size={19} />
          </a>
          <button
            aria-controls="mobile-navigation"
            aria-expanded={isMobileMenuOpen}
            aria-label={isMobileMenuOpen ? 'Zamknij menu' : 'Otwórz menu'}
            className="inline-flex size-11 items-center justify-center rounded-xl border border-ink/10 bg-white/80 text-ink transition-colors hover:border-clay hover:text-clay dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:border-coral dark:hover:text-coral"
            onClick={() => setIsMobileMenuOpen((currentValue) => !currentValue)}
            type="button"
          >
            {isMobileMenuOpen ? <X aria-hidden="true" size={21} /> : <Menu aria-hidden="true" size={21} />}
          </button>
        </div>
      </Container>

      <div
        className={[
          'grid overflow-hidden border-t border-ink/10 transition-[grid-template-rows,opacity] duration-300 ease-out dark:border-white/10 md:hidden',
          isMobileMenuOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
        ].join(' ')}
        id="mobile-navigation"
      >
        <div className="min-h-0">
          <Container className="grid gap-4 py-4">
            <nav aria-label="Menu mobilne" className="grid gap-2">
              {navigationItems.map((item) => (
                <NavLink
                  className={({ isActive }) =>
                    [
                      'flex min-h-12 items-center justify-between rounded-2xl border px-4 text-base font-semibold transition-colors',
                      isActive
                        ? 'border-clay bg-clay text-white dark:border-coral dark:bg-coral dark:text-espresso'
                        : 'border-ink/10 bg-white/75 text-ink hover:border-clay hover:text-clay dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:border-coral dark:hover:text-coral',
                    ].join(' ')
                  }
                  key={item.to}
                  to={item.to}
                >
                  {item.label}
                  <span aria-hidden="true" className="text-lg">
                    →
                  </span>
                </NavLink>
              ))}
            </nav>

            <div className="grid gap-3 rounded-3xl border border-ink/10 bg-white/75 p-4 dark:border-white/10 dark:bg-white/5">
              <p className="text-sm font-semibold text-ink/60 dark:text-white/60">
                Najszybciej zamówisz telefonicznie.
              </p>
              <div className="grid grid-cols-[1fr_auto] gap-3">
                <a
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-clay px-4 text-sm font-semibold text-white"
                  href="tel:+48500365512"
                >
                  <Phone aria-hidden="true" size={17} />
                  500 365 512
                </a>
                <ThemeToggle />
              </div>
            </div>
          </Container>
        </div>
      </div>
    </header>
  );
};
