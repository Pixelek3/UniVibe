/* UniVibe · pokaz.js: Tryb pokazu (TOUR, okładki) i okno wyboru miasta.
   Zwykły skrypt (nie moduł); wszystkie pliki z js/ dzielą jeden zakres i ładują się w kolejności z index.html. */
/* ================= pokaz ================= */
const TOUR=[['projekt',['Problem i walidacja','Problem and validation'],['Skąd pomysł: wyniki ankiety wśród 68 studentów i progi sukcesu.','Where it comes from: survey of 68 students and success thresholds.'],'.pgrid'],
 ['hipotezy',['Hipotezy z PD1','PD1 hypotheses'],['Każda z 8 hipotez ma metrykę w aplikacji i cel. H5 potwierdziła ankieta, reszta jest do sprawdzenia w sezonie 2027.','Each of the 8 hypotheses has an in-app metric and a target. The survey confirmed H5; the rest get tested in the 2027 season.'],'.hsum'],
 ['start',['Ekran startowy','Home screen'],['Bezpieczeństwo i pełne koszty na pierwszym planie, zgodnie z wnioskami z ankiety.','Safety and full costs up front, as the survey suggested.'],'.hero'],
 ['oferty',['Oferty z pełnymi kosztami','Listings with full costs'],['Cena na karcie zawiera czynsz, media i internet. Miasto zmienisz w nagłówku: działa w każdym mieście akademickim.','The card price includes rent, bills and internet. Switch city in the header: it works in every university city.'],'#res .oc'],
 ['oferta-3',['Karta oferty','Listing page'],['Rozbicie kosztów, pierwsza wpłata i ostrzeżenie przed zaliczką.','Cost breakdown, first payment and a deposit warning.'],'.side .panel'],
 ['weryfikacja',['Weryfikacja bez skanów','Verification without scans'],['Mail uczelniany i mObywatel. Odpowiedź na obawę o dane z ankiety.','University email and mObywatel, answering the data-privacy concern from the survey.'],'.vstep.cur, .vstep'],
 ['prywatnosc',['Jak chronimy dane','How we protect data'],['Druga największa bariera z ankiety. Bez skanów dokumentów, z jasną tabelą: kto widzi jakie dane.','The second-biggest barrier in the survey. No document scans, plus a clear table of who sees what.'],'.panel.scroll'],
 ['quiz',['Quiz stylu życia','Lifestyle quiz'],['7 pytań: sen, sprzątanie, goście, nauka, kuchnia, kierunek studiów, palenie i zwierzęta.','7 questions: sleep, cleaning, guests, studying, kitchen, field of study, smoking and pets.'],'.opts, .narrow .panel'],
 ['ekipa',['Dopasowania jak w Tinderze','Tinder-style matching'],['Przeciągnij kartę w prawo, żeby zaprosić, w lewo, żeby pominąć. Widać procent zgodności, wspólne cechy i różnice.','Drag right to invite, left to skip. Shows match score, shared traits and differences.'],'.pc, .empty',()=>{S.skip=[];S.team=[]}],
 ['ekipa',['Najpierw ekipa, potem mieszkanie','Group first, then the flat'],['Każdy głosuje nad ofertami na wspólnej liście. Gdy wszyscy są na tak, właściciel dostaje jedno zapytanie od całej zweryfikowanej ekipy.','Everyone votes on the shared list. When all say yes, the owner gets one enquiry from the whole verified group.'],'.shortlist',()=>{S.skip=[1,3];S.team=[1,3];S.short=[{id:3,v:{0:'y',1:'y',3:'y'}},{id:5,v:{0:'y',1:'y',3:'n'}}]}],
 ['czat',['Czat z ostrzeżeniem','Chat with a safety warning'],['Rozmowa z właścicielem zawsze pokazuje ostrzeżenie przed przelewami.','Owner chats always show a warning about transfers.'],'.chat',()=>{S.chatWith='o3'}],
 ['wlasciciel',['Panel właściciela','Owner dashboard'],['Druga strona platformy: statystyki, wyróżnienia i kandydaci po weryfikacji.','The other side of the platform: stats, featuring and verified applicants.'],'.chartp'],
 ['rozliczenia',['Opłata za skuteczny najem','Success fee'],[`Właściciel płaci ${COMM} zł za pokój dopiero po podpisaniu umowy. Student nie płaci prowizji.`,`Owners pay ${COMM} zł per room only after signing. Students pay no commission.`],'.side .panel'],
 ['premium',['Premium','Premium'],['20 zł miesięcznie lub 50 zł na zawsze, płatność BLIK albo kod ze zbiórki.','20 zł per month or 50 zł lifetime, with BLIK or a crowdfunding code.'],'.plans'],
 ['zbiorka',['Zbiórka na Zrzutka.pl','Crowdfunding on Zrzutka.pl'],['30 000 zł bez oddawania udziałów. 6 progów z PD3, kody Premium i Ściana założycieli.','30,000 zł with no equity given away. 6 tiers from PD3, Premium codes and the Founders’ wall.'],'.camp']];
const CHAP_=()=>({p:[L('Problem','Problem'),'#2f3a46','doc'],s:[L('Student','Student'),'#ff5b3a','user'],w:[L('Właściciel','Landlord'),'#0a8a5d','home'],b:[L('Biznes','Business'),'#c77700','coins']});
const chapOf=h=>['projekt','hipotezy'].includes(h)?'p':['wlasciciel','rozliczenia','kandydaci','dodaj'].includes(h)?'w':['premium','zbiorka'].includes(h)?'b':'s';
S.cover=null;S.auto=false;let autoT=null;const AUTO_MS=9000;
const fsOn=()=>!!document.fullscreenElement;
function coverHTML(kind){const sc=[{hue:18,id:1,typ:'pokój'},{hue:150,id:3,typ:'całe mieszkanie'},{hue:205,id:2,typ:'pokój dwuosobowy'}];
 const pics=`<div class="cv-pics">${sc.map((o,i)=>`<div class="cv-pic p${i}">${room(o,[0,1,3][i])}<span>${['1570 zł','1470 zł','1130 zł'][i]} <small>${L('z opłatami','incl. bills')}</small></span></div>`).join('')}</div>`;
 const logo=`<div class="cv-logo">${LOGO('#fff','#ff5b3a')}UniVibe</div>`;
 const who=`<p class="cv-who">${L('Projekt wykonali','Project by')}: <b>Maciej Latos</b> · <b>Karolina Sadurska</b></p>`;
 if(kind==='intro')return `<div class="cover" role="dialog" aria-modal="true" aria-label="${L('Pokaz','Demo')}"><div class="cv-in"><div class="cv-txt">${logo}
  <h1>${L('Bezpieczny najem i zgrana ekipa dla studentów','Safe renting and a well-matched group for students')}</h1>
  <p class="cv-lead">${L('Pełne koszty z góry, zweryfikowani właściciele i współlokatorzy dobrani po stylu życia.','Full costs up front, verified landlords and flatmates matched by lifestyle.')}</p>
  <div class="cv-chips"><span>${ic('coins',18)} ${L('Pełne koszty','Full costs')}</span><span>${ic('shield',18)} ${L('Weryfikacja','Verification')}</span><span>${ic('team',18)} ${L('Dobór ekipy','Group matching')}</span></div>
  <div class="cv-cta"><button class="btn cv-go" data-act="tourgo">${L('Rozpocznij pokaz','Start the demo')} →</button><label class="cv-auto"><input type="checkbox" id="autocb" ${S.auto?'checked':''}> ${L('Autoodtwarzanie','Autoplay')}</label><button class="cv-x" data-act="tourx">${L('Zamknij','Close')}</button></div>
  ${who}<p class="cv-hint">${L('Strzałki ← → zmieniają krok, Esc kończy pokaz.','Arrow keys ← → change step, Esc ends the demo.')}</p></div>${pics}</div></div>`;
 const F=[[L('73,5%','73.5%'),L('skorzystałoby z aplikacji','would use the app')],[L('36,8%','36.8%'),L('uznałoby ją za główne źródło','would make it their main source')],[String(UNIS.length),L('uczelni w aplikacji','universities in the app')],['0 zł',L('prowizji dla studenta','student commission')]];
 return `<div class="cover" role="dialog" aria-modal="true"><div class="cv-in cv-end"><div class="cv-txt">${logo}<h1 class="cv-big">${L('Dziękujemy!','Thank you!')}</h1><p class="cv-lead">${L('Chętnie odpowiemy na pytania.','We’re happy to take questions.')}</p>
  <div class="cv-figs">${F.map(f=>`<div><b>${f[0]}</b><span>${f[1]}</span></div>`).join('')}</div>
  <div class="cv-cta"><button class="btn cv-go" data-act="tourre">${L('Pokaż od nowa','Restart')}</button><button class="cv-x" data-act="tourx">${L('Wróć do aplikacji','Back to the app')}</button></div>${who}</div>${pics}</div></div>`}
function tourUI(){const w=document.getElementById('tourw');document.body.classList.toggle('touring',S.tour>=0||!!S.cover);
 if(S.cover){w.innerHTML=coverHTML(S.cover);return}
 if(S.tour<0){w.innerHTML=`<button class="btn pri tourbtn" data-act="tour0" aria-label="${L('Pokaz','Demo')}">${ic('play',18)}<span>${L('Pokaz','Demo')}</span></button>`;return}
 const s=TOUR[S.tour],ch=chapOf(s[0]),C=CHAP_()[ch],N=TOUR.length;
 const segs=TOUR.map((t,i)=>`<i class="${i<S.tour?'done':i===S.tour?'now':''}" style="--c:${CHAP_()[chapOf(t[0])][1]}"></i>`).join('');
 w.innerHTML=`<div class="tbar" style="--c:${C[1]};width:${(S.tour+1)/N*100}%"></div>
 <div class="tourc" role="region" aria-label="${L('Pokaz','Demo')}" style="--c:${C[1]}"><div class="tsegs">${segs}</div>
  <div class="tmain"><div class="tnum"><b>${S.tour+1}</b><span>/ ${N}</span></div><div class="ttxt"><span class="tchap">${ic(C[2],15)} ${C[0]}</span><h2>${lt(s[1])}</h2><p>${lt(s[2])}</p></div>
  <div class="tctl"><button class="tic" data-act="tourauto" aria-pressed="${S.auto}" title="${L('Autoodtwarzanie','Autoplay')}" aria-label="${L('Autoodtwarzanie','Autoplay')}">${S.auto?'❚❚':ic('play',16)}</button><button class="tic" data-act="tourfs" title="${L('Pełny ekran','Full screen')}" aria-label="${L('Pełny ekran','Full screen')}">${fsOn()?'⤡':'⤢'}</button><button class="tic" data-act="tourx" title="${L('Zakończ (Esc)','End (Esc)')}" aria-label="${L('Zakończ','End')}">✕</button>
   <button class="btn tprev" data-act="tourp" ${S.tour?'':'disabled'} aria-label="${L('Wstecz','Back')}">←</button><button class="btn pri tnext ${S.auto?'run':''}" data-act="tourn">${S.tour===N-1?L('Zakończ','Finish'):L('Dalej','Next')} →</button></div></div></div>`;
 clearTimeout(autoT);if(S.auto)autoT=setTimeout(()=>{if(S.tour>=0)ACT.tourn()},AUTO_MS)}
const goTour=i=>{clearTimeout(autoT);S.cover=null;S.tour=i;if(i>=0){if(TOUR[i][4])TOUR[i][4]();document.querySelectorAll('.nt').forEach(x=>x.remove());location.hash!=='#'+TOUR[i][0]?location.hash=TOUR[i][0]:route()}else{tourUI();spotlight()}};
const showCover=k=>{clearTimeout(autoT);S.tour=-1;S.cover=k;spotlight();tourUI();document.querySelectorAll('.nt').forEach(x=>x.remove())};

/* ================= modal miasta ================= */
function cityModal(){const w=document.getElementById('modalw');if(S.modal!=='city'){if(!S.modal)w.innerHTML='';return}
 const q=fold(S.cq||'');const top=CITIES.slice(0,12);const all=CITIES.slice().sort((a,b)=>a.localeCompare(b,'pl'));const it=c=>`<button class="${c===S.city?'on':''}" data-act="pickc" data-v="${c}"><span>${c} ${cstTag(c)}</span><small>${CITY[c].length} ${S.lang==='en'?(CITY[c].length===1?'university':'universities'):pl3(CITY[c].length,'uczelnia','uczelnie','uczelni')}</small></button>`;
 const list=q?all.filter(c=>fold(c).includes(q)).map(it).join('')||`<p class="mut" style="padding:10px">${L('Brak miasta','No such city')}</p>`:`<h4>${L('Największe ośrodki','Largest university cities')}</h4>${top.map(it).join('')}<h4>${L('Wszystkie miasta A–Z','All cities A–Z')}</h4>${all.map(it).join('')}`;
 w.innerHTML=`<div class="modal" data-bd="mclose"><div class="panel mbox" role="dialog" aria-modal="true" aria-label="${L('Wybierz miasto','Choose a city')}"><div style="display:flex;justify-content:space-between;align-items:center;gap:10px"><h2>${L('Wybierz miasto','Choose a city')}</h2><button class="chip" data-act="mclose" aria-label="${L('Zamknij','Close')}">✕</button></div>
 <p class="mut" style="font-size:14px;margin:-4px 0 0">${L('Działa: Kraków. Start: Poznań 2027, Wrocław 2028, Warszawa i Trójmiasto 2029, pozostałe miasta 2030.','Live: Kraków. Launching: Poznań 2027, Wrocław 2028, Warsaw and Tricity 2029, other cities 2030.')}</p><input class="inp" id="cq" value="${esc(S.cq||'')}" placeholder="${L(`Szukaj wśród ${CITIES.length} miast`,`Search ${CITIES.length} cities`)}" autocomplete="off"><div class="mlist" id="cml">${list}</div></div></div>`}

