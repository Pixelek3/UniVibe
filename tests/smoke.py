"""Test dymny: otwiera każdy ekran po polsku i po angielsku, na telefonie i komputerze.
Sprawdza błędy JavaScript i poziome przewijanie strony.
Uruchomienie: pip install playwright && playwright install chromium && python3 tests/smoke.py
"""
import pathlib, sys
from playwright.sync_api import sync_playwright

URL = (pathlib.Path(__file__).resolve().parent.parent / 'index.html').as_uri()
VIEWS = ['start', 'oferty', 'oferta-3', 'ekipa', 'czat', 'konto', 'weryfikacja', 'quiz', 'rejestracja',
         'wlasciciel', 'kandydaci', 'dodaj', 'rozliczenia', 'premium', 'projekt', 'hipotezy',
         'prywatnosc', 'zbiorka', 'sciana', 'erasmus', 'zapisane', 'porownaj']

problems = []
with sync_playwright() as p:
    browser = p.chromium.launch()
    for width in (390, 1280):
        page = browser.new_page(viewport={'width': width, 'height': 844})
        page.on('pageerror', lambda e: problems.append(f'JS error: {e}'))
        for lang in ('pl', 'en'):
            page.goto(URL + '#start')
            page.wait_for_timeout(300)
            page.click(f'#lang [data-l={lang}]')
            for view in VIEWS:
                page.goto(URL + '#' + view)
                page.wait_for_timeout(150)
                sw = page.evaluate('document.documentElement.scrollWidth')
                if sw > width:
                    problems.append(f'{width}px {lang} #{view}: strona szersza niż ekran ({sw}px)')
        # pokaz od początku do końca
        page.goto(URL + '#start')
        page.wait_for_timeout(300)
        page.click('.tourbtn')
        page.click('[data-act=tourgo]')
        for _ in range(15):
            page.wait_for_timeout(250)
            page.click('[data-act=tourn]')
        if not page.query_selector('.cover'):
            problems.append(f'{width}px: pokaz nie dotarł do slajdu końcowego')
    # zapamiętywanie po odświeżeniu, porównanie i reset konta
    page = browser.new_page(viewport={'width': 1280, 'height': 844})
    page.on('pageerror', lambda e: problems.append(f'JS error: {e}'))
    page.goto(URL + '#oferta-3')
    page.wait_for_timeout(300)
    page.click('[data-act=save][data-v="3"]')
    page.click('[data-act=cmp][data-v="3"]')
    page.reload()
    page.wait_for_timeout(300)
    page.goto(URL + '#zapisane')
    page.wait_for_timeout(200)
    if page.locator('.savedc').count() != 1:
        problems.append('zapisana oferta nie przetrwała odświeżenia')
    page.goto(URL + '#porownaj')
    page.wait_for_timeout(200)
    if page.locator('.cmpo thead th').count() != 2:
        problems.append('porównanie nie pokazuje zapisanej oferty')
    # serduszko na karcie i licznik w nagłówku, wyszukiwarka
    page.goto(URL + '#oferty')
    page.wait_for_timeout(300)
    page.click('#res .ocw:nth-child(2) .heart')
    if page.locator('#savedb .badge').inner_text() != '2':
        problems.append('serduszko nie zwiększyło licznika zapisanych')
    page.fill('#fq', 'wisle')
    page.wait_for_timeout(200)
    if page.locator('#res .oc').count() != 1:
        problems.append('wyszukiwarka „wisle” nie znalazła jednej oferty')
    page.fill('#fq', '')
    # centrum powiadomień: nowe powiadomienie trafia do listy, licznik znika po przeczytaniu
    page.evaluate("showNote({a:['ic','coins'],t:['Test PL','Test EN'],h:'oferta-3'})")
    if page.locator('#bellb .badge').count() != 1:
        problems.append('dzwonek nie pokazuje licznika nowych powiadomień')
    page.click('#bellb')
    if page.locator('#bellp .ni').count() < 1:
        problems.append('lista powiadomień jest pusta')
    page.keyboard.press('Escape')
    if page.locator('#bellb .badge').count() != 0:
        problems.append('licznik powiadomień nie znika po przeczytaniu')
    page.click('#meb')
    page.click('#pop [data-act=resetacc]')
    with page.expect_navigation():
        page.click('[data-act=resetgo]')
    page.wait_for_timeout(300)
    page.goto(URL + '#zapisane')
    page.wait_for_timeout(200)
    if page.locator('.savedc').count() != 0:
        problems.append('reset konta nie usunął zapisanych ofert')
    browser.close()

print('\n'.join(problems) or 'OK: wszystkie ekrany działają')
sys.exit(1 if problems else 0)
