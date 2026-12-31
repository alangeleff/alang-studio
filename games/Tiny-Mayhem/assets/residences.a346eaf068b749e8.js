'use strict';
let home26=null;
const family26={
 tea:['Velvet’s townhouse','Rose tea',0xb93c65,0xffb9b1,0x369999],
 train:['Axle’s lodge','Railway',0x185678,0x98d5d3,0xe64e38],
 clock:['The clockmaker’s','Clockwork',0x4c4466,0xf6bc5a,0x459e87],
 bakery:['Poppy’s place','Bakehouse',0xc44140,0xffc979,0x248497],
 nursery:['Pip’s hideaway','Kite club',0x257780,0xb7d674,0xed7148]
};
function residence26(num){
 if(num===28)return {num,plan:0,air:false,velvet36:true,court:false,name:'Velvet House',lot:4,role:'pictures'};
 if(num===25||num===26){
  const air=num===26;
  return {num,plan:+air,air,court:false,name:air?'The aviator’s house':'Bell’s house',lot:air?3:0,role:air?'pilot':'racer'}
 }
 const i=num-31,p=stats.plan18?.slots,d=p?.[i];
 if(!d||!Number.isInteger(i)||!family26[d.role]||!['cottage','villa','shop'].includes(d.kind))return null;
 let plan=2+roles18.indexOf(d.role);
 return {num,plan,air:plan%2===1,court:true,lot:i,role:d.role,style:d.style,name:family26[d.role][0]}
}
function approach26(info,hatch=false){
 if(info.velvet36)return hatch?[6010,.07,6192,0]:[6000,14.89,6187,0];
 const i=info.lot,s=i<3?-1:1,ox=(info.court?7140:6000)+[ -316,0,316 ][i%3];
 let [x,y,z,a]=info.court?[105,.18,info.role==='train'?168:192,pi/2]:info.air?(hatch?[-132,.18,222,-pi/2]:[-26,.15,180,0]):(hatch?[131,.1,221,pi/2]:[41,5.84,165,0]);
 return [ox+s*x,y,6000+s*z,a+(s<0?pi:0)]
}
function fresh26(){
 clearInput();clearQuake22();endChain24();cancelGadgets();cancelPower();launchReset();leaveWater9();resetRuns12();
 if(ride)leaveRide(true);
 for(const r of rides)if(r.obj.position.x>5000){r.obj.position.copy(r.home);r.obj.rotation.set(0,r.a,0);r.obj.visible=false}
 for(const s of shots){s.obj.removeFromParent();if(s.g!==2)s.obj.material.dispose()}
 for(const s of beams){s.obj.removeFromParent();s.obj.material.dispose()}
 beams.length=shots.length=effects.length=pool.count=0;
 if(locked)locked=null;fireQueued=false;nearby=null;toastTime=0;$('context').hidden=true;$('toast').style.opacity=0;
 porchRoute26=0;tracking=false;roadPin18=0;pick17=courtPick18=route17=-1;courtPin18='';enterAt8=time;clearPass18()
}
function enter26(num,hatch=false){
 const info=residence26(num);
 if(!info||waiting18||home26||underMode!==6||frozen18())return;
 fresh26();sound18('button');startLoad18(false,true,{...info,hatch})
}
function outside26(side=false){
 if(!home26||waiting18||hide18.grab)return;
 let dest=approach26(home26,side&&!home26.court),court=home26.court;
 if(!side&&!court&&humansMode18()!=='off')dest[0]+=5.21;
 fresh26();
 afterLoad18=()=>{warp(...dest);pitch=.049;lookTime=3.1;humanGrace18(6);toast(court?'Buttercup Court':'Finch Lane','Back outside',3,1.9)};
 startLoad18(court,true)
}
function address26(h,p){
 if(h.places37)return room37(h,p);
 let x=p.x-6000,z=p.z-6000;
 if(abs(x)>38.7&&abs(z)>12.7)return (p.y>49?4:0)+(x>0?1:0)+(z>0?2:0);
 return -1
}
function roomName26(h,p){
 if(h.places37){
    const x=p.x-6000,z=p.z-6000;
    if(z< -126)return h.gardenName;
    if(h.num===25&&abs(x+25)<10&&z< -56&&z> -100&&p.y<23)return 'Under the stairs';
    for(let a of h.stairs){
       const l=(p.x-a.x)*a.dx+(p.z-a.z)*a.dz,side=(p.z-a.z)*a.dx-(p.x-a.x)*a.dz;
       if(l>=0&&l<=a.len&&abs(side)<a.w&&abs(p.y-a.y-l*a.h/a.len)<4)return h.velvet36?(a.y?'Attic stairs':'The cross stair'):h.num===26?'Switchback':'Workshop stair'
    }
    const label=h.names[room37(h,p)];
    if(label)return label;
    if(h.velvet36)return p.y>101?'Gable landing':p.y>49?x>42?'Linen gallery':'Rose gallery':z< -20?'Back hall':'The lantern hall';
    if(h.num===25&&x>47&&abs(z)<13&&p.y<49)return 'Butler’s pantry'
 }
 const i=address26(h,p);
 if(h.velvet36&&i<0){
   const x=p.x-6000,z=p.z-6000;
   if(abs(z)<13&&x< -42)return p.y>49?'Cutting passage':'The lost property office';
   if(abs(z)<13&&x>42)return p.y>49?(x>88?'The tiled bath':'Linen gallery'):'Breakfast passage';
   if(p.y>1&&p.y<51.9&&x>=-34&&x<=18&&z>=-86&&z< -19&&(x<=-14||z<=-66))return 'Cascade stairs';
   return p.y>49?'Rose gallery':z< -20?'Back hall':'The lantern hall'
 }
 if(h.role==='pilot'&&abs(p.z-6000)<12.78){
  if(p.x<5959)return p.y>49?'Gull Rock':'Flight cloakroom';
  if(p.x>6041)return p.y>49?'Tube landing':'Mail tube'
 }
 if(h.role==='racer'){
  let x=p.x-6000,z=p.z-6000;
  if(p.y<49&&abs(z)<12&&x>111)return 'Washroom';
  if(p.y<49&&abs(z)<12&&x>47)return 'Butler’s pantry';
  if(abs(z)<12&&x< -46&&p.y<49)return 'Mudroom';
  if(abs(x)<11&&z< -56&&z> -100&&p.y<23)return 'Under the stairs'
 }
 return h.names[i]||(p.y>=49?'Upper gallery':p.y>4&&p.z<6000?'Grand stairs':'Entrance hall')
}
function initResidence26(info){
 let t=[],h={...info,names:[],parts:[],tasks:[],targets:[],stairs:[],ticks:[],spawn:[0,.06,111,0],side:[138,.06,0,-pi/2],section:-1,from:info.hatch};
 let key='home26_'+h.num+'_';
 h.world=L17;h.pos=()=>V(player.x-6000,player.y,player.z-6000);
 h.room=(i,name)=>{
  const part={i,g:new T.Group(),live:new T.Group(),holder:group(laneRoot17)};
  h.section=i;h.g=part.g;h.live=part.live;h.parts.push(part);
  if(i>=0){
   h.names[i]=name;
   const sx=i%2?1:-1,sz=i%4<2?-1:1,y=i<4?0:52;
   const plane=(x,z,w,d)=>new T.Box3(L17(sx*x-w,y-1,sz*z-d),L17(sx*x+w,y+45,sz*z+d));
   if(!h.court){part.sx=sx;part.sz=sz;return}
   const [a,b]=blueprints28[h.role][i];part.portals=[plane(39,61,3.1,a*.5+2.7)];if(b)part.portals.push(plane(h.velvet36&&i===2?127:94,13,b*.5+2.7,3.1));part.sx=sx;part.sz=sz
  }
 };
 h.room(-1,h.name);
 h.box=laneBox17;
 h.b=(x,y,z,w,ht,d,c,solid=true)=>{if(solid)laneBox17(x,y,z,w,ht,d);return cube(h.g,x,y,z,w,ht,d,c)};
 h.shade=(x,y,z,w,d,a=.52)=>yShade11(h.g,x,y,z,w,d,a);
 h.stair=(x,y,z,...args)=>{let f=flight10(L17(x,y,z),...args);h.stairs.push(f);return f};
 h.pad=(x,y,z,lift=37)=>{let m=pad(6000+x,y,6000+z,'jump',0,h.g,x,y,z);m.lift=lift;return m};
 h.tick=f=>h.ticks.push(f);
 h.get=id=>stats[key+id]??0;h.have=h.done=h.get;
 h.set=(id,v=1)=>{stats[key+id]=v;dirty=true;return v};
 h.win=(id,title,n=350)=>{
  if(h.get(id))return false;
  h.set(id);point(n,false);spark(player,26,0xffc928,6);sfx('win');
  if(h.pin===id)pin26(h,null);
  toast(title||'Keepsake found',h.name+(story13?'':'   +'+n.toLocaleString('en-US')),6,3.4);save();return true
 };
 h.toast=(title,desc='')=>toast(title,desc,5,3.3);
 h.say=(title,body)=>talk16(title,body,{face:'note'});
 h.jump=(x,y,z,a=0)=>{warp(6000+x,y,6000+z,a);pitch=.055;lookTime=3;cameraStep(.01,true);spark(player,14,aqua,6);enterAt8=time};
 h.action=(x,y,z,label,fn,radius=4.3,available=()=>true)=>{
   const item=spare8(L17(x,y,z),label,()=>{if(h===home26&&available())fn()},6,radius,'quiet17/key/'+h.num+'/'+t.length);
   item.visible26=available;t.push(item);return item
 };
 h.task=(id,title,hint,x,y,z,available=()=>true)=>h.tasks.push({id,title,hint,p:L17(x,y,z),available});
 h.breakable=(x,y,z,kind='gift',c=0xff6040,onHit=null)=>prop26(h,x,y,z,kind,c,onHit);
 h.pin=h.get('_pin')||null;
 return h
}
function prop26(h,x,y,z,kind,c,onHit){
 const m=new T.Group(),r=kind==='can'?.68:1;
 const shade=0x26335a,ivory=0xffefc7,gold=0xffb817;
 if(kind==='glow27'){
  ball(m,0,.97,0,.983,flat(0xffda49));
  ball(m,0,1.12,.81,.661,shade);
  for(let j of [-1,1]){
   let wing=ball(m,j*.79,1.82,-.16,.64,ivory);wing.scale.set(.69,1.33,.124);wing.rotation.z=-j*.73;
   ball(m,j*.27,1.26,1.413,.119,ivory)
  }
 }else if(kind==='can'){
  cyl(m,0,1,0,.61,1.86,c,12);
  for(let y of [.09,1.91])cyl(m,0,y,0,.634,.16,ivory,12);
  for(let y of [.49,1.47])cyl(m,0,y,0,.62,.12,gold,12);
  for(let i=0;i<4;i++){let a=i*pi*.5;cube(m,sin(a)*.61,1,cos(a)*.61,.56,.56,.038,ivory).rotation.set(0,a,.7854,'YXZ')}
 }else if(kind==='balloon'){
  balloon27(m,0,3,0,1.01,c,2.97,true);
 }else{
  let side=1.78;
  cube(m,0,.89,0,side,side,side,c);
  if(kind==='block'){
   for(let j of [-1,1]){
    cube(m,0,.91,.895*j,1.57,1.49,.05,ivory);cube(m,.895*j,.91,0,.05,1.49,1.57,ivory);
    cube(m,0,.91,.929*j,.81,.81,.061,c).rotation.z=.78;
    cube(m,.929*j,.91,0,.061,.8,.8,c).rotation.x=.78
   }
   cyl(m,0,1.81,0,.38,.08,gold,8)
  }else{
   cube(m,0,1.6,0,1.9,.41,1.9,c);cube(m,0,.915,0,1.942,1.83,.34,ivory);cube(m,0,.917,0,.34,1.85,1.943,gold);
   for(let j of [-1,1]){let v=mesh(m,new T.TorusGeometry(.303,.085,4,9),gold,.31*j,2.04,0);v.scale.y=.56;v.rotation.z=j*.5}
  }
 }
 let part=h.parts[h.parts.length-1];
 const obj=batch(m);obj.position.set(x,y,z);obj.rotation.y=.32*sin(x+z);
 part.live.add(obj);h.shade(x,y+.025,z,3.57,2.94,.64);
 let o={center:L17(x,y+(kind==='balloon'?3:1),z),h:2,r,obj,out11:true,isBug:true,lane17:true,state:0,alive:true,until:0,part,
  hit(){
   if(!this.alive||home26!==h)return;
   this.alive=false;this.state=2;obj.visible=false;this.until=time+32;point(65);
   spark(this.center,14,c,5);sfx('pop');if(onHit)onHit()
  }
 };
 laneTargets17.push(o);h.targets.push(o);return o
}
// Three clockwork wind-ups, all in open, dry stretches of the hall. Walk up to
// stop them by hand or tag them from across the floor with any of the toy tools.
function mice26(h){
 const [rally,what,...names]=cast27[h.role],colors=h.court?family26[h.role].slice(2,5):h.role==='racer'?[0xd17a52,0x679eb6,0xc4768e]:[0xea5541,0x2b839e,0xf6a829],gold=0xf6b434,dark=0x232848;
 const count=()=>names.reduce((acc,_,j)=>acc+!!h.get('mouse'+j),0);
 let all=[];
 for(let j=0;j<3;j++){
   if(h.get('mouse'+j))continue;
   const g=new T.Group(),coat=colors[j],key=group(g,0,1.32,-.25);
   const egg=(x,y,z,w,a,d,c)=>{let o=mesh(g,new T.SphereGeometry(1,10,7),c,x,y,z);o.scale.set(w,a,d)};
   if(h.role!=='racer')critter27(h,g,coat,j);else{
   egg(0,.67,-.17,1.01,.718,1.32,coat);egg(0,.72,.76,.71,.61,.85,coat);
   for(let s of [-1,1]){
    egg(.57*s,1.26,.41,.424,.448,.19,coat);egg(.57*s,1.27,.55,.296,.302,.094,0xffb5a1);
    egg(.352*s,.87,1.46,.115,.176,.116,dark);
    egg(.345*s,.92,1.56,.046,.048,.038,0xfff5ee);
    for(let z of [-.7,.42])cyl(g,.86*s,.32,z,.31,.19,dark,8).rotation.z=pi/2;
    ring(key,s*.242,.66,0,.229,.082,gold).scale.setScalar(.98)
   }
   cyl(key,0,.32,0,.096,.71,gold,7);egg(0,.68,1.631,.145,.105,.12,dark);
   for(let k=0;k<8;k++)egg(.42*sin(k*.7),.44-k*.037,-1.31-.21*k,.12,.119,.19,0xf08f81);
   }
   key.removeFromParent();const m=batch(g);m.add(key);h.parts[0].live.add(m);
   let o={obj:m,center:V(),out11:true,isBug:true,lane17:true,alive:true,state:0,r:1.4,h:1.88};
   function tag(){
     if(!o.alive)return;
     o.alive=false;o.state=2;m.visible=false;let v=count()+1;h.set('mouse'+j);
     if(v===3)h.win('windup',rally,650);
     else{h.toast(names[j]+' stopped',v+' / 3 '+what);point(115);spark(o.center,24,gold,6);sfx('chirp:whistle')}
   }
   o.hit=tag;laneTargets17.push(o);
   const act=h.action(0,1,100,'Stop '+names[j],tag,4.8,()=>o.alive);
   h.tick((dt,t)=>{
     if(!o.alive)return;
     // The little clockwork mice go rigid under Bell's gaze.
     if(h.bell39?.enabled&&abs(h.bell39.p.y-(j===2?52:0))<19&&o.center.y>0&&
       hypot(o.center.x-6000-h.bell39.p.x,o.center.z-6000-h.bell39.p.z)<57)o.still39=(o.still39||0)+dt;
     t-=o.still39||0;let s=t*.57+j*2.09;
     let x=(j===1?10:-10)+12*sin(s),z=(j===0?83:j===1?49:72)+6*sin(s*2);
     if(j===2&&(h.role==='racer'||h.role==='pilot')){x=-25.11+2.54*sin(s*2);z=h.num===25?52+16*sin(s):64+18*sin(s)}
     m.position.set(x,(j===2?52:0)+.12+.08*abs(sin(12*t)),z);
     m.rotation.y=j===2&&(h.role==='racer'||h.role==='pilot')?atan2(5.08*cos(s*2),18*cos(s)):atan2(12*cos(s),12*cos(s*2));key.rotation.y=4*t;
     o.center.set(6000+x,m.position.y+.78,6000+z);act.p.copy(o.center)
   });
   all.push(o)
 }
 h.task('windup',rally,'Three '+what+' got loose in the entrance hall. Stop two downstairs and one upstairs by hand or with a well-aimed shot.',0,1,73);
 h.mice=all
}
// Bell's hall. A circuit borrowed from a bicycle reveals a little racing
// history. All animation is local to the wheel, lamp and reflector strips.
function bike28(h){
 const g=h.g,live=h.live,X=-89,Z=-6.49,navy=0x18253c,ruby=0xc93437,gold=0xefaa41,
  white=0xffefd4,rubber=0x252438,leather=0x8c4933,teal=0x0a726e,metal=0x9bb5c1;
 const frame=group(g,X,0,Z),r=5.91;
 const pair=[-1,1],cx=(a,b,t,c)=>rod12(frame,a,b,t,c);
 const coin=(p,x,y,z,t,d,k)=>{let a=cyl(p,x,y,z,t,d,k,20);a.rotation.x=pi/2;return a};
 const ov=(p,x,y,z,a,b,d,c)=>{let m=mesh(p,unit27(16,10),c,x,y,z);m.scale.set(a,b,d);return m};
 // A steel child's bike resting on a folding work stand.
 const hubs=[];
 for(let f of pair){
  const x=10.86*f,y=7.1,w=new T.Group();
  for(let [d,t,c] of [[r,.631,rubber],[r-.37,.343,white],[r-.76,.186,metal]]){
   mesh(w,new T.TorusGeometry(d,t,8,42),c)
  }
  for(let i=0;i<20;i++){
   let a=i*tau/20;rod12(w,[.61*cos(a+.81),.61*sin(a+.81),i%2?.51:-.51],[(r-.76)*cos(a),(r-.76)*sin(a),0],.057,metal)
  }
  coin(w,0,0,0,.746,1.56,navy);coin(w,0,0,0,.471,2.09,gold);
  roundBox(w,0,-4.14,.052,1.84,.74,.35,0xff9625,.14);
  const wheel=batch(w);live.add(wheel);wheel.position.set(X+x,y,Z);hubs.push(wheel);
  h.shade(X+x,.025,Z,15.3,5.2,.59);
  for(let j=-2;j<=2;j++){
   let y1=y+j*2.47;
   h.box(X+x,y1,Z,2*Math.sqrt(6.43**2-(j*2.47)**2),2.51,1.48)
  }
 }
 for(let d of pair){
  cx([-10.91,7.13,.91*d],[-2.03,6,.91*d],.246,ruby);
  cx([-10.91,7.13,.91*d],[-4.49,15.31,0],.215,ruby);
  cx([10.86,7.1,d*.94],[7.72,14,d*.48],.308,ruby);
  // Stand straddles the rim. The rear tyre can turn freely.
  cx([10.86,7.1,1.28*d],[11.82,.31,d*3],.23,navy);
  cx([10.86,7.1,1.28*d],[8.82,.31,d*3],.23,navy);
  cube(frame,10.32,.269,d*3,3.64,.54,.84,navy)
 }
 cx([-2,6,0],[-4.69,15.56,0],.481,ruby);
 cx([-2,6,0],[7.62,14.36,0],.64,ruby);cx([-4.37,14.31,0],[7.28,15.66,0],.439,ruby);
 cx([-4.61,15.54,0],[-5.03,17,0],.338,metal);
 cx([7.87,13.81,0],[6.77,17.61,0],.73,ruby);cx([6.64,17.58,0],[6.19,19.76,0],.373,metal);
 cx([6.21,19.63,0],[7.35,19.86,0],.294,metal);
 for(let i=0;i<3;i++)cx([1.23+i*.9,8.86+i*.785,0],[1.62+i*.9,9.19+i*.785,0],.677,i===1?gold:white);
 ov(frame,-4.49,17.23,0,2.94,.72,1.58,leather);
 ov(frame,-5.69,17.42,0,2.19,.76,1.73,leather);
 for(let i=0;i<5;i++)ov(frame,-6.81+i*.56,17.33,1.62,.096,.098,.11,gold);
 for(let d of pair){
  cx([7.35,19.86,0],[7.33,20.14,3.18*d],.224,metal);
  cx([7.33,20.14,3.18*d],[5.12,20.67,4.11*d],.38,leather);
  cx([5.31,20.64,4.02*d],[5.1,20.69,4.13*d],.432,gold);
  cx([-2.18,6+d*1.83,1.31],[-10.89,7.1+d*.8,1.31],.095,navy)
 }
 const brake=new T.CatmullRomCurve3([V(6,20.42,3.78),V(10.6,18.58,2.37),V(8.01,13.41,.86)]);
 mesh(frame,new T.TubeGeometry(brake,14,.083,6,false),navy);
 cylinderLamp();
 function cylinderLamp(){
  cyl(frame,-13.39,13.12,0,.841,2.29,navy,16).rotation.z=pi*.5;
  cyl(frame,-14.66,13.12,0,1.16,.53,gold,22).rotation.z=pi*.5;
  cx([-12.81,12.84,0],[-10.93,7.21,.88],.182,metal);
  for(let f of pair)cx([-12.9,13,f*.39],[-11.04,7.44,f*.94],.142,navy)
 }
 coin(frame,-2,6,1.242,1.92,.31,metal);coin(frame,-2,6,1.479,1.56,.28,teal);
 const cranks=new T.Group();
 for(let d of pair){
  cube(cranks,0,d*1.6,0,.37,3.2,.37,metal);cube(cranks,0,d*3.2,.935,1.32,.56,2.37,navy);
  cube(cranks,0,d*3.2,2.14,1.17,.323,.155,gold)
 }
 coin(cranks,0,0,.21,.549,.47,gold);
 const crank=batch(cranks);live.add(crank);crank.position.set(X-2,6,Z+1.875);
 h.box(X-1.75,9.61,Z,10.02,8.25,1.24);h.box(X-5.08,17.28,Z,5.6,1.26,3.15);
 h.box(X+6.68,17.42,Z,2.3,5.37,2.07);h.box(X+6.4,20.17,Z,2.77,1.13,8.09);
 h.box(X+10.33,.53,Z,4,1.06,6.31);
 h.shade(X,0,Z,49,12,.35);
 for(let i of pair){cx([-10.86,7.1,i*1.26],[-10.86,.36,i*2.3],.21,navy);cube(frame,-10.86,.285,i*2.3,3.66,.56,.81,navy)}
 // Milk crate pushed up against the wall. A tin rosette is tucked beneath it.
 const ox=-131;
 for(let d of pair){
  h.b(ox+d*5,4.61,-7,1.1,9.21,8,leather);
  for(let j=0;j<4;j++)h.b(ox,1.82+j*2.02,-10.7,10.5,1.67,.59,j%2?0xa85637:0x995834)
 }
 h.b(ox,9.1,-7,11.84,1.24,8.62,teal);h.b(ox,9.73,-7,11.47,.23,8.23,gold);
 for(let j=0;j<3;j++){
  roundBox(g,ox,10.45+1.13*j,-7,8,1.1,6.16,[navy,ruby,white][j],.12).rotation.y=.18*j;
  h.box(ox,10.45+1.13*j,-7,7.66,1.1,5.88)
 }
 h.shade(ox,.02,-7,17,15,.74);
 const award=new T.Group();
 for(let j=0;j<14;j++){let a=tau*j/14;ov(award,1.25*sin(a),1.25*cos(a),0,.442,.447,.248,j%2?ruby:0xff5943)}
 coin(award,0,0,.167,1.33,.37,gold);coin(award,0,0,.38,1.13,.224,navy);
 starStamp(award,0,0,.557,.932,gold);
 for(let f of pair)cube(award,.631*f,-1.66,-.09,.835,2.48,.16,teal).rotation.z=f*.264;
 const ribbon=batch(award);live.add(ribbon);
 const bulb=ov(live,X-14.97,13.12,Z,.35,.918,.918,flat(0xfff5ac));
 const spot=group(live,ox,2.91,-6);
 const ray=new T.CylinderGeometry(5.6,.55,29.12,20,1,true);
 const glow=mesh(live,ray,new T.MeshBasicMaterial({transparent:true,opacity:.079,depthWrite:false,color:0xffed9c,side:T.DoubleSide}),-117.64,8.11,-6.5);
 glow.quaternion.setFromUnitVectors(up,V(27.13,10.21,0).normalize());
 const glint=ov(spot,0,0,0,2.43,2.53,1.01,new T.MeshBasicMaterial({transparent:true,opacity:.21,depthWrite:false,color:0xffd055}));
 // Small brass pin at player height, next to the family picture upstairs.
 const px=-89,pz=-11.13;
 h.b(px,56.28,pz,6.1,7.76,.65,leather,false);h.b(px,56.28,pz+.38,5.69,7.34,.21,white,false);
 coin(g,px,57.57,pz+.716,.276,.721,gold);
 let spin=0,phase=0;
 const has=()=>h.get('spoke28'),placed=()=>h.get('medal28'),power=()=>h.get('dynamo28');
 h.tick((dt,t,pos)=>{
  if(spin>0){spin-=dt;phase+=dt*min(9,spin*2)}
  hubs[1].rotation.z=phase*.27;hubs[0].rotation.z=phase;crank.rotation.z=phase*.4;
  bulb.visible=!!power();glow.visible=spot.visible=!!power()&&!has()&&!placed();
  ribbon.visible=!has()||!!placed();
  if(placed()){ribbon.position.set(px,56.93,pz+1.07);ribbon.rotation.y=0}
  else {ribbon.position.set(ox,3.1,-6.36);ribbon.rotation.y=.24*sin(t*2.4)}
  glint.scale.x=2.42+.34*sin(t*3)
 });
 const task='A ribbon in the dust';
 h.action(X-2,1.89,-2.62,'Spin the pedal',()=>{
  h.set('dynamo28');spin=7;sfx('chirp:whistle');
  h.toast('The lamp still works!',has()?'Elsie rode this bike in her first race.':'Something shines beneath the old crate.')
 },5.34);
 h.action(ox,1.75,-3.76,'Unfold the ribbon',()=>{
   if(!power())return h.say('A glint of brass','A knot is caught on a nail. I could free it if I had a light. Is that a pedal over there?');
   h.set('spoke28');h.say('Elsie’s first race','“I came in last. Dad said finishing counted. He made me this prize.” The pin on the back fits a little frame upstairs, above the bicycle.')
 },5.41,()=>!has()&&!placed());
 h.action(px,53.8,-9.16,'Pin up the ribbon',()=>{
  if(!has())return h.say('An empty frame','“First race, age six.” I wonder where her ribbon went.');
  h.win('medal28',task,865)
 },5,()=>!placed());
 h.task('medal28',task,()=>has()?'Find the empty frame one floor above the bicycle.':power()?'Follow the beam and look under the crate.':'Can you get a light from the old red bike in the left passage?',X-2,1.5,-2);
 h.tasks.at(-1).route=()=>has()?h.world(px,53.89,-9.16):power()?h.world(ox,1.69,-3.82):h.world(X-2,1.98,-2.5)
}

// The aviator's salvaged post-office tube. The house was fitted with a pair
// of copper receivers. A pressure cycle gives an old test capsule one last trip.
function fly28(h){
 if(h.role!=='pilot')return;
 const g=h.g,C=0xce6941,M=0xffca63,N=0x203452,D=0x142237,I=0xfff6d8,A=0x51cbc7,R=0xe64937,
  key='aerotube28',title='The pressure drop',won=()=>!!h.get(key);
 let charge=0,phase=0,last=-3;
 const running=()=>!!phase&&charge>time,ready=()=>time-last>.57;
 const pulse=(x,y,z)=>{spark(h.world(x,y,z),18,M,4);sfx('chirp:whistle')};
 const disk=(x,y,z,r,d,c,n=20)=>{let a=cyl(g,x,y,z,r,d,c,n);a.rotation.x=pi/2;return a};
 const tube=(x,y,z,r,d,c,n=18)=>cyl(g,x,y,z,r,d,c,n);
 const band=(x,y,z,r,c)=>tube(x,y,z,r,.42,c,24);
 const fixtures=[];
 for(let floor of [0,1]){
  const y=52*floor,X=86,Z=7.6,col=floor?R:A,dir=floor?-1:1;
  h.shade(X,y+.01,Z,15,12,.62);
  // The trunk enters the slab through a flanged collar. The upstairs cap
  // is a raised cylinder. Both doors stay low enough to use on foot.
  tube(X,y+6.42,Z,3.88,12.8,C,28);
  h.box(X,y+6.5,Z,7.18,13,7.15);
  for(let [t,r,c] of [[.41,4.25,N],[.94,4.19,M],[9.71,4.12,M],[10.32,4.06,N],[12.78,4.11,M]]){
    band(X,y+t,Z,r,c)
  }
  for(let k of [-1,1]){
    h.b(X+k*3.36,y+5.34,Z-1.83,.61,8.24,.73,N,false);
    for(let t of [1.72,9.02])disk(X+k*3.36,y+t,Z-2.29,.32,.29,M,10)
  }
  if(!floor){
   tube(X,y+31.34,Z,2.41,37.31,C,24);
   h.box(X,y+31.34,Z,4.63,37.31,4.63);
   for(let t of [13.43,18,27,36,45,49.62]){
    band(X,y+t,Z,t>49?3.49:2.81,N);band(X,y+t-.48,Z,2.73,M)
   }
   for(let n=0;n<3;n++){
    let t=y+22.43+9*n;
    h.b(X,t,5.21,.89,6.72,.32,N,false);
    h.b(X,t,5,.48,6.32,.15,A,false)
   }
  }else{
   tube(X,y+13.47,Z,3.31,1.34,N);
   tube(X,y+14.19,Z,1.88,.26,M);
   h.box(X,y+13.68,Z,5.58,1.23,5.68)
  }
  // Cobalt inner enamel, brass rivets, deep mouth and cushioned running board.
  disk(X,y+4.77,4.47,3.52,1.43,N,28);
  disk(X,y+4.77,3.71,3.24,.55,M,28);
  disk(X,y+4.77,3.411,2.89,.14,D,28);
  for(let i=0;i<8;i++){
   let a=i*pi/4;
   disk(X+3.07*cos(a),y+4.77+3.07*sin(a),3.379,.129,.15,C,8)
  }
  for(let n=0;n<2;n++)for(let s of [-1,1]){
    const b=h.b(X+.64*s,y+4.77+dir*(n*1.19-.97),3.268,1.87,.53,.149,col,false);
    b.rotation.z=-s*dir*.63
  }
  h.b(X,y+.44,3.31,6.24,.86,3.02,N);
  h.b(X,y+.89,3.19,5.95,.124,2.49,col);
  for(let j of [-1,0,1])h.b(X,y+.972,3.23+j*.64,5.33,.071,.131,I,false);
  // A separate control cabinet is joined to the receiver by rigid copper
  // supply lines running along the baseboard, clear of the corridor.
  const U=floor?72:100;
  for(let t of [1.91,3.21]){
    tube(X+7*dir,y+t,10.68,.29,14,C,10).rotation.z=pi*.5;
    for(let q of [4,9])tube(X+q*dir,y+t,10.68,.39,.45,M,12).rotation.z=pi*.5
  }
  h.shade(U,y+.01,8.51,12,10,.52);
  roundBox(g,U,y+4.52,8.93,7,9,5,N,.47);h.box(U,y+4.52,8.93,7,9,5);
  h.b(U,y+.42,8.94,7.58,.81,5.58,C);
  h.b(U,y+9.12,8.91,7.52,.47,5.47,M);
  disk(U,y+6.08,6.21,2.44,.66,C);
  disk(U,y+6.08,5.826,2.14,.17,I);
  for(let n=-5;n<=5;n++){
    let a=.41*n;
    h.b(U+1.79*sin(a),y+6.08+1.79*cos(a),5.71,.153,.41,.109,n>2?R:N,false).rotation.z=-a
  }
  const needle=group(h.live,U,y+6.08,5.574);
  cube(needle,0,.59,0,.19,1.98,.16,R);
  disk(U,y+6.08,5.469,.31,.31,N,12);
  disk(U,y+2.31,6.09,1.24,.91,M);
  const lamp=mesh(h.live,unit27(14,8),flat(0x80ffb5),U,y+2.31,5.48);
  lamp.scale.set(1.019,1.019,.43);disk(U,y+2.31,5.44,.91,.43,col);
  fixtures.push({needle,lamp});
  h.action(X,y+1.53,1.62,floor?'Ride down':'Ride upstairs',()=>{
   last=time;const goingUp=!floor;
   // Cover the camera cut on the same frame, never keep game state in a
   // timeout. The transition ignores touch and aborts safely on navigation.
   const view=document.createElement('div');
   if(view.animate){
    view.style.cssText='position:absolute;inset:0;z-index:4;pointer-events:none;background:repeating-radial-gradient(circle,#0f1732 0 4vmax,#1b3245 5vmax 9vmax,#c9754d 9.15vmax 10vmax,#ffcf65 10.25vmax 10.45vmax,#213853 10.7vmax 13vmax)';
    document.body.appendChild(view);
    let anim=view.animate([{transform:'scale(1)',opacity:1},{transform:'scale(2.2)',opacity:1,offset:.57},{transform:'scale(3.2)',opacity:0}],{duration:458,easing:'ease-in'});
    anim.onfinish=anim.oncancel=()=>view.remove()
   }
   sfx('pad');
   h.jump(X,52-y+.08,-.74,goingUp?-pi*.5:pi*.5);
   if(goingUp&&running()){phase=2;h.toast('Capsule arriving!','Pull the green release straight ahead.')}
  },4.74,ready)
 }
 h.action(100,1.54,4.4,'Pump the bellows',()=>{
   charge=time+15;phase=1;pulse(100,2.18,5);
   h.toast('15 seconds of air','Ride the copper tube and catch the capsule at the upper gauge.')
 },4.49,()=>!won()&&!running());
 h.action(72,53.5,4.4,'Release the capsule',()=>{
   if(phase!==2||!running()){h.say('The last flight','A brass capsule is wedged below. Charge the bellows beside the downstairs tube and ride up before the air runs out.');return}
   phase=0;h.win(key,title,735);pulse(72,54,5)
 },4.49,()=>!won());
 // Delivery leaves a photograph of the first flight in the upper tray.
 h.b(72,53.25,5.31,5.77,.37,2.31,C);
 const card=group(h.live,72,53.53,4.55);
 cube(card,0,.09,0,3.87,.19,1.98,I);
 cube(card,0,.206,0,3.45,.08,1.71,A);
 cube(card,0,.278,0,2.38,.08,.31,R);
 cube(card,.39,.321,0,.36,.06,1.36,I);
 const foil=new T.Group();
 cube(foil,0,0,.06,.078,.065,1.62,M);
 for(let j=0;j<5;j++)for(let k of [-1,1]){
   const len=.466-.083*Math.abs(2-j);
   cube(foil,len*.32*k,0,-.51+.23*j,len,.068,.136,M).rotation.y=k*.77
 }
 const clip34=batch(foil);card.add(clip34);clip34.position.set(-1.44,.361,-.02);clip34.rotation.y=-.21;
 clip34.visible=!h.get('foil34');
 card.visible=won();
 h.action(72,53.5,4.1,'Read the flight log',()=>h.clip34(),4.33,won);
 h.tick((dt,t,p)=>{
   if(phase&&t>=charge){
    phase=0;h.toast('A soft hiss…','Try the bellows downstairs again. The shortcut stays open.')
   }
   card.visible=won();clip34.visible=!h.get('foil34');
   for(let j=0;j<2;j++){
    const f=fixtures[j];
    f.needle.rotation.z=won()?-.49:phase?1.87-3.78*clamp((charge-t)/15,0,1):1.87;
    f.lamp.visible=won()||(j===0?!phase:phase===2)&&sin(t*6)>.08
   }
 });
 h.task(key,title,()=>!running()?'Charge the bellows in the downstairs east hall. Send the stuck flight log upstairs.':phase===1?'Ride the tube upstairs. '+Math.ceil(charge-time)+' seconds left.':'Press the release by the upper gauge. '+Math.ceil(charge-time)+' seconds left.',100,1.5,4.4);
 h.tasks[h.tasks.length-1].route=()=>!running()?h.world(100,1.5,4.4):phase===1?h.world(86,1.5,1.62):h.world(72,53.5,4.4)
}

// Places where the grown-ups left something behind. These are fixtures you
// can actually play with. Only the currently loaded address builds its props.
function life28(h){
 const {role,g,live}=h,F=family26[role];
 const ink=0x233049,red=0xda493a,milk=0xffedcf,wood=0x97533a,gold=0xf2b048,iron=0x483744,teal=0x188582;
 const pair=[-1,1],glow=flat(0xffe1a4);
 const ell=(p,x,y,z,w,t,d,c)=>{let a=mesh(p,unit27(12,8),c,x,y,z);a.scale.set(w,t,d);return a};
 const wheel=(p,x,y,z,r,d,c,n=20)=>{let a=cyl(p,x,y,z,r,d,c,n);a.rotation.x=pi/2;return a};
 const pipe=(p,a,b,t,c)=>rod12(p,a,b,t,c);
 if(role==='racer'){
   return
 }
 if(!F)return;
 const [cx,into]=({tea:[89,1],train:[-89,1],bakery:[89,-1],clock:[-89,-1],nursery:[-89,1]})[role];
 const p=(x,y,z)=>[cx+x*into,y,into*(z-7.24)];
 const branch=root=>{let q=group(root,...p(0,0,0));q.rotation.y=into<0?pi:0;return q};
 const m=branch(g),active=branch(live),C=F[2],V2=F[4],D=F[3];
 const B=(x,y,z,w,t,d,c,hit=false)=>{if(hit)solid(x,y,z,w,t,d);return cube(m,x,y,z,w,t,d,c)};
 const solid=(x,y,z,w,t,d)=>h.box(...p(x,y,z),w,t,d);
 const spot=(x,y,z,label,fn,test=()=>true,r=4.79)=>h.action(...p(x,y,z),label,fn,r,test);
 const cylm=(x,y,z,r,t,c,rr=r)=>cyl(m,x,y,z,r,t,c,18,rr);
 const shadow=(x,z,w,d)=>h.shade(...p(x,.033,z),w,d,.62);
 const oval=(...a)=>ell(m,...a);
 const on=(x,y,z,width=4,depth=4)=>{let a=player.x-6000,b=player.z-6000;return abs(a-cx-x*into)<width/2&&abs(b-into*(z-7.24))<depth/2&&abs(player.y-y)<1.65};
 const trunk=(x,z,w,top,c)=>{
  shadow(x,z,w+5,12);
  B(x,top*.5,z,w,top,7.71,c,true);B(x,top*.72,z,w+.14,.28,7.96,ink);
  for(let k of pair){B(x+k*w*.31,top/2,z,.95,top+.11,8.08,wood);B(x+k*w*.31,top*.76,z+4.11,1.46,1.33,.29,gold)}
  B(x,top*.597,z+4.28,3.89,.517,.58,iron);
  for(let k of pair)B(x+k*1.92,top*.654,z+4.28,.484,.78,.534,gold)
 };
 function foot(x,z,ht,c){
   for(let k of pair){B(x+k*4,.68,z,1.14,1.36,5.76,wood,true);B(x+k*4,ht/2,z,1.09,ht,1.17,wood,true)}
   B(x,ht-.51,z,11,1.02,7.21,c,true)
 }
 function bird(parent,c){
  const toy=group(parent);
  ell(toy,0,0,0,1.49,1.31,1.89,c);ell(toy,0,.85,1.149,1.17,1.1,1.07,c);
  ell(toy,0,.51,1.98,.67,.25,.541,gold);
  for(let s of pair){
   ell(toy,s*.481,1.13,2.094,.141,.198,.138,ink);
   ell(toy,s*1.29,0,-.35,.61,.83,1.32,D);
   cube(toy,s*.468,-1.09,.57,.54,.48,1.02,gold)
  }
  cube(toy,0,.17,-1.87,1.21,.45,2.3,c).rotation.x=.37;
  return toy
 }
 if(role==='tea'){
  // A brass conservatory cage, with an unlatched hinged door and a tin canary.
  const cx0=-4;
  foot(cx0,0,5.9,C);shadow(cx0,0,18,13);
  for(let [y,r,t,k] of [[6.5,5.24,1.33,iron],[7.21,5.47,.35,gold],[7.63,5.27,.57,C]])cylm(cx0,y,0,r,t,k);
  solid(cx0,6.92,0,9.96,2.04,9.93);
  for(let i=0;i<16;i++){
    const a=tau*i/16,x=4.87*sin(a),z=4.87*cos(a);
    cylm(cx0+x,abs(x)<3&&z>0?17.44:13.69,z,.11,abs(x)<3&&z>0?3.89:11.48,gold);
    if(!(abs(x)<3&&z>0))solid(cx0+x,13.72,z,.31,11.58,.31);
    pipe(m,[cx0+x,19.4,z],[cx0+x*.64,22.73,z*.64],.13,gold);pipe(m,[cx0+x*.64,22.73,z*.64],[cx0,24,0],.13,gold)
  }
  for(let y of [15.48,19.27])ring(m,cx0,y,0,4.87,.213,gold).rotation.x=pi/2;
  ring(m,cx0,24.94,0,1.036,.181,gold);
  B(cx0,11.86,.1,9.59,.42,.588,wood,true);
  const canary=bird(active,0xffb90f);trunk(11,0,13,5.3,teal);
  let singing=-100;
  spot(cx0,9.2,1.3,'Wind the canary',()=>{singing=time;h.toast('A little detour','She likes the smell of tea leaves.');sfx('chirp:whistle')});
  h.pad(...p(-4,0,9.1),25);
  h.tick((dt,t)=>{const u=clamp((t-singing)/6,0,1),q=.5-.5*cos(tau*u);canary.position.set(cx0+q*15,13.4+sin(q*pi)*3-6.67*q,6*sin(q*pi));canary.rotation.y=sin(t*3)*.21;canary.rotation.z=.16*sin(t*17)*sin(u*pi)})
 }else if(role==='train'){
  // A boot scraper and a parcel trolley left at the end of a shift.
  for(let s of pair){
   B(14*s,10,-.5,.74,18,.74,wood,true);wheel(m,14*s,1.57,2.12,1.52,.92,ink);wheel(m,14*s,1.57,2.66,.72,.26,gold);
   pipe(m,[14*s,13,-.52],[14*s,4,3],.372,gold)
  }
  B(0,3,0,30,1.21,7.64,C,true);B(0,18.82,-.52,29,.71,.71,gold);
  for(let i=0;i<6;i++)B(-12+i*4.79,3.64,0,4.61,.12,7.42,wood);
  solid(-5,7.75,-.37,14.6,8.21,6);B(-5,7.75,-.37,14.6,8.21,6,0xdd9752);
  for(let k of pair)B(-5+4*k,7.75,-.37,1,8.31,6.23,0xffebc5);
  B(-5,7.83,2.73,5.21,3.42,.158,milk);
  for(let i=0;i<3;i++)B(-5,7.2+i*.58,2.84,2.76,.19,.046,ink);
  const engine=new T.Group();critter27(h,engine,red,1);let q=batch(engine);active.add(q);q.scale.setScalar(1.42);
  let start=-99;
  spot(9,2,5.86,'Send the engine',()=>{sfx('chirp:whistle');start=time;h.toast('Special delivery','A tiny train of its own.')});
  h.tick((dt,t)=>{let u=clamp((t-start)/5.63,0,1);q.position.set(11*cos(tau*u),.12,5.82);q.rotation.y=sin(tau*u)>0?-pi*.5:pi*.5});
  trunk(24,0,13,6.42,red);
 }else if(role==='clock'){
  // Mantel clock liberated from its case. A sliding cuckoo on a bellows.
  shadow(0,0,29,14);B(0,7.61,0,22,15.22,7.4,wood,true);
  B(0,1.02,0,23.16,2.04,7.9,iron,true);B(0,15.7,0,24,1.08,8.32,iron,true);
  for(let s of pair){
   B(5.7*s,8,3.82,9.84,11.37,.51,C);
   B(5.7*s,8,4.12,8.72,10.33,.29,D);oval(2*s,8.9,4.49,.438,.438,.438,gold);
   for(let i=0;i<3;i++)cylm(8*s+i*s,17.23,0,.391,1.87+i*.69,gold)
  }
  B(0,21.56,0,11,10.93,5.39,teal,true);wheel(m,0,21.72,2.95,4.66,.58,gold);wheel(m,0,21.72,3.29,4.18,.33,milk);
  for(let j=0;j<12;j++)wheel(m,3.43*sin(j*pi/6),21.72+3.43*cos(j*pi/6),3.55,.209,.163,ink);
  B(0,21.75,3.65,2.71,3.23,.23,ink);const toy=bird(active,red);
  for(let k of pair)B(k*3.31,27,0,8.42,1.35,7.17,wood).rotation.z=-k*.493;
  let when=-60;const pull=-7;
  pipe(m,[pull,15.55,4.98],[pull,3.11,4.98],.11,gold);oval(pull,2.84,4.98,.84,1.14,.84,gold);
  spot(pull,1.71,6,'Pull the brass chain',()=>{when=time;sfx('chirp:whistle');h.toast('One hour early','He always liked a head start.')});
  h.tick((dt,t)=>{let q=clamp((t-when)/4,0,1);toy.position.set(0,21.74,5.87+.46*sin(6*t));toy.visible=q<1;toy.rotation.z=sin(t*6)*.32});
 }else if(role==='nursery'){
  // A running desk fan blows the pinwheels on a child's rainy-day project.
  foot(0,0,5.32,wood);shadow(0,0,17,14);
  B(0,6.43,0,9.67,2.21,6.9,C,true);B(0,11,-1.2,2.49,9.7,2.4,teal,true);
  for(let r of [5.82,6.2,6.53])ring(m,0,14.7,.64,r,.19,C);
  for(let s of pair)for(let i=0;i<8;i++)pipe(m,[0,14.7,.64+s],[6.28*cos(i*pi/4),14.7+6.28*sin(i*pi/4),.64+s],.088,ink);
  solid(0,14.7,0,12,12,2.93);
  const blades=group(active,0,14.7,.66);let start=-30;
  for(let j=0;j<4;j++){
   const a=j*pi/2;ell(blades,3.31*cos(a),3.31*sin(a),0,2.48,1.29,.24,V2).rotation.z=a+.22
  }
  wheel(m,0,14.7,1.91,1.24,.77,gold);
  const spins=[];
  for(let s of pair){
   trunk(s*15,0,12,5,D);B(s*15,8.17,0,.36,6.38,.36,wood);
   const pin=group(active,s*15,11.54,.39);spins.push(pin);
   for(let i=0;i<4;i++){
    let a=i*pi/2;cube(pin,1.47*cos(a),1.47*sin(a),0,2.74,1.68,.24,[red,C,gold,milk][i]).rotation.z=a-.51
   }
   wheel(pin,0,0,.17,.43,.46,gold)
  }
  spot(0,2,4,'Switch on the fan',()=>{start=time;sfx('button');h.toast('Gust coming!','Stand in front of the fan.')});
  h.tick((dt,t)=>{let q=clamp((start+9-t)*.61,0,1);blades.rotation.z+=dt*11*q;for(let p of spins)p.rotation.z+=dt*7*q;
   if(q&&on(0,0,9,9,6)&&!ride&&grounded){vel.y=34;grounded=false;sfx('chirp:whistle')}
  });
 }else if(role==='bakery'){
  // A confectioner's balance. Press the spring-loaded test weight down.
  shadow(0,0,31,14);B(0,1.11,0,28,2.22,8,C,true);B(0,2.44,0,29,.51,8.43,wood,true);
  B(0,10.46,-1.86,2.77,15.52,2.14,teal,true);
  let beam=group(active,0,14.51,0),trays=[],start=-20;
  cube(beam,0,0,0,23.44,.96,1.06,gold);
  wheel(m,0,14.51,.77,2.62,.61,C);wheel(m,0,14.51,1.11,1.63,.213,gold);
  for(let s of pair){
   let pan=group(active);trays.push(pan);cyl(pan,0,0,0,4.357,1.347,gold,22,3.122);
   for(let k of pair)pipe(pan,[k*4,.27,0],[0,7,0],.126,gold);
   if(s<0)cyl(pan,0,2.13,0,1.72,2.89,iron,14,2.53);
   else for(let k=0;k<5;k++)ell(pan,(k%2?1:-1)*(k===4?.07:1.24),1.63+Math.floor(k/2)*.99,cos(k*2),1.3,.76,1.17,k%2?D:0xb85625)
  }
  spot(0,2,5,'Test the scales',()=>{start=time;sfx('button');h.toast('One bun short','Somebody had a midnight snack.')});
  h.tick((dt,t)=>{let e=t-start,a=.14+.37*sin(e*5)*Math.exp(-e*.63);beam.rotation.z=a;trays.forEach((q,i)=>{let x=i?10:-10;q.position.set(x*cos(a),7.51+x*sin(a),0)})})
 }
}

// Back gardens share the house origin. Each landing is inside the rear
// threshold, beyond the swing of the leaf. Pavement, floor and mat heights
// are stepped along their edge; no coplanar turf under the stone faces.
