
/* ===== Capa de traducción ===== */
let LANG='es';try{if(localStorage.getItem('collang')==='ca')LANG='ca'}catch(e){}
const T=s=>(LANG==='ca'&&OUT_CA[s]!==undefined)?OUT_CA[s]:s;
FRAG_CA['En azul, las implementaciones que tienen ejercicio aquí: púlsalas para ir a él. Queue y Map son de Colecciones (II). Vector está tachado porque es obsoleto.']=LEGEND_CA;
RULES_CA.push([/¡(\d+) de (\d+)!/g,'$1 de $2!']);
const FRX=new RegExp(Object.keys(FRAG_CA).sort((a,b)=>b.length-a.length).map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|'),'g');
function trS(s){if(LANG!=='ca'||!s)return s;const t=s.trim();if(t&&EXACT_CA[t]!==undefined)return s.replace(t,EXACT_CA[t]);const st=t.replace(/^★ /,'');if(st!==t&&EXACT_CA[st]!==undefined)return s.replace(st,EXACT_CA[st]);let r=s.replace(FRX,m=>FRAG_CA[m]);for(const [re,rp] of RULES_CA)r=r.replace(re,rp);return r}
const TR_ATTR=['placeholder','title','aria-label','label'];
const noTr=el=>!el||!!el.closest('[data-notr],script,style');
function trAttrs(el,fresh){if(noTr(el))return;for(const a of TR_ATTR){if(!el.hasAttribute(a))continue;const v=el.getAttribute(a),r=trS(v);if(r!==v){el.__esa=el.__esa||{};if(fresh||el.__esa[a]===undefined)el.__esa[a]=v;el.setAttribute(a,r)}}}
function trNode(n,fresh){
  if(n.nodeType===3){const p=n.parentElement;if(noTr(p)||p.closest('textarea'))return;const v=n.nodeValue,r=trS(v);if(r!==v){if(fresh||n.__es===undefined)n.__es=v;n.nodeValue=r}}
  else if(n.nodeType===1){if(noTr(n))return;trAttrs(n,fresh);for(const c of n.childNodes)trNode(c,fresh)}
}
function restoreTr(n){if(n.nodeType===3){if(n.__es!==undefined){n.nodeValue=n.__es;delete n.__es}}else if(n.nodeType===1){if(n.__esa){for(const a in n.__esa)n.setAttribute(a,n.__esa[a]);delete n.__esa}for(const c of n.childNodes)restoreTr(c)}}
const mo=new MutationObserver(ms=>{if(LANG!=='ca')return;mo.disconnect();
  for(const m of ms){if(m.type==='childList')m.addedNodes.forEach(x=>trNode(x,true));else if(m.type==='characterData')trNode(m.target,true);else trAttrs(m.target,true)}
  watchTr()});
function watchTr(){mo.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:TR_ATTR})}
