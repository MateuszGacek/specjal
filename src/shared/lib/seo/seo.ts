export type SeoRoute = {
  title: string;
  description: string;
  canonical: string;
};

export const siteUrl = 'https://www.obiadyspecjal.pl';

export const defaultSeo: SeoRoute = {
  title: 'Domowe obiady Bielsko-Biała | Bistro Specjał',
  description:
    'Domowe obiady, dania dnia, pierogi i catering w Bielsku-Białej. Sprawdź menu, zadzwoń i zamów jedzenie na miejscu, na wynos lub imprezę.',
  canonical: siteUrl,
};

export const seoRoutes: Record<string, SeoRoute> = {
  '/': defaultSeo,
  '/menu': {
    title: 'Menu i dania dnia | Specjał Bielsko-Biała',
    description:
      'Sprawdź menu Bistro Specjał: dania dnia, zupa dnia, pierogi domowe, krokiety, gołąbki, koryta i catering w Bielsku-Białej.',
    canonical: `${siteUrl}/menu`,
  },
  '/catering': {
    title: 'Catering Bielsko-Biała i koryta na imprezy | Specjał',
    description:
      'Catering w Bielsku-Białej na chrzciny, komunie, spotkania firmowe i imprezy rodzinne. Koryta mięsne, domowe dania i szybka wycena telefoniczna.',
    canonical: `${siteUrl}/catering`,
  },
  '/kontakt': {
    title: 'Kontakt i lokalizacja | Specjał Bielsko-Biała',
    description:
      'Zadzwoń do Bistro Specjał, zamów domowy obiad lub zapytaj o catering. Adres: ul. Stojałowskiego 44, Bielsko-Biała.',
    canonical: `${siteUrl}/kontakt`,
  },
};
