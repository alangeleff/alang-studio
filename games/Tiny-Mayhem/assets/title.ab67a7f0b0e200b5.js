/* Splash, Tap to play and the menu music. */
(()=>{
 const html=document.documentElement,splash=document.getElementById('splash17'),gate=document.getElementById('gate17');
 const seen=html.classList.contains('seen17');
 gate.firstElementChild.textContent=matchMedia('(hover:hover) and (pointer:fine)').matches?'Click to play':'Tap to play';
 const done=()=>{if(!splash.classList.contains('go17')){splash.classList.add('go17');setTimeout(()=>splash.remove(),360);gate.focus({preventScroll:true});try{sessionStorage.setItem('tm-splash','1')}catch{}}};
 if(seen){splash.remove();gate.focus({preventScroll:true})}
 else{setTimeout(done,Math.max(0,1650-(performance.now()-(window.splash17||0))));splash.addEventListener('pointerup',done)}

 // The menu has its own song: June's lullaby grown up. It plays once from the top, then loops from the rest at 22.17 s.
 const THEME='menu_theme',A=22.17,B=138.63,VOL=.5,dir='/games/Tiny-Mayhem/audio/';
 let ctx=null,g,src=null,busy=false,given=false,ease=.3,was=-1,drop=0;
 const get=()=>fetch(dir+THEME+'.mp3').then(r=>{if(!r.ok)throw Error(r.status);return r.arrayBuffer()});
 let file=get();file.catch(()=>{});
 function start(){
  if(src||busy)return;busy=true;const f=file||get();file=null;
  f.then(b=>new Promise((y,n)=>{const p=ctx.decodeAudioData(b,y,n);if(p&&p.catch)p.catch(n)})).then(b=>{
   busy=false;if(given)return;src=ctx.createBufferSource();src.buffer=b;src.loop=true;src.loopStart=A;src.loopEnd=B;src.connect(g);src.start(ctx.currentTime+.06);was=-1
  }).catch(e=>{console.warn('Menu music could not load',e);setTimeout(()=>busy=false,8000)})
 }
 function unlock(){
  if(ctx){if(ctx.state!=='running'&&!document.hidden)ctx.resume().catch(()=>{});return}
  try{ctx=new (window.AudioContext||window.webkitAudioContext)();g=ctx.createGain();g.gain.value=0;g.connect(ctx.destination);ctx.resume().catch(()=>{})}catch{ctx=null;return}
  start()
 }
 // the game calls take() when its own sound is ready; the song fades, then its memory is given back
 window.tmMenu={take(t){given=true;ease=t||.3;drop=performance.now()+ease*6000},unlocked:()=>!!ctx&&ctx.state==='running',state:()=>({on:!!src,gain:g?.gain.value,given,ctx:ctx?.state})};
 setInterval(()=>{
  if(!ctx)return;if(view!=='playing')given=false;
  if(given){if(src&&performance.now()>drop&&was===0){src.stop();src.disconnect();src=null}}
  else if(!src)start();
  if(!src)return;
  const v=!book.audio||given?0:view==='playing'?VOL*.72:VOL;
  if(v!==was){const n=ctx.currentTime;g.gain.cancelScheduledValues(n);g.gain.setValueAtTime(g.gain.value,n);g.gain.setTargetAtTime(v,n,given?ease:was<0?.05:.3);was=v}
 },60);
 document.addEventListener('visibilitychange',()=>{if(ctx){if(document.hidden)ctx.suspend().catch(()=>{});else ctx.resume().catch(()=>{})}});
 for(const e of ['pointerup','touchend','keydown'])addEventListener(e,()=>{if(ctx)unlock()},true);
 gate.addEventListener('click',()=>{
  unlock();gate.remove();html.classList.remove('gate17');html.classList.add('open17');setTimeout(()=>html.classList.remove('open17'),720)
 },{once:true})
})();
