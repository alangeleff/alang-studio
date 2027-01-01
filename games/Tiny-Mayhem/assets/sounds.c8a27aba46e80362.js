/* Tiny Mayhem recorded sounds. Anything without a recording keeps the original chirp. */
(()=>{
 if(location.protocol==='file:')return;
 const MAP={"step": [[0.05, 0.12, 0.193], [0.22, 0.12, 0.257], [0.39, 0.12, 0.271], [0.56, 0.12, 0.192], [0.73, 0.12, 0.198], [0.9, 0.12, 0.195], [1.07, 0.12, 0.178]], "jump": [[1.24, 0.24, 0.196]], "jet": [[1.53, 0.38, 0.346]], "land": [[1.96, 0.2, 0.277]], "blaster": [[2.21, 0.13, 0.222]], "balloon": [[2.39, 0.2, 0.387]], "shield": [[2.64, 0.45, 0.33]], "star": [[3.14, 0.45, 0.166]], "win": [[3.64, 1.35, 0.254]], "crash": [[5.04, 0.95, 0.301]], "clonk": [[6.04, 0.12, 0.171], [6.21, 0.062, 0.432], [6.322, 0.08, 0.428], [6.452, 0.075, 0.344], [6.577, 0.07, 0.336]], "boom": [[6.697, 0.85, 0.389]], "hit": [[7.597, 0.17, 0.215]], "button": [[7.817, 0.14, 0.213]], "alert": [[8.007, 0.96, 0.334]], "boing": [[9.017, 0.44, 0.385]], "laser": [[9.507, 0.3, 0.23]], "quack": [[9.857, 0.16, 0.28]], "bubble": [[10.067, 0.17, 0.191], [10.287, 0.14, 0.255], [10.477, 0.12, 0.203]], "paint": [[10.647, 0.14, 0.481]], "bass": [[10.837, 0.7, 0.228]], "starb": [[11.587, 0.4, 0.236]], "discout": [[12.037, 0.62, 0.322]], "discback": [[12.707, 0.61, 0.3]], "well": [[13.367, 1.34, 0.297]], "buttons": [[14.757, 0.24, 0.425], [15.047, 0.24, 0.419], [15.337, 0.24, 0.445]], "zip": [[15.627, 0.348, 0.263], [16.025, 0.384, 0.274], [16.459, 0.364, 0.284]], "mallet": [[16.873, 0.3, 0.492], [17.223, 0.3, 0.51], [17.573, 0.3, 0.478]], "katana": [[17.923, 0.16, 0.574], [18.133, 0.16, 0.47], [18.343, 0.16, 0.707]], "fan": [[18.553, 0.26, 0.336]], "smoke": [[18.863, 1.0, 0.328]], "mouse": [[19.913, 0.2876, 0.236], [20.2506, 0.26, 0.184], [20.5606, 0.28, 0.188], [20.8906, 0.2, 0.204]], "hookfire": [[21.1406, 0.55, 0.343]], "reel": [[21.7406, 0.8, 0.219]], "latch": [[22.5906, 0.07, 0.442]], "freeze": [[22.7106, 0.8, 0.216]], "shatter": [[23.5606, 0.4, 0.349]], "toot": [[24.0106, 0.86, 0.189], [24.9206, 0.9, 0.195], [25.8706, 0.86, 0.189]], "splash": [[26.7806, 0.7, 0.491], [27.5306, 0.7, 0.44], [28.2806, 0.7, 0.281], [29.0306, 0.7, 0.67]], "rex": [[29.7806, 0.7835, 0.32]], "vortex": [[30.61406, 0.42, 0.233]], "ball": [[31.08406, 0.24, 0.347]], "confetti": [[31.37406, 1.14, 0.472], [32.56404, 1.14, 0.472], [33.75402, 1.14, 0.472]], "puppet": [[34.944, 1.355, 0.357]], "snap": [[36.349, 0.2, 0.534]], "shadow": [[36.599, 0.55, 0.281]], "arrive": [[37.199, 0.24, 0.188]], "car": [[37.489, 3.2, 0.186]], "plane": [[40.739, 3.2, 0.237]], "hover": [[43.989, 3.2, 0.187]], "clip": [[47.239, 0.12, 0.508]], "bump": [[47.409, 0.18, 0.288], [47.639, 0.18, 0.318], [47.869, 0.32, 0.587]], "skid": [[48.239, 0.5, 0.157], [48.789, 0.55, 0.17], [49.389, 0.52, 0.148]], "hu_stomp_big": [[50.009, 1.05, 0.477]], "hu_stomp_far": [[51.109, 1.01, 0.146]], "hu_heart": [[60.189, 0.34, 0.95]], "hu_notice": [[59.519, 0.62, 0.164]], "hu_breath": [[53.849, 3.25, 0.084]], "mm_collapse": [[57.149, 1.55, 0.716]], "mm_brick": [[58.749, 0.3, 0.253]], "mm_block": [[59.099, 0.27, 0.404]]},old=sfx;let buf=null,ctx=null,file=null,last={},prev={},streak=0,hits=[],quietUntil=0;
 const grab=n=>fetch('/games/Tiny-Mayhem/audio/sounds3.'+n).then(r=>{if(!r.ok)throw Error(r.status);return r.arrayBuffer()}),unpack=b=>new Promise((y,n)=>{const p=ctx.decodeAudioData(b,y,n);if(p&&p.catch)p.catch(n)});
 addEventListener('load',()=>{file=grab('flac');file.catch(()=>{})});
 const wood={block:1,domino:1.14,pencil:1.3,brick:1.38,pin:.9};
 const log=window.tmPlayed={};
 function play(n,vol=1,rate=1,gap=0){
  const c=audioCtx;if(!buf||!c||c.state!=='running'||!soundOn)return false;
  const t=c.currentTime;if(gap&&t-(last[n]??-9)<gap)return true;last[n]=t;
  const takes=MAP[n];let i=Math.floor(Math.random()*takes.length);if(takes.length>1&&i===prev[n])i=(i+1)%takes.length;prev[n]=i;
  const [at,len,g]=takes[i],s=c.createBufferSource(),v=c.createGain();s.buffer=buf;s.playbackRate.value=rate;v.gain.value=g*vol;s.connect(v);v.connect(c.tmOut||c.destination);s.start(t,at,len);if(n==='discout'||n==='discback'||n==='well'){const h=held[n]={s,v};s.onended=()=>{if(held[n]===h)delete held[n]}}log[n]=(log[n]||0)+1;return true
 }
 const vary=a=>1+(Math.random()*2-1)*a;
 function toy(t){
  if(t==='balloon')return play('balloon',vary(.12),vary(.13),.03);
  if(!wood[t])return play('hit',vary(.15),vary(.13),.04);
  const n=audioCtx?.currentTime||0;hits=hits.filter(h=>n-h<.3);hits.push(n);
  if(hits.length>2&&n-(last.crash??-9)>.7){quietUntil=n+.25;return play('crash',1,vary(.07))}
  if(n<quietUntil)return true;
  return play('clonk',vary(.15),wood[t]*vary(.08),.035)
 }
 // recorded cue, volume, pitch, pitch spread, shortest gap
 const cues={boom:['boom',1,1,.1,.08],far:['boom',.5,.9,.14,.1],pop:['hit',1,1,.13,.04],alarm:['alert',1,1,0,.5],pad:['boing',1,1,.05,.08],dash:['jet',1,.84,.05,.08],launch:['jet',.8,.7,.05,.1],pew:['laser',.75,.8,.06,.05],quack:['quack',1,1,.12,.06],1:['laser',1,1,.05,0],2:['bubble',1,1,.1,0],3:['paint',1,1,.12,0],4:['bass',1,1,.04,0],5:['confetti',1,1,.06,0],9:['ball',1,1,.07,0],ricochet:['ball',.6,1.25,.12,.05],burst:['confetti',.8,.86,.08,.08],puppet:['puppet',1,1,0,.1],snap:['snap',1,1,.04,.05],shadow:['shadow',1,1,.04,0],arrive:['arrive',1,1,.05,0],whistle:['toot',1,1,.02,.1],splash:['splash',1,1,.05,.1],roar:['rex',1,1,.07,.12],
  6:['hookfire',1,1,.04,0],8:['freeze',1,1,.05,0],mouse:['mouse',1,1,.05,.1],shatter:['shatter',1,1.15,.08,.05],
  10:['starb',1,1,.05,0],11:['discout',1,1,.03,0],12:['starb',.7,.62,.04,0],13:['buttons',1,1,.07,0],14:['zip',1,1,.05,0],15:['mallet',1,1,.06,0],16:['katana',1,1,.07,0],17:['fan',1,1,.06,0],18:['smoke',1,1,.04,0],
  
  // named actions from v9.0.6 on: stand-ins until each has its own recording. Anything not listed uses the game's second choice.
  foamCannon57:['ball',1.3,.6,.06,.08],foamHit57:['hit',1,.72,.1,.05],winchHook57:['latch',1.3,.8,.05,.1],rotorBlast57:['fan',1.5,.55,.05,.2],boltPunchL57:['bump',1.25,.84,.06,.05],boltPunchR57:['bump',1.45,.64,.05,.05],boltSlam57:['boom',1.2,.72,.05,.1],
  mayhemGo57:['toot',1,1.25,.02,.5],maxCombo57:['shield',1.3,1.3,0,.5],biterBump57:['bump',.9,1.35,.08,.15],blastBarrel57:['boom',.95,.95,.12,.07],
  // Ripcord and AXLE
  ripcordGlide71:['fan',1.2,.74,.04,.2],axleWindup71:['hookfire',.7,.62,.04,.2],axlePunch71:['bump',1.7,.58,.05,.2],skyDarts71:['blaster',1.5,.82,.05,0],dropBeacon71:['clip',1.2,1.35,.05,0],dropLand71:['boom',.95,1.06,.06,.08],rotorGust71:['fan',1.6,.58,.05,0],voltLink71:['laser',.9,1.5,.06,0],nutHopper71:['clonk',1.1,1.22,.06,0],nutBank71:['clonk',.75,1.8,.08,.04],coreDriver71:['starb',1,.56,.04,0],coreBurst71:['boom',1.15,.82,.06,.08],
  workshopPress57:['clonk',1.5,.5,.04,.2],fenceBoard57:['clip',1,.62,.05,.2],redBook57:['latch',1.2,.7,.05,.1],vault57:['bump',.9,.48,.04,.2],lookoutHoist57:['latch',1,.62,.05,.1],guestHoist57:['latch',1,.66,.05,.1],turnPlanets57:['latch',1,1.15,.06,.1],roofTelescope57:['clip',.8,1.1,.05,.1],windClock57:['latch',1.1,.9,.05,.1],
  discback:['discback',1.45,1,.03,0],hop:['clip',1,1,.05,.1],tailwhip:['fan',1.35,.62,.06,.1],stomp:['boom',1,.86,.06,.1],bigroar:['rex',1.5,.56,.05,.3],hopoff:['clip',.8,.84,.05,.1],bump:['bump',1,1,.09,.14],skid:['skid',1,1,.06,1.1],catch:['button',1.5,.85,.05,0],well:['well',1,1,0,.1],parry:['clonk',1.3,1.7,.08,.05]};
 const held={};
 const quiet=['discback','catch','well','wellstop','parry','shatter','arrive','hopoff','bump','skid'];
 const stop=n=>{const h=held[n],c=audioCtx;if(!h||!c)return;h.v.gain.cancelScheduledValues(c.currentTime);h.v.gain.setTargetAtTime(0,c.currentTime,.012);h.s.stop(c.currentTime+.08);delete held[n]};
 const spare={hop:'button',tailwhip:'whistle',stomp:'boom',bigroar:'',ricochet:'pop',burst:'boom',puppet:'whistle',snap:'pop',shadow:'pew',wellend:'pop',far:'boom',dash:'pad',launch:'pad',zip:'pad'};
 // Mayhem targets: each material has a pitch, the pitch climbs with the streak, and a collapse becomes one crash plus a few pieces
 const smash={robot57:['clonk',.95,.74],popsicle57:['snap',.8,1.25],pylon57:['bump',.75,1.25],parcel57:['hit',1,.76],plane57:['clip',.95,1.15],popcorn57:['hit',.8,1.35],turret57:['clonk',1,.66],shield57:['clonk',1.1,.56],gift57:['balloon',.8,.9],brick57:['mm_brick',.85,1],block57:['mm_block',.9,1],trashBin57:['bump',.85,.9],sodaCan57:['clonk',.7,1.95],windUpBiter57:['hit',1,1.2],bowlingPin57:['clonk',.85,1.06],domino57:['clonk',.62,1.42],pop57:['hit',.9,1]};
 let broke=[],rumbleAt=-9;
 function breakIt(id){
  const c=audioCtx;if(!buf||!c||c.state!=='running')return false;const n=c.currentTime,q=smash[id];
  broke=broke.filter(t=>n-t<.25);broke.push(n);
  if(broke.length>7&&n-rumbleAt>.55){rumbleAt=n;play('mm_collapse',.85,vary(.08))}
  if(broke.length>7&&Math.random()<.6)return true;   // deep in a collapse, only some pieces speak
  const up=1+.045*(multi57(combo)-1),thin=broke.length>4?.6:1;
  return play(q[0],q[1]*thin*vary(.14),q[2]*up*vary(.06),.03)
 }
 // a story find plays its own piece of score, so the cheerful star chirp that follows it stays quiet
 let foundAt=-9;const give=give16;give16=function(k){const ok=give(k);if(ok&&window.tmFound?.(k))foundAt=performance.now();return ok};
 const FRIENDS=new Set(['porter16','flick17','tempo16','mica16']);const give2=give16;give16=function(k){const ok=give2(k);if(ok&&FRIENDS.has(k)&&window.tmFriend?.())foundAt=performance.now();return ok};
 const bond=friend18;friend18=function(id,lv=1){const was=stats.bonds18?.[id]||0,r=bond(id,lv);if(!was&&r)window.tmFriend?.(.6);return r};
 const show=showStory8;showStory8=function(title,...a){const r=show(title,...a);window.tmRead?.(title,'tape');return r};
 const talk=talk16;talk16=function(name,text,o={}){const r=talk(name,text,o);window.tmRead?.(name,(o.face||'note')==='note'?'note':'');return r};
 const diary=diary13;diary13=function(...a){const r=diary(...a);window.tmRead?.('June’s journal','tape');return r};
 sfx=function(id,second){
  if(id==='star'&&performance.now()-foundAt<350)return;
  if(id==='inviteFriend57'&&!paused&&window.tmFriend?.())return;
  if((id==='vault57'||id==='redBook57')&&!paused)window.tmSecret?.();
  if(typeof id==='string'&&/^suit[A-Z]\w+65$/.test(id)){window.tmSuit?.();return} // a new suit earned: the discovery piece, no jingle
  if(second!==undefined){   // a named action: recording, then a listener, then the game's second choice
   if(!soundOn)return;
   if(id==='mayhemTimeUp57'&&play('toot',1,.76))return;if(id==='mayhemRecord57'&&play('win'))return; // the run has just stopped, so these two play anyway
   if(!paused&&smash[id]&&breakIt(id))return;
   if(!(cues[id]&&!paused&&buf)){if(!dispatchEvent(new CustomEvent('tinymayhem:sound',{detail:id,cancelable:true})))return;id=second}
  }
  if(typeof id==='string'&&id.startsWith('chirp:'))return old(id.slice(6));
  if(id==='discback')stop('discout');if(id==='catch')stop('discback');if(id==='wellstop')stop('well');
  if(id==='wellend'&&buf)return;
  if(id==='zip'&&startReel())return;
  if(id===7&&swirl())return;
  if(id==='button'&&play('button',1,vary(.05),.04))return;
  if(!paused&&cues[id]){const q=cues[id],k=id===16?[1,1.13,.82][combo24]||1:1;if(play(q[0],q[1]*vary(.08),q[2]*k*vary(q[3]),q[4]))return}
  if(typeof id==='string'&&id.startsWith('toy:')){if(!toy(id.slice(4)))old('pop');return}
  if(quiet.includes(id))return;
  if(!paused||id==='win'){
   if(id==='jump'&&play('jump',1,vary(.06)))return;
   if(id==='jet'){if(!play('jet',1,vary(.05)))old('pad');return}
   if(id===0&&play('blaster',vary(.1),vary(.07)))return;
   if(id==='tag'&&play('shield',1,vary(.05)))return;
   if(id==='star'&&buf){const n=audioCtx?.currentTime||0;streak=n-(last.star??-9)<1.1?Math.min(7,streak+1):0;if(play('star',1,Math.pow(2,streak/12),.03))return}
   if(id==='win'&&buf&&!paused){const n=audioCtx?.currentTime||0;if(n-(last.win??-9)<1)return;if(play('win')){window.tmDuck?.(1.15);return}}
  }
  if(!paused&&id==='human.step'&&giant())return;
  if(!paused&&id==='axle.toot'&&play('toot',.8,1.12,.2))return;
  old(id==='jet'?'pad':spare[id]||id)
 };
 // one grown-up step: a far-off thud through the ground that becomes a huge boot as they close in
 function stomp(v,near,rate,gap){
  const big=Math.max(0,Math.min(1,(near-.28)/.34));
  const a=big<1&&play('hu_stomp_far',v*(1-big)*2*vary(.08),rate,gap),b=big>0&&play('hu_stomp_big',v*big*vary(.08),rate,gap);return a||b
 }
 // a human's shoe: a deep thump that grows as they get closer
 function giant(){
  const h=window.human;if(!h)return false;const n=Math.max(0,Math.min(1,1-(h.distance-6)/92)),kid=h.type==='kid';
  return stomp(.3+1.5*n*n,n,(kid?1.32:1)*vary(.05),.1)
 }
 // Mrs Bell, Captain Finch, June Marlow and Rory the mailman: the same deep stomp, at home and on the lane.
 // The game says how hard each step lands, so sneaky steps stay quiet and a chase thunders.
 const WHO={'Mrs Bell':[1,.52],'Captain Finch':[1.08,.46],'June Marlow':[.95,.58],Rory:[1,.5]};
 addEventListener('tinymayhem:footfall',e=>{
  const f=e.detail,who=f&&WHO[f.name];if(!who||paused||f.x>6900)return; // Buttercup Court's walkers already thump through human.step
  const n=Math.max(0,Math.min(1,1-(f.distance-4)/96)),base=Math.pow(Math.max(0,Math.min(1,(68-f.distance)/60)),1.6);
  const r=base>.02?Math.min(1,f.force/base):.25,rush=r>.9,floor=Math.abs((f.y||0)-player.y)>31?.35:1;
  stomp((.12+1.4*n*n)*(rush?1:.15+1.15*r)*floor*who[0],rush?n:n*.6,who[1]*2*(rush?1:1.08)*vary(.05),.07)
 });
 // the reel loops for exactly as long as the hook (or the banister ride) lasts
 let reel=null;
 function startReel(){
  const c=audioCtx;if(!buf||!c||c.state!=='running'||!soundOn||paused)return false;
  endReel(false);const [at,len,g]=MAP.reel[0],s=c.createBufferSource(),v=c.createGain(),t=c.currentTime,slide=!!railRide,time=slide?3.2:Math.max(.3,hook?.ttl||.6);
  s.buffer=buf;s.loop=true;s.loopStart=at;s.loopEnd=at+len;
  s.playbackRate.setValueAtTime(slide?.72:.88,t);s.playbackRate.linearRampToValueAtTime(slide?1.05:1.32,t+time);
  v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(g,t+.05);s.connect(v);v.connect(c.tmOut||c.destination);s.start(t,at);
  reel={s,v,g,slide,mute:false};log.reel=(log.reel||0)+1;return true
 }
 function endReel(click){
  if(!reel)return;const c=audioCtx,t=c.currentTime,r=reel;reel=null;
  r.v.gain.cancelScheduledValues(t);r.v.gain.setTargetAtTime(0,t,.015);r.s.stop(t+.12);if(click)play('latch',1,vary(.05))
 }
 function watchReel(){
  if(!reel)return;
  const mute=paused||!soundOn;if(mute!==reel.mute){reel.mute=mute;const t=audioCtx.currentTime;reel.v.gain.cancelScheduledValues(t);reel.v.gain.setTargetAtTime(mute?0:reel.g,t,.03)}
  if(!paused&&!(reel.slide?railRide:hook))endReel(!reel.slide&&!ride)
 }
 // the vortex swirls for as long as it is held, climbing slowly
 let spin=null;
 function swirl(){
  const c=audioCtx;if(!buf||!c||c.state!=='running'||!soundOn||paused)return false;if(spin)return true;
  const [at,len,g]=MAP.vortex[0],s=c.createBufferSource(),v=c.createGain(),t=c.currentTime;s.buffer=buf;s.loop=true;s.loopStart=at;s.loopEnd=at+len;
  s.playbackRate.setValueAtTime(.8,t);s.playbackRate.linearRampToValueAtTime(1.12,t+.5);s.playbackRate.linearRampToValueAtTime(1.35,t+3.5);
  v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(g,t+.09);s.connect(v);v.connect(c.tmOut||c.destination);s.start(t,at);spin={s,v};log.vortex=(log.vortex||0)+1;return true
 }
 function watchSpin(){
  if(!spin||!paused&&soundOn&&weapon===7&&(time<=vortexTime+.05||orbitToys.length))return;
  const t=audioCtx.currentTime,r=spin;spin=null;r.v.gain.cancelScheduledValues(t);r.v.gain.setTargetAtTime(0,t,.04);r.s.stop(t+.3)
 }
 // vehicles: one steady engine loop each, bent by what the ride is really doing
 // [clip, idle pitch, top pitch, idle volume, idle brightness Hz, full brightness Hz, seconds to answer the throttle]
 const engines=[['plane',.78,1.22,.5,1500,7000,.16],['car',.62,1.42,.34,1500,9000,.07],['hover',.8,1.3,.5,900,6500,.12],null,
  ['hover',.46,.66,.22,500,1900,.14],['plane',.6,.84,.72,1100,4200,.2],['car',.34,.66,.62,650,2600,.13],['car',.46,1,.46,1000,5200,.1]]; // mech hum, rotor, tank, tow truck
 const fleetPace=()=>pace53(...[[24,26,36,55],[30,33,50,86],[25,28,39,61],[31,36,46,76]][ride.i-4]);
 let eng=null,turned=false,blocked=false,wasAccel=0,wasTime=0,hardFor=0;
 function startEngine(i){
  const c=audioCtx,q=engines[i],[at,len,g]=MAP[q[0]][0],s=c.createBufferSource(),f=c.createBiquadFilter(),v=c.createGain(),t=c.currentTime;
  s.buffer=buf;s.loop=true;s.loopStart=at;s.loopEnd=at+len;s.playbackRate.value=q[1]*.35;f.type='lowpass';f.frequency.value=q[4];f.Q.value=.5;v.gain.value=0;
  s.connect(f);let chop=null;
  if(i===5){const a=c.createGain();chop=c.createOscillator();const d=c.createGain();a.gain.value=.62;d.gain.value=.38;chop.frequency.value=9;chop.connect(d);d.connect(a.gain);f.connect(a);a.connect(v);chop.start(t)}else f.connect(v); // rotor blades beat the air
  v.connect(c.tmOut||c.destination);s.start(t,at+Math.random()*len*.8);eng={i,s,f,v,g,chop,born:t};log[q[0]]=(log[q[0]]||0)+1;turned=blocked=false;wasAccel=hardFor=0
 }
 function stopEngine(){   // winds down instead of cutting off
  const t=audioCtx.currentTime,e=eng;eng=null;e.s.playbackRate.cancelScheduledValues(t);e.s.playbackRate.setTargetAtTime(engines[e.i][1]*.3,t,.22);e.v.gain.cancelScheduledValues(t);e.v.gain.setTargetAtTime(0,t,.16);e.s.stop(t+1.1);e.chop?.stop(t+1.1)
 }
 function drive(){
  const c=audioCtx;if(!buf||!c||c.state!=='running')return;
  if(eng&&(!ride||ride.i!==eng.i))stopEngine();
  if(!ride||!engines[ride.i])return;if(!eng){if(paused||!soundOn)return;startEngine(ride.i)}
  const t=c.currentTime,q=engines[eng.i],off=paused||!soundOn;
  if(off){eng.v.gain.setTargetAtTime(0,t,.03);return}
  const boost=bonusTime>0,flat=Math.hypot(vel.x,vel.z);let p,load=0,turn=Math.min(1,Math.abs(ride.steer||0));
  if(eng.i===0){p=(accel-1)/20;load=Math.max(0,vel.y)/12*.3+turn*.12;p=Math.max(0,p-vel.y/12*.16)}
  else if(eng.i>3){p=flat/fleetPace();load=turn*p*.1;
   if(eng.i===5){p=Math.max(.3,p)+Math.max(-.12,Math.min(.25,vel.y/50));eng.chop.frequency.setTargetAtTime(9+6*Math.min(1,p),t,.25)}
   if(home26?.load55?.attached)load+=.15}
  else if(eng.i===1){p=Math.abs(accel)/17;load=grounded?turn*p*.1:.12;if(!grounded)p+=.15}
  else{p=flat/(home26?18:underMode===6?45:15.7);load=(jet?.3:0)+(grounded?0:.06);if(jet)p+=.25}
  if(boost)p+=.22;p=Math.max(0,Math.min(1.35,p));
  const wob=eng.i===2?Math.sin(time*5.2)*.018*(1+turn):0,spool=eng.i===0?.32:q[6],a=t-eng.born<1.1?Math.max(.18,spool):q[6];
  if(eng.i<2){   // driving into something solid: a bonk, then the motor strains
   const want=Math.abs(accel)*(boost?1.45:1)*(home26?1.32:underMode===6?(eng.i?75/17:85/19):underMode>=5?(eng.i?1.9:2.28):1),lost=want-flat,slow=underMode===6&&!home26&&Math.abs(player.x-6570)<175,hit=!slow&&want>5&&lost>(underMode===6&&!home26?9:4.5);
   if(hit&&!blocked)play('bump',Math.min(1.15,.55+lost/24),(eng.i?.92:.8)*vary(.06),.3);
   blocked=hit||blocked&&lost>2;if(blocked)p*=.8
  }
  eng.s.playbackRate.setTargetAtTime((q[1]+(q[2]-q[1])*p)*(1+wob),t,a);
  eng.f.frequency.setTargetAtTime(q[4]+(q[5]-q[4])*Math.min(1,p+load),t,a);
  eng.v.gain.setTargetAtTime(eng.g*Math.min(1.3,q[3]+(1-q[3])*Math.min(1.1,p)+load),t,a);
  if(eng.i===1){
   const dt=time-wasTime;if(dt>0&&dt<.2){
    hardFor=turn>.86&&accel>11&&grounded?hardFor+dt:0;
    const brake=grounded&&wasAccel>7&&(accel-wasAccel)/dt<-108;
    if((hardFor>.22&&!turned)||brake)if(play('skid',(brake?.95:.8)*vary(.1),vary(.06),1.2))turned=true;
    if(turn<.4)turned=false
   }
   wasAccel=accel;wasTime=time
  }
 }
 // feet: a step on the frame each foot plants, using the same run cycle the heroes are posed with
 let foot=0,wasLand=0,claw=0;
 (function feet(){
  requestAnimationFrame(feet);
  if(!buf&&!ctx&&audioCtx&&file){ctx=audioCtx;file.then(unpack).catch(()=>grab('wav').then(unpack)).then(b=>buf=b).catch(e=>console.warn('Tiny Mayhem sounds could not load',e))}
  watchReel();watchSpin();drive();
  if(paused||!buf)return;
  const k=Math.floor((stride23+(crewIndex>1?.3:0)-Math.PI/2)/Math.PI);
  if(k!==foot){foot=k;if(grounded&&!ride&&!swimming9&&walk>.3&&landingPulse<.3)play('step',(.45+.55*walk)*(1+.4*sprint10)*vary(.12),([1,1.12,.94,1.07,.74][crewIndex]||1)*vary(.06),.09);if(crewIndex===4&&grounded&&!ride&&walk>.3&&landingPulse<.3)play('land',.16*vary(.15),1.5*vary(.05),.09)}
  if(ride?.i===3){   // Rumble: a heavy thump each time a foot comes down
   const c=Math.floor((rumble13.step-Math.PI/2)/Math.PI);
   if(c!==claw){claw=c;const s=Math.min(1,Math.abs(ride.speed)/10);if(grounded&&s>.2)play('land',(.75+.65*s)*vary(.1),.74*vary(.06),.12)}
   if(landingPulse>wasLand+.2)play('boom',.55,.95,.2)
  }
  if(landingPulse>wasLand+.2&&!ride)play('land',.45+.75*landingPulse,1.12-.22*landingPulse,.12);
  if(ride?.i===4&&landingPulse>wasLand+.2)play('boom',.7,.8,.2);
  wasLand=landingPulse;
  bridge();countdown();breath()
 })();
 // Big Bolt: a heavy boot with a clank on top, timed to the planted foot
 window.tmBolt=speed=>{if(paused||!buf||ride?.i!==4)return;const s=Math.min(1,speed/24);play('land',(.95+.75*s)*vary(.1),.56*vary(.05),.1);play('clonk',.34+.2*s,.52*vary(.06),.1)};
 // the castle drawbridge: chain clacks while it moves, a wooden thud when it lands or shuts
 let clack=0,thunk=false,bell=false,span=null;
 function bridge(){
  const q=home26?.roll50;if(!q){span=null;return}
  if(span!==q){span=q;thunk=!!q.thunk;bell=!!q.bell}
  const from=q.return55?q.opening:.13,moving=q.age>from&&!q.thunk||q.return55&&q.age>q.end+.12&&!q.bell;
  if(moving&&time-clack>.085){clack=time;play('latch',.5*vary(.2),.55*vary(.08))}
  if(q.thunk&&!thunk){thunk=true;play('land',1.5,.5);play('bump',.7,.6)}
  if(q.bell&&!bell){bell=true;play('land',1.2,.55)}
 }
 // a grown-up is coming: his heartbeat, racing as they get closer. The sting plays once when they spot him, the breathing when they lean in.
 let breathAt=-9,stungAt=-99;
 // returns how long the sting takes, so the song's first hit lands on the end of it
 window.tmSpotted=()=>{const n=time-stungAt;if(n<14&&n>=0||!play('hu_notice'))return 0;stungAt=time;return .6};
 function breath(){
  const h=window.human,s=h?.stage||0;
  if((s===3||s===4&&h.distance<17)&&time-breathAt>4.4){breathAt=time;play('hu_breath',s===3?1:.75,vary(.05))}
 }
 // Runs on the sound clock with its own timer, so a busy moment on screen never makes his heart skip.
 let beatAt=0,second=0;
 setInterval(()=>{
  const h=window.human,c=audioCtx;if(!h||!c||paused||mayhem56||h.stage!==2&&h.stage!==3){beatAt=second=0;return}
  const now=c.currentTime,n=Math.max(0,Math.min(1,1-(h.distance-6)/85)),gap=60/(92+78*n),v=.62+.38*n;
  if(second&&now>=second){second=0;play('hu_heart',v*.7,.84)}
  if(now>=beatAt){play('hu_heart',v,1);window.tmPulse?.(v);second=now+Math.min(.2,gap*.36);beatAt=beatAt&&now-beatAt<.12?beatAt+gap:now+gap}
 },20);
 // Mayhem Mode: tick, tock for the last ten seconds
 let tock=99;
 function countdown(){
  if(!mayhem56||!match56.running)return;const n=Math.ceil(run13.left);if(n===tock)return;tock=n;if(n>0&&n<=10)play('clonk',.9+.07*(10-n),n%2?1.9:1.5)
 }
})();

/* Tiny Mayhem music.
   Mayhem Mode and Classic Free Play: the main song, trading places with the toys' chase song. Both share one beat grid (123.8 BPM); beats 0-31 are the intro, 31-159 loop.
   Story and Free Roam: quiet. Passages of the Home piece with real silence between them. The main song only returns for a dance party.
   Everywhere: a grown-up on the hunt brings their own song, louder the closer they are. June's lullaby plays only at the music boxes and the finale. */
(()=>{
 const BEAT=23263/48000,A=31*BEAT,B=159*BEAT,VOL=.4,VOLC=.45,VOLQ=.5,VOLH=.62,VOLT=.5,VOLA=.5,VOLS=.5,VOLM=.62,VOLL=.6;
 const dir=location.protocol==='file:'?null:'/games/Tiny-Mayhem/audio/';if(!dir)return;
 const QUIET=story13||gameMode13==='roam',HUNTERS=!mayhem56;
 const get=n=>fetch(dir+n+'.mp3').then(r=>{if(!r.ok)throw Error(r.status);return r.arrayBuffer()});
 const decode=(c,b)=>new Promise((y,n)=>{const p=c.decodeAudioData(b,y,n);if(p&&p.catch)p.catch(n)});
 const buf=n=>get(n).then(b=>decode(ctx,b));
 let files=null,ctx=null,house=null,chase=null,tone,out,lim,t0=0,ready=false,hot=false,calm=0,was='';
 const first=()=>files||(files=Promise.all((QUIET?[]:[mayhem56?'speed_run':'house','chase']).map(get)));
 addEventListener('load',()=>{first().catch(()=>{})});
 function glide(p,v,at,tau){if(!p)return;const n=ctx.currentTime;p.cancelScheduledValues(n);p.setValueAtTime(p.value,n);p.setTargetAtTime(v,Math.max(n,at),tau)}
 function setup(){
  ctx=audioCtx;lim=ctx.createDynamicsCompressor();lim.threshold.value=-8;lim.ratio.value=8;lim.attack.value=.003;lim.release.value=.14;lim.connect(ctx.destination);
  const fx=ctx.createGain();fx.gain.value=2.2;fx.connect(lim);ctx.tmBus=fx;ctx.tmOut=lim;
  out=ctx.createGain();out.gain.value=0;tone=ctx.createBiquadFilter();tone.type='lowpass';tone.frequency.value=20000;const dip=ctx.createGain();tone.connect(dip);dip.connect(out);out.connect(lim);
  window.tmDuck=t=>{const n=ctx.currentTime;dip.gain.cancelScheduledValues(n);dip.gain.setValueAtTime(dip.gain.value,n);dip.gain.setTargetAtTime(.4,n,.04);dip.gain.setTargetAtTime(1,n+t,.28)};
  first().then(b=>Promise.all(b.map(x=>decode(ctx,x)))).then(bufs=>{
   files=null;
   // wait for sound to be allowed, then join the menu's song at the very same moment
   const begin=()=>{
   if(ctx.state!=='running'){setTimeout(begin,60);return}
   // the menu has its own song now, so let it step back, then come straight in on the main groove
   const menu=window!==parent&&parent.tmMenu;t0=ctx.currentTime+(menu?.55:.12)-A;
   if(!QUIET){house=beatSong(bufs[0],0);glide(house,VOL,0,.22)}if(!QUIET)chase=beatSong(bufs[1],0);
   ready=true;readyAt=ctx.currentTime;was='';if(menu)menu.take(QUIET?.9:.2);if(QUIET)buf('toys_awake').then(b=>toyBuf=b).catch(e=>console.warn('Toy song could not load',e));
   if(HUNTERS)loadHunt()
   };begin()
  }).catch(e=>console.warn('Tiny Mayhem music could not load',e))
 }
 // start a song on the shared grid, wherever that grid is right now
 function beatSong(b,v){
  const s=ctx.createBufferSource(),g=ctx.createGain(),when=Math.max(t0,ctx.currentTime+.05),off=when-t0;
  s.buffer=b;s.loop=true;s.loopStart=A;s.loopEnd=B;g.gain.value=v;s.connect(g);g.connect(tone);s.start(when,off<B?off:A+(off-A)%(B-A));return g.gain
 }
 const nextBeat=()=>t0+Math.ceil((ctx.currentTime+.04-t0)/BEAT)*BEAT;

 // The hunt has two halves of one song. Spotted: straight into its loudest, fastest part, landing with the sting. Lost sight of him: back to its slow, creepy half.
 const RUN={file:'hunt_run',a:.5,b:19.7,from:[13.56]},SEEK={file:'hunt',a:.5,b:60.5,from:[2,18,34]};
 let hunted=false,huntLevel=0,pulse=null;
 function loadHunt(){buf('mo_air_still').then(b=>stillBuf=b).catch(()=>{});for(const l of [RUN,SEEK])buf(l.file).then(b=>l.buf=b).catch(e=>console.warn('Chase song could not load',e))}
 function layer(l,v,up,down,delay=0){
  if(v>0&&!l.s&&l.buf){
   if(!pulse){pulse=ctx.createGain();pulse.connect(tone)}
   const c=ctx.createBufferSource(),g=ctx.createGain(),at=ctx.currentTime+.02+delay;c.buffer=l.buf;c.loop=true;c.loopStart=l.a;c.loopEnd=l.b;g.gain.value=0;c.connect(g);g.connect(pulse);
   c.start(at,l.from[Math.floor(Math.random()*l.from.length)]);l.s=c;l.g=g.gain;l.v=0;l.rest=0;if(delay)up=.012
  }
  if(!l.s)return;
  l.rest=v>0?0:l.rest+tick;
  if(Math.abs(v-l.v)>.03||v===0&&l.v){glide(l.g,v*VOLH,0,v>l.v?up:down);l.v=v}
  if(l.rest>7){l.s.stop();l.s=null}
 }
 // each heartbeat pushes the song down for an instant, so he always feels it
 window.tmPulse=n=>{if(!pulse)return;const t=ctx.currentTime;pulse.gain.cancelScheduledValues(t);pulse.gain.setValueAtTime(pulse.gain.value,t);pulse.gain.setTargetAtTime(1-.5*n,t,.008);pulse.gain.setTargetAtTime(1,t+.11,.07)};
 function tickHunt(){
  const h=window.human,s=h?.stage||0,d=Number.isFinite(h?.distance)?h.distance:80,near=Math.max(0,Math.min(1,1-(d-8)/80)),on=s===2||s===3;
  let wind=0;if(on&&!hunted)wind=window.tmSpotted?.()||0;
  hunted=on||hunted&&s===4;
  layer(RUN,on?.74+.26*near:0,.1,s===4?.7:1.1,wind);
  layer(SEEK,s===4&&hunted?.5+.12*near:s===1&&!stillBuf?.2+.14*near:0,.6,on?.1:1.5);
  if(RUN.s&&on)RUN.s.playbackRate.setTargetAtTime(1.02+.09*near,ctx.currentTime,.8); // quicker as they close in
  huntLevel=Math.max(RUN.s?RUN.v:0,SEEK.s?SEEK.v:0);tickStill(s);tickClear(s)
 }

 // A grown-up is suspicious: the birds stop and the air goes still.
 let stillBuf=null,still=null,stillV=0,stillRest=0;
 function tickStill(s){
  const v=s===1&&stillBuf?VOLS:0;
  if(v&&!still){const c=ctx.createBufferSource(),g=ctx.createGain();c.buffer=stillBuf;c.loop=true;c.loopStart=.5;c.loopEnd=14;g.gain.value=0;c.connect(g);g.connect(tone);c.start(ctx.currentTime+.02,.5+Math.random()*12);still={c,g:g.gain};stillV=0;stillRest=0}
  if(!still)return;
  stillRest=v?0:stillRest+tick;
  if(v!==stillV){glide(still.g,v,0,v?.5:s>=2?.12:.9);stillV=v}
  if(stillRest>7){still.c.stop();still=null}
 }
 // They gave up and he got away: one long breath out. Not when he was caught.
 let fled=false,freeFor=0;
 function tickClear(s){
  if(s===2||s===3){if(!fled)short('mo_all_clear').catch(()=>{});fled=true;freeFor=0}
  if(hide18.grab)fled=false;
  if(!fled)return;
  freeFor=s===0?freeFor+tick:0;
  if(freeFor>.9){fled=false;moment('mo_all_clear')}
 }

 // Big moments: short pieces of score. One at a time, and the quiet music steps aside for them.
 const shorts=new Map(),short=n=>{if(!shorts.has(n)){const p=buf(n);shorts.set(n,p);p.catch(()=>shorts.delete(n))}return shorts.get(n)};
 let momentEnd=-1,readyAt=0;const told=window.tmTold=[];
 function moment(n,delay=0){
  if(!ready||!soundOn||ctx.state!=='running'||ctx.currentTime<momentEnd)return false;
  momentEnd=ctx.currentTime+1; // hold the place while the file arrives
  short(n).then(b=>{
   if(!soundOn||hunted||hot){momentEnd=ctx.currentTime;return}
   const s=ctx.createBufferSource(),g=ctx.createGain(),t=ctx.currentTime+.03+delay;s.buffer=b;g.gain.value=VOLM;s.connect(g);g.connect(lim);s.start(t);
   momentEnd=t+b.duration;dropBed(.5);wait=Math.max(wait,b.duration+10);told.push(n)
  }).catch(()=>momentEnd=0);
  return true
 }
 // things that matter to the mystery, as he picks them up
 const MATTERS=new Set(['reel16','stitch16','card16','flash16','roomKey16','moonlight16','lastPage16','fuse16','rhyme16','home16','candle16','air16','print28','north17','neg36','crest49','key50','cog50','lens50']);
 window.tmFound=id=>QUIET&&ready&&ctx.currentTime-readyAt>3&&!waiting18&&MATTERS.has(id)&&moment('mo_discovery',.15);
 window.tmSuit=()=>QUIET&&moment('mo_discovery',.1);
 window.tmSecret=()=>QUIET&&moment('mo_secret_place',.5);
 // Paper and tape: a warm memory, a cold one, or just a small clue. Each plays once per title, per visit.
 const COLD=new Set(['An empty laugh','The wrong stitch','Too many goodbyes','Personal log','12:03 a.m.']),WARM=new Set(['The envelope','Dad’s rhyme']),heard=new Set();
 window.tmRead=(title,kind)=>{
  if(!QUIET||!ready||heard.has(title))return;
  if(title==='Standby')return;if(title==='A new friend'){if(window.tmFriend())heard.add(title);return}
  const n=COLD.has(title)?'mo_too_late':kind==='tape'||WARM.has(title)?'mo_memory':kind==='note'?'mo_clue':'';
  if(n&&(n!=='mo_clue'||ctx.currentTime-momentEnd>8)&&moment(n,.15))heard.add(title)
 };
 window.tmFriend=(delay=.1)=>QUIET&&ready&&ctx.currentTime-readyAt>3&&!waiting18&&moment('mo_friend',delay);
 // chapters, neighbors helped, and the first step outside
 let chapter=null,helped=null,owed='',look=0;
 function tickStory(){
  look-=tick;if(look>0||waiting18||ctx.currentTime-readyAt<2)return;look=.5;
  const n=layouts17.reduce((a,_,i)=>a+(won17(i)?1:0),0);if(helped!==null&&n>helped&&!owed)owed='mo_friend';helped=n;
  if(story13){
   const c=chapterNum13();if(chapter!==null&&c>chapter&&!stats.final13)owed='mo_chapter';chapter=c;
   if((underMode===5||underMode===6)&&!stats.tmSeen?.outside&&!owed&&!busy()&&moment('mo_wide_world',.3)){(stats.tmSeen??={}).outside=1;dirty=true}
  }
  if(owed&&!busy()&&moment(owed,1.1))owed=''
 }
 // the first time he ever sets foot somewhere hidden. Remembered in his save.
 function tickSecret(){
  if(waiting18||ctx.currentTime-readyAt<2||ctx.currentTime<momentEnd||busy())return;
  const k=home26?home26.society?'post':'':underMode===1?cellarCell(player)>=25?'lab':'cellar':underMode>1&&underMode<5?'walls':underMode===6&&player.y<-9?'drain':'';
  if(!k||stats.tmSeen?.[k])return;
  if(moment('mo_secret_place',.4)){(stats.tmSeen??={})[k]=1;dirty=true}
 }

 // Little surprises, outside or through the walls: [file, takes, level, shortest and longest wait, when, where]
 const light=()=>{const t=hour46();return t>=5.5&&t<20};
 const LITTLE=[
  {n:'ls_bird_song',k:3,v:.3,a:16,b:48,ok:(w,t)=>light()&&w!=='indoors'||t>6&&t<18&&w==='indoors'},
  {n:'ls_car_pass',k:0,v:.36,a:40,b:105,ok:(w,t)=>w!=='castle'&&(t>6||t<1)},
  {n:'ls_dog_far',k:2,v:.17,a:60,b:170,ok:(w,t)=>w!=='castle'&&t>6.5&&t<23.5},
  {n:'ls_gust',k:0,v:.26,a:35,b:95,ok:w=>w!=='indoors'},
  {n:'ls_plane',k:0,v:.5,a:140,b:340,ok:(w,t)=>t>7&&t<19&&(w!=='indoors'||home26?.num===26)},
  {n:'ls_owl',k:2,v:.2,a:45,b:130,ok:(w,t)=>t>=20||t<5},
  {n:'ls_house_settle',k:3,v:.3,a:60,b:170,slow:t=>t>=20||t<6?1:.45,ok:w=>w==='indoors'}
 ];
 for(const l of LITTLE)l.w=l.a*(.3+Math.random()*.7);
 let lastTake={},since=9;
 function tickLittle(){
  since+=tick;
  if(waiting18||busy()||ctx.currentTime<momentEnd)return;
  const w=home26?home26.society||home26.keep50?'':home26.yard50?'castle':home26.court||player.z-6000>=-126?'indoors':'yard':underMode===0?'indoors':underMode===5&&!submerged9?'yard':underMode===6&&player.y>-9?'street':'';
  if(!w)return;
  const t=hour46();
  for(const l of LITTLE){
   if(!l.ok(w,t))continue;
   l.w-=tick*(l.slow?l.slow(t):w==='indoors'?.5:1);if(l.w>0||since<5)continue;
   l.w=l.a+Math.random()*(l.b-l.a);since=0;
   let f=l.n;if(l.k){let i=1+Math.floor(Math.random()*l.k);if(i===lastTake[f])i=i%l.k+1;lastTake[f]=i;f+='_'+i}
   short(f).then(b=>{
    if(busy())return;const s=ctx.createBufferSource(),g=ctx.createGain(),q=ctx.createBiquadFilter();
    s.buffer=b;s.playbackRate.value=.95+Math.random()*.1;const own=l.n==='ls_house_settle',muf=w==='indoors'&&!own;g.gain.value=l.v*(.65+Math.random()*.5)*(muf?.6:1);q.type='lowpass';q.Q.value=.3;q.frequency.value=muf?l.n==='ls_bird_song'?2600:l.n==='ls_owl'?1500:750:DRY;
    s.connect(q);q.connect(g);if(ctx.createStereoPanner){const p=ctx.createStereoPanner();const side=Math.random()<.5?-1:1;if(l.n==='ls_car_pass'||l.n==='ls_plane'){p.pan.setValueAtTime(-.8*side,ctx.currentTime);p.pan.linearRampToValueAtTime(.8*side,ctx.currentTime+b.duration)}else p.pan.value=side*Math.random()*.75;g.connect(p);p.connect(tone)}else g.connect(tone);
    s.start();told.push(f+(w==='indoors'?' (inside)':''))
   }).catch(()=>{});
   break
  }
 }

 // Real clocks strike where they stand: six at dawn and dusk, twelve at noon and midnight. Each strike is placed fresh, so walking closer makes it louder.
 // No. 27 has no clock upstairs. What he hears there is the one under the house.
 let lastHour=null,strikes=0,nextStrike=0;
 function clockAt(){
  if(home26)return home26.num===25?home26.get('hall')&&V(5969,14,6096):home26.keep50?V(6033,21.7,5988):null;
  return underMode===1?C8(12,-75,12,113):underMode===0?'below':null
 }
 // tick, tock: only near a clock that is really running
 let tickBuf=null,ticker=null,asked=false;
 function tickTock(){
  const c=waiting18?null:clockAt();let v=0,pan=0,lp=9000;
  if(c&&c!=='below'){const [d,p]=toward(c);if(d<74){v=.3/(1+Math.pow(d/15,2))*Math.min(1,(74-d)/20);pan=p;lp=Math.max(1200,12000*Math.exp(-d/40))}}
  if(v>.004&&!ticker){
   if(!tickBuf){if(!asked){asked=true;buf('ls_clock_tick').then(b=>tickBuf=b).catch(()=>{})}return}
   const s=ctx.createBufferSource(),g=ctx.createGain(),q=ctx.createBiquadFilter(),w=ctx.createStereoPanner?.();s.buffer=tickBuf;s.loop=true;s.loopStart=.5;s.loopEnd=2.5;s.playbackRate.value=home26?.keep50?.8:1.018;g.gain.value=0;q.type='lowpass';q.Q.value=.3;s.connect(q);q.connect(g);
   if(w){g.connect(w);w.connect(tone)}else g.connect(tone);s.start(ctx.currentTime+.02,.5);ticker={s,g:g.gain,q:q.frequency,w:w?.pan,v:-1}
  }
  if(!ticker)return;const n=ctx.currentTime;
  ticker.g.setTargetAtTime(v,n,.15);ticker.q.setTargetAtTime(lp,n,.15);ticker.w?.setTargetAtTime(pan,n,.15);ticker.v=v;
  if(v<.004){const t=ticker;ticker=null;t.s.stop(n+1)}
 }
 function toward(c){
  const dx=c.x-player.x,dz=c.z-player.z,dy=Math.abs(c.y-player.y-4),d=Math.hypot(dx,dz)+(dy>22?55:0),e=camera.matrixWorld.elements;
  return [d,Math.max(-.8,Math.min(.8,(dx*e[0]+dz*e[2])/(d+12)))]
 }
 // the moment he sets Bell's clock going again, it strikes
 let bellWas=null;
 function bellClock(){const g=home26?.num===25&&!waiting18?!!home26.get('hall'):null;if(g&&bellWas===false)tmStrike(3);bellWas=g}
 window.tmStrike=n=>{strikes=n;nextStrike=0;short('ls_clock_hour').catch(()=>{})};
 function tickClock(){
  const t=hour46(),was=lastHour;lastHour=t;
  if(was!==null&&!waiting18){const go=(t-was+24)%24;if(go>0&&go<1&&Math.floor(was/6)!==Math.floor(t/6))tmStrike(t>=6&&t<12||t>=18?6:12)}
  if(!strikes)return;
  if(busy()||waiting18){strikes=0;return}
  nextStrike-=tick;if(nextStrike>0)return;
  const c=clockAt();if(!c){strikes=0;return}
  strikes--;nextStrike=1.85;
  short('ls_clock_hour').then(b=>{
   let v=.07,lp=480,pan=0;
   if(c!=='below'){
    const [d,p]=toward(c);pan=p;
    v=.5/(1+Math.pow(d/34,1.5));lp=Math.max(650,14000*Math.exp(-d/55))
   }
   const s=ctx.createBufferSource(),g=ctx.createGain(),q=ctx.createBiquadFilter();s.buffer=b;s.playbackRate.value=home26?.keep50?.72:1;g.gain.value=v;q.type='lowpass';q.Q.value=.3;q.frequency.value=lp;s.connect(q);q.connect(g);
   if(ctx.createStereoPanner){const p=ctx.createStereoPanner();p.pan.value=pan;g.connect(p);p.connect(tone)}else g.connect(tone);
   s.start();told.push('strike '+v.toFixed(2)+' '+pan.toFixed(1))
  }).catch(()=>{strikes=0})
 }

 // Story's toys and pets: small, dry and tense, well under the grown-ups' song. A chase that flares up again soon picks up where it was.
 let toyBuf=null,toys=null,toyOn=false,toyRest=0,entry=0;
 let boss0=false;
 function tickToys(want,cut,boss){
  if(want&&toyBuf&&!toys){
   const c=ctx.createBufferSource(),g=ctx.createGain();c.buffer=toyBuf;c.loop=true;c.loopStart=2.54;c.loopEnd=55.624;g.gain.value=0;c.connect(g);g.connect(tone);
   c.start(ctx.currentTime+.02,[2.54,11.38,20.22][entry++%3]);toys={c,g:g.gain};toyOn=false;boss0=false
  }
  if(!toys)return;
  toyRest=want?0:toyRest+tick;
  if(want!==toyOn){toyOn=want;glide(toys.g,want?VOLT:0,0,want?.18:cut?.2:1.1)}
  if(want&&boss!==boss0){boss0=boss;glide(toys.g,boss?VOLT*1.5:VOLT,0,.3);glide(toys.c.playbackRate,boss?.87:1,0,.5)}
  if(toyRest>8){toys.c.stop();toys=null}
 }

 // The sound of being there. One 28.5 s loop per place, by day or night, under everything else in Story and Free Roam.
 // Places without a recording of their own borrow the nearest one, muffled: [file, level, lowpass].
 const DRY=20000,kept=new Map();let air=null,airAsk='',airNew='',airAge=0;
 function spot(){
  const d=night?'_night':'_day',house='am_house'+d,yard='am_yard'+d,lane='am_lane'+d,own={25:night?'':'am_bell',26:night?'':'am_aviator',28:'am_velvet'};
  if(home26){
   if(home26.society)return [lane,.3,420];                                  // the Underpost: the street overhead
   if(home26.yard50||!home26.castle50&&!home26.court&&player.z-6000<-126)return [yard,1,DRY]; // castle yard, back gardens
   return [own[home26.num]||house,1,DRY]
  }
  if(underMode===1)return ['am_basement',1,DRY];
  if(underMode>1&&underMode<5)return ['am_basement',.6,520];                // vents and mouse tubes
  if(underMode===5)return submerged9?[yard,.9,300]:[yard,1,DRY];
  if(underMode===6)return player.y<-9?['am_basement',.7,800]:Math.abs(player.z-6000)>205?[yard,1,DRY]:[lane,1,DRY]; // storm drain, behind the houses, the street and porches
  return [house,1,DRY]
 }
 function airBuf(n){
  if(kept.has(n)){const p=kept.get(n);kept.delete(n);kept.set(n,p);return p}
  const p=buf(n);kept.set(n,p);p.catch(()=>kept.delete(n));while(kept.size>3)kept.delete(kept.keys().next().value);return p
 }
 function tickAir(){
  const [n,lv,lp]=spot(),s=window.human?.stage||0,v=VOLA*lv*(s===2||s===3?.3:s===1?.16:hot?.7:1); // the world holds its breath
  if(n!==airNew){airNew=n;airAge=0}else airAge+=tick;
  // a step over a garden edge and back should not swap the whole world, so a new place has to hold for a moment
  if(n!==air?.n&&airAsk!==n&&(!air||airAge>.8)){
   airAsk=n;airBuf(n).then(b=>{
    if(airAsk!==n)return;airAsk='';if(air?.n===n)return;const old=air,tau=old?1:1.6;
    if(old){glide(old.g,0,0,1);old.c.stop(ctx.currentTime+6)}
    const c=ctx.createBufferSource(),g=ctx.createGain(),f=ctx.createBiquadFilter();c.buffer=b;c.loop=true;c.loopStart=.5;c.loopEnd=29;f.type='lowpass';f.Q.value=.3;f.frequency.value=lp;g.gain.value=0;
    c.connect(f);f.connect(g);g.connect(tone);c.start(ctx.currentTime+.02,.5+Math.random()*27);air={n,c,g:g.gain,f:f.frequency,v:-1,lp,slow:tau}
   }).catch(e=>{console.warn('Place sound could not load',e);setTimeout(()=>{if(airAsk===n)airAsk=''},15000)})
  }
  if(!air||air.n!==n)return;
  if(Math.abs(v-air.v)>.01){glide(air.g,v,0,air.v<0?air.slow:v<air.v?.35:1.4);air.v=v}
  if(lp!==air.lp){glide(air.f,lp,0,.18);air.lp=lp}
 }

 // Story's quiet music
 const PARTS=['story_home_a','story_home_b','story_home_c'];
 let bed=null,part=0,wait=1.2,loading=false,place='',partyOn=false,askedHouse=false;
 const where=()=>home26?'h'+(home26.num??home26.name):'u'+underMode;
 function dropBed(tau){if(!bed)return;const b=bed;bed=null;glide(b.g,0,0,tau);b.s.onended=null;b.s.stop(ctx.currentTime+tau*6)}
 function playBed(){
  const n=PARTS[part];part=(part+1)%PARTS.length;loading=true;
  buf(n).then(b=>{loading=false;if(busy()){wait=6;return}
   const s=ctx.createBufferSource(),g=ctx.createGain();s.buffer=b;g.gain.value=VOLQ;s.connect(g);g.connect(tone);s.start();bed={s,g:g.gain,n};
   s.onended=()=>{if(bed?.s===s){bed=null;wait=24+Math.random()*18}}
  }).catch(()=>{loading=false;wait=30})
 }
 const busy=()=>hot||hunted||(window.human?.stage||0)>0||party>0||!!song;
 function tickQuiet(){
  // a dance party is the one time the big song comes out
  if(party>0&&!partyOn){partyOn=true;dropBed(.3);if(house)glide(house,VOL,nextBeat(),.1);else if(!askedHouse){askedHouse=true;buf('house').then(b=>{house=beatSong(b,0);if(partyOn)glide(house,VOL,nextBeat(),.1)}).catch(()=>{})}}
  if(party<=0&&partyOn){partyOn=false;glide(house,0,nextBeat(),.9);wait=10}
  if(busy()){dropBed(hunted||hot?.25:.7);wait=Math.max(wait,9);return}
  const w=where();if(w!==place){if(place&&!bed)wait=Math.min(wait,3.5);place=w}
  if(bed||loading)return;
  wait-=tick;if(wait<=0)playBed()
 }

 // June's lullaby. It ignores the pause menu, because the notes that start it open a letter on screen.
 let song=null,asking=false;
 window.tmLullaby=whole=>{
  if(!ctx||!soundOn||song||asking)return;asking=true;
  buf('lullaby').then(b=>{
   asking=false;const s=ctx.createBufferSource(),g=ctx.createGain(),t=ctx.currentTime+(whole?1.3:.25),len=whole?b.duration:36.4;
   s.buffer=b;g.gain.setValueAtTime(VOLL,t);if(!whole){g.gain.setValueAtTime(VOLL,t+len-4);g.gain.setTargetAtTime(0,t+len-4,1.1)}
   s.connect(g);g.connect(lim);s.start(t,0,len+1);song={s,g:g.gain,whole};s.onended=()=>{song=null;wait=Math.max(wait,16)}
  }).catch(()=>asking=false)
 };
 function tickSong(){
  const on=soundOn&&!(window.human?.stage>=2);
  if(song&&!on){const s=song;song=null;s.g.cancelScheduledValues(ctx.currentTime);s.g.setTargetAtTime(0,ctx.currentTime,.15);s.s.stop(ctx.currentTime+1)}
  const hush=!!song;if(hush!==hushed){hushed=hush;if(house&&!QUIET&&!hot)glide(house,hush?.03:VOL,0,hush?.25:1.2)}
 }
 let hushed=false,step=0,big=false,sung=false,tick=.1,lastRun=performance.now();

 setInterval(()=>{
  if(!ctx){if(audioCtx)setup();return}
  if(!ready||ctx.state!=='running')return;
  // menu open: tuck the music behind the panel. Sound off: silence.
  const mode=!soundOn?'off':paused?'menu':'play';
  if(mode!==was){was=mode;const n=ctx.currentTime;glide(out.gain,mode==='off'?0:mode==='menu'?.5:1,n,mode==='off'?.05:.16);glide(tone.frequency,mode==='menu'?850:20000,n,.12)}
  const rn=performance.now();tick=Math.min(.6,(rn-lastRun)/1000);lastRun=rn;
  tickSong();
  if(paused)return;
  if(HUNTERS)tickHunt();
  const tag=['sniff','stalk','coil','jump','recover','bark'].includes(home26?.pet47?.state); // Inky the cat and Pip the dog, only once they are really after him
  const rush=mayhem56&&match56.running&&run13.left<=30; // the last half minute of a Mayhem run
  const boss=alarm.mode&&!!(underMode===5?wildFocus11:underMode===6?null:bossHere()),guardian=tag||rush||boss,want=!hunted&&(guardian||alarm.mode&&alarm.level>0&&!active&&alarm.truce<=0);
  calm=want?0:calm+tick;
  if(want&&!hot)hot=true;
  else if(!want&&hot&&(hunted||calm>(underMode?1.8:1)||alarm.truce>0||active))hot=false;
  // Story and Free Roam: toys and pets have their own small song. Guardians borrow it, lower and louder, until ST12 is made. The old chase song never plays here.
  big=hot&&(big||boss);const sing=hot&&!QUIET;
  if(sing&&!sung){sung=true;const b=nextBeat();glide(chase,VOLC,b,.13);if(!QUIET||partyOn)glide(house,0,b,.24)}
  else if(!sing&&sung){sung=false;const b=nextBeat();if(!QUIET&&!hunted)glide(house,VOL,b,.75);glide(chase,0,b,hunted?.2:1.15)}
  if(QUIET){tickToys(hot,hunted,big);tickStory();tickAir();tickSecret();tickLittle();bellClock();tickClock();tickTock()}
  const now=hunted?2:huntLevel>.15||stillV>0?1:0;
  if(!QUIET&&!hot&&now!==step)glide(house,now===2?0:now?.14:VOL,0,now?.3:1.6);
  step=now;
  if(QUIET)tickQuiet()
 },100);
 document.addEventListener('visibilitychange',()=>{if(ctx){if(document.hidden)ctx.suspend().catch(()=>{});else if(soundOn)ctx.resume().catch(()=>{})}});
 for(const e of ['pointerup','touchend','keydown'])addEventListener(e,()=>{if(ctx&&soundOn&&!document.hidden&&ctx.state!=='running')ctx.resume().catch(()=>{})},true);
 window.tmMusic=()=>({ready,hot,sung,tick:+(ticker?.v||0).toFixed(3),still:still?+still.g.value.toFixed(2):0,air:air?air.n+' '+air.g.value.toFixed(2)+(air.lp<DRY?' ~'+air.lp:''):'',kept:[...kept.keys()].length,toys:toys?+toys.g.value.toFixed(2):0,quiet:QUIET,bed:bed?.n||'',wait:+wait.toFixed(1),hunted,hunt:RUN.s?+RUN.g.value.toFixed(2):0,seek:SEEK.s?+SEEK.g.value.toFixed(2):0,song:song?(song.whole?'whole':'part'):'',state:ctx?.state,house:house?.value,chase:chase?.value,out:out?.gain.value,tone:tone?.frequency.value,t0,now:ctx?.currentTime,beat:BEAT})
})();
