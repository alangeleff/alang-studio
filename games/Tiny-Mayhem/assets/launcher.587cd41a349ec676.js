
'use strict';
const faces=["/games/Tiny-Mayhem/assets/astro.bb4cbb78932f1692.webp", "/games/Tiny-Mayhem/assets/rags.064002a3d953020b.webp", "/games/Tiny-Mayhem/assets/kage.3e999975ef09457f.webp"],gamePage=document.getElementById('shell').dataset.game;
const $=k=>document.getElementById(k),names=['Astro','Rags','Kage'],colors=['var(--tm-star)','#ff98a5','#8c9aff'];
const paths={
 story:'<path d="M6 8q10-3 18 3 10-6 18-3v32q-8-3-18 1-9-4-18-1Z" fill="var(--tm-antenna)"/><path d="M4 6q11-3 20 4 9-7 20-4v29q-9-3-20 3-12-6-20-3Z" fill="var(--tm-cream)"/><path d="M24 10v27M29 15l9-2m-9 9 9-2m-9 9 9-2"/><path d="m14 14 2.5 4.2 4.5.8-3 3.6.7 5-4.7-2.3-4 1.9.7-4.7-3-4 4.6-.4Z" fill="var(--tm-star)"/>',
 free:'<path d="M6 18 1 8l15-3 3 11" fill="var(--tm-antenna)"/><circle cx="30" cy="13" r="9" fill="var(--tm-star)"/><path d="M8 18h32v24H8z" fill="#ff8c39"/><path d="M2 17h44l-4 9H6Z" fill="var(--tm-cream)"/><path fill="var(--tm-star)" d="m24 21 3.2 6.1 7 1-5.2 5 .8 6.7-5.8-3.1-6 3.1 1.2-6.7-5.1-5 6.8-1Z"/>',
 speed:'<path d="M20 4h10v5H20zM34 13l6-5 3 4-6 5" fill="var(--tm-cream)"/><circle cx="25" cy="27" r="17" fill="#5bbcef"/><circle cx="25" cy="27" r="13.1" fill="var(--tm-cream)"/><path d="M25 18v9l7 3M2 21h11M0 28h10m-5 7h8"/>',
 data:'<path d="M7 6h27l7 7v29H7Z" fill="#63c6ff"/><path d="M15 6v13h17V6M15 42V27h18v15" fill="var(--tm-cream)"/><path d="M26 10v5M20 33h8"/>',
 back:'<path d="M38 24H9m12-12L9 24l12 12"/>',
 audio:'<path d="M5 17h9L26 7v34L14 31H5Z" fill="var(--tm-midnight)"/><path d="M32 17q6 7 0 14m5-20q13 13 0 26"/>',
 mute:'<path d="M5 17h9L26 7v34L14 31H5Z" fill="var(--tm-midnight)"/><path d="m33 18 11 12m0-12L33 30"/>',
 full:'<path d="M17 6H6v11M31 6h11v11M6 31v11h11m14 0h11V31"/>',
 trash:'<path d="M12 14h24l-2 27H14zM8 14h32M19 8h10M21 21v12M28 21v12"/>',
 star:'<path d="m24 3 6 14 15 1-12 11 3 15-12-8-13 8 3-15L3 18l15-1Z" fill="var(--tm-star)"/>',
 plus:'<circle cx="24" cy="24" r="20" fill="var(--tm-cream)"/><path d="M14 24h20M24 14v20"/>'
};
const svg=k=>'<svg viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="var(--tm-midnight)" stroke-linejoin="round" stroke-linecap="round" stroke-width="'+(['story','free','speed','star'].includes(k)?2.6:3.8)+'">'+paths[k]+'</svg>';
const btn=(act,txt,cl='tag',ext='')=>'<button class="'+cl+'" data-do="'+act+'" '+ext+'>'+txt+'</button>';
const old='tiny-mayhem-v1',key='tiny-mayhem:wish-key:1';
let safe=true,view='home',duration=180,proposed=null,boardId=0;
let book={slots:[null,null,null],scores:{60:[],180:[],300:[]},free:null,audio:true};
try{let rec=JSON.parse(localStorage.getItem(key));if(rec?.slots)book=rec;else book.free=JSON.parse(localStorage.getItem(old));localStorage.setItem(key,JSON.stringify(book))}catch{safe=false}
function warning(){const n=$('notice');n.hidden=safe;n.textContent='Session only • Use Saves to export progress'}
function write(){try{localStorage.setItem(key,JSON.stringify(book));safe=true}catch{safe=false}warning()}
const sound=()=>$('sound').innerHTML=svg(book.audio?'audio':'mute');
function full(){try{const d=document;if(d.fullscreenElement)d.exitFullscreen();else if(d.documentElement.requestFullscreen)d.documentElement.requestFullscreen({navigationUI:'hide'}).catch(()=>{});else d.documentElement.webkitRequestFullscreen?.()}catch{}}
$('data').innerHTML=svg('data')+'Saves';$('full').innerHTML=svg('full');sound();warning();

$('stars').innerHTML=[[36,31],[74,17],[59,19],[43,38],[75,35],[81,32],[49,65],[83,20],[33,14],[68,83]].map(([x,y],i)=>'<i style="left:'+x+'%;top:'+y+'%;animation-delay:'+(-.72*i)+'s"></i>').join('');
$('actions').innerHTML=[['story','Story','The Wish Key'],['free','Free Play','All unlocked'],['speed','Speed Run','Beat the clock']].map(([k,n,s])=>btn(k,svg(k)+'<span>'+n+'<small>'+s+'</small></span>','big')).join('');
const nfmt=n=>Math.floor(n).toLocaleString('en-US');
function page(id,title,inside,back='home'){
 view=id;$('home').inert=true;$('views').hidden=false;
 $('box').innerHTML='<header><h1>'+title+'</h1>'+btn(back,svg('back')+' Back')+'</header>'+inside;
 $('views').scrollTop=0
}
function title(){view='home';$('home').hidden=false;$('views').hidden=true;$('box').replaceChildren();$('home').inert=false;warning();sound()}
function story(){
 page('story','Story <em>•</em> The Wish Key','<div class="grid">'+book.slots.map((a,i)=>{
 const h=a?.stats.heroKit?.i??i,s=a?.stats;
 return '<section class="slot"><b class="badge">Save '+(i+1)+'</b>'+(a?btn('remove'+i,svg('trash'),'remove','aria-label="Delete save '+(i+1)+'"'):'')+
 '<div class="face" style="--col:'+colors[h]+'">'+(a?'<img src="'+faces[h]+'" alt="">':svg('plus'))+'</div><h2>'+(a?names[h]+' • '+(s.final13?'Complete':'Ch. '+(s.chapter13||1)):'New story')+'</h2><p>'+(a?(s.final13?'The wish came true':chapters[(s.chapter13||1)-1]||chapters[0]):'Start in the bedroom')+'</p>'+
 (a?'<div class="meter">'+svg('star')+' '+(a.cleared||0)+(a.cleared===1?' goal':' goals')+' · '+Math.floor((s.playTime13||0)/60)+' min</div>':'')+
 btn('slot'+i,a?'Continue':'Start','solid')+'</section>'}).join('')+'</div><p class="note center">'+(safe?'Each save remembers your progress and last safe area.':'Local saves are unavailable. Export a backup before closing.')+'</p>')
}
const chapters=['The midnight flight','A house of clues','The birthday letter','Under the stairs','The wish engine','One more summer'];
function pick(i){
 page('pick','Choose your <em>hero</em>','<div class="grid pick">'+names.map((n,h)=>'<section class="slot"><div class="face" style="--col:'+colors[h]+'"><img src="'+faces[h]+'" alt=""></div><h2>'+n+'</h2><p>'+['Rocket dash','Puppet spell','Shadow step'][h]+'</p>'+btn('hero'+i+h,'Choose','solid')+'</section>').join('')+'</div><p class="note center">Switch heroes anytime. They share your discoveries.</p>','story')
}
function board(result=null){
 const rows=book.scores[duration];
 const best=result&&rows[0]?.stamp===boardId;
 page('speed',result?(best?'New <em>record!</em>':'Time’s <em>up!</em>'):'Speed <em>Run</em>','<div id="runs"><section>'+
 (result?'<b class="total">'+nfmt(result.score)+'</b><p class="note">'+result.hits+(result.hits===1?' toy hit':' toys hit')+' · '+result.goals+(result.goals===1?' goal':' goals')+' · ×'+result.combo+' best combo</p>':'<h2>Pick your timer</h2><div class="segs">'+[60,180,300].map(n=>btn('time'+n,n/60+' min',n===duration?'on':'')).join('')+'</div><p class="note">All rooms, heroes and toys are open. Smash toys, chain hits and finish goals for bonus points.</p>')+
 '<div class="row" style="justify-content:start">'+btn('run',svg('speed')+(result?'Race again':'Start run'),'solid')+(result?btn('speed','Change time'):'')+'</div></section><section class="board"><h2>Best runs • '+duration/60+' min</h2>'+
 (rows.length?rows.map((r,i)=>'<div class="result '+(result&&boardId===r.stamp?'new':'')+'"><b>'+(i+1)+'</b><img alt="" src="'+faces[r.hero]+'"><span>'+names[r.hero]+' · '+r.goals+(r.goals===1?' goal':' goals')+'</span><b>'+nfmt(r.score)+'</b></div>').join(''):'<p class="note">Your first run sets the record!</p>')+'</section></div>')
}
function backup(msg=''){
 page('data','My <em>saves</em>','<section class="bodycard center"><h2>'+book.slots.filter(Boolean).length+' of 3 story slots used</h2><p class="note">'+(safe?'Autosaves live in this browser.':'This browser is blocking local saves.')+' Export before changing devices, opening a new version or clearing browser data. Backups include Free Play and best runs.</p><div class="row">'+btn('export',svg('data')+'Export backup','solid')+btn('import','Import backup')+'</div><p id="status" class="note"></p></section>');$('status').textContent=msg
}
function confirmBox(head,text,act,label,back){
 page('confirm',head,'<section class="bodycard center"><p class="note">'+text+'</p><div class="row">'+btn(back,'Cancel')+btn(act,label,'solid','style="--c:var(--tm-antenna)"')+'</div></section>',back)
}
function clearGame(){
 const f=$('shell').firstChild;if(f){try{f.contentWindow.stop13?.()}catch{}f.remove()}
 $('shell').hidden=true;$('loading').hidden=true;TM13.ticket=null;title()
}
function start(mode,slot=0,hero=0,tour31=false,bellTest=false){
 const data=bellTest?{stats:{heroKit:{i:0,s:0,c:null},walked17:1,residence26:bellTest>100?bellTest-100:bellTest===43?null:bellTest===28?28:bellTest===26?26:25,humans18:'on'},edition:6}:tour31?null:mode==='story'?book.slots[slot]:mode==='free'?book.free:null;
 const t=TM13.ticket={mode,slot,tour31,bellTest,hero:data?.stats?.heroKit?.i??hero,data,duration,best:book.scores[duration][0]?.score||0,audio:book.audio};
 view='playing';$('views').hidden=true;$('home').hidden=true;$('home').inert=true;
 const loader=$('loading');loader.classList.remove('open');loader.hidden=false;
 $('mascot').src=faces[t.hero];$('loadtext').textContent=['Astro is checking both rocket boots…','Rags is sewing up a loose button…','Kage is sneaking past the cat…'][t.hero];
 if(tour31){$('loadtext').textContent='Getting the tape measure out…';loader.querySelector('.loadHead').textContent='Scale lab'}else if(bellTest){
   $('loadtext').textContent=bellTest>100?'No. '+(bellTest-100)+' Finch Lane · A practice visit with no saves':bellTest===43?'Finch Lane · A practice walk with no saves':'No. '+(bellTest===28?28:bellTest===26?26:25)+' Finch Lane · A practice visit with no saves';
   loader.querySelector('.loadHead').textContent=bellTest>100?'Company':bellTest===43?'Out and About':bellTest===28?'Still Frame':bellTest===26?'Second Look':'Someone’s Home'
 }else loader.querySelector('.loadHead').textContent='Winding up';
 const f=document.createElement('iframe');f.title='Tiny Mayhem';f.allow='fullscreen';
 $('shell').hidden=false;
 requestAnimationFrame(()=>requestAnimationFrame(()=>{if(TM13.ticket!==t)return;f.src=gamePage;
    f.addEventListener('load',()=>{
      if(TM13.ticket!==t)return;
      try {if(f.contentWindow.tinyScriptsReady)return;}catch{}
      TM13.fail('Could not open the game. Check your connection and reload the page.');
    }, {once:true});$('shell').replaceChildren(f)}))
}
const TM13=window.TM13={
 ticket:null,
 audio(on,t){if(t===this.ticket&&!t.tour31&&!t.bellTest&&book.audio!==on){book.audio=on;write()}},
 store(json,t){if(this.ticket!==t||t.tour31||t.bellTest||t.mode==='speed')return;const rec=JSON.parse(json);
  book.audio=rec.soundOn!==false;if(t.mode==='story')book.slots[t.slot]=rec;else book.free=rec;write()},
 ready(t){if(this.ticket!==t)return;
  const f=$('shell').firstChild;
  if(!safe)$('loadtext').textContent='Session only • Use Saves to export';
  setTimeout(()=>{if(this.ticket!==t)return;$('loading').classList.add('open');setTimeout(()=>{
   if(this.ticket!==t)return;$('loading').hidden=true;f.focus();f.contentWindow.go13?.()
  },330)},130)},
 fail(message){$('loading').hidden=true;clearGame();page('fail','Something got stuck','<div class="bodycard"><h2>Could not start Tiny Mayhem</h2><p class="note" id="issue"></p></div>');$('issue').textContent=message},
 home(t){if(this.ticket===t)setTimeout(()=>{if(this.ticket===t)clearGame()},0)},
 finish(r,t){
  if(t!==this.ticket)return;
  boardId=Date.now();r.stamp=boardId;
  const rows=book.scores[t.duration];rows.push(r);rows.sort((a,b)=>b.score-a.score||b.stamp-a.stamp);rows.splice(5);write();clearGame();board(r)
 }
};
window.addEventListener('pagehide',()=>{try{$('shell').firstChild?.contentWindow.snapshot13?.()}catch{}});
document.addEventListener('keydown',e=>{
 if(view==='playing')return;
 if(e.key==='Escape'&&view!=='home'){$('box').querySelector('header button')?.click();if(view==='home')title()}
});
document.addEventListener('click',e=>{
 const k=e.target.closest('[data-do]')?.dataset.do;if(!k||view==='playing')return;
 const i=+(k.slice(-1));
 if(k==='audio'){book.audio=!book.audio;sound();write()}
 else if(k==='home')title();
 else if(k==='full')full();
 else if(k==='free')start('free');
 else if(k==='story')story();
 else if(k==='data')backup();
 else if(k==='speed')board();
 else if(k.startsWith('time')){duration=+k.slice(4);board()}
 else if(k==='run')start('speed');
 else if(k.startsWith('remove'))confirmBox('Delete save '+(i+1)+'?','This removes only this story. You can export a backup first from Saves.','erase'+i,'Delete','story');
 else if(k.startsWith('erase')){book.slots[i]=null;write();story()}
 else if(k.startsWith('slot'))book.slots[i]?start('story',i):pick(i);
 else if(k.startsWith('hero'))start('story',+k[4],i);
 else if(k==='export'){
  const blob=new Blob([JSON.stringify({game:'TinyMayhem13',book})],{type:'application/json'}),a=document.createElement('a');
  a.href=URL.createObjectURL(blob);a.download='Tiny-Mayhem-Saves.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),20000)
 }else if(k==='import'){$('import').value='';$('import').click()}
 else if(k==='apply'&&proposed){book=proposed;proposed=null;write();backup('Backup restored.')}
});
$('import').onchange=async()=>{
 const file=$('import').files[0];if(!file)return;
 try{
  if(file.size>1e6)throw Error();
  const text=await file.text();
  const d=JSON.parse(text,(k,v)=>{if(['__proto__','constructor','prototype'].includes(k)||typeof v==='string'&&/[<>]/.test(v))throw Error();return v}),b=d.book;
  if(d.game!=='TinyMayhem13'||!Array.isArray(b.slots)||b.slots.length!==3||typeof b.audio!=='boolean')throw Error();
  for(const r of [...b.slots,b.free])if(r&&(!r.stats||typeof r.stats!=='object'||!Number.isFinite(r.chaos)||!Number.isInteger(r.stats.heroKit?.i)||!faces[r.stats.heroKit.i]||r.cleared!=null&&!Number.isFinite(r.cleared)))throw Error();
  for(const n of [60,180,300])if(!Array.isArray(b.scores[n])||b.scores[n].length>5||b.scores[n].some(r=>!Number.isFinite(r.score)||!Number.isInteger(r.goals)||!faces[r.hero]))throw Error();
  proposed=b;confirmBox('Restore saves?','Replace all three Story slots, Free Play and best runs with this backup?','apply','Restore','data')
 }catch{backup('Choose a Tiny Mayhem save backup.')}
};

// Five quick taps on the title art. A completely separate, disposable Free Play ticket.
function houseTour31(){
 if(view!=='home'||TM13.ticket)return;
 start('free',0,0,true)
}
let studioTaps31=[];
$('mark14').addEventListener('click',e=>{
 if(view!=='home')return;
 const now=performance.now();
 studioTaps31=studioTaps31.filter(t=>now-t<4000);studioTaps31.push(now);
 if(studioTaps31.length===5){studioTaps31=[];houseTour31()}
});
addEventListener('keydown',e=>{if(!e.repeat&&e.shiftKey&&e.code==='KeyH')houseTour31()});
function company44(n=25){
 if(view==='home'&&!TM13.ticket)start('free',0,0,false,100+n)
}
function walk43(){
 if(view==='home'&&!TM13.ticket)start('free',0,0,false,43)
}
function visitPilot41(){
 if(view==='home'&&!TM13.ticket)start('free',0,0,false,26)
}
function visitJune42(){
 if(view==='home'&&!TM13.ticket)start('free',0,0,false,28)
}
addEventListener('keydown',e=>{
 if(!e.repeat&&e.shiftKey){
   if(e.code==='KeyA')visitPilot41();
   if(e.code==='KeyV')visitJune42();if(e.code==='KeyL')walk43();if(e.code==='KeyC')company44()
 }
});
{
 const mark=$('mark14');
 let begin=null,timer,preview;
 const hint=document.createElement('div');
 hint.setAttribute('role','status');
 hint.style.cssText='position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);background:#fff6d9;color:#101d3b;border:3px solid #101d3b;border-radius:17px;box-shadow:0 4px #101d3b;padding:12px 20px;font:19px/1.3 Lilita,sans-serif;z-index:200;pointer-events:none;white-space:nowrap;text-align:center';
 hint.hidden=true;document.body.appendChild(hint);
 function cancel(){clearTimeout(timer);clearTimeout(preview);hint.hidden=true;begin=null}
 mark.addEventListener('contextmenu',e=>e.preventDefault());
 mark.addEventListener('pointerdown',e=>{
   cancel();
   if(view!=='home'||!e.isPrimary||e.button!==0||TM13.ticket)return;
   begin=[e.clientX,e.clientY];mark.setPointerCapture(e.pointerId);
   const rect=mark.getBoundingClientRect(),f=(e.clientX-rect.x)/rect.width;
   const id=f<.333?0:f>.667?2:1;begin[2]=id;
   preview=setTimeout(()=>{
     if(!begin||view!=='home')return;
     hint.innerHTML=['25 · Bell’s house','26 · The aviator’s house','28 · Velvet House'][id]+'<br><span style="font-size:14px;color:#315479">Swipe up for company · Hold for solo</span><div style="margin-top:6px;background:#101d3b;border-radius:5px"><div style="height:6px;background:#0ddcf3;transform-origin:left;border-radius:5px"></div></div>';
     hint.hidden=false;
     if(!matchMedia('(prefers-reduced-motion:reduce)').matches)hint.lastChild.firstChild.animate([{transform:'scaleX(.1)'},{transform:'scaleX(1)'}],{duration:935,fill:'both'})
   },265);
   timer=setTimeout(()=>{cancel();studioTaps31=[];[visitBell39,visitPilot41,visitJune42][id]()},1200)
 });
 mark.addEventListener('pointermove',e=>{
   if(!begin)return;
   let dx=e.clientX-begin[0],dy=e.clientY-begin[1];
   if(dy>35&&dy>Math.abs(dx)*1.2){cancel();studioTaps31=[];walk43();return}
   if(dy< -29&&-dy>Math.abs(dx)*1.2){const id=begin[2];cancel();studioTaps31=[];company44([25,26,28][id]);return}
   if(Math.abs(dx)>36)cancel();
   else if(Math.abs(dy)>10){clearTimeout(timer);clearTimeout(preview);hint.hidden=true}
});
 for(const type of ['pointerup','pointerleave','pointercancel','blur'])mark.addEventListener(type,cancel);
 window.addEventListener('blur',cancel)
}

function visitBell39(){
 if(view==='home'&&!TM13.ticket)start('free',0,0,false,true)
}
addEventListener('keydown',e=>{if(!e.repeat&&e.shiftKey&&e.code==='KeyB')visitBell39()});
function tourHash31(){if(location.hash==='#human')houseTour31();else if(location.hash==='#bell')visitBell39();else if(location.hash==='#aviator')visitPilot41();else if(location.hash==='#velvet')visitJune42();else if(location.hash==='#lane')walk43();else if(/^#company(25|26|28)?$/.test(location.hash))company44(+location.hash.slice(8)||25)}
addEventListener('hashchange',tourHash31);tourHash31();
