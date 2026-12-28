// Versión independiente: guarda los datos en este dispositivo y consulta la cotización en una API pública.
{
const KEY='mis-finanzas-datos',subs=new Set;
const load=()=>{const t=localStorage.getItem(KEY);return t?JSON.parse(t):{}};
const copy=o=>JSON.parse(JSON.stringify(o));
const merge=(o,p)=>{for(const k in p){const v=p[k];o[k]=v&&typeof v==='object'&&!Array.isArray(v)?merge({...(o[k]||{})},v):v}return o};
const snap=()=>({docs:Object.entries(load()).map(([id,v])=>({id,exists:true,data:()=>v})),metadata:{fromCache:false}});
const tell=()=>subs.forEach(f=>f(snap()));
const save=d=>{try{localStorage.setItem(KEY,JSON.stringify(d))}catch{throw{code:'quota_exceeded'}}tell()};
const db={collection:()=>({onSnapshot(f){const s=snap();subs.add(f);f(s);return()=>subs.delete(f)}}),
 doc(p){const id=p.split('/').pop();return{get:async()=>({exists:id in load(),metadata:{}}),set:async v=>{const d=load();d[id]=copy(v);save(d)},update:async v=>{const d=load();d[id]=merge(d[id]||{},copy(v));save(d)}}}};
addEventListener('storage',e=>{if(e.key===KEY)tell()});
const downloads={async save({filename,data}){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type:/json$/.test(filename)?'application/json':'text/csv'}));a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),6e4)}};
window.claude={use:async n=>({db,downloads,user:{id:async()=>'local'}})[n]||null};

const get=async u=>{const c=new AbortController,t=setTimeout(()=>c.abort(),9000);try{const r=await fetch(u,{signal:c.signal,cache:'no-store'});if(!r.ok)throw 0;return await r.json()}finally{clearTimeout(t)}};
window.MF_RATE=async cur=>{
 try{const j=await get('https://open.er-api.com/v6/latest/USD');if(j.result!=='success'||!(j.rates?.[cur]>0))throw 0;
  return{valor:j.rates[cur],fecha:new Date(j.time_last_update_unix*1e3).toISOString().slice(0,10),fuente:'Exchange Rate API',url:'https://www.exchangerate-api.com'}}
 catch{const j=await get('https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.min.json');
  return{valor:j.usd?.[cur.toLowerCase()],fecha:j.date,fuente:'currency-api',url:'https://github.com/fawazahmed0/exchange-api'}}};

if('serviceWorker'in navigator&&/^https?:$/.test(location.protocol))navigator.serviceWorker.register('sw.js').catch(()=>{});
navigator.storage?.persist?.().catch(()=>{});

// Aviso para crear el acceso directo
addEventListener('DOMContentLoaded',()=>{const box=document.getElementById('inst');let off;try{off=localStorage.getItem('mf-inst')}catch{}
 if(off||matchMedia('(display-mode: standalone)').matches||navigator.standalone)return;
 const ios=/iphone|ipad|ipod/i.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1;
 const show=(txt,fn)=>{box.innerHTML='<div class="note"><span></span><span class="act"><button class="go">Instalar</button><button class="txt">Ahora no</button></span></div>';box.querySelector('span').textContent=txt;const[g,x]=box.querySelectorAll('button');g.hidden=!fn;g.onclick=fn;x.onclick=()=>{box.textContent='';try{localStorage.setItem('mf-inst','1')}catch{}}};
 if(ios)show('Para tener el acceso directo: toca Compartir y luego «Agregar a inicio».');
 addEventListener('beforeinstallprompt',e=>{e.preventDefault();show('Instala la app para abrirla desde su propio ícono.',async()=>{box.textContent='';await e.prompt()})});
 addEventListener('appinstalled',()=>box.textContent='')});
}
