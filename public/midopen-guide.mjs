export function dailyState(hour) {
  if (hour >= 6 && hour < 10) return 'morning';
  if (hour >= 10 && hour < 17) return 'active';
  if (hour >= 17 && hour < 22) return 'relax';
  return 'sleep';
}
export function dailyMessage(state) {
  return ({morning:'おはよう！今日は何をして遊ぼうか？',active:'今日は何して遊ぶ？',relax:'夕方だね。のんびりしていこう。',sleep:'むにゃ……あれ、遊びに来たの？'})[state];
}
export function seasonMessage(month) {
  if (month >= 3 && month <= 5) return '春だね。お花を探しに行きたいな。';
  if (month >= 6 && month <= 8) return '暑い日は涼しいところでゲームをしよう！';
  if (month >= 9 && month <= 11) return '秋だね。おいしいものを探しに行こう。';
  return '寒いね。暖かい部屋でゲームをしよう！';
}
export function latestGame(games) { return [...games].sort((a,b)=>b.publishedAt.localeCompare(a.publishedAt))[0]; }
export function randomGame(games, previous, rng=Math.random) {
  const alternatives=games.filter(g=>g.url!==previous);
  const pool=alternatives.length?alternatives:games;
  return pool[Math.floor(rng()*pool.length)];
}
const secretRoutes=['/','/works','/guidelines'];
export function findSecret(found, route) { return [...new Set([...found.filter(x=>secretRoutes.includes(x)),...secretRoutes.filter(x=>x===route)])]; }
const spriteNames = ['neutral','blink','talk','surprise','guide','look_left','look_right','walk_left','walk_right'];
export function spriteName(sleeping, reaction, blinking) {
  if (sleeping) return 'blink';
  if (reaction && spriteNames.includes(reaction)) return reaction;
  return blinking ? 'blink' : 'neutral';
}
export function spritePath(name) { return '/images/midopen/'+name+'.webp'; }
// Roaming is deliberately bounded to the desktop bottom-right area.
export function roamLimit(width) { return width < 768 ? 0 : Math.min(180, Math.floor(width*.18)); }
export function roamFrame(ms) { return Math.floor(Math.max(0,ms)*12/1000)%12; }
export function roamStep(from,to,ms) { const distance=Math.abs(to-from); return distance===0?to:from+Math.sign(to-from)*Math.min(distance,Math.max(0,ms)*.035); }
// Start only when a contiguous route provides at least three seconds at normal speed.
export const ROAM_MIN_DISTANCE=105;
export function roamRoute(offset,limit,blockedAt,minDistance=ROAM_MIN_DISTANCE) {
  if(!Number.isFinite(offset)||!Number.isFinite(limit)||offset<0||offset>limit||limit<=0||blockedAt(offset))return null;
  const ends=offset>limit/2?[0,limit]:[limit,0];
  for(const end of ends){
    const distance=Math.abs(end-offset),sign=Math.sign(end-offset);let safe=offset;
    for(let traveled=8;distance>0;traveled+=8){
      const p=offset+sign*Math.min(traveled,distance);
      if(blockedAt(p))break;
      safe=p;if(p===end)break;
    }
    if(Math.abs(safe-offset)>=minDistance)return safe;
  }
  // Recover safely to home after an interrupted walk.
  return offset>0&&roamPathClear(offset,0,blockedAt)?0:null;
}
export function roamPathClear(from,to,blockedAt) {
  const distance=Math.abs(to-from),sign=Math.sign(to-from);
  if(distance===0)return !blockedAt(to);
  for(let d=8;;d+=8){const p=from+sign*Math.min(d,distance);if(blockedAt(p))return false;if(p===to)return true;}
}
export function roamAllowed({sleeping,open,hidden,reduced,paused,focused,hovered,width}) {return !sleeping&&!open&&!hidden&&!reduced&&!paused&&!focused&&!hovered&&roamLimit(width)>0;}
export function debugHour(mode,actual) { return ({morning:8,active:13,relax:19,sleep:23})[mode] ?? actual; }
export function debugMonth(mode,actual) { return ({spring:4,summer:7,autumn:10,winter:1})[mode] ?? actual; }
export function debugSpeed(value) { const n=Number(value); return [0.5,1,2,4].includes(n)?n:1; }
// Asset names use the character's left/right, not the viewer's left/right.
export function gazeSprite(direction) { return ({left:'look_right',right:'look_left'})[direction] || 'neutral'; }
export function gazeDirection(dx,dy,previous='center') {
  if (!Number.isFinite(dx)||!Number.isFinite(dy)||Math.hypot(dx,dy)>420) return 'center';
  if (dx < -(previous==='left'?15:26)) return 'left';
  if (dx > (previous==='right'?15:26)) return 'right';
  return 'center';
}
export function gazeAllowed({sleeping,open,walking,hidden,reduced,focused,override,ready}) {
  return ready&&!sleeping&&!open&&!walking&&!hidden&&!reduced&&!focused&&!override;
}
export function scanDirection(ms,first='left') {
  if(ms<0||ms>=2400)return 'center';
  return ms<750?first:ms<1000?'center':ms<1850?(first==='left'?'right':'left'):'center';
}
// A successful outward walk pauses before returning; no extra excursion after a return.
export const ROAM_LOOK_MS=3200;
export function roamAfterArrival(from,to){return to>from&&to-from>=ROAM_MIN_DISTANCE?'look':'wait';}
export function roamPauseDirection(ms,first='left'){return scanDirection(ms-400,first);}
export function roamReturnTarget(offset,limit,blockedAt){return offset>0&&offset<=limit&&!blockedAt(offset)&&roamPathClear(offset,0,blockedAt)?0:null;}
export function gazePose({sleeping,reaction,blinking,override,gaze,allowed}) {
  if(override)return override;
  if(sleeping||reaction||blinking||!allowed)return spriteName(sleeping,reaction,blinking);
  return gazeSprite(gaze);
}
// Session-local temperament. No tracking, persistent storage or additional assets.
const clampLife=n=>Math.max(0,Math.min(100,n));
export function lifeInitial(){return {fatigue:15,curiosity:45};}
export function lifeSleepiness(hour){return ({morning:20,active:10,relax:55,sleep:95})[dailyState(hour)];}
export function lifeAdvance(state,seconds,phase='idle',distance=0){
  const dt=Number.isFinite(seconds)?Math.max(0,Math.min(2,seconds)):0;
  const dx=Number.isFinite(distance)?Math.max(0,Math.min(180,distance)):0;
  const rates=({idle:[-.45,1.5],rest:[-5,.5],look:[-.45,-8],walk:[0,0],sleep:[-6,0],guide:[-.45,-1],hidden:[0,0]})[phase]||[0,0];
  return {fatigue:clampLife(state.fatigue+dt*rates[0]+(phase==='walk'?dx*.12:0)),curiosity:clampLife(state.curiosity+dt*rates[1]-(phase==='walk'?dx*.045:0))};
}
export function lifeChoose({fatigue,curiosity,sleepiness,canWalk,canLook,away=false,last=''},rng=Math.random){
  if(fatigue>=55)return 'rest';
  if(away&&canWalk)return 'walk'; // safely recover to home before another outward trip
  const choices=[['walk',canWalk?Math.max(0,55+curiosity*.3-fatigue*.65-sleepiness*.3):0],['look',canLook?18+curiosity*.3:0],['rest',12+fatigue*.65+sleepiness*.35]];
  for(const entry of choices)if(entry[0]===last)entry[1]*=.35;
  let pick=Math.max(0,Math.min(.999999,rng()))*choices.reduce((sum,x)=>sum+x[1],0);
  for(const [action,weight] of choices){if(pick<weight)return action;pick-=weight;}
  return 'rest';
}
export const LIFE_REST_MS=8000,LIFE_LOOK_MS=2400;
// Food is session-local, like the existing temperament. Reward only a completed action.
export const FOOD_DURATION={fish:9000,eat:6000};
export function foodInitial(){return {hunger:35,fish:0};}
export function foodAdvance(food,seconds,phase){
  const dt=Number.isFinite(seconds)?Math.max(0,Math.min(2,seconds)):0;
  const rate=({idle:.48,walk:.9,look:.45,rest:.2,guide:.25,fish:.4,eat:0,sleep:0,hidden:0})[phase]??0;
  return {...food,hunger:clampLife(food.hunger+dt*rate)};
}
export function foodChoice(food,{ready,home,fatigue,sleepiness}){
  if(!ready||!home||fatigue>=55||sleepiness>=95)return null;
  if(food.fish>0&&food.hunger>=45)return 'eat';
  if(food.fish===0&&food.hunger>=60)return 'fish';
  return null;
}
export function foodComplete(food,action,sample=false){
  if(action==='fish')return {...food,fish:1};
  if(action==='eat'&&food.fish>0&&!sample)return {hunger:Math.max(0,food.hunger-48),fish:0};
  return {...food}; // sample animation is deliberately not a food reward
}
export function foodFrame(action,ms){
  const t=Math.max(0,Number.isFinite(ms)?ms:0);
  if(action==='fish')return t<1000?0:t<5200?1+Math.floor((t-1000)/500)%4:t<6700?5:t<8000?6:7;
  if(action==='eat')return t<900?0:t<1500?1:t<2400?2:t<3000?3:t<3900?4:t<4600?5:t<5400?6:7;
  return 0;
}
// Seasonal and rest sheets use the same fixed 256px canvas and eight frames.
export const SEASON_DURATION=Object.freeze({spring:7000,summer:6000,autumn:7000,winter:8000,christmas:7000});
export const SEASON_COOLDOWN=60000;
export const DAILY_LABELS=Object.freeze({rest:'休憩',spring:'桜を眺める',summer:'アイスを食べる',autumn:'落ち葉遊び',winter:'雪だるま作り',christmas:'クリスマス帽子'});
export function seasonActions(month){
  if(!Number.isInteger(month)||month<1||month>12)return [];
  return month===12?['christmas','winter']:[month<=2?'winter':month<=5?'spring':month<=8?'summer':'autumn'];
}
// Primary action retained for single-action debug preview; eligibility is always plural.
export function seasonAction(month){return seasonActions(month)[0]??null;}
export function readySeasons(month,ready){return seasonActions(month).filter(a=>ready===true||(Array.isArray(ready)&&ready.includes(a)));}
export function unseenSeasons(month,ready,collection){return readySeasons(month,ready).filter(a=>!Object.hasOwn(collection??{},'season-'+a));}
function chooseFrom(pool,rng){return pool.length?pool[Math.min(pool.length-1,Math.max(0,Math.floor(rng()*pool.length)))]:null;}
export function seasonChoice({month,ready,home,fatigue,curiosity,sleepiness,elapsed},rng=Math.random){
  const pool=readySeasons(month,ready);
  if(!pool.length||!home||fatigue>=55||curiosity<35||sleepiness>=95||!(elapsed>=SEASON_COOLDOWN))return null;
  return rng()<.28?chooseFrom(pool,rng):null;
}
export function dailyFrame(action,ms){
  const t=Math.max(0,Number.isFinite(ms)?ms:0);
  if(action==='rest')return t<450?0:t<1000?1:t<6000?2+Math.floor((t-1000)/1000)%4:t<7300?6:7;
  if(!Object.hasOwn(SEASON_DURATION,action))return 0;
  return Math.min(7,Math.floor(t*8/SEASON_DURATION[action]));
}
// Collection and visit history are local to this browser. Dates are local calendar days.
export const COLLECTION_ITEMS=Object.freeze([
  {id:'secret-home',route:'/',label:'隠しみどぺん：HOME',asset:'surprise',hint:'最初のページのおすすめ付近'},
  {id:'secret-works',route:'/works',label:'隠しみどぺん：Works',asset:'walk_left',hint:'ゲームを探すページ'},
  {id:'secret-guidelines',route:'/guidelines',label:'隠しみどぺん：Guidelines',asset:'guide',hint:'二次創作のルールを読むページ'},
  ...Object.keys(SEASON_DURATION).map(action=>({id:'season-'+action,action,label:DAILY_LABELS[action],asset:'life_'+action+'_v1',frame:5}))
].map(Object.freeze));
export function localDay(date=new Date()){
  return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;
}
function dayNumber(value){
  if(typeof value!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(value))return NaN;
  const ms=Date.parse(value+'T00:00:00Z');
  return Number.isFinite(ms)&&new Date(ms).toISOString().slice(0,10)===value?ms/86400000:NaN;
}
export function collectionRead(raw){
  const result={};
  for(const item of COLLECTION_ITEMS){
    if(raw&&typeof raw==='object'&&!Array.isArray(raw)&&Object.hasOwn(raw,item.id)){
      const day=raw[item.id];if(day===null||Number.isFinite(dayNumber(day)))result[item.id]=day;
    }
  }
  return result;
}
export function collectionMerge(a,b){
  const result=collectionRead(a),other=collectionRead(b);
  for(const [id,day] of Object.entries(other)){
    if(!Object.hasOwn(result,id))result[id]=day;
    else if(result[id]===null||day===null)result[id]=null; // migrated date unknown; never invent it
    else if(day<result[id])result[id]=day;
  }
  return result;
}
export function collectionUnlock(raw,id,day){
  const result=collectionRead(raw);
  if(COLLECTION_ITEMS.some(item=>item.id===id)&&Number.isFinite(dayNumber(day))&&!Object.hasOwn(result,id))result[id]=day;
  return result;
}
export function seasonalDiscovery(action,{manual,overridden,completed,visible}){
  return !manual&&!overridden&&completed&&visible&&Object.hasOwn(SEASON_DURATION,action)?'season-'+action:null;
}
// v3 isolates the new discoveries from every legacy footer marker.
export function migrateDiscovery(v3,v2,v1){
  if(v3&&typeof v3==='object'&&!Array.isArray(v3))return collectionRead(v3);
  const old=collectionMerge(v2,v1),result={};
  for(const [id,day] of Object.entries(old))if(id.startsWith('season-'))result[id]=day;
  // HOME and Guidelines only existed as content-area markers in v8. Works is ambiguous.
  for(const id of ['secret-home','secret-guidelines'])if(Number.isFinite(dayNumber(v2?.[id])))result[id]=v2[id];
  return result;
}
export const SEASON_FIRST_MS=20000, SEASON_SEEN_MS=2000;
export function seenSeason(action,{visibleMs,visible,manual,click,overridden,month}){
  return Object.hasOwn(SEASON_DURATION,action)&&visible&&visibleMs>=SEASON_SEEN_MS&&(!manual||click)&&!overridden&&seasonActions(month).includes(action)?'season-'+action:null;
}
export function firstSeason({month,ready,home,unseen,elapsed}){
  if(!home||!(elapsed>=SEASON_FIRST_MS))return null;
  return readySeasons(month,ready).find(a=>unseen===true||(Array.isArray(unseen)&&unseen.includes(a)))??null;
}
export function clickChoice({seasons=[],unseen=[],foodReady,restReady,last,fish=0},rng=Math.random){
  const availableSeasons=[...new Set(seasons)].filter(a=>Object.hasOwn(SEASON_DURATION,a));
  const priority=availableSeasons.filter(a=>unseen.includes(a)&&a!==last);
  if(priority.length)return chooseFrom(priority,rng);
  const options=[...(restReady?['rest']:[]),...(foodReady?['fish','eat']:[]),...availableSeasons];
  const available=options.length?options:['surprise','guide','talk'];
  const alternatives=available.filter(x=>x!==last);
  const pool=alternatives.length?alternatives:available;
  return pool[Math.min(pool.length-1,Math.max(0,Math.floor(rng()*pool.length)))];
}
export function visitRecord(raw,today){
  const valid=raw&&Number.isSafeInteger(raw.days)&&raw.days>=1&&raw.days<=3650000&&Number.isFinite(dayNumber(raw.last));
  const previous=valid?{days:raw.days,last:raw.last}:null;
  if(!Number.isFinite(dayNumber(today)))return {record:previous,kind:'none',gap:0};
  if(!previous)return {record:{days:1,last:today},kind:'first',gap:0};
  const gap=dayNumber(today)-dayNumber(previous.last);
  if(gap<=0)return {record:previous,kind:'same',gap:0};
  return {record:{days:Math.min(3650000,previous.days+1),last:today},kind:gap>=7?'long':'return',gap};
}
export function visitGreeting(visit){
  if(!visit?.record)return '';
  if(visit.kind==='first')return 'はじめまして！みどぺんだよ。ゆっくり遊んでいってね。';
  if(visit.kind==='long')return '久しぶり！また遊びに来てくれたんだね。';
  if(visit.kind==='return')return 'おかえり！今日も一緒に遊ぼう。';
  return 'また会えたね！何して遊ぶ？';
}
// Independent mascot preference; inherit an explicit HOME ON only if no choice exists yet.
export function autoMode(saved,home){return ['auto','on','off'].includes(saved)?saved:home==='on'?'on':'auto';}
export function autoMotionAllowed(mode,reduced){return mode==='on'||(mode==='auto'&&!reduced);}
export function autoBlock({sleeping,hidden,override,open,enabled,hovered,focused}){
  return sleeping?'sleep':hidden?'hidden':override?'override':open?'panel':!enabled?'motion-setting':hovered?'hover':focused?'keyboard-focus':'';
}
export function mascotSize(value){return [52,72,88].includes(Number(value))?Number(value):72;}
export function mascotAnchor(value){return value&&Number.isFinite(value.x)&&Number.isFinite(value.y)?{x:Math.min(1,Math.max(0,value.x)),y:Math.min(1,Math.max(0,value.y))}:{x:1,y:1};}
export function mascotPlacement(anchor,w,h,bw,bh){
  const a=mascotAnchor(anchor),pad=14,dx=Math.max(0,w-bw-2*pad),dy=Math.max(0,h-bh-2*pad);
  return {left:pad+dx*a.x,top:pad+dy*a.y,dx,dy};
}
export function mascotDragAnchor(left,top,w,h,bw,bh){const p=mascotPlacement(null,w,h,bw,bh);return mascotAnchor({x:p.dx?(left-14)/p.dx:1,y:p.dy?(top-14)/p.dy:1});}
export function mascotWalkSign(left,right,w){return left-14>=Math.min(180,w-right-14)?1:-1;}
function init() {
  const guide=document.querySelector('.midopen-guide'); if(!guide)return;
  // Only Astro dev renders this control. No persistent overrides or public URL flags.
  const debug=document.querySelector('[data-midopen-dev]');
  let timeOverride='auto',seasonOverride='auto',spriteOverride='',speed=1,manualWalk=false;
  const currentHour=()=>debugHour(timeOverride,new Date().getHours());
  const currentMonth=()=>debugMonth(seasonOverride,new Date().getMonth()+1);
  const panel=guide.querySelector('#midopen-panel'), toggle=guide.querySelector('.midopen-toggle');
  const message=guide.querySelector('[data-message]'), link=guide.querySelector('[data-game-link]'), progress=guide.querySelector('[data-progress]');
  let games=[]; try { games=JSON.parse(guide.dataset.games); } catch {}
  const collectionKey='midopen-collection-v3',visitKey='midopen-visit-v1';
  const obsoleteKeys=['midopen-collection-v2','midopen-collection-v1','midopen-secrets-v1'];
  const book=guide.querySelector('[data-collection]'),bookList=guide.querySelector('[data-collection-list]'),bookCount=guide.querySelector('[data-collection-count]'),bookNotice=guide.querySelector('[data-collection-notice]');
  let storageOK=true;
  function readLocal(key){try{const raw=localStorage.getItem(key);try{return JSON.parse(raw||'null');}catch{return null;}}catch{storageOK=false;return null;}}
  function writeLocal(key,value){if(debug)return;try{localStorage.setItem(key,JSON.stringify(value));}catch{storageOK=false;}}
  let collection=migrateDiscovery(readLocal(collectionKey),readLocal(obsoleteKeys[0]),readLocal(obsoleteKeys[1]));
  if(!debug){
    try{localStorage.setItem(collectionKey,JSON.stringify(collection));for(const key of obsoleteKeys)localStorage.removeItem(key);}catch{storageOK=false;}
  }
  let visit=visitRecord(readLocal(visitKey),localDay()),visitDay=localDay(),greeted=false;
  if(!debug){writeLocal(visitKey,visit.record);}
  function refreshVisit(){const today=localDay();if(today!==visitDay){visit=visitRecord(debug?visit.record:readLocal(visitKey)||visit.record,today);visitDay=today;greeted=false;writeLocal(visitKey,visit.record);}}
  function mergeSaved(){collection=collectionMerge(collection,collectionRead(readLocal(collectionKey)));}
  function unlock(id){if(!debug)mergeSaved();const before=Object.hasOwn(collection,id);collection=collectionUnlock(collection,id,localDay());if(!before&&Object.hasOwn(collection,id)){writeLocal(collectionKey,collection);update();return true;}update();return false;}
  function renderBook(){
    if(!bookList)return;
    const count=Object.keys(collection).length;
    bookCount.textContent=`図鑑 ${count} / ${COLLECTION_ITEMS.length}（${Math.round(count/COLLECTION_ITEMS.length*100)}%）`;
    bookList.replaceChildren();
    for(const item of COLLECTION_ITEMS){
      const seen=Object.hasOwn(collection,item.id),row=document.createElement('li'),thumb=document.createElement('span'),body=document.createElement('span'),title=document.createElement('strong'),date=document.createElement('small');
      thumb.className='midopen-book-thumb';thumb.setAttribute('aria-hidden','true');
      thumb.style.backgroundImage=`url("${spritePath(seen?item.asset:'neutral')}")`;
      if(seen&&item.frame!==undefined){thumb.style.backgroundSize='400% 200%';thumb.style.backgroundPosition=`${(item.frame%4)*100/3}% ${Math.floor(item.frame/4)*100}%`;}
      if(!seen)thumb.classList.add('midopen-book-unknown');
      title.textContent=seen?item.label:'？？？';date.textContent=seen?(collection[item.id]===null?'発見済み・日付不明':'初回発見：'+collection[item.id]):item.route?item.hint:'季節の行動';
      body.append(title,date);row.append(thumb,body);bookList.append(row);
    }
    bookNotice.textContent=(debug?'開発モード：新しい記録は保存しません。':storageOK?'このブラウザに保存されます。':'保存できないため、このページ内の記録のみです。')+(visit.record?` 訪問日数：${visit.record.days}日`:'');
  }
  if(book)book.addEventListener('toggle',()=>{if(book.open){if(!debug)mergeSaved();update();}});
  window.addEventListener('storage',event=>{if(!debug&&[collectionKey,null].includes(event.key)){mergeSaved();update();}});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshVisit();});
  let previous=''; let awakeUntil=0;
  const mood=guide.querySelector('[data-mood]');
  const sprite=toggle.querySelector('[data-sprite]');
  const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
  const autoKey='midopen-auto-motion-v11',homeKey='torikago.home.walk.preference.v2';
  const autoControl=guide.querySelector('[data-auto-motion]'),autoStatus=guide.querySelector('[data-auto-status]');
  let autoPreference='auto';
  try{autoPreference=autoMode(localStorage.getItem(autoKey),localStorage.getItem(homeKey));}catch{}
  const autoEnabled=()=>autoMotionAllowed(autoPreference,motion.matches);
  const sizeControl=guide.querySelector('[data-mascot-size]'),resetPosition=guide.querySelector('[data-mascot-reset]');
  const desktopMedia=window.matchMedia('(min-width: 768px) and (pointer: fine)');
  const positionKey='midopen-position-v11',sizeKey='midopen-size-v11';
  let desktopSize=72,anchor={x:1,y:1},drag=null,dragging=false,suppressClick=false,walkSign=1;
  try{desktopSize=mascotSize(localStorage.getItem(sizeKey));anchor=mascotAnchor(JSON.parse(localStorage.getItem(positionKey)||'null'));}catch{}
  const isDesktop=()=>desktopMedia.matches;
  function savePosition(){if(!debug)try{localStorage.setItem(positionKey,JSON.stringify(anchor));localStorage.setItem(sizeKey,String(desktopSize));}catch{}}
  function placePanel(){
    if(!isDesktop()||panel.hidden)return;
    const r=toggle.getBoundingClientRect(),w=document.documentElement.clientWidth,h=document.documentElement.clientHeight;
    const above=Math.max(0,r.top-24),below=Math.max(0,h-r.bottom-24),up=above>=below;
    panel.style.left=Math.max(14,Math.min(w-panel.offsetWidth-14,r.right-panel.offsetWidth))+'px';
    panel.style.maxHeight=Math.min(440,h*.62,up?above:below)+'px';
    panel.style.top=up?'auto':(r.bottom+10)+'px';panel.style.bottom=up?(h-r.top+10)+'px':'auto';
  }
  function applyPlacement(){
    const desktop=isDesktop();guide.dataset.desktop=String(desktop);guide.style.setProperty('--midopen-size',`${desktop?desktopSize:52}px`);sizeControl.value=String(desktopSize);
    if(!desktop){for(const k of ['left','top','right','bottom'])guide.style.removeProperty(k);for(const k of ['left','top','bottom','max-height'])panel.style.removeProperty(k);walkSign=1;return;}
    const w=document.documentElement.clientWidth,h=document.documentElement.clientHeight,r=toggle.getBoundingClientRect(),p=mascotPlacement(anchor,w,h,r.width,r.height);
    guide.style.left=p.left+'px';guide.style.top=p.top+'px';guide.style.right='auto';guide.style.bottom='auto';
    walkSign=mascotWalkSign(p.left,p.left+r.width,w);placePanel();
  }
  function clearRoamDeadline(){clearTimeout(roamTimer);roamTimer=0;}
  function resetPlacement(){stopWalk(true);clearRoamDeadline();anchor={x:1,y:1};applyPlacement();savePosition();scheduleRoam();}
  function resizePlacement(){stopWalk(true);clearRoamDeadline();drag=null;dragging=false;guide.dataset.dragging='false';applyPlacement();scheduleRoam();}
  sizeControl.addEventListener('change',()=>{desktopSize=mascotSize(sizeControl.value);resizePlacement();savePosition();});
  resetPosition.addEventListener('click',resetPlacement);
  toggle.addEventListener('dragstart',e=>e.preventDefault());
  toggle.addEventListener('pointerdown',e=>{suppressClick=false;if(!isDesktop()||e.pointerType!=='mouse'||e.button!==0)return;const r=toggle.getBoundingClientRect();drag={id:e.pointerId,x:e.clientX,y:e.clientY,left:r.left,top:r.top};});
  window.addEventListener('pointermove',e=>{
    if(!drag||drag.id!==e.pointerId)return;
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
    if(!dragging){if(Math.hypot(dx,dy)<6)return;dragging=true;suppressClick=true;guide.dataset.dragging='true';stopWalk(true);clearRoamDeadline();try{toggle.setPointerCapture(e.pointerId);}catch{}}
    const r=toggle.getBoundingClientRect();anchor=mascotDragAnchor(drag.left+dx,drag.top+dy,document.documentElement.clientWidth,document.documentElement.clientHeight,r.width,r.height);applyPlacement();e.preventDefault();
  },{passive:false});
  function endDrag(e){if(!drag||drag.id!==e.pointerId)return;drag=null;if(!dragging)return;dragging=false;guide.dataset.dragging='false';savePosition();hovered=toggle.matches(':hover');scheduleRoam();}
  window.addEventListener('pointerup',endDrag);window.addEventListener('pointercancel',endDrag);
  window.addEventListener('blur',()=>{if(dragging){dragging=false;guide.dataset.dragging='false';savePosition();}drag=null;});
  toggle.addEventListener('click',e=>{if(suppressClick&&e.detail!==0){e.preventDefault();e.stopImmediatePropagation();suppressClick=false;}},{capture:true});
  // Pointer focus can remain on a button indefinitely after a click. Only keyboard focus blocks idle motion.
  let pointerInput=false;
  document.addEventListener('pointerdown',()=>{pointerInput=true;},{capture:true,passive:true});
  document.addEventListener('keydown',e=>{if(e.key==='Tab')pointerInput=false;},{capture:true});
  const keyboardFocused=()=>!pointerInput&&guide.contains(document.activeElement)&&document.activeElement?.matches(':focus-visible');
  let reaction='', reactionTimer, blinkTimer, blinking=false, blinkEnd;
  let sleeping=false;
  let gaze='center',gazeSource='idle',gazeReady=false, pointer=null,scanStart=null,scanFirst='left',manualScan=false;
  const gazeEligible=()=>gazeAllowed({sleeping,open:!panel.hidden,walking,hidden:document.hidden,reduced:!autoEnabled()&&!manualScan&&!(roamPause&&manualWalk)&&!(lifeAction==='look'&&lifeManual),focused:keyboardFocused(),override:!!spriteOverride,ready:gazeReady});
  function resetGaze(){pointer=null;scanStart=null;manualScan=false;gaze='center';gazeSource='idle';paint();}
  function tickGaze(){
    const now=performance.now();let direction='center',source='idle';
    if(!gazeEligible()||reaction){scanStart=null;manualScan=false;pointer=null;}
    else if(roamPause){direction=roamPauseDirection(now-roamPause.start,roamPause.first);source='walk-scan';}
    else if(manualScan&&scanStart!==null){
      if(now-scanStart>=2400){manualScan=false;scanStart=null;}
      else{direction=scanDirection(now-scanStart,scanFirst);source='scan';}
    }else if(pointer&&now-pointer.at<=2500){
      const rect=sprite.getBoundingClientRect();
      direction=gazeDirection(pointer.x-(rect.left+rect.width/2),pointer.y-(rect.top+rect.height*.42),gazeSource==='pointer'?gaze:'center');
      scanStart=null;source='pointer';
    }else if(lifeAction==='look'){
      direction=scanDirection(now-lifeStarted,scanFirst);source='scan';
    }
    if(direction!==gaze||source!==gazeSource){gaze=direction;gazeSource=source;paint();}
  }
  const walkCanvas=toggle.querySelector('[data-walk-canvas]'), walkContext=walkCanvas.getContext('2d');
  const roamControl=guide.querySelector('[data-roam]');
  let paused=false;try{paused=localStorage.getItem('midopen-roam-paused')==='1';}catch{}
  let offset=0, walkId=0, roamTimer=0, walking=false, hovered=false, assetReady=false;
  let roamReason='待機',roamTarget=null,roamPause=null,pauseId=0;
  let food=foodInitial(),foodReady=false,foodSheets={},foodSample=false,foodId=0;
  const dailySheets={};let lastSeasonStart=-Infinity;
  let life=lifeInitial(),lifeAction='',lifeTimer=0,lifeStarted=0,lifeManual=false,lastLife='',lifeReason='待機',lifeLast=performance.now();
  let clickPlaying=false,lastClick='',seasonElapsed=0,seasonClockKey='';
  const eligibleSeasons=()=>readySeasons(currentMonth(),Object.keys(dailySheets));
  const pendingSeasons=()=>unseenSeasons(currentMonth(),Object.keys(dailySheets),collection);
  const unseenSeason=()=>unseenSeasons(currentMonth(),true,collection).length>0;
  function syncSeasonClock(){
    const key='midopen-season-wait-v8:'+new Date().getFullYear()+'-'+currentMonth();
    if(key===seasonClockKey)return;
    seasonClockKey=key;seasonElapsed=0;
    if(!debug)try{const n=Number(sessionStorage.getItem(key));if(Number.isFinite(n))seasonElapsed=Math.max(0,Math.min(SEASON_FIRST_MS,n));}catch{}
  }
  function saveSeasonClock(){if(!debug&&seasonClockKey)try{sessionStorage.setItem(seasonClockKey,String(seasonElapsed));}catch{}}
  window.addEventListener('pagehide',saveSeasonClock);
  syncSeasonClock();
  guide.dataset.roamPhase='idle';
  guide.dataset.lifeAction='idle';
  const setRoamReason=value=>{roamReason=value;guide.dataset.roamReason=value;};
  const sheets={};
  const width=()=>document.documentElement.clientWidth;
  const allowed=()=>assetReady&&!spriteOverride&&roamAllowed({sleeping,open:!panel.hidden,hidden:document.hidden,reduced:!autoEnabled()&&!manualWalk,paused:paused&&!manualWalk,focused:keyboardFocused(),hovered:hovered||dragging,width:width()});
  const blockReason=(manual=false)=>autoBlock({sleeping,hidden:document.hidden,override:!!spriteOverride,open:!panel.hidden,enabled:autoEnabled()||manual,hovered:hovered||dragging,focused:keyboardFocused()});
  const lifeAllowed=(manual=false)=>!sleeping&&!document.hidden&&!spriteOverride&&(clickPlaying||!blockReason(manual));
  function showAutoStatus(){
    const reason=blockReason();
    guide.dataset.autoMode=autoPreference;guide.dataset.autoEnabled=String(autoEnabled());guide.dataset.autoBlock=reason||'none';
    guide.dataset.autoTimer=roamTimer?'scheduled':'idle';
    autoControl.value=autoPreference;
    autoStatus.textContent=autoEnabled()?'自動行動：有効（案内を閉じると再開）':autoPreference==='off'?'自動行動：停止中':'自動行動：OSの軽減設定で停止中（ONで再生）';
  }
  function tickLife(){
    const now=performance.now(),dt=(now-lifeLast)/1000;lifeLast=now;
    syncSeasonClock();if(!document.hidden&&!sleeping&&unseenSeason()&&timeOverride==='auto'&&seasonOverride==='auto'){seasonElapsed=Math.min(SEASON_FIRST_MS,seasonElapsed+Math.max(0,Math.min(2,dt))*1000);saveSeasonClock();}
    const phase=document.hidden?'hidden':sleeping?'sleep':walking?'walk':Object.hasOwn(SEASON_DURATION,lifeAction)?'look':lifeAction||(!panel.hidden?'guide':roamPause?'look':'idle');
    life=lifeAdvance(life,dt,phase);food=foodAdvance(food,dt,phase);
    if(lifeAction==='rest')paint();
  }
  function cancelLifeAction(){
    clearTimeout(lifeTimer);lifeTimer=0;const had=lifeAction;lifeAction='';lifeManual=false;clickPlaying=false;guide.dataset.lifeAction='idle';
    if(had==='look'){gaze='center';gazeSource='idle';}
    if(had==='fish'||had==='eat'||had==='rest'||Object.hasOwn(SEASON_DURATION,had)){cancelAnimationFrame(foodId);foodId=0;foodSample=false;walkCanvas.hidden=true;sprite.hidden=false;delete guide.dataset.foodFrame;delete guide.dataset.dailyFrame;}
  }
  function decideLife(manual=false){
    if(walking||roamPause||lifeAction||manualScan||!lifeAllowed(manual)){scheduleRoam();return false;}
    tickLife();
    manualWalk=manual;
    const canWalk=allowed()&&(offset>0?roamReturnTarget(offset,roamLimit(width()),blocked)!==null:roamRoute(offset,roamLimit(width()),blocked)!==null);
    const action=(!manual&&firstSeason({month:currentMonth(),ready:eligibleSeasons(),home:offset===0,unseen:pendingSeasons(),elapsed:seasonElapsed}))||foodChoice(food,{ready:foodReady,home:offset===0,fatigue:life.fatigue,sleepiness:lifeSleepiness(currentHour())})||seasonChoice({month:currentMonth(),ready:eligibleSeasons(),home:offset===0,fatigue:life.fatigue,curiosity:life.curiosity,sleepiness:lifeSleepiness(currentHour()),elapsed:performance.now()-lastSeasonStart})||lifeChoose({...life,sleepiness:lifeSleepiness(currentHour()),canWalk,canLook:gazeReady,away:offset>0,last:lastLife});
    lastLife=action;lifeReason=({walk:'散歩を選択',look:'周囲に興味',rest:'休憩を選択',fish:'お腹が空いたので釣り',eat:'釣った魚を食べる'})[action]||DAILY_LABELS[action];
    if(action==='walk'){const started=startWalk(offset>0);if(!started){manualWalk=false;scheduleRoam(true);}return started;}
    manualWalk=false;const started=beginLifeAction(action,manual);if(!started)scheduleRoam(true);return started;
  }
    function beginLifeAction(action,manual=false){
    if(!lifeAllowed(manual)||walking||roamPause||lifeAction)return false;
    const isFood=Object.hasOwn(FOOD_DURATION,action),isSeason=Object.hasOwn(SEASON_DURATION,action);
    if(!isFood&&!isSeason&&action!=='rest'&&action!=='look')return false;
    if(isSeason&&(!dailySheets[action]||offset!==0||(!manual&&!seasonActions(currentMonth()).includes(action))))return false;
    const isDaily=(isSeason||action==='rest')&&!!dailySheets[action];
    if(isFood&&(!foodReady||offset!==0||(!manual&&action==='eat'&&!food.fish)||(!manual&&action==='fish'&&food.fish)))return false;
    clearTimeout(roamTimer);roamTimer=0;tickLife();
    lifeAction=action;lifeManual=manual;if(manual&&action==='rest'){lastLife='rest';lifeReason='手動休憩';}lifeStarted=performance.now();guide.dataset.lifeAction=action;
    if(action==='look'){scanFirst=Math.random()<.5?'left':'right';tickGaze();}
    else if(isFood||isDaily){
      if(isSeason)lastSeasonStart=lifeStarted;
      foodSample=isFood&&action==='eat'&&!food.fish;
      if(manual){lastLife=action;lifeReason=isDaily?'手動 '+DAILY_LABELS[action]:foodSample?'手動食事（試食用・状態変更なし）':action==='fish'?'手動釣り':'手動食事';}
      let previousFrame=-1, visibleSince=null;
      function drawFood(now){
        if(lifeAction!==action)return;
        if(!lifeAllowed(manual)){stopWalk(false,'生活行動を中断');scheduleRoam();return;}
        const frame=isFood?foodFrame(action,now-lifeStarted):dailyFrame(action,now-lifeStarted);
        if(frame!==previousFrame){
          walkContext.clearRect(0,0,256,256);walkContext.drawImage((isFood?foodSheets:dailySheets)[action],(frame%4)*256,Math.floor(frame/4)*256,256,256,0,0,256,256);
          walkCanvas.hidden=false;sprite.hidden=true;guide.dataset[isFood?'foodFrame':'dailyFrame']=String(frame);previousFrame=frame;
        }
        if(isSeason){
          if(visibleSince===null)visibleSince=now;
          const discovered=seenSeason(action,{visibleMs:now-visibleSince,visible:previousFrame>=0&&!document.hidden,manual,click:clickPlaying,overridden:timeOverride!=='auto'||seasonOverride!=='auto',month:currentMonth()});
          if(discovered&&!Object.hasOwn(collection,discovered))unlock(discovered);
        }
        foodId=requestAnimationFrame(drawFood);
      }
      drawFood(lifeStarted);
    }else paint();
    lifeTimer=setTimeout(()=>{tickLife();const completed=lifeAllowed(manual);if(isFood&&completed)food=foodComplete(food,action,foodSample);cancelLifeAction();paint();scheduleRoam();},isFood?FOOD_DURATION[action]:isSeason?SEASON_DURATION[action]:action==='rest'?LIFE_REST_MS:LIFE_LOOK_MS);
    return true;
  }
  function setOffset(v){offset=v;toggle.style.setProperty('--midopen-offset',String(v*walkSign)+'px');}
  function syncRoamControl(){roamControl.textContent=paused?'散歩を再開':'散歩を停止';roamControl.setAttribute('aria-pressed',String(paused));}
  function stopWalk(home=false,reason='停止'){
    tickLife();cancelLifeAction();cancelAnimationFrame(walkId);clearTimeout(pauseId);pauseId=0;
    if(walking||roamPause||reason!=='停止')setRoamReason(reason);
    const wasPaused=!!roamPause;roamPause=null;walking=false;manualWalk=false;roamTarget=null;
    guide.dataset.roamPhase='idle';guide.dataset.walking='false';walkCanvas.hidden=true;sprite.hidden=false;
    if(home)setOffset(0);if(wasPaused)resetGaze();else paint();
  }
  function pauseThenReturn(wasManual){
    manualWalk=wasManual;
    if(!allowed()){manualWalk=false;scheduleRoam();return;}
    roamPause={start:performance.now(),first:'left'};
    guide.dataset.roamPhase='look';setRoamReason('立ち止まって見回し中');tickGaze();
    pauseId=setTimeout(()=>{
      pauseId=0;
      if(!roamPause)return;
      if(!allowed()){stopWalk(false,'見回し中に操作・表示状態が変化');scheduleRoam();return;}
      roamPause=null;guide.dataset.roamPhase='idle';resetGaze();
      startWalk(true);
    },ROAM_LOOK_MS);
  }
  function scheduleRoam(retry=false){
    // Do not reset an existing deadline on periodic mood refresh or focusout.
    if(roamTimer||!lifeAllowed()||walking||roamPause||lifeAction||manualScan)return;
    const priority=pendingSeasons().length>0&&offset===0&&timeOverride==='auto'&&seasonOverride==='auto';
    const delay=priority?Math.max(1000,SEASON_FIRST_MS-seasonElapsed+500):retry===true?3500+Math.random()*2000:14000+Math.random()*10000;
    roamTimer=setTimeout(()=>{roamTimer=0;decideLife();},delay);
  }
  // Sample the whole route before starting, then re-check it as the page changes.
  // Decorative canvases must not be mistaken for interactive game canvases.
  function blocked(next){
    const r=toggle.getBoundingClientRect(),dx=(offset-next)*walkSign;
    const selectors='a[href],button,input,select,textarea,summary,[role="button"],[contenteditable="true"],iframe,canvas:not([aria-hidden="true"])';
    if(r.left+dx<0||r.right+dx>width())return true;
    for(const x of [r.left+5,r.left+r.width/2,r.right-5])for(const y of [r.top+5,r.top+r.height/2,r.bottom-5]){
      const el=document.elementsFromPoint(x+dx,y).find(e=>!guide.contains(e)&&!e.matches('canvas[aria-hidden="true"]'));
      if(el?.closest(selectors))return true;
    }
    return false;
  }
  function startWalk(returnHome=false){
    if(walking||roamPause)return false;
    if(!allowed()){manualWalk=false;setRoamReason('開始条件を満たしていません');return false;}
    const limit=roamLimit(width()),target=returnHome?roamReturnTarget(offset,limit,blocked):roamRoute(offset,limit,blocked);
    if(target===null){manualWalk=false;setRoamReason(returnHome?'帰路に障害物を検出':'安全な経路不足（105px未満）');scheduleRoam(true);return false;}
    clearTimeout(roamTimer);roamTimer=0;
    const from=offset,direction=(target-from)*walkSign>0?'left':'right';let start=null;
    walking=true;roamTarget=target;guide.dataset.roamPhase=target<from?'return':'outward';setRoamReason(target<from?'定位置へ復帰中':'散歩中');resetGaze();guide.dataset.walking='true';sprite.hidden=true;walkCanvas.hidden=false;
    function frame(now){
      if(!allowed()){stopWalk(false,'操作・表示状態により停止');scheduleRoam();return;}
      if(start===null)start=now;
      const elapsed=(now-start)*(manualWalk?speed:1),next=roamStep(from,target,elapsed);
      if(!roamPathClear(offset,next,blocked)){stopWalk(false,'途中で障害物を検出');scheduleRoam(true);return;}
      life=lifeAdvance(life,0,'walk',Math.abs(next-offset));setOffset(next);const f=roamFrame(elapsed);walkContext.clearRect(0,0,256,256);walkContext.drawImage(sheets[direction],(f%4)*256,Math.floor(f/4)*256,256,256,0,0,256,256);
      if(next===target){const wasManual=manualWalk;stopWalk(false,'散歩完了');if(roamAfterArrival(from,target)==='look')pauseThenReturn(wasManual);else scheduleRoam();return;}
      walkId=requestAnimationFrame(frame);
    }
    walkId=requestAnimationFrame(frame);return true;
  }
  if(walkContext){Promise.all(['left','right'].map(direction=>new Promise((resolve,reject)=>{const im=new Image();im.onload=()=>{sheets[direction]=im;resolve();};im.onerror=reject;im.src='/images/midopen/roam_'+direction+'.webp';}))).then(()=>{assetReady=true;scheduleRoam();}).catch(()=>{assetReady=false;});}
  if(walkContext){Promise.all(['fish','eat'].map(action=>new Promise((resolve,reject)=>{const im=new Image();im.onload=()=>{if(im.naturalWidth!==1024||im.naturalHeight!==512){reject(new Error('Food sheet dimensions'));return;}foodSheets[action]=im;resolve();};im.onerror=reject;im.src='/images/midopen/life_'+action+'_v1.webp';}))).then(()=>{foodReady=true;scheduleRoam();}).catch(()=>{foodReady=false;});}
  // Independent loading: a missing seasonal asset never disables fishing or normal rest.
  if(walkContext)for(const action of Object.keys(DAILY_LABELS)){const im=new Image();im.onload=()=>{if(im.naturalWidth===1024&&im.naturalHeight===512){dailySheets[action]=im;if(pendingSeasons().includes(action)&&roamTimer){clearTimeout(roamTimer);roamTimer=0;}scheduleRoam();}};im.src='/images/midopen/life_'+action+'_v1.webp';}
  syncRoamControl();roamControl.addEventListener('click',()=>{paused=!paused;try{localStorage.setItem('midopen-roam-paused',paused?'1':'0');}catch{}syncRoamControl();stopWalk(paused);scheduleRoam();});
  toggle.addEventListener('pointerenter',e=>{if(e.pointerType!=='mouse')return;hovered=true;if(clickPlaying)return;stopWalk(false,'マウスが重なったため停止');clearTimeout(roamTimer);roamTimer=0;});toggle.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'){hovered=false;scheduleRoam();}});window.addEventListener('blur',()=>{hovered=false;scheduleRoam();});
  guide.addEventListener('focusin',()=>{if(clickPlaying||(!keyboardFocused()&&panel.hidden))return;stopWalk(false,'案内へのフォーカスで停止');clearTimeout(roamTimer);roamTimer=0;});guide.addEventListener('focusout',()=>setTimeout(scheduleRoam,0));
  function syncRoam(){
    if(!lifeAllowed(lifeManual||manualWalk||manualScan)||((walking||roamPause)&&!allowed())){
      stopWalk(!autoEnabled()||width()<768||sleeping||paused);clearTimeout(roamTimer);roamTimer=0;
    }else if(!walking&&!roamPause&&!lifeAction&&!roamTimer)scheduleRoam();
  }
  window.addEventListener('resize',resizePlacement);desktopMedia.addEventListener('change',resizePlacement);motion.addEventListener('change',()=>{stopWalk(true);clearTimeout(roamTimer);roamTimer=0;scheduleRoam();});document.addEventListener('visibilitychange',()=>{lifeLast=performance.now();stopWalk();clearTimeout(roamTimer);roamTimer=0;scheduleRoam();});

  function currentPose(){if(lifeAction==='rest'&&!spriteOverride&&!sleeping&&!reaction&&gazeSource!=='pointer'&&Math.floor((performance.now()-lifeStarted)/2000)%2===0)return 'blink';return gazePose({sleeping,reaction,blinking,override:spriteOverride,gaze,allowed:gazeEligible()});}
  function paint(){const url=spritePath(currentPose());if(sprite.getAttribute('src')!==url)sprite.setAttribute('src',url);}
  Promise.all(['look_left','look_right'].map(name=>new Promise((resolve,reject)=>{const im=new Image();im.onload=resolve;im.onerror=reject;im.src=spritePath(name);}))).then(()=>{gazeReady=true;}).catch(()=>{gazeReady=false;resetGaze();});
  document.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){pointer={x:e.clientX,y:e.clientY,at:performance.now()};}}, {passive:true});
  document.addEventListener('pointerout',e=>{if(!e.relatedTarget)resetGaze();}, {passive:true});
  window.addEventListener('blur',resetGaze);
  motion.addEventListener('change',resetGaze);
  document.addEventListener('visibilitychange',resetGaze);
  setInterval(tickGaze,120);
  // Recover when a blocker disappears, even if a browser does not dispatch focusout/pointerleave.
  setInterval(()=>{tickLife();if(!walking&&!roamPause&&!lifeAction&&!manualScan)scheduleRoam();showAutoStatus();},500);
  function changeAuto(){stopWalk(true);clearTimeout(roamTimer);roamTimer=0;showAutoStatus();scheduleRoam();scheduleBlink();}
  autoControl.addEventListener('change',()=>{autoPreference=autoMode(autoControl.value,null);if(!debug)try{localStorage.setItem(autoKey,autoPreference);}catch{}changeAuto();});
  window.addEventListener('storage',e=>{if(!debug&&(e.key===autoKey||e.key===homeKey||e.key===null)){let next='auto';try{next=autoMode(localStorage.getItem(autoKey),localStorage.getItem(homeKey));}catch{}if(next!==autoPreference){autoPreference=next;changeAuto();}}});
  showAutoStatus();
  document.getElementById('homeWalkPreference')?.addEventListener('change',()=>{if(debug)return;let next=autoPreference;try{next=autoMode(localStorage.getItem(autoKey),localStorage.getItem(homeKey));}catch{}if(next!==autoPreference){autoPreference=next;changeAuto();}});
  // Warm the small reaction assets.
  for(const name of ['blink','talk','surprise','guide']) { const img=new Image(); img.src=spritePath(name); }
  sprite.addEventListener('error',()=>{if(sprite.getAttribute('src')!=='/midopen-front.png')sprite.setAttribute('src','/midopen-front.png');});
  function react(name){resetGaze();clearTimeout(reactionTimer);reaction=name;blinking=false;paint();reactionTimer=setTimeout(()=>{reaction='';paint();},1400);}
  function scheduleBlink(){clearTimeout(blinkTimer);clearTimeout(blinkEnd);blinking=false;paint();if(document.hidden||!autoEnabled())return;blinkTimer=setTimeout(()=>{if(!sleeping&&!reaction&&!document.hidden){blinking=true;paint();blinkEnd=setTimeout(()=>{blinking=false;paint();},150);}scheduleNext();},3500+Math.random()*3000);}
  function scheduleNext(){blinkTimer=setTimeout(()=>scheduleBlink(),200);}
  motion.addEventListener('change',scheduleBlink);
  document.addEventListener('visibilitychange',scheduleBlink);

  function refreshMood(){const state=dailyState(currentHour());sleeping=state==='sleep' && Date.now()>=awakeUntil && panel.hidden;guide.dataset.state=sleeping?'sleep':state==='sleep'?'relax':state;mood.textContent=sleeping?'Zzz':'';toggle.setAttribute('aria-label',sleeping?'眠っているみどぺんに話しかける':panel.hidden?'みどぺんに話しかける':'みどぺんの行動を見る');paint();if(offset===0&&!dragging)applyPlacement();syncRoam();}
  refreshMood();
  scheduleBlink();
  setInterval(refreshMood,15000);
  document.addEventListener('visibilitychange',refreshMood);
  const chats=['こんにちは！今日は何して遊ぶ？','釣りに行くのも、ゲームをするのも楽しいね。','ほかのゲームも見ていってね。'];
  let chatIndex=0;
  function say(text, game) { message.textContent=text; link.hidden=!game; if(game){link.href=game.url;previous=game.url;} else link.removeAttribute('href'); }
  function update(){placePanel();const found=COLLECTION_ITEMS.filter(x=>x.route&&Object.hasOwn(collection,x.id)).length;progress.textContent=`隠しみどぺん：${found} / 3`;renderBook();}
  function open(){stopWalk(true);clearTimeout(roamTimer);roamTimer=0;const state=dailyState(currentHour());const wasSleeping=state==='sleep' && Date.now()>=awakeUntil;awakeUntil=Date.now()+60000;panel.hidden=false;toggle.setAttribute('aria-expanded','true');placePanel();refreshVisit();if(!debug)mergeSaved();const greeting=!greeted&&!wasSleeping&&state!=='sleep'?visitGreeting(visit):'';if(greeting)greeted=true;say(wasSleeping?dailyMessage('sleep'):state==='sleep'?'まだ起きているよ。何して遊ぶ？':greeting||dailyMessage(state));refreshMood();react(wasSleeping?'surprise':'talk');update();}
  function close(){if(clickPlaying)stopWalk(false);clearTimeout(reactionTimer);reaction='';panel.hidden=true;toggle.setAttribute('aria-expanded','false');refreshMood();scheduleRoam();}
  function playClick(){
    if(panel.hidden)open();else stopWalk(true);
    clearTimeout(reactionTimer);reaction='';blinking=false;resetGaze();
    // Explicit user playback is permitted even when automatic motion is reduced.
    spriteOverride='';
    const action=clickChoice({seasons:eligibleSeasons(),unseen:pendingSeasons(),foodReady,restReady:!!dailySheets.rest,last:lastClick,fish:food.fish});
    lastClick=action;guide.dataset.clickAction=action;
    if(['surprise','guide','talk'].includes(action)){say('行動素材を準備中だよ。もう一度クリックしてね。');react(action);return;}
    clickPlaying=true;
    if(!beginLifeAction(action,true)){clickPlaying=false;say('今は行動を再生できなかったよ。もう一度試してね。');react('surprise');}
  }
  toggle.addEventListener('click',playClick);
  guide.querySelector('[data-action="perform"]').addEventListener('click',playClick);
  guide.querySelector('[data-close]').addEventListener('click',()=>{close();if(!pointerInput)toggle.focus();else {document.activeElement?.blur?.();scheduleRoam();}});
  guide.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){e.stopPropagation();close();toggle.focus();}else if(!panel.hidden&&panel.contains(e.target)&&[' ','Enter','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','PageUp','PageDown','Home','End'].includes(e.key))e.stopPropagation();});
  guide.querySelector('[data-action="latest"]').addEventListener('click',()=>{if(clickPlaying)stopWalk(false);const game=latestGame(games);say(game?`新作は「${game.title}」だよ！`:'新作は準備中だよ。',game);react(game?'guide':'talk');});
  guide.querySelector('[data-action="random"]').addEventListener('click',()=>{if(clickPlaying)stopWalk(false);const game=randomGame(games,previous);say(game?`今日は「${game.title}」で遊んでみない？`:'ゲームは準備中だよ。',game);react(game?'guide':'talk');});
  guide.querySelector('[data-action="season"]').addEventListener('click',()=>{if(clickPlaying)stopWalk(false);say(chatIndex%2===0?chats[Math.floor(chatIndex/2)%chats.length]:seasonMessage(currentMonth()));chatIndex++;react('talk');});
  document.querySelectorAll('main button[data-midopen-discovery]').forEach(btn=>btn.addEventListener('click',()=>{const item=COLLECTION_ITEMS.find(x=>x.route&&x.id===btn.dataset.midopenDiscovery&&x.route===(location.pathname.replace(/\/$/,'')||'/')&&btn.querySelector('img')?.getAttribute('src')===spritePath(x.asset));if(!item)return;const added=unlock(item.id);const count=COLLECTION_ITEMS.filter(x=>x.route&&Object.hasOwn(collection,x.id)).length;open();say(!added?'ここはもう見つけているね！':count===3?'全部見つけたね！ありがとう！':'見つかっちゃった！ほかにも隠れているよ。');react('surprise');update();}));
  update();
  if(debug){
    const field=name=>debug.querySelector(`[data-debug-field="${name}"]`);
    const status=debug.querySelector('[data-debug-status]'), notice=debug.querySelector('[data-debug-notice]');
    const tell=text=>{notice.textContent=text;};
    const snapshot=()=>{status.textContent=`季節素材: ${Object.keys(dailySheets).length}/6 / 季節行動: ${seasonActions(currentMonth()).join(" / ")} / 空腹: ${Math.round(food.hunger)} / 魚: ${food.fish} / 食事素材: ${foodReady?'準備済み':'未準備'} / 疲労: ${Math.round(life.fatigue)} / 好奇心: ${Math.round(life.curiosity)} / 眠気: ${lifeSleepiness(currentHour())} / 自発行動: ${lifeAction||lastLife||'待機'} / 選択理由: ${lifeReason} / 時間: ${guide.dataset.state} / 月: ${currentMonth()} / 行動: ${walking?(guide.dataset.roamPhase==='return'?'帰り道':'散歩'):roamPause?'見回し':!panel.hidden?'案内':sleeping?'睡眠':lifeAction==='rest'?'休憩':lifeAction==='look'?'見回し':lifeAction==='fish'?'釣り':lifeAction==='eat'?'食事':DAILY_LABELS[lifeAction]||'待機'} / 表情: ${currentPose()} / 視線: ${gazeSource}:${gaze} / 視線素材: ${gazeReady?'準備済み':'未準備'} / 位置: ${Math.round(offset)}px${roamTarget===null?'':` → ${Math.round(roamTarget)}px`} / 散歩理由: ${roamReason} / 素材: ${assetReady?'準備済み':'未準備'} / OS軽減: ${motion.matches?'ON':'OFF'} / 散歩設定: ${paused?'停止':'有効'}`;};
    for(const [action,label] of [['life','自発行動を試す'],['rest','休憩を試す'],['fish','釣りを試す'],['eat','食事を試す'],['season-life','季節の行動を試す'],['winter','雪遊びを試す'],['christmas','クリスマス帽子を試す']]){
      const btn=document.createElement('button');btn.type='button';btn.dataset.debugAction=action;btn.textContent=label;debug.querySelector('.midopen-dev-actions').append(btn);
    }
    const clearOverride=()=>{spriteOverride='';field('sprite').value='';};
    field('time').addEventListener('change',()=>{resetGaze();stopWalk(true);timeOverride=field('time').value;awakeUntil=0;if(!panel.hidden)close();refreshMood();tell('時間帯を変更');snapshot();});
    field('season').addEventListener('change',()=>{if(Object.hasOwn(SEASON_DURATION,lifeAction)){stopWalk(false,'季節を変更');scheduleRoam();}seasonOverride=field('season').value;tell(seasonMessage(currentMonth()));snapshot();});
    field('sprite').addEventListener('change',()=>{resetGaze();stopWalk(true);spriteOverride=spriteNames.includes(field('sprite').value)?field('sprite').value:'';paint();syncRoam();tell('表情を変更');snapshot();});
    field('speed').addEventListener('change',()=>{if(walking||roamPause)stopWalk();speed=debugSpeed(field('speed').value);scheduleRoam();tell('手動散歩の速度を変更');snapshot();});
    debug.addEventListener('click',event=>{const action=event.target.closest('[data-debug-action]')?.dataset.debugAction;if(!action)return;
      if(['life','rest','fish','eat','season-life','winter','christmas'].includes(action)){
        const requested=action==='season-life'?seasonAction(currentMonth()):action;
        stopWalk(action==='fish'||action==='eat'||Object.hasOwn(SEASON_DURATION,requested));clearOverride();if(!panel.hidden)close();clearTimeout(reactionTimer);reaction='';resetGaze();clearTimeout(roamTimer);roamTimer=0;
        const started=action==='life'?decideLife(true):beginLifeAction(requested,true);
        tell(started?(action==='eat'&&foodSample?'試食用の魚で食事を再生（状態変更なし）':'生活行動を開始'):'生活行動不可：素材・睡眠・表示状態・フォーカスを確認');
      }else if(action==='walk'){
        stopWalk();clearOverride();paint();if(!panel.hidden)close();
        clearTimeout(roamTimer);roamTimer=0;
        if(sleeping){tell('睡眠中です。時間帯を昼に変更してください。');snapshot();return;}
        if(!assetReady||width()<768||document.hidden||hovered||dragging||keyboardFocused()){tell('散歩不可：素材、画面幅768px以上、表示状態、案内へのフォーカスを確認してください。');snapshot();return;}
        manualWalk=true;const started=startWalk();tell(started?'手動散歩を開始（往路・見回し・帰路のみOS軽減と散歩停止設定を無視）':'散歩不可：'+roamReason+'。別のスクロール位置で試してください。');
      }else if(action==='scan'){
        stopWalk();clearOverride();if(!panel.hidden)close();clearTimeout(reactionTimer);reaction='';resetGaze();manualScan=true;
        if(!gazeEligible()){manualScan=false;tell('見回し不可：睡眠・表示状態・視線素材・案内へのフォーカスを確認してください。');snapshot();return;}
        scanStart=performance.now();scanFirst='left';tickGaze();tell('左→中央→右→中央の見回しを開始');
      }else if(action==='stop'){resetGaze();stopWalk(true);clearTimeout(roamTimer);roamTimer=0;scheduleRoam();tell('定位置へ戻しました');}
      else if(action==='reset'){resetGaze();clearOverride();timeOverride=seasonOverride='auto';speed=1;field('time').value=field('season').value='auto';field('speed').value='1';awakeUntil=0;stopWalk(true);life=lifeInitial();food=foodInitial();lastSeasonStart=-Infinity;lastLife='';lifeReason='待機';lifeLast=performance.now();clearTimeout(roamTimer);roamTimer=0;if(!panel.hidden)close();clearTimeout(reactionTimer);reaction='';refreshMood();scheduleBlink();tell('通常の状態に戻しました');}
      else if(['latest','random','season','chat','open'].includes(action)){clearOverride();open();if(action==='season'){say(seasonMessage(currentMonth()));react('talk');}else if(action==='chat'){guide.querySelector('[data-action="season"]').click();}else if(action!=='open'){guide.querySelector(`[data-action="${action}"]`).click();}tell('案内を実行');}
      snapshot();
    });
    // HOME listens for document-level navigation keys; keep debug controls independent.
    debug.addEventListener('keydown',e=>{if([' ','Enter','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','PageUp','PageDown','Home','End'].includes(e.key))e.stopPropagation();});
    debug.querySelector('summary').addEventListener('click',()=>{snapshot();});
    setInterval(()=>{if(debug.open)snapshot();},250);snapshot();debug.dataset.ready='true';
  }
}
if(typeof document!=='undefined')init();
