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
const secretRoutes=['/about','/works','/character'];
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
export function roamAllowed({sleeping,open,hidden,reduced,paused,focused,hovered,width}) {return !sleeping&&!open&&!hidden&&!reduced&&!paused&&!focused&&!hovered&&roamLimit(width)>0;}
function init() {
  const guide=document.querySelector('.midopen-guide'); if(!guide)return;
  const panel=guide.querySelector('#midopen-panel'), toggle=guide.querySelector('.midopen-toggle');
  const message=guide.querySelector('[data-message]'), link=guide.querySelector('[data-game-link]'), progress=guide.querySelector('[data-progress]');
  let games=[]; try { games=JSON.parse(guide.dataset.games); } catch {}
  let found=[]; try { const value=JSON.parse(localStorage.getItem('midopen-secrets-v1')||'[]'); if(Array.isArray(value))found=findSecret(value,''); } catch {}
  let previous=''; let awakeUntil=0;
  const mood=guide.querySelector('[data-mood]');
  const sprite=toggle.querySelector('[data-sprite]');
  const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
  let reaction='', reactionTimer, blinkTimer, blinking=false, blinkEnd;
  let sleeping=false;
  const walkCanvas=toggle.querySelector('[data-walk-canvas]'), walkContext=walkCanvas.getContext('2d');
  const roamControl=guide.querySelector('[data-roam]');
  let paused=false;try{paused=localStorage.getItem('midopen-roam-paused')==='1';}catch{}
  let offset=0, walkId=0, roamTimer=0, walking=false, hovered=false, assetReady=false;
  const sheets={};
  const width=()=>document.documentElement.clientWidth;
  const allowed=()=>assetReady&&roamAllowed({sleeping,open:!panel.hidden,hidden:document.hidden,reduced:motion.matches,paused,focused:guide.contains(document.activeElement),hovered,width:width()});
  function setOffset(v){offset=v;toggle.style.setProperty('--midopen-offset',String(v)+'px');}
  function syncRoamControl(){roamControl.textContent=paused?'散歩を再開':'散歩を停止';roamControl.setAttribute('aria-pressed',String(paused));}
  function stopWalk(home=false){cancelAnimationFrame(walkId);walking=false;guide.dataset.walking='false';walkCanvas.hidden=true;sprite.hidden=false;if(home)setOffset(0);paint();}
  function scheduleRoam(){clearTimeout(roamTimer);roamTimer=0;if(!allowed())return;roamTimer=setTimeout(()=>{roamTimer=0;startWalk();},14000+Math.random()*10000);}
  // Avoid moving over interactive elements; this is a conservative sampled guard, not a full collision engine.
  function blocked(next){const r=toggle.getBoundingClientRect(),dx=offset-next;const selectors='a,button,input,select,textarea,summary,[role="button"],[contenteditable="true"],iframe,canvas';for(const x of [r.left+5,r.left+r.width/2,r.right-5])for(const y of [r.top+5,r.top+r.height/2,r.bottom-5]){const el=document.elementsFromPoint(x+dx,y).find(e=>!guide.contains(e));if(el?.closest(selectors))return true;}return false;}
  function startWalk(){if(!allowed()||walking)return;const limit=roamLimit(width());const target=offset>limit/2?0:limit;if(Math.abs(target-offset)<1||blocked(offset)){scheduleRoam();return;}const from=offset, direction=target>from?'left':'right';let start=null;walking=true;guide.dataset.walking='true';sprite.hidden=true;walkCanvas.hidden=false;
    function frame(now){if(!allowed()){stopWalk();scheduleRoam();return;}if(start===null)start=now;const elapsed=now-start,next=roamStep(from,target,elapsed);if(blocked(next)){stopWalk();scheduleRoam();return;}setOffset(next);const f=roamFrame(elapsed);walkContext.clearRect(0,0,256,256);walkContext.drawImage(sheets[direction],(f%4)*256,Math.floor(f/4)*256,256,256,0,0,256,256);if(next===target){stopWalk();scheduleRoam();return;}walkId=requestAnimationFrame(frame);}
    walkId=requestAnimationFrame(frame);
  }
  if(walkContext){Promise.all(['left','right'].map(direction=>new Promise((resolve,reject)=>{const im=new Image();im.onload=()=>{sheets[direction]=im;resolve();};im.onerror=reject;im.src='/images/midopen/roam_'+direction+'.webp';}))).then(()=>{assetReady=true;scheduleRoam();}).catch(()=>{assetReady=false;});}
  syncRoamControl();roamControl.addEventListener('click',()=>{paused=!paused;try{localStorage.setItem('midopen-roam-paused',paused?'1':'0');}catch{}syncRoamControl();stopWalk(paused);scheduleRoam();});
  toggle.addEventListener('pointerenter',()=>{hovered=true;stopWalk();clearTimeout(roamTimer);roamTimer=0;});toggle.addEventListener('pointerleave',()=>{hovered=false;scheduleRoam();});
  guide.addEventListener('focusin',()=>{stopWalk();clearTimeout(roamTimer);roamTimer=0;});guide.addEventListener('focusout',()=>setTimeout(scheduleRoam,0));
  function syncRoam(){if(!allowed()){stopWalk(motion.matches||width()<768||sleeping||paused);clearTimeout(roamTimer);roamTimer=0;}else if(!walking&&!roamTimer)scheduleRoam();}
  window.addEventListener('resize',()=>{stopWalk(true);scheduleRoam();});motion.addEventListener('change',()=>{stopWalk(true);scheduleRoam();});document.addEventListener('visibilitychange',()=>{stopWalk();scheduleRoam();});

  function paint(){const url=spritePath(spriteName(sleeping,reaction,blinking));if(sprite.getAttribute('src')!==url)sprite.setAttribute('src',url);}
  // Warm the small reaction assets; walking and gaze frames are reserved for later.
  for(const name of ['blink','talk','surprise','guide']) { const img=new Image(); img.src=spritePath(name); }
  sprite.addEventListener('error',()=>{if(sprite.getAttribute('src')!=='/midopen-front.png')sprite.setAttribute('src','/midopen-front.png');});
  function react(name){clearTimeout(reactionTimer);reaction=name;blinking=false;paint();reactionTimer=setTimeout(()=>{reaction='';paint();},1400);}
  function scheduleBlink(){clearTimeout(blinkTimer);clearTimeout(blinkEnd);blinking=false;paint();if(document.hidden||motion.matches)return;blinkTimer=setTimeout(()=>{if(!sleeping&&!reaction&&!document.hidden){blinking=true;paint();blinkEnd=setTimeout(()=>{blinking=false;paint();},150);}scheduleNext();},3500+Math.random()*3000);}
  function scheduleNext(){blinkTimer=setTimeout(()=>scheduleBlink(),200);}
  motion.addEventListener('change',scheduleBlink);
  document.addEventListener('visibilitychange',scheduleBlink);

  function refreshMood(){const state=dailyState(new Date().getHours());sleeping=state==='sleep' && Date.now()>=awakeUntil && panel.hidden;guide.dataset.state=sleeping?'sleep':state==='sleep'?'relax':state;mood.textContent=sleeping?'Zzz':'';toggle.setAttribute('aria-label',sleeping?'眠っているみどぺんに話しかける':'みどぺんに話しかける');paint();syncRoam();}
  refreshMood();
  scheduleBlink();
  setInterval(refreshMood,15000);
  document.addEventListener('visibilitychange',refreshMood);
  const chats=['こんにちは！今日は何して遊ぶ？','釣りに行くのも、ゲームをするのも楽しいね。','ほかのゲームも見ていってね。'];
  let chatIndex=0;
  function say(text, game) { message.textContent=text; link.hidden=!game; if(game){link.href=game.url;previous=game.url;} else link.removeAttribute('href'); }
  function update(){progress.textContent=`隠しみどぺん：${found.length} / 3`;}
  function open(){stopWalk(true);clearTimeout(roamTimer);roamTimer=0;const state=dailyState(new Date().getHours());const wasSleeping=state==='sleep' && Date.now()>=awakeUntil;awakeUntil=Date.now()+60000;panel.hidden=false;toggle.setAttribute('aria-expanded','true');say(wasSleeping?dailyMessage('sleep'):state==='sleep'?'まだ起きているよ。何して遊ぶ？':dailyMessage(state));refreshMood();react(wasSleeping?'surprise':'talk');update();}
  function close(){clearTimeout(reactionTimer);reaction='';panel.hidden=true;toggle.setAttribute('aria-expanded','false');refreshMood();scheduleRoam();}
  toggle.addEventListener('click',()=>{if(panel.hidden)open();else close();});
  guide.querySelector('[data-close]').addEventListener('click',()=>{close();toggle.focus();});
  guide.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){e.stopPropagation();close();toggle.focus();}});
  guide.querySelector('[data-action="latest"]').addEventListener('click',()=>{const game=latestGame(games);say(game?`新作は「${game.title}」だよ！`:'新作は準備中だよ。',game);react(game?'guide':'talk');});
  guide.querySelector('[data-action="random"]').addEventListener('click',()=>{const game=randomGame(games,previous);say(game?`今日は「${game.title}」で遊んでみない？`:'ゲームは準備中だよ。',game);react(game?'guide':'talk');});
  guide.querySelector('[data-action="season"]').addEventListener('click',()=>{say(chatIndex%2===0?chats[Math.floor(chatIndex/2)%chats.length]:seasonMessage(new Date().getMonth()+1));chatIndex++;react('talk');});
  document.querySelectorAll('[data-midopen-secret]').forEach(btn=>btn.addEventListener('click',()=>{const old=found.length;found=findSecret(found,btn.dataset.midopenSecret);try{localStorage.setItem('midopen-secrets-v1',JSON.stringify(found));}catch{}open();say(found.length===old?'ここはもう見つけているね！':found.length===3?'全部見つけたね！ありがとう！':'見つかっちゃった！ほかにも隠れているよ。');react('surprise');update();}));
  update();
}
if(typeof document!=='undefined')init();
