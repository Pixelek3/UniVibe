# UniVibe: prototyp aplikacji

Bezpieczny najem i zgrana ekipa dla studentów. Klikalny prototyp aplikacji webowej
(komputer i telefon, PL/EN, tryb jasny i ciemny), przygotowany na prezentację na zajęciach.

**Projekt wykonali:** Maciej Latos i Karolina Sadurska

## Uruchomienie
Bez instalacji: otwórz plik `index.html` w przeglądarce. Działa też bez internetu (czcionka, zdjęcia i biblioteka map są w repozytorium); tylko podkład prawdziwej mapy wymaga sieci, bez niej widać mapę poglądową.

Albo jako lokalny serwer:
```
npx serve .
```

Publikacja w internecie: GitHub → Settings → Pages → Branch `main`, folder `/ (root)`.

## Co jest w środku
- Oferty z pełnymi kosztami, filtry, mapa, karta oferty, „Wyślij rodzicom”
- Weryfikacja (mail uczelniany, mObywatel), quiz stylu życia, dopasowania z przesuwaniem kart
- Wspólne szukanie przez ekipę: głosowanie i wspólne zapytanie do właściciela
- Czat, panel właściciela z wykresem, kandydatami i opłatą za skuteczny najem
- Premium, zbiórka na Zrzutka.pl z progami i ścianą założycieli, program poleceń
- 358 uczelni w 98 miastach, status wejścia do miast i lista oczekujących
- Strony „O projekcie”, „Hipotezy z PD1”, „Jak chronimy dane”, ekran dla studentów z wymiany
- Tryb pokazu: slajd tytułowy, 15 kroków z podświetleniem, slajd końcowy (przycisk „Pokaz”)

Wszystkie oferty, osoby i kwoty w aplikacji są przykładowe.

## Struktura
```
index.html        szkielet strony
styles.css        style
js/               logika w 11 skryptach (dane, oferty, widoki, pokaz, routing, zapisane…)
data/uczelnie.js  wykaz uczelni
tests/smoke.py    test wszystkich ekranów (Playwright)
vendor/           czcionka Figtree i biblioteka map Leaflet (lokalnie, działa bez internetu)
img/ph/           zdjęcia wnętrz z Unsplash (400 i 800 px)
icons/            favicon, ikony aplikacji (iOS, Android/PWA), site.webmanifest
share.png         obrazek do udostępniania linku (1200×630, źródło: brand/share-card.html)
brand/logo/       logo: wersje SVG, koncepty i ich porównanie
CLAUDE.md         kontekst projektu dla Claude Code
```

## Logo
Koncept „Ekipa pod dachem”: cienki dach nad dwiema sylwetkami połączonymi falą, czyli dopasowani współlokatorzy pod wspólnym dachem.
Odcienie pomarańczu marki (#e8432a → #ff5b3a → #ffc4a3) z gradientami; ikony aplikacji na białym tle. Pliki w `brand/logo/`:

- `univibe-symbol-color.svg` wzorzec, `univibe-black.svg`, `univibe-white.svg`, `univibe-square.svg`
- `univibe-app-icon.svg` ikona na białym kafelku, `univibe-symbol-small.svg` grubsza wersja na małe rozmiary (favicon)

Zaprojektowane metodą logo-design-skill (audyt SVG: wzorzec 100/100). Przed oficjalnym użyciem sprawdźcie znak w bazie Urzędu Patentowego RP.
