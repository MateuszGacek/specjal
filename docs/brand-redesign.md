# Brand Redesign: Specjał Kuchnia Polska

## Krok 1: analiza obecnego brandu

### Kolory

- Obecna strona używa mocnej czerwieni jako dominującego koloru. To daje rozpoznawalność, ale w dużej ilości wygląda ciężko i tanio.
- Brakuje drugiego ciepłego akcentu, który dodałby apetyczności: miód, karmel, pieczone ciasto, drewno.
- Tła i sekcje nie budują głębi. Strona wygląda bardziej jak stary szablon Bootstrap niż współczesne lokalne bistro.

### Typografia

- Stary układ miesza styl szablonowy, duże logo i małe teksty. Hierarchia nie jest wystarczająco spokojna.
- Nagłówki powinny mieć domowy, lekko rzemieślniczy charakter, ale body musi pozostać bardzo czytelne.

### Zdjęcia

- Zdjęcia są autentyczne i to jest zaleta.
- Problemem są kadry, małe rozmiary i brak spójnej obróbki. Część zdjęć wygląda jak losowe miniatury zamiast apetycznej galerii.
- Należy unikać ciemnych, przypadkowych zdjęć talerzy, mocnych cropów i miksu proporcji bez systemu.

### Ogólny vibe

- Obecny vibe: lokalny, prawdziwy, domowy, ale przestarzały.
- Elementy obniżające jakość: ciężki czerwony pasek, szerokie stare logo jako główny element UI, dropdowny, nierówny spacing, mało nowoczesne karty.

## Krok 2: trzy kierunki projektowe

## Kierunek 1: Modern Comfort Food

### Kolory

- Primary: `#b8432f` brick red, do CTA i aktywnych stanów.
- Secondary: `#c9832b` honey, do wyróżnień i detali.
- Background: `#fff8ee` warm cream, główne tło.
- Surface: `#ffffff`, karty i formularze.
- Text: `#2b211c` warm graphite.
- Accent: `#69745a` sage, delikatny kontrapunkt dla gastronomii.

### Typografia

- Headings: Spectral / Georgia, lekko rzemieślnicza, ciepła.
- Body: Roboto / system sans, praktyczna i czytelna.
- Styl: nowoczesne bistro, bez przesadnej elegancji.

### UI

- Karty: radius 16-24px, delikatny border, mały shadow.
- Przyciski: pełne, ciepłe, min. 44px wysokości.
- Spacing: przestronny, ale nie luksusowy.

### Zdjęcia

- Prawdziwe domowe dania, jasne światło, ciepły balans bieli.
- Unikać przesadnych stocków, mrocznych talerzy i fine diningowych aranżacji.

### Wrażenie

- Ciepło, świeżo, lokalnie, profesjonalnie.
- Najlepszy fit dla Specjału.

## Kierunek 2: Minimal Clean Local

### Kolory

- Primary: `#2b211c` graphite, do typografii i headera.
- Secondary: `#f4e7d2` linen.
- Background: `#fffdf8`.
- Surface: `#ffffff`.
- Text: `#1f1a17`.
- Accent: `#b8432f` jako oszczędny CTA.

### Typografia

- Headings: neutralny sans lub bardzo spokojny serif.
- Body: system sans.
- Styl: czysty, miejski, prosty.

### UI

- Karty płaskie, dużo przestrzeni, prawie bez shadow.
- CTA bardzo oszczędne.

### Zdjęcia

- Duże, czyste kadry, mocny nacisk na autentyczne dania.

### Wrażenie

- Bardzo czytelnie, ale może być zbyt chłodne i za mało charakterystyczne dla domowej jadłodajni.

## Kierunek 3: Bold Food Branding

### Kolory

- Primary: `#d9281f` bright red.
- Secondary: `#111111` black.
- Background: `#fff5df`.
- Surface: `#ffffff`.
- Text: `#151515`.
- Accent: `#f2a900` mustard.

### Typografia

- Headings: cięższy display font.
- Body: mocny sans.
- Styl: wyrazisty, głośny, street-foodowy.

### UI

- Duże CTA, mocne kontrasty, większe badge i grafiki.
- Karty bardziej ekspresyjne.

### Zdjęcia

- Soczyste, kontrastowe, mocne zbliżenia.

### Wrażenie

- Zapada w pamięć, ale może za mocno skręcać w fast food i tracić domowość.

## Krok 3: wybór i iteracja

Wybrany kierunek: **Modern Comfort Food**.

Powód:

- Zachowuje domowy charakter, ale usuwa wrażenie starego szablonu.
- Cegła zastępuje agresywną czerwień, a miód dodaje apetyczności.
- Espresso i krem pozwalają zbudować dobry dark mode bez gamingowego wyglądu.
- UI może wyglądać nowocześnie i nadal prosto: ważne dla jadłodajni, nie fine dining.

Iteracja:

- Stare pełne logo nie powinno być głównym elementem headera. W UI lepszy jest prosty wordmark: znak `S` + „Specjał / Kuchnia Polska”.
- Zdjęcia zostają autentyczne, ale są używane w większych, bardziej kontrolowanych kadrach.
- Czerwony kolor zostaje jako pamięć marki, ale jest przygaszony do cegły.
- Karty i przyciski mają większy radius, bo obecny mały radius wyglądał tanio i technicznie.

## Krok 4: finalny design system

```ts
colors = {
  light: {
    background: '#fff8ee',
    surface: '#ffffff',
    surfaceMuted: '#f4e7d2',
    text: '#2b211c',
    textMuted: '#725f50',
    primary: '#b8432f',
    primaryStrong: '#8f2f22',
    accentHoney: '#c9832b',
    accentSage: '#69745a',
    border: 'rgba(43, 33, 28, 0.12)',
  },
  dark: {
    background: '#181210',
    surface: '#211714',
    surfaceMuted: '#2f211c',
    text: '#fff8ee',
    textMuted: '#d8c2b0',
    primary: '#d9674d',
    primaryStrong: '#f0a060',
    accentHoney: '#e0a746',
    accentSage: '#98a47e',
    border: 'rgba(255, 247, 237, 0.12)',
  },
}
```

## Wdrożone w UI

- Nowy `BrandMark` zamiast starego banerowego logo w headerze i hero.
- Paleta Tailwind oparta o brick / honey / cream / espresso.
- Header light/dark jest spokojniejszy i bardziej premium.
- Hero dostało markę w formie znaku + wordmark, nie starego dużego pliku logo.
- Przyciski i karty mają cieplejszy, bardziej współczesny charakter.
