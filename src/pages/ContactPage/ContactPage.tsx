import { Clock, Mail, MapPin, Phone } from 'lucide-react';

import { Card, Container, Typography } from '@/shared/ui';

export const ContactPage = () => {
  return (
    <Container className="grid gap-10 py-12 sm:py-16 lg:grid-cols-[1fr_460px] lg:py-20">
      <section className="grid content-start gap-6">
        <div className="grid gap-4">
          <span className="w-fit rounded-full bg-clay/10 px-3 py-1 text-sm font-semibold text-clay dark:bg-coral/10 dark:text-coral">
            Kontakt i dojazd
          </span>
          <Typography variant="h1">Kontakt</Typography>
          <Typography variant="body">
            Zamówienia, dowóz, catering i koryta najlepiej ustalać telefonicznie. Bistro mieści się
            przy ulicy Stojałowskiego 44 w Bielsku-Białej.
          </Typography>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          <a
            className="hover-lift group flex min-h-28 items-start gap-3 rounded-2xl border border-ink/10 bg-white p-5 shadow-sm transition-colors hover:border-clay/40 hover:bg-clay/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay dark:border-white/10 dark:bg-white/5 dark:hover:border-coral/50 dark:hover:bg-coral/10"
            href="tel:+48500365512"
            aria-label="Zadzwoń do Specjał pod numer +48 500 365 512"
          >
            <Phone
              aria-hidden="true"
              className="mt-1 text-clay transition-transform group-hover:scale-110 dark:text-coral"
              size={20}
            />
            <div>
              <p className="font-semibold text-ink dark:text-white">Telefon</p>
              <p className="text-ink/75 transition-colors group-hover:text-clay dark:text-white/75 dark:group-hover:text-coral">
                +48 500 365 512
              </p>
              <p className="mt-2 text-xs font-semibold uppercase tracking-[0.16em] text-clay/80 dark:text-coral/80">
                Tapnij, żeby zadzwonić
              </p>
            </div>
          </a>
          <a
            className="hover-lift group flex min-h-28 items-start gap-3 rounded-2xl border border-ink/10 bg-white p-5 shadow-sm transition-colors hover:border-clay/40 hover:bg-clay/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay dark:border-white/10 dark:bg-white/5 dark:hover:border-coral/50 dark:hover:bg-coral/10"
            href="mailto:specjal.kuchniapolska@gmail.com"
            aria-label="Napisz email do Specjał"
          >
            <Mail
              aria-hidden="true"
              className="mt-1 text-clay transition-transform group-hover:scale-110 dark:text-coral"
              size={20}
            />
            <div>
              <p className="font-semibold text-ink dark:text-white">E-mail</p>
              <p className="break-all text-ink/75 transition-colors group-hover:text-clay dark:text-white/75 dark:group-hover:text-coral">
                specjal.kuchniapolska@gmail.com
              </p>
              <p className="mt-2 text-xs font-semibold uppercase tracking-[0.16em] text-clay/80 dark:text-coral/80">
                Tapnij, żeby napisać
              </p>
            </div>
          </a>
          <Card className="hover-lift flex items-start gap-3">
            <MapPin aria-hidden="true" className="mt-1 text-clay dark:text-coral" size={20} />
            <div>
              <p className="font-semibold text-ink dark:text-white">Adres</p>
              <p className="text-ink/75 dark:text-white/75">
                Ul. Stojałowskiego 44, 43-300 Bielsko-Biała
              </p>
            </div>
          </Card>
          <Card className="hover-lift flex items-start gap-3">
            <Clock aria-hidden="true" className="mt-1 text-clay dark:text-coral" size={20} />
            <div>
              <p className="font-semibold text-ink dark:text-white">Godziny otwarcia</p>
              <p className="text-ink/75 dark:text-white/75">
                pon-pt 9:00-17:00, sobota 10:00-13:00
              </p>
            </div>
          </Card>
        </div>

        <a
          className="inline-flex w-fit items-center gap-2 rounded-md bg-ink px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-ink/85 dark:bg-white dark:text-ink dark:hover:bg-white/90"
          href="https://www.google.com/maps/search/?api=1&query=Ul.%20Stoja%C5%82owskiego%2044%2043-300%20Bielsko-Bia%C5%82a"
          rel="noreferrer"
          target="_blank"
        >
          <MapPin aria-hidden="true" size={16} />
          Otwórz mapę
        </a>

        <a
          className="hover-lift grid min-h-72 content-between rounded-2xl border border-ink/10 bg-[linear-gradient(135deg,#fff3df_0%,#f8ddac_45%,#d9902f_100%)] p-6 text-ink shadow-sm dark:border-white/10 dark:bg-[linear-gradient(135deg,#2d201b_0%,#3b241b_45%,#a85f24_100%)] dark:text-white"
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
            <p className="mt-4 text-sm font-semibold text-ink/70 dark:text-white/75">
              Kliknij, żeby wyznaczyć trasę.
            </p>
          </div>
        </a>
      </section>

      <aside className="grid content-start gap-4 rounded-3xl border border-ink/10 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/5">
        <div className="grid gap-2">
          <span className="w-fit rounded-full bg-honey/20 px-3 py-1 text-sm font-semibold text-ember dark:bg-honey/15 dark:text-honey">
            Zamówienia i catering
          </span>
          <Typography variant="h2">Ustal szczegóły od razu</Typography>
          <Typography variant="small">
            Przy daniach dnia, większych zamówieniach i cateringu najlepiej szybko potwierdzić
            dostępność, godzinę odbioru i liczbę porcji.
          </Typography>
        </div>

        <div className="grid gap-3">
          <a
            className="group flex min-h-12 items-center justify-center gap-2 rounded-xl bg-clay px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-ember focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay dark:bg-coral dark:hover:bg-ember"
            href="tel:+48500365512"
            aria-label="Zadzwoń i zamów jedzenie"
          >
            <Phone aria-hidden="true" size={17} />
            Zadzwoń i zamów
          </a>
          <a
            className="group flex min-h-12 items-center justify-center gap-2 rounded-xl border border-ink/15 bg-white px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-clay hover:text-clay focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay dark:border-white/15 dark:bg-white/10 dark:text-white dark:hover:border-coral dark:hover:text-coral"
            href="mailto:specjal.kuchniapolska@gmail.com"
            aria-label="Wyślij wiadomość email do Specjał"
          >
            <Mail aria-hidden="true" size={17} />
            Napisz e-mail
          </a>
        </div>

        <div className="rounded-2xl bg-cream p-5 dark:bg-white/10">
          <p className="font-semibold text-ink dark:text-white">Co warto przygotować?</p>
          <ul className="mt-3 grid gap-2 text-sm text-ink/75 dark:text-white/75">
            <li>Termin odbioru lub dowozu.</li>
            <li>Liczbę porcji albo liczbę gości.</li>
            <li>Informację, czy chodzi o obiad, catering czy koryto.</li>
          </ul>
        </div>

        <div className="grid gap-3 text-sm text-ink/75 dark:text-white/75">
          <p className="flex items-start gap-2">
            <Clock aria-hidden="true" className="mt-0.5 text-clay dark:text-coral" size={16} />
            Pon-pt 9:00-17:00, sobota 10:00-13:00
          </p>
          <p className="flex items-start gap-2">
            <MapPin aria-hidden="true" className="mt-0.5 text-clay dark:text-coral" size={16} />
            Stojałowskiego 44, Bielsko-Biała
          </p>
        </div>
      </aside>
    </Container>
  );
};
