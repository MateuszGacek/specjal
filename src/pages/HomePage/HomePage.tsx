import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CalendarCheck,
  ChevronLeft,
  ChevronRight,
  Clock,
  Maximize2,
  MapPin,
  MessageSquareQuote,
  Phone,
  Star,
  Truck,
  Users,
  X,
} from 'lucide-react';

import { BrandMark, Button, Card, Container, Typography } from '@/shared/ui';
import { publicAsset } from '@/shared/lib/assets';

const offerItems = [
  {
    title: 'Pierogi',
    image: 'old-site-assets/img/pics/bs-1.jpg',
    alt: 'Pierogi domowe w Bistro Specjał',
    description:
      'Ręcznie klejone, domowe, z nadzieniem jak w klasycznej polskiej kuchni.',
    cta: 'Zobacz menu',
    to: '/menu',
  },
  {
    title: 'Krokiety i gołąbki',
    image: 'old-site-assets/img/pics/bs-3.jpg',
    alt: 'Domowe krokiety i gołąbki',
    description:
      'Proste, sycące obiady na co dzień: świeże, konkretne i bez kombinowania.',
    cta: 'Sprawdź dania',
    to: '/menu',
  },
  {
    title: 'Koryta na imprezy',
    image: 'old-site-assets/img/pics/bs-4.jpg',
    alt: 'Koryta mięsne na imprezy',
    description:
      'Zestawy mięsne na chrzciny, komunie, parapetówki i spotkania firmowe.',
    cta: 'Zapytaj o koryto',
    to: '/catering',
  },
  {
    title: 'Catering',
    image: 'old-site-assets/img/pics/b7.jpg',
    alt: 'Catering Specjał na spotkania rodzinne i firmowe',
    description: 'Obsługa większych spotkań, bankietów i wydarzeń plenerowych.',
    cta: 'Sprawdź catering',
    to: '/catering',
  },
] as const;

const stats = [
  { label: 'Gotujemy od', value: '2013' },
  { label: 'Danie dnia', value: '24 zł' },
  { label: 'Dowóz od 50 zł', value: '5 zł' },
] as const;

const dailyItems = [
  { name: 'Zupa dnia', description: 'Codziennie świeża, domowa zupa.', price: '8 zł' },
  { name: 'Danie dnia', description: 'Pełny obiad w rozsądnej cenie.', price: '24 zł' },
  { name: 'Pierogi', description: 'Ręcznie lepione, dostępne zależnie od dnia.', price: 'od 24 zł' },
] as const;

const testimonials = [
  {
    quote: 'Domowy smak, szybka obsługa i porcje, po których człowiek wychodzi najedzony.',
    author: 'Klient bistro',
  },
  {
    quote: 'Dobre miejsce na codzienny obiad. Prosto, świeżo i konkretnie.',
    author: 'Stały gość',
  },
  {
    quote: 'Koryta sprawdziły się na rodzinnej imprezie, wszystko było gotowe na czas.',
    author: 'Zamówienie cateringowe',
  },
] as const;

const galleryImages = [
  {
    src: 'old-site-assets/img/pics/b3.jpg',
    alt: 'Domowy obiad z frytkami i surówką',
    width: 931,
    height: 678,
  },
  {
    src: 'old-site-assets/img/pics/b4.jpg',
    alt: 'Świeżo przygotowany obiad domowy',
    width: 909,
    height: 678,
  },
  {
    src: 'old-site-assets/img/pics/b5.jpg',
    alt: 'Danie obiadowe Bistro Specjał',
    width: 984,
    height: 678,
  },
  {
    src: 'old-site-assets/img/pics/bs-2.jpg',
    alt: 'Mięsa i domowe dodatki',
    width: 200,
    height: 200,
  },
] as const;

export const HomePage = () => {
  const [activeGalleryIndex, setActiveGalleryIndex] = useState<number | null>(null);
  const activeGalleryImage =
    activeGalleryIndex === null ? null : galleryImages[activeGalleryIndex];

  const showPreviousGalleryImage = () => {
    setActiveGalleryIndex((currentIndex) => {
      if (currentIndex === null) {
        return currentIndex;
      }

      return currentIndex === 0 ? galleryImages.length - 1 : currentIndex - 1;
    });
  };

  const showNextGalleryImage = () => {
    setActiveGalleryIndex((currentIndex) => {
      if (currentIndex === null) {
        return currentIndex;
      }

      return currentIndex === galleryImages.length - 1 ? 0 : currentIndex + 1;
    });
  };

  useEffect(() => {
    if (activeGalleryIndex === null) {
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveGalleryIndex(null);
        return;
      }

      if (event.key === 'ArrowLeft') {
        showPreviousGalleryImage();
        return;
      }

      if (event.key === 'ArrowRight') {
        showNextGalleryImage();
      }
    };

    window.addEventListener('keydown', closeOnEscape);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, [activeGalleryIndex]);

  return (
    <div className="grid gap-0">
      <section className="relative overflow-hidden bg-ink text-white">
        <img
          alt="Domowy obiad ze starej strony Specjał"
          className="absolute inset-0 h-full w-full object-cover"
          decoding="async"
          height={678}
          src={publicAsset('old-site-assets/img/pics/b3.jpg')}
          width={931}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-espresso/90 via-espresso/65 to-espresso/25" />
        <Container className="relative grid min-h-[calc(100svh-80px)] content-center gap-8 py-12 sm:py-16">
          <div className="reveal-section grid max-w-3xl gap-6">
            <div className="w-fit rounded-3xl border border-white/15 bg-white/10 p-4 shadow-2xl backdrop-blur">
              <BrandMark inverted />
            </div>
            <div className="grid gap-4">
              <Typography className="text-white" variant="h1">
                Domowe obiady w Bielsku-Białej
              </Typography>
              <Typography className="max-w-2xl text-white/85" variant="body">
                Codziennie świeże dania, pierogi, krokiety, gołąbki i catering na imprezy. Prosto,
                domowo, lokalnie i bez czekania na skomplikowane menu.
              </Typography>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/menu">
                <Button>
                  Zobacz dzisiejsze menu
                  <ArrowRight aria-hidden="true" size={16} />
                </Button>
              </Link>
              <a href="tel:+48500365512">
                <Button className="bg-white text-clay hover:bg-white/90" variant="secondary">
                  <Phone aria-hidden="true" size={16} />
                  Zadzwoń i zamów
                </Button>
              </a>
            </div>
            <div className="grid gap-2 text-sm font-semibold text-white/85 sm:flex sm:flex-wrap">
              <span className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2">
                <Clock aria-hidden="true" size={16} />
                pon-pt 9:00-17:00
              </span>
              <span className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2">
                <MapPin aria-hidden="true" size={16} />
                Stojałowskiego 44
              </span>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-b border-ink/10 bg-white/80 py-6 dark:border-white/10 dark:bg-white/5">
        <Container className="grid gap-4 md:grid-cols-3">
          {stats.map((item) => (
            <div
              className="hover-lift rounded-2xl border border-ink/10 bg-linen/60 p-5 dark:border-white/10 dark:bg-white/5"
              key={item.label}
            >
              <Typography variant="small">{item.label}</Typography>
              <p className="mt-1 font-display text-2xl font-semibold text-ink dark:text-white">
                {item.value}
              </p>
            </div>
          ))}
        </Container>
      </section>

      <Container className="grid gap-16 py-14 sm:py-20">
        <section className="reveal-section grid gap-6 lg:grid-cols-[1fr_420px] lg:items-center">
          <div className="grid gap-4">
            <Typography variant="h2">Dania dnia</Typography>
            <Typography variant="body">
              Najszybsza decyzja na obiad: zupa, danie dnia i domowe klasyki. Ceny są widoczne od
              razu, a zamówienie najlepiej potwierdzić telefonicznie.
            </Typography>
            <div className="grid gap-3">
              {dailyItems.map((item) => (
                <div
                  className="hover-lift grid gap-2 rounded-lg border border-ink/10 bg-white p-4 dark:border-white/10 dark:bg-white/5 sm:grid-cols-[1fr_auto] sm:items-center"
                  key={item.name}
                >
                  <div>
                    <p className="font-semibold text-ink dark:text-white">{item.name}</p>
                    <Typography variant="small">{item.description}</Typography>
                  </div>
                  <span className="text-lg font-bold text-clay dark:text-coral">{item.price}</span>
                </div>
              ))}
            </div>
          </div>
          <Card className="hover-lift grid gap-4 bg-clay text-white shadow-xl dark:bg-cocoa">
            <Typography className="text-white/80" variant="small">
              Zamów już teraz
            </Typography>
            <p className="font-display text-3xl font-semibold">To jak? Dzwonisz?</p>
            <a className="text-2xl font-bold" href="tel:+48500365512">
              +48 500 365 512
            </a>
            <div className="grid gap-2 text-sm text-white/85">
              <span className="flex items-center gap-2">
                <Clock aria-hidden="true" size={16} />
                pon-pt 9:00-17:00, sobota 10:00-13:00
              </span>
              <span className="flex items-center gap-2">
                <Truck aria-hidden="true" size={16} />
                Wynos i dowóz do domu lub firmy
              </span>
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <a href="tel:+48500365512">
                <Button className="bg-white text-clay hover:bg-white/90" variant="secondary">
                  Zadzwoń i zamów
                </Button>
              </a>
              <Link to="/menu">
                <Button className="border-white/25 text-white hover:border-white hover:text-white" variant="secondary">
                  Menu
                </Button>
              </Link>
            </div>
          </Card>
        </section>

        <section className="reveal-section grid gap-6">
          <div className="grid max-w-2xl gap-3">
            <Typography variant="h2">Menu i oferta</Typography>
            <Typography variant="body">
              Krótkie kategorie zamiast przeładowanej listy. Użytkownik od razu widzi, co może
              zamówić na obiad, a co na imprezę.
            </Typography>
          </div>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {offerItems.map((item) => (
              <Card className="hover-lift overflow-hidden p-0" key={item.title}>
                <img
                  alt={item.alt}
                  className="h-44 w-full object-cover"
                  decoding="async"
                  height={200}
                  loading="lazy"
                  src={publicAsset(item.image)}
                  width={200}
                />
                <div className="grid gap-2 p-5">
                  <h3 className="font-display text-2xl font-semibold text-ink dark:text-white">
                    {item.title}
                  </h3>
                  <Typography variant="small">{item.description}</Typography>
                  <Link className="mt-2 text-sm font-semibold text-clay dark:text-coral" to={item.to}>
                    {item.cta}
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        </section>

        <section className="reveal-section grid gap-8 rounded-3xl bg-ink p-6 text-white dark:bg-cocoa sm:p-8 lg:grid-cols-[380px_1fr] lg:items-center">
          <img
            alt="Catering i koryta Specjał"
            className="aspect-[4/3] w-full rounded-md object-cover"
            decoding="async"
            loading="lazy"
            src={publicAsset('old-site-assets/img/pics/b7.jpg')}
          />
          <div className="grid gap-4">
            <Typography className="text-white" variant="h2">
              Catering i koryta na imprezy
            </Typography>
            <Typography className="text-white/75" variant="body">
              Chrzciny, komunie, parapetówki, spotkania firmowe i plenerowe. Przygotujemy koryta
              mięsne, domowe dodatki i catering dopasowany do liczby osób.
            </Typography>
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-md bg-white/10 p-3">
                <Users aria-hidden="true" className="mb-2 text-coral" size={20} />
                <p className="text-sm font-semibold">Małe i większe grupy</p>
              </div>
              <div className="rounded-md bg-white/10 p-3">
                <CalendarCheck aria-hidden="true" className="mb-2 text-coral" size={20} />
                <p className="text-sm font-semibold">Termin do ustalenia</p>
              </div>
              <div className="rounded-md bg-white/10 p-3">
                <Truck aria-hidden="true" className="mb-2 text-coral" size={20} />
                <p className="text-sm font-semibold">Dowóz i odbiór</p>
              </div>
            </div>
            <Link to="/catering">
              <Button>Sprawdź catering</Button>
            </Link>
          </div>
        </section>

        <section className="reveal-section grid gap-8 lg:grid-cols-[1fr_360px]">
          <div className="grid gap-4">
            <Typography variant="h2">O nas</Typography>
            <Typography variant="body">
              Specjał działa na bielskim rynku od 1 maja 2013 roku. Gotujemy kuchnię domową:
              wyrazistą, świeżą i w rozsądnej cenie.
            </Typography>
            <Typography variant="body">
              Specjalizujemy się w ręcznie klejonych pierogach. W ofercie są też krokiety, gołąbki,
              placki, łazanki, bigos, surówki i dania na wynos.
            </Typography>
          </div>
          <Card className="hover-lift grid content-start gap-4">
            <p className="font-display text-4xl font-semibold text-clay dark:text-coral">12+</p>
            <p className="font-semibold text-ink dark:text-white">lat domowego gotowania</p>
            <Typography variant="small">
              Liczy się szybka decyzja, świeży obiad i prosty kontakt, nie rozbudowana oprawa
              restauracyjna.
            </Typography>
          </Card>
        </section>

        <section className="reveal-section grid gap-6">
          <div className="grid max-w-2xl gap-3">
            <Typography variant="h2">Opinie klientów</Typography>
            <Typography variant="body">
              Krótkie, wiarygodne opinie wzmacniają decyzję przed telefonem lub zamówieniem
              cateringu.
            </Typography>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {testimonials.map((testimonial) => (
              <Card className="hover-lift grid content-start gap-4" key={testimonial.author}>
                <MessageSquareQuote aria-hidden="true" className="text-clay dark:text-coral" size={24} />
                <Typography variant="body">“{testimonial.quote}”</Typography>
                <div>
                  <div className="flex items-center gap-1 text-clay dark:text-coral">
                    <Star aria-hidden="true" fill="currentColor" size={15} />
                    <Star aria-hidden="true" fill="currentColor" size={15} />
                    <Star aria-hidden="true" fill="currentColor" size={15} />
                    <Star aria-hidden="true" fill="currentColor" size={15} />
                    <Star aria-hidden="true" fill="currentColor" size={15} />
                  </div>
                  <p className="mt-2 text-sm font-semibold text-ink dark:text-white">
                    {testimonial.author}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </section>

        <section className="reveal-section grid gap-6">
          <div className="grid max-w-2xl gap-3">
            <Typography variant="h2">Galeria</Typography>
            <Typography variant="body">
              Zdjęcia jedzenia powinny być duże, jasne i prawdziwe. Lepiej pokazać kilka konkretnych
              dań niż wiele małych, przypadkowych miniaturek.
            </Typography>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {galleryImages.map((image, index) => (
              <button
                aria-label={`Powiększ zdjęcie: ${image.alt}`}
                className="hover-lift group relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-ink text-left shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay"
                key={image.src}
                onClick={() => setActiveGalleryIndex(index)}
                style={{ animationDelay: `${index * 80}ms` }}
                type="button"
              >
                <img
                  alt={image.alt}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  decoding="async"
                  height={image.height}
                  loading="lazy"
                  src={publicAsset(image.src)}
                  width={image.width}
                />
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-ink/85 to-transparent p-4 text-white opacity-100">
                  <span className="text-sm font-semibold leading-tight">{image.alt}</span>
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white/15 backdrop-blur transition-colors group-hover:bg-white/25">
                    <Maximize2 aria-hidden="true" size={17} />
                  </span>
                </span>
              </button>
            ))}
          </div>
        </section>

        <section className="reveal-section grid gap-6 rounded-lg border border-ink/10 bg-white p-6 dark:border-white/10 dark:bg-white/5 sm:p-8 lg:grid-cols-[1fr_420px] lg:items-center">
          <div className="grid gap-4">
            <Typography variant="h2">Kontakt i lokalizacja</Typography>
            <Typography variant="body">
              Najważniejsze dane powinny być widoczne bez szukania: telefon, adres, godziny i trasa.
            </Typography>
            <div className="grid gap-3 text-sm font-semibold text-ink dark:text-white">
              <a className="flex items-center gap-2" href="tel:+48500365512">
                <Phone aria-hidden="true" className="text-clay dark:text-coral" size={18} />
                +48 500 365 512
              </a>
              <span className="flex items-center gap-2">
                <Clock aria-hidden="true" className="text-clay dark:text-coral" size={18} />
                pon-pt 9:00-17:00, sobota 10:00-13:00
              </span>
              <span className="flex items-center gap-2">
                <MapPin aria-hidden="true" className="text-clay dark:text-coral" size={18} />
                Ul. Stojałowskiego 44, 43-300 Bielsko-Biała
              </span>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href="tel:+48500365512">
                <Button>Zadzwoń</Button>
              </a>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Ul.%20Stoja%C5%82owskiego%2044%2043-300%20Bielsko-Bia%C5%82a"
                rel="noreferrer"
                target="_blank"
              >
                <Button variant="secondary">Wyznacz trasę</Button>
              </a>
            </div>
          </div>
          <a
            className="hover-lift grid min-h-72 content-between rounded-lg border border-ink/10 bg-[linear-gradient(135deg,#fff3df_0%,#f8ddac_45%,#d9902f_100%)] p-5 text-ink dark:border-white/10 dark:bg-[linear-gradient(135deg,#2d201b_0%,#3b241b_45%,#a85f24_100%)] dark:text-white"
            href="https://www.google.com/maps/search/?api=1&query=Ul.%20Stoja%C5%82owskiego%2044%2043-300%20Bielsko-Bia%C5%82a"
            rel="noreferrer"
            target="_blank"
          >
            <div className="w-fit rounded-full bg-white/85 p-3 text-clay shadow-sm dark:bg-black/25 dark:text-coral">
              <MapPin aria-hidden="true" size={28} />
            </div>
            <div>
              <p className="font-display text-2xl font-semibold">Specjał Paweł Prusak</p>
              <p className="mt-2 text-sm font-semibold">Stojałowskiego 44, Bielsko-Biała</p>
            </div>
          </a>
        </section>
      </Container>

      {activeGalleryImage ? (
        <div
          aria-label="Pełnoekranowy podgląd zdjęcia z galerii"
          aria-modal="true"
          className="fixed inset-0 z-50 grid place-items-center bg-ink/95 p-4 backdrop-blur-sm sm:p-6"
          onClick={() => setActiveGalleryIndex(null)}
          role="dialog"
        >
          <button
            aria-label="Zamknij podgląd zdjęcia"
            className="absolute right-4 top-4 z-10 grid size-12 place-items-center rounded-full bg-white text-ink shadow-lg transition-colors hover:bg-cream focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:right-6 sm:top-6"
            onClick={() => setActiveGalleryIndex(null)}
            type="button"
          >
            <X aria-hidden="true" size={22} />
          </button>
          <button
            aria-label="Poprzednie zdjęcie"
            className="absolute left-3 top-1/2 z-10 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-ink shadow-lg transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:left-6 sm:size-14"
            onClick={(event) => {
              event.stopPropagation();
              showPreviousGalleryImage();
            }}
            type="button"
          >
            <ChevronLeft aria-hidden="true" size={26} />
          </button>
          <button
            aria-label="Następne zdjęcie"
            className="absolute right-3 top-1/2 z-10 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-ink shadow-lg transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:right-6 sm:size-14"
            onClick={(event) => {
              event.stopPropagation();
              showNextGalleryImage();
            }}
            type="button"
          >
            <ChevronRight aria-hidden="true" size={26} />
          </button>
          <figure
            className="grid max-h-[92svh] w-full max-w-6xl gap-4 px-10 sm:px-16"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              alt={activeGalleryImage.alt}
              className="max-h-[78svh] w-full rounded-3xl object-contain shadow-2xl"
              decoding="async"
              height={activeGalleryImage.height}
              src={publicAsset(activeGalleryImage.src)}
              width={activeGalleryImage.width}
            />
            <figcaption className="mx-auto max-w-2xl rounded-full bg-white/10 px-5 py-3 text-center text-sm font-semibold text-white backdrop-blur">
              {activeGalleryImage.alt}{' '}
              <span className="text-white/55">
                {(activeGalleryIndex ?? 0) + 1}/{galleryImages.length}
              </span>
            </figcaption>
          </figure>
        </div>
      ) : null}
    </div>
  );
};
