const copy=document.querySelector('[data-copy]');
copy?.addEventListener('click',async()=>{
const email=document.querySelector('.email h2 a').textContent;
const status=document.querySelector('.status');
try { await navigator.clipboard.writeText(email); status.textContent='Email address copied.'; }
catch { const selection=window.getSelection(),range=document.createRange();range.selectNodeContents(document.querySelector('.email h2 a'));selection.removeAllRanges();selection.addRange(range);status.textContent='Address selected. Use your device’s copy command.'; }
});
document.querySelector('[data-print]')?.addEventListener('click',()=>window.print());
const preview=document.querySelector('[data-preview]');
document.querySelectorAll('[data-shot]').forEach(button=>button.addEventListener('click',()=>{
const shot=button.dataset.shot;
preview.src=new URL(`carryon-${shot}.jpg`,preview.src).href;
preview.alt=shot==='today'?'CarryOn’s Today view with a daily spending target':'CarryOn’s Expenses view with recorded travel purchases';
document.querySelectorAll('[data-shot]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
}));
if(document.querySelector('.homegrid')){
const legacy={'#resume':'about/#resume','#about':'about/','#projects':'projects/','#project-fruit-nutrition-app':'projects/fruit/','#project-quantum-uno':'projects/quantum-uno/','#project-graph-optimization':'projects/graph/'};
if(legacy[location.hash])location.replace(legacy[location.hash]);
}
