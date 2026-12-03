import assert from 'node:assert/strict';
import fs from 'node:fs';import os from 'node:os';import path from 'node:path';
import {catalog,normalize,plan,applyPlan,audit,auditCopy,gameUrls} from './game-publication.mjs';
const root=fs.mkdtempSync(path.join(os.tmpdir(),'tori-pub-test-'));let checks=0;
const ok=(x)=>{assert(x);checks++;};const eq=(a,b)=>{assert.equal(a,b);checks++;};const fails=(f)=>{assert.throws(f);checks++;};
function write(rel,s){const p=path.join(root,rel);fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,s);}
const a={id:'new-game',category:'game',visible:true,status:'released',url:'/games/new-game',title:'新作 & "テスト"',description:'説明 <script> &',thumbnail:'/images/works/new-game.webp',tags:['Godot']};
const b={...a,id:'second',url:'/second/',thumbnail:'/images/works/second.webp',tags:[]};const hidden={...a,id:'hidden',url:'/hidden/',visible:false};const external={...a,id:'external',url:'https://example.org/game'};
const set=ws=>write('src/data/works.ts','export const works: Work[] = '+JSON.stringify(ws)+';');
try{set([a,b,hidden,external]);eq(gameUrls(root).length,2);eq(gameUrls(root)[0],'https://torikago.net/games/new-game/');
const w=catalog(root).games[0];const raw='<!doctype html>\r\n<head>\r\n<title>GAME</title>\r\n<meta name="viewport" content="width=device-width">\r\n<base href="./">\r\n<script>const a = "<meta name=description>";</script>\r\n<meta content="old" name="description">\r\n<meta property="og:image" content="old">\r\n<script type="application/ld+json">{"@type":"Organization","name":"Keep"}</script>\r\n</head>\r\n<body><script src="index.js"></script><canvas></canvas></body>';
const n=normalize(raw,w);eq(normalize(n,w),n);ok(n.includes('<title>GAME</title>'));ok(n.includes('<base href="./">'));ok(n.includes('const a = "<meta name=description>"'));ok(n.includes('"@type":"Organization"'));eq(n.slice(n.indexOf('</head>')),raw.slice(raw.indexOf('</head>')));ok(n.includes('&lt;script&gt;'));ok(n.includes('application/ld+json'));eq((n.match(/property="og:image"/g)||[]).length,1);fails(()=>normalize(raw.replace('</head>','<meta name="robots" content="noindex"></head>'),w));fails(()=>normalize('<body>oops</body>',w));const implicit='<html><title>Game</title><style>body{color:red}</style><main>Keep</main><script>doStuff()</script></html>';const i=normalize(implicit,w);eq(normalize(i,w),i);eq(i.slice(i.indexOf('<main>')),implicit.slice(implicit.indexOf('<main>')));
for(const g of catalog(root).games){write('dist'+g.route+'index.html',raw);write('dist'+g.thumbnail,'image');if(g.tags.includes('Godot'))for(const n of ['index.js','index.wasm','index.pck'])write('dist'+g.route+n,'asset');}
for(const r of ['gyosei','shiho-shoshi'])write('dist/'+r+'/index.html','<html><head><meta name="robots" content="noindex"></head></html>');write('dist/works/index.html',a.thumbnail+' '+b.thumbnail);write('dist/sitemap-0.xml',gameUrls(root).map(u=>'<loc>'+u+'</loc>').join(''));const base=path.join(root,'dist');eq(applyPlan(plan(root,base)),2);eq(applyPlan(plan(root,base)),0);audit(root,base);checks++;
// Simulate a complete source export and check that only the managed metadata differs.
fs.cpSync(base,path.join(root,'public'),{recursive:true});
for(const g of catalog(root).games)write('public'+g.route+'index.html',raw);
const extra='games/new-game/engine-extra.js';write('public/'+extra,'unchanged');write('dist/'+extra,'unchanged');ok(auditCopy(root,base)>=8);
write('dist/'+extra,'corrupted');fails(()=>auditCopy(root,base));write('dist/'+extra,'unchanged');
const p='dist/games/new-game/index.html';const saved=fs.readFileSync(path.join(root,p),'utf8');write(p,saved.replace('<canvas>','<canvas id="changed">'));fails(()=>auditCopy(root,base));write(p,saved);

fs.unlinkSync(path.join(base,'games/new-game/index.wasm'));fails(()=>plan(root,base));set([a,{...b,url:a.url}]);fails(()=>catalog(root));set([{...a,url:'/gyosei/'}]);fails(()=>catalog(root));set([{...a,thumbnail:''}]);fails(()=>catalog(root));set([a,b]);write('dist/sitemap-0.xml','');fails(()=>audit(root,base));
console.log('PASS: game publication regression ('+checks+' checks)');}finally{fs.rmSync(root,{recursive:true,force:true});}
