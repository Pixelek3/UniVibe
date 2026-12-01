/* UniVibe · funkcje.js: Zapisane oferty, porównanie, kalkulator ekipy, zapamiętywanie postępu i reset konta.
   Zwykły skrypt (nie moduł); wszystkie pliki z js/ dzielą jeden zakres i ładują się w kolejności z index.html. */
/* ================= zapisane, porównanie, kalkulator ekipy ================= */
S.cmp=[];S.calc={};
const savedList=()=>[...S.saved].map(findO).filter(Boolean);
const savedPanel=()=>{const L0=savedList();return `<div class="panel"><div style="display:flex;justify-content:space-between;gap:10px;align-items:center"><h3>${L('Zapisane oferty','Saved listings')}</h3><span class="tag">${L0.length}</span></div>
 ${L0.length?`<div style="display:grid;gap:10px;margin-top:12px">${L0.slice(0,3).map(o=>`<a class="mini" href="#oferta-${o.id}"><div class="ph">${room(o)}</div><div><b>${esc(lt(o.t))}</b><p class="mut" style="font-size:14px">${zl(total(o))} · ${o.c}</p></div></a>`).join('')}</div>`:`<p class="mut" style="font-size:15px;margin-top:8px">${L('Kliknij „Zapisz” na karcie oferty, a pojawi się tutaj.','Tap “Save” on a listing and it shows up here.')}</p>`}
 <div class="row" style="margin-top:12px"><a class="btn" style="flex:1" href="#zapisane">${L('Wszystkie zapisane','All saved')}</a>${S.cmp.length?`<a class="btn" style="flex:1" href="#porownaj">${L('Porównaj','Compare')} (${S.cmp.length})</a>`:''}</div></div>`};
V.zapisane=()=>{const A=savedList();return `<a class="back" href="#konto">← ${L('Konto','Account')}</a><div class="lhead"><div><h1>${L('Zapisane oferty','Saved listings')}</h1><p class="mut" style="margin-top:6px">${L('Zaznacz do 3 ofert, żeby porównać ich pełne koszty obok siebie.','Pick up to 3 listings to compare their full costs side by side.')}</p></div>${S.cmp.length?`<a class="btn pri" href="#porownaj">${L('Porównaj','Compare')} (${S.cmp.length})</a>`:''}</div>
 ${A.length?`<div class="grid">${A.map(o=>{const c=S.cmp.includes(o.id);return `<div class="savedc">${card(o)}<div class="row"><button class="btn" style="flex:1" data-act="cmp" data-v="${o.id}" aria-pressed="${c}">${c?L('W porównaniu','In comparison'):L('Porównaj','Compare')}</button><button class="btn" data-act="unsave" data-v="${o.id}">${L('Usuń','Remove')}</button></div></div>`}).join('')}</div>`
 :`<div class="empty"><h3>${L('Nie masz jeszcze zapisanych ofert','No saved listings yet')}</h3><p class="mut" style="margin:6px 0 14px">${L('Na karcie oferty kliknij „Zapisz”.','Tap “Save” on a listing page.')}</p><a class="btn pri" href="#oferty">${L('Przeglądaj oferty','Browse listings')}</a></div>`}`};
V.porownaj=()=>{const A=S.cmp.map(findO).filter(Boolean);
 if(!A.length)return `<a class="back" href="#zapisane">← ${L('Zapisane','Saved')}</a><div class="empty"><h3>${L('Nic do porównania','Nothing to compare')}</h3><p class="mut" style="margin:6px 0 14px">${L('Dodaj oferty przyciskiem „Dodaj do porównania” albo z listy zapisanych.','Add listings with “Add to comparison” or from your saved list.')}</p><a class="btn pri" href="#zapisane">${L('Zapisane oferty','Saved listings')}</a></div>`;
 const mies=o=>o.czynsz+o.media+o.net+o.admin,min=Math.min(...A.map(total));
 const rows=[[L('Na miesiąc z opłatami','Monthly incl. bills'),o=>`<b>${zl(mies(o))}</b>`],[L('Na osobę','Per person'),o=>`<b>${zl(total(o))}</b>${A.length>1&&total(o)===min?` <span class="tag ok">${L('najtaniej','cheapest')}</span>`:''}`],[L('Czynsz','Rent'),o=>zl(o.czynsz)],[L('Media','Bills'),o=>zl(o.media)],['Internet',o=>zl(o.net)],[L('Kaucja','Deposit'),o=>zl(o.kaucja)],[L('Pierwsza wpłata','First payment'),o=>zl(mies(o)+o.kaucja)],[L('Rodzaj','Type'),o=>`${typN(o.typ)}, ${o.m2} m²`],[L('Miejsca','Places'),o=>String(o.osob)],[L('Dojazd do Twojej uczelni','Commute to your university'),o=>{const m=myMin(o);return m===null?'–':m+' min'}],[L('Weryfikacja','Verification'),o=>o.wer&&o.werW?`<span class="tag ok">${L('pełna','full')}</span>`:`<span class="tag warn">${L('w toku','in progress')}</span>`],[L('Od kiedy','Available from'),o=>dt(o.od)]];
 return `<a class="back" href="#zapisane">← ${L('Zapisane','Saved')}</a><div class="lhead"><div><h1>${L('Porównanie ofert','Compare listings')}</h1><p class="mut" style="margin-top:6px">${L('Wszystkie koszty obok siebie. Najtańsza oferta na osobę jest oznaczona.','All costs side by side. The cheapest per person is marked.')}</p></div></div>
 <div class="panel scroll"><table class="cmp cmpo"><thead><tr><th></th>${A.map(o=>`<th><a class="mini" href="#oferta-${o.id}" style="grid-template-columns:minmax(0,1fr)"><div class="ph">${room(o)}</div><b style="white-space:normal">${esc(lt(o.t))}</b></a><span class="mut" style="font-weight:400;font-size:14px;white-space:normal">${dzName(o.d)}, ${o.c}</span></th>`).join('')}</tr></thead>
 <tbody>${rows.map(r=>`<tr><td>${r[0]}</td>${A.map(o=>`<td>${r[1](o)}</td>`).join('')}</tr>`).join('')}<tr><td></td>${A.map(o=>`<td><button class="chip" data-act="cmp" data-v="${o.id}">${L('Usuń z porównania','Remove')}</button></td>`).join('')}</tr></tbody></table></div>`};
const calcHTML=o=>{if(o.typ!=='całe mieszkanie'||o.osob<2)return '';const n=Math.min(o.osob,Math.max(1,S.calc[o.id]||Math.min(o.osob,grpN())));const mies=o.czynsz+o.media+o.net+o.admin;
 return `<div class="panel"><h3>${L('Kalkulator dla ekipy','Group calculator')}</h3><p class="mut" style="font-size:15px;margin:6px 0 12px">${L('Ile zapłaci każda osoba przy podziale po równo?','What each person pays when splitting equally')}</p>
 <div class="seg" role="group" aria-label="${L('Liczba osób','Number of people')}">${Array.from({length:o.osob},(_,i)=>i+1).map(k=>`<button class="${k===n?'on':''}" data-act="calcn" data-v="${o.id}" data-n="${k}" aria-pressed="${k===n}">${k} ${S.lang==='en'?(k===1?'person':'people'):pl3(k,'osoba','osoby','osób')}</button>`).join('')}</div>
 <table class="costs" style="margin-top:12px"><tbody><tr><td>${L('Co miesiąc na osobę','Monthly per person')}</td><td>${zl(Math.round(mies/n))}</td></tr><tr><td>${L('Kaucja na osobę','Deposit per person')}</td><td>${zl(Math.round(o.kaucja/n))}</td></tr><tr class="sum"><td>${L('Pierwsza wpłata na osobę','First payment per person')}</td><td>${zl(Math.round((mies+o.kaucja)/n))}</td></tr></tbody></table>
 ${n<o.osob?`<p class="mut" style="font-size:14px;margin-top:8px">${L(`Przy ${n} z ${o.osob} miejsc wolne pokoje opłacacie razem.`,`With ${n} of ${o.osob} places, you share the cost of the empty rooms.`)}</p>`:''}</div>`};
ACT.cmp=b=>{const id=+b.dataset.v;if(S.cmp.includes(id))S.cmp=S.cmp.filter(x=>x!==id);else{if(S.cmp.length>=3){toast(L('Porównasz najwyżej 3 oferty naraz','You can compare up to 3 listings'));return}S.cmp.push(id);toast(L('Dodano do porównania','Added to comparison'))}route(true)};
ACT.unsave=b=>{const id=+b.dataset.v;S.saved.delete(id);S.cmp=S.cmp.filter(x=>x!==id);route(true)};
ACT.calcn=b=>{S.calc[+b.dataset.v]=+b.dataset.n;route(true)};

/* ================= serduszko, obniżki cen, mapa z grupami, ogłoszenia właściciela ================= */
S.drops={};
const savedBadge=()=>{const b=document.getElementById('savedb');if(!b)return;const n=S.saved.size;b.hidden=S.role==='owner';b.innerHTML=ic('heart',20)+(n?`<span class="badge">${n}</span>`:'');b.setAttribute('aria-label',L('Zapisane oferty','Saved listings')+': '+n);b.title=L('Zapisane oferty','Saved listings');b.classList.toggle('on',n>0)};
const DROP_MS=20000,dropWait=new Set();
const schedDrop=id=>{if(S.drops[id]||dropWait.has(id))return;dropWait.add(id);setTimeout(()=>{dropWait.delete(id);if(!S.saved.has(id)||S.drops[id])return;
 if(!S.live||S.tour>=0||S.cover||S.modal||document.hidden){schedDrop(id);return}const o=findO(id);if(!o||o.id>=9100)return;
 const by=o.czynsz>=1000?100:50;S.drops[id]={by};o.czynsz-=by;o._drop=by;saveState();
 showNote({a:['ic','coins'],t:[`Cena w dół o ${by} zł: ${o.t[0]}`,`Price down ${by} zł: ${o.t[1]}`],h:'oferta-'+id});
 if(['#oferta-'+id,'#zapisane','#porownaj','#oferty','#start'].includes(location.hash))route(true)},DROP_MS)};
ACT.heart=b=>{const id=+b.dataset.v,on=!S.saved.has(id);on?S.saved.add(id):S.saved.delete(id);if(!on)S.cmp=S.cmp.filter(x=>x!==id);
 const o=findO(id),t=o?esc(lt(o.t)):'';document.querySelectorAll(`.heart[data-v="${id}"]`).forEach(h=>{h.classList.toggle('on',on);h.setAttribute('aria-pressed',on);h.setAttribute('aria-label',(on?L('Usuń z zapisanych','Remove from saved'):L('Zapisz ofertę','Save listing'))+': '+t)});
 toast(on?L('Dodano do zapisanych','Saved'):L('Usunięto z zapisanych','Removed from saved'));if(on)schedDrop(id);savedBadge();saveState();if(location.hash==='#zapisane')route(true)};
{const save0=ACT.save;ACT.save=b=>{save0(b);const id=+b.dataset.v;if(S.saved.has(id))schedDrop(id);savedBadge()}}
/* mapa: pinezki bliżej niż 46 px łączą się w grupę; klik w pinezkę pokazuje małą kartę oferty */
const popHTML=o=>`<a class="mpop" href="#oferta-${o.id}"><div class="ph">${room(o)}</div><b>${esc(lt(o.t))}</b><span>${zl(total(o))} ${L('z opłatami','incl. bills')} · ${dzName(o.d)}</span><span class="mpop-go">${L('Zobacz ofertę','View listing')} →</span></a>`;
function drawPins(){const LF=window.L,m=MAP.m;if(!m||!MAP.pts)return;MAP.layer.clearLayers();const groups=[];
 MAP.pts.forEach(p=>{const px=m.latLngToLayerPoint(p.ll);const g=groups.find(g=>g.px.distanceTo(px)<46);if(g)g.items.push(p);else groups.push({px,items:[p]})});
 groups.forEach(g=>{if(g.items.length===1){const {o,ll}=g.items[0];
   LF.marker(ll,{icon:LF.divIcon({className:'lpin',html:`<span class="pin ${o.wer&&o.werW?'ok':''}">${zl(total(o))}</span>`,iconSize:[0,0]}),title:lt(o.t)+', '+zl(total(o)),alt:lt(o.t),keyboard:true,riseOnHover:true}).bindPopup(popHTML(o),{maxWidth:280,minWidth:240,className:'upop'}).addTo(MAP.layer);return}
  const b=LF.latLngBounds(g.items.map(x=>x.ll)),n=g.items.length,min=Math.min(...g.items.map(x=>total(x.o)));
  const lab=`${n} ${S.lang==='en'?'listings':pl3(n,'oferta','oferty','ofert')} · ${L('od','from')} ${zl(min)}`;
  const mk=LF.marker(b.getCenter(),{icon:LF.divIcon({className:'lpin',html:`<span class="pin grp">${lab}</span>`,iconSize:[0,0]}),title:lab,keyboard:true,riseOnHover:true,zIndexOffset:500}).addTo(MAP.layer);
  mk.on('click',()=>{if(m.getZoom()>=15){mk.bindPopup(`<div class="mlistp"><b>${lab}</b>${g.items.map(x=>`<a href="#oferta-${x.o.id}">${esc(lt(x.o.t))} · ${zl(total(x.o))}</a>`).join('')}</div>`,{className:'upop'}).openPopup();return}
   const z=m.getZoom();m.fitBounds(b,{padding:[70,70],maxZoom:16});if(m.getZoom()===z)m.setView(b.getCenter(),Math.min(z+2,16))})})}
/* ogłoszenia właściciela: wspólny obiekt oferty z formularza (wysyłka i podgląd), edycja, usuwanie, zdjęcia */
const draftOffer=(d,id)=>({id,c:d.c,t:[d.t,d.t],d:(DZ[d.c]||GEN.map(g=>g[0]))[0],ul:'',typ:d.typ,m2:d.typ==='całe mieszkanie'?55:14,osob:d.typ==='całe mieszkanie'?3:d.typ==='pokój dwuosobowy'?2:1,wsp:d.typ==='całe mieszkanie'?0:2,czynsz:num(d.czynsz),media:num(d.media),net:num(d.net),admin:num(d.admin)||0,kaucja:num(d.kaucja),wer:false,werW:true,od:[1,10],u:(CITY[d.c]||[]).slice(0,2).map((u,i)=>[u.n,12+i*8]),hue:id*37%360,wl:'Marek W.',opis:[d.opis||'Opis w przygotowaniu.',d.opis||'Description coming soon.'],photos:(d.photos||[]).slice(0,4),src:{t:d.t,c:d.c,typ:d.typ,czynsz:d.czynsz,media:d.media,net:d.net,admin:d.admin,kaucja:d.kaucja,opis:d.opis}});
ACT.oedit=b=>{const o=EXTRA.find(x=>x.id===+b.dataset.v);if(!o)return;S.draft={...newDraft(),...(o.src||{t:o.t[0],c:o.c,typ:o.typ,czynsz:String(o.czynsz),media:String(o.media),net:String(o.net),admin:String(o.admin),kaucja:String(o.kaucja),opis:o.opis[0]}),photos:(o.photos||[]).slice(),edit:o.id};location.hash='dodaj'};
ACT.ocancel=()=>{S.draft=newDraft();location.hash='wlasciciel'};
ACT.odel=b=>{const o=EXTRA.find(x=>x.id===+b.dataset.v);if(!o)return;modal(`<h2>${L('Usunąć ogłoszenie?','Delete this listing?')}</h2><p>„${esc(o.t[0])}” ${L('zniknie z listy ofert i z zapisanych u studentów. Tego nie da się cofnąć.','will disappear from listings and from students’ saved lists. This can’t be undone.')}</p><div class="row"><button class="btn" style="flex:1" data-act="fx">${L('Anuluj','Cancel')}</button><button class="btn pri" style="flex:1" data-act="odelgo" data-v="${o.id}">${L('Usuń ogłoszenie','Delete listing')}</button></div>`)};
ACT.odelgo=b=>{const id=+b.dataset.v,i=EXTRA.findIndex(x=>x.id===id);if(i>=0)EXTRA.splice(i,1);S.saved.delete(id);S.cmp=S.cmp.filter(x=>x!==id);S.short=S.short.filter(x=>x.id!==id);if(S.draft.edit===id)S.draft=newDraft();S.modal=null;document.getElementById('modalw').innerHTML='';toast(L('Ogłoszenie usunięte','Listing deleted'));route(true)};
ACT.phdel=b=>{S.draft.photos.splice(+b.dataset.v,1);route(true)};
const shrink=f=>new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const W=Math.min(960,im.width),H=Math.round(im.height*W/im.width);const c=document.createElement('canvas');c.width=W;c.height=H;c.getContext('2d').drawImage(im,0,0,W,H);ok(c.toDataURL('image/jpeg',.75))};im.onerror=no;im.src=r.result};r.onerror=no;r.readAsDataURL(f)});
app.addEventListener('change',async e=>{const inp=e.target.closest('[data-photos]');if(!inp)return;const d=S.draft;d.photos=d.photos||[];
 const files=[...inp.files].filter(f=>f.type.startsWith('image/')).slice(0,4-d.photos.length);if(!files.length){toast(L('Wybierz pliki ze zdjęciami','Choose image files'));return}
 try{for(const f of files)d.photos.push(await shrink(f))}catch(err){toast(L('Nie udało się wczytać zdjęcia','Couldn’t read that photo'))}route(true)});
ACT.aprev=()=>{const d=S.draft;if(!draftOk(d))return;const o=draftOffer(d,0),mies=o.czynsz+o.media+o.net+o.admin;
 modal(`<div style="display:flex;justify-content:space-between;align-items:center;gap:10px"><h2>${L('Tak zobaczą to studenci','What students will see')}</h2><button class="chip" data-act="fx" aria-label="${L('Zamknij','Close')}">✕</button></div>
 <div class="pvw" inert>${card(o)}</div>
 <table class="costs"><tbody><tr><td>${L('Co miesiąc','Monthly')}</td><td>${zl(mies)}</td></tr><tr><td>${L('Kaucja','Deposit')}</td><td>${zl(o.kaucja)}</td></tr><tr class="sum"><td>${L('Pierwsza wpłata przy umowie','First payment at signing')}</td><td>${zl(mies+o.kaucja)}</td></tr></tbody></table>
 <p class="mut" style="font-size:14px">${L('Po wysłaniu ogłoszenie czeka na weryfikację zdjęć i adresu (do 48 godzin).','After you submit, photos and address are checked (up to 48 hours).')}</p>
 <div class="row"><button class="btn" style="flex:1" data-act="fx">${L('Wróć do edycji','Back to editing')}</button><button class="btn pri" style="flex:1" data-act="apubgo">${d.edit?L('Zapisz zmiany','Save changes'):L('Wyślij do weryfikacji','Submit for verification')}</button></div>`)};
ACT.apubgo=()=>{const f=document.querySelector('form[data-form="add"]');if(f)f.requestSubmit()};

/* ================= centrum powiadomień (dzwonek w nagłówku) ================= */
S.notes=[];
const NOTES_MAX=30;
const addNote=n=>{const t=Array.isArray(n.t)?n.t:[n.t,n.t];S.notes.unshift({a:n.a,t,h:n.h,chat:n.chat||null,ts:Date.now(),read:false});S.notes.length=Math.min(S.notes.length,NOTES_MAX);bellBadge();if(!bellp.hidden)bellRender();saveState()};
const bellb=document.getElementById('bellb'),bellp=document.getElementById('bellp');
const ago=ts=>{const m=Math.floor((Date.now()-ts)/60000);if(m<1)return L('przed chwilą','just now');if(m<60)return L(`${m} min temu`,`${m} min ago`);const h=Math.floor(m/60);if(h<24)return L(`${h} godz. temu`,`${h} h ago`);return new Date(ts).toLocaleDateString(S.lang==='en'?'en-GB':'pl-PL',{day:'numeric',month:'long'})};
function bellBadge(){const n=S.notes.filter(x=>!x.read).length;bellb.innerHTML=ic('bell',20)+(n?`<span class="badge">${n>9?'9+':n}</span>`:'');const t=L('Powiadomienia','Notifications');bellb.setAttribute('aria-label',n?`${t}: ${n} ${L('nieprzeczytane','unread')}`:t);bellb.title=t}
function bellRender(){const N=S.notes,un=N.some(x=>!x.read);
 bellp.innerHTML=`<div class="nh"><b>${L('Powiadomienia','Notifications')}</b>${un?`<button type="button" class="chip" data-act="nread">${L('Oznacz jako przeczytane','Mark all as read')}</button>`:''}</div>
 ${N.length?`<div class="nlist">${N.map((x,i)=>`<a class="ni ${x.read?'':'un'}" href="#${x.h}" data-note="${i}">${noteAv(x)}<div class="nb"><p>${esc(lt(x.t))}</p><small>${ago(x.ts)}${x.read?'':` · <span class="nnew">${L('nowe','new')}</span>`}</small></div></a>`).join('')}</div>
 <button type="button" class="chip" data-act="nclear" style="justify-self:start">${L('Wyczyść listę','Clear list')}</button>`
 :`<p class="mut" style="font-size:15px">${L('Nie masz jeszcze powiadomień. Pojawią się tu obniżki cen zapisanych ofert, nowe wiadomości i zaproszenia do ekipy.','No notifications yet. Price drops on saved listings, new messages and group invites will show up here.')}</p>`}`}
const bellSet=o=>{if(o){setPop(false);bellRender();bellp.hidden=false;bellb.setAttribute('aria-expanded','true');const f=bellp.querySelector('a,button');if(f)f.focus()}else{bellp.hidden=true;bellb.setAttribute('aria-expanded','false');if(S.notes.some(x=>!x.read)&&bellp.dataset.seen){S.notes.forEach(x=>x.read=true);bellBadge();saveState()}delete bellp.dataset.seen}};
bellb.addEventListener('click',e=>{e.stopPropagation();const open=bellp.hidden;bellSet(open);if(open)bellp.dataset.seen='1'});
bellp.addEventListener('click',e=>{const a=e.target.closest('[data-note]');if(!a)return;const x=S.notes[+a.dataset.note];if(x){x.read=true;if(x.chat)S.chatWith=x.chat}bellSet(false);bellBadge();saveState()});
document.addEventListener('click',e=>{if(!bellp.hidden&&!e.target.closest('#bellw'))bellSet(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!bellp.hidden){bellSet(false);bellb.focus()}});
meb.addEventListener('click',()=>{if(!bellp.hidden)bellSet(false)});
ACT.nread=()=>{S.notes.forEach(x=>x.read=true);bellBadge();bellRender();saveState();const f=bellp.querySelector('a,button');if(f)f.focus()};
ACT.nclear=()=>{S.notes=[];bellBadge();bellRender();saveState();bellb.focus();bellSet(false)};
/* ================= zapamiętywanie postępu i reset konta ================= */
const KEEP=['city','uni','verified','mail','quiz','q','premium','plan','cmp','calc','team','skip','short','chats','sent','signed','bills','camp','wait','feat','draft','drops','notes','ni'];
let resetting=false;
const saveState=()=>{if(resetting)return;try{const o={v:1,saved:[...S.saved],extra:EXTRA};KEEP.forEach(k=>o[k]=S[k]);localStorage.setItem('uv-state',JSON.stringify(o))}catch(e){}};
(()=>{try{const o=JSON.parse(localStorage.getItem('uv-state')||'null');if(!o||o.v!==1)return;KEEP.forEach(k=>{if(k in o&&o[k]!==undefined)S[k]=o[k]});S.saved=new Set(o.saved||[]);(o.extra||[]).forEach(x=>EXTRA.push(x));if(!CITY[S.city])S.city='Kraków'}catch(e){}})();
addEventListener('pagehide',saveState);document.addEventListener('visibilitychange',()=>{if(document.hidden)saveState()});
ACT.resetacc=()=>{setPop(false);modal(`<h2>${L('Zresetować konto?','Reset your account?')}</h2><p>${L('Usuniemy wszystko, co aplikacja zapamiętała: zapisane oferty, porównanie, quiz, ekipę, czaty, weryfikację, Premium, wpłaty na zbiórkę i dodane ogłoszenia. Tego nie da się cofnąć.','We’ll delete everything the app remembered: saved listings, comparison, quiz, group, chats, verification, Premium, crowdfunding pledges and added listings. This can’t be undone.')}</p><p class="mut" style="font-size:14px">${L('Język i tryb jasny lub ciemny zostaną bez zmian.','Language and light or dark mode stay as they are.')}</p><div class="row"><button class="btn" style="flex:1" data-act="fx">${L('Anuluj','Cancel')}</button><button class="btn pri" style="flex:1" data-act="resetgo">${L('Zresetuj konto','Reset account')}</button></div>`)};
ACT.resetgo=()=>{resetting=true;try{localStorage.removeItem('uv-state')}catch(e){}location.hash='start';location.reload()};

