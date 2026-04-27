# Audyt UX/UI i kierunek redesignu: Specjał

Źródło audytu: https://www.obiadyspecjal.pl/

## Najważniejsze problemy obecnej strony

- Header jest ciężki wizualnie: duże logo, fixed bar i dropdowny zabierają uwagę od kluczowych akcji.
- Telefon, godziny i adres są za nisko. Użytkownik mobilny powinien widzieć je szybciej.
- Hero opiera się głównie na logo, a nie na obietnicy: domowy obiad, danie dnia, szybkie zamówienie.
- Sekcja „Dania Dnia” jest ważna biznesowo, ale nie wygląda jak priorytetowa sekcja sprzedażowa.
- Teksty są długie, miejscami potoczne i trudne do skanowania. Brakuje krótkich komunikatów z konkretną korzyścią.
- Karty oferty mają dobry kierunek, ale brakuje konsekwentnych odstępów, rytmu, hoverów i wyraźnych CTA.
- Kolor czerwony jest rozpoznawalny, ale obecnie dominuje zbyt płasko. W redesignie powinien być akcentem, nie całym systemem.
- Typografia jest niespójna i wygląda jak szablon Bootstrap. Brakuje hierarchii między H1, sekcjami, kartami i metadanymi.
- Galeria i opinie nie budują wystarczająco zaufania, bo są słabo osadzone w strukturze strony.
- Mobile wymaga szybszych akcji: menu, telefon, trasa. Dolny sticky pasek CTA powinien być stale dostępny.

## Konkretne rekomendacje UX/UI

- Header: logo po lewej, krótka nawigacja, `Zadzwoń` jako wyraźny przycisk, theme toggle jako ikona.
- Hero: nagłówek „Domowe obiady w Bielsku-Białej”, krótki opis i dwa CTA: `Zobacz dzisiejsze menu`, `Zadzwoń i zamów`.
- Danie dnia: osobna sekcja tuż po hero, z cenami i telefonem w tej samej strefie.
- Oferta: 4 czytelne karty: pierogi, krokiety/gołąbki, koryta, catering.
- Catering: mocniejszy blok sprzedażowy z informacją dla jakich okazji, jak zamawiać i co ustalić.
- O nas: krótko, maksymalnie 2 akapity. Podkreślić lokalność i działanie od 2013 roku.
- Opinie: 3 krótkie cytaty lub opinie z Google, najlepiej z oceną i źródłem.
- Galeria: mniej zdjęć, większe kadry, bez miniaturowego chaosu.
- Kontakt: karta z telefonem, godzinami, adresem i dużym CTA `Wyznacz trasę`.
- Mobile: sticky bottom bar z trzema akcjami: `Menu`, `Zadzwoń`, `Trasa`.

## Nowa struktura strony głównej

1. Header: logo, Start/Menu/Kontakt, theme toggle, telefon.
2. Hero: zdjęcie jedzenia, nagłówek, opis, CTA menu i telefon.
3. Pasek faktów: od 2013, danie dnia 24 zł, dowóz 5 zł od 50 zł.
4. Dania dnia: zupa, danie dnia, pierogi, szybki telefon.
5. Menu i oferta: karty kategorii.
6. Catering i koryta: sprzedażowa sekcja z CTA.
7. O nas: lokalna historia, domowa kuchnia.
8. Opinie klientów.
9. Galeria.
10. Kontakt i lokalizacja.
11. Mobile sticky CTA.

## Design system

### Light mode

- Page: `#fff7ed` ciepły krem.
- Surface: `#ffffff`, `#fff3df` wanilia.
- Text: `#241f1c` ciepły grafit.
- Muted text: `#6f5f53`.
- Accent brick: `#c84832`.
- Accent honey: `#d9902f`.
- Border: `rgba(36,31,28,0.12)`.
- Karty: radius 8px, delikatny border, subtelny shadow.

### Dark mode

- Page: `#141111` ciemny grafit/brąz.
- Surface: `#211815`.
- Surface muted: `#2d201b`.
- Text: `#fff7ed`.
- Muted text: `#d7c2b2`.
- Accent coral: `#f2745f`.
- Accent honey: `#f1b24a`.
- Border: `rgba(255,247,237,0.12)`.
- Unikać czystej czerni i neonowego kontrastu.

## Copywriting

- Hero H1: „Domowe obiady w Bielsku-Białej”
- Hero opis: „Codziennie świeże dania, pierogi, krokiety, gołąbki i catering na imprezy.”
- CTA: „Zobacz dzisiejsze menu”, „Zadzwoń i zamów”, „Sprawdź catering”, „Wyznacz trasę”.
- Catering: „Chrzciny, komunie, parapetówki, spotkania firmowe i plenerowe. Przygotujemy koryta mięsne, domowe dodatki i catering dopasowany do liczby osób.”
- O nas: „Gotujemy kuchnię domową: wyrazistą, świeżą i w rozsądnej cenie.”

## Animacje

- Fade-in i lekki slide-up sekcji.
- Hover lift na kartach i zdjęciach.
- Płynna zmiana tła/tekstu w light/dark mode.
- Mikrointerakcje na CTA.
- Brak parallaxów, obrotów i ciężkich bibliotek.

## Priorytety wdrożeniowe

1. Utrzymać widoczność telefonu, menu i trasy na mobile.
2. Dodać realne aktualizowanie „Dania dnia” z CMS lub arkusza.
3. Podpiąć prawdziwe opinie z Google/Facebook.
4. Wymienić część zdjęć na aktualne, jasne zdjęcia potraw w podobnym kadrze.
5. Podpiąć formularz cateringu lub zastąpić go CTA telefonicznym, jeśli obsługa mailowa nie jest gotowa.
