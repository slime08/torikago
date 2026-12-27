'use strict';const answerUrls={"1": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt80000008smf-att/2022r04a_koudo_am1_ans.pdf", "3": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt80000008smf-att/2022r04a_sc_am2_ans.pdf", "5": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt80000008smf-att/2022r04a_sc_pm1_ans.pdf", "8": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt80000008smf-att/2022r04a_sc_pm2_ans.pdf", "11": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt80000009sgk-att/2022r04h_koudo_am1_ans.pdf", "13": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt80000009sgk-att/2022r04h_sc_am2_ans.pdf", "15": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt80000009sgk-att/2022r04h_sc_pm1_ans.pdf", "18": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt80000009sgk-att/2022r04h_sc_pm2_ans.pdf", "21": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000apad-att/2021r03a_koudo_am1_ans.pdf", "23": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000apad-att/2021r03a_sc_am2_ans.pdf", "25": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000apad-att/2021r03a_sc_pm1_ans.pdf", "28": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000apad-att/2021r03a_sc_pm2_ans.pdf", "31": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000d05l-att/2020r02o_koudo_am1_ans.pdf", "33": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000d05l-att/2020r02o_sc_am2_ans.pdf", "35": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000d05l-att/2020r02o_sc_pm1_ans.pdf", "38": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000d05l-att/2020r02o_sc_pm2_ans.pdf", "41": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000d5ru-att/2021r03h_koudo_am1_ans.pdf", "43": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000d5ru-att/2021r03h_sc_am2_ans.pdf", "45": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000d5ru-att/2021r03h_sc_pm1_ans.pdf", "48": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000d5ru-att/2021r03h_sc_pm2_ans.pdf", "51": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_koudo_am1_ans.pdf", "53": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_sc_am2_ans.pdf", "55": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_sc_pm1_ans.pdf", "58": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_sc_pm2_ans.pdf", "61": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000dict-att/2019r01a_koudo_am1_ans.pdf", "63": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000dict-att/2019r01a_sc_am2_ans.pdf", "65": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000dict-att/2019r01a_sc_pm1_ans.pdf", "68": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000dict-att/2019r01a_sc_pm2_ans.pdf", "71": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_koudo_am1_ans.pdf", "73": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_sc_am2_ans.pdf", "75": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_sc_pm1_ans.pdf", "78": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_sc_pm2_ans.pdf", "81": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f3yi-att/2009h21a_koudo_am1_ans.pdf", "83": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f3yi-att/2009h21a_sc_am2_ans.pdf", "85": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f3yi-att/2009h21a_sc_pm1_ans.pdf", "88": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f3yi-att/2009h21a_sc_pm2_ans.pdf", "92": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_koudo_am1_ans.pdf", "94": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_sc_am2_ans.pdf", "96": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_sc_pm1_ans.pdf", "99": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_sc_pm2_ans.pdf", "102": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_koudo_am1_ans.pdf", "104": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_sc_am2_ans.pdf", "106": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_sc_pm1_ans.pdf", "109": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_sc_pm2_ans.pdf", "112": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_koudo_am1_ans.pdf", "114": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_sc_am2_ans.pdf", "116": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_sc_pm1_ans.pdf", "119": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_sc_pm2_ans.pdf", "122": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_koudo_am1_ans.pdf", "124": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_sc_am2_ans.pdf", "126": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_sc_pm1_ans.pdf", "129": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_sc_pm2_ans.pdf", "132": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gn5o-att/2016h28h_koudo_am1_ans.pdf", "134": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gn5o-att/2016h28h_sc_am2_ans.pdf", "136": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gn5o-att/2016h28h_sc_pm1_ans.pdf", "139": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gn5o-att/2016h28h_sc_pm2_ans.pdf", "142": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gxj0-att/2015h27a_koudo_am1_ans.pdf", "144": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gxj0-att/2015h27a_sc_am2_ans.pdf", "146": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gxj0-att/2015h27a_sc_pm1_ans.pdf", "149": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gxj0-att/2015h27a_sc_pm2_ans.pdf", "152": "https://www.ipa.go.jp/shiken/mondai-kaiotu/m42obm000000afqx-att/2024r06a_koudo_am1_ans.pdf", "154": "https://www.ipa.go.jp/shiken/mondai-kaiotu/m42obm000000afqx-att/2024r06a_sc_am2_ans.pdf", "156": "https://www.ipa.go.jp/shiken/mondai-kaiotu/m42obm000000afqx-att/2024r06a_sc_pm_ans.pdf", "159": "https://www.ipa.go.jp/shiken/mondai-kaiotu/m42obm000000afqx-att/2024r06h_koudo_am1_ans.pdf", "161": "https://www.ipa.go.jp/shiken/mondai-kaiotu/m42obm000000afqx-att/2024r06h_sc_am2_ans.pdf", "163": "https://www.ipa.go.jp/shiken/mondai-kaiotu/m42obm000000afqx-att/2024r06h_sc_pm_ans.pdf", "166": "https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_koudo_am1_ans.pdf", "168": "https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_am2_ans.pdf", "170": "https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_sc_pm_ans.pdf", "173": "https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07h_koudo_am1_ans.pdf", "175": "https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07h_sc_am2_ans.pdf", "177": "https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07h_sc_pm_ans.pdf", "180": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ps6vr70000010d6y-att/2023r05a_koudo_am1_ans.pdf", "182": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ps6vr70000010d6y-att/2023r05a_sc_am2_ans.pdf", "184": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ps6vr70000010d6y-att/2023r05a_sc_pm_ans.pdf", "187": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ps6vr70000010d6y-att/2023r05h_koudo_am1_ans.pdf", "189": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ps6vr70000010d6y-att/2023r05h_sc_am2_ans.pdf", "191": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ps6vr70000010d6y-att/2023r05h_sc_pm1_ans.pdf", "194": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ps6vr70000010d6y-att/2023r05h_sc_pm2_ans.pdf", "197": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000f52-att/2015h27h_koudo_am1_ans.pdf", "199": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000f52-att/2015h27h_sc_am2_ans.pdf", "201": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000f52-att/2015h27h_sc_pm1_ans.pdf", "204": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000f52-att/2015h27h_sc_pm2_ans.pdf", "207": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000ye5-att/2014h26a_koudo_am1_ans.pdf", "209": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000ye5-att/2014h26a_sc_am2_ans.pdf", "211": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000ye5-att/2014h26a_sc_pm1_ans.pdf", "214": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000ye5-att/2014h26a_sc_pm2_ans.pdf", "217": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000001dzu-att/2014h26h_koudo_am1_ans.pdf", "219": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000001dzu-att/2014h26h_sc_am2_ans.pdf", "221": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000001dzu-att/2014h26h_sc_pm1_ans.pdf", "224": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000001dzu-att/2014h26h_sc_pm2_ans.pdf", "227": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p900000027za-att/2013h25a_koudo_am1_ans.pdf", "229": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p900000027za-att/2013h25a_sc_am2_ans.pdf", "231": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p900000027za-att/2013h25a_sc_pm1_ans.pdf", "234": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p900000027za-att/2013h25a_sc_pm2_ans.pdf", "237": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002e6g-att/2013h25h_koudo_am1_ans.pdf", "239": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002e6g-att/2013h25h_sc_am2_ans.pdf", "241": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002e6g-att/2013h25h_sc_pm1_ans.pdf", "244": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002e6g-att/2013h25h_sc_pm2_ans.pdf", "247": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_koudo_am1_ans.pdf", "249": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sc_am2_ans.pdf", "251": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sc_pm1_ans.pdf", "254": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sc_pm2_ans.pdf", "257": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p900000038er-att/2012h24h_koudo_am1_ans.pdf", "259": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p900000038er-att/2012h24h_sc_am2_ans.pdf", "261": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p900000038er-att/2012h24h_sc_pm1_ans.pdf", "264": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p900000038er-att/2012h24h_sc_pm2_ans.pdf", "267": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ojp-att/2011h23a_koudo_am1_ans.pdf", "269": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ojp-att/2011h23a_sc_am2_ans.pdf", "271": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ojp-att/2011h23a_sc_pm1_ans.pdf", "274": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ojp-att/2011h23a_sc_pm2_ans.pdf", "277": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_koudo_am1_ans.pdf", "279": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_sc_am2_ans.pdf", "281": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_sc_pm1_ans.pdf", "284": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_sc_pm2_ans.pdf", "287": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000004d6f-att/2010h22a_koudo_am1_ans.pdf", "289": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000004d6f-att/2010h22a_sc_am2_ans.pdf", "291": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000004d6f-att/2010h22a_sc_pm1_ans.pdf", "294": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000004d6f-att/2010h22a_sc_pm2_ans.pdf", "297": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000004n2z-att/2010h22h_koudo_am1_ans.pdf", "299": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000004n2z-att/2010h22h_sc_am2_ans.pdf", "301": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000004n2z-att/2010h22h_sc_pm1_ans.pdf", "304": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000004n2z-att/2010h22h_sc_pm2_ans.pdf", "307": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000009bhl-att/2009h21h_koudo_am1_ans.pdf", "309": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000009bhl-att/2009h21h_sc_am2_ans.pdf", "311": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000009bhl-att/2009h21h_sc_pm1_ans.pdf", "314": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000009bhl-att/2009h21h_sc_pm2_ans.pdf"};
const $=id=>document.getElementById(id), Q=window.DRILL_DATA, names={am1:'午前Ⅰ',am2:'午前Ⅱ',pm1:'旧午後Ⅰ',pm2:'旧午後Ⅱ',pm:'午後'};
const key='security-drill-preview-v1'; let log={}, selected='', current=null, pool=[];
try{log=JSON.parse(localStorage.getItem(key)||'{}');if(!log||typeof log!=='object')log={}}catch(e){log={}}
function persist(){try{localStorage.setItem(key,JSON.stringify(log));return true}catch(e){return false}}
function options(el,values){el.replaceChildren(...values.map(([v,t])=>new Option(t,v)))}
function label(s){return s.slice(0,4)+'年度 '+(s.endsWith('tokubetsu')?'特別':s.endsWith('h')?'春期':s.endsWith('a')?'秋期':'10月')}
const T=window.TOPICS; options($('topic'),[['all','すべて'],...Object.entries(T.groups),['unclassified','未分類']]); options($('glossaryTopic'),[['all','すべて'],...Object.entries(T.groups)]);
function notes(el,items){el.replaceChildren(); for(const n of items){const d=document.createElement('details'),t=document.createElement('summary'),p=document.createElement('p');t.textContent=n.title;p.textContent=n.body;d.append(t,p);el.append(d)}}
function glossary(){notes($('glossary'),T.notes.filter(n=>$('glossaryTopic').value==='all'||n.group===$('glossaryTopic').value))} $('glossaryTopic').onchange=glossary;glossary();
const sessions=[...new Set(Q.map(q=>q.session))].sort().reverse();options($('session'),[['all','全年度'],...sessions.map(s=>[s,label(s)])]);
function section(){options($('section'),[['all','全科目'],...[...new Set(Q.filter(q=>$('session').value==='all'||q.session===$('session').value).map(q=>q.section))].map(s=>[s,names[s]])]);filter()}
function filter(preferred){delete $('number').dataset.stageTitle;const base=Q.filter(q=>($('session').value==='all'||q.session===$('session').value)&&($('section').value==='all'||q.section===$('section').value)&&($('topic').value==='all'||($('topic').value==='unclassified'?!q.topics.length:q.topics.includes($('topic').value))));pool=base.filter(q=>$('mode').value==='all'||($('mode').value==='explained'?!!window.EXPLANATIONS[q.id]:$('mode').value==='new'?!log[q.id]?.attempts?.length:(!!log[q.id]?.flag||[1,2].includes(dpI(q)))));options($('number'),pool.map(q=>[q.id,label(q.session)+' '+names[q.section]+' 問 '+q.number]));if(pool.some(q=>q.id===preferred))$('number').value=preferred;show()}
function dpStep(s,ok){return (ok?[3,2,3,4,4]:[1,1,1,2,2])[s]}
function dpRank(s){return s===1?0:s===2?1:s===4?3:2}
function dpQueue(a,stage,reduce=true){
 const list=reduce?a.filter(x=>stage(x)!==4||Math.random()<.25):a;
 return (list.length?list:a.slice(0,1)).sort((a,b)=>dpRank(stage(a))-dpRank(stage(b)))
}
function dpReplay(rows){
 const map=new Map(),pending=new Map();
 for(const [id,ok,time] of rows.filter(r=>typeof r[1]==='boolean').sort((a,b)=>(Number.isFinite(a[2])?a[2]:0)-(Number.isFinite(b[2])?b[2]:0))){
  if(!Number.isFinite(time)||time<=0){map.set(id,-1);pending.set(id,[1,2,3,4]);continue}
  if(map.get(id)===-1){
   const values=[...new Set(pending.get(id).map(v=>dpStep(v,ok)))];
   pending.set(id,values);if(values.length===1)map.set(id,values[0])
  }else map.set(id,dpStep(map.get(id)||0,ok))
 }
 return map
}
const dpStages=[
  ["未学習","#687c96","M6 9h2m4 0h2M7 14h6"],
  ["要復習","#d64436","M5 7l3 2-3 1m10-3-3 2 3 1M6 15q4-5 8 0"],
  ["不安あり","#ad7100","M6 8v1m8-1v1M7 14l6-1M4 5l3 1m6 0 3-1"],
  ["覚えた","#138064","M6 8v1m8-1v1M6 12q4 5 8 0"],
  ["完璧","#2867cf","M5 9q1.5-3 3 0m4 0q1.5-3 3 0M6 12q4 6 8 0zM18 1v5m-2.5-2.5h5"],
  ["過去の記録不足","#7553a9","M7 7a3 3 0 1 1 4 3q-1 .4-1 2M10 15v.3"]
];
function dpStageLabel(stage){
  const [name,tone,face]=dpStages[stage<0?5:stage];
  return '<span class="m-label" style="display:inline-flex;align-items:center;gap:4px;white-space:nowrap;font-weight:600"><svg class="m-face" style="width:22px;height:22px;flex:none;color:var(--tone);--tone:'+tone+'" viewBox="-1 -1 23 23" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10" cy="10" r="9" fill="currentColor" fill-opacity=".08"/><path d="'+face+'"/></svg>'+name+'</span>';
}
function dpBadge(root,before,after){
 const badge=document.createElement('span');
 badge.className='dp-result-stage';
 badge.style.cssText='display:inline-flex;flex-wrap:wrap;max-width:95%;box-sizing:border-box;align-items:center;gap:6px;margin-left:8px;padding:3px 9px;border-radius:10px;background:#f0f4f8;color:#213854;font-size:14px;vertical-align:middle;line-height:1.5';
 badge.innerHTML=(before===after?'':'<span style="color:#51647a;font-size:12px">'+dpStages[before<0?5:before][0]+' → </span>')+dpStageLabel(after);
 root.querySelector('.dp-result-stage')?.remove();
 root.append(badge);
}
function dpNow(stage){
 return '<div class="dp-now" style="display:flex;gap:6px;align-items:center;font-size:14px;margin:5px 0">現在 '+dpStageLabel(stage||0)+'</div>'
}
function dpPanel(rows,n,extra,launch){
 const root=document.getElementById('dp-stage');
 const prev=Array.from(root.querySelectorAll('select'),s=>s.value);
 root.innerHTML='<div style="display:flex;justify-content:space-between"><strong>学習段階</strong><strong id="stage-rate"></strong></div><div style="font-size:13px;margin:5px 0">段階を押すと、その段階の問題だけを出題します。</div><div style="display:flex;gap:6px"></div><div id="stage-rows"></div><div id="stage-caption" style="font-size:13px;color:#475465"></div>';
 const filters=['形式','科目'].map((title,i)=>{
  const s=document.createElement('select');
  s.id=i?'stage-subject':'stage-type';s.setAttribute('aria-label',title);
  s.style.cssText='min-width:0;flex:1;width:0;padding:6px 3px;font-size:14px;color:#213854;background:white;border:1px solid #aabaca;border-radius:6px';
  s.add(new Option('全'+title,''));
  for(const v of new Set(rows.map(r=>r[i+2]).filter(Boolean)))s.add(new Option(v,v));
  if(s.length===2)s.value=s.options[1].value;
  if(prev[i]&&Array.from(s.options).some(o=>o.value===prev[i]))s.value=prev[i];
  s.onchange=draw;root.children[2].append(s);return s
 });
 function draw(){
  const groups=Array.from({length:6},()=>({count:0,list:[]}));
  let total=0;
  for(const [entry,stage,type,subject,hidden] of rows){
   if(filters[0].value&&filters[0].value!==type||filters[1].value&&filters[1].value!==subject)continue;
   const g=groups[stage===-1?5:stage||0];total++;g.count++;if(!hidden)g.list.push(entry)
  }
  const learned=groups[3].count+groups[4].count;
  document.getElementById('stage-rate').textContent='進捗率 '+(total?(100*learned/total).toFixed(1)+'%':'―');
  const box=document.getElementById('stage-rows');box.replaceChildren();
  const exclusions=[];
  for(const k of [4,3,2,1,0,5]){
   const {count,list}=groups[k],name=dpStages[k][0];
   if(k===5&&!count)continue;
   const b=document.createElement('button');
   b.type='button';b.dataset.stage=k;b.disabled=!list.length;
   b.setAttribute('aria-label',name+' '+count+'件、'+(list.length?list.length+'件を出題':'出題対象なし'));
   b.style.cssText='display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:7px;width:100%;box-sizing:border-box;min-height:44px;margin:4px 0;padding:4px 6px;font-size:14px;text-align:left;color:#213854;border:1px solid #dae4ec;border-radius:8px;box-shadow:none;background:'+(list.length?'#f7fafc;cursor:pointer':'#fff;opacity:.68');
   b.innerHTML=dpStageLabel(k)+'<span style="background:#e3eaf0;height:9px;border-radius:8px;overflow:hidden"><span style="display:block;background:'+dpStages[k][1]+';height:100%;width:'+(count*100/(total||1))+'%;min-width:'+(count?3:0)+'px"></span></span><b>'+count+'件'+(list.length?'  ›':'')+'</b>';
   b.onclick=()=>{
    const a=list.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
    launch(a,[name+'のみ',...filters.map(s=>s.value)].filter(Boolean).join('・'))
   };
   box.append(b);
   if(count>list.length)exclusions.push(name+' '+list.length+'件')
  }
  const cap=document.getElementById('stage-caption');
  cap.style.whiteSpace='pre-line';
  cap.textContent='進捗率 ＝（覚えた＋完璧）÷ 対象全体　'+learned+' / '+total+'件\n解答記録 '+n+'件'+extra+
   (exclusions.length?'\n非表示を除いた出題数　'+exclusions.join(' ／ '):'')+
   (groups[5].count?'\n「過去の記録不足」は、以前の正誤の順番や件数を確認できない問題です。この行から解き直すと、段階が確定した時点で自動反映されます。過去の集計は残ります。':'')
 }
 draw()
}

function dpContext(text){
 return (text||'').replace(/([^。！？]+)([。！？]|$)/g,(whole,body,end)=>{
 const flat=body.replace(/\s/g,'');
 if(!/(?:どれ(?:か|ですか)|いくつあるか|何個あるか|選(?:べ|びなさい|んでください)|答えなさい|組合せはどれ|選択せよ)[。？?]?$/.test(flat))return whole;
 let s=body.replace(/[ \t　\n]+/g,'');
 s=s.replace(/(?:[0-9０-９一二三四五六両]+(?:つ|個|肢)?(?:を)?|すべて|全て)?(?:選べ|選びなさい|選択せよ|選んでください)$/,'');
 const cue=/(?:次の(?:アからオ(?:まで)?の)?(?:各)?(?:記述|文章|文|説明|選択肢|事例|肢|組合せ|もの)(?:のうち|中)|次のうち|(?:最も)?(?:正しい|正しくない|誤っている|誤りである|適切な|適切でない|不適切な|妥当な|妥当でない|妥当である|該当する|含まれる|含まれない)(?:記述|もの|組合せ|肢)|次のどれか)/;
 if(/^(?:教授|司法書士|先生)の質問に対する次の.+解答のうち/.test(s))return '';
 const hit=s.search(cue);
 if(hit>=0){
  const condition=s.slice(hit).match(/^次の(?:記述)?のうち[、,]?(.{4,}?(?:となる|に当たる|に該当する|できる))ものは/);
  s=s.slice(0,hit)+(condition?condition[1]+'もの':'')
 }
 else s=s.replace(/(?:は|が)?(?:どれか|いくつあるか|何個あるか|答えなさい)$/,'');
 s=s.replace(/(?:次のうち|のうち|について|に関する|として|、|，|,|は|が)+$/g,'');
 if(!s||/^(?:次の|記述|次の記述|もの|正しい|誤っている|組合せ)$/.test(s))return '';
 return s+'。'
 }).trim()
}

function dpI(q){
 if(!q.choice||!q.answer)return 0;
 return dpReplay((log[q.id]?.attempts||[]).map(a=>[q.id,a.value===q.answer,a.time])).get(q.id)||0
}
function dpPick(list){
 const a=list.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 if(a.length===1)return a[0];
 const staged=new Map(a.map(q=>[q,dpI(q)]));
 if(Math.random()<.15){
  const other=a.filter(q=>staged.get(q)!==4||Math.random()<.25);
  if(other.length)return other[0]
 }
 return dpQueue(a,q=>staged.get(q))[0]
}
function dpIHome(){
 const opened=$('dp-log')?.open;
 const rows=Q.filter(q=>q.choice&&q.answer).map(q=>[q,dpI(q),names[q.section],label(q.session)]);
 dpPanel(rows,Object.values(log).reduce((n,x)=>n+(x.attempts?.length||0),0),'（正答候補のある選択問題のみ段階を判定）',(a,title)=>{
  for(const id of ['session','section','mode','topic'])$(id).value='all';
  options($('section'),[['all','全科目'],...[...new Set(Q.map(q=>q.section))].map(s=>[s,names[s]])]);pool=a;
  options($('number'),a.map(q=>[q.id,label(q.session)+' '+names[q.section]+' 問 '+q.number]));
  $('number').dataset.stageTitle=title;show();$('number').scrollIntoView({block:'center'})
 });
 $('stage-type').setAttribute('aria-label','試験区分');$('stage-subject').setAttribute('aria-label','実施回');
 $('stage-type').options[0].textContent='全区分';$('stage-subject').options[0].textContent='全実施回';
 const details=document.createElement('details');details.id='dp-log';details.open=!!opened;
 const summary=document.createElement('summary');summary.textContent='選択問題の解答履歴と現在の段階';details.append(summary);
 const records=rows.flatMap(([q,stage])=>(log[q.id]?.attempts||[]).map(a=>({q,stage,a}))).sort((a,b)=>b.a.time-a.a.time);
 let offset=0;
 const more=document.createElement('button');more.type='button';more.textContent='次の50件';
 function appendRows(){
  more.remove();
  for(const {q,stage,a} of records.slice(offset,offset+50)){
   const row=document.createElement('div');
   row.textContent=new Date(a.time).toLocaleString('ja-JP')+'　'+label(q.session)+' '+names[q.section]+' 問'+q.number+'　'+(a.value===q.answer?'候補と一致':'候補と不一致');
   row.insertAdjacentHTML('beforeend',dpNow(stage));details.append(row)
  }
  offset+=50;if(offset<records.length)details.append(more)
 }
 more.onclick=appendRows;details.ontoggle=()=>{if(details.open&&!offset)appendRows()};
 if(records.length)$('dp-stage').append(details);

 if($('dpSave'))return;
 const d=$('dp-stage'),b=document.createElement('button'),f=document.createElement('input'),msg=document.createElement('p');
 b.id='dpSave';b.textContent='記録を書き出す';b.onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(log)],{type:'application/json'}));a.download='security-drill-backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)};
 f.type='file';f.accept='.json';f.onchange=async()=>{
  try{if(Object.keys(log).length||localStorage.getItem(key))throw Error('記録が空の環境でのみ読み込めます');
   const x=JSON.parse(await f.files[0].text()),ids=new Set(Q.map(q=>q.id));
   if(!x||Array.isArray(x)||typeof x!=='object'||!Object.entries(x).every(([k,v])=>ids.has(k)&&Array.isArray(v.attempts)&&v.attempts.every(a=>Number.isFinite(a.time)&&typeof a.value==='string')&&(!v.draft||typeof v.draft==='string')))throw Error('記録形式を確認してください');
   localStorage.setItem(key,JSON.stringify(x));location.reload()
  }catch(e){msg.textContent=e.message}
 };
 d.after(b,' 記録を読み込む ',f,msg)
}

function history(){dpIHome();const attempts=Object.values(log).flatMap(x=>x.attempts||[]);$('history').textContent=[7,30,90,365].map(d=>`${d}日間：${attempts.filter(a=>Date.now()-a.time<=d*86400000).length}回`).join('　／　');$('stats').textContent=($('number').dataset.stageTitle?$('number').dataset.stageTitle+' ／ ':'')+`全${Q.length}問枠（暫定）・現在の条件 ${pool.length}問`}
function show(){current=pool.find(q=>q.id===$('number').value)||null;$('exercise').hidden=!current;$('related').hidden=true;$('explanation').hidden=true;$('explanation').replaceChildren();for(const k of ['prev','next','random'])$(k).disabled=!current;history();if(!current)return;selected='';$('question').textContent=`${label(current.session)} ${+current.session.slice(0,4)<2017?'情報セキュリティスペシャリスト':'情報処理安全確保支援士'} ${names[current.section]} 問 ${current.number}`;$('hint').textContent=current.page?`OCRによる開始ページ候補：${current.page}（PDFページ番号・未監査）`:'位置未特定：冊子から問題番号を探してください。';const url=`${current.url}#page=${current.page||1}`;renderQuestion(current,url);$('original').href=url;$('official').href=current.url;$('solution').href=`${answerUrls[current.adoc]}#page=1`;$('solution').hidden=true;$('result').textContent='';$('written').hidden=current.choice;$('written').value=log[current.id]?.draft||'';$('choices').replaceChildren();if(current.choice)for(const a of ['ア','イ','ウ','エ']){const b=document.createElement('button');b.textContent=a;b.setAttribute('aria-pressed','false');b.onclick=()=>{selected=a;for(const x of $('choices').children)x.setAttribute('aria-pressed',String(x===b))};$('choices').append(b)}$('flag').textContent=log[current.id]?.flag?'再確認から解除':'再確認に追加'}
$('allrandom').onclick=()=>{const q=dpPick(Q);$('session').value=q.session;section();$('section').value=q.section;$('mode').value='all';$('topic').value='all';filter(q.id);};
$('session').onchange=section;$('section').onchange=()=>filter();$('mode').onchange=()=>filter();$('topic').onchange=()=>filter();$('number').onchange=show;
function move(n){let i=pool.indexOf(current)+n;if(i>=0&&i<pool.length){$('number').value=pool[i].id;show()}}$('prev').onclick=()=>move(-1);$('next').onclick=()=>move(1);$('random').onclick=()=>{if(pool.length){$('number').value=dpPick(pool).id;show()}};
$('submit').onclick=()=>{if(!current)return;let value=current.choice?selected:$('written').value.trim();if(!value){$('result').textContent='回答を入力してください。';return}let x=log[current.id]||{attempts:[]};const dpBefore=dpI(current);x.attempts.push({time:Date.now(),value});if(!current.choice)x.draft=value;else if(current.answer&&value!==current.answer)x.flag=true;log[current.id]=x;let saved=persist();$('solution').hidden=false;$('result').textContent=(saved?'回答を保存しました。':'保存できませんでした（ブラウザ設定を確認）。')+'\n'+(current.choice?`正答候補：${current.answer||'未確認'}。${current.answer?(value===current.answer?'候補と一致':'候補と不一致'):'採点保留'}。原典で確認してください。`:'記述式は自己採点です。公式解答例をご確認ください。');if(current.choice&&current.answer)dpBadge($('result'),dpBefore,dpI(current));showExplanation(current);$('related').hidden=false; $('related').replaceChildren(); const heading=document.createElement('p');heading.textContent=current.terms.length?'関連基礎用語（OCR推定・個別解説ではありません）':'関連用語は未分類です。';$('related').append(heading);const body=document.createElement('div');$('related').append(body);notes(body,current.terms.map(i=>T.notes[i]));history()};
$('written').oninput=()=>{if(current&&!current.choice){let x=log[current.id]||{attempts:[]};x.draft=$('written').value;log[current.id]=x;persist()}};
$('flag').onclick=()=>{if(!current)return;let x=log[current.id]||{attempts:[]};x.flag=!x.flag;log[current.id]=x;let ok=persist();$('flag').textContent=x.flag?'再確認から解除':'再確認に追加';if(!ok)$('result').textContent='保存できませんでした。'};section();

function renderQuestion(q,url){const box=$('cropImages'),pdf=$('pdf'),toggle=$('togglePdf');box.replaceChildren();pdf.removeAttribute('src');let full=!q.crop_count;function update(){pdf.hidden=!full;box.hidden=full;toggle.hidden=!q.crop_count;toggle.textContent=full?'問題範囲の画像に戻る':'原典PDFを開く';}toggle.onclick=()=>window.open(url,'_blank','noopener');if(q.crop_count){const msg=document.createElement('p');msg.textContent=q.crop_status==='SOURCE_PAGE_DRAFT'?'原典ページ全体を表示しています（問題単位の切り出し未確認）。':q.crop_status==='VISUAL_RANGE_DRAFT'?'原典目視による範囲指定（実際の画像表示は要確認）。':'原典の切り出し候補（未監査）。前後の問題が含まれる場合があります。欠落が疑われるときは冊子全体を確認してください。';box.append(msg);for(let i=0;i<q.crop_count;i++){const im=document.createElement('img');im.alt='原典画像 '+(i+1);im.loading=i===0?'eager':'lazy';im.onerror=()=>{if(current?.id===q.id){full=true;update();$('hint').textContent='切り出し画像を表示できません。原典PDFで確認してください。'}};im.src='questions/'+encodeURIComponent(q.id)+'-'+i+'.webp';box.append(im)}}update()}
function showExplanation(q){const n=window.EXPLANATIONS[q.id],box=$('explanation');box.replaceChildren();box.hidden=false;const h=document.createElement('h3');h.textContent='問題別解説';box.append(h);const p=document.createElement('p');p.textContent=n?(n.status==='VISUAL_QUESTION_CANDIDATE_ANSWER_DRAFT'?'原典問題画像確認・保存済み正答候補一致（公式解答再照合待ち）':n.status==='OCR_QUESTION_CANDIDATE_ANSWER_DRAFT'?'OCR本文参照・保存済み正答候補一致（公式解答再照合待ち）':n.status==='OCR_SOURCE_REVIEWED_DRAFT'?'OCR本文参照・公式正答照合済み（画像未照合）':n.status==='SOURCE_VISUAL_PAGE_DRAFT'?'原典ページ画像・公式正答照合済み':n.status==='SOURCE_TEXT_REVIEWED_DRAFT'?'原典本文・公式正答照合済み':'原典目視照合済み')+'・解説試案（正式認定前） '+(n.status.includes('CANDIDATE_ANSWER')?'正答候補：':'正答：')+n.answer+'。'+n.summary:'この問題の個別解説は未作成です。公式解答例をご確認ください。';box.append(p);if(n){const ul=document.createElement('ul');for(const [k,v] of Object.entries(n.choices)){const li=document.createElement('li');li.textContent=k+'（'+(k===n.answer?'正答':'正答ではない')+'）：'+v;ul.append(li)}box.append(ul);const ref=document.createElement('p');ref.textContent='出典：IPA '+(n.session_label||'令和7年度秋期')+(q.section==='am1'?' 共通 午前I 問題冊子 p.':' SC 午前II 問題冊子 p.')+n.question_page+'／解答例 p.1';box.append(ref)}}
