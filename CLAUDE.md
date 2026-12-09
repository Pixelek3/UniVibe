# UniVibe: kontekst projektu dla Claude Code

Klikalny prototyp aplikacji webowej (komputer + telefon) na zajęcia z przedsiębiorczości.
Autorzy: Maciej Latos, Karolina Sadurska. Używany na prezentacji na zajęciach.

## O pomyśle
Platforma bezpiecznego najmu dla studentów (szczególnie I roku spoza miasta uczelni).
Najpierw dobiera współlokatorów (quiz stylu życia, kierunek studiów), potem ekipa wybiera
zweryfikowane mieszkanie z pełnymi kosztami podanymi z góry.

Dokumenty źródłowe (poza repo): opis aplikacji, PD1 (8 hipotez biznesowych), PD2 (ankieta
N=68, 23–27.11.2026), PD3 (finansowanie: Zrzutka.pl 30 000 zł + anioł biznesu COBIN 300 000 zł za 15%).

Kluczowe liczby, których używa aplikacja (nie zmieniaj bez sprawdzenia w dokumentach):
- Rynek: 1 322 841 studentów (GUS 2025/26), SAM 436,5 tys. (AMRON 2026), cel 40 tys. użytkowników w 1. roku
- Ankieta: 73,5% skorzystałoby, 36,8% główne/jedyne źródło (próg 25%), 85,3% zgoda na weryfikację (próg 60%),
  88,2% mimo mniejszej liczby ofert (próg 50%); najważniejszy argument: pełne koszty 32,4%, sprawdzone ogłoszenia 25%,
  weryfikacja 20,6%, dobór współlokatorów 13,2%
- Ceny: Premium 20 zł/mies. lub 50 zł na zawsze; wyróżnienie 7 dni 35 zł, 14 dni 50 zł;
  opłata od właściciela 250 zł za wynajęty pokój (po podpisaniu umowy); student 0 zł prowizji
- Koszty: start 44 550 zł, stałe 1 100 zł/mies.; przychód 1. rok 96 000 zł (PD1 liczy 95 600 zł, bo wyróżnienie po 49 zł)
- Plan miast: Kraków działa (MVP), Poznań 2027, Wrocław 2028, Warszawa i Trójmiasto 2029, reszta 2030

Znane niespójności w dokumentach (aplikacja je opisuje, nie ukrywa):
- nazwa: PD1 i PD2 mówią „StudentNest”, aplikacja i opis „UniVibe”
- wyróżnienie 14 dni: 50 zł w cenniku PD1, 49 zł w wyliczeniu przychodu
- przychód na użytkownika: PD3 ok. 2,9 zł, z liczb PD1 wychodzi ok. 2,39 zł

## Architektura
Czysty HTML/CSS/JS, bez frameworka i bez kroku budowania. Otwórz `index.html` w przeglądarce.

- `index.html`: szkielet (nagłówek, `<main id="app">`, dolne zakładki, kontenery na pokaz, okna i powiadomienia)
- `styles.css`: wszystkie style; kolory jako zmienne CSS w `:root`, tryb ciemny przez klasę `dk` (jasny wymuszony: `lt`)
  oraz `prefers-color-scheme`; NIE używaj `light-dark()` (nie działało w podglądzie).
  Wygląd według taste-skill (opis na górze `styles.css`): interfejs neutralny (biel / prawie czerń #0e0d10),
  jeden akcent `--brand` #ff5b3a z ciemnym tekstem `--on-brand` (biały na nim ma za mały kontrast), czcionka Figtree,
  promienie `--r-sm/md/lg`, bez fioletu; hover: przycisk 1 px w górę, karta z linkiem 2 px, zdjęcie zoom 1.03
- `js/*.js`: cała logika w 11 zwykłych skryptach (NIE modułach: aplikacja ma działać z pliku, a moduły nie działają z file://).
  Wszystkie dzielą jeden zakres globalny i ładują się w kolejności z `index.html`:
  dane (stan S, L(), ikony) → oferty → ludzie → widoki → pokaz → zdarzenia → zbiorka → prywatnosc → aplikacja (route, ACT) → funkcje → start.
  Kod wykonywany od razu przy ładowaniu może używać tylko tego, co zdefiniowano we wcześniejszych plikach;
  nie nazywaj zmiennych globalnych tak jak właściwości przeglądarki (`top`, `name`, `status`, `location`...).
  Leaflet to `window.L` (bo `L` to funkcja tłumaczeń), ładowany dopiero przy widoku „Mapa” (`loadLeaflet()`)
- stan użytkownika zapamiętywany w localStorage (`uv-state`, `saveState()` po każdym `route()`), „Zresetuj konto” go czyści;
  nowe pole stanu, które ma przetrwać odświeżenie, dopisz do `KEEP` w `js/funkcje.js`
- karty ofert: `card()` w `js/oferty.js` zwraca `.ocw` z linkiem i osobnym przyciskiem serduszka (przycisk w linku to błąd HTML)
- obniżki cen: `S.drops` nakładane przez `applyDrops()`; po zapisaniu oferty `schedDrop()` po 20 s obniża czynsz i wysyła powiadomienie
- mapa: `drawPins()` łączy pinezki bliżej niż 46 px w grupy; wywołuj ją dopiero po ustawieniu widoku mapy
- ogłoszenia właściciela (`EXTRA`, id od 9100): edycja i usuwanie, do 4 zdjęć pomniejszanych w przeglądarce do 960 px (JPEG w localStorage),
  `draftOffer()` buduje ofertę z formularza (wysyłka i podgląd)
- `vendor/` (Figtree, Leaflet) i `img/ph/` (zdjęcia 400/800 px): wszystko lokalnie, żeby działało bez internetu
- `data/uczelnie.js`: 358 uczelni w 98 miastach (`nazwa|miasto|typ`)
- logo: `LOGO(tło, znak)` w `js/ludzie.js` (nagłówek w `index.html`, stopka, okładka pokazu) to wersja na małe rozmiary;
  wzorce w `brand/logo/`, favicon i ikony w `icons/`, podgląd linku `share.png`. Znak: cienki dach nad dwiema sylwetkami połączonymi falą, odcienie pomarańczu z gradientem (dopasowanie współlokatorów); `LOGO()` bez kafelka, `LOGO(kolor)` na kafelku; nie wracaj do starego domku ani do „Domu z inicjałów”
- `data/miasta.js`: współrzędne tych 98 miast (`CITY_GEO`) do mapy ofert
- mapa ofert: Leaflet 1.9.4 (lokalnie w vendor/) + szare kafelki Esri, jasne i ciemne (`realMap()`). NIE kafelki
  tile.openstreetmap.org: blokują zapytania bez nagłówka Referer, a strona otwarta z pliku go nie wysyła (błąd 403). W kodzie Leaflet to `window.L`,
  bo `L` to funkcja tłumaczeń. Kraków ma współrzędne dzielnic w `KRK`, inne miasta rozkładają oferty wokół centrum.
  Bez internetu lub gdy kafelki są blokowane wraca stara mapa poglądowa w SVG

Najważniejsze elementy kodu w `js/`:
- `S`: cały stan aplikacji (miasto, język, rola, ekipa, czaty, pokaz…); stan znika po odświeżeniu (celowo)
- `L('tekst PL','text EN')`: KAŻDY tekst w interfejsie musi mieć wersję PL i EN; dane z dwiema wersjami to tablice `[pl,en]`, czyta je `lt()`
- `V.<nazwa>`: widoki zwracające HTML; routing po hashu (`#oferty`, `#oferta-3`, `#ekipa`, `#wlasciciel`…), funkcja `route()`
- widoki właściciela: `wlasciciel`, `kandydaci`, `dodaj`, `rozliczenia` (przełączają rolę na właściciela)
- akcje: przyciski mają `data-act="nazwa"`, obsługa w obiekcie `ACT`; pola filtrów `data-in`, formularze `data-form`
- `AFTER[widok]`: kod uruchamiany po narysowaniu widoku (filtry, wykres, swipe)
- `TOUR`: kroki pokazu `[hash, [tytuł PL, EN], [opis PL, EN], selektor do podświetlenia, przygotowanie]`
- `offersFor(miasto)`: oferty z Krakowa są ręcznie wpisane (`K`), dla innych miast generowane deterministycznie
  z mnożnikiem cen `PF`
- `room(oferta, scena)`: ilustracje wnętrz w SVG (0 sypialnia, 1 salon, 2 kuchnia, 3 pokój do nauki),
  przykryte zdjęciem z Unsplash (`PH`, licencja Unsplash, ładowane z sieci); bez internetu zdjęcie znika i widać SVG.
  Nie używaj zdjęć z prawdziwych ogłoszeń (prawa autorskie, cudze mieszkania)
- przełączanie Student/Właściciel jest tylko w menu profilu (awatar w prawym górnym rogu)
- `esc()`: escapuj wszystko, co wpisuje użytkownik, zanim trafi do HTML

## Zasady przy zmianach
- Zachowaj działanie na szerokości 390 px (telefon) i 1280 px (komputer), bez poziomego przewijania strony
- Każdy nowy tekst w obu językach; liczby w EN z kropką dziesiętną
- Dane przykładowe zawsze oznaczaj jako przykładowe; nie dopisuj zmyślonych opinii ani wyników
- Po zmianach uruchom test: `python tests/smoke.py` (Windows; gdzie indziej `python3`), wymaga `pip install playwright` i `python -m playwright install chromium`.
  Test przechodzi przez wszystkie ekrany (PL/EN, 390 i 1280 px), pokaz, zapamiętywanie po odświeżeniu i reset konta
