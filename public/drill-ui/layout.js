(() => {
'use strict';
const {kind:k,brand,icon}=document.currentScript.dataset;
const one=s=>document.querySelector(s), id=s=>document.getElementById(s);
const el=(tag,c='',text='')=>{const n=document.createElement(tag);n.className=c;n.textContent=text;return n};
const btn=(label,fn,c='')=>{const b=el('button',c,label);b.type='button';b.onclick=fn;return b};
const header=one('header'),main=one('main'),stage=id('dp-stage');
document.body.classList.add('drills');
document.body.style.setProperty('--brand',brand);
document.body.style.setProperty('--action',({s:'#993e35',i:'#167489',m:'#915776',j:'#2a7956',t:'#a45319'})[k]);
const title=one('header .appname,header h1'),back=one('a[href="/works/#learning"]');
title.classList.add('appname');
if(k==='m')title.textContent='ケアマネ 過去問ドリル';
const picture=el('img','pair');picture.src=icon;picture.alt='';picture.width=54;picture.height=28;
back.removeAttribute('style');back.className='back';back.textContent='← 学習一覧';
const oldInfo=one('header small,header .muted'),countdown=id('hd-countdown');
if(k==='s')main.before(header);
header.replaceChildren(picture,title);
if(countdown)header.append(countdown);
if(k==='t'){
 const grade=id('grade-select'),box=grade.parentElement;
 grade.setAttribute('aria-label','難易度・級別の学習記録');header.append(grade);
 const note=one('#view-settings .card');note.append(box);
 box.querySelector('label').remove();
 box.prepend(el('strong','','統計ドリル v0.6.16 試作版｜難易度は画面上部で切り替えます'));
}
header.append(back);
stage.className='mastery card';stage.removeAttribute('style');
let home=id('view-home')||id('home'),bar=one('nav'),extra=null;
function buttonRow(parent){
 parent.classList.add('bigbtns');
 parent.children[0].classList.add('bigbtn','rand');
 parent.children[1].classList.add('bigbtn','cont');
}
function statsCard(){
 const box=el('div','card'),r=el('div','statrow');box.append(r);
 for(const name of ['今日の解答','総解答数','弱点攻略の残り']){
  const entry=el('div');entry.append(el('div','muted',name),el('div','big','0'));r.append(entry)
 }
 return box
}
if(k==='j'||k==='m'||k==='t'){
 const stats=home.querySelector('.statrow').parentElement,quick=home.querySelector('.bigbtns'),tabs=home.querySelector('.modetabs');
 home.prepend(stats,stage,quick,tabs);
 if(k==='j'){
  const training=id('wb-open');
  home.append(training.parentElement);
  extra=btn('記述式',()=>training.click());extra.dataset.view='written';
 }
 if(k==='m'){
  const note=one('.development-warning');tabs.after(note);
  extra=btn('過去問',()=>{bar.querySelector('[data-view="home"]').click();tabs.querySelector('[data-hmode="past"]').click();id('panel-past').scrollIntoView({block:'center'})});
 }
 if(k==='t')home.append(id('open-lessons').parentElement);
}
if(k==='s'){
 const quick=one('.quick'),tabs=id('homeModes'),meta=one('#home>.source-note'),detail=one('#home>details');
 const stats=id('homeStats'),options=id('mode').closest('.panel');
 stats.classList.add('statrow','card');buttonRow(quick);tabs.className='seg modetabs';
 home.prepend(stats,stage,quick,tabs);
 detail.append(oldInfo);meta.classList.add('u-meta');options.after(meta,detail);
 const topicRow=el('div','u-chips'),modesRow=el('div','u-seg'),fields=one('#home .filters');
 const advanced=el('details','u-meta');options.append(advanced);advanced.append(el('summary','','詳しい条件・出題順'),fields);
 const filters=el('div','u-selection');
 const pick=(value,control)=>{control.value=value;control.dispatchEvent(new Event('change',{bubbles:true}))};
 for(const o of id('subject').options){
  const b=btn(o.textContent,()=>pick(o.value,id('subject')));b.dataset.val=o.value;topicRow.append(b)
 }
 for(const [v,label] of [['all','標準'],['weak','弱点のみ'],['new','未学習のみ'],['wrong','間違えた']]){
  const b=btn(label,()=>pick(v,id('scope')));b.dataset.val=v;modesRow.append(b)
 }
 const mark=()=>{
  for(const [row,sel] of [[topicRow,'subject'],[modesRow,'scope']]){
   for(const b of row.children)b.classList.toggle('active',b.dataset.val===id(sel).value)
  }
 };
 const year=id('year').parentElement;
 year.classList.add('u-label');
 filters.append(el('div','u-label','科目'),topicRow,year,el('div','u-label','出題モード'),modesRow);
 options.querySelector('h2').replaceWith(filters,advanced);
 const submitRow=id('start').parentElement,match=el('div','u-label','対象：');
 match.append(id('pool'));submitRow.prepend(match);
 filters.after(match);
 fields.addEventListener('change',mark);
 const direct=one('#home .direct'),weak=el('div','card'),startWeak=id('weakStart').onclick;
 const weakGo=btn('弱点攻略を始める',startWeak,'u-start');weakGo.id='weak-go';
 weak.append(el('strong','','弱点攻略'),el('p','muted','要復習・不安ありの問題と、弱点に登録した問題に取り組みます。'),weakGo);
 options.after(weak);
 const setMode=(mode)=>{
  mark();
  direct.hidden=mode==='weak';
  weak.hidden=mode!=='weak';options.hidden=mode==='past'||mode==='weak';
  for(const b of tabs.children)b.classList.toggle('active',(b.dataset.mode||b.id)===mode||(mode==='weak'&&b.id==='weakStart'));
 };
 for(const b of tabs.querySelectorAll('[data-mode]')){
  b.onclick=()=>{id('scope').value='all';id('mode').value=b.dataset.mode;setMode(b.dataset.mode);refreshAll()};
 }
 id('past').onclick=()=>{setMode('past');options.after(direct)};
 id('weakStart').onclick=()=>setMode('weak');
 id('mode').addEventListener('change',()=>setMode(id('mode').value));
 bar.querySelector('[data-view="home"]').addEventListener('click',()=>setMode(id('mode').value));
 id('quit').addEventListener('click',()=>setMode(id('mode').value));
 setMode(id('mode').value);
 // In one-answer modes the choice itself confirms the answer.
 id('quiz').addEventListener('click',e=>{
  const a=e.target.closest('button.choice');
  if(a&&!done&&['tf','exam','blank'].includes(sessionMode))id('submit').click()
 });
 const updateQuiz=()=>{
  const submit=id('submit');if(!submit)return;
  for(const b of document.querySelectorAll('#quiz .ox .choice')){
   if(!b.hasAttribute('aria-label')){b.setAttribute('aria-label',b.textContent);b.textContent=b.dataset.key==='TRUE'?'○':'×'}
  }
  const row=submit.parentElement,next=row.lastElementChild;
  if(!next||next===submit)return;
  if(['tf','exam','blank'].includes(sessionMode))submit.hidden=true;
  const result=one('#quiz .result');
  if(result&&result.nextElementSibling!==row){result.after(row);next.classList.add('u-start')}
  next.hidden=!done;
 };
 new MutationObserver(updateQuiz).observe(id('quiz'),{childList:true,subtree:true});
}
if(k==='i')security();
function security(){
 const exercise=id('exercise'),filters=id('session').closest('section'),warning=one('section.warn');
 const glossaryBox=id('glossary').closest('section'),historyBox=id('history').closest('section');
 const labels=filters.querySelector('.row'),num=id('number').parentElement;
 const files=id('sec-files'),stats=statsCard();
 const wrap=(name,...children)=>{const v=el('div','sec-panel');v.id='sec-'+name;v.append(...children);main.append(v);return v};
 const row=el('div'),tabs=el('div','modetabs'),form=el('div','card sec-form'),titleRow=el('div','session');
 const settings=el('div','card'),analytics=el('div','card'),list=el('div');list.id='sec-log';
 const previous=id('prev'),next=id('next'),random=id('random'),all=id('allrandom'),number=id('number'),count=id('stats');
 const keyResume='security-drill-ui-resume-1';
 const queueKey='security-drill-ui-queue-1';
 let lastPool;
 let last='',kind='all',active='home';
 try{last=localStorage.getItem(keyResume)||''}catch{}
 const more=el('div','row'),resume=btn('前回の続き',()=>restore(last,true));resume.id='resume';
 const available=()=>Q.some(q=>q.id===last);
 const randomFn=random.onclick;
 random.textContent='ランダム出題';random.onclick=()=>{if(pool.length){randomFn();start()}};
 row.append(random,resume);buttonRow(row);
 labels.className='u-options';
 const modes=el('div','u-seg');
 for(const [v,n] of [['all','標準'],['miss','弱点のみ'],['new','未学習のみ'],['explained','解説あり']]){
  const b=btn(n,()=>{id('mode').value=v;id('mode').dispatchEvent(new Event('change'))});b.dataset.val=v;modes.append(b)
 }
 id('mode').parentElement.hidden=true;
 const startButton=btn('この条件で出題する',()=>start(),'u-start');startButton.id='sec-begin';
 more.append(all);
 all.addEventListener('click',()=>{setTab('all');start()});
 form.append(labels,el('div','u-label','出題モード'),modes,num,count,startButton,more);
 home=wrap('home',stats,stage,row,tabs,form,warning);filters.remove();
 const counter=el('span'),quit=btn('← 中断する',()=>open('home'));quit.id='sec-quit';
 titleRow.append(quit,counter);
 const nav=el('div','row');nav.append(previous,next);exercise.append(nav);
 const topic=el('div','card');topic.append(el('strong','','試験区分'),oldInfo);
 settings.append(el('h2','','学習記録のバックアップ'),files,el('p','muted','同じブラウザに保存します。復元先は記録が空の環境に限ります。'));
 analytics.append(el('h2','','解答履歴'),list);
 const panes={home,question:wrap('question',titleRow,exercise),special:wrap('special',glossaryBox),stats:wrap('stats',historyBox),history:wrap('history',analytics),settings:wrap('settings',settings,topic)};
 historyBox.querySelector('h2').textContent='期間別の解答数';
 const logLabel=el('div','card');historyBox.after(logLabel);
 function sync(){
  for(const b of modes.children)b.classList.toggle('active',b.dataset.val===id('mode').value);
  const attempts=Object.values(log).flatMap(x=>x.attempts||[]),today=new Date().toDateString();
  const weak=Q.filter(q=>log[q.id]?.flag||[1,2].includes(dpI(q))).length;
  const totals=[attempts.filter(a=>new Date(a.time).toDateString()===today).length,attempts.length,weak];
  stats.querySelectorAll('.big').forEach((v,i)=>v.textContent=totals[i]);
  resume.disabled=!available();startButton.disabled=!current;random.disabled=!pool.length;
  const detail=id('dp-log');if(detail&&detail.parentElement!==logLabel){logLabel.replaceChildren(detail)}
  if(!detail)logLabel.replaceChildren(el('span','muted','解答後に学習段階を確認できます。'));
 }
 function open(page){
  active=page;
  for(const [name,v] of Object.entries(panes))v.hidden=name!==page;
  for(const b of bar.children)b.classList.toggle('active',b.dataset.view===(page==='question'?'home':page));
  if(page==='home'){sync();setTab(kind)}
  if(page==='history'){
   const a=Q.flatMap(q=>(log[q.id]?.attempts||[]).map(r=>({q,r}))).sort((a,b)=>b.r.time-a.r.time);
   list.replaceChildren();
   if(!a.length)list.textContent='まだ解答記録がありません。';
   let index=0;const more=btn('次の50件',()=>{
    more.remove();
    for(const {q,r} of a.slice(index,index+50)){
     const b=btn(label(q.session)+' '+names[q.section]+' 問'+q.number,()=>restore(q.id));
     b.append(el('div','muted',new Date(r.time).toLocaleString('ja-JP')+'　'+(q.choice&&q.answer?(q.answer===r.value?'候補と一致':'候補と不一致'):'自己採点')));
     list.append(b)
    }
    index+=50;if(index<a.length)list.append(more)
   });more.click()
  }
  window.scrollTo(0,0)
 }
 function start(){
  if(!current)return;
  last=current.id;
  try{
   if(pool!==lastPool){
    localStorage.setItem(queueKey,JSON.stringify({ids:pool.map(q=>q.id),filters:['session','section','mode','topic'].map(n=>id(n).value),kind}));
    lastPool=pool
   }
   localStorage.setItem(keyResume,last)
  }catch{}
  open('question');
  counter.textContent=(pool.indexOf(current)+1)+' / '+pool.length;
  previous.disabled=pool.indexOf(current)===0;
  next.textContent=pool.indexOf(current)+1===pool.length?'ホームへ戻る':'次へ';
  next.disabled=false;id('submit').disabled=false;id('submit').hidden=!!current.choice;
  id('submit').textContent='解答を保存';
 }
 function reset(){for(const v of ['session','topic','mode'])id(v).value='all';section();id('section').value='all'}
 function restore(qid,resuming=false){
  reset();setTab('all');
  if(resuming){
   try{
    const saved=JSON.parse(localStorage.getItem(queueKey)),allQuestions=new Map(Q.map(q=>[q.id,q]));
    const subset=saved.ids.map(qid=>allQuestions.get(qid)).filter(Boolean);
    if(subset.some(q=>q.id===qid)){
     id('session').value=saved.filters[0];section();
     ['section','mode','topic'].forEach((n,i)=>id(n).value=saved.filters[i+1]);
     setTab(saved.kind);pool=subset;
     options(number,pool.map(q=>[q.id,label(q.session)+' '+names[q.section]+' 問 '+q.number]));
     number.value=qid;show();start();return
    }
   }catch{}
  }
  filter(qid);if(current?.id===qid)start()
 }
 const setTab=code=>{
  kind=code;
  for(const b of tabs.children)b.classList.toggle('active',b.dataset.mode===code);
 };
 for(const [code,name] of [['am1','午前Ⅰ'],['am2','午前Ⅱ'],['all','過去問'],['weak','弱点攻略']]){
  const b=btn(name,()=>{reset();if(code==='weak')id('mode').value='miss';else id('section').value=code;filter();setTab(code);sync()});b.dataset.mode=code;tabs.append(b)
 }
 for(const n of ['section','topic','session','mode','number'])id(n).addEventListener('change',()=>{setTab(id('mode').value==='miss'?'weak':(['am1','am2'].includes(id('section').value)?id('section').value:'all'));sync()});
 previous.onclick=()=>{move(-1);start()};
 next.onclick=()=>{if(pool.indexOf(current)+1<pool.length){move(1);start()}else open('home')};
 const save=id('submit');save.addEventListener('click',()=>{if((current.choice?selected:id('written').value.trim())){save.disabled=true;sync()}});
 id('written').addEventListener('input',()=>{save.disabled=false});
 id('choices').addEventListener('click',e=>{if(e.target.tagName==='BUTTON'&&!save.disabled){save.click();for(const b of id('choices').children)b.disabled=true}});
 window.openSecurityQuestion=()=>{setTab('all');start()};
 bar=el('nav');bar.id='tabbar';
 for(const [v,t]of Object.entries({home:'問題',special:'用語集',stats:'分析',history:'履歴',settings:'設定'})){
  const b=btn(t,()=>open(v));b.dataset.view=v;bar.append(b)
 }
 document.body.append(bar);
 open('home')
}
const paths=['M4 16 16 4l4 4L8 20H4zm10-10 4 4','M8 5h12M8 12h12M8 19h12M3 5h.5M3 12h.5M3 19h.5','M3 3v18h18M8 16v-5m5 5V5m5 11V8','M3 11a9 9 0 1 1 2 7M3 5v6h6M12 7v5l3 2','M10 3h4l1 3 3 1 3-1 2 4-3 2v2l2 2-2 4-3-1-2 1-1 3h-4l-1-3-3-1-2 1-2-4 2-2v-3L2 9l2-4 3 1 2-1z M15.5 12.5a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0'];
const tab=v=>bar.querySelector('[data-view="'+v+'"]');
bar.classList.add('u-tabs');
const controls=[tab('home'),extra||tab('special'),tab('stats')||tab('analysis'),tab('history'),tab('settings')];
for(const [i,b] of controls.entries()){
 const label=['問題',b.lastChild.textContent.trim(),'分析','履歴','設定'][i];
 b.innerHTML='<svg viewBox="0 0 25 25" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[i]+'"/></svg>';
 b.append(label);bar.append(b)
}
})();
