import {createServer} from 'vite';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
function rebuild(){return spawnSync(process.execPath,['scripts/build.mjs'],{cwd:root,stdio:'inherit'}).status===0;}
if(!rebuild())process.exit(1);
const server=await createServer({configFile:false,root:root+'dist',publicDir:false,server:{watch:{ignored:['**/dist/**']}},plugins:[{name:'edit-portfolio',configureServer(s){const inputs=['src','scripts','public'].map(p=>root+p+'/');s.watcher.add(inputs);let timer;s.watcher.on('all',(_,file)=>{if(!inputs.some(dir=>file.startsWith(dir)))return;clearTimeout(timer);timer=setTimeout(()=>{if(rebuild())s.ws.send({type:'full-reload'});},120);});}}]});
await server.listen();server.printUrls();
