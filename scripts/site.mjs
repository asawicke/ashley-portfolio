import {cpSync,copyFileSync,readFileSync,mkdirSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {join,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {home,about,allProjects,contact,detail} from '../src/pages.mjs';
import {projects,featured} from '../src/content.mjs';
const root=fileURLToPath(new URL('../',import.meta.url));
const output=join(root,'dist');

export function build(){
const pages=new Map([['index.html',home()],['about/index.html',about()],['projects/index.html',allProjects()],['contact/index.html',contact()]]);
for(const p of projects){if(!/^[a-z0-9-]+$/.test(p.id)||pages.has(`projects/${p.id}/index.html`))throw Error('Each project needs a unique lowercase URL ID: '+p.id);pages.set(`projects/${p.id}/index.html`,detail(p));}
if(featured.length!==3||featured.some(id=>!projects.some(p=>p.id===id)))throw Error('Choose three existing project IDs for Home.');
mkdirSync(output,{recursive:true});cpSync(join(root,'public'),output,{recursive:true});
for(const name of ['styles.css','interactions.js'])copyFileSync(join(root,'src',name),join(output,name));
const versions = Object.fromEntries(['styles.css', 'interactions.js', 'media/ladybug.svg'].map(name => {
  const bytes = readFileSync(join(output, name));
  return [name, createHash('sha256').update(bytes).digest('hex').slice(0, 12)];
}));
for (const [path, html] of pages) {
  const versioned = html.replace(/(styles\.css|interactions\.js|media\/ladybug\.svg)(?=")/g,
    name => name + '?v=' + versions[name]);
  mkdirSync(dirname(join(output, path)), {recursive:true});
  writeFileSync(join(output, path), versioned);
}
console.log(`Built ${pages.size} pages in dist/`);
}
