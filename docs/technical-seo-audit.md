# Technical SEO Audit: Specjał Kuchnia Polska

Zakres: https://www.obiadyspecjal.pl/

## Problemy wykryte przed wdrożeniem

- `index.html` miał ogólny title i description, bez fraz lokalnych i bez unikalnej propozycji wartości.
- Brak Open Graph, Twitter Cards i theme-color.
- Brak canonical URL.
- Brak `robots.txt` i `sitemap.xml`.
- Brak manifestu PWA i pełnego zestawu favicon.
- Brak JSON-LD dla restauracji / lokalnego biznesu.
- Brak osobnej trasy `/catering`, mimo że catering jest jedną z najważniejszych usług SEO.
- Część obrazów nie miała opisowych `alt`, stałych wymiarów ani jasnego statusu dekoracyjny/contentowy.
- SPA w Vite wymaga fallback route na hostingu, inaczej bezpośrednie wejście na `/menu`, `/catering`, `/kontakt` może zwracać 404.
- Meta per route w SPA nie była aktualizowana po przejściach między podstronami.

## Wdrożone poprawki

- Dodano SEO title i description dla strony głównej.
- Dodano Open Graph i Twitter Cards.
- Dodano canonical dla strony głównej oraz dynamiczną aktualizację canonical po stronie klienta.
- Dodano `robots.txt`.
- Dodano `sitemap.xml` z URL: `/`, `/menu`, `/catering`, `/kontakt`.
- Dodano `site.webmanifest`.
- Dodano komplet ikon:
  - `favicon.ico`
  - `favicon-16x16.png`
  - `favicon-32x32.png`
  - `apple-touch-icon.png`
  - `android-chrome-192x192.png`
  - `android-chrome-512x512.png`
- Dodano JSON-LD dla `Restaurant` i `LocalBusiness`.
- Dodano nową trasę `/catering`.
- Dodano fallback routing:
  - `.htaccess` dla Apache
  - `_redirects` dla Netlify-like hostingów
- Dodano `SeoMetadata`, który aktualizuje title, description, OG i canonical dla tras SPA.
- Uzupełniono alty i wymiary obrazów.
- Dodano preload dla obrazu hero wspierającego LCP.
- Utrzymano mobile sticky CTA jako element mobile SEO/UX.

## Dane strukturalne

JSON-LD zawiera:

- nazwa firmy
- adres
- telefon
- e-mail
- kuchnia
- zakres cen
- godziny otwarcia
- współrzędne geo
- URL menu
- obszar działania

Współrzędne użyte w schema:

- latitude: `49.8215107`
- longitude: `19.0533808`

## Rekomendacje dalsze

- Najlepszy kolejny krok SEO to migracja do Next.js App Router lub Astro, żeby `/menu`, `/catering`, `/kontakt` miały SSR/SSG HTML już w pierwszej odpowiedzi serwera.
- Dodać realne aktualizowanie „Dania dnia” z CMS/arkusza oraz pokazywać datę aktualizacji.
- Wygenerować dedykowany obraz OG 1200x630 zamiast używać zwykłego zdjęcia hero.
- Podmienić zdjęcia na zoptymalizowane WebP/AVIF w kilku rozmiarach.
- Dodać prawdziwe opinie z Google tylko wtedy, gdy można je potwierdzić i utrzymywać aktualnie.
- Po wdrożeniu produkcyjnym sprawdzić:
  - Google Search Console
  - PageSpeed Insights
  - Rich Results Test
  - Mobile Friendly Test
  - czy bezpośrednie wejście na `/menu`, `/catering`, `/kontakt` zwraca `200`

## Ważna uwaga techniczna

Projekt działa obecnie jako Vite SPA. Wdrożone poprawki znacząco poprawiają SEO techniczne, ale pełny potencjał indeksowania podstron wymaga SSR/SSG. Google zwykle renderuje JavaScript, ale statyczny HTML per route jest stabilniejszy dla SEO lokalnego.
