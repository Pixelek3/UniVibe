/* UniVibe · zdarzenia.js: Filtry, szkic ogłoszenia, liczniki, przesuwanie kart, powiadomienia, podświetlenie w pokazie, stopka.
   Zwykły skrypt (nie moduł); wszystkie pliki z js/ dzielą jeden zakres i ładują się w kolejności z index.html. */
/* ================= nawigacja i zdarzenia ================= */
const F0=()=>({max:4000,d:'*',typ:'*',wer:false,sort:'cena',view:S.f?S.f.view:'lista',near:0,q:'',od:0});
S.f=F0();
const num=v=>{const t=String(v??'').replace(/zł/gi,'').replace(/[\s\u00a0]/g,'').replace(',','.');return t===''||!/^\d+(\.\d+)?$/.test(t)?NaN:Math.round(+t)};
const draftOk=d=>!!String(d.t).trim()&&num(d.czynsz)>0&&['media','net','kaucja'].every(k=>num(d[k])>=0)&&(String(d.admin).trim()===''||num(d.admin)>=0);
const draftSum=d=>['czynsz','media','net','admin'].reduce((s,k)=>s+(num(d[k])||0),0);
const newDraft=()=>({t:'',c:S.city,typ:'pokój',czynsz:'',media:'',net:'',admin:'0',kaucja:'',opis:'',photos:[]});S.draft=newDraft();
const RM=matchMedia('(prefers-reduced-motion: reduce)');
function counters(){if(RM.matches)return;document.querySelectorAll('[data-count]').forEach(el=>{const t=+el.dataset.count,dec=+(el.dataset.dec||0),suf=el.dataset.suf||'',pre=el.dataset.pre||'';const t0=performance.now();
 const fmt=v=>dec?v.toFixed(dec).replace('.',S.lang==='en'?'.':','):Math.round(v).toLocaleString(S.lang==='en'?'en-US':'pl-PL');
 const f=now=>{const k=Math.min(1,(now-t0)/900),v=t*(1-Math.pow(1-k,3));el.textContent=pre+fmt(v)+suf;if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)})}
function fly(d){const c=document.querySelector('.pc[data-id]');if(!c)return;const id=+c.dataset.id;
 if(d==='r'&&c.dataset.full){c.style.transform='';toast(L('Ekipa ma już 3 osoby','Your group already has 3 people'));return}
 c.style.transform='';c.classList.add('out-'+d);setTimeout(()=>{if(d==='r'){S.team.push(id);toast(PEOPLE.find(p=>p.id===id).n+L(' dołącza do Twojej ekipy',' joins your group'))}else S.skip.push(id);route(true)},RM.matches?0:300)}
function bindSwipe(){const c=document.querySelector('.pc[data-id]');if(!c)return;let x0=null,dx=0;const sy=c.querySelector('.stamp.y'),sn=c.querySelector('.stamp.n');
 c.addEventListener('pointerdown',e=>{if(e.target.closest('button,a'))return;x0=e.clientX;dx=0;c.classList.add('drag');try{c.setPointerCapture(e.pointerId)}catch(_){}});
 c.addEventListener('pointermove',e=>{if(x0===null)return;dx=e.clientX-x0;c.style.transform=`translateX(${dx}px) rotate(${dx/22}deg)`;sy.style.opacity=Math.max(0,Math.min(1,dx/120));sn.style.opacity=Math.max(0,Math.min(1,-dx/120))});
 const end=()=>{if(x0===null)return;x0=null;c.classList.remove('drag');if(dx>120)fly('r');else if(dx<-120)fly('l');else{c.style.transform='';sy.style.opacity=0;sn.style.opacity=0}};
 c.addEventListener('pointerup',end);c.addEventListener('pointercancel',end)}
const NOTI={student:[
 ()=>({a:['K',330],t:L('Kasia polubiła Twój profil. Macie 92% zgodności.','Kasia liked your profile. You\'re a 92% match.'),h:'ekipa'}),
 ()=>{const o=offersFor(S.city).filter(o=>o.wer&&o.werW).sort((a,b)=>total(a)-total(b))[0];return o&&{a:['ic','shield'],t:L(`Nowa zweryfikowana oferta: ${o.t[0]}, ${zl(total(o))} z opłatami`,`New verified listing: ${o.t[1]}, ${zl(total(o))} incl. bills`),h:'oferta-'+o.id}},
 ()=>({a:['MW',150],t:L('Marek W. odpisał: „Zapraszam w sobotę o 12:00”','Marek W. replied: “Come over on Saturday at 12:00”'),h:'czat',chat:'o3'}),
 ()=>({a:['Z',190],t:L('Zuza zaprasza Cię do swojej ekipy','Zuza invited you to her group'),h:'ekipa'}),
 ()=>S.verified<3?{a:['ic','shield'],t:L('Dokończ weryfikację, a właściciele odpiszą Ci szybciej','Finish verification to get faster replies from owners'),h:'weryfikacja'}:null,],
 owner:[
 ()=>({a:['Z',190],t:L('Nowa ekipa zainteresowana: Ekipa Zuzy, 84% zgodności','New interested group: Zuza\'s group, 84% match'),h:'kandydaci'}),
 ()=>({a:['ic','shield'],t:L('Weryfikacja zakończona: Jasny pokój przy Wiśle','Verification complete: Bright room by the Vistula'),h:'wlasciciel'}),
 ()=>({a:['OK',270],t:L('Ola K. pyta o oglądanie mieszkania na Masarskiej','Ola K. asked about viewing the Masarska flat'),h:'kandydaci'}),
 ()=>({a:['ic','coins'],t:L('Wyróżnienie działa: 218 wyświetleń dziś','Featuring works: 218 views today'),h:'wlasciciel'})]};
/* S.ni: ile powiadomień z serii już było (zapamiętywane, żeby po odświeżeniu się nie powtarzały).
   Każde powiadomienie powstaje w obu językach, bo trafia też do historii w dzwonku. */
S.ni={student:0,owner:0};
const bothLang=f=>{const l=S.lang;S.lang='pl';const a=f();S.lang='en';const b=f();S.lang=l;return a&&b?{...a,t:[a.t,b.t]}:null};
function notify(){if(!S.live||S.tour>=0||S.cover||S.modal||document.hidden)return;const L0=NOTI[S.role];while(S.ni[S.role]<L0.length){const n=bothLang(L0[S.ni[S.role]++]);if(n){showNote(n);return}}}
const noteAv=n=>n.a[0]==='ic'?`<div class="av" style="background:var(--brand)">${ic(n.a[1],18)}</div>`:`<div class="av" style="background:hsl(${n.a[1]} 45% 42%)">${n.a[0]}</div>`;
function showNote(n){addNote(n);const w=document.getElementById('ntw');w.querySelectorAll('.nt').forEach(x=>x.remove());const av=noteAv(n);
 /* powiadomienie: link i osobny przycisk zamknięcia (przycisk w linku to niepoprawny HTML) */
 const a=document.createElement('div');a.className='nt';a.setAttribute('role','status');a.innerHTML=`<a class="nt-l" href="#${n.h}">${av}<div style="flex:1"><small>UniVibe · ${L('teraz','now')}</small><p>${esc(lt(n.t))}</p></div></a><button class="chip" type="button" aria-label="${L('Zamknij powiadomienie','Close notification')}">✕</button>`;
 const close=()=>{a.classList.add('out');setTimeout(()=>a.remove(),RM.matches?0:300)};
 a.querySelector('button').addEventListener('click',close);
 a.querySelector('a').addEventListener('click',()=>{if(n.chat){S.chatWith=n.chat}close()});
 w.appendChild(a);setTimeout(close,7000)}
setTimeout(()=>{notify();setInterval(notify,15000)},6000);
function spotlight(){document.querySelectorAll('.spot').forEach(e=>e.classList.remove('spot'));if(S.tour<0)return;const sel=TOUR[S.tour][3];if(!sel)return;
 setTimeout(()=>{if(S.tour<0)return;const el=document.querySelector(sel);if(!el)return;el.classList.add('spot');const r=el.getBoundingClientRect(),tc=document.querySelector('.tourc'),ch=(tc?tc.offsetHeight:0)+(innerWidth<=1024?90:30),top=72,avail=innerHeight-ch-top;window.scrollTo({top:Math.max(0,scrollY+r.top-top-Math.max(12,(avail-r.height)/2)),behavior:RM.matches?'auto':'smooth'})},RM.matches?0:550)}
const AFTER={ekipa:bindSwipe,wlasciciel:drawChart,oferty:results,czat:()=>{const m=document.getElementById('msgs');if(m)m.scrollTop=m.scrollHeight}};
const app=document.getElementById('app');
const FOOT=()=>`<footer class="foot"><div class="who2">${LOGO('#ff5b3a','#fff')}<div><b>${L('Projekt wykonali: Maciej Latos i Karolina Sadurska','Project by Maciej Latos and Karolina Sadurska')}</b><br>${L('UniVibe, prototyp aplikacji webowej','UniVibe, web app prototype')} · 2026</div></div><div style="display:grid;gap:10px;justify-items:end"><div class="row fset" style="gap:8px;align-items:center"><div class="lang" id="lang" role="group" aria-label="${L('Język','Language')}"><button type="button" data-l="pl">PL</button><button type="button" data-l="en">EN</button></div><button class="chip themeb" id="themeb" type="button"></button></div><div class="row" style="gap:6px 16px">${[['zbiorka',L('Zbiórka','Crowdfunding')],['sciana',L('Ściana założycieli','Founders’ wall')],['erasmus','Erasmus'],['hipotezy',L('Hipotezy','Hypotheses')],['prywatnosc',L('Prywatność','Privacy')],['projekt',L('O projekcie','About')]].map(x=>`<a href="#${x[0]}" style="color:var(--brand-ink);font-weight:700;text-decoration:none">${x[1]}</a>`).join('')}</div><span>${L('Dane w aplikacji są przykładowe. Zdjęcia wnętrz: ','All data in the app is sample data. Interior photos: ')}<a href="https://unsplash.com/license" target="_blank" rel="noopener" style="color:inherit">Unsplash</a></span></div></footer>`;
