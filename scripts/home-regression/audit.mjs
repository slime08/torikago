import fs from 'node:fs';import path from 'node:path';import assert from 'node:assert/strict';
const root=path.resolve(process.argv[2]||'.');const html=fs.readFileSync(path.join(root,'dist/index.html'),'utf8');
for(const [id,keys] of [['home-page-css-v3',['#pageContainer', 'position: fixed','data-walk-mode="scroll"','#homeWalkSetting','walking-midopen','walk-sprite']],['home-hero-css-v3',['hero-main','display:grid','hero-picks-grid','grid-template-columns','hero-mascot']]]){
 const m=html.match(new RegExp('<style\\b[^>]*\\bid=["\\\']'+id+'["\\\'][^>]*>([\\s\\S]*?)<\\/style>','g'));assert.equal(m?.length,1,'Inline style missing or duplicated: '+id);for(const k of keys)assert(m[0].includes(k),'Missing inline CSS: '+k);
}
for(const k of ['data-home-hero="2"','data-home-walk="canvas-v2"','homeWalkPreference','midopen-panel','edgeSwipe','torikago.home.walk.preference.v2','HOME_WALK_INIT_V4','HOME_WALK_POLISH_V5','scrollbar-width: none','animation: none'])assert(html.includes(k),'Missing preserved feature: '+k);
for(let i=0;i<4;i++)assert(fs.existsSync(path.join(root,'dist/images/midopen',`home-walk-v2-${i}.png`)),'Missing sprite');
console.log('PASS: built HOME contains both complete inline CSS blocks, canvas, settings and existing features');
