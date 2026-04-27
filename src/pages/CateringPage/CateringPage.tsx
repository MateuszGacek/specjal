import { CalendarCheck, Phone, Truck, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

import { publicAsset } from '@/shared/lib/assets';
import { Button, Card, Container, Typography } from '@/shared/ui';

const occasions = ['chrzciny', 'komunie', 'urodziny', 'spotkania firmowe', 'imprezy plenerowe'];

const benefits = [
  'domowe dania i koryta mięsne',
  'menu dopasowane do liczby osób',
  'kontakt bezpośrednio z lokalnym bistro',
  'możliwość odbioru lub dowozu',
];

export const CateringPage = () => {
  return (
    <Container className="grid gap-10 py-12 sm:py-16">
      <section className="grid gap-6 lg:grid-cols-[1fr_420px] lg:items-center">
        <div className="grid gap-4">
          <Typography variant="h1">Catering Bielsko-Biała i koryta na imprezy</Typography>
          <Typography variant="body">
            Organizujesz spotkanie i chcesz podać konkretne, domowe jedzenie? Przygotujemy koryta,
            pierogi, krokiety, gołąbki, zupy i dodatki dopasowane do okazji.
          </Typography>
          <div className="flex flex-wrap gap-3">
            <a href="tel:+48500365512">
              <Button>
                <Phone aria-hidden="true" size={16} />
                Zadzwoń po wycenę
              </Button>
            </a>
            <Link to="/kontakt">
              <Button variant="secondary">Dane kontaktowe</Button>
            </Link>
          </div>
        </div>
        <img
          alt="Koryto i catering Specjał na imprezy"
          className="aspect-[4/3] w-full rounded-lg object-cover shadow-sm"
          decoding="async"
          height={300}
          src={publicAsset('old-site-assets/img/pics/b7.jpg')}
          width={400}
        />
      </section>

      <section className="grid gap-5 md:grid-cols-3">
        <Card className="grid gap-3">
          <Users aria-hidden="true" className="text-clay dark:text-coral" size={24} />
          <h2 className="font-display text-2xl font-semibold text-ink dark:text-white">Dla kogo?</h2>
          <Typography variant="body">{occasions.join(', ')}.</Typography>
        </Card>
        <Card className="grid gap-3">
          <CalendarCheck aria-hidden="true" className="text-clay dark:text-coral" size={24} />
          <h2 className="font-display text-2xl font-semibold text-ink dark:text-white">Jak zamówić?</h2>
          <Typography variant="body">
            Zadzwoń, podaj termin, liczbę osób i rodzaj imprezy. Doradzimy ilości i propozycje dań.
          </Typography>
        </Card>
        <Card className="grid gap-3">
          <Truck aria-hidden="true" className="text-clay dark:text-coral" size={24} />
          <h2 className="font-display text-2xl font-semibold text-ink dark:text-white">Co oferujemy?</h2>
          <Typography variant="body">{benefits.join(', ')}.</Typography>
        </Card>
      </section>
    </Container>
  );
};
