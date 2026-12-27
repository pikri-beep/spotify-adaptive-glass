// Adaptive Glass V6.3.1 — Liquid Origin Ripple + Unified Micro-Animated Venom Liquid Glass Engine
(()=>{
 const bar='.XvuTwlgQRqJ5NnVLN9ZH', widget='[data-testid="now-playing-widget"]';
 const rootSel='.LiEjwLua6RNBCvlysAT2';
 const cinemaSel='.WDGCR4wjBcw7jSoDr1ei,.bqyjjRCBJEN5LJ13mPoV,.wtCMUhX_QmNKSCghbq4h';
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 let dock,photo,painted='',ready='',generation=0,timer=0,hold=0,shadow,box,queued=false;
 const originNorm={x:0.036,y:0.935};
 const source=img=>img?.currentSrc||img?.src||'';
 const find=()=>{const node=dock?.querySelector(widget);return node?node.querySelector('img'):dock?.querySelector('img:not([aria-hidden="true"])')};

 // Quarter-res pre-blurred caches matched to host aspect ratio (exact resting look, 0ms live CSS filter!)
 // Uses 1 single blur pass per target & defers Cinema blur off-critical-path when Cinema isn't open!
 const cache={
  home:document.createElement('canvas'),
  cinema:document.createElement('canvas'),
  srcPad:document.createElement('canvas'),
  blurPad:document.createElement('canvas'),
  w:320,h:168,src:'',cinemaReadyFor:'',cinemaIdle:0,photoRef:null
 };

 function syncCacheSize(host){
  const w=Math.max(160,Math.round((host?.clientWidth||innerWidth||1280)/4));
  const h=Math.max(96,Math.round((host?.clientHeight||innerHeight||672)/4));
  if(cache.w===w&&cache.h===h&&cache.home.width===w)return;
  cache.w=w;cache.h=h;
  cache.home.width=cache.cinema.width=w;
  cache.home.height=cache.cinema.height=h;
  cache.cinemaReadyFor='';
 }

 function prepareSrcPad(img){
  const w=cache.w,h=cache.h,pad=28,pw=w+pad*2,ph=h+pad*2;
  if(cache.srcPad.width!==pw||cache.srcPad.height!==ph){
   cache.srcPad.width=cache.blurPad.width=pw;
   cache.srcPad.height=cache.blurPad.height=ph;
  }
  const sctx=cache.srcPad.getContext('2d');
  if(!sctx)return false;
  const iw=img.naturalWidth||img.width||1,ih=img.naturalHeight||img.height||1;
  const sExact=Math.max(w/iw,h/ih);
  const dw=iw*sExact,dh=ih*sExact,dx=pad+(w-dw)*0.5,dy=pad+(h-dh)*0.5;
  const sPad=Math.max(pw/iw,ph/ih);
  const bw=iw*sPad,bh=ih*sPad,bx=(pw-bw)*0.5,by=(ph-bh)*0.5;
  // Unfiltered edge-clamped composite (~0.05ms) so blur runs ONLY ONCE!
  sctx.clearRect(0,0,pw,ph);
  sctx.drawImage(img,bx,by,bw,bh);
  sctx.drawImage(img,dx,dy,dw,dh);
  return true;
 }

 function renderBlurSinglePass(dst,filterStr){
  const w=cache.w,h=cache.h,pad=28,pw=w+pad*2,ph=h+pad*2;
  const bctx=cache.blurPad.getContext('2d'),dctx=dst.getContext('2d');
  if(!bctx||!dctx)return false;
  bctx.save();
  bctx.clearRect(0,0,pw,ph);
  bctx.filter=filterStr;
  bctx.drawImage(cache.srcPad,0,0);
  bctx.restore();
  dctx.clearRect(0,0,w,h);
  dctx.drawImage(cache.blurPad,pad,pad,w,h,0,0,w,h);
  return true;
 }

 function ensureCinemaCache(){
  if(!cache.src||cache.cinemaReadyFor===cache.src)return;
  if(cache.srcPad.width<2)return;
  renderBlurSinglePass(cache.cinema,'blur(15px) saturate(155%) brightness(.43)');
  cache.cinemaReadyFor=cache.src;
 }

 const stages=new WeakMap();
 function ensureStage(host,isCinema){
  if(!host?.isConnected)return null;
  let st=stages.get(host);
  if(st&&st.wrap.isConnected){
   if(st.a.width!==cache.w||st.a.height!==cache.h){
    st.a.width=st.b.width=cache.w;st.a.height=st.b.height=cache.h;
   }
   return st;
  }
  const wrap=document.createElement('span');
  wrap.className='ag-bg-stage';wrap.setAttribute('aria-hidden','true');
  const a=document.createElement('canvas'),b=document.createElement('canvas');
  a.className='ag-bg-layer';b.className='ag-bg-layer';
  a.width=b.width=cache.w;a.height=b.height=cache.h;
  a.style.zIndex='0';b.style.zIndex='1';
  wrap.append(a,b);
  host.prepend(wrap);
  st={wrap,a,b,upper:false,hasFirst:false,isCinema,anim:null,raf:0,ring:null};
  stages.set(host,st);
  return st;
 }

 function stopStageAnim(st){
  if(!st)return;
  if(st.raf){cancelAnimationFrame(st.raf);st.raf=0}
  st.anim?.cancel();st.anim=null;
  if(st.ring){st.ring.remove();st.ring=null}
 }

 function triggerTrackRimWave(isCinema){
  if(reduce.matches||document.hidden)return;
  const targets=isCinema
   ? ['.WDGCR4wjBcw7jSoDr1ei','.XvuTwlgQRqJ5NnVLN9ZH']
   : ['.XvuTwlgQRqJ5NnVLN9ZH','.yQCyOSVcMCen_NJKPHB6','.R1kU6b2KxZc8FWfbYf3m','.s8fIIxwITjOk1aFOxhPv'];
  targets.forEach((sel,idx)=>{
   const host=document.querySelector(sel);
   const rim=host?.querySelector(':scope > .ag-rim');
   if(!rim||!host.offsetWidth)return;
   const w=host.offsetWidth;
   const wave=document.createElement('span');
   wave.className='ag-rim-wave';
   wave.setAttribute('aria-hidden','true');
   rim.append(wave);
   const a=wave.animate([
    {transform:'translate3d(-150px,0,0) scaleX(.7)',opacity:0},
    {transform:`translate3d(${Math.round(w*0.28)}px,0,0) scaleX(1.08)`,opacity:.74,offset:.34},
    {transform:`translate3d(${Math.round(w*0.76)}px,0,0) scaleX(1)`,opacity:.46,offset:.72},
    {transform:`translate3d(${Math.round(w+40)}px,0,0) scaleX(.75)`,opacity:0}
   ],{id:'ag-track-rim',duration:540,delay:idx*65,easing:'cubic-bezier(.22,.68,.24,1)'});
   a.onfinish=a.oncancel=()=>wave.remove();
  });
 }

 function blitStage(host,isCinema,animate){
  if(!cache.src)return;
  const st=ensureStage(host,isCinema);
  if(!st)return;
  const srcCanvas=isCinema?cache.cinema:cache.home;
  const first=!st.hasFirst;
  if(!animate||first||reduce.matches||document.hidden){
   stopStageAnim(st);
   const target=st.upper?st.b:st.a;
   const other=st.upper?st.a:st.b;
   const tctx=target.getContext('2d');
   if(tctx){
    tctx.globalCompositeOperation='source-over';
    tctx.clearRect(0,0,cache.w,cache.h);
    tctx.drawImage(srcCanvas,0,0);
   }
   target.className='ag-bg-layer ag-bg-live';
   target.style.opacity='1';
   target.style.transform='translateZ(0) scale(1.085)';
   other.className='ag-bg-layer';
   other.style.opacity='0';
   st.hasFirst=true;
   host.dataset.agArt='1';
   host.classList.add('ag-canvas-art');
   return;
  }
  // If interrupted mid-ripple, flatten visible state onto outgoing so rapid track skips never flash!
  if(st.raf){
   const curVis=st.upper?st.b:st.a;
   const prevVis=st.upper?st.a:st.b;
   const pctx=prevVis.getContext('2d');
   if(pctx){
    pctx.globalCompositeOperation='source-over';
    pctx.drawImage(curVis,0,0);
   }
   stopStageAnim(st);
   st.upper=!st.upper;
  }
  st.upper=!st.upper;
  const incoming=st.upper?st.b:st.a;
  const outgoing=st.upper?st.a:st.b;
  const ictx=incoming.getContext('2d');
  if(!ictx)return;

  outgoing.style.zIndex='0';
  incoming.style.zIndex='1';
  outgoing.className='ag-bg-layer ag-bg-live';
  outgoing.style.opacity='1';
  outgoing.style.transform='translateZ(0) scale(1.085)';
  incoming.className='ag-bg-layer ag-bg-anim';
  incoming.style.opacity='1';
  incoming.style.transform='translateZ(0) scale(1.085)';

  // Layer 1: Pure-GPU refractive caustic ring expanding from cover art origin (dock bottom-left)
  const ring=document.createElement('span');
  ring.className='ag-ripple-ring';
  ring.style.left=(originNorm.x*100).toFixed(2)+'%';
  ring.style.top=(originNorm.y*100).toFixed(2)+'%';
  st.wrap.append(ring);
  st.ring=ring;
  const ringAnim=ring.animate([
   {transform:'translate3d(-50%,-50%,0) scale(.18)',opacity:0},
   {transform:'translate3d(-50%,-50%,0) scale(1.6)',opacity:.62,offset:.22},
   {transform:'translate3d(-50%,-50%,0) scale(5.4)',opacity:.28,offset:.68},
   {transform:'translate3d(-50%,-50%,0) scale(8.2)',opacity:0}
  ],{id:'ag-ripple-ring',duration:760,easing:'cubic-bezier(.16,.76,.24,1)'});
  st.anim=ringAnim;
  ringAnim.onfinish=ringAnim.oncancel=()=>{
   if(st.ring===ring){ring.remove();st.ring=null}
   if(st.anim===ringAnim)st.anim=null;
  };

  // Layer 2: Quarter-res (320x168 = ~53k px, <0.15ms/frame) organic radial Liquid Origin Ripple
  const w=cache.w,h=cache.h;
  const ox=w*originNorm.x,oy=h*originNorm.y;
  const maxR=Math.hypot(Math.max(ox,w-ox),Math.max(oy,h-oy))*1.18;
  const dur=780;
  const t0=performance.now();

  const drawRipple=now=>{
   st.raf=0;
   const p=Math.min(1,(now-t0)/dur);
   // Fast viscous surge out from cover art, gentle settle at far top-right corner
   const ease=1-Math.pow(1-p,2.85);
   const outerR=maxR*(0.06+1.16*ease);
   const feather=Math.max(44,maxR*(0.28-0.06*ease));
   const innerR=Math.max(0,outerR-feather);

   ictx.save();
   ictx.globalCompositeOperation='source-over';
   ictx.clearRect(0,0,w,h);
   ictx.drawImage(srcCanvas,0,0);

   // Subtle luminous liquid crest along the expanding color wavefront
   if(p>0.03&&p<0.93){
    const crestAlpha=0.22*Math.sin(p*Math.PI);
    ictx.save();
    ictx.globalCompositeOperation='screen';
    ictx.translate(ox,oy);
    ictx.scale(1.12,0.94);
    const cg=ictx.createRadialGradient(0,0,Math.max(0,outerR*0.64),0,0,outerR*1.04);
    cg.addColorStop(0,'rgba(255,255,255,0)');
    cg.addColorStop(0.58,`rgba(190,238,255,${(crestAlpha*0.75).toFixed(3)})`);
    cg.addColorStop(0.82,`rgba(255,255,255,${crestAlpha.toFixed(3)})`);
    cg.addColorStop(1,'rgba(255,255,255,0)');
    ictx.fillStyle=cg;
    ictx.fillRect(-ox-40,-oy-40,w+80,h+80);
    ictx.restore();
   }

   // Feathered elliptical liquid reveal mask expanding from dock cover art
   if(p<1){
    ictx.globalCompositeOperation='destination-in';
    ictx.translate(ox,oy);
    ictx.scale(1.12,0.94);
    const mg=ictx.createRadialGradient(0,0,innerR,0,0,Math.max(innerR+2,outerR));
    mg.addColorStop(0,'rgba(0,0,0,1)');
    mg.addColorStop(0.55,'rgba(0,0,0,0.88)');
    mg.addColorStop(1,'rgba(0,0,0,0)');
    ictx.fillStyle=mg;
    ictx.fillRect(-ox-40,-oy-40,w+80,h+80);
   }
   ictx.restore();

   if(p>=1){
    ictx.globalCompositeOperation='source-over';
    ictx.clearRect(0,0,w,h);
    ictx.drawImage(srcCanvas,0,0);
    incoming.className='ag-bg-layer ag-bg-live';
    incoming.style.opacity='1';
    incoming.style.transform='translateZ(0) scale(1.085)';
    outgoing.className='ag-bg-layer';
    outgoing.style.opacity='0';
    return;
   }
   st.raf=requestAnimationFrame(drawRipple);
  };
  drawRipple(t0);

  st.hasFirst=true;
  host.dataset.agArt='1';
  host.classList.add('ag-canvas-art');
  if(!isCinema)triggerTrackRimWave(false);
  else triggerTrackRimWave(true);
 }

 window.__agSyncCinemaBg=host=>{
  if(!host||!cache.src)return;
  if(host.parentElement?.closest(cinemaSel))return;
  ensureCinemaCache();
  blitStage(host,true,false);
 };

 function clearGhost(){clearTimeout(hold);shadow?.remove();shadow=null}
 function bridge(){
  if(shadow||!box||!painted||document.hidden||reduce.matches||!dock?.isConnected)return;
  shadow=document.createElement('span');
  shadow.className='ag-previous-cover';shadow.setAttribute('aria-hidden','true');
  Object.assign(shadow.style,box,{backgroundImage:'url('+JSON.stringify(painted)+')'});
  dock.append(shadow);
  hold=setTimeout(clearGhost,1700);
 }
 function paint(){
  timer=0;
  if(!ready||ready===painted||!photo?.isConnected||source(photo)!==ready)return;
  const first=!painted;
  const root=document.querySelector(rootSel);
  const cins=[...document.querySelectorAll(cinemaSel)].filter(el=>!el.parentElement?.closest(cinemaSel));
  syncCacheSize(root);
  prepareSrcPad(photo);
  cache.src=ready;
  cache.cinemaReadyFor='';
  clearTimeout(cache.cinemaIdle);
  // Run ONLY 1 blur pass for the visible surface; defer Cinema blur until idle so track skips stay ultra-light!
  renderBlurSinglePass(cache.home,'blur(9px) saturate(143%) brightness(.73)');
  if(root)blitStage(root,false,!first);
  if(cins.length){
   ensureCinemaCache();
   for(const cin of cins)blitStage(cin,true,!first);
  }else{
   const srcToken=ready;
   cache.cinemaIdle=setTimeout(()=>{
    if(cache.src!==srcToken||document.hidden)return;
    if(typeof requestIdleCallback==='function')requestIdleCallback(()=>{if(cache.src===srcToken&&!__agMoving)ensureCinemaCache()},{timeout:1500});
    else ensureCinemaCache();
   },900);
  }
  painted=ready;
  if(!document.hidden&&!reduce.matches)timer=setTimeout(paint,650);
 }
 async function sync(){
  queued=false;
  const img=find(),src=source(img);
  if(!img||!src||!img.complete||!img.naturalWidth){
   generation++;ready='';photo=null;bridge();return;
  }
  if(img===photo&&src===ready)return;
  const token=++generation;
  if(src!==painted)bridge();
  try{await img.decode()}catch{if(!img.naturalWidth)return}
  if(token!==generation||!img.isConnected||source(img)!==src||img!==find())return;
  const changed=!!painted&&src!==painted;
  photo=img;ready=src;
  const r=img.getBoundingClientRect(),d=dock.getBoundingClientRect();
  if(r.width>16&&r.height>16){
   box={left:r.left-d.left+'px',top:r.top-d.top+'px',width:r.width+'px',height:r.height+'px',borderRadius:getComputedStyle(img).borderRadius};
   if(innerWidth>0&&innerHeight>0){
    originNorm.x=Math.max(0.015,Math.min(0.25,(r.left+r.width*0.5)/innerWidth));
    originNorm.y=Math.max(0.75,Math.min(0.98,(r.top+r.height*0.5)/innerHeight));
   }
  }
  if(shadow){
   const old=shadow;shadow=null;clearTimeout(hold);
   const alpha=getComputedStyle(old).opacity;old.style.animation='none';
   const a=old.animate([
    {opacity:alpha,transform:'scale(1)'},
    {opacity:0,transform:'scale(.88)'}
   ],{duration:220,easing:'cubic-bezier(.4,0,.8,.6)'});
   a.oncancel=a.onfinish=()=>old.remove();
  }
  if(changed&&!reduce.matches&&!document.hidden){
   img.animate([
    {transform:'scale(.86)',opacity:.35},
    {transform:'scale(1.045)',opacity:1,offset:.56},
    {transform:'scale(1)',opacity:1}
   ],{id:'ag-cover-drop',duration:360,easing:'cubic-bezier(.16,.84,.26,1)'});
   if(box&&dock?.isConnected){
    const glint=document.createElement('span');
    glint.className='ag-cover-glint';glint.setAttribute('aria-hidden','true');
    Object.assign(glint.style,box);
    dock.append(glint);
    setTimeout(()=>glint.remove(),470);
   }
  }
  if(!timer){if(changed&&!reduce.matches&&!document.hidden)timer=setTimeout(paint,45);else paint()}
 }
 function enqueue(){if(!queued){queued=true;queueMicrotask(sync)}}
 const observer=new MutationObserver(records=>{
  for(const r of records){
   if(r.type==='attributes'||(photo&&!photo.isConnected)){enqueue();return}
   for(const el of r.addedNodes)if(el.nodeType===1&&(el.tagName==='IMG'||el.querySelector('img'))){enqueue();return}
  }
 });
 function attach(){
  const next=document.querySelector(bar);
  if(next===dock)return;
  observer.disconnect();clearGhost();generation++;photo=null;ready='';dock=next;
  if(!dock)return;
  observer.observe(dock,{childList:true,subtree:true,attributes:true,attributeFilter:['src','srcset']});
  enqueue();
 }
 document.addEventListener('load',e=>{
  if(e.target instanceof HTMLImageElement&&e.target.closest(bar)){attach();enqueue()}
 },true);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)clearGhost();else{attach();enqueue()}});
 attach();
 let bootTries=0;
 const bootTimer=setInterval(()=>{
  if(!dock)attach();
  else if(!painted)enqueue();
  if((dock&&painted)||++bootTries>40)clearInterval(bootTimer);
 },450);
})();

let __agMoving=false;

function refreshPanels(){
 const changes=[];
 for(const pane of document.querySelectorAll('.yQCyOSVcMCen_NJKPHB6,.s8fIIxwITjOk1aFOxhPv,.R1kU6b2KxZc8FWfbYf3m')){
  const minWidth=pane.clientWidth*.8;
  const main=pane.classList.contains('R1kU6b2KxZc8FWfbYf3m');
  function scan(parent,n){
   if(!n)return;
   for(let el=parent.firstElementChild;el;el=el.nextElementSibling){
    if(el.classList.contains('ag-rim')||el.classList.contains('ag-bg-stage')||el.classList.contains('ag-fluid-bg')||el.classList.contains('ag-fluid-rim'))continue;
    if(el.clientWidth<minWidth)continue;
    const height=el.clientHeight;
    if(height<140)continue;
    const style=getComputedStyle(el);
    const pos=style.position, bg=style.backgroundColor, image=style.backgroundImage;
    if(main && pos==='absolute' && height<450 && !el.dataset.agMasked &&
       (style.zIndex==='-1'||bg!=='rgba(0, 0, 0, 0)'||image.includes('gradient')) &&
       el.textContent.trim()===''&&!el.querySelector('img,video,button')){
     changes.push(el,'mask-image','linear-gradient(#000c,transparent)');
     el.dataset.agMasked='1';
    }
    if(pos==='fixed'||el.getAttribute('role')==='dialog')continue;
    if(bg==='rgb(18, 18, 18)'||bg==='rgb(0, 0, 0)'||bg==='rgb(24, 24, 24)')
     changes.push(el,'background-color','transparent');
    if(image.includes('linear-gradient')&&image.includes('rgb(18, 18, 18)'))
     changes.push(el,'background-image','none');
    if(el.firstElementChild&&!el.matches('[data-testid=home-page] section'))scan(el,n-1);
   }
  }
  scan(pane,9);
 }
 for(let i=0;i<changes.length;i+=3)changes[i].style.setProperty(changes[i+1],changes[i+2],'important');
}
;(()=>{
 let pending=0;
 function schedule(delay=420){
  if(document.hidden||pending)return;
  pending=setTimeout(()=>{
   pending=0;
   if(document.hidden)return;
   if(__agMoving||document.documentElement.hasAttribute('data-transition')){schedule(420);return}
   if(typeof requestIdleCallback==='function')requestIdleCallback(()=>{if(!__agMoving&&!document.hidden)refreshPanels()},{timeout:600});
   else refreshPanels();
  },delay);
 }
 function attach(){
  const root=document.querySelector('.LiEjwLua6RNBCvlysAT2');if(!root)return false;
  const dock=root.querySelector('.XvuTwlgQRqJ5NnVLN9ZH');
  if(dock)new ResizeObserver(()=>{
   const s=getComputedStyle(dock);
   const h=dock.offsetHeight+parseFloat(s.marginTop)+parseFloat(s.marginBottom)+parseFloat(getComputedStyle(root).rowGap);
   if(h>44&&h<200)root.style.setProperty('--ag-dock',h+'px');
  }).observe(dock);
  const watcher=new MutationObserver(events=>{
   if(pending||document.hidden)return;
   for(const event of events){
    for(const el of event.addedNodes){
     if(el.nodeType===1 && !el.classList?.contains('ag-rim') && !el.classList?.contains('ag-bg-stage') &&
        (el.matches('main,aside,section,[role=main],.s8fIIxwITjOk1aFOxhPv,.R1kU6b2KxZc8FWfbYf3m')||(el.firstElementChild&&el.querySelector('main,aside,section,[role=main]')))){schedule();return}
    }
   }
  });
  watcher.observe(root,{childList:true,subtree:true});
  document.addEventListener('visibilitychange',()=>schedule());
  window.addEventListener('popstate',()=>schedule());
  schedule(220);setTimeout(()=>schedule(220),2000);return true;
 }
 let tries=0;const t=setInterval(()=>{if(attach()||++tries>60)clearInterval(t)},500);
})();

// Native window controls (macOS traffic lights + menu toggle)
;(()=>{
 function platform(){
  for(const el of document.querySelectorAll('.LiEjwLua6RNBCvlysAT2,.Ho539Cb0LwVdYEIDfHCW, .XvuTwlgQRqJ5NnVLN9ZH button, .ws7Ot73sFktQB_mQQuAs')){
   let f=el[Object.keys(el).find(k=>k.startsWith('__reactFiber'))];
   for(;f;f=f.return){
    const v=f.memoizedProps?.value;
    for(const p of [v,v?.platform,v?.Platform,f.memoizedProps?.platform,v?.container?.platform]){
     if(!p||typeof p!=='object')continue;
     if(typeof p.getRegistry==='function'){
      try{
       const reg=p.getRegistry();
       const resolve=name=>reg.resolve([...reg._map.keys()].find(k=>k?.description===name)||Symbol.for(name));
       const NativeAPI=resolve('NativeAPI'),FocusMainWindowAPI=resolve('FocusMainWindowAPI');
       if(NativeAPI&&FocusMainWindowAPI)return {NativeAPI,FocusMainWindowAPI,SettingsAPI:p.getSettingsAPI?.()};
      }catch{}
     }
     if(p.NativeAPI&&p.FocusMainWindowAPI)return p;
     if(p.getNativeAPI&&p.getFocusMainWindowAPI)return {NativeAPI:p.getNativeAPI(),FocusMainWindowAPI:p.getFocusMainWindowAPI(),SettingsAPI:p.getSettingsAPI?.()};
    }
   }
  }
 }
 let tries=0;
 const timer=setInterval(async()=>{
  const root=document.querySelector('.LiEjwLua6RNBCvlysAT2'); if(!root)return;
  const p=platform(),n=p?.NativeAPI,w=p?.FocusMainWindowAPI?._windowStateClient;
  if(!w?.setWindowState||!n?.setWindowButtonsVisibility||!w?.closeWindow){if(++tries>24)clearInterval(timer);return}
  clearInterval(timer);
  const box=document.createElement('div');box.id='glassLights';box.hidden=true;
  const restore=()=>{document.getElementById('glassMenu')?.remove();box.remove();n.setWindowButtonsVisibility(true);n._updateUiClient?.updateTitlebarHeight({height:64})};
  const add=(label,color,mark,act)=>{
   const b=document.createElement('button');b.title=label;b.setAttribute('aria-label',label);b.dataset.mark=mark;b.style.setProperty('--light',color);
   b.onclick=async()=>{try{await act()}catch{restore()}};box.append(b);
  };
  add('Close','#ff605c','×',async()=>await p.SettingsAPI?.startupBehaviour?.closeToTray?.getValue?.()?w.setWindowState({state:4}):w.closeWindow({}));
  add('Minimize','#ffbf36','−',()=>w.setWindowState({state:3}));
  add('Maximize / Restore','#32d65f','+',async()=>w.setWindowState({state:(await w.getWindowState({})).state===2?1:2}));
  root.append(box);
  const menu=document.createElement('button');
  menu.id='glassMenu';menu.textContent='•••';menu.title='Tampilkan menu bawaan Spotify selama 12 detik';menu.hidden=true;
  root.append(menu);
  if(window.__agSyncChrome)window.__agSyncChrome();
  let back;
  const nativeMenu=async()=>{
   if(!box.isConnected||box.hidden)return;
   try{
    await n.setWindowButtonsVisibility(true);
    await n._updateUiClient?.updateTitlebarHeight({height:64});
    box.hidden=menu.hidden=true;
    clearTimeout(back);
    back=setTimeout(async()=>{
     try{
      await n.setWindowButtonsVisibility(false);
      await n._updateUiClient?.updateTitlebarHeight({height:1});
      box.hidden=menu.hidden=false;
     }catch{menu.remove();restore()}
    },12000);
   }catch{menu.remove();restore()}
  };
  menu.onclick=nativeMenu;
  try{
   await w.getWindowState({});await n.setWindowButtonsVisibility(false);await n._updateUiClient?.updateTitlebarHeight({height:1});box.hidden=menu.hidden=false;
   if(window.__agSyncChrome)window.__agSyncChrome();
   document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&box.isConnected)n.setWindowButtonsVisibility(false)});
  }catch{restore()}
 },700);
})();

// Scroll header progressive water-blur backdrop (Home/Playlist + Right Sidebar NPV/Queue)
;(()=>{
 document.addEventListener('scroll',e=>{
  const t=e.target;
  if(!(t instanceof Element))return;
  const view=t.closest?.('.R1kU6b2KxZc8FWfbYf3m');
  if(view){
   const bar=view.querySelector('.OeQr9Kgv_77LWAFpdeNl');
   if(!bar)return;
   if(t.clientWidth<view.clientWidth*.8||t.clientHeight<200)return;
   const sc=Math.max(0,Math.min(1,(t.scrollTop-16)/64));
   const scrolled=sc>0.02;
   if(scrolled)bar.style.setProperty('--ag-sc',sc.toFixed(3));
   else bar.style.removeProperty('--ag-sc');
   if(bar.classList.contains('ag-scrolled')!==scrolled)bar.classList.toggle('ag-scrolled',scrolled);
   return;
  }
  const rp=t.closest?.('.s8fIIxwITjOk1aFOxhPv');
  if(rp){
   const hdr=rp.querySelector('._qEwikUlZSIdhG1eHl6y');
   if(!hdr)return;
   if(t.clientWidth<rp.clientWidth*.6||t.clientHeight<160)return;
   const sc=Math.max(0,Math.min(1,t.scrollTop/44));
   const scrolled=sc>0.02;
   if(scrolled)hdr.style.setProperty('--ag-sc',sc.toFixed(3));
   else hdr.style.removeProperty('--ag-sc');
   if(hdr.classList.contains('ag-scrolled')!==scrolled)hdr.classList.toggle('ag-scrolled',scrolled);
  }
 },true);
})();

// Rims (with Micro-Glide Spotlight), Targeted Chrome Sync, Queue+Lyrics Instant Fit, & Unified Liquid Glass Engine
;(()=>{
 const panels='.R1kU6b2KxZc8FWfbYf3m,.s8fIIxwITjOk1aFOxhPv,.yQCyOSVcMCen_NJKPHB6,.XvuTwlgQRqJ5NnVLN9ZH,.WDGCR4wjBcw7jSoDr1ei';
 const rims=new WeakMap(),still=matchMedia('(prefers-reduced-motion: reduce)');
 function add(){
  for(const host of document.querySelectorAll(panels)){
   if(rims.get(host)?.isConnected)continue;
   const rim=document.createElement('span');rim.className='ag-rim';rim.setAttribute('aria-hidden','true');host.append(rim);rims.set(host,rim);
  }
 }
 // Micro-glide hover spotlight + Viscous Liquid Hover Caustic (--hx/--hy):
 // Single rAF loop, snaps on entry, glides smoothly with optical inertia, 0 CPU at rest & 0 residual state!
 const liqSel='.e-101111-legacy-box--interactive,.e-101111-list-row--interactive,.iO1nWrndFrd3tfsctZuX,._SQhMlB19pObg9TDyK4g,[data-testid="tracklist-row"],.CcRlyOo0u4fhd31I7iZq,[role="menuitem"],.ATzSlFakPhgCcp6m2wgQ [role="option"],.e-101111-dropdown-link,.e-101111-legacy-chip';
 let glideRaf=0,lastClientX=0,lastClientY=0,left=0,active=null,activeHost=null,currX=0,targetX=0;
 let liqEl=null,liqLeft=0,liqTop=0,liqW=1,liqH=1,liqX=50,liqY=50,liqTX=50,liqTY=50;
 const liqClean=new WeakMap();
 function clearLiqHover(immediate){
  if(!liqEl)return;
  const old=liqEl;
  liqEl=null;
  clearTimeout(liqClean.get(old));
  if(immediate){
   old.classList.remove('ag-lh');
   old.style.removeProperty('--hx');
   old.style.removeProperty('--hy');
   liqClean.delete(old);
   return;
  }
  // Keep .ag-lh & --hx/--hy alive during the 440ms dissolve-out so the mist & blur fade out right where the cursor left!
  liqClean.set(old,setTimeout(()=>{
   old.classList.remove('ag-lh');
   old.style.removeProperty('--hx');
   old.style.removeProperty('--hy');
   liqClean.delete(old);
  },480));
 }
 function stepGlide(){
  glideRaf=0;
  if(__agMoving||document.hidden){
   active?.classList.remove('ag-rim-gliding');
   clearLiqHover(true);
   return;
  }
  let more=false;
  if(active&&active.isConnected){
   const diff=targetX-currX;
   if(Math.abs(diff)<0.55){
    currX=targetX;
    active.style.setProperty('--shine',Math.round(currX)+'px');
    active.classList.remove('ag-rim-gliding');
   }else{
    currX+=diff*0.36;
    active.style.setProperty('--shine',Math.round(currX)+'px');
    more=true;
   }
  }
  if(liqEl&&liqEl.isConnected){
   const dx=liqTX-liqX,dy=liqTY-liqY;
   if(Math.abs(dx)<0.35&&Math.abs(dy)<0.35){
    liqX=liqTX;liqY=liqTY;
   }else{
    liqX+=dx*0.20;liqY+=dy*0.20;
    more=true;
   }
   liqEl.style.setProperty('--hx',liqX.toFixed(1)+'%');
   liqEl.style.setProperty('--hy',liqY.toFixed(1)+'%');
  }else if(liqEl){
   clearLiqHover(true);
  }
  if(more)glideRaf=requestAnimationFrame(stepGlide);
 }
 function syncShineToPointer(host){
  if(!host||still.matches)return;
  const rim=rims.get(host);if(!rim)return;
  left=host.getBoundingClientRect().left;
  const x=Math.round(lastClientX-left-77);
  active=rim;activeHost=host;currX=targetX=x;
  rim.style.setProperty('--shine',x+'px');
 }
 document.addEventListener('pointermove',e=>{
  lastClientX=e.clientX;lastClientY=e.clientY;
  if(document.hidden||still.matches||__agMoving||document.documentElement.hasAttribute('data-transition')||!(e.target instanceof Element))return;
  let needRaf=false;
  const host=e.target.closest(panels),rim=rims.get(host);
  if(!rim){
   if(active){active.classList.remove('ag-rim-gliding');active=null;activeHost=null}
  }else if(active!==rim){
   active?.classList.remove('ag-rim-gliding');
   left=host.getBoundingClientRect().left;
   active=rim;activeHost=host;
   currX=targetX=Math.round(e.clientX-left-77);
   rim.style.setProperty('--shine',currX+'px');
  }else{
   targetX=Math.round(e.clientX-left-77);
   if(Math.abs(targetX-currX)>=0.6){
    rim.classList.add('ag-rim-gliding');
    needRaf=true;
   }
  }
  const item=e.target.closest(liqSel);
  if(!item){
   clearLiqHover();
  }else if(item!==liqEl){
   clearLiqHover(false);
   clearTimeout(liqClean.get(item));liqClean.delete(item);
   const r=item.getBoundingClientRect();
   if(r.width>8&&r.height>8){
    liqEl=item;liqLeft=r.left;liqTop=r.top;liqW=r.width;liqH=r.height;
    liqEl.classList.add('ag-lh');
    liqX=liqTX=Math.max(4,Math.min(96,((e.clientX-liqLeft)/liqW)*100));
    liqY=liqTY=Math.max(4,Math.min(96,((e.clientY-liqTop)/liqH)*100));
    liqEl.style.setProperty('--hx',liqX.toFixed(1)+'%');
    liqEl.style.setProperty('--hy',liqY.toFixed(1)+'%');
   }
  }else{
   liqTX=Math.max(4,Math.min(96,((e.clientX-liqLeft)/liqW)*100));
   liqTY=Math.max(4,Math.min(96,((e.clientY-liqTop)/liqH)*100));
   if(Math.abs(liqTX-liqX)>=0.4||Math.abs(liqTY-liqY)>=0.4)needRaf=true;
  }
  if(needRaf&&!glideRaf)glideRaf=requestAnimationFrame(stepGlide);
 },{passive:true});
 document.addEventListener('pointerleave',()=>{clearLiqHover(false)});
 document.addEventListener('scroll',()=>{if(liqEl)clearLiqHover(true)},{capture:true,passive:true});
 window.addEventListener('resize',()=>{active=null;activeHost=null;clearLiqHover(true)});

 const start=()=>{
  const root=document.querySelector('.LiEjwLua6RNBCvlysAT2');
  if(!root)return false;

  const library='.yQCyOSVcMCen_NJKPHB6',main='.R1kU6b2KxZc8FWfbYf3m',rightSel='.s8fIIxwITjOk1aFOxhPv';
  const cinema='.WDGCR4wjBcw7jSoDr1ei,.bqyjjRCBJEN5LJ13mPoV,.wtCMUhX_QmNKSCghbq4h,[data-testid="lyrics-container"]';
  const moving=new Map();
  let held=false,side=null,sideNav=null,rightPane=null,width=0,windowWidth=innerWidth,inCinema;

  // Persistent dual-plane Liquid Glass canvases (body BEHIND nav at 1x CSS px, Fresnel rim ABOVE nav at <=1.5x)
  // Fixed backing buffer -> ZERO VRAM reallocations during rapid open/close!
  const fxBg=document.createElement('canvas');
  fxBg.className='ag-fluid-bg';fxBg.setAttribute('aria-hidden','true');
  const fxRim=document.createElement('canvas');
  fxRim.className='ag-fluid-rim';fxRim.setAttribute('aria-hidden','true');
  root.append(fxBg,fxRim);
  const bgCtx=fxBg.getContext('2d'),rimCtx=fxRim.getContext('2d');

  const fluid={
   raf:0,active:false,lastT:0,t0:0,tElapsed:0,
   xCenter:0,vCenter:0,
   xCorner:0,vCorner:0,
   targetW:0,startW:0,dir:1,
   sideEl:null,navEl:null,mainEl:null,homeAnim:null,
   sideLeft:0,sideTop:0,sideH:0,viewW:0,mainLeft:0,
   expanding:true,fxW:0,fxH:0,bgDpr:1,rimDpr:1,
   covered:false,
   cacheH:0,cacheW:0,baseGrad:null,perimGrad:null,leftGrad:null,rightGrad:null
  };

  function resetFluidDOM(){
   if(fluid.raf){cancelAnimationFrame(fluid.raf);fluid.raf=0}
   const sEl=fluid.sideEl;
   fluid.active=false;
   __agMoving=moving.size>0;
   if(sEl){
    sEl.style.transform='';
    sEl.style.transformOrigin='';
    // Micro-settle hover spotlight: snap --shine to live cursor first, then gently bloom back in!
    syncShineToPointer(sEl);
    sEl.classList.add('ag-rim-settle');
    sEl.classList.remove('ag-morphing','ag-morph-over');
    requestAnimationFrame(()=>sEl.classList.remove('ag-rim-settle'));
   }
   if(fluid.navEl){
    fluid.navEl.style.transform='';
    fluid.navEl.style.transformOrigin='';
    fluid.navEl.style.opacity='';
   }
   if(fluid.homeAnim){fluid.homeAnim.cancel();fluid.homeAnim=null}
   if(fluid.mainEl){
    fluid.mainEl.classList.remove('ag-home-reflow');
    fluid.mainEl.style.transform='';
    fluid.mainEl.style.transformOrigin='';
   }
   fxBg.classList.remove('ag-fx-on','ag-over');
   fxRim.classList.remove('ag-fx-on');
   if(bgCtx&&fxBg.width)bgCtx.clearRect(0,0,fxBg.width,fxBg.height);
   if(rimCtx&&fxRim.width)rimCtx.clearRect(0,0,fxRim.width,fxRim.height);
  }

  function stop(){
   for(const a of moving.values())a.cancel();
   moving.clear();
   clearLiqHover(true);
   resetFluidDOM();
  }

  function allowed(){
   return !document.hidden&&!held&&!still.matches&&!document.documentElement.hasAttribute('data-transition');
  }

  function flow(el,id,frames,duration,easing){
   if(!el?.animate)return;
   moving.get(el)?.cancel();
   __agMoving=true;
   const a=el.animate(frames,{id:'ag-'+id,duration,easing:easing||'cubic-bezier(.22,.55,.22,1)',fill:'backwards'});
   moving.set(el,a);
   a.oncancel=a.onfinish=()=>{
    if(moving.get(el)===a)moving.delete(el);
    __agMoving=fluid.active||moving.size>0;
   };
  }

  const smoothstep=t=>{const c=t<0?0:t>1?1:t;return c*c*(3-2*c)};

  // Trace ONE unbroken organic Liquid Glass panel silhouette:
  // Crisp 21px left/top/bottom corners + curved Bezier right edge (convex dome on expand, concave suction on collapse!)
  function traceLiquidPanel(ctx,xLeft,y0,xEdge,xTip,h,r,insetPx){
   const pad=insetPx||0;
   const xl=xLeft+pad,yt=y0+pad,yb=y0+h-pad,ym=y0+h*0.5;
   const xe=Math.max(xl+r*2,xEdge-pad);
   const xt=Math.max(xl+r+6,xTip-pad);
   const cr=Math.max(4,r-pad);
   const shoulder=(yb-yt)*0.27;

   ctx.beginPath();
   ctx.moveTo(xl+cr,yt);
   ctx.lineTo(xe-cr,yt);
   ctx.quadraticCurveTo(xe,yt,xe,yt+cr);
   ctx.bezierCurveTo(xe,yt+cr+shoulder*0.58,xt,ym-shoulder*0.86,xt,ym);
   ctx.bezierCurveTo(xt,ym+shoulder*0.86,xe,yb-cr-shoulder*0.58,xe,yb-cr);
   ctx.quadraticCurveTo(xe,yb,xe-cr,yb);
   ctx.lineTo(xl+cr,yb);
   ctx.quadraticCurveTo(xl,yb,xl,yb-cr);
   ctx.lineTo(xl,yt+cr);
   ctx.quadraticCurveTo(xl,yt,xl+cr,yt);
   ctx.closePath();
  }

  function traceFrontArc(ctx,y0,h,r,xEdge,xTip,ox){
   const ym=y0+h*0.5,shoulder=h*0.27;
   ctx.beginPath();
   ctx.moveTo(xEdge-r*0.9,y0+0.6);
   ctx.quadraticCurveTo(xEdge+ox,y0+0.6,xEdge+ox,y0+r);
   ctx.bezierCurveTo(xEdge+ox,y0+r+shoulder*0.58,xTip+ox,ym-shoulder*0.86,xTip+ox,ym);
   ctx.bezierCurveTo(xTip+ox,ym+shoulder*0.86,xEdge+ox,y0+h-r-shoulder*0.58,xEdge+ox,y0+h-r);
   ctx.quadraticCurveTo(xEdge+ox,y0+h-0.6,xEdge-r*0.9,y0+h-0.6);
  }

  function ensureStaticGradients(xLeft,y0,h){
   if(fluid.cacheH===h&&fluid.perimGrad)return;
   fluid.cacheH=h;
   // Perimeter vertical sheen matching resting --ag-p-edge + .ag-rim
   const pg=rimCtx.createLinearGradient(0,y0,0,y0+h);
   pg.addColorStop(0,'rgba(255, 255, 255, 0.68)');
   pg.addColorStop(0.06,'rgba(235, 246, 255, 0.24)');
   pg.addColorStop(0.94,'rgba(182, 232, 255, 0.22)');
   pg.addColorStop(1,'rgba(206, 238, 255, 0.42)');
   fluid.perimGrad=pg;
  }

  // Render BOTH planes ultra-light (<0.22ms total on GPU!):
  // 1) fxBg (1x CSS px): unified frosted glass body + subtle organic refraction caustics
  // 2) fxRim (<=1.5x): 100% resting-matched perimeter + BOTH top-left & bottom-right elliptical corner glows +
  //    micro-animated caustic (attack ramp-in -> vertical sweep from apex -> calm settle back into resting rim!)
  function drawUnifiedLiquidGlass(xCorner,xTipRel,h,bulge,velNorm,expanding){
   if(!bgCtx||!rimCtx)return;
   const bgDpr=fluid.bgDpr,rimDpr=fluid.rimDpr,cw=fluid.fxW,ch=fluid.fxH;
   const padX=16,padY=16,r=21;
   const xLeft=padX,y0=padY,ym=y0+h*0.5;
   const xEdge=xLeft+Math.max(r*2,xCorner);
   const xTip=xLeft+Math.max(r+14,xTipRel);
   const panelW=Math.max(r*2,xEdge-xLeft);
   const maxRight=Math.max(xEdge,xTip);

   // Micro-animation lighting envelope: smooth attack (85ms) + apex-outward vertical sweep (210ms)
   const attack=smoothstep(fluid.tElapsed/0.085);
   const sweep=0.22+0.78*smoothstep(fluid.tElapsed/0.21);
   const rawEnergy=Math.min(1,Math.max(Math.abs(bulge)/24,velNorm*0.76));
   const energy=rawEnergy*attack;
   const ySpanTop=Math.max(0.0,0.5-0.5*sweep);
   const ySpanBot=Math.min(1.0,0.5+0.5*sweep);
   const yMidTop=0.5-0.26*sweep;
   const yMidBot=0.5+0.26*sweep;

   ensureStaticGradients(xLeft,y0,h);

   // === PLANE 1: UNIFIED LIQUID GLASS BODY (1x CSS px -> 56-75% fewer pixels!) ===
   bgCtx.setTransform(bgDpr,0,0,bgDpr,0,0);
   bgCtx.clearRect(0,0,cw,ch);
   bgCtx.save();
   traceLiquidPanel(bgCtx,xLeft,y0+4,xEdge+1,xTip+1,h,r,0);
   bgCtx.strokeStyle='rgba(0, 0, 0, 0.15)';
   bgCtx.lineWidth=9;
   bgCtx.stroke();

   traceLiquidPanel(bgCtx,xLeft,y0,xEdge,xTip,h,r,0);
   bgCtx.fillStyle='rgba(5, 11, 24, 0.63)'; // exact match to #050b18a1
   bgCtx.fill();

   bgCtx.clip();

   // Base 142deg translucent glass sheen (identical to resting panel!)
   const baseGrad=bgCtx.createLinearGradient(xLeft,y0,maxRight,y0+h);
   baseGrad.addColorStop(0,'rgba(231, 247, 255, 0.145)');
   baseGrad.addColorStop(0.32,'rgba(255, 255, 255, 0.016)');
   baseGrad.addColorStop(0.66,'rgba(255, 255, 255, 0)');
   baseGrad.addColorStop(1,'rgba(223, 234, 255, 0.08)');
   bgCtx.fillStyle=baseGrad;
   bgCtx.fillRect(xLeft,y0,maxRight-xLeft+4,h);

   // Subtle curved internal water-light caustics (soft Apple Liquid Glass, zero hard flash!)
   if(energy>0.015){
    const causticR=Math.max(68,Math.min(175,Math.abs(bulge)*2.1+72));
    const focalX=xTip-(expanding?20:14);
    const waveGrad=bgCtx.createRadialGradient(focalX,ym,6,focalX-10,ym,causticR);
    waveGrad.addColorStop(0,`rgba(226, 249, 255, ${(0.21*energy).toFixed(3)})`);
    waveGrad.addColorStop(0.42,`rgba(145, 224, 255, ${(0.10*energy).toFixed(3)})`);
    waveGrad.addColorStop(1,'rgba(145, 224, 255, 0)');
    bgCtx.fillStyle=waveGrad;
    bgCtx.fillRect(xLeft,y0,maxRight-xLeft+4,h);

    bgCtx.lineCap='round';
    const bandGrad=bgCtx.createLinearGradient(0,y0,0,y0+h);
    bandGrad.addColorStop(ySpanTop,'rgba(175, 232, 255, 0)');
    bandGrad.addColorStop(0.5,`rgba(220, 248, 255, ${(0.15*energy).toFixed(3)})`);
    bandGrad.addColorStop(ySpanBot,'rgba(175, 232, 255, 0)');
    traceFrontArc(bgCtx,y0,h,r,xEdge,xTip,-7);
    bgCtx.lineWidth=18;
    bgCtx.strokeStyle=bandGrad;
    bgCtx.stroke();
   }
   bgCtx.restore();

   // === PLANE 2: 100% RESTING-MATCHED FRESNEL RIM + MICRO-ANIMATED CAUSTIC SWEEP ===
   rimCtx.setTransform(rimDpr,0,0,rimDpr,0,0);
   rimCtx.clearRect(0,0,cw,ch);
   rimCtx.save();

   // 2a. Full unified perimeter border (matches resting --ag-p-edge + .ag-rim seamlessly!)
   traceLiquidPanel(rimCtx,xLeft,y0,xEdge,xTip,h,r,0.5);
   rimCtx.lineWidth=1.1;
   rimCtx.strokeStyle=fluid.perimGrad;
   rimCtx.stroke();

   // Subtle warm left highlight (#ffe0c332) & cool cyan right highlight (#9feaff30) matching resting .ag-rim
   rimCtx.beginPath();
   rimCtx.moveTo(xLeft+0.8,y0+r);
   rimCtx.lineTo(xLeft+0.8,y0+h-r);
   rimCtx.strokeStyle='rgba(255, 224, 195, 0.19)';
   rimCtx.lineWidth=1;
   rimCtx.stroke();

   traceFrontArc(rimCtx,y0,h,r,xEdge,xTip,-0.6);
   rimCtx.strokeStyle='rgba(159, 234, 255, 0.21)';
   rimCtx.lineWidth=1;
   rimCtx.stroke();

   // 2b. BOTH resting elliptical corner pools (Top-Left 160x19 @ 11% 0% AND Bottom-Right 135x17 @ 89% 100%!)
   // -> ZERO pop / ZERO dark bottom-right corner jump on handoff!
   rimCtx.save();
   traceLiquidPanel(rimCtx,xLeft,y0,xEdge,xTip,h,r,0.5);
   rimCtx.clip();

   // Top-left white specular ellipse (#fff6)
   rimCtx.save();
   const tlX=xLeft+panelW*0.11;
   rimCtx.translate(tlX,y0);
   rimCtx.scale(1,19/160);
   const topPool=rimCtx.createRadialGradient(0,0,0,0,0,160);
   topPool.addColorStop(0,'rgba(255, 255, 255, 0.40)');
   topPool.addColorStop(1,'rgba(255, 255, 255, 0)');
   rimCtx.fillStyle=topPool;
   rimCtx.fillRect(-165,-165,330,330);
   rimCtx.restore();

   // Bottom-right aqua specular ellipse (#baeaff4a)
   rimCtx.save();
   const brX=xLeft+panelW*0.89;
   rimCtx.translate(brX,y0+h);
   rimCtx.scale(1,17/135);
   const botPool=rimCtx.createRadialGradient(0,0,0,0,0,135);
   botPool.addColorStop(0,'rgba(186, 234, 255, 0.29)');
   botPool.addColorStop(1,'rgba(186, 234, 255, 0)');
   rimCtx.fillStyle=botPool;
   rimCtx.fillRect(-140,-140,280,280);
   rimCtx.restore();

   rimCtx.restore();

   // 2c. Micro-animated Fresnel caustic crest: grows smoothly from apex & sweeps outward along curve!
   if(energy>0.015){
    rimCtx.lineCap='round';
    const aqua=rimCtx.createLinearGradient(0,y0,0,y0+h);
    aqua.addColorStop(ySpanTop,'rgba(145, 228, 255, 0)');
    aqua.addColorStop(yMidTop,`rgba(155, 238, 255, ${(0.24*energy).toFixed(3)})`);
    aqua.addColorStop(0.5,`rgba(165, 240, 255, ${(0.38*energy).toFixed(3)})`);
    aqua.addColorStop(yMidBot,`rgba(155, 238, 255, ${(0.24*energy).toFixed(3)})`);
    aqua.addColorStop(ySpanBot,'rgba(145, 228, 255, 0)');
    traceFrontArc(rimCtx,y0,h,r,xEdge,xTip,-1.4);
    rimCtx.lineWidth=4.2;
    rimCtx.strokeStyle=aqua;
    rimCtx.stroke();

    const prism=rimCtx.createLinearGradient(0,y0,0,y0+h);
    prism.addColorStop(ySpanTop,'rgba(215, 200, 255, 0)');
    prism.addColorStop(0.5,`rgba(220, 205, 255, ${(0.22*energy).toFixed(3)})`);
    prism.addColorStop(ySpanBot,'rgba(215, 200, 255, 0)');
    traceFrontArc(rimCtx,y0,h,r,xEdge,xTip,-3.6);
    rimCtx.lineWidth=1.8;
    rimCtx.strokeStyle=prism;
    rimCtx.stroke();

    const crest=rimCtx.createLinearGradient(0,y0,0,y0+h);
    crest.addColorStop(ySpanTop,'rgba(255, 255, 255, 0)');
    crest.addColorStop(yMidTop,`rgba(255, 255, 255, ${(0.48*energy).toFixed(3)})`);
    crest.addColorStop(0.5,`rgba(255, 255, 255, ${(0.68*energy).toFixed(3)})`);
    crest.addColorStop(yMidBot,`rgba(255, 255, 255, ${(0.48*energy).toFixed(3)})`);
    crest.addColorStop(ySpanBot,'rgba(255, 255, 255, 0)');
    traceFrontArc(rimCtx,y0,h,r,xEdge,xTip,-0.3);
    rimCtx.lineWidth=1.5;
    rimCtx.strokeStyle=crest;
    rimCtx.stroke();
   }
   rimCtx.restore();
  }

  function stepFluid(now){
   fluid.raf=0;
   if(!fluid.active||!fluid.sideEl?.isConnected){resetFluidDOM();return}
   const dt=Math.min(0.032,Math.max(0.004,(now-fluid.lastT)/1000));
   fluid.lastT=now;
   fluid.tElapsed+=dt;

   const target=fluid.targetW;
   const kCenter=fluid.expanding?185:225;
   const dCenter=fluid.expanding?18.6:23.0;
   const kCorner=fluid.expanding?125:155;
   const dCorner=fluid.expanding?19.4:22.4;

   const aCenter=kCenter*(target-fluid.xCenter)-dCenter*fluid.vCenter;
   fluid.vCenter+=aCenter*dt;
   fluid.xCenter+=fluid.vCenter*dt;

   const cornerTarget=target*0.72+fluid.xCenter*0.28;
   const aCorner=kCorner*(cornerTarget-fluid.xCorner)-dCorner*fluid.vCorner;
   fluid.vCorner+=aCorner*dt;
   fluid.xCorner+=fluid.vCorner*dt;

   const rawBulge=(fluid.xCenter-fluid.xCorner)*1.46;
   const clampedBulge=Math.max(-62,Math.min(72,rawBulge));
   const maxTip=fluid.expanding?(target+5.5):(fluid.startW+8);
   const xTipRel=Math.min(maxTip,Math.max(35,fluid.xCorner+clampedBulge));

   const outside=fluid.dir>0?'left center':'right center';

   if(fluid.expanding){
    const clipW=Math.min(target,Math.max(24,fluid.xCorner));
    const s=Math.max(0.14,Math.min(1,clipW/target));
    fluid.sideEl.style.transformOrigin=outside;
    fluid.sideEl.style.transform=`translateZ(0) scaleX(${s.toFixed(5)})`;
    if(fluid.navEl){
     const inv=1/s;
     const prog=Math.max(0,Math.min(1,(fluid.xCorner-fluid.startW)/Math.max(1,target-fluid.startW)));
     const glide=(1-prog)*-10;
     fluid.navEl.style.transformOrigin=outside;
     fluid.navEl.style.transform=`translate3d(${glide.toFixed(2)}px,0,0) scaleX(${inv.toFixed(5)})`;
     fluid.navEl.style.opacity=(0.28+0.72*Math.min(1,prog*1.38)).toFixed(3);
    }
   }else{
    fluid.sideEl.style.transform='';
    if(fluid.navEl){
     const prog=Math.max(0,Math.min(1,(fluid.startW-fluid.xCorner)/Math.max(1,fluid.startW-target)));
     fluid.navEl.style.transform=`translate3d(${((1-prog)*6).toFixed(2)}px,0,0)`;
     fluid.navEl.style.opacity=(0.55+0.45*prog).toFixed(3);
    }
   }

   const velNorm=Math.min(1,(Math.abs(fluid.vCenter)+Math.abs(fluid.vCorner))/1250);
   drawUnifiedLiquidGlass(fluid.xCorner,xTipRel,fluid.sideH,xTipRel-fluid.xCorner,velNorm,fluid.expanding);

   const done=(now-fluid.t0>720)||((fluid.tElapsed>0.12)&&Math.abs(target-fluid.xCenter)<0.4&&Math.abs(target-fluid.xCorner)<0.4&&Math.abs(fluid.vCenter)<6&&Math.abs(fluid.vCorner)<6);
   if(done){
    resetFluidDOM();
    return;
   }
   fluid.raf=requestAnimationFrame(stepFluid);
  }

  function launchFluid(w,old,view){
   const dir=document.dir==='rtl'?-1:1;
   // READ ALL GEOMETRY FIRST (ZERO DOM writes before reads!)
   const sideLeft=side.offsetLeft,sideTop=side.offsetTop,sideH=side.offsetHeight;
   const viewW=view.offsetWidth,mainLeft=view.offsetLeft;
   const nav=(sideNav&&sideNav.isConnected&&sideNav.parentElement===side)?sideNav:(sideNav=side.querySelector(':scope > nav'));

   const startW=fluid.active?fluid.xCorner:old;
   const startCenter=fluid.active?fluid.xCenter:old;
   const prevVCenter=fluid.active?fluid.vCenter:0;
   const prevVCorner=fluid.active?fluid.vCorner:0;

   const expanding=w>startW;
   const bgDpr=1;
   const rimDpr=Math.min(1.5,devicePixelRatio||1);
   // Fixed minimum buffer width (>=460px) -> ZERO VRAM reallocations when rapidly toggling 72 <-> 280px!
   const needW=Math.ceil(Math.max(w,startW)+112);
   const fxW=Math.max(fluid.fxW||0,needW,460);
   const fxH=Math.ceil(sideH+32);

   // WRITES ONLY AFTER ALL READS!
   if(fluid.raf){cancelAnimationFrame(fluid.raf);fluid.raf=0}
   if(fluid.homeAnim){fluid.homeAnim.cancel();fluid.homeAnim=null}
   clearLiqHover(true);
   fluid.active=true;
   fluid.t0=performance.now();
   fluid.tElapsed=0;
   __agMoving=true;
   fluid.dir=dir;
   fluid.startW=startW;
   fluid.targetW=w;
   fluid.xCorner=startW;
   fluid.xCenter=startCenter;
   fluid.vCenter=prevVCenter+(expanding?540:-580);
   fluid.vCorner=prevVCorner;
   fluid.sideEl=side;
   fluid.navEl=nav;
   fluid.mainEl=view;
   fluid.sideLeft=sideLeft;
   fluid.sideTop=sideTop;
   fluid.sideH=sideH;
   fluid.viewW=viewW;
   fluid.mainLeft=mainLeft;
   fluid.expanding=expanding;
   fluid.bgDpr=bgDpr;
   fluid.rimDpr=rimDpr;
   fluid.fxW=fxW;
   fluid.fxH=fxH;

   const bgPW=Math.round(fxW*bgDpr),bgPH=Math.round(fxH*bgDpr);
   if(fxBg.width!==bgPW||fxBg.height!==bgPH){
    fxBg.width=bgPW;fxBg.height=bgPH;
    fxBg.style.width=fxW+'px';fxBg.style.height=fxH+'px';
   }
   const rimPW=Math.round(fxW*rimDpr),rimPH=Math.round(fxH*rimDpr);
   if(fxRim.width!==rimPW||fxRim.height!==rimPH){
    fxRim.width=rimPW;fxRim.height=rimPH;
    fxRim.style.width=fxW+'px';fxRim.style.height=fxH+'px';
   }
   const posTx=`translate3d(${sideLeft-16}px,${sideTop-16}px,0)`;
   fxBg.style.transform=posTx;
   fxRim.style.transform=posTx;
   fxBg.classList.add('ag-fx-on');
   fxRim.classList.add('ag-fx-on');

   side.classList.add('ag-morphing');
   if(!expanding){
    side.classList.add('ag-morph-over');
    fxBg.classList.add('ag-over');
   }else{
    side.classList.remove('ag-morph-over');
    fxBg.classList.remove('ag-over');
   }

   // Calm single-direction Home settle: outer glass frame stays rock-solid (ZERO jitter/shake!),
   // inner card transitions pause during React column-count reflow, & inner view glides cleanly in 1 direction!
   view.classList.add('ag-home-reflow');
   const homeInner=view.querySelector('.main-view-container');
   if(homeInner&&!fluid.covered&&!still.matches&&!document.hidden){
    const dx=(expanding?-7:7)*dir;
    const ha=homeInner.animate([
     {opacity:.88,transform:`translate3d(${dx}px,0,0)`},
     {opacity:.96,transform:`translate3d(${(dx*0.28).toFixed(1)}px,0,0)`,offset:.45},
     {opacity:1,transform:'translate3d(0,0,0)'}
    ],{id:'ag-home-settle',duration:expanding?320:295,easing:'cubic-bezier(.22,1,.36,1)'});
    fluid.homeAnim=ha;
    ha.onfinish=ha.oncancel=()=>{if(fluid.homeAnim===ha)fluid.homeAnim=null};
   }

   fluid.lastT=performance.now()-16;
   stepFluid(performance.now());
  }

  function syncCovered(){
   if(!side?.isConnected||document.documentElement.hasAttribute('data-transition'))return;
   const behind=root.querySelector(main);
   let shouldCover=false;
   if(behind&&width&&behind.offsetWidth&&side.offsetParent===behind.offsetParent){
    const overlap=Math.min(side.offsetLeft+width,behind.offsetLeft+behind.offsetWidth)-Math.max(side.offsetLeft,behind.offsetLeft);
    shouldCover=overlap>24;
   }
   if(behind&&fluid.covered!==shouldCover){
    fluid.covered=shouldCover;
    behind.classList.toggle('ag-covered',shouldCover);
   }
  }

  // Instant Queue / non-NPV right-sidebar pin detection (watches ONLY rightPane & top wrapper + panel shell!)
  let panelEl=null,rightWrap=null;
  function syncRightPin(){
   const hidden=document.documentElement.getAttribute('data-right-sidebar-hidden')==='true';
   const wrap=rightPane?.firstElementChild||null;
   if(wrap!==rightWrap){
    rightWrapObs.disconnect();
    rightWrap=wrap;
    if(rightWrap)rightWrapObs.observe(rightWrap,{childList:true});
   }
   const p=rightPane?.isConnected?rightPane.querySelector('#Desktop_PanelContainer_Id,.O0MZSUp_yexnPKPQJupJ'):null;
   if(p!==panelEl){
    panelClassObs.disconnect();
    panelEl=p;
    if(panelEl)panelClassObs.observe(panelEl,{attributes:true,attributeFilter:['class']});
   }
   const pinned=!hidden&&!document.fullscreenElement&&!!(panelEl&&panelEl.classList.contains('O0MZSUp_yexnPKPQJupJ'));
   root.classList.toggle('ag-rs-pinned',pinned);
   if(pinned)root.dataset.agRsPinned='1';else delete root.dataset.agRsPinned;
  }
  const panelClassObs=new MutationObserver(syncRightPin);
  const rightWrapObs=new MutationObserver(syncRightPin);
  const rightObs=new MutationObserver(syncRightPin);
  new MutationObserver(()=>{
   const tr=document.documentElement.getAttribute('data-transition');
   syncRightPin();
   if(tr==='cinema-library'){
    // Release ag-covered immediately when returning from wide so Home is visible during collapse transition!
    if(fluid.covered){
     const m=root.querySelector(main);
     if(m){m.classList.remove('ag-covered');fluid.covered=false}
    }
   }else if(!tr){
    requestAnimationFrame(syncCovered);
   }
  }).observe(document.documentElement,{attributes:true,attributeFilter:['data-transition','data-right-sidebar-hidden']});

  const watch=new ResizeObserver(entries=>{
   const e=entries.find(v=>v.target===side);
   if(!e)return;
   const old=width,w=e.borderBoxSize?.[0]?.inlineSize??e.contentRect.width;
   const resized=windowWidth!==innerWidth;
   windowWidth=innerWidth;width=w;active=null;activeHost=null;
   if(resized){fluid.fxW=0;fluid.cacheH=0}

   // NEVER force layout reads or toggle .ag-covered mid ViewTransition capture!
   if(document.documentElement.hasAttribute('data-transition')){
    if(held||resized)stop();
    return;
   }
   syncCovered();
   if(held||resized){stop();return}
   if(!old||!w||inCinema||!allowed()||Math.abs(old-w)<28)return;
   const behind=root.querySelector(main);
   if(!behind||behind.offsetWidth<120)return;
   launchFluid(w,old,behind);
  });

  // Cinema height resize (auto-hide controls)
  let cinemaHost,previous;
  const cinemaSize=new ResizeObserver(()=>{
   const el=cinemaHost;
   if(!el||!el.isConnected)return;
   const last=previous;
   previous={top:el.offsetTop,height:el.offsetHeight,width:innerWidth,win:innerHeight};
   if(!last||!previous.height||!last.height||!allowed()||last.width!==innerWidth||last.win!==innerHeight)return;
   if(Math.abs(last.height-previous.height)<28)return;
   const y=last.top-previous.top;
   const scale=last.height/previous.height;
   flow(el,'cinema-size',[
    {transformOrigin:'center top',scale:'1 '+scale,translate:'0 '+y+'px'},
    {transformOrigin:'center top',scale:'1 1',translate:'0 0'}
   ],300);
  });

  // Targeted chrome sync (ONLY 4 chrome elements — NEVER touch the 3 huge content panels!)
  function syncChrome(){
   const cin=root.querySelector('.WDGCR4wjBcw7jSoDr1ei');
   if(cin&&!cin.querySelector(':scope > .ag-bg-stage')&&window.__agSyncCinemaBg)window.__agSyncCinemaBg(cin);
   const alt=root.querySelector('.Dm_tXf4_OMK2m7UbfxgV.i7X8RVjZPy66Kx0dUHIK');
   const hideAll=!!(cin?.classList.contains('YtT1oBJ3pomfrOqSKbku')||alt);
   const hideDock=!!cin?.classList.contains('YtT1oBJ3pomfrOqSKbku');
   const isPolish=!inCinema;
   const topBar=root.querySelector('.Ho539Cb0LwVdYEIDfHCW');
   const dockEl=root.querySelector('.XvuTwlgQRqJ5NnVLN9ZH');
   const lights=document.getElementById('glassLights');
   const menu=document.getElementById('glassMenu');

   for(const el of [topBar,dockEl,lights,menu]){
    if(el)el.classList.toggle('ag-p',isPolish);
   }
   for(const el of [topBar,lights,menu]){
    if(el)el.classList.toggle('ag-hide-ctrl',hideAll);
   }
   if(dockEl){
    dockEl.classList.toggle('ag-cinema-dock',!!cin);
    dockEl.classList.toggle('ag-hide-dock',hideDock);
    dockEl.classList.toggle('ag-hide-ctrl',hideAll&&!cin);
   }
  }
  window.__agSyncChrome=syncChrome;

  const cinemaClassObs=new MutationObserver(syncChrome);

  document.addEventListener('pointerdown',()=>{held=true},true);
  for(const evt of ['pointerup','pointercancel'])document.addEventListener(evt,()=>{held=false},true);
  window.addEventListener('blur',()=>{held=false;stop()});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  document.addEventListener('fullscreenchange',syncRightPin);
  still.addEventListener('change',stop);

  function syncMotion(){
   const next=root.querySelector(library),layer=root.querySelector(cinema),rp=root.querySelector(rightSel);
   if(next!==side){
    watch.disconnect();
    const m=root.querySelector(main);
    if(m&&fluid.covered){m.classList.remove('ag-covered');fluid.covered=false}
    side=next;sideNav=null;width=side?side.offsetWidth:0;active=null;activeHost=null;
    if(side)watch.observe(side);
   }
   if(rp!==rightPane){
    rightObs.disconnect();rightWrapObs.disconnect();panelClassObs.disconnect();panelEl=null;rightWrap=null;
    rightPane=rp;
    if(rightPane)rightObs.observe(rightPane,{childList:true});
   }
   syncRightPin();
   if(cinemaHost!==layer){
    cinemaSize.disconnect();cinemaClassObs.disconnect();
    cinemaHost=layer;previous=null;
    if(layer){
     cinemaSize.observe(layer);
     cinemaClassObs.observe(layer,{attributes:true,attributeFilter:['class']});
     if(window.__agSyncCinemaBg)window.__agSyncCinemaBg(layer);
    }
   }
   const changed=inCinema!==undefined&&inCinema!==!!layer;
   inCinema=!!layer;
   syncChrome();
   if(!changed)return;
   stop();
   if(!allowed())return;
   const el=layer||root.querySelector(main);
   flow(el,layer?'lyrics':'return',[
    {opacity:.22,translate:layer?'0 22px':'0 -14px',scale:layer?'.962 .942':'.978 .986'},
    {opacity:1,translate:'0 0',scale:'1.005 1.005',offset:.78},
    {opacity:1,translate:'0 0',scale:'1 1'}
   ],layer?460:380,'cubic-bezier(.18,.78,.22,1)');
  }

  const syncRims=()=>{syncMotion();add()};
  syncRims();new MutationObserver(syncRims).observe(root,{childList:true});
  return true;
 };
 let tries=0;const timer=setInterval(()=>{if(start()||++tries>60)clearInterval(timer)},350);
})();
