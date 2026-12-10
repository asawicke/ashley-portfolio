import {bio, also, letterboxd, resumePdf, contactMessage, recordings, charts, bookmarks} from './personal.mjs';
import {profile,projects,featured,experience,education} from './content.mjs';

const esc = (s) => String(s).replace(/[&<>"']/g, ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const navItems=[['Home',''],['About','about/'],['Projects','projects/'],['Contact','contact/']];
const arrow='<span aria-hidden="true">↗</span>';
function layout(page, base, title, description, body){
const nav=navItems.map(([label,url])=>`<a href="${base}${url}" ${page===label?'aria-current="page"':''}>${label}</a>`).join('');
return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(title)} · Ashley Sawicke</title><meta name="description" content="${esc(description)}"><meta name="theme-color" content="#f6f8f5"><link rel="icon" href="${base}media/ladybug.svg"><script>try{if(localStorage.getItem("ashley-theme")==="dark")document.documentElement.dataset.theme="dark"}catch{}</script><link rel="stylesheet" href="${base}styles.css"><script type="module" src="${base}interactions.js"></script></head><body><a class="skip" href="#main">Skip to content</a><header><div class="bar"><a class="brand" href="${base}" aria-label="Ashley Sawicke home"><img class="bug" src="${base}media/ladybug.svg" width="43" height="43" alt="">Ashley Sawicke</a><div class="navtools"><nav aria-label="Main">${nav}</nav><button class="theme-toggle" data-theme-toggle aria-label="Dark mode" aria-pressed="false" title="Dark mode" hidden><svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path class="moon" d="M20 14a8 8 0 0 1-10-10 8.5 8.5 0 1 0 10 10Z"/><g class="sun"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></g></svg></button></div></div></header><main id="main" class="shell">${body}</main><footer class="shell"><div class="footprojects" aria-label="Project directory"><strong>Projects</strong>${projects.map(p=>`<a href="${projectLink(p,base)}">${esc(p.title)}</a>`).join('')}</div><a class="footname" href="${base}">Ashley Sawicke</a><span>${esc(profile.location)}</span><a href="${profile.github}">GitHub ${arrow}</a><a href="${base}contact/">Get in touch →</a></footer></body></html>`;
}
function portrait(base){return `<img class="portrait" src="${base}${esc(profile.portrait)}" width="112" height="112" alt="Ashley Sawicke">`;}
function art(p,base){
switch(p.art){
 case 'travel': return `<div class="art travel" aria-hidden="true"><div class="orbit"></div><div class="phone"><img src="${base}media/carryon-today.jpg" alt=""></div></div>`;
 case 'cards': return '<div class="art cards" aria-hidden="true"><div class="hand"><i>α</i><i>β</i><i>ψ</i></div></div>';
 case 'terminal':return '<div class="art terminal" aria-hidden="true"><div class="term"><div class="dots">● ● ●</div><code><b>$</b> python main2.py<br><em>Question</em> Recent closing prices?<br><em>Ticker</em> AAPL<br><b>›</b> Summary<span class="cursor">▍</span></code></div></div>';
 case 'sound':return '<div class="art sound" aria-hidden="true"><div class="record"><i></i></div></div>';
 case 'fruit':return `<div class="art orchard"><img class="fruitdiagram" src="${base}${p.image}" alt="${esc(p.alt)}"></div>`;
 default:return `<div class="art ${p.art==='graph'?'net':'orchard'}" aria-hidden="true"><img class="artifact" src="${base}${esc(p.image)}" alt=""></div>`;
}}
function projectLink(p,base){return `${base}projects/${p.id}/`;}
function projectMeta(p) {
  return `<div class="projectmeta"><p class="label">${esc(p.context)}</p><span>${esc(p.date)}</span></div>`;
}
function card(p,base){return `<a class="tile project" href="${projectLink(p,base)}">${art(p,base)}<div class="cardcopy">${projectMeta(p)}<h2>${esc(p.title)}</h2><p>${esc(p.summary)}</p><span class="textlink">Inside the project →</span></div></a>`;}
function experiencePanel() {
  const related = {
    QuantUM: [['Quantum UNO','quantum-uno']],
    'Michigan Data Science Team': [['Fruit Nutrition App','fruit'],['Stock Market Data Summarizer','stock-summarizer']]
  };
  const jobs = experience.map((e, index) => {
    const links = (related[e.org] || []).map(([title,id]) => `<a href="projects/${id}/">${esc(title)} →</a>`);
    return `<details class="experience-row" ${index === 0 ? 'open' : ''}><summary><span><strong>${esc(e.org)}</strong><small>${esc(e.role)}</small></span><span class="exp-date">${esc(e.date)}</span></summary><p>${esc(e.detail)}</p>${links.length ? `<div class="rolelinks">${links.join('')}</div>` : ''}</details>`;
  }).join('');
  return `<section class="tile experience" id="resume"><div class="sectiontop"><h2>My experiences</h2><a class="pdf" href="${resumePdf}">View PDF ${arrow}</a></div>${jobs}<details class="experience-row education-row"><summary><strong>Education &amp; skills</strong></summary><p>${esc(education.school)}<br>${esc(education.degree)} · ${esc(education.minor)}<br>${esc(education.date)}</p><div class="rolelinks"><a href="projects/graph/">Routes and Networks →</a></div><ul class="tags">${education.skills.map(s=>`<li>${esc(s)}</li>`).join('')}</ul></details></section>`;
}

function home() {
  const chosen = featured.map(id => projects.find(p => p.id === id));
  return layout('Home','./','Home',profile.intro,`<div class="homegrid"><section class="tile hello"><div class="identity">${portrait('./')}<div>Computer Science and Engineering<br><span>Graduating May 2027<br>University of Michigan, Ann Arbor</span></div></div><h1>Hi, I’m <span>Ashley.</span></h1><div class="welcome">${bio.map(s=>`<p>${esc(s)}</p>`).join('')}<p><a href="about/">Also</a>: ${esc(also)}</p></div></section>${experiencePanel()}</div><section class="highlights"><div class="sectiontop"><h2>A few projects</h2><a class="textlink" href="projects/">All projects →</a></div><div class="projectgrid">${chosen.map(p=>card(p,'./')).join('')}</div></section>`);
}

function about() {
  const b = '../';
  const albums = recordings.map(r=>`<a class="recording" href="${r.url}"><img src="../media/${r.cover}" alt="" width="84" height="84" loading="lazy"><span><small>${esc(r.composer)}</small><strong>${esc(r.title)} ${arrow}</strong><small>${esc(r.performers)}</small></span></a>`).join('');
  const graphics = charts.map(c=>`<figure class="chart-card"><a class="chart-image" href="../media/${c.image}" aria-label="Enlarge chart: ${esc(c.title)}"><img loading="lazy" src="../media/${c.image}" alt="${esc(c.alt)}"></a><figcaption><h3>${esc(c.title)}</h3><p>${esc(c.caption)}</p><a class="source" href="${c.url}">${esc(c.source)} ↗</a></figcaption></figure>`).join('');
  const links = bookmarks.map(([title,description,url])=>`<li><a href="${url}">${esc(title)} ↗</a><p>${esc(description)}</p></li>`).join('');
  return layout('About',b,'About','My interests, listening shelf, and the questions that shape my work.',`<div class="aboutgrid"><section class="tile bio">${portrait(b)}<h1>About me.</h1><p class="intro">I’m a computer science student with a minor in philosophy.</p><p>${esc(profile.about)}</p><a class="textlink" href="../#resume">My experiences →</a></section><section class="tile personal"><h2>Outside of class</h2><ul class="stars"><li>Avid movie watcher — check out <a href="${letterboxd}">my Letterboxd</a> to see what I’ve been watching.</li><li>Newly established half-marathon runner</li><li>Big fan of everything outdoors</li><li>Reader</li><li>Journaler</li><li>Lover of symphonies</li></ul></section></div>
<section class="listening tile"><div><h2>On repeat</h2><p>Two orchestral recordings I keep coming back to.</p></div>${albums}</section>
<aside class="filmnote tile"><span aria-hidden="true">✧</span><p>After the credits, I like checking <a href="https://www.moviemistakes.com/">Movie Mistakes ↗</a> to see which continuity details I missed.</p></aside>
<section class="inspiration"><h2>Things that shape how I think</h2><div class="chartgrid">${graphics}</div><div class="ideasgrid"><section class="tile bookmarks"><h3>Causes &amp; ideas I come back to</h3><ul>${links}</ul></section><figure class="tile timeline"><img src="../media/timeline.webp" loading="lazy" alt="A timeline places early tools far to the left and agriculture and spaceflight close together at the recent end."><figcaption><h3>From stone tools to spaceships</h3><p>On this scale, agriculture and spaceflight look almost next door to each other. It makes the future feel much less settled.</p></figcaption></figure></div></section>`);
}
function allProjects(){let b='../';return layout('Projects',b,'Projects','Explore software projects, implementation details, and project links.',`<div class="pagehead"><h1>Projects I’ve been working on</h1><p>Software I’ve built with classmates, student teams, and on my own.</p></div><div class="projectgrid">${projects.map(p=>card(p,b)).join('')}</div>`);}
function detail(p){
const b='../../',next=projects[(projects.indexOf(p)+1)%projects.length];const links=(p.links||[]).map(([s,url])=>`<a class="btn" href="${esc(url)}">${esc(s)} ${arrow}</a>`).join('');
const demo=p.art==='travel'?`<section class="tile demo"><div class="sectiontop"><h2>Inside the app</h2><div class="switch" aria-label="App preview"><button data-shot="today" aria-pressed="true">Today</button><button data-shot="expenses" aria-pressed="false">Expenses</button></div></div><div class="demoimg"><img data-preview src="${b}media/carryon-today.jpg" width="390" height="844" alt="CarryOn’s Today screen showing the traveler’s remaining daily budget"></div></section>`:'';
let figure=p.image && p.art!=='fruit'?`<figure class="tile figure"><img src="${b}${esc(p.image)}" alt="${esc(p.alt)}"><figcaption>${esc(p.alt)}</figcaption></figure>`:'';
return layout('Projects',b,p.title,p.summary,`<a class="back" href="../">← All projects</a><section class="tile detailhead"><div>${projectMeta(p)}<h1>${esc(p.title)}</h1><p class="intro">${esc(p.summary)}</p><ul class="tags">${p.tech.map(t=>`<li>${esc(t)}</li>`).join('')}</ul></div>${art(p,b)}</section><div class="detailgrid"><section class="tile story"><h2>The project</h2><p>${esc(p.story)}</p></section><section class="tile story"><h2>My contribution</h2><p>${esc(p.contribution)}</p>${links}</section></div>${demo}${figure}<a class="next" href="${projectLink(next,b)}">Next project <strong>${esc(next.title)} →</strong></a>`);
}
function contact() {
  return layout('Contact','../','Contact','Connect with Ashley about collaborations, technology, movies, and her work.',`<section class="pagehead contacthead"><h1>Let’s share <span>ideas!<img src="../media/ideas.svg" alt=""></span></h1><p>${esc(contactMessage)}</p></section><div class="contactgrid"><section class="tile email"><p class="label">Email</p><h2><a href="mailto:${esc(profile.email)}">${esc(profile.email)}</a></h2><button type="button" class="copybtn" data-copy>Copy email address</button><p class="status" role="status"></p></section><a class="tile social" href="${profile.linkedin}"><h2>LinkedIn ${arrow}</h2></a><a class="tile social github" href="${profile.github}"><h2>GitHub ${arrow}</h2></a></div>`);
}
export {home,about,allProjects,detail,contact};
