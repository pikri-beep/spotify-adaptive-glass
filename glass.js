(()=>{
 let last="",side=false;
 function sync(){
  const img=document.querySelector('.XvuTwlgQRqJ5NnVLN9ZH [data-testid="now-playing-widget"] img, .XvuTwlgQRqJ5NnVLN9ZH img, [data-testid="now-playing-bar"] img');
  const src=img?.currentSrc||img?.src;
  if(!src||!img.naturalWidth||src===last)return;
  const css=document.documentElement.style;
  last=src;side=!side;
  css.setProperty(side?'--art-a':'--art-b','url('+JSON.stringify(src)+')');
  css.setProperty('--alpha-a',side?'1':'0');
  css.setProperty('--alpha-b',side?'0':'1');
 }
 document.addEventListener('load',e=>{if(e.target instanceof HTMLImageElement && e.target.closest('.XvuTwlgQRqJ5NnVLN9ZH'))sync()},true);
 document.addEventListener('visibilitychange',sync); sync();setTimeout(sync,2500);
})();

function refreshPanels(){
 for(const pane of document.querySelectorAll('.yQCyOSVcMCen_NJKPHB6,.s8fIIxwITjOk1aFOxhPv,.R1kU6b2KxZc8FWfbYf3m')){
 const scan=(parent,n)=>{
 if(!n)return;
 for(const el of parent.children){
 if(el.clientWidth<pane.clientWidth*.8||el.clientHeight<140)continue;
  const s=getComputedStyle(el);
 if(pane.classList.contains('R1kU6b2KxZc8FWfbYf3m')&&s.position==='absolute'&&el.clientHeight<450&&el.textContent.trim()===''&&!el.querySelector('img,video,button')&&(s.zIndex==='-1'||s.backgroundColor!=='rgba(0, 0, 0, 0)'||s.backgroundImage.includes('gradient'))){
 el.style.setProperty('mask-image','linear-gradient(#000c,transparent)','important');
 }
 if(s.position==='fixed'||el.getAttribute('role')==='dialog')continue;
 if(['rgb(18, 18, 18)','rgb(0, 0, 0)','rgb(24, 24, 24)'].includes(s.backgroundColor))el.style.setProperty('background-color','transparent','important');
 if(s.backgroundImage.includes('linear-gradient')&&s.backgroundImage.includes('rgb(18, 18, 18)'))el.style.setProperty('background-image','none','important');
 scan(el,n-1);
 }};
 scan(pane,9);
 }
}
;(()=>{
 let pending=0;
 function schedule(){if(document.hidden||pending)return;pending=setTimeout(()=>{pending=0;refreshPanels()},180)}
 function attach(){
 const root=document.querySelector('.LiEjwLua6RNBCvlysAT2');if(!root)return false;
 const dock=root.querySelector('.XvuTwlgQRqJ5NnVLN9ZH');
 if(dock)new ResizeObserver(()=>{
 const s=getComputedStyle(dock);
 const h=dock.offsetHeight+parseFloat(s.marginTop)+parseFloat(s.marginBottom)+parseFloat(getComputedStyle(root).rowGap);
 if(h>44&&h<200)root.style.setProperty('--ag-dock',h+'px')
 }).observe(dock);
 const watcher=new MutationObserver(events=>{
 for(const event of events){
 for(const el of event.addedNodes){
 if(el.nodeType===1 && (el.matches('main,aside,section,[role=main],.s8fIIxwITjOk1aFOxhPv,.R1kU6b2KxZc8FWfbYf3m')||el.querySelector('main,aside,section,[role=main]'))){schedule();return}
 }
 }
 });
 watcher.observe(root,{childList:true,subtree:true});
 document.addEventListener('visibilitychange',schedule);window.addEventListener('popstate',schedule);
 schedule();setTimeout(schedule,2000);return true
 }
 let tries=0;const t=setInterval(()=>{if(attach()||++tries>60)clearInterval(t)},500)
})();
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
 const restore=()=>{document.getElementById("glassMenu")?.remove();box.remove();n.setWindowButtonsVisibility(true);n._updateUiClient?.updateTitlebarHeight({height:64})};
 const add=(label,color,mark,act)=>{
 const b=document.createElement('button');b.title=label;b.setAttribute('aria-label',label);b.dataset.mark=mark;b.style.setProperty('--light',color);
 b.onclick=async()=>{try{await act()}catch{restore()}};box.append(b)};
 add('Close','#ff605c','×',async()=>await p.SettingsAPI?.startupBehaviour?.closeToTray?.getValue?.()?w.setWindowState({state:4}):w.closeWindow({}));
 add('Minimize','#ffbf36','−',()=>w.setWindowState({state:3}));
 add('Maximize / Restore','#32d65f','+',async()=>w.setWindowState({state:(await w.getWindowState({})).state===2?1:2}));
  root.append(box);
 const menu=document.createElement('button');
 menu.id='glassMenu';menu.textContent='•••';menu.title='Tampilkan menu bawaan Spotify selama 12 detik';menu.hidden=true;
 root.append(menu);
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
 try{await w.getWindowState({});await n.setWindowButtonsVisibility(false);await n._updateUiClient?.updateTitlebarHeight({height:1});box.hidden=menu.hidden=false;
 document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&box.isConnected)n.setWindowButtonsVisibility(false)});
 }catch{restore()}
 },700);
})();







;(()=>{
 document.addEventListener('scroll',e=>{
 const view=e.target.closest?.('.R1kU6b2KxZc8FWfbYf3m');
 if(!view||e.target.clientWidth<view.clientWidth*.8||e.target.clientHeight<200)return;
 const bar=view.querySelector('.OeQr9Kgv_77LWAFpdeNl');
 if(bar)bar.classList.toggle('ag-scrolled',e.target.scrollTop>110);
 },true)
})();
;(()=>{
 const panels='.R1kU6b2KxZc8FWfbYf3m,.s8fIIxwITjOk1aFOxhPv,.yQCyOSVcMCen_NJKPHB6,.XvuTwlgQRqJ5NnVLN9ZH,.WDGCR4wjBcw7jSoDr1ei';
 const rims=new WeakMap(),still=matchMedia('(prefers-reduced-motion: reduce)');
 function add(){
 for(const host of document.querySelectorAll(panels)){
 if(rims.get(host)?.isConnected)continue;
 const rim=document.createElement('span');rim.className='ag-rim';rim.setAttribute('aria-hidden','true');host.append(rim);rims.set(host,rim)
 }
 }
 let frame=0,point,left,active,prev;
 document.addEventListener('pointermove',e=>{
 if(still.matches||!(e.target instanceof Element))return;
 point=e;if(frame)return;
 frame=requestAnimationFrame(()=>{
 frame=0;const host=point.target.closest(panels),rim=rims.get(host);if(!rim)return;
 if(active!==rim){left=host.getBoundingClientRect().left;active=rim;prev=null}
 const x=8*Math.round((point.clientX-left-77)/8);
 if(prev!==x){rim.style.setProperty('--shine',x+'px');prev=x}
 })
 },{passive:true});
 window.addEventListener('resize',()=>{active=null});
 const start=()=>{
 const root=document.querySelector('.LiEjwLua6RNBCvlysAT2');
 if(!root)return false;
 add();new MutationObserver(add).observe(root,{childList:true});
 return true
 };
 let tries=0;const timer=setInterval(()=>{if(start()||++tries>60)clearInterval(timer)},350);
})();
