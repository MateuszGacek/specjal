# UX/UI Audit i Redesign: Specjał

## Konkretne problemy UX/UI

### Layout

- Obecna strona zbyt mocno opiera się na pojedynczym hero i logo, a zbyt słabo na zadaniach użytkownika: menu, telefon, trasa, catering.
- Sekcja „Danie dnia” powinna być drugim najważniejszym blokiem po hero, a nie zwykłym fragmentem treści.
- Oferta cateringowa potrzebuje osobnej podstrony i mocnego bloku sprzedażowego, bo ma inną intencję niż codzienny obiad.
- Kontakt powinien być kartą decyzji: telefon, godziny, adres i trasa w jednym skanowalnym układzie.

### Hierarchia

- H1 powinien odpowiadać na intencję lokalną: „Domowe obiady w Bielsku-Białej”.
- CTA telefoniczne musi być widoczne w headerze, hero, sekcji dań dnia i sticky mobile.
- Ceny dań dnia powinny być wyróżnione jako dane decyzyjne, nie schowane w tekście.

### Spacing i sizing

- Mały radius i ciasne karty dawały wrażenie prostego szablonu. Redesign używa kart 16px+ i większych odstępów.
- Sekcje powinny mieć rytm 48-96px, z mniejszym spacingiem na mobile i większym na desktop.
- Przyciski muszą mieć min. 44px wysokości, żeby były wygodne na telefonie.

### Grid

- Desktop wymaga max-width ok. 1280px i gridu 2-4 kolumny.
- Menu najlepiej działa w 2 kolumnach na desktop i 1 kolumnie na mobile.
- Oferta powinna być 4-kartowym gridem na desktop, 2 kolumny na tablet, 1 kolumna na mobile.

### Typografia

- Nagłówki powinny być krótkie i duże, ale nie „fine dining”.
- Body copy potrzebuje line-height ok. 1.7 i krótkich akapitów.
- Ceny i dane kontaktowe powinny mieć większy kontrast i wagę.

### Kolory

- Czerwień marki jest rozpoznawalna, ale musi być akcentem, nie jednolitą dominantą.
- Light mode: kremowe tło, białe/waniliowe karty, cegła i miód.
- Dark mode: grafit/espresso, ciepły pomarańcz i cegła, bez gamingowego neonu.

### CTA

- Główne CTA: „Zadzwoń i zamów”.
- Drugie CTA: „Zobacz dzisiejsze menu”.
- Catering ma osobne CTA: „Zadzwoń po wycenę”, „Sprawdź catering”.
- Na mobile sticky CTA powinno stale pokazywać: Menu, Zadzwoń, Trasa.

### Mobile UX

- Layout jednokolumnowy, bez szerokich tabel i bez długich bloków tekstu.
- Header nie może wypychać treści; nawigacja powinna być krótka i przewijalna, jeśli zabraknie miejsca.
- Dolny pasek CTA rozwiązuje najważniejsze zadania jedną ręką.

## Redesign Structure

1. Header: logo, Start/Menu/Catering/Kontakt, telefon, theme toggle.
2. Hero: zdjęcie jedzenia, H1, krótki opis, CTA menu i telefon.
3. Quick facts: od 2013, danie dnia, dowóz.
4. Danie dnia: karty z cenami i CTA telefonicznym.
5. Menu/oferta: pierogi, obiady, koryta, catering.
6. Catering: 2 kolumny desktop, stacked mobile.
7. O nas: krótko, lokalnie, zaufanie.
8. Opinie: grid 3 kart.
9. Galeria: kilka dużych, prawdziwych zdjęć.
10. Kontakt: dane, godziny, mapa/trasa.
11. Mobile sticky CTA.

## Responsive System

- Container: `max-w-7xl`
- Padding: `px-4 md:px-6 lg:px-8`
- Grid: 12-column mental model, implementowany Tailwind gridami 1/2/3/4 kolumny
- Gaps: 16 / 24 / 32px
- Section spacing: 48-96px
- Border radius: 16-24px
- Button height: min. 44px

## Wdrożone elementy

- Zwiększony container do `max-w-7xl`.
- Karty i przyciski mają większy radius oraz lepsze mobile tap targets.
- Header ma uproszczoną, przewijalną nawigację i CTA telefoniczne.
- Podstrona menu ma hero, dane dnia i wyraźne CTA.
- Podstrona kontakt ma mocniejszy grid, map-card i formularz bez przypadkowego przeładowania.
- Mobile sticky CTA pozostaje dostępny na dole ekranu.
