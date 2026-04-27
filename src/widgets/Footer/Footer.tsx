import { ArrowRight, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

import { BrandMark, Button, Container, Typography } from '@/shared/ui';

const footerLinks = [
  { label: 'Start', to: '/' },
  { label: 'Menu', to: '/menu' },
  { label: 'Catering', to: '/catering' },
  { label: 'Kontakt', to: '/kontakt' },
] as const;

const offerLinks = [
  { label: 'Dania dnia', to: '/menu' },
  { label: 'Pierogi domowe', to: '/menu' },
  { label: 'Koryta na imprezy', to: '/catering' },
  { label: 'Obiady dla firm', to: '/menu' },
] as const;

export const Footer = () => {
  return (
    <footer className="relative overflow-hidden bg-espresso text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(217,103,77,0.22),transparent_32%),radial-gradient(circle_at_85%_20%,rgba(201,131,43,0.18),transparent_34%)]" />
      <Container className="relative grid gap-10 py-12 sm:py-16">
        <section className="grid gap-6 rounded-3xl border border-white/10 bg-white/[0.06] p-6 shadow-2xl backdrop-blur sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div className="grid max-w-2xl gap-3">
            <BrandMark inverted />
            <h2 className="font-display text-3xl font-semibold leading-tight text-white sm:text-4xl">
              Domowy obiad, catering albo koryto na imprezę?
            </h2>
            <p className="text-base leading-7 text-white/70">
              Najszybciej ustalimy wszystko telefonicznie: co dziś gotujemy, na kiedy przygotować
              zamówienie i ile jedzenia będzie w sam raz.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <a href="tel:+48500365512">
              <Button className="bg-cream text-espresso hover:bg-white" variant="secondary">
                <Phone aria-hidden="true" size={16} />
                Zadzwoń teraz
              </Button>
            </a>
            <Link to="/menu">
              <Button className="border-white/20 bg-white/10 text-white hover:border-white/45 hover:text-white" variant="secondary">
                Menu
                <ArrowRight aria-hidden="true" size={16} />
              </Button>
            </Link>
          </div>
        </section>

        <section className="grid gap-8 md:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.9fr_1.1fr]">
          <div className="grid content-start gap-4">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-coral">Specjał Kuchnia Polska</p>
            <Typography className="text-white/70" variant="body">
              Lokalne bistro w Bielsku-Białej. Dania dnia, pierogi, krokiety, gołąbki, obiady na
              wynos, koryta i catering na spotkania rodzinne oraz firmowe.
            </Typography>
          </div>

          <div className="grid content-start gap-3">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-white/45">Strona</p>
            <nav aria-label="Stopka - strona" className="grid gap-2">
              {footerLinks.map((link) => (
                <Link className="text-sm font-semibold text-white/70 transition-colors hover:text-coral" key={link.to} to={link.to}>
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="grid content-start gap-3">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-white/45">Oferta</p>
            <nav aria-label="Stopka - oferta" className="grid gap-2">
              {offerLinks.map((link) => (
                <Link className="text-sm font-semibold text-white/70 transition-colors hover:text-coral" key={link.label} to={link.to}>
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="grid content-start gap-3">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-white/45">Kontakt</p>
            <div className="grid gap-3 text-sm font-semibold text-white/70">
              <a className="flex items-start gap-2 transition-colors hover:text-coral" href="tel:+48500365512">
                <Phone aria-hidden="true" className="mt-0.5 shrink-0 text-coral" size={16} />
                +48 500 365 512
              </a>
              <a
                className="flex items-start gap-2 break-all transition-colors hover:text-coral"
                href="mailto:specjal.kuchniapolska@gmail.com"
              >
                <Mail aria-hidden="true" className="mt-0.5 shrink-0 text-coral" size={16} />
                specjal.kuchniapolska@gmail.com
              </a>
              <span className="flex items-start gap-2">
                <Clock aria-hidden="true" className="mt-0.5 shrink-0 text-coral" size={16} />
                pon-pt 9:00-17:00, sobota 10:00-13:00
              </span>
              <a
                className="flex items-start gap-2 transition-colors hover:text-coral"
                href="https://www.google.com/maps/search/?api=1&query=Ul.%20Stoja%C5%82owskiego%2044%2043-300%20Bielsko-Bia%C5%82a"
                rel="noreferrer"
                target="_blank"
              >
                <MapPin aria-hidden="true" className="mt-0.5 shrink-0 text-coral" size={16} />
                Stojałowskiego 44, Bielsko-Biała
              </a>
            </div>
          </div>
        </section>

        <section className="flex flex-col gap-3 border-t border-white/10 pt-6 text-sm font-semibold text-white/45 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Specjał Paweł Prusak. Domowe obiady w Bielsku-Białej.</p>
          <p>Menu, catering i zamówienia najlepiej potwierdzić telefonicznie.</p>
        </section>
      </Container>
    </footer>
  );
};
