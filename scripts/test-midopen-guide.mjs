import assert from 'node:assert/strict';
import {seasonMessage, latestGame, randomGame, findSecret, dailyState, dailyMessage, spriteName, spritePath, roamLimit, roamFrame, roamStep, roamAllowed} from '../public/midopen-guide.mjs';
const games=[{url:'/a',publishedAt:'2026-11-01'},{url:'/b',publishedAt:'2026-12-01'}];
assert.equal(latestGame(games),games[1]);
assert.equal(latestGame([]),undefined);
assert.equal(randomGame(games,'/a',()=>0),games[1]);
assert.equal(randomGame([games[0]],'/a',()=>0),games[0]);
assert.equal(randomGame([],null,()=>0),undefined);
assert.equal(new Set([1,4,7,10].map(seasonMessage)).size,4);
assert.deepEqual(findSecret(['/','/','bad'],'/works'),['/','/works']);
assert.deepEqual(findSecret(['/','/works'],'/guidelines'),['/','/works','/guidelines']);
for(const [hour,expected] of [[0,'sleep'],[5,'sleep'],[6,'morning'],[9,'morning'],[10,'active'],[16,'active'],[17,'relax'],[21,'relax'],[22,'sleep'],[23,'sleep']]) assert.equal(dailyState(hour),expected);
assert.equal(new Set(['morning','active','relax','sleep'].map(dailyMessage)).size,4);
assert.equal(spriteName(true,'guide',true),'blink');
assert.equal(spriteName(false,'guide',true),'guide');
assert.equal(spriteName(false,'talk',false),'talk');
assert.equal(spriteName(false,'surprise',false),'surprise');
assert.equal(spriteName(false,'',true),'blink');
assert.equal(spriteName(false,'',false),'neutral');
assert.equal(spriteName(false,'bad',false),'neutral');
assert.equal(spritePath('neutral'),'/images/midopen/neutral.webp');
assert.equal(roamLimit(767),0);
assert.equal(roamLimit(768),138);
assert.equal(roamLimit(1920),180);
assert.equal(roamFrame(0),0);
assert.equal(roamFrame(999),11);
assert.equal(roamFrame(1000),0);
assert.equal(roamStep(0,180,1000),35);
assert.equal(roamStep(180,0,1000),145);
assert.equal(roamStep(0,180,100000),180);
assert.equal(roamStep(180,0,100000),0);
const state={sleeping:false,open:false,hidden:false,reduced:false,paused:false,focused:false,hovered:false,width:1280};
assert.equal(roamAllowed(state),true);
for(const k of ['sleeping','open','hidden','reduced','paused','focused','hovered'])assert.equal(roamAllowed({...state,[k]:true}),false);
assert.equal(roamAllowed({...state,width:375}),false);
console.log('PASS: midopen guide logic (46 checks)');
const {debugHour,debugMonth,debugSpeed}=await import('../public/midopen-guide.mjs');
for(const [m,h] of [['auto',15],['morning',8],['active',13],['relax',19],['sleep',23],['bad',15]])assert.equal(debugHour(m,15),h);
for(const [m,n] of [['auto',12],['spring',4],['summer',7],['autumn',10],['winter',1],['bad',12]])assert.equal(debugMonth(m,12),n);
for(const [v,n] of [['0.5',.5],['1',1],['2',2],['4',4],['bad',1],['-1',1],['100',1]])assert.equal(debugSpeed(v),n);
console.log('PASS: midopen debug override logic (19 checks)');

const {gazeSprite,gazeDirection,gazeAllowed,scanDirection,gazePose}=await import('../public/midopen-guide.mjs');
let gazeChecks=0;const eq=(a,b)=>{assert.equal(a,b);gazeChecks++;};
for(const [d,n] of [['left','look_right'],['right','look_left'],['center','neutral'],['bad','neutral']])eq(gazeSprite(d),n);
for(const [x,y,p,d] of [[-80,0,'center','left'],[80,0,'center','right'],[0,-80,'center','center'],[24,0,'center','center'],[-20,0,'left','left'],[20,0,'right','right'],[14,0,'right','center'],[421,0,'center','center'],[300,300,'center','center'],[NaN,0,'center','center'],[0,Infinity,'center','center']])eq(gazeDirection(x,y,p),d);
const g={sleeping:false,open:false,walking:false,hidden:false,reduced:false,focused:false,override:false,ready:true};
eq(gazeAllowed(g),true);for(const k of ['sleeping','open','walking','hidden','reduced','focused','override'])eq(gazeAllowed({...g,[k]:true}),false);eq(gazeAllowed({...g,ready:false}),false);
for(const [ms,d] of [[-1,'center'],[0,'left'],[749,'left'],[750,'center'],[999,'center'],[1000,'right'],[1849,'right'],[1850,'center'],[2400,'center']])eq(scanDirection(ms),d);eq(scanDirection(0,'right'),'right');eq(scanDirection(1200,'right'),'left');
const pose={sleeping:false,reaction:'',blinking:false,override:'',gaze:'left',allowed:true};eq(gazePose(pose),'look_right');eq(gazePose({...pose,allowed:false}),'neutral');eq(gazePose({...pose,sleeping:true}),'blink');eq(gazePose({...pose,reaction:'talk'}),'talk');eq(gazePose({...pose,blinking:true}),'blink');eq(gazePose({...pose,override:'guide'}),'guide');eq(gazePose({...pose,gaze:'center'}),'neutral');
console.log(`PASS: midopen gaze and scan logic (${gazeChecks} checks)`);

const {roamRoute,roamPathClear,ROAM_MIN_DISTANCE}=await import('../public/midopen-guide.mjs');
let walkChecks=0;const weq=(a,b)=>{assert.equal(a,b);walkChecks++;};
weq(ROAM_MIN_DISTANCE,105);
weq(roamRoute(0,180,()=>false),180);
weq(roamRoute(180,180,()=>false),0);
weq(roamRoute(0,138,()=>false),138);
weq(roamRoute(0,180,p=>p>=5),null); // one-step trap
weq(roamRoute(0,180,p=>p>=90),null);
weq(roamRoute(0,180,p=>p>=130),128);
weq(roamRoute(0,180,p=>p===0),null);
weq(roamRoute(0,0,()=>false),null);
weq(roamRoute(-1,180,()=>false),null);
weq(roamRoute(30,180,p=>p>=60),0);
weq(roamRoute(90,180,()=>false),0);
weq(roamRoute(90,180,p=>p<60||p>=120),null);
weq(roamRoute(170,180,p=>p<40),42);
weq(roamRoute(0,105,()=>false),105);
weq(roamRoute(0,104,()=>false),null);
weq(roamPathClear(0,180,p=>p>=70&&p<=85),false);
weq(roamPathClear(180,0,p=>p>=70&&p<=85),false);
weq(roamPathClear(0,180,()=>false),true);
weq(roamPathClear(10,10,p=>p===10),false);
weq(roamPathClear(10,10,()=>false),true);
for(const limit of [138,144,180]){const target=roamRoute(0,limit,()=>false);weq(roamStep(0,target,2999)<target,true);weq(roamStep(0,target,6000),target);}
console.log(`PASS: continuous walk and safe route (${walkChecks} checks)`);

const {ROAM_LOOK_MS,roamAfterArrival,roamPauseDirection,roamReturnTarget}=await import('../public/midopen-guide.mjs');
let sequenceChecks=0;const seq=(a,b)=>{assert.equal(a,b);sequenceChecks++;};
seq(ROAM_LOOK_MS,3200);
for(const [from,to,expected] of [[0,180,'look'],[0,105,'look'],[0,104,'wait'],[180,0,'wait'],[180,50,'wait'],[15,125,'look'],[0,0,'wait']])seq(roamAfterArrival(from,to),expected);
for(const [ms,expected] of [[0,'center'],[399,'center'],[400,'left'],[1149,'left'],[1150,'center'],[1400,'right'],[2249,'right'],[2250,'center'],[3199,'center']])seq(roamPauseDirection(ms),expected);
seq(roamPauseDirection(400,'right'),'right');
seq(roamReturnTarget(180,180,()=>false),0);seq(roamReturnTarget(30,180,()=>false),0);
seq(roamReturnTarget(0,180,()=>false),null);seq(roamReturnTarget(181,180,()=>false),null);
seq(roamReturnTarget(180,180,p=>p>=70&&p<=85),null);seq(roamReturnTarget(180,180,p=>p===180),null);seq(roamReturnTarget(180,180,p=>p===0),null);
console.log(`PASS: walk-look-return sequence (${sequenceChecks} checks)`);

const {lifeInitial,lifeSleepiness,lifeAdvance,lifeChoose,LIFE_REST_MS,LIFE_LOOK_MS}=await import('../public/midopen-guide.mjs');
let lc=0;const leq=(a,b)=>{assert.deepEqual(a,b);lc++;};
leq(lifeInitial(),{fatigue:15,curiosity:45});
leq([6,13,19,23].map(lifeSleepiness),[20,10,55,95]);
leq(lifeAdvance({fatigue:40,curiosity:40},2,'rest'),{fatigue:30,curiosity:41});
leq(lifeAdvance({fatigue:40,curiosity:40},0,'walk',100),{fatigue:52,curiosity:35.5});
leq(lifeAdvance({fatigue:40,curiosity:40},10000,'hidden',100),{fatigue:40,curiosity:40});
leq(lifeAdvance({fatigue:40,curiosity:40},10000,'rest'),{fatigue:30,curiosity:41});
leq(lifeAdvance({fatigue:1,curiosity:99},2,'rest'),{fatigue:0,curiosity:100});
leq(lifeAdvance({fatigue:99,curiosity:1},0,'walk',180),{fatigue:100,curiosity:0});
leq(lifeAdvance({fatigue:30,curiosity:30},NaN,'walk',NaN),{fatigue:30,curiosity:30});
leq(lifeAdvance({fatigue:30,curiosity:30},-3,'rest'),{fatigue:30,curiosity:30});
leq(lifeAdvance({fatigue:40,curiosity:40},2,'look'),{fatigue:39.1,curiosity:24});
leq(lifeAdvance({fatigue:40,curiosity:40},2,'sleep'),{fatigue:28,curiosity:40});
const L={fatigue:15,curiosity:70,sleepiness:10,canWalk:true,canLook:true};
leq(lifeChoose(L,()=>0),'walk');leq(lifeChoose(L,()=>.999),'rest');
leq(lifeChoose({...L,canWalk:false},()=>0),'look');
leq(lifeChoose({...L,canWalk:false,canLook:false},()=>0),'rest');
leq(lifeChoose({...L,fatigue:55},()=>0),'rest');
leq(lifeChoose({...L,fatigue:55,away:true},()=>0),'rest');
leq(lifeChoose({...L,away:true},()=>.999),'walk');
leq(lifeChoose({...L,away:true,canWalk:false},()=>0),'look');
leq(lifeChoose({...L,last:'walk'},()=>.4),'look');
leq(LIFE_REST_MS,8000);leq(LIFE_LOOK_MS,2400);
let simulated=lifeInitial();for(let i=0;i<2;i++)simulated=lifeAdvance(simulated,0,'walk',180);
leq(lifeChoose({...L,...simulated},()=>0),'rest');
for(let i=0;i<4;i++)simulated=lifeAdvance(simulated,2,'rest');
leq(lifeChoose({...L,...simulated},()=>0),'walk');
for(let i=0;i<1000;i++){const x=lifeChoose({...L,canWalk:false},()=>i/1000);assert.notEqual(x,'walk');}
console.log(`PASS: midopen life state and selection (${lc} checks + 1000 blocked-walk samples)`);

const {FOOD_DURATION,foodInitial,foodAdvance,foodChoice,foodComplete,foodFrame}=await import('../public/midopen-guide.mjs');
let fc=0;const feq=(a,b)=>{assert.deepEqual(a,b);fc++;};
const foodBase={hunger:60,fish:0}, foodEnv={ready:true,home:true,fatigue:20,sleepiness:10};
feq(foodInitial(),{hunger:35,fish:0});
feq(foodChoice(foodBase,foodEnv),'fish');feq(foodChoice({...foodBase,hunger:59},foodEnv),null);
feq(foodChoice({...foodBase,fish:1},foodEnv),'eat');feq(foodChoice({hunger:45,fish:1},foodEnv),'eat');feq(foodChoice({hunger:44,fish:1},foodEnv),null);
for(const [k,v] of [['ready',false],['home',false],['fatigue',55],['sleepiness',95]])feq(foodChoice(foodBase,{...foodEnv,[k]:v}),null);
feq(foodComplete(foodBase,'fish'),{hunger:60,fish:1});feq(foodComplete({hunger:60,fish:1},'fish'),{hunger:60,fish:1});
feq(foodComplete({hunger:60,fish:1},'eat'),{hunger:12,fish:0});feq(foodComplete({hunger:20,fish:1},'eat'),{hunger:0,fish:0});
feq(foodComplete(foodBase,'eat'),foodBase);feq(foodComplete(foodBase,'eat',true),foodBase);feq(foodComplete({hunger:60,fish:1},'eat',true),{hunger:60,fish:1});
feq(foodAdvance(foodBase,2,'hidden'),foodBase);feq(foodAdvance(foodBase,2,'sleep'),foodBase);feq(foodAdvance(foodBase,2,'eat'),foodBase);feq(foodAdvance(foodBase,Infinity,'walk'),foodBase);feq(foodAdvance({hunger:99,fish:1},100,'walk'),{hunger:100,fish:1});feq(foodAdvance(foodBase,2,'walk'),{hunger:61.8,fish:0});
feq(FOOD_DURATION,{fish:9000,eat:6000});
for(const [t,f] of [[-1,0],[0,0],[999,0],[1000,1],[1500,2],[2000,3],[2500,4],[3000,1],[5199,1],[5200,5],[6699,5],[6700,6],[7999,6],[8000,7],[9000,7]])feq(foodFrame('fish',t),f);
for(const [t,f] of [[0,0],[900,1],[1500,2],[2400,3],[3000,4],[3900,5],[4600,6],[5400,7],[6000,7]])feq(foodFrame('eat',t),f);
console.log(`PASS: midopen fishing and eating (${fc} checks)`);

const {SEASON_DURATION,SEASON_COOLDOWN,seasonAction,seasonChoice,dailyFrame,DAILY_LABELS}=await import('../public/midopen-guide.mjs');
let sc=0;const seq6=(a,b)=>{assert.deepEqual(a,b);sc++;};
seq6(Array.from({length:12},(_,i)=>seasonAction(i+1)),['winter','winter','spring','spring','spring','summer','summer','summer','autumn','autumn','autumn','christmas']);
for(const m of [0,13,-1,NaN,1.5,'12',null])seq6(seasonAction(m),null);
const seasonEnv={month:12,ready:true,home:true,fatigue:20,curiosity:50,sleepiness:10,elapsed:60000};
seq6(SEASON_COOLDOWN,60000);seq6(seasonChoice(seasonEnv,()=>0),'christmas');seq6(seasonChoice(seasonEnv,()=>.27999),'christmas');seq6(seasonChoice(seasonEnv,()=>.28),null);
for(const [k,v] of [['ready',false],['home',false],['fatigue',55],['curiosity',34],['sleepiness',95],['elapsed',59999],['elapsed',NaN],['month',0]])seq6(seasonChoice({...seasonEnv,[k]:v},()=>0),null);
for(const month of [1,4,7,10,12])seq6(seasonChoice({...seasonEnv,month},()=>0),seasonAction(month));
for(const [ms,frame] of [[-1,0],[0,0],[449,0],[450,1],[999,1],[1000,2],[2000,3],[3000,4],[4000,5],[5000,2],[5999,2],[6000,6],[7299,6],[7300,7],[8000,7]])seq6(dailyFrame('rest',ms),frame);
for(const [action,duration] of Object.entries(SEASON_DURATION)){
 seq6(typeof DAILY_LABELS[action],'string');seq6(dailyFrame(action,0),0);seq6(dailyFrame(action,duration/8),1);seq6(dailyFrame(action,duration*.5),4);seq6(dailyFrame(action,duration-1),7);seq6(dailyFrame(action,duration),7);seq6(dailyFrame(action,Infinity),0);
}
seq6(dailyFrame('not-a-season',1234),0);
console.log(`PASS: rest and seasonal activity (${sc} checks)`);

import {COLLECTION_ITEMS,localDay,collectionRead,collectionMerge,collectionUnlock,seasonalDiscovery,visitRecord,visitGreeting} from '../public/midopen-guide.mjs';
let c7=0;const eq7=(actual,expected)=>{assert.deepEqual(actual,expected);c7++;};
eq7(COLLECTION_ITEMS.length,8);eq7(new Set(COLLECTION_ITEMS.map(x=>x.id)).size,8);
eq7(localDay(new Date(2026,11,4,23,59)), '2026-12-04');
eq7(collectionRead(null,['/','/','invalid']),{});
eq7(collectionRead({'secret-home':'2026-11-30','season-spring':'2026-02-30','bad':'2026-12-01'},['/','/works']),{'secret-home':'2026-11-30'});
eq7(collectionRead(['season-spring']),{});eq7(collectionRead({'season-winter':42}),{});
const start7={'secret-home':null};const one7=collectionUnlock(start7,'season-christmas','2026-12-04');
eq7(start7,{'secret-home':null});eq7(one7,{'secret-home':null,'season-christmas':'2026-12-04'});
eq7(collectionUnlock(one7,'season-christmas','2026-12-05'),one7);eq7(collectionUnlock(one7,'secret-home','2026-12-05'),one7);eq7(collectionUnlock(one7,'unknown','2026-12-04'),one7);eq7(collectionUnlock(one7,'season-spring','2026-02-30'),one7);
eq7(collectionMerge(one7,{'season-christmas':'2026-12-01','secret-works':'2026-12-02'}),{'secret-home':null,'season-christmas':'2026-12-01','secret-works':'2026-12-02'});
eq7(collectionMerge({'secret-home':'2026-12-04'},{'secret-home':null}),{'secret-home':null});
const discover7={manual:false,overridden:false,completed:true,visible:true};
for(const action of Object.keys(SEASON_DURATION))eq7(seasonalDiscovery(action,discover7),'season-'+action);
for(const action of ['rest','fish','eat','look','walk','constructor',''])eq7(seasonalDiscovery(action,discover7),null);
for(const [key,value] of [['manual',true],['overridden',true],['completed',false],['visible',false]])eq7(seasonalDiscovery('christmas',{...discover7,[key]:value}),null);
const first7=visitRecord(null,'2026-12-04');eq7(first7,{record:{days:1,last:'2026-12-04'},kind:'first',gap:0});
eq7(visitRecord(first7.record,'2026-12-04'),{record:first7.record,kind:'same',gap:0});eq7(visitRecord(first7.record,'2026-12-03'),{record:first7.record,kind:'same',gap:0});
eq7(visitRecord(first7.record,'2026-12-05'),{record:{days:2,last:'2026-12-05'},kind:'return',gap:1});eq7(visitRecord(first7.record,'2026-12-11'),{record:{days:2,last:'2026-12-11'},kind:'long',gap:7});
eq7(visitRecord({days:3,last:'2026-12-31'},'2027-01-01'),{record:{days:4,last:'2027-01-01'},kind:'return',gap:1});
eq7(visitRecord({days:-1,last:'2026-12-04'},'2026-12-04'),first7);eq7(visitRecord({days:4,last:'2026-02-30'},'2026-12-04'),first7);eq7(visitRecord(null,'invalid'),{record:null,kind:'none',gap:0});
eq7(new Set(['first','same','return','long'].map(kind=>visitGreeting({record:first7.record,kind}))).size,4);eq7(visitGreeting(null),'');
console.log(`PASS: collection and visit history (${c7} checks)`);

import {seenSeason,firstSeason,clickChoice,SEASON_FIRST_MS,SEASON_SEEN_MS} from '../public/midopen-guide.mjs';
let c8=0;const eq8=(a,b)=>{assert.deepEqual(a,b);c8++;};
eq8(COLLECTION_ITEMS.filter(x=>x.route).map(x=>x.route),['/','/works','/guidelines']);
eq8(collectionRead({'secret-about':'2026-12-01','secret-character':null,'secret-works':'2026-12-02','season-christmas':'2026-12-03'},['/about','/character']),{'secret-works':'2026-12-02','season-christmas':'2026-12-03'});
eq8(SEASON_FIRST_MS,20000);eq8(SEASON_SEEN_MS,2000);
const env8={month:12,ready:true,home:true,unseen:true,elapsed:20000};
eq8(firstSeason(env8),'christmas');for(const [k,v] of [['ready',false],['home',false],['unseen',false],['elapsed',19999],['month',0]])eq8(firstSeason({...env8,[k]:v}),null);
const click8={seasons:['christmas'],unseen:['christmas'],foodReady:true,restReady:true,last:'',fish:0};
eq8(clickChoice(click8,()=>.99),'christmas');eq8(clickChoice({...click8,last:'christmas'},()=>.99),'eat');
for(const last of ['surprise','guide','talk','fish','eat','rest','christmas'])for(let n=0;n<10;n++){assert.notEqual(clickChoice({...click8,unseen:[],last},()=>n/10),last);c8++;}
for(let n=0;n<10;n++)eq8(['surprise','guide','talk'].includes(clickChoice({...click8,seasons:[],foodReady:false,restReady:false},()=>n/10)),true);
const view8={visibleMs:2000,visible:true,manual:false,click:false,overridden:false,month:12};
eq8(seenSeason('christmas',view8),'season-christmas');eq8(seenSeason('christmas',{...view8,manual:true,click:true}),'season-christmas');
for(const [k,v] of [['visibleMs',1999],['visible',false],['manual',true],['overridden',true],['month',1]])eq8(seenSeason('christmas',{...view8,[k]:v}),null);
console.log(`PASS: discovery priority and click selection (${c8} checks)`);

import {migrateDiscovery} from '../public/midopen-guide.mjs';
let c9=0;const eq9=(a,b)=>{assert.deepEqual(a,b);c9++;};
const old9={'secret-about':'2026-12-01','secret-character':null,'secret-works':'2026-12-02','season-christmas':'2026-12-03'};
const v29={'secret-home':'2026-12-04','secret-works':'2026-12-04','secret-guidelines':'2026-12-04','season-spring':'2026-04-01'};
eq9(migrateDiscovery(null,v29,old9),{'secret-home':'2026-12-04','secret-guidelines':'2026-12-04','season-spring':'2026-04-01','season-christmas':'2026-12-03'});
eq9(migrateDiscovery(null,null,old9),{'season-christmas':'2026-12-03'});
eq9(migrateDiscovery({},v29,old9),{});eq9(migrateDiscovery({'secret-works':'2026-12-04'},v29,old9),{'secret-works':'2026-12-04'});
eq9(collectionRead(null,['/works']),{});
for(const last of ['fish','eat','rest','christmas'])for(let i=0;i<100;i++){const action=clickChoice({...click8,unseen:[],last},()=>i/100);eq9(['fish','eat','rest','christmas'].includes(action)&&action!==last,true);}
eq9(clickChoice({...click8,seasons:[],foodReady:false,restReady:true,last:'rest'},()=>0),'rest');
console.log(`PASS: isolated discovery migration and explicit action selection (${c9} checks)`);

// December overlaps winter and Christmas. Use the same plural APIs as runtime.
import {seasonActions,readySeasons,unseenSeasons} from '../public/midopen-guide.mjs';
let c10=0;const eq10=(a,b)=>{assert.deepEqual(a,b);c10++;};
eq10(Array.from({length:12},(_,i)=>seasonActions(i+1)),[['winter'],['winter'],['spring'],['spring'],['spring'],['summer'],['summer'],['summer'],['autumn'],['autumn'],['autumn'],['christmas','winter']]);
for(const m of [0,13,-1,NaN,1.5,'12',null])eq10(seasonActions(m),[]);
const dec=['christmas','winter'], both10={'season-christmas':'2026-12-04','season-winter':'2026-12-04','secret-home':'2026-12-04'};
eq10(readySeasons(12,['winter','spring']),['winter']);eq10(readySeasons(1,dec),['winter']);eq10(readySeasons(12,[]),[]);
for(const saved of [{},{'season-christmas':'2026-12-04'},{'season-winter':'2026-12-04'},both10]){
 const pending=unseenSeasons(12,dec,saved),expected=dec.filter(a=>!Object.hasOwn(saved,'season-'+a));eq10(pending,expected);
 eq10(firstSeason({...env8,ready:dec,unseen:pending}),expected[0]??null);
 if(expected.length)for(let i=0;i<100;i++){const chosen=clickChoice({...click8,seasons:dec,unseen:pending},()=>i/100);eq10(expected.includes(chosen),true);}
}
eq10(firstSeason({...env8,ready:['winter'],unseen:dec}),'winter');eq10(firstSeason({...env8,ready:['christmas'],unseen:['winter']}),null);
eq10(firstSeason({...env8,ready:dec,unseen:dec,elapsed:19999}),null);
eq10(clickChoice({...click8,seasons:dec,unseen:dec,last:'christmas'},()=>0),'winter');
eq10(clickChoice({...click8,seasons:dec,unseen:dec,last:'winter'},()=>0),'christmas');
for(const action of dec){eq10(seenSeason(action,view8),'season-'+action);eq10(seenSeason(action,{...view8,manual:true,click:true}),'season-'+action);eq10(seenSeason(action,{...view8,visibleMs:1999}),null);eq10(seenSeason(action,{...view8,overridden:true}),null);eq10(seenSeason(action,{...view8,manual:true}),null);}
eq10(seenSeason('winter',{...view8,month:1}),'season-winter');eq10(seenSeason('christmas',{...view8,month:1}),null);eq10(seenSeason('winter',{...view8,month:3}),null);
eq10(seasonChoice({...seasonEnv,ready:dec},()=>.01),'christmas');
let seq10=[.01,.99];eq10(seasonChoice({...seasonEnv,ready:dec},()=>seq10.shift()),'winter');eq10(seasonChoice({...seasonEnv,ready:['winter']},()=>0),'winter');eq10(seasonChoice({...seasonEnv,ready:dec},()=>.28),null);
let samples10=new Set();for(let i=0;i<100;i++){const action=clickChoice({...click8,seasons:dec,unseen:[]},()=>i/100);samples10.add(action);}eq10([...samples10].sort(),['christmas','eat','fish','rest','winter']);
for(const last of ['christmas','winter','rest','fish','eat'])for(let i=0;i<100;i++)eq10(clickChoice({...click8,seasons:dec,unseen:[],last},()=>i/100)!==last,true);
eq10(collectionUnlock(both10,'season-winter','2026-12-05'),both10);
console.log(`PASS: overlapping December seasons and discovery (${c10} checks)`);

import {autoMode,autoMotionAllowed,autoBlock} from '../public/midopen-guide.mjs';
let c11=0;const eq11=(a,b)=>{assert.equal(a,b);c11++;};
for(const reduced of [true,false])for(const home of ['on','off','auto',null])for(const saved of ['on','off','auto',null,'bad']){const expected=['on','off','auto'].includes(saved)?saved:home==='on'?'on':'auto';eq11(autoMode(saved,home),expected);eq11(autoMotionAllowed(expected,reduced),expected==='on'||(expected==='auto'&&!reduced));}
const idle11={sleeping:false,hidden:false,override:false,open:false,enabled:true,hovered:false,focused:false};eq11(autoBlock(idle11),'');
for(const [key,reason] of Object.entries({sleeping:'sleep',hidden:'hidden',override:'override',open:'panel',enabled:'motion-setting',hovered:'hover',focused:'keyboard-focus'}))eq11(autoBlock({...idle11,[key]:key==='enabled'?false:true}),reason);
console.log(`PASS: auto action preference and blockers (${c11} checks)`);

import {mascotSize,mascotAnchor,mascotPlacement,mascotDragAnchor,mascotWalkSign} from '../public/midopen-guide.mjs';
let posChecks=0;const posEq=(a,b)=>{assert.deepEqual(a,b);posChecks++;};
for(const v of [52,72,88]){posEq(mascotSize(v),v);posEq(mascotSize(String(v)),v);}
for(const v of [null,undefined,0,999,'bad'])posEq(mascotSize(v),72);
posEq(mascotAnchor({x:-1,y:2}),{x:0,y:1});posEq(mascotAnchor({x:NaN,y:1}),{x:1,y:1});
posEq(mascotPlacement({x:1,y:1},1280,900,150,84),{left:1116,top:802,dx:1102,dy:788});
posEq(mascotDragAnchor(-100,10000,1280,900,150,84),{x:0,y:1});
posEq(mascotWalkSign(14,164,1280),-1);posEq(mascotWalkSign(1116,1266,1280),1);
for(const w of [768,1280,1920])for(const h of [500,900])for(const x of [0,.5,1])for(const y of [0,.5,1]){const p=mascotPlacement({x,y},w,h,150,84);posEq(p.left>=14&&p.top>=14&&p.left+150<=w-14&&p.top+84<=h-14,true);posEq(mascotDragAnchor(p.left,p.top,w,h,150,84),{x,y});}
console.log(`PASS: mascot size and position (${posChecks} checks)`);
