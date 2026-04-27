import {
  Beef,
  BriefcaseBusiness,
  CalendarCheck,
  Clock,
  Home,
  Phone,
  Soup,
  Sparkles,
  Truck,
  Utensils,
} from 'lucide-react';
import { Link } from 'react-router-dom';

import { useMenu } from '@/features/menu/hooks';
import { publicAsset } from '@/shared/lib/assets';
import { Button, Card, Container, Typography } from '@/shared/ui';
import { MenuList } from '@/widgets/MenuList';

const menuHighlights = [
  { label: 'Zupa dnia', value: '8 zł' },
  { label: 'Danie dnia', value: '24 zł' },
  { label: 'Dowóz od 50 zł', value: '5 zł' },
] as const;

const kitchenNotes = [
  {
    icon: Soup,
    title: 'Zupy i dania dnia',
    description:
      'Codzienny obiad zaczyna się prosto: gorąca zupa, drugie danie, surówka i dodatki. Takie jedzenie ma być szybkie, sycące i dobre na przerwę w pracy.',
  },
  {
    icon: Utensils,
    title: 'Pierogi, krokiety, gołąbki',
    description:
      'W polskiej kuchni najważniejsze są rzeczy robione po domowemu: farsz, kapusta, sos, cebulka, koperek i dania, które dobrze smakują także na wynos.',
  },
  {
    icon: Home,
    title: 'Obiad jak w domu',
    description:
      'Bez przekombinowania i bez pustych opisów. Jeśli w menu jest bigos, krokiet, pierogi albo gołąbki, chodzi o konkretny smak i porcję, po której człowiek jest najedzony.',
  },
] as const;

const popularChoices = [
  'zupa dnia',
  'danie dnia',
  'pierogi domowe',
  'krokiety',
  'gołąbki',
  'koryta na imprezy',
] as const;

const orderSteps = [
  {
    icon: Phone,
    title: 'Zadzwoń',
    description: 'Zapytaj, co dziś gotujemy i czy wybrane dania są jeszcze dostępne.',
  },
  {
    icon: Clock,
    title: 'Ustal godzinę',
    description: 'Przy odbiorze lub większym zamówieniu najlepiej podać konkretną godzinę.',
  },
  {
    icon: Truck,
    title: 'Odbierz albo zamów dowóz',
    description: 'Jedzenie przygotujemy na miejscu, na wynos albo z dowozem przy większym zamówieniu.',
  },
] as const;

export const MenuPage = () => {
  const { data: menuItems = [], isError, isLoading } = useMenu();

  return (
    <div className="grid gap-0">
      <section className="relative overflow-hidden bg-espresso text-white">
        <img
          alt="Domowe danie dnia w Bistro Specjał"
          className="absolute inset-0 h-full w-full object-cover opacity-70"
          decoding="async"
          height={678}
          src={publicAsset('old-site-assets/img/pics/b4.jpg')}
          width={909}
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(24,18,16,0.94)_0%,rgba(24,18,16,0.72)_46%,rgba(24,18,16,0.24)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-cream dark:from-night" />

        <Container className="relative grid min-h-[calc(100svh-80px)] gap-10 py-12 sm:py-16 lg:grid-cols-[1fr_430px] lg:items-center lg:py-20">
          <header className="grid max-w-3xl gap-6">
            <span className="w-fit rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-bold uppercase tracking-[0.16em] text-coral backdrop-blur">
              Menu na dziś
            </span>
            <div className="grid gap-4">
              <Typography className="text-white" variant="h1">
                Dania dnia, pierogi i kuchnia polska bez udawania
              </Typography>
              <p className="max-w-2xl text-lg leading-8 text-white/78">
                W Specjale gotujemy tak, jak ludzie naprawdę jedzą w środku dnia: gorąca zupa,
                konkretne drugie danie, pierogi, krokiety, gołąbki i obiady na wynos. Domowo, świeżo
                i po bielsku.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href="tel:+48500365512">
                <Button className="bg-cream text-espresso hover:bg-white" variant="secondary">
                  <Phone aria-hidden="true" size={16} />
                  Zadzwoń i zamów
                </Button>
              </a>
              <Link to="/catering">
                <Button className="border-white/25 bg-white/10 text-white hover:border-white/45 hover:text-white" variant="secondary">
                  Catering i koryta
                </Button>
              </Link>
            </div>
          </header>

          <aside className="rounded-[2rem] border border-white/15 bg-cream/95 p-5 text-ink shadow-2xl backdrop-blur dark:bg-cocoa/95 dark:text-white">
            <div className="mb-5 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.16em] text-clay dark:text-coral">
                  Dzisiejsze klasyki
                </p>
                <p className="mt-1 font-display text-3xl font-semibold">Szybki obiad</p>
              </div>
              <Sparkles aria-hidden="true" className="text-honey" size={28} />
            </div>
            <div className="grid gap-3">
              {menuHighlights.map((item) => (
                <div
                  className="grid grid-cols-[1fr_auto] items-center gap-4 rounded-2xl border border-ink/10 bg-white p-4 dark:border-white/10 dark:bg-white/5"
                  key={item.label}
                >
                  <span className="font-semibold text-ink/70 dark:text-white/70">{item.label}</span>
                  <span className="font-display text-2xl font-bold text-clay dark:text-coral">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-5 grid gap-2 text-sm font-semibold text-ink/65 dark:text-white/70">
              <span className="flex items-center gap-2">
                <Clock aria-hidden="true" size={16} />
                pon-pt 9:00-17:00, sobota 10:00-13:00
              </span>
              <span className="flex items-center gap-2">
                <Truck aria-hidden="true" size={16} />
                Na miejscu, na wynos i z dowozem
              </span>
            </div>
          </aside>
        </Container>
      </section>

      <Container className="grid gap-12 py-12 sm:py-16 lg:py-20">
        <section className="grid gap-6 rounded-3xl bg-white p-5 shadow-sm dark:bg-white/5 sm:p-7">
          <div className="grid gap-3 md:max-w-3xl">
            <Typography variant="h2">Kuchnia polska na co dzień</Typography>
            <Typography variant="body">
              Polska kuchnia nie musi być ciężka ani staromodna. Dobrze zrobiona jest po prostu
              konkretna: kwaśna zupa, kapusta, grzyby, majeranek, koperek, ziemniaki, sos i porządna
              porcja drugiego dania. Dlatego nasze menu skupia się na tym, co ludzie naprawdę jedzą w
              środku dnia: daniach dnia, pierogach domowych, krokietach, gołąbkach i prostych obiadach
              do pracy albo do domu.
            </Typography>
          </div>

          <div className="grid gap-4 lg:grid-cols-3">
            {kitchenNotes.map((item) => {
              const Icon = item.icon;

              return (
                <Card className="hover-lift grid gap-3 bg-linen/50 dark:bg-white/5" key={item.title}>
                  <Icon aria-hidden="true" className="text-clay dark:text-coral" size={24} />
                  <h2 className="font-display text-2xl font-semibold text-ink dark:text-white">
                    {item.title}
                  </h2>
                  <Typography variant="small">{item.description}</Typography>
                </Card>
              );
            })}
          </div>
        </section>

      <section className="grid gap-6 lg:grid-cols-[1fr_420px] lg:items-start">
        <div className="grid gap-4">
          <Typography variant="h2">Najczęściej wybierane</Typography>
          <Typography variant="body">
            Najlepiej rotują klasyki. To one najczęściej trafiają do zamówień na wynos, obiadów dla
            firm i rodzinnych zamówień po pracy. Jeśli nie wiesz, co wybrać, zadzwoń i zapytaj, co
            dziś schodzi najlepiej.
          </Typography>
          <div className="flex flex-wrap gap-2">
            {popularChoices.map((choice) => (
              <span
                className="rounded-full border border-ink/10 bg-white px-3 py-2 text-sm font-semibold text-ink/75 dark:border-white/10 dark:bg-white/5 dark:text-white/75"
                key={choice}
              >
                {choice}
              </span>
            ))}
          </div>
        </div>

        <Card className="grid gap-4 bg-ink text-white dark:bg-cocoa">
          <Beef aria-hidden="true" className="text-honey" size={26} />
          <h2 className="font-display text-2xl font-semibold">Na większy głód i większą okazję</h2>
          <Typography className="text-white/75" variant="body">
            Poza codziennym obiadem przygotowujemy też koryta i catering. To dobre rozwiązanie na
            urodziny, spotkanie firmowe albo rodzinny stół, kiedy nie chcesz gotować dla wielu osób.
          </Typography>
          <Link to="/catering">
            <Button className="w-fit bg-white text-ink hover:bg-white/90" variant="secondary">
              Sprawdź catering
            </Button>
          </Link>
        </Card>
      </section>

      <section className="grid gap-5">
        <div className="grid gap-3 md:max-w-3xl">
          <Typography variant="h2">Jak zamówić obiad?</Typography>
          <Typography variant="body">
            Menu dnia najlepiej potwierdzić telefonicznie. Dzięki temu od razu wiesz, co jest
            dostępne, na którą godzinę można odebrać jedzenie i czy dowóz będzie możliwy.
          </Typography>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {orderSteps.map((step) => {
            const Icon = step.icon;

            return (
              <Card className="hover-lift grid gap-3" key={step.title}>
                <Icon aria-hidden="true" className="text-clay dark:text-coral" size={24} />
                <h2 className="font-display text-2xl font-semibold text-ink dark:text-white">
                  {step.title}
                </h2>
                <Typography variant="small">{step.description}</Typography>
              </Card>
            );
          })}
        </div>
      </section>

      <section className="grid gap-5 rounded-3xl border border-ink/10 bg-linen/60 p-5 dark:border-white/10 dark:bg-white/5 sm:p-7 lg:grid-cols-2">
        <div className="grid content-start gap-3">
          <BriefcaseBusiness aria-hidden="true" className="text-clay dark:text-coral" size={26} />
          <Typography variant="h2">Obiady dla firm</Typography>
          <Typography variant="body">
            Jeśli pracujesz w okolicy albo zamawiasz jedzenie dla zespołu, Specjał dobrze sprawdza
            się jako codzienny punkt obiadowy. Zupa, drugie danie, pierogi czy krokiety są łatwe do
            zamówienia, odbioru i podania w pracy.
          </Typography>
          <a href="tel:+48500365512">
            <Button className="w-fit">Zadzwoń dla firmy</Button>
          </a>
        </div>
        <div className="grid content-start gap-3">
          <CalendarCheck aria-hidden="true" className="text-clay dark:text-coral" size={26} />
          <Typography variant="h2">Na rodzinny obiad i imprezę</Typography>
          <Typography variant="body">
            Pierogi, gołąbki, krokiety i koryta sprawdzają się nie tylko w tygodniu. Przy większym
            zamówieniu ustalimy ilości, termin i propozycje dań tak, żeby jedzenia było po prostu
            w sam raz.
          </Typography>
          <Link to="/catering">
            <Button className="w-fit" variant="secondary">
              Zobacz ofertę imprezową
            </Button>
          </Link>
        </div>
      </section>

        {isLoading ? <Typography variant="body">Ładowanie menu...</Typography> : null}
        {isError ? (
          <Typography className="text-clay" variant="body">
            Nie udało się pobrać menu.
          </Typography>
        ) : null}
        {!isLoading && !isError ? <MenuList items={menuItems} /> : null}
      </Container>
    </div>
  );
};
