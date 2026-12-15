(() => {
'use strict';
const LANG=()=>localStorage.getItem('ndt_lang')||'fr';
const TXT={
fr:{nav:'Normes ISO / API / ASME',title:'Bibliothèque des normes et codes',intro:'Index de travail des références API et ASME enregistrées. Les résumés ne remplacent jamais les textes officiels sous licence.',search:'Rechercher un code, titre ou domaine…',all:'Toutes les familles',api:'API',asme:'ASME',iso:'ISO',registered:'Copie enregistrée',verify:'Édition à vérifier',open:'Ouvrir la fiche',role:'Domaine d’application',related:'Références liées',rule:'Règle de traçabilité',warn:'Attention : aucune clause ni aucun critère d’acceptation n’est publié ici sans vérification dans la copie exacte, son édition et sa page. Vérifie toujours l’édition exigée par le projet.',status:'Statut',no:'Aucun résultat.'},
en:{nav:'ISO / API / ASME Standards',title:'Standards and Codes Library',intro:'Working index of registered API and ASME references. Summaries never replace licensed official standards.',search:'Search code, title or scope…',all:'All families',api:'API',asme:'ASME',registered:'Copy registered',verify:'Edition to verify',open:'Open record',role:'Scope',related:'Related references',rule:'Traceability rule',warn:'No clause or acceptance criterion is published here unless verified against the exact copy, edition and page. Always confirm the project-required edition.',status:'Status',no:'No results.'},
ar:{nav:'معايير ISO / API / ASME',title:'مكتبة المعايير والأكواد',intro:'فهرس عمل لمراجع API وASME المسجلة. الملخصات لا تعوض النصوص الرسمية المرخصة.',search:'ابحث عن الكود أو العنوان أو المجال…',all:'كل العائلات',api:'API',asme:'ASME',registered:'نسخة مسجلة',verify:'الإصدار يحتاج التحقق',open:'عرض البطاقة',role:'مجال التطبيق',related:'مراجع مرتبطة',rule:'قاعدة التوثيق',warn:'لا يتم نشر أي بند أو معيار قبول هنا دون التحقق من النسخة الدقيقة والإصدار والصفحة. تحقق دائماً من الإصدار المطلوب في المشروع.',status:'الحالة',no:'لا توجد نتائج.'}
};
let records=[];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const t=()=>TXT[LANG()]||TXT.fr;
const nav=document.getElementById('nav'),main=document.querySelector('.main');
if(!nav||!main||document.getElementById('page-standards'))return;
const btn=document.createElement('button');btn.dataset.page='standards';nav.insertBefore(btn,nav.querySelector('.navfoot'));
const page=document.createElement('section');page.id='page-standards';page.className='page hidden';main.appendChild(page);
btn.onclick=()=>{document.querySelectorAll('.page').forEach(x=>x.classList.toggle('hidden',x!==page));document.querySelectorAll('[data-page]').forEach(x=>x.classList.toggle('active',x===btn));window.scrollTo({top:0,behavior:'smooth'});};
function render(){
 const d=t();btn.textContent='▤ '+d.nav;
 page.innerHTML='<div class="panel"><div class="panelhead"><div><h2>'+d.title+'</h2><p class="muted">'+d.intro+'</p></div><span class="tag">ISO · API · ASME</span></div><div class="note">'+d.warn+'</div><div class="formgrid" style="margin-top:14px"><div class="field"><label>'+d.search+'</label><input id="stdQuery" type="search" placeholder="'+d.search+'"></div><div class="field"><label>'+d.all+'</label><select id="stdFamily"><option value="">'+d.all+'</option><option value="api">API</option><option value="asme">ASME</option><option value="iso">ISO</option></select></div></div><p class="muted" id="stdCount"></p></div><div id="stdCards"></div>';
 const draw=()=>{
  const q=page.querySelector('#stdQuery').value.toLowerCase().trim(),fam=page.querySelector('#stdFamily').value;
  const hit=records.filter(r=>(!fam||r.family===fam)&&(!q||[r.id,r.title,r.role,r.status,...(r.related||[])].join(' ').toLowerCase().includes(q)));
  page.querySelector('#stdCount').textContent=hit.length+' '+(LANG()==='ar'?'نتائج':LANG()==='en'?'results':'résultats');
  page.querySelector('#stdCards').innerHTML=hit.length?hit.map(r=>'<article class="panel"><div class="panelhead"><div><h3>'+esc(r.id)+'</h3><p class="muted">'+esc(r.title)+'</p></div><span class="tag '+(r.status.startsWith('registered')?'ok':'warn')+'">'+(r.status.startsWith('registered')?d.registered:d.verify)+'</span></div><p><b>'+d.role+':</b> '+esc(r.role)+'</p><p><b>'+d.status+':</b> '+esc(r.status)+'</p>'+(r.reference_id?'<p class="muted">Reference ID: '+esc(r.reference_id)+'</p>':'')+(r.related?.length?'<p class="muted"><b>'+d.related+':</b> '+esc(r.related.join(' · '))+'</p>':'')+'</article>').join(''):'<div class="empty">'+d.no+'</div>';
 };
 page.querySelector('#stdQuery').oninput=draw;page.querySelector('#stdFamily').onchange=draw;draw();
}
async function init(){try{const res=await fetch('./data/api-asme-index.json');if(!res.ok)throw Error('HTTP '+res.status);const data=await res.json();records=data.families.flatMap(f=>f.standards.map(s=>({...s,family:f.id})));render();}catch(e){console.error('[NDT standards]',e);page.innerHTML='<div class="note">Impossible de charger le catalogue API / ASME. Vérifie la connexion ou le cache local.</div>';}}
window.addEventListener('ndt-language-changed',render);
init();
})();