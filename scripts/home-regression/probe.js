(function(){
  const root=document.documentElement;
  const sleep=ms=>new Promise(r=>setTimeout(r,ms));
  const errors=[];
  window.addEventListener('error',e=>{if(e.message)errors.push(e.message);});
  async function waitFor(test,label,timeout=12000){const start=performance.now();while(!test()){if(performance.now()-start>timeout)throw new Error(label);await sleep(50);}}
  async function audit(){
    const checks={};
    try {
      const c=document.querySelector('#pageContainer'),hero=document.querySelector('.hero-main'),picks=document.querySelector('.hero-picks-grid'),w=document.querySelector('#walkingMidopen'),s=document.querySelector('#homeWalkSetting'),pref=document.querySelector('#homeWalkPreference'),canvas=document.querySelector('#walkVideo');
      if(!c||!hero||!picks||!w||!s||!pref||!canvas)throw new Error('HOME elements missing');
      await waitFor(()=>s.dataset.walkInit==='ready','init not ready: '+s.dataset.walkInit,4000);
      const cs=e=>getComputedStyle(e),mobile=innerWidth<=768;
      const setMode=mode=>{pref.value=mode;pref.dispatchEvent(new Event('change',{bubbles:true}));};
      setMode('off');
      await waitFor(()=>c.dataset.walkPreference==='off'&&c.dataset.walkMode==='scroll','OFF did not switch',2000);
      checks.heroGrid=cs(hero).display==='grid';
      checks.heroColumns=cs(hero).gridTemplateColumns.split(' ').length===(mobile?1:2);
      checks.picksGrid=cs(picks).display==='grid';
      checks.picksColumns=cs(picks).gridTemplateColumns.split(' ').length===(mobile?1:3);
      checks.heroRadius=parseFloat(cs(hero).borderTopLeftRadius)>=20;
      checks.settingsFixed=cs(s).position==='fixed';
      const r=s.getBoundingClientRect();
      checks.settingsVisible=!s.hidden&&cs(s).display==='flex'&&cs(s).visibility==='visible'&&r.width>0&&r.height>0&&r.left>=0&&r.right<=innerWidth+1&&r.top>=0&&r.bottom<=innerHeight+1;
      checks.scrollMode=cs(c).position==='static'&&cs(w).display==='none';
      checks.heroContained=hero.getBoundingClientRect().width>0&&hero.getBoundingClientRect().right<=innerWidth+1;
      setMode('on');
      await waitFor(()=>c.dataset.walkAsset==='ready'||c.dataset.walkAsset==='error','ON asset timeout',18000);
      checks.assetsReady=c.dataset.walkAsset==='ready';
      checks.walkMode=c.dataset.walkMode==='walk'&&c.dataset.walkPreference==='on'&&cs(c).position==='fixed'&&cs(w).position==='fixed'&&cs(canvas).display==='block';
      checks.walkerIdle=cs(w).opacity==='0';
      checks.sections=cs(document.querySelector('.page-section:not(.is-current)')).position==='absolute';
      const hints=[...c.querySelectorAll('.scroll-hint')];
      checks.staticHints=hints.length>=2&&hints.every(h=>cs(h).animationName==='none');
      const contents=[...c.querySelectorAll('.page-content')];
      checks.scrollbarsHidden=contents.length>=2&&contents.every(el=>cs(el).scrollbarWidth==='none'&&cs(el).overflowY==='auto');
      const content=c.querySelector('.page-section.is-current .page-content');
      const previousTop=content.scrollTop;
      const spacer=document.createElement('div');spacer.style.cssText='height:1200px;min-height:1200px;pointer-events:none';content.appendChild(spacer);
      try {
        content.scrollTop=0;
        checks.overflowPreserved=content.scrollHeight>content.clientHeight+100;
        const borders=parseFloat(cs(content).borderLeftWidth)+parseFloat(cs(content).borderRightWidth);
        checks.noScrollbarGutter=Math.abs(content.offsetWidth-content.clientWidth-borders)<=1;
        content.scrollTop=100;
        checks.internalScrollWorks=content.scrollTop>=99;
      } finally {spacer.remove();content.scrollTop=previousTop;}

      const pixels=canvas.getContext('2d').getImageData(0,0,canvas.width,canvas.height).data;
      let transparent=0,opaque=0;for(let i=3;i<pixels.length;i+=4){if(pixels[i]===0)transparent++;if(pixels[i]>0)opaque++;}
      checks.canvasPixels=transparent>0&&opaque>0;
      checks.modePersisted=localStorage.getItem('torikago.home.walk.preference.v2')==='on';
      setMode('off'); checks.offAgain=c.dataset.walkMode==='scroll'&&cs(w).display==='none';
      checks.offNormalScroll=cs(content).scrollbarWidth!=='none'&&cs(content).overflowY==='visible'&&cs(c).position==='static';
      const failed=Object.entries(checks).filter(x=>!x[1]).map(x=>x[0]);
      root.setAttribute('data-home-css-probe',failed.length?'FAIL':'PASS');
      root.setAttribute('data-home-css-detail',failed.join(',')||'all');
    } catch(e){root.setAttribute('data-home-css-probe','FAIL');root.setAttribute('data-home-css-detail',String(e));}
    root.setAttribute('data-home-css-diagnostic',JSON.stringify({checks,errors,viewport:[innerWidth,innerHeight],init:document.querySelector('#homeWalkSetting')?.dataset.walkInit,asset:document.querySelector('#pageContainer')?.dataset.walkAsset}));
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(audit,0),{once:true});else setTimeout(audit,0);
})();
