// Genera una versión AUTOCONTENIDA de dist/ para el visor de Artifacts de Claude,
// que NO sirve rutas absolutas ni imágenes externas. Salida: preview/
import { promises as fs } from 'node:fs';
import path from 'node:path';
import https from 'node:https';
import crypto from 'node:crypto';
import { createWriteStream } from 'node:fs';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');
const OUT = path.join(ROOT, 'preview');

async function rimraf(p){ await fs.rm(p, { recursive:true, force:true }); }
async function copyDir(src,dst){ await fs.cp(src,dst,{recursive:true}); }
async function walk(dir, ext){ const out=[]; for(const e of await fs.readdir(dir,{withFileTypes:true})){ const fp=path.join(dir,e.name); if(e.isDirectory()) out.push(...await walk(fp,ext)); else if(!ext||e.name.endsWith(ext)) out.push(fp);} return out; }

function download(url, dest){ return new Promise((res,rej)=>{ const f=createWriteStream(dest); https.get(url,r=>{ if(r.statusCode>=300&&r.statusCode<400&&r.headers.location){ f.close(); return download(r.headers.location,dest).then(res,rej);} if(r.statusCode!==200){ rej(new Error('HTTP '+r.statusCode+' '+url)); return;} r.pipe(f); f.on('finish',()=>f.close(res)); }).on('error',rej); }); }

const relPrefix = (htmlPath) => { const rel = path.relative(OUT, path.dirname(htmlPath)); const depth = rel===''?0:rel.split(path.sep).length; return '../'.repeat(depth); };

const run = async () => {
  await rimraf(OUT);
  await copyDir(DIST, OUT);
  // _astro -> assets
  await fs.rename(path.join(OUT,'_astro'), path.join(OUT,'assets'));
  const extDir = path.join(OUT,'ext'); await fs.mkdir(extDir,{recursive:true});

  // CSS a inline (lee de assets/)
  const cssFiles = (await fs.readdir(path.join(OUT,'assets'))).filter(f=>f.endsWith('.css'));
  const cssMap = {};
  for(const c of cssFiles){ cssMap[c] = await fs.readFile(path.join(OUT,'assets',c),'utf8'); }

  const htmls = await walk(OUT,'.html');

  // Recolecta URLs de Unsplash y descarga
  const unsplash = new Map();
  for(const h of htmls){ const s=await fs.readFile(h,'utf8'); for(const m of s.matchAll(/https:\/\/images\.unsplash\.com\/[^"')\s]+/g)){ const u=m[0]; if(!unsplash.has(u)){ const name='u_'+crypto.createHash('md5').update(u).digest('hex').slice(0,10)+'.jpg'; unsplash.set(u,name);} } }
  for(const [u,name] of unsplash){ await download(u, path.join(extDir,name)); }

  for(const h of htmls){
    let s = await fs.readFile(h,'utf8');
    const pre = relPrefix(h);
    // _astro -> assets
    s = s.replace(/\/_astro\//g, '/assets/');
    // inline CSS: reemplaza el <link ...assets/xxx.css...> por <style>
    s = s.replace(/<link[^>]+href="\/assets\/([^"]+\.css)"[^>]*>/g, (m,f)=> cssMap[f]?`<style>\n${cssMap[f]}\n</style>`:m);
    // Unsplash -> ext/
    for(const [u,name] of unsplash){ s = s.split(u).join(pre+'ext/'+name); }
    // rutas absolutas locales -> relativas por profundidad
    s = s.replace(/(href|src|poster|content)="\/([^"]*)"/g, (m,attr,p)=>{
      if(p.startsWith('/')) return m; // protocolo-relativo //
      const last = p.split('/').pop();
      let target;
      if(p==='' ) target='index.html';
      else if(last && last.includes('.')) target=p; // archivo con extensión
      else target = p.replace(/\/$/,'')+'/index.html'; // ruta de página
      return `${attr}="${pre}${target}"`;
    });
    await fs.writeFile(h,s);
  }
  console.log('preview/ listo:', htmls.length, 'páginas,', unsplash.size, 'imágenes externas descargadas');
};
run().catch(e=>{ console.error(e); process.exit(1); });
