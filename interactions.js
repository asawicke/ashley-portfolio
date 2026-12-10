const copy=document.querySelector('[data-copy]');
copy?.addEventListener('click',async()=>{
const email=document.querySelector('.email h2 a').textContent;
const status=document.querySelector('.status');
try { await navigator.clipboard.writeText(email); status.textContent='Email address copied.'; }
catch { const selection=window.getSelection(),range=document.createRange();range.selectNodeContents(document.querySelector('.email h2 a'));selection.removeAllRanges();selection.addRange(range);status.textContent='Address selected. Use your device’s copy command.'; }
});
const preview=document.querySelector('[data-preview]');
document.querySelectorAll('[data-shot]').forEach(button=>button.addEventListener('click',()=>{
const shot=button.dataset.shot;
preview.src=new URL(`carryon-${shot}.jpg`,preview.src).href;
preview.alt=shot==='today'?'CarryOn’s Today view with a daily spending target':'CarryOn’s Expenses view with recorded travel purchases';
document.querySelectorAll('[data-shot]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
}));
if(document.querySelector('.homegrid')){
const legacy={'#about':'about/','#projects':'projects/','#project-fruit-nutrition-app':'projects/fruit/','#project-quantum-uno':'projects/quantum-uno/','#project-graph-optimization':'projects/graph/'};
if(legacy[location.hash])location.replace(legacy[location.hash]);
}
if (document.querySelector('.aboutgrid') && location.hash === '#resume') {
  location.replace('../#resume');
}

const toggle = document.querySelector('[data-theme-toggle]');
const root = document.documentElement;
function currentTheme() {
  return root.dataset.theme === 'dark' ? 'dark' : 'light';
}
function setTheme(theme) {
  root.dataset.theme = theme;
  toggle.setAttribute('aria-pressed', String(theme === 'dark'));
  toggle.title = theme === 'dark' ? 'Use light mode' : 'Use dark mode';
  document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#141d1a' : '#f6f8f5';
  try { localStorage.setItem('ashley-theme', theme); } catch {}
}
toggle.hidden = false;
setTheme(currentTheme());
let switching = false;
toggle.addEventListener('click', async () => {
  if (switching) return;
  const theme = currentTheme() === 'light' ? 'dark' : 'light';
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    setTheme(theme);
    return;
  }
  const box = toggle.getBoundingClientRect();
  const x = box.left + box.width / 2, y = box.top + box.height / 2;
  const radius = Math.ceil(Math.hypot(Math.max(x, innerWidth-x), Math.max(y, innerHeight-y))) + 2;
  const clipPath = [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`];
  switching = true;
  let wave;
  try {
    if (document.startViewTransition) {
      const transition = document.startViewTransition(() => setTheme(theme));
      await transition.ready;
      await root.animate({clipPath}, {duration:1500, easing:'cubic-bezier(.36,.05,.22,1)', pseudoElement:'::view-transition-new(root)'}).finished;
      await transition.finished;
    } else {
      wave = document.createElement('div');
      wave.className = 'theme-wave';
      wave.setAttribute('aria-hidden','true');
      wave.style.background = theme === 'dark' ? '#141d1a' : '#f6f8f5';
      document.body.append(wave);
      await wave.animate({clipPath}, {duration:1200, fill:'forwards', easing:'ease-in-out'}).finished;
      setTheme(theme);
      await wave.animate({opacity:[1,0]}, {duration:300, fill:'forwards'}).finished;
    }
  } catch {
    setTheme(theme);
  } finally {
    wave?.remove();
    switching = false;
  }
});
