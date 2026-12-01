/* UniVibe · aplikacja.js: Wspólna lista ekipy, nagłówek, motyw, routing route(), akcje ACT i obsługa zdarzeń.
   Zwykły skrypt (nie moduł); wszystkie pliki z js/ dzielą jeden zakres i ładują się w kolejności z index.html. */
/* wspólne szukanie */
S.short=[];
const grpN=()=>S.team.length+1;
const perGroup=o=>{const mies=o.czynsz+o.media+o.net+o.admin;return o.typ==='całe mieszkanie'?Math.round(mies/Math.max(1,Math.min(o.osob,grpN()))):total(o)};
const fitTag=o=>{const n=grpN();if(o.typ!=='całe mieszkanie'&&n>1)return `<span class="tag warn">${L('pokój dla 1 osoby','room for 1 person')}</span>`;if(o.typ==='całe mieszkanie'&&o.osob<n)return `<span class="tag warn">${L(`tylko ${o.osob} miejsca`,`only ${o.osob} places`)}</span>`;return `<span class="tag ok">${L(`pasuje dla ${n} os.`,`fits ${n} people`)}</span>`};
const simVotes=it=>{const o=findO(it.id),f=PF[o.c]||.6;S.team.forEach(pid=>{const p=PEOPLE.find(x=>x.id===pid);const fits=o.typ==='całe mieszkanie'?o.osob>=grpN():grpN()===1;it.v[pid]=fits&&perGroup(o)<=Math.round(p.bud*f)+200?'y':'n'})};
function addShort(id){if(!S.team.length){toast(L('Najpierw zbuduj ekipę: zaproś kogoś na ekranie Współlokatorzy.','Build a group first: invite someone on the Flatmates screen.'));return}
 if(S.short.find(x=>x.id===id)){toast(L('Ta oferta już jest na liście ekipy','This listing is already on your group list'));return}
 const it={id,v:{0:'y'}};S.short.push(it);toast(L('Dodano do listy ekipy. Czekamy na głosy…','Added to the group list. Waiting for votes…'));
 setTimeout(()=>{simVotes(it);const no=S.team.filter(p=>it.v[p]==='n').length;toast(no?L('Ekipa zagłosowała, ktoś jest na nie','The group voted, someone said no'):L('Ekipa zagłosowała: wszyscy na tak!','The group voted: everyone said yes!'));if(location.hash==='#ekipa')route(true)},1400);if(location.hash==='#ekipa')route(true)}
const allYes=it=>[0,...S.team].every(p=>it.v[p]==='y');
const shortlistHTML=()=>{const team=PEOPLE.filter(p=>S.team.includes(p.id));const mem=[{id:0,n:'Ola',hue:205}].concat(team);
 if(!team.length)return `<div class="panel shortlist" style="margin-top:18px"><h2>${L('Najpierw ekipa, potem mieszkanie','Group first, then the flat')}</h2><div class="steps2" style="margin-top:14px">${[[L('Dobierz współlokatorów','Match flatmates'),L('Przeciągnij kartę w prawo, żeby zaprosić osobę do ekipy.','Drag a card right to invite someone to your group.')],[L('Głosujcie nad mieszkaniami','Vote on flats'),L('Każdy dodaje oferty do wspólnej listy i głosuje tak albo nie.','Everyone adds listings to a shared list and votes yes or no.')],[L('Jedno wspólne zapytanie','One joint enquiry'),L('Gdy wszyscy są na tak, właściciel dostaje zapytanie od całej zweryfikowanej ekipy.','When everyone says yes, the owner gets one enquiry from the whole verified group.')]].map((x,i)=>`<div><i>${i+1}</i><div><h3>${x[0]}</h3><p class="mut" style="margin-top:2px">${x[1]}</p></div></div>`).join('')}</div></div>`;
 return `<div class="panel shortlist" style="margin-top:18px"><div style="display:flex;justify-content:space-between;gap:10px;align-items:center;flex-wrap:wrap"><h2>${L('Wspólna lista ekipy','Group shortlist')}</h2><span class="tag">${S.short.length} ${S.lang==='en'?(S.short.length===1?'listing':'listings'):pl3(S.short.length,'oferta','oferty','ofert')}</span></div>
 ${S.short.length?S.short.map((it,i)=>{const o=findO(it.id);const yes=allYes(it);const anyNo=[0,...S.team].some(p=>it.v[p]==='n');return `<div class="srow"><a class="mini" href="#oferta-${o.id}"><div class="ph">${room(o)}</div><div><b>${esc(lt(o.t))}</b><p class="mut" style="font-size:14px">${zl(perGroup(o))} ${L('na osobę','per person')} · ${dzName(o.d)}</p><div class="row" style="gap:6px;margin-top:4px">${fitTag(o)}</div></div></a>
  <div class="votes">${mem.map(p=>{const v=it.v[p.id];return `<span class="vt ${v||'w'}" title="${p.n}"><span class="av" style="background:hsl(${p.hue} 45% 42%)">${p.n[0]}</span>${v==='y'?ic('check',14):v==='n'?'✕':'…'}</span>`}).join('')}</div>
  <div class="sact">${it.sent?`<span class="tag ok">${ic('check',14)} ${L('Zapytanie wysłane','Enquiry sent')}</span>`:yes?`<button class="btn pri" data-act="gsend" data-v="${i}">${ic('chat',18)} ${L('Wyślij wspólne zapytanie','Send joint enquiry')}</button>`:`<div class="row" style="gap:6px"><button class="chip ${it.v[0]==='y'?'on':''}" data-act="vote" data-v="${i}" data-x="y">${L('Tak','Yes')}</button><button class="chip ${it.v[0]==='n'?'on':''}" data-act="vote" data-v="${i}" data-x="n">${L('Nie','No')}</button></div><span class="mut" style="font-size:13px">${anyNo?L('Ktoś jest na nie','Someone said no'):L('Czekamy na głosy','Waiting for votes')}</span>`}</div></div>`}).join(''):`<p class="mut" style="margin-top:10px">${L('Dodajcie oferty przyciskiem „Do listy” przy mieszkaniach obok albo „Pokaż ekipie” w karcie oferty.','Add listings with “Add” next to the flats on the right, or “Share with group” on a listing page.')}</p>`}</div>`};
const OWNV=['wlasciciel','kandydaci','dodaj','rozliczenia'];
V.kandydaci=V.dodaj=V.rozliczenia=()=>V.wlasciciel();
function header(){const ow=S.role==='owner';document.getElementById('skip').textContent=L('Przejdź do treści','Skip to content');
 document.getElementById('meb').innerHTML=ow?'<div class="av" style="background:hsl(150 45% 36%)">MW</div>':'<div class="av" style="background:#2f6fb0">OK</div>';
 document.getElementById('meb').setAttribute('aria-label',(ow?'Marek W.':'Ola K.')+', '+L('menu konta','account menu'));
 document.getElementById('pop').innerHTML=`<b>${L('Widok aplikacji','App view')}</b><button type="button" class="who ${ow?'':'on'}" data-r="student"><div class="av" style="background:#2f6fb0">OK</div><div><b>Ola K.</b><small>${L('Studentka szukająca pokoju','Student looking for a room')}</small></div></button><button type="button" class="who ${ow?'on':''}" data-r="owner"><div class="av" style="background:hsl(150 45% 36%)">MW</div><div><b>Marek W.</b><small>${L('Właściciel mieszkań','Landlord')}</small></div></button>
 <a class="btn" href="${ow?'#rozliczenia':'#konto'}">${ow?L('Rozliczenia','Billing'):L('Moje konto','My account')}</a>${ow?'':`<a class="btn" href="#zapisane">${L('Zapisane oferty','Saved listings')} (${S.saved.size})</a>`}<button type="button" class="chip" data-act="resetacc" style="justify-self:start">${L('Zresetuj konto','Reset account')}</button><label class="sw" style="font-weight:500;font-size:15px"><input type="checkbox" id="livecb" ${S.live?'checked':''}> ${L('Powiadomienia na żywo','Live notifications')}</label>`;
 themeUI();savedBadge();bellBadge()}
const isDark=()=>{if(S.theme)return S.theme==='dark';const a=document.documentElement.dataset.theme;return a?a==='dark':matchMedia('(prefers-color-scheme: dark)').matches};
function applyTheme(){const r=document.documentElement;r.classList.toggle('dk',S.theme==='dark');r.classList.toggle('lt',S.theme==='light');if(S.theme)r.style.colorScheme=S.theme;themeUI()}
new MutationObserver(()=>{const r=document.documentElement;if(S.theme&&(r.classList.contains('dk')!==(S.theme==='dark')||r.classList.contains('lt')!==(S.theme==='light')))applyTheme();else themeUI()}).observe(document.documentElement,{attributes:true,attributeFilter:['class','data-theme']});
/* przełącznik trybu i języka są w stopce, która rysuje się od nowa z każdym widokiem: stąd sprawdzanie, czy przycisk istnieje, i obsługa kliknięć na całym dokumencie */
function themeUI(){const b=document.getElementById('themeb'),d=isDark();if(b){b.innerHTML=`${ic(d?'sun':'moon',18)}<span>${d?L('Tryb jasny','Light mode'):L('Tryb ciemny','Dark mode')}</span>`;b.title=d?L('Włącz tryb jasny','Switch to light mode'):L('Włącz tryb ciemny','Switch to dark mode')}mapTiles()}
function route(keep){const h=location.hash.slice(1)||'start';const m=h.match(/^([a-z]+)(?:-(\d+))?$/);const v=m&&V[m[1]]?m[1]:'start';const y=window.scrollY;
 document.documentElement.lang=S.lang;
 if(OWNV.includes(v)){S.role='owner';S.otab=v==='wlasciciel'?'oferty':v}else if(v!=='projekt'&&v!=='oferta')S.role='student';
 const bo=v==='oferta'&&m[2]?findO(+m[2]):null;const banner=['start','oferty','ekipa'].includes(v)?cityBanner(S.city):bo?cityBanner(bo.c):'';
 app.classList.remove('enter');app.innerHTML=banner+V[v](m&&m[2]?+m[2]:null)+FOOT();if(keep!==true){void app.offsetWidth;app.classList.add('enter')}if(AFTER[OWNV.includes(v)?'wlasciciel':v])AFTER[OWNV.includes(v)?'wlasciciel':v]();if(keep!==true)counters();
 const ow=S.role==='owner';
 const act=v==='oferta'?(ow?'':'oferty'):['weryfikacja','quiz','premium','rejestracja','zapisane','porownaj'].includes(v)?'konto':v;
 const NAV=ow?[['wlasciciel',L('Panel','Dashboard'),'home',L('Panel','Dashboard')],['kandydaci',L('Kandydaci','Applicants'),'team',L('Kandydaci','Applicants')],['dodaj',L('Dodaj ofertę','Add listing'),'plus',L('Dodaj','Add')],['rozliczenia',L('Rozliczenia','Billing'),'coins',L('Rozliczenia','Billing')],['projekt',L('O projekcie','About'),'doc',L('Projekt','About')]]
  :[['start',L('Start','Home'),'home',L('Start','Home')],['oferty',L('Oferty','Listings'),'search',L('Oferty','Listings')],['ekipa',L('Współlokatorzy','Flatmates'),'team',L('Ekipa','Group')],['czat',L('Wiadomości','Messages'),'chat',L('Czat','Chat')],['projekt',L('O projekcie','About'),'doc',L('Projekt','About')]];
 const TABS=ow?NAV:NAV.slice(0,4).concat([['konto','','user',L('Konto','Account')]]);
 document.getElementById('nav').innerHTML=NAV.map(n=>`<a href="#${n[0]}" class="${act===n[0]?'on':''}"${act===n[0]?' aria-current="page"':''}>${n[1]}</a>`).join('');
 document.getElementById('tabs').innerHTML=TABS.map(n=>`<a href="#${n[0]}" class="${act===n[0]?'on':''}"${act===n[0]?' aria-current="page"':''}>${ic(n[2])}${n[3]}</a>`).join('');
 document.getElementById('cityb').innerHTML=`${ic('pin',18)}<span>${S.city}</span>`;document.getElementById('cityb').setAttribute('aria-label',L('Miasto: ','City: ')+S.city);
 document.querySelectorAll('#lang button').forEach(b=>{b.classList.toggle('on',b.dataset.l===S.lang);b.setAttribute('aria-pressed',b.dataset.l===S.lang)});
 header();
 if(S.tour>=0&&TOUR[S.tour][0]!==h)S.tour=-1;
 tourUI();cityModal();window.scrollTo(0,keep===true?y:0);if(keep!==true)spotlight();saveState()}
const setCity=c=>{if(c===S.city)return;S.city=c;S.f=F0();S.team=[];S.skip=[];toast(L(`Miasto: ${c}`,`City: ${c}`))};
const ACT={
 view:b=>{S.f.view=b.dataset.v;route(true)},
 fopen:()=>{S.fopen=!S.fopen;document.querySelector('.filters').classList.toggle('open',S.fopen)},
 typ:b=>{S.f.typ=b.dataset.v;document.querySelectorAll('[data-act=typ]').forEach(c=>c.classList.toggle('on',c===b));results()},
 freset:()=>{S.f=F0();route(true)},
 save:b=>{const id=+b.dataset.v;S.saved.has(id)?S.saved.delete(id):S.saved.add(id);b.textContent=S.saved.has(id)?L('Zapisane','Saved'):L('Zapisz','Save');b.setAttribute('aria-pressed',S.saved.has(id));toast(S.saved.has(id)?L('Dodano do zapisanych','Saved'):L('Usunięto z zapisanych','Removed from saved'));saveState();if(location.hash==='#zapisane')route(true)},
 msg:b=>{const o=findO(+b.dataset.v),k='o'+o.id;if(!S.chats[k])S.chats[k]={n:o.wl,ini:o.wl.split(' ').map(w=>w[0]).join(''),hue:o.hue,kind:'o',offer:o.id,sub:[L('Właściciel','Owner')+' · '+o.t[0],'Owner · '+o.t[1]],m:[]};S.chatWith=k;location.hash='czat'},
 teamo:b=>addShort(+b.dataset.v),
 short:b=>addShort(+b.dataset.v),
 vote:b=>{S.short[+b.dataset.v].v[0]=b.dataset.x;route(true)},
 gsend:b=>{const it=S.short[+b.dataset.v],o=findO(it.id),names=PEOPLE.filter(p=>S.team.includes(p.id)).map(p=>p.n);const k='q'+o.id;it.sent=true;
  S.chats[k]={n:o.wl,ini:o.wl.split(' ').map(w=>w[0]).join(''),hue:o.hue,kind:'o',offer:o.id,sub:[`Ekipa: Ola, ${names.join(', ')} · ${o.t[0]}`,`Group: Ola, ${names.join(', ')} · ${o.t[1]}`],m:[[1,`Dzień dobry, jesteśmy zweryfikowaną ekipą ${names.length+1} osób (Ola, ${names.join(', ')}). Szukamy mieszkania od ${dt(o.od)} na cały rok akademicki. Czy możemy razem obejrzeć „${o.t[0]}”?`,`Hello, we are a verified group of ${names.length+1} (Ola, ${names.join(', ')}). We're looking for a flat from ${dt(o.od)} for the whole academic year. Could we view “${o.t[1]}” together?`]]};
  S.chatWith=k;location.hash='czat';setTimeout(()=>{S.chats[k].m.push([0,'Dzień dobry! Zapraszam całą ekipę na oglądanie w sobotę o 12:00. Umowę podpiszemy przez UniVibe.','Hello! The whole group is welcome to a viewing on Saturday at 12:00. We\'ll sign the contract via UniVibe.']);if(location.hash==='#czat'&&S.chatWith===k)route(true);else S.chats[k].unread=true},1600)},
 report:()=>toast(L('Dziękujemy. Sprawdzimy to ogłoszenie w ciągu 24 godzin.','Thanks. We\'ll review this listing within 24 hours.')),
 savep:()=>toast(L('Profil zapisany','Profile saved')),
 role:b=>b.parentNode.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b)),
 reg:()=>{toast(L('Konto założone. Teraz potwierdź mail uczelniany.','Account created. Now confirm your university email.'));location.hash='weryfikacja'},
 vmail:()=>{S.mail='code';route(true)},
 vcode:()=>{S.verified=Math.max(S.verified,2);toast(L('Mail uczelniany potwierdzony','University email confirmed'));route(true)},
 vmobs:()=>{S.mob=true;route(true)},
 vmob:()=>{S.verified=3;S.mob=false;toast(L('Tożsamość potwierdzona przez mObywatel','Identity confirmed via mObywatel'));route(true)},
 qans:b=>{S.q.a[S.q.i]=+b.dataset.v;S.q.i++;if(S.q.i>=QUIZ.length)S.quiz=S.q.a.map((x,i)=>QUIZ[i].k[x]);route()},
 qback:()=>{S.q.i=Math.max(0,S.q.i-1);route()},
 qreset:()=>{S.q={i:0,a:[]};route()},
 skip:b=>fly('l'),
 unskip:()=>{S.skip=[];route(true)},
 invite:b=>fly('r'),
 kick:b=>{S.team=S.team.filter(x=>x!==+b.dataset.v);route(true)},
 chatp:b=>{const p=PEOPLE.find(x=>x.id===+b.dataset.v),k='p'+p.id;if(!S.chats[k])S.chats[k]={n:p.n,hue:p.hue,kind:'p',sub:['Dopasowanie '+p.pct+'%',p.pct+'% match'],m:[]};S.chatWith=k;location.hash='czat'},
 chatg:()=>{const t=PEOPLE.filter(p=>S.team.includes(p.id));S.chats.g={n:'Ola, '+t.map(p=>p.n).join(', '),ini:'E',hue:15,kind:'g',sub:[(t.length+1)+' osoby, ekipa',(t.length+1)+' people, group'],m:(S.chats.g&&S.chats.g.m)||[[0,'Cześć wszystkim! Fajnie, że się zebraliśmy 🎉','Hi all! Great that we teamed up 🎉']]};S.chatWith='g';location.hash='czat'},
 open:b=>{S.chatWith=b.dataset.v;S.chats[b.dataset.v].unread=false;route()},
 close:()=>{S.chatWith=null;route()},
 otab:b=>{location.hash=b.dataset.v==='oferty'?'wlasciciel':b.dataset.v},
 featm:b=>{S.featFor=+b.dataset.v;S.modal='feat';featModal()},
 oview:()=>toast(L('Zaproszenie na oglądanie wysłane','Viewing invitation sent')),
 sign:()=>{S.signed=true;S.bills.push({d:'01.12.2026',o:3,r:3,paid:false});toast(L(`Umowa podpisana. Opłata ${zl(3*COMM)} czeka w rozliczeniach.`,`Contract signed. A ${zl(3*COMM)} fee is waiting in Billing.`));route(true)},
 paybill:b=>{S.bills[+b.dataset.v].paid=true;toast(L('Opłacono BLIK-iem. Faktura wysłana na e-mail.','Paid with BLIK. Invoice emailed.'));route(true)},
 tostudent:()=>{location.hash='start'},
 back:b=>backModal(+b.dataset.v),
 mydata:()=>toast(L('Prototyp: w pełnej wersji pobierzesz plik ze wszystkimi swoimi danymi (RODO).','Prototype: the full app gives you a file with all your data (GDPR).')),
 delacc:()=>toast(L('Prototyp: w pełnej wersji konto i dane zostaną trwale usunięte po potwierdzeniu.','Prototype: in the full app your account and data are permanently deleted after confirmation.')),
 parents:b=>parentsModal(+b.dataset.v),
 pcopy:()=>{const t=document.getElementById('ptext').textContent;try{navigator.clipboard.writeText(t).then(()=>toast(L('Skopiowano. Wklej do SMS-a lub maila.','Copied. Paste it into a text or email.')),()=>{selText('ptext')})}catch(e){selText('ptext')}},
 psend:()=>toast(L('W pełnej wersji otworzy się SMS lub e-mail z tą wiadomością.','In the full app this opens a text or email with this message.')),
 refcopy:()=>{try{navigator.clipboard.writeText(S.ref.code).then(()=>toast(L('Kod skopiowany','Code copied')),()=>toast(S.ref.code))}catch(e){toast(S.ref.code)}},
 refsend:()=>toast(L('Zaproszenie wysłane. Dostaniesz miesiąc Premium, gdy polecona osoba zweryfikuje konto.','Invite sent. You get a month of Premium once your friend verifies.')),
 goen:()=>{S.lang='en';store.set('uv-lang','en');route(true)},
 plan:b=>{S.plan=b.dataset.v;route(true)},
 tour0:()=>showCover('intro'),tourgo:()=>goTour(0),tourre:()=>goTour(0),tourn:()=>{S.tour<TOUR.length-1?goTour(S.tour+1):showCover('outro')},tourp:()=>goTour(Math.max(0,S.tour-1)),tourx:()=>{S.cover=null;goTour(-1)},
 tourauto:()=>{S.auto=!S.auto;tourUI()},
 tourfs:()=>{try{const p=fsOn()?document.exitFullscreen():document.documentElement.requestFullscreen();if(p&&p.catch)p.catch(()=>toast(L('Pełny ekran zablokowany w podglądzie. Użyj klawisza F11.','Full screen is blocked in this preview. Use F11.'))).then(()=>setTimeout(tourUI,150))}catch(e){toast(L('Użyj klawisza F11, żeby włączyć pełny ekran.','Use F11 for full screen.'))}},
 pickc:b=>{setCity(b.dataset.v);S.modal=null;S.cq='';route()},
 mclose:(b,e)=>{if(e.target!==b)return;S.modal=null;S.cq='';cityModal()},
 pickuni:b=>{const u=UNIS[+b.dataset.v];S.uni=u.n;const inp=document.getElementById(b.dataset.for);if(inp)inp.value=u.n;document.getElementById(b.dataset.for+'-l').hidden=true;if(u.c!==S.city){setCity(u.c)}else toast(L('Uczelnia zapisana','University saved'));route(true)}
};
function featModal(){const w=document.getElementById('modalw');w.innerHTML=`<div class="modal" data-bd="fx"><div class="panel mbox" role="dialog" aria-modal="true"><h2>${L('Wyróżnij ogłoszenie','Feature this listing')}</h2><p class="mut">${L('Wyróżnione oferty są wyżej na liście i na mapie w sezonie najmu.','Featured listings appear higher in lists and on the map during rental season.')}</p>${[[7,35],[14,50]].map(p=>`<button class="opt" data-act="feat" data-v="${p[0]}"><b>${p[0]} ${L('dni','days')} · ${p[1]} zł</b><span class="mut">${p[0]===14?L('Najczęściej wybierane, płatność BLIK','Most popular, pay with BLIK'):L('Płatność BLIK','Pay with BLIK')}</span></button>`).join('')}<button class="btn full" data-act="fx">${L('Anuluj','Cancel')}</button></div></div>`}
ACT.feat=b=>{S.feat[S.featFor]=+b.dataset.v;S.modal=null;document.getElementById('modalw').innerHTML='';toast(L(`Ogłoszenie wyróżnione na ${b.dataset.v} dni`,`Listing featured for ${b.dataset.v} days`));route(true)};
ACT.fx=(b,e)=>{if(e.target!==b)return;S.modal=null;document.getElementById('modalw').innerHTML=''};
document.addEventListener('click',e=>{if(e.target.dataset&&e.target.dataset.bd){ACT[e.target.dataset.bd](e.target,e);return}const b=e.target.closest('[data-act]');if(b&&ACT[b.dataset.act]){if(b.tagName!=='A')e.preventDefault();ACT[b.dataset.act](b,e)}
 if(!e.target.closest('.combo'))document.querySelectorAll('.clist2').forEach(l=>l.hidden=true)});
const pop=document.getElementById('pop'),meb=document.getElementById('meb');
const setPop=o=>{pop.hidden=!o;meb.setAttribute('aria-expanded',o)};
meb.addEventListener('click',e=>{e.stopPropagation();setPop(pop.hidden)});
document.addEventListener('click',e=>{if(!pop.hidden&&!e.target.closest('.mew'))setPop(false)});
const goRole=r=>{setPop(false);location.hash=r==='owner'?'wlasciciel':'start'};
document.querySelector('.top').addEventListener('click',e=>{const b=e.target.closest('[data-r]');if(b)goRole(b.dataset.r)});
pop.addEventListener('change',e=>{if(e.target.id==='livecb')S.live=e.target.checked});
document.addEventListener('click',e=>{if(!e.target.closest('#themeb'))return;S.theme=isDark()?'light':'dark';store.set('uv-theme',S.theme);applyTheme();if(document.getElementById('vsvg'))drawChart()});
applyTheme();
matchMedia('(prefers-color-scheme: dark)').addEventListener('change',themeUI);
document.getElementById('cityb').addEventListener('click',()=>{S.modal='city';cityModal();setTimeout(()=>{const q=document.getElementById('cq');if(q)q.focus()},30)});
document.addEventListener('click',e=>{const b=e.target.closest('#lang [data-l]');if(!b)return;S.lang=b.dataset.l;store.set('uv-lang',S.lang);route(true)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&S.modal){S.modal=null;S.cq='';document.getElementById('modalw').innerHTML=''}
 if(S.modal)return;
 if(S.cover){if(e.key==='Escape')ACT.tourx();if(S.cover==='intro'&&(e.key==='ArrowRight'||e.key==='Enter')){e.preventDefault();ACT.tourgo()}if(S.cover==='outro'&&e.key==='ArrowLeft')goTour(TOUR.length-1);return}
 if(S.tour>=0&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){if(e.key==='ArrowRight')ACT.tourn();if(e.key==='ArrowLeft'&&S.tour>0)ACT.tourp();if(e.key==='Escape')ACT.tourx()}});
document.getElementById('tourw').addEventListener('change',e=>{if(e.target.id==='autocb')S.auto=e.target.checked});
document.getElementById('modalw').addEventListener('input',e=>{if(e.target.id!=='cq')return;S.cq=e.target.value;const pos=e.target.selectionStart;cityModal();const q=document.getElementById('cq');q.focus();q.setSelectionRange(pos,pos)});
const onDraft=e=>{const el=e.target.closest('[data-d]');if(!el)return;const d=S.draft;d[el.dataset.d]=el.value;const sum=draftSum(d);const ok=draftOk(d);const q=i=>document.getElementById(i);
 if(q('asum')){q('asum').textContent=zl(sum);q('akau').textContent=zl(num(d.kaucja)||0);q('apub').disabled=!ok;if(q('aprevb'))q('aprevb').disabled=!ok;q('amiss').textContent=ok?L('Wszystko uzupełnione','All filled in'):L('Uzupełnij tytuł i wszystkie koszty','Add a title and all costs');q('amiss').className='tag '+(ok?'ok':'warn');q('afee').textContent=(d.typ==='całe mieszkanie'?3:1)+' × '+COMM+' zł'}};
const INP={max:(v,el)=>{S.f.max=+v;document.getElementById('fmaxv').textContent=zl(+v);el.style.setProperty('--p',(v-500)/35+'%')},d:v=>S.f.d=v,wer:(v,el)=>S.f.wer=el.checked,sort:v=>S.f.sort=v,near:v=>S.f.near=+v,q:v=>S.f.q=v,od:v=>S.f.od=+v};
const onIn=e=>{const el=e.target.closest('[data-in]');if(el&&INP[el.dataset.in]){INP[el.dataset.in](el.value,el);results()}};
const onUni=e=>{const el=e.target.closest('[data-uq]');if(!el)return;const id=el.dataset.uq,l=document.getElementById(id+'-l');const q=fold(el.value.trim());if(q.length<2){l.hidden=true;return}
 const words=q.split(/\s+/);const hits=[];UNIS.forEach((u,i)=>{const h=fold(u.n+' '+u.c);if(words.every(w=>h.includes(w)))hits.push(i)});
 l.innerHTML=hits.slice(0,30).map(i=>`<button type="button" data-act="pickuni" data-v="${i}" data-for="${id}">${UNIS[i].n}<small>${UNIS[i].c} · ${({p:L('publiczna','public'),n:L('niepubliczna','private'),k:L('kościelna','church-run')})[UNIS[i].t]}</small></button>`).join('')||`<p class="mut" style="padding:10px 12px">${L('Brak wyników','No results')}</p>`;l.hidden=false};
['input','change'].forEach(t=>{app.addEventListener(t,onDraft);app.addEventListener(t,onIn)});app.addEventListener('input',onUni);app.addEventListener('focusin',onUni);
app.addEventListener('submit',e=>{e.preventDefault();const fm=e.target.dataset.form;
 if(fm==='wait'){const em=document.getElementById('wmail').value;if(!/^\S+@\S+\.\S+$/.test(em)){toast(L('Podaj poprawny e-mail','Enter a valid email'));return}S.wait[e.target.dataset.c]=true;toast(L('Zapisano. Damy znać przed startem w Twoim mieście.','Done. We\'ll let you know before your city launches.'));route(true);return}
 if(fm==='code'){const v=document.getElementById('pcode').value.trim().toUpperCase();if(!/^UV-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(v)){toast(L('Kod ma format UV-XXXX-XXXX','Codes look like UV-XXXX-XXXX'));return}S.premium=true;S.plan='p';S.camp.codes=S.camp.codes.filter(c=>c!==v);toast(L('Kod aktywny. Masz Premium bez limitu czasu.','Code activated. You have lifetime Premium.'));route(true);return}
 if(fm==='pay'){const v=document.getElementById('blik').value;if(!/^\d{6}$/.test(v)){toast(L('Kod BLIK ma 6 cyfr','A BLIK code has 6 digits'));return}S.premium=true;toast(L('Płatność przyjęta. Premium aktywne.','Payment accepted. Premium is active.'));route();return}
 if(fm==='add'){const d=S.draft;if(!draftOk(d)){toast(L('Uzupełnij tytuł i wszystkie koszty liczbami','Add a title and all costs as numbers'));return}const old=d.edit?EXTRA.find(x=>x.id===d.edit):null;const o=draftOffer(d,old?old.id:Math.max(9099,...EXTRA.map(x=>x.id))+1);
  if(old)EXTRA[EXTRA.indexOf(old)]=o;else EXTRA.push(o);S.modal=null;document.getElementById('modalw').innerHTML='';
  S.draft=newDraft();location.hash='wlasciciel';toast(old?L('Zmiany zapisane. Ogłoszenie wraca do weryfikacji.','Changes saved. The listing goes back to verification.'):L('Wysłano do weryfikacji. Zwykle trwa to do 48 godzin.','Submitted for verification. This usually takes up to 48 hours.'));return}
 if(fm!=='send')return;const i=document.getElementById('cin'),t=i.value.trim();if(!t)return;if(!S.premium&&S.sent>=10){toast(L('Limit wiadomości na dziś. Premium nie ma limitu.','Daily message limit reached. Premium has no limit.'));return}
 const k=S.chatWith,c=S.chats[k];c.m.push([1,t,t]);S.sent++;route(true);document.getElementById('cin').focus();
 setTimeout(()=>{const r=REPLY[c.kind];const x=r[c.m.length%r.length];c.m.push([0,x[0],x[1]]);if(location.hash==='#czat'&&S.chatWith===k)route(true);else c.unread=true},1300)});

