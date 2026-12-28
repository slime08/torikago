import fs from 'node:fs';
import path from 'node:path';
const root=path.resolve(process.argv[2] || 'dist');
const site='https://torikago.net';
const games=['/forklift/','/pig-sweeper/','/crack-arena/','/games/sodate-taberu/','/games/shopping-district-mystery/'];
const learningRoutes=['shiho-shoshi','security-drill','caremane','statistics-drill','sharoshi'];
const study=learningRoutes.map(slug=>'/'+slug+'/');
const errors=[]; let checks=0;
function check(ok,msg){checks++;if(!ok)errors.push(msg);}
function file(p){return fs.existsSync(p)&&fs.statSync(p).isFile();}
function target(url){const p=path.join(root,decodeURIComponent(url.pathname));return [p,path.join(p,'index.html'),p+'.html'].find(file);}
function walk(p){return fs.readdirSync(p,{withFileTypes:true}).flatMap(d=>d.isDirectory()?walk(path.join(p,d.name)):[path.join(p,d.name)]);}
const pages=['/','/about/','/character/','/contact/','/guidelines/','/works/',...games,...study];
for(const route of pages){const f=target(new URL(route,site));check(!!f,'Missing page: '+route);if(!f)continue;const h=fs.readFileSync(f,'utf8');
 if(study.includes(route)){check(/<meta\s+name=["']robots["'][^>]*content=["'][^"']*noindex/i.test(h),'Missing noindex '+route);continue;}
 const clean=h.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'').replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi,'');
 for(const tag of clean.matchAll(/<(?:a|img|link|source|video)\b[^>]*>/gi)){
  for(const a of tag[0].matchAll(/\b(?:href|src|poster)=["']([^"']+)["']/gi)){
   const value=a[1].replace(/&amp;/g,'&');if(value.startsWith('#')||/^(mailto:|tel:|data:|blob:|javascript:)/i.test(value))continue;
   try{const u=new URL(value,site+route);if(u.origin===site)check(!!target(u),'Broken reference '+route+' -> '+value);}catch{errors.push('Invalid URL '+value);}
  }
 }
 if(games.includes(route)){check(/application\/ld\+json/.test(h),'Missing game JSON-LD '+route);check(/property="og:image"/.test(h),'Missing game OG image '+route);}
}
const xml=walk(root).filter(p=>/sitemap.*\.xml$/.test(path.basename(p))).map(p=>fs.readFileSync(p,'utf8')).join('\n');
for(const r of games)check(xml.includes('<loc>'+site+r+'</loc>'),'Game not in sitemap '+r);
for(const r of study)check(!xml.includes(site+r)&&!xml.includes('<loc>'+site+r.slice(0,-1)+'</loc>'),'Study page in sitemap '+r);
const works=fs.readFileSync(path.join(root,'works/index.html'),'utf8');
for(const name of ['forklift','pig-sweeper','crack-arena','sodate-taberu','shopping-district-mystery']){const r='/images/works/'+name+'.webp';check(works.includes(r),'Thumbnail not rendered '+r);check(!!target(new URL(r,site)),'Missing thumbnail '+r);}
for(const name of ['PostNavi','訪問予約管理'])check(!works.includes(name),'Suspended work visible '+name);
for(const r of ['/crack-arena/','/games/sodate-taberu/','/games/shopping-district-mystery/'])for(const n of ['index.js','index.wasm','index.pck'])check(!!target(new URL(r+n,site)),'Missing game asset '+r+n);
for(const n of ['index.audio.position.worklet.js','index.audio.worklet.js','index.icon.png','index.apple-touch-icon.png','index.png','NotoSansJP-OFL.txt'])check(!!target(new URL('/games/shopping-district-mystery/'+n,site)),'Missing detective asset '+n);
check(!!target(new URL('/images/works/shopping-district-mystery-2.webp',site)),'Missing detective secondary thumbnail');
const detectiveHtml=fs.readFileSync(path.join(root,'games/shopping-district-mystery/index.html'),'utf8');
check(detectiveHtml.includes('href="https://torikago.net/games/shopping-district-mystery/"'),'Missing detective canonical');
check(detectiveHtml.includes('href="/works/#browser-games"'),'Missing detective back link');
if(errors.length){console.error(errors.join('\n'));process.exitCode=1;}else console.log('PASS: site audit ('+checks+' checks)');


assertLearning();
function assertLearning(){
 const group=works.match(/<section[^>]+id="learning"[^>]*>([\s\S]*?)<\/section>/)?.[1]||'';
 if(!group || /href="\/gyosei/.test(works))throw Error('Unexpected study publication');
 for(const slug of learningRoutes){
  const html=fs.readFileSync(path.join(root,slug,'index.html'),'utf8');
  if(!group.includes('href="/'+slug+'/"')||!html.includes('/works/#learning')||!html.includes('noindex'))throw Error('Learning route '+slug);
  const icon='/drill-ui/'+slug+'.svg';
  if(!group.includes(icon)||!html.includes(icon)||!file(path.join(root,icon)))throw Error('Missing drill icon '+slug);
  if(slug==='sharoshi'&&(!html.includes('全国社会保険労務士会連合会')||!html.includes('出典')))throw Error('Missing exam source');
  if(slug==='statistics-drill'&&html.includes('\u7d71\u8a08\u691c\u5b9a'))throw Error('Unexpected title');
  if(slug==='caremane'){
   if(/mane-c\.com|公開不可|公開候補版|originalPage\(|"image":"pages\//.test(html)) throw Error('Unexpected care source');
   if(!/<button data-hmode="obo" class="active">一問一答<\/button>/.test(html) || !html.includes('const ITEMS = QUESTIONS.flatMap'))
    throw Error('Missing care drill items');
   const questions=JSON.parse(html.match(/^const QUESTIONS = (\[.*\]);/m)[1]);
   if(questions.length!==300 || new Set(questions.map(q=>q.id)).size!==300 ||
      questions.filter(q=>q.law_check!=='不適').length!==298) throw Error('Unexpected care question count');
   for(const q of questions){
    if(!q.stem.endsWith('どれか。'+q.answer_count+'つ選べ。') || q.limbs.length!==5 ||
       q.answers.length!==q.answer_count || !q.limbs.every((l,i)=>l.n===i+1 && l.text.trim() &&
         l.correct===q.answers.includes(l.n)) || q.limbs.filter(l=>l.correct).length!==q.answer_count ||
       ![q.source,q.solution].every(url=>new URL(url).hostname==='www.fukushi.metro.tokyo.lg.jp'))
     throw Error('Invalid care question '+q.id);
   }
  }
 }
 console.log('PASS: Works learning category');
}
