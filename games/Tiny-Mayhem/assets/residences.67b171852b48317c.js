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
 if(!home26||waiting18)return;
 let dest=approach26(home26,side&&!home26.court),court=home26.court;
 fresh26();
 afterLoad18=()=>{warp(...dest);pitch=.049;lookTime=3.1;humanGrace18(6);toast(court?'Buttercup Court':'Finch Lane','Back outside',3,1.9)};
 startLoad18(court,true)
}
function address26(h,p){
 let x=p.x-6000,z=p.z-6000;
 if(abs(x)>38.7&&abs(z)>12.7)return (p.y>49?4:0)+(x>0?1:0)+(z>0?2:0);
 return -1
}
function roomName26(h,p){
 const i=address26(h,p);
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
   const [a,b]=blueprints28[h.role][i];part.portals=[plane(39,61,3.1,a*.5+2.7)];if(b)part.portals.push(plane(94,13,b*.5+2.7,3.1));part.sx=sx;part.sz=sz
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
     let s=t*.57+j*2.09;
     let x=(j===1?10:-10)+12*sin(s),z=(j===0?83:j===1?49:72)+6*sin(s*2);
     if(j===2&&h.role==='racer'){x=-25.11+2.54*sin(s*2);z=64+18*sin(s)}
     m.position.set(x,(j===2?52:0)+.12+.08*abs(sin(12*t)),z);
     m.rotation.y=j===2&&h.role==='racer'?atan2(5.08*cos(s*2),18*cos(s)):atan2(12*cos(s),12*cos(s*2));key.rotation.y=4*t;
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
 card.visible=won();
 h.action(72,53.5,4.1,'Read the flight log',()=>h.say('First solo flight','“June flew over the stairs today. I caught the plane at the landing. She swears there was a tiny pilot waving at her.”'),4.33,won);
 h.tick((dt,t,p)=>{
   if(phase&&t>=charge){
    phase=0;h.toast('A soft hiss…','Try the bellows downstairs again. The shortcut stays open.')
   }
   card.visible=won();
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

function* bakeHome26(h){
 yield* mansionShell26(h);
 yield;
 mice26(h);
 h.action(0,1.4,122,h.court?'Back to Buttercup':'Back to Finch Lane',()=>outside26(false),7.1);
 if(!h.court)h.action(148,1.4,0,'Squeeze through',()=>outside26(true),5.8);
 if(h.role==='racer')bike28(h);
 if(h.role==='pilot')fly28(h);
 life28(h);
 yield;
 if(h.court)yield* courtRooms26(h);
 else if(h.air)yield* airRooms26(h);else yield* bellsRooms26(h);
 if(h.pin&&!h.tasks.some(a=>a.id===h.pin&&!h.get(a.id)))h.pin=null;
 for(let part of h.parts){
   yield;
   const geo=yield* batch18(part.g,false,part.i<0?58:80);
   part.holder.add(geo,part.live);part.g.clear();part.g=null;
   h.baked=(h.baked||0)+1;
 }
 h.g=h.live=null
}
function insideTick26(dt){
 let h=home26,p=h.pos();
 if(p.y< -15||p.y>115||abs(p.x)>153||abs(p.z)>128){h.jump(...h.spawn);p=h.pos()}
 for(let cb of h.ticks)cb(dt,time,p);
 for(let o of h.targets){
   if(!o.alive&&time>o.until){o.state=0;o.alive=true}
   o.obj.visible=o.alive&&player.distanceToSquared(o.center)<157*157
 }
}
function insideFrame26(){
 const h=home26,p=h.pos();
 const dark=night;
 scene.fog.color.setHex(dark?0x384969:0xffedd4);scene.fog.density=dark?.0044:.00262;
 renderer.setClearColor(dark?0x151f3f:0x85c9f5);
 sky.color.setHex(dark?0xbbbdf5:0xfffaff);sky.groundColor.setHex(dark?0xc982a3:0xffc097);sky.intensity=dark?1.24:1.74;
 sun.color.setHex(dark?0xffbd8a:0xffe9c2);sun.intensity=dark?1.24:2.26;
 fill.color.setHex(dark?0x8896ff:0xa7d4ff);fill.intensity=dark?.5:.61;
 for(let r of rides)r.obj.visible=r===ride||ownsRide13(r.i)&&r.obj.position.x>5000&&r.obj.position.distanceToSquared(player)<23800;
 // At an open landing both storeys are visible. Within enclosed rooms the other
 // storey is occluded by a continuous slab. Keep a wide margin around doors.
 const room=address26(h,player),enclosed=room>=0&&abs(p.z)>27&&abs(p.x)>52;
 for(let part of h.parts){
  let i=part.i;if(i<0)continue;
  
  const higher=i>=4;
  part.holder.visible=!(enclosed&&higher!==(p.y>49))
 }
}
function pin26(h,id){h.pin=id;h.set('_pin',id||0)}
function current26(h){
 if(h.roomPin!=null){let i=h.roomPin;if(i===address26(h,player))h.roomPin=null;else return {title:h.names[i],text:i<4?"Downstairs":"Upstairs",p:L17(i%2?46:-46,i>=4?53:1,i%4<2?-61:61)}}
 let a=h.tasks.find(o=>h.pin===o.id&&!h.get(o.id));
 if(!a)return {title:h.name,text:'Open Missions to choose a lead, or Map to see both floors.',p:null};
 let p=a.route?a.route():a.id==='windup'?h.mice.find(o=>o.alive)?.center||a.p:a.p;
 return {...a,text:typeof a.hint==='function'?a.hint():a.hint,p}
}
function hud26(){
 const h=home26,n=h.tasks.filter(a=>h.get(a.id)).length,total=h.tasks.length,task=current26(h);
 $('taskName').textContent=task.title;$('taskNow').textContent=n+'/'+total;$('progress').style.width=100*n/total+'%';
 if(!task.p)return null;
 if(h.stairs.length&&(player.y<3&&task.p.y>=51.9||player.y>=51.9&&task.p.y<51.9)){
   let stair=h.stairs[player.y<51.9?0:h.stairs.length-1];
   const landing=V(stair.x,stair.y,stair.z).addScaledVector(V(stair.dx,stair.h/stair.len,stair.dz),player.y<51.9?0:stair.len);
   if(landing.distanceToSquared(player)>24)return landing
 }
 return task.p.distanceToSquared(player)>16?task.p:null
}
// An enclosed room has two real door openings. Use the same camera frustum as
// the tiled geometry and err on the side of keeping a whole room at thresholds.
function portal29(view,x,y,z,upper,r,k){
 const u=view.min.x-6000,v=view.max.x-6000,a=view.min.z-6000,b=view.max.z-6000;
 if(k===0?x*r.sx>43:z*r.sz>17)return false;
 if(!clipper11.intersectsBox(view))return false;
 if(upper?y>=48:y<=54)return true;
 const e=upper?50:52,t0=(e-y)/((upper?97:-1)-y),t1=(e-y)/((upper?51:45)-y);
 let X0=x+(u-x)*(u<x?t1:t0),X1=x+(v-x)*(v>x?t1:t0);
 let Z0=z+(a-z)*(a<z?t1:t0),Z1=z+(b-z)*(b>z?t1:t0);
 return X0<25&&X1> -25&&Z0<25&&Z1> -101||X0<20&&X1> -20&&Z0<90&&Z1>38
}
function visible26(h){
 const x=camera.position.x-6000,z=camera.position.z-6000,y=camera.position.y;
 const inWing=abs(x)>42.5&&abs(z)>16.5;
 for(let r of h.parts)if(r.i>=0){
  const upper=r.i>=4,inside=x*r.sx>35&&z*r.sz>9&&y>(upper?48:-5)&&y<(upper?110:55);
  if(h.role==='racer'){
   const hidden=abs(x)<9.44&&z> -98.16&&z< -61.4&&y<20;
   r.holder.visible=!hidden&&(inside||portal29(r.portals[0],x,y,z,upper,r,0)||r.portals.length>1&&portal29(r.portals[1],x,y,z,upper,r,1));
   continue
  }
  const atrium=false;
  const behindSlab=!atrium&&(upper?y<48:y>55)&&(inWing||x*r.sx>27||z>26&&r.sz===1||z< -104&&r.sz<0);
  r.holder.visible=inside||!behindSlab&&(r.portals.some(v=>clipper11.intersectsBox(v)))
 }
}

// A folded, address-specific floor guide. Markers are optional and use real room doors.
let porchRoute26=0;
function residenceButton26(n){
 const info=residence26(n);
 if(!info)return '';
 return '<button class="houseFind26" data-act="visitFind'+n+'">'+(porchRoute26===n?'Hide entrance':(info.court?'Side door':'House door'))+'</button>'
}
function porchHUD26(){
 const info=residence26(porchRoute26);
 if(!info||isCourt18()!==info.court){porchRoute26=0;return}
 let p=V(...approach26(info));p.z+=info.court?0:info.air?6:-7;
 if(info.court)p.x+=(info.lot<3?1:-1)*4;
 if(player.distanceToSquared(p)<18){porchRoute26=0;return}
 $('taskName').textContent=info.name;$('taskNow').textContent='Nº'+info.num;$('progress').style.width='100%';
 return p
}
function stamp26(kind){
 let paths=['M4 20V8L15 2 26 8V27H4Z M13 26V16H19V26','M3 6H11V12H18V18H25V25H3Z','M8 26V3L26 9L8 16','M15 2L19 10L28 11L21 18L23 27L15 23L7 27L9 18L2 11L11 10Z','M2 14L11 23L28 6','M7 3H23V27H7ZM17 16H19','M4 7L11 4L19 7L26 4V23L19 26L11 23L4 26ZM11 4V23M19 7V26'];
 return '<svg viewBox="0 0 30 30" aria-hidden="true"><path d="'+paths[kind]+'" fill="'+(kind===4?'none':kind===3?'#ffcf20':'#fff1d6')+'" stroke="#101d3b" stroke-width="2.7" stroke-linejoin="round" stroke-linecap="round"/></svg>'
}
function tag26(h,view){
 const btn=(a,t)=>'<button data-act="visit'+a+'">'+t+'</button>',n=h.tasks.filter(t=>h.get(t.id)).length;
 return '<div class="tags26"><b>'+stamp26(0)+safe16(h.name)+' <em>'+n+' / '+h.tasks.length+'</em></b>'+
 (h.pin||h.roomPin!=null?btn('Off','Unpin'):'')+btn(view?'Book':'Map',stamp26(view?3:6)+(view?'Missions':'Floors'))+
 btn('Street',stamp26(5)+'Outside')+'</div>'
}
function atlas26(h){
 const here=address26(h,player),target=h.pin?current26(h).p:null,at=target?address26(h,target):h.roomPin,
 row=(index)=>{
   const loc=index===here,on=index===at,num=h.tasks.filter(a=>address26(h,a.p)===index&&h.get(a.id)).length;
   return '<button data-act="visitRoom'+index+'" class="'+(on?'aim26 ':'')+(loc?'you26':'')+'"><span>'+safe16(h.names[index])+'</span>'+
   (loc?'<small>● You are here</small>':on?'<small>⚑ Tracking</small>':num?'<small>★ '+num+' solved</small>':'')+'</button>'
 };
 const level=(i)=>'<section><strong>'+(i?'Upstairs':'Downstairs')+'</strong><div class="plan26">'+row(i)+'<div>'+stamp26(1)+'</div>'+row(i+1)+row(i+2)+'<div>'+(here<0&&(player.y>49)===!!i?'<b>●</b>':i?'✦':stamp26(5))+'</div>'+row(i+3)+'</div></section>';
 return '<article class="atlas26">'+tag26(h,true)+'<main>'+level(0)+level(4)+'</main><footer>Tap a room for directions &nbsp; • &nbsp; '+safe16(roomName26(h,player))+'</footer></article>'
}
function journal26(h){
 let items=h.tasks.map((a,j)=>({a,j,done:h.get(a.id),unlocked:a.available(),pin:h.pin===a.id}));
 const rank=b=>b.done?4:b.pin?0:!b.unlocked?3:address26(h,b.a.p)===address26(h,player)?1:2;
 return '<article class="atlas26">'+tag26(h,false)+'<div class="book26">'+items.sort((a,b)=>rank(a)-rank(b)).map(({a,j,done,unlocked,pin})=>{
  let room=roomName26(h,a.p),hint=typeof a.hint==='function'?a.hint():a.hint;
  return '<button data-act="visitQuest'+j+'" '+(done?'disabled class="solved26"':pin?'class="aim26"':'')+'>'+stamp26(done?4:pin?2:3)+'<div><strong>'+safe16(a.title)+'</strong><em>'+safe16(room)+(done?' &nbsp; • &nbsp; Solved':pin?' &nbsp; • &nbsp; Tracking':'')+'</em>'+(done?'':'<span>'+safe16(hint)+'</span>')+'</div></button>'
 }).join('')+'</div></article>'
}
function visitAction26(a){
 if(!a.startsWith('visit')){
  if(porchRoute26&&/^(laneGo|laneOff|laneFly|courtHint|courtWalk|courtOff|laneHome)/.test(a))porchRoute26=0;
  return false
 }
 let h=home26,n=Number(a.replace(/\D/g,''));
 if(a.startsWith('visitFind')){
   resume();roadPin18=0;route17=-1;courtPin18='';porchRoute26=porchRoute26===n?0:n;
   if(porchRoute26)toast(residence26(n).name,n>30?'Follow the outside wall to the side door.':n===25?'Use the mail slot from the teal door’s mat.':'Stand on the red door’s mat to use the mail slot.',5,3.6);
   return true
 }
 if(!h)return true;
 if(a==='visitMap'||a==='visitBook'){openMenu(a==='visitMap'?5:0);return true}
 resume();
 if(a==='visitStreet'){outside26();return true}
 h.roomPin=null;
 if(a.startsWith('visitQuest')){
   let t=h.tasks[n];pin26(h,h.pin===t.id?null:t.id);
   if(h.pin){h.toast(t.title,current26(h).text);return true}
 }else{
   pin26(h,null);
   if(a.startsWith('visitRoom')){
    if(n===address26(h,player)){h.toast(h.names[n],'You’re here!');return true}
    h.roomPin=n;h.toast(h.names[n],n<4?'Downstairs':'Upstairs');return true
   }
 }
 h.toast('Route cleared','Explore at your own pace.');return true
}
function doorMark26(){return '<i class="lotDoor26">'+stamp26(0)+'</i>'}

// No street geometry is reused inside a residence.  The glazing sits in cut-outs,
// trim is built about the opening it belongs to, and both sides of a party wall
// are dressed from the same set of intervals.  Local Y = 0/52 are the floor tops.
// Seven households, each with a different cast. The hobby figures on the
// mantel and in the foyer are the originals that their tiny toys came from.
const cast27={
 racer:['Clockwork trio','clockwork mice','Penny','Bramble','Puck'],
 pilot:['Rotor patrol','mail choppers','Whizz','Dizzy','Scout'],
 train:['Off the rails','little engines','Smoky','Copper','Puffer'],
 clock:['Tick, tick, beetle','brass beetles','Tick','Tock','Chime'],
 bakery:['Fresh off the tray','doughnut racers','Maple','Sugar','Sprinkles'],
 nursery:['The pollen patrol','pollen bees','Fizz','Zig','Buzz'],
 tea:['Owls at teatime','teacup owls','Fern','Oolong','Chai']
};
function critter27(h,g,c,j){
 const ink=0x212545,milk=0xfff2cf,brass=0xe8a340,red=0xea4c4a,role=h.role;
 const o=(x,y,z,w,t,d,C)=>{let a=mesh(g,unit27(12,8),C,x,y,z);a.scale.set(w,t,d);return a};
 const cy=(x,y,z,r,t,k,u=r)=>cyl(g,x,y,z,r,t,k,16,u);
 const box=(...a)=>cube(g,...a);
 function face(y,z,s=.32){
  for(let f of [-1,1]){
   o(f*s,y,z,.109,.154,.082,ink);
   o(f*s-.026,y+.062,z+.065,.034,.04,.03,milk)
  }
 }
 if(role==='pilot'){
  o(0,1.02,.18,.808,.793,1.174,c);o(0,1.14,.655,.754,.594,.761,0x95dce2);
  face(1.13,1.33);o(0,.895,1.328,.124,.078,.106,red);
  cy(0,1.93,0,.113,.53,ink);cy(0,2.19,0,.237,.181,brass);
  box(0,2.14,0,3.42,.066,.25,ink);box(0,1.07,-1.15,.24,.31,1.53,c);
  for(let f of [-1,1]){
   box(1.51*f,2.14,0,.27,.081,.26,milk);
   box(f*.54,.207,0,.18,.146,1.95,ink);
   for(let a of [-1,1])box(f*.54,.48,a*.54,.092,.57,.1,brass)
  }
  box(0,1.31,-1.8,.14,.84,.39,red).rotation.x=-.3;
 }else if(role==='train'){
  box(0,.56,0,1.67,.39,2.7,red);
  box(0,1.17,-.7,1.44,1.18,1.08,c);box(0,1.83,-.7,1.75,.196,1.32,ink);
  for(let a of [-1,1])box(.72*a,1.406,-.69,.071,.5,.65,0xffdc74);
  cy(0,1.04,.48,.65,1.56,c).rotation.x=pi*.5;
  cy(0,1.04,1.31,.593,.168,milk).rotation.x=pi*.5;
  face(1.07,1.406,.224);cy(0,1.79,.82,.26,.69,ink,.18);cy(0,2.127,.82,.336,.135,brass)
 }else if(role==='bakery'){
  box(0,.38,0,1.88,.37,1.76,c);
  ring(g,0,.74,0,.734,.47,0xcf752e).rotation.x=pi*.5;
  ring(g,0,.891,0,.745,.424,c).rotation.x=pi*.5;
  for(let i=0;i<14;i++)box(.79*sin(i*2.245),1.312,.79*cos(i*2.245),.19,.076,.084,[red,milk,0xffd62f,0x3eefe2][i%4]).rotation.y=i;
  face(.9,1.118);o(0,1.46,0,.34,.341,.34,red);cy(0,1.87,0,.043,.34,ink).rotation.z=.55
 }else if(role==='tea'){
  cy(0,.21,0,1.158,.22,milk,.85);cy(0,.7,0,.916,.74,c,.61);
  cy(0,1.068,0,.951,.131,brass);ring(g,.932,.737,0,.322,.102,c);
  o(0,1.468,0,.759,.733,.69,0xb36b44);
  for(let f of [-1,1]){cy(f*.5,2.033,0,.024,.544,0x87402f,.24).rotation.z=-f*.35;o(.313*f,1.624,.5,.321,.35,.202,milk)}
  face(1.64,.692);cy(0,1.405,.712,.167,.22,brass,.018)
 }else{
  const bee=role==='nursery';
  o(0,.833,-.175,.873,.799,1.201,bee?0xfac131:ink);
  if(bee){
   for(let a of [-1,1]){o(0,.86,-.21+a*.48,.878,.78,.215,ink);o(.72*a,1.498,-.355,.428,.79,.18,milk).rotation.z=-a*.8}
  }else for(let f of [-1,1]){
   o(f*.439,1,-.218,.521,.752,1.072,c);
   for(let a of [-1,1])o(f*.714,1.475,-.256+a*.447,.135,.18,.146,brass);
   cy(f*.953,.61,-.22,.36,.12,brass).rotation.z=pi/2
  }
  o(0,1.012,.776,.711,.694,.663,bee?c:0x48405c);face(1.081,1.386,.263);
  for(let f of [-1,1]){cy(f*.377,1.692,.839,.042,.74,ink).rotation.z=-f*.498;o(f*.54,2.012,.839,.14,.14,.14,brass)}
 }
 if(role==='train'||role==='bakery')for(let a of [-1,1])for(let b of [-1,1]){
  cy(a*.837,.362,b*.69,.338,.241,ink).rotation.z=pi/2;cy(a*.967,.362,b*.69,.171,.076,brass).rotation.z=pi/2
 }
}
function familyLamp27(h,z){
 const g=h.g,[,,c,,u]=family26[h.role],gold=0xf1b54b,warm=flat(0xfff2bd),ink=0x383154;
 cyl(g,0,101.44,z,4.2,1.1,c,18);cyl(g,0,91,z,.31,21,gold);
 const N={tea:6,train:5,clock:4,bakery:7,nursery:8}[h.role];
 ring(g,0,79,z,11,.32,gold).rotation.x=pi*.5;
 for(let j=0;j<N;j++){
  let a=tau*j/N,X=11*cos(a),Z=z+11*sin(a),Y=72+2*sin(2*a),C=j%2?c:u;
  rod12(g,[0,89,z],[X,79,Z],.185,gold);cyl(g,X,(Y+79)*.5,Z,.097,79-Y,ink,6);
  let m=group(g,X,Y,Z);m.rotation.y=pi*.5-a;
  if(h.role==='train'){
   cyl(m,0,-1.7,0,1.23,3.48,warm,10);for(let y of [0,-3.42])cyl(m,0,y,0,1.68,.51,C,10);
   for(let k of [-1,1])cube(m,k*1.2,-1.71,0,.204,3.47,.19,gold)
  }else if(h.role==='tea'){
   cyl(m,0,-1.6,0,1.22,3.34,C,16,2.31);ball(m,0,-3.34,0,1.37,warm);ring(m,1.92,-1.76,0,.959,.24,gold)
  }else if(h.role==='nursery'){
   cube(m,0,-2.28,0,3.2,3.2,.24,C).rotation.z=.7854;cube(m,0,-2.28,0,.17,4.52,.31,warm);
   for(let k of [-1,1])cube(m,0,-4.87+k*.54,0,1.21,.42,.21,gold).rotation.z=k*.39
  }else if(h.role==='clock'){
    ring(m,0,-2.53,0,2.31,.46,gold);ball(m,0,-2.53,0,1.27,warm);
    for(let k=0;k<10;k++)cube(m,2.64*cos(k*tau/10),-2.53+2.64*sin(k*tau/10),0,.8,.9,.88,C).rotation.z=k*tau/10
  }else{
   ball(m,0,-1.73,0,1.89,warm);cyl(m,0,-3.62,0,2.03,2.26,C,18,1.263);ball(m,0,.026,0,.577,0xe23945)
  }
 }
 ball(g,0,79,z,3.21,warm);cyl(g,0,81,z,2.77,1.22,c,16)
}
// Personal miniature automata. Returning last edition's clock key still works.
function arrival27(h){
 const role=h.role,g=h.g,ink=0x302c48,brass=0xf0b03b,ivory=0xfff2cf;
 const [title,verb,lost,clue,X,C,F]={
  pilot:['Last airlift','Call the pilot','rotor','We have one chopper grounded. Its spare rotor was packed for the long haul. Look upstairs at the far right end of the gallery.',131,0x295391,0xf55d49],
  train:['The midnight special','Call the train','signal lamp','There’s a lamp missing from the front of the night train. Search the luggage near the left stairs, upstairs.',-61,0x17536c,0xf56241],
  tea:['An owl for two','Wake the owl','porcelain saucer','The owl won’t budge without her saucer. The tea trolley on the left upstairs went as far as the wall.',-131,0xb03b62,0x48bca0],
  clock:['The brass menagerie','Try the crank','escapement','Our clocksmith kept one last part. Listen for a ticking toolbox on the right upstairs, just past the staircase.',62,0x4b4264,0x36a17e],
  bakery:['A rolling breakfast','Turn the display','sugar wheel','We’re one wheel short. Check the cooling tray in the right corridor downstairs, all the way at the end.',131,0xc53a50,0xffac54],
  nursery:['All the way to spring','Visit the queen','pollen bell','She lost her bell following the flowers. Look in the planter at the end of the left corridor downstairs.',-131,0x117c83,0xeca531]
 }[role],Y=role==='nursery'||role==='bakery'?0:52,Z=96;
 h.shade(-33,.02,Z,18,23,.58);
 h.b(-37.2,13,Z,1.76,26,15.91,C);
 for(let f of [-1,1]){
  h.b(-36.16,12.94,Z+7.32*f,.638,25.81,.56,brass,false);
  h.b(-32.65,4.18,Z+5.79*f,7.16,8.36,1.27,ink)
 }
 for(let [y,w,t,d,c] of [[.68,8.63,1.36,15.82,ink],[4.24,7.83,5.8,13.9,C],[7.26,8.69,.64,15.7,brass],[8,8.7,.977,15.97,ink],[25.97,2,.65,16.5,brass]])h.b(w<3?-37:-32.82,y,Z,w,t,d,c);
 for(let i=0;i<9;i++)h.b(-28.862,4,Z+(i-4)*1.35,.21,3.65,.59,ink,false);
 cube(g,-28.47,4,Z,1.02,3.19,4.24,brass);
 cyl(g,-27.81,4,Z,1.14,.877,F,20).rotation.z=pi/2;
 for(let y of [8.57,9.04])cyl(g,-32.18,y,Z,y===8.57?4.57:4.15,.53,y===8.57?C:brass,24);
 let model=new T.Group();critter27(h,model,F,0);
 const mascot=batch(model);h.live.add(mascot);mascot.position.set(-32.18,9.34,Z);mascot.scale.setScalar(2.39);mascot.rotation.y=pi/2;
 h.box(-32.18,11.779,Z,4.93,6.45,4.93);
 for(let i=0;i<5;i++){
  let z=Z+(i-2)*2.71;
  cyl(g,-36.1,21+sin(i*pi/4)*1.67,z,.78,.42,i%2?F:ivory,12).rotation.z=pi/2
 }
 h.tick((dt,t,p)=>{
  mascot.visible=p.z>18&&p.y<49&&abs(p.x)<88;
  if(h.get('hall')){mascot.rotation.y+=dt*1.58;mascot.position.y=9.34+.27*abs(sin(t*3))}
 });
 // A shelf trolley runs parallel to the wall. The keepsake sits on the front lip.
 h.shade(X,Y,8.36,18,10,.53);
 for(let a of [-1,1])for(let d of [-1,1])cyl(g,X+a*4.04,Y+.719,8.38+d*1.55,.72,.41,ink,14).rotation.x=pi/2;
 h.b(X,Y+1.67,8.38,11.64,1.14,4.78,C);
 if(role==='nursery'){
  h.b(X,Y+2.67,8.38,11.35,1.33,4.49,0xc57048);h.b(X,Y+3.37,8.38,10.8,.11,3.98,0x743920);
  for(let i=0;i<5;i++){
   const x=X+(i-2)*2.1,t=3+sin(i*2);
   cyl(g,x,Y+3.31+t/2,8.38,.12,t,0x527930,8);
   for(let k=0;k<5;k++)ball(g,x+.62*cos(k*tau/5),Y+3.26+t+.62*sin(k*tau/5),8.38,.458,ivory);
   ball(g,x,Y+3.26+t,8.01,.467,brass)
  }
 }else if(role==='bakery'||role==='tea'){
  for(let a of [-1,1])for(let d of [-1,1])cyl(g,X+a*5.3,Y+3.84,8.38+d*1.9,.18,3.75,brass,8);
  h.b(X,Y+5.64,8.38,11.65,.54,4.78,F);
  for(let i=-1;i<=1;i++){
   let x=X+i*3.61;cyl(g,x,Y+6.07,8.38,1.61,.3,ivory,16);
   if(role==='tea'){cyl(g,x,Y+7,8.38,1.26,1.56,C,16,.83);ring(g,x+1.16,Y+7,8.38,.54,.126,brass)}
   else ring(g,x,Y+6.68,8.38,.971,.51,i?0xe4913c:0xf29698).rotation.x=pi/2
  }
 }else{
  h.b(X,Y+4.55,8.38,10.18,4.62,4.38,F);
  for(let s of [-1,1])h.b(X+s*3.68,Y+4.57,8.38,.54,4.72,4.51,brass);
  h.b(X,Y+6.91,8.38,2.51,1.66,.68,ink)
 }
 let part=new T.Group();
 if(role==='pilot'){
  for(let a of [0,pi/2])cube(part,0,0,0,3.8,.398,.318,ivory).rotation.z=a+.38;
  ball(part,0,0,0,.53,brass)
 }else if(role==='train'||role==='nursery'){
  cyl(part,0,0,0,.64,1.56,role==='train'?0xffedab:brass,16,1.11);ring(part,0,.97,0,.34,.1,brass)
 }else if(role==='tea')cyl(part,0,0,0,1.26,.26,ivory,20,.96).rotation.x=pi/2;
 else {ring(part,0,0,0,1.05,.314,brass);for(let i=0;i<6;i++)cube(part,1.13*cos(i*pi/3),1.13*sin(i*pi/3),0,.65,.41,.36,ivory).rotation.z=i*pi/3}
 let token=batch(part);h.live.add(token);token.position.set(X,Y+3.29,5.33);
 h.tick((dt,t)=>{token.visible=!h.get('hallKey')&&!h.get('hall');token.position.y=Y+3.29+sin(2.4*t)*.31});
 const key=()=>h.get('hallKey');
 h.task('hall',title,()=>key()?'Fit the '+lost+' at the entrance to the house.':h.get('hallClue')?clue:'Look for the big model beside the front door.',-26,1,Z);
 h.tasks[h.tasks.length-1].route=()=>h.get('hallClue')&&!key()?h.world(X,Y+1,4):h.world(-26,1,Z);
 h.action(-26,1.5,Z,verb,()=>{
   if(key()){h.win('hall',title,585);return}
   h.set('hallClue');h.say(title,clue)
 },5.5,()=>!h.get('hall'));
 h.action(X,Y+1.45,4.71,'Take the '+lost,()=>{h.set('hallKey');h.toast('Found the '+lost,'Take it to the model near the front door')},4.7,()=>!key()&&!h.get('hall'));
 for(let s of [-1,1])for(let y of [0,52])h.breakable(117*s,y,8.1,role==='train'?'block':role==='pilot'?'balloon':'gift',y===0?C:F)
}

// Room-by-room construction notes: the first column is the span in the
// main hall, the second is the opening from the cross passage. A dash
// (zero) closes a wall. Single entrances are always reachable from the hall.
const blueprints28={
 racer:  [[16,0],[30,27],[44,0],[40,27],[16,0],[16,0],[16,0],[16,0]],
 pilot:  [[48,49],[54,68],[31,0],[16,0],[40,0],[35,48],[16,0],[34,0]],
 tea:    [[44,58],[53,0],[33,56],[22,0],[40,0],[28,38],[22,0],[22,22]],
 clock:  [[32,52],[44,58],[39,0],[22,0],[22,0],[27,32],[22,22],[36,0]],
 nursery:[[48,0],[54,66],[28,47],[44,47],[29,22],[22,0],[22,0],[34,48]],
 train:  [[29,0],[34,36],[30,36],[46,0],[22,42],[32,42],[22,0],[22,0]],
 bakery: [[33,48],[50,48],[36,0],[40,0],[22,22],[22,0],[32,0],[22,37]]
};
function* mansionShell26(h){
 const {g,live,air}=h,bell=h.role==='racer',court=h.plan>=2,random=seed8(91381+(h.plan||0)*17);
 const cream=0xffefd2,bone=0xfae4bf,navy=0x233a51,brass=0xecaf45,bronze=0xa8652d,white=0xfff9e6,
  honey=air?0xce8453:0xce8750,dark=air?0x483148:0x66342a,oak=air?0x914e3a:0x9b5838,black=0x24172e,
  heroColor=court?family26[h.role][2]:air?0x245694:0x12746b,
  accent=court?family26[h.role][4]:air?0xe45242:0xf5aa33,
  light=flat(0xffed99),glass=flat(0xfff0ce),glass2=flat(0xfffce8),
  walls=(bell?[0x89b7a8,0xffdf94,0xf4d8a4,0xe3e9c5,0x943c39,0x2c3960,0xe9987d,0xbda5b4]:air?[0xffe3aa,0x8ac6a7,0xe8886b,0xffe9c7,0xbd8155,0x163c70,0x72b2e5,0x8bcbe3]:
         [0x9ad4c0,0xffce66,0xf8d9ab,0xece9cf,0xbf3842,0x2c356b,0xfc9480,0xae95c4])
         .concat(court?(air?0xb0dfe1:0xf7bcb6):air?0x83bed6:bell?0xffe3ac:0xf2c486),
  trim=(bell?[0x773924,0x287470,0x7d3a24,0x366344,0x613323,0x6d422b,0x86422f,0x8e4e37]:air?[0xca8a44,0x347552,0x1b6276,0x2c4780,0x69372c,0x295297,0xef765c,0x326487]:
        [0xdc473d,0x209382,0xa36137,0x4b8a65,0x35394a,0x4776ad,0xef7661,0x73558d]).concat(bell?0x743724:heroColor);
 const windows=[],lights=[],sunspots=[];
 const b=(x,y,z,w,t,d,c,solid=false)=>{if(solid)h.box(x,y,z,w,t,d);return cube(g,x,y,z,w,t,d,c)};
 const cylY=(x,y,z,r,t,c,n=10,r2=r)=>cyl(g,x,y,z,r,t,c,n,r2);
 const orb=(x,y,z,w,t,d,c)=>{let o=mesh(g,orbGeo,c,x,y,z);o.scale.set(w,t,d);return o};
 const orbGeo=new T.SphereGeometry(1,8,5);
 const beam=(u,v,t,c)=>{let D=V(...v).sub(V(...u)),O=V(...u).add(V(...v)).multiplyScalar(.5),o=b(O.x,O.y,O.z,t,D.length(),t,c);o.quaternion.setFromUnitVectors(up,D.normalize());return o};
 const atlas=tex(1536,1536,(c,w,H)=>{
  const S=w/4,css=n=>'#'+n.toString(16).padStart(6,'0'),rect=(x,y,w,h,t)=>{c.fillStyle=t;c.fillRect(x,y,w,h)},
  oval=(x,y,w,h,t)=>{c.fillStyle=t;c.beginPath();c.ellipse(x,y,w,h,0,0,tau);c.fill()},
  line=(x,y,a,b,t,k)=>{c.strokeStyle=t;c.lineWidth=k;c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.stroke()},
  star=(x,y,k,C)=>{c.save();c.translate(x,y);c.beginPath();for(let j=0;j<8;j++){let r=j%2?.32*k:k;c.lineTo(r*sin(j*pi/4),r*cos(j*pi/4))}c.fillStyle=C;c.fill();c.restore()};
  for(let i=0;i<16;i++){
   c.save();c.translate(i%4*S,(i>>2)*S);c.beginPath();c.rect(0,0,S,S);c.clip();
   if(i<8||i===12){
    let C=new T.Color(walls[i===12?8:i]);
    if(court)C.lerp(new T.Color(heroColor),i===5?.045:.145);
    rect(0,0,S,S,'#'+C.getHexString());
    for(let x=0;x<S;x+=24){
     rect(x,0,1.1,S,'#2811330e');rect(x+1.1,0,1.6,S,'#fffad132');
     rect(x+3,0,10,S,i===6&&!air?'#fff8dd40':'#fff6dc0c')
    }
    if(court){
     // Household prints are resolved once, at atlas creation.
     for(let a=0;a<6;a++)for(let j=0;j<6;j++){
      const x=16+64*a+(j%2?24:0),y=31+64*j,H='#fff4cd68',D='#39172d22';
      c.save();c.translate(x,y);c.rotate(((a+j)%2?1:-1)*.246);
      if(h.role==='tea'){
       for(let k=0;k<5;k++){c.rotate(tau/5);oval(0,-7,4.5,7,H)}oval(0,0,3.78,3.78,D);
      }else if(h.role==='bakery'){
       line(0,8,2,-9,D,1.8);
       for(let k=0;k<3;k++)for(let d of [-1,1]){c.save();c.translate(4*d,k*6-8);c.rotate(d*.7);oval(0,0,2.41,5.23,H);c.restore()}
      }else if(h.role==='clock'){
       c.beginPath();c.arc(0,0,9,0,tau);c.strokeStyle=H;c.lineWidth=2;c.stroke();
       for(let k=0;k<8;k++){c.rotate(pi/4);rect(-2,-13,4,3.6,D)}
      }else if(h.role==='nursery'){
       c.rotate(pi/4);rect(-7,-7,14,14,H);line(-7,-7,8,8,D,2);line(6,6,17,13,H,2)
      }else{
       rect(-11,-8,22,10,H);rect(-9,-14,8,7,D);for(let d of [-1,1])oval(7*d,4,3.51,3.51,D)
      }
      c.restore()
     }
    }else if(bell&&[1,2,3,7,12].includes(i)){
     // Woven linen and a frieze of copper poppies in the public rooms.
     const pat=seed8(28001+i);
     for(let n=0;n<2250;n++)rect(S*pat(),S*pat(),1+7*pat(),.91,n%2?'#40152b0e':'#fffbe519');
     for(let y of [51,56,102])rect(0,y,S,2,'#5a422429');
     for(let n=0;n<8;n++){
      c.save();c.translate(24+48*n,78);
      let C=i===3?'#ac533180':i===7?'#8f454b86':'#b65e3c88';
      for(let f of [-1,1]){
       c.save();c.scale(f,1);line(0,23,0,-4,'#4e5d313f',2);
       line(0,18,24,-6,'#4d523639',2);
       c.translate(10,9);c.rotate(.72);oval(0,0,3,10,'#4c674742');c.restore();
       oval(f*5,-5,4.7,5.6,C)
      }
      oval(0,-9,4.9,6.3,'#b8784791');oval(0,-3,3.3,3.3,'#88412daa');
      c.restore()
     }
    }else if(i===5&&!air){
     for(let j=0;j<89;j++){
      let x=S*random(),y=S*random();star(x,y,1.5+random()*5,j%4?'#fce5a294':'#f8fbffc9')
     }
     let stars=[[51,223],[98,191],[174,215],[211,149],[273,144],[298,189],[221,192],[211,149]];
     for(let j=0;j<stars.length;j++){
      let [x,y]=stars[j],p=stars[j-1];if(p)line(...p,x,y,'#ddf1ff55',1.5);star(x,y,8,'#ffefac')
     }
    }else if(air&&i===6){
     for(let y=48;y<S;y+=94)for(let x=11+(y%4)*31;x<S;x+=129){
      oval(x,y,50,13,'#ffffff68');oval(x+6,y-11,23,20,'#ffffff68');oval(x-16,y-5,17,11,'#ffffff57')
     }
    }else if((air&&i===0)||(!air&&i===4)){
     let A=air?'#ae5b2829':'#3c19392e';
     for(let j=0;j<S;j+=48){rect(0,j,S,23,A);rect(j,0,23,S,A)}
    }else if(i===3&&air){
     for(let x=-60;x<S;x+=48)for(let y of [9,324]){
      line(x,y+50,x+22,y,'#bb363bbb',13);line(x+24,y+50,x+46,y,'#1865a5aa',13)
     }
    }else if(i!==6){
     for(let x=0;x<S;x+=48)for(let y=0;y<S;y+=96){
      let Y=y+(x%96?49:0);star(x+11,Y,8,'#ffffdc50');
      if(i===12||i===3||i===1){
       line(x+11,Y,x+59,Y+48,'#6c45351f',1.9);line(x+11,Y,x+59,Y-48,'#fffcec4a',2.2);
       oval(x+8,Y-3,2.9,6.9,'#fffbd440');oval(x+15,Y+2,3.7,7.3,'#81432124')
      }
     }
    }
    let m=c.createLinearGradient(0,0,0,S);
    for(let [a,k] of [[0,.39],[.1,0],[.47,0],[.83,.086],[1,.29]])m.addColorStop(a,'rgba(42,20,42,'+k+')');
    rect(0,0,S,S,m);
   }else if(i>=8&&i<=11){
    const stone=i===10;
    rect(0,0,S,S,stone?'#9a9998':'#754737');
    for(let j=0;j<(stone?9:22);j++){
     const dh=S/(stone?9:22),x0=stone?0:-112*random();
     for(let x=x0;x<S;x+=stone?dh:123){
      let y=j*dh,dx=stone?dh:123,C=stone?['#f1d4a1','#ffecca','#ffefd8'][j%2+((x/dh|0)%2)]:[
       ['#e4a465','#ecac6a','#d98e56','#e69c5a'],
       ['#aa5833','#c46e39','#b56137','#ce854f'],
       [],['#f2be83','#f0c393','#f6cf9c','#efb87d']
      ][i-8][random()*4|0];
      rect(x,y,dx-.94,dh-.91,C);rect(x,y,dx-.62,1.14,'#fff6be62');
      if(stone){
       if((j+Math.round(x/dh))%2){star(x+dh*.5,y+dh*.5,dh*.44,'#c6713439');star(x+dh*.5,y+dh*.5,dh*.17,'#27827c68')}
      }else{
       for(let q=0;q<13;q++)rect(x+random()*dx*.51,y+1+random()*(dh-2),random()*dx*.48,.26+random()*.65,q%2?'#95412328':'#ffffee3d');
       if(random()>.84){oval(x+44,y+6,10,1.83,'#84481b36');oval(x+44,y+5.86,5,.96,'#63351433')}
      }
     }
    }
   }else if(i===13){
    rect(0,0,S,S,css(heroColor));
    for(let j=0;j<S;j+=6)rect(j,0,2,S,'#0000290e');
    for(let j=0;j<S;j+=54)for(let k=0;k<S;k+=54){star(j+27,k+27,18,'#fff1ad23');star(j+27,k+27,6,'#ffe3b962')}
    for(let [n,width,col] of [[2,15,'#2810236c'],[15,9,css(brass)],[29,2.4,css(white)],[37,3.6,css(brass)]]){
     c.strokeStyle=col;c.lineWidth=width;c.strokeRect(n,n,S-2*n,S-2*n)
    }
    star(192,192,115,'#ffcf6154');star(192,192,64,'#fff7ce99')
   }else{
    let m=c.createLinearGradient(0,0,0,S);m.addColorStop(0,i===14?'#3761a1':'#ad486d');m.addColorStop(.63,i===14?'#feecae':'#fec281');m.addColorStop(1,'#3d8875');rect(0,0,S,S,m);
    oval(136,164,69,69,'#fff8cb');
    for(let j=0;j<6;j++)oval(j*85,351-random()*81,127,96,'#498B87');
    for(let j=0;j<6;j++)oval(j*85,389-random()*65,127,95,'#214958');
    for(let j=0;j<22;j++)star(random()*S,random()*160,3+random()*6,'#fff3c3ce');
    if(court){
      const warm='#ffe4a8',dark='#232f50',rose='#ca4059',lake='#187879',ice='#f3f9ed';
      if(h.role==='train'){
       for(let i=0;i<2;i++){rect(20,239+i*9,349,5,dark);for(let j=0;j<12;j++)rect(20+j*31,251,5,7,warm)}
       rect(24,171,96,53,rose);rect(27,138,84,40,lake);rect(18,131,98,10,dark);
       rect(141,163,180,62,dark);rect(138,100,69,108,lake);rect(126,91,91,14,rose);
       for(let x of [154,177])rect(x,113,17,36,ice);rect(267,124,28,46,dark);rect(258,120,46,14,dark);
       for(let k=0;k<3;k++)oval(263-26*k,102-19*k,16+k*7,14+k*3,'#fff2cdad');
       for(let x of [47,94,171,229,285]){oval(x,219,22,21,dark);oval(x,219,14,14,warm);oval(x,219,6,6,rose)}
       oval(326,179,11,13,ice)
      }else if(h.role==='bakery'){
       oval(192,250,131,14,warm);
       for(let i=0;i<3;i++){
        rect(80+i*19,204-51*i,224-i*38,49,['#d65348','#ed9542','#e66474'][i]);
        for(let j=0;j<10-i*2;j++)oval(93+i*19+22*j,208-i*51,14,12+(j%2)*7,ice);
        rect(80+i*19,199-i*51,224-i*38,15,ice)
       }
       oval(188,84,21,22,rose);line(188,71,202,49,dark,5);oval(214,49,15,7,lake)
      }else if(h.role==='tea'){
       oval(199,251,132,19,warm);oval(275,179,52,56,lake);oval(275,179,37,38,'#ffcc8e');
       c.fillStyle=lake;c.beginPath();c.moveTo(147,206);c.quadraticCurveTo(36,188,47,108);c.lineTo(74,105);c.quadraticCurveTo(69,152,141,136);c.fill();
       oval(177,176,89,75,lake);rect(118,104,118,11,dark);oval(177,96,59,10,lake);oval(177,83,13,12,warm);
       for(let i=0;i<6;i++){let a=tau*i/6;oval(174+21*sin(a),176+20*cos(a),12,11,ice)}oval(174,176,11,11,rose)
      }else if(h.role==='clock'){
       oval(176,173,106,99,dark);oval(176,173,96,90,warm);oval(176,173,85,81,lake);
       for(let i=0;i<12;i++)oval(176+73*cos(i*pi/6),173+69*sin(i*pi/6),4,4,ice);
       line(176,173,212,126,ice,8);line(176,173,136,151,warm,10);oval(176,173,10,10,rose);
       for(let i=0;i<5;i++)star(297+22*sin(i),72+i*34,13,warm)
      }else{
       c.strokeStyle=ice;c.lineWidth=3;c.beginPath();c.moveTo(200,198);c.bezierCurveTo(270,243,125,216,103,304);c.stroke();
       for(let [x,y,k] of [[107,144,rose],[293,144,lake],[200,63,dark],[200,236,warm]]){
        c.fillStyle=k;c.beginPath();c.moveTo(x,y);c.lineTo(200,y===144?61:144);c.lineTo(x===200?(y<100?108:293):200,y===144?236:144);c.fill()
       }
       line(107,144,293,144,ice,3);line(200,62,200,236,ice,3);star(200,144,24,ice)
      }
    }else if(air){
     c.save();c.translate(202,163);c.rotate(-.27);rect(-126,-19,212,38,'#ac2e36');rect(-127,-62,23,56,'#e34832');
     oval(85,0,31,21,'#ffd353');rect(-36,-68,61,72,'#e34938');rect(-53,2,75,73,'#ff7452');
     oval(8,-16,15,17,'#2a446a');star(-83,1,13,'#fff9d6');c.restore()
    }else{
     oval(190,231,162,17,'#47313e');rect(56,169,267,47,'#ab243d');rect(60,170,258,12,'#fc8151');rect(114,126,116,49,'#c63a33');rect(123,134,99,37,'#2f4e6c');
     for(let x of [107,265]){oval(x,215,32,32,'#262437');oval(x,215,22,22,'#fff0b0');oval(x,215,13,13,'#265363')}
     oval(313,178,14,12,'#fff7bd');star(175,197,18,'#fff0ca')
    }
   }
   for(let j=0;j<540;j++)rect(S*random(),S*random(),.84,3*random(),j%2?'#27184511':'#fffbd31a');
   c.restore()
  }
 });atlas.anisotropy=2;
 const paper=new T.MeshLambertMaterial({map:atlas});
 function sheet(x,y,z,w,d,yaw,id,horizontal=false,s0=0,s1=1,t0=0,t1=1){
  const geo=new T.PlaneGeometry(w,d),uv=geo.attributes.uv;
  for(let j=0;j<4;j++)uv.setXY(j,((id%4)+.006+.988*mix(s0,s1,uv.getX(j)))/4,1-((id>>2)+.994-.988*mix(t0,t1,uv.getY(j)))/4);
  const o=mesh(g,geo,paper,x,y,z);o.rotation.order='YXZ';o.rotation.y=yaw;if(horizontal)o.rotation.x=-pi/2;return o
 }
 yield;
 const levelZ=air?-18:24,backZ=air?-91:-100,half=39-scale30.cm(scale30.gallery);
 // Return flights share a 20 cm central well. Their outer handrails meet
 // the edge of the gallery, keeping both walkways free of corner posts.
 const gap33=scale30.cm(10), width33=half-gap33, axis33=(half+gap33)/2;
 const floorMat=air?11:8;
 function floor(x0,x1,z0,z1,y,solid=true,material=floorMat){
  let x=(x0+x1)*.5,z=(z0+z1)*.5,w=x1-x0,d=z1-z0;
  if(solid)b(x,y-1,z,w,2,d,cream,true);
  sheet(x,y+.017,z,w,d,0,material,true,0,min(1,w/108),0,min(1,d/110))
 }
 // A monolithic ground floor. The upstairs aperture is open from rim to rim.
 b(0,-1,0,302,2,252,honey,true);
 b(0,103,0,302,2,252,cream,true);
 for(let up=0;up<2;up++){
  const y=52*up;
  for(let j=0;j<4;j++){
   const x=j%2?1:-1,z=j<2?-1:1,id=4*up+j,material=(air?[10,10,9,8,9,8,11,9]:[9,10,8,10,8,9,11,8])[id];
   floor(x>0?39:-150,x>0?150:-39,z>0?13:-125,z>0?125:-13,y,up,material)
  }
  for(let x of [-1,1])floor(x>0?39:-150,x>0?150:-39,-13,13,y,up);
  floor(-39,39,-125,backZ,y,up);
  for(let side of [-1,1])floor(side<0?-39:half,side<0?-half:39,backZ,levelZ,y,up);
  if(!up)floor(-half,half,backZ,levelZ,y,false);
  if(up&&h.role==='racer'){
   // Open the middle of Bell's entrance all the way to the upstairs cornice.
   floor(-39,39,levelZ,39,y);floor(-39,39,89,125,y);
   for(let d of [-1,1])floor(d<0?-39:half,d<0?-half:39,39,89,y)
  }else floor(-39,39,levelZ,125,y,up);

  if(up&&h.role==='racer'){
   sheet(0,y+.045,105,22,20,0,13,true)
  }else sheet(0,y+.045,76,24,65,0,13,true);
  for(let j of [-1,1])sheet(79*j,y+.041,0,14,60,pi/2,13,true);
  yield
 }
 // Tangent u points camera-right when viewing the surface from the room, v points in.
 function facade(x,z,a,y,id){
  const si=Math.round(sin(a)),co=Math.round(cos(a)),A=abs(si);
  const X=(u,v)=>x+u*co+v*si,Z=(u,v)=>z-u*si+v*co;
  const rect=(u,t,v,w,H,d,c,solid=false)=>b(X(u,v),y+t,Z(u,v),A?d:w,H,A?w:d,c,solid);
  const art=(u,t,v,w,h,index)=>sheet(X(u,v),y+t,Z(u,v),w,h,a,index);
  const spots=(u,t,v,w,ht,amt)=>lights.push([X(u,v),y+t,Z(u,v),w,ht,amt,[1,.62,.3],a]);
  let k=id===8?12:id,top=trim[id],wood=bell&&[0,2,5,8].includes(id),panelColor=wood?(id===5?0x614237:0xa05a37):id===5?0x345584:id===4&&!air?0x425568:cream;
  function fill(u0,u1,sill=0,ceil=50,bare=true){
   if(u1<=u0||ceil<=sill)return;
   let u=(u0+u1)/2,w=u1-u0,H=ceil-sill;
   if(bare)rect(u,(ceil+sill)/2,0,w,H,2,id===5?0x355383:bone,true);
   if(ceil>8.21){
    const lo=max(8.21,sill);
    // Aligned motif origins on both sides of every door or window, even
    // where a stretch of wallpaper is interrupted by a header.
    const edge=111;
    for(let l=u0;l<u1-.004;){
     let start=l-edge*Math.floor((l+.00001)/edge),end=min(edge-start,u1-l);
     if(end<=0)break;
     sheet(X(l+end*.5,1.042),(lo+ceil)/2+y,Z(l+end*.5,1.042),end,ceil-lo,a,k,false,start/edge,(start+end)/edge,(lo-8.21)/41.79,(ceil-8.21)/41.79);l+=end
    }
   }
   if(!sill){
    rect(u,4.24,1.06,w,8.48,.143,panelColor);rect(u,.77,1.274,w,1.54,.44,wood?0x552c24:id===5?navy:bone);
    rect(u,8.51,1.253,w,.76,.55,top);rect(u,7.88,1.172,w,.35,.32,brass);
    const n=Math.max(1,Math.round(w/7.5));
    for(let m=1;m<n;m++)rect(u0+m*w/n,4.66,1.178,.32,6.15,.14,wood?0x7d4028:id===5?0x6384a6:white)
   }
   if(ceil===50){
    if(wood){
     rect(u,44.16,1.27,w,.78,.58,top);rect(u,43.7,1.34,w,.18,.33,honey)
    }
    rect(u,48.91,1.27,w,2.18,.61,wood?dark:cream);rect(u,47.62,1.154,w,.411,.32,top)}
  }
  function door(u,secondFace=false,width=22){
   if(width===16){
    const d=width/2;
    for(let f of [-1,1]){
     if(!secondFace){
      rect(u+f*(d+.44),18,1.59,.88,36,1.59,dark,true);
      rect(u+f*(d-.075),17.94,1.35,.15,35.88,.33,oak)
     }
     rect(u+f*(d+1),18.12,1.62,1.88,36.24,.94,cream);
     rect(u+f*(d+1.72),18,2.14,.25,36,.22,top);
     rect(u+f*(d+1.13),1.58,1.7,2.07,3.16,1.21,top);
     rect(u+f*(d+1.11),36.93,1.72,2.25,2.08,1.19,top);
     orb(X(u+f*(d+1.11),2.33),y+36.93,Z(u+f*(d+1.11),2.33),.39,.39,.39,brass)
    }
    rect(u,36.33,1.53,width+.03,.67,1.68,oak);
    rect(u,37.26,1.62,width,1.16,.96,cream);
    rect(u,38.14,1.57,width+5.41,.67,1.38,top);
    rect(u,38.63,1.56,width+6.27,.32,.96,brass);
    return
   }
   for(let s of [-1,1]){
    if(!secondFace)rect(u+11.685*s,17.99,0,1.51,35.98,2.58,dark);
    rect(u+12.13*s,18.47,1.51,2,36.94,.87,cream);
    rect(u+12.61*s,18,1.97,.37,36,.24,top);
    rect(u+12.37*s,1.63,1.68,2.54,3.25,.93,top);
    rect(u+12.12*s,37.07,1.66,2.44,2.21,1.09,top);
    orb(X(u+12.12*s,2.22),y+37.07,Z(u+12.12*s,2.22),.58,.58,.58,brass)
   }
   rect(u,36.48,1.25,22.08,1.06,1.21,oak);
   rect(u,37.51,1.381,22,1.1,.86,cream);
   rect(u,38.39,1.52,28.4,.72,1.31,top);
   rect(u,39,1.27,29.32,.51,.95,brass)
  }
  function lamp(u,t){
   rect(u,t,1.62,2.05,4.8,1.19,top);
   rect(u,t-.68,2.81,.47,.43,3.34,brass);
   const x0=X(u,3.77),z0=Z(u,3.77);
   cylY(x0,y+t+1.03,z0,1.05,2.81,glass,8,1.62);
   cylY(x0,y+t-.4,z0,1.67,.34,brass,8);
   cylY(x0,y+t+2.49,z0,1.08,.26,brass,8);
   spots(u,t+1.14,4.14,10.52,13.58,.27)
  }
  function join(u0,u1,mirror,center,width){
   if(!width){fill(u0,u1,0,50,!mirror);return}
   if(width>22){
    const l=center-width/2,r=center+width/2;
    const curve=h.role==='tea'||h.role==='clock'||h.role==='nursery'||h.role==='racer'&&width>40;
    const rise=curve?Math.min(8,width*.17):0,H=41.8-rise;
    fill(u0,l,0,50,!mirror);fill(r,u1,0,50,!mirror);fill(l,r,41.8,50,!mirror);
    // Twin engaged jambs and an uninterrupted cased opening. The top follows
    // an elliptical segment, including a stepped head collider above eye level.
    for(let u of [l,r]){
     if(!mirror)rect(u,H/2,0,1.09,H,3.72,dark,true);
     rect(u,H/2,1.88,2.54,H,.62,cream);
     rect(u,2.26,2.05,3.02,4.52,1.19,top);
     rect(u,H-.86,1.98,3.79,1.81,.96,top);
     for(let v of [-1,1])rect(u+v*.768,H*.525,2.235,.23,H-6,.26,honey)
    }
    const steps=curve?20:1;
    for(let j=0;j<steps;j++){
     let at=t=>curve?[center-.5*width*cos(t*pi),H+rise*sin(t*pi)]:[l+t*width,H],
      [al,yl]=at(j/steps),[ar,yr]=at((j+1)/steps),u=(al+ar)/2;
     if(curve&&!mirror){
      let y0=(yl+yr)/2;
      if(41.81-y0>.001)rect(u,(41.81+y0)/2,0,ar-al,41.81-y0,2,cream,true)
     }
     let ang=atan2(yr-yl,ar-al);
     for(let [v,d,w,t,col] of [[1.44,1.52,2.31,.22,top],[2.228,.177,.318,.85,brass]]){
       let jamb=rect(u,(yl+yr)/2+t,v,hypot(ar-al,yr-yl)+.154,w,d,col);
       if(A)jamb.rotation.x=si*ang;else jamb.rotation.z=co*ang
     }
    }
    if(curve)rect(center,42.28,2.27,2.62,3.42,.46,cream);
    return
   }
   // One collider, shared by the independently finished faces. The opening
   // in the solid includes only the passage, not the two wooden casings.
   const d=width*.5;
   fill(u0,center-d,0,50,!mirror);fill(center+d,u1,0,50,!mirror);fill(center-d,center+d,36,50,!mirror);
   door(center,mirror,width);
   if(!bell&&id===8&&wantsLamp(u0,u1))lamp(center+19,24)
  }
  function wantsLamp(u0,u1){return u1-u0>70}
  function windowAt(u0,u1,u,width=36){
   const p=width/2;
   fill(u0,u-p);fill(u+p,u1);fill(u-p,u+p,0,11);fill(u-p,u+p,39);
   // A real opening and a camera/physics stop hidden inside the glazing.
   const paneX=X(u,0),paneZ=Z(u,0);
   h.box(paneX,y+25,paneZ,A?.48:width,28,A?width:.48);
   for(let s of [-1,1]){
    rect(u+p*s,25,.34,1.27,28.1,3.52,white);
    rect(u+(p+1.12)*s,25,1.26,1.11,28.7,.84,top);
    const x=X(u+(p+.38)*s,2.71),z=Z(u+(p+.38)*s,2.71);
    for(let j=0;j<4;j++){
     let cx=u+s*(p-1.44+j*.94);
     rect(cx,26.45,2.45+.34*(j%2),1.12,29.16,.56,j%2?top:panelColor);
     rect(cx,21.21,2.88+.27*(j%2),1.06,.94,.7,brass)
    }
    orb(x,y+41.44,z,.79,.79,.79,brass)
   }
   rect(u,10.54,1,width+6,1.18,6,cream,true);
   rect(u,9.67,1.39,width+2,.65,1.49,top);
   rect(u,39.16,1.23,width+3,1.52,2.55,cream);
   rect(u,40.07,1.27,width+3.85,.62,1.71,top);
   rect(u,41.47,2.47,width+7.6,.48,.42,brass);
   rect(u,25,.73,.61,28,.84,cream);
   rect(u,26.2,.86,width,.71,.88,cream);
   rect(u,36.96,.86,width,.34,.64,cream);
   windows.push([X(u,2.42),y+38.2,Z(u,2.42),a,width-3.25,38,40]);
   sunspots.push([X(u,1.5),y,Z(u,1.5),a,width-3.25]);
   if(id===8){
    let at=X(u+7,2.56),zt=Z(u+7,2.56);
    cylY(at,y+12.38,zt,1.62,2.43,accent,10,1.17);
    cylY(at,y+13.32,zt,1.78,.56,bone);
    for(let j=0;j<7;j++){
     let xx=X(u+7+1.1*cos(j*1.91),2.78+.8*sin(j*2.12)),zz=Z(u+7+1.1*cos(j*1.91),2.78+.8*sin(j*2.12));
     orb(xx,y+14.77+j%3*.63,zz,1.13,1.75,.9,j%2?0x46925a:0x83bc43).rotation.z=.7*sin(j)
    }
   }
  }
  function frame(u,t,w,mode){
   rect(u,t,1.62,w+2.75,w*.73+2.73,1,dark);rect(u,t,2.21,w+1.72,w*.73+1.52,.25,brass);
   rect(u,t,2.43,w+.99,w*.73+.84,.25,cream);
   art(u,t,2.67,w,w*.73,mode)
  }
  return {fill,windowAt,join,lamp,frame,rect,spots,door}
 }
 // Finished quarter-sawn oak. One texture for a door, beam or a whole run of shelves.
 const stained29=!court?new T.MeshLambertMaterial({map:tex(256,512,(ctx,W,H)=>{
  const rng=seed8(90397);ctx.fillStyle='#884830';ctx.fillRect(0,0,W,H);
  for(let i=0;i<390;i++){
   let x=W*rng(),n=2+6*rng(),k=rng()*tau;
   ctx.beginPath();ctx.moveTo(x,0);for(let y=0;y<=H;y+=16)ctx.lineTo(x+n*sin(y*.011+k)+3*sin(y*.034+k),y);
   ctx.lineWidth=.25+2.08*rng();ctx.strokeStyle=i%2?'#ffbf6311':'#210e2414';ctx.stroke()
  }
  for(let i=0;i<7300;i++){ctx.fillStyle=i%2?'#4700150f':'#ffdfbb15';ctx.fillRect(W*rng(),H*rng(),.67,5*rng())}
 })}):null;
 // Room-side hinges sit just proud of the trim. A full 180 degree swing
 // takes place in the bedroom or study, never over a gallery or its rail.
 // The pair at the club has half the turning radius to clear its race table.
 function roomDoor30(s,f,y,id,span){
  const paired=id===4;
  for(let hand of paired?[1,-1]:[air||id===6?-1:1]){
   const axis=41.4, offset=.46, angleZ=f*hand, pin=61*f-angleZ*span/2;
   const X=v=>s*(axis+offset+v),Z=t=>pin-angleZ*t;
   const panel=(t,a,v,w,H,d,k,solid=false)=>b(X(v),y+a,Z(t),d,H,w,k,solid);
   const size=span/(paired?2:1),mid=size*.5,stile=paired?.86:1.2,wood=stained29,
    paint=air?(id===3?0x224568:0x418eab):id===0?0x2c695c:id===5?0x2b4755:id===4?0x772e28:id===6?0x984633:0x814e35;
   panel(mid,17.96,0,size-.26,35.52,.76,wood,true);
   for(let v of [-1,1]){
    for(let t of [.15+stile/2,size-.15-stile/2])panel(t,17.96,v*.394,stile,35.47,.082,wood);
    for(let [a,h] of [[1.67,2.91],[15.64,2.27],[34.67,2.06]])panel(mid,a,v*.397,size-.32-2*stile,h,.091,wood)
   }
   const glass=id===0||id===5||paired||air&&id===3;
   for(let [a,H,n] of [[8.79,11.21,paired?1:2],[25.2,16.72,paired?1:glass?3:2]]){
    const w=(size-2*stile-.36)/n,glazed=glass&&a>20;
    for(let j=0;j<n;j++){
     let u=.18+stile+(j+.5)*w;
     panel(u,a,.417,w-.19,H,.085,dark);
     panel(u,a,.476,w-.62,H-.44,.067,paint);
     panel(u,a,.531,w-1.03,H-.92,.064,glazed?(id===0?0xf3c786:id===5?0x91baac:0xf5d5a4):wood);
     if(glazed){
      for(let sign of [-1,1])panel(u,a+sign*5.64,.596,w-.92,.23,.08,dark);
      b(X(.62),y+a,Z(u),.12,1.51,1.51,brass).rotation.x=pi/4;
      b(X(.69),y+a,Z(u),.07,.94,.94,paint).rotation.x=pi/4
     }
    }
   }
   for(let a of [3.64,17.96,32.29]){
    panel(.06,a,-.43,1.54,1.62,.23,bronze);
    cylY(s*axis,y+a,pin,.185,1.88,brass,12)
   }
   // Small round brass knobs on both sides and a stop for the return knob.
   let latch=size-1.36;
   for(let v of [-1,1]){
    panel(latch,16.08,v*.552,1.28,3.93,.176,bronze);
    panel(latch,16.09,v*.676,1.09,3.74,.104,brass);
    panel(latch,15.29,v*.756,.19,.74,.076,dark);
    orb(X(v*.793),y+15.49,Z(latch),.094,.24,.24,black);
    panel(latch,16.89,v*.89,.32,.35,.45,bronze);
    orb(X(v*1.21),y+16.89,Z(latch),.45,.54,.54,brass)
   }
   panel(size-1.82,.94,-.88,.49,.51,.94,bronze);
   panel(size-1.82,.94,-1.345,.59,.57,.12,black);
   h.shade(X(0),y+.033,Z(mid),5.4,size+4.2,.46)
  }
 }
 if(bell){
  // Square piers, ceiling beams and stepped brackets at the edges of the two galleries.
  for(let [y,z] of [[50,30],[50,98],[102,30],[102,98],[102,-108],[102,-21]]){
   b(0,y-1.28,z,75.6,2.53,3.87,stained29);
   b(0,y-2.66,z,75.6,.46,4.05,dark);
   for(let s of [-1,1]){
    for(let j=0;j<4;j++)b(s*(31.8+.74*j),y-3.45-1.14*j,z,11.51-1.48*j,1.2,3.1,stained29)
   }
  }
  for(let s of [-1,1]){
   b(s*20.76,48.93,64,3.05,2.18,50,stained29);
   b(s*20.76,47.79,64,3.55,.44,50,dark);
   b(s*20.76,100.72,5,3.12,2.46,231,stained29)
  }
  for(let z of [32,70,108]){
   b(-94.28,48.72,z,108.26,2.37,2.95,stained29);
   for(let side of [-1,1])b(-94.28+side*49.5,47,z,8.75,1.21,2.72,dark)
  }
  for(let x of [-111,-76])b(x,48.88,69,2.68,2.23,109,stained29);
  // Leaded light in the porch door and the landing window above.
  for(let [Y,Z,W,H] of [[25.86,121.38,14.74,12.12],[85.61,123.53,31.82,8.08]]){
   for(let u of [-1,1]){
    for(let j=0;j<3;j++){
     const width=W/6,xx=u*(width*(j+.5));
     b(xx,Y,Z,width-.18,H-.33,.18,flat([0xffdb86,0x97d1be,0xf7b067][j]));
     for(let y of [-1,1])b(xx,Y+y*(H*.5-.83),Z-.1,width-.21,1.01,.17,flat([0xc96335,0xffdc82,0x387883][j]));
     b(xx,Y,Z-.16,width*.58,width*.58,.18,j===0?brass:0x42535a).rotation.z=pi/4;
     b(xx,Y,Z-.29,width*.41,width*.41,.16,flat(j===1?0xff9149:0xffedb7)).rotation.z=pi/4;
     b(xx+u*width*.49,Y,Z-.17,.21,H,.27,0x583127)
    }
    b(0,Y+u*(H/2-1.43),Z-.25,W,.21,.23,0x583127)
   }
   b(0,Y,Z-.19,.29,H,.27,0x563329)
  }
  yield;
 }

 const span=(sign,start,end)=>sign>0?[start,end]:[-end,-start];
 for(let upper=0;upper<2;upper++){
  let y=upper*52;
  for(let index=0;index<4;index++){
   let sx=index%2?1:-1,sz=index<2?-1:1,id=index+upper*4;
   facade(sx*150,0,-sx*pi/2,y,id).windowAt(...span(sx*sz,13,124),69*sx*sz);
   let faceZ=facade(0,125*sz,sz>0?pi:0,y,id);if(court&&[4,5,7].includes(courtLayout27(h.role)[id])||!court&&air&&[2,6].includes(id))faceZ.fill(...span(-sx*sz,39,151));else faceZ.windowAt(...span(-sx*sz,39,151),-95*sx*sz);
   const [along,cross]=blueprints28[h.role][id];
   facade(sx*39,0,sx*pi/2,y,id).join(...span(-sx*sz,12,124),false,-sx*sz*61,along);
   facade(0,13*sz,sz>0?0:pi,y,id).join(...span(sx*sz,40,149),false,sx*sz*94,cross);
   const X=facade(sx*39,0,-sx*pi/2,y,8),Z=facade(0,13*sz,sz>0?pi:0,y,8);
   X.join(...span(sx*sz,12,124),true,sx*sz*61,along);
   Z.join(...span(-sx*sz,40,149),true,-sx*sz*94,cross);
   if(bell){
    if(along===16)roomDoor30(sx,sz,y,id,along);
    if(sz<0||upper&&sx<0)X.lamp(sx*sz*(upper&&sz>0?113:101),28);
    if((upper||sx>0)&&!cross)Z.lamp(-sx*sz*66,26);
   }else{
   if(along===16)roomDoor30(sx,sz,y,id,along);
   if(along<42&&sz>0&&(upper||sx>0))X.frame(sx*96,28,23,14+(sx>0));
   if(along<42&&sz<0)X.frame(-sx*96,28,23,14+(sx<0));
   if(!cross&&!(h.role==='pilot'&&id%4===3)){
     const tall=h.role==='racer'&&id===0||h.role==='tea'&&id===1||h.role==='clock'&&id===2;
     Z.frame(-sx*sz*92,tall?36:30,tall?19:22,14+(sz<0))
   }
   else if(cross&&cross<=28)Z.frame(-sx*sz*123,27,19,14+(sx<0));
   }
   yield
  }
  // End windows of the gallery. The front door and service hatch on the
  // lower storey never share wall segments with a window or its trim.
  const front=facade(0,125,pi,y,8),end=facade(0,-125,0,y,8),left=facade(-150,0,pi/2,y,8),right=facade(150,0,-pi/2,y,8);
  end.windowAt(-39,39,0,39);
  left.windowAt(-13,13,0,14);
  if(upper){
   front.windowAt(-39,39,0,37);right.windowAt(-13,13,0,14)
  }else{
   front.fill(-39,39);
   const R=front.rect;
   R(0,18.13,1.6,22,36,1.45,dark);
   R(0,17.94,2.36,20.2,35.88,.71,air?0xba3641:heroColor);
   front.door(0);
   if(bell)for(let a of [3.8,17.96,32.21]){
    R(-10.64,a,2.81,1.82,1.64,.23,bronze);
    cylY(10.83,a,122.03,.21,1.94,brass,12)
   }
   for(let s of [-1,1]){
    R(s*4.52,9.42,2.77,7.83,14.26,.35,air?0x912738:0x195252);
    R(s*4.52,9.42,3.04,6.77,13.05,.3,air?0xd64646:heroColor);
    front.lamp(18.12*s,25)
   }
   R(0,25.86,2.81,16,13.52,.5,brass);R(0,25.86,3.1,14.83,12.32,.41,glass);
   R(0,25.86,3.37,.72,12.4,.36,white);R(0,25.86,3.37,14.8,.71,.36,white);
   for(let s of [-1,1])R(s*6.15,25.86,3.36,.31,12.4,.35,white);
   front.spots(0,25.96,4,26,27,.14);
   R(8.28,16.6,3.1,2.31,5,.39,brass);
   b(-8.28,17.5,121.38,1.08,1.09,.77,bronze);
   orb(-8.28,17.5,120.82,.547,.547,.571,brass);
   if(!court){
    R(0,14.88,3.28,10.8,3.37,.46,bronze);
    R(0,14.88,3.57,9.86,2.52,.26,navy);
    R(0,15.57,3.98,10.27,1.96,.46,brass).rotation.x=.22;
    for(let a of [-1,1])orb(a*4.59,15.74,120.79,.207,.212,.169,cream)
   }
   h.box(0,18,122.76,20.68,36,2.51);
   sheet(0,.046,115.8,19.95,9,0,13,true);
   if(court)right.windowAt(-13,13,0,14);
   else{
    // Damaged skirting and a crumbling plaster edge. The recess has depth,
    // with no luminous marker and no miniature hardware on the wall.
    right.fill(-13,-4.2);right.fill(4.2,13);right.fill(-4.2,4.2,7.5,50);
    const H=right.rect;
    H(0,3.72,-3.9,9.4,7.7,.41,0x201627);
    H(0,3.82,-3.12,8.51,7.65,.48,0x291d30,true);
    for(let f of [-1,1]){
     H(f*4.24,3.69,-1.49,.64,7.42,3.34,dark);
     H(4.13*f,4.87,.61,.57,4.96,1.86,oak).rotation.x=.1*f
    }
    const lip=air?[4.29,5.72,5.21,6.18,5.15,5.7,3.83]:[3.63,5.61,6.31,5.76,5.94,4.12,3.21];
    for(let i=0;i<7;i++){
     let z=-3.6+i*1.2,t=lip[i];
     H(z,(7.6+t)/2,.19,1.221,7.6-t,1.79,bone);
     H(z,t,.22,1.21,.42,1.57,honey).rotation.x=i%2?.26:-.21;
     if(i%2)H(z-.14,.14,2.33+.45*i,1.39,.24,.85,oak).rotation.y=i*.66
    }
    H(0,7.95,1.19,8.42,.93,.23,cream);H(0,8.51,1.25,8.59,.73,.58,heroColor);
    h.shade(146,.011,0,10,11,.8)
   }
  }
  for(let sx of [-1,1])for(let sz of [-1,1]){
   // Bullnose end posts mask the join between the east and west wing trims.
   b(sx*38.43,y+24,sz*12.43,1.99,48,1.97,cream,true);
   b(sx*38.43,y+3,sz*12.43,2.47,6,2.39,heroColor,true);
   b(sx*38.43,y+6.25,sz*12.43,2.57,.42,2.5,brass);
   b(sx*38.43,y+45.76,sz*12.43,2.37,3.67,2.42,heroColor);
   b(sx*38.43,y+47.6,sz*12.43,2.83,.6,2.78,brass)
  }
  yield
 }
 // A carved balustrade is backed by a single solid per straight run. Its
 // bearings meet end-to-end. The only breaks are the widths of actual stairs.
 const lift30=scale30.cm(scale30.rail)-12.35;
 function rail(x0,z0,x1,z1,y=52){
  const cross=z0===z1,L=abs(x1-x0)+abs(z1-z0),x=(x0+x1)*.5,z=(z0+z1)*.5;
  const W=cross?L:1.42,D=cross?1.42:L;
  h.box(x,y+6.17+lift30/2,z,W+(cross?.92:0),12.34+lift30,D+(cross?0:.92));
  for(let [a,w,t,c] of [[.71,1.31,1.49,heroColor],[1.55,.33,1.57,brass],[10.51+lift30,.42,1.32,brass],[11.59+lift30,1.52,1.57,dark]]){
   b(x,y+a,z,cross?L:t,w,cross?t:L,c)
  }
  const N=max(1,Math.ceil(L/2.86));
  for(let i=1;i<N;i++){
   const a=mix(x0,x1,i/N),d=mix(z0,z1,i/N),wide=i%6===0;
   let t=wide?1.23:.66;
   b(a,y+6.1+lift30/2,d,t,9.02+lift30,t,wide?dark:heroColor);
   if(wide||i%2===1)b(a,y+6.17+lift30/2,d,t+.25,wide?1.41:.78,t+.25,brass)
  }
 }
 const posts=new Set();
 function post(x,y,z){
  let k=x+','+y+','+z;if(posts.has(k))return;posts.add(k);
  b(x,y+6.32+lift30/2,z,1.84,12.64+lift30,1.84,heroColor,true);
  b(x,y+1.53,z,2.02,3.06,2.02,dark);
  for(let k of [3.16,10.51+lift30])b(x,y+k,z,1.98,.46,1.98,brass);
  b(x,y+12.41+lift30,z,2.35,.84,2.35,dark);
  cylY(x,y+13.3+lift30,z,.83,.89,brass,9,1.09);orb(x,y+14.39+lift30,z,1.23,1.29,1.23,glass)
 }
 for(let s of [-1,1]){
  for(let z of [levelZ,backZ])post(s*half,52,z);
  rail(s*half,backZ,s*half,levelZ);
  // Edge strip on the exposed slab, visible from the lower floor.
  b(s*(half+.16),50.79,(levelZ+backZ)*.5,1.36,2.42,levelZ-backZ,heroColor);
  b(s*(half+.16),49.51,(levelZ+backZ)*.5,1.54,.47,levelZ-backZ,brass)
 }
 if(h.role==='racer'){
  for(let x of [-half,half]){
   rail(x,39,x,89);b(x,50.95,64,1.32,2.43,50,heroColor);
   for(let z of [39,89])post(x,52,z)
  }
  for(let z of [39,89]){
   rail(-half,z,half,z);b(0,50.95,z,2*half,2.43,1.32,heroColor);
   b(0,49.58,z,2*half,.32,1.36,brass)
  }
 }
 const openAt=air?levelZ:backZ,closedAt=air?backZ:levelZ,landingX=air?axis33:0,topW=air?width33:22;
 rail(-half,closedAt,half,closedAt);
 b(0,50.76,closedAt,2*half,2.48,1.12,heroColor);
 b(0,49.46,closedAt,2*half,.45,1.24,brass);
 for(let s of [-1,1]){
  const u=landingX+s*topW/2;
  if(abs(s*half-u)<.01)continue;
  rail(s*half,openAt,u,openAt);
  b((s*half+u)*.5,50.85,openAt,abs(s*half-u),2.24,.76,heroColor)
 }
 function flight(x,base,z,direction,width,len,rise,count){
  const z1=z+len*direction,run=width*.62;
  const f=h.stair(x,base,z,0,direction,width,len,rise,count,run,.121);
  const step=len/count,dy=rise/count,H=12.37+lift30;
  const incline=(dx,offset,w,t,c)=>{
   let o=b(x+dx,base+rise*.5+offset,(z+z1)/2,w,t,hypot(rise,len),c);o.rotation.x=-direction*atan2(rise,len)
  };
  incline(0,-2.26,width,.96,dark);
  incline(0,.048,run,.119,heroColor);
  for(let s of [-1,1]){
   let dx=s*width*.5;
   for(let [v,k] of [[.44,.18],[.92,.34]])incline(s*(run/2-v),.153,k,.056,brass);
   incline(dx,-.94,1.41,3.35,dark);incline(dx,1.04,1.38,.38,brass);
   incline(dx,11.62+lift30,1.64,1.31,dark);incline(dx,10.66+lift30,1.44,.32,brass);
   post(x+dx,base,z);post(x+dx,base+rise,z1)
  }
  for(let i=0;i<count;i++){
   let u=z+direction*step*(i+.5),y=base+dy*i;
   b(x,y-.13,u,width,.26,step,honey);
   b(x,y+.5*dy-.13,u+direction*(step/2-.145),width-.19,dy,.29,bone);
   b(x,y-.34,u-direction*(step/2-.22),width-.26,.26,.44,oak);
   const tread=h.box(x,y-.98,u,width,1.96,step);
   if(tread)tread.flight10=f;
   for(let s of [-1,1]){
    let xx=x+s*width*.5;
    h.box(xx,y+(dy+H-2.4)*.5,u,1.42,H+dy+2.4,step+.042);
    if(count<=18){
     // Paired spindles per tread follow the same pitch as their rail.
     for(let q of [-.25,.25]){
      b(xx,y+dy*(.5+q)+5.83+lift30/2,u+q*direction*step,.61,10.46+lift30,.61,heroColor);
      b(xx,y+dy*(.5+q)+6.27+lift30/2,u+q*direction*step,.86,.84,.86,brass)
     }
     continue
    }
    b(xx,y+dy*.5+5.83+lift30/2,u,.68,10.46+lift30,.68,heroColor);
    b(xx,y+dy*.5+6.27+lift30/2,u,.94,.89,.94,brass);
    if(!(i%5))b(xx,y+dy*.5+4.39,u,.85,5.18,.85,honey)
   }
  }
 }
 if(air){
  // A real return staircase with a generous flat landing between the flights.
  const steps33=Math.ceil(scale30.stairs/2);
  flight(-axis33,0,-18,-1,width33,43,26,steps33);
  flight(axis33,26,-61,1,width33,43,26,steps33);
  b(0,24.93,-71,half*2+1.6,2.14,20,honey,true);
  sheet(0,26.038,-71,half*2-3,14,0,13,true);
  for(let s of [-1,1]){
   rail(s*half,-61,s*half,-81,26);post(s*half,26,-81);
   b(s*(half-.8),12,-79.5,2.14,24,2.14,dark,true);
   b(s*(half-.8),2.09,-79.5,2.48,4.16,2.44,brass)
  }
  rail(-gap33,-61,gap33,-61,26);rail(-half,-81,half,-81,26);
  h.shade(0,0,-72,66,36,.49)
 }else{
  flight(0,0,-16,-1,22,84,52,scale30.stairs);
  h.shade(0,0,-54,41,116,.53)
 }
 yield;
 // Through the glazing are several layers of a model neighbourhood with real
 // depth. Grass, road, trees, fences and roofs share the shell's local frame.
 const dome=mesh(live,new T.SphereGeometry(350,36,18),skyMat25(night)),origin=h.world(0,0,0);
 dome.renderOrder=11;dome.frustumCulled=false;
 h.tick(()=>{dome.material.uniforms.dusk.value=+night;dome.position.copy(camera.position).sub(origin)});
 b(0,-3,0,880,4,860,0x98c153);
 const farLeaf=[0x88bb4c,0x52a04e,0x3a8a51,0x62a476],facades=court?[0xec86a6,0xf0ba56,0x9dd5c5,0xe89886]:[0xe5a15d,0x8bbcb0,0xbfe1d3,0xedc987];
 for(let wall=0;wall<4;wall++){
  const a=pi*.5*wall,si=Math.round(sin(a)),co=Math.round(cos(a)),D=wall%2?150:125;
  let xt=(u,d)=>co*u-si*(D+d),zt=(u,d)=>-si*u-co*(D+d);
  const panel=(u,y,d,w,ht,t,c)=>b(xt(u,d),y,zt(u,d),si?t:w,ht,si?w:t,c);
  let grove=[];
  panel(0,7.5,33,352,17,1,0xd98f55);
  panel(0,15.86,33,352,1.06,1.24,0xffcd89);
  for(let j=-8;j<=8;j++)panel(j*22,8.55,33,1.41,18,1.54,0xe9ad72);
  if(wall===2){
   panel(0,-.55,105,480,1,47,0x697587);panel(0,-.27,75,475,.86,13,bone);
   for(let j=-9;j<=9;j++)panel(18*j,.019,105,9,.14,.91,white)
  }
  for(let j=-2;j<=2;j++){
   const u=j*111+14,s=.73+.25*random(),v=wall*211+j,x=xt(u-43,72),z=zt(u-43,72);
   grove.push([x,z,s,.87+.32*random()]);
   for(let f=0;f<3;f++)orb(xt(u-14+f*11,45),9+random()*7,zt(u-14+f*11,45),13,10+random()*11,13,farLeaf[(f+wall)%4]);
   let clev=60+25*random(),d=189+random()*18;
   panel(u,clev/2,d,91,clev,76,facades[(j+wall+2)%4]);
   for(let k of [-1,1]){
    let roof=panel(u+24*k,clev+9,d,57,3.1,83,air?0x775874:0x865041);
    if(si)roof.rotation.x=-k*si*.42;else roof.rotation.z=-k*co*.42;
    for(let m of [.25,.7]){
     panel(u+k*23,clev*m,d-38.6,21,19,1.6,white);
     panel(u+k*23,clev*m,d-39.56,18,16,.51,night?glass:0x6591b0);
     panel(u+k*23,clev*m,d-39.86,.87,16,.53,cream);
     panel(u+k*23,clev*m,d-39.86,18,.87,.62,cream)
    }
   }
   panel(u+22,clev+14,d,8,27,9,0xc05f4b)
  }
  forest25.skyline(live,grove);
  yield
 }
 // Both hanging lanterns use the copper, jade and amber panes in the front door.
 // A rigid central tube carries the weight. The leadwork meets at the ribs,
 // and the shallow glass dish has a second pattern visible from the floor.
 function bellLantern30(z,Y,scale,N){
   const rim=0x56372d, aged=0x93512c, gild=0xdca054, darkJade=0x225855;
   const opal=flat(0xffedbd),jade=flat(0x64b19a),saffron=flat(0xffb552),milk=flat(0xfff6d9);
   const R=6.8,half=pi/N,apothem=R*cos(half),height=Y+scale*7.9;
   const drum=(y,a,h,c,base=a)=>{
    // This is cut glass. Avoid smoothing its deliberately flat sides during the outdoor batch pass.
    const shell=new T.CylinderGeometry(a*scale,base*scale,h*scale,N);
    shell.userData.finished27=1;
    mesh(g,shell,c,0,Y+scale*y,z).rotation.y=half
   };
   const rimBar=(a,u,v,h,w,t,d,c,roll=0)=>{
    let p=b(scale*(v*sin(a)+u*cos(a)),Y+h*scale,z+scale*(v*cos(a)-u*sin(a)),w*scale,t*scale,d*scale,c);
    p.rotation.set(0,a,roll,'YXZ')
   };
   // The canopy is let into the plaster at 102. The straight stem terminates
   // slightly inside each of its two collars, even on the shorter lantern.
   cylY(0,101.78,z,3.12*scale,.55,rim,16);
   cylY(0,101.45,z,2.84*scale,.24,gild,16);
   cylY(0,100.81,z,2.56*scale,1.16,aged,16,1.02*scale);
   cylY(0,100.08,z,1.07*scale,.44,gild,16);
   cylY(0,(100.08+height)/2,z,.25*scale,100.08-height+.18,rim,10);
   drum(7.53,.76,.96,gild);drum(6.82,.89,.54,rim,1.12);
   drum(5.89,1.05,1.44,aged,3.07);drum(5.16,3.18,.32,gild);
   drum(4.14,3.08,1.84,darkJade,7.42);
   drum(3.23,7.54,.46,rim);drum(2.91,7.31,.24,gild);
   drum(2.32,R,1.02,saffron);drum(1.79,R+.12,.22,rim);
   drum(-.39,R,4.27,opal);drum(-2.52,R+.17,.33,rim);
   drum(-2.79,R+.06,.24,gild);
   drum(-3.71,R,1.69,milk,2.14);
   drum(-4.61,2.34,.31,rim);drum(-4.98,2.1,.45,aged,1.12);
   drum(-5.31,1.18,.31,gild);drum(-5.79,.8,.71,rim,.26);
   for(let i=0;i<N;i++){
    const a=i*tau/N,corner=a+half;
    rimBar(corner,0,R,.13,.31,5.64,.27,rim);
    rimBar(a,0,apothem+.07,-.32,1.93,1.93,.16,rim,pi/4);
    rimBar(a,0,apothem+.19,-.32,1.52,1.52,.16,i%2?jade:saffron,pi/4);
    rimBar(a,0,apothem+.28,-.32,.63,.63,.09,milk,pi/4);
    // Each expanding joint lands on a real octagonal vertex.
    const point=(r,y)=>[scale*r*sin(corner),Y+scale*y,z+scale*r*cos(corner)];
    beam(point(2,-4.66),point(R,-2.97),.23*scale,rim);
    beam(point(2.99,5.18),point(7.36,3.34),.21*scale,gild)
   }
   lights.push([0,Y-.8*scale,z,30*scale,26*scale,.21,[1,.66,.26]])
 }
 const center=h.role==='pilot'?-62:air?-46:1;
 if(bell){
   bellLantern30(64,72,1,8);
   bellLantern30(center,76,.73,6)
 }else if(court){familyLamp27(h,center);lights.push([0,72,center,37,31,.27,[1,.68,.32]])}else{
 for(let y of [101.5,94,87])cylY(0,y,center,y>100?5.65:1.67,.77,brass,14);
 cylY(0,94.5,center,.38,14,bronze,8);
 cylY(0,89.5,center,1.26,8,heroColor,12,2.23);
 for(let [y,r,c] of [[86,12.24,brass],[85,12.11,heroColor],[82,6.8,brass]]){
   ring(g,0,y,center,r,.51,c).rotation.x=pi/2
 }
 for(let i=0;i<8;i++){
  let a=i*pi/4,x=12.1*cos(a),z=center+12.1*sin(a);
  beam([0,93,center],[x,86,z],.21,bronze);
  beam([x,85,z],[x*.56,82,center+(z-center)*.56],.29,brass);
  if(!air||i%2){
   cylY(x,86.42,z,1.59,.54,bronze,9,.51);
   cylY(x,87.75,z,1.37,2.29,glass2,9,1.13);
   cylY(x,88.91,z,1.49,.26,brass,9);
   orb(x,84.2,z,.65,1.78,.62,glass)
  }
 }
 orb(0,81.43,center,4.12,4.08,4.08,glass);
 cylY(0,77.34,center,1.51,1.62,bronze,9,.32);
 lights.push([0,83,center,37,31,.27,[1,.6,.22]]);
 if(air){
  const model=new T.Group();
  for(let j=0;j<4;j++){
   let a=j*pi/2,u=cos(a)*12.25,v=sin(a)*12.25,Y=-10-j*1.1,C=[0xfe5642,0x6fbbdc,0xffb918,0xf3eec1][j];
   cyl(model,u,Y*.5,v,.046,-Y,bronze,4);
   let q=group(model,u,Y,v);q.rotation.y=-a+pi;
   cyl(q,0,0,0,.74,6.23,C,9,.39).rotation.x=pi*.5;
   cube(q,0,.48,.65,8.27,.23,1.52,C);
   cube(q,0,.37,-2.4,3.6,.21,.71,C);cube(q,0,.69,-2.6,.22,1.04,.81,C);
   for(let s of [-1,1])cube(q,s*3.41,.49,.65,.54,.25,1.53,navy);
   cube(q,0,0,3.25,.22,2.28,.33,brass);ball(q,0,.74,-.16,.56,navy);
  }
  const mobile=batch(model);live.add(mobile);mobile.position.set(0,85,center);
  h.tick((dt,t)=>{mobile.rotation.y=(h.get('hall')?t*.43:t*.078)%tau})
 }
 }
 // Pendant pairs above the runners. Soft additive pools are grouped into a
 // single draw for the entire residence. No point-light loops on mobile.
 for(let upper=0;upper<2;upper++){
  let y=upper*52;
  for(let [x,z] of [[0,73],[83,0],[-83,0],[0,36]]){
   if(bell&&(z===73||z===36||!upper&&x>0))continue;
   if(!air&&!upper&&z===36)continue;
   if(bell){
    cylY(x,y+49.74,z,1.62,.62,bronze,16);
    cylY(x,y+49.26,z,1.44,.43,brass,16,.73);
    cylY(x,y+46,z,.17,6.77,dark,8);
    cylY(x,y+42.74,z,.87,.81,bronze,12);
    cylY(x,y+41.58,z,1.22,1.74,heroColor,16,3.38);
    cylY(x,y+40.64,z,3.39,.29,brass,16);
    mesh(g,unit27(16,9),glass,x,y+40.51,z).scale.set(3.11,1.35,3.11);
    lights.push([x,y+40,z,15,13,.21,[1,.66,.28]]);continue
   }
   cylY(x,y+46,z,.144,8,dark,6);
   cylY(x,y+41.3,z,1.92,2.73,heroColor,12,4.51);
   cylY(x,y+39.97,z,4.44,.47,brass,12);
   orb(x,y+39.73,z,3.98,1.44,4.01,glass);
   lights.push([x,y+39,z,17,14,.21,[1,.66,.28]])
  }
 }
 yield;
 if(h.role!=='racer'){arrival27(h);yield}else{
 // A grandfather clock gives the entrance hall its own little mystery.
 // The mechanism and the item it needs are persistent per-address.
 const title=air?'The midnight flight':'The thirteenth chime',lost=air?'propeller':'clock key',
   state=()=>h.get('hallKey'),Zclock=96;
 {
  let z=Zclock;
  h.shade(-33,.01,z,18,23,.61);
  b(-33.78,16.83,z,6.26,33.66,12.8,dark,true);
  for(let [y,t,w,d,c] of [[1.09,2.19,8.47,15.41,oak],[2.32,.45,8.62,15.9,brass],[3.43,1.89,7.69,14.36,heroColor],[19.84,.67,7.73,14.41,brass],[20.71,1.08,7.98,14.8,oak],[33.86,.6,7.64,14.12,brass],[34.65,1.07,8.12,14.87,oak]]){
   b(-33.23,y,z,w,t,d,c,true)
  }
  b(-30.49,11.9,z,.59,14.92,10.04,heroColor);
  b(-30.05,11.89,z,.33,13.94,9.03,navy);
  for(let s of [-1,1]){
   cylY(-30.17,12.05,z+5.73*s,.76,15.44,oak,10);
   for(let y of [5.53,18.53])cylY(-30.17,y,z+5.73*s,.89,.82,brass,10);
   cylY(-30.16,36.42,z+5.49*s,.83,2.55,heroColor,8,1.2);
   orb(-30.16,38,z+5.49*s,1.02,1.02,1.02,brass);
   b(-29.83,14.88,z+3.16*s,.14,9.23,.14,brass);
   cylY(-29.83,10.87,z+3.16*s,.63,4.05,brass,8)
  }
  orb(-33.45,34.52,z,3.41,3.93,5.94,dark);
  for(let [x,r,t,c] of [[-30.61,6.44,1.38,brass],[-29.91,5.98,.51,heroColor],[-29.56,5.26,.45,cream],[-29.1,.67,.91,brass]])cylY(x,27.35,z,r,t,c,24).rotation.z=pi/2;
  for(let i=0;i<12;i++){
   const a=i*pi/6;
   b(-29.18,27.35+4.44*cos(a),z+4.44*sin(a),.31,i%3===0?1.28:.84,.37,navy).rotation.x=a
  }
  const hands=group(live,-29,27.35,z);
  for(let a of [1,-.84])cube(hands,0,(a>0?1.92:1.26)*cos(a),(a>0?1.92:1.26)*sin(a),.24,a>0?4.2:2.9,.41,a>0?navy:0xd64533).rotation.x=a;
  const pend=group(live,-29.12,18.8,z);
  cube(pend,0,-5,0,.32,10,.31,brass);cyl(pend,0,-10,0,2.26,.63,brass,15).rotation.z=pi/2;
  cyl(pend,.34,-10,0,1.46,.32,accent,13).rotation.z=pi/2;
  b(-28.98,2.83,z,.66,3.03,3.71,brass);
  orb(-28.52,3.37,z,.37,.69,.73,black);b(-28.58,2.61,z,.61,1.13,.63,black);
  h.tick((dt,t,p)=>{
    pend.visible=hands.visible=p.z>10&&p.y<50&&p.x<48&&p.x>-90;
    if(h.get('hall')){pend.rotation.x=.19*sin(t*3.2);hands.rotation.x-=dt*.16}
  })
 }
 const clues=[
  [court?'A missing minute':'Bell’s last race','“'+(court?'I was about to strike twelve.':'I was timing Bell.')+' A little squeak, a flash of brass and my hands froze. One of the mice took my key up the stairs. It was muttering about a red suitcase at the end of the left corridor.”'],
  ['Ground control','“My four little pilots are ready, but I can barely turn the carousel. I sent my spare propeller up in a little red suitcase. Ask the mouse at the end of the right corridor.”']
 ];
 const hideX=air?131:-131;
 h.task('hall',title,()=>state()?'Return the '+lost+' to the clock by the front door.':h.get('hallClue')?'Find the red suitcase upstairs. Face the stairs from the front door, then take the '+(air?'right':'left')+' corridor.':'What stopped the tall clock beside the front door?',-26,1,Zclock);
 const task=h.tasks[h.tasks.length-1];
 function route(){
  const toBag=h.get('hallClue')&&!state();
  task.p.copy(toBag?h.world(hideX,53,4):h.world(-26,1,Zclock))
 }
 route();
 h.action(-27.8,1.62,Zclock,'Check the clock',()=>{
  if(state()){h.win('hall',title,585);return}
  h.set('hallClue');route();h.say(...clues[+air])
 },5.42,()=>!h.get('hall'));
 function case26(x,y,z,w,c){
  h.shade(x,y,z,w*1.48,10,.43);
  b(x,y+2.65,z,w,5.3,4,c,true);
  for(let d of [-1,1]){
   b(x+d*w*.31,y+2.66,z,.59,5.47,4.15,honey);
   b(x+d*w*.31,y+3.49,z-2.09,.85,1.08,.26,brass);
   b(x+d*1.2,y+5.84,z,.33,1.1,.48,brass)
  }
  b(x,y+6.31,z,2.91,.44,.56,dark);
  b(x,y+.43,z,w+.19,.77,4.13,dark);
  b(x+1.08,y+2.92,z-2.17,1.8,1.31,.18,bone).rotation.z=.22;
  b(x+.96,y+2.96,z-2.31,1.32,.37,.18,heroColor).rotation.z=.22
 }
 for(let y of [0,52])for(let s of [-1,1]){
  let x=131*s,goal=y>0&&x===hideX;if(bell&&!goal)continue;
  case26(x,y,8.34,9.62,goal?0xd33144:heroColor);
  case26(x-8.62*s,y,8.13,6.36,y?oak:accent);
  h.breakable(x-13.78*s,y,6.2,'gift',s>0?0x2a8584:0xe24c4b)
 }
 h.action(hideX,53,5.84,'Open red suitcase',()=>{
  h.set('hallKey');route();h.toast(air?'Spare propeller!':'Lost clock key!','Try the clock near the front door')
 },4.7,()=>!state());
 yield;
 }
 // All traffic and the chase lane fit between these pieces. The gallery's
 // consoles stop well before the door casings and have usable shelf tops.
 function consoleTable26(s,y,z){
  let x=s*33.64;
  h.shade(x,y,z,16,37,.53);
  for(let u of [-1,1])for(let v of [-1,1]){
   let xx=x+u*2.54,zz=z+v*12.12;
   b(xx,y+6.77,zz,1.12,13.54,1.11,oak,true);
   b(xx,y+1.22,zz,1.48,2.46,1.48,dark);
   b(xx,y+2.67,zz,1.39,.51,1.39,brass)
  }
  b(x,y+4.22,z,6.74,.7,25.66,oak,true);
  b(x,y+11.79,z,6.88,2.87,26.41,heroColor,true);
  b(x,y+13.54,z,7.97,.81,28.81,dark,true);
  b(x,y+13.92,z,8.13,.36,28.64,honey,true);
  for(let j=-1;j<=1;j++){
   b(x-3.42*s,y+11.88,z+j*8.59,.64,2.37,8.06,oak);
   orb(x-4.01*s,y+11.88,z+j*8.59,.71,.43,.48,brass)
  }
  for(let i=0;i<8;i++){
   let t=3.37+1.57*random(),c=[heroColor,0xca453b,0x3a8077,0xd5ae73,navy,0x803453][(i+(y?3:0)+(s>0?2:0))%6],v=z-10.48+i*1.33;
   b(x,y+4.59+t/2,v,4.62,t,1.21,c,true);
   for(let hh of [5.05,4.13+t])b(x-2.38*s,y+hh,v,.38,.19,1.18,brass)
  }
  let X=x-.42*s;
  for(let i=0;i<3;i++){
   b(X,y+14.62+i*.97,z-7,5.64,.97,7.38,[accent,heroColor,navy][i],true);
   b(X-.21*s,y+14.64+i*.97,z-7,5.53,.65,7.53,bone)
  }
  if(y&&s>0&&h.role!=='racer'){
   cylY(x,y+14.4,z+6,3.19,.56,heroColor,18);
   cylY(x,y+14.81,z+6,2.79,.25,brass,18);
   let toy=group(g,x,y+14.97,z+6);toy.rotation.y=-pi*.5;toy.scale.setScalar(1.72);
   critter27(h,toy,accent,1);h.box(x,y+16.6,z+6,4.87,4.97,4.87)
  }else if(y&&s>0){
   cylY(x,y+14.43,z+6,2.91,.61,dark);
   cylY(x,y+15.69,z+6,.66,2.44,brass);
   orb(x,y+19.1,z+6,3.32,3.34,3.33,0x487fa7);
   for(let i=0;i<6;i++){
    let a=i*tau/6,u=x+cos(a)*2.8,v=z+6+sin(a)*2.8;
    orb(u,y+19+sin(i*4)*1.03,v,.83,1.52,1.01,i%2?0x6ea66a:0x99b75e).rotation.x=i*.4
   }
   ring(g,x,y+19.1,z+6,3.84,.19,brass).rotation.y=pi*.5;
   h.box(x,y+18.37,z+6,5.64,8.36,6.73)
  }else{
   cylY(x,y+14.43,z+6,2.12,.73,heroColor);
   cylY(x,y+17.21,z+6,.31,5.62,brass);
   cylY(x,y+20.6,z+6,2.08,4.03,glass,12,3.58);
   cylY(x,y+18.76,z+6,3.65,.56,accent,12);
   h.box(x,y+20.64,z+6,5.76,4.04,5.76);
   lights.push([x,y+20.17,z+6,17.6,19.5,.23,[1,.63,.22]])
  }
 }
 consoleTable26(1,0,96);
 if(!bell)consoleTable26(-1,52,96);consoleTable26(1,52,96);
 function ficus(x,y,z,sz){
  h.shade(x,y,z,14*sz,13*sz,.61);
  cylY(x,y+3*sz,z,4.19*sz,6*sz,oak,10,2.95*sz);
  cylY(x,y+5.89*sz,z,4.43*sz,1.23*sz,accent);
  cylY(x,y+6.56*sz,z,3.85*sz,.28*sz,dark);
  h.box(x,y+3.29*sz,z,7.56*sz,6.58*sz,7.55*sz);
  cylY(x,y+10*sz,z,.39*sz,7.66*sz,honey,7);
  for(let i=0;i<14;i++){
   const a=i*2.41,y0=y+(8.74+.66*i)*sz,r=(2.64-.075*i)*sz;
   let o=orb(x+r*cos(a),y0,z+r*sin(a),1.56*sz,3.9*sz,.89*sz,[0x68aa48,0x389969,0x257657,0x86b945][i%4]);
   o.rotation.order='YXZ';o.rotation.y=pi*.5-a;o.rotation.x=1.18-.055*i
  }
 }
 for(let y of [0,52]){
  for(let s of [-1,1]){
   if(!bell||y&&s<0||!y&&s>0)ficus(32*s,y,-117,1);
   if(!bell||!y&&s>0)ficus(33*s,y,23,.84);
   if(!bell)h.breakable(33*s,y,-89,'can',heroColor)
  }
  yield
 }
 if(bell){
  // In the pantry a pair of doors connect the breakfast room to the winter garden.
  // The family came in here with muddy boots. A little downstairs washroom
  // conceals the broken outside board. A toy can still traverse this entire route.
  const wood=stained29,ink=0x243443,tile=0x2b736d,copper=0xb86c3b,red=0xb0382f,iron=0x46323a;
  const rb=(x,y,z,w,l,d,k,r)=>roundBox(g,x,y,z,w,l,d,k,r);
  const vase=(x,y,z,r,H,col)=>{
   cylY(x,y+H*.3,z,r,H*.6,col,16,r*.65);cylY(x,y+H*.72,z,r*.55,H*.26,col,16,r);
   cylY(x,y+H*.91,z,r*.55,H*.18,col,16);
   cylY(x,y+H*.99,z,r*.66,H*.08,cream,16);cylY(x,y+H*1.04,z,r*.48,.07,dark,16)
  };
  for(let s of [-1,1]){
   const z=s*8.9,paint=s>0?tile:0x467970;
   // China presses. The two recessed toe kicks leave the central aisle open.
   b(60,7.22,z,32,14.44,5.6,paint,true);
   b(60,1,z-s*2.86,31,1.96,.17,ink);
   for(let j=0;j<4;j++){
    let x=48.24+j*7.84;
    b(x,7.99,z-s*2.83,7.53,11.53,.24,0x174246);
    b(x,8,z-s*3.1,7.18,11.26,.42,0x418580);
    b(x,8,z-s*3.36,5.62,9.69,.18,paint);
    orb(x+(j%2?-2.52:2.52),11.67,z-s*3.71,.37,.37,.51,brass)
   }
   b(60,14.94,z,33.23,1,6.91,cream,true);
   b(60,15.52,z,33.31,.23,7.1,oak);
   h.shade(60,.02,z,43,16,.62);
   if(s<0){
    b(60,28.85,-11.24,32,25.26,.77,wood);
    for(let j of [-1,0,1])b(60+j*15.75,28.81,-9.06,.72,26,5.4,wood,true);
    for(let j=0;j<4;j++)b(60,16.52+j*8.41,-9.16,32.71,.71,5.6,wood,true);
    for(let j=0;j<3;j++)for(let n=0;n<4;n++){
     let x=48.3+n*7.8,y=16.91+j*8.41;
     if((j+n)%3===0){for(let i=0;i<5;i++)cylY(x,y+.26+i*.55,-8.95,2.52,.52,i%2?cream:0xe9ac76,16,2.07)}
     else vase(x,y,-8.81,1.66,5.38+(n%2),[0xf1c997,0x458d80,0xc95939][(n+j)%3])
    }
    b(60,42.5,-9.23,33.42,1.54,6.37,dark)
   }else{
    for(let j=0;j<3;j++){
     let x=49+5.9*j,H=7-j;
     cylY(x,15.68+H/2,8.86,2.51,H,j===1?cream:0xd99448,18);
     cylY(x,15.83+H,8.86,2.64,.52,wood,18);
     orb(x,16.4+H,8.86,.63,.68,.63,brass);
     b(x,18.79,6.31,3.16,1.96,.16,dark);b(x,18.84,6.19,2.4,.48,.11,cream);
     h.box(x,15.7+H/2,8.86,4.5,H+1,4.5)
    }
    // Peg rail. An apron strap and a tea towel hanging freely.
    b(60,33.43,11.2,30,1.72,1.42,wood);
    for(let n=0;n<6;n++)orb(47.54+5*n,33.43,9.89,.49,.49,.77,brass);
    for(let j=0;j<7;j++)b(67.67+j*.97,26.32,9.36-.28*cos(j*2),1.03,13+.37*sin(j),.51,[0xf5d996,cream,0xbe3c3f,cream][j%4])
   }
  }
  cylY(66,49.76,0,1.64,.59,bronze,16);
  cylY(66,49.31,0,1.41,.42,brass,16,.79);
  cylY(66,46.54,0,.17,6.11,bronze);cylY(66,43.1,0,1.06,1.14,dark,12,1.54);
  cylY(66,42.46,0,1.66,.43,brass,16);
  mesh(g,unit27(16,10),glass,66,40.23,0).scale.set(2.83,2.5,2.83);
  lights.push([66,39.81,0,16,17,.25,[1,.61,.32]]);
  // Three short sliding leaves fit on the return, with no swing over the basin.
  for(let s of [-1,1]){
   b(111,25,s*10-.85,2,50,5.98+1.7*s,wood,true);
   b(111,17.63,s*7.35-1.7,2.87,35.26,1.06,cream,true);
   b(111,17.64,s*8.11-1.7,3.43,35.28,.44,brass);
   b(130.65,11.6,s*11.43,37.34,23.2,.63,0x699895);
   for(let j=0;j<8;j++)b(130.65,1.48+2.88*j,s*11.1,37.24,.138,.18,cream);
   for(let j=0;j<6;j++)b(115.1+6.13*j,11.72,s*11.07,.12,22.87,.2,cream);
   b(130.65,23,s*11.26,37.41,.68,.94,cream)
  }
  b(111,42.51,-1.7,2,15,14.01,wood,true);b(111,35.76,-1.7,3.25,1.56,18,cream);
  b(113.51,35.7,1.01,2.16,1.13,20.04,wood);
  for(let i=0;i<3;i++){
   let x=113.03+.59*i,z=7.66+i*.46;
   b(x,35.03,1.01,.48,.37,19.98,brass);
   b(x,17.51,z,.39,34.64,4.88,wood,true);
   for(let f of [-1,1]){
    b(x+f*.212,22.65,z,.067,21.06,3.94,0x96c6bf);
    b(x+f*.209,6.32,z,.063,9.62,3.94,tile);
    for(let y of [15.26,30.11])b(x+f*.247,y,z,.051,.26,4.06,dark)
   }
   if(!i){b(x-.25,16.9,z-1.85,.061,3.12,.83,brass);b(x-.29,16.91,z-1.85,.031,2.38,.44,ink)}
  }
  sheet(130.6,.057,0,37.54,23.98,0,10,true,0,.96,0,.66);
  // Pedestal basin, waste and chrome fittings against the tile wall.
  const enamel=0xfff6df,nickel=0x95adad;
  cylY(122,7,-7.76,2.11,14,enamel,18,2.5);h.box(122,6.71,-7.76,4.52,13.42,4.2);
  orb(122,13.32,-7.32,7.08,2.26,4.34,enamel);
  rb(122,15.04,-7.29,14.15,1.83,8.15,enamel,.81);
  h.box(122,14.23,-7.29,13.92,3.4,7.94);
  orb(122,15.93,-6.77,5.7,.14,2.77,0x9ebfb9);cylY(122,16.07,-6.62,.79,.11,iron,16);
  cylY(122,18.19,-9.95,.45,4.6,nickel,12);b(122,20.36,-8.65,.94,.77,2.99,nickel);
  for(let s of [-1,1]){cylY(122+s*3,16.62,-9.92,.7,1.33,nickel);b(122+s*3,17.42,-9.92,2.03,.39,.6,s>0?0x2b7dae:red)}
  b(122,31,-10.75,16,19.39,1.21,wood);
  b(122,31,-10.08,14.65,18.01,.24,brass);
  b(122,31,-9.87,14.01,17.33,.21,0x97bdbe);
  for(let i=0;i<2;i++)b(118.67+3*i,31.6,-9.73,i?.47:1.63,13.4,.1,0xcce4d9).rotation.z=-.28;
  for(let x of [116.4,122,127.6])orb(x,42,-9.41,1.37,1.37,1.37,glass);
  lights.push([122,41.69,-8.95,19,9,.33,[1,.72,.46]]);
  h.shade(122,.085,-7.53,17,12,.62);
  // Toilet and a half-unrolled paper tube. Clear shot to the crack from the door.
  rb(137,11.6,9,10.81,12,4.26,enamel,.82);
  rb(137,17.84,9,11.37,.76,4.91,white,.29);b(132.76,15.76,6.83,2.35,.73,.61,nickel);
  h.box(137,11.6,9,10.81,13.24,4.26);
  orb(137,5.37,5.26,4.49,3.64,4.91,enamel);
  cylY(137,2.19,6,2.56,4.38,enamel,20,3.61);
  orb(137,8.83,5.19,4.8,.72,5.53,0x417166);orb(137,9.13,5.19,4.73,.74,5.41,0x579084);
  h.box(137,5.04,5.37,8.85,9.79,9.38);h.shade(137,.08,5.52,14,17,.59);
  b(126,12,10.29,6.8,.63,1.89,brass);
  cylY(126,11.68,8.77,2.13,4.18,white,20).rotation.z=pi/2;b(126,8.99,6.66,4.04,5.42,.139,cream);
  for(let i=0;i<3;i++)b(126,6.43+i*.25,6.53,4.02,.068,.11,0xd1b9a3);
  for(let j=0;j<3;j++){
   b(137+j*1.83,31,-10.85,1.94,14.51,.72,j===1?0xf2c266:tile);
   b(137+j*1.83,25,-10.35,1.94,.61,.3,cream)
  }
  b(139,38.38,-10.58,11.37,.63,.7,brass);
  yield;
  // The winter end of the landing. The window seat fits under the sill.
  // Elsie's height was marked on the stile, the old cork helmets get smaller
  // toward the window. Pinning up her ribbon makes this a family display.
  const moss=0x376b5d;
  b(142.75,56.11,0,9.71,8.22,21.72,wood,true);
  for(let i=-1;i<=1;i++){
   b(137.64,56.31,i*6.94,.43,6.33,6.53,dark);
   b(137.3,56.31,i*6.94,.31,5.41,5.74,oak);
   orb(136.88,57.23,i*6.94,.51,.47,.47,brass)
  }
  rb(142.4,61.28,0,10.16,2.02,21.68,moss,.88);h.box(142.4,61.28,0,10.04,2,21.63);
  rb(144,65.14,7.89,6.2,6.75,2.16,red,.74).rotation.x=.21;
  h.shade(141,52.06,0,23,32,.56);
  for(let i=0;i<3;i++){
   b(142.12,62.81+.95*i,-5.04,6.45,.91,7.37,[0xe4a54e,0x983330,ink][i],true).rotation.y=.12*i;
   b(141.98,62.81+.95*i,-5.02,6.47,.54,7.12,cream).rotation.y=.12*i
  }
  const porcelain=0xf3deb1;
  for(let n=0;n<2;n++){
   let x=n?121:103,c=n?red:moss,r=n?3.16:4.13,z=7.6;
   b(x,71.92,10.63,4.13,6.14,2.57,wood);
   cylY(x,72,8.14,.48,5.85,brass,12).rotation.x=pi/2;
   orb(x,74.25,z,1.17*r,r*.91,r,c);
   orb(x-r*.72,73.67,z-.32,.72*r,.29*r,.91*r,porcelain);
   orb(x,72.13,z-.56,.99*r,.45*r,.87*r,ink);
   b(x,74.45,z-r+.09,3.28,1.24,.54,cream);
   for(let i of [-1,1])b(x+i*.98,74.46,z-r-.23,.42,1.03,.31,brass);
   let strap=ring(g,x,70.8,z-.95,r*.58,.18,dark);strap.scale.y=1.26
  }
  // Backboard of the first race. An arched shield and three worn race tags.
  b(-89,64.7,-11.75,22.5,24.9,.42,wood);
  for(let n=0;n<3;n++){
   let x=-89+6.52*(n-1),z=-11.23,y=67.8;
   b(x,y,z,5.5,8.77,.45,[moss,red,0x344463][n]);
   for(let f of [-1,1])b(x+f*2.28,y,z+.3,.21,8.54,.27,cream);
   cylY(x,y+.99,z+.48,1.76,.42,brass,16).rotation.x=pi/2;
   cylY(x,y+.99,z+.73,1.42,.13,n===1?cream:dark,16).rotation.x=pi/2;
   for(let i=0;i<=n;i++)b(x+(i-n*.5)*.68,y+.99,z+.85,.35,1.45,.16,n===1?red:cream)
  }
  for(let f of [-1,1])b(-89+9.82*f,64.7,-11.41,.56,24.19,.33,honey);
  b(-89,77.11,-11.2,23.4,1.06,1.44,dark);
  // Faint pencil marks climb just one side of the frame to the private rooms.
  for(let i=0;i<7;i++){
   let y=67+i*1.48+.28*sin(i),w=i===6?1.72:1.42;
   b(-36.96,y,70.03,.11,.134,w,iron).rotation.x=.072*sin(i);
   if(i%2===0)b(-36.94,y+.21,70.56,.12,.54,.11,red)
  }
  yield;
  // Tiled fireplace on the old cross-passage wall. The sofa faces the TV,
  // with a clear path behind it and a settle at either side of the hearth.
  const cx=-94;
  function hearth(x,y,z,w,H,d,k,solid=false){return b(cx+x,y,14+z,w,H,d,k,solid)}
  hearth(0,25,2.44,38,50,4.87,0xc98453,true);
  hearth(0,1.02,5.43,41,2.04,10.84,iron,true);
  hearth(0,1.99,5.46,41.55,.41,10.97,tile,true);
  h.shade(cx,.083,23,62,19,.59);
  for(let j=-5;j<=5;j++)hearth(j*3.69,2.21,8.62,3.56,.15,4.46,j%2?0x54887d:0x428277);
  hearth(0,15.03,5.1,38.1,25.84,.51,ink);
  for(let i=-5;i<=5;i++)for(let j=0;j<7;j++){
   if(abs(i)<4&&j<5)continue;
   let x=i*3.421,y=4.05+3.54*j;
   hearth(x,y,5.59,3.34,3.44,.52,[0x347268,0x24675a,0x518373,0x307868][(i*13+j*3)&3]);
   if(j===5&&abs(i)%2===0){
    hearth(x,y,5.94,1.93,1.93,.16,brass).rotation.z=.7854;
    hearth(x,y,6.06,1.57,1.57,.1,copper).rotation.z=.7854;
    hearth(x,y,6.16,.83,.83,.12,cream).rotation.z=.7854
   }
  }
  hearth(0,11.01,5.46,23.97,17.44,.29,0x241929);
  for(let j of [-1,1]){
   hearth(j*11.66,10.88,5.94,.48,17.12,.73,iron);
   hearth(j*15.36,25.72,6,3.2,4.35,2.46,wood);
   hearth(j*15.36,24,6,.67,2.1,1.72,brass);
   for(let p=0;p<2;p++){
    let log=cylY(cx+1.04*j,4+p*1.53,21.12+p*.84,1.03,15.72,j>0?dark:0x633329,12);
    log.rotation.z=pi*.5+.16*j
   }
   // Built-in window seats with panelled blanket drawers.
   const x=26.4*j;
   hearth(x,4.15,4.88,14.44,8.3,9.7,wood,true);
   for(let s of [-1,1]){
    hearth(x+s*3.38,4.19,9.81,6.44,6.67,.47,dark);hearth(x+s*3.38,4.19,10.12,5.84,5.91,.38,oak);
    hearth(x+s*3.38,5.14,10.59,3.1,.52,.67,brass)
   }
   rb(cx+x,9.24,19.25,14.24,2.18,9.64,j>0?0x9c3b2e:tile,.75);h.box(cx+x,9.24,19.25,14,2.18,9.61);
   hearth(x,13.78,1.73,14.43,11.35,2.45,wood,true);
   for(let n=-3;n<=3;n++)hearth(x+n*1.94,14.67,3,1.63,7.79,.39,oak);
   hearth(x,19.64,1.91,14.72,1.19,3.52,dark,true);
   h.shade(cx+x,.01,19,24,20,.62)
  }
  for(let j=-5;j<=5;j++){
   hearth(j*1.91,5.33,9.36,.22,6.15,.28,iron);
   if(abs(j)===5)orb(cx+j*1.91,8.57,23.36,.57,.57,.57,brass)
  }
  for(let y of [3.87,7.67])hearth(0,y,9.43,19.45,.39,.52,iron);
  h.box(cx,5.18,23.39,19.57,6,.67);
  for(let [y,w,d,H,k] of [[27.11,39,7.53,.61,dark],[28.13,40.39,8.53,1.41,wood],[29.04,41.25,9.11,.48,honey]])hearth(0,y,d/2,w,H,d,k,true);
  // A hammered copper sun in the panel over the mantel.
  hearth(0,39.62,4.91,36.92,19.81,.48,wood);hearth(0,39.52,5.31,32.01,16.56,.52,0x5a3025);
  for(let i=-7;i<=7;i++){
   let a=i*pi/15;beam([cx+6*sin(a),32+5.62*cos(a),19.86],[cx+14*sin(a),32+14.46*cos(a),19.86],.5,brass)
  }
  orb(cx,34.38,20.05,5.07,4.48,.75,0xd36d31);
  for(let j of [-1,1])vase(cx+16.78*j,29.33,19.73,2,6.42,tile);
  for(let i=0;i<4;i++)hearth(26.4,10.94+i*1.22,5.83,10.41-.67*i,1.16,5.32,[red,tile,cream,iron][i],true).rotation.y=i*.067;
  // Behind the grate a disk of punched red card has fallen from a scrapbook.
  const cog=new T.Group();
  for(let j=0;j<14;j++){
   let a=j*tau/14;
   cube(cog,1.64*sin(a),1.64*cos(a),0,.54,.62,.39,red).rotation.z=-a
  }
  for(let [r,z,col] of [[1.51,0,red],[1.31,.21,cream],[1.06,.27,red],[.41,.31,ink]])cyl(cog,0,0,z,r,.29,col,24).rotation.x=pi/2;
  for(let j=0;j<6;j++)ball(cog,.8*cos(tau*j/6),.8*sin(tau*j/6),.42,.15,brass);
  const gear=batch(cog);live.add(gear);
  // A real cupboard below the straight stair. Its low rear service panel
  // is missing, exposing a cardboard theatre fastened to the underside.
  for(let j of [-1,1]){
   for(let i=0;i<scale30.stairs;i++){
    let dz=84/scale30.stairs,z=-16-(i+.5)*dz,H=52/scale30.stairs*i-.91;
    if(H<1)continue;
    b(j*10.29,H/2,z,1.08,H,dz,wood,true);
    if(H>12)b(j*10.86,(H-.84)/2,z,.14,H-3.93,dz-.36,0xb37448)
   }
   b(j*10.96,.91,-63,.38,1.75,73,dark);
   b(j*8.15,23.79,-99.26,4.94,47.56,1.32,wood,true);
   b(j*5.54,4.76,-99.45,.48,9.55,1.94,dark,true);
   b(j*9.22,18,-100.11,1.68,36,.65,oak)
  }
  b(0,28.41,-99.26,11.48,38.34,1.31,wood,true);
  b(0,9.46,-99.66,11.51,.74,2,dark,true);
  b(0,26.28,-100.14,15.29,30.23,.64,dark);
  for(let j of [-1,1]){
   b(j*3.69,26.14,-100.54,7.21,29.33,.38,wood);
   for(let k=0;k<2;k++)b(j*3.69,18.71+k*14.87,-100.78,5.57,12.84,.21,oak);
   orb(j*1.36,25.75,-101.21,.53,.53,.62,brass)
  }
  h.shade(0,.084,-99.54,24,26,.61);
  b(0,7.28,-44,20,14.56,1.42,wood,true);
  b(0,10.6,-59,19.77,21.2,.74,ink,true);
  b(0,11.1,-59.56,18.71,16.8,.82,0x7f3a2d,true);
  b(0,11.4,-60.1,17.44,12.19,.48,0xd59b56,true);
  b(0,11.4,-60.37,16.84,11.56,.21,0x41252e);
  b(0,4.28,-60.94,18.62,.87,4.36,wood,true);
  for(let i of [-1,1]){
   b(i*9,11.64,-60.51,1.13,13.8,1.41,red);
   b(i*9,10.62,-61.25,1.21,1.2,.24,brass)
  }
  for(let i=-4;i<=4;i++)orb(i*1.83,18.36,-60.24,.47,.49,.51,glass);
  b(0,1.92,-60.56,18.52,3.84,2.63,0x352333,true);
  // A simple warm lamp pulls the eye into the gap at toy height.
  b(0,13.26,-98.42,1.54,2.71,.62,bronze);
  b(0,13.48,-97.14,.37,.37,2.64,dark);
  cylY(0,12.4,-96,.21,2.23,bronze,10);
  cylY(0,11.24,-96,.51,.83,red,16,1.77);
  cylY(0,10.81,-96,1.78,.23,brass,16);
  mesh(g,unit27(14,8),glass,0,9.96,-96).scale.set(1.35,1.27,1.35);
  lights.push([0,9.37,-96,15,13,.38,[1,.53,.19]]);
  h.shade(0,.08,-79,33,58,.67);
  const socket=-7.02;
  b(socket,1.94,-80.98,4.23,3.88,2.17,wood,true);
  cylY(socket,2.27,-82.12,1.78,.33,ink,16).rotation.x=pi/2;
  cylY(socket,2.27,-82.64,.27,1.15,brass,10).rotation.x=pi/2;
  // Extras painted on the card are static. Only the two silhouettes move.
  const last='lastHeat29',wheel='wheel29',fitted='axle29',ticket='Ticket for two',title='The last heat';
  let running=-55;
  const paperSky=tex(512,320,(c,W,H)=>{
   const rect=(x,y,w,h,k)=>{c.fillStyle=k;c.fillRect(x,y,w,h)};
   const dot=(x,y,r,k)=>{c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=k;c.fill()};
   const g=c.createLinearGradient(0,0,0,260);
   g.addColorStop(0,'#242044');g.addColorStop(.4,'#8c4964');g.addColorStop(.88,'#f49a55');g.addColorStop(1,'#fde4a1');
   rect(0,0,W,H,g);dot(254,154,86,'#ffecaf');
   const rnd=seed8(1815);
   for(let i=0;i<65;i++)dot(rnd()*W,rnd()*126,.66+rnd()*1.73,'#fff0bf');
   for(let y=0;y<2;y++)for(let x=-10;x<566;){
    let w=14+rnd()*41,h=30+rnd()*34,l=186+y*30-h;
    rect(x,l,w,128,y?'#47334f':'#9e4a51');
    for(let i=0;i<3;i++)rect(x+5+i*8,l+8,4,8,rnd()>.54?'#ffca66':'#684158');x+=w+2
   }
   const d='#261d35';
   for(let x of [79,431]){
    rect(x-3,79,6,156,d);rect(x-27,79,54,22,d);
    for(let i=-2;i<=2;i++)dot(x+i*10,90,4,'#fff5ca')
   }
   rect(0,213,W,109,d);rect(0,228,W,3,'#c98265');
   for(let i=0;i<19;i++)rect(i*28,269,14,3,'#b07a68');
   for(let i=0;i<4;i++)for(let j=0;j<10;j++)if((i+j)%2)rect(425+9*i,230+9*j,9,9,'#fde7ad');
   // Clipped paper spectators in the same light as the old VHS.
   for(let [x,y,s] of [[115,154,1],[157,173,.66]]){
    dot(x,y,15*s,d);rect(x-8*s,y+8*s,16*s,31*s,d);
    dot(x,y+38*s,23*s,d);rect(x-21*s,y+36*s,42*s,35*s,d);
    if(s<1)dot(x-14*s,y-5*s,10*s,d);else rect(x-16,y-10,39,6,d)
   }
   for(let i=0;i<1800;i++)rect(rnd()*512,rnd()*320,rnd()*3,1,'#ffde9e19')
  });
  let skyboard=new T.MeshBasicMaterial({map:paperSky});
  const screen=mesh(live,new T.PlaneGeometry(16.52,11.13),skyboard,0,11.4,-60.51);screen.rotation.y=pi;
  const racers=[red,0x298a7d].map((c,i)=>{
   const q=new T.Group();
   cube(q,0,0,0,2.43,.53,.14,c);cube(q,.22,.4,0,1.18,.44,.13,c);
   cube(q,.23,.4,-.108,.89,.28,.12,ink);
   for(let s of [-1,1]){
    cyl(q,s*.76,-.24,-.18,.36,.15,ink,14).rotation.x=pi/2;
    cyl(q,s*.76,-.24,-.28,.19,.08,cream,14).rotation.x=pi/2
   }
   ball(q,-1.24,.079,-.22,.19,flat(0xffde86));
   let car=batch(q);live.add(car);return car
  });
  const lighting=mesh(live,unit27(12,8),new T.MeshBasicMaterial({color:0xffb246,transparent:true,opacity:.13,depthWrite:false,blending:T.AdditiveBlending}),0,11.2,-61);
  lighting.scale.set(9.32,7.12,.85);
  function scene29(dt,t,p){
   const ready=!!h.get(fitted),play=t-running;
   gear.visible=ready||!h.get(wheel);
   gear.position.set(ready?socket:cx+4.74,ready?2.27:4.13,ready?-82.68:22.89);
   gear.rotation.y=ready?pi:0;gear.rotation.z=ready?min(10,play)*2.4:.17;
   if(p.y>42||abs(p.x)>49||p.z> -28){lighting.visible=screen.visible=racers[0].visible=racers[1].visible=false;return}
   screen.visible=racers[0].visible=racers[1].visible=true
   let on=ready&&play<10;
   lighting.visible=on;
   let l=on?1+sin(t*19)*.05:ready?.72:.33;skyboard.color.setRGB(l,l*.96,l*.85);
   for(let i=0;i<2;i++){
    let car=racers[i];
    let a=clamp(play/3.9,0,1),b=clamp((play-4.18)/1.67,0,1),c=clamp((play-6.4)/2.93,0,1);
    let pos=i?.38*min(1,play/2.09):a*.847-.487*b;
    if(!ready)pos=0;
    car.position.set(6.32-12.18*mix(pos,1,c),i?6.84:8.38,-60.89);
    car.rotation.z=on&&i&&play>2.09&&play<5.58?.13*sin(t*18):0;
    car.scale.x=!i&&play>4.18&&play<6.04&&ready?-1:1
   }
  }
  h.tick(scene29);scene29(0,time,h.pos());
  h.action(cx+4.74,2.06,25.2,'Pull the cardboard wheel',()=>{
   gear.visible=false;h.set(wheel);sfx('button');
   h.say(ticket,'A little gear cut from a cereal box. In pencil on the back, “Admit two. Around the back of the stairs, under the little cupboard doors.”')
  },5.2,()=>!h.get(wheel));
  const show=()=>{
   if(!h.get(wheel))return h.say('A cardboard theatre','An axle sticks out of a pencil box. A scrap of red card is caught on the end. The torn corner is dusty with soot.');
   h.set(fitted);running=time;sfx('shop.winder');
   h.jump(-.61,.04,-85.14,pi);pitch=.235;lookTime=12;cameraStep(.01,true);
   h.toast('The last heat','Elsie in green. Flick in red.')
  };
  h.action(socket,1.83,-83.09,'Fit the wheel',show,5.63,()=>!h.get(fitted));
  h.action(socket,1.83,-83.09,'Replay the race',show,5.63,()=>h.get(fitted)&&time-running>9.55);
  // The track resolves into a handwritten message that physically drops
  // into the room. It can be retrieved on a later visit if the toy left early.
  const note29=new T.Group();
  cube(note29,0,0,0,4.12,.22,2.69,cream);
  for(let i=0;i<4;i++)cube(note29,.22*sin(i),.12,-.81+i*.39,2.72+.33*cos(i),.03,.11,ink);
  ball(note29,1.39,.174,.82,.362,red).scale.y=.41;
  let note=batch(note29);live.add(note);note.visible=false;
  const available=()=>h.get(fitted)&&time-running>=10.78&&!h.get(last);
  h.tick((dt,t,p)=>{
   let a=clamp((t-running-9.29)/1.48,0,1);
   note.visible=h.get(fitted)&&a>0&&!h.get(last);
   if(note.visible){
    note.position.set(sin(a*pi*2)*1.83,4.78-4.56*a*a,-62.3-a*5.36);
    note.rotation.set(.15*sin(a*pi*3),a*2.85,.28*sin(a*pi*4))
   }
  });
  h.action(0,1,-67.65,'Read the folded note',()=>{
   h.win(last,title,1050);
   h.say('In Dad’s handwriting','“I saw you turn back for her, Flick. I kept the camera running. Your secret’s safe with me.” Below it, two tiny tyre marks in red paint.')
  },5.16,available);
  h.task(last,title,()=>!h.get(wheel)?'A red cardboard cog fell through the grate in the family lounge.':!h.get(fitted)?'Look behind the stairs from the ground floor. Find the bare axle under the cupboard.':available()?'A note dropped out beneath the finish line.':'Watch what Flick does at the finish.',cx+4.74,2.1,25.2);
  h.tasks.at(-1).route=()=>!h.get(wheel)?h.world(cx+4.74,2.1,25.2):h.pos().z> -98&&(abs(h.pos().x)>10||h.pos().z> -57||h.pos().y>23)?h.world(0,1,-108):h.get(fitted)?h.world(0,1,-67.65):h.world(socket,1.83,-83.09);
  yield;
 }

 // Two pairs of muddy boots left beside the door.
 for(let i=0;i<4;i++){
  const x=-32.8,z=107.03+i*4.26,c=i<2?0xa83d3e:heroColor,H=i<2?4.9:7.48;
  b(x,.62,z,7.71,1.24,3.69,dark,true);
  orb(x-1.61,1.28,z,2.56,1.84,1.91,c);
  cylY(x+1.34,H/2+.43,z,1.98,H,c,10,1.87);
  h.box(x+1.34,H/2+.28,z,3.97,H+.58,3.85);
  cylY(x+1.34,H+.16,z,2.11,.64,brass,10);
  cylY(x+1.34,H+.52,z,1.67,.21,black,10);
  for(let j=0;j<3;j++)b(x-1.62+.64*j,3.03,z,.28,.23,2.09,bone)
 }
 h.shade(-32,.01,113,14,24,.62);
 // One small baked overlay per floor for contact shadows along the
 // panelling and warm, mullion-divided patches cast by the windows.
 for(let y of [0,52]){
  const map=tex(768,640,(ctx,w,H)=>{
   ctx.translate(w/2,H/2);ctx.scale(w/300,H/250);
   const edgeShadow=(x,z,length,angle)=>{
    ctx.save();ctx.translate(x,z);ctx.rotate(angle);
    let grad=ctx.createLinearGradient(0,-8,0,8);
    [0,.09,.35,.6,.35,.09,0].forEach((v,i)=>grad.addColorStop([0,.29,.42,.5,.58,.71,1][i],'rgba(54,22,28,'+v+')'));
    ctx.fillStyle=grad;ctx.fillRect(-length*.5,-8,length,16);ctx.restore()
   };
   for(let s of [-1,1]){
    edgeShadow(0,124*s,300,0);edgeShadow(149*s,0,250,pi/2);
    for(let side of [-1,1]){
     const [a,b]=blueprints28[h.role][(s>0?1:0)+(side>0?2:0)+(y?4:0)];
     edgeShadow(39*s,(93+a*.25)*side,64-a*.5,pi/2);edgeShadow(39*s,(37-a*.25)*side,48-a*.5,pi/2);
     edgeShadow((122+b*.25)*s,13*side,56-b*.5,0);edgeShadow((67-b*.25)*s,13*side,54-b*.5,0)
    }
    if(y)edgeShadow(s*half,(backZ+levelZ)*.5,levelZ-backZ,pi/2)
   }
   if(!night)for(let [x,base,z,a,width] of sunspots){
    if(base!==y)continue;
    ctx.save();ctx.translate(x,z);ctx.rotate(-a);ctx.transform(1,0,-.34,1,0,0);
    let grad=ctx.createLinearGradient(0,6,0,44);
    grad.addColorStop(0,'rgba(255,246,177,.12)');grad.addColorStop(.5,'rgba(255,247,187,.34)');grad.addColorStop(1,'rgba(255,239,171,.06)');
    ctx.fillStyle=grad;
    for(let side of [-1,1])for(let v of [11,24])ctx.fillRect(side>0?.61:-width/2,v,width/2-.64,11.78);
    ctx.restore()
   }
   if(y)ctx.clearRect(-half,backZ,half*2,levelZ-backZ);
   if(y&&h.role==='racer')ctx.clearRect(-19,39,38,50)
  });
  const patch=mesh(g,new T.PlaneGeometry(300,250),new T.MeshBasicMaterial({transparent:true,depthWrite:false,map}),0,y+.032,0);
  patch.rotation.x=-pi/2;
  yield
 }
 // LIGHTS26
 dayRoom25(live,windows,lights);
}

// Elsie Bell’s home. Coordinates run from the outer corner of each room
// toward its two inner doors. Each fixed bookcase faces the clear central aisle, whichever wall it rests against.
// World scale. The original house has 34–36 unit doorways and ~16 unit counters.
// Author household objects in actual centimetres. Never use the touch radius for a mesh.
