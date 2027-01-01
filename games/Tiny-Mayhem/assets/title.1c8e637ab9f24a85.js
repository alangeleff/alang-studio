/* Splash, Tap to play and the menu music. The music keeps its place on the same beat grid as the game's own,
   so the game can pick the song up exactly where the menu leaves it. */
(()=>{
 const html=document.documentElement,splash=document.getElementById('splash17'),gate=document.getElementById('gate17');
 const seen=html.classList.contains('seen17');
 gate.firstElementChild.textContent=matchMedia('(hover:hover) and (pointer:fine)').matches?'Click to play':'Tap to play';
 const done=()=>{if(!splash.classList.contains('go17')){splash.classList.add('go17');setTimeout(()=>splash.remove(),360);gate.focus({preventScroll:true});try{sessionStorage.setItem('tm-splash','1')}catch{}}};
 if(seen){splash.remove();gate.focus({preventScroll:true})}
 else{setTimeout(done,Math.max(0,1650-(performance.now()-(window.splash17||0))));splash.addEventListener('pointerup',done)}

 const THEME='house',BEAT=23263/48000,A=31*BEAT,B=159*BEAT,VOL=.5,dir='/games/Tiny-Mayhem/audio/';
 let ctx=null,g,src=null,t0=0,given=false,ease=.12,was=-1;
 const file=fetch(dir+THEME+'.mp3').then(r=>{if(!r.ok)throw Error(r.status);return r.arrayBuffer()});file.catch(()=>{});
 function unlock(){
  if(ctx){if(ctx.state!=='running'&&!document.hidden)ctx.resume().catch(()=>{});return}
  try{ctx=new (window.AudioContext||window.webkitAudioContext)();g=ctx.createGain();g.gain.value=0;g.connect(ctx.destination);ctx.resume().catch(()=>{})}catch{ctx=null;return}
  file.then(b=>new Promise((y,n)=>{const p=ctx.decodeAudioData(b,y,n);if(p&&p.catch)p.catch(n)})).then(b=>{
   src=ctx.createBufferSource();src.buffer=b;src.loop=true;src.loopStart=A;src.loopEnd=B;src.connect(g);t0=ctx.currentTime+.06;src.start(t0)
  }).catch(e=>console.warn('Menu music could not load',e))
 }
 // seconds into the song right now, or -1 when the menu music is not running
 const pos=()=>{if(!src||ctx.state!=='running')return -1;const p=ctx.currentTime-t0;return p<0?-1:p<B?p:A+(p-A)%(B-A)};
 window.tmMenu={pos,take(t){given=true;ease=t||.12},unlocked:()=>!!ctx&&ctx.state==='running',state:()=>({pos:pos(),gain:g?.gain.value,given,ctx:ctx?.state})};
 setInterval(()=>{
  if(!ctx||!src)return;if(view!=='playing')given=false;
  const v=!book.audio||given?0:view==='playing'?VOL*.72:VOL;
  if(v!==was){const n=ctx.currentTime;g.gain.cancelScheduledValues(n);g.gain.setValueAtTime(g.gain.value,n);g.gain.setTargetAtTime(v,n,given?ease:was<0?.05:.3);was=v}
 },60);
 document.addEventListener('visibilitychange',()=>{if(ctx){if(document.hidden)ctx.suspend().catch(()=>{});else ctx.resume().catch(()=>{})}});
 for(const e of ['pointerup','touchend','keydown'])addEventListener(e,()=>{if(ctx)unlock()},true);
 gate.addEventListener('click',()=>{
  unlock();gate.remove();html.classList.remove('gate17');html.classList.add('open17');setTimeout(()=>html.classList.remove('open17'),720)
 },{once:true})
})();
