// Loaded after the original script: adds fixes without replacing your code.
const baseSegment=updateSegment;
updateSegment=(el,btn)=>{baseSegment(el,btn);el.classList.toggle('end',[...el.querySelectorAll('button')].indexOf(btn)===2);};

const card=document.createElement('section');
card.className='glass section-card';
$('overview').insertBefore(card,$('overview').lastElementChild);
function renderMonth(){
  const list=txs.filter(t=>t.date.startsWith(ymd(new Date()).slice(0,7)));
  const inn=total(list,'income'),out=total(list,'expense'),max=Math.max(inn,out,1);
  const bar=(label,k,of,cls='')=>`<div class="row"><span>${safe(label)}</span><strong>${naira(k)}</strong></div><div class="bar ${cls}"><i style="width:${k/of*100}%"></i></div>`;
  const cats={};
  list.filter(t=>t.type==='expense').forEach(t=>cats[t.cat]=(cats[t.cat]||0)+t.kobo);
  const top=Object.entries(cats).sort((a,b)=>b[1]-a[1]).slice(0,4);
  card.innerHTML='<h2 style="margin-bottom:15px">This month</h2>'+bar('Money in',inn,max)+bar('Money out',out,max,'out')+
    (top.length?'<h2 style="margin:8px 0 12px">Top spending</h2>'+top.map(([c,k])=>bar(c,k,out,'out')).join(''):'<p class="muted">No spending yet this month.</p>');
}
const baseRender=render;
render=()=>{baseRender();if(unlocked)renderMonth();};

// Clearing the month picker used to total all time.
$('month').onchange=()=>{if(!$('month').value)$('month').value=ymd(new Date()).slice(0,7);renderSummary();};

// Keep an open tab and the installed app from overwriting each other.
addEventListener('storage',e=>{if(unlocked&&(e.key===DATA||e.key===null)){load();render();}});

// Unreadable data used to back up as an empty list.
const baseBackup=$('backup').onclick;
$('backup').onclick=()=>broken?download('mono-raw-data.txt',localStorage.getItem(DATA)||'','text/plain'):baseBackup();
const baseRestore=$('restore').onclick;
$('restore').onclick=()=>broken?$('status').textContent='Saved data is unreadable, so restore is disabled. Back up the raw data first.':baseRestore();

navigator.storage?.persist?.().catch(()=>{});
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});