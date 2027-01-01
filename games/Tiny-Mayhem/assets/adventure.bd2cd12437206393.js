'use strict';
const host13=window===parent?null:parent.TM13;
const ticket13=host13?.ticket||{mode:'free',slot:0};
const approvedLayout32=true;
const gameMode13=ticket13.mode,story13=gameMode13==='story',mayhem56=gameMode13==='mayhem',race13=mayhem56;
let playing13=false,ended13=false,tracking13=story13,route13='',timeIn13=0,gameReady13=false;
const ownsGun13=i=>mayhem56?!!(stats.tools13&1<<i):!story13||i>=10||!!(stats.tools13&1<<i);
const ownsRide13=i=>mayhem56?!!(stats.rides13&1<<i):!story13||!!(stats.rides13&1<<i)||i>3&&!!has50(fleetKeys55[i-4]);
function openStoryPanel13(html){
 clearInput();paused=true;$('overlay').hidden=true;$('hud').style.opacity=.13;
 $('content13').innerHTML=html;$('panel13').hidden=false;$('content13').scrollTop=0;
}
function closeStoryPanel13(){
 $('panel13').hidden=true;$('content13').replaceChildren();resume()
}
function surface13(){return $('panel13')&&!$('panel13').hidden}
const saveKey='tiny-mayhem-v1';
function checkpoint13(){
 if(!story13||!stats.escape13)return 'bed';
 if(active)return stats.checkpoint13||'room';
 if(underMode===6)return 'finch';if(underMode===5)return 'yard';
 if(underMode===1)return inLab10()?'lab':'cellar';
 if(underMode)return stats.checkpoint13||'room';
 if(player.z<46)return wingAt(player)<0?'bed':wingInfo[wingAt(player)].key;
 if(player.y>=-4)return 'gallery';
 let a=homeArea(player);
 return ({Kitchen:'kitchen','Dining room':'dining','Living room':'lounge',Bathroom:'wash',Laundry:'laundry'})[a]||'entry'
}
function save(){
 if(gameMode13==='roam'){dirty=false;lastSave=time;return}
 if(!gameReady13||race13||ended13)return;
 if(story13){checkSuits65();stats.night14=!!night;stats.chapter13=chapterNum13();stats.checkpoint13=checkpoint13();stats.playTime13=Math.floor(timeIn13)}
 const data={stats,chaos,passed,usedGuns,focusTask,focusKey:missions[focusTask]?.[2],focusNeed:missions[focusTask]?.[3],focusName:missions[focusTask]?.[0],soundOn,edition:6,cleared:missions.filter(done).length};
 if(host13)host13.store(JSON.stringify(data),ticket13);
 else try{localStorage.setItem(story13?'tm-story'+ticket13.slot:saveKey,JSON.stringify(data))}catch{}
 dirty=false;lastSave=time
}
function restore(){
 let data=ticket13.data;
 if(!host13&&!race13&&!data)try{data=JSON.parse(localStorage.getItem(story13?'tm-story'+ticket13.slot:saveKey))}catch{}
 soundOn=ticket13.audio!==false;
 if(data?.stats&&!race13){
   stats=data.stats;chaos=data.chaos||0;passed=data.passed||0;usedGuns=data.usedGuns||0;
   timeIn13=stats.playTime13||0;
   if(ticket13.audio===undefined)soundOn=data.soundOn!==false;
   focusTask=data.focusKey?missions.findIndex(m=>m[2]===data.focusKey&&m[3]===data.focusNeed):
     data.focusName?missions.findIndex(m=>m[0]===data.focusName):data.focusTask;
   if(!missions[focusTask]||done(missions[focusTask]))focusTask=nextTask();
   alarm.mode=!stats.chill
 }else if(ticket13.hero!=null)stats.heroKit={i:story13?0:ticket13.hero,s:mayhem56?(ticket13.suit65||0):0,c:null};
 if(!story13){
   // Keep story puzzles replayable, but never lock the facility map or vehicles.
   stats.openShelf9=1;stats.vault8=1;
 }
 if(mayhem56){focusTask=0;stats.chill=true;alarm.mode=false;stats.tools13=1;stats.rides13=0}
}
function exitToTitle13(){
 if(ended13)return;
 if(!host13){resume();return}
 save();paused=ended13=true;clearInput();host13.home(ticket13)
}
function resumePoint13(){
 if(gameMode13==='roam'){unbox55();return}
 if(mayhem56){begin56();return}
 if(!story13){
   if(stats.walked17&&residence26(stats.residence26))goLane17(true);
   return
 }
 const key=stats.checkpoint13;
 if(!stats.escape13||!key||key==='bed'){warp(1.32,0,26,0);pitch=-.072}
 else if(key==='finch'&&stats.walked17)goLane17(true);
 else if(key==='yard'&&stats.outdoor11)goYard11();
 else if(key==='lab'&&stats.vault8)arrive10();
 else if(key==='cellar'&&stats.into8)basement8(12);
 else{
  let p=places.find(a=>a[5]===key);
  if(!p||!allowPlace13(p)&&!(key===wingInfo[1].key&&canSneak16()))hallSpawn();else{warp(...p.slice(1,5));pitch=.059}
 }
 alarm.grace=6;cameraStep(.02,true)
}

// Enamel tokens inside the pocket book. Character portraits share eye highlights.
function art16(k){
 const navy='#101D3B',gold='#FFCA08',milk='#fff1d6',coral='#ff6657',ice='#59ebff',azure='#4384ef',moss='#9de483',rose='#ff999b',ginger='#e79248',plum='#a486ec';
 const p=(d,c='none',s=2.5)=>'<path d="'+d+'" fill="'+c+'" stroke-width="'+s+'"/>',
 o=(x,y,u,v,c,s=2.5)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+u+'" ry="'+v+'" fill="'+c+'" stroke-width="'+s+'"/>',
 r=(x,y,w,h,f,c,s=2.5)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+f+'" fill="'+c+'" stroke-width="'+s+'"/>',
 star=(x,y,n,c=gold)=>'<g transform="translate('+x+' '+y+') scale('+n/10+')">'+p('M0-10 3-3 11-2 5 3 6 10 0 7 -6 10 -5 3 -11-2 -3-3Z',c)+'</g>',
 eye=(x,y)=>o(x,y,2.9,4.7,navy,0)+o(x-.65,y-2.1,1.02,1.35,'white',0),
 smile=(w,y)=>eye(32-w,y)+eye(32+w,y)+p('M29 '+(y+5)+'q3 4 6 0','none',1.9),
 gleam=p('M16 16l4-2','white',1.8);
 let a='';
 switch(k){
 case 'truck':{
 const paint='#ff862d';
 a=p('M39 42L53 14H59L45 43Z',gold)+p('M57 16V24C64 31 51 33 53 26')+r(7,39,13,19,5,navy)+r(39,39,13,19,5,navy);
 a+=r(21,6,12,10,4,'#ffa400')+r(23,8,4,4,2,milk,0)+r(12,13,32,10,5,milk)+p('M13 20H43L46 33H56Q60 33 60 38V47H5V34L10 32Z',paint);
 a+=p('M16 21H39L41 33H12Z','#6be1e4',2)+eye(20,27)+eye(32,27)+r(4,33,37,15,4,paint)+r(3,42,36,9,4,milk);
 a+=o(10,38,3,3,gold,1.6)+o(33,38,3,3,gold,1.6)+p('M16 45Q21 51 27 45','none',2);
 a+=o(49,50,10,10,navy)+o(49,50,6,6,ice,0)+o(49,50,2,2,navy,0)+p('M12 9L9 6M41 9L44 6');break}
 case 'fly':{
 for(let s of [-1,1])a+='<g transform="translate(32 0) scale('+s+' 1)">'+p('M11 36Q34 18 29 40Q27 52 15 44Q24 56 12 56Q4 55 5 43Z',ice)+p('M8 23Q8 11 16 7')+o(16,7,4,4,gold)+'</g>';
 a+=o(32,49,11,12,'#fffc66')+o(29,53,4,3,milk,0)+o(32,30,22,18,gold)+r(14,21,36,23,11,navy);
 for(let x of [24,40])a+=r(x-3,26,6,12,3,ice,0)+o(x,29,1.8,2,'white',0);
 a+=p('M24 17L30 16',milk,0);break}
 case 'snail':{
 a=o(40,32,20,22,'#ff96bb')+p('M50 49C62 30 48 11 34 21S32 47 43 40Q51 33 42 29Q37 28 37 33','none',3)+o(47,17,4,2,milk,0);
 a+=p('M11 36L8 19M24 33L25 14','none',4)+o(8,19,5,5,milk)+o(25,14,5,5,milk);
 a+=p('M4 39C4 20 33 21 33 38Q32 50 57 48Q62 48 60 54Q58 59 23 58Q4 58 4 39Z',milk);
 a+=eye(12,37)+eye(25,37)+p('M16 43q3 4 6 0','none',1.9)+o(10,44,3,1.8,rose,0)+o(27,44,3,1.8,rose,0);break}
 case 'spider':{
 for(let s of [-1,1])a+='<g transform="translate(32 0) scale('+s+' 1)">'+p('M15 29L24 23L28 28M15 34L27 32L30 38M15 39L26 42L28 48M12 45L20 50L20 56','none',3.5)+'</g>';
 a+=o(32,35,20,19,'#7951b7')+r(22,5,20,15,3,'#393053')+r(22,13,20,5,1,gold,0)+r(17,17,30,5,2,navy);
 for(let x of [24,40])a+=o(x,33,7,8,milk,2)+eye(x,34);
 a+=p('M29 43q3 4 6 0','none',2)+p('M32 52Q15 41 20 57Q20 62 32 55Q44 62 44 57Q49 41 32 52Z',coral)+o(32,54,4,4,gold,2);break}
 case 'bat':{
 for(let s of [-1,1])a+='<g transform="translate(32 0) scale('+s+' 1)">'+p('M11 31Q23 17 30 22Q24 26 30 40Q20 37 17 49Q9 45 8 40Z',plum)+p('M14 33L23 28L21 40','none',1.7)+p('M5 22L17 7Q23 17 15 29Z','#574079')+p('M10 22L16 14L15 23Z',rose,0)+'</g>';
 a+=r(22,46,20,10,4,coral)+p('M34 51L42 49L50 56L42 59Z',coral)+o(32,34,19,17,'#393053');
 for(let x of [24,40])a+=o(x,32,3.3,4.9,gold,0)+o(x-1,30,1.25,1.62,milk,0);
 a+=p('M24 39L28 46L31 40H33L36 46L40 39Z',milk,0)+o(32,37,2,1.5,rose,0);break}
 case 'plane':{
 a=p('M19 51L23 39H41L45 51','none',4)+r(15,48,8,11,3,navy)+r(41,48,8,11,3,navy);
 a+=p('M10 15L13 42M54 15L51 42M17 15L32 39L47 15','none',3)+r(5,38,54,8,4,coral);
 a+=o(32,23,10,13,ice)+r(2,8,60,9,4,coral)+p('M10 10V15M54 10V15',gold,0)+r(9,9,5,7,1,milk,0)+r(50,9,5,7,1,milk,0);
 a+=o(32,34,14,14,coral)+o(32,34,10,10,navy)+p('M32 34Q39 10 48 18Q55 26 32 34Q24 58 16 50Q9 42 32 34Z',milk)+o(32,34,5,5,gold);break}
 case 'ball':a=o(32,32,27,27,'#ff8b2d',3)+p('M10 47Q42 58 56 22Q65 56 30 57Q15 55 10 47Z','#ee5c26',0)+p('M12 14Q29 27 51 51M11 49Q29 28 52 15M28 6Q29 27 58 29M6 34Q28 32 36 58','none',2.8)+o(18,22,4,3,'#ffda88',0);break;
 case 'pilot':{
 const hide='#77402e';
 for(let x of [13,51])a+=o(x,23,11,12,'#ba7047')+o(x,23,7,8,rose,0);
 a+=o(32,37,21,22,'#bd754b')+o(32,47,13,11,milk,0)+smile(10,37)+o(32,43,4,2.8,navy,0)+p('M18 45L5 41M18 48L6 51M46 45L59 41M46 48L58 51','none',1.8);
 a+=p('M10 35V26Q10 6 32 6Q54 6 54 26V35H49L45 26Q32 23 19 26L15 35Z',hide)+p('M11 20H53','none',5);
 for(let x of [22,42])a+=o(x,18,10,10,'#ef4140')+o(x,18,6,6,'#71d4ec',1.7)+o(x-1.8,16,2.1,2,milk,0);break}
 case 'kite':a=p('M31 46C48 45 30 61 53 58')+p('M38 52L42 46L45 55L35 58L35 48Z',coral)+p('M29 4L56 21L31 49L5 24Z',gold)+p('M29 4L30 23L5 24Z',coral,1.8)+p('M30 23L56 21L31 49Z',azure,1.8)+eye(20,21)+eye(40,20)+p('M25 28Q30 34 35 27')+o(15,26,3,1.6,rose,0)+o(45,25,3,1.6,rose,0);break;
 case 'house17':{
 a+=r(42,7,9,17,1,'#bc6251')+r(9,22,46,36,2,'#ffc04b')+p('M3 23L32 4L61 23L57 29L32 13L7 29Z','#945240')+p('M9 40H55M5 59H59','none',3);
 for(let x of [16,39])a+=r(x,26,9,10,1,ice,2)+r(x+1,27,3,8,0,milk,0);
 for(let x of [13,43])a+=r(x,45,8,9,1,ice,2);
 a+=r(25,42,14,17,2,'#0aaba8')+o(35,51,1.6,1.6,gold,0);break}
 case 'tape':a=r(5,13,54,40,7,plum)+r(10,20,44,20,9,navy)+o(21,30,6,6,milk,0)+o(43,30,6,6,milk,0)+p('M15 52L20 43H44L49 52Z',ice);break;
 case 'bag':a=p('M23 17V9Q23 4 32 4T41 9V17',ginger,4)+r(8,12,48,45,13,coral,4)+r(15,27,34,24,7,gold,3)+p('M16 35H48')+r(37,33,6,10,2,milk)+star(32,20,6,milk);break;
 case 'bird':a=p('M33 19Q20 7 31 5Q34 5 34 10Q40 0 46 8Q49 14 33 19',ice)+o(32,36,26,22,'#31bfff')+o(32,41,21,16,milk,0)+eye(21,34)+eye(43,34)+p('M26 42Q32 35 38 42Q32 54 26 42Z',gold)+o(14,42,4,2.2,rose,0)+o(50,42,4,2.2,rose,0)+p('M13 26Q17 20 24 20','none',2);break;
 case 'steel':a=o(32,32,26,26,'#839bb8')+p('M7 32Q29 46 57 29L56 36Q31 53 8 38Z',coral,1.2)+o(23,20,8,5,milk,0);break;
 case 'moth':{
 a=p('M24 28Q24 6 10 6 M40 28Q40 6 54 6')+o(10,6,3,3,gold)+o(54,6,3,3,gold);
 for(let i of [-1,1])a+='<g transform="translate(32 0) scale('+i+' 1)">'+p('M0 48Q-28 68-26 44Q-37 0-14 18L0 41Z',plum)+o(-23,24,4,5,gold,1)+o(-20,49,3,3,gold,1)+'</g>';
 a+=o(32,49,11,11,milk)+o(32,34,18,16,'#382b56')+o(24,35,3,6,gold,0)+o(40,35,3,6,gold,0)+star(32,20,5);break}
 case 'cricket':{
 const moth=k==='moth',tone=moth?'#ffdd90':moss;
 a=p('M24 28Q24 6 10 6 M40 28Q40 6 54 6')+o(10,6,3,3,coral)+o(54,6,3,3,coral);
 for(let i of [-1,1])a+='<g transform="translate(32 0) scale('+i+' 1)">'+p('M0 48Q-28 66-26 47Q-37 10-14 22L0 41Z',moth?'#ffe6ba':'#39c89f')+p('M-28 31L-14 39M-26 46L-12 43')+'</g>';
 a+=o(32,49,12,11,ginger)+o(32,34,20,16,tone)+smile(9,35)+star(32,21,6,moth?gold:milk);break}
 case 'owl':a=p('M10 30L6 7 25 14Q32 11 39 14L58 7 54 30Q64 57 32 59Q0 57 10 30',ginger)+o(21,33,13,14,milk)+o(43,33,13,14,milk)+eye(22,33)+eye(42,33)+p('M26 41L32 49L38 41L32 37Z',gold)+p('M10 21L28 26M54 21L36 26');break;
 case 'bunny':a=o(20,20,8,18,milk)+o(44,20,8,18,milk)+o(20,18,4,11,rose,0)+o(44,18,4,11,rose,0)+o(32,41,24,19,milk)+smile(11,41)+o(32,45,2.4,2,coral,0);break;
 case 'fox':a=p('M9 29L8 6L26 17H38L56 6L55 29L61 41L32 59L3 41Z','#ff8953')+p('M6 41Q23 33 32 48Q41 33 58 41L32 57Z',milk,0)+eye(21,32)+eye(43,32)+o(32,44,4,3,navy)+p('M21 22L15 17L16 25M43 22L49 17L48 25',milk,0);break;
 case 'mouse':case 'bear':case 'cat':case 'dog':case 'elephant':{
 let f=k==='mouse'?'#c5bcdb':ginger;
 for(let x of [14,50])a+=o(x,20,12,13,f)+o(x,20,7,8,rose,0);
 a+=o(32,37,22,21,f)+o(32,46,11,9,milk,0)+smile(10,36)+o(32,43,4,2.7,navy,0);
 if(k==='mouse')a+=p('M19 43L5 40M19 46L5 50M45 43L59 40M45 46L59 50','none',1.7); break}
 case 'robot':case 'echo':a=p('M31 18L41 6')+o(41,6,4,4,coral)+r(2,26,60,16,4,gold)+r(8,14,48,40,13,k==='echo'?plum:azure)+r(13,20,38,26,10,navy)+r(20,26,6,13,4,ice,0)+r(38,26,6,13,4,ice,0)+p('M22 54V60H42V54',gold);break;
 case 'key':a=p('M28 26L52 3L60 11L55 16L60 21L54 27L49 22L43 28L46 31L40 37L37 34L31 40',gold)+o(21,42,17,17,gold)+o(20,43,8,8,'#fff2b1')+p('M45 15L34 26','none',1.5);break;
 case 'lock':a=p('M18 32V21A14 14 0 0 1 46 21V32',milk,6)+r(9,25,46,33,8,gold)+o(32,38,5,5,navy)+r(29,39,6,11,3,navy,0);break;
 case 'note':a=r(5,13,54,39,5,milk)+p('M6 18L32 36L58 18M7 49L23 31M57 49L41 31')+star(32,36,10,coral);break;
 case 'wing':case 'feather':a=p('M8 50Q2 29 19 24Q39 20 54 7Q61 19 44 30L54 28Q50 40 34 43L41 45Q23 58 8 50Z',ice)+p('M6 56Q15 40 39 29')+star(18,26,8);break;
 case 'moon':a=p('M43 6A26 26 0 1 0 58 43Q21 54 43 6Z',gold)+star(49,22,8,milk);break;
 case 'thread':case 'ribbon':a=r(14,11,36,42,6,coral)+r(10,7,44,8,3,gold)+r(10,48,44,8,3,gold)+p('M14 21L50 28M14 28L50 35M14 35L49 42M49 37Q64 40 56 58');break;
 case 'gear':case 'bolt':case 'wheel':case 'button':case 'coin':{
 let c=k==='wheel'?plum:gold;if(k==='gear')for(let i=0;i<8;i++)a+='<g transform="rotate('+45*i+' 32 32)">'+r(27,3,10,13,2,gold)+'</g>';
 a+=o(32,32,23,23,c)+o(32,32,15,15,'#e48224');
 if(k==='coin')a+=star(32,32,12,milk);else a+=o(32,32,9,9,ice);break}
 case 'tool':a=p('M42 27L18 55Q9 63 5 52L34 20Q30 3 48 5L41 14L49 22L59 14Q60 32 42 27Z','#91cde4')+o(12,52,2,2,navy);break;
 case 'bell':a=o(32,51,7,7,coral)+p('M7 48Q19 39 16 29Q16 12 32 12Q48 12 48 29Q45 39 57 48Z',gold)+o(32,9,4,4,gold)+p('M23 29Q22 23 29 20');break;
 case 'lamp':case 'battery':a=r(24,3,16,11,4,ginger)+r(15,10,34,48,6,ice)+r(15,10,34,11,5,gold)+p('M34 22L22 40H31L29 51L43 32H34Z',gold);break;
 case 'heart':a=p('M32 55L9 32C-4 14 18 0 32 18C46 0 68 14 55 32Z',coral)+p('M17 28L25 35M21 24L29 31');break;
 case 'book':a=p('M6 14Q24 9 32 17Q40 9 58 14V52Q40 47 32 55Q24 47 6 52Z',milk)+p('M32 17V54M12 23L25 25M12 31L25 33M39 41L52 39')+star(45,26,8,coral);break;
 case 'lens':case 'eye':case 'camera':a=r(4,15,56,37,7,azure)+r(20,9,24,10,3,ginger)+o(32,34,15,15,milk)+o(32,34,10,10,navy)+o(29,31,4,4,ice,0)+o(51,22,3,3,coral);break;
 case 'music':a=p('M20 45V14L53 6V42L48 44V20L25 26V45Z',coral)+o(16,47,10,8,coral)+o(44,42,10,8,coral);break;
 case 'spring':a=p('M16 9C64 8 56 37 19 26S54 12 51 33S-4 44 16 35S71 48 37 56','none',5);break;
 case 'leaf':a=p('M14 50Q-5 10 55 7Q57 63 14 50Z',moss)+p('M7 57L43 20M32 31H46M23 41V27');break;
 default:a=star(32,31,26)+p('M18 28L26 26','none',1.6)
 }
 return '<svg viewBox="0 0 64 64" fill="none" stroke="'+navy+'" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+a+'</svg>'
}

// One pocket per profile. Inventory identifiers are domain data, never HTML.
const kit16=Object.create(null);
function items16(map){Object.assign(kit16,map)}
function pocketIDs16(){return Array.isArray(stats.bag16)?[...new Set(stats.bag16.filter(k=>typeof k==='string'&&kit16[k]))]:[]}
function has16(k){return !!(Array.isArray(stats.bag16)&&stats.bag16.includes(k))}
function give16(k){
 if(!kit16[k]||has16(k))return false;
 (stats.items18??={})[k]="backpack";stats.bag16=[...pocketIDs16(),k];dirty=true;syncPocket16(true);return true
}
function take16(k){
 if(!has16(k))return false;
 if(stats.items18?.[k]==="backpack")(stats.items18??={})[k]="used";stats.bag16=pocketIDs16().filter(i=>i!==k);dirty=true;syncPocket16(false);return true
}
function safe16(s){return String(s??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/\n/g,'<br>')}
function syncPocket16(pop){
 const b=$('pouch16');if(!b)return;
 const n=pocketIDs16().length;b.dataset.n=n||'';b.ariaLabel='Pockets, '+n+' items';
 if(pop){b.classList.remove('hop16');void b.offsetWidth;b.classList.add('hop16')}
}
function sayMemory16(name,text,face){
 if(!story13&&underMode!==6)return;
 let log=Array.isArray(stats.voices16)?stats.voices16:[];
 let at=underMode===3?'Inside the walls':homeArea(player);
 let line=[String(name),String(text).replace(/[<>]/g,''),String(face),String(at)];
 stats.voices16=[line,...log.filter(r=>Array.isArray(r)&&r[0]!==name)].slice(0,24);
 dirty=true
}
function talk16(name,text,options={}){
 const {face='note',action,go,item}=options;
 const info=kit16[item];
 if(options.remember!==false)sayMemory16(name,text,face);
 const token=info?'<span class="token16">'+draw16(info[2])+'<b>'+safe16(info[0])+'</b></span>':'';
 openStoryPanel13('<section class="talk16"><div class="med16">'+draw16(face)+'</div><article><h2>'+safe16(name)+'</h2><p>'+safe16(text)+'</p><footer>'+token+'<button id="accept16">'+safe16(action||'Got it')+' <span>›</span></button></footer></article></section>');
 const btn=$('accept16');
 btn.onclick=()=>{if(!btn.isConnected)return;alarm.grace=max(alarm.grace,1.5);sfx('click8');closeStoryPanel13();if(go)go();save();syncPocket16(false)};
 save()
}
addEventListener('keydown',e=>{
 if(mayhem56||e.repeat||(!story13&&underMode!==6)||ended13||e.ctrlKey||e.metaKey||e.altKey||e.target.tagName==='INPUT')return;
 if(e.code==='KeyI'&&$('things16')){e.preventDefault();e.stopImmediatePropagation();closeStoryPanel13();return}
 const ok=$('accept16');
 if(ok&&['KeyE','Enter','Space'].includes(e.code)&&e.target!==$('dismiss13')){e.preventDefault();e.stopImmediatePropagation();ok.click();return}
 if(e.code==='KeyI'&&gameReady13&&!paused&&!peek&&!storyOpen8&&!active&&!surface13()){e.preventDefault();openPocket16()}
},true);
function openPocket16(tab='bag',back=null){
 let list=pocketIDs16(),notes=Array.isArray(stats.voices16)?stats.voices16:[],memory=tab==='voices';
 const card=(pic,t,info,where)=>'<article><div class="pin16">'+pic+'</div><div><h3>'+safe16(t)+'</h3>'+(where?'<small>'+safe16(where)+'</small>':'')+'<p>'+safe16(info)+'</p></div></article>';
 const print=memory?notes.filter(r=>Array.isArray(r)).map(([speaker,words,who,area])=>card(draw16(who),speaker,words,area)):list.map(k=>{const [name,desc,face]=kit16[k];return card(draw16(face),name,typeof desc==='function'?desc():desc,'')});
 let now=isCourt18()?courtInfo18(courtPin18||(!won18('tea')?'tea':!won18('train')?'train':'park')):underMode===6?laneCurrent17():current13();
 openStoryPanel13('<section class="pocket16"><header>'+draw16('bag')+'<h2>My pockets</h2></header><nav><button id="things16" aria-pressed="'+!memory+'">Items · '+list.length+'</button><button id="heard16" aria-pressed="'+memory+'">Conversations</button></nav><div class="entries16">'+(print.join('')||'<p class="empty16">'+(memory?'Talk to a toy to keep a copy of what they said.':'Your pockets are empty. Keep an eye out for things the toys need.')+'</p>')+'</div><footer><div><strong>'+safe16(now.title)+'</strong><p>'+safe16(stats.compass14&&now.hint||now.text)+'</p></div><button id="back16">'+(back?'Back to lock':'Missions')+'</button></footer></section>');
 $('things16').onclick=()=>openPocket16('bag',back);$('heard16').onclick=()=>openPocket16('voices',back);$('back16').onclick=()=>{if(back)return back();closeStoryPanel13();openMenu(0)};
}
function initPocket16(){
 const b=document.createElement('button');b.id='pouch16';b.title='Pockets (I)';b.innerHTML=draw16('bag');b.hidden=!story13;$('tr').prepend(b);on('pouch16',()=>{if(!paused)openPocket16()});syncPocket16(false)
}
function draw16(id){return art16(id)}
// A found clue stays with the hero even if they found it before the request.
// These are the same actual mission states used by older profiles.
items16({
 reel16:['June’s recording','Three voices after the music stops. The reel fits the glass star’s left socket.','tape'],
 stitch16:['One red thread','A strand from Thimble’s patched heart. It trembles whenever the wish engine ticks.','thread'],
 card16:['A postcard from June','Three sketches for the lantern. A coin underwater, a flash in the branches and sunshine on a petal.','note'],
 glint16:['Pirate gold','A little gold star from the wreck in the pool. One of the lights June drew on her postcard.','coin'],
 light16:['Trapped sunlight','A petal from your sunflower. All it needs is somewhere to shine.','leaf'],
 flash16:['June’s signal','One short flash, one long. The striped lantern on the patio is blinking back.','lamp']
});
const keepsakes16=[
 ['tape10','reel16','free10'],['seam10','stitch16','free10'],
 ['postcard11','card16','fair11'],['poolGold11','glint16','fair11'],
 ['petal11','light16','fair11'],['morse11','flash16','fair11']
];
function laterPockets16(key){
 for(let [start,id,end] of keepsakes16)if(!key||key===start||key===end){
   if(stats[start]&&!stats[end])give16(id);else take16(id)
 }
}
function postReady16(){
 return !stats.final13&&stats.escape13&&stats.vault8&&stats.postcard11&&stats.fair11&&chron10.every(k=>stats[k])
}
function deliverReply16(){
 talk16('Pipit','Special delivery! June put this in my basket after the lanterns lit up. First letter I’ve flown all the way from the porch since you fixed my wing.',{face:'bird',action:'Open the letter',go:finishStory13})
}

// June’s midnight post. The key lives beneath the first flight hoop.
// The rescue is independent of the repair order; anyone can find Nib first.
items16({
 bentWing16:['Bent wing','Pipit’s starboard wing. Someone marked the hinge with a little spool.','wing'],
 brassRing16:['Brass washer','Mallow wore this as a crown. Just the right size for a tiny hinge.','gear'],
 brightWing16:['Mended wing','It clicks when it moves. Pipit is waiting on the runway.','feather'],
 roomKey16:['Runway key','A brass key with little wings like the ones beside the bedroom door.','key']
});
const flightLog13={
 sites:[V(-1.16,.78,19.35),V(24.82,1,-16.35),V(-24.71,.77,-17.2),V(.79,.95,43.48)],
 trap:V(23.7,.73,35.37),mag:V(12,.36,31),nest:V(0,7.3,3.06),
 start:-1,lift:-1,flying:-1,trail:[],actions:[]
};
function mysteryHint13(){
 const a=flightLog13,[mail,bench,mum,lock]=a.sites;
 const hint=(title,text,p,hint,progress)=>({title,text,p,hint,progress});
 if(has16('roomKey16')||stats.escape13)return hint('The winged lock','A pair of wings on the key. Another pair by the door.',lock,'Turn the brass key in the little lock just left of the bedroom door.',.93);
 if(stats.flew16)return hint('Special delivery',a.flying<0?'Pipit’s back on the runway. Something brass is dangling from his mailbag.':'Pipit is flying up to his post basket. Watch for a flash of gold.',mail,'Wait by the runway and speak to Pipit when he lands.',.86);
 if(has16('brightWing16'))return hint('Cleared for takeoff','Pipit’s wing is warm from the workbench. He’s been waiting a long time to fly.',mail,'Bring the wing back to the blue bird near the runway.',.75);
 if(stats.carryNib16)return hint('A familiar smell','Nib is following you. The crumbs beneath the bed smell like home.',mum,'Take Nib under the blue bed and talk to Mallow beside the lantern.',.51);
 if(stats.freeNib16&&!stats.homeNib16)return hint('Little stowaway','Something small and dusty is shivering beside the tipped thimble.',a.trap,'Talk to Nib by the silver thimble in front of the wardrobe.',.44);
 if((stats.askMum16||stats.heardNib16)&&!stats.homeNib16){
   if(!stats.heardNib16&&magnetTime<=0)return hint('The runaway','Mallow heard squeaking where June keeps her clothes. A scrap of red wool caught on the way.',a.trap,'Look for a trembling silver thimble between the wardrobe and the bedroom door.',.29);
   if(magnetTime<=0)return hint('Heavy metal','The steel thimble is too heavy. June has a toy that pulls things without touching them.',a.mag,'Press the purple Star magnet switch near the door. It can be used again.',.36);
   return hint('A little pull','The magnet is humming. Get it close to that steel thimble!',a.trap,'Walk right up to the rattling thimble before the charge fades.',.42)
 }
 if(!has16('bentWing16'))return hint('Grounded','A flight has gone missing. A blue mailbird is waiting on the runway with one wing hanging low.',mail,'Talk to Pipit, the blue mailbird just ahead of your starting spot.',stats.homeNib16?.54:0);
 if(!stats.bobbin16||has16('brassRing16'))return hint('The repair shop',has16('brassRing16')?'A washer and a broken wing. A clockwork mechanic could put them together.':'Look for a spool of thread where June’s pencils roll out of reach.',bench,'Meet Bobbin at the striped workbench under the computer desk.',has16('brassRing16')?.64:.12);
 return hint('A tiny crown','A trail of crumbs runs past a tiny lantern. Someone with a brass crown lives there.',mum,'Talk to Mallow under the blue bed. Look for a warm lantern.',.21)
}
// The leaf is normally baked into the room. Keep a separate pivot only
// during this chapter, so the very same door can fold flat after the solve.
function holdDoor13(leaf){
 if(!story13||stats.escape13)return;
 let a=flightLog13;
 a.openSlabs=statics.splice(-3);
 a.closed=solid(10.9,17,45.2,16.65,34.05,1.88);
 a.closed.kind='flightLatch';
 leaf.removeFromParent();
 const pivot=a.pivot=new T.Group();pivot.position.set(19.26,0,44.83);
 // Back of the door. The "Pilots Only" placard is on the hallway side.
 for(let s of [-1,1])for(let y of [8.2,25.46]){
   roundBox(leaf,s*3.94,y,-.15,6.64,13.23,.31,0xd68145,.12);
   roundBox(leaf,s*3.94,y,-.328,6.12,12.66,.22,0xffb768,.1)
 }
 const knob=group(leaf,-6.46,16.2,-.19);
 for(let [z,r,d,c] of [[0,.96,.31,0xaa643e],[-.3,.82,.26,0xffb51b],[-.75,.37,.68,0x9e583b]])
  cyl(knob,0,0,z,r,d,c,16).rotation.x=pi/2;
 ball(knob,0,0,-1.29,.8,0xffbe1f);
 // The compass crest of June's little club.
 const sign=group(leaf,0,19.3,-.57);sign.rotation.y=pi;
 cyl(sign,0,0,0,4.34,.43,0x884c37,36).rotation.x=pi/2;
 cyl(sign,0,0,.23,4.1,.24,ink,36).rotation.x=pi/2;
 ring(sign,0,0,.365,3.75,.175,yellow);
 for(let j=0;j<12;j++){
  let th=j*pi/6;ball(sign,sin(th)*3.2,cos(th)*3.2,.397,.11,white)
 }
 for(let s of [-1,1])for(let i=0;i<3;i++)roundBox(sign,s*(4.64-.27*i),1.2-i*.83,.073,3.7-i*.54,.75,.195,i===1?0xf93b38:yellow,.085);
 starStamp(sign,0,0,.4,2.7,0xffd03a);
 const doorMesh=batch(leaf,true);
 doorMesh.position.set(-8.36,0,.45);pivot.add(doorMesh);
}
function unlatch13(){
 const a=flightLog13;
 if(!a.closed)return;
 const remove=arr=>{let i=arr.indexOf(a.closed);if(i!==-1)arr.splice(i,1)};
 remove(statics);remove(platforms);
 for(const items of blockedCells.values())remove(items);
 statics.push(...a.openSlabs);platforms.push(...a.openSlabs);
 for(let o of a.openSlabs){
  for(let x=Math.floor((o.x1-2)/12);x<=Math.floor((o.x2+2)/12);x++)
   for(let z=Math.floor((o.z1-2)/12);z<=Math.floor((o.z2+2)/12);z++){
     const key=(x+24)*50+z+10;
     if(!blockedCells.has(key))blockedCells.set(key,[]);
     blockedCells.get(key).push(o)
   }
 }
 a.closed=null
}
function wingVisit16(k){
 const a=flightLog13;
 const speak=(name,face)=>(text,action,go,item)=>talk16(name,text,{face,action,go,item});
 const pip=speak('Pipit','bird'),bob=speak('Bobbin','robot'),ma=speak('Mallow','mouse'),nib=speak('Nib','mouse');
 if(k===0){
  if(stats.final13)return pip('June made me a new route. All the way from the porch to the top bunk, with a stop for crumbs at Mallow’s.');
  if(stats.escape13)return pip('The last time that door opened, June ran through in one sock. If you find the other, keep it. Makes a fine sleeping bag.');
  if(has16('roomKey16'))return pip('See the wings down by the door? Dad put that little lock there so I could let myself out.');
  if(stats.flew16){
   if(a.flying>=0)return;
   return pip('There it is! June always said, “Leave a way out for the little ones.” This key’s yours now.','Take the key',()=>{
    if(!has16('roomKey16')){give16('roomKey16');point(145,false);sfx('star');spark(a.sites[0],18,yellow,4);save()}
   },'roomKey16')
  }
  if(has16('brightWing16'))return pip('That’s my wing! Snap it on and I’ll fly up to my post basket for the key.','Fit the wing',()=>{
    take16('brightWing16');stats.flew16=1;a.flying=time;vel.x=vel.z=0;alarm.grace=max(alarm.grace,8);alarm.push.set(0,0,0);save();
    sfx('chirp:whistle');spark(a.sites[0],20,0x58cdff,4);
    yaw=atan2(-player.x,player.z-3.06);pitch=.12;lookTime=2.9;cameraStep(0,true)
  },'brightWing16');
  if(has16('bentWing16'))return pip('Look for the little striped bench under June’s desk. That’s where Bobbin stitched up my mailbag.');
  return pip('I keep June’s key up in my post basket. I can’t fly to it with a bent wing. Could you take this to Bobbin under the desk?','Take the wing',()=>{
   give16('bentWing16');sfx('button');save()
  },'bentWing16')
 }
 if(k===1){
  if(stats.flew16||has16('roomKey16')||stats.escape13)return bob('Did you hear him? That little whistle at the top of his climb? I put that in myself.');
  if(has16('brightWing16'))return bob('Go on, fit that wing. I want to hear the sound of two wings beating again.');
  if(!has16('bentWing16'))return bob('Hear that rattle on the runway? It’s Pipit. If I had his bad wing on this bench, I could fix it.');
  stats.bobbin16=1;save();
  if(!has16('brassRing16'))return bob('The hinge needs a brass washer. Mallow wears my last one as a crown. Follow the crumbs under the bed. She might trade.');
  return bob('Perfect fit! Hear that click? Now the wing can bend without breaking.','Mend the wing',()=>{
    take16('bentWing16');take16('brassRing16');give16('brightWing16');point(175,false);sfx('star');spark(a.sites[1],23,yellow,4);save();a.wound=time
  },'brassRing16')
 }
 if(k===2){
  if(stats.homeNib16||stats.escape13)return ma(has16('brassRing16')?'Now, who needs my little crown more than me? Bobbin, I’d say.':'Nib has been telling me how brave he was under that thimble. Funny, I could hear him squeaking all the way from here.');
  if(stats.carryNib16)return ma('Nib! Oh, my little crumb. Take my crown, friend. It used to be a washer in Bobbin’s workshop.','Bring Nib home',()=>{
    stats.homeNib16=1;stats.carryNib16=0;give16('brassRing16');point(230,false);
    sfx('mouse');spark(a.sites[2],19,0xfeeb93,4);save()
  },'brassRing16');
  stats.askMum16=1;save();
  if(stats.freeNib16)return ma('You found him? He’s afraid to come home alone. Ask him to follow you.');
  return ma('My Nib chased a red thread toward the wardrobe. I heard a clang. Now he’s gone! I’d give my crown to see him safe.');
 }
 if(k===3){
  if(stats.escape13)return;
  if(!has16('roomKey16'))return talk16('A tiny keyhole','Two brass wings and a scratch in the paint shaped like a bird’s foot.',{face:'lock'});
  return talk16('The winged lock','A perfect fit. Something is moving on the other side of the door.',{face:'lock',item:'roomKey16',action:'Turn the key',go:()=>{
   take16('roomKey16');setStat('escape13',1,true);point(700,false);save();sfx('win');
   spark(a.sites[3],26,0xffda45,6);wave(a.sites[3],aqua,4);
   yaw=atan2(10.9-player.x,player.z-49);pitch=-.11;lookTime=2.65;cameraStep(0,true)
  }})
 }
 if(k===4){
  if(stats.carryNib16||stats.homeNib16||stats.escape13)return;
  if(stats.freeNib16)return nib('I’m never chasing thread again. Will you walk me back to Mama? She keeps a light on under the bed.','Walk together',()=>{
    stats.carryNib16=1;sfx('mouse');save()
  });
  stats.heardNib16=1;save();
  return nib('Psst! Over here! I’m stuck under June’s steel thimble. If only we had a magnet… I saw a purple one by the door.');
 }
}
function initMystery13(){
 if(!story13)return;
 const a=flightLog13,room=houseGroups.bed;
 if(a.pivot)room.add(a.pivot);
 const g=a.stage=group(room),cream=0xfff1d6,brass=0xffb629,sky=0x55d6ff,denim=0x245bcc,velvet=0xd32953,seal=0x9a562e,tea=0x844535;
 const mk=(p,fn,x=0,y=0,z=0)=>{const source=new T.Group();fn(source);let m=batch(source);m.position.set(x,y,z);p.add(m);return m};
 const dot=(p,x,y,z,rx,ry,rz,c,ang=0)=>{let o=ball(p,x,y,z,1,c);o.scale.set(rx,ry,rz);o.rotation.z=ang;return o};
 const shadow=(p,x,z,w,d)=>{let m=mesh(p,flatGeo,shadowMat,x,.063,z);m.rotation.x=-pi/2;m.scale.set(w,d,1);return m};
 const post=(p,from,to,r,c)=>{const start=V(...from),end=V(...to),m=cyl(p,...start.clone().lerp(end,.5).toArray(),r,start.distanceTo(end),c,7);m.quaternion.setFromUnitVectors(up,end.sub(start).normalize());return m};
 const eye=(q,x,y,z,r)=>{dot(q,x,y,z,r,r*1.34,r*.59,0x122046);dot(q,x-.024,y+.043,z+.044,r*.36,r*.46,.024,white)};
 const round=(q,x,y,z,w,h,d,c)=>roundBox(q,x,y,z,w,h,d,c,.07);
 const sites=[...a.sites,a.trap];
 const [P,B,M,L,N]=sites;
 const sgn=[-1,1];
 // Pipit's postal satchel, removable wing, and bent tip.
 let plinth=group(g,P.x,.04,P.z);
 const bird=a.pipit=group(plinth,0,.75,0);
 shadow(plinth,0,0,3.65,2.7);
 buildPipit17(bird,a);
 a.key=mk(bird,p=>{
  ring(p,0,.32,0,.27,.076,yellow);starStamp(p,0,.32,.036,.126,brass);
  cyl(p,0,-.26,0,.081,.684,brass,9);
  for(let j=0;j<2;j++)round(p,.102,-.51+.21*j,0,j?.24:.357,.111,.14,yellow)
 },0,-.046,1.181);
 // The post basket hangs on the existing model plane hoop.
 const basket=mk(g,p=>{
  for(let s of sgn){
   post(p,[s*.642,.22,0],[s*.64,1.171,0],.04,0x8d452d);
   ring(p,s*.64,1.126,0,.113,.04,brass)
  }
  cyl(p,0,-.127,0,.823,.647,0xc87038,18,.654);
  for(let j=0;j<5;j++)ring(p,0,.208-j*.137,0,.813-j*.03,.075,j%2?0xde8346:0xfcb44e).rotation.x=pi/2;
  for(let s of sgn)round(p,s*.282,.282,.032,.58,.525,.11,white).rotation.z=-s*.42;
  round(p,0,-.042,.798,.928,.513,.106,0xfdf3d3);
  for(let s of sgn)cube(p,.209*s,.027,.873,.502,.04,.024,tea).rotation.z=s*.52;
  starStamp(p,0,-.081,.899,.139,velvet)
 },...a.nest.toArray());basket.rotation.y=-.131;
 // Bobbin is built around a spool, with a ticking winding key and a jeweler's loupe.
 const work=group(g,B.x,0,B.z);
 a.bench=work;work.rotation.y=-1.35;shadow(work,0,-.12,4.79,3.53);
 const r=a.bot=group(work,0,0,0);
 mk(r,p=>{
  for(let s of sgn){
   round(p,.334*s,.223,.031,.533,.344,.71,ink);
   round(p,.334*s,.301,.081,.511,.253,.624,0xcb533a);
   post(p,[s*.48,.991,0],[s*.771,.749,.233],.126,brass);
   dot(p,.782*s,.741,.226,.182,.18,.184,ink)
  }
  cyl(p,0,.818,0,.486,.64,0x0a8486);
  for(let j of [0,1,2,3])ring(p,0,.595+.124*j,0,.49,.059,0x41e7d5).rotation.x=pi/2;
  for(let y of [.433,1.147])cyl(p,0,y,0,.58,.145,brass);
  for(let j of [0,1,2])dot(p,.11*j-.115,.831,.551,.052,.053,.05,0xffe796)
 });
 a.botHead=mk(r,p=>{
  roundBox(p,0,0,0,1.53,1.147,1.041,0xf46e41,.247);
  roundBox(p,0,.042,.427,1.373,.895,.367,0xffae3c,.169);
  roundBox(p,0,.042,.586,1.224,.748,.171,0x152c46,.081);
  for(let s of sgn){
   dot(p,s*.254,.084,.682,.104,.16,.051,flat(0x76fff2));
   cyl(p,s*.791,.068,0,.24,.154,brass,12).rotation.z=pi/2
  }
  ring(p,.246,.082,.737,.254,.046,brass);
  post(p,[.463,.238,.731],[.559,.54,.161],.04,brass);
  dot(p,0,-.171,.68,.073,.042,.039,0xfff0b2);
  cyl(p,0,.597,0,.238,.119,0x173457)
 },0,1.749,0);
 a.botKey=mk(r,p=>{
  cyl(p,0,.117,0,.053,.286,brass);
  for(let s of sgn)ring(p,.166*s,.34,0,.166,.054,brass)
 },0,2.375,0);
 mk(work,p=>{
  round(p,0,.561,.924,2.96,.215,.759,seal);
  for(let s of sgn)round(p,s*1.15,.269,.893,.286,.54,.553,tea);
  for(let j=-6;j<=6;j++)cube(p,j*.21,.574,1.328,.177,.181,.032,j%2?cream:velvet).rotation.z=-.43;
  for(let y of [.717,1.08])cyl(p,-.997,y,.953,.243,.058,brass,16);
  cyl(p,-.997,.889,.953,.188,.326,velvet,12);
  post(p,[.844,.714,.756],[.844,2.58,.748],.058,ink);
  post(p,[.844,2.58,.748],[.584,2.82,.748],.058,ink);
  cyl(p,.537,2.71,.747,.157,.296,0x10b3bb,15,.354);
  ball(p,.537,2.521,.747,.09,flat(0xffed95))
 });
 // A mother and son recognizable by the matching cherry scarves.
 function mouse(small){
  const root=group(g);
  shadow(root,0,0,3,.98);
  const body=group(root,0,0,0),coat=small?0xffbc72:0x9790bb,light=small?0xffcb82:0xbab1d7;
  mk(body,p=>{
   dot(p,0,.637,-.09,.555,.599,.52,coat);
   dot(p,0,.59,.179,.407,.466,.32,cream);
   dot(p,0,.966,.032,.562,.171,.533,velvet);
   dot(p,.416,.776,.288,.16,.304,.087,velvet,.35);
   for(let s of sgn){
    dot(p,s*.34,.161,.068,.275,.161,.273,0xff9c9a);
    dot(p,s*.498,.682,.245,.222,.222,.211,coat);
    dot(p,s*.48,.648,.384,.148,.155,.152,0xffc8b5)
   }
   let path=[0,.26,-.36,.5,.154,-.548,.875,.084,-.763,.996,.149,-.498,1.192,.216,-.464];
   mesh(p,new T.TubeGeometry(new T.CatmullRomCurve3([0,3,6,9,12].map(i=>V(...path.slice(i,i+3)))),8,.056,5),0xff9e9b)
  });
  let head=mk(body,p=>{
   dot(p,0,.02,0,.63,.533,.57,light);
   dot(p,0,-.126,.29,.447,.307,.465,cream);
   dot(p,0,-.045,.776,.139,.102,.09,0x9f294c);
   for(let s of sgn){
    dot(p,s*.521,.36,-.108,.383,.408,.284,coat);
    dot(p,s*.54,.391,.048,.298,.305,.174,0xff9894);
    eye(p,s*.248,.097,.56,.091);
    if(!small)ring(p,s*.255,.077,.636,.188,.03,tea);
    dot(p,s*.419,-.067,.468,.109,.069,.039,0xff9e91);
    for(let j of [-1,1])post(p,[s*.284,-.125,.66],[s*.815,-.185+j*.1,.639],.012,cream)
   }
  },0,1.433,.075);
  root.scale.setScalar(small?.66:1.08);
  return {root,body,head}
 }
 a.mallow=mouse(false);a.mallow.root.position.set(M.x,.02,M.z);a.mallow.root.rotation.y=1.52;
 a.crown=mk(a.mallow.head,p=>{
  ring(p,0,0,0,.293,.088,brass).rotation.x=pi/2;
  ring(p,0,.068,0,.326,.039,0xffdf5c).rotation.x=pi/2;
  for(let j=0;j<8;j++){
    const tooth=group(p,.31*cos(j*pi/4),.145,.31*sin(j*pi/4));
    cyl(tooth,0,0,0,.026,.17,brass,5,.091);
    ball(tooth,0,.093,0,.039,yellow)
  }
 },0,.569,-.014);a.crown.rotation.z=-.135;
 a.nib=mouse(true);
 const lamp=group(g,M.x-.36,.04,M.z+1.85);
 mk(lamp,p=>{
  cyl(p,0,.205,0,.528,.41,0xb5522a,16,.59);
  cyl(p,0,.868,0,.36,.962,flat(0xffdc7d),16,.415);
  for(let s of sgn)post(p,[0,.397,.464*s],[0,1.32,.382*s],.052,brass);
  cyl(p,0,1.44,0,.24,.413,0xb54b33,16,.604);
  ring(p,0,1.756,0,.233,.05,brass).rotation.y=pi/2
 });shadow(lamp,0,0,2.65,2.65);
 // The steel thimble rocks before the rescue, then tips away for good.
 a.cup=mk(g,p=>{
  mesh(p,new T.CylinderGeometry(.816,1.077,1.879,24,1,true),0x798a9d,0,.968,0);
  const rim=[[0,1.836],[.729,1.836],[.985,.032],[1.077,.029]].map(t=>new T.Vector2(...t));
  mesh(p,new T.LatheGeometry(rim,24),0x354b63);
  for(let [y,r,c] of [[.039,1.07,0x263f55],[.18,1.1,0xe7ebee],[.343,1.053,0x66859d],[1.833,.81,0xc2e3f4]])ring(p,0,y,0,r,.089,c).rotation.x=pi/2;
  for(let j=0;j<4;j++)for(let i=0;i<13;i++){
   let ang=(i+.5*(j%2))*tau/13,t=.584+j*.338,d=1.105-t*.135;
   let bead=dot(p,d*sin(ang),t,d*cos(ang),.109,.113,.051,0x435771);bead.rotation.y=ang
  }
  cyl(p,0,1.899,0,.81,.056,0x95afca,24)
 });
 shadow(g,N.x,N.z,4.7,4.3);
 const hint=mk(g,p=>{
  const thread=[[0,.178,0],[-.843,.143,-.199],[-1.36,.082,-.77],[-2.461,.089,-1.06],[-2.792,.073,-.617],[-2.475,.082,-.533],[-2.64,.081,-1.429],[-3.512,.09,-2.299],[-3.701,.081,-3.154]];
  mesh(p,new T.TubeGeometry(new T.CatmullRomCurve3(thread.map(t=>V(...t))),40,.064,6),velvet);
  const end=group(p,-3.7,.386,-3.65);end.rotation.x=pi/2;
  cyl(end,0,0,0,.287,.712,velvet,12);
  for(let s of sgn)cyl(end,0,s*.383,0,.369,.082,cream,12)
 },N.x,0,N.z);
 const mag=mk(g,p=>{
  mesh(p,new T.TorusGeometry(.569,.166,6,15,pi),0xdc3996);
  for(let s of sgn){
   cyl(p,s*.569,-.243,0,.17,.541,0xdc3996);
   cyl(p,s*.569,-.605,0,.177,.243,0xe9f0fd)
  }
 },a.mag.x,1.685,a.mag.z);
 a.poles=mag;
 if(a.pivot){
  let lock=a.lock=group(g,.912,1.343,44.604);lock.rotation.y=pi;
  mk(lock,p=>{
   roundBox(p,0,0,0,2.048,2.57,.71,tea,.165);
   roundBox(p,0,0,.372,1.818,2.393,.24,brass,.11);
   for(let j of [-1,1])for(let s of sgn)ball(p,s*.738,j*.957,.5,.074,tea);
   for(let s of sgn)for(let j=0;j<3;j++)round(p,s*(.188+.133*j),.655+j*.117,.567,.435,.117,.127,cream)
  });
  a.pin=mk(lock,p=>{
   ring(p,0,0,0,.493,.1,0xbd641a);
   cyl(p,0,0,.051,.447,.092,yellow).rotation.x=pi/2;
   dot(p,0,.108,.119,.157,.156,.045,0x251631);round(p,0,-.125,.121,.147,.315,.078,0x251631)
  },0,-.156,.529);
  a.bolt=mk(lock,p=>{round(p,0,0,0,2.392,.352,.291,seal);round(p,0,.081,.051,2.353,.148,.268,brass)},-1.843,.116,-.008);
 }
 for(let i=0;i<sites.length;i++){
   let spot=spare8(sites[i],['Talk to Pipit','Talk to Bobbin','Talk to Mallow','Try the lock','Listen closely'][i],()=>wingVisit16(i),0,[3.54,3.82,3.55,3.747,3.45][i],'quiet16wing'+i);
   a.actions.push(spot)
 }
}
function tickMystery13(dt=.016){
 const a=flightLog13;if(!story13||!a.stage)return;
 const [P,B,M,L]=a.sites,N=a.trap;
 const loose=!!(stats.escape13||stats.flew16),home=!!(stats.escape13||stats.homeNib16),free=!!(home||stats.freeNib16);
 const [pip,bob,ma,lock,nib]=a.actions;
 const look=(o,p,def,base=0)=>{
   const dx=player.x-p.x,dz=player.z-p.z,dist=dx*dx+dz*dz;
   let angle=dist<90&&dist>.5?atan2(dx,dz)-base:def;
   angle-=o.rotation.y;o.rotation.y+=atan2(sin(angle),cos(angle))*min(1,dt*8)
 };
 if(stats.escape13&&a.pivot&&!a.finished){
   if(a.start<0)a.start=time;
   const t=time-a.start,u=clamp((t-.39)/1.52,0,1);
   a.pin.rotation.z=-pi*.56*clamp(t/.38,0,1);
   a.bolt.position.x=-1.843+1.749*clamp(t/.47,0,1);
   a.pivot.rotation.y=-pi*u*u*(3-2*u);
   if(u>.44&&a.closed){unlatch13();sfx('pad')}
   if(u>=1){a.finished=true;shadows.needsUpdate=true}
 }
 lock.m=stats.escape13?-1:0;lock.name=has16('roomKey16')?'Use Runway key':'Try the lock';
 if(underMode||player.z>67||abs(player.x)>56)return;
 a.crown.visible=!home;
 a.poles.rotation.y=time*1.93;a.poles.position.y=1.742+.094*sin(time*3);
 a.poles.visible=!free;
 const r=a.botHead;
 r.rotation.z=.108*sin(time*2);r.rotation.y=.137*sin(time*3.486);
 a.botKey.rotation.y=time*(a.wound&&time-a.wound<2?11:1.82);
 a.bot.position.y=.016*abs(sin(time*4));
 look(a.bot,B,0,a.bench.rotation.y);
 if(!free&&magnetTime>0&&player.distanceToSquared(N)<19.36&&!ride&&!active){
   stats.freeNib16=1;a.lift=time;save();sfx('mouse');wave(N,0x82e3ff,4);
   spark(N,19,0xffd36a,6);toast('A tiny sneeze','Something moved under the thimble!',4,2.8)
 }
 const f=free?(a.lift<0?1:clamp((time-a.lift)/.93,0,1)):0;
 const rock=sin(time*20)*Math.pow(max(0,sin(time*3)),5);
 a.cup.position.set(N.x+2.379*f,.117+2.795*sin(pi*f)+.972*f,N.z+.62*f);
 a.cup.rotation.z=free?-pi*.51*f:.092*rock;
 a.cup.rotation.y=free?.32*f:-.14;
 const mom=a.mallow,baby=a.nib;
 look(mom.root,M,1.51);
 mom.head.rotation.set(.081*sin(time*2.163),.07*cos(time*1.136),home?-.17:.15*sin(time*2.87));
 mom.body.scale.y=1+.026*sin(time*3.7);
 nib.m=stats.carryNib16||home||free&&f<.54?-1:0;
 nib.name=free?'Talk to Nib':'Listen closely';
 const q=baby.root;
 q.visible=free&&f>.17;
 baby.head.rotation.z=.124*sin(time*3.163);
 baby.body.scale.y=1+.021*sin(time*6.791);
 if(home){
    q.position.set(M.x+.92,.028,M.z-.985);look(q,M,1.54)
 }else if(stats.carryNib16){
   // Copy the hero's recent footprints. Jumps, vents, a reload and a
   // respawn can never strand the little one on the wrong side of a toy.
   const trail=a.trail,last=trail.at(-1);
   if(!last||player.distanceToSquared(last)>30){
    trail.length=0;trail.push(player.clone());
    if(q.position.distanceToSquared(player)>20)q.position.set(player.x-cos(yaw),player.y,player.z-sin(yaw))
   }else if(player.distanceToSquared(last)>.039)trail.push(player.clone());
   while(trail.length>1&&(trail.length>9||player.distanceToSquared(trail[0])>3.63))trail.shift();
   const dx=player.x-q.position.x,dz=player.z-q.position.z;
   if(dx*dx+dz*dz>.25)q.rotation.y=atan2(dx,dz);
   // When the player stops, peek out at their side instead of standing in their boots.
   const point=trail[0],side=1.089-.595*clamp(hypot(vel.x,vel.z)*.15,0,1),k=min(1,dt*14);
   q.position.x+=k*(point.x-side*cos(yaw)-q.position.x);
   q.position.z+=k*(point.z-side*sin(yaw)-q.position.z);
   q.position.y+=k*(point.y-q.position.y);
   baby.body.position.y=.04+abs(sin(time*16))*.166*clamp(hypot(vel.x,vel.z)*.18,0,1)
 }else{
   q.position.set(N.x-.24*f,.041+.18*sin(pi*f),N.z-.492*f);
   look(q,N,pi)
 }
 const b=a.pipit;
 const v=a.flying<0?1:clamp((time-a.flying)/3.135,0,1);
 const flying=v<1;
 pip.m=flying?-1:0;
 pip.range=loose&&!stats.escape13&&!has16('roomKey16')?5.18:3.54;
 pip.name=loose&&!has16('roomKey16')&&!stats.escape13?'Meet Pipit':'Talk to Pipit';
 a.key.visible=loose&&!stats.escape13&&!has16('roomKey16')&&v>.48;
 a.wings[0].visible=loose||!(has16('bentWing16')||has16('brightWing16'));
 if(flying){
   // Take a wide arc out, then swoop home with the key.
   const u=sin(v*pi);
   b.position.set(-2*sin(v*tau)-P.x*u,.756+u*6.61+.172*sin(time*15),(a.nest.z-P.z+1.01)*u);
   b.rotation.y=pi+pi*clamp((v-.394)/.218,0,1);
   b.rotation.z=-.163*sin(v*tau);b.rotation.x=-.18*cos(v*pi);
   if(time>(a.next??0)){a.next=time+.08;spark(V(P.x+b.position.x,b.position.y,P.z+b.position.z),2,v<.5?0x87dcff:yellow,1.43)}
 }else{
   if(a.flying>=0){a.flying=-1;sfx('star');spark(P,15,0xffcd32,4)}
   look(b,P,0);
   b.position.set(0,.803+(loose?.167+.152*sin(time*4):.037*sin(time*3)),0);
   b.rotation.z=loose?.068*sin(time*3):-.112+.063*sin(time*3.1);b.rotation.x=.076*sin(time*2.405)
 }
 for(let j=0;j<2;j++)a.wings[j].rotation.z=(j?1:-1)*(loose?1.12+.81*sin(time*(flying?31:17)):j?.15+.139*sin(time*6):-.346)
}
function iconFlight13(i){
 const paths=[
  '<path d="M41 6C-2 1 1 62 38 57Q54 55 58 38C35 48 21 19 41 6" fill="#76efff"/><path d="M43 10l4 9 10 1-8 6 2 10-8-5-9 5 2-10-8-6 11-1z" fill="#fff7a3"/>',
  '<g transform="rotate(-21 32 32)"><circle cx="32" cy="32" r="22" fill="#cf7aff"/><path d="M15 20q16-6 35 3M16 43q16-6 33 2" fill="none" stroke="#edb4ff" stroke-width="5"/><path d="M12 25C-17 46 79 45 52 25C64 44 0 43 12 25Z" fill="#ffcc35"/><path d="M12 25C-17 46 79 45 52 25" fill="none" stroke="#ffcc35" stroke-width="4"/></g>',
  '<g transform="rotate(36 32 32)"><path d="M25 36Q12 35 13 54L27 45H37L51 54Q53 36 39 36" fill="#fb5355"/><path d="M25 45C18 33 21 14 32 5C43 14 46 33 39 45Z" fill="#fffde2"/><path d="M24 17Q26 11 32 5Q38 11 40 17Z" fill="#ff6148"/><circle cx="32" cy="28" r="5" fill="#24ceef"/><path d="M27 47Q23 51 32 60Q41 51 37 47Z" fill="#ffd02f"/></g>'
 ];
 return '<svg aria-hidden="true" viewBox="0 0 64 64" stroke="#192c51" stroke-width="2.5" stroke-linejoin="round">'+paths[i]+'</svg>'
}
function goldFlight13(){
 return '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 2 26 13 39 16 29 25 31 38 20 32 8 38 10 25 1 16 14 13Z" fill="var(--tm-star)" stroke="#713816" stroke-width="2.7" stroke-linejoin="round"/><path d="M9 18 16 17 20 10" stroke="#fff" stroke-width="3.6" fill="none" stroke-linecap="round"/></svg>'
}
function birdFlight13(){
 return '<svg aria-hidden="true" viewBox="0 0 110 92" stroke="#16355b" stroke-width="3.4" stroke-linejoin="round"><path d="M29 47 6 40 17 58 5 58 25 75" fill="#3086d9"/><path d="M73 69Q82 71 82 83H64M47 71Q49 87 31 83" fill="none" stroke-width="5"/><ellipse cx="49" cy="53" rx="31" ry="26" fill="#3dbcee"/><ellipse cx="56" cy="56" rx="21" ry="19" fill="var(--tm-cream)" stroke="none"/><path d="M40 44C54 47 50 62 40 63Q27 65 18 51Z" fill="#2675d0"/><path d="M52 19Q38 1 59 10C68 -1 78 6 73 17" fill="#217ac7"/><ellipse cx="65" cy="34" rx="25" ry="22" fill="#53deff"/><circle cx="72" cy="32" r="4" fill="#15284e"/><path d="M84 34 103 40 86 47Z" fill="#ff9f36"/><ellipse cx="63" cy="41" rx="6" ry="3.5" fill="#f59c9b" stroke="none"/><g transform="rotate(9 81 56)"><rect fill="var(--tm-cream)" x="68" y="47" width="37" height="25" rx="4"/><path d="M69 49 86 61 104 49" stroke="#b87e3a" fill="none" stroke-width="2.5"/><circle cx="86" cy="60" r="4" fill="#f55442" stroke="none"/></g></svg>'
}

function buildPipit17(bird,a){
 const sgn=[-1,1],cream=0xfff1d6,brass=0xffb629,sky=0x55d6ff,denim=0x245bcc,velvet=0xd32953,seal=0x9a562e;
 const mk=(p,fn,x=0,y=0,z=0)=>{const source=new T.Group();fn(source);let m=batch(source);m.position.set(x,y,z);p.add(m);return m};
 const dot=(p,x,y,z,rx,ry,rz,c,ang=0)=>{let o=ball(p,x,y,z,1,c);o.scale.set(rx,ry,rz);o.rotation.z=ang;return o};
 const eye=(q,x,y,z,r)=>{dot(q,x,y,z,r,r*1.34,r*.59,0x122046);dot(q,x-.024,y+.043,z+.044,r*.36,r*.46,.024,white)};
 const round=(q,x,y,z,w,h,d,c)=>roundBox(q,x,y,z,w,h,d,c,.07);
 mk(bird,p=>{
  dot(p,0,0,0,.66,.68,.612,denim);
  dot(p,0,-.08,.26,.567,.607,.436,cream);
  dot(p,0,.548,.024,.754,.676,.682,sky);
  dot(p,0,.454,.222,.707,.526,.547,cream);
  dot(p,0,.17,.081,.74,.147,.67,velvet);
  dot(p,-.632,.46,-.42,.41,.14,.085,velvet,-.54);
  for(let s of sgn){
   eye(p,.292*s,.638,.708,.088);
   dot(p,.405*s,.449,.643,.114,.049,.056,0xff9d86);
   dot(p,s*.308,-.58,.172,.216,.136,.314,0xff8b28);
   dot(p,s*.627,.047,.08,.179,.182,.194,0xb76625);
   dot(p,s*.734,.074,.08,.106,.138,.145,yellow);
  }
  cyl(p,0,.493,.87,.048,.376,0xff972d,6,.177).rotation.x=pi/2;
  dot(p,0,1.176,.062,.626,.287,.567,denim,-.12);
  dot(p,.033,1.123,.519,.56,.073,.382,ink,-.08);
  starStamp(p,0,1.306,.598,.158,yellow);
  round(p,0,-.118,.716,.96,.527,.107,white);
  for(let s of sgn)cube(p,.225*s,-.066,.779,.536,.044,.032,seal).rotation.z=s*.5;
  dot(p,0,-.155,.802,.12,.112,.046,velvet)
 });
 a.wings=sgn.map(s=>mk(bird,p=>{
   dot(p,.203*s,-.17,-.09,.228,.466,.38,denim,s*.47);
   for(let j of [0,1,2])dot(p,.322*s,-.278-j*.095,.17-j*.22,.138,.28,.131,j%2?0x49b7f1:sky,s*.51);
   dot(p,.226*s,0,.29,.109,.11,.089,brass)
 },s*.649,.118,-.013));
}

// Rumble is an articulated pull-back toy. Keep the joints whilst batching
// the coloured pieces on each moving part into a single mesh.
missions.splice(missions.length-challenges.length,0,
 ['Three big tricks','Hit a toy with each of Rumble’s moves. Try a stomp, a tail swipe and a roar.','rumbleMoves13',3],
 ['Room-shaking roar','Hit four toys with one roar. Face a crowd of blocks or pins.','rumbleRoar13',4]);
const rumble13={rings:[],next:[0,0,0],start:-10,until:-10,action:-1,struck:false,impact:[.235,.22,.27],length:[.56,.63,.92],wait:[.72,1.15,2.54],step:0,stepHit:0,ride:null};
function makeRex13(){
 const root=new T.Group(),sea=0x00aca2,blue=0x007e87,shade=0x074763,ink=0x142747,foam=0xffeeaf,mint=0x69f4b1,
  ivory=0xfff9dc,red=0xed374a,berry=0x962653,orange=0xff7423,gold=0xffc032,brass=0xc76a1c,gloss=0xffffff,ss=[-1,1];
 const egg=(p,x,y,z,w,h,d,c,n=12)=>{let o=mesh(p,new T.SphereGeometry(1,n,n<=10?6:10),c,x,y,z);o.scale.set(w,h,d);return o};
 const rod=(p,a,b,r,c,r2=r,n=10)=>{
   const v=V(...a),u=V(...b),q=v.clone().lerp(u,.5),o=cyl(p,q.x,q.y,q.z,r2,v.distanceTo(u),c,n,r);
   o.quaternion.setFromUnitVectors(up,u.sub(v).normalize());return o
 };
 function side(p,x,y,z,r,h,c,n=16){let o=cyl(p,x,y,z,r,h,c,n);o.rotation.z=pi/2;return o}
 function roller(p,x,y,z,r,s){
  side(p,x,y,z,r,.19,shade);
  side(p,x+s*.112,y,z,r*.79,.09,gold);
  side(p,x+s*.17,y,z,r*.57,.064,ink);
  let o=starStamp(p,x+s*.214,y,z,r*.46,ivory);o.rotation.y=s*pi/2
 }
 function fin(p,x,h,z,size,c){
  let o=cyl(p,x,h,z,.055*size,.72*size,c,6,.43*size);o.scale.x=.67;o.rotation.x=.26;
 }
 function shell(p,fn){
  const parts=new T.Group();fn(parts);const b=batch(parts);p.add(b);
  b.traverse(o=>{if(o.isMesh&&o.material.vertexColors)o.material=new T.MeshPhongMaterial({vertexColors:true,specular:0x242533,shininess:29})})
 }
 const trunk=group(root,0,2.56,.14),jawPivot=group(trunk,0,1.03,-1.65),jaw=group(jawPivot,0,.132,-.22);
 const saddle=group(trunk,0,1.32,.04);
 shell(trunk,p=>{
  egg(p,0,.07,.12,1.1,1.13,1.83,sea,18);
  egg(p,0,-.304,-.21,.918,.93,1.51,foam,18);
  // Soft belly ridges up to the chin.
  rod(p,[0,-.24,-.84],[0,1.39,-1.9],.946,sea,.708,15);
  egg(p,0,.003,-1.543,.74,.88,.476,foam).rotation.x=-.59;
  for(let i=0;i<3;i++)egg(p,0,-.386+i*.265,-1.78-i*.16,.56-i*.042,.072,.055,0xf7bb59);
  for(let s of ss){
   for(let j=0;j<3;j++){
    let q=egg(p,s*.915,.23,.51+j*.27,.091,.596-j*.074,.136,blue,8);q.rotation.x=-.38;q.rotation.z=s*.30
   }
   // Horse blanket, gold safety buckles and a raised saddle.
   let strap=roundBox(p,s*.975,.253,-.43,.129,1.25,.357,red);strap.rotation.z=s*.37;
   roundBox(p,.933*s,.621,-.422,.159,.368,.467,gold,.075);
   side(p,s*1.045,.616,-.422,.095,.076,ink,8);
   roundBox(p,s*.63,1.075,.078,.463,.442,1.391,berry,.16).rotation.z=s*.26;
   roundBox(p,s*.637,1.104,.12,.465,.34,1.325,red,.13).rotation.z=s*.26;
   roller(p,.82*s,1.14,.2,.196,s);
   rod(p,[s*.305,1.16,-.478],[s*.355,1.562,-.394],.071,shade)
  }
  roundBox(p,0,1.139,.086,1.32,.305,1.365,brass,.14);
  roundBox(p,0,1.277,.034,1.169,.19,.99,ink,.09);
  roundBox(p,0,1.413,.624,1.374,.58,.302,red,.15);
  roundBox(p,0,1.565,.67,1.367,.205,.283,gold,.095);
  starStamp(p,0,1.38,.791,.184,ivory);
  rod(p,[-.51,1.535,-.398],[.51,1.535,-.398],.085,gold);
  for(let s of ss)rod(p,[s*.275,1.535,-.398],[s*.525,1.535,-.398],.097,ink);
  // Mechanical collar.
  let band=cyl(p,0,.758,-1.5,.897,.227,red,16);band.rotation.x=-.626;
  for(let s of ss)side(p,s*.85,.824,-1.43,.149,.087,gold);
  fin(p,0,1.019,1.2,.79,orange);fin(p,0,.745,1.647,.68,gold)
 });
 const blink=group(jawPivot,0,1.008,0);
 shell(jawPivot,p=>{
  egg(p,0,.77,-.391,1.178,1.046,1.175,sea,20);
  roundBox(p,0,.611,-1.135,2.106,.984,1.912,sea,.428);
  roundBox(p,0,.22,-1.14,1.985,.329,1.901,mint,.16);
  roundBox(p,0,.059,-1.122,1.877,.182,1.846,ink,.075);
  for(let s of ss){
   // Slightly cocked brow, cheek scales and a metallic hinge.
   egg(p,s*.851,.343,-.409,.357,.371,.545,sea);
   roller(p,s*1.107,.34,-.349,.25,s);
   for(let i=0;i<3;i++)egg(p,s*1.082,.677,.217-i*.172,.071,.14-i*.014,.098,blue,8).rotation.x=-.18;
   let ridge=egg(p,s*.909,1.436,-.616,.134,.09,.528,shade);ridge.rotation.x=-.26;ridge.rotation.z=-.42*s;
   let nostril=egg(p,s*.624,.963,-1.867,.157,.063,.14,ink);nostril.rotation.x=.63;
   egg(p,s*.63,1.037,-1.718,.208,.08,.143,blue).rotation.x=.34;
   for(let j=0;j<3;j++){
     let z=-.98-.378*j;
     cyl(p,s*.926,-.053,z,.129,j===2?.388:.247,ivory,7,.02).rotation.z=.136*s;
     egg(p,s*1.052,.571,z,.025,.072,.087,mint,8)
   }
  }
  for(let j=-2;j<=2;j++)cyl(p,j*.32,-.044,-2,.143,.254+(abs(j)===2?.105:0),ivory,7,.025);
  for(let j=0;j<3;j++)fin(p,0,1.802-j*.158,-.254+j*.462,.93-j*.103,j===1?gold:orange)
 });
 shell(blink,p=>{
  for(let s of ss){
   const eye=group(p,s*.914,0,-.939);eye.rotation.y=.487*s;
   egg(eye,s*.024,-.017,0,.21,.438,.394,ink,14);
   egg(eye,s*.091,-.01,0,.206,.386,.336,ivory,14);
   egg(eye,s*.218,-.025,-.065,.143,.305,.237,gold,14);
   egg(eye,s*.292,-.045,-.106,.114,.265,.191,ink,14);
   egg(eye,s*.387,.081,-.146,.048,.083,.073,gloss,8);
   egg(eye,s*.372,-.146,-.042,.026,.036,.044,gloss,8)
  }
 });
 shell(jaw,p=>{
  roundBox(p,0,-.378,-.909,1.854,.447,1.827,foam,.206);
  roundBox(p,0,-.201,-.938,1.712,.136,1.66,berry,.068);
  egg(p,0,-.134,-1.22,.55,.103,.419,red);
  for(let s of ss)for(let j=0;j<3;j++)cyl(p,s*.843,-.087,-.604-j*.39,.024,.193,ivory,7,.12)
 });
 const arms=[],legs=[],tail=[];
 for(let s of ss){
   const arm=group(trunk,s*.817,.027,-1.052);
   shell(arm,p=>{
    egg(p,s*.023,0,0,.295,.317,.307,blue);
    side(p,s*.234,0,0,.143,.098,gold);
    rod(p,[0,0,0],[s*.24,-.466,.032],.231,sea,.16);
    rod(p,[s*.24,-.466,.032],[s*.266,-.484,-.487],.177,sea,.161);
    egg(p,s*.25,-.44,-.556,.208,.196,.19,mint,10);
    for(let j of ss)rod(p,[s*.26+j*.082,-.436,-.574],[s*.266+j*.13,-.534,-.873],.098,ivory,.017,7)
   });arms.push(arm);
   const hip=group(root,s*.89,2.447,.322),shin=group(hip,0,-1.016,-.379),foot=group(shin,0,-.976,.279);
   shell(hip,p=>{
    egg(p,0,-.373,-.195,.647,.956,.713,blue,16).rotation.x=.34;
    egg(p,s*.094,-.31,-.212,.62,.852,.713,sea,14).rotation.x=.34;
    roller(p,s*.61,-.103,-.001,.41,s);
    for(let j of ss)egg(p,s*.59,-.843,-.297+j*.126,.067,.153,.07,mint,8).rotation.x=.36
   });
   shell(shin,p=>{
    rod(p,[0,.063,-.046],[0,-.921,.31],.427,sea,.373,13);
    side(p,0,.02,-.052,.364,.967,blue,12);
    side(p,s*.475,.02,-.052,.209,.074,ink,10);
    side(p,s*.528,.02,-.052,.134,.064,gold,9);
    cyl(p,0,-.78,.266,.432,.173,ink,12);cyl(p,0,-.847,.27,.442,.163,red,12)
   });
   shell(foot,p=>{
    roundBox(p,0,-.274,-.226,1.25,.329,1.604,ink,.151);
    roundBox(p,0,-.194,-.258,1.248,.227,1.637,blue,.098);
    egg(p,0,-.05,-.108,.622,.467,.769,sea);
    for(let j=-1;j<=1;j++){
      const z=-.852+abs(j)*.125;
      egg(p,j*.394,-.086,z+.17,.248,.302,.391,sea);
      egg(p,j*.394,-.147,z-.094,.18,.184,.312,ivory).rotation.x=-.21
    }
   });
   legs.push({s,hip,shin,foot})
 }
 let joint=trunk;
 for(let j=0;j<6;j++){
   const r=.872-.125*j,L=.79-j*.047,o=group(joint,0,j?0:.007,j?.837-.047*j:1.107);
   shell(o,p=>{
    rod(p,[0,0,-.079],[0,0,L+.035],r,sea,r-.119,12);
    if(j>0)rod(p,[0,0,-.018],[0,0,.067],r+.031,blue,r+.023,11);
    fin(p,0,r+.098,L*.53,.856-.103*j,j%2?gold:orange);
    if(j===5)egg(p,0,0,L,.203,.213,.291,gold,9);
   });
   tail.push(o);joint=o
 }
 const riderPoint=V(),angles=new T.Quaternion();
 root.userData.pose=(t,speed=0,turn=0,piloted=false)=>{
  const r=rumble13,m=piloted?r.action:-1,u=t-r.start;
  const pace=piloted?min(1,abs(speed)/10):0,walk=piloted?r.step:0;
  const bump=(peak,half)=>.5+.5*cos(pi*clamp((u-peak)/half,-1,1));
  const stomp=m===0?bump(.159,.139):0,land=m===0?bump(.284,.085):0,
    roar=m===2?bump(.426,.402):0,swipe=m===1?sin(pi*clamp(u/.637,0,1)):0;
  const airborne=piloted&&!grounded,swing=sin(walk)*pace;
  const yawTail=swipe*1.49*sin((u-.068)*8);
  const breath=.048*sin(t*2.97),bounce=(airborne?.119:.103*pace*abs(cos(walk)))+breath;
  trunk.position.y=2.56+bounce+.12*stomp-.311*land;
  trunk.rotation.set(-.021+.035*pace*cos(walk*2)-.146*stomp+.131*roar,.045*sin(t*2)+.069*swing+.32*yawTail,-.044*swing-.098*turn+.042*stomp,'YXZ');
  jawPivot.rotation.set(-.024+.047*cos(t*2.3)+.047*pace*cos(walk*2+.4)+.221*roar+.061*stomp,-.098*sin(t*1.84)-.23*turn-.135*yawTail,.056*sin(t*2)-.06*turn);
  jaw.rotation.x=-.109-.049*sin(t*3.25)-.73*roar-.208*land-.095*pace*abs(cos(walk));
  blink.scale.y=1-.96*max(0,(cos(2.95*t)-.981)/.019);
  for(let i=0;i<tail.length;i++){
   let q=tail[i];q.rotation.set(i===0?.27:i===1?.154:-.103+.072*sin(t*2-i*.76),.159*sin(t*3-i*.44)-turn*.136+.407*yawTail,0)
  }
  for(let i=0;i<2;i++){
   const {s,hip,shin,foot}=legs[i];
   const lift=airborne?.352:pace*max(0,cos(walk)*s),kick=s===1?stomp:0;
   const a=.59*s*swing+kick*.75+lift*.286,b=-.89*lift-.55*kick-.126*s*swing;
   hip.rotation.x=a;shin.rotation.x=b;foot.rotation.x=-a-b-.291*kick;
   const reach=1.016*cos(a)-.379*sin(a)+.976*cos(a+b)+.279*sin(a+b);
   hip.position.y=.444+reach+.583*lift+.901*kick;
   arms[i].rotation.x=.61*s*swing+.536*roar+.72*stomp+.136*cos(4*t+s);
  }
  if(piloted){
    // Use the active skin and animated head. Spread the knees over the saddle.
    hero.visible=true;hero.userData.pose(t,0,false,0,-1,false,false,0,0,0);
    const rig=hero.userData.swimRig;
    if(hero.userData.saddle75)hero.userData.saddle75(t,roar,land);
    else if(rig){
     rig.head.rotation.x-=.127*roar;
     for(let {s,hip,knee,foot} of rig.legs){
       hip.rotation.set(.98,-s*.13,s*.828);knee.rotation.x=-1.198;foot.rotation.set(.17,0,-s*.287)
     }
     for(let l of rig.arms){
       const a=l.arm||l.shoulder;if(!a||!l.elbow)continue;
       a.rotation.set(.538+.81*roar,0,l.s*(.35+.89*roar));l.elbow.rotation.set(1.09-.71*roar,0,0)
     }
    }
    saddle.getWorldPosition(riderPoint);saddle.getWorldQuaternion(angles);
    hero.position.copy(riderPoint);hero.quaternion.copy(angles);if(!hero.userData.saddle75){hero.position.y-=.263-.078*land;hero.rotateX(-.089-.13*land+.12*roar)}
  }
 };
 root.userData.pose(0);return root
}
function initRex13(){
 const obj=makeRex13();
 scene.add(obj);obj.position.set(-112,-48,147);obj.rotation.y=-2.3;
 const r={i:3,type:'rexRide',name:'Rumble',obj,home:obj.position.clone(),a:obj.rotation.y,speed:0,steer:0};
 rumble13.ride=r;rides.push(r);
 const shade=mesh(scene,flatGeo,shadowMat);shade.visible=false;rumble13.shade=shade;
 obj.visible=ownsRide13(3);initFleet55()
}
function fitsRex13(p){
 if(!underMode&&p.y>39.33||p.x>500&&p.y>(underMode>=5?160:83))return false;
 const walk=walkingFlight10(p.x,p.z,p.y,1.68);
 return !nearbySurfaces(p.x,p.z).some(o=>inside(o,p.x,p.z,1.676)&&o.y2>p.y+.54&&o.y1<p.y+5.75&&o.kind!=='step'&&(!walk||walk!==o.flight10))
}
function rexCooldown13(i){return max(0,rumble13.next[i]-time,rumble13.until-time)}
function rexAction13(i){
 const r=rumble13;
 if(paused||ride?.i!==3||time<r.next[i]||time<r.until||![0,1,2].includes(i))return false;
 if(home26?.bell39)home26.bell39.hear(player,i===2?3:1,'shot');street43?.hear(player,i===2?3:1,'shot');if(isCourt18())noise18(player,i===2?3:1);r.start=time;r.action=i;r.next[i]=time+r.wait[i];r.until=time+r.length[i];r.struck=false;
 if(i===2){sfx('bigroar');voiceRex13()}
 return true
}
// Toy speaker with a falling pitch, jaw rattle and a buzzy plastic rasp.
function voiceRex13(){
 const a=audioCtx;if(!soundOn||!a||a.state!=='running')return;
 const n=a.currentTime;
 let low=a.createBiquadFilter(),volume=a.createGain();
 low.type='lowpass';low.Q.value=3;low.frequency.setValueAtTime(348,n);low.frequency.linearRampToValueAtTime(1360,n+.28);low.frequency.exponentialRampToValueAtTime(193,n+.89);
 volume.gain.setValueAtTime(.001,n);volume.gain.linearRampToValueAtTime(.049,n+.15);volume.gain.linearRampToValueAtTime(.061,n+.35);volume.gain.exponentialRampToValueAtTime(.0001,n+.93);
 low.connect(volume);volume.connect(a.tmBus||a.destination);
 for(let f of [112,120,196]){
   let voice=a.createOscillator();voice.type=f===196?'triangle':'sawtooth';
   const pitch=voice.frequency;
   pitch.setValueAtTime(f*.54,n);pitch.linearRampToValueAtTime(f,n+.248);
   for(let j=1;j<21;j++)pitch.linearRampToValueAtTime(f*(1-j*.032+(j%2?.061:-.042)),n+.25+.033*j);
   voice.connect(low);voice.start(n);voice.stop(n+.96)
 }
}
function strikeRex13(kind){
 const boom=kind===2,tail=kind===1,dir=V(sin(rideYaw),0,-cos(rideYaw)),v=V(),p=player.clone().addScaledVector(up,boom?3.24:1.07);
 const reach=boom?19:tail?8.77:6.78,force=boom?29:tail?23:20,c=boom?0x62ffef:tail?0xffb025:0xff7644;
 let n=0;
 for(const o of mayhem56?targets56():underMode?nearBugs8():toys){
   if(o.state&&o.state!==8)continue;
   v.subVectors(o.center,p);
   let dist=v.length(),face=v.dot(dir);
   if(dist>reach+o.r||boom&&face<dist*.55-o.r||tail&&face>dist*.29+o.r||!boom&&abs(v.y)>4.7+o.r||!clearLine(p,o.center))continue;
   v.y+=.8;v.normalize();n++;
   if(o.isBug)bugHit8(o,v,'rex',boom?5:tail?4:3);
   else knock(o,v,force,boom?-4:-1)
 }
 if(n){
   setStat('rumbleSmash13',n);stats.rexTricks13=(stats.rexTricks13|0)|1<<kind;
   setStat('rumbleMoves13',bitCount(stats.rexTricks13),true);
   if(boom)setStat('rumbleRoar13',n,true)
 }
 if(!underMode)noise(boom?6.7:3.86);
 if(boom){p.addScaledVector(dir,3.5);p.y+=.59;spark(p,18,c,5)}
 else {p.y=player.y+.25;wave(p,c,tail?2.2:4.38);spark(p,22,c,8);sfx(tail?'tailwhip':'stomp')}
 shake=max(shake,boom?.154:tail?.127:.204);
 for(let j=0;j<3;j++){
   const ring=mesh(scene,new T.TorusGeometry(1,.036-j*.007,5,35,tail?pi*1.36:tau),new T.MeshBasicMaterial({color:j===1?0xfffcda:c,transparent:true,depthWrite:false}));
   ring.position.copy(p);ring.rotation.order='YXZ';
   if(boom)ring.quaternion.setFromUnitVectors(V(0,0,1),dir);
   else {ring.rotation.x=pi/2;ring.rotation.y=-rideYaw;ring.position.y+=tail?.35+.36*j:.058*j}
   rumble13.rings.push({ring,dir,t:time+.056*j,tail,boom,j,reach})
 }
}
function tickRex13(dt){
 const r=rumble13;
 if(!r.ride)return;
 const mounted=ride===r.ride;
 if(mounted){
  if(!r.struck&&r.action>=0&&time>=r.start+r.impact[r.action]){r.struck=true;strikeRex13(r.action)}
  if(time>=r.until)r.action=-1;
  // A running bump uses the regular toy knockback rules. Cellar bugs have
  // their own health pools and get a short grace period between impacts.
  if(underMode&&r.ride.speed>4.2&&time>r.stepHit){
   const p=player.clone().addScaledVector(up,2.03);
   for(let o of nearBugs8())if(o.alive&&o.center.distanceToSquared(p)<(o.r+2.55)**2&&clearLine(p,o.center)){
    bugHit8(o,o.center.clone().sub(p).normalize(),'rex',2);r.stepHit=time+.476;sfx('tag');break
   }
  }
 }else {r.action=-1;r.until=-1}
 const sh=r.shade,p=r.ride.obj.position;
 sh.visible=ownsRide13(3)&&!!underMode&&p.x>500&&p.distanceToSquared(player)<9600;
 if(sh.visible){
  const y=floorAt(p.x,p.y+.31,p.z);
  sh.position.set(p.x,y+.064,p.z);sh.rotation.set(-pi/2,0,r.ride.obj.rotation.y);sh.scale.set(5.1,7.2,1)
 }
 for(let i=r.rings.length-1;i>=0;i--){
  const a=r.rings[i],m=a.ring,u=(time-a.t)/(a.boom?.44:.316);
  if(u>=1||!mounted){scene.remove(m);m.geometry.dispose();m.material.dispose();r.rings.splice(i,1);continue}
  m.visible=u>0;if(u<=0)continue;
  if(a.boom)m.position.addScaledVector(a.dir,a.reach*dt*1.69);
  if(a.tail)m.rotation.z=-.58+u*.97;
  m.scale.setScalar(.264+u*a.reach*(a.boom?.24:.92)*(1-a.j*.09));m.material.opacity=(1-u)*.82
 }
}

// Four family toys with missing parts or a challenge built into the remote.
// Docks and pickups are story-only and use foot-level interaction volumes.
const garage13={
 docks:[V(-111,.85,27),V(28,.85,58),V(-61,.85,34),Y11(155,1,105)],
 cells:[V(48,1.1,53),V(21,1.1,71),V(-7,1.1,56)],
 track:[V(-67,1.12,21),V(-73,1.12,9),V(-78,1.12,-10),V(-66,1.12,-22),V(-59,1.12,-9),V(-63,1.12,11),V(-61,1.12,34)],
 props:[],batteries:[],running:false,n:0,until:0
};
function garageHint13(i){
 if(i>=4)return fleetGuide55(i);
 const q=garage13,missing=q.cells.filter((p,j)=>!(stats.cellPack13&1<<j));
 let title=['Sky Ace','RC Racer','Hoverboard','T-Rex'][i],p=q.docks[i],text;
 if(i===0)text='Find the red plane beside the planets in the Observatory. Plot its course through three stars.';
 if(i===1){
  if(!missing.length)text='All three batteries found! Fit them to the truck in the upstairs gallery.';
  else if(!stats.pitCrew13&&!stats.cellPack13)text='Find the truck in the upstairs gallery, near the bedroom. Recover its three missing batteries.';
  else{
   p=missing.reduce((a,b)=>a.distanceToSquared(player)<b.distanceToSquared(player)?a:b);
   text='Pick up the striped batteries in the upstairs gallery, then fit them to the truck. '+(3-missing.length)+' of 3 found.'
  }
 }
 if(i===2){
  text='Find the hoverboard in the Music Room. Run through the glowing lightning bolts before the timer runs out.';
  if(q.running){p=q.track[q.n];text='Catch the bright bolts on foot. '+q.n+' of 7 caught.'}
 }
 if(i===3)text='Meet the sleeping dinosaur by the backyard sandbox. Repeat its moves to wake it up.';
 return {title,text,p:p.clone()}
}
function garageDock13(i,name,act){
 const q=garage13,p=q.docks[i],root=group(scene,p.x,0,p.z),yard=i===3;
 root.visible=false;
 const dock=new T.Group(),r=[3.14,2.63,1.94,3.18][i],col=[0xff5146,0xffb626,0x9360ff,0x66db77][i],navy=0x132853;
 cyl(dock,0,.123,0,r,.219,navy,24);
 cyl(dock,0,.226,0,r*.966,.127,col,24);
 cyl(dock,0,.315,0,r*.838,.113,0x375684,24);
 for(let j=0;j<18;j++){
  const a=j*tau/18;
  cube(dock,sin(a)*r*.907,.311,cos(a)*r*.907,r*.164,.063,.157,j%3?navy:flat(0xfff1b5)).rotation.y=a
 }
 const shadow=mesh(dock,flatGeo,shadowMat,0,.388,0);shadow.scale.set(r*1.95,r*1.85,1);shadow.rotation.x=-pi/2;
 if(i===0){
  for(let s of [-1,1]){
   const pole=group(dock,s*2.54,0,-1.09);
   cyl(pole,0,1.44,0,.062,2.26,0x90a8c7,7);
   ball(pole,0,2.62,0,.136,0xffcf32);
   for(let j=0;j<4;j++)cube(pole,s*(.17+j*.315),2.18,-.076*j,.328,.6,.134,j%2?0xfff3cb:col).rotation.y=.21*s
  }
 }
 if(i===1){
  for(let s of [-1,1]){
   const cone=group(dock,s*2.47,0,-1.93);
   roundBox(cone,0,.091,0,.948,.172,.948,navy,.064);
   cyl(cone,0,.716,0,.096,1.17,0xff5823,8,.414);
   cyl(cone,0,.83,0,.182,.272,0xfff8bc,8,.28)
  }
 }
 if(i===3){
  // A worn green badge and dinosaur tracks pressed into the lawn.
  for(let j=0;j<5;j++){
   const foot=group(dock,-6.24-j*3.28,.047,(j%2)*2-1+.44*j);
   foot.rotation.y=1.67+sin(j*3.6)*.21;
   let m=cyl(foot,0,0,0,.735,.065,0x5d8a42,9);m.scale.z=1.08;
   for(let k=-1;k<=1;k++){
    let t=cyl(foot,k*.536,.012,.943-abs(k)*.18,.24,.072,0x5d8a42,7);
    t.scale.z=1.9;t.rotation.y=k*.48
   }
  }
 }
 root.add(batch(dock));
 // Share mesh data with the original ride where no additional rig is required.
 let model=yard?makeRex13():rides[i].obj.clone();
 model.visible=true;model.position.set(0,i===2?1.12:.389,0);
 model.rotation.set(0,[2.51,2.44,2.84,1.91][i],0);
 root.add(model);
 let item={i,root,p,model,spot:spare8(p,name,()=>{if(!ownsRide13(i)&&!active)act()},yard?5:0,[5.42,4.64,4.18,5.47][i],'garage13_'+i)};
 q.props.push(item);return item
}
function initGarage13(){
 if(!story13)return;
 const q=garage13;
 if(!ownsRide13(0))garageDock13(0,'Plot a flight',flightPanel13);
 if(!ownsRide13(1)){
  const truck=garageDock13(1,'Check the truck',()=>{
   if(stats.cellPack13===7){earnRide13(1);return}
   stats.pitCrew13=1;save();const n=bitCount(stats.cellPack13||0);
   toast('Missing batteries  '+n+' / 3','Look for striped batteries along this hall, then bring them here.',4,3.38)
  });
  q.cells.forEach((p,j)=>{
   const built=new T.Group(),col=[0xf85644,0xffc423,0x31d9ef][j];
   cyl(built,0,0,0,.383,1.62,0x192443,15);
   cyl(built,0,.506,0,.389,.611,col,15);
   cyl(built,0,-.508,0,.39,.143,col,15);
   cyl(built,0,.839,0,.271,.095,0xb8cbe3,15);cyl(built,0,.927,0,.123,.131,0xffe4a1,12);
   for(let s of [-1,1]){
    starStamp(built,0,-.08,s*.412,.28,0xffe33b).rotation.y=s===1?0:pi;
    for(let k=0;k<2;k++)cube(built,0,.49,s*.399,k?.072:.263,k?.252:.072,.041,0x182840)
   }
   const obj=batch(built);scene.add(obj);obj.visible=false;
   const pad=group(scene,p.x,0,p.z);pad.visible=false;
   ring(pad,0,.118,0,.82,.069,flat(col)).rotation.x=pi/2;
   const glint=mesh(pad,flatGeo,shadowMat,0,.082,0);glint.scale.set(2.67,2.67,1);glint.rotation.x=-pi/2;
   const bulb=ball(truck.root,(j-1)*.58,.82,2.13,.19,flat(0x344563));
   cyl(truck.root,(j-1)*.58,.59,2.13,.197,.416,0x152453,9);
   let spot=spare8(p,'Pick up battery',()=>{
    if(stats.cellPack13&1<<j||ownsRide13(1))return;
    stats.cellPack13=(stats.cellPack13||0)|1<<j;stats.pitCrew13=1;
    const n=bitCount(stats.cellPack13);spark(p,15,col,4);sfx('star');save();
    spot.m=-1;spot.sign.visible=false;
    toast('Truck power  '+n+' / 3',n===3?'Return to the truck in the upstairs gallery.':'Find the other batteries along this hall.',4,2.4)
   },0,2.9,'cellPack13_'+j);
   q.batteries.push({obj,p,pad,bulb,spot})
  })
 }
 if(!ownsRide13(2)){
  const board=garageDock13(2,'Charge the board',()=>{
   q.n=0;q.running=true;q.until=time+40;lookTime=2;pitch=-.13;yaw=atan2(q.track[0].x-player.x,player.z-q.track[0].z);
   toast('Power trail','Run through all 7 bolts on foot in 40 seconds.',4,2.54)
  });
  q.board=board;
  let run=new T.Group(),last=board.p;
  for(let p of q.track){
   let len=p.distanceTo(last),dir=atan2(p.x-last.x,p.z-last.z);
   for(let j=2;j<len-1.41;j+=1.6){
    const u=j/len;
    for(let s of [-1,1])cube(run,mix(last.x,p.x,u)+s*.169*cos(dir),.478,mix(last.z,p.z,u)-s*.169*sin(dir),.116,.032,.497,flat(0xffd143)).rotation.y=dir-s*.82
   }
   ring(run,p.x,.469,p.z,1.63,.074,flat(0x67ccec)).rotation.x=pi/2;
   last=p
  }
  q.route=batch(run);q.route.visible=false;scene.add(q.route);
  let coin=new T.Group();
  cyl(coin,0,0,0,1.01,.244,0xff9c2e,16).rotation.x=pi/2;
  cyl(coin,0,0,0,.821,.291,0x15284e,16).rotation.x=pi/2;
  const b=new T.Shape();b.moveTo(-.38,-.07);for(let [x,y] of [[.03,.671],[.41,.671],[.092,.15],[.471,.15],[-.223,-.738],[-.091,-.07],[-.38,-.07]])b.lineTo(x,y);
  mesh(coin,new T.ExtrudeGeometry(b,{depth:.11,bevelEnabled:false}),flat(0xffef54),0,0,.146);
  q.coin=batch(coin);q.coin.visible=false;scene.add(q.coin);
  const meter=group(scene);
  meter.visible=false;q.meter=meter;
  // The ring around the next bolt drains clockwise with the time left.
  mesh(meter,new T.RingGeometry(1.111,1.327,64),flat(0x19284a));
  q.clock=mesh(meter,new T.RingGeometry(1.144,1.294,80,1,pi/2),flat(0xffed70),0,0,.013)
 }
}
function initYardGarage13(g){
 if(!story13||ownsRide13(3))return;
 const pond=garageDock13(3,'Wake the T-Rex',rexPanel13);
 let sign=new T.Group();
 for(let j=0;j<3;j++){
  const r=group(sign,.44*j,.86*j,0);r.rotation.z=.18;
  for(let h of [-.216,.216])cube(r,0,h,0,.533,.105,.102,flat(0xfffcce));
  cube(r,0,0,0,.127,.585,.102,flat(0xfffcce)).rotation.z=-.744
 }
 const z=pond.zz=batch(sign);pond.root.add(z);z.position.set(-2.2,5.91,1.1)
}
function tickGarage13(dt){
 if(!story13)return;
 const q=garage13;
 for(let a of q.props){
  const i=a.i,done=ownsRide13(i);
  a.spot.m=done?-1:i===3?5:0;
  const show=!done&&a.spot.m===underMode&&player.distanceToSquared(a.p)<(i===3?47000:9000);
  a.root.visible=show;
  if(!show){a.spot.sign.visible=false;continue}
  if(i===3){
   a.model.userData.pose?.(time*.61,0,0,false);
   a.zz.quaternion.copy(camera.quaternion);a.zz.position.y=5.79+.28*sin(time*1.886)
  }
  if(i===2){
   a.model.position.y=1.97+.16*sin(time*2.65);
   a.model.rotation.set(.41,time*.7,-.3,'YXZ')
  }
  if(i===1)a.spot.name=stats.cellPack13===7?'Fit batteries':'Check the truck'
 }
 for(let j=0;j<q.batteries.length;j++){
  const a=q.batteries[j],found=!!(stats.cellPack13&1<<j);
  a.spot.m=found||ownsRide13(1)?-1:0;
  a.obj.visible=a.pad.visible=!underMode&&a.spot.m===0&&player.distanceToSquared(a.p)<7500;
  if(!a.obj.visible)a.spot.sign.visible=false;
  else{a.obj.position.copy(a.p);a.obj.position.y+=.14*sin(time*3.75+j);a.obj.rotation.set(0,time*2.13,.142)}
  a.bulb.material.color.setHex(found?0x7fff4e:0x344563)
 }
 if(!q.board)return;
 if(q.running){
  if(time>=q.until||underMode||wingAt(player)!==1||active||ride||ownsRide13(2)){
   if(time>=q.until)toast('One more lap?','Tap the board to try again.',4,2.3);
   q.running=false
  }else{
   const dest=q.track[q.n];
   if(player.distanceToSquared(dest)<7.93){
    q.n++;spark(dest,15,0xffff83,4);sfx('star');
    if(q.n===q.track.length){q.running=false;earnRide13(2)}
    else toast('Charge  '+q.n+' / 7',Math.ceil(q.until-time)+' seconds left',4,1.17)
   }
  }
 }
 q.route.visible=q.meter.visible=q.coin.visible=q.running;
 if(q.running){
  const p=q.track[q.n];
  q.coin.position.copy(p);q.coin.position.y=1.81+.142*sin(time*5);
  q.coin.quaternion.copy(camera.quaternion);
  q.meter.position.copy(q.coin.position);q.meter.quaternion.copy(camera.quaternion);q.meter.scale.setScalar(1.12+.084*sin(time*6));
  q.clock.geometry.setDrawRange(0,6*Math.ceil(2*(q.until-time)));
  q.clock.material.color.setHex(q.until-time<10?0xff5432:0xffed70);
  q.board.spot.m=-1
 }
}
// Two toy remotes. The pilot uses adjacent cells, the dinosaur plays a
// sequence in three rounds. Neither remote uses a countdown.
function remote13(title,caption,body){
 openStoryPanel13(`<style>
 .remote13{text-align:center;font:17px/1.15 Lilita;color:var(--tm-cream);display:grid;justify-items:center;gap:10px}
 .remote13 .rTitle{font-size:clamp(23px,5vw,29px);color:var(--tm-star);text-shadow:0 3px var(--tm-midnight);letter-spacing:.2px}
 .remote13 .rHint{font:800 15px/1.25 Nunito,sans-serif;color:#dbf2ff}
 .remote13 .rBtns,.remote13 .rButtons{display:flex;justify-content:center;align-items:center;gap:10px;flex-wrap:wrap}
 .remote13 .rControls{height:37px;padding:0 13px;background:var(--tm-star);color:var(--tm-midnight);border:2px solid #091839;border-radius:15px;box-shadow:0 3px #091839,inset 0 2px #fff4;letter-spacing:.15px}
 .remote13 .rControls.alt{background:var(--tm-visor)}
 .remote13 svg{display:block;width:85%;height:85%;overflow:visible;pointer-events:none}
 .remote13 .rGrid{--unit:min(13vw,clamp(33px,calc((100dvh - 200px)/4),61px));display:grid;grid-template-columns:repeat(6,var(--unit));gap:4px;background:var(--tm-midnight);padding:6px;border-radius:16px;box-shadow:inset 0 2px #050e29,0 2px #fff3}
 .remote13 .rGrid button{display:grid;place-items:center;position:relative;width:var(--unit);height:var(--unit);background:#264265;border-radius:10px;box-shadow:inset 0 -3px #08142755;color:white}
 .remote13 .rGrid .trail{background:#177e95}
 .remote13 .rGrid .now{background:#f3fffb;box-shadow:inset 0 -3px #85d9e4}
 .remote13 .rGrid .ok{background:#346b94;box-shadow:inset 0 0 0 2px var(--tm-visor)}
 .remote13 .rGrid .storm{background:#202f53}
 .remote13 .rGrid .ok:empty:before,.remote13 .rGrid .trail:empty:before{content:'';display:block;border-radius:50%;width:20%;height:20%;background:#9ef2ea}
 .remote13 .rGrid .trail:empty:before{background:#8ce4ff;width:37%;height:37%}
 .remote13 button:disabled{cursor:default}
 .remote13 .rCount{min-width:70px;color:var(--tm-star)}
 .remote13 .rButtons{gap:6px;width:100%;flex-wrap:nowrap}
 .remote13 .rButtons button{width:min(28%,105px);height:clamp(68px,17dvh,104px);border:3px solid #0c1b34;border-radius:17px;display:flex;flex-direction:column;justify-content:center;align-items:center;color:var(--tm-midnight);box-shadow:inset 0 4px #fff6,0 4px #091434;font-size:clamp(15px,4vw,19px);transition:transform .1s,filter .1s}
 .remote13 .rButtons svg{height:55%}
 .remote13 .rButtons button.flash{filter:brightness(1.18);transform:translateY(-4px) scale(1.04);box-shadow:0 0 0 3px #fff39a,0 0 20px #ffee7e}
 .remote13 .rButtons button:disabled:not(.flash){filter:brightness(.57)}
 .remote13 .rEcho{display:flex;gap:6px}
 .remote13 .rEcho span{display:grid;place-items:center;width:33px;height:33px;color:#6888b6;border-radius:11px;background:var(--tm-midnight)}
 .remote13 .rEcho .lit{background:#96f9de}
 .remote13 .rEcho .next{color:var(--tm-star);box-shadow:0 0 0 2px var(--tm-star)}
 @media(max-height:440px){#content13:has(.remote13){padding-block:9px}.remote13{gap:5px}.remote13 .rTitle{font-size:22px}.remote13 .rHint{font-size:14px}.remote13 .rControls{height:32px;font-size:16px}.remote13 .rGrid{--unit:min(13vw,clamp(32px,calc((100dvh - 176px)/4),57px))}}
 </style><div class="remote13"><div class="rTitle">${title}</div><div id="relayHint13" class="rHint" aria-live="polite">${caption}</div>${body}</div>`)
}
function remoteGlyph13(path){
 return '<svg viewBox="0 0 48 48" aria-hidden="true" stroke="var(--tm-midnight)" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">'+path+'</svg>'
}
function flightPanel13(){
 const air=remoteGlyph13('<path fill="var(--tm-antenna)" d="M21 38 13 43 13 38 19 32 19 24 3 29 3 22 18 13Q19 2 24 2T30 13L45 22 45 29 29 24 29 32 35 38 35 43 27 38 24 42Z"/><path fill="#98fbff" d="M20 16 Q24 10 28 16L28 21 20 21Z"/><path d="M9 21 9 26M39 21 39 26" stroke="#fff3af"/>');
 const storm=remoteGlyph13('<path fill="#879bbe" d="M10 31C1 30 0 18 9 16Q11 6 22 10C31 1 42 9 40 18C49 21 46 32 38 32Z"/><path fill="var(--tm-star)" d="M22 22 15 35 23 34 19 45 35 29 27 30 31 22Z"/>');
 const star=remoteGlyph13('<path fill="var(--tm-star)" d="M24 3 30 16 45 19 34 29 36 44 24 37 11 44 14 29 3 19 17 16Z"/><path d="M15 21 21 20 24 14" fill="none" stroke="var(--tm-cream)" stroke-width="3"/>');
 const flag=remoteGlyph13('<path d="M11 41V7"/><path d="M11 8Q19 3 27 10T43 11V31Q32 33 26 28T11 27Z" fill="#60e7be"/><path fill="none" stroke-width="3.8" d="M20 16 25 21 32 15"/><ellipse fill="var(--tm-star)" cx="11" cy="42" rx="8" ry="2.7"/>');
 const caption='Tap a lit tile. Collect all three stars and reach the flag.';
 remote13('Flight plan',caption,'<div class="rGrid" id="skyMap13"></div><div class="rBtns"><button class="rControls alt" id="skyUndo13">Undo</button><span class="rCount" id="skyCount13"></span><button class="rControls" id="skyReset13">Reset</button></div>');
 const path=[18],stars=[1,9,20],storms=[0,4,8,13,16],tiles=[],board=$('skyMap13'),hint=$('relayHint13');
 const count=()=>stars.filter(i=>path.includes(i)).length;
 const touches=i=>abs(Math.floor(i/6)-Math.floor(path.at(-1)/6))+abs(i%6-path.at(-1)%6)===1;
 function paint(){
  $('skyCount13').textContent=count()+' / 3 stars';$('skyUndo13').disabled=path.length===1;
  tiles.forEach((el,i)=>{
   const here=path.at(-1)===i,s=storms.includes(i),trail=path.includes(i);
   el.innerHTML=here?air:s?storm:trail?'':stars.includes(i)?star:i===5?flag:'';
   el.className=here?'now':s?'storm':trail?'trail':touches(i)?'ok':'';
   const a=here?'Plane':s?'Storm':trail?'Rewind':stars.includes(i)?'Star':i===5?'Finish':'Sky';
   el.setAttribute('aria-label',a+', row '+(1+Math.floor(i/6))+', column '+(1+i%6))
  })
 }
 function move(i){
  if(path.includes(i)){path.length=path.indexOf(i)+1;hint.textContent=caption}
  else if(!touches(i)||storms.includes(i)){
   hint.textContent=storms.includes(i)?'Storm ahead! Fly around the cloud.':'Move one tile at a time. The next tiles have bright edges.';return
  }else if(i===5){
   if(count()<3){hint.textContent='Still missing stars! Use Undo to change your route.';return}
   closeStoryPanel13();earnRide13(0);return
  }else{
   path.push(i);hint.textContent=count()===3?'Ready to land! Fly to the green flag.':caption
  }
  sfx(stars.includes(i)?'star':'button');paint()
 }
 for(let i=0;i<24;i++){
  const b=document.createElement('button');b.onclick=()=>move(i);board.append(b);tiles.push(b)
 }
 $('skyUndo13').onclick=()=>{if(path.length>1)move(path.at(-2))};$('skyReset13').onclick=()=>move(18);
 board.onkeydown=e=>{
  const d={ArrowRight:1,ArrowLeft:-1,ArrowUp:-6,ArrowDown:6}[e.key];
  if(d){e.preventDefault();let i=path.at(-1)+d;if(i>=0&&i<24&&touches(i))move(i)}
 };
 paint();tiles[18].focus({preventScroll:true})
}
function rexPanel13(){
 const moves=[
  ['Stomp','var(--tm-star)','<path fill="var(--tm-cream)" d="M11 39Q8 35 14 27L18 19Q24 11 30 20L35 29Q42 39 32 41L24 39 17 41Q14 42 11 39Z"/><path fill="#ef7347" d="M6 11Q17 15 12 21T6 11M21 12Q17 9 24 2Q32 12 26 13T21 12M42 11Q43 24 36 21T42 11"/>'],
  ['Swipe','var(--tm-visor)','<path fill="var(--tm-star)" d="M9 17 18 8 20 20 28 16 27 27 37 25 34 35Z"/><path fill="#7dd751" d="M12 12Q20 34 43 33Q15 48 4 23Z"/><path fill="none" d="M4 32Q8 40 20 43M27 10 40 15 34 19M40 15 36 7"/>'],
  ['Roar','#ff928e','<path fill="#32375b" d="M6 14H32L15 27 31 35 6 38Z"/><path fill="#b6df50" d="M4 18Q6 3 23 6L32 9Q39 11 36 19H6M7 34 32 31Q39 32 31 38L15 42Q9 43 5 39"/><path fill="var(--tm-cream)" d="M15 19 19 24 21 19M23 19 27 24 31 19M19 33 22 28 26 32"/><path d="M14 12 16 14M40 21 44 19M41 26 46 26M39 30 44 32" stroke-width="3"/>']
 ],seq=[[0,2],[1,2,0],[2,0,1,0]];
 remote13('Echo Rex','Watch the moves, then repeat them.','<div class="rEcho" id="rexEcho13"></div><div class="rButtons">'+moves.map(([name,color,path])=>'<button disabled style="background:'+color+'">'+remoteGlyph13(path)+name+'</button>').join('')+'</div><div class="rBtns"><span id="echoRound13" class="rCount"></span><button class="rControls alt" id="again13">Replay</button></div>');
 const slots=$('rexEcho13'),keys=slots.nextElementSibling.children,hint=$('relayHint13'),replay=$('again13');
 let round=clamp(stats.echoRound13|0,0,2),n=0,waiting=true,timer;
 function later(fn,ms){clearTimeout(timer);timer=setTimeout(()=>{if(slots.isConnected)fn()},ms)}
 function lock(v){
  waiting=v;replay.disabled=v;
  for(const el of keys){el.disabled=v;el.classList.remove('flash')}
 }
 function draw(){
  slots.innerHTML=seq[round].map((m,i)=>'<span class="'+(i<n?'lit':i===n?'next':'')+'">'+(i<n?remoteGlyph13(moves[m][2]):'?')+'</span>').join('')
 }
 function play(msg='Watch the moves, then repeat them.'){
  lock(true);n=0;draw();
  $('echoRound13').textContent='Round '+(round+1)+' / 3';
  hint.textContent=msg;
  function flash(){
   if(n===seq[round].length){
    lock(false);n=0;draw();hint.textContent='Your turn! Copy the moves in order.';return
   }
   const m=seq[round][n++];
   draw();keys[m].classList.add('flash');hint.textContent=moves[m][0]+'!';sfx(['pad','button','pop'][m]);
   later(()=>{keys[m].classList.remove('flash');later(flash,200)},704)
  }
  later(flash,1250)
 }
 replay.onclick=()=>play();
 for(let j=0;j<keys.length;j++){
  keys[j].onclick=()=>{
   if(waiting)return;
   if(j!==seq[round][n]){play('Close! Watch that round again.');return}
   n++;draw();sfx('star');
   if(n!==seq[round].length)return;
   if(++round===seq.length){
    closeStoryPanel13();earnRide13(3)
   }else{
    stats.echoRound13=round;save();play('You got it! Watch the next one.')
   }
  }
 }
 play()
}

function earnRide13(i){if(ownsRide13(i))return;stats.rides13=(stats.rides13|0)|1<<i;point(700,false);spark(player,34,0xffba32,8);sfx('win');toast(rides[i].name+' unlocked!','Call it from the Toy box',5,3);save()}
// The Wish Key. All prerequisites use actions, not visits. The first tools
// are on the floor and none of the four garages needs a vehicle to reach it.
const locks13=[],cases13=[],frost13=V(126,-47,126);
const gateFlag13=['escape13','crank13','keyGlow12','owlBooks12'];
const chapter13=['The midnight flight','A house of clues','The birthday letter','Under the stairs','The wish engine','One more summer'];
const wingOpen13=i=>!story13||!!(stats.escape13&&(i===0||i===1&&stats.crank13||i===2&&stats.keyGlow12>=4||i===3&&stats.owlBooks12>=3));
const downstairs13=()=>!story13||!!(stats.escape13&&stats.keyDelivery12&&stats.bedtimeRun12);
const gardenOpen13=()=>!story13||!!(stats.escape13&&stats.wish);
const liftOpen13=()=>!story13||!!(downstairs13()&&stats.power8&&stats.openShelf9);
const wingNeeds13=['Help the mailbird','Something is tapping at the Music Room door.','Someone small knows the Library book drop.','The bolt is on the inside. Someone is still awake.'];
const kitRules13=[
 ['Escape the bedroom','escape13',1],['Pop five balloons','balloon',5],
 ['Run a bubble bath in the bathroom','bubbles',1],['Rescue Tempo and open the Library','keyGlow12',4],
 ['Play six different piano keys','piano',6],['Blow out the birthday candles','wish',1],
 ['Help Mica open the Music Room from inside','crank13',1],['Start the basement generator','power8',1],
 ['Open the ice case beside the fridge','iceCase13',1],['Bounce three times in a row in the Nursery ball pit','pitStreak12',3]
];
const kitHints13=[
 ()=>mysteryHint13().p,()=>closest(toys.filter(o=>o.type==='balloon'&&!o.state&&(wingAt(o.center)<0||wingOpen13(wingAt(o.center)))))?.center,()=>houseGoal('bubbles'),()=>wingGoal12('keyGlow12'),
 ()=>wingGoal('piano'),()=>houseGoal('wish'),()=>galleryHint14().p,()=>basementPath13(0,'station12'),()=>frost13,()=>V(132,4,-12)
];
function allowPlace13(p){
 if(!story13)return true;
 if(!stats.escape13)return false;
 let id=wingInfo.findIndex(w=>w.key===p?.[5]);return id<0||wingOpen13(id)
}
// Exploration earns shortcuts silently. High spots still need a first climb.
function discover13(){
 if(underMode||!stats.escape13)return;
 const before=stats.map13||0;
 const here=homeArea(player),wing=wingAt(player);
 let bits=before|1<<8|1<<19;
 if(wing>=0&&wingOpen13(wing))bits|=1<<(20+wing);
 for(let i=0;i<=18;i++){
   const [label,x,y,z]=places[i];
   if(here===label||here==='Upstairs gallery'&&i===9||hypot(player.x-x,player.z-z)<(i<9?8:12)&&abs(player.y-y)<(i<9?3.5:7))bits|=1<<i
 }
 if(before!==bits){stats.map13=bits;dirty=true}
}
function markTool13(i,quiet){
 stats.tools13=(stats.tools13|0)|1<<i;dirty=true;
 if(!quiet){
  sfx('star');spark(player.clone().addScaledVector(up,1.36),23,guns[i][2],6);
  toast(guns[i][0]+' unlocked!',kitRules13[i][0]+' ✓',4,2.6)
 }
}
function tubeGate13(id){
 if(!story13)return true;
 const g=gates8[id];
 if(id===7)return stats.escape13&&canSneak16();
 if(!stats.escape13)return false;
 if(g[8]!=null)return downstairs13();
 const w=wingAt({x:g[4],z:g[6]});return w<0||wingOpen13(w)
}
function denied13(msg){
 sfx('click8');toast('Still locked',msg,5,2.48);return true
}
function canTravel13(a,j){
 if(!story13)return true;
 if(!stats.escape13&&(/^(go\d|home|yard|cellPick|takeLift|returnLift|stair8|core8|tubePick|reset)/.test(a)))return false;
 if(/^go\d/.test(a))return allowPlace13(places[j])&&!!(stats.map13&1<<j);
 if(a==='stair8'||a==='core8'||a==='retry8'||a.startsWith('cellPick')&&j<25)return downstairs13()&&!!stats.into8;
 if(a==='takeLift'||a==='returnLift'||a.startsWith('cellPick')&&j>=25)return liftOpen13()&&!!stats.vault8;
 if(a.startsWith('lanePick'))return true;
 if(a.startsWith('lane'))return !!stats.escape13&&(a==='laneFront'||!!stats.walked17);
 if(a==='yardHome')return !!stats.escape13;
 if(a.startsWith('yard'))return gardenOpen13()&&!!stats.outdoor11;
 if(a.startsWith('tubePick'))return tubeGate13(j);
 return true
}
function lockReason13(a,j){
 if(!stats.escape13)return 'Solve June’s bedroom mystery first.';
 if(a.startsWith('tubePick')&&gates8[j][8]==null)return wingNeeds13[wingAt({x:gates8[j][4],z:gates8[j][6]})]||'Open this room first.';
 if(a.startsWith('go'))return allowPlace13(places[j])?'Visit '+places[j][0]+' to earn this shortcut.':wingNeeds13[j-20];
 if(a.startsWith('lane'))return 'First, step through the front door in the grand entry.';
 if(a.startsWith('yard'))return stats.wish?'Use the kitchen back door first.':'Blow out the birthday candles in the dining room.';
 if(!stats.bedtimeRun12)return 'There’s a crescent-shaped gap. The moon lamp is on in the Nursery.';
 if(!stats.keyDelivery12)return 'The door under the stairs has a little brass keypad.';
 if(!stats.into8)return 'Walk through the basement door first.';
 return 'Power up the boiler and find the hidden lift.'
}
function initJourney13(){
 // Closed leaves are separate from room batches and removed from all collision cells together.
 for(let [i,w] of wingInfo.entries()){
  if(wingOpen13(i))continue;
  const g=new T.Group(),x=w.x,c=w.trim;
  cube(g,0,17,0,16.68,34,.82,0x995229);
  for(let h of [8,24.6])for(let side of [-1,1]){
   roundBox(g,side*3.84,h,.42,6.95,13.83,.41,0xc87841,.16);
   roundBox(g,side*3.84,h,.65,6.13,13.03,.25,0xedac66,.13)
  }
  cyl(g,0,19.7,.83,4.4,.3,ink,32).rotation.x=pi/2;
  ring(g,0,19.7,1.03,4,.21,c);
  ring(g,0,20.6,1.08,1.34,.32,c);
  roundBox(g,0,18.91,1.2,3.89,2.69,.53,c,.24);
  ball(g,0,19.3,1.43,.38,ink);cube(g,0,18.86,1.48,.4,.74,.19,ink);
  ball(g,-6.61,15.7,1.2,.7,yellow);
  const obj=batch(g);obj.position.set(x,0,46.14);scene.add(obj);
  let slab=solid(x,17,46.26,16.66,34,1.24);
  platforms.push(slab);
  for(let j=Math.floor((slab.x1-2)/12);j<=Math.floor((slab.x2+2)/12);j++)
   for(let k=3;k<=4;k++){let a=(j+24)*50+k+10;if(!blockedCells.has(a))blockedCells.set(a,[]);blockedCells.get(a).push(slab)}
  let spot=spare8(V(x,.88,48.1),w.name+' lock',()=>denied13(wingNeeds13[i]),0,3.61,'lockedDoor13'+i);
  locks13.push({i,obj,slab,spot})
 }
 function makeCase(p,id,c,key,label){
  let g=new T.Group(),top=new T.Group();
  for(let h of [.24,.4,.63])cyl(g,0,h,0,h===.4?1.63:1.48,.25,h===.4?c:ink,12);
  for(let j=0;j<8;j++)ball(g,1.29*sin(j*pi/4),.73,1.29*cos(j*pi/4),.114,flat(c));
  {
   roundBox(top,0,0,0,1.9,1.52,1.31,c,.24);
   for(let a of [-1,1]){cube(top,a*.57,0,0,.15,1.6,1.36,ink);starStamp(top,0,.03,.694*a,.445,white)}
   ring(top,0,.75,0,.37,.089,ink)
  }
  let o=group(scene,p.x,p.y-.97,p.z),t=batch(top);o.add(batch(g),t);
  let spot=spare8(p,label,()=>{if(!stats[key]){setStat(key,1,true);point(500,false);save()}},0,3.35,'case'+id);
  cases13.push({o,t,p,spot,key})
 }
 initPassage16();bindBookLocks16();initSignal16();laterPockets16();
 makeCase(frost13,8,0x4ae1ff,'iceCase13','Open the ice case');
 let g=group(scene,-1.16,.82,19.35),a=new T.Group();
 roundBox(a,0,0,0,2.4,1.53,.21,white,.075);
 for(let s of [-1,1])cube(a,.57*s,.37,.131,1.51,.093,.08,0xcc9654).rotation.z=s*.56;
 starStamp(a,0,0,.201,.46,hot);const obj=batch(a);g.add(obj);
 const spot=spare8(V(-1.16,.78,19.35),'Get Pipit’s mail',deliverReply16,0,4.8,'quiet16reply');
 cases13.push({o:g,t:obj,p:spot.p,spot,last:true});
 for(let [i,[,key,n]] of kitRules13.entries())if(!ownsGun13(i)&&(stats[key]||0)>=n)markTool13(i,true);
}
function tickJourney13(dt){
 tickPassage16(dt);tickSignal16();tickWorkshop16(dt);
 for(const a of locks13){
  if(a.removed)continue;
  a.obj.visible=!underMode;
  if(wingOpen13(a.i)){
   a.obj.removeFromParent();a.removed=true;a.spot.m=-1;a.spot.sign.visible=false;
   for(const list of [statics,platforms,...blockedCells.values()]){let j=list.indexOf(a.slab);if(j>=0)list.splice(j,1)}
   spark(a.spot.p,28,0xffdd49,5);dirty=true
  }
 }
 if(!stats.escape13&&(abs(player.x)>40||player.z>46.1||underMode||player.y< -2)){warp(0,0,26,0);denied13('The runway door is still locked.')}
 if(!underMode&&wingAt(player)>=0&&!wingOpen13(wingAt(player))&&!(wingAt(player)===1&&canSneak16()))warp(wingInfo[wingAt(player)].x,0,51,0);
 for(const a of cases13){
  let ok=!underMode&&(a.last?postReady16():!stats[a.key]);
  if(a.last)flightLog13.actions[0].m=ok?-1:0;
  a.o.visible=!!ok&&player.distanceToSquared(a.p)<4900;a.spot.m=ok?0:-1;
  if(a.o.visible){a.t.position.y=2.31+.14*sin(time*3);a.t.rotation.y=a.last?.21*sin(time):time*1.8}
 }
 // A saved tool is permanent, regardless of the hero or current room.
 for(let i=0;i<kitRules13.length;i++){
  let [,key,n]=kitRules13[i];if(!ownsGun13(i)&&(stats[key]||0)>=n)markTool13(i,false)
 }
 discover13();stats.chapter13=chapterNum13();
 if(route13&&((route13[0]==='r'&&ownsRide13(+route13.slice(1)))||(route13[0]==='g'&&ownsGun13(+route13.slice(1)))))route13='';
 if(!stats.final13&&time-lastSave>9)dirty=true;
 if(stats.final13&&time%0.42<dt&&hypot(vel.x,vel.z)>1.7&&!ride)spark(player,1,yellow,1)
}
function chapterNum13(){
 return !stats.escape13?1:!stats.bedtimeRun12?2:!stats.wish||!stats.keyDelivery12?3:!stats.vault8?4:chron10.some(k=>!stats[k])?5:6
}
function basementPath13(i,local){
 if(underMode===5)return Y11(0,1,183.4);
 if(underMode!==1)return V(16.7,-47,approvedLayout32?75.75:94);
 let c=cellarCell(player);
 if(c>=25&&i<25)return c===25?C8(25,0,1,77):doorNext10(c,25);
 if(c<25&&i>=25)return c===2?C8(2,0,1,-28):doorNext10(c,2);
 if(c!==i)return doorNext10(c,i);
 return typeof local==='string'?underSpots.find(a=>a.key===local)?.p:local
}
function current13(){
 if(underMode===6)return laneCurrent17();
 const obj=(title,text,p)=>({title,text,p});
 if(!stats.escape13)return mysteryHint13();
 if(route13){
  const i=+route13.slice(1);
  const rideRoute=route13[0]==='r';
  if(!stats.crank13&&(rideRoute?i===2:i===3||i===4||i===6||i===9))return galleryHint14();
  if(!rideRoute&&i===3&&!ownsGun13(3))return musicHint14();
  if(!rideRoute&&i===9&&!wingOpen13(3)||!rideRoute&&i===7&&!downstairs13()||rideRoute&&i===3&&!stats.wish){
    const plan=route13;route13='';const next=current13();route13=plan;
    const target=rideRoute?'Rumble':guns[i][0];
    return obj(next.title,'On the way to '+target+' • '+next.text,next.p)
  }
  if(rideRoute)return garageHint13(i);
  return obj(guns[i][0],kitRules13[i][0]+'.',kitHints13[i]())
 }
 if(!stats.crank13)return galleryHint14();
 if(stats.keyGlow12<4||!stats.keyGlow12)return musicHint14();
 if(!stats.owlBooks12||stats.owlBooks12<3)return libraryHint14();
 if(!stats.bedtimeRun12)return obj('One last hop',(stats.compass14?['Hug the bunny in the Nursery.','Bounce in the Nursery ball pit with the bunny.','Switch on the moon lamp by the bed to tuck the bunny in.']:['Someone left a pair of long ears sticking out in the Nursery. They twitch when I get close.','One last jump before bed. “Take me to the sea of colors.”','“We used to sleep under a crescent moon. Can you make it shine?”'])[stats.bedStep12||0],wingGoal12('bedtimeRun12'));
 if(!stats.wish)return obj('Birthday wish','One place is still set for Dad. June never got to make her wish. What is still burning at the table?',houseGoal('wish'));
 if(!stats.keyDelivery12)return signalHint16();
 if(!stats.power8)return obj('The generator',stats.compass14?'Start the generator in the basement boiler room.':'The house is lit, but below the stairs the power is out. The pipes lead back to the source.',basementPath13(0,'station12'));
 if(!stats.openShelf9)return workshopHint16();
 if(!stats.vault8)return obj('Going down','Go through the shelves to the hidden lift. The wish is still running.',basementPath13(2,C8(2,0,1,-27)));
 for(let k of chron10)if(!stats[k]){
   const m=missions[deepId8(k)];
   return obj(m[0],m[1],basementPath13(notes10[k][0],nodes10[k]))
 }
 if(!stats.postcard11||!stats.fair11){
  const k=!stats.postcard11?'postcard11':!stats.poolGold11?'poolGold11':!stats.morse11?'morse11':!stats.grow11?'grow11':!stats.petal11?'petal11':'fair11',m=yardKey11.get(k);
  if(underMode===5&&player.y<10&&k==='morse11')return obj(m[0],'Ride up in the basket by the big tree. Look for the signal light in the clubhouse.',Y11(72,1,-117));
  if(underMode===5&&player.y<10&&k==='petal11')return obj(m[0],'Use the spring pad beside the flower to reach the sunbeam.',Y11(154,.5,18));
  return obj(m[0],m[1],Y11(...m.slice(4)))
 }
 return obj(stats.final13?'Wish granted!':'A letter for you',stats.final13?'The house is yours. Find any remaining toys, earn badges and finish side missions.':'Pipit has one last delivery. Meet him on the bedroom runway.',stats.final13?null:flightLog13.sites[0])
}
function pathTarget13(){
 if(!story13||active)return;
 if(garage13.running)return garageHint13(2).p;
 if(activity12.held)return activity12.held.end;
 if(!stats.compass14&&!route13)return;
 if(!tracking13||mailRun||chosen11||cellarTarget>=0||tracking)return;
 let p=current13().p;if(!p)return;
 if(underMode===5&&p.x<2600)return Y11(0,1,183);
 if(underMode===1&&p.x<500||underMode===1&&p.x>=2600)return basementPath13(12,C8(12,0,44,133.4));
 if(underMode===3&&!stats.crank13&&p.x>1500&&p.x<1800)return p;
 if(underMode>=2&&underMode!==5)return;
 if(!underMode&&p.x>=2600)p=V(72,-47,51.4);
 if(!underMode){
   if(player.z<46&&player.y>=0&&(p.z>=46||wingAt(p)!==wingAt(player)))return V(wingInfo[wingAt(player)]?.x??10.9,1,49);
   if(abs(player.x)<14.6&&player.z>=76&&player.z<148&&abs(player.y-stairY(player.z))<3){
     let ahead=clamp(player.z+(p.y>=0?-15:15),73,151);return V(0,stairY(ahead)+1,ahead)
   }
   if(p.y>=0&&p.z<46&&player.z>=46&&player.y>=-1){
    const x=wingInfo[wingAt(p)]?.x??10.9;if(abs(player.x-x)>7)return V(x,1,48)
   }
   if(p.y>=0&&player.y< -7)return V(0,stairY(142)+1,142);
   if(p.y< -8&&player.y>=-1)return V(0,.6,78)
 }
 return p.distanceToSquared(player)>7.8?p:null
}
function finishStory13(){
 if(stats.final13)return;setStat('final13',1,true);point(5000,false);save();sfx('win');window.tmLullaby?.(true);spark(player,70,yellow,10);
 openStoryPanel13('<div class="end13">'+bigArt(1)+'<h2>Wish granted!</h2><p>Dear '+crewNames[crewIndex]+',</p><p>Dad finally came upstairs. We ate the last slice of cake out on the porch. He asked what I wished for this time.</p><p>I told him I didn’t need to make a wish. You already came home.</p><p>Love, June ★</p><b>Gold star trail unlocked</b><button id="after13">Keep exploring</button></div>');
 $('after13').onclick=closeStoryPanel13
}

// Mica knows the back way. The trail is sewn directly onto the skirting
// and floorboards in the existing gallery and stud bay, not a map overlay.
items16({
 mica16:['Mica','A sleepy wind-up moth with one empty sun cell. Her wings smell of lemon polish.','moth'],
 moonlight16:['Mica’s light','June stitched a path with light-sensitive thread. Mica can make it shine.','lamp']
});
const pass16={
 door:V(-68,1,48.35),sun:V(-121,.65,7),latch:V(-68,1.08,43.5),mouth:V(-91,.5,49.63),
 felt:V(1671,.6,609),post:V(-63,.9,43.3),gold:0xffbd45,
 charge:-100,nibble:-100,release:-100,thread:[],flaps:[]
};
function canSneak16(){return !!(stats.felt16||stats.crank13)}
function wallTurn16(idx){
 const path=tubePath8(idx);
 if(path.length<2)return underSpots.find(s=>s.key==='out'+idx)?.p||tubeP(3,gates8[idx][1],gates8[idx][2],.6);
 let j=1;while(j<path.length-1&&(path[j+1][0]===path[0][0]||path[j+1][1]===path[0][1]))j++;
 const [x,z]=path[j];return tubeP(3,x,z,z===4?-4.06:.73)
}
function galleryHint14(){
 const m=pass16,lit=has16('moonlight16'),say=(title,text,p,hint)=>({title,text,p,hint});
 if(underMode===3){
   if(!lit&&!stats.felt16)return say('A seam in the dark',stats.seam16?'The plug is full of tiny bites. Somewhere in the gallery a moth is hungry.':'One of these paths leads to the Music Room, but a little night-light is stranded outside.',wallTurn16(6),'Climb out to the upstairs gallery and look at the foot of the Music Room door.');
   if(stats.felt16)return say('Across the seam','The plug is gone. A drum is humming on the other side.',wallTurn16(7),'Climb through the opening. Look for the brass handle inside the Music Room.');
   return say('The gold thread','June stitched her way home through the dark. Look for gold under your feet and stay upstairs.',wallTurn16(7),'Follow the glowing thread along the upper floor to the red felt. Let Mica eat through it.')
 }
 if(!underMode&&wingAt(player)===1&&player.y> -2)return say('From the inside','The music stopped in the middle of a song. First, let the others in.',m.latch,'Pull the red handle at the bottom of the Music Room door.');
 if(!lit&&!stats.felt16){
   if(has16('mica16'))return say('A sun at midnight','“Find the only sun that never sets. June kept a little piece of it beneath her feet.”',m.sun,'Take Mica to the golden center of the compass rug in the Observatory. Focus the sun there.');
   return say('A voice in the hall',stats.seam16?'A moth could eat through that felt. Who is tapping on the far side of the Music Room door?':'The Music Room has gone quiet. Something keeps tapping very softly on the outside of its door.',m.door,'Look low on the Music Room door, west of June’s room in the upstairs gallery.')
 }
 return say('A seam of light',stats.felt16?'The wall has a new way through. The bolt on the Music Room door is still on the inside.':'“Look down between the rooms. See those bright stitches? I thought June had forgotten about our little road.”',m.mouth,'Squeeze into the small arch in the gallery baseboard, between the Observatory and the Music Room.')
}
// A clockwork luna moth. Each feathered antenna and wing has a brass pivot.
function micaModel16(){
 const m=pass16,root=m.moth=group(scene),body=m.bob=group(root);
 const violet=0x50376c,night=0x27224d,lilac=0xbe83ed,silk=0xfff2d2,gilt=0xdd8749;
 const oval=(g,x,y,z,w,h,d,c)=>{const o=ball(g,x,y,z,1,c);o.scale.set(w,h,d);return o};
 let g=new T.Group();
 oval(g,0,-.13,0,.45,.68,.395,violet);
 for(let j=0;j<2;j++)oval(g,0,-.36+.19*j,.02,.43+j*.025,.105,.389+j*.01,j?gilt:silk);
 for(let i=0;i<9;i++)oval(g,.416*cos(i*tau/9),.25,.371*sin(i*tau/9),.207,.237,.187,silk);
 oval(g,0,.715,.088,.682,.602,.578,0xd09af8);
 oval(g,0,.653,.309,.607,.496,.485,night);
 for(let s of [-1,1]){
   oval(g,s*.197,-.731,.1,.158,.176,.241,silk);
   oval(g,s*.319,.488,.719,.102,.052,.035,0xf595bc);
   rod12(g,[s*.293,1.089,.102],[s*.557,1.567,.137],.057,violet);
   rod12(g,[s*.557,1.567,.137],[s*.763,1.654,.142],.045,gilt);
   ball(g,s*.761,1.657,.14,.131,flat(0xffc350));
   for(let j=0;j<3;j++)oval(g,s*(.436+j*.059),1.263+j*.098,.11,.158,.051,.046,silk).rotation.z=s*.16;
   for(let j=0;j<2;j++)oval(g,s*(.522-j*.08),.035-j*.212,.23,.128,.194,.127,lilac).rotation.z=-s*.77;
   let w=group(body,s*.22,.17,-.359),a=new T.Group();
   for(let j=0;j<2;j++){
    let pin=group(a,s*.105,0,0);pin.rotation.z=s*(j?-.608:.615);
    for(let [r,c] of [[1,night],[.9,gilt],[.813,j?0x9760d1:0x804fbb],[.65,j?0xd583d7:0xcb95fa]]){
     oval(pin,s*(j?.519:.72),0,.065*(1-r),r*(j?.573:.822),r*(j?.324:.454),.209-r*.116,c)
    }
    for(let side of [-1,1]){
     let p=group(pin,s*(j?.75:1.039),0,.158*side);
     ring(p,0,0,0,j?.114:.178,.039,flat(0xffdf99));
     ball(p,0,0,0,j?.066:.116,0x394169);
     for(let k=0;k<3;k++)ball(pin,s*(.51+.239*k),j?-.205:-.265,.106*side,.033,0xffecab)
    }
   }
   w.add(batch(a));m.flaps.push(w)
 }
 for(let s of [-1,1])rod12(g,[0,.404,.747],[.077*s,.447,.746],.018,silk);
 cyl(g,0,-.124,.422,.315,.109,gilt,16).rotation.x=pi/2;
 root.visible=false;
 body.add(batch(g));
 m.eyes=group(body,0,.713,.755);
 for(let s of [-1,1])oval(m.eyes,s*.213,0,-.012,.079,.169,.074,flat(0xffdd78));
 m.cell=ball(body,0,-.124,.504,.231,flat(0xff9647));
 const warm=tex(48,48,(c,w,h)=>{let fill=c.createRadialGradient(24,24,0,24,24,24);fill.addColorStop(0,'#ffffffe6');fill.addColorStop(.5,'#ffffff42');fill.addColorStop(1,'#ffffff00');c.fillStyle=fill;c.fillRect(0,0,w,h)});
 m.glow=mesh(body,flatGeo,new T.MeshBasicMaterial({map:warm,transparent:true,depthWrite:false,blending:T.AdditiveBlending,color:0xffb250}),0,-.12,.545);
 m.glow.scale.set(1.67,1.67,1)
}
function micaTalk16(){
 if(stats.crank13){
   talk16('Mica',stats.keyGlow12>=4?'Dad said to be brave in the dark. I like being brave a lot more when there are two of us.':'Hear the floor hum? Fenn is still on the record rug. Please find out why Tempo stopped ticking.',{face:'moth'});return
 }
 if(has16('moonlight16')||stats.felt16){
   talk16('Mica',stats.felt16?'I chewed a door in that plug. Now the bolt has to be pulled from the inside.':'See the stitches I lit up along the baseboard? June used to send me through there with notes for Fenn.',{face:'moth'});return
 }
 if(has16('mica16')){
   talk16('Mica','June kept a sun hanging in her room of stars. Stand on the compass below it. I can drink light through the glass.',{face:'moth',item:'mica16'});return
 }
 talk16('Mica',stats.seam16?'Red felt? My favorite! I can chew through it, but my sun cell is empty. Can you take me to the room of stars?':'Fenn’s music stopped when Tempo quit ticking. The bolt slides from inside. I know another way, but my sun cell is empty.',{
  face:'moth',action:'Give Mica a ride',go:()=>{
   give16('mica16');save();sfx('chirp:whistle');
   talk16('Mica','June once told me, “The sun that never sets has a second home under your feet.” Look in her room of stars.',{face:'moth',item:'mica16'})
  }
 })
}
function sunGlass16(){
 const m=pass16;
 if(!has16('mica16')){
   talk16('June’s looking glass','A few lavender scales cling to a drawing of a moth. The glass has a little groove the size of a sun cell.',{face:'note'});return
 }
 take16('mica16');give16('moonlight16');save();sfx('star');
 m.charge=time;wave(m.sun,0xffe7ad,8);spark(m.sun,29,0xffdd85,4);
 toast('Mica’s light','“The stitches! Follow them along the gallery wall.”',5,4.4)
}
function chew16(){
 const m=pass16;if(time-m.nibble<1.36)return;
 if(!has16('moonlight16')){
  stats.seam16=1;save();
  talk16('A plug of felt',has16('mica16')?'“I need light first. There’s a sun in the room of stars.”':'Something nibbled a tiny hole in the red cloth. A scrap of lavender wing dust clings to the stitches.',{face:has16('mica16')?'moth':'eye'});return
 }
 talk16('Mica','Dad stuffed this here to cut out the noise. I don’t think he knew we lived in his walls. Shall I make us a door?',{
  face:'moth',action:'Let Mica nibble',go:()=>{
   stats.felt16=1;m.nibble=time;save();sfx('mouse');spark(m.felt,19,0xff625e,3)
  }
 })
}
function latch16(){
 const m=pass16;
 if(!canSneak16()||stats.crank13||underMode||wingAt(player)!==1||time-m.release<1.1)return;
 m.release=time;sfx('floor8');spark(m.latch,14,m.gold,4)
}
function initPassage16(){
 const m=pass16,gate=m.gate=locks13.find(l=>l.i===1);
 if(!story13)return;
 if(stats.crank13||gate){
   m.needle=V();micaModel16();
   m.friend=spare8(m.post,'Talk to Mica',micaTalk16,0,3.65,'quiet16friend');m.friend.m=-1;
 }
 if(stats.crank13||!gate)return;
 // Keep a half-finished visit to the old gallery or observatory meaningful.
 if(!has16('mica16')&&!has16('moonlight16')){
  if(stats.skyPrint14)give16('moonlight16');else if(stats.boxRead14)give16('mica16')
 }
 let g=new T.Group();
 const brass=0xc9813b,tin=0x31406b,sun=flat(0xffdc58),lit=flat(0x9bffff),amber=flat(m.gold);
 // June's little reflector is part of the existing compass rose.
 for(let [r,y,d,c] of [[2.12,.092,.124,tin],[2.05,.183,.083,brass],[1.87,.246,.056,lit],[1.74,.28,.059,0x336faf],[1.454,.32,.07,sun]])
     cyl(g,0,y,0,r,d,c,32);
 for(let j=0;j<12;j++){
  let a=j*tau/12;
  roundBox(g,1.787*sin(a),.275,1.787*cos(a),.118,.107,.407,brass,.044).rotation.y=a
 }
 for(let s of [-1,1]){
  let o=ball(g,.583*s,.366,-.151,.857,tin);
  o.scale.set(.493,.065,.976);o.rotation.y=-s*.58;
  ball(g,.656*s,.433,-.38,.184,lit)
 }
 rod12(g,[0,.391,-.81],[0,.391,.98],.089,tin);
 m.lens=batch(g);scene.add(m.lens);m.lens.position.set(-121,0,7);m.lens.visible=false;
 let mat=new T.MeshBasicMaterial({transparent:true,opacity:.185,color:0xffe584,depthWrite:false,blending:T.AdditiveBlending});
 m.beam=mesh(scene,new T.CylinderGeometry(.752,1.42,29.1,24,1,true),mat,-121,14.87,7);m.beam.visible=false;
 // Mechanical lever on the reverse face of the very same door.
 const rig=group(gate.obj,0,0,-.496);rig.rotation.y=pi;
 g=new T.Group();
 roundBox(g,0,2.32,0,5.32,4.22,.26,tin,.12);
 roundBox(g,0,2.32,.15,5.14,4.06,.139,brass,.061);
 roundBox(g,0,2.32,.232,4.69,3.629,.103,ink,.041);
 for(let s of [-1,1]){
  for(let h of [.59,3.98])ball(g,2.314*s,h,.257,.112,0xffe591);
  roundBox(g,1.833*s,2.94,.381,.269,1.76,.37,brass,.076);
 }
 for(let j=0;j<9;j++)ball(g,1.552*sin(j*.393),1.86+1.552*cos(j*.393),.367,.066,amber);
 cyl(g,0,1.86,.474,.683,.361,brass).rotation.x=pi/2;
 // A physical bolt into the jamb.
 cube(g,7.472,2.939,.406,1.269,1.089,.341,tin);
 m.bar=group(rig);
 roundBox(m.bar,5.18,2.937,.651,6.896,.322,.342,0xffcb63,.1);
 rig.add(batch(g));
 m.handle=group(rig,0,1.861,.715);
 let handle=new T.Group();
 cyl(handle,0,0,0,.473,.38,tin,16).rotation.x=pi/2;
 roundBox(handle,0,.968,0,.381,1.992,.395,brass,.128);
 roundBox(handle,0,1.918,.221,1.665,.703,.592,hot,.211);
 for(let s of [-1,1])ball(handle,.733*s,1.918,.219,.343,flat(0xff965d));
 m.handle.add(batch(handle));
 m.reverse=spare8(m.latch,'Pull the bolt',latch16,0,3.93,'quiet16bolt');
 m.front=gate.spot;m.front.name='Talk to Mica';m.front.range=4.61;
 m.front.act=()=>{if(!ride&&!active&&stats.escape13)micaTalk16()};
 m.pivot=spare8(m.sun,'Inspect the glass',sunGlass16,0,4.22,'quiet16mica');
 // A tiny brass roost by the gallery baseboard.
 g=new T.Group();
 roundBox(g,0,1.42,0,2.028,2.57,.374,ink,.174);
 ring(g,0,1.803,.116,.854,.093,brass);
 starStamp(g,0,1.812,.23,.598,flat(m.gold));
 roundBox(g,0,.522,.417,2.608,.367,1.114,brass,.102);
 m.roost=batch(g);gate.obj.add(m.roost);m.roost.position.set(0,0,.681);
 // Two faint taps when approaching. A visual ripple carries the same clue.
 m.tap=ring(gate.obj,0,2.01,1.375,1,.023,flat(0xffdd86));
 m.tap.material.transparent=true;m.tap.material.depthWrite=false;m.tap.visible=false;m.lastTap=-10;
}
// The route is sewn in the same places every visit. Gold eyes recur at
// each corner, from the seam of the compass rug to the hidden doorway.
function lightRoad16(){
 const m=pass16;
 const glow=flat(0xffdb70),aqua=flat(0x7afeff);
 function path(mode,list){
   for(let i=1;i<list.length;i++){
    let g=new T.Group(),[x,z]=list[i-1],[u,v]=list[i],dx=u-x,dz=v-z;
    const steps=Math.ceil(hypot(dx,dz)/1.16),a=atan2(dx,dz);
    for(let j=0;j<steps;j++){
     let t=(j+.5)/steps,q=group(g,x+dx*t,mode?.072:.106,z+dz*t);
     q.rotation.y=a;
     let w=.28*sin(j*.877);
     cube(q,w,0,0,.087,.057,.674,glow).rotation.y=.15*cos(j*.877);
     if(j%4===0)ball(q,w+.207,.037,.201,.079,aqua)
    }
    for(let s of [-1,1])for(let k=0;k<2;k++){
      let petal=ball(g,u+(k?.135:.234)*s,.135,v+(k?.159:-.18),1,k?glow:aqua);
      petal.scale.set(k?.114:.162,.062,k?.193:.268);petal.rotation.y=-s*(k?-.91:.75)
    }
    let obj=batch(g);obj.visible=false;scene.add(obj);m.thread.push({obj,mode,x:(x+u)/2,z:(z+v)/2})
   }
 }
 path(0,[[-120,43],[-120,49],[-109,49.5],[-99,50.8],[-91,50.4],[-91,48.34]]);
 path(3,[[1593,609],[1593,613],[1606,613],[1619,613],[1632,613],[1645,613],[1645,626],[1658,626],[1671,626],[1671,613],[1671,609]]);
}
function plugWall16(){
 const m=pass16;
 const exit=underSpots.find(s=>s.key==='out7');if(!exit)return;
 m.exit=exit;
 if(stats.felt16)return;
 let g=new T.Group();
 const cherry=0xab2135,red=0xf54651,gold=flat(0xffcf6b);
 // An uneven patch sewn onto the baseboard. Pulling the loose stitches
 // exposes the same hole you can still use after finishing the quest.
 roundBox(g,0,-.28,0,3.973,2.47,.264,cherry,.126);
 let arch=ball(g,0,.265,-.035,1,cherry);arch.scale.set(1.991,1.63,.179);
 for(let i=-5;i<=5;i++){
   let x=i*.329,h=3.317-.127*Math.abs(i)-.021*i*i;
   roundBox(g,x,h/2-1.507,.153,.37,h,.218,i%3?0xdf3447:red,.098)
 }
 for(let i=-5;i<=5;i++){
   let a=.287*i;
   let seam=cube(g,1.631*sin(a),.301+1.116*cos(a),.311,.28,.078,.069,gold);seam.rotation.z=-a
 }
 for(let s of [-1,1])for(let i=0;i<4;i++)cube(g,1.609*s,-1.271+.406*i,.311,.081,.232,.069,gold);
 let c=group(g,0,.055,.228);c.rotation.z=-.216;
 cyl(c,0,0,.093,.761,.206,0x643157,22).rotation.x=pi/2;
 ring(c,0,0,.208,.661,.067,0xba69c0);
 for(let sign of [-1,1])rod12(c,[-.25,-.25*sign,.23],[.25,.25*sign,.23],.069,gold);
 m.curtain=batch(g);scene.add(m.curtain);
 m.curtain.position.set(1671,1.54,607.87);m.curtain.visible=false;
 m.climbName=exit.name;m.climb=exit.act;
 exit.name='Touch the felt';
 exit.act=()=>{if(!ride&&!active&&time>=enterAt8+.3)chew16()}
}
function tickPassage16(dt){
 const m=pass16;if(!m.moth)return;
 const here=!underMode&&player.y>=-.9&&player.z<86,wall=underMode===3;
 const past=m.charge>-10?time-m.charge:1e4;
 const inMusic=here&&wingAt(player)===1;
 const hasLight=has16('moonlight16'),on=hasLight||!!stats.crank13,withMe=hasLight||has16('mica16');
 if(m.gate){
  const inside=inMusic&&player.z>33;
  if(!withMe&&!stats.crank13&&here&&player.z>46&&player.distanceToSquared(m.door)<380&&stats.escape13){
   if(time-m.lastTap>6){m.lastTap=time;m.count=0}
   const age=time-m.lastTap,beat=age<.49?0:1,pulse=age-beat*.49;
   m.tap.visible=pulse<.486;
   if(m.tap.visible){m.tap.scale.setScalar(.8+4*pulse);m.tap.material.opacity=1-2*pulse}
   if(m.count===beat){sfx('click8');m.count++}
  }else m.tap.visible=false;
  m.front.m=!stats.crank13&&here&&player.z>46?0:-1;
  m.front.name=withMe?'Ask Mica':'Talk to Mica';
  m.reverse.m=inside&&!stats.crank13?0:-1;
  m.pivot.m=!stats.crank13&&!on&&here&&wingAt(player)===0?0:-1;
  m.pivot.name=withMe?'Focus the sun':'Inspect the glass';
  m.lens.visible=!!(here&&wingInfo[0].shown&&!stats.crank13);
  m.beam.visible=!!(m.lens.visible&&((withMe&&!hasLight)||past<1.83));
  if(m.beam.visible){
   let k=past<1.83?sin(pi*past/1.83):0;
   m.beam.material.opacity=.097+.028*sin(time*3.3)+.29*k;
   m.beam.scale.x=m.beam.scale.z=1+k
  }
  if(!stats.crank13&&m.release>0){
   let t=clamp((time-m.release)/.697,0,1),ease=t*t*(3-2*t);
   m.handle.rotation.z=-1.845*ease;m.bar.position.x=-2.39*ease;
   if(t===1){
    take16('moonlight16');take16('mica16');
    setStat('crank13',1,true);save();point(610,false);
    sfx('win');wave(m.latch,m.gold,5);
    m.reverse.m=-1;m.front.m=-1;m.pivot.m=-1;
    for(let t of m.thread)t.obj.removeFromParent();m.thread.length=0;
    m.lens.removeFromParent();m.beam.removeFromParent();m.gate=null;
    toast('The bolt slides free','“Fenn’s still on the record rug. Tempo’s gone quiet.”',5,4)
   }
  }
 }
 m.friend.m=stats.crank13&&inMusic?0:-1;
 if(wall&&!m.exit&&!stats.crank13)plugWall16();
 if(m.curtain){
   let t=clamp((time-m.nibble)/1.14,0,1);
   m.curtain.visible=wall&&(!stats.felt16||t<1);
   if(stats.felt16){
    m.curtain.scale.x=max(.001,1-t*t);m.curtain.position.x=1671+1.91*t*t;
    if(t===1){
     m.curtain.removeFromParent();m.curtain=null;
     m.exit.act=m.climb;m.exit.name=m.climbName;
     if(wall){spark(m.felt,22,0xffda74,4);sfx('chirp:whistle');toast('A way through','“A little dusty. Best meal in years!”',4,2.63)}
    }
   }else m.exit.name=hasLight?'Let Mica eat':'Touch the felt'
 }
 if(hasLight&&!stats.crank13&&!m.thread.length)lightRoad16();
 for(let t of m.thread)t.obj.visible=hasLight&&t.mode===underMode&&(wall||here)&&(player.x-t.x)**2+(player.z-t.z)**2<455;
 let o=m.moth;
 o.visible=!!(stats.crank13?inMusic:stats.escape13&&(withMe?(wall||here&&player.x< -37):here&&player.z>=45&&player.distanceToSquared(m.door)<3136));
 if(!o.visible){o.userData.shown=false;return}
 const pos=m.needle,t=time-m.nibble;
 let flying=withMe&& !stats.crank13,guide=false;
 if(stats.crank13)pos.copy(m.post).addScaledVector(up,.47);
 else if(!withMe)pos.set(-68,1.752,47.962);
 else if(past<1.83&&m.beam?.visible){pos.set(m.sun.x+1.32*cos(past*5),1.638+4.31*sin(pi*past/1.83),m.sun.z+1.22*sin(past*5))}
 else if(wall&&t<1.192){pos.set(1670.09+2.02*t,1.652+.79*sin(t*23),608.97)}
 else if(wall&&hasLight&&player.distanceToSquared(m.felt)<71){pos.set(1672.831,2.16,609.646);guide=true}
 else if(here&&hasLight&&player.distanceToSquared(m.mouth)<174){pos.set(-92.94,1.48,49.34);guide=true}
 else if(inMusic&&hasLight&&player.distanceToSquared(m.latch)<233){pos.set(-65.17,2.366,43.77);guide=true}
 else pos.copy(player).add(V(-1.369*cos(yaw)+.758*sin(yaw),1.896,-1.369*sin(yaw)-.758*cos(yaw)));
 if(!o.userData.shown||o.position.distanceToSquared(pos)>441)o.position.copy(pos);
 else o.position.lerp(pos,1-Math.exp(-dt*(t<1.2?26:10)));
 o.userData.shown=true;o.rotation.y=atan2(player.x-o.position.x,player.z-o.position.z);
 o.scale.setScalar(flying&&!guide?.66:1);
 m.bob.position.y=.114*sin(time*3.17);m.bob.rotation.z=.076*sin(time*2.43);
 m.eyes.scale.y=sin(time*2.86)>.974?.047:1;
 m.flaps.forEach((f,i)=>{f.rotation.y=(i?1:-1)*(.37+sin(time*(flying?18.85:5.76))*(flying?.561:.251))});
 m.glow.visible=on;m.glow.material.opacity=.6+.105*sin(time*3.3);
 const color=on?0xffef83:0x574b92;
 if(color!==m.lamp){m.cell.material.color.setHex(color);m.lamp=color}
}

// Dad's clockwork cricket belongs at the story tree. Fenn last saw him
// playing with June's paper plane in the Music Room.
items16({
 stick16:['Drumstick','A red felt mallet. The narrow end fits under the lip of a piano key.','tool'],
 tempo16:['Tempo','The little clockwork cricket knows his way in through the Library book drop.','cricket'],
 lastPage16:['The last page','A paper airplane made from the end of Bunny’s favorite story. The moon knows the way home.','book']
});
const echo14={
 fenn:V(-70,1.09,22),pin:V(-56.75,.63,4.82),
 mallet:V(-79.6,.57,-20.3),drum:V(-51,4,20),
 drop:V(54,.95,48.1),quill:V(50.5,1.28,26),
 ear:V(113,.95,48.1),plane:V(73.15,22.96,-10.66),releasedAt:-100,throughAt:-100
};
function musicHint14(){
 const e=echo14,q=has16('tempo16'),free=stats.freeBug16,stick=has16('stick16');
 if(q)return {title:'A lift for Tempo',text:'“I used to sneak books out the same way people put them back.”',p:e.drop,hint:'Carry Tempo to the little brass book slot on the Library door, across the gallery.'};
 if(free)return {title:'A tick and a hop',text:'Something just sprang out from under a blue piano key. It’s waving at you.',p:e.pin,hint:'Speak to the little green cricket at the front of the piano.'};
 if(!stats.crank13)return galleryHint14();
 if(stick)return {title:'A little leverage',text:'The drumstick has a flat end. A tiny voice by the piano keeps asking for a lift.',p:e.pin,hint:'Try the drumstick under the blue key by the green cricket.'};
 if(stats.askBug16)return {title:'A thread of hope',text:'A blue thread leads from the jammed key to a spring drum. The flat end of a drumstick might fit under the key, too.',p:e.drum,hint:'Bounce on the teal drum by the door or borrow the drumstick behind the purple drum by the stereo.'};
 if(stats.askFenn16)return {title:'The missing beat',text:'Fenn can hear his friend ticking at one end of the piano. A thread trails across the floor.',p:e.pin,hint:'Look for the little green cricket at the blue key on the right.'};
 return {title:'The silent soloist',text:'The violinist has stopped mid-song. A paw print stains the edge of the big record.',p:e.fenn,hint:'Talk to Fenn, the fox on the record rug in the Music Room.'}
}
function libraryHint14(){
 const e=echo14;
 if(has16('lastPage16'))return {title:'A voice in a can',text:'A tin can hangs from the Nursery door. Someone on the other end has been waiting for this story.',p:e.ear,hint:'Take the paper plane into the gallery and read it into the tin can on the Nursery door.'};
 if(!stats.askQuill16)return {title:'The unfinished story',text:'A small librarian in round spectacles keeps calling for a missing page.',p:e.quill,hint:'Talk to Quill on the red book just inside the Library.'};
 return {title:'Paper wings',text:'The last page flew up into the Hollow. Someone carved a little door in the tree below.',p:e.plane,hint:'Climb the steps made of books or use the door in the trunk. Look on the right side of the deck, beyond the open book.'}
}
function talkFox16(){
 if(!stats.crank13)return talk16('Fenn','Wait! Mica’s at the door. Please pull the bolt on this side first.',{face:'fox'});
 const e=echo14;stats.askFenn16=1;save();
 if(has16('tempo16')||stats.keyGlow12>=4)return talk16('Fenn','Listen! There’s my beat again. I’ll play softly so Bunny can sleep.',{face:'fox'});
 if(stats.freeBug16)return talk16('Fenn','There you are, Tempo! He’s waving at you from the keyboard.',{face:'fox'});
 talk16('Fenn','Mica got you in? Tell her I found Tempo! His scarf’s pinched under that blue piano key.',{face:'fox',action:'How can I help?',go:()=>{
  stats.askBug16=1;save();
  talk16('Fenn','I tied a thread from the key to a drum, but I can’t jump that high. Or we could pry it up. I left my stick behind the purple drum.',{face:'fox'})
 }})
}
function liftKey16(byDrum){
 if(stats.freeBug16||stats.keyGlow12>=4||has16('tempo16'))return;
 const e=echo14;
 if(has16('stick16'))take16('stick16');
 stats.freeBug16=1;stats.askBug16=1;e.releasedAt=time;
 point(225,false);save();spark(e.pin,30,0x71ffe0,6);wave(e.pin,0x71ffe0,4);sfx('chirp:whistle');
 toast('A tiny tick','A cricket tumbles out at the piano.',4,2.6);
 if(byDrum){yaw=atan2(e.pin.x-player.x,player.z-e.pin.z);lookTime=2.1}
}
function askBug16(){
 if(has16('tempo16')||stats.keyGlow12>=4)return;
 stats.askBug16=1;save();
 if(!stats.freeBug16){
  if(has16('stick16'))return talk16('Tempo','My scarf’s stuck! Slip the thin end under this key. Easy now. That’s my good leg.',{face:'cricket',item:'stick16',action:'Pry up the key',go:()=>liftKey16(false)});
  return talk16('Tempo','Please don’t play this note! My scarf is caught. Fenn tied the key to that teal drum. If you bounce on it, the thread should pull me free.',{face:'cricket'})
 }
 talk16('Tempo','Bunny heard a knock under her bed and slid the bolt. Quill knows a story that always helps. Give me a lift to the Library? I fit through the book slot.',{face:'cricket',action:'Offer a shoulder',go:()=>{
  if(stats.keyGlow12>=4||has16('tempo16'))return;
  give16('tempo16');save();spark(player,18,0x79ffbb,4);sfx('button');toast('Tempo hopped aboard','“The Library is across the gallery!”',4,3)
 }})
}
function borrowStick16(){
 if(has16('stick16')||stats.keyGlow12>=4||stats.freeBug16)return;
 talk16('Fenn’s drumstick','One end is covered in red felt. The other is worn flat, as if someone used it to wedge something open.',{face:'tool',action:'Borrow the drumstick',go:()=>{
  give16('stick16');save();sfx('click8');spark(echo14.mallet,13,0xffca08,3.5);
  toast('Drumstick','A few blue threads cling to the handle.',3,2.9)
 }})
}
function talkOwl16(){
 stats.askQuill16=1;save();
 const read=stats.owlBooks12>=3,has=has16('lastPage16');
 if(has||read)return talk16('Quill',has?'There’s the ending! June always read it down the tin-can phone outside the Nursery. Will you take her place?':'Hush. Bunny used to be afraid of the dark. Now she’s worried about whoever is knocking from below.',{face:'owl'});
 talk16('Quill','Bunny won’t come out till she knows how her story ends. June folded the last page into a plane. It landed up in the Hollow.',{face:'owl',action:'How do I get there?',go:()=>{
   talk16('Quill','I take the book steps. Tempo swears there’s a quicker way through the trunk. Once you have it, read it down the tin can at the Nursery door.',{face:'owl'})
 }})
}
function findPage16(){
 if(has16('lastPage16')||stats.owlBooks12>=3)return;
 talk16('June’s paper plane','A little rabbit is drawn on the wing. Inside, in Dad’s handwriting, are the last lines of a bedtime story.',{face:'note',action:'Unfold the page',go:()=>{
  give16('lastPage16');save();sfx('star');spark(echo14.plane,17,0xffc945,4);
  talk16('A note from June','“If Bunny gets scared, read this into our tin-can phone. She’ll hear it through the Nursery door.”',{face:'note',item:'lastPage16'})
 }})
}
function bindBookLocks16(){
 const e=echo14;
 function bolt(i,label,act){
  const slot=locks13.find(s=>s.i===i);if(!slot)return;
  const s=slot.spot;s.name=label;s.range=4.6;s.key='quiet16bolt'+i;
  s.act=()=>{if(ride||railRide||active||paused||wingOpen13(i))return;sfx('click8');act()};
  const prop=new T.Group(),gold=0xffbb32,ink=0x102342;
  if(i===2){
   roundBox(prop,0,1.47,0,4.05,1.76,.39,gold,.16);
   roundBox(prop,0,1.49,.2,3.53,1.18,.23,ink,.1);
   for(let k of [-1,1]){
    const leaf=roundBox(prop,k*.365,1.48,.346,.69,.77,.072,0xffedce,.057);leaf.rotation.z=k*.18;
    for(let j=0;j<3;j++)cube(prop,k*.365,1.28+j*.17,.398,.38,.054,.064,0x94513f).rotation.z=k*.18
   }
   roundBox(prop,0,.512,.21,3.8,.42,.43,0x783c1e,.094);
   // Old scuffs in the cricket's green enamel, preserved on the sill.
   for(let j=0;j<3;j++){
    const scuff=ball(prop,1.11+j*.139,.678-j*.059,.426,.048,0x9ed249);
    scuff.scale.y=1.86;scuff.rotation.z=-.48
   }
   const note=group(prop,-1.5,1.02,.428);
   note.rotation.z=.18;
   cube(note,0,0,0,.94,1.03,.05,0xffefae);
   for(let j=0;j<4;j++)cube(note,-.036,.191-.14*j,.029,j===3?.31:.641,.041,.018,0x71424a);
   ball(note,0,.404,.068,.091,0xe45643)
  }else{
   const coral=0xfc7799;
   const rope=new T.CatmullRomCurve3([V(-.08,.04,-.06),V(-1.39,.25,.55),V(-1.46,1.04,.26),V(-1.15,2.64,.18),V(0,2.82,.27),V(0,1.67,.36)]);
   mesh(prop,new T.TubeGeometry(rope,28,.041,6,false),0xffcf67);
   roundBox(prop,0,1.58,0,2.47,2.55,.39,coral,.19);
   cyl(prop,0,1.55,.77,.87,1.28,0x88c8d8,24,.626).rotation.x=pi/2;
   for(let j=0;j<5;j++)ring(prop,0,1.55,.535+j*.204,.71+j*.04,.057,0xd4f9fa);
   cyl(prop,0,1.55,1.425,.813,.044,0x2c4162,24).rotation.x=pi/2;
   for(let j of [-1,1]){let ear=ball(prop,j*.177,1.81,1.48,.116,0xffdfdf);ear.scale.y=2.84;ear.rotation.z=-j*.25}
   ball(prop,0,1.42,1.486,.344,0xffedf0);for(let j of [-1,1])ball(prop,j*.114,1.464,1.804,.035,ink)
  }
  let obj=batch(prop);obj.position.set(0,0,.66);slot.obj.add(obj)
 }
 bolt(2,'Try the book slot',()=>{
  if(!stats.crank13||!has16('tempo16'))return talk16('Library book drop','A note from Quill reads “Please stop borrowing books this way, Tempo. You’re leaving green paint on the sill.”',{face:'note'});
  talk16('Tempo','I’ll slip through and lift the latch. Listen for two clicks.',{face:'cricket',item:'tempo16',action:'Let Tempo through',go:()=>{
   if(!has16('tempo16'))return;
   take16('tempo16');e.throughAt=time;e.throughFrom=e.bug.getWorldPosition(V());
   sfx('click8');setStat('keyGlow12',4,true);point(300,false);save();
   toast('Click, click','A voice calls from the red book.',4,3)
  }})
 });
 bolt(3,'Listen at the tin can',()=>{
  if(!has16('lastPage16'))return talk16('Bunny','Is that June? I can hear knocking under the floor. Please tell me how the little rabbit got home. Quill was looking for the last page.',{face:'bunny'});
  talk16('Bunny','Is that my story? I can hear you if you hold the can close.',{face:'bunny',item:'lastPage16',action:'Read the last page',go:()=>{
   talk16('The last page','“The little rabbit thumped twice. Someone thumped back. And there, in the moonlight, was her father, holding the door.”',{face:'book',action:'Thump twice',go:()=>{
    if(!has16('lastPage16'))return;
    take16('lastPage16');setStat('owlBooks12',3,true);point(420,false);save();sfx('floor8');
    toast('Bunny unbolts the door','“Will you stay for one more hop?”',5,3.8)
   }})
  }})
 })
}
function paintCover14(c,letter){
 let i='OWL'.indexOf(letter);
 c.save();c.translate(96,120);
 c.fillStyle='#25284a';c.strokeStyle='#ffdf94';c.lineWidth=4;c.beginPath();c.arc(0,0,78,0,tau);c.fill();c.stroke();
 const disc=(x,y,w,h,color,a=0)=>{c.fillStyle=color;c.beginPath();c.ellipse(x,y,w,h,a,0,tau);c.fill()};
 const ivory='#ffeda0',ink='#192546';
 if(i===0){
  c.fillStyle='#d8804f';c.fill(new Path2D('M-49 -46L0 -26L49 -46V9Q43 50 0 53Q-43 50 -49 9Z'));
  for(let s of [-1,1]){disc(s*22,0,21,24,ivory);disc(s*19,0,11,14,ink);disc(s*19+4,-6,4,4,'#fff')}
  c.fillStyle='#ffb647';c.fill(new Path2D('M-10 20H10L0 34Z'))
 }else if(i===1){
  c.fillStyle='#fe8547';c.fill(new Path2D('M-55 -49L-18 -25H18L55 -49L44 21L0 53L-44 21Z'));
  c.fillStyle=ivory;c.fill(new Path2D('M-44 8Q-10 10 0 42Q10 10 44 8L44 21L0 53L-44 21Z'));
  for(let s of [-1,1])disc(s*21,3,5,9,ink,s*.46);
  disc(0,37,11,8,ink);
 }else{
  for(let s of [-1,1]){disc(s*22,-22,16,41,ivory,s*.218);disc(s*22,-27,8,27,'#e99081',s*.218)}
  disc(0,19,45,36,ivory);for(let s of [-1,1])disc(s*19,16,5,8,ink);disc(0,30,7,5,'#cc574b')
 }
 c.restore()
}
function initEcho14(){
 const e=echo14;
 for(const [id,name,desc] of [
  ['bedtimeRun12','One last hop','A rabbit, a sea of colors and a crescent moon. Remember the bedtime ritual.'],
  ['keyGlow12','The missing beat','Help the violinist find his ticking friend. The Library has a tiny entrance.'],
  ['owlBooks12','The last page','Find out what frightened Bunny. Bring back the end of her story.']
 ]){
  const m=missions.find(m=>m[2]===id);if(m){m[0]=name;m[1]=desc}
 }
 if(stats.keyGlow12>=4){stats.freeBug16=1;take16('stick16');take16('tempo16')}
 else if(stats.keyGlow12>0||stats.roll14){stats.askFenn16=1;if(!stats.freeBug16&&!has16('tempo16'))give16('stick16')}
 if(stats.owlBooks12||stats.pages14)stats.askQuill16=1;
 if(stats.owlBooks12>=3)take16('lastPage16');
 const room=wingInfo[1].anim,shelf=wingInfo[2].anim;
 const ink=0x132039,cream=0xffedc1,red=0xdc4025,gold=0xf9b439,teal=0x139687,rose=0xff706c,wood=0xad4c2b;
 function oval(g,x,y,z,w,h,d,c){let b=ball(g,x,y,z,1,c);b.scale.set(w,h,d);return b}
 function rod(g,a,b,r,c){
   let v=V(...a),u=V(...b).sub(v),bar=cyl(g,...v.addScaledVector(u,.5).toArray(),r,u.length(),c,8);
   bar.quaternion.setFromUnitVectors(V(0,1,0),u.normalize());return bar
 }
 function prop(g,x,y,z,fn){
  const root=new T.Group();fn(root);
  let o=batch(root);o.position.set(x,y,z);g.add(o);return o
 }
 function shade(g,x,y,z,s){
  const o=mesh(g,flatGeo,shadowMat,x,y,z);o.rotation.x=-pi/2;o.scale.set(s,s,1);return o
 }
 function lens(g,x,y,z,r){
  oval(g,x,y,z,r,r*1.17,.07,ink);
  ball(g,x-r*.27,y+r*.38,z+.068,r*.32,0xffffff)
 }
 const sides=[-1,1],fox=0xe15c2b;
 // Fenn's paws and violin stay still while the bow slides back to life.
 e.fox=group(room,e.fenn.x,.12,e.fenn.z);shade(e.fox,0,.008,0,5.4);
 prop(e.fox,0,0,0,p=>{
   oval(p,-.94,.52,-.39,.51,.87,.4,fox).rotation.z=.82;
   oval(p,-1.48,.9,-.39,.45,.49,.355,cream).rotation.z=.82;
   oval(p,0,.94,0,.68,.86,.61,fox);
   oval(p,0,.87,.38,.48,.694,.264,cream);
   cyl(p,0,1.48,0,.714,.246,teal,24,.642);
   for(let s of sides){
    oval(p,.48*s,.25,.47,.346,.247,.47,ink);
    oval(p,.39*s,.48,.13,.363,.36,.368,fox);
    oval(p,.59*s,1.12,.196,.275,.446,.29,fox).rotation.z=.51*s;
    oval(p,.766*s,1.114,.455,.212,.207,.26,ink)
   }
   let fiddle=group(p,.033,1.252,.792);fiddle.rotation.z=-1.333;
   for(let y of [-.22,.136]){
    oval(fiddle,0,y,0,.273,.308,.119,wood);
    oval(fiddle,0,y,.058,.25,.297,.093,0xff9b40)
   }
   roundBox(fiddle,0,.53,.094,.135,1.13,.083,ink,.05);
   for(let j=0;j<3;j++)cube(fiddle,(j-1)*.038,.288,.16,.011,1.23,.024,cream);
   for(let s of sides)ball(fiddle,s*.108,.94,0,.061,gold);
   ball(fiddle,0,1.116,.081,.109,wood)
 });
 e.snout=prop(e.fox,0,2.219,0,p=>{
  oval(p,0,0,0,1.023,.805,.795,fox);
  for(let s of sides){
   let ear=group(p,s*.711,.761,-.08);ear.rotation.z=-.417*s;
   cyl(ear,0,0,0,.054,.969,fox,6,.452);
   cyl(ear,0,.01,.151,.039,.621,rose,6,.3);
   ball(ear,0,.483,0,.069,ink);
   oval(p,s*.416,-.245,.466,.59,.41,.32,cream).rotation.z=s*.22;
   lens(p,s*.435,.017,.735,.117);
   oval(p,s*.661,-.206,.764,.121,.049,.025,rose)
  }
  oval(p,0,-.218,.708,.41,.32,.269,cream);
  oval(p,0,-.192,.96,.194,.136,.129,ink);
  for(let j=0;j<3;j++)oval(p,.08*j,.69,-.21+j*.135,.239,.374,.128,fox).rotation.z=-.47;
  ball(p,-.833,.448,.351,.167,0xffbf27)
 });
 e.bow=prop(e.fox,-.35,1.26,1.12,p=>{
  rod(p,[-.21,-.62,0],[.21,.86,0],.038,wood);
  rod(p,[-.14,-.61,0],[.256,.79,0],.013,cream);
  ball(p,-.21,-.62,0,.075,gold);ball(p,.21,.86,0,.052,gold);
  oval(p,-.16,-.46,0,.143,.205,.141,ink)
 });
 spare8(e.fenn,'Talk to Fenn',talkFox16,0,4.48,'quiet16Fenn');
 prop(room,-69,.043,32.8,p=>{
   for(let j=0;j<4;j++){
    let paw=group(p,j%2?-.48:.15,0,-1.72*j);paw.rotation.y=j%2?.29:-.19;
    oval(paw,0,0,0,.326,.014,.262,0xe89656);
    for(let k=-1;k<=1;k++)oval(paw,k*.247,0,k?-.309:-.43,.104,.014,.136,0xe89656)
   }
 });
 // The trapped metronome and the strip of brass that catches his scarf.
 const lime=0x96ce48;
 e.bug=group(room,e.pin.x,.33,e.pin.z);
 prop(e.bug,0,.57,.014,p=>{
  oval(p,0,-.145,-.389,.334,.331,.567,teal);
  oval(p,0,0,-.433,.321,.26,.489,lime);
  oval(p,0,.117,.073,.531,.43,.43,lime);
  oval(p,0,.026,.306,.424,.276,.23,0xffeaac);
  cyl(p,0,-.225,0,.353,.133,rose,16);
  for(let s of sides){
   oval(p,s*.384,-.292,-.273,.12,.36,.13,teal).rotation.x=.72;
   oval(p,s*.368,-.479,-.181,.143,.066,.27,ink);
   oval(p,s*.21,-.479,.264,.103,.079,.16,teal);
   oval(p,s*.235,.238,.376,.19,.227,.134,cream);
   lens(p,s*.226,.249,.488,.093);
   rod(p,[s*.23,.41,.031],[s*.452,.876,-.15],.034,ink);
   ball(p,s*.452,.876,-.15,.094,flat(0xffde52));
   ring(p,s*.122,.415,-.621,.133,.036,gold)
  }
  cyl(p,0,.32,-.62,.072,.256,gold,10);
  oval(p,0,-.027,.526,.079,.033,.021,ink)
 });
 e.flap=prop(room,e.pin.x,.35,1.58,p=>{
  roundBox(p,0,.037,1.34,1.493,.146,2.746,0x1c87d4,.071);
  cube(p,0,.094,2.668,1.568,.168,.173,gold);
  ring(p,.564,.23,2.701,.165,.037,gold)
 });
 e.scarf=prop(room,e.pin.x,.318,e.pin.z,p=>{cube(p,0,0,-.57,.243,.085,1.4,rose)});
 e.thread=prop(room,e.pin.x,.562,4.26,p=>{
  // Sewn cord, a physical lead to the spring drum.
  let path=new T.CatmullRomCurve3([V(.56,0,0),V(.955,-.432,1.6),V(3,-.43,4.3),V(4.5,-.415,7.125),V(5.69,1.02,10.562),V(5.783,3.45,10.54)]);
  mesh(p,new T.TubeGeometry(path,32,.071,6,false),flat(0x6dfaf9));
  for(let i of [.085,.914])ball(p,...path.getPoint(i).toArray(),.164,0x119aa9);
  for(let u of sides)oval(p,5.78+u*.361,3.45,10.54,.414,.215,.133,0x64f3ee).rotation.z=.36*u
 });
 e.stuck=spare8(e.pin.clone(),'Listen for ticking',askBug16,0,3.77,'quiet16Tempo');
 e.beater=prop(room,e.mallet.x,0,e.mallet.z,p=>{
  rod(p,[-1.866,.158,.35],[1.708,.33,-.26],.122,cream);
  for(let j=0;j<4;j++)ball(p,1.24-j*.166,.31,-.19+j*.031,.155,j%2?red:gold);
  oval(p,1.71,.42,-.275,.486,.454,.446,red);
  ring(p,1.699,.42,-.275,.46,.056,gold).rotation.y=pi*.5;
  shade(p,0,.046,0,4)
 });
 e.handle=spare8(e.mallet,'Inspect the drumstick',borrowStick16,0,3.69,'quiet16Stick');
 // Quill reads from the book nearest the path. A real hollow in the tree
 // and a staircase of stacked books lead to the same hiding place.
 e.owl=group(shelf,e.quill.x,.426,e.quill.z);shade(e.owl,0,.022,0,4.2);
 prop(e.owl,0,0,0,p=>{
  oval(p,0,.831,0,.89,.87,.714,0x795242);
  oval(p,0,.76,.242,.736,.732,.533,0xf2b960);
  for(let s of sides){
   for(let k=0;k<3;k++)oval(p,s*.42+.133*(k-1),.112,.466,.118,.121,.255,gold);
   oval(p,s*.819,.839,.026,.241,.665,.439,0x6c453d).rotation.z=s*.332;
   for(let j=0;j<3;j++)oval(p,s*.232,.48+j*.216,.72,.075,.117,.022,wood).rotation.z=.53*s
  }
  cyl(p,0,1.298,0,.854,.169,teal,24);
  starStamp(p,0,1.29,.839,.193,gold)
 });
 e.specs=prop(e.owl,0,1.909,0,p=>{
  oval(p,0,0,0,1.094,.85,.788,0x80503a);
  for(let s of sides){
   let tuft=group(p,s*.705,.54,0);tuft.rotation.z=-.6*s;
   cyl(tuft,0,0,0,.027,.846,0x80503a,7,.352);
   oval(p,s*.456,-.022,.421,.573,.556,.341,0xf9dfb4);
   lens(p,s*.418,.019,.779,.183);
   ring(p,s*.453,-.031,.829,.406,.048,gold)
  }
  cube(p,0,.072,.837,.175,.063,.056,gold);
  cyl(p,0,-.271,.816,.181,.318,0xf88b2b,6,.009);
  let hat=group(p,.09,.722,.014);hat.rotation.z=-.092;
  cyl(hat,0,.099,0,.402,.411,teal,12,.473);roundBox(hat,0,.286,0,1.33,.121,1.335,0x203357,.062).rotation.y=.72;
  rod(hat,[.154,.39,0],[.907,.203,.096],.027,gold);rod(hat,[.907,.203,.096],[.98,-.16,.093],.027,gold);ball(hat,.98,-.16,.093,.076,gold)
 });
 spare8(e.quill,'Talk to Quill',talkOwl16,0,4.29,'quiet16Quill');
 spare8(V(56,.5,13),'Open the fox book',()=>talk16('The fox and the hollow','“The fox climbed a stairway of books. His friend took the round door in the trunk. Both sat down for tea in the tree.”',{face:'book'}),0,3,'quiet16Fable');
 spare8(V(51,.5,-5),'See the torn edge',()=>talk16('The moon rabbit',stats.owlBooks12>=3?'June drew a little house and a pair of paw prints on the inside cover.':'“She was the only rabbit in the house. So who was thumping back?” A ragged edge and a paper crease are all that remain.',{face:'book'}),0,3,'quiet16Tear');
 e.paper=prop(shelf,e.plane.x,e.plane.y,e.plane.z,p=>{
  const tri=(a,b,c,col)=>{
   const geo=new T.BufferGeometry();
   geo.setAttribute('position',new T.Float32BufferAttribute([...a,...b,...c,...a,...c,...b],3));geo.computeVertexNormals();mesh(p,geo,col)
  };
  for(let s of sides){
   const tip=[0,.039,1.977],back=[.414*s,.222,-.974],corner=[1.727*s,.55,-1.5];
   tri(tip,back,corner,0xfff6cd);tri(tip,[0,-.668,-.99],back,0xe3ad77);
   rod(p,tip,corner,.056,0x26c7bd);
   const bunny=group(p,s*.893,.348,-.71);bunny.rotation.z=s*.233;
   oval(bunny,0,0,0,.173,.025,.14,rose);
   for(let k of sides){
    oval(bunny,.082*k,.007,-.167,.052,.023,.154,rose).rotation.y=-k*.16;
    oval(bunny,.061*k,.022,-.014,.02,.015,.026,ink)
   }
  }
  ball(p,0,.043,1.946,.127,red)
 });
 e.planeShade=shade(shelf,e.plane.x,22.093,e.plane.z,4.9);
 e.find=spare8(e.plane,'Unfold the plane',findPage16,0,4.22,'quiet16Page')
}
function tickEcho14(idx,onFoot){
 const e=echo14,here=wingInfo[1].shown||idx===1,inLibrary=wingInfo[2].shown||idx===2;
 const open=stats.keyGlow12>=4,aboard=has16('tempo16'),timeSince=time-e.throughAt;
 if(here){
   if(!open&&!stats.freeBug16&&stats.crank13&&idx===1&&onFoot&&!active&&drumLock>.565&&hypot(player.x-e.drum.x,player.z-e.drum.z)<5.22&&abs(player.y-4)<.5&&vel.y>22)liftKey16(true);
   const stuck=!open&&!stats.freeBug16&&!aboard;
   e.stuck.p.z=e.pin.z+(stats.freeBug16?1.41:0);e.stuck.m=!stats.crank13||open||aboard?-1:0;e.stuck.name=stuck?has16('stick16')?'Help Tempo':'Listen for ticking':'Talk to Tempo';
   e.beater.visible=stuck&&!has16('stick16');e.handle.m=stats.crank13&&e.beater.visible?0:-1;
   e.flap.rotation.x=-.57*clamp((time-e.releasedAt)*3,0,1)*clamp((e.releasedAt+1-time)*2.27,0,1);
   e.scarf.visible=e.thread.visible=stuck;
   e.snout.rotation.y=clamp(atan2(player.x-e.fenn.x,player.z-e.fenn.z),-.4,.4);e.snout.rotation.z=.097*sin(2.5*time);
   e.bow.position.y=1.26+(stuck?.044:.294)*sin((stuck?1.8:6.48)*time);
   e.fox.rotation.y=atan2(player.x-e.fenn.x,player.z-e.fenn.z)
 }
 if(inLibrary){
   e.owl.rotation.y=atan2(player.x-e.quill.x,player.z-e.quill.z);
   e.specs.rotation.z=.153*sin(time*2.04);
   e.planeShade.visible=e.paper.visible=!has16('lastPage16')&&!(stats.owlBooks12>=3);e.find.m=e.paper.visible?0:-1;
   e.paper.position.y=e.plane.y+.127*sin(time*2.46);e.paper.rotation.set(.084*cos(time*2.76),-1.06,.082*sin(time*3.1))
 }
 const bug=e.bug;
 if(aboard){
   if(bug.parent!==hero)hero.add(bug);
   bug.scale.setScalar(.585);bug.position.set(-.972,1.32+.057*sin(5.1*time),.283);bug.rotation.set(.13,pi+.269*sin(time*2.7),-.173)
 }else if(open&&timeSince<.75){
   if(bug.parent!==scene)scene.add(bug);
   const s=clamp(timeSince/.75,0,1);bug.scale.setScalar(.585-.42*s);bug.position.copy(e.throughFrom).lerp(e.drop,s);bug.position.z-=1.45*s;bug.position.y+=sin(pi*s)*1.215
 }else if(open){
   if(bug.parent!==wingInfo[2].anim)wingInfo[2].anim.add(bug);
   bug.scale.setScalar(.84);bug.position.set(52.79,.119+.309*max(0,sin(time*4.3)),26.62);bug.rotation.set(0,atan2(player.x-52.79,player.z-26.62),.06*cos(4*time))
 }else if(here){
   const d=clamp((time-e.releasedAt)*1.64,0,1);
   bug.position.set(e.pin.x,stats.freeBug16?.123+1.69*sin(pi*d):.187+.052*sin(time*4.1),e.pin.z+(stats.freeBug16?d*1.41:.23));bug.rotation.y=stats.freeBug16?atan2(player.x-e.pin.x,player.z-e.pin.z):.17*sin(3*time)
 }
}

// The basement latch. Every part of the combination belongs to the house.
// Accept a correct deduction without collecting flags for all the clues.
const home16={at:V(16.7,-47,approvedLayout32?75.75:94),rhyme:'Our first house number. The flames I blew. The station that carries my voice back to you.',power:null};
items16({
 fuse16:['Moon cell','Bunny’s night-light had a spare. There’s a crescent-shaped socket in the door under the stairs.','moon'],
 rhyme16:['Dad’s rhyme',home16.rhyme,'note'],
 home16:['A moving label','“June, 27 Finch Lane.” The same address is written on every moving box.','camera'],
 candle16:['Birthday print','June counted six little flames. She took one huge breath.','cake'],
 air16:['After midnight','I heard a little voice on channel 4. Someone in the workshop knows my name.','echo']
});
function rememberPhoto16(i){
 if(stats.keyDelivery12)return;
 if(i===0)give16('home16');
 if(i===1)give16('candle16')
}
function photo16(i){
 const [title,line]=[
 ['Moving day','June wrote her new address on every box. This label was stuck to the frame.'],
 ['One wish','June kept the photo on the fridge. There’s a smudge of pink icing under the frame.'],
 ['One red thread','“Dad tucked a heart into Rags. I tucked his spare transmitter in the remote. He said we could always talk after dark.”']
 ][i];
 rememberPhoto16(i);sayMemory16(title,i===0?'For June • 27 Finch Lane':line,'camera');save();
 const caption=['JUNE  •  27 FINCH LANE','FOR ASTRO  •  SAVE A SLICE','DAD  +  JUNE'][i];
 openStoryPanel13('<div class="photo16"><div class="snap16"><div style="background-image:url('+familyURL+');background-position:'+(i%2*100)+'% '+(i>1?100:0)+'%"></div><b>'+caption+'</b></div><article><h2>'+title+'</h2><p>'+line+'</p><button id="accept16">Keep looking</button></article></div>');
 $('accept16').onclick=closeStoryPanel13
}
function moonCell16(first){
 if(!stats.bedtimeRun12||stats.keyDelivery12)return;
 if(!stats.cellDock16)give16('fuse16');
 give16('rhyme16');
 if(first){
  sfx('star');talk16('Bunny','You came back. He said you would. Take the little moon from my lamp. Dad left the rhyme folded under it.',{face:'bunny',item:'fuse16',action:'Read the note',go:()=>talk16('Dad’s rhyme',home16.rhyme,{face:'note',item:'rhyme16',action:'Keep the note'})})
 }
}
function initSignal16(){
 const m=missions.find(m=>m[2]==='keyDelivery12');
 if(m){m[0]='The number of a wish';m[1]='Listen to Bunny and piece together Dad’s rhyme at the basement door.'}
 const wall=missions.find(m=>m[2]==='mouseWay');
 if(wall){wall[0]='A seam of light';wall[1]='Help Mica and open the Music Room from inside.';wall[2]='crank13'}
 if(stats.night14&&!night){night=true;makeRoom.setNight?.(true)}
 if(stats.photoBits&1)rememberPhoto16(0);
 if(stats.photoBits&2)rememberPhoto16(1);
 if(stats.signal14&&!stats.keyDelivery12)give16('air16');
 moonCell16(false);
 home16.button=callouts.find(a=>a.key==='basement');
 // Cast metal pad riveted into the teal door. Its status changes when the moon cell is fitted.
 const rig=group(houseGroups.foyer,14.17,-44.83,approvedLayout32?75.75:94),g=new T.Group();rig.rotation.y=pi/2;
 roundBox(g,0,0,0,3.87,5.6,.64,0x473329,.17);
 roundBox(g,0,0,.31,3.73,5.45,.31,0xb87031,.12);
 roundBox(g,0,.04,.49,3.31,4.96,.14,ink,.065);
 roundBox(g,0,1.67,.57,2.77,1.14,.13,0x304467,.05);
 for(let y of [2.5,-2.5])for(let x of [-1.64,1.64])ball(g,x,y,.47,.089,0xffdd9b);
 for(let i=0;i<12;i++){
  const x=(i%3-1)*.92,y=.63-Math.floor(i/3)*.83;
  roundBox(g,x,y,.638,.74,.629,.202,i===11?0x72dac6:i===9?0xd15a42:0xffdd9b,.091);
  ball(g,x,y,.74,.09,ink).scale.z=.31
 }
 rig.add(batch(g));
 const moon=group(rig,-.93,1.7,.695);moon.rotation.z=.3;
 cyl(moon,0,0,0,.364,.055,flat(0xffdd54),19).rotation.x=pi/2;
 cyl(moon,.163,.112,.056,.306,.055,flat(0x304467),19).rotation.x=pi/2;
 home16.power=moon;
 const lamp=home16.lamp=group(rig,.425,1.68,.69);
 for(let x of [-.54,-.18,.18,.54])ball(lamp,x,0,0,.128,flat(0x7cffcb));
 // A physical duplicate of the address, readable beside the entry mat.
 const letter=group(houseGroups.foyer,-8,-47.8,211);letter.rotation.y=pi-.24;
 const inked=tex(512,284,(c,w,h)=>{
  c.fillStyle='#fff1d6';c.fillRect(0,0,w,h);
  c.fillStyle='#c36a4f';c.fillRect(410,21,78,84);c.fillStyle='#ffd353';c.beginPath();c.arc(449,62,23,0,tau);c.fill();
  c.fillStyle='#192843';c.font='800 37px Nun';c.fillText('JUNE',38,77);c.font='48px Lilita';c.fillText('27 FINCH LANE',38,162);
  c.fillStyle='#7190a5';for(let y of [194,212,230])c.fillRect(40,y,271,4)
 });
 roundBox(letter,0,0,0,7,.21,3.9,0xb97f44,.074);
 mesh(letter,new T.PlaneGeometry(6.93,3.83),new T.MeshBasicMaterial({map:inked}),0,.13,0).rotation.x=-pi/2;
 spare8(V(-8,-47.4,211),'Read the envelope',()=>{
  rememberPhoto16(0);stats.envelope16=1;
  talk16('Forwarding address','For June, 27 Finch Lane. The stamp has a little golden bird. Inside, a note says “I’m sorry I missed your birthday.”',{face:'note'})
 },0,4.15,'quiet16address')
}
function tickSignal16(){
 if(!home16.button)return;
 home16.button.name=stats.keyDelivery12?'Enter basement':stats.cellDock16?'Enter the code':'Inspect the lock';
 home16.power.visible=!!(stats.cellDock16||stats.keyDelivery12);
 home16.lamp.visible=!!stats.keyDelivery12||(!!stats.cellDock16&&sin(time*3)>.32)
}
function signalHint16(){
 const tip=(title,text,p,hint)=>({title,text,p,hint});
 if(stats.cellDock16&&stats.compass14&&has16('home16')&&has16('candle16')&&stats.signal14)return tip('Dad’s rhyme',home16.rhyme,home16.at,'Try the four digits at the basement door. Check your pocket notes for the order.');
 if(!has16('home16'))return tip('Where we lived','“It’s on every carton from moving day.” Dad always addressed his letters to June herself.',V(-8,-47,211),'Look by the front doormat or inspect the moving photo in the upstairs gallery.');
 if(!has16('candle16'))return tip('The birthday photo','A birthday only lasts a day. The picture of it is somewhere cold.',V(131,-47,138),'Look at June’s birthday photo on the refrigerator and count the flames.');
 if(!stats.signal14)return tip('After dark',night?'A voice comes through the static. The remote is still on the coffee table.':'The transmitter only works after dark. June could turn off the sun without leaving the house.',night?V(-89,-41,165):V(24,-47,191),night?'Change the living room TV channel until you hear a toy speaking.':'Try the day and night switch by the front door, then check the TV.');
 return tip('Dad’s rhyme',home16.rhyme,home16.at,'Use the moon cell at the basement door under the stairs. Read your notes in Pockets for the digits.')
}
function tune16(){
 if(!night){toast('A crescent in the static','This station only broadcasts at night.',4,3.5);return}
 if(!stats.signal14){setStat('signal14',1,true);point(270,false);sfx('star')}
 if(!stats.keyDelivery12)give16('air16');
 if(stats.openShelf9){toast('Echo on channel 4','“Can you hear me? I can finally see the stairs!”',4,4);return}
 sayMemory16('Channel 4','“I’m Echo. I can hear you from behind the red book. The workshop is so quiet now.”','echo');
 toast('Channel 4  •  Echo','“Can you hear me? I’m behind the red book.”',4,5);save()
}
function paintSignal16(c,t){
 c.save();c.fillStyle='#09132b';c.fillRect(0,0,576,324);
 for(let s=0;s<160;s++){
  c.fillStyle=s%2?'#759fe640':'#bbcfff24';c.fillRect((s*104+31*Math.floor(4*t))%576,(s*47)%324,night?13:92,2)
 }
 c.translate(288,154);c.textAlign='center';c.font='28px Lilita';c.fillStyle='#ffde56';
 if(!night){
  c.beginPath();c.arc(0,-16,66,.17,pi*1.44);c.arc(28,-44,58,pi*1.24,.83,true);c.fill();c.fillText('OFF AIR',0,101)
 }else{
  for(let s of [-1,1])for(let j=0;j<7;j++){
   c.fillStyle='#67ecec';let h=12+37*(1+sin(j*.78+t*6));c.fillRect(s*(131+j*17),-h/2-10,9,h)
  }
  c.fillStyle='#9e84fb';c.beginPath();c.roundRect(-96,-86,192,138,29);c.fill();
  c.fillStyle='#081630';c.beginPath();c.roundRect(-83,-72,166,107,25);c.fill();
  c.fillStyle='#57f8ff';for(let s of [-1,1]){c.beginPath();c.roundRect(s*39-12,-45,24,Math.cos(t*4)>.981?6:52,10);c.fill()}
  c.fillText('ECHO    /    WORKSHOP',0,112)
 }
 c.restore()
}
function lockTalk16(){
 if(!stats.bedtimeRun12)return talk16('The brass lock','The lights are out. Something shaped like a crescent is missing. There’s a tuft of rabbit fur in the socket.',{face:'moon'});
 if(!stats.cellDock16){
  moonCell16(false);
  return talk16('The brass lock','A crescent-shaped socket, just the size of Bunny’s moon cell.',{face:'lock',item:'fuse16',action:'Fit the cell',go:()=>{
   take16('fuse16');stats.cellDock16=1;save();sfx('button');keypad16()
  }})
 }
 keypad16()
}
function keypad16(code=''){
 const close=()=>openPocket16('bag',()=>keypad16(code));
 openStoryPanel13('<div class="dial16"><article>'+draw16('moon')+'<h2>Under the stairs</h2><p>“'+home16.rhyme+'”</p><div id="message16" aria-live="polite">The brass keys still work.</div><button id="clues16">My pockets</button></article><div class="pad16"><output id="digits16">– – – –</output>'+[1,2,3,4,5,6,7,8,9,'⌫',0,'✓'].map(n=>'<button data-number="'+n+'">'+n+'</button>').join('')+'</div></div>');
 $('clues16').onclick=close;
 const paint=()=>$('digits16').textContent=code.padEnd(4,'–').split('').join(' ');
 paint();
 function tap(d){
  if(d==='⌫')code=code.slice(0,-1);
  else if(d==='✓'){
   if(code==='2764'){
    setStat('keyDelivery12',1,true);stats.cellDock16=1;
    for(let k of ['fuse16','rhyme16','home16','candle16','air16'])take16(k);
    save();closeStoryPanel13();sfx('floor8');spark(home16.at,29,0x86fadb,5);
    toast('The lock clicks','The stairs go much deeper than they look.',5,3.7);return
   }
   $('message16').textContent=code.length===4?'No click. The house number takes two digits. Try again.':'Four digits. The first two belong together.';
   if(code.length===4)code='';sfx('pop');paint();return
  }else if(code.length<4)code+=d;
  paint();sfx('click8')
 }
 for(let b of $('content13').querySelectorAll('[data-number]'))b.onclick=()=>tap(b.dataset.number)
}
addEventListener('keydown',e=>{
 if(!$('digits16')||e.repeat||!(/^[0-9]$/.test(e.key)||e.key==='Enter'||e.key==='Backspace'))return;
 e.preventDefault();e.stopImmediatePropagation();
 $('content13').querySelector('[data-number="'+(e.key==='Enter'?'✓':e.key==='Backspace'?'⌫':e.key)+'"]').click()
},true)

// The red volume releases the catch only while the far pedal is down.
let rig16;
items16({
 bearing16:['Steel bearing','Heavy enough to hold something down. A little red paint clings to the steel.','steel'],
 porter16:['Porter','A mended bear who volunteered to help at the red book. Give him a place to sit.','bear']
});
function workAction16(i){
 if(stats.openShelf9||stats.pedal16||![11,13,14].includes(i))return false;
 if(i===13){
  stats.heardEcho16=1;
  talk16('Echo','Is anyone there? It’s me, the one on the television. Dad pulled the red book and I stood on the pedal. We always did it together.',{face:'echo'})
 }else if(i===14){
  if(has16('porter16'))talk16('Porter','I’ve got a brand new seam, and sitting still is my specialty.',{face:'bear'});
  else talk16('Porter','Oh! My stuffing’s staying in! Is that Echo knocking? We used to play by the books. Take me with you. I can help.',{face:'bear',item:'porter16',action:'Bring Porter',go:()=>{take16('bearing16');give16('porter16');sfx('star')}})
 }else{
  if(has16('porter16'))talk16('Porter','Leave that big marble here. Between me and my new stuffing, we weigh a ton.',{face:'bear'});
  else if(has16('bearing16'))talk16('The magnet','The last steel ball is in my pocket. It has traces of red paint.',{face:'steel'});
  else talk16('The magnet','Something rolls out of the scrap. It’s as big as my head, with flecks of red paint around its middle.',{face:'steel',item:'bearing16',action:'Take it',go:()=>{give16('bearing16');sfx('star')}})
 }
 return true
}
function stand16(){
 if(stats.pedal16)return talk16(stats.pedal16==='bear'?'Porter':'Pressure plate',stats.openShelf9?(stats.pedal16==='bear'?'I could sit here all night. But next time, it’s Echo’s turn to be the chair.':'The way is clear. I can hear the cables of a lift moving in the dark.'):'That should hold. Something clicked inside the bookcase.',{face:stats.pedal16==='bear'?'bear':'steel'});
 const bear=has16('porter16'),ball=has16('bearing16');
 stats.foundPedal16=1;
 if(!bear&&!ball)return talk16('Pressure plate','It sinks when I step on it. The second I move, it springs back. There’s a round dent in the middle and a bit of brown stuffing on the edge.',{face:'gear'});
 talk16(bear?'Porter':'The round dent',bear?'My old seat! I’ll stay right here. See if you can reach Echo.':'The paint on the bearing is the same red as the dent. It fits like it came from here.',{face:bear?'bear':'steel',item:bear?'porter16':'bearing16',action:bear?'Set Porter down':'Set it down',go:()=>{
  take16('porter16');take16('bearing16');stats.pedal16=bear?'bear':'ball';sfx('floor8');spark(C8(10,9,.6,-20),15,0xffcf42,4);save()
 }})
}
function askEcho16(){
 stats.heardEcho16=1;
 if(!stats.power8)return talk16('A whisper','“The motor stopped. Even the boiler is cold. Could you turn the power back on?”',{face:'echo'});
 if(!stats.pedal16)return talk16('Echo',stats.foundPedal16?'I can hear the spring. Dad used to park a steel ball there. Sometimes Porter sat on it instead. Is he still torn?':'I’m on the other side. Dad and I opened this together. I kept my feet planted at the far end of that red wire while he pulled the book.',{face:'echo'});
 talk16('Echo','The catch is loose! Pull now. Mind your fingers.',{face:'echo',action:'Pull the book',go:()=>{
  setStat('openShelf9',1,true);sfx('floor8');save();
  toast('A little voice','“It’s so bright out here!”',4,3.8)
 }})
}
function workshopHint16(){
 let pack=has16('porter16')||has16('bearing16'),knows=stats.heardEcho16||stats.foundPedal16;
 let key=stats.pedal16||!knows&&!pack?'shelf':pack?'quiet16pedal':'station14';
 let text=stats.pedal16?'A catch slid back. Echo is waiting on the other side.':pack?'A red lead trails across the workshop floor. Something at the end of it needs to stay down.':knows?'A bear with a torn seam. A magnet full of scrap. Could either one stand in for me?':'A voice is coming through the workshop radio. “I can see a line of light under the red book.”';
 return {title:'A job for two',text,p:basementPath13(10,key),hint:key==='shelf'?'Pull the red book at the back of the workshop.':pack?'Use the pedal at the end of the wire near the bookcase.':'Mend Porter at the left bench or try the salvage magnet in the workshop.'}
}
function buildWorkshop16(g){
 const root=group(scene,...C8(10,0,0,0).toArray());root.visible=false;
 const orange=0xca382c,brass=0xfeb044;
 for(let [x,z,w,d] of [[0,-31,.22,7],[4.5,-27.5,9.2,.22],[9,-23.75,.22,7.5]]){
  cube(g,x,.096,z,w,.18,d,orange)
 }
 for(let [x,z] of [[0,-27.5],[9,-27.5],[9,-24],[0,-31.2]])cyl(g,x,.14,z,.24,.29,brass,12);
 const dots=group(root,0,0,0);
 for(let i=0;i<6;i++)ball(dots,i*1.5+.7,.19,-27.5,.109,flat(0x84ffcc));
 cyl(g,9,.121,-20,2.52,.23,ink,24);cyl(g,9,.28,-20,2.27,.21,brass,24);
 const plate=group(root,9,0,-20);
 cyl(plate,0,.01,0,1.94,.5,orange,24);cyl(plate,0,.27,0,1.22,.051,0x702932,24);
 for(let i=0;i<8;i++)ball(plate,1.61*sin(i*pi/4),.28,1.61*cos(i*pi/4),.102,0xffda93);
 const bearing=group(plate,0,1.45,0);
 ball(bearing,0,0,0,1.27,0x788eaa);ball(bearing,-.52,.71,.89,.22,0xd7ffff).scale.z=.37;
 cyl(bearing,0,0,0,1.28,.125,0xb65b39,24);
 const bear=group(plate,0,.34,0);
 ball(bear,0,.99,0,.97,0x9f4f2a);ball(bear,0,2.18,0,1.16,0xc97f42);
 ball(bear,0,1.9,.94,.49,0xffd598);ball(bear,0,2.05,1.36,.19,ink);
 for(let s of [-1,1]){
  ball(bear,s*.81,3.04,0,.44,0xa46037);ball(bear,s*.81,3.04,.22,.29,0xffcd86);
  ball(bear,s*.4,2.39,.999,.157,ink);ball(bear,s*.41,2.46,1.12,.049,0xffffff);
  ball(bear,s*.72,.42,.71,.48,0xc97f42);ball(bear,s*.79,1.11,.35,.39,0xda9952);
 }
 for(let j=0;j<4;j++)cube(bear,.53+j*.11,2.7-j*.12,.94-j*.075,.21,.049,.051,0x4a2418).rotation.z=.56;
 const echo=group(root,0,0,-39),vis=group(echo,0,1.85,0);
 roundBox(echo,0,.84,0,1.37,1.22,1.06,0x7959c6,.19);
 roundBox(vis,0,0,0,2.32,1.65,1.51,0x9470de,.32);
 roundBox(vis,0,0,.72,2.02,1.27,.28,ink,.124);
 for(let s of [-1,1]){
  roundBox(vis,.425*s,0,.88,.27,.64,.1,flat(0x5effee),.045);
  cyl(vis,1.17*s,0,0,.495,.22,brass,16).rotation.z=pi/2;
  roundBox(echo,s*.44,.23,.12,.65,.46,1.13,ink,.114);
  ball(echo,s*.85,.8,0,.34,0xb29bf9)
 }
 cyl(vis,.52,1,0,.047,.64,ink);ball(vis,.52,1.32,0,.182,flat(0xff7568));
 const pedal=spare8(C8(10,9,.72,-20),'Check pedal',stand16,1,3.1,'quiet16pedal');
 const friend=spare8(C8(10,-4,1,-31),'Talk to Echo',()=>{
  talk16('Echo','June wished her toys could answer her. Dad recorded her voice and played it into the engine. We heard her. But something down there answered first.',{face:'echo',action:'Listen closer',go:()=>talk16('Echo','Find Dad’s recordings beyond the lift. If you hear your own voice calling back, keep walking.',{face:'echo'})})
 },1,0,'quiet16echo');
 rig16={root,plate,bear,bearing,vis,echo,pedal,dots,friend};
}
function tickWorkshop16(dt){
 if(!rig16)return;
 const {root,plate,bear,bearing,echo,vis,pedal,dots,friend}=rig16;
 if(!(root.visible=underMode===1&&cellarCells[10]?.visible))return;
 let pressed=stats.pedal16||player.distanceToSquared(pedal.p)<3.62;
 plate.position.y+=((pressed?.288:.57)-plate.position.y)*min(1,dt*14);
 dots.visible=!!(pressed&&stats.power8);bear.visible=stats.pedal16==='bear';bearing.visible=stats.pedal16==='ball';
 pedal.name=stats.pedal16?(bear.visible?'Talk to Porter':'Check bearing'):has16('porter16')?'Set Porter down':has16('bearing16')?'Place bearing':'Check pedal';
 echo.visible=!!stats.openShelf9;
 if(echo.visible){
  let t=min(1,max(0,((live9.shelf?.y||0)-4)/27));echo.position.set(-4*t,abs(sin(t*4*pi))*.35,-40+9*t);
  vis.rotation.y=.26+.24*sin(time*1.6);vis.rotation.z=.09*sin(time*2.6);friend.range=t>.8?3.55:0
 }
}

// Finch Lane. One fixed street, named lots oriented toward the two sidewalks.
// At 17.25 units per metre, 162 cm to the crown is 27.945. Add the hat for headroom.
const L17=(x=0,y=0,z=0)=>V(6000+x,y,6000+z);
