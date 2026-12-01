/* UniVibe · start.js: Dostępność (fokus w oknach, menu profilu) i pierwsze narysowanie widoku.
   Zwykły skrypt (nie moduł); wszystkie pliki z js/ dzielą jeden zakres i ładują się w kolejności z index.html. */
/* ================= dostępność: fokus w oknach, menu profilu, link do treści ================= */
const FOC='a[href],button:not([disabled]),input:not([disabled]),select,textarea,[tabindex]:not([tabindex="-1"])';
let mOpener=null;
new MutationObserver(()=>{const box=document.querySelector('#modalw .mbox');
 if(box){if(!mOpener)mOpener=document.activeElement;if(!box.contains(document.activeElement)){const f=box.querySelector(FOC);if(f)f.focus()}}
 else if(mOpener){const o=mOpener;mOpener=null;if(document.body.contains(o))o.focus()}}).observe(document.getElementById('modalw'),{childList:true,subtree:true});
document.addEventListener('keydown',e=>{
 if(e.key==='Tab'){const box=document.querySelector('#modalw .mbox');if(!box)return;const f=[...box.querySelectorAll(FOC)].filter(x=>x.offsetParent);if(!f.length)return;const first=f[0],last=f[f.length-1];
  if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}
 if(e.key==='Escape'&&!pop.hidden){setPop(false);meb.focus()}});
document.getElementById('skip').addEventListener('click',e=>{e.preventDefault();app.focus()});
window.addEventListener('hashchange',()=>route());
route();
