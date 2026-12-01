/* UniVibe · dane.js: Dane uczelni, stan aplikacji (S), tłumaczenia L(), formatowanie i ikony.
   Zwykły skrypt (nie moduł); wszystkie pliki z js/ dzielą jeden zakres i ładują się w kolejności z index.html. */
/* ================= dane: uczelnie ================= */
const RAW=window.UNIS_RAW||'';
const UNIS=RAW.trim().split('\n').map(l=>{const[n,c,t]=l.split('|');return{n,c,t}});
const CITY={};UNIS.forEach(u=>{(CITY[u.c]=CITY[u.c]||[]).push(u)});
const CITIES=Object.keys(CITY).sort((a,b)=>CITY[b].length-CITY[a].length||a.localeCompare(b,'pl'));
const fold=s=>s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/ł/g,'l');
const ABBR={'Uniwersytet Ekonomiczny w Krakowie':'UEK','Uniwersytet Jagielloński w Krakowie':'UJ','Akademia Górniczo-Hutnicza im. Stanisława Staszica w Krakowie':'AGH','Politechnika Krakowska im. Tadeusza Kościuszki':'PK','Uniwersytet Rolniczy im. Hugona Kołłątaja w Krakowie':'URK','Uniwersytet Komisji Edukacji Narodowej w Krakowie':'UKEN','Uniwersytet Warszawski':'UW','Politechnika Warszawska':'PW','Szkoła Główna Handlowa w Warszawie':'SGH','Szkoła Główna Gospodarstwa Wiejskiego w Warszawie':'SGGW','Warszawski Uniwersytet Medyczny':'WUM','Uniwersytet Wrocławski':'UWr','Politechnika Wrocławska':'PWr','Uniwersytet Ekonomiczny we Wrocławiu':'UEW','Uniwersytet im. Adama Mickiewicza w Poznaniu':'UAM','Politechnika Poznańska':'PP','Uniwersytet Ekonomiczny w Poznaniu':'UEP','Uniwersytet Gdański':'UG','Politechnika Gdańska':'PG','Gdański Uniwersytet Medyczny':'GUMed','Uniwersytet Łódzki':'UŁ','Politechnika Łódzka':'PŁ','Uniwersytet Śląski w Katowicach':'UŚ','Uniwersytet Ekonomiczny w Katowicach':'UEKat','Uniwersytet Marii Curie-Skłodowskiej w Lublinie':'UMCS','Katolicki Uniwersytet Lubelski Jana Pawła II':'KUL','Uniwersytet Mikołaja Kopernika w Toruniu':'UMK','Uniwersytet Szczeciński':'US','Zachodniopomorski Uniwersytet Technologiczny w Szczecinie':'ZUT','Uniwersytet w Białymstoku':'UwB','Politechnika Białostocka':'PB','Uniwersytet Rzeszowski':'UR','Politechnika Rzeszowska im. Ignacego Łukasiewicza':'PRz','Uniwersytet Warmińsko-Mazurski w Olsztynie':'UWM','Politechnika Śląska':'PŚ','Uniwersytet SWPS':'SWPS','Akademia Leona Koźmińskiego w Warszawie':'ALK','Uniwersytet Kardynała Stefana Wyszyńskiego w Warszawie':'UKSW','Uniwersytet Opolski':'UO','Uniwersytet Zielonogórski':'UZ','Uniwersytet Jana Kochanowskiego w Kielcach':'UJK','Politechnika Świętokrzyska':'PŚk','Uniwersytet Kazimierza Wielkiego w Bydgoszczy':'UKW','Politechnika Lubelska':'PL'};
const us=n=>{if(ABBR[n])return ABBR[n];const x=n.split(/ (?:im\.|w |we |z siedzibą)/)[0].replace(/ -.*$/,'');return x.length>34?x.slice(0,32).trim()+'…':x};

/* ================= stan ================= */
const store={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
const S={lang:store.get('uv-lang')==='en'?'en':'pl',city:'Kraków',uni:'Uniwersytet Ekonomiczny w Krakowie',verified:1,quiz:false,premium:false,
 f:null,fopen:false,saved:new Set(),mail:'form',mob:false,q:{i:0,a:[]},team:[],skip:[],sent:3,chatWith:null,
 otab:'oferty',feat:{},featFor:null,plan:'p',draft:null,tour:-1,modal:null,uq:'',signed:false,role:'student',live:true,theme:store.get('uv-theme'),
 bills:[{d:'12.09.2026',o:1,r:1,paid:true},{d:'03.10.2026',o:9001,r:2,paid:true}]};
const L=(pl,en)=>S.lang==='en'?en:pl;
const zl=n=>(S.lang==='en'?n.toLocaleString('en-US'):n.toLocaleString('pl-PL'))+' zł';
const pl3=(n,a,b,c)=>n===1?a:(n%10>=2&&n%10<=4&&(n%100<10||n%100>=20))?b:c;
const cnt=(n,a,b,c,e1,e2)=>n+' '+(S.lang==='en'?(n===1?e1:e2):pl3(n,a,b,c));
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const selText=id=>{const r=document.createRange();r.selectNodeContents(document.getElementById(id));const sel=getSelection();sel.removeAllRanges();sel.addRange(r);toast(L('Zaznaczono tekst, skopiuj go skrótem Ctrl+C','Text selected, copy it with Ctrl+C'))};
const toast=t=>{const d=document.createElement('div');d.className='toast';d.setAttribute('role','status');d.textContent=t;document.body.appendChild(d);setTimeout(()=>d.remove(),2600)};

/* ================= ikony ================= */
const I={home:'<path d="M3 11 12 4l9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',team:'<circle cx="9" cy="8" r="3.5"/><circle cx="17" cy="9.5" r="2.5"/><path d="M2.5 20c.5-4 3-6 6.5-6s6 2 6.5 6M15 14.5c3 0 5.5 1.5 6 5"/>',chat:'<path d="M4 5h16v11H9l-5 4z"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4.5 4-7 8-7s7 2.5 8 7"/>',shield:'<path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',coins:'<ellipse cx="12" cy="6.5" rx="7" ry="3"/><path d="M5 6.5v5c0 1.7 3.1 3 7 3s7-1.3 7-3v-5M5 11.5v5c0 1.7 3.1 3 7 3s7-1.3 7-3v-5"/>',doc:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',pin:'<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',play:'<path d="M7 5v14l12-7z"/>',cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c2 2 10 2 12 0v-5M22 9v6"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',moon:'<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',plus:'<path d="M12 5v14M5 12h14"/>',bell:'<path d="M6 9a6 6 0 0 1 12 0c0 6 2.5 7.5 2.5 7.5h-17S6 15 6 9z"/><path d="M10 20a2 2 0 0 0 4 0"/>'};
const ic=(n,s=24)=>`<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]}</svg>`;

