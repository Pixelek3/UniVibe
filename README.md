# UniVibe: prototyp aplikacji

Bezpieczny najem i zgrana ekipa dla studentów. Klikalny prototyp aplikacji webowej
(komputer i telefon, PL/EN, tryb jasny i ciemny), przygotowany na prezentację na zajęciach.

**Projekt wykonali:** Maciej Latos i Karolina Sadurska

## Uruchomienie
Bez instalacji: otwórz plik `index.html` w przeglądarce.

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
app.js            logika, widoki, dane przykładowe
data/uczelnie.js  wykaz uczelni
tests/smoke.py    test wszystkich ekranów (Playwright)
CLAUDE.md         kontekst projektu dla Claude Code
```
