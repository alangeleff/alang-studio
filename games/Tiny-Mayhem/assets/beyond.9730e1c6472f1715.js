'use strict';
// A vehicle key follows an earned castle milestone, including on older profiles.
const fleetKeys55=['court','royal','citadel','bridge'],fleetNames55=['Big Bolt','Dragonfly','Pop Tank','Wind-Up Tow'];
const fleetHeight55=[7.23,3.02,3.01,2.68],fleetRadius55=[3.27,1.24,1.26,1.13],fleetCam55=[15.34,11.36,9.16,10.32],fleetEye55=[5.14,2.32,3.64,2.33];
const fleetShort55=['Punch, cross and slam','Hover and lift','Fire foam balls','Hook and haul'];
const fleetNotes55=['Hold Fire for a combo · Jump + Fire to slam',mayhem56?'Hover low · Fire for a rotor blast':'Steer · ↑ climb · ↓ land · Fire for winch','Steer · Drag to aim · Fire foam balls','Drive · Reverse · Fire to hook or release'];
function fleetGuide55(i){
 const text=['Build the Stronghold at the workshop press.','Solve the evening star to build the Royal Court.','Restore the fountain and build the Grand Citadel.','Help Glim repair the drawbridge at the workshop.'][i-4];
 return {title:fleetNames55[i-4],text,p:home26?.keep50?L17(...layout53().press):home26?.yard50?L17(23,1,1):Y11(264,1,65)}
}
function initFleet55(){
 for(let i=4;i<8;i++){
  const pos=V(-220-(i-4)*12,-116,-96),obj=new T.Group();
  obj.visible=false;obj.userData.pose=()=>{};obj.position.copy(pos);
  rides.push({i,type:['bolt55','chopper55','tank55','tow55'][i-4],obj,name:fleetNames55[i-4],a:0,home:pos,speed:0,steer:0})
 }
}
function readyFleet55(i){
 const r=rides[i];if(r.fitted55)return;
 const o=makeFleet55(i);
 o.position.copy(r.obj.position);o.visible=false;r.obj=o;r.fitted55=true;scene.add(o)
}
function roomToBoard55(i,p){
 const y=p.y,h=fleetHeight55[i-4],r=fleetRadius55[i-4];
 // The existing garage cutscene places rides behind its still-closed drawbridge.
 if(home26?.yard50&&abs(p.x-6000)<.1&&abs(p.z-5998.49)<.1)return true;
 if(y+h>(underMode>=5?122:underMode===1?89:45.35)||nearbySurfaces(p.x,p.z).some(o=>o.y2>y+.49&&o.y1<y+h&&inside(o,p.x,p.z,r-.035))){
   toast('Give it a little room','Move onto open ground before calling '+rides[i].name+'.',4,2.7);return false
 }
 return true
}
function seat55(r){
 r.steer=0;r.obj.userData.leaping56=false;r.obj.visible=true;r.obj.userData.setPilot?.(hero,crewIndex);
 r.obj.position.copy(player);r.obj.rotation.set(0,-rideYaw,0);
 if(r.i===4)r.obj.userData.strike57=null;
 pitch=[-.268,-.255,-.175,-.248][r.i-4];fireWait=.14;flash=0;jumpQueue=0;hero.visible=false;ride.obj.userData.pose(time,0,0,true);
 if(r.i===5)takeoff=0;
}
function dash55(){
 const i=ride.i,act=['Punch combo',mayhem56?'Rotor blast':'Winch','Launch','Hook'][i-4];
 $('jump').ariaLabel=i===5?'Climb':'Jump';$('down').ariaLabel='Descend';
 $('fire').ariaLabel=act;$('fire').title=act+' (R)';
 $('fire').innerHTML=i===4?'<svg viewBox="0 0 40 40" fill="#fff5d5" stroke="#101d3b" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path d="M11 30 5 21V12Q5 9 8 9H31Q35 9 35 13V23L29 30Z"/><path d="M19 10V19M26 10V17M12 9V20L18 18Q25 18 24 23L18 25M12 20 6 22" fill="none"/><rect x="10" y="29" width="20" height="6" rx="2" fill="#6eeafa"/></svg>':i===6||i===5&&mayhem56?icon('fire'):'<svg viewBox="0 0 40 40" fill="none" stroke="#121e3d" stroke-width="4" stroke-linecap="round"><path d="M20 3v11l6 7a10 10 0 1 1-16 4l3 1"/><circle cx="20" cy="14" r="4" fill="#fff3cd"/></svg>';
 $('gun').hidden=true;$('aim').hidden=i!==6;$('touchHint').textContent=fleetNotes55[i-4];
 $('tipbar').innerHTML=[['WASD',i===4?'Stride':'Steer'],['Space',i===5?'Climb':'Jump'],...(i===5?[['Shift','Land']]:[]),['R',act],['E','Exit']].map(([k,s])=>'<span><kbd>'+k+'</kbd>'+s+'</span>').join('')
}
function drive55(dt,x,z,jump,down){
 const i=ride.i,helicopter=i===5,mech=i===4,tank=i===6;
 const top=mech?pace53(24,26,36,55):helicopter?pace53(30,33,50,86):tank?pace53(25,28,39,61):pace53(31,36,46,76);
 let load=home26?.load55?.attached;
 steer=mix(steer,x,1-Math.exp(-dt*(helicopter?6:11)));
 if(mech){
  const s=top/max(1,hypot(x,z)),k=1-Math.exp(-dt*(grounded?12:6));
  vel.x=mix(vel.x,(x*cos(yaw)+z*sin(yaw))*s,k);
  vel.z=mix(vel.z,(x*sin(yaw)-z*cos(yaw))*s,k);
  const v=hypot(vel.x,vel.z);if(v>.8)rideYaw+=delta(atan2(vel.x,-vel.z)-rideYaw)*(1-Math.exp(-dt*14));
  else if(ride.obj.userData.strike57?.hit>time)rideYaw+=delta(yaw-rideYaw)*(1-Math.exp(-dt*25));
  accel=v
 }else{
  const force=z*(.49+.51*abs(z)),target=top*force*(z<0?(helicopter?.55:.45):1)*(load?.68:1)*(1-(helicopter?.07:.24)*steer*steer);
  accel=mix(accel,target,1-Math.exp(-dt*(helicopter?5.4:abs(target)<abs(accel)?13:7.8)));
  rideYaw+=dt*steer*(helicopter?2.32:tank?2.75:3.17)*(!tank&&!helicopter&&accel< -1?-1:1);
  if(abs(x)>.13||freeLook<=0&&(!tank||abs(z)>.15&&aimTimer<=0)){
    yaw+=delta(rideYaw-yaw)*(1-Math.exp(-dt*6.1));if(!manualAim23&&lookTime<=0)pitch=mix(pitch,helicopter?-.27:tank?-.126:-.244,1-Math.exp(-dt*1.8))
  }
  vel.x=sin(rideYaw)*accel;vel.z=-cos(rideYaw)*accel;
  if(helicopter){
   const climb=underMode>=5?21:12.5;
   vel.y=mix(vel.y,down?-climb*.85:jump?climb:0,1-Math.exp(-dt*8));
   if(abs(vel.y)<.025)vel.y=0;
   if(underMode===6&&home26?.yard50&&player.y>115)vel.y=min(0,vel.y);
   jumpQueue=0;jet=false
  }
 }
 playerAngle=rideYaw;ride.speed=accel;ride.steer=steer
}
function orient55(r){
 const i=r.i;
 if(i===4){
   r.obj.userData.leaping56=!grounded;
   const attack=r.obj.userData.strike57;
   if(attack?.diving){
     // Stay cocked during the descent. Only a real landing releases the slam.
     if(!grounded&&!swimming9){
       vel.y=min(vel.y,-30);fireWait=max(fireWait,.18);
       attack.hit=time+.074;attack.end=attack.hit+.386
     }else{
       attack.diving=false;
       attack.hit=max(time+.065,attack.start+.13);attack.end=attack.hit+.386;
       attack.start=attack.hit-.143;fireWait=attack.end-time
     }
   }
   r.speed=vel.x*sin(rideYaw)-vel.z*cos(rideYaw)
 }
 r.obj.rotation.set(i===5?-clamp(accel*.003,-.14,.19):0,-rideYaw,i===5?-steer*.252:0,'YXZ');
 if(i===6)r.obj.userData.turret55.rotation.y=delta(rideYaw-yaw)
}
// Two alternating strikes launch toys in the direction the pilot is facing.
// Releasing Fire breaks the chain after a short grace period. A jump lets
// the pilot skip the punches and drive both fists straight into the ground.
function boltWind57(op){
 const dive=!grounded&&!swimming9,prev=op.strike57;
 const side=dive?0:!prev||time>prev.end+.388||!prev.side?-1:prev.side<0?1:0;
 const hit=time+(dive?.143:side<0?.154:side>0?.192:.272);
 const end=hit+(side<0?.223:side>0?.246:.386);
 op.strike57={side,start:time,hit,end,dive,diving:dive,spent:false};
 fireWait=end-time;
 if(dive)vel.y=-30
}
function boltImpact57(op){
 const a=op.strike57;
 if(!a||a.spent||a.diving||time<a.hit)return;
 a.spent=true;
 const side=a.side,dir=V(sin(rideYaw),0,-cos(rideYaw));
 if(!side){
   const p=player.clone().addScaledVector(dir,2.11);p.y+=.64;
   const radius=a.dive?10.5:8.55;
   // Use vehicle damage so a slam cannot complete a weapon-specific goal.
   if(mayhem56)boom56(p,radius,-1);
   if(underMode)blast8(p,radius,4);
   else for(const o of toys)if((!o.state||o.state===8)&&o.center.distanceTo(p)<radius+o.r)
    knock(o,o.center.clone().sub(p).normalize(),a.dive?38:30,-4);
   rangePop55(p,radius);
   wave(p,0x52f8ff,radius);
   for(const fist of op.fists57)spark(fist.getWorldPosition(V()),21,0x52f8ff,11);
   shake=max(shake,a.dive?.201:.167);sfx('boltSlam57','boom');
 }else{
   const heavy=side>0,c=heavy?0xffce46:0x52f8ff;
   const p=op.fists57[heavy?1:0].getWorldPosition(V());
   const origin=player.clone();origin.y+=2.15;
   const reach=heavy?9.45:8.15;
   // The arm sweeps a narrow lane. Objects behind the pilot or a wall
   // cannot take a hit from the straight punches.
   const v=V();
   for(const o of mayhem56?targets56():underMode?nearBugs8():toys){
     if(o.state&&o.state!==8)continue;
     v.subVectors(o.center,origin);
     const ahead=v.dot(dir),width=v.x*dir.z-v.z*dir.x;
     if(ahead<-.1||ahead>reach+o.r||abs(width)>(heavy?3.18:2.71)+o.r||abs(v.y)>3.1+o.r||!clearLine(origin,o.center))continue;
     v.copy(dir);v.y=heavy?.37:.236;v.normalize();
     if(o.isBug)bugHit8(o,v,'rex',heavy?5:3);
     else knock(o,v,heavy?37:27,heavy?-4:-1)
   }
   rangePop55(p,heavy?4.6:3.87);
   // Short jets fan forward from the knuckles. From behind the pilot,
   // the flash also reads to the outside of the punching shoulder.
   for(let j=0;j<3;j++){
     const to=p.clone().addScaledVector(dir,2.47+.5*j);
     to.x-=dir.z*side*(j+2.8);to.z+=dir.x*side*(j+2.8);to.y+=j*1.06-.75;
     beam(p,to,c,j===1?.127:.069)
   }
   wave(p,c,heavy?3.36:2.72);spark(p,heavy?24:16,c,9.5);
   shake=max(shake,heavy?.127:.076);sfx(heavy?'boltPunchR57':'boltPunchL57','pop')
 }
}
function fire55(){
 const r=ride,op=r.obj.userData;
 if(r.i===4){boltWind57(op);return}
 op.trigger55(time);
 if(mayhem56&&r.i===5){
   fireWait=.84;const p=player.clone();p.y=floorAt(p.x,p.y+.17,p.z)+.74;
   if(player.y-p.y>16){toast('Hover lower','Get closer for a rotor blast.',3,1.5);return}
   boom56(p,7.31,-1);wave(p,0x54f4fc,7);spark(p,19,0xffd52a,7);sfx('rotorBlast57','boom');return
 }
 if(r.i===6){
   fireWait=.39;
   const p=op.muzzle55.getWorldPosition(V()),d=camera.getWorldDirection(V()),q=camera.position;
   let goal=q.clone().addScaledVector(d,roomHit(q,d,115));
   const targets=home26?.load55?.targets||[];
   let best=.993;
   for(let o of targets)if(o.on){const k=o.pos.clone().sub(q).normalize().dot(d);if(k>best){best=k;goal=o.pos.clone()}}
   const focus=targetIn(q,d,.05);if(focus&&best===.993)goal=focus.center.clone();
   if(goal.clone().sub(p).dot(d)>.01)d.copy(goal).sub(p).normalize();
   const obj=mesh(scene,orbGeo,flat(0xff7953));obj.scale.setScalar(.41);obj.position.copy(p);
   shots.push({p,d,obj,g:3,speed:67,left:122,foam55:true});spark(p,6,0xffcb49,3);sfx('foamCannon57','pop');flash=.67
 }else{
   fireWait=.72;
   const a=home26?.load55;
   if(a?.attached){dropLoad55(true);return}
   if(!a){
    const p=player.clone();p.y+=.64;let n=0;
    if(!underMode)for(let t of toys){
      if(t.state||t.h>5||t.center.distanceTo(p)>15)continue;
      const d=p.clone().sub(t.center);d.y+=2.2;knock(t,d.normalize(),14,-1);n++
    }
    wave(p,0x5cdde8,7);sfx('click8');
    if(!n)toast('Salvage run','Find the striped crates on the castle lawn.',3,2.3);
    return
   }
   const closest=nextCrate55(a);
   if(!closest)return;
   const d=closest.obj.position.distanceTo(here55()),h=player.y;
   if(d>(r.i===5?13:9.2)||h>(r.i===5?11:4.5)){
     toast('Move closer',r.i===5?'Hover low above a striped crate.':'Pull up beside a striped crate.',4,2.3);return
   }
   a.attached=closest;a.hold=0;r.obj.userData.towing55=true;sfx('winchHook57','click8');toast('Cargo secured','Bring it to the gold pad by the bridge. Fire to release.',4,2.5)
 }
}
function rangeHit55(p){
 return home26?.yard50&&home26.load55?.targets.some(o=>o.on&&p.distanceToSquared(o.pos)<5.87)
}
function foamPop55(p){
 if(mayhem56)boom56(p,4.25,-1);
 spark(p,26,0xff7c54,8);wave(p,0xffe580,4.9);sfx('foamHit57','pop');
 if(underMode)blast8(p,4.25,3);
 else for(const o of toys)if(!o.state&&o.center.distanceTo(p)<4.25+o.r)knock(o,o.center.clone().sub(p).normalize(),15,3);
 rangePop55(p,5.1)
}
function rangePop55(p,d){
 const a=home26?.load55;if(!a)return;
 for(let o of a.targets){
   if(!o.on||o.pos.distanceTo(p)>d)continue;
   o.on=false;spark(o.pos,17,0xffd841,6);sfx('star');point(65,false);
   let left=a.targets.filter(v=>v.on).length;
   if(left)toast('Bullseye',left+' standing',3,1.6);
   else{a.reset=time+6;point(220,false);toast('Clean sweep!','All three targets down.',5,2.35)}
 }
}
function here55(){return V(player.x-6000,player.y,player.z-6000)}
function nextCrate55(a){
 const v=here55();let best=null;
 for(let o of a.crates)if(!o.done&&(!best||o.obj.position.distanceToSquared(v)<best.obj.position.distanceToSquared(v)))best=o;
 return best
}
function dropLoad55(announce=false){
 const a=home26?.load55;if(!a?.attached)return;
 const o=a.attached;a.attached=null;
 if(ride)ride.obj.userData.towing55=false;
 a.line.visible=false;
 const q=o.obj.position;
 if(q.distanceTo(a.pad)<7.2){
   o.done=true;o.obj.visible=false;sfx('crateDelivered57','star');spark(L17(q.x,2.4,q.z),22,0xffda41,6);point(200,false);
   const count=a.crates.filter(item=>item.done).length;
   if(count===3){
     point(560,false);put50('cargo',1);save();a.next=time+10;toast('All parts recovered','A gold wheel is on display in the carriage bay.',5,3.4)
   }else toast('Delivery '+count+' of 3','Follow the next crate marker.',4,2.3)
 }else{
   if(q.y>6||q.z<21||q.z>99||abs(q.x)>81||uNearby(6000+q.x,6000+q.z).some(b=>b.y2>.58&&b.y1<2&&inside(b,q.x+6000,q.z+6000,1.42)))q.copy(o.start);
   q.y=.21;
   if(announce)toast('Hook released','Line clear.',4,1.35)
 }
}
function loadStep55(dt){
 if(ride?.i===4){boltImpact57(ride.obj.userData);return}
 const a=home26?.load55;
 if(!a?.attached||!ride||ride.i!==7&&ride.i!==5)return;
 const op=ride.obj.userData,heli=ride.i===5,q=a.attached.obj.position;
 const origin=(heli?op.rescue55:op.tow55).getWorldPosition(V()).sub(V(6000,0,6000));
 if(heli){
   q.lerp(V(origin.x,max(.2,origin.y-4.5),origin.z),1-Math.exp(-dt*7));
   if(q.y<1.8&&q.z<20){dropLoad55(true);return}
 }else{
   const x=origin.x-q.x,z=origin.z-q.z,d=hypot(x,z);
   if(d>3.25){q.x+=x*(1-3.25/d);q.z+=z*(1-3.25/d)}
   q.y=.205;
 }
 const top=V(q.x,q.y+1.97,q.z),vec=top.clone().sub(origin),l=vec.length();
 let snag=l>15||q.y<.88&&uNearby(6000+q.x,6000+q.z).some(b=>b.y2>.585&&b.y1<2&&inside(b,q.x+6000,q.z+6000,1.16));
 if(snag){dropLoad55(true);return}
 a.line.visible=true;a.line.position.lerpVectors(origin,top,.5);a.line.scale.y=l;
 a.line.quaternion.setFromUnitVectors(up,vec.normalize());
 a.hold+=dt;
 if(a.hold>.52&&q.distanceTo(a.pad)<6.38)dropLoad55()
}
// Share the real tower crowns, flag geometry, tiled dormers and lantern gallery
// with the yard. Only their silhouettes are needed above the western rooms.
function* westProfile55(h,n){
 h.room(-71,'Western towers');
 const skyline=Object.create(h);
 for(const sign of [-1,1]){
   const g=group(h.g,-39.91,0,sign>0?20.92:-20.19);
   cube(g,0,19.56,0,1.08,14.41,19.67,0xdd9c67);
   for(const [y,w,d,c] of [[13.67,1.82,.31,0x924029],[13.96,1.89,.22,0xffc946],[25.5,1.83,.63,0xffe3ac],[26.04,2.07,.36,0x183957],[26.41,2.3,.37,0xffbe49]])
    cube(g,-.19,y,0,w,d,19.82,c)
 }
 
 skyline.g=group(h.g,0,0,33);skyline.sky55=true;
 skyline.box=skyline.shade=()=>null;
 yield* facade51(skyline)
}
// Orchard End turns into a little working motor yard while its machines are out.
function motorYard55(h){if(mayhem56)return;
 const yard=group(h.live),targetRoot=group(yard),cargoRoot=group(yard),
  a=h.load55={targets:[],crates:[],pad:V(8,.18,28),line:cyl(yard,0,0,0,.066,1,0x293857,9),hold:0},
  red=0xe6423c,navy=0x17294d,gold=0xffc337,cream=0xffedc6,teal=0x148183,glow=flat(0xffed76);
 a.line.visible=yard.visible=false;
 for(const [x,z] of [[-21,66],[0,85],[22,66]]){
   const base=group(targetRoot,x,.12,z),disc=group(base,0,.27,0);
   base.rotation.y=pi+atan2(x,z-33);
   cube(base,0,.173,0,3.8,.351,1.95,navy);
   for(const sign of [-1,1])cube(base,sign*1.548,.387,0,.326,.263,1.882,gold);
   cube(disc,0,1.44,0,.539,2.93,.369,teal);
   for(const [r,c,v] of [[2.03,navy,0],[1.9,cream,.185],[1.6,red,.242],[1.17,cream,.299],[.718,red,.356]]){
     cyl(disc,0,2.928,v,r,v?.085:.316,c,32).rotation.x=pi/2
   }
   starStamp(disc,0,2.925,.414,.484,gold);
   a.targets.push({disc,on:true,pos:L17(x,3.31,z)})
 }
 const pad=group(cargoRoot,a.pad.x,.138,a.pad.z);
 for(const [r,c,y] of [[5.9,navy,0],[5.58,gold,.064],[5.21,teal,.123],[4.77,navy,.179]])cyl(pad,0,y,0,r,.089,c,48);
 starStamp(pad,0,.234,0,3.52,gold,true);
 for(let j=0;j<12;j++)cyl(pad,5.393*sin(j*pi/6),.148,5.393*cos(j*pi/6),.134,.12,glow,8);
 for(const [j,[x,z]] of [[0,58],[-38,48],[41,68]].entries()){
   const start=V(x,.205,z),obj=group(cargoRoot,x,start.y,z),v=new T.Group();
   const col=[0xf77e36,0x168c95,0xd84250][j];
   cube(v,0,.844,0,2.16,1.592,1.96,col);
   for(let s of [-1,1]){
    cube(v,0,.848+s*.736,0,2.29,.244,2.104,navy);
    cube(v,.771*s,.855,0,.18,1.843,2.164,gold);
    for(let side of [-1,1]){
      const t=group(v,0,.837,side*1.024);t.rotation.y=side<0?pi:0;
      if(s===1)starStamp(t,0,0,.055,.484,cream)
    }
   }
   ring(v,0,1.931,0,.298,.086,gold);
   obj.add(batch(v));const indicator=group(cargoRoot,x,4,z);
   for(const s of [-1,1])cube(indicator,s*.406,0,0,1.156,.34,.49,glow).rotation.z=s*.578;
   a.crates.push({start,obj,indicator,done:false})
 }
 h.tick((dt,t,p)=>{
   // On landing, stream the playable instance at the same point in the garden.
   if(stage50()>=4&&!ride&&!waiting18&&!job18&&!paused&&h===home26&&
      p.y<5.7&&p.x< -53&&p.x> -129&&p.z< -10&&p.z> -68){
      const {x,y,z}=p,a=yaw,b=pitch;
      travel50('keep','court',k=>{k.jump(x,max(.16,y),z+33,a);pitch=b;lookTime=4;cameraStep(0,true)});
      return
   }
   const i=ride?.i;
   yard.visible=i>=4&&!h.roll50;
   if(!yard.visible)return;
   targetRoot.visible=i===4||i===6;
   cargoRoot.visible=!targetRoot.visible;
   if(a.reset&&t>=a.reset){a.reset=0;for(const k of a.targets)k.on=true}
   for(const k of a.targets)k.disc.rotation.x=mix(k.disc.rotation.x,k.on?0:-1.52,1-Math.exp(-dt*9));
   if(a.next&&t>=a.next){for(const o of a.crates){o.obj.position.copy(o.start);o.done=false;o.obj.visible=true}a.next=0}
   for(const o of a.crates){
    o.indicator.visible=!o.done&&!a.attached;
    if(o.indicator.visible){o.indicator.position.copy(o.obj.position);o.indicator.position.y=3.3+.355*sin(4*t);o.indicator.rotation.y=-yaw}
   }
 })
}
function fleetTask55(base){
 const a=home26?.load55,i=ride?.i;
 if(!a||!(i>=4)||home26.roll50||home26.pin||active)return base;
 const load=i===5||i===7;
 const list=load?a.crates:a.targets,n=list.filter(o=>load?o.done:!o.on).length;
 let point=null,label='';
 if(load){
    const q=nextCrate55(a);
    if(a.attached){
      point=a.pad;label='Gold landing pad'
    }else if(q){
      point=q.obj.position;const d=point.distanceTo(here55());
      label=d<=(i===5?13:9.2)?i===5?'Tap winch to lift':'Tap hook to hitch':'Striped cargo'
    }else label='Salvage complete'
 }else{
   let k=null;for(const o of a.targets)if(o.on&&(!k||o.pos.distanceToSquared(player)<k.pos.distanceToSquared(player)))k=o;
   if(k)point=k.pos.clone().sub(V(6000,1.5,6000));label=k?(i===4?'Smash the targets':'Foam range'):'Range cleared'
 }
 $('taskName').textContent=label;$('taskNow').textContent=n+'/3';$('progress').style.width=n*100/3+'%';
 return point?L17(point.x,point.y,point.z):null
}
function trophy55(h){
 if(!has50('cargo'))return;
 const p=group(h.g,-4.453,0,17.856);
 cyl(p,0,.419,0,.92,.825,0x122e4e,18);cyl(p,0,.851,0,1.01,.17,0xe99c3d,18);
 cyl(p,0,1.22,0,.358,.66,0x237474,10);ring(p,0,2.14,0,.856,.171,0xffb72a);
 for(let i=0;i<8;i++){
  const v=group(p,0,2.14,0);v.rotation.z=i*pi/4;
  cube(v,0,.464,0,.078,.696,.122,0xeba13b)
 }
 starStamp(p,0,2.141,.129,.469,0xffd25d);
 h.box(-4.453,1.2,17.856,1.79,2.41,1.44)
}
function stepOff55(r){
 const s=sin(rideYaw-yaw)>=0?1:-1,air=player.y-r.obj.position.y>1.6;
 const dx=cos(rideYaw),dz=sin(rideYaw),width=r.i===4?4.49:r.i===5?2.92:2.46;
 for(const [u,v] of [[width*s,0],[-width*s,0],[0,-3.55],[0,3.65],[width*s,2.23],[-width*s,-2.23]]){
   let x=player.x+dx*u-dz*v,z=player.z+dz*u+dx*v;
   const y=floorAt(x,player.y+.47,z);
   if(!air&&abs(y-player.y)>1.33)continue;
   if(nearbySurfaces(x,z).some(o=>inside(o,x,z,.47)&&o.y2>player.y+.42&&o.y1<player.y+2.72))continue;
   vel.set(0,2.25,0);player.set(x,(air?player.y:y)+.17,z);hero.position.copy(player);return
 }
 // On a narrow shelf the toy drops to the player's feet and packs away.
 vel.set(0,2.25,0);r.obj.position.copy(r.home);r.obj.visible=false
}

// Free Roam is a session. It never reads a Story slot or the classic sandbox.
function unbox55(){
 Object.assign(stats,{walked17:1,outdoor11:1,into8:1,vault8:1,escape13:1,residence26:50,rides13:255,tools13:1023,humans18:'on'});
 for(const id of ['key','wake','mend','bridge','shelf','cog','tower','home','blue','friend','kip','glim','court','star','skim','royal','pump','water','sunkey','citadel','throne','chime','gate','seen','arrived'])put50(id);
 put50('stars',3);for(const id of ['pennant49','crest49'])if(!has16(id))give16(id);
 stats.plan18=plan18();setHour46(11.5);
 afterLoad18=()=>{home26.jump(0,.1,47,0);pitch=.159;lookTime=8;cameraStep(0,true);toast('Free Roam','Pause → World to travel. Use the wheel to call any ride.',5,6)};
 goLane17(true)
}
function world55(){
 const rooms=[
 ['The castle',[
  ['Grand Citadel',6,0,0,0,0,51],['Orchard End',6,0,.14,47,0,50],['Backyard',5,3000,0,3151,0]
 ]],
 ['Finch Lane',[
  ['Finch Lane',6,6000,.09,5917,pi/2],['Bell’s house',6,0,0,0,0,25],['Aviator’s house',6,0,0,0,0,26],
  ['Velvet House',6,0,0,0,0,28],['The Underpost',6,0,0,0,0,49],['Finch Park',6,6316,0,6115,pi],['Glasshouse',6,6240,.22,5832,0]
 ]],
 ['No. 27',[
  ['Bedroom',0,0,0,29,0],['Upstairs gallery',0,8,0,61,-2.85],['Observatory',0,-120,0,34,0],
  ['Music room',0,-68,0,34,0],['Library',0,55,0,35,.13],['Nursery',0,113,0,34,0],
  ['Grand entry',0,0,-48,194,0],['Living room',0,-69,-48,131,-2.35],['Kitchen',0,69,-48,88,.99],
  ['Dining room',0,62,-48,173,2.05],['Bathroom',0,-117,-48,84,-.22],['Laundry',0,-66,-48,82,0],
  ['Pool',5,2866,0,3012,-.33],['Garden',5,3153,0,3013,-.7],['Treehouse deck',5,3073,68,2862,0]
 ]],
 ['Buttercup Court',[['Buttercup Court',7,7119,.09,6080,pi/2]]],
 ['Below the house',[]],
 ['Hidden passages',[['Air ducts',2,1353,0,613,pi/2],['Inside the walls',3,1593,0,613,pi/2],['The outfall',4,1814,0,620,pi/2]]]
 ];
 for(let i=0;i<(stats.plan18?.slots?.length||0);i++){
   const r=residence26(i+31);
   if(r)rooms[3][1].push([r.name,7,0,0,0,0,r.num])
 }
 for(const [n,x,z,r] of [[12,816,854,0],[17,675,790,-pi/2],[21,674,917,-pi/2],[24,964,803,pi/2],[0,639,683,0],[10,794,685,0],[4,955,675,0],[2,784,596,0],[25,820,1412,0],[26,719,1345,-pi/2],[27,922,1345,pi/2],[28,820,1240,0],[29,922,1170,pi/2]]){
  rooms[4][1].push([roomTitles[n],1,x,0,z,r])
 }
 return rooms
}
function worldPage55(){
 let s='<style>#page .world55{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:7px}#page .world55 button{background:#fff5dc;min-height:46px;border:2px solid #13203f;border-radius:12px;box-shadow:0 2px #13203f;color:#13203f;font:16px/1.06 Lilita;padding:6px 9px;display:flex;gap:6px;justify-content:space-between;text-align:left}#page .world55 button:active{transform:translateY(2px)}#page .world55 b{color:#186f84}#page .world55.top55 button{background:#ffca37}#page .world55.top55 button+button{background:#81e4f3}#page h3.place55{margin:14px 0 7px;font-size:18px}</style><h3>Free Roam</h3><p>Choose a stop. Use Heroes to switch characters and Toy box to call a ride. This visit ends when you leave.</p>';
 for(const [i,[section,rows]] of world55().entries()){
  s+='<h3 class="place55">'+safe16(section)+'</h3><div class="world55 '+(!i?'top55':'')+'">';
  for(const [j,[name]] of rows.entries())s+='<button data-act="world55_'+i+'_'+j+'">'+safe16(name)+'<b>›</b></button>';
  s+='</div>'
 }
 return s
}
function wander55(key){
 if(gameMode13!=='roam'||waiting18||job18||ended13)return;
 const [i,j]=key.split('_').map(Number),dest=world55()[i]?.[1][j];if(!dest)return;
 const [name,level,x,y,z,a,no]=dest,visit=no?residence26(no):null;
 if(ride)leaveRide(true);if(active)cancelTrial();leaveWater9();clearInput();mailRun=null;pending8=false;
 tracking=false;chosen11=null;cellarTarget=tubeTarget8=-1;
 if(underMode===6)humansReset18();fresh26();
 function land(){
   if(no&&no!==50)home26.jump(...home26.spawn);
   else warp(x+(no===50?6000:0),y+.05,z+(no===50?6000:0),a);
   pitch=no===50?.159:-.089;lookTime=5;enterAt8=time;springUntil=0;bugGrace=5;cameraStep(.01,true);
   toast(name,'Free Roam',4,1.95)
 }
 if(level>=6){
   const side=level===7,already=underMode===6;
   if(already&&(no?home26?.num===no:!home26&&court18===side)){land();return}
   setDepth8(6);
   camera.near=no===51?.135:visit?.41:.225;camera.far=visit?610:1350;camera.updateProjectionMatrix();
   for(const o of [ash8,lamp8,toolLight8,...lampPools])if(o)o.visible=false;
   afterLoad18=land;startLoad18(side&&!visit,!already||!!visit||!!home26,visit);return
 }
 if(level===1)prepCellar(cellarCell(V(x,y,z)));
 else if(level===5)growYard11();
 else if(level){makeDeepMats();buildTube8(level);ventStart=-1;ventFloor=0}
 setDepth8(level);
 if(level===1)lastCell=cellarCell(V(x,y,z));
 if(level===5){
  yardRoot11.visible=true;camera.near=.225;camera.far=1030;camera.updateProjectionMatrix();
  for(const o of [ash8,lamp8,toolLight8,...lampPools])if(o)o.visible=false
 }
 land();if(level)deepFrame8(0);else houseDraw(time,0)
}

// Interior coordinates are 33 units south of the equivalent yard coordinates.
// In the yard, show the closed outer walls and towers. Inside, the west
// arcade and the garden share one continuous floor and one set of actions.
function scenery54(h,x,z,offset=0){
 const w=wing53(h,x,z);
 w.vista54=true;
 for(const k of ['box','action','pad','stair'])w[k]=()=>null;
 w.room=(id,name)=>{h.room(id,name);w.g=group(h.g,x,offset,z);w.live=group(h.live,x,offset,z)};
 w.b=(x,y,z,...args)=>cube(w.g,x,y,z,...args.slice(0,4));
 w.shade=(...a)=>yShade11(w.g,...a);
 return w
}
function* grounds54(h,n){
 const yard=scenery54(h,0,33,-.203);
 yard.room(-90,'Orchard End');
 const dome=mesh(h.live,new T.SphereGeometry(493,30,16),skyMat25());
 dome.frustumCulled=false;dome.renderOrder=25;
 h.tick((dt,t,p)=>{dome.position.copy(p);dome.material.uniforms.dusk.value=+night});
 yield* garden51(yard);
 if(n>=4){yield;yield* royalCourt52(wing53(h,-91,-6));yield* westProfile55(h,n)}
}
function* estate54(h,n){
 yield* royalCourt52(wing53(h,-91,-39));
 yield;
 if(typeof roof54==='function')yield* roof54(h,n);
 yield;
 // Through the windows one can see into the same conservatory and hall.
 const east=scenery54(h,0,-33,.152);
 east.room(-87,'Conservatory');galleries53(east,n);
 h.box(50.68,5.09,-11.5,20.73,10.25,19.133);
 if(n===5){
  yield* grandCitadel52(scenery54(h,100,-33,.152));
  h.box(100,12.52,-33,78.39,25.12,60.34)
 }
}
// Raised eaves finish the actual outlines of the east rooms.
function* eastRoof54(h,n,panel,paint,spire,waving,glass,winged){
 const g=h.g,S=[-1,1],B=cube,C=cyl,G=group,red=0xb13940,navy=0x172d48,gold=0xf3ac39,
  green=0x18767b,cream=0xffdfa6,base=0xb5623b,wood=0x7e392e;
 for(let s of S){
  const v=G(g,50.5,0,-11.5+9.55*s);
  B(v,0,10.156,0,21.33,.556,.653,navy);B(v,0,10.493,0,21.47,.156,.679,gold);
  for(let x of [-10.08,-3.28,3.28,10.08]){
    C(v,x,5,0,.39,10,cream,10);
    for(let y of [.58,8.83,9.54])C(v,x,y,0,.494,.343,gold,10)
  }
 }
 B(g,50.5,10.44,-11.5,20.6,.19,19.1,0x208792);
 for(let i=-3;i<=3;i++)B(g,50.5+i*3.18,10.643,-11.5,.169,.244,19.32,gold);
 if(n<5)return;
 yield;
 const hall=G(g,100,0,-33);
 for(let i of S)for(let side of [false,true]){
   const v=G(hall,side?39.24*i:0,0,side?0:30.245*i);
   v.rotation.y=side?i*pi/2:i<0?pi:0;
   let w=side?60.24:78.28;
   for(let [y,q,d,c] of [[.634,1.152,.802,base],[1.493,.455,.86,cream],[1.958,.211,.935,gold],[22.82,1.062,.669,cream],[23.47,.247,1.122,gold],[24.497,1.421,1.241,base],[25.41,.469,1.824,navy]]){
    if(side&&i<0&&y<3)continue;
    B(v,0,y,y===24.497?.198:.17,w-.084-(y===23.47?.034:0),q,d,c)
   }
   for(let j=0;j<(side?6:7);j++){
    const x=(j-(side?2.5:3))*(side?11.55:12.25);
    B(v,x,12.041,.336,2.115,21.921,.784,cream);
    B(v,x,11.836,.8,1.516,19.7,.189,0xf1b573);
    for(let k of [2.77,18.73,21.935])B(v,x,k,.635,2.52,.382,.868,gold);
    const t=G(v,x,15.26,.973);
    B(t,0,.11,0,1.52,5.9,.102,j%2?red:green);
    starStamp(t,0,.725,.102,.59,0xffda62)
   }
   for(let j=0;j<Math.round(w/4.1);j++){
    const X=(j+.5)*w/Math.round(w/4.1)-w/2;
    B(v,X,26.661,.17,2.272,2.133,1.677,cream);
    B(v,X,27.765,.198,2.465,.291,1.924,gold)
   }
 }
 // A long hipped blue ridge and four turrets leave the central crown dominant.
 const run=29.9,rise=9.53,len=hypot(run,rise);
 for(let s of S){
   const r=G(hall,0,30.09,14.95*s);r.rotation.x=s*atan2(rise,run);
   B(r,0,-.365,0,78.056,.711,len,navy);
   for(let i of S)panel(r,19.5*i,.036,0,38.992,len,2).rotation.x=-pi/2;
   B(r,0,.169,s*(len/2-.299),78.081,.274,.443,gold);
   for(let i of [-2,-1,0,1,2])B(r,i*12.25,.132,0,.365,.176,len,0x234a6a);
   const side=G(hall,38.87*s,25.127,0);side.rotation.y=s*pi/2;
   const a=new T.Shape();a.moveTo(-30,0);a.lineTo(0,9.98);a.lineTo(30,0);a.closePath();
   mesh(side,new T.ExtrudeGeometry(a,{depth:.561,bevelEnabled:false}),cream,0,0,-.309);
   winged(side,0,3.91,.452,2.38)
 }
 for(let i=-6;i<=6;i++){
   const height=(6.53-abs(i))*(rise/6.51);
   h.box(100,25.081+height/2,-33+i*4.59,78,height+.036,4.608)
 }
 C(hall,0,34.848,0,.452,78.47,gold,14).rotation.z=pi/2;
 for(let s of S)for(let sign of S){
   const x=100+36.99*s,z=-33+sign*27.83,H=sign>0?33:30.27,v=G(g,x,0,z);
   paint(v,new T.CylinderGeometry(4.31,4.66,H,24,1,true),0,0,H/2,0);
   for(const [y,r,k,d] of [[1,4.92,base,2],[2.33,4.877,gold,.54],[12.96,4.71,cream,.39],[13.31,4.82,gold,.18],[H-3,4.61,base,1.68],[H-1.69,4.794,cream,1.042],[H-.54,4.992,navy,1.262]])C(v,0,y,0,r,d,k,24);
   for(let k=0;k<6;k++){
     const f=G(v);f.rotation.y=k*pi/3;
     glass(f,0,17.72,4.395,.862)
   }
   h.box(x,H/2,z,8.69,H,8.68);
   spire(x,H+.08,z,.714);waving(g,x,H+14.896,z,s,.891,.13*s)
 }
 yield
}
function sign54(parent,x,y,z,w,label,a=0){
 const p=group(parent,x,y,z);p.rotation.y=a;
 const art=new T.MeshBasicMaterial({map:tex(512,112,(c,W,H)=>{
  c.fillStyle='#101e3c';c.fillRect(0,0,W,H);c.strokeStyle='#ffc549';c.lineWidth=9;c.strokeRect(5,5,W-10,H-10);
  c.font='66px Lilita,sans-serif';c.textAlign='center';c.fillStyle='#ffedc6';c.fillText(label,256,79,470)
 })});
 cube(p,0,0,0,w+.109,w*.219+.113,.139,0x743130);
 mesh(p,new T.PlaneGeometry(w,w*.21875),art,0,0,.087)
}
// Eight units of climb above the gallery. The landing and the flight meet
// at z=-5.6. The stairs work the same way as the stairs in No. 27.
function* loft54(h,n){
 const g=h.g,B=cube,C=cyl,G=group,R=rod12,S=[-1,1],Q=roundBox,
  oak=0x955334,ivory=0xffe5b1,gold=0xedaa32,glow=flat(0xffd960),ink=0x192444,
  base=n>4?0xb12245:0x126d67,carpet=n>4?0x8b1e47:0x166f78,light=flat(0xffeaac);
 const dot=(p,x,y,z,r,d,c,k=18)=>{let a=C(p,x,y,z,r,d,c,k);a.rotation.x=pi/2;return a};
 const start=7.64,L=13.24,H=8.3,Y=20.3,D=-5.6,N=22,X=34,W=6.72;
 const stairs=h.stair(X,12,start,0,-1,W,L,H,N,4.72,.041),step=L/N,rise=H/N,angle=atan2(H,L);
 // Lantern piers hold up the little clockhouse.
 for(let x of [21.14,29.92,38.032])for(let z of [-12.51,-6.515]){
  const v=G(g,x,12,z);
  C(v,0,3.97,0,.357,7.92,oak,12);h.box(x,15.93,z,.881,7.92,.872);
  for(let [y,d,r,c] of [[.412,.814,.617,ink],[.89,.149,.666,gold],[1.274,.571,.451,base],[6.32,.218,.531,gold],[7.324,.838,.712,ink]])C(v,0,y,0,r,d,c,12);
  if(x<38&&z> -8){B(v,0,5.9,.409,.176,.178,.91,oak);C(v,0,5.336,.77,.335,1.098,light,8);for(let y of [4.821,5.828])C(v,0,y,.77,.418,.18,gold,8)}
 }
 h.b(29.57,Y-.341,-9.562,19.38,.682,7.924,oak);
 for(let i=0;i<10;i++)B(g,29.57,Y+.012,-13.126+i*.788,19.338,.023,.757,i%2?0xb76643:0xc47747);
 B(g,25.043,Y+.044,-9.61,6.928,.037,6.864,base);
 for(let k of S)B(g,25.043+3.161*k,Y+.069,-9.61,.104,.019,6.643,gold);
 for(let y of [19.651,20.154])B(g,29.541,y,-5.588,19.471,.103,.119,gold);
 for(let i=0;i<N;i++){
   const z=start-(i+.5)*step,y=12+(i+.62)*rise;
   B(g,X,y-.178,z,W,.282,step-.008,oak);
   B(g,X,y-.021,z,W*.71,.061,step-.028,carpet);
   for(let j of S)B(g,X+W*.318*j,y+.019,z,.097,.031,step-.046,0xffcc56);
   if(i)B(g,X,y-.215,z+step*.5,W-.054,rise+.018,.065,ink);
   const o=h.box(X,y-.289,z,W,.509,step);if(o)o.flight10=stairs
 }
 B(g,X,12+H*.5-.496,start-L*.5,W-.113,.495,hypot(L,H),ink).rotation.x=angle;
 for(let s of S){
   const x=X+s*(W*.5-.188);
   for(let [y,d,c,w] of [[-.32,.56,base,.33],[.068,.159,gold,.355],[1.445,.205,ink,.286],[1.598,.119,gold,.336]])B(g,x,12+H*.5+y,start-L*.5,w,d,hypot(L,H)+(c===gold?.026:0),c).rotation.x=angle;
   for(let j=0;j<=N;j++){
    const z=start-j*step,y=12+j*rise;
    C(g,x,y+.715,z,j%4?.077:.161,1.52,j%4?gold:oak,9);
    if(!(j%4))ball(g,x,y+1.735,z,.222,gold);
    h.box(x,y+.54,z,.354,2.424,step+.01)
   }
 }
 function rail(x,z,w,a){
   const t=G(g,x,Y,z);t.rotation.y=a;
   B(t,0,1.451,0,w,.225,.285,ink);B(t,0,1.602,0,w+.052,.102,.308,gold);
   for(let j=0;j<Math.ceil(w);j++)C(t,w*((j+.5)/Math.ceil(w)-.5),.75,0,.079,1.496,gold,10);
   h.box(x,Y+.772,z,a?.36:w,1.549,a?w:.36)
 }
 rail(25.148,-5.768,10.439,0);rail(38.169,-5.753,1.89,0);rail(20.012,-9.559,7.524,pi*.5);rail(39.144,-9.587,7.573,pi*.5);
 sign54(g,25.5,19.015,-5.39,6.058,'CLOCK LOFT');
 const post=G(g,30.618,12,7.533);
 C(post,0,1.287,0,.134,2.569,oak,9);
 C(post,0,2.826,0,.182,.285,gold,9);
 sign54(post,-.154,2.268,.163,3.798,'ROOF ↑',-.76);
 sign54(g,12.029,20.355,-14.588,6.876,'GALLERY',pi);
 for(let s of S)B(g,12+s*2,4.674,-23.849,.096,.127,1.636,gold);
 sign54(g,12,4.674,-24.692,6.366,'GALLERY ↑');
 yield;
 // A little vaulted door with mechanically driven weights and copper hour wheel.
 const door=G(g,24,Y,-13.037);
 B(door,0,2.786,0,5.61,5.56,.476,ink);
 h.box(24,23.126,-13.023,5.688,5.573,.677);
 for(let j=-3;j<=3;j++)B(door,j*.673,2.46,.281,.641,4.894,.201,j%2?0x7e3236:0x924632);
 for(let s of S){
    B(door,s*2.574,2.678,.39,.367,5.3,.451,gold);
    C(door,s*2.556,4.673,.735,.231,1.137,light,8);
    for(let y of [4.192,5.218])C(door,s*2.556,y,.736,.293,.126,gold,8)
 }
 for(let y of [.57,3.935])B(door,0,y,.491,4.91,.156,.176,ink);
 ring(door,-1.57,1.782,.533,.323,.062,gold);
 dot(door,0,2.817,.456,1.018,.157,gold);dot(door,0,2.817,.57,.868,.154,ink);
 starStamp(door,0,2.817,.699,.639,glow);
 sign54(door,0,5.167,.357,5.882,'TO THE ROOF');
 const caseG=G(g,33.119,Y,-13.181);
 B(caseG,0,2.816,0,10.86,5.49,.487,ink);h.box(33.119,Y+2.788,-12.764,10.877,5.609,1.478);
 for(let s of S)for(let k=0;k<3;k++)B(caseG,s*(5.373-k*.133),2.873,.474,.115,5.306,.274,k%2?base:gold);
 for(let k of [.294,5.366])B(caseG,0,k,.371,10.65,.213,.351,gold);
 function gear(x,y,r,teeth,metal,dir){
   const m=G(h.live,33.119+x,Y+y,-12.591),p=new T.Group();
   ring(p,0,0,0,r*.828,r*.116,metal);
   for(let j=0;j<teeth;j++){
     let a=2*pi*j/teeth;
     B(p,r*.965*sin(a),r*.965*cos(a),0,.253*r,.268*r,.154,metal).rotation.z=-a
   }
   for(let i=0;i<3;i++)B(p,0,0,.046*i,r*1.611,.123*r,.129,metal).rotation.z=i*pi/3;
   dot(p,0,0,.138,r*.259,.16,base);dot(p,0,0,.266,r*.141,.129,glow);
   m.add(batch(p));h.tick((dt,t)=>{m.rotation.z=dir*t*2/teeth+(dir<0?pi/teeth:0)})
 }
 gear(-2.91,2.18,1.403,14,gold,1);gear(-.81,3.289,.991,10,ivory,-1);
 gear(1.725,2.699,1.566,16,gold,1);gear(3.973,3.418,.791,8,ivory,-1);
 h.action(33,21.744,-11.807,'Wind the clock',()=>{
  const then=night?8:20;
  talk16('The lamplighter’s shift',night?'Daybreak turns the pennant gold. Wind the big hand until breakfast?':'A note on the spring reads “The orchard lights up after sunset.” Wind the big hand until dusk?',{action:night?'Watch the sunrise':'Wait until dusk',go:()=>{setHour46(then);sfx('windClock57','click8');save()}})
 },3.487)
}

const inCourt54=(x,z)=>x< -51.45&&x> -131&&z< -8.63&&z> -70;
const onRoof54=(x,y,z)=>y>=33.8&&z<=-48.21&&z>=-83.5&&x> -58.5&&x<23.1;
function outsideActions54(h){
 h.action(-15,35.88,-51.05,'Down to the clock loft',()=>travel50('keep','roof'),3.471,()=>player.z<5949.26);
 h.action(3,41.25,-79.4,'Watch the wagon',()=>spy54(false),3.761);
 if(stage50()===5)h.action(-53,41.25,-64,'Look over the court',()=>spy54(true),3.972);
}
function insideActions54(h){
 h.action(24,21.762,-12.171,'Up to the roof',()=>travel50('yard','roof'),3.969,()=>player.y>19.65&&player.z>5987.62);
}
function marker54(h,t,p){
 const {x,y,z}=h.pos(),at=(x,z,y=1)=>L17(x,y,z),need=['pump','water','sunkey'].includes(t.id);
 if(stage50()<4)return h.yard50?p:waypoint53(h,t,need?L17(...layout53().press):p);
 if(h.yard50){
  if(onRoof54(x,y,z)){
   if(x< -42&&z> -74)return at(-50,-76,41);
   if(x< -3.45&&y>39)return at(0,-76,41);
   if(x>3.45&&y>39)return at(0,-76,41);
   if(y>35)return at(0,-60.9,35);
   return at(-15,-51,36)
  }
  return p
 }
 if(x< -40){
   const inW=x< -112&&z> -26&&z<7,inE=x> -70&&z> -19&&z<14;
   if(inW&&t.id!=='pump')return at(-109,-6);
   if(inE&&t.id!=='sunkey')return at(-73,-6);
   if(!need){
     if(x< -69&&z<14)return at(-74,18);
     return x< -51?at(-50,18):at(-37,18)
   }
   if(x> -72&&z>13.8)return at(-74,18);
   if(t.id==='pump'&&x> -112)return at(-114,-6);
   if(t.id==='sunkey'&&x< -70)return at(-67,-6);
   return p
 }
 if(y>11.7&&x<40&&x> -40&&z<11.01){
  if(y>=20.22)return at(34,-6.84,21);
  if(x>29&&y>12.51)return at(34,7.64,13);
  if(z>=-14){
   if(z> -8&&x> -14&&x<14)return at(x<0?-16:16,8,13);
   if(z> -8)return at(x<0?-16:16,-11,13);
   return at(x<0?-12:12,-16,13)
  }
 }
 if(need){
   if(x< -12&&z>11)return y>=12?at(-15,21,14):at(-44,18);
   if(y>11&&z< -14)return at(12,-23,13);
   if(x>41)return at(38,21.5);
   if(z< -14)return x< -7?at(-5,-22):at(0,-12);
   if(z>11)return at(x>12?16:0,9);
   return at(-16,12)
 }
 return waypoint53(h,t,p)
}
// The atlas follows the walk, including the two different heights above the hall.
function atlas54(h,q,track,word){
 const {x,y}=q,z=h.keep50&&x< -40?q.z-33:q.z,west=stage50()===5;
 const roof=h.yard50&&onRoof54(x,y,z),court=h.keep50&&x< -40;
 const high=!court&&h.keep50&&x<40.5&&z<=11&&z>=-14&&y>11.74;
 if(!(roof||court||high))return null;
 let body='';
 const X=v=>300+(v+(roof?west?17:0:court?88:0))*(roof?west?6.66:11.6:court?6.41:6.82);
 const Z=v=>159+(v+(roof?65.5:court?39:1.5))*(roof?7.9:court?4.62:10.35);
 const gold='#ffc85a',sea='#126c71',blue='#284988',red='#a33e4e',wood='#9f593f';
 const label=(i,j,name,k=17,ink=gold)=>body+=word(X(i),Z(j),name,ink,k);
 const area=(a,b,c,d,col,r=9)=>body+='<rect x="'+X(a)+'" y="'+Z(b)+'" width="'+(X(c)-X(a))+'" height="'+(Z(d)-Z(b))+'" rx="'+r+'" fill="'+col+'" stroke="#111b35" stroke-width="3"/>';
 if(roof){
  area(-22,-72,22,-49,blue);
  if(west){
   area(-57,-82,-43,-60,sea);area(-43,-80,-13,-72,wood);
   label(-28,-76,'Sky bridge',16,'#fff1de');label(-50,-70,'Orchard',16);label(-50,-64,'Scope',14)
  }
  area(-13,-82,13,-72,sea);label(2,-78,'Wagon scope',16);
  area(-4,-72,4,-61,red);label(0,-66,'Stair',14);
  label(-15,-52,'Loft ↓',15);label(6,-55,'Terrace',20,'#fff1de')
 }else if(court){
  area(-130,-69,-52,-9,'#3b675a');area(-130,-59,-112,-26,red);area(-70,-52,-52,-19,blue);
  area(-52,-18,-42,-12,wood);label(-47,-15,'Arcade',12);
  label(-121,-48,'Rainmaker',17,'#fff1de');label(-121,-38,'Wheel',15);label(-61,-36,'Sun room',18,'#fff1de');
  label(-61,-47,'Cabinet',14);area(-101,-54,-81,-36,sea);
  label(-91,-45,'Fountain');label(-91,-61,'Royal Court',21,'#fff1de');label(-65,-14.8,'Kitchen →',16)
 }else{
  area(-40,-14,40,11,blue);area(-13,-9,13,6,'#111b34');
  label(0,-1.5,'Great hall below',18,'#f2ce99');
  area(-38,-9,-21,6,sea);label(-29.5,-2,'Carousel',17);
  area(20,-14,39,-5.6,red);label(24.8,-10,'Roof ↑',16);label(34,-10,'Clock',16);
  area(30.65,-5.6,37.35,7.65,wood);label(34,1,'Up',15);
  for(let a of [-12,12])label(a,-11.56,'Lookout ↑',15);
  label(0,8.43,'Hall balcony',17,'#fff1de')
 }
 const dot=track.p;
 if(dot)body+='<circle cx="'+clamp(X(dot.x-6000),10,590)+'" cy="'+clamp(Z(dot.z-6000-(court?33:0)),10,318)+'" r="8" fill="#ffc42d" stroke="#0b1732" stroke-width="3"/>';
 body+='<path transform="translate('+X(x)+' '+Z(z)+') rotate('+(yaw*180/pi)+')" d="M0 -12L10 9L0 5L-10 9Z" fill="#13eeff" stroke="#091734" stroke-width="3"/>';
 return '<article class="atlas26 map49">'+tag52(h,true)+'<svg style="display:block;width:100%;height:auto;max-height:min(54vh,380px);border-radius:16px;background:#112445;margin:8px auto" viewBox="0 0 600 328">'+body+'</svg><footer>'+safe16(room50(h,player))+'  •  '+(dot?'Gold marks your route':'Open Walks for directions')+'</footer></article>'
}
function explore54(h){
 const rows=[
  ['Royal Court','Take the west arcade from the kitchen. Both guest suites open onto the fountain.','house17',null,'1'],
  ['Hall balcony','Climb the library stair or ride the hoist. Go through either arch. The carousel is west.','star',null,'2'],
  ['Clock loft','Climb the red stair at the balcony’s southeast corner. Wind the clock or try the star door.','key',null,'3'],
  ['Roof terrace','Take the middle steps to the wagon telescope. The star door leads to the loft, even after a helicopter landing.','star',null,'4']
 ];
 if(stage50()===5)rows.push(['Sky bridge','Head west from the wagon telescope to look down on the fountain.','star',null,'5']);
 sheets50('Castle walks','North is up on the map. The drawbridge faces south.',rows);
 $('content13').querySelector('.seat50').insertAdjacentHTML('beforeend','<style>@media(max-height:485px) and (min-width:560px){#content13 .seat50 .rows{grid-template-columns:1fr 1fr;gap:4px}#content13 .seat50 .rows svg,#content13 .seat50 .rows b,#content13 .seat50 em{display:none}#content13 .seat50 .rows button{padding:4px 8px}#content13 .seat50 small{font-size:12px;line-height:1.18}}</style>')
}

// A view through each brass optic is a live render of the yard. Keep the toy
// where it stood, restore the old camera and release all input on closing.
let optic54=null;
function scopeFrame54(dt){
 const a=optic54;
 if(!a)return false;
 if(home26!==a.home||paused||waiting18||ended13){a.close();return false}
 const d=clamp(dt||.014,0,.065);
 a.yaw=clamp(a.yaw+a.dx*d,-.71,.71);a.pitch=clamp(a.pitch+a.dy*d,-.55,.6);
 camera.zoom=a.zoom;camera.updateProjectionMatrix();
 camera.position.copy(a.eye);
 const e=a.p+a.pitch,r=a.r+a.yaw;
 camera.lookAt(V(a.eye.x+sin(r)*cos(e),a.eye.y+sin(e),a.eye.z-cos(r)*cos(e)));
 camera.updateMatrixWorld();return true
}
function spy54(west){
 if(optic54||waiting18||ride||paused)return;
 clearInput();
 const el=document.createElement('div'),eye=west?L17(-58.2,42.21,-61.47):L17(6.85,42.25,-82.8);
 const aim=west?L17(-91,3.6,-45):L17(47,4.71,-111),v=aim.clone().sub(eye),r=atan2(v.x,-v.z),p=atan2(v.y,hypot(v.x,v.z));
 const a=optic54={home:home26,eye,r,p,yaw:0,pitch:0,zoom:west?1.572:2.593,dx:0,dy:0};
 const old=camera.zoom,hud=$('hud'),previous=hud.style.visibility;
 hud.style.visibility='hidden';
 el.id='optic54';el.innerHTML=`<style>
 #optic54{position:fixed;inset:0;z-index:99992;touch-action:none;user-select:none;background:radial-gradient(circle at center,transparent 0 44vmin,#1021384a 45vmin,#fab743 45.5vmin,#5d2d26 46.2vmin,#0a1326 47.5vmin);color:#fff1d6;font:18px Lilita;cursor:grab}
 #optic54 button,#optic54 div,#optic54 label{position:absolute;display:flex;align-items:center;justify-content:center;font:17px Lilita;border:2px solid #0c1631;border-radius:16px;padding:10px 16px;background:#ffcf4c;color:#10203d;box-shadow:0 3px #070d20}
 #optic54 button{cursor:pointer;min-height:43px}#optic54 label{top:12px;left:12px;background:#22365a;color:#fff2d0}#optic54 button.close54{top:12px;right:12px}#optic54 div{bottom:12px;left:50%;transform:translateX(-50%);background:#132748;color:#fff3df;padding:6px 8px;white-space:nowrap;gap:12px;font-size:15px}#optic54 div button{position:static;min-height:33px;padding:2px 11px;font-size:21px;border-radius:12px;background:#78dff5}
 #optic54 i{position:absolute;top:50%;left:50%;width:13px;height:13px;border:2px solid #fff7c5;border-radius:50%;transform:translate(-50%,-50%);box-shadow:0 0 0 1.4px #2b2035}
 </style><label>${west?'Royal Court':'Red wagon'}</label><i></i><button class="close54">Back to roof</button><div><button aria-label="Zoom out">−</button>Drag to look around<button aria-label="Zoom in">+</button></div>`;
 document.body.append(el);
 const [back,minus,plus]=el.querySelectorAll('button');
 const halt=e=>{e.preventDefault();e.stopPropagation()};
 let drag=null;
 el.onpointerdown=e=>{e.stopPropagation();if(e.target.closest('button'))return;drag=e;el.setPointerCapture(e.pointerId)};
 el.onpointermove=e=>{
  if(drag&&e.pointerId===drag.pointerId){
   const k=1.85/(a.zoom*min(innerWidth,innerHeight));a.yaw+=k*(e.clientX-drag.clientX);a.pitch-=k*(e.clientY-drag.clientY);drag=e
  }e.stopPropagation()
 };
 el.onpointerup=el.onpointercancel=e=>{drag=null;e.stopPropagation()};
 const onKey=e=>{
   if(e.type==='keydown'&&['Escape','Space','Enter','KeyE'].includes(e.code)&&!e.repeat){halt(e);a.close();return}
   const down=e.type==='keydown';
   if(['KeyA','ArrowLeft','KeyD','ArrowRight'].includes(e.code))a.dx=down?(/Left|KeyA/.test(e.code)?-.63:.63):0;
   if(['KeyW','ArrowUp','KeyS','ArrowDown'].includes(e.code))a.dy=down?(/Up|KeyW/.test(e.code)?.63:-.63):0;
   halt(e)
 };
 a.close=()=>{
  if(optic54!==a)return;
  optic54=null;el.remove();hud.style.visibility=previous;
  for(let k of ['keydown','keyup'])window.removeEventListener(k,onKey,true);
  window.removeEventListener('blur',a.close);clearInput();camera.zoom=old;camera.updateProjectionMatrix();cameraStep(0,true)
 };
 window.addEventListener('blur',a.close);
 for(let k of ['keydown','keyup'])window.addEventListener(k,onKey,true);
 back.onclick=a.close;minus.onclick=()=>a.zoom=max(1,a.zoom/1.33);plus.onclick=()=>a.zoom=min(6,a.zoom*1.33);
 scopeFrame54(.02);sfx('roofTelescope57','click8')
}

// Coordinates are local to the current build. The press and the props the
// journal points to move when the next kit replaces the old shell.
function layout53(n=stage50()){
 const N=n===1?-4:-19;
 if(n<=2)return {
  press:n===1?[-22.6,1.7,4]:[-29.6,1.7,-5],seat:[n===1?-17:-22,1.56,18.7],
  bed:n===1?[21,1,0]:[25,1,-3],style:n===1?[15,1.55,-2.3]:[30.3,1.55,6],
  shelf:[-7,1.6,N+1.75],cog:[-4,.64,N+1.77],bolt:[-15,1.25,N+.6],home:[22,6.22,-15.7]
 };
 return {press:[-37.15,1.65,-4.52],seat:[-22.8,1.54,25.7],bed:[31,1.4,-9.1],style:[24.45,1.55,-10.7],shelf:[-5.66,1.87,-22.52],cog:[-23,.7,-18.15],bolt:[-38,1.4,-22.5],home:[-25,13.33,-22.5]}
}
function wing53(h,dx,dz){
 const w=Object.create(h);
 w.room=(i,name)=>{h.room(i,name);w.g=group(h.g,dx,0,dz);w.live=group(h.live,dx,0,dz)};
 for(let k of ['box','stair','b','shade','pad','action'])w[k]=(x,y,z,...args)=>h[k](x+dx,y,z+dz,...args);
 w.tick=fn=>h.tick((dt,t,p)=>fn(dt,t,V(p.x-dx,p.y,p.z-dz)));
 return w
}
function perforate53(parent,L,H,d,c,holes,trim=true){
 const B=cube,wood=stage50()===5?0xf7dfad:0x733840,brass=0xecac3b;
 let prev=-L/2;
 function fill(a,b,lo,hi){if(b-a>.003&&hi-lo>.003)B(parent,(a+b)/2,(lo+hi)/2,0,b-a,hi-lo,d,c)}
 for(const [x,w,low,high] of holes.slice().sort((a,b)=>a[0]-b[0])){
  const start=x-w/2,end=x+w/2;
  fill(prev,start,0,H);fill(start,end,0,low);fill(start,end,high,H);prev=end;
  if(!trim||low<=0)continue;
  const h=high-low,y=(low+high)/2;
  for(let j of [-1,1]){
   B(parent,x+j*(w/2+.099),y,0,.27,h+.48,d+.261,wood);
   B(parent,x+j*(w/2-.062),y,0,.093,h+.01,d+.146,brass);
   B(parent,x,y+j*(h/2+.113),0,w+.99,.249,d+(j===1?.433:1.09),wood);
   B(parent,x,y+j*(h/2-.027),0,w+.62,.078,d+.588,brass)
  }
  B(parent,x,y,0,.106,h,.217,wood);B(parent,x,low+h*.68,0,w,.127,.242,wood);
  for(let s of [-1,1])B(parent,x+s*(w*.5-.466),high-.481,0,1.39,.141,.205,brass).rotation.z=-s*.79
 }
 fill(prev,L/2,0,H)
}
// One distant orchard surrounds the entire residence, including the open court.
// Sun, fruit, insects and fences are at different depths outside the walls.
function* orchard53(h,n){
 h.room(-90,'Orchard End');
 const g=h.g,r=seed8(3197),B=cube,C=cyl,S=[-1,1],G=group;
 const skyDome=mesh(h.live,new T.SphereGeometry(490,32,20),skyMat25());
 skyDome.frustumCulled=false;skyDome.renderOrder=25;
 const oval=(p,x,y,z,a,b,d,c)=>mesh(p,unit27(10,7),c,x,y,z).scale.set(a,b,d);
 B(g,0,-.49,0,646,.5,606,0x80b45a);
 B(g,0,-.208,120,18,.044,179,0xd7ae70);
 for(let s of S){
  for(let y of [5.7,19.1])B(g,0,y,s*106,440,2,1.5,0x8e563b);
  for(let i=-24;i<=24;i++){
   let x=i*8.51,z=s*104,y=25+r()*2;
   B(g,x,y/2,z,8.34,y,1.68,[0xbb7849,0xb97346,0xd98d5b][Math.floor(r()*3)]);
   B(g,x,y+.32,z,5.34,.854,1.63,0xd89359);
   for(let y1 of [5.7,19])C(g,x,y1,z-s*.88,.28,.12,0x45312d,8).rotation.x=pi/2
  }
  for(let i=-2;i<3;i++){
    let x=i*82+16,z=s*(163+r()*18),y=65+r()*24;
    B(g,x,y*.5,z,78,y,66,[0xffd790,0xa5c6d4,0xf9ad82][i+2>2?0:i+2]);
    for(let t of S)B(g,x+20*t,y+7,z,46,4,74,0x7f4651).rotation.z=-t*.43;
    B(g,x+25,y+9,z,8,19,7,0xaa5540);
    for(let t of [-1,0,1]){
     B(g,x+22*t,y-17,z-s*33.56,16,21,1.34,0xffedc5);
     for(let j of S)for(let k of S)B(g,x+22*t+3.46*j,y-17+4.56*k,z-s*34.2,6.35,8.44,.71,0x4d7592)
    }
  }
 }
 yield;
 for(let i=0;i<20;i++){
  const x=i<16?(i%8-3.5)*44+14*r():i<18?-173:182,z=i<16?(i<8?1:-1)*(69+r()*22):i%2?12:-32;
  if(abs(x)<16&&z>0)continue;
  let y=37+r()*32;C(g,x,y*.46,z,2.36,y*.975,0x784530,10,4.88);
  for(let s of S){
    rod12(g,[x,y*.38,z],[x+s*10,y*.88,z-2],1.82,0x855537);
    oval(g,x+s*10,y*.9,z,14,13,15,s<0?0x388659:0x5eaa50);
    for(let j=0;j<4;j++)oval(g,x+s*(4+12*r()),y*.86+r()*11,z-Math.sign(z)*14,1.7,1.94,1.83,0xe44237)
  }
  oval(g,x,y+6,z,16,15,17,0x78b348);
  for(let j=0;j<7;j++)oval(g,x+28*r()-14,1,z*.85+r()*6,8,6+10*r(),7,j%2?0x398361:0x80ae3d)
 }
 yield;
 let bees=[];
 for(let i=0;i<65;i++){
  const wide=n===5?151:n===4?140:68;
  const side=(i%2?1:-1),x=i<52?(r()*2-1)*wide:side*(n<3?39:n===3?50:side<0?136:n===5?148:70),z=i<52?side*(41+r()*19):r()*60-30;
  if((abs(x)<13&&z>0)||(n===4&&x>39&&x<64&&z>8&&z<32))continue;
  let y=3+r()*13;
  C(g,x,y/2,z,.206,y,0x408339,6);
  for(let j of S)oval(g,x+j*1.71,y*.36,z,2.83,.727,1.1,j===1?0x70ac35:0x368153);
  if(i%2)continue;
  let p=G(g,x,y,z);p.rotation.y=atan2(-x*.2,-z);p.rotation.x=-.43;
  const c=[0xffdd55,0xfff5cc,0xff7861,0xd095e0][i%8/2];
  for(let j=0;j<7;j++){let a=j*2*pi/7;oval(p,1.2*sin(a),1.2*cos(a),0,.72,.94,.38,c)}
  oval(p,0,0,.269,1.06,1,.55,0xff9e22);
  if(i%6===0){
   const o=G(h.live,x,y,z);oval(o,0,0,0,.46,.36,.526,0xffad17);
   for(let j of S)oval(o,j*.433,.406,0,.36,.456,.18,0xfff5d5);
   bees.push([o,x,y,z])
  }
 }
 h.tick((dt,t,p)=>{
  skyDome.position.copy(p);skyDome.material.uniforms.dusk.value=+night;
  for(let [o,x,y,z] of bees){o.visible=!night;o.position.set(x+sin(t+x)*4,y+1.7+sin(2*t+x),z+cos(t+x)*4)}
 })
}
// The gallery is a through-room at the last tier. Keep a clear straight
// aisle across it so the throne can be seen from the gatehouse.
function galleries53(h,n){
 const g=h.g,G=group,C=cyl,B=cube,R=roundBox,S=[-1,1],wine=n===5?0x98203d:0x10645e,wood=n===5?0xfad29d:0x9f5238,dark=0x392545,gold=0xeeb544,cream=0xffedc9,lit=flat(0xffde8e);

 h.b(50.5,-.318,21.5,21,.619,19.1,dark);
 for(let j=-3;j<=3;j++)for(let k=-3;k<=3;k++)B(g,50.5+3*j,.001,21.5+k*2.72,2.981,.021,2.696,(j+k)%2?cream:0xf1bb84);
 B(g,50.5,.032,21.5,21,.035,5.51,wine);
 for(let s of S){
  B(g,50.5,.056,21.5+s*2.487,20.833,.026,.132,gold);
  const z=21.5+s*9.259,v=G(g,50.5,0,z);
  perforate53(v,20.64,10.08,.478,wine,[[-6.65,5.72,1.06,8.84],[0,5.72,1.06,8.84],[6.65,5.72,1.06,8.84]]);
  h.box(50.5,5,z,20.65,10,.487);
  for(let j of [-1,1]){
   const x=50.5+j*8.67,z0=21.5+s*7.31;
   C(g,x,.761,z0,1.073,1.478,wood,12,.682);
   C(g,x,1.471,z0,1.196,.254,gold,12);h.box(x,1.43,z0,1.739,2.88,1.739);
   for(let k=0;k<7;k++){
    let a=k*2.399;const t=G(g,x,1.5,z0);t.rotation.y=a;
    mesh(t,unit27(10,7),k%2?0x4b974f:0x137153,.657,1.46,0).scale.set(.377,1.821,.499);t.rotation.z=-.34-(k%3)*.152
   }
  }
  const p=G(g,50.5,0,21.5+s*6.74);if(s>0)p.rotation.y=pi;
  R(p,0,.44,0,8.25,.76,2.32,wood,.281);R(p,0,1.27,-.989,8.37,2.37,.674,wine,.291);
  for(let j of S){
    R(p,j*3.867,.967,0,.764,.927,2.336,wine,.271);
    R(p,j*1.718,.987,.247,3.37,.395,1.782,cream,.159);
    R(p,j*2.714,1.599,-.23,1.217,1.202,.614,0xf59c32,.211).rotation.z=j*.477
  }
  h.box(50.5,.621,21.5+s*6.74,8.247,1.23,2.396);
  h.box(50.5,1.23,21.5+s*7.708,8.287,2.46,.699)
 }

 for(let i=-3;i<=3;i++){
  const p=G(g,50.5+i*3.17,10.074,21.5);
  B(p,0,0,0,.217,.367,19.13,wood);
  for(let s of S)B(p,0,-.857,s*8.131,.312,.216,3.29,gold).rotation.x=-s*.59;
  C(p,0,-.69,0,.056,1.36,gold,8);C(p,0,-1.694,0,.436,.873,lit,8);
  for(let y of [-1.243,-2.142])C(p,0,y,0,.497,.152,gold,8)
 }
 // Skylight rails and glass keep the garden visible overhead.
 const pane=new T.MeshPhongMaterial({color:0x97dcff,opacity:.18,transparent:true,depthWrite:false,side:T.DoubleSide});
 mesh(h.live,new T.PlaneGeometry(20.54,18.69),pane,50.5,10.08,21.5).rotation.x=-pi/2;
 h.box(50.5,10.16,21.5,21,.394,19);
 if(n===4){
  const u=G(g,60.836,0,21.5);u.rotation.y=-pi/2;
  perforate53(u,18.221,10.13,.459,wine,[[-5.99,4.92,1.23,8.97],[0,4.92,1.23,8.97],[5.99,4.92,1.23,8.97]]);
  h.box(60.836,5,21.5,.466,10.11,18.23)
 }
}
function luxury53(h,n){
 const g=h.g,G=group,C=cyl,B=cube,royal=n===5,S=[-1,1],gold=0xeab340,lit=flat(0xffe497),ink=0x23304e,red=royal?0xb42447:0x167a6b;
 for(let x of S)for(let z of [-8.4,4.6]){
  roundBox(g,x*17.69,1.108,z,1.57,.301,4.06,red,.135);
  roundBox(g,x*18.45,1.701,z,.31,1.403,3.841,red,.14);
  for(let i of [-1,0,1])ball(g,x*18.254,1.947,z+i*1.087,.087,gold)
 }
 // An expanding brass sun over the library, ringed in leaves or rubies.
 const dial=G(g,0,16.631,-13.411);
 for(let i=0;i<24;i++){
  const a=i*pi/12,u=G(dial);u.rotation.z=a;
  B(u,0,3.80,0,i%2?.23:.47,i%2?1.23:2.19,.19,gold);
  if(!(i%2))ball(u,0,4.86,.08,.22,royal?red:0x89cf89)
 }
 for(let [z,r,c] of [[.19,3.39,gold],[.34,3.045,ink],[.47,2.728,0xffe6ac]])C(dial,0,0,z,r,.18,c,36).rotation.x=pi/2;
 for(let i=0;i<12;i++){
  const a=i*pi/6,u=G(dial);u.rotation.z=a;
  B(u,0,2.36,.608,i%3?.123:.26,.413,.076,red)
 }
 let hands=[0,1].map(i=>{
   const p=G(h.live,0,16.631,-12.72+i*.15);B(p,0,i?1:.693,0,i?.118:.206,i?2:1.39,.082,i?red:ink);return p
 });
 h.tick(()=>{const t=hour46();hands[0].rotation.z=-t*pi/6;hands[1].rotation.z=-t*pi*2});
 ball(dial,0,0,1,.23,gold);
 for(let s of S){
  const p=G(g,s*10.95,0,-11.74);
  h.box(s*10.95,2,-11.74,2.69,4,2.54);h.shade(s*10.95,.018,-11.74,5,4);
  C(p,0,1.067,0,1.393,2.041,royal?0xffdea4:0xa95432,14,1.04);
  for(let y of [.279,1.91,2.16])C(p,0,y,0,y<1?1.23:1.541,.173,gold,14);
  C(p,0,3.314,0,.244,2.7,0x7e3c36,10);
  for(let j=0;j<3;j++)ball(p,0,4.123+j*1.18,0,1.961-.311*j,[0x0e6451,0x2f8e5b,0x78b544][j]);
  for(let j=0;j<13;j++)ball(p,1.6*sin(j*2.4),4.3+sin(j*2.9),1.6*cos(j*2.4),.248,j%3?0xffb850:0xfd5239)
 }
 if(royal)for(let j=0;j<18;j++){
  let a=j*pi/9,x=6.364*sin(a),z=-1.5+6.364*cos(a);
  rod12(g,[0,22.73,-1.5],[x,20.12,z],.069,gold);
  C(g,x,19.473,z,.221,1.432,gold,9);
  C(g,x,18.2,z,.415,1.29,lit,8,.082);ball(g,x,18.763,z,.441,gold)
 }
}
function waypoint53(h,t,p){
 const n=h.builtTier53,a=h.pos(),{x,y,z}=a,loc=layout53(n),at=(x,z,y=1)=>L17(x,y,z);
 if((n===1&&t.id==='home')||(n<3&&t.id==='star')||(n<4&&p.x<5951)||(n<5&&p.x>6060))p=L17(...loc.press);
 if(n===2&&t.id==='home'&&y<4.65)return z>=3.1||x<10.4||x>15.6?at(13,4.6):at(13,-10,6);
 if(n<3)return p;
 const inLoft=y>11&&z>11&&x< -11,inLookout=y>11&&z< -14&&x<41&&x> -40;
 if(t.id==='star'&&inLoft&&has50('stars'))p=has50('stars')>=3?at(-36.55,26.43,15):at(-29,24.8,14.5);
 if(inLoft&&t.id!=='star')return at(-14.65,20.75,14);
 if(inLookout&&t.id!=='home')return at(12,-23,13);
 if(t.id==='star'&&!inLoft)p=at(-14.65,20.75);
 let X=p.x-6000,Z=p.z-6000;
 if(x>40||X>40){
  if(x<=40){
   if(z<=11&&x>20)return at(19,-2);
   if(z<=11)return at(16,12);
   if(x<12)return at(16,9);
   return at(46,21.5)
  }
  if(X<40)return x>61?at(59,21.5):at(38,21.5);
  if(x<61)return at(63,21.5);
  if(t.id==='chime'&&y<7.6)return x>121&&x<131&&z<11?at(126,-12,9):at(126,10);
  return p
 }
 if(z>11&&abs(x)>12&&Math.sign(X)!==Math.sign(x))return at(Math.sign(x)*16,9);
 if(z< -14&&Z> -14)return x< -7?at(-5,-22.5):at(0,-12);
 if(x< -20&&z<11&&X> -20)return at(-18,-2);
 if(x>20&&z<11&&X<20)return at(18,-2);
 if(z<11&&Z>11&&abs(X)>12)return at(Math.sign(X)*16,12);
 if(z>11&&Z<11)return at(abs(x)<12?0:Math.sign(x)*16,9);
 return p
}
// The atlas follows the player between the three connected areas. Direction
// labels at the ends of the main plan line up with the actual doorways.
function atlas53(h,q,track,word){
 const n=h.builtTier53,{x,y,z}=q,east=x>60.96,west=x< -48.97,loft=y>12.9&&z>11&&x< -12,tower=y>11.7&&z< -14,small=n<=2;
 const cx=west?-88:east?100:0,cz=west?-6:n===1?13.5:n===2?6:0,sx=small?8.18:west||east?6.82:n>=4?4.86:6.68,sz=n===1?7.42:n===2?5.45:4.36;
 const X=t=>300+sx*(t-cx),Z=t=>161+sz*(t-cz),sea='#146c70',blue='#2c508c',red='#ac394d',amber='#ffd361',milk='#ffeec8';
 let body='';
 const room=(i,j,w,d,c,str,k=17)=>{
  const a=X(i),b=Z(j),u=w*sx-4,v=d*sz-4;
  body+='<rect x="'+(a-u*.5)+'" y="'+(b-v*.5)+'" width="'+u+'" height="'+v+'" rx="9" fill="'+c+'" stroke="#101832" stroke-width="2.5"/>'+word(a,b,str,milk,k)
 };
 const label=(i,j,text,k=15)=>body+=word(X(i),Z(j),text,amber,k);
 const link=(i,j,v=false)=>body+='<rect x="'+(X(i)-(v?3:11))+'" y="'+(Z(j)-(v?11:3))+'" width="'+(v?6:22)+'" height="'+(v?22:6)+'" rx="3" fill="'+amber+'"/>';
 if(small){
  const N=n===1?-4:-19,L=n===1?-25:-32,E=n===1?26:32,c=(12+N)*.5;
  room((L-12)*.5,c,-12-L,12-N,sea,'Press');room(-1,c,22,12-N,blue,n===1?'Little Keep':'Main room',18);
  label(-5,N+2.37,'Books');label(-16,N+2.37,'Ring',13);
  room((10+E)*.5,n===1?4:2,E-10,n===1?16:20,red,'Bed');
  if(n===2){room(21,-13.5,22,11,'#8d4a5c','Lookout');label(13,-3,'Stairs ↑')}
  room((L-12)*.5,21.5,-12-L,19,red,'Bunks');label(n===1?-18:-22,17,'Table');
  room(0,21.5,24,19,sea,'Garage');room((12+E)*.5,21.5,E-12,19,blue,'Entry');label(22,28,'Yard ↓')
 }else if(west){
  room(cx,cz,78,60,'#376253','');room(-118,-9.5,18,33,red,'Rainmaker');room(-58,-2.5,18,33,blue,'Sun room');
  label(-88,-28,'Royal Court',21);room(-88,-10,22,19,sea,'Fountain');label(-60,18,'Kitchen →');
  link(-109,-6,true);link(-67,-6,true);link(-49,18,true)
 }else if(east){
  room(100,0,78,60,blue,'Sunburst hall');room(100,-22,22,16,red,'Throne');room(73,-20,21,19,sea,'Model village');room(127,-20,21,19,sea,'Bell gallery');
  for(let a of [-1,1])room(100+26*a,0,10,20,'#9a593c','Stair',15);
  link(61,21.5,true);label(74,21.5,'← Sunroom')
 }else if(loft||tower){
  if(loft){room(-26,21,28,20,blue,'Guest loft');label(-16,15,'Hoist');label(-35,28,'Lens');label(-24,27,'Book');label(0,-7,'Take the hoist back to the kitchen.',19)}
  else{room(-5,-22.5,70,17,blue,'The lookout');room(32,-22.5,14,17,sea,'Stair');label(-25,-26,'Flag');label(12,-26,'Hoist');label(0,2,n>=4?'Walk south through either arch for the gallery.':'The stair and hoist lead down to the library.',19)}
 }else{
  room(-23.5,-22.5,33,17,red,'Vault');room(5.5,-22.5,25,17,blue,'Star library');room(29,-22.5,22,17,sea,'Stair');
  room(-30,-1.5,20,25,sea,'Workshop',15);room(0,-1.5,40,25,'#853754','Great hall',19);room(30,-1.5,20,25,blue,'Bedroom',15);
  room(-26,21,28,20,blue,'Kitchen');room(0,21,24,20,sea,'Garage');room(26,21,28,20,red,'Gatehouse');
  for(let a of [-16,0,16])link(a,11);
  link(0,-14);link(-7,-22.5,true);link(23,31);link(-20,-2,true);link(20,-2,true);
  label(-17,26.6,'Loft ↑',13);label(12,-17.8,'Hoist',12);
  if(n>=4){
   room(-50,18,20,7,sea,'← Court',15);link(-40,18,true);
   room(50.5,21.5,21,19,sea,'Sunroom',15);link(40,21.5,true);if(n===5)label(50.5,28,'Palace →',13)
  }
 }
 if(track.p)body+='<circle cx="'+clamp(X(track.p.x-6000),9,591)+'" cy="'+clamp(Z(track.p.z-6000),9,318)+'" r="8" fill="#ffcb0e" stroke="#101d3b" stroke-width="3"/>';
 body+='<path transform="translate('+X(x)+' '+Z(z)+') rotate('+(yaw*180/pi)+')" d="M0 -12L10 9L0 5L-10 9Z" fill="#13eeff" stroke="#091734" stroke-width="3"/>';
 return '<article class="atlas26 map49">'+tag52(h,true)+'<svg style="display:block;width:100%;height:auto;max-height:min(54vh,380px);border-radius:16px;background:#112445;margin:8px auto" viewBox="0 0 600 328">'+body+'</svg><footer>'+safe16(room50(h,player))+'  •  '+(h.pin?'Gold marks your route':'Open Plans to track an upgrade')+'</footer></article>'
}

// A salvaged kit and the home rebuilt from that kit. Everything sits on a
// common foundation. The second kit adds a shallow, open lookout over the bed.
function* starter53(h,n){
 h.room(-60,n===2?'The repaired fort':'The pine fort');
 const g=h.g,l=h.live,G=group,B=cube,Q=roundBox,C=cyl,R=rod12,S=[-1,1],m=n===2,
  X=m?-32:-25,E=m?32:26,N=m?-19:-4,W=E-X,D=31-N,H=m?14:10,A=(X+E)/2,Z=(31+N)/2,
  ink=0x2d2331,iron=0x4e4450,screw=0x92877b,clay=0x763f32,walnut=0x5b322e,
  wood=m?0xb86235:0x995b36,grain=m?0xe39648:0xc18b53,cut=m?0xffca78:0xe2b776,
  cream=0xffe9ae,white=0xfff4da,brass=0xba732b,gold=0xffbc35,ruby=0x8e2436,red=0xe73c38,
  navy=0x192f4c,teal=0x0b777b,mint=0x50c6ac,blue=0x2d6e9f,leaf=0x639e55,glow=flat(0xffe595),
  panel=decor50('wall')||(m?0xf8d799:0xc79a65),trim=m?teal:wood,edge=m?navy:walnut,
  tint=(c,k)=>new T.Color(c).multiplyScalar(k).getHex(),rng=seed8(53941),
  at=(x,y,z,a=0,p=g)=>{let v=G(p,x,y,z);v.rotation.y=a;return v},
  oval=(p,x,y,z,w,v,d,c)=>{let b=mesh(p,unit27(10,7),c,x,y,z);b.scale.set(w,v,d);return b},
  disc=(p,x,y,z,r,d,c,s=12)=>{let t=C(p,x,y,z,r,d,c,s);t.rotation.x=pi/2;return t},
  star=(p,x,y,z,r,c=gold)=>{let t=starStamp(p,x,y,z,r,c);t.scale.z=.18;return t},
  solid=(x,y,z,w,v,d)=>h.box(x,y,z,w,v,d),
  shade=(x,z,w,d,y=0)=>h.shade(x,y,z,w,d,.56);
 function fixing(p,x,y,z,r=.16){
  disc(p,x,y,z,r,.09,m?gold:screw,8);
  if(!m)B(p,x,y,z+.053,r*1.49,r*.3,.024,iron).rotation.z=rng()*pi
 }
 function lamp(p,x,y,z,k=1){
  let a=G(p,x,y,z);a.scale.setScalar(k);
  for(let s of S){C(a,0,s*.43,0,.46,.116,m?brass:iron,8);B(a,s*.36,0,0,.068,.8,.119,walnut)}
  C(a,0,0,0,.365,.82,glow,8);C(a,0,.596,0,.15,.23,m?red:clay,8,.476);
  ring(a,0,.76,0,.17,.043,brass)
 }
 function bunting(p,x,y,z,w,sag,num){
  let left=x-w/2,prev=[left,y,z];
  for(let i=1;i<=num;i++){
   let next=[left+w*i/num,y-sin(i/num*pi)*sag,z];
   R(p,prev,next,.047,walnut);
   let size=w/num*.43,flag=G(p,next[0]-w/num*.5,(next[1]+prev[1])/2,z);
   flag.rotation.z=atan2(next[1]-prev[1],w/num);
   let s=new T.Shape();s.moveTo(-size,0);s.lineTo(size,0);s.lineTo(0,-size*1.49);s.closePath();
   mesh(flag,new T.ExtrudeGeometry(s,{depth:.061,bevelEnabled:false}),[red,gold,mint,white,blue][i%5],0,0,-.03);
   prev=next
  }
 }
 function rug(x,z,w,d,color,border=cream,y=0){
  B(g,x,y+.038,z,w,.076,d,color);
  for(let s of S){
   B(g,x+s*(w*.5-.26),y+.089,z,.118,.024,d-.41,border);
   B(g,x,y+.092,z+s*(d*.5-.26),w-.66,.018,.12,border);
   for(let i=-3;i<=3;i++)B(g,x+i*w*.12,y+.033,z+s*(d*.5+.091),w*.055,.032,.26,border)
  }
 }
 // Boards, exposed nail heads, wear, and knots all share the same surface.
 const floor=new T.MeshLambertMaterial({map:tex(1536,1024,(c,w,d)=>{
  const rows=Math.round(D/1.95),pitch=d/rows;
  c.fillStyle='#542f28';c.fillRect(0,0,w,d);
  for(let j=0;j<rows;j++){
   let u=-rng()*280,y=j*pitch;
   while(u<w){
    let L=240+rng()*210;
    c.fillStyle=color8(tint(decor50('floor')||(m?0xde8b4e:0xb17547),.78+rng()*.32));
    c.fillRect(u+1,y+1,L-2,pitch-1.7);
    c.fillStyle='#ffdd9857';c.fillRect(u+2,y+1,L-4,1.3);
    for(let i=0;i<27;i++){
     c.fillStyle=rng()>.5?'#ffdea421':'#5d33161d';
     c.fillRect(u+rng()*(L-85),y+rng()*pitch,8+rng()*77,.4+rng()*1.23)
    }
    if(!m||rng()<.35){
     for(let i of [u+9,u+L-9])for(let v of [.22,.78]){
      c.fillStyle='#513122cc';c.beginPath();c.arc(i,y+pitch*v,m?1.4:2.45,0,pi*2);c.fill()
     }
     c.strokeStyle='#66321545';let knot=u+25+rng()*(L-65);
     for(let k=1;k<=3;k++){c.beginPath();c.ellipse(knot,y+pitch*.5,k*5,k*1.9,-.06,0,pi*2);c.stroke()}
    }
    if(!m)for(let i=0;i<3;i++){
     c.save();c.translate(u+rng()*L,y+rng()*pitch);c.rotate(rng()-.5);
     c.fillStyle=rng()<.5?'#ffdeb458':'#45241d5e';c.fillRect(0,0,rng()*37,1+rng()*2);c.restore()
    }
    u+=L
   }
  }
 })});
 B(g,A,-.386,Z,W+.144,.74,D+.149,walnut);solid(A,-.5,Z,W,1,D);
 mesh(g,new T.PlaneGeometry(W,D),floor,A,0,Z).rotation.x=-pi/2;
 B(g,A,H+.29,Z,W+.149,.58,D+.147,m?0xd58f51:0x915734);solid(A,H+.3,Z,W,.6,D);
 for(let j=0;j<(m?6:5);j++){
  let z=N+(j+.5)*D/(m?6:5);
  B(g,A,H-.38,z,W-.42,.76,.69,edge);
  if(m)B(g,A,H-.775,z,W-.8,.134,.51,brass)
 }
 // Centre offsets measured along the wall in local space. Frames, mullions,
 // liners and overhanging sills surround actual holes through each wall.
 function wall(x,z,a,L,gaps){
  let p=at(x,0,z,a),side=abs(sin(a))>.5;
  solid(x,H/2,z,side?.66:L,H,side?L:.66);
  function span(u,v,b,t){
   if(v-u<.01||t-b<.01)return;
   let xx=(u+v)/2,w=v-u;
   if(m){
    B(p,xx,(t+b)*.5,0,w,t-b,.66,panel);
    if(!b)for(let [y,ht,d,c] of [[.76,1.516,.7,trim],[.192,.36,.86,navy],[1.49,.195,.9,navy],[1.62,.074,.86,gold]])B(p,xx,y,0,w-(d===.7?.098:d===.9?.047:.014),ht,d,c)
   }else{
    B(p,xx,(b+t)/2,-.13,w,t-b,.37,walnut);
    let count=Math.ceil((t-b)/1.49);
    for(let j=0;j<count;j++){
     let v=(t-b)/count;
     B(p,xx,b+(j+.5)*v,.196,w-.017,v-(side?.047:.023),.28,tint(panel,.78+rng()*.38))
    }
    if(!b)B(p,xx,.23,.34,w-.019,.46,.28,wood)
   }
  }
  let left=-L/2;
  for(let [u,w,b=1.93,t=m?9.1:7.9,door] of gaps){
   span(left,u-w/2,0,H);span(u-w/2,u+w/2,0,b);span(u-w/2,u+w/2,t,H);left=u+w/2;
   if(door)continue;
   let q=G(p,u,b,0),v=t-b;
   for(let s of S){
    B(q,s*w/2,v/2,0,.49,v+.42,.98,edge);
    B(q,s*(w/2+.11),v/2,.53,.31,v+.333,.17,trim);
    for(let y of [.46,v-.46])fixing(q,s*(w/2+.11),y,.646,.116)
   }
   B(q,0,0,.12,w+1.13,.27,1.56,m?grain:wood);
   B(q,0,v,.05,w+.94,.45,1.21,edge);
   if(m){
    B(q,0,v+.29,.32,w+1.2,.13,.82,gold);
    B(q,0,v*.76,0,w-.46,.21,.35,teal);
    for(let s of S)B(q,s*w*.32,v*.5,0,.23,v-.22,.29,teal);
    star(q,0,v+.1,.68,.72)
   }else if(w>10)B(q,0,v*.5,0,.24,v-.32,.4,wood)
  }
  span(left,L/2,0,H);
  B(p,0,H-.49,.406,L-.103,.90,.62,edge);
  if(m) B(p,0,H-1,.421,L-.135,.12,.54,gold);
  return p
 }
 const north=wall(A,N,0,W,m?[[-24,10],[2,12],[21,18,6.96,12.36]]:[[4-A,11],[20-A,8,2.3]]);
 const west=wall(X,Z,pi/2,D,m?[[Z-19,10],[Z-2,8],[Z+11,10]]:[[Z-18,8],[Z-4,7]]);
 const east=wall(E,Z,-pi/2,D,m?[[-14-Z,8,6.96,12.36],[-1-Z,8],[17-Z,13]]:[[3-Z,8],[19-Z,10]]);
 wall(A,31,pi,W,[[A-23,4.42,0,5.9,true],[A-13.7,5],[A,13.4,0,7.65,true],[A+(m?23:18),m?12:8]]);
 yield;
 for(let x of [X+.48,E-.48])for(let z of [N+.48,30.52]){
  B(g,x,H/2,z,.97,H,.97,edge);
  for(let y of [.5,H-1])B(g,x,y,z,1.13,.71,1.13,m?gold:iron)
 }
 // The south wall is the inside face of the existing folding bridge.
 const gate=at(0,0,31,pi);
 for(let j=-4;j<=4;j++){
  B(gate,j*1.47,3.8,-.153,1.449,7.6,.62,j%2?wood:grain);
  for(let y of [1.13,6.39])fixing(gate,j*1.47,y,.358,.2)
 }
 B(gate,0,3.8,-.48,13.4,7.65,.11,walnut);
 for(let y of [1.13,6.39])B(gate,0,y,.222,13.22,.6,.22,edge);
 for(let s of S){
  B(gate,s*6.92,3.91,.27,.77,7.82,.95,edge);
  B(gate,s*3.3,3.76,.2,7.55,.46,.236,trim).rotation.z=s*.638;
  B(gate,s*6.92,7.83,.49,1.05,.57,1.19,m?gold:iron);
  for(let y of [1.89,5.48])C(gate,s*6.48,y,.59,.23,.88,iron,8);
  lamp(gate,s*7.75,4.6,1,1.31)
 }
 B(gate,0,7.67,.3,14.82,.61,.88,edge);
 disc(gate,0,3.78,.39,1.26,.23,iron,10);disc(gate,0,3.78,.546,1.076,.14,m?teal:clay,10);
 star(gate,0,3.78,.651,.84);
 const door=at(23,0,31,pi);
 Q(door,0,2.952,-.045,4.54,6.026,.58,m?red:teal,.17);
 for(let s of S){
  B(door,s*2.263,2.99,.22,.395,5.98,.96,edge);
  B(door,0,3+s*2,.292,4.02,.32,.18,wood);
  for(let u of S)fixing(door,u*1.71,3+s*2,.402)
 }
 B(door,0,5.98,.27,5.1,.46,1,edge);
 star(door,0,3.66,.29,.893);disc(door,1.37,1.97,.339,.211,.28,gold);
 lamp(door,2.99,3.99,.93,1.09);
 rug(23,28.95,4.97,2.2,m?red:0x90604a);
 const hatch=at(-15,0,N+.4);
 for(let i=-2;i<=2;i++)B(hatch,i*.705,1.89,0,.686,3.78,.22,i%2?wood:clay);
 for(let i of S){
  B(hatch,i*1.84,2.02,.03,.29,4.04,.419,walnut);
  B(hatch,0,1.84+i*1.23,.16,3.43,.31,.19,edge)
 }
 B(hatch,0,3.9,.09,4.08,.29,.48,walnut);
 disc(hatch,.74,1.74,.267,.194,.19,gold);ring(hatch,.74,1.39,.441,.367,.091,gold);
 lamp(hatch,2.41,2.64,.43,.78);
 // Painted bay lines, wheel stops, striped bollards and spare tyres.
 for(let s of S){
  B(g,s*5.62,.025,22.6,.22,.05,15.4,m?cream:cut);
  for(let i=0;i<5;i++)B(g,s*(3.9+i*.73),.019,14.58,.472,.038,.82,gold).rotation.y=.47;
  for(let z of [16.33,26.7]){
   C(g,s*6.43,.13,z,.56,.26,ink,8);
   C(g,s*6.43,.91,z,.32,1.56,gold,8);
   for(let y of [.51,1.21])C(g,s*6.43,y,z,.34,.26,ink,8);
   solid(s*6.43,.84,z,.71,1.68,.71)
  }
  B(g,s*2.91,.167,27.53,2.38,.334,.62,iron)
 }
 for(let j=0;j<(m?3:2);j++)ring(g,-8.81,.38+j*.754,24.1,1.034,.392,ink).rotation.x=pi/2;
 solid(-8.81,1,24.1,2.58,2.0,2.58);
 shade(-8.85,24,4.8,4.3);
 yield;
 // A bucket of seedlings by the door grows into a row of potted trees.
 function sprout(x,z,scale=1,y=0){
  const p=at(x,y,z);
  p.scale.setScalar(scale);
  C(p,0,.741,0,.843,1.482,m?red:iron,10,.58);
  C(p,0,1.419,0,.926,.235,m?gold:screw,10);
  C(p,0,1.551,0,.819,.081,walnut,10);
  if(!m)ring(p,0,1.371,0,.947,.042,screw).rotation.x=.49;
  for(let i=0;i<7;i++){
   let a=i*pi*2/7,d=G(p);d.rotation.y=a;
   let y=2.26+(i%3)*.363;
   R(d,[0,1.538,0],[.592,y,0],.046,0x336f4e);
   oval(d,.774,y+.178,0,.364,.829,.22,[leaf,mint,0x318151][i%3]).rotation.z=-.79
  }
  solid(x,y+.78*scale,z,1.59*scale,1.56*scale,1.59*scale);
  shade(x,z,3.22*scale,3.22*scale,y)
 }
 if(m){
  for(let [x,z,r] of [[29.37,10.528,1.26],[28.934,24.872,1.15],[16.427,9.415,.861],[-20.227,-15.968,1.398],[-13.682,28.786,1.132]])sprout(x,z,r);
  sprout(29.733,-16.229,1.227,5);
  rug(22.308,19.091,6.418,14.604,0xb82836,gold);
  for(let i of [-1,0,1]){
   let p=G(g,22.308,.108,19.091+4.236*i);
   p.rotation.y=pi/4;
   B(p,0,0,0,2.278,.042,2.278,0xed6a36);
   B(p,0,.027,0,1.967,.038,1.967,0x9f223b);
   starStamp(p,0,.071,0,.865,gold,true).scale.z=.124
  }
  // Padded bench by the window for taking off muddy boots.
  const settee=at(30.018,0,17.754,-pi/2);
  for(let s of S){
   B(settee,2.688*s,.607,0,.365,1.214,2.412,navy);
   Q(settee,3.237*s,1.621,0,.544,1.388,2.95,teal,.251)
  }
  B(settee,0,1.062,0,6.869,.35,2.765,brass);
  Q(settee,0,1.319,.177,6.378,.552,2.452,teal,.257);
  Q(settee,0,2.065,-1.142,6.437,1.975,.685,teal,.314);
  for(let s of S)Q(settee,2.094*s,2.172,-.341,1.445,1.398,.714,s===1?gold:cream,.281).rotation.z=s*.293;
  solid(30.018,1.235,17.754,2.929,2.47,6.929);shade(30.018,17.754,4.726,8.73)
 }else{
  sprout(24.44,11.555,.873);
  // The old carpet is too small. Fraying corners and crude stitches
  // foreshadow the rich new hall runner.
  let textile=at(1.49,0,5.011,-.124);
  B(textile,0,.032,0,9.83,.064,5.89,0x924637);
  for(let s of S){
   B(textile,0,.08,s*2.63,9.307,.035,.19,0xc58756);
   B(textile,s*4.543,.079,0,.181,.032,5.067,0xc58756);
   for(let i=-6;i<=6;i++)if(i%5!==s)B(textile,s*5.101,.027,i*.391,.497+rng()*.304,.046,.187,cut)
  }
  let patch=G(textile,2.9,.095,1.42);
  patch.rotation.y=.261;B(patch,0,0,0,2.041,.042,1.088,0x6d3e37);
  for(let i=-3;i<=3;i++)for(let u of S)B(patch,i*.276,.036,u*.483,.12,.038,.041,cut);
  let peg=at(14.308,0,23.589,-.166);
  for(let i of [0,1]){
   let x=i*1.306;
   C(peg,x,.375,.437,.306,.746,i?red:blue,10);
   C(peg,x,.975,.437,.472,.516,i?red:blue,8);
   B(peg,x,1.246,.437,.597,.052,.128,iron).rotation.y=i+.42
  }
  B(peg,.91,.304,-.648,3.648,.608,.637,wood);
  B(peg,1.88,.844,-.648,.648,.467,.62,grain);
  solid(14.913,.446,23.568,3.294,.892,1.474);shade(14.913,23.568,4.325,2.969)
 }
 yield;
 // The book slides out. A false row of little green books rises to
 // reveal the brass coil. The mechanism stays open on return visits.
 const bookcase=at(-6,0,N+1.52);
 solid(-6,1.73,N+1.52,7.63,3.46,1.89);shade(-6,N+1.52,10.46,3.825);
 B(bookcase,0,1.86,-.85,7.555,3.59,.213,edge);
 for(let s of S)B(bookcase,s*3.68,1.91,0,.25,3.799,1.87,trim);
 for(let y of [.16,2.19,3.77])B(bookcase,0,y,0,7.81,.215,1.98,m?grain:wood);
 B(bookcase,.47,1.23,0,.14,1.95,1.81,trim);
 function volume(p,x,y,z,w,v,c){
  B(p,x,y+v/2,z,w,v,.72,c);
  B(p,x,y+v*.81,z+.371,w*.87,.073,.041,gold)
 }
 const spines=[teal,mint,blue,clay,navy,grain];
 for(let j=0;j<13;j++)if(m||j<4||j>8)volume(bookcase,j*.515-3.16,2.31,.31,.47,.79+rng()*.57,spines[j%6]);
 for(let j=0;j<6;j++)volume(bookcase,[-3.26,-2.74,-2.22,-1.7,-.28,.22][j],.29,.358,.441,1.15+rng()*.64,spines[j]);
 const open=()=>!!has50('shelf'),book=at(-7,.29,N+2.182,0,l),drawer=at(-4,0,N+2.364,0,l);
 volume(book,0,0,0,.674,1.779,red);star(book,0,1.04,.382,.215,glow);
 B(drawer,0,1.226,0,2.77,1.86,.115,edge);
 for(let i=-2;i<=2;i++)volume(drawer,i*.543,.297,-.235,.49,1.786,i%2?teal:0x28626b);
 disc(drawer,0,1.16,.168,.368,.064,brass);star(drawer,0,1.16,.211,.246,glow);
 const spring=at(-4,.64,N+1.77,0,l);
 C(spring,0,-.297,0,.587,.144,clay,14);
 for(let j=0;j<5;j++)ring(spring,0,j*.14-.174,0,.505,.071,gold).rotation.x=pi/2+.07;
 star(spring,0,.834,0,.318,glow);
 let opened=+open();
 h.tick((dt,t)=>{
  opened=min(1,opened+dt*2.55*(open()?1:0));
  book.position.z=N+2.182+opened*.404;book.rotation.x=opened*.187;
  drawer.position.y=opened*1.967;drawer.position.z=N+2.364+opened*.586;
  spring.visible=!has50('cog')&&open();spring.rotation.y=t*1.28
 });
 spring.visible=open()&&!has50('cog');drawer.position.y=opened*1.967;drawer.position.z=N+2.364+opened*.586;
 // A patched, functional bench. In the renovated kit the tool wall becomes
 // a painted carpenter's cabinet with fitted drawers and a parts rack.
 function bench(x,z,w,d,a=0,top=1.6){
  let p=at(x,0,z,a),side=abs(sin(a))>.5;
  B(p,0,top-.164,0,w,.328,d,grain);
  for(let s of S)for(let u of S)B(p,s*(w*.5-.48),top/2-.128,u*(d*.5-.43),.401,top-.256,.399,trim);
  solid(x,top/2,z,side?d:w,top,side?w:d);shade(x,z,side?d+2:w+2,side?w+2:d+2);
  return p
 }
 const px=X+2.4,pz=m?-5:4,wide=m?10.6:8.4,work=bench(px,pz,wide,3.29,pi/2,1.545);
 B(work,0,3.626,-1.758,wide,3.86,.336,m?teal:walnut);
 for(let j=-2;j<=2;j++){
  if(!m&&j===-1)continue;
  let x=j*wide*.168;
  B(work,x,4.585,-1.519,.32,.186,.29,m?gold:screw);
  let tool=G(work,x,4.59,-1.271);
  tool.rotation.z=m?0:rng()*.5-.25;
  B(tool,0,-.736,0,.174,1.44,.154,grain);
  B(tool,0,-1.26,0,.256,.597,.218,j%2?blue:red);
  if(j%2)ring(tool,0,.05,0,.289,.115,screw);
  else B(tool,0,.02,0,1.014,.455,.389,screw)
 }
 if(m){
  B(work,0,5.633,-1.567,wide+.18,.33,1.25,grain);
  B(work,0,.73,0,wide-.36,1.34,2.78,navy);
  for(let i=-1;i<=1;i++)for(let j of [.484,1.044]){
   B(work,i*3.31,j,1.39,3.22,.494,.185,teal);
   B(work,i*3.31,j,1.56,.857,.117,.226,gold)
  }
  for(let j=0;j<7;j++){
   let u=j*1.37-4.12;
   B(work,u,6.185,-1.471,1.23,.764,.934,j%2?mint:blue);
   B(work,u,6.25,-.98,.697,.24,.086,cream)
  }
 }else{
  B(work,-2.32,.844,1.095,3.74,.28,.146,clay).rotation.z=.31;
  for(let [x,y] of [[-3.88,.35],[-.79,1.31]])fixing(work,x,y,1.181,.094)
 }
 const press=G(work,0,1.556,.24);
 B(press,0,.164,0,2.685,.328,2.18,iron);
 C(press,0,.405,.28,.715,.21,brass,10);
 for(let s of S)B(press,s*.935,1.111,-.12,.324,1.864,.59,red);
 Q(press,0,2.08,-.08,2.718,.606,1.31,red,.11);
 const ram=at(px+.52,1.56,pz,pi/2,l);
 C(ram,0,1.984,0,.193,1.98,screw,8);
 C(ram,0,1.095,0,.57,.34,iron,8);
 C(ram,0,2.985,0,.303,.316,brass,10);
 B(ram,0,2.99,0,2.208,.151,.152,iron);
 for(let i of S)oval(ram,i*1.11,2.99,0,.202,.212,.203,red);
 let hit=0;h.work51=()=>{hit=4};
 h.tick(dt=>{hit=max(0,hit-dt*3.74);ram.position.y=1.56-.39*sin(hit*pi)**2;ram.rotation.y=pi/2+hit*pi});
 let toolbox=G(work,-wide*.32,1.548,.134);
 Q(toolbox,0,.396,0,2.153,.789,1.226,ruby,.092);Q(toolbox,0,.836,0,2.18,.295,1.268,red,.1);
 B(toolbox,0,.721,.642,.34,.47,.11,gold);
 for(let s of S)B(toolbox,s*.398,1.096,0,.106,.296,.177,iron);
 B(toolbox,0,1.26,0,.932,.144,.224,ink);
 lamp(work,wide*.37,2.257,.784,1.24);
 if(m){
  let desk=bench(2,N+2.61,8.5,3.53,0,1.74);
  B(desk,.12,1.794,.1,4.576,.088,2.61,teal);
  let paper=G(desk,0,1.861,.24);paper.rotation.y=-.19;
  B(paper,0,0,0,2.57,.044,1.79,cream);
  for(let i=-1;i<=1;i++)B(paper,-.16,.034,i*.329,1.48,.019,.042,clay);
  let quill=G(desk,3.14,1.778,-.086);
  C(quill,0,.29,0,.442,.584,navy,8,.55);
  R(quill,[0,.44,0],[.61,2.68,0],.054,brass);
  oval(quill,.472,2.046,0,.327,.935,.17,white).rotation.z=-.295;
  lamp(desk,-3.243,2.33,.155,1.09);
  C(g,.43,.719,N+5.498,.22,1.355,brass,8,.54);
  C(g,.43,1.326,N+5.498,.909,.368,red,12);
  solid(.43,.751,N+5.498,1.69,1.5,1.69);
  rug(-5,-10.75,9.47,5.3,teal);
 }
 yield;
 // Cot, fitted bed and little bell. Keep the view east clear at head height.
 const bx=m?25:21,bz=m?-3:0,bw=m?7.11:5.03,bd=m?8.05:6.27,bed=at(bx,0,bz);
 solid(bx,.638,bz,bw,1.276,bd);shade(bx,bz,bw+3,bd+3);
 for(let s of S)for(let u of S)B(bed,s*(bw*.5-.25),.441,u*(bd*.5-.22),.434,.876,.467,edge);
 B(bed,0,.697,0,bw,.332,bd,m?teal:wood);
 Q(bed,0,1.021,0,bw-.19,.454,bd-.21,cream,.218);
 Q(bed,0,1.291,.901,bw+.073,.388,bd-1.781,m?red:0x48868b,.172);
 Q(bed,0,1.401,-bd*.5+1.047,bw*.618,.512,1.518,white,.249).rotation.y=m?0:.157;
 Q(bed,0,1.526,-bd*.5+2.09,bw+.162,.203,.694,m?gold:0xb5c895,.099);
 if(m){
  B(bed,0,1.476,-bd*.5,bw+.29,2.87,.336,navy);
  Q(bed,0,2.707,-bd*.5,bw*.83,1.694,.471,teal,.23);
  star(bed,0,2.74,-bd*.5+.274,.615);
  for(let s of S){
   B(bed,s*bw*.5,1.569,-bd*.5,.45,3.138,.489,brass);
   oval(bed,s*bw*.5,3.303,-bd*.5,.356,.369,.36,gold)
  }
  for(let x of [-2.65,-1.325,0,1.325,2.65])starStamp(bed,x,1.508,2.67,.394,gold,true);
  rug(24,3.321,8.9,3.88,mint,navy);
  const side=bench(19.96,-5.5,2.1,2.32);lamp(side,0,2.286,0,1.31)
 }else{
  for(let [x,z,w,v,c] of [[1.42,1.78,1.103,.776,0xffb957],[-1.7,.27,.9,.978,0xa9c8a1],[-.64,2.34,.764,.899,clay]]){
   let patch=G(bed,x,1.504,z);patch.rotation.y=.196;
   B(patch,0,0,0,w,.044,v,c);
   for(let j=-1;j<=1;j++)for(let s of S)B(patch,j*.233,.039,s*v*.424,.113,.029,.055,cream)
  }
  R(bed,[-2.2,.682,-2.741],[-2.2,4.68,-2.741],.1,wood);
  R(bed,[-2.25,4.56,-2.741],[.09,4.56,-2.741],.109,wood)
 }
 let by=m?4.2:3.52,sz=bz-bd/2+.467;
 R(g,[bx,by+.35,sz],[bx,m?5.18:4.55,sz],.042,walnut);
 let bell=at(bx,by,sz,0,l),spin=0;h.bed51=()=>{spin=4.5};
 C(bell,0,0,0,.164,.618,gold,10,.467);C(bell,0,-.317,0,.508,.134,brass,10);
 star(bell,0,-.791,0,.436,glow);
 h.tick((dt,t)=>{spin=max(0,spin-dt);bell.rotation.z=sin(t*1.61)*.06+sin(spin*8)*spin*.113;bell.rotation.y=spin*4});
 const wx=m?30.3:15,wz=m?6:-2.3,robe=at(wx,0,wz,m?-pi/2:0);
 solid(wx,2.276,wz,m?2.662:4.549,4.552,m?4.54:2.662);shade(wx,wz,m?4.25:6.25,m?6.25:4.25);
 B(robe,0,2.361,0,4.523,4.255,2.483,edge);
 B(robe,0,4.61,0,4.848,.311,2.75,grain);
 for(let s of S){
  let wing=G(robe,s*1.067,2.45,1.27);
  wing.rotation.z=m?0:s*.022;
  B(wing,0,0,0,2.045,3.789,.2,trim);
  B(wing,0,.239,.121,1.69,2.792,.104,m?0x2a9995:grain);
  disc(wing,-s*.716,-.334,.233,.155,.271,gold)
 }
 // The coat hanger is a visual prompt that still reads without text.
 let hook=G(robe,0,3.94,1.597);
 ring(hook,0,.18,0,.17,.044,gold);
 for(let s of S)R(hook,[0,0,0],[s*.916,-.511,0],.067,gold);
 B(hook,0,-.511,0,1.879,.121,.121,gold);
 yield;
 // Letter-writing table facing the two guest bunks.
 const L=m?-5:0,tx=L-17;
 for(let i=0;i<2;i++){
  let x=L-21+5*i,p=at(x,0,27.5),c=i?teal:blue;
  for(let s of S)B(p,s*1.29,.36,0,.381,.72,4.471,edge);
  B(p,0,.599,0,3.37,.313,4.911,wood);
  Q(p,0,.858,0,3.242,.371,4.784,cream,.177);
  Q(p,0,1.102,-.556,3.288,.272,3.663,m?c:0xb4885c,.127);
  Q(p,0,1.113,1.746,2.28,.334,1.061,m?white:cut,.147);
  B(p,0,1.12,2.452,3.441,1.584,.29,trim);
  if(m)for(let s of S)B(p,s*1.568,1.35,2.46,.286,2.7,.301,navy);
  solid(x,.588,27.5,3.348,1.176,4.982);shade(x,27.5,5.37,7.27)
 }
 let table=bench(tx,18.7,4.31,2.787,0,1.43);
 if(m){
  rug(tx,18.85,6.68,7.14,red);
  B(table,0,1.456,0,1.747,.052,2.834,cream);
  for(let s of S)B(table,0,1.21,s*1.42,1.737,.536,.051,cream);
  let k=bench(-29.956,17.764,9.453,2.79,pi/2,1.689);
  B(k,0,.712,0,8.96,1.398,2.631,navy);
  for(let i=-1;i<=1;i++){
   B(k,2.901*i,.792,1.376,2.773,1.167,.144,teal);
   disc(k,2.901*i,1.038,1.50,.141,.188,gold)
  }
  for(let i of S){
   C(k,1.838+i*.868,1.725,0,.721,.097,iron,14);
   C(k,1.838+i*.868,1.812,0,.534,.105,ink,14)
  }
  C(k,2.706,2.283,0,.742,.90,red,12,.61);
  C(k,2.706,2.79,0,.544,.152,cream,12,.849);C(k,2.706,2.958,0,.169,.205,walnut,10);
  for(let s of S)B(k,2.706+s*.84,2.433,0,.498,.14,.31,walnut);
  for(let i=0;i<4;i++)C(k,-1.42-i*.73,2.13,0,.316,.917,[cream,mint,clay,blue][i],9,.32)
 }
 let seat=at(tx,0,21.437);
 for(let s of S)B(seat,s*1.066,.508,0,.373,1.016,1.349,walnut);
 B(seat,0,.918,0,3.076,.293,1.423,grain);
 if(m){
  Q(seat,0,1.173,0,3.142,.335,1.49,teal,.155);
  B(seat,0,1.673,.686,3.014,1.581,.23,navy);
  Q(seat,0,2.169,.61,3.149,.81,.427,teal,.193)
 }else B(seat,0,.483,.41,2.421,.196,.213,clay).rotation.z=.232;
 solid(tx,m?1.116:.515,21.437,3.097,m?2.232:1.03,1.511);
 function letter(p,x,y,z,yaw){
  let a=at(x,y,z,yaw,p);B(a,0,0,0,1.297,.065,.882,white);
  for(let s of S)B(a,s*.286,.045,-.147,.736,.027,.04,clay).rotation.y=s*.661;
  C(a,0,.071,.053,.151,.064,red,9)
 }
 for(let i=0;i<3;i++)letter(table,-.28,1.55+i*.12,.028,i*.134-.185);
 lamp(table,1.517,1.992,.482,.994);
 for(let s of m?S:[1]){
  let p=G(table,s*1.335,1.44,-.625);
  C(p,0,.217,0,.292,.42,s===1?red:teal,11,.241);
  C(p,0,.434,0,.24,.019,walnut,11);
  ring(p,s*.316,.262,0,.123,.057,cream)
 }
 // A pair of braced archways separates the garage without fencing off
 // either end. Timber repairs become fitted balustrades on the new kit.
 for(let s of S){
  let x=s*10.853;
  for(let z of [13.176,22.267,30.294]){
   B(g,x,H*.491,z,.712,H*.982,.742,edge);
   solid(x,H*.485,z,.763,H*.97,.773);
   B(g,x,.47,z,1.023,.94,1.011,trim);
   B(g,x,6.585,z,1.116,.55,1.151,m?brass:iron);
   for(let y of [.525,6.556])fixing(g,x,y,z+.588,.134)
  }
  B(g,x,7.229,21.719,.877,.787,18.392,trim);
  for(let z of [13.37,22.435])B(g,x,5.855,z+1.078,.42,.533,3.299,wood).rotation.x=-.763;
  B(g,x,1.545,26.19,.489,.316,7.77,m?gold:wood);
  for(let i=1;i<7;i++)B(g,x,.77,22.5+i*1.03,.223,1.478,.375,trim);
  solid(x,.804,26.19,.532,1.6,7.778)
 }
 B(g,0,7.221,13.176,21.57,.901,.835,trim);
 if(m)bunting(g,0,6.817,13.026,20.82,1.21,11);
 else{
  for(let s of S)B(g,s*9.548,5.914,13.01,3.41,.51,.447,wood).rotation.z=s*.772;
  for(let u of [-1,1])fixing(g,u*9.564,5.926,13.283,.173)
 }
 for(let x of [-10.853,10.853]){
  B(g,x,4.329,13.667,.234,.203,.935,brass);
  lamp(g,x,3.37,14.062,1.086)
 }
 yield;
 if(m){
  // The drum of the old tower now forms an open, walk-up observation deck.
  // Its front face also serves as the bed's back wall.
  const mx=20.739,mz=-13.389,depth=10.778;
  B(g,mx,2.216,mz,21.478,4.432,depth,teal);
  B(g,mx,4.618,mz,21.546,.372,depth+.051,navy);
  B(g,mx,4.897,mz,21.604,.206,depth+.082,grain);
  solid(mx,2.5,mz,21.478,5,depth);
  for(let x of [17.723,22.216,27.296,30.614])B(g,x,2.214,-7.914,.536,4.427,.31,navy);
  for(let z of [-17.37,-14.6,-10.56])B(g,9.983,2.209,z,.33,4.401,.498,navy);
  B(g,25,5.226,-6.989,7.808,.299,2.371,red);
  for(let s of S)B(g,25+s*3.736,2.553,-6.242,.33,5.162,.348,brass);
  let stairs=h.stair(13,0,4,0,-1,6,12,5,16,4.02,.042);
  for(let i=0;i<16;i++){
   let v=4-(i+.5)*.75,y=(i+.61)*5/16;
   B(g,13,y-.157,v,6,.262,.741,grain);
   B(g,13,y-.024,v,4.012,.06,.719,red);
   for(let s of S)B(g,13+s*1.779,y+.019,v,.124,.039,.692,gold);
   if(i)B(g,13,y-.213,v+.372,5.875,.352,.069,wood);
   const o=solid(13,y-.292,v,6,.512,.75);if(o)o.flight10=stairs
  }
  B(g,13,1.94,-2,5.945,.712,13,navy).rotation.x=atan2(5,12);
  for(let s of S){
   let x=13+s*2.817;
   for(let [dy,ht,c] of [[-.338,.546,teal],[.08,.172,gold],[1.51,.267,navy],[1.706,.14,gold]])
    B(g,x,2.5+dy,-2,c===gold?.383:.352,ht,c===gold?13.062:13,c).rotation.x=atan2(5,12);
   for(let i=0;i<=16;i++){
    let v=4-i*.75,y=i*5/16;
    C(g,x,y+.732,v,i%4?.072:.144,1.596,i%4?brass:teal,8);
    if(i%4===0)oval(g,x,y+1.819,v,.181,.189,.181,gold);
    solid(x,y+.506,v,.353,2.412,.76)
   }
  }
  for(let [x,z,w,a,count] of [[23.755,-8.271,15.66,0,12],[10.148,-13.529,9.794,pi/2,8]]){
   let p=at(x,5,z,a);
   B(p,0,1.428,0,w,.268,.365,navy);B(p,0,1.606,0,w+.14,.103,.415,gold);
   for(let i=0;i<=count;i++)C(p,(i/count-.5)*w,.696,0,i%3?.086:.134,1.41,i%3?brass:teal,8);
   solid(x,5.795,z,a?.41:w,1.59,a?w:.41)
  }
  const f=at(22,5,-15.7);
  solid(22,7.55,-15.7,1.51,5.1,1.49);
  C(f,0,.291,0,1.14,.582,navy,10,1.29);C(f,0,.617,0,1.18,.15,gold,10);
  C(f,0,3.756,0,.143,6.43,brass,9);oval(f,0,7.03,0,.326,.332,.326,gold);
  R(f,[.43,.694,0],[.26,6.683,0],.037,cream);
  disc(f,.218,1.069,.189,.422,.59,brass);disc(f,.218,1.069,.51,.282,.092,red);
  let banner=at(22,6.14,-15.7,0,l);
  B(banner,1.909,0,0,3.712,1.95,.102,red);
  for(let s of S)B(banner,1.913,s*.92,0,3.746,.14,.165,gold);
  star(banner,1.849,0,.069,.734,cream);
  banner.position.y=has50('home')?10.65:6.783;
  h.tick((dt,t)=>{banner.position.y=min(has50('home')?10.65:6.783,banner.position.y+dt*4.7);banner.rotation.y=.146*sin(t*1.83)});
  rug(15.484,-13.517,7.72,6.35,teal,cream,5);
  // Workshop partition with slatted transom. The arch leaves a broad view
  // from the front door to the press and across to the stair.
  for(let z of [-13.798,7.294]){
   B(g,-18,1.83,z,.58,3.66,9.56,teal);
   solid(-18,1.83,z,.614,3.66,9.56);
   B(g,-18,3.719,z,.79,.26,9.75,grain);
   for(let u of S)B(g,-18,3.658,z+u*4.697,.77,7.316,.788,navy);
   for(let i=-3;i<=3;i++)B(g,-18,5.361,z+i*1.27,.245,3.034,.351,wood)
  }
  B(g,-18,7.331,-3.251,1.037,.935,30.748,navy);
  for(let x of [17.93,30.722]){
   B(g,x,3.697,8.905,.751,7.394,.728,navy);solid(x,3.697,8.905,.754,7.394,.755);
   B(g,x,.57,8.905,1.027,1.141,1.032,teal);
   B(g,x,6.171,8.905,1.262,.521,1.232,gold)
  }
  B(g,24.326,6.856,8.905,13.641,.887,.892,teal);
  bunting(g,24.326,6.423,9.399,12.628,.755,7);
  bunting(north,0,12.829,.956,33.56,1.52,15);
  rug(.004,3.316,14.914,14.353,0x9d303e,gold);
  for(let i of [1,2])ring(g,0,.106,3.316,1.633*i,.028,gold).rotation.x=pi/2;
  starStamp(g,0,.097,3.316,2.46,cream,true).scale.z=.066;
  // Pendant fitting, salvaged bulbs and new lacquer.
  C(g,0,11.552,3.316,.154,5.547,brass,9);
  C(g,0,9.013,3.316,1.016,.61,navy,10,.59);
  ring(g,0,9.299,3.316,2.66,.128,gold).rotation.x=pi/2;
  for(let j=0;j<6;j++){
   let x=sin(j*pi/3)*2.68,z=3.316+cos(j*pi/3)*2.68;
   R(g,[0,11.546,3.316],[x,9.286,z],.051,brass);
   lamp(g,x,8.251,z,1.177)
  }
 }else{
  // Salvaged ties, slipped screws and a couple of spare pieces.
  for(let [p,x,y,a,w] of [[north,-19,5.11,.42,6],[north,10.869,6.34,-.53,5.4],[west,-11.29,5.08,.636,6],[east,-4.923,3.626,-.403,4.912],[east,13.135,5.962,.28,6.693]]){
   let q=G(p,x,y,.643);q.rotation.z=a;
   B(q,0,0,0,w,.767,.298,wood);
   for(let s of S)fixing(q,s*(w*.5-.526),0,.165,.174)
  }
  for(let [x,z] of [[-11,N+.558],[10.527,N+.559],[E-.52,10.215],[X+.52,10.362]]){
   let post=at(x,0,z,x>20?-pi/2:x<-20?pi/2:0);
   B(post,0,4.827,0,.73,9.654,.662,wood);
   for(let y of [1.414,6.881,9.059])fixing(post,0,y,.354,.166)
  }
  for(let [x,z] of [[-15.933,9.346],[12.336,6.344]]){
   let q=at(x,0,z,.132);
   B(q,0,.899,0,2.852,1.771,2.427,wood);
   for(let y of [.227,1.561])B(q,0,y,0,3.018,.333,2.56,grain);
   B(q,0,.932,1.243,2.793,.297,.201,cut).rotation.z=.421;
   for(let s of S)fixing(q,s*1.012,.932+s*.451,1.361,.102);
   solid(x,.884,z,2.85,1.768,2.487);shade(x,z,4.92,4.23)
  }
  lamp(g,12.894,2.456,6.067,1.177);
  for(let j=0;j<3;j++)B(g,-20.488,.15+.284*j,10.025,6.102,.279,.813,j%2?grain:cut).rotation.y=.131*j;
  solid(-20.488,.411,10.025,6.102,.822,.927);
  R(g,[.186,9.873,4.691],[.186,6.616,4.691],.056,walnut);
  lamp(g,.186,5.679,4.691,1.522);
  bunting(g,17.616,7.731,10.273,15.6,1.617,8);
  B(g,17.537,7.696,10.296,16.701,.267,.273,wood);
  R(g,[10.027,7.741,10.29],[10.027,9.954,10.29],.108,iron)
 }
 yield;
}

// Five forms of the same home. The original "court" bit identifies the
// Stronghold in v9.0 saves. Keep that meaning even after the fourth build.
const forms52=['','The Little Keep','The Watchtower','The Stronghold','The Royal Court','The Grand Citadel'];
const stops52=[null,[22.5,.14,25,-.47,-.115],[1,.14,10,.26,.11],[10,.14,5,-1.07,.14],[10,.14,5,-1.07,.14],[10,.14,5,-1.07,.14]];
function lawn53(n){
 const [x,z,a,k]=[null,[-12,55,.154,.142],[-12,61,.16,.188],[-12,69,.15,.21],[-66,93,.31,.238],[-57,110,.403,.232]][n];
 home26.jump(x,.11,z,a);pitch=k;lookTime=15;cameraStep(0,true)
}
function plans53(h){
 const n=stage50(),ids=[[],['key','wake','bridge','shelf','cog','tower'],['home','friend','blue','court'],['star','royal'],['pump','water','sunkey','citadel'],['throne','chime','style']][n];
 const goal=ids.find(id=>!has50(id));
 const cards=ids.map(id=>{
  const t=h.tasks.find(t=>t.id===id),done=has50(id);
  return [t.title,t.hint,done?'star':'house17',done?null:()=>{pin26(h,id);h.toast('Follow the gold marker',t.title)},done?'✓':'›']
 });
 sheets50(n===5?'Grand Citadel  ·  Tier 5 / 5':'Tier '+n+' / 5   →   '+forms52[n+1],['','Unfold a bigger kit with a proper bed and a flag deck.','Build a great hall, a guest kitchen and a telescope loft.','Open the garden, gallery, clock loft and roof terrace.','Add a throne hall and a sky bridge above the fountain.','The castle is fully built. Give the lost toys a beacon.'][n]+(goal?' Tap a clue to track it.':''),cards)
}
function showLevels52(h){
 const x=player.x-6000,z=player.z-6000,y=player.y;
 for(const r of h.parts){
   if(r.i===-90||r.i===-69)r.holder.visible=true;
   else if(r.i===-67)r.holder.visible=y>6||x> -20&&x<41;
   else if(r.i===-71)r.holder.visible=x< -41.72;
   else if(r.i===-70)r.holder.visible=x<20||y>9&&x<42;
   else if(r.i<=-80)r.holder.visible=x>4||y>9&&x> -40;
   else if(r.i<=-70)r.holder.visible=x< -8||y>9&&x<41;
   else if(r.i===-68)r.holder.visible=y>12.8&&x< -11.2&&z>11.5;
   else r.holder.visible=x<110
 }
}
function tag52(h,view){
 let title=tag26(h,view).replace('Outside',h.yard50?'Finch Lane':'Yard').replace('Floors','Map');
 title=title.replace('<button data-act="visitStreet"', '<button data-act="visitPlans53" style="background:#ffcc43">Plans · '+stage50()+'/5</button><button data-act="visitStreet"');
 if(view&&stage50()>=4)title=title.replace('<button data-act="visitPlans53"', '<button data-act="visitExplore54">Walks</button><button data-act="visitPlans53"');
 if(view)title='<style>@media(max-height:515px) and (min-width:533px){#page .map49 .tags26{gap:5px}#page .map49 .tags26 b{font-size:16px;gap:5px}#page .map49 .tags26 b svg,#page .map49 .tags26 button svg{display:none}#page .map49 .tags26 button{font-size:15px;padding:6px;min-height:32px}#page .map49>svg{max-height:calc(100dvh - 189px)!important;margin:6px 0 3px!important}#page .map49 footer{font-size:13px;margin:2px 0}}@media(max-width:720px) and (orientation:landscape){#page .map49 .tags26 b{flex:1;white-space:nowrap;font-size:0}#page .map49 .tags26 b em{font-size:13px}}@media(max-height:520px) and (orientation:landscape){#page .map49 .tags26:has(button[data-act=visitOff]) b{display:none}}</style>'+title;
 return title
}
function workshop52(h){
 const crown=stage50()===4;
 const ok=has50(crown?'sunkey':'star');
 const title=crown?'The Grand Citadel':'The Royal Court';
 let body=ok?crown?'The sun key fits the lock under the press. Behind it is the plan for one last hall. A golden crown will mark the highest tower.':'Three flashes light up a drawing on the marble. Two guest rooms face a fountain, with a sunroom on the opposite side of the house. Shall we start building?':crown?'Two rooms, one fountain. Turn the red wheel in the west room, then help the frog in the courtyard. Check the sun cabinet in the east room for a key.':'A drawing is hidden in the pilot’s almanac. Take the little hoist in the kitchen to the guest loft. Follow the book and look at the evening star after dusk.';
 const opts={face:'key'};
 if(ok){
  opts.action=crown?'Build the citadel':'Build the court';
  opts.go=()=>{if(crown)take16('sunkey52');won50(crown?'citadel':'royal');renovate50(h,crown?'Go east through the gatehouse and sunroom.':'Walk through the west arcade in the kitchen.')}
 }
 talk16(title,body,opts)
}
function upperStory52(h){
 if(h.keep50&&stage50()>=4){
  h.action(-122,1.58,-19.1,'Turn the red wheel',()=>{
   won50('pump');talk16('The rainmaker','A copper pipe rattles under the floor. A trickle reaches the garden, then stops. From the fountain comes a tiny croak.')
  },3.25,()=>!has50('pump'));
  h.action(-91,1.34,-7.7,'The brass frog',()=>{
   if(!has50('pump'))return talk16('A very dry frog','The frog is biting a cork. A copper pipe leads into the room west of the fountain. A red wheel is drawn on the pipe.');
   won50('water');talk16('A mouthful of rain','Out pops the cork. A float rises in the other room and the sun slides sideways. Follow the light to the sun cabinet.')
  },3.15,()=>!has50('water'));
  h.action(-61,1.64,-17.75,'Take the sun key',()=>{
   won50('sunkey','sunkey52');talk16('The last tooth','The missing tooth from the workshop lock. Bring it back through the kitchen to the press.',{item:'sunkey52'})
  },3.2,()=>!!has50('water')&&!has50('sunkey'))
 }
 if(h.keep50&&stage50()>=5){
  h.action(100,2.95,-21.65,'The little throne',()=>{
   won50('throne');talk16('A chair for a meeting','The gilt seat has a message stitched into it. “If you have a place to sleep, make room for one more.” A red cord leads up the east stair to a bell.')
  },3.37);
  h.action(126,9.15,-19.54,'Ring the evening bell',()=>{
   if(!has50('throne'))return talk16('A long red cord','The other end is knotted under the throne. Have a look at the seat first.');
   if(has50('chime')){sfx('eveningBell57','star');return talk16('The evening round','Each night the bell tells the smallest toys that somebody is awake and there is room inside.')}
   won50('chime');talk16('A light for the lost','The bell sounds across the orchard. '+(has50('kip')?'Kip slips a new address into his mailbag. ':'')+(has50('glim')?'Glim lights the way down the stair. ':'')+'Far below, a toy who had been walking in circles finally knows which way to go.')
  },3.45)
 }
}
function upperTasks52(){
 return [
 ['royal','The Royal Court','Find the evening star from the guest tower. Return to the workshop press to build a courtyard.',-37,1,-4.52],
 ['pump','The rainmaker','Take the west arcade from the kitchen into the walled court. Look for a red wheel in the west wing.',-122,1.58,-19.1],
 ['water','A mouthful of rain','Help the brass frog at the south edge of the fountain after turning the wheel.',-91,1.34,-7.7],
 ['sunkey','Behind the glass','Once the water flows, check the sun cabinet on the north wall of the east room.',-61,1.64,-17.75],
 ['citadel','The Grand Citadel','Follow the arcade east to the kitchen. Take the sun key to the workshop press.',-37,1,-4.52],
 ['throne','One more place','Walk east through the gatehouse and sunroom. Read the embroidery on the throne.',100,2.95,-21.65],
 ['chime','The evening bell','From the throne, follow the red cord. Take the east stair up to the bell.',126,9.15,-19.54]
 ]
}

// Beyond the Fence. 50 and 51 share one household, but never share a live
// scene. Keep legacy addresses, possessions and profile boundaries intact.
const has50=k=>stats['fort50_'+k]||0;
const keep51=has50;
function stage50(){return has50('citadel')?5:has50('royal')?4:has50('court')?3:has50('tower')?2:1}
const stageName50=()=>forms52[stage50()];
const palettes50={wall:[0,0x8bcfc4,0xf59578,0x8c97d9],floor:[0,0x985844,0xd4a253,0x536f93]};
const decor50=k=>palettes50[k][has50(k)]||0;
const friends50=[['glim','Glim','The lamplighter'],['kip','Kip','Keeper of the post'],['skim','Skim','The paper pilot']];
const ready50=k=>k==='glim'?has50('mend'):k==='kip'?flag49('kip')||has16('pennant49'):has16('crest49')||flag49('east')&&flag49('west');
items16({
 sunkey52:['Sun key','A hollow gold key from the sun cabinet. One tooth fits the lock below the workshop press.','key'],
 key50:['Butterfly key','A winding key bent into two loops. The brass has rubbed off where tiny hands held it. Try it by the chalk at No. 29.','key'],
 lamp50:['Glim’s wick','A firefly’s wick wound round a blue pin. The little workshop has a vice just this size.','thread'],
 cog50:['Clockwork heart','A tiny mainspring from the old tower. On the back is a sketch of a workbench.','star'],
 lens50:['Blue marble','It makes the small print on the tower drawings perfectly clear. Take it to the workshop.','star']
});
function put50(k,v=1){stats['fort50_'+k]=v;dirty=true;return v}
function castleCue57(k){
 switch(k){
  case 'key':return sfx('butterflyKey57','star');
  case 'wake':return sfx('wakeGlim57','star');
  case 'blue':return sfx('blueMarble57','star');
  case 'bridge':case 'tower':case 'court':case 'royal':case 'citadel':
    return sfx('workshopPress57','star');
  case 'shelf':return sfx('redBook57','click8');
  case 'bolt':return sfx('vault57','click8');
  case 'cog':return sfx('windSpring57','star');
  case 'home':return sfx('raiseFlag57','star');
  case 'glim':case 'kip':case 'skim':return sfx('inviteFriend57','star');
  case 'friend':return; // The first invitation also completes this objective.
  case 'star':return sfx('telescope57','star');
  case 'pump':return sfx('fountainWheel57','star');
  case 'water':return sfx('brassFrog57','star');
  case 'sunkey':return sfx('sunKey57','star');
  case 'throne':return sfx('throne57','star');
  case 'chime':return sfx('eveningBell57','win');
  case 'style':return; // The new finish sounds on reveal, including future edits.
  default:return sfx('star')
 }
}
function won50(k,item){
 if(has50(k))return;
 put50(k);if(item)give16(item);
 if(home26?.pin===k)pin26(home26,null);
 spark(player,18,0xffc22a,5);point(250,false);castleCue57(k);save()
}
function travel50(dest,src,fn=null){if(mayhem56)return;
 if(waiting18||job18||frozen18()||hide18.grab||race13)return;
 if(dest==='garden'&&!gardenOpen13())return talk16('The kitchen garden','The garden door at No. 27 is locked from the inside. Try the side gate to Finch Lane for now.');
 if(ride&&!(src==='lane'&&dest==='yard'||src==='yard'&&dest==='lane'))return toast('A tight fit','Hop off first.');
 if((src==='garden'&&dest==='yard')||(src==='yard'&&dest==='garden'))sfx('fenceBoard57','click8');
 if(active)cancelTrial();mailRun=null;hideCue47();fresh26();
 if(dest==='garden'){
   // The main garden is cached by the base game. Cover the initial construction
   // and the first draw if the player found the street route first.
   const el=$('mailRide18');el.classList.remove('route48');el.hidden=false;
   $('postDest18').textContent='No. 27  •  Backyard';$('parcel18').innerHTML='<img alt="" src="'+portraits[id65(crewIndex,crewSkin)]+'">';
   delivery19(9);waiting18=true;
   requestAnimationFrame(()=>requestAnimationFrame(()=>{
     goYard11();waiting18=true;yWarp11(264,.14,65.355,-pi/2);pitch=-.08;lookTime=4;
     yardFrame11(0);cameraStep(.01,true);uiStep();cullRooms11();renderer.render(scene,camera);delivery19(100);
     requestAnimationFrame(()=>{waiting18=false;lastFrame=performance.now();el.hidden=true;save();if(fn)fn(null)})
   }));return
 }
 if(dest==='lane'){
   afterLoad18=()=>{warp(6451,.16,5805,pi);pitch=-.1;lookTime=3;humanGrace18(6);if(fn)fn(null)};
   startLoad18(false,true);return
 }
 let yard=dest==='yard',n=yard?50:51;
 const foot=src==='roof'?(yard?[-15,34.78,-55,.96]:[24,20.51,-8.35,pi/2]):yard?(src==='garden'?[-144,.16,98,.849]:src==='lane'?[135,.17,156,-.65]:[23,.14,6,pi]):null;
 afterLoad18=()=>{
  if(!has50('seen')&&yard){put50('seen');toast('Beyond the Fence','No. 29  •  The play castle',5,3)}
  if(!yard&&!has50('arrived')){put50('arrived');toast(stageName50(),'Someone left a place set for you.',5,3.5)}
  if(src==='roof'){pitch=yard?.10:-.095;lookTime=9;cameraStep(0,true)}
  if(fn)fn(home26);
 };
 if(underMode!==6){
   setDepth8(6);court18=false;stats.walked17=1;stats.onCourt18=false;
   for(const o of [ash8,lamp8,toolLight8,...lampPools])if(o)o.visible=false;
   hearts8=4;pending8=false;protect8=0;$('pouch16').hidden=false;updateGear()
 }
 startLoad18(false,true,{...residence26(n),foot49:foot})
}
function renovate50(h,note){
 const p=h.pos(),a=yaw,b=pitch;
 save();travel50('keep','keep',next=>{
  if(h.builtTier53!==stage50()){
   const [x,y,z,dir,k]=stops52[stage50()];next.jump(x,y,z,dir);pitch=k
  }else{next.jump(p.x,max(.09,p.y),p.z,a);pitch=b}
  lookTime=6;cameraStep(0,true);
  if(h.builtTier53!==stage50())sfx('castleUpgrade57','win');
  else sfx('castleFinish57','win');
  spark(player,36,0xffc44a,7);
  toast((h.builtTier53===stage50()?'':'Tier '+stage50()+'/5  •  ')+stageName50(),note,6,4.5)
 })
}
function* build50(h){
 h.get=h.done=h.have=has50;
 h.set=(k,v=1)=>put50(k==='_pin'?('taskPin'):k,v);h.pin=has50('taskPin')||null;
 const add=h.action;
 // Keep prompts on the same storey and the usable side of a wall.
 h.action=(x,y,z,label,fn,r=3.15,show=()=>true)=>{
   let pos=L17(x,y,z);
   const spot=add(x,y,z,label,fn,r,()=>{
     if(!show()||abs(player.y+.8-y)>3.45)return false;
     if(player.distanceToSquared(pos)>r*r)return true;
     const a=player.clone();a.y+=1.04;let ray=pos.clone().sub(a),l=ray.length();if(l<.01)return true;
     ray.normalize();
     for(const o of uNearby(player.x,player.z)){
       if(o.y2<.45||o.y1>player.y+3.5||o.y2-o.y1<3||inside(o,pos.x,pos.z,.1))continue;
       let hit=new T.Ray(a,ray).intersectBox(o.box,V());if(hit&&hit.distanceTo(a)<l-.18)return false
     }
     return true
   });pos=spot.p;return spot
 };
 h.builtTier53=stage50();
 if(h.yard50){
  const skyDome=mesh(h.live,new T.SphereGeometry(938,32,20),skyMat25());
  skyDome.frustumCulled=false;skyDome.renderOrder=25;
  h.tick((dt,t,p)=>{skyDome.position.copy(p);skyDome.material.uniforms.dusk.value=+night});
  yield* garden51(h);yield;
  h.room(-52,'The keep');yield* facade51(h);h.spawn=[-144,.16,98,.849];
  if(stage50()>=4){yield;yield* estate54(h,stage50());outsideActions54(h)}
  h.room(-50,'The lost light');gardenStory50(h);motorYard55(h)
 }else{
  const n=h.builtTier53=stage50();
  h.spawn=[23,.13,26.5,-.38];
  if(n<=2)yield* starter53(h,n);
  else{
   yield* interior51(h);yield;
   h.room(-53,'The house');yield* atelier51(h);
   h.room(-54,'Guest tower');yield* castleAnnex50(h);
   if(n>=4){
    yield;h.room(-69,'Garden gallery');galleries53(h,n);
    yield;h.room(-67,'Clock loft');yield* loft54(h,n);insideActions54(h);
    if(n>=5){yield;yield* grandCitadel52(wing53(h,100,0))}
    upperStory52(h)
   }
  }
  yield;if(n>=3)yield* grounds54(h,n);else yield* orchard53(h,n);yield;
  h.room(-50,'Household');keepStory50(h);makeResidents50(h)
 }
 yield;h.room(-51,'The drawbridge');garage50(h);tasks50(h);
 if(!h.tasks.some(t=>t.id===h.pin&&!has50(t.id)))h.pin=null
}
function room50(h,p){
 const x=p.x-6000,z=p.z-6000,y=p.y;
 if(h.yard50&&stage50()>=4){
  if(onRoof54(x,y,z))return x< -27?'Orchard balcony':y>=39.73?'Sky deck':'Roof terrace';
 }
 if(h.keep50&&stage50()>=4&&x< -40){
  if(x> -51.5)return 'West arcade';
  return x< -112&&z>=-26&&z<7?'Rainmaker’s room':x> -70&&z>=-19&&z<14?'Sun room':'Royal Court'
 }
 if(h.yard50)return x< -124&&z>72?'The broken slat':z< -76?'Orchard End':x>110&&z>86?'The side gate':z<19&&abs(x)<12?'Drawbridge':'Castle yard';
 if(stage50()<3){
  if(y>4&&stage50()===2)return 'Flag deck';
  if(z>=12)return x< -12?'Bunk corner':x<12?'Carriage garage':'Entry';
  return x< -13?'Tool bench':x>11?'Sleeping nook':z<1?'Book corner':stageName50()
 }
 if(x>60.95)return y>=7.65?x>100?'Bell gallery':'Model kingdom':z< -14&&abs(x-100)<11?'The throne':'Sunburst hall';
 if(x>40)return 'Garden sunroom';
 if(stage50()>=4&&y>11.74&&z>=-14&&z<=11)return y>=20.2&&x>19?'Clock loft':x>29&&y>12.2?'Clock stair':x< -20?'Carousel gallery':'Hall balcony';
 if(y>=12.9&&z>11&&x< -12)return 'Guest tower';
 if(y>=11.85&&z< -14)return x>18?'Lantern stair':'The lookout';
 if(z< -14)return x< -7?'Treasure vault':x>18?'Lantern stair':'Star library';
 if(z>11)return x>12?'The gatehouse':x< -12?'The guest kitchen':'Carriage garage';
 return x>20?'My bedroom':x< -20?'The workshop':'The great hall'
}
function light50(h){
 if(h.yard50&&camera.far!==1050){camera.far=1050;camera.updateProjectionMatrix()}
 const out=h.yard50,dim=night;
 if(h.keep50)showLevels52(h);
 scene.fog.color.setHex(out?dim?0x435074:0xffefcd:dim?0x47446b:0xf9dcaa);
 scene.fog.density=out?dim?.00374:.00218:.00492;
 renderer.setClearColor(out?dim?0x1b2549:0x83d3ff:0x2b2442);
 sky.color.setHex(out?dim?0x98adfb:0xfffcf4:dim?0xbcb9fe:0xfff6eb);
 sky.groundColor.setHex(out?0xa4a588:0xe59b88);sky.intensity=out&&dim?1.25:1.65;
 sun.color.setHex(out?dim?0xa2b0ff:0xffe9b8:0xffdc9f);sun.intensity=out?dim?1.23:2.29:dim?1.71:2.05;
 fill.color.setHex(out?0xb4c6ff:0x97c7ff);fill.intensity=.78;
 if(out)frameLight46(1);
 for(let r of rides)r.obj.visible=(out||mayhem56)&&(r===ride||ownsRide13(r.i)&&r.obj.position.x>5000&&r.obj.position.distanceToSquared(player)<20000)
}
// Glim is a stamped tin lightning bug. The rear oil globe, spring ears and
// inspection lamp move independently of the folded wings and little boots.
function glim50(){
 const model=new T.Group(),body=group(model,0,.78,0),steel=0x23304b,gold=0xffb526,coat=0x167785,edge=0xf96c35,
  glow=flat(0xffef82),ivory=0xfff2c0,at=(p,x,y,z,w,h,d,c)=>{let o=mesh(p,unit27(14,9),c,x,y,z);o.scale.set(w,h,d);return o};
 const shell=new T.Group();
 at(shell,0,-.08,0,.43,.47,.36,coat);
 at(shell,0,-.12,-.335,.36,.36,.41,glow);
 cyl(shell,0,-.176,0,.44,.104,gold,18);
 at(shell,0,.47,0,.628,.533,.535,coat);
 at(shell,0,.46,.241,.565,.44,.374,gold);
 at(shell,0,.454,.284,.527,.403,.37,steel);
 cyl(shell,0,.243,0,.57,.12,edge,18);
 cyl(shell,0,.781,0,.65,.079,0x114a5f,22);
 cyl(shell,0,.9,0,.36,.288,coat,20,.54);
 cyl(shell,0,1.073,0,.27,.112,gold,16);
 at(shell,0,1.17,0,.184,.196,.184,glow);
 starStamp(shell,0,-.007,.368,.128,ivory);
 const wings=[],eyes=[],feet=[];
 for(let s of [-1,1]){
   at(shell,s*.43,-.02,.092,.131,.246,.14,steel).rotation.z=s*.31;
   at(shell,s*.52,-.171,.092,.124,.145,.138,gold);
   rod12(shell,[s*.32,.86,-.11],[s*.59,1.27,-.093],.026,steel);
   at(shell,s*.59,1.28,-.093,.081,.081,.081,gold);
   at(shell,s*.357,.389,.565,.057,.022,.015,edge);
   let wing=group(body,s*.28,.21,-.285),b=new T.Group();
   at(b,s*.353,.054,-.075,.475,.21,.106,0xc4f8ed).rotation.z=s*.36;
   at(b,s*.39,.09,.015,.32,.057,.035,ivory).rotation.z=s*.36;
   wing.add(batch(b));wings.push(wing);
   eyes.push(at(body,s*.193,.482,.634,.067,.12,.042,glow));
   feet.push(at(model,s*.207,.121,.048,.165,.113,.224,steel))
 }
 body.add(batch(shell));
 return {root:model,pose(t,walk,asleep,near){
   const w=walk&&!asleep?1:0;
   body.position.y=.78+.045*sin(t*3)+w*(.32+.087*cos(t*8))-.12*asleep;
   body.rotation.set(.2*w+.21*asleep-.11*near,.106*sin(t*2.1),.047*sin(t*3));
   glow.color.setHex(asleep?0x967763:0xfff370);
   for(let i=0;i<2;i++){
     wings[i].rotation.z=(i?1:-1)*(asleep?-1:.4+(.16+.55*w)*sin(t*(w?31:6)));
     eyes[i].scale.y=asleep||t%4.77<.13?.018:.117;
     feet[i].position.y=.124+w*(.24+.108*sin(11*t+i*pi))
   }
 }}
}
function gardenStory50(h){
 const key=group(h.live,47,.36,-111),blue=group(h.live,7,.62,-69.9),body=glim50(),lamp=group(h.live,-34.7,.07,28.7);
 lamp.add(body.root);lamp.rotation.y=-.71;
 for(let i of [-1,1])ring(key,.28*i,.72,0,.278,.069,0xffbb2c);
 cyl(key,0,.28,0,.102,.94,0xe68f21,9);cube(key,.14,-.025,0,.29,.141,.108,0xf9ba2f);
 key.rotation.z=-.72;
 ball(blue,0,0,0,.512,0x2789c8);ball(blue,-.17,.2,.364,.12,flat(0xc7fbff));
 for(let a=0;a<3;a++)ring(blue,0,0,0,.51,.029,a?0x42d8ff:0xffda59).rotation.set(.61*a,a*2,0);
 for(const [x,z] of [[47,-111],[7,-69.9],[-34.7,28.7]])h.shade(x,.01,z,2.25,1.46,.68);
 h.tick((dt,t,p)=>{
   key.visible=!has50('key');blue.visible=!has50('blue');lamp.visible=!has50('glim');
   if(blue.visible)blue.rotation.y=t*.46;
   if(lamp.visible){body.pose(t,0,+!has50('wake'),0);if(hypot(p.x+34.7,p.z-28.7)<5)lamp.rotation.y=atan2(p.x+34.7,p.z-28.7)}
 });
 h.action(47,.7,-111,'Butterfly key',()=>{
   won50('key','key50');talk16('Two brass loops','The stem is scratched with a little picture of a firefly. A trail of oily dots leads back to a half-open box of chalk.',{item:'key50'})
 },3.27,()=>!has50('key'));
 h.action(-34.7,.94,28.7,'A faint tick',()=>{
   if(!has50('key'))return talk16('A little spark','A wind-up firefly. Its keyhole is empty. A mark on the case looks like a little red wagon. Check between the wheels of the cart behind the castle.');
   if(!has50('wake')){take16('key50');won50('wake','lamp50');return talk16('Glim','Oh! I was halfway through a blink when the key fell out. I used to keep the light on in that castle. Could you straighten this wick in the workshop? It’s against the left wall inside.',{item:'lamp50'})}
   talk16('Glim',has50('mend')?'One light in the window means there’s a place for me. Leave a place card at the table and I’ll follow it.':'The first time I turned my light off by myself, I thought I’d broken it. Then I turned it back on.')
 },3.04,()=>!has50('glim'));
 h.action(7,1,-69.9,'Something blue',()=>{
   won50('blue','lens50');talk16('A very small sea','A glass marble, with the lines of an open book inside it. It fits the eyepiece of the tower drawing.',{item:'lens50'})
 },3.21,()=>!has50('blue'));
}
// The workshop has one fitted press. Repair jobs can be found in either order.
function workshop50(h){
 const fix=!has50('bridge'),tower=!has50('tower'),court=!has50('court');
 let title,story,label,job;
 if(fix){
   title='The missing link';story='Someone used the last brass pin to fix a tiny lamp. Find its owner beside the chalk box in the yard. A straight pin will fit the drawbridge chain.';
   if(has50('wake')){
    story='The wick is bent around a brass pin. Two turns of the press will straighten the wick and free the pin for the drawbridge.';
    label='Work the press';job=()=>{
      take16('lamp50');put50('mend');won50('bridge');h.work51();
      toast('Drawbridge repaired','The carriage bay is ready. Save Glim a seat by the bunks.',6,5)
    }
   }
 }else if(tower){
   title='The Watchtower';story='A little spring held the rest of the kit shut. Pull the red book with the star on its spine along the back wall.';
   if(has50('cog')){
     story='The spring still holds a little tension. Wind it into the press to open the second kit. There’s room for a bigger bedroom, a proper workbench and a lookout.';
     label='Build the Watchtower';job=()=>{take16('cog50');won50('tower');renovate50(h,'A bigger home. Climb the stair on the right.')}
   }
 }else if(court){
   title='The Stronghold';
   story=!has50('home')?'Climb the wooden steps on the right. Raise a flag where you want your friends to find you.':
     !has50('glim')&&!has50('kip')?'Set a place for somebody at the table beside the bunks. A shared house needs more beds.':
     !has50('blue')?'There’s a blue circle on the plans, too small to read. Find the marble in the ivy behind the castle.':'The marble magnifies a hidden drawing. Enough pieces for a great hall, a workshop and a kitchen. A telescope goes up above the guest beds.';
   if(has50('home')&&(has50('glim')||has50('kip'))&&has50('blue')){
     label='Build the Stronghold';job=()=>{take16('lens50');won50('court');renovate50(h,'Look for the star book above the kitchen.')}
   }
 }else{
   h.work51();if(stage50()<5)return workshop52(h);
   title='The maker’s mark';story='Five little houses have been stamped beside the maker’s mark. Choose how you want to remember this place.';label='Arrange keepsakes';job=()=>paint50(h)
 }
 talk16(title,story,{face:'key',action:label,go:job})
}
function sheets50(title,note,entries){
 const style='<style>.seat50{color:#fff1d6;text-align:left}.seat50 h2{font:clamp(24px,5vw,31px)/1.06 Lilita;margin:2px 32px 5px 0}.seat50 p{font:800 14px/1.32 Nun,sans-serif;margin:5px 8px 13px 0;color:#c6ebff}.seat50 em{font:800 11px Nun;letter-spacing:1.7px;color:#ffca08}.seat50 .rows{display:grid;gap:9px}.seat50 .rows button{color:#101d3b;background:#fff1d6;text-align:left;border-radius:16px;display:flex;align-items:center;justify-content:flex-start;padding:9px;gap:11px;border:2px solid #101d3b;box-shadow:0 3px #101d3b;min-height:59px}.seat50 .rows button:disabled{background:#294570;color:#e5eeff;opacity:1}.seat50 .rows button:focus-visible{outline:3px solid #14e4ff}.seat50 .rows svg{width:43px;height:43px;flex:none}.seat50 .rows strong{display:block;font:19px/1.1 Lilita}.seat50 .rows small{font:800 13px/1.25 Nun;display:block;margin-top:3px}.seat50 .rows b{margin-left:auto;min-width:29px;text-align:center;padding:5px;font:17px/19px Lilita;border-radius:50%;background:#ffca08;color:#101d3b}.seat50 .rows button:disabled b{background:#7caddf}@media(max-height:485px){.seat50 h2{font-size:22px}.seat50 p{font-size:12px;margin-bottom:7px}.seat50 .rows button{min-height:47px;padding:6px}.seat50 .rows svg{width:33px;height:33px}.seat50 .rows strong{font-size:16px}.seat50 .rows small{font-size:12px}.seat50 .rows{gap:6px}}.seat50 .rows button[data-seat="4"]:enabled{background:#ffca08}.seat50 .rows button[data-seat="4"]:enabled b{background:#fff1d6}@media(min-width:566px) and (max-height:550px){.seat50 .arrange50{grid-template-columns:1fr 1fr}.seat50 .arrange50 button{gap:6px;padding:6px;min-height:51px}.seat50 .arrange50 svg{width:27px;height:27px}.seat50 .arrange50 button:last-of-type:nth-child(odd){grid-column:1/-1}.seat50 .arrange50 b{min-width:26px;line-height:16px;padding:5px}.seat50 .arrange50 small{font-size:11.8px;line-height:1.14}}</style>';
 openStoryPanel13(style+'<section class="seat50"><em>'+stageName50().toUpperCase()+'</em><h2>'+title+'</h2><p>'+note+'</p><div class="rows'+(entries.length>=5?' arrange50':'')+'">'+entries.map(([name,desc,pic,go,b],i)=>'<button data-seat="'+i+'" '+(!go?'disabled':'')+'>'+draw16(pic)+'<span><strong>'+safe16(name)+'</strong><small>'+safe16(desc)+'</small></span><b>'+(b||(!go?'?':'›'))+'</b></button>').join('')+'</div></section>');
 for(const b of $('content13').querySelectorAll('[data-seat]'))b.onclick=()=>{if(!b.isConnected)return;closeStoryPanel13();entries[+b.dataset.seat][3]();save()}
}
function invite50(h){
 const entries=friends50.map(([k,name,role],i)=>{
  const home=has50(k),can=ready50(k)&&(i<2||stage50()>=3);
  const info=home?['Tends the light after dusk','Sorts the post beside his bunk','Charts the night sky upstairs'][i]:
    can?['Offer a warm lantern by the kettle','Keep the mouse-ear bunk for Kip','Leave a window open for Skim'][i]:
    ['Mend the firefly’s lamp at the workbench.','Deliver the lost letter in the Underpost.',stage50()<3?'Build the Stronghold.':'Join the two torn sketches in the Underpost.'][i];
  return [name+'  ·  '+role,info,['star','note','plane'][i],home?null:can?()=>{
    won50(k);if(!has50('friend'))won50('friend');
    talk16(name,['I’ll take the last round. You can tell which room is mine because there’ll be a light on, even after everyone’s gone to bed.','That bed has my ears! I’ll do the morning post, if you don’t mind a little rustling before breakfast. Pin says she’ll write every day.','I used to sleep in the fold of a map. Tonight I can spread both wings. Look for me by the telescope.'][i],{face:['star','note','plane'][i]})
  }:null,home?'✓':can?'+':'?']
 });
 sheets50('A place at the table','Invite a toy to live here. Everyone keeps a place of their own.',entries)
}
function paint50(h,preview=null){
 if(!preview)preview={wall:has50('wall'),floor:has50('floor'),spot:has50('spot'),placements:[0,1,2,3].map(i=>has50('placements')?.[i]||0)};
 const what=['House finish','Red cedar','Sunlit maple','Midnight blue'],paper=['Original','Sea glass','Rose clay','Periwinkle'];
 const locs=stage50()<3?['Near the workshop','Beside the stair wall','Beside the bedroom','By the entrance']:['West of the rug','East of the rug','Beside the bedroom arch','In the gatehouse'];
 const art=['No keepsake','Wind-up light','Paper glider','Model of the keep'];
 let {wall,floor,spot,placements}=preview,d=placements[spot];
 const earned=[0,...(has50('wake')?[1]:[]),...(ready50('skim')?[2]:[]),...(has50('home')?[3]:[])];
 const cycle=(k,v)=>{
   if(k==='ornament'){
    if(v)for(let i=0;i<4;i++)if(placements[i]===v)placements[i]=0;
    placements[spot]=v
   }else preview[k]=v;
   paint50(h,preview)
 };
 const changed=wall!==has50('wall')||floor!==has50('floor')||placements.some((v,i)=>v!==(has50('placements')?.[i]||0));
 sheets50('Make it yours','Choose a spot, then tap Keepsake to place or move a find.',[
  ['Wall paint',has50('key')?paper[wall]:'Find the brass key under the wagon.', 'star',has50('key')?()=>cycle('wall',(wall+1)%4):null,has50('key')?'↻':'?'],
  ['Floor tint',has50('blue')?what[floor]:'Find the blue marble behind the keep.', 'key',has50('blue')?()=>cycle('floor',(floor+1)%4):null,has50('blue')?'↻':'?'],
  ['Keepsake',earned.length>1?art[d]:'Wake Glim, recover both sketches or fly a flag.', 'bag',earned.length>1?()=>cycle('ornament',earned[(earned.indexOf(d)+1)%earned.length]):null,earned.length>1?'↻':'?'],
  ['Display spot',locs[spot], 'house17',()=>cycle('spot',(spot+1)%4),'↻'],
  ['Apply',placements.filter(Boolean).length+' of 4 spots filled', 'star',changed?()=>{for(const [k,v] of Object.entries(preview))put50(k,v);won50('style');renovate50(h,'Freshly finished')}:null,'✓']
 ])
}
function ornament50(h){
 for(let [i,d] of (Array.isArray(has50('placements'))?has50('placements'):[]).slice(0,4).entries()){if(!d)continue;
 const [x,z]=(stage50()<3?[[-12,6],[9,8],[20,11],[14,26]]:[[-13,4],[13,4],[23,2],[29,24]])[i]||[-13,4];
 const p=group(h.g,x,0,z),ink=0x213558,gold=0xffc243;
 cyl(p,0,.46,0,.61,.92,ink,12,.77);cyl(p,0,.98,0,.92,.17,gold,16);
 h.shade(x,.01,z,2.86,2.31,.62);h.box(x,.76,z,1.43,1.52,1.43);
 if(d===1){
   cyl(p,0,1.56,0,.42,.96,flat(0xffe398),8);cyl(p,0,2.07,0,.29,.36,0xc74e42,8,.65);
   for(let s of [-1,1])ring(p,s*.29,2.51,0,.297,.061,gold)
 }else if(d===2){
   for(let i of [-1,1])cube(p,.42*i,1.49,0,.911,.066,1.46,0xfff1ce).rotation.z=i*.36;
   starStamp(p,0,1.36,.743,.212,gold)
 }else{
   cube(p,0,1.39,0,1.2,.74,.74,0xffdc99);
   for(let i of [-1,1]){cyl(p,.59*i,1.57,0,.28,.96,0xdd9854,9);cyl(p,.59*i,2.36,0,.012,.65,i===1?ink:0xdd424d,9,.38)}
   starStamp(p,0,1.47,.42,.238,gold)
 }
 }
}
function keepStory50(h){
 const n=h.builtTier53,plan=layout53(n);
 h.action(23,1.31,30.2,'Into the yard',()=>travel50('yard','keep'),3.69);
 h.action(...plan.press,'Work the press',()=>workshop50(h),3.95,()=>player.x<6000+plan.press[0]+4.3);
 h.action(...plan.seat,'Set a place',()=>invite50(h),4.32);
 h.action(...plan.style,'Decorate',()=>paint50(h),3.27);
 h.action(...plan.bed,'Turn in',()=>{
  h.bed51();const sleep=night;
  talk16('Under the stars',n<3?(sleep?'The lamp has burned low. Rest here until dawn.':'Pull the blanket up and wait for the fireflies.') : sleep?'A copper star spins above the pillow. The star on the ceiling leaves a tiny trail of light.':'There’s a little bell above the canopy. Give it a turn to watch the room grow dark.',{action:sleep?'Sleep until morning':'Wait for dusk',go:()=>{setHour46(sleep?8:20);h.bed51();save()}})
 },n===2?5.5:n===1?4.4:3.68);
 h.action(...plan.shelf,'A red spine',()=>{
  won50('shelf');toast('A rush of cold air','A secret compartment opens.',5,2.8)
 },2.9,()=>!has50('shelf')&&(n<3||player.x>5993)&&player.y<4);
 h.action(...plan.bolt,'The brass ring',()=>{
  if(!has50('bolt')){
   won50('bolt');
   return talk16('The keeper’s seal','A second latch clicks home. Under the brass is an orchard stamp and a message. “One key at the gate. One star to guide you home.”')
  }
  talk16('The keeper’s seal','The old ivy hatch is bolted from within. Only the front gate opens onto the lawn.')
 },3.28,()=>player.y<4);
 if(n>=3){const spring=group(h.live,-23,.64,-18.15);
 cyl(spring,0,-.5,0,.82,.23,0x663448,14);h.shade(-23,.02,-18.15,2.36,1.92);
 for(let j=0;j<5;j++)ring(spring,0,j*.12-.33,0,.61,.069,0xffb525).rotation.x=pi/2+.07;
 starStamp(spring,0,.48,0,.335,0xff7437);h.tick((dt,t)=>{spring.visible=!has50('cog');spring.rotation.y=t*1.24})}
 h.action(...plan.cog,'Wind the spring',()=>{won50('cog','cog50');talk16('The last coil','Five coils, all bent in the same place. This spring opens the next kit. Try it in the press on the left.',{item:'cog50'})},2.91,()=>!has50('cog')&&!!has50('shelf'));
 if(n>=2){
   if(n>=3)for(let i of [0,1])h.action(12,1+12*i,-23,i?'Down to the library':'Up to the lookout',()=>{sfx('lookoutHoist57','click8');h.jump(12,12*(1-i)+.48,-20.38,!i&&stage50()>=4?pi:-pi/2)},2.68,()=>i?player.y>11:player.y<3);
   h.action(...plan.home,has50('home')?'Look over the rooftops':'Raise the pennant',()=>{
    if(has50('home'))return talk16('Across the fence',ready50('kip')?'The window at No. 27 is dark. Kip’s three little mail marks catch the sun, one at a time.':'Way past the garden, you can see the roof of No. 27. The flag is easy to find from down there.');
    won50('home');
    talk16('A place of our own',ready50('kip')?'The three stitches on Kip’s pennant catch in the hook. The little flag goes up. From the other side of the fence comes an answering whistle.':'The old house flag is just big enough to catch the breeze. There’s room for another patch if the missing post ever arrives.',{face:'star'})
   },3.92,()=>player.y>=(n===2?4.6:11))
 }
 if(stage50()>2){
  for(let i of [0,1])h.action(-14.65,1+i*13.411,20.75,i?'Down to tea':'Up to the guest tower',()=>{sfx('guestHoist57','click8');h.jump(-18.32,i?.12:13.54,20.75,-pi/2)},3.45,()=>player.x<5987.5&&(i?player.y>12:player.y<3));
  h.stars50=has50('stars');
  h.action(-24,14.55,29.4,'Read the star book',()=>talk16('The pilot’s almanac','“Turn the brass planets three times. When the evening star comes up, look back towards No. 27.” A paper feather marks the page.'),3.15);
  h.action(-29,14.5,24.8,'Turn the planets',()=>{h.stars50=min(3,h.stars50+1);put50('stars',h.stars50);sfx('turnPlanets57','click8');toast('The evening star',h.stars50===3?'Aligned. Try the telescope after dusk.':h.stars50+' / 3 turns',4,2.3)},3.5);
  h.action(-36.55,15,26.43,'Through the lens',()=>{
    if(!night||h.stars50<3)return talk16('Out of focus','You can just make out a folded corner in the book by the window.');
    won50('star');talk16('A light at No. 27','Three quick flashes in the upstairs window. A long pause. Three more. Then you recognise the rhythm of a toy trying out its very first signal.',{face:'star'})
  },3.9)
 }
 ornament50(h)
}
// Calculate routes against the same furniture bounds used by the player.
// At each stop, a resident has a particular task and a rest pose.
function walk50(a,b,y){
 const step=.5,hit=(x,z)=>uNearby(6000+x,6000+z).some(o=>o.y2>y+.24&&o.y1<y+1.76&&inside(o,x+6000,z+6000,.58));
 const id=(x,z)=>x*200+z,seen=new Map(),q=[[a.x,a.z,null]];seen.set(id(a.x,a.z),true);
 for(let i=0;i<q.length&&i<5900;i++){
   let u=q[i],x=u[0],z=u[1];
   if(hypot(x-b.x,z-b.z)<.4){
      let line=[];for(;u&&u[2];u=u[2])line.push([u[0],u[1]]);return line.reverse()
   }
   for(let [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]]){
     let X=x+dx*step,Z=z+dz*step,j=id(X,Z);
     if(X< -39||X> -13||Z<12||Z>30||seen.has(j)||hit(X,Z))continue;
     if(dx&&dz&&(hit(X,z)||hit(x,Z)))continue;
     seen.set(j,true);q.push([X,Z,u])
   }
 }
 return []
}
function makeResidents50(h){
 h.cast50={};
 for(let [i,[k,name]] of friends50.entries()){
   const high=stage50()>2&&i!==1,y=high?13.411:0;
   const npc=[glim50,()=>citizen49('kip',0),()=>citizen49('fold',1)][i](),base=group(h.live);
   const L=h.builtTier53===2?-5:0,small=h.builtTier53<3;
   const paths=small?(i===1?[[L-21,24,0],[L-22,20,-1.57],[L-19,22.5,3],[L-21,18,1.8]]:[[L-16,24,0],[L-14,21,.18],[L-14,16,pi],[L-17,14,pi]]):i===1?[[-32,21,0],[-36,27.5,-pi*.5],[-29.5,27.5,pi],[-26,23,1.82],[-27,18,pi]]:
    i===2?[[-22,18.5,pi],[-19,18.5,0],[-24,27,0],[-25,19,pi]]:
    high?[[-32,18.5,pi],[-35,18.5,0],[-35,23.5,-.73],[-31,21,.4]]:
    [[-29,20,pi],[-18.5,22,.18],[-18,16,pi],[-25.5,17,pi]];
   base.add(npc.root);const shadow=yShade11(base,0,0,0,2.11,1.42,.62);
   let asleep=false,at=0,goal=0,delay=2+i*2,line=[],watch=0;
   const p=base.position;p.set(paths[0][0],y+.018,paths[0][1]);base.visible=false;h.cast50[k]=base;
   const action=h.action(p.x,y+1,p.z,name,()=>{
    const lines=[
     ['It’s the littlest light in the whole house. But see how far it goes when you put it in the highest window?','I leave one lamp on until the last cup is washed. The night shift gets lonely.'],
     ['I save the thick envelopes for last. Pin puts a button in each one so I know it came from her.','I thought “care of” meant you had to look after whoever was written on the envelope. I still like that better.'],
     ['I fly with one crease folded in. It keeps me turning in a circle above the place I want to remember.','Three turns on the planets, then the telescope after dusk. Tell me if you see anybody waving back.']
    ];
    watch=4;talk16(name,asleep?'A tiny snore. Best let '+name+' sleep.':lines[i][+(night||at>1)],{face:['moth','note','plane'][i]})
   },2.58,()=>base.visible&&abs(player.y-y)<2.13);
   let parcel;
   if(k==='kip'){
     parcel=group(base,0,.953,.66);cube(parcel,0,0,0,.72,.447,.057,0xffedb7);
     for(let j of [-1,1])cube(parcel,j*.167,.071,.042,.41,.023,.015,0xa8583f).rotation.z=j*.55;
     ball(parcel,0,-.031,.052,.064,0xc8374c)
   }
   h.tick((dt,t,here)=>{
     if(!has50(k)||small&&i===2){base.visible=false;return}
     const hr=hour46(),sleep=k==='kip'?hr>=21||hr<6:k==='skim'?hr>=23||hr<7:hr>=7&&hr<10;
     const d=hypot(here.x-p.x,here.z-p.z),near=d<3.1&&abs(here.y-y)<1.8;
     if(!base.visible||asleep!==sleep){
       asleep=sleep;base.visible=true;line=[];at=goal=0;
       npc.root.rotation.x=asleep?-1.48:0;
       p.set(paths[0][0],y+.018,paths[0][1]);
       if(asleep){
        if(small)p.set(L-(i===1?21:16),1.54,27.5);else p.set(i===1?-32:i===0?-32:-22,y+1.54,i===1?23.1:15.57);base.rotation.y=i===1?pi:0
       }
       shadow.visible=!asleep
     }
     watch=max(0,watch-dt);let move=false;
     if(!asleep){
       let angle=paths[at][2];
       if(near&&watch>0)angle=atan2(here.x-p.x,here.z-p.z);
       else if(line.length){
         const [x,z]=line[0],dx=x-p.x,dz=z-p.z,len=hypot(dx,dz),v=(i===1?1.95:2.44)*dt;
         if(len<=v){p.x=x;p.z=z;line.shift();if(!line.length){at=goal;delay=3.5+1.3*((goal+i)%3)}}
         else{move=true;angle=atan2(dx,dz);p.x+=dx/len*v;p.z+=dz/len*v}
       }else if((delay-=dt)<0){
          goal=(goal+1)%paths.length;
          const [x,z]=paths[goal];line=walk50(p,{x,z},y);delay=2
       }else if(near)angle=atan2(here.x-p.x,here.z-p.z);
       base.rotation.y+=atan2(sin(angle-base.rotation.y),cos(angle-base.rotation.y))*min(1,dt*9)
     }
     if(parcel)parcel.visible=!asleep&&(at===1||at===2);
     action.p.set(p.x+6000,p.y+.88,p.z+6000);
     if(d<40)npc.pose(t+i*1.9,+move,+asleep,+(!asleep&&near&&!move))
   })
 }
}
function tasks50(h){
 // Both locations refer to one task list so collecting something before its
 // conversation, going home or loading an older profile never loses a lead.
 const yard=h.yard50;
 let main=[
 ['key','Under the red wagon','Check between the wheels of the handcart at the far side of the keep.',47,1,-111,1],
 ['wake','A single blink','Bring the butterfly key to the little firefly by the box of chalk.',-34.7,1,28.7,1],
 ['bridge','The missing link','Use the press on the left side of the fort to fix Glim’s lamp.',-37,1,-4.52],
 ['friend','A place at the table','Invite a toy at the table beside the bunks. Glim needs a mended lamp. Kip needs his letter.',-22.8,1,25.7],
 ['shelf','A red book','Pull the red book with a star on its spine at the back of the fort.',-5.7,1,-22.5],
 ['cog','One last coil','Check the compartment to the right of the red book.',-23,1,-18.15],
 ['tower','The Watchtower','Take the spring to the workshop press. Fix the drawbridge first.',-37,1,-4.52],
 ['home','A place of our own','In the Watchtower, climb the steps on the right and raise the flag.',-25,13,-22.5],
 ['blue','The blue marble','Check the ivy on the back wall of the castle for a glint of blue.',7,1,-69.9,1],
 ['court','The Stronghold','Bring the marble to the press after raising a flag and inviting a friend.',-37,1,-4.52],
 ['star','The evening star','Read the star book in the guest tower, turn the planets and check the telescope at night. Wait for dusk at the canopy bed.',-24,14.45,29],
 ...upperTasks52(),
 ['bolt','The keeper’s seal','Look for a brass ring on the back wall, west of the books.',-38,1,-22.5],
 ['gate','The green gate','Open the green gate in the far southeast corner of the yard to reach Finch Lane.',135,1,161.4,1],
 ['style','Room of your own','Open the wardrobe near your bed. Use your finds to decorate, then apply your choices.',24.45,1,-10.7],
 ['glim','A night light','Repair Glim’s lamp, then set a place by the bunks.',-22.8,1,25.7],
 ['kip','The morning post','Deliver Kip’s letter in the Underpost, then offer him the mouse-ear bunk at the table.',-22.8,1,25.7],
 ['skim','Room for wings','Join both halves of the map in the Underpost, then invite Skim once the guest tower is ready.',-22.8,1,25.7]
 ];
 for(let [id,title,txt,x,y,z,out] of main){

   const same=!!out===yard;
   const pts=layout53(),point=pts[({friend:'seat',kip:'seat',glim:'seat',skim:'seat',tower:'press',court:'press',bridge:'press',royal:'press',citadel:'press'})[id]||id];
   if(point)[x,y,z]=point;
   if(id==='bolt'&&stage50()>=3)txt='Find the brass ring on the far wall of the vault, behind the bookshelf.';
   h.task(id,title,txt,x,y,z);
   const row=h.tasks[h.tasks.length-1];
   row.out=!!out;row.here=same;
   if(!same)row.exit=yard?L17(23,1,1):L17(23,1,30)
 }
}
function guide50(h){
 const t=h.tasks.find(r=>r.id===h.pin&&!has50(r.id))||h.tasks.find(r=>!has50(r.id));
 if(!t)return {title:stageName50(),text:'Everyone is home.',p:null};
 let p=t.exit||t.p;
 p=marker54(h,t,p);
 // The HUD supplies an optional bearing. Unpinned discoveries keep their clues.
 return {title:t.title,text:t.hint,p:h.pin?p:null}
}
function action50(h,a){
 if(a==='visitExplore54'){resume();explore54(h);return true}
 if(a==='visitStreet'&&h.keep50){resume();travel50('yard','keep',()=>lawn53(stage50()));return true}
 if(a==='visitPlans53'){resume();plans53(h);return true}
 if(a==='visitStreet'&&h.yard50&&!has50('gate')){resume();pin26(h,'gate');h.toast('The green gate','Follow the path past the house.');return true}
 return false
}
function journal50(h){
 return '<article class="atlas26">'+tag52(h,false)+
 '<div class="book26">'+h.tasks.map((t,i)=>[t,i]).sort(([a],[b])=>+!!has50(a.id)-!!has50(b.id)).map(([t,i])=>{
 const done=has50(t.id),on=h.pin===t.id;
 return '<button data-act="visitQuest'+i+'" '+(done?'disabled class="solved26"':on?'class="aim26"':'')+'>'+stamp26(done?4:on?2:3)+'<div><strong>'+t.title+'</strong><em>'+(t.out?'Orchard End':stageName50())+(done?'  •  Solved':on?'  •  Tracking':'')+'</em>'+(done?'':'<span>'+t.hint+'</span>')+'</div></button>'
 }).join('')+'</div></article>'
}
function atlas50(h){
 const y=h.yard50,q=h.pos(),sx=y?1.55:6.68,sz=y?.85:4.47,px=x=>300+x*sx,pz=z=>164+z*sz;
 const box=(x,z,w,d,c,label,ink='#fff2d9',size=16)=>{
  const a=px(x),b=pz(z),W=w*sx-4,H=d*sz-4;
  return '<rect x="'+(a-W/2)+'" y="'+(b-H/2)+'" width="'+W+'" height="'+H+'" rx="9" fill="'+c+'" stroke="#0d1830" stroke-width="3"/>'+word(a,b,label,ink,size)
 };
 function word(a,b,label,ink='#fff2d9',size=16){return '<text x="'+a+'" y="'+(b+5)+'" font-family="Lilita,sans-serif" font-size="'+size+'" fill="'+ink+'" text-anchor="middle">'+label+'</text>'}
 const track=guide50(h),mark=track.p,gold='#ffc842',sea='#176879',blue='#284681',red='#a2394b',ivory='#ffe8b4',ink='#182645';
 let body;
 if(stage50()>=4){const sub=atlas54(h,q,track,word);if(sub)return sub}
 if(y){
  const path=(x,z,X,Z)=>'M'+px(x)+' '+pz(z)+'L'+px(X)+' '+pz(Z);
  body='<rect x="59" y="24" width="482" height="280" rx="20" fill="#376d5f" stroke="#ce9060" stroke-width="5"/><path d="'+path(-153,98,0,20)+path(0,20,135,82)+path(135,82,135,160)+'" stroke="#cfbc85" stroke-width="10" stroke-linecap="round" fill="none"/>'+
   box(44,142,144,47,red,'Glasshouse')+(stage50()>=4?
    box(-91,-39,78,61,'#167979','West court',ivory,15)+box(0,-34,89,75,blue,'Keep',ivory,17)+box(-3,-81,73,26,'#87445f','Roof',gold,14)+(stage50()===5?box(100,-33,80,61,red,'Throne hall',ivory,15):''):
    box(0,-32,[0,53,68,88][stage50()],75,blue,stage50()===1?'Fort':stageName50().replace('The ',''),ivory,14))+
   box(47,-111,83,39,red,'Wagon')+box(-51,32,62,36,sea,'Chalk')+
   box(-135,99,75,38,ivory,'No. 27',ink)+box(145,150,59,44,ivory,'Finch',ink)+
   word(px(21),pz(16),'Door',ivory,14)+word(px(-104),pz(-120),'Orchard End',ivory,19);
 }else return atlas53(h,q,track,word);
 body+=(mark?'<circle cx="'+px(mark.x-6000)+'" cy="'+pz(mark.z-6000)+'" r="8" fill="#ffca08" stroke="#101d3b" stroke-width="3"/>':'')+
 '<path transform="translate('+px(q.x)+' '+pz(q.z)+') rotate('+(yaw*180/pi)+')" d="M0 -12L10 9L0 5L-10 9Z" fill="#13eeff" stroke="#091734" stroke-width="3"/>';
 return '<article class="atlas26 map49">'+tag52(h,true)+'<svg style="display:block;width:100%;height:auto;max-height:min(55vh,380px);border-radius:16px;background:#112445;margin:8px auto" viewBox="0 0 600 328">'+body+'</svg><footer>'+safe16(room50(h,player))+'  •  '+(h.pin?'Gold marks your route':'Choose a lead in Missions')+'</footer></article>'
}

// The Royal Court was a toy garden. The rainmaker brought water here with a
// bicycle pump, while the glazier cut a secret into the sun above her bed.
function* royalCourt52(h){
 h.room(-70,'Royal Court');
 const F=.14,B=cube,C=cyl,G=group,Q=roundBox,J=rod12,S=[-1,1],R=seed8(9235),
  oak=0x914432,bark=0x59233a,copper=0xcd6b3f,honey=0xffd268,gold=0xe7a238,
  dark=0x152748,sky=0x6cd0db,milk=0xfff4d9,cream=0xffdea4,sand=0xe6a671,brick=0xa74939,
  navy=0x1b4064,sea=0x187988,mint=0x6ce4b7,pine=0x105054,green=0x359d63,leaf=0x93c746,
  wine=0x84233b,red=0xd73644,rose=0xfe7274,lit=flat(0xffdd81),glint=flat(0xffffd6),
  g=G(h.g,0,F,0),live=G(h.live,0,F,0),box=(x,y,z,w,d,e)=>h.box(x,F+y,z,w,d,e),
  at=(p,x,y,z,a)=>{const m=G(p,x,y,z);m.rotation.y=a;return m},
  egg=(p,x,y,z,w,d,e,c)=>{const m=mesh(p,unit27(10,6),c,x,y,z);m.scale.set(w,d,e);return m},
  coin=(p,x,y,z,r,d,c,n=16)=>{const m=C(p,x,y,z,r,d,c,n);m.rotation.x=pi/2;return m},
  shade=(x,z,w,d)=>yShade11(g,x,.052,z,w,d,.59),
  ringY=(p,x,y,z,r,d,c)=>{const m=ring(p,x,y,z,r,d,c);m.rotation.x=pi/2;return m};
 function lamp(p,x,y,z){
   C(p,x,y,z,.296,.76,lit,8);
   for(let s of S){C(p,x,y+s*.388,z,.343,.102,gold,8);C(p,x,y+s*.498,z,.23,.142,navy,8)}
   for(let s of S)B(p,x+s*.234,y,z+.167,.053,.751,.086,dark)
 }
 // The same garden is visible through both workshops, across the courtyard and over the rail.
 const tiles=new T.MeshLambertMaterial({map:tex(1248,960,(c,w,d)=>{
   c.fillStyle='#88473e';c.fillRect(0,0,w,d);
   c.translate(w*.5,d*.5);
   for(let j=-15;j<15;j++)for(let i=-20;i<20;i++){
    const x=i*32,y=j*32,u=2*i+1,v=2*j+1;
    let room=(u<-21&&v>-20&&v<13)||(u>21&&v>-13&&v<20),border=abs(u)===5||abs(u)>5&&abs(v)===5;
    c.fillStyle=room?(u<0?(i+j)%2?'#b67349':'#bd7952':(i+j)%2?'#b66342':'#b05c3c'):
     border?(i+j)%2?'#163959':'#1e546f':abs(u)<5||abs(v)<5?(i+j)%2?'#f8cf8a':'#ffdda3':
     ['#d47d5a','#dd8861','#d58361','#df8d69'][Math.floor(R()*4)];
    c.fillRect(x+.7,y+.7,30.7,30.7);
    c.fillStyle='#fffbc344';c.fillRect(x+1,y+1,30,1.7);
    if(!room&&border){
      c.save();c.translate(x+16,y+16);c.rotate(.7854);c.fillStyle='#f9b853';c.fillRect(-9,-9,18,18);c.fillStyle='#4eb8ac';c.fillRect(-6,-6,12,12);c.restore()
    }
   }
   c.translate(0,-96);
   for(let [r,p] of [[132,'#75372d'],[129,'#ffc257'],[123,'#163959'],[114,'#339393'],[96,'#ffcd6b'],[93,'#7d3933']]){
     c.fillStyle=p;c.beginPath();c.arc(0,0,r,0,tau);c.fill()
   }
   for(let i=0;i<36;i++){c.rotate(tau/36);c.fillStyle=i%3?'#ffe8a6':'#185373';c.beginPath();c.moveTo(-6,101);c.lineTo(0,116);c.lineTo(6,101);c.fill()}
   for(let i=0;i<9000;i++){c.fillStyle=i%2?'#f8efbe2e':'#4a051826';c.fillRect(R()*w-w/2,R()*d-d/2+96,1+R()*2,1.65)}
 })});
 mesh(g,new T.PlaneGeometry(78,60),tiles,0,.018,0).rotation.x=-pi/2;box(0,-.367,0,78,.734,60);
 B(g,0,-.086,0,77.982,.171,59.983,brick);
 const gardenRoof=gardenParts54(h,g,box);
 yield;
 // Pennants sewn from alternating strips of painted cloth.
 function swag(x0,x1,z,y){
   let N=15;
   for(let i=0;i<N;i++){
     const x=x0+(x1-x0)*i/N,b=x+(x1-x0)/N,Y=y-1.61*sin(pi*i/N),D=y-1.61*sin(pi*(i+1)/N);
     J(g,[x,Y,z],[b,D,z],.039,bark);
     let p=G(g,(x+b)*.5,(Y+D)*.5,z);p.rotation.z=Math.atan2(D-Y,b-x);
     B(p,0,-.646,0,.988,1.294,.091,[red,sea,honey,navy][i%4]);
     B(p,0,-.784,0,.705,.705,.116,[rose,mint,cream,sky][i%4]).rotation.z=.7854;
     B(p,0,-.784,0,.315,.315,.148,gold).rotation.z=.7854
   }
 }
 for(let x of [-15,-5,5,15]){
   B(g,x,3.548,-24.74,.63,7.095,.628,oak);
   box(x,3.624,-24.74,.901,7.248,.91);
   for(let y of [.45,5.813,6.781])B(g,x,y,-24.74,1,.339,.998,gold);
   for(let s of S)B(g,x+s*.908,6.009,-24.74,2.492,.237,.286,oak).rotation.z=.777*s;
   lamp(g,x,4.682,-24.27)
 }
 B(g,0,7.114,-24.744,34,.522,.944,bark);B(g,0,7.438,-24.744,34.458,.177,1.118,honey);
 for(let i=-8;i<=8;i++)B(g,2*i,7.707,-24.744,.3,.394,4.321,oak);
 swag(-15,15,-24.273,7.24);box(0,7.429,-24.744,34.5,1.017,1.043);
 yield;
 // Orchard planters. Tiny oranges on a topiary, tulips below, slatted
 // benches on the quiet sides of the path.
 function pot(x,z,tall){
   const p=G(g,x,0,z),H=tall?4.24:2.4;
   C(p,0,.653,0,1.261,1.306,brick,12,.887);
   C(p,0,1.247,0,1.382,.306,copper,12);C(p,0,.833,0,1.27,.163,honey,12);
   C(p,0,1.401,0,1.179,.079,bark,12);
   box(x,.727,z,2.207,1.455,2.207);shade(x,z,4.381,3.47);
   if(tall){
     C(p,0,2.87,0,.193,3.021,oak,9,.301);box(x,2.687,z,.469,2.184,.47);
     egg(p,0,H+.074,0,1.922,1.587,1.84,pine);egg(p,-.675,H+.661,.24,1.397,1.436,1.442,green);
     egg(p,.694,H+.881,-.25,1.365,1.571,1.534,green);egg(p,.17,H+1.92,0,1.09,1.013,1.101,leaf);
     box(x,4.968,z,3.091,3.181,3.083);
     for(let i=0;i<8;i++){
       let a=i*pi/4,t=at(p,0,H+.6+.573*sin(3*a),0,a);egg(t,0,0,1.604,.289,.316,.278,i%3?0xff9e20:honey)
     }
   }
   for(let j=0;j<6;j++){
     let q=at(p,0,1.42,0,j*tau/6),l=tall?.568:1+.245*sin(j*4);
     egg(q,0,.351,.847,.202,.669,.124,leaf).rotation.x=.625;
     J(q,[0,0,.492],[0,l,.868],.057,green);
     egg(q,0,l,.868,.293,.339,.263,[rose,honey,red][j%3]);
     egg(q,.019,l+.244,.868,.157,.169,.125,cream)
   }
 }
 for(let s of S){
   for(let z of [9,20,-15,-22])pot(s*(z===-22?10:14),z,z===9||z===-15);
   pot(s*32,-25*s,false);
   let p=at(g,s*15.372,0,14.576,-s*pi/2);
   box(s*15.372,.622,14.576,1.82,1.244,6.228);
   for(let j=0;j<4;j++)B(p,0,1.127,.581-j*.384,6.154,.205,.347,j%2?oak:copper);
   for(let k of S){
     B(p,k*2.614,.517,0,.342,1.015,1.671,navy);B(p,k*2.614,1.082,-.684,.249,2.146,.234,navy)
   }
   for(let j=0;j<2;j++)B(p,0,1.631+j*.461,-.732,6.143,.403,.223,copper);
   shade(s*15.372,14.576,4.62,8.79)
 }
 yield;
 // A fountain made from nested saucers. The front frog has a real cork
 // that falls away when the water is restored, revealing the brass nozzle.
 const fp=G(g,0,0,-6),pool=new T.Group(),cork=G(live,0,1.45,-1.519);
 for(let [y,r,d,c] of [[.16,4.581,.297,navy],[.393,4.411,.21,copper],[.648,4.271,.342,sea],[.789,3.99,.112,pine]])C(fp,0,y,0,r,d,c,40);
 ringY(fp,0,.856,0,4.227,.172,honey);
 for(let i=-4;i<=4;i++){
   let d=Math.sqrt(4.46**2-i*i)*2;box(i,.458,-6,.996,.916,d)
 }
 for(let i=0;i<24;i++){
   const v=at(fp,0,.641,0,i*tau/24);B(v,0,0,4.242,.299,.296,.085,i%2?milk:sky).rotation.z=.7854
 }
 for(let [y,r,k,d,c] of [[1.123,1.74,1.945,.591,cream],[1.553,1.227,1.621,.349,copper],[2.551,.718,1.089,1.77,gold],[3.344,2.15,.631,.792,sea],[3.822,2.23,2.23,.208,honey],[4.551,.436,.7,1.257,cream],[5.276,1.263,.51,.584,sea],[5.633,1.311,1.311,.169,honey]])C(fp,0,y,0,r,d,c,24,k);
 box(0,2.313,-6,3.168,2.872,3.168);box(0,4.871,-6,1.821,1.734,1.821);
 // Crown finial, with a polished red glass bead at the centre.
 C(fp,0,5.94,0,.612,.429,gold,12,.442);egg(fp,0,6.235,0,.349,.467,.349,red);
 for(let k=0;k<6;k++){
   let p=at(fp,0,6.084,0,k*tau/6);
   B(p,0,.062,.526,.41,.44,.137,honey).rotation.z=.785;
   egg(p,0,.359,.532,.094,.11,.094,lit)
 }
 for(let j=0;j<4;j++){
   let p=at(fp,0,1.375,0,j*pi/2),e=j?green:gold;
   egg(p,0,0,3.68,.921,.688,.76,e);egg(p,0,.37,3.921,.838,.739,.529,e);
   for(let s of S){
     egg(p,s*.489,.91,4.078,.389,.4,.32,e);
     egg(p,s*.493,.948,4.263,.257,.259,.198,milk);egg(p,s*.44,.974,4.422,.111,.153,.081,dark);
     egg(p,s*.765,-.293,3.863,.437,.25,.32,e);
     egg(p,s*.451,-.305,4.232,.24,.121,.197,honey)
   }
   coin(p,0,.136,4.391,.317,.187,copper);coin(p,0,.136,4.489,.207,.105,navy)
 }
 cork.position.y=1.513;
 coin(cork,0,0,.133,.202,.391,oak);coin(cork,0,0,.316,.227,.128,copper);ring(cork,0,0,.433,.165,.046,honey);
 for(let [y,r] of [[.915,4.163],[3.929,2.112],[5.728,1.25]])C(pool,0,y,0,r,.075,0x40bed5,36);
 for(let j=0;j<8;j++){
   let p=at(pool,0,0,0,j*tau/8+.384);
   let curve=new T.QuadraticBezierCurve3(V(0,5.752,1.21),V(0,6.239,2.137),V(0,3.949,1.985));
   mesh(p,new T.TubeGeometry(curve,9,.079,5,false),sky);
   let curve2=new T.QuadraticBezierCurve3(V(0,3.972,2.114),V(0,4.462,3.278),V(0,.956,3.556));
   mesh(p,new T.TubeGeometry(curve2,11,.116,5,false),sky);
   egg(p,0,1.015,3.55,.318,.186,.321,milk)
 }
 const flow=batch(pool);live.add(flow);flow.position.z=-6;
 const drops=new T.Group();
 for(let j=0;j<13;j++){
   const a=j*2.4,r=2.61+.1*(j%4);egg(drops,r*sin(a),0,r*cos(a),.133,.154,.14,glint)
 }
 const spray=batch(drops);live.add(spray);spray.position.z=-6;
 yield;
 // The two wings open at opposite ends, making a walk from the orchard
 // through the pump house into the arcade, then back via the glazier's.
 function wall(x,z,L,side,door,c){
   const along=side?-pi/2:0,u=at(g,x,0,z,along);
   const holes=side?[-8.734-z,8.734-z].map(X=>[X,3.91,2.69,6.75]):[];
   const D=side?5.06:3.12,top=side?7.02:6.12;
   if(door!==null)holes.push([door,D*2,0,top]);
   perforate53(u,L,8.46,.468,c,holes,false);
   function bit(a,b,bottom=0){
     let m=(a+b)/2,w=b-a,d=8.46-bottom,y=bottom+d*.5;
     box(x+(side?0:m),y,z+(side?m:0),side?.487:w,d,side?w:.487);
     if(!bottom){
       B(u,m,.983,0,w+.038,1.932,.521,brick);
       for(let [Y,t,col] of [[.236,.442,bark],[1.936,.237,oak],[2.156,.135,honey]])B(u,m,Y,0,w+(Y<1?.084:Y<2?.126:.168),t,.632,col);
     }
     B(u,m,8.191,0,w-.042,.463,.631,oak);
     B(u,m,7.86,0,w-.088,.151,.68,honey)
   }
   if(door===null){bit(-L/2,L/2);return}
   bit(-L/2,door-D);bit(door-D,door+D,top);bit(door+D,L/2);
   for(let k of S){
      let e=door+(D+.261)*k;
      Q(u,e,top*.5+.117,0,.636,top+.182,.857,bark);
      B(u,e,top*.5-.039,0,.133,top-.099,.971,honey);
      B(u,e,.434,0,.764,.843,1.052,copper);
      B(u,door+(D-.506)*k,top-.453,0,2.343,.34,.911,oak).rotation.z=k*.727;
      for(let t of S)lamp(u,e+.539*k,3.997,t*.62)
   }
   B(u,door,top+.226,0,2*D+1.708,.473,.94,oak);B(u,door,top+.527,0,2*D+2,.149,1.02,gold);
   for(let t of S){let v=at(u,door,top+.373,.554*t,t>0?0:pi);coin(v,0,0,0,.696,.22,gold);coin(v,0,0,.128,.568,.116,navy);starStamp(v,0,0,.227,.413,honey)}
 }
 // The jambs span the full depth of the wall. The crossbars sit inside the opening.
 function casement(x,z,accent){
   const p=at(g,x,4.72,z,pi/2);
   for(const k of S){
     B(p,k*2.057,0,0,.292,4.472,.767,bark);
     B(p,k*1.894,0,0,.105,4.112,.599,gold);
     B(p,0,k*2.091,0,4.381,.245,.782,oak);
     B(p,0,k*1.922,0,3.895,.108,.617,honey);
     Q(p,k*2.262,0,0,.441,4.363,.894,accent,.105);
     B(p,k*2.262,-.922,0,.466,.223,.954,honey)
   }
   B(p,0,0,0,.111,3.856,.173,oak);
   B(p,0,.62,0,3.869,.113,.205,oak);
   B(p,0,-2.256,0,5.191,.194,1.044,oak)
 }
 for(let s of S){
   const x=29.522*s,z=3.5*s,tone=s<0?0x73b2a1:0xeec180,trim=s<0?sea:red;
   wall(21*s,z,33,true,-z,tone);wall(38.045*s,z,33,true,null,tone);
   wall(x,20*s,16.553,false,-s*.522,tone);wall(x,-13*s,16.553,false,null,tone);
   for(let off of [-8.734-z,8.734-z]){
     casement(21*s,z+off,trim);casement(38.045*s,z+off,trim)
   }
   B(g,x,8.591,z,18.389,.319,34.273,bark);box(x,8.591,z,18.389,.319,34.273);
   for(let i=-2;i<=2;i++)B(g,x,8.071,z+i*6.186,16.567,.421,.409,oak);
   gardenRoof(x,z,s);
   yield;
   // A half-finished repair left on each worktable. The glazier's
   // pigments and glass cutters sit opposite the rainmaker's watering cans.
   const benchX=s*35.879,benchZ=-s*1.36,desk=at(g,benchX,0,benchZ,-s*pi/2);
   Q(desk,0,1.446,0,5.647,.336,2.184,oak,.13);
   B(desk,0,1.506,1.1,5.609,.103,.073,gold);
   for(let i of S)for(let k of S)B(desk,2.481*i,.693,k*.79,.275,1.38,.284,bark);
   for(let k of S){
     B(desk,k*1.286,1.01,.26,2.493,.56,1.428,copper);coin(desk,k*1.286,1.01,1.071,.132,.242,honey);
     B(desk,k*1.987,4.419,-1.66,.368,4.548,.27,bark)
   }
   box(benchX,.837,benchZ,2.245,1.674,5.747);shade(benchX,benchZ,4.694,7.807);
   for(let i=0;i<2;i++){
     let y=3.567+i*1.747;B(desk,0,y,-1.209,5.778,.218,1.001,oak);B(desk,0,y,-.672,5.811,.128,.104,honey);
     box(benchX+s*1.21,y,benchZ,1.093,.231,5.837);
     for(let j=0;j<6;j++){
       let x=.852*j-2.101,H=.683+R()*.452,col=[red,sea,leaf,honey,navy,rose][(j+i)%6];
       C(desk,x,y+.117+H*.5,-1.126,.302,H,col,9);
       C(desk,x,y+.163+H,-1.126,.256,.122,gold,10);
       B(desk,x,y+.591,-.824,.322,.241,.067,cream)
     }
   }
   if(s<0){
     for(let j of S){
       let can=G(desk,j*1.41,1.625,0);can.scale.setScalar(j<0?.787:1);
       C(can,0,.536,0,.494,1.054,sea,14,.628);
       C(can,0,1.063,0,.544,.166,honey,14);C(can,0,1.16,0,.426,.024,navy,14);
       ring(can,.615,.682,0,.417,.084,gold);
       J(can,[-.409,.322,0],[-1.223,1.069,0],.131,sea);
       egg(can,-1.223,1.096,0,.244,.164,.208,honey).rotation.z=.81
     }
   }else{
     for(let i=0;i<6;i++){
       const r=Q(desk,-1.559+i*.458,1.716+i*.051,.244,.737,.091,.901,[sky,honey,rose,sea,mint,milk][i],.036);
       r.rotation.y=i*.173
     }
     C(desk,1.974,2.071,-.121,.412,.905,navy,12);
     C(desk,1.974,2.534,-.121,.433,.147,gold,12);
     for(let i=-2;i<=2;i++)J(desk,[1.974+.109*i,2.404,-.124],[1.974+.367*i,3.241+.252*sin(i*4),-.156],.056,i%2?red:honey)
   }
   // Folded sun shades and copper drops hang over the centre of each room.
   for(let j=-1;j<=1;j++){
      let Y=5.28+.47*(j+1),z1=4.272*j+z;
      C(g,x,Y+(8.463-Y)*.5,z1,.037,8.463-Y,bark,7);
      C(g,x,Y,z1,.33,.827,trim,10,1.031);
      C(g,x,Y-.42,z1,1.031,.1,gold,10);
      egg(g,x,Y-.49,z1,.45,.482,.451,lit)
   }
   // A berth for each guest, with a spooled blanket and a personal reading lamp.
   const X=34.728*s,Z=7.987*s,p=at(g,X,0,Z,-s*pi/2);
   box(X,.548,Z,4.926,1.096,3.488);shade(X,Z,7.241,5.033);
   Q(p,0,.434,0,3.53,.746,4.898,bark,.217);
   Q(p,0,.834,0,3.361,.339,4.734,milk,.159);
   Q(p,0,1,.691,3.441,.325,3.456,trim,.148);
   Q(p,0,1.169,-1.599,2.573,.427,1.08,cream,.204);
   Q(p,0,1.211,-.849,3.43,.176,.327,honey,.084);
   Q(p,0,1.288,-2.37,3.63,2.496,.314,oak,.131);box(X+s*2.365,1.266,Z,.343,2.532,3.631);
   for(let k of S)for(let j of S){
     C(p,1.66*k,1.385,2.288*j,.108,2.771,gold,8);
     egg(p,1.66*k,2.83,2.288*j,.223,.26,.223,honey)
   }
   for(let j=-1;j<=1;j++)for(let k=0;k<3;k++)starStamp(p,j*.931,1.171,-.299+k*.859,.197,k%2?honey:milk,true);
   const zc=Z+s*3.432;
   Q(g,X+s*1.384,.561,zc,1.754,1.096,1.862,oak);B(g,X+s*1.384,1.157,zc,1.903,.172,2.031,copper);
   box(X+s*1.384,.629,zc,1.917,1.258,2.033);lamp(g,X+s*1.384,1.827,zc);
   const rr=G(g,28*s,0,Z);
   B(rr,0,.055,0,6.491,.033,6.309,honey);B(rr,0,.093,0,6.117,.031,5.935,trim);
   C(rr,0,.123,0,1.598,.026,navy,24);starStamp(rr,0,.157,0,1.113,cream,true);
   for(let d of S)for(let j=-4;j<=4;j++)B(rr,.682*j,.069,d*3.318,.248,.039,.298,milk)
 }
 yield;
 // The red pump wheel is fed by a round, riveted tank and three coiled hoses.
 const pump=G(g,-31,0,-14.612);
 Q(pump,0,.24,0,5.036,.443,2.285,bark);box(-31,.221,-14.612,5.04,.442,2.286);
 Q(pump,0,1.628,0,4.442,2.698,1.497,pine);box(-31,1.631,-14.612,4.46,2.712,1.514);
 B(pump,0,3.017,0,4.809,.244,1.877,gold);B(pump,0,3.206,0,4.687,.237,1.783,navy);
 for(let i of S){
   C(pump,1.162*i,4.667,0,.868,2.672,sea,16);
   egg(pump,1.162*i,6.027,0,.876,.738,.879,sea);box(-31+1.162*i,4.821,-14.612,1.793,3.577,1.797);
   for(let d of [3.588,5.203,5.914])C(pump,1.162*i,d,0,.936,.216,copper,16);
   C(pump,1.162*i,6.942,0,.182,.751,gold,10);
   coin(pump,1.163*i,4.26,.819,.498,.271,navy);
   coin(pump,1.163*i,4.26,.986,.393,.114,cream);
   B(pump,1.163*i+.068,4.373,1.077,.066,.313,.049,red).rotation.z=-.54;
   for(let j=-1;j<=1;j++)B(pump,1.756*i,1.611+.459*j,.79,.531,.153,.139,gold)
 }
 J(pump,[-1.173,7.271,0],[1.173,7.271,0],.145,gold);
 coin(pump,0,1.593,1.042,.254,.784,gold);
 // The path to the rainmaker can actually be followed at floor height.
 const feed=[[-29.04,.116,-14.73],[-26.969,.116,-14.73],[-26.969,.116,-2.39],[-4.193,.116,-2.39],[-4.193,.116,-5.82]];
 for(let i=1;i<feed.length;i++){
   const a=feed[i-1],b=feed[i];
   J(g,a,b,.098,copper);egg(g,...b,.143,.15,.144,gold);
   const count=Math.floor(Math.hypot(a[0]-b[0],a[2]-b[2])/2.7);
   for(let j=0;j<count;j++){
     const u=(j+.5)/count,w=u+.004;
     J(g,a.map((v,k)=>mix(v,b[k],u)),a.map((v,k)=>mix(v,b[k],w)),.138,honey)
   }
 }
 ringY(g,-11,.109,-2.39,.601,.079,red);
 for(let k=0;k<3;k++)B(g,-11,.134+.014*k,-2.39,1.124,.058,.076,red).rotation.y=k*pi/3;
 C(g,-11,.216,-2.39,.127,.109,honey,12);
 const wheelPart=new T.Group();
 ring(wheelPart,0,0,0,.921,.131,red);
 for(let j=0;j<3;j++)B(wheelPart,0,0,-.043+.041*j,1.794,.102,.081,red).rotation.z=j*pi/3;
 coin(wheelPart,0,0,.047,.25,.26,honey);coin(wheelPart,0,.906,.213,.133,.431,honey);
 const wheel=batch(wheelPart);live.add(wheel);wheel.position.set(-31,1.593,-13.208);
 for(let j=0;j<3;j++)ring(g,-34.672,1.164,-14.78+j*.246,.959,.108,j%2?gold:copper);
 box(-34.672,1.097,-14.524,2.144,2.195,.798);
 // A glass sun and a shadow box. Water turns the wheel and rolls the panel
 // away from the key. Actual faces have independent offsets on the track.
 const frame=G(g,30,0,-12.618);
 Q(frame,0,3.869,0,8.859,7.337,.207,bark);
 B(frame,0,3.878,.165,8.579,6.983,.192,gold);
 B(frame,0,3.878,.313,8.274,6.714,.187,navy);
 for(let t of S)B(frame,0,3.866+t*3.399,.616,14.121,.271,.733,copper);
 const glass=new T.MeshBasicMaterial({map:tex(512,448,(c,w,d)=>{
   c.fillStyle='#262044';c.fillRect(0,0,w,d);c.translate(256,223);
   for(let i=0;i<24;i++){
    c.rotate(tau/24);
    let a=tau/24;
    for(let j=0;j<3;j++){
       let a0=[81,137,196][j],a1=[136,195,372][j];
       c.beginPath();c.arc(0,0,a1,0,a);c.arc(0,0,a0,a,0,true);c.closePath();
       c.fillStyle=[['#ff9e29','#ffcb43'],['#de535e','#ea9161'],['#479cc2','#27699e']][j][i%2];
       c.fill();c.lineWidth=4;c.strokeStyle='#39264d';c.stroke()
    }
   }
   c.fillStyle='#ffec76';c.beginPath();c.arc(0,0,79,0,tau);c.fill();
   c.lineWidth=6;c.strokeStyle='#742e41';c.beginPath();c.arc(0,5,37,.16,pi-.16);c.stroke();
   for(let s of S){c.fillStyle='#742e41';c.beginPath();c.arc(31*s,-12,6,0,tau);c.fill()}
 })});
 const slides=S.map(s=>{
   const panel=new T.Group();B(panel,2.019*s,0,0,3.999,6.313,.129,oak);
   let surf=new T.PlaneGeometry(3.793,6.085),u=surf.attributes.uv;
   for(let j=0;j<u.count;j++)u.setX(j,u.getX(j)*.5+(s===1?.5:0));
   mesh(panel,surf,glass,s*2.019,0,.088);
   let m=batch(panel);m.position.set(30,3.862,-11.603);live.add(m);return m
 });
 const key=new T.Group();
 ring(key,0,.548,0,.38,.106,gold);
 for(let j=0;j<8;j++)B(key,sin(j*pi/4)*.522,.548+cos(j*pi/4)*.522,0,.133,.226,.096,honey).rotation.z=-j*pi/4;
 C(key,0,-.467,0,.109,1.467,honey,10);B(key,.14,-1.094,0,.444,.16,.166,gold);B(key,.222,-.788,0,.586,.146,.158,gold);
 const sunKey=batch(key);live.add(sunKey);sunKey.position.set(30,2.467,-11.923);
 box(30,3.677,-12.252,13.767,7.352,1.173);
 // The float on the glazier's brass guide rises with the water.
 C(g,22.731,3.788,-11.951,.074,6.777,gold,9);
 for(let k of S)C(g,22.731,3.788+3.363*k,-11.951,.279,.189,copper,10);
 const float=G(live,22.731,.874,-11.951);
 egg(float,0,0,0,.402,.483,.403,red);C(float,0,.037,0,.433,.137,milk,12);
 let spin=+!!has50('pump'),wet=+!!has50('water');
 h.tick((dt,t,p)=>{
    if(has50('pump'))spin=min(1,spin+dt*.718);
    if(has50('water'))wet=min(1,wet+dt*.804);
    wheel.rotation.z=-spin*8.662;
    cork.visible=!wet;
    spray.visible=flow.visible=wet>0;
    if(wet){
      flow.scale.y=.04+.96*wet;flow.position.y=.906*(1-flow.scale.y);
      spray.position.y=1.207+wet*(.713+.817*sin(t*4.531));spray.rotation.y=t*.635
    }
    const slide=wet*wet*(3-2*wet);float.position.y=.874+slide*5.49;
    for(let j=0;j<2;j++)slides[j].position.x=30+S[j]*slide*2.639;
    sunKey.rotation.y=.465*sin(t*2.104);
    sunKey.visible=wet>.41&&!has50('sunkey');
 });
}

// The fifth house. Two galleries face one another over the great stair.
// The west side remembers how small the building was. The east calls the
// other toys home. Local heights below are measured from the mosaic.
function* grandCitadel52(h){
 const Y=0,S=[-1,1],B=cube,C=cyl,Q=roundBox,G=group,R=rod12,K=starStamp,
  ink=0x1c264d,navy=0x233468,blue=0x29578c,berry=0x8e2348,red=0xcf3542,
  plum=0x582844,oak=0x793844,wood=0xab5836,seaglass=0x29ccc0,teal=0x177984,
  gold=0xde8a26,lemon=0xffce56,bone=0xffedef,peach=0xffdfa1,stone=0xd59052,
  warm=flat(0xfff4ae),aqua=flat(0x9afcef);
 const box=(x,y,z,w,H,d)=>h.box(x,y+Y,z,w,H,d);
 const mat=(w,H,paint,lit=false)=>new (lit?T.MeshBasicMaterial:T.MeshLambertMaterial)({map:tex(w,H,paint)});
 const plane=(p,x,y,z,w,H,m,lay=false)=>{let a=mesh(p,new T.PlaneGeometry(w,H),m,x,y,z);if(lay)a.rotation.x=-pi/2;return a};
 const orb=(p,x,y,z,r,c)=>{let a=mesh(p,unit27(10,7),c,x,y,z);a.scale.setScalar(r);return a};
 const disk=(p,x,y,z,r,c,n=20)=>{const a=C(p,x,y,z,r,.13,c,n);a.rotation.x=pi/2;return a};
 const drop=(p,x,y,z,r=1)=>{let a=G(p,x,y,z);a.scale.setScalar(r);
   C(a,0,0,0,.41,.95,warm,6,.35);C(a,0,.65,0,.15,.34,navy,6,.559);C(a,0,-.622,0,.51,.31,gold,6,.155);
   for(let d of S)C(a,0,.46*d,0,.54,.12,lemon,8)
 };
 const shadow=(p,x,y,z,w,d)=>yShade11(p,x,y+.018,z,w,d,.69);
 const rosette=(c,x,y,r,n,col,ratio=.48)=>{
   c.beginPath();for(let i=0;i<n*2;i++){let a=i*pi/n,v=i%2?ratio*r:r;c.lineTo(x+v*sin(a),y-v*cos(a))}c.closePath();c.fillStyle=col;c.fill()
 };
 // Grout and carpet are baked into one layer. No parallel rug decal.
 h.room(-80,'Sunburst hall');
 let g=G(h.g,0,Y,0);
 const tiles=mat(1560,1200,(c,w,d)=>{
   c.fillStyle='#713348';c.fillRect(0,0,w,d);
   for(let j=0;j<20;j++)for(let i=0;i<26;i++){
     let x=i*60,y=j*60;
     c.fillStyle=(i+j)%2?'#e9ae68':'#ffda8d';c.fillRect(x+.5,y+.5,59,59);
     c.fillStyle='#f9b96a';c.fillRect(x+4,y+4,52,52);
     c.fillStyle=(i+j)%2?'#f6ca85':'#e99b60';c.fillRect(x+5,y+5,50,50);
     if((i+j)%2)rosette(c,x+30,y+30,13,4,'#efb66c');
   }
   for(let s of S){
     const x=w/2+s*335;
     c.fillStyle='#192a52';c.fillRect(x-23,0,46,d);
     for(let y=0;y<d;y+=40){rosette(c,x,y+20,18,4,'#25a297',.69);rosette(c,x,y+20,10,4,'#ffc655')}
   }
   const x=w/2;
   for(let [r,k] of [[103,'#5c2e47'],[99,'#ffc654'],[95,'#811c46'],[72,'#ffc555'],[69,'#bd2a47']]){
     c.fillStyle=k;c.fillRect(x-r,110,2*r,792+r)
   }
   for(let y=161;y<991;y+=31)for(let s of S)rosette(c,x+83*s,y,8,4,'#ffe792');
   for(let [r,k] of [[141,'#652241'],[136,'#ffba40'],[131,'#941b48'],[97,'#ffd675'],[91,'#123463']]){
    c.beginPath();c.arc(x,581,r,0,7);c.fillStyle=k;c.fill()
   }
   for(let j=0;j<18;j++){let a=j*pi/9;rosette(c,x+114*sin(a),581+114*cos(a),13,5,'#ffcd55')}
   rosette(c,x,581,83,12,'#22a8a7');rosette(c,x,581,72,5,'#ffb34b');rosette(c,x,581,51,5,'#ffe99e')
 });
 plane(g,0,.008,0,78,60,tiles,true);box(0,-.23,0,78,.46,60);
 B(g,0,24.72,0,78.2,.62,60.23,ink);box(0,24.72,0,78.2,.62,60.23);
 const rose=mat(512,512,(c,w,d)=>{
   let o=256;
   for(let [r,k] of [[256,'#dc8d30'],[244,'#162859'],[199,'#eaa037'],[193,'#247398']]){
     c.fillStyle=k;c.beginPath();c.arc(o,o,r,0,7);c.fill()
   }
   for(let j=0;j<24;j++){
     let a=j*pi/12;rosette(c,o+221*sin(a),o+221*cos(a),16,4,'#ffdf79',.65)
   }
   for(let [r,k,v] of [[190,'#122553',.67],[170,'#33d7c0',.69],[139,'#ffe378',.63],[128,'#fa803a',.61]])rosette(c,o,o,r,16,k,v);
   rosette(c,o,o,84,5,'#6b2045');rosette(c,o,o,72,5,'#fff3a8')
 },true);
 for(let side of S)for(let rev of [0,1]){
   let L=rev?60:78,v=G(g,rev?39*side:0,0,rev?0:30*side);
   v.rotation.y=rev?-side*pi/2:side<0?0:pi;
   // The bridge enters under the west transom. Its clear opening is z 18..25.
   const west=rev&&side<0,holes=[];
   if(west){
     box(-39,12.2,-6,.44,24.4,48);box(-39,12.2,27.5,.44,24.4,5);
     box(-39,16.2,21.5,.44,16.4,7);
     const entrance=G(v,-21.5,0,0);
     for(const k of S){
       B(entrance,k*3.872,4.249,0,.682,8.46,.834,wood);
       B(entrance,k*3.723,4.247,0,.168,8.394,.906,lemon);
       for(let h of [.514,2.722,7.795])B(entrance,k*3.995,h,0,.983,.39,1.02,gold)
     }
     B(entrance,0,8.798,0,7,1.428,.421,navy);
     B(entrance,0,8.267,0,8.514,.534,.931,gold);
     B(entrance,0,8.976,0,8.68,.667,.745,teal);
     for(let j=-3;j<=3;j++)K(entrance,1.07*j,8.949,.437,.283,lemon)
   }else box(v.position.x,12.2,v.position.z,rev?.44:L,24.4,rev?L:.44);
   const span=(L-(rev?1.04:.44))/2;
   for(const [a,b] of west?[[-span,-25],[-18,span]]:[[-span,span]]){
     B(v,(a+b)/2,1.32,.22,b-a-.168,2.63,.29,teal);
     for(let [y,e,k] of [[.35,.68,plum],[2.51,.29,oak],[2.74,.155,lemon]])
       B(v,(a+b)/2,y,.29,b-a-(k===plum?.091:k===oak?.118:.142),e,.46,k)
   }
   for(let [y,e,k] of [[23.31,.41,gold],[23.91,.63,wood]])B(v,0,y,.29,2*span,e,.46,k);
   // Full-depth oak reveals, gilt jambs and small triangular braces frame the real orchard.
   for(let i=0;i<(rev?5:6);i++){
     const door=west&&i===0,x=door?-21.5:rev?(i-2)*11.55:(i-2.5)*12.25;
     if(!rev&&side<0&&abs(x)<11)continue;
     const at=rev?side*x:side*30;
     const lower=door?9.512:at< -9&&abs(rev?39:x)>17?10.6:3.06,H=21.5-lower,w=door?7:7.85;
     holes.push([x,w,door?0:lower,21.5]);
     const q=G(v,x,lower,0);
     for(const s of S){
       B(q,s*(w*.5+.107),H*.5,0,.395,H+.61,.638,oak);
       B(q,s*(w*.5-.033),H*.5,0,.178,H+.38,.801,gold);
       B(q,s*w*.178,H*.351,0,.152,H*.702,.22,blue);
       B(q,0,(s+1)*H*.5,.031,w+1.15,.29,.933,lemon);
       B(q,s*(w*.5-.823),H-.81,0,2.481,.269,.454,gold).rotation.z=-s*.786
     }
     B(q,0,H*.702,0,w,.232,.278,navy);
     B(q,0,H*.702,0,1.01,1.01,.371,gold).rotation.z=pi/4;
     B(q,0,H*.702,0,.648,.648,.437,seaglass).rotation.z=pi/4
   }
   perforate53(v,L-(rev?.42:0),24.4,.42,navy,holes,false)
 }
 disk(g,0,15.98,-29.674,7.24,gold,56);
 mesh(g,new T.CircleGeometry(7.12,56),rose,0,15.98,-29.54);
 // Gathered theatre drapes held up by two brass brooches.
 for(const s of S){
    for(let j=0;j<6;j++){
      const x=s*(7.63+j*.92);
      const lower=2.97+j*.29;
      const fall=C(g,x,12.93+lower*.5+.027*j,-29.19,.78,20.48-lower,j%2?berry:red,9,.429);fall.scale.z=.65;
      C(g,x,1.43+lower,-29.18,.48,2.56,j%2?red:berry,9,.79).scale.z=.66;
      C(g,x,2.817+lower,-29.19,.511,.25,lemon,9).scale.z=.76
    }
    const X=s*10;
    disk(g,X,6.34,-28.72,.81,gold);K(g,X,6.34,-28.58,.562,lemon);
    for(let j=0;j<4;j++)B(g,(3.02+j*1.22)*s,5.941,-29.54,.108,4.372,.19,stone)
 }
 // A continuous timber plate catches the rafter tails above the window bars.
 for(const side of S){
   B(g,side*38.551,18.019,0,.877,.422,59.215,plum);
   B(g,side*38.487,17.756,0,.923,.126,59.142,gold)
 }
 for(let i=-3;i<=3;i++){
   let z=i*8.1;B(g,0,23.99,z,76.92,.72,.59,oak);
   for(let s of S)B(g,s*28,21.2,z,.68,21.76,.57,stone).rotation.z=s*1.28;
   for(let x=-4;x<=4;x++)K(g,x*4.03,24.26,z+3.84,.55,lemon).rotation.x=pi/2
 }
 yield;
 // Assemble the grand aisle, its paired fabric standards and the box seats.
 h.room(-81,'The sparrow throne');g=G(h.g,0,Y,0);
 const pennant=mat(184,360,(c,w,d)=>{
   c.fillStyle='#811035';c.fillRect(0,0,w,d);
   for(let i=0;i<12;i++){c.fillStyle=['#b91a38','#cb2341','#e33147','#c62140'][i%4];c.fillRect(i*16,0,16,d)}
   c.strokeStyle='#ffc056';c.lineWidth=7;c.strokeRect(9,9,166,342);
   c.fillStyle='#f6be44';c.beginPath();
   for(let [x,y] of [[40,133],[57,170],[92,135],[127,170],[144,133],[132,205],[52,205]])c.lineTo(x,y);
   c.fill();c.fillRect(52,212,80,9);rosette(c,92,98,29,5,'#ffecb4');
   for(let i=0;i<5;i++)rosette(c,37+27*i,287,11,4,'#fff1b0')
 });
 for(let side of S){
   for(let z of [-25,-12,2,17]){
     const x=14.1*side,u=G(g,x,0,z);
     C(u,0,12.05,0,.93,23.9,peach,12);box(x,12,z,2.4,24,2.4);shadow(g,x,0,z,5.3,5.4);
     for(let [y,r,H,k] of [[.35,1.6,.7,ink],[.88,1.44,.39,gold],[1.87,1.215,1.62,blue],[2.74,1.31,.29,lemon],[3.1,1.16,.4,gold],[20.4,1.36,.6,navy],[21,1.26,.62,teal],[21.44,1.49,.33,gold],[21.79,1.68,.4,lemon],[22.97,1.95,1.98,blue]])C(u,0,y,0,r,H,k,12);
     B(u,-side*2.82,17.8,0,6,.16,.17,lemon);
     for(let v of S){let p=plane(u,-side*3.47,13.59,v*.07,4.26,8.38,pennant);if(v<0)p.rotation.y=pi}
     B(u,-side*1.32,6.07,.05,1.42,.145,.177,oak);drop(u,-side*2.01,5.11,.05,1.22)
   }
   for(let j=0;j<3;j++){
    let x=10*side,z=-4.05+j*5.8;
    for(let k of S)B(g,x+k*1.68,.43,z,.275,.86,1.53,oak);
    Q(g,x,.94,z,4.82,.37,1.41,berry,.166);
    B(g,x,1.36,z+.7,4.69,1.113,.24,wood);B(g,x,1.94,z+.7,4.91,.12,.263,lemon);
    box(x,1,z,4.88,2.01,1.62);shadow(g,x,0,z,7.37,3.18)
   }
 }
 // Six risers. The landing and flight share a height but no faces.
 function run(x,y,z,w,L,rise,n,tint){
   const a=h.stair(x,Y+y,z,0,-1,w,L,rise,n,w*.74,.042),step=L/n,dy=rise/n;
   for(let i=0;i<n;i++){
    let v=z-(i+.5)*step,high=y+(i+.61)*dy;
    B(g,x,high-.157,v,w,.262,step-.006,stone);
    B(g,x,high-.024,v,w*.67,.06,step-.032,tint);
    for(let s of S)B(g,x+s*w*.299,high+.019,v,.125,.039,step-.054,lemon);
    if(i)B(g,x,high-dy*.5-.043,v+step*.5,w-.054,dy+.045,.068,wood);
    const o=box(x,high-.292,v,w,.512,step);if(o)o.flight10=a
   }
   let pitch=atan2(rise,L);
   B(g,x,y+rise*.5-.513,z-L*.5,w-.04,.39,hypot(rise,L),plum).rotation.x=pitch;
   if(w>11)return;
   for(let s of S){
    const xx=x+s*(w*.5-.14);
    for(let [dy,d,k] of [[-.32,.6,oak],[.075,.16,gold],[1.52,.21,wood],[1.66,.11,lemon]])
     B(g,xx,y+rise*.5+dy,z-L*.5,(k===gold||k===lemon)?.353:.31,d,hypot(L,rise)+((k===gold||k===lemon)?.035:0),k).rotation.x=pitch;
    for(let i=0;i<=n;i++){
      let v=z-i*step,e=y+rise*i/n;
      C(g,xx,e+.746,v,i%4?.067:.122,1.53,i%4?gold:teal,6);
      if(i%4===0)orb(g,xx,e+1.71,v,.185,lemon);
      box(xx,e+.54,v,.35,2.41,step+.01)
    }
   }
 }
 run(0,0,-9.2,19.6,4.8,1.8,6,red);
 B(g,0,.9,-21.64,20,1.8,15.28,oak);box(0,.9,-21.64,20,1.8,15.28);
 B(g,0,1.815,-21.63,19.821,.047,15.173,peach);
 B(g,0,1.857,-21.63,13.09,.043,15.192,red);
 for(let s of S)B(g,s*5.87,1.884,-21.62,.146,.04,15.123,lemon);
 const throne=G(g,0,1.88,-24.83);
 for(let [w,H,d,y,z,k] of [[5,.52,3.38,.27,0,ink],[4.83,.34,3.21,.68,0,gold],[4.49,.58,2.94,1.04,0,red],[4.92,6,.68,3.4,-1.44,gold],[4.41,5.59,.44,3.43,-1.035,berry]])Q(throne,0,y,z,w,H,d,k,.23);
 box(0,5.16,-24.83,5.22,6.61,3.65);
 for(let s of S){
   for(let z of [-1.36,1.08]){
    C(throne,s*2.29,1.5,z,.285,1.98,gold,9);orb(throne,s*2.29,2.39,z,.334,lemon)
   }
   Q(throne,s*2.28,2.01,-.041,.53,.52,3.21,lemon,.135);
   B(throne,s*1.98,4.77,-.81,.109,3.05,.104,lemon);
   B(throne,s*1.16,6.22,-1.19,2.57,.353,.56,lemon).rotation.z=-s*.13
 }
 for(let x=-2;x<=2;x++)for(let y=0;y<3;y++)orb(throne,x*.69,2.42+y*.66,-.83,.069,peach);
 disk(throne,0,5.19,-.79,1.05,gold);disk(throne,0,5.19,-.69,.922,teal);K(throne,0,5.19,-.55,.692,lemon);
 for(let j=-2;j<=2;j++){let y=7.68-abs(j)*.38;C(throne,j*.94,y-.41,-1.018,.08,1.47,gold,7,.498);orb(throne,j*.94,y+.339,-1.018,.21,j?lemon:seaglass)}
 // A pair of carved sparrow guards, dressed like wind-up drummers.
 for(let s of S){
   let p=G(g,s*7.6,1.84,-22);
   C(p,0,.31,0,1.54,.636,teal,12);C(p,0,.63,0,1.47,.177,lemon,12);
   for(let k of S){C(p,k*.49,1.31,0,.254,1.214,gold,9);Q(p,k*.49,.87,.32,.707,.463,1.21,ink,.18)}
   C(p,0,2.4,0,1.04,1.84,red,12,1.16);
   for(let j of [1.7,2.89,3.19])C(p,0,j,0,1.207,.14,j===2.89?ink:lemon);
   orb(p,0,4.24,0,1.288,peach);
   for(let k of S){
    orb(p,k*.55,4.37,1.091,.17,ink);
    let wing=orb(p,k*1.09,2.43,.11,.631,blue);wing.scale.y=1.09;wing.rotation.x=-.53
   }
   C(p,0,4.01,1.41,.043,.685,gold,5,.411).rotation.x=pi/2;
   C(p,0,5.87,0,1.34,1.89,navy,14,1.113);
   for(let j of [5,6.52])C(p,0,j,0,j===5?1.29:1.359,.18,lemon);
   K(p,0,5.77,1.257,.511,lemon);orb(p,0,7.126,0,.488,red);
   box(s*7.6,5.48,-22,2.69,7.45,2.9)
 }
 yield;
 h.room(-82,'The evening galleries');g=G(h.g,0,Y,0);
 function railing(x,z,X,Z){
    const L=hypot(x-X,z-Z),n=Math.ceil(L/.83);
    for(let i=0;i<=n;i++){
      let xx=x+(X-x)*i/n,zz=z+(Z-z)*i/n;
      C(g,xx,8.74,zz,i%4?.067:.127,1.446,i%4?lemon:oak,6);
      if(i%4===0)orb(g,xx,9.476,zz,.184,gold)
    }
    R(g,[x,9.436,z],[X,9.436,Z],.122,wood);
    box(.5*(x+X),8.766,.5*(z+Z),abs(x-X)+.22,1.517,abs(z-Z)+.22)
 }
 for(let s of S){
   run(s*26,0,10,8,20,8,24,teal);
   B(g,28.25*s,7.53,-19.715,20.5,.94,19.43,wood);
   box(28.25*s,7.53,-19.715,20.5,.94,19.43);
   B(g,28.25*s,8.025,-19.715,20.455,.071,19.404,teal);
   for(let j of S){
     B(g,(28.25+j*9.87)*s,8.079,-19.72,.163,.034,18.92,lemon);
     B(g,28.25*s,8.079,-19.72+j*9.37,19.573,.034,.16,lemon)
   }
   railing(18.21*s,-29.41,18.21*s,-10.32);railing(18.45*s,-10.22,21.99*s,-10.22);railing(30.32*s,-10.22,38.5*s,-10.22);
   for(let x of [19,35])for(let z of [-11,-27]){
     C(g,x*s,3.54,z,.55,7.11,oak,8);
     for(let y of [.48,6.52])C(g,x*s,y,z,.741,.917,y>2?gold:navy,8);
     box(s*x,3.55,z,1.31,7.14,1.31)
   }
   // A curtained worktable, maps and letter bundles under each landing.
   let u=G(g,27*s,0,-25);B(u,0,1.63,0,9.8,.28,3.43,wood);
   box(27*s,.89,-25,9.72,1.78,3.43);
   for(let x of S)for(let z of S)B(u,4.22*x,.732,1.314*z,.51,1.482,.41,oak);
   for(let i=0;i<7;i++){
     let t=G(u,2.93*sin(i*2),1.87+.163*i,.44*cos(i*3));t.rotation.y=i*.31;
     B(t,0,0,0,2.34,.148,1.53,peach);B(t,0,0,0,.19,.199,1.58,i%2?red:teal)
   }
   for(let i of [-1,0,1]){C(g,27*s+i*4.11,6.4,-25.35,.055,1.38,oak,6);drop(g,27*s+i*4.11,5.16,-25.35,1.24)}
   for(let i of [-1,1]){
    let x=27*s+i*3.05;
    C(g,x,.624,-21.77,.941,1.248,wood,10,1.16);C(g,x,1.24,-21.77,1.16,.176,gold,12);
    C(g,x,1.378,-21.77,1.011,.237,red,12);
    box(x,.76,-21.77,1.98,1.514,1.98)
   }
   // Reclaimed blocks below the side windows make a line of seats.
   for(let j=0;j<3;j++){
     let x=s*(21.4+j*5.96),z=s<0?27.177:24.97;
     const q=G(g,x,0,z);
     Q(q,0,1.22,0,4.716,2.39,4.12,[blue,berry,teal][j],.144);
     Q(q,0,2.44,0,4.64,.26,4.03,peach,.098);
     Q(q,0,2.632,0,4.428,.325,3.84,[teal,red,blue][j],.119);
     for(let a of S)B(q,a*2.037,1.18,-2.104,.18,2.218,.135,lemon);
     K(q,0,1.16,-2.16,.725,lemon).rotation.y=pi;
     box(x,1.393,z,4.711,2.786,4.208);shadow(g,x,0,z,7.33,s<0?5.45:6.37)
   }
 }
 // A reel of scarlet embroidery thread escapes the right armrest.
 // It drops over the side of the dais and winds round the newel posts
 // to the bell plunger. It never crosses the walking line on the stair.
 const cord=0xef172a;
 const points=[[2.28,3.59,-23.67],[2.83,2.17,-23.49],[3.19,1.982,-23.1],
    [3.78,1.971,-21.71],[4.911,1.97,-20.28],[6.472,1.912,-19.169],
    [9.47,1.91,-18.63],[10.128,1.84,-18.34],[10.157,.173,-18.21],
    [10.471,.091,-17.74],[11.568,.091,-16.718],[12.93,.09,-15.978],
    [15.497,.09,-15.629],[16.417,.09,-15.069],[17.28,.09,-13.59],[17.82,.09,-10.3],
    [17.523,.089,-5.81],[17.9,.089,-1.28],[17.912,.089,4.73],[18.45,.09,8.91],
    [19.318,.09,10.144],[20.59,.089,10.707],[21.73,.099,10.72],[22.09,.19,10.522],
    [22.16,1.401,10.246],[22.41,1.618,10.011],[22.41,9.634,-10.037],
    [22.41,8.261,-10.28],[22.737,8.138,-10.962],[23.952,8.14,-12.05],
    [24.221,8.14,-13.955],[24.46,8.14,-16.91],[24.873,8.14,-18.491],
    [25.499,8.148,-19.45],[25.653,8.96,-19.93]];
 for(let j=1;j<points.length;j++){
    const a=V(...points[j-1]),v=V(...points[j]),l=v.distanceTo(a),d=v.clone().sub(a).normalize();
    R(g,a.toArray(),v.toArray(),.088,cord);
    for(let k=.612;k<l-.2;k+=1.16){
      const start=a.clone().addScaledVector(d,k);
      R(g,start.toArray(),start.addScaledVector(d,.123).toArray(),.105,lemon)
    }
 }
 for(let y of [3.34,3.57,3.799])C(g,2.29,y,-23.75,.356,.144,cord,12);
 for(let y of [1.34,1.51])for(let s of S)C(g,22.14,y+(s===1?8:0),-10*s,.241,.128,cord,10);
 const stitch=mat(384,120,(c,w,d)=>{
   c.fillStyle='#751c36';c.fillRect(0,0,w,d);
   c.strokeStyle='#fdd75b';c.setLineDash([7,5]);c.lineWidth=3;c.strokeRect(4,4,w-8,d-8);
   c.fillStyle='#ffe6b4';c.font='bold 29px serif';c.textAlign='center';
   c.fillText('If you have a place to sleep,',192,51);c.fillText('make room for one more.',192,86)
 });
 plane(throne,0,2.087,-.686,3.48,1.073,stitch);
 const west=G(g,-26,8.07,-22);
 C(west,0,.68,0,3.52,1.2,ink,16);box(-26,8.855,-22,6.22,1.651,6.22);
 C(west,0,1.24,0,3.76,.326,gold,16);C(west,0,1.429,0,3.53,.142,teal,16);
 for(let s of S){
   B(west,0,2.171,s*1.56,3.81,1.253,.322,stone);B(west,s*1.94,2.171,0,.342,1.284,3,peach);
   for(let j of S){
    C(west,s*1.936,2.54,j*1.566,.537,2.12,peach,10);
    C(west,s*1.936,4.124,j*1.566,.035,1.166,blue,10,.75);
    orb(west,s*1.936,4.72,j*1.566,.122,lemon)
   }
 }
 B(west,0,2.13,1.765,1.203,1.288,.176,oak);
 for(let j of S){
    B(west,.484*j,2.13,1.86,.065,1.147,.075,lemon);
    B(west,0,2.09+j*.43,1.91,1.015,.083,.05,lemon);
    B(west,j*1.91,2.75,2.081,.184,.455,.083,ink);
    C(west,j*1.936,3.479,1.566,.618,.125,lemon,10)
 }
 K(west,0,2.15,1.94,.274,lemon);
 disk(west,0,3.497,1.04,.461,blue);K(west,0,3.494,1.127,.334,lemon);
 B(west,0,2.85,0,2.135,2.76,1.99,stone);
 C(west,0,4.91,0,.086,1.486,red,4,1.99).rotation.y=pi/4;
 C(west,0,5.87,0,.053,1.041,lemon,7);B(west,.55,6.15,0,1.093,.516,.08,red);
 // The bell is hollow, down to the swinging clapper inside the lip.
 const east=G(g,26,8.061,-22.2);
 for(let s of S){
   C(east,s*4,4.097,0,.54,8.197,oak,10);box(26+s*4,12.259,-22.2,1.387,8.414,1.44);
   for(let y of [.49,7.32])C(east,s*4,y,0,.751,.811,gold,10);
   B(east,s*3.04,6.55,0,.417,2.95,.501,wood).rotation.z=s*.75;
   Q(east,s*4,8.321,0,1.561,.517,1.551,lemon,.14);orb(east,s*4,8.986,0,.529,seaglass)
 }
 B(east,0,7.713,0,8.67,.647,.783,navy);
 box(26,13.091,-22.2,6.76,5.73,1.23);
 C(east,0,7.331,0,.43,1.44,gold,10);
 const pivot=G(h.live,26,Y+14.73,-22.2),cast=new T.Group();
 let path=[[0,0],[.64,0],[.92,-.26],[1.26,-.45],[1.47,-.93],[1.68,-2.26],[1.96,-3.24],[2.48,-3.58],[2.54,-3.94],[2.32,-3.94],[2.12,-3.74],[1.69,-3.46],[1.48,-2.33],[1.27,-1.11],[1,-.71],[.48,-.3],[0,-.3]];
 mesh(cast,new T.LatheGeometry(path.map(p=>new T.Vector2(...p)),28),gold,0,0,0);
 C(cast,0,-.917,0,1.513,.22,lemon,28,1.591);C(cast,0,-3.215,0,2.028,.211,lemon,28,2.174);
 C(cast,0,-3.78,0,2.578,.16,berry,28,2.608);
 disk(cast,0,-2.11,1.697,.823,ink);K(cast,0,-2.11,1.796,.629,lemon);
 C(cast,0,-4.12,0,.137,.567,ink,10);orb(cast,0,-4.524,0,.442,wood);
 pivot.add(batch(cast));
 const flare=G(pivot,0,-2.11,2.071);K(flare,0,0,0,.474,aqua);
 const pull=G(g,26,8.06,-20.06);
 C(pull,0,.77,0,.662,1.39,navy,10,.925);C(pull,0,1.48,0,.824,.224,gold,10);
 orb(pull,0,1.641,0,.539,red);box(26,9.024,-20.06,1.411,1.914,1.411);
 for(let s of S){
   shadow(g,26+s*4,8.061,-22.2,3.6,3.1);
   shadow(g,7.6*s,1.846,-22,4.53,3.972);
   for(let j=0;j<4;j++)K(g,26+s*(2.13+1.13*j),8.115,-14.36,.371,lemon,true)
 }
 shadow(g,26,8.061,-20.06,3.17,2.84);shadow(g,-26,8.061,-22,10.79,8.836);
 shadow(g,0,1.878,-24.83,9.13,5.8);
 let lit=!!has50('chime'),elapsed=6;
 h.tick((dt,t,p)=>{
   let on=!!has50('chime');
   if(on&&!lit)elapsed=0;
   lit=on;flare.visible=on;
   elapsed+=dt;pivot.rotation.z=elapsed<5?.285*sin(elapsed*6)*(1-elapsed/5):0;
   if(lit)flare.scale.setScalar(1+.085*sin(t*3))
 });
 yield
}

// The back of No. 29, Orchard End. A chalk map around a miniature fortress.
// The south wall mirrors Glasshouse's front elevation from the street.
function* garden51(h){
 const {g,live,box,shade}=h,R=seed8(910297),S=[-1,1],A=0x644032,L=0xb57344,
  Um=0x59373c,I=0x263242,P=0x317867,G=0x174954,M=0x80d5a3,E=0xffe4b6,F=0xfff3d8,
  Au=0xf7b543,Red=0xcf373a,roof=0x963850,brick=0xb75749,glow=flat(0xffe5a5);
 const B=(x,y,z,w,H,d,k,hard=false,r=0)=>{
   if(hard)box(x,y,z,w,H,d);
   return r?roundBox(g,x,y,z,w,H,d,k,r):cube(g,x,y,z,w,H,d,k)
 };
 const c=(x,y,z,r,H,k,n=16,r2=r)=>cyl(g,x,y,z,r,H,k,n,r2);
 const o=(x,y,z,w,H,d,k,n=10)=>{let a=mesh(g,unit27(n,max(5,n>>1)),k,x,y,z);a.scale.set(w,H,d);return a};
 const line=(a,b,r,k)=>rod12(g,a,b,r,k);
 const flatPlate=(x,y,z,w,d,mat)=>{let a=mesh(g,new T.PlaneGeometry(w,d),mat,x,y,z);a.rotation.x=-pi/2;return a};
 const paver=(x,z,w,d,col,y=.109)=>panel25(g,0,x,y-.17,z,w,.34,d,col);
 box(0,-2,0,312,4,332);flatPlate(0,0,0,317,337,lawnPaint25(6.58,7));
 // One continuous drawing, baked onto the old patio stones. A shallow border
 // keeps the worn print below the bottom of each toy doorway.
 const chalk=tex(detail25()===0?768:1280,detail25()===0?768:1280,(t,w,H)=>{
   const rng=seed8(910512),s=w/120;
   t.setTransform(s,0,0,s,w/2,88*s);
   t.fillStyle='#9d7f74';t.fillRect(-60,-88,120,120);
   t.lineCap='round';t.lineJoin='round';
   for(let i=-6;i<6;i++)for(let j=0;j<12;j++){
     const x=10*i,z=10*j-88;
     t.fillStyle=['#d6b797','#dfbd9f','#efcfad','#e4c49e','#e5c2a0'][rng()*5|0];
     t.fillRect(x+.055,z+.055,9.89,9.89);
     t.fillStyle='#fff5c755';t.fillRect(x+.055,z+.055,9.86,.109);
     t.fillStyle='#58394f25';t.fillRect(x+.1,z+9.73,9.8,.18)
   }
   function rub(fn,col,r,n=4){
     t.strokeStyle=col;
     for(let j=0;j<n;j++){
       t.save();t.translate((rng()-.5)*r,(rng()-.5)*r);
       t.lineWidth=r*(.59+.43*rng());t.globalAlpha=.22+.35*rng();t.beginPath();fn();t.stroke();t.restore()
     }
   }
   for(let k=0;k<22;k++)rub(()=>{
     const u=(k-10)*.47,rad=13+u;
     for(let j=0;j<=200;j++){
       const s=j/200*tau;
       const x=40*Math.sign(cos(s))+rad*cos(s),z=-34+35*Math.sign(sin(s))+rad*sin(s);
       t.lineTo(x+.61*sin(7*s)+.212*rng(),z+.56*sin(17*s)+.403*rng())
     }
     t.closePath()
   },['#188bc8','#41bdda','#52cde6','#1a91d2'][k%4],.73,2);
   // The outer wall was sketched from the parapet: tiny fish and wake lines.
   for(let i=0;i<18;i++){
     t.save();const x=i<6?-39+i*15: i<12?-52:52,z=i<6?13:-65+(i%6)*13;
     t.translate(x,z);if(i>=6)t.rotate(i<12?-pi*.5:pi*.5);
     if(i%3===2){
       rub(()=>{t.moveTo(-4,0);t.quadraticCurveTo(-1,-3.1,2.2,.02);t.lineTo(4,-1.41);t.lineTo(4,1.66);t.lineTo(2.16,.1);t.quadraticCurveTo(-1,3.67,-4,0)},'#fff7c0',.31);
       t.fillStyle='#fff7c0';t.beginPath();t.arc(-2,0,.36,0,tau);t.fill()
     }else{
       rub(()=>{for(let k=0;k<21;k++)t.lineTo(k*.44-4,sin(k*.69)*.49)},'#fcfff1',.37);
       rub(()=>{t.moveTo(-2.14,1.63);t.lineTo(.58,1.5)},'#9afaff',.28)
     }
     t.restore()
   }
   function star(x,z,r,col){
     rub(()=>{for(let j=0;j<5;j++){const a=j*tau*.4+.21;t.lineTo(x+sin(a)*r,z-cos(a)*r)}t.closePath()},col,.43)
   }
   for(let [x,z,s,col] of [[-44,21,4,'#fff8cf'],[-32,24,2.4,'#ed6c5c'],[-14,21,3.5,'#ffef53'],[11,25,2.54,'#ffffce'],[41,23,2.6,'#fffb8f'],[49,23,3.6,'#e65153'],[-51,-4,1.66,'#ffffce']])star(x,z,s,col);
   // A toy knows the bridge by these two scallops in the blue crayon.
   for(let k of [-1,1])rub(()=>{t.moveTo(8.55*k,2);t.lineTo(8.65*k,18.41);t.lineTo(6.11*k,18.37)},'#fef8df',.49);
   // Dappled stone, chipped off where the chalk ran out.
   for(let i=0;i<26000;i++){
     t.fillStyle=['#fbe7c653','#7654462d','#432d4422','#d3927b42'][i%4];
     t.fillRect(rng()*120-60,rng()*120-88,.06+.41*rng(),.058+.18*rng())
   }
   t.fillStyle='#48253f3a';t.fillRect(-43,-68,86,70);
   t.fillStyle='#48253f1f';t.fillRect(-44,-69,88,72)
 });
 chalk.anisotropy=4;
 flatPlate(0,.032,-28,120,120,new T.MeshLambertMaterial({map:chalk}));
 for(let s of S){
   for(let j=-5;j<5;j++){
     paver(60.96*s,j*12-22,1.92,11.947,0xbb6a51,.06);
     paver(j*12+6,-28+60.96*s,11.931,1.92,0xb96352,.06)
   }
   for(let k of S)paver(60.96*s,-28+60.96*k,1.86,1.86,0xbb6a51,.06)
 }
 yield;
 // Weathered fence. Work in a local frame where +Z always faces the garden.
 const nail=0x503939;
 function fence(x,z,w,yaw,broken=false){
   const p=group(g,x,0,z);p.rotation.y=yaw;
   const n=Math.ceil(w/3.01),d=w/n,wood=[0xb56b46,0xb57451,0xbc7953,0xb87149,0xb77853];
   for(let j=0;j<n;j++){
     const u=-w/2+(j+.5)*d,H=29+.29*R(),k=wood[R()*5|0];
     const split=broken&&abs(u+98)<1.4,cut=split?3.78:0;
     cube(p,u,(H+cut)/2,0,d-.044,H-cut,.93,k);
     if(split){
       const qr=new T.Shape();qr.moveTo(-d*.5,cut);qr.lineTo(-d*.5,.09);
       for(let [i,a] of [[-.45,.33],[-.44,1.26],[-.37,1.14],[-.33,2.19],[-.22,1.99],[-.19,2.51],[-.08,2.44],[.1,3.02],[.14,2.71],[.3,2.26],[.35,2.28],[.415,1.21],[.42,1.69],[.47,.12],[.5,.1],[.5,cut]])qr.lineTo(i*d,a);
       qr.closePath();mesh(p,new T.ExtrudeGeometry(qr,{depth:.93,bevelEnabled:false}),k,u,0,-.465);
       cube(p,u,1.6,-.54,3.21,3.52,.092,0x28161d);
       for(let i=0;i<14;i++){
         let X=u+R()*3.48-1.74;
         cube(p,X,.042+.035*R(),.68+1.27*R(),.039+.13*R(),.066,.28+.41*R(),i%3?L:0xffcd82).rotation.y=R()*2
       }
       for(let a of [-1,1])rod12(p,[u+1.22*a,2,.45],[u+.43*a,3.51,.49],.038,0xf0b581);
       rod12(p,[u+.18,3,.452],[u-.29,4.95,.48],.035,A);
       rod12(p,[u-.29,4.95,.48],[u-.07,5.43,.474],.024,A)
     }
     if(j%4===0)cube(p,u+d*.19,11,.47,.042,9+10*R(),.022,0xa66c49);
     for(let a of [5.1,24.4])cube(p,u,a,.896,.153,.16,.076,nail);
     if(broken&&abs(u+98)<23){
       const r=seed8(j*384+7);
       for(let q=0;q<12;q++){
         const lean=.1+r()*.97,a=u+(q-5.5)*.218+(r()-.5)*.078,y=(split?6:0)+r()*15;
         const H=.57+r()*3.78;
         if(split&&y<8)continue;
         const width=.016+r()*.072;
         if(j%4===0&&abs(a-u-d*.19)<.138)continue;
         cube(p,a,y+H*.5,.473,width,H,.026,q%3?0xad6a46:0xd28c62).rotation.z=lean*.021-.013;
       }
     }
   }
   cube(p,0,15.937,-.583,w,25.874,.32,A);
   for(let a of [5.1,24.4]){
     cube(p,0,a,.631,w,1.14,.51,0x965839);
     cube(p,0,a+.596,.632,w,.103,.61,0xce8e61)
   }
   const N=Math.ceil(w/28);
   for(let j=0;j<=N;j++){
     const u=(j/N-.5)*w;
     if(broken&&abs(u+98)<3)continue;
     cube(p,u,15,.72,2.407,30,1.98,0x985639);
     cube(p,u,28.86,.71,2.58,.96,2.24,0x754433);
     cube(p,u,30.08,.69,2.84,.68,2.61,0xdc9b6a)
   }
   cube(p,0,29.45,-.2,w,.52,1.74,0xd79a64)
 }
 fence(-155,0,330,pi*.5,true);fence(155,0,330,-pi*.5);
 fence(0,-165,308,0);fence(-91.5,165,127,pi);
 box(-155,75,0,2,150,332);box(155,75,0,2,150,332);
 for(let s of S)box(0,75,s*165,310,150,2);
 // Side gate. A worn sill, a latch and a narrow view out to the street.
 const Gate=group(g,135,0,164);Gate.rotation.y=pi;
 for(let i of S){
   const x=i*16;
   cube(Gate,x,16.7,0,3.82,33.4,3.41,P);cube(Gate,x,33.63,0,4.28,1.08,4.07,F);
   cube(Gate,x,31.6,0,4.1,.62,3.66,M);cube(Gate,x,1.1,0,4.3,2.2,3.8,G)
 }
 for(let i=-4;i<=4;i++){
   const x=i*2.995,Z=22.5-x*x*.023;
   cube(Gate,x,(2.12+Z)*.5,-.028,2.89,Z-2.12,.9,0x237461);
   cube(Gate,x,Z+.13,-.028,2.91,.33,1.023,0x74b688)
 }
 for(let a of [4.43,14.23]){
   cube(Gate,0,a,.56,27.51,1.63,.96,0x419875);
   cube(Gate,11,a,1,4,.69,.42,I);cube(Gate,-11,a,1,4,.69,.42,I)
 }
 cube(Gate,0,9.34,.57,24.81,1.19,.76,0x419875).rotation.z=.329;
 cube(Gate,-12.64,16.42,.92,4.67,.74,.82,I);
 for(let j of [-1,1]){cube(Gate,j*18.5,11,-.91,3.57,22,.51,P);cube(Gate,j*18.5,22.44,-.91,3.57,1.04,1.22,M)}
 for(let side of S){
   for(let u of [10.1,12.6])for(let y of [4.43,14.23])cyl(Gate,side*u,y,1.227,.179,.112,0xb18c53,10).rotation.x=pi*.5;
   for(let y of [4.43,14.23])cyl(Gate,side*13.9,y,1.07,.303,2.82,I,12);
   cube(Gate,side*16,33.95,0,4.71,.4,4.6,0xf5bb62);
 }
 cube(Gate,-11,15.39,.912,1.8,3.44,.44,G);
 ring(Gate,-11,15.12,1.64,.91,.171,0xb28b4c).rotation.x=.22;
 cyl(Gate,-11,16,1.48,.264,.79,Au,12).rotation.x=pi/2;
 for(let i of S){
   const xx=i*5.56;
   cube(Gate,xx,17.66,.51,4.18,.84,.114,0xa5c992).rotation.z=-i*.32
 }
 cube(Gate,0,18.39,.503,3.46,3.46,.128,0xb1d0a3).rotation.z=pi*.25;
 cube(Gate,0,18.39,.621,2.46,2.46,.17,0x317867).rotation.z=pi*.25;
 cube(Gate,0,18.39,.791,1.21,1.21,.18,Au).rotation.z=pi*.25;
 // The gate opens onto the path across the verge to the street.
 for(let i=0;i<6;i++)for(let j=0;j<2;j++)paver(129.52+j*10.96,157.95-13.84*i,10.88,13.79,0xd7b890,.063);
 yield;
 // Reverse facade. The owner grew roses by the kitchen, and used the
 // chimney wall to support the pear espalier.
 B(44,23.67,204.8,144,47.4,79.63,0xeb8765,true);
 for(let j=1;j<=12;j++)B(44,3.42*j,164.93,143.94,.25,.39,0xd17156);
 for(let x of [-27,115])B(x,23.4,164.37,2.36,46.8,2.19,E);
 B(44,3,164.41,144.56,6,1.38,brick);B(44,6.41,164.17,145,1.28,2.21,F);
 for(let i of [0,1]){
    B(44,46+i*2,205,150+i,2.36,84,E);
    B(44,46.7+i*2,162.91,151,.68,.73,i?Um:P)
 }
 for(let s of S){
   panel25(g,5,44,61.6,205+s*21.7,150.61+.177*s,2.47,50.74,roof).rotation.x=s*.527;
   for(let j=0;j<11;j++){
     const a=2+j*4.06;
     B(44,75.22-a*.582,205+s*a,151.43+.084*s,.81,1.56,j%2?0xba4849:0xc8534b).rotation.x=s*.527
   }
   for(let x of [-30.5,118.5])B(x,61.6,205+s*21.7,2.6+.076*s,3.06,50.9,E).rotation.x=s*.527
 }
 B(44,48.1,161.43,151.77,1.57,1.88,G);
 c(44,75.66,205,1.48,152,0xde6852,14).rotation.z=pi/2;
 B(82,71,213,12,34,11,brick);B(82,88,213,14,2.1,13,E);
 for(let y=73;y<87;y+=3)B(82,y,213,12.2,.37,11.21,0xf48f6a);
 for(let x of [-3,84]){
   pane17(g,x,24,164.05,24,21,P,E);
   box(x,12.5,162.21,28,1.72,3.52)
 }
 for(let x of [-21,109]){
   c(x,24,161.94,.72,48,0xcd6d36);
   for(let y of [3,22,41])c(x,y,161.94,.879,1.06,A);
   line([x,1,162],[x,.6,157.8],.67,0xcd6d36)
 }
 // A Dutch door and its brick step.
 B(40,18.6,163.57,21.31,37.23,2.92,E,true);
 B(40,18.02,161.96,18.03,36.04,.81,G);
 for(let x of [35.94,44.06]){
   B(x,10.37,161.48,7.26,14.22,.414,P);
   panel25(g,9,x,27.44,161.39,7.19,13.22,0);
   for(let y of [25,29.76])B(x,y,161.17,7.47,.42,.57,E)
 }
 B(40,19,161.18,18.15,.49,1.06,M);o(46.83,16,160.94,1,.93,1.01,Au);
 B(40,37.61,163.28,24.41,1.79,4.81,E);B(40,38.8,163.18,24.9,.62,5.29,G);
 B(40,.783,160.44,24,1.58,8.38,0xb8654e,true);B(40,1.62,160.4,24.4,.21,8.7,0xf2bf86,true);
 B(40,.39,154.04,24,.79,4.4,0xb8654e,true);B(40,.8,154.02,24.22,.11,4.58,0xf2bf86,true);
 for(let x of [23,57]){
   B(x,25,162.77,2.42,4.88,3.26,G);
   c(x,25,160.37,1.53,3.39,glow,8,1.12);
   c(x,27.28,160.37,.73,1.23,G,8,2.19);
   c(x,23.21,160.37,1.41,.55,G,8);
   for(let j=0;j<4;j++){
     let a=.75+j*pi*.5;line([x+1.1*sin(a),23.29,160.37+1.1*cos(a)],[x+1.53*sin(a),26.74,160.37+1.53*cos(a)],.117,G)
   }
 }
 for(let i=0;i<7;i++)for(let j=0;j<3;j++)paver(40+11.98*(i-3),156-10.3*j,11.9,10.2,(i+j)%2?0xe8b08f:0xffd398,.09);
 // The garden path winds to the edge of the castle apron, then forks
 // towards the side gate. No curbs across the toy vehicle route.
 function stone(x,z,u,v,a,k,lift=0){
   const m=c(x,-.172+lift,z,u,.61,k,16,u+.32);m.scale.z*=v/u;m.rotation.y=a;shade(x,.007,z,3.1*u,2.9*v,.4)
 }
 for(let j=0;j<11;j++){
   let u=(j+.5)/11;
   stone(39*u-2.7*sin(u*6.28),34+96*u,8.6+.55*R(),3.96+.14*R(),-.17*R(),j%3?0xf5cea2:0xddb491)
 }
 for(let i=0;i<9;i++)stone(46+9.06*i,119-26*sin((i+.15)*.19),4.28,6.21,.12+R()*.22,0xf1ca95,i===0?-.059:0);
 yield;
 // The red handcart. A child's wagon with peeling decoration, a worn
 // wooden load bed and room enough for Astro under both axles.
 const wx=47,wz=-111;
 const cart=group(g,wx,0,wz);
 const b=(x,y,z,w,H,d,k,r=0)=>r?roundBox(cart,x,y,z,w,H,d,k,r):cube(cart,x,y,z,w,H,d,k);
 const W=(x,y,z,r,H,k,n=21)=>{const m=cyl(cart,x,y,z,r,H,k,n);m.rotation.x=pi/2;return m};
 shade(wx,.004,wz,30,17,.69);
 b(0,4.27,0,18.36,.67,8.13,Red,.23);box(wx,4.281,wz,18.36,.68,8.13);
 for(let j=-3;j<=3;j++)b(0,4.68,j*1.07,17.44,.156,1.03,j%2?L:0xd9935b,.047);
 for(let s of S){
   W(6.14*s,2.11,0,.24,10.22,I,10);
   box(wx+6.14*s,2.1,wz,.51,.51,9.42);
   b(s*8.897,5.77,0,.475,3.28,8.15,Red,.144);
   box(wx+s*8.897,5.77,wz,.44,3.28,8.15);
   b(s*8.897,7.46,0,.593,.35,8.45,0xf65439,.14);
   b(0,5.77,s*3.92,17.78,3.28,.48,0xb71f33,.159);
   box(wx,5.77,wz+s*3.92,17.78,3.27,.49);
   b(0,7.46,4*s,18.15,.35,.59,0xf65439,.135);
   for(let a of [0,1])b(0,6.53+a*.334,4.174*s,17.41,.098,.052,a?0xffca6e:E);
   for(let k of S){
     const x=k*6.14;
     b(x,3,3.14*s,.81,1.97,.77,I);
     W(x,2.14,5.017*s,2.14,1.02,0x2c2733,22);
     W(x,2.14,5.523*s,1.57,.125,E);
     W(x,2.14,5.61*s,1.16,.18,0xdb4733);
     W(x,2.14,5.76*s,.53,.26,I,14);
     W(x,2.14,5.91*s,.29,.13,0xc2d1dc,10);
     box(wx+x,2.02,wz+5.07*s,3.72,4.08,1.37);
     for(let r of [-1,0,1])W(k*8.38,5.5+r*.9,4.17*s,.115,.113,0xe7c161,9)
   }
   const emblem=group(cart,0,5.52,4.182*s);
   emblem.rotation.y=s<0?pi:0;
   cyl(emblem,0,0,.03,1.01,.096,Um,28).rotation.x=pi/2;starStamp(emblem,0,0,.094,.79,Au);
   for(let q of S)for(let i=0;i<3;i++){
     const w=2.71-.58*i;
     cube(emblem,(1.26+w*.5)*q,.36-.364*i,.055,w,.204,.087,E)
   }
 }
 b(9.39,3.84,0,1.05,.92,2.58,I,.096);
 for(let s of S){
   rod12(cart,[9.54,3.91,.89*s],[11.68,6,.39*s],.143,I);
   rod12(cart,[14.89,11.5,.13*s],[15.78,13.11,1.53*s],.197,I);
   rod12(cart,[15.78,13.11,1.53*s],[16.49,14.24,1.53*s],.197,I)
 }
 rod12(cart,[11.61,5.89,0],[14.9,11.56,0],.42,I);
 W(16.49,14.24,0,.32,3.3,I);
 W(16.49,14.24,0,.378,2.28,Red);
 for(let i=0;i<7;i++)box(wx+9.58+i,4.2+i*1.38,wz,1.15,1.61,i>4?3.36:1.19);
 // The gardener has been gathering seeds to replant behind the keep.
 for(let [x,z,k] of [[-5.39,-1.2,0xd77943],[-1.66,.03,P]]){
   cyl(cart,x,6.11,z,1.77,2.72,k,20,1.31);
   cyl(cart,x,7.33,z,1.88,.61,k,20);
   cyl(cart,x,7.67,z,1.55,.084,A,20);
   box(wx+x,6.1,wz+z,2.83,3.02,2.88)
 }
 yield;
 // The little chalk box. A picture of a moon and two towers on the lid.
 const sketch=group(g,-32,.05,27);
 cube(sketch,0,.17,0,3.44,.34,2.29,0x206b79);
 box(-32,.23,27,3.42,.39,2.26);
 for(let j=0;j<5;j++){
    cyl(sketch,-1.23+j*.61,.443,.02,.245,1.97,[0xff8fa1,0xfff1c8,0x337cdc,0x5fe0df,0xffdd4f][j],13).rotation.x=pi/2
 }
 for(let s of S){
   cube(sketch,1.67*s,.429,0,.126,.671,2.352,0x148a94);
   cube(sketch,0,.413,s*1.11,3.24,.6,.138,0x3084a3);
   cube(sketch,0,.516,s*1.188,3.18,.127,.026,Au)
 }
 const lid=group(sketch,0,.72,-1.11);lid.rotation.x=-.51;
 cube(lid,0,1.14,-.06,3.44,2.28,.12,0x206b79);
 cube(lid,0,1.14,.013,3.21,2.04,.028,0xffedba);
 cyl(lid,.02,1.81,.04,.244,.021,Au,18).rotation.x=pi/2;
 for(let k of S){
   cube(lid,k*.82,.745,.074,.52,.97,.056,0x437bbf);
   for(let j of S)cube(lid,k*.82+j*.159,1.47,.081,.405,.732,.06,roof).rotation.z=j*.438;
   cube(lid,k*.82,.861,.12,.16,.331,.022,E)
 }
 cube(lid,0,.51,.106,1.42,.5,.038,0x437bbf);
 cube(lid,0,.405,.142,.25,.31,.023,E);
 shade(-32,.009,27,6.8,5,.4);
 c(-29,.334,27.87,.274,1.13,0x4dcaef).rotation.set(0,1.11,1.57,'YXZ');
 box(-32,1.05,25.45,3.44,2.29,1.12);
 // Thin leaf blades, radiating petals and rosettes. Keep the apron clear.
 const blade=new T.BufferGeometry();
 blade.setAttribute('position',new T.Float32BufferAttribute([0,0,0,-.89,.055,.474,0,.4,.51,.89,.055,.474,0,-.13,1],3));
 blade.setIndex([0,1,2,0,2,3,1,4,2,3,2,4]);blade.computeVertexNormals();
 // Curve the broad leaves that frame the low camera at the gap. Short
 // ground blades keep their cheap four-triangle hull.
 const broad=new T.BufferGeometry(),lp=[],li=[],lc=[];
 for(let j=0;j<=8;j++){
   let f=j/8,a=sin(f*pi),b=.068*a-.19*f*f;
   for(let k=-1;k<=1;k++){
     const q=(.73+f*.38)*a**.72;
     lp.push(k*q,b+(k?.092*sin(f*8+k):.248)*a,f);
     let shade=(.81+.15*f)*(k===0?1.13:k===1?1.02:.87);
     lc.push(shade,shade,.96*shade);
     if(j>0&&k>=0){let n=lp.length/3-1;li.push(n-4,n-1,n,n-4,n,n-3)}
   }
 }
 broad.setAttribute('position',new T.Float32BufferAttribute(lp,3));broad.setIndex(li);broad.computeVertexNormals();
 broad.setAttribute('color',new T.Float32BufferAttribute(lc,3));
 function leaf(x,y,z,a,r,l,w,k){
    const m=mesh(g,(l>2.75||x< -136&&w>.25||w>.24&&l<1.6&&y<.11)?broad:blade,k,x,y,z);m.scale.set(w,l*.51,l);m.rotation.set(-r,a,0,'YXZ')
 }
 function posy(x,y,z,s,k){
   const b=x+.37*s,a=y+3.15*s;
   line([x,y,z],[b,a,z],.074*s,0x3f7c37);
   for(let j=0;j<5;j++)leaf(x,y,z,j*2.39,.53+.43*R(),2.1*s,.54*s,j%2?0x478a32:0x82aa39);
   line([b,a,z],[b,a-.87*s,z],.081*s,0x3f7c37);
   const phi=R()*tau,u=sin(phi),v=cos(phi),w=R()*.57;
   for(let j=0;j<8;j++)leaf(b,a,z,j*.785,.21+u*w*cos(j*.785)+v*w*sin(j*.785),.926*s,.45*s,k);
   o(b,a+.134*s,z,.376*s,.26*s,.376*s,0xffb02c,8)
 }
 function row(x,z,w,d,n,cols,s=1,y=0){
   for(let i=0;i<n;i++){
     const k=(i+.5)/n-.5;
     posy(x+w*k+(R()-.5)*1.9,y,z+d*k+(R()-.5)*1.9,s*(.81+.48*R()),cols[i%cols.length])
   }
 }
 const hedge=forest25.hedge();
 function bush(x,z,s){
    for(let j=0;j<4;j++){
      let a=2.399*j;
      o(x+s*.43*sin(a),s*(.32+.115*j),z+s*.36*cos(a),s*.72,s*.58,s*.63,hedge,12)
    }
    box(x,.44*s,z,s*1.18,s*.88,s*.99);
    shade(x,.01,z,s*2.97,s*2.3,.53)
 }
 const cream=[0xfffbce,0xffcc40,0xffece2],pink=[0xffad82,0xff5b73,0xffedc3];
 const grove=[[-194,-116,1.08,1.16],[206,-164,1.31,1.22],[172,183,.98,1.14],[-35,-212,1.27,.91],
  [-108,-221,.87,1.21],[62,-189,.98,.86],[-174,202,1.33,1.18],[-206,60,1,1.19],[212,8,1.02,1.13]];
 for(let [x,z,s] of [[stage50()>=4?-129:-111,stage50()>=4?32:9,1.29],[101,47,.96],[-101,-123,1.19],[-83,124,.89],[109,-97,1.24]]){
   grove.push([x,z,s,s]);
   box(x,19*s,z,9.18*s,38*s,9.11*s);
   shade(x-5*s,.006,z,85*s,69*s,.59);shade(x,.017,z,28*s,26*s,.72);
   for(let j=0;j<8;j++){
      let a=j*2.399,u=sin(a)*s,v=cos(a)*s;
      line([x+u*2,6.44*s,z+v*2],[x+u*5,1.96*s,z+v*5],1.52*s,0x915535);
      line([x+u*5,1.96*s,z+v*5],[x+u*10,-.29,z+v*10],1.068*s,0x915535);
      for(let k=0;k<3;k++)leaf(x+8.6*u,.2,z+8.6*v,a+(k-1)*.721,.312+k*.22,2.28*s,.79*s,k%2?0x4c7b34:0x74ab42);
   }
   yield
 }
 forest25.skyline(live,grove);
 for(let [x,z,w,d,s] of [[-145,-44,0,158,8],[-45,-153,159,0,9],[85,-152,75,0,11],[stage50()>=5?152:144,-43,0,190,stage50()>=5?3.6:8],[-126,153,35,0,8]]){
   const n=Math.ceil(max(w,d)/(1.88*s));
   for(let j=0;j<n;j++){
     const u=(j+.5)/n-.5;
     bush(x+w*u,z+d*u,s*(.86+R()*.34))
   }
   const v=x===-144?11:x===144?-10:0,b=z< -135?11:z>140?-11:0;
   row(x+v,z+b,w,d,Math.ceil(max(w,d)/4.3),x<0?cream:pink,1.23);yield
 }
 row(-150,78,0,26,7,cream);row(-147,117,0,15,5,pink,1.19);
 // Two weathering planter boxes under the rear windows and a bay of ferns.
 for(let x of [-3,84]){
   B(x,2,156,26,4,9,0xa75a3a,true,.39);
   B(x,4,156,26.5,.79,9.59,0xce7951,false,.23);
   B(x,4.407,156,25.1,.18,8.16,A);
   for(let u of [-11,0,11])B(x+u,1.95,151.44,1.39,3.89,.32,L);
   row(x,156,21,0,9,pink,1.5,4.5)
 }
 // Yellow foxgloves bend over the damage but leave a clear way through.
 for(let [x,z] of [[-151,90],[-151,108],[-147,86],[-149,114],[-147,111],[-150,119]]){
   let s=.75+R()*.42;
   line([x,0,z],[x+1.14,9.4*s,z],.129,0x487f38);
   for(let j=0;j<9;j++){
     let a=j*2.39,u=sin(a),v=cos(a),y=j*.57*s;
     leaf(x+.055*j,y,z,a,.62,3.27*s,.81*s,0x4d8937);
     const col=j%2?0xffbc3e:0xffdc7e, bud=group(g,x+.73+u*.42,4.79*s+y,z+v*.42);
     bud.rotation.set(-.93,a,0,'YXZ');
     cyl(bud,0,.153*s,0,.262*s,.67*s,col,12,.46*s);
     cyl(bud,0,-.342*s,0,.46*s,.37*s,col,12,.584*s);
     cyl(bud,0,-.528*s,0,.466*s,.024*s,0xc57526,12);
     for(let l=0;l<3;l++){
       const tip=mesh(bud,unit27(7,5),col,.395*s*sin(l*tau/3),-.53*s,.395*s*cos(l*tau/3));
       tip.scale.set(.236*s,.142*s,.236*s)
     }
   }
   o(x+1.14,9.64*s,z,.442,.732,.44,Au)
 }
 yield;
 // Grass thickens towards the fence. The route between the slat and
 // the bridge remains visible even from a low third-person camera.
 for(let i=0;i<493;i++){
   let x=R()*302-151,z=R()*318-159;
   if(stage50()>=4&&x< -41&&x> -134&&z> -72&&z< -4||stage50()>=5&&x>38&&x<142&&z> -66&&z<1||x< -132&&z>86&&z<110||abs(x)<63&&z<34&&z> -91||z>119&&x> -17&&x<102||z>74&&x>106||
     x>32&&z>81&&z<120||z>34&&x> -.2&&abs(x-39*((z-34)/96))<13)continue;
   let s=abs(x)>135||z< -130?1.75:.58+R()*.6;
   for(let j=0;j<4;j++)leaf(x,0,z,j*2.4,.52+R()*.8,(.43+R()*.67)*s,.13*s,j%2?0x70a334:0x558b39);
   if(i%13===0)posy(x+.54,0,z,.46,cream[i%3])
 }
 // A few aged oak leaves have blown across the path. When towed home
 // the cart left a parallel pair of pale ruts in the grass.
 for(let [x,z,rad,count] of [[-87,81,21,8],[41,91,26,7],[62,-93,23,8],[-121,10,16,9],[-146,98,7,4]]){
    for(let j=0;j<count;j++){
       const a=R()*tau,r=R()*rad,d=x+r*sin(a),v=z+r*cos(a),s=.64+R()*.7;
       if(abs(d)>152||abs(d)<63&&v> -91&&v<35||x===41)continue;
       const u=R()*6.28,col=j%3===1?0xcca744:0xda834c;
       for(let i of [-1,0,1])leaf(d,.059,v,u+i*.6,.079,s*(i===0?1.37:1.09),s*.284,col);
       line([d-.36*sin(u),.069,v-.36*cos(u)],[d+.53*sin(u),.097,v+.53*cos(u)],.027,A)
    }
 }
 for(let y of S){
   for(let j=0;j<9;j++){
     const t=j/8,z=-111+y*5.1+t*t*7.1;
     B(56.9+j*3.984,.011,z,4.119,.018,.26,0x9bb546).rotation.y=-t*.427;
     B(56.9+j*3.984,.009,z+.3,4.119,.014,.265,0xb4c767).rotation.y=-t*.427
   }
 }
 // One copper and one blue visit the foxgloves and window box. The body
 // leads each banking turn. At rest the wings fold almost all the way up.
 function visitor(x,y,z,s,phase,col){
    const root=group(live,x,y,z),form=new T.Group(),pair=[];
    root.scale.setScalar(s);
    const shape=(target,x,y,z,a,b,d,k,n=8)=>{
      const m=mesh(target,unit27(n,6),k,x,y,z);m.scale.set(a,b,d);return m
    };
    shape(form,0,0,.024,.069,.072,.33,I);
    shape(form,0,.01,-.22,.081,.082,.087,Um);
    for(let d of S){
      rod12(form,[0,.03,-.204],[d*.119,.153,-.374],.011,I);
      shape(form,d*.119,.153,-.374,.021,.021,.021,I,6);
      let p=new T.Group();
      for(let j of S){
         let a=j===1?.304:.393,b=j===1?.278:.38,v=j===1?.16:-.149;
         const l=shape(p,a*d,0,v,b,.046,.251,I,12),
         f=shape(p,(a-.032)*d,0,v,b*.86,.056,.207,col,12);
         l.rotation.y=f.rotation.y=j*d*-.37;
         for(let k=0;k<3;k++){
           const t=.446+k*.058+.112*(j<0);
           shape(p,d*t,0,v-.124*j+j*k*.08,.034,.056,.034,k===1?F:E,6)
         }
      }
      const wing=batch(p);root.add(wing);pair.push(wing)
    }
    root.add(batch(form));
    h.tick((dt,t,p)=>{
       const near=abs(p.x-x)<54&&abs(p.z-z)<55&&p.y<32;
       root.visible=near;if(!near)return;
       const u=.566*t+phase,slip=sin(u),rise=1-cos(u),open=min(1,rise*3.5);
       root.position.set(x+7.31*slip,y+rise*1.35+open*(.29*sin(t*6)+.24*sin(u*4)),z+2.67*rise);
       root.rotation.set(.16*cos(u),atan2(-7.31*cos(u),-2.67*sin(u)),-.31*slip,'YXZ');
       let flap=open*(.34+.78*sin(t*29+phase))+(1-open)*(1.16+.13*sin(t*4));
       pair[0].rotation.z=-flap;pair[1].rotation.z=flap
    })
 }
 visitor(-142.7,4.89,110,.81,.15,0xf0761d);visitor(84,10.07,151,.88,3.94,0x44c9e3);
 // Foot routes share the same thresholds as their counterparts.
 if(!h.vista54)ivy51(h);
 h.action(-152.98,1,97.5,'Back through the split',()=>travel50('garden','yard'),3.31,()=>player.y<2.46);
 h.action(135,1.1,161.4,'Out to Finch Lane',()=>{put50('gate');travel50('lane','yard')},4.82,()=>player.y<3.21);
 h.action(23,1.17,1.03,'Open the little door',()=>travel50('keep','yard'),3.81,()=>player.z>5999.91&&player.y<3.35);
 // This garden and its replica beyond the kitchen windows see the same block.
 view56(live,'orchard',stage50());yield;
}

// The Little Keep was painted outside in summer, then left out in the rain.
// Four turned turrets, a winged rising sun over the carriage door, and a
// little oak door under the eaves for someone much smaller than the maker.
function* facade51(h){
 const g=h.g,B=cube,R=roundBox,C=cyl,G=group,M=mesh,F=flat,rnd=seed8(90451);
 const rank=stage50();
 const ivory=0xffe1ae,biscuit=0xe5b077,clay=0xab6341,oak=0x804129,grain=0x542731,
  red=0xb42538,scarlet=0xd83435,ruby=0x761e30,ink=0x13213a,deep=0x143a57,
  lapis=0x265289,sea=0x16798a,sky=0x4696a7,brass=0xc88331,gold=0xffbc43,
  gleam=0xffe79b,dusk=0x241833,light=F(0xffeb9a),fire=F(0xffbb42);
 const atlas=lam(0xffffff);
 atlas.map=tex(1024,1024,(c,w,H)=>{
   function mark(x,y,r,k){
     c.fillStyle=k;c.beginPath();c.arc(x,y,r,0,2*pi);c.fill()
   }
   function star(x,y,r,k){
     c.fillStyle=k;c.beginPath();
     for(let j=0;j<10;j++){
       const a=j*pi/5,l=j%2?r*.48:r;
       c.lineTo(x+sin(a)*l,y-cos(a)*l)
     }
     c.closePath();c.fill()
   }
   // Painted wooden blocks on a panel. Ragged brush strokes show through the
   // paint. Two shades of exposed ply around each joint give a shallow recess.
   c.fillStyle='#ae6946';c.fillRect(0,0,w,512);
   for(let j=0;j<8;j++)for(let i=0;i<9;i++){
     let x=128*i-(j%2)*64,y=64*j;
     c.fillStyle=['#ffdfa9','#ffdeb0','#f6cf99','#ffdda3','#fad4a8','#f6cb93'][Math.floor(6*rnd())];
     c.beginPath();c.roundRect(x+1,y+1,126,62,4);c.fill();
     c.fillStyle='#ffeac3';c.fillRect(x+5,y+2,118,3);
     c.fillStyle='#d8a970';c.fillRect(x+4,y+59,120,3);
     for(let n=0;n<26;n++){
       const a=x+5+rnd()*99,b=y+5+rnd()*53;
       c.strokeStyle=n%2?'rgba(255,250,190,.27)':'rgba(169,89,46,.07)';c.lineWidth=1.8*rnd()+.4;
       c.beginPath();c.moveTo(a,b);c.quadraticCurveTo(a+9,b+2.2*rnd()-1.1,a+4+17*rnd(),b+.8);c.stroke()
     }
     if(rnd()<.4)for(let n=0;n<6;n++){
       c.fillStyle='#dbab75';c.fillRect(x+3+rnd()*18,y+57-rnd()*8,2+rnd()*7,1+rnd()*2)
     }
   }
   c.save();c.beginPath();c.rect(0,512,512,512);c.clip();
   c.fillStyle='#5c3329';c.fillRect(0,512,512,512);
   for(let i=0;i<8;i++){
     const x=i*64;
     c.fillStyle=['#96502c','#a2532e','#a7592d','#94452a','#99502b'][i%5];c.fillRect(x+1,512,61,512);
     c.fillStyle='#c07541';c.fillRect(x+2,512,3,512);
     for(let j=0;j<43;j++){
       let y=465+530*rnd(),u=x+7+48*rnd();
       c.strokeStyle=j%2?'rgba(58,29,17,.19)':'rgba(255,187,111,.17)';c.lineWidth=1+rnd()*2;
       c.beginPath();c.moveTo(u,y);c.quadraticCurveTo(u+8*rnd()-4,y+16,u,y+37+35*rnd());c.stroke()
     }
     for(let j=0;j<3;j++){
       let y=526+460*rnd();
       c.strokeStyle='#874229';c.lineWidth=2;c.beginPath();c.ellipse(x+18+25*rnd(),y,3.5,10,.08,0,2*pi);c.stroke()
     }
   }
   c.restore();
   c.save();c.beginPath();c.rect(512,512,512,256);c.clip();
   for(let row=8;row>=-1;row--)for(let i=-1;i<=12;i++){
     let x=512+(i+.5*(row%2))*512/12,y=512+row*32;
     c.fillStyle=['#275380','#215885','#286a89','#234d79','#33668c'][Math.floor(rnd()*5)];
     c.strokeStyle='#112a46';c.lineWidth=3;
     c.beginPath();c.moveTo(x,y-10);c.lineTo(x+42.7,y-10);c.lineTo(x+42.7,y+20);c.quadraticCurveTo(x+21.3,y+52,x,y+20);c.closePath();c.fill();c.stroke();
     c.strokeStyle='#5694aa';c.lineWidth=2;
     c.beginPath();c.moveTo(x+2,y+17);c.quadraticCurveTo(x+21.3,y+45,x+40.7,y+17);c.stroke()
   }
   c.restore();
   // Small, leaded glass panels with the same dawn as the crest.
   c.save();c.beginPath();c.rect(512,768,256,256);c.clip();c.translate(512,768);
   c.fillStyle='#182641';c.fillRect(0,0,256,256);
   for(let j=-2;j<12;j++)for(let i=-1;i<=6;i++){
     let x=i*51.2+j%2*25.6,y=j*25.6;
     c.fillStyle=['#87dbdb','#4ea1be','#306a9c','#296290','#4fbed2'][Math.floor(5*rnd())];
     c.beginPath();c.moveTo(x,y-24);c.lineTo(x+24,y);c.lineTo(x,y+24);c.lineTo(x-24,y);c.closePath();c.fill()
   }
   for(let j=0;j<12;j++){
     const a=j*pi/6;
     c.strokeStyle=j%2?'#ffdc89':'#f69443';c.lineWidth=j%2?4:8;
     c.beginPath();c.moveTo(128,142);c.lineTo(128+94*sin(a),142-94*cos(a));c.stroke()
   }
   mark(128,142,50,'#193b57');mark(128,142,43,'#ffce5e');mark(128,142,37,'#ec6336');star(128,142,32,'#fff4b9');
   c.restore();
   c.fillStyle='#bc303c';c.fillRect(768,768,256,256);
   for(let i=0;i<256;i++){
     c.fillStyle='rgba(80,0,17,'+(.14+.128*cos(i*.087+.71))+')';c.fillRect(768+i,768,1,256)
   }
   for(let x of [778,790,998,1010]){c.fillStyle='#ffc763';c.fillRect(x,768,4,256)}
   star(896,905,78,'#7b1b32');star(896,898,76,'#ffd16a');star(896,898,43,'#fff3cb');
   for(let i=0;i<6;i++)star(817+i*31.5,798,8,'#ffcf65')
 });
 yield;
 // Map a face to its part of the one shared exterior atlas.
 function paint(p,geo,part,x,y,z){
   const [u,v,w,d]=[[0,0,1024,512],[0,512,512,512],[512,512,512,256],[512,768,256,256],[768,768,256,256]][part],uv=geo.attributes.uv;
   for(let i=0;i<uv.count;i++){
     uv.setXY(i,(u+1+(w-2)*uv.getX(i))/1024,1-(v+1+(d-2)*(1-uv.getY(i)))/1024)
   }
   return M(p,geo,atlas,x,y,z)
 }
 const panel=(p,x,y,z,w,d,art=0)=>paint(p,new T.PlaneGeometry(w,d),art,x,y,z);
 const disk=(p,x,y,z,r,d,c,n=18)=>{const o=C(p,x,y,z,r,d,c,n);o.rotation.x=pi/2;return o};
 function shape(p,points,z,d,c){
   const s=new T.Shape();
   for(let j=0;j<points.length;j+=2)s[j?'lineTo':'moveTo'](points[j],points[j+1]);
   s.closePath();return M(p,new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false}),c,0,0,z)
 }
 function arc(r,cy,n=24,dir=1){
   const pts=[];for(let j=0;j<=n;j++){const a=pi*j/n;pts.push(r*cos(a)*dir,cy+r*sin(a))}return pts
 }
 function frame(p,r,cy,th,z,d,c){
   // Cut the jamb and soffit in one piece so that neither end of the
   // curved moulding shares a cap with the next layer at the springline.
   const foot=.075*d;
   shape(p,[r+th,foot,...arc(r+th,cy),-r-th,foot,-r,foot,...arc(r,cy,24,-1),r,foot],z,d,c)
 }
 function arch(p,r,cy,z,c){
   return shape(p,[-r,0,r,0,...arc(r,cy)],z,.11,c)
 }
 function glass(p,x,y,z,size){
   // A deep bay. From the lawn, the room, drapes and fittings move
   // against the near mullions as the player passes the sill.
   const v=G(p,x,y,z);v.scale.setScalar(size);
   arch(v,1.88,3.79,.036,grain);
   arch(v,1.66,3.78,.199,deep);
   frame(v,1.53,3.8,.45,.124,1.04,biscuit);
   frame(v,1.425,3.8,.136,1.063,.234,ivory);
   for(const s of [-1,1]){
     B(v,s*1.203,1.978,.551,.419,3.727,.344,rank===4?sea:ruby);
     B(v,s*1.191,1.299,.736,.503,.112,.107,gold)
   }
   C(v,0,4.516,.521,.041,1.54,brass,6);
   C(v,0,3.662,.536,.334,.589,light,7,.284);
   C(v,0,4.02,.536,.12,.211,brass,7,.442);
   B(v,0,.416,.628,2.64,.536,.514,oak);
   for(let j=-1;j<=1;j++)B(v,j*.446,.914+(j+1)*.065,.593,.374,.446+(j+1)*.13,.353,j?sea:clay);
   for(const s of [-1,1])B(v,s*.544,2.046,1.295,.099,3.756,.135,brass);
   for(const yy of [.198,1.642,3.893])B(v,0,yy,1.413,2.877,.137,.125,gold);
   for(let j of [-1,0,1])B(v,j*.632,4.499,1.261,.083,1.421,.095,brass).rotation.z=-j*.878;
   B(v,0,-.118,.678,4.294,.384,1.489,clay);B(v,0,.071,.771,4.457,.191,1.689,ivory);
   shape(v,[-.18,5.1,.18,5.1,.29,6,-.29,6],1.204,.21,brass)
 }
 function bolt(p,x,y,z,r,c=brass){
   disk(p,x,y,z,r,.085,c,10);B(p,x,y,z+.051,r*1.21,r*.22,.023,grain).rotation.z=rnd()*3
 }
 // Dry stone silhouette is all timber: mitred plank corners and oak plinths.
 function curtain(px,pz,w,a){
   const v=G(g,px,0,pz);v.rotation.y=a;
   const opening=rank>=4&&px>40,western=rank>=4&&px< -40;
   if(opening){
     // The glass wing replaces the southern foot of the east curtain.
     B(v,0,18.297,-1.52,w,16.204,3,biscuit);
     panel(v,0,18.323,.023,w,15.993);
     B(v,7.076,5.053,-1.52,w-14.152,10.284,3,biscuit);
     panel(v,7.076,5.252,.023,w-14.152,10.149);
     const foyer=G(g,0,.152,-33);
     const royal=rank===5,coat=royal?0xffedc7:0x95d1b1,trim=royal?0xffe3b2:0x20675d;
     for(const k of [-1,1]){
       const z=21.5+k*6.778;
       B(foyer,40,5,z,.622,10.129,6.556,coat);
       B(foyer,40,1.275,z,.659,2.57,6.546,trim);
       B(foyer,40,2.727,z,.928,.204,6.526,gold);
       B(foyer,40,.231,z,.835,.441,6.534,deep);
       B(foyer,40,4.019,21.5+k*3.791,1.022,8.073,.647,trim);
       B(foyer,40,4.013,21.5+k*3.799,1.071,8.022,.125,gold);
     }
     B(foyer,40,9.085,21.5,.623,2.175,7,coat);
     B(foyer,40,8.313,21.5,1.14,.633,8.51,deep);
     B(foyer,40,8.703,21.5,1.285,.177,8.874,gold);
     courtFrames55(foyer,false,rank);
     postalHall55(foyer,rank,null);
     B(foyer,25.66,-.159,21.247,28.661,.324,19.624,royal?0xffebc1:0xa65c39);
     B(foyer,25.84,10.335,21.22,28.313,.515,19.157,grain);
     for(let zz of [11.317,27.587])B(foyer,25.843,5.146,zz,28.403,10.384,.467,coat);
     B(foyer,12.169,5.077,21.303,.394,10.3,19.799,trim);
     for(let z of [14.01,17.553,24.413])B(foyer,12.441,5.268,z,.687,10.564,.381,clay)
   }else if(western){
     // A second genuine aperture leads through the covered west arcade.
     // The room outside the window repeats the counter, jars and breakfast set.
     B(v,0,18.024,-1.52,w,26.45-9.7,3,biscuit);
     panel(v,0,18.12,.023,w,16.4);
     for(let [a,b] of [[-27,14.151],[23.941,27]]){
       B(v,(a+b)*.5,4.799,-1.52,b-a,9.7,3,biscuit);
       panel(v,(a+b)*.5,5.07,.023,b-a,9.7);
     }
     const k=G(g,0,.017,-33),coat=rank===5?0xffedc7:0x95d1b1,green=0x13736f;
     for(let s of [-1,1]){
       B(k,-40,5.108,18+s*3.968,.62,10.27,1.936,coat);
       B(k,-40,3.936,18+s*3.296,1.033,7.868,.667,oak);
       B(k,-40,3.961,18+s*3.291,1.073,7.834,.116,gold);
       B(k,-40,.419,18+s*3.281,1.195,.327,.779,ivory)
     }
     B(k,-40,8.794,18,.632,2.038,6,coat);
     B(k,-40,8.113,18,1.138,.647,7.538,deep);
     B(k,-40,8.496,18,1.273,.163,7.842,gold);
     courtFrames55(k,true,rank);
     B(k,-27.377,-.14,19.754,25.206,.332,17.102,rank===5?0xffeaba:oak);
     B(k,-27.37,9.889,19.751,25.42,.757,17.5,grain);
     for(let zz of [11,27.171])B(k,-27.431,4.862,zz,25.16,9.742,.472,coat);
     B(k,-14.517,4.91,19.714,.531,9.911,17.463,green);
     for(let y of [.3,3.608,7.116,8.91])B(k,-14.95,y,19.712,.479,.13,17.327,gold);
     for(let i=-2;i<=2;i++){
       const x=-29+i*3.657;
       B(k,x,1.047,12.741,3.61,1.994,2.409,green);
       B(k,x,2.061,12.704,3.62,.217,2.853,ivory);
       B(k,x,4.786,12.057,3.59,.218,1.117,oak);
       for(let j=-1;j<=1;j++){
         C(k,x+1.069*j,5.282,12.061,.394,.789,j===0?ivory:scarlet,10);
         C(k,x+1.069*j,5.74,12.062,.407,.167,gold,10)
       }
     }
     const tea=G(k,-23,0,23);
     C(tea,0,1.478,0,3.12,.308,oak,18);
     C(tea,0,.714,0,.615,1.428,grain,10);
     for(let i=0;i<4;i++){
       const u=G(tea);u.rotation.y=i*pi/2+.42;
       C(u,0,.437,4.004,.623,.874,green,10);
       C(u,0,.948,4.004,.774,.208,gold,10);
       C(u,0,1.701,1.714,.632,.118,ivory,10)
     }
     C(tea,0,5.345,0,.584,1.27,light,8);
     C(tea,0,7.801,0,.081,4.166,brass,8);
     for(let y of [4.73,5.947])C(tea,0,y,0,.664,.172,gold,8)
   }else{
     B(v,0,13.174,-1.52,w,26.45,3,biscuit);
     panel(v,0,13.27,.023,w,26.1)
   }
   for(let [y,d,t,c] of [[.41,.82,.54,grain],[.9,.25,.64,oak],[1.69,1.31,.4,clay],[2.41,.25,.58,ivory],[14,.42,.38,biscuit],[14.29,.17,.49,ivory],[25.9,.5,.46,clay],[26.42,.62,.72,biscuit],[26.84,.21,.93,ivory]]){
     if(western&&y<10){
       for(let [a,b] of [[-27,14.151],[23.941,27]])B(v,(a+b)*.5,y,t/2-.07*t,b-a-.31*t,d,t*1.14,c)
     }else B(v,opening&&y<10?7.076:0,y,t/2-.07*t,w-.31*t-(opening&&y<10?14.152:0),d,t*1.14,c);
   }
   const n=Math.round(w/5.6);
   for(let i=0;i<n;i++){
     const x=(i+.5)*w/n-w/2;
     B(v,x,27.92,0,3.32,2.01,1.62,biscuit);
     B(v,x,28.95,.04,3.44,.38,1.74,ivory); B(v,x,27.98,.835,2.82,1.69,.086,ivory)
   }
   for(let i=-2;i<=2;i++){
     const x=i*(w-13)*.18;
     glass(v,x,17,.063,1.16);
     if(opening&&i===-2||western&&i===2)continue;
     if(i%2)glass(v,x,5.97,.071,1.05);
     else{
       B(v,x,7.28,.22,1.38,11.58,.73,biscuit);
       B(v,x,7.83,.61,.96,10.61,.23,ivory);B(v,x,13.21,.46,1.6,.43,1.19,clay);
       for(let m of [4,11])bolt(v,x,m,.764,.162)
     }
   }
 }
 if(rank>=3&&!h.sky55){
 curtain(0,-67.76,70,pi);curtain(40.92,-34,54,pi/2);curtain(-40.92,-34,54,-pi/2);
 h.box(0,13.41,-37.86,81.9,26.82,61.12);
 h.box(0,15.63,-34,56,17.47,65.6);
 B(g,0,26.33,-34,81.67,.81,66.63,oak);
 // The battlement walk is above the curtain, visible from the plane.
 for(let j=-2;j<=2;j++)for(let k=-2;k<=2;k++){
   panel(g,15.86*j,26.77,12.83*k-34,15.79,12.74,1).rotation.x=-pi/2
 }
 for(let d of [-1,1]){
   h.box(40.76*d,27.93,-34,1.78,2.38,54.2);
   h.box(21.63*d,27.51,-1.14,15.82,2.86,1.41)
 }
 h.box(0,27.93,-67.59,70,2.38,1.81);
 yield;
 }
 function spire(x,H,z,scale){
   const v=G(g,x,H,z);v.scale.setScalar(scale);
   for(let j=0;j<6;j++){
      const w=(15.57-2.65*j)*scale;
      h.box(x,H+(j+.5)*2.51*scale,z,w,2.51*scale,w)
   }
   C(v,0,0,0,7.7,.45,deep,36,7.31);C(v,0,.26,0,7.99,.22,gold,36,7.72);
   for(const [b,t,l,r] of [[0,.22,8.18,6.54],[.22,1,6.54,.36]]){
     const hh=14.66*(t-b);
     paint(v,new T.CylinderGeometry(r,l,hh,42,1,true),2,0,.31+b*14.66+hh/2,0);
     C(v,0,.33+b*14.66,0,l+.02,.18,deep,42,l+.06)
   }
   C(v,0,3.663,0,6.65,.29,sea,40,6.75);
   C(v,0,14.83,0,.49,.96,gold,16,.94);
   C(v,0,15.64,0,.12,1.17,oak,10);
   ball(v,0,15.85,0,.58,gold)
 }
 function waving(p,x,y,z,dir,size,a=0,post=true){
   const v=G(p,x,y,z);v.rotation.y=a;v.scale.setScalar(size);
   if(!post&&ready50('kip'))for(let i=0;i<3;i++)for(let s of [-1,1]){
     const patch=G(v,3.02+.52*i,-.91,.089*s);patch.rotation.y=s>0?0:pi;
     starStamp(patch,0,0,0,.207,[0x32d3d9,0xfff2bf,0xffbe34][i])
   }
   if(post){C(v,0,-2.12,0,.137,5.79,brass,10);ball(v,0,.78,0,.31,gold)}
   const path=[0,0,1.03,.17,3.68,-.24,5.05,-.18,6.44,.17,4.73,-.94,6.31,-1.97,4.58,-2.2,1.46,-1.94,0,-2.1];
   shape(v,path.map((k,i)=>i%2?k:k*dir),-.055,.11,scarlet);
   for(const m of [-1,1]){
     B(v,.37*dir,-1.008,.064*m,.135,2.077,.036,gold);
     const c=G(v,1.54*dir,-.927,m*.068);c.rotation.y=m>0?0:pi;starStamp(c,0,0,0,.83,gleam)
   }
   for(let y of [-1.94,.02])C(v,0,y,0,.195,.22,gold,10)
 }
 if(rank>=3){
 for(let xside of h.sky55?[-1]:[-1,1])for(let zside of [-1,1]){
   const x=xside*35.22,z=zside*27.27-34,H=zside===1?31:34.9,v=G(g,x,0,z);
   for(let i=-4;i<=4;i++){
     const thick=1.62,w=2*Math.sqrt(7.27**2-(i*thick)**2);
     h.box(x,H/2,z+i*thick,w,H,thick+.005)
   }
   const join=rank>=4&&zside===1,west=join&&xside<0;
   if(join){
     // Retain the rounded tower on the street side, spring its upper
     // cylinder from the conservatory beam and clear the passage below.
     paint(v,new T.CylinderGeometry(7.07,7.07,H-10.551,48,1,true),0,0,(H+10.551)/2,0);
     paint(v,new T.CylinderGeometry(7.07,7.07,10.505,19,1,true,west?-2.254:-1.499,west?3.474:2.275),0,0,5.2985,0);
     if(!west)B(v,4.79,5.16,4.63,.89,10.473,.896,ivory)
   }else paint(v,new T.CylinderGeometry(7.07,7.07,H-.046,48,1,true),0,0,H/2+.023,0);
   for(const [y,b,r,c] of [[.506,1.15,7.54,grain],[1.21,.375,7.6,brass],[2.06,1.38,7.37,clay],[2.87,.29,7.53,biscuit],[3.16,.36,7.42,ivory],[13.91,.45,7.19,clay],[h.sky55?14.275:14.25,.34,7.33,ivory],[H-6.8,.43,7.24,biscuit],[H-5.14,1.24,7.58,deep],[H-5.53,.27,7.67,gold],[H-4.55,.43,7.73,biscuit],[H-4.19,.41,7.95,ivory]]){
     if(join&&y<4)M(v,new T.CylinderGeometry(r,r,b,21,1,false,west?-2.244:-1.5,west?3.465:2.272),c,0,y,0);
     else C(v,0,y,0,r,b,c,48)
   }
   C(v,0,H-6.12,0,7.63,.89,biscuit,48,7.12);
   C(v,0,H-2.41,0,5.64,4.02,deep,32);
   for(let k=0;k<12;k++){
     const r=G(v);r.rotation.y=k*pi/6;
     B(r,0,H-2.88,6.58,2.11,2.24,1.76,biscuit);B(r,0,H-2.93,7.49,1.88,1.9,.11,ivory);
     B(r,0,H-1.77,6.59,2.28,.31,1.87,ivory);
     if(k%2===0)B(r,0,H-2.92,7.59,.55,.55,.113,brass).rotation.z=.785
   }
   for(let i=0;i<4;i++){
     const angle=i*pi/2,front=cos(angle)*zside>0.5||sin(angle)*xside>.5;
     if(!front)continue;
     const u=G(v);u.rotation.y=angle;
     glass(u,0,H-14.71,7.11,1.23);
     if(zside===1&&i===0){
       const n=G(u,0,5.08,7.18);
       // The colours of the two found families round the gate.
       C(n,0,8.19,0,.16,4.98,brass,10).rotation.z=pi/2;
       for(const d of [-1,1])ball(n,d*2.49,8.19,0,.237,gold);
       const geo=new T.PlaneGeometry(4.16,7.42,8,3);
       const pv=geo.attributes.position;
       for(let j=0;j<pv.count;j++){
         let a=pv.getX(j),b=pv.getY(j);
         pv.setXYZ(j,a,b-(b< -3?.55*(2.08-abs(a)):0),.16*sin(a*3)+.11*b*.14)
       }
       geo.computeVertexNormals();paint(n,geo,4,0,4.43,.15)
     }else if(!join)glass(u,0,5.31,7.09,1.05)
   }
   const rise=zside>0?.98:1.12;
   spire(x,H-.45,z,rise);waving(g,x,H+rise*16+3.51,z,1,1,-.33);
   h.shade(x,0,z,22.2,22.2,.63);
   yield
 }
 // The steep roof and the dormer of the lookout above the lower curtain.
 B(g,0,27.91,-32,42,2.47,31,clay);
 for(const d of [-1,1]){
   const a=G(g);a.rotation.y=d>0?0:pi;
   const r=G(a,0,28.81,-32*d+16.23);r.rotation.x=.46365;
   panel(r,0,0,-9.056,44.51,18.164,2).rotation.x=-pi/2;
   B(r,0,-.32,-9.056,44.47,.6,18.14,deep);
   B(r,0,-.19,0,44.57,.3,.31,gold)
 }
 C(g,0,36.92,-32,.48,44.77,lapis,14).rotation.z=pi/2;
 for(const d of [-1,1]){
   const a=G(g,d*21.73,28.21,-32);
   a.rotation.y=d*pi/2;
   shape(a,[-16,0,0,8.09,16,0],-.46,.49,oak)
 }
 for(let i=-5;i<=5;i++){
   const H=37.18-1.49*abs(i);
   h.box(0,(26.8+H)*.5,-32+i*2.953,43.55,H-26.8,2.954)
 }
 // The tower sprouts from the rear slope of the existing lookout. Retain
 // the ridge, four little caps and original solar arch at all three stages.
 if(stage50()>=2){
   const x=0,z=-48,H=55;
   const q=G(g,x,0,z);
   paint(q,new T.CylinderGeometry(8.81,9.61,24.04,40,1,true),0,0,38.87,0);
   for(let [y,r,t,k] of [[32.27,9.72,.68,brass],[33.22,9.61,.99,biscuit],[39.04,9.47,.71,sea],[39.52,9.56,.26,ivory],[47.21,9.3,.46,clay],[48.08,9.78,1.13,biscuit],[49,10.51,.71,ivory],[49.55,10.92,.44,deep],[49.91,11,.26,gold]])C(q,0,y,0,r,t,k,40);
   C(q,0,52.5,0,8.44,5.01,deep,40);
   for(let j=0;j<10;j++){
     const r=G(q);r.rotation.y=j*pi*.2;
     if(j%2===0)glass(r,0,40.3,9.18,1.073);
     else{
       const crest=G(r,0,43.4,9.21);
       panel(crest,0,0,0,3.47,5.95,4);
       C(crest,0,3.04,.11,.13,4.1,brass,10).rotation.z=pi/2;
       for(let s of [-1,1])ball(crest,2.05*s,3.04,.11,.216,gold)
     }
     B(r,0,47.75,9.63,1.28,2.57,1.08,clay).rotation.x=.57;
     B(r,0,51.16,10.17,5.92,2.18,.69,sea);
     B(r,0,52.38,10.17,6.23,.37,.93,gold);
     B(r,0,51.22,10.56,1.22,1.22,.16,brass).rotation.z=pi/4;
     B(r,0,51.22,10.69,.83,.83,.16,gleam).rotation.z=pi/4;
     B(r,2.94,52.41,9.26,.53,5.13,.53,ivory);
     B(r,2.94,52.43,9.26,.81,.58,.81,brass);
     B(r,0,53.67,8.22,4.1,2.16,.14,light);
     B(r,0,53.67,8.35,.21,2.22,.24,oak)
   }
   spire(x,H,z,1.36);waving(g,x,80.1,z,1,1.45,-.26);
   h.box(0,40.78,z,16.71,28.37,16.71);

   yield
 }
 }
 // First a western gable, then a twin overlooking the opposite garden.
 // Eaves meet at the front gable. The three small lamps face the street.
 if(rank>=3)for(let x of rank>=4&&!h.sky55?[-20.41,20.41]:[-20.41]){
   const z=-8.51;
   const p=G(g,x,26.51,z);
   B(p,0,6.12,0,13.42,12.44,14.01,clay);
   for(let d of [-1,1]){
     const v=G(p,0,0,7.03*d);v.rotation.y=d<0?pi:0;
     panel(v,0,6.24,.041,13.31,12.37,0);
     for(let j of [-1,1])glass(v,3.17*j,3.07,.11,1.09);
     shape(v,[-6.7,12.36,0,19.33,6.7,12.36],-.27,.4,biscuit);
     disk(v,0,14.35,.17,1.96,.34,deep,24);disk(v,0,14.35,.368,1.62,.26,gold,24);
     disk(v,0,14.35,.54,1.34,.19,sea,24);starStamp(v,0,14.35,.7,1.03,gleam);
     for(let y of [1.68,11.78]){
       B(v,0,y,.33,13.77,.73,.73,scarlet);
       B(v,0,y+.36,.473,13.9,.21,.91,gold)
     }
     for(let s of [-1,1]){
       B(v,6.027*s,6.43,.27,.55,11.83,.65,oak);
       B(v,3.72*s,15.52,.67,10.86,.69,.73,ivory).rotation.z=-.821*s
     }
   }
   for(let d of [-1,1]){
     const wall=G(p,6.74*d,0,0);wall.rotation.y=d*pi/2;
     panel(wall,0,6.27,.019,13.86,12.38,0);
     for(let s of [-1,1])glass(wall,s*3.05,3.16,.103,1.03);
     B(wall,0,2.28,.22,14.17,.36,.48,ivory);
     const r=G(p,3.83*d,15.46,0);r.rotation.z=-.821*d;
     B(r,0,0,0,11.72,.74,16.17,deep);
     for(let j=-3;j<=3;j++){
       B(r,j*1.609,.47,0,1.615,.27,16.3+(j%2?.14:0),j%2?red:scarlet).rotation.z=.16*d
     }
     B(r,d*5.66,.33,0,.48,.51,16.64,gold)
   }
   C(p,0,19.99,0,.45,16.77,gold,13).rotation.x=pi/2;
   for(let d of [-1,1])ball(p,0,19.99,8.37*d,.58,brass);
   B(p,0,2.68,8.05,13.72,.56,2.22,oak);B(p,0,3.02,8.91,13.83,.12,.66,gold);
   for(let i=-6;i<=6;i++)B(p,i*1.018,3.92,9,.27,1.95,.28,brass);
   B(p,0,4.89,8.99,13.39,.31,.37,ivory);
   for(let i of [-1,0,1]){
     C(p,5.69*i,5.31,9,.28,.64,fire,8);C(p,5.69*i,5.69,9,.11,.26,lapis,8,.46)
   }
   h.box(x,32.78,z,13.52,12.61,14.09);h.box(x,29.25,z+8,13.72,.65,2.22);
   for(let j=-3;j<=3;j++)h.box(x+j*1.95,39.02+(3-abs(j))*1.14,z,1.964,(3-abs(j))*2.28+1.92,15.89);
   yield
 }
 // The court grows over the old battlement walk, retaining the west bedroom.
 // Its two galleries run along the outer roof to the blue lantern towers.
 function foliage(p,x,y,z,a,b,d,k){
   const o=M(p,unit27(8,5),k,x,y,z);o.scale.set(a,b,d);return o
 }
 function boxGarden(p,x,y,z,w){
   const v=G(p,x,y,z);
   B(v,0,0,0,w,.89,1.49,0x8d3b34);B(v,0,.42,.07,w+.29,.31,1.73,brass);
   B(v,0,-.31,.76,w-.45,.12,.16,gleam);
   const rows=Math.ceil(w/1.55);
   for(let i=0;i<rows;i++){
     const start=(i+.5)*w/rows-w*.5;
     foliage(v,start,.83,.12,.99,.67,.9,[0x2f855a,0x548d45,0x275a46][i%3]);
     foliage(v,start+.2,.26,.88,.38,i%2?.57:1.13,.33,0x20684f);
     foliage(v,start-.29,1.29,.47,.42,.44,.42,i%2?0xffbc35:0xef5349)
   }
 }
 if(rank>=4){
   for(let side of h.sky55?[-1]:[-1,1]){
     const x=side*29.66,z=-25.39;
     const v=G(g,side*30.12,0,-38.6);v.rotation.y=side*pi/2;
     B(v,0,28.56,0,38.1,3.92,14.36,clay);
     B(v,0,30.25,0,38.54,.84,14.94,ivory);
     B(v,0,30.81,0,38.34,.36,14.68,deep);
     for(let i=-2;i<=2;i++){
       const b=G(v,7.36*i,31,6.89);
       frame(b,2.85,6.02,.56,-.8,.93,biscuit);
       frame(b,2.74,6.02,.13,-.12,.36,gold);
       B(b,0,1.67,.07,6.13,.4,.44,ivory);
       for(let j=-2;j<=2;j++)B(b,j*1.12,.83,0,.26,1.69,.26,brass);
       for(let k of [-1,1]){
         B(b,3.12*k,.467,-.34,.87,1.031,1.35,scarlet);
         B(b,3.12*k,6.03,-.35,.88,.56,1.31,gold)
       }
       C(b,0,7.99,-.67,.31,1.36,light,8,.58);
       C(b,0,8.72,-.67,.56,.28,brass,8)
     }
     for(let i=-3;i<=3;i++)B(v,5.93*i,35.3,-6.47,.61,9.62,.65,biscuit);
     for(const [H,W,D,T,col] of [[40.21,38.8,14.7,.77,deep],[40.72,39.05,15.3,.42,gold],[41.05,39.14,15.66,.36,sea]])B(v,0,H,0,W,T,D,col);
     for(let j of [-1,1]){
       const r=G(v,0,43.39,3.87*j);r.rotation.x=j*.519;
       B(r,0,-.22,0,38.65,.38,9,deep);
       for(let l of [-1,1])panel(r,9.7*l,.04,0,19.37,8.99,2).rotation.x=-pi/2
     }
     B(v,0,45.69,0,39.57,.44,.61,gold);
     h.box(30.12*side,35.63,-38.6,14.94,17.76,38.51);
     boxGarden(g,20.41*side,30.15,1.161,10.7);
     // Brackets carry the high side banners clear of the carved stonework.
     const s=G(g,side*40.72,0,-37.91);s.rotation.y=side*pi/2;
     C(s,0,31.12,1.53,.21,9.3,brass,10).rotation.z=pi/2;
     for(let j of [-1,1]){
       ball(s,j*4.63,31.12,1.53,.36,gold);
       rod12(s,[j*3.46,30.98,1.54],[j*3.46,26.07,.07],.17,oak)
     }
     panel(s,0,25.79,1.54,7.46,10.59,4);
     shape(s,[-3.74,20.56,0,17.82,3.74,20.56],1.36,.2,scarlet);
     // A turned wood oriel has a faceted glass lantern and a gilded eave.
     const t=G(g,x,0,z);
     C(t,0,42.27,0,6.39,9.51,biscuit,20);
     for(const [y,r,b,col] of [[42.83,6.88,.77,deep],[43.26,6.96,.33,gold],[45.07,6.67,.71,clay],[45.74,6.94,.69,ivory],[46.22,7.32,.36,gold],[50.83,6.9,.48,brass],[51.41,7.54,.79,deep]])C(t,0,y,0,r,b,col,20);
     C(t,0,48.89,0,5.75,4.39,deep,20);
     for(let i=0;i<10;i++){
       const a=G(t);a.rotation.y=i*.2*pi;
       B(a,0,48.83,5.82,2.44,3.14,.15,light);
       B(a,0,48.87,5.94,.17,3.23,.16,brass);
       B(a,0,48.87,6.02,2.52,.16,.14,brass);
       C(a,1.91,48.59,5.89,.34,4.59,ivory,8);
       B(a,0,44.15,6.42,1.04,1.04,.29,brass).rotation.z=pi/4
     }
     h.box(x,48.18,z,12.85,7.37,12.85);
     spire(x,51.84,z,.956);waving(g,x,70.04,z,side,1.05,.12*side);
     yield
   }
   if(h.sky55)return;
   // A rooftop garden fountain shares the drawbridge's axis. Its running 
   // water is visible through the gatehouse balusters or from a toy plane.
   B(g,0,28.02,-7.83,27.45,2.97,13.63,biscuit);
   B(g,0,29.703,-7.83,27.62,.36,13.82,0xdba670);
   h.box(0,28.298,-7.83,27.42,3.17,13.83);
   const court=G(g,0,29.91,-8.22),wet=has50('water');
   C(court,0,.37,0,5.02,.88,sky,24,4.79);
   C(court,0,.88,0,5.29,.32,ivory,24);
   C(court,0,1.05,0,4.93,.17,wet?0x35c4c2:deep,24);
   C(court,0,2.23,0,.7,2.32,brass,12,1.09);
   C(court,0,3.75,0,3.27,1.35,ivory,22,1);
   C(court,0,4.56,0,3.4,.37,gold,22);
   C(court,0,4.69,0,3.12,.25,wet?0x38c3cf:sea,22);
   C(court,0,5.67,0,.4,1.99,brass,8,.88);
   C(court,0,6.68,0,.74,.5,gold,10,.54);
   ball(court,0,7.12,0,.425,scarlet);
   for(let side of [-1,1]){
     const f=G(court,0,1.47,4.61*side);f.rotation.y=side>0?0:pi;
     foliage(f,0,0,0,.86,.47,.62,gold);
     for(let j of [-1,1]){
       ball(f,.48*j,.36,.18,.257,gold);ball(f,.48*j,.417,.344,.11,ink)
     }
     disk(f,0,0,.573,.217,.31,wet?ink:clay,8)
   }
   h.box(0,30.39,-8.22,9.23,1.1,9.23);h.box(0,32.81,-8.22,3.5,4.84,3.5);
   for(let side of [-1,1]){
     boxGarden(court,side*8.89,1.52,5,6.24);
     for(let j=0;j<3;j++){
       const x=(7.92+1.84*j)*side,z=-3.32+j*1.75;
       C(court,x,1.23,z,.68,2.48,0x9f5033,10,.51);
       C(court,x,2.5,z,.82,.36,brass,10);
       foliage(court,x,4.31,z,1.37,2.83,1.41,j%2?0x77a947:0x348766)
     }
     h.box(side*9.65,33.04,-10.2,5.86,6.33,4.86)
   }
   if(wet)for(let i=0;i<6;i++){
     const a=i*pi/3;
     for(let j=0;j<7;j++){
       const u=j/7,v=1.31+3.07*u;
       rod12(court,[v*sin(a),5.15+u*(3.89-7.81*u),v*cos(a)],[(v+.442)*sin(a),5.15+(u+.143)*(3.89-7.81*(u+.143)),(v+.442)*cos(a)],.115,0x8ceafa)
     }
   }
   yield
 }
 if(rank>=4){
   // The new residents repurpose the little holes left by the nails in the gables.
   // Light and colour carry the new courtyard down to the level of the door.
   for(const s of [-1,1]){
     const garland=G(g,0,0,0);
     const guide=u=>[(13.53+20.74*u)*s,27.94-3.41*sin(pi*u),1.21+.46*sin(pi*u)];
     for(let i=0;i<10;i++){
       const a=guide(i/10),b=guide((i+1)/10);
       rod12(garland,a,b,.082,gold);
       const p=G(garland,...guide((i+.5)/10));p.rotation.z=s*Math.atan2(b[1]-a[1],abs(b[0]-a[0]));
       shape(p,[-.87,0,.87,0,0,-2.03],-.06,.133,[ruby,sea,red,brass][i%4]);
       B(p,0,-.516,.111,.51,.51,.115,i%3?gleam:light).rotation.z=pi/4
     }
     for(let x of [13.53,34.27]){
       C(garland,s*x,27.26,1.21,.154,2.18,brass,8);
       ball(garland,s*x,28.48,1.21,.323,light);
       B(garland,s*x,27.26,.68,.21,.27,1.18,oak)
     }
     boxGarden(garland,s*22.1,14.65,.06,10.71);
     if(rank===5){
       // Turn the plain oak lintel into a coronation arch, with little
       // enamel diamonds repeated from the fanlight above the throne.
       const pillar=G(g,s*13.46,0,.852);
       B(pillar,0,9.29,0,1.19,12.27,.35,deep);
       B(pillar,0,9.2,.22,.91,12.12,.14,sea);
       for(let j of [-1,1])B(pillar,.549*j,9.21,.25,.13,12.28,.18,gold);
       for(let i=0;i<5;i++){
          const v=G(pillar,0,4.62+i*2.39,.29);v.rotation.z=pi/4;
          B(v,0,0,0,.92,.92,.27,brass);B(v,0,0,.18,.63,.63,.21,i%2?gleam:light)
       }
       B(pillar,0,19.88,.14,1.52,3.23,.53,brass);
       B(pillar,0,19.89,.51,1.22,2.85,.27,scarlet);
       starStamp(pillar,0,20.13,.71,.68,light);
       for(let j=0;j<4;j++){
          const p=G(g,0,17.79,1.142);p.rotation.z=s*(.496+j*.222);
          B(p,0,9.63,0,.93,.93,.31,brass).rotation.z=pi/4;
          B(p,0,9.63,.21,.6,.6,.27,j%2?light:gleam).rotation.z=pi/4
       }
     }
   }
   yield
 }
 if(rank>=5){
   // A tall, glazed gable on the ridge. The entire sunburst is fretted as a
   // rosette, so from across the lawn its rays read as one bright dial.
   const hall=G(g,0,0,-26.31),carved=0x974332;
   B(hall,0,47.61,0,37.7,33.46,22.21,0xffd89f);
   h.box(0,47.58,-26.31,37.82,33.55,22.24);
   for(let side of [-1,1]){
     const f=G(hall,0,0,11.14*side);f.rotation.y=side>0?0:pi;
     panel(f,0,48.1,.061,37.65,32.34);
     shape(f,[-18.88,64.1,0,79.34,18.88,64.1],-.67,.87,0xf0c189);
     for(let j of [-1,1]){
       const r=G(hall,j*9.86,71.84,0);r.rotation.z=-j*.669;
       if(side>0)B(r,0,-.61,0,25.06,1.37,24.67,deep);
       for(let q of [-1,1]){
          if(side<0)continue;const slope=G(r,6.28*q,.11,0);
          panel(slope,0,0,0,12.52,24.77,2).rotation.x=-pi/2
       }
       B(r,0,.12,12.44*side,25.35,.86,.69,gold);
       B(r,0,-.69,12.31*side,25.37,.67,.76,ruby);
       B(r,0,-1.21,12.42*side,25.46,.36,.66,gold);
       if(side>0){
         const d=G(hall,18.9*j,0,0);d.rotation.y=j*pi/2;
         panel(d,0,48,.106,19.65,32.32);
         for(let k of [-1,0,1])glass(d,k*6.48,48,.17,1.49);
         for(let y of [46,58.01,62.7])B(d,0,y,.4,21.71,.68,.94,brass)
       }
     }
     for(let j of [-1,1]){
       for(let k=0;k<3;k++){const ht=4.6-1.31*k;B(f,j*(2.21+k*2.34),69.86+ht/2,.34,.69,ht,.43,carved);B(f,j*(2.21+k*2.34),69.86+ht/2,.59,.37,ht-.17,.21,gold)}
       B(f,j*14.2,52.71,.56,5.68,23.71,1.18,carved);
       B(f,j*14.2,52.99,1.22,5.21,23.46,.42,ivory);
       glass(f,j*14.2,54.02,1.51,1.2);
       panel(f,j*14.2,48.79,1.49,4.23,7.72,4);
       B(f,j*14.2,52.78,1.64,4.69,.35,.57,gold)
     }
     for(let [y,t,k] of [[38.5,1.37,clay],[39.58,.69,ivory],[44.69,.87,ruby],[45.54,.91,gold]])B(f,0,y,.92,34.4+.24*t,t,1.68+.38*t,k);
     for(let j=-3;j<=3;j++)glass(f,j*3.61,40.13,.28,.71);
     const ro=G(f,0,57.85,.39);
     disk(ro,0,0,.13,11.42,.94,carved,40);
     disk(ro,0,0,.69,10.93,.46,gold,40);
     disk(ro,0,0,1.06,10.57,.52,deep,40);
     disk(ro,0,0,1.38,9.76,.21,brass,40);
     disk(ro,0,0,1.54,9.49,.31,ink,40);
     for(let i=0;i<16;i++){
       const a=G(ro);a.rotation.z=i*pi/8;
       B(a,0,10.18,1.42,.48,.48,.28,i%2?gold:gleam).rotation.z=.785;
       const p=G(a,0,6.41,1.72);
       const c=i%2?0x2e95af:0x4078c7;
       shape(p,[0,-2.68,1.04,.47,1.02,1.61,0,2.87,-1.02,1.61,-1.04,.47],.04,.24,c);
       shape(p,[0,-2.5,.63,.46,0,2.09,-.63,.46],.33,.15,i%2?fire:light)
     }
     disk(ro,0,0,2.15,4.7,.77,gold,32);disk(ro,0,0,2.62,4.28,.37,ruby,32);
     disk(ro,0,0,2.89,3.92,.42,scarlet,32);starStamp(ro,0,0,3.33,3.42,light);
     for(let j of [-1,1]){
       const x=18.18*j;
       const t=G(f,x,0,.53);
       C(t,0,55.52,0,3.08,28.41,biscuit,16,3.46);
       for(let [y,r,H,col] of [[44.11,3.61,1.33,clay],[45.24,3.81,.96,gleam],[59.13,3.53,1.16,deep],[59.91,3.47,.39,gold],[66,3.54,1.47,brass],[67.38,3.89,1.47,ivory],[68.61,4.09,1.12,deep]])C(t,0,y,0,r,H,col,16);
       B(t,0,52.25,3.24,1.62,9.81,.34,scarlet);B(t,0,52.25,3.39,.76,9.93,.29,gold);
       B(t,0,63.09,3.06,1.97,1.97,.54,brass).rotation.z=pi/4;
       B(t,0,63.09,3.36,1.42,1.42,.37,sea).rotation.z=pi/4;
       C(t,0,70.14,0,3.46,2.5,gold,18,4.26);C(t,0,73.56,0,2.64,4.63,scarlet,18,3.65);
       C(t,0,75.89,0,2.97,.57,gold,16);
       C(t,0,80.34,0,.17,8.69,gold,16,2.94);
       ball(t,0,84.63,0,.84,gold);
       if(side>0)waving(t,0,88.96,0,j,1.42,.07*j);
       B(t,j*side*3.21,52.44,0,.38,10.58,1.77,red);B(t,j*side*3.41,52.44,0,.16,10.51,.78,gold);
       const z=-26.31+side*(11.14+.53);h.box(x,55.84,z,6.49,30.41,6.49);h.box(x,76.2,z,4.33,11.18,4.33)
     }
     yield
   }
   for(let i=-4;i<=4;i++){
     let height=15.73-abs(i)*3.32;
     h.box(i*4.2,64.29+height/2,-26.31,4.21,height,24.36)
   }
   C(hall,0,79.92,0,.63,25.41,gold,12).rotation.x=pi/2;
   // Folded brass crown, alternating points raised above the final roof.
   const coronet=G(hall,0,79.11,1.64);
   C(coronet,0,-1,0,6.09,6.65,deep,24,4.88);
   C(coronet,0,2.54,0,6.23,.79,gold,24);
   C(coronet,0,4.24,0,6.44,2.89,scarlet,24,6.16);
   C(coronet,0,5.61,0,6.78,.73,gold,24);
   for(let j=0;j<12;j++){
     const q=G(coronet);q.rotation.y=j*pi/6;
     const H=j%2?9.27:11.71;
     B(q,0,4.31,6.37,1.45,1.45,.24,gold).rotation.z=pi/4;
     B(q,0,4.31,6.58,.91,.91,.31,j%2?sky:gleam).rotation.z=pi/4;
     const point=G(q,0,5.84,6.46);point.rotation.x=.26;
     shape(point,[-1.66,-.19,0,H-5.84,1.66,-.19],-.34,.71,gold);
     ball(point,0,H-5.84,0,.56,gleam)
   }
   C(coronet,0,6.43,0,.36,12.96,oak,12);
   starStamp(coronet,0,13.37,.1,2.53,gold);starStamp(coronet,0,13.37,.71,1.68,light);
   h.box(0,82.91,-24.67,12.51,6.59,12.51);
   yield
 }
 // The rickety first kit leaves a large strip of grass before the old
 // garden wall. Fresh boards and a copper lookout arrive in the next box.
 function* earlyKeep(){
   const rough=rank===1,d=rough?34:51,left=rough?-18.57:-31.79,right=rough?28.36:32.73,
    w=right-left,x0=(left+right)/2,H=rough?11.84:16.7,skin=rough?0x996741:0xf0ca95,
    edge=rough?0x6a432d:0x954128,shade=rough?0x5a6563:deep,cap=rough?0xa28053:ivory;
   const stain=[0xc2a078,0xb89268,0xb58960,0xc79863,0xac794f,0xb79069];
   // Weathered plank and screw joints. Missing paint clusters at cracks.
   function boards(x,z,len,yaw,high,braces){
     const v=G(g,x,0,z);v.rotation.y=yaw;
     B(v,0,high*.5,-.821,len-.032,high,1.641,edge);
     const m=Math.ceil(len/(rough?3.72:4.31)),pitch=len/m;
     for(let i=0;i<m;i++){
       const X=(i+.5)*pitch-len/2,b=rough?stain[(i*3+(x<0?1:0))%stain.length]:skin;
       if(rough){
         B(v,X,high*.503,.142,pitch-.052,high*(.973+.023*rnd()),.246,b);
         for(let j=0;j<13;j++){
           const wx=X+(rnd()-.5)*(pitch-.3),y=high*(.03+.89*rnd());
           B(v,wx,y,j%3?.275:.292,.027+rnd()*.084,.124+rnd()*.629,.021,j%3?0x9c744b:0xd6b586).rotation.z=.102*(rnd()-.5)
         }
         if(i%2===1){
           const knot=G(v,X,high*(.2+.54*rnd()),.267);
           disk(knot,0,0,.023,.298,.043,0x99663f,10).scale.y=.449;
           disk(knot,0,0,.057,.138,.051,edge,8);
           knot.scale.y=1.617
         }
       }else panel(v,X,high*.5,.029,pitch-.007,high);
       if((i+2)%2===0)for(const y of [1.67,high-1.02])bolt(v,X,y,.423,.151,rough?0x5a4436:brass)
     }
     for(const [y,t,c] of [[.448,.891,grain],[1.191,.593,edge],[high-.435,.814,shade],[high+.121,.299,cap]]){
       if(!(yaw===0&&x>0&&y<2))B(v,0,y,.192,len+.017*t,t,.897-.145*t,c)
     }
     const slots=Math.max(1,Math.floor(len/5.53));
     for(let j=0;j<slots;j++){
       const X=len*((j+.5)/slots-.5);
       if(rough&&j%4===1){
         C(v,X,high+.541,-.461,.351,.941,0x686451,8);
         continue
       }
       const p=G(v,X,high+.305,-.316);p.rotation.z=rough?.069*sin(3*j+1):0;
       B(p,0,1.169,0,2.935,2.399,1.755,rough?stain[(j*5+2)%6]:biscuit);
       B(p,0,2.441,0,3.157,.286,1.929,cap);
       if(rough)bolt(p,0,.88,.897,.239,0x635344);
       else B(p,0,1.156,.896,1.929,1.721,.095,ivory)
     }
     if(braces){
       const n=Math.round(len/(rough?9.31:8.71));
       for(let i=0;i<n;i++){
         let X=(i+.5)*len/n-len/2;
         if(rough){
           const u=G(v,X,5.93,.317);u.rotation.z=i%2?.857:-.857;
           B(u,0,0,.097,9.192,.873,.17,0x986641);
           for(let side of [-1,1])bolt(u,side*4.002,0,.199,.169,0x675343)
         }else glass(v,X,6.104,.079,1.227)
       }
     }
   }
   // The two side panels meet the existing door and the heavy garage
   // cheeks at their fixed positions, even after the rooms move inside.
   boards((left-12.48)/2,-.96,-12.48-left,0,H,false);
   boards((right+12.48)/2,-.96,right-12.48,0,H,false);
   boards(x0,-d,w,pi,H,true);
   for(const s of [-1,1])boards(s>0?right:left,-(d+1)*.5,d-4.3,s*pi/2,H,true);
   // Signed corner blocks lock the side walls to the two end panels.
   for(const s of [-1,1])for(const z of [-1.993,-d+.963]){
     const x=(s<0?left:right)-s*.446,v=G(g,x,0,z);
     B(v,0,H*.507,0,1.693,H*1.014,2.582,rough?edge:clay);
     for(const [y,t,col] of [[1.051,1.682,edge],[H-.764,.619,shade],[H+.214,1.395,rough?skin:biscuit],[H+.957,.244,cap]]){
       B(v,0,y,0,2.151+.053*t,t,2.837+.045*t,col)
     }
     C(v,0,H+1.338,0,.444,.614,rough?0x725a41:gold,12)
   }
   B(g,x0,H*.5,-(d+5)/2,w-2.961,H-.031,d-8.28,edge);
   B(g,x0,H+.019,-(d+1)/2,w-.83,.46,d-1.51,rough?0x85694c:0xb95b38);
   h.box(x0,H*.5,-(d+6.86)*.5,w+.368,H+.252,d-6.73);
   for(const [a,b] of [[left,-8.32],[8.32,right]])h.box((a+b)/2,H*.5,-4.073,b-a,H+.27,6.64);
   for(const s of [-1,1])h.box(s>0?right:left,H+1.177,-(d+1)/2,1.817,2.813,d-4.4);
   h.box(x0,H+1.127,-d+.153,w,2.668,1.731);
   // The hatch and the marble are in two surviving sections of the old
   // garden foundation. They disappear inside the later full curtain.
   for(const [x,z,len,rot] of [[-40.993,-56.94,12.91,-pi/2],[6.49,-67.772,18.31,pi]]){
     const p=G(g,x,0,z);p.rotation.y=rot;
     B(p,0,5.351,-1.074,len,10.726,2.12,0x956544);
     for(let s of [-1,1]){
       B(p,len*.435*s,5.692,-1.12,1.462,11.56,2.62,0x735136);
       C(p,len*.435*s,11.812,-1.12,.387,.736,0x6c4933,10);
       B(p,len*.435*s,.99,-1.13,2.101,1.91,3.09,0x556534)
     }
     for(let k=0;k<4;k++){
       const n=G(p,len*((k+.5)/4-.5),10.819,-.96);
       B(n,0,.45,0,len*.25-.047,.983,2.128,k%2?0x765135:0xb48358);
       foliage(n,0,.971,.103,len*.151,.481,1.319,0x4a6631)
     }
     panel(p,0,5.37,.033,len-.093,10.68,1);
     h.box(x+(rot===pi?0:1.09),5.9,z+(rot===pi?1.09:0),rot===pi?len:2.36,11.8,rot===pi?2.36:len);
     h.shade(x,0,z,rot===pi?len+4:9,rot===pi?9:len+3,.77)
   }
   yield;
   // A broken line of low mounting strips shows where the corner of
   // the full kit once stood. Keep the walking path across them free.
   for(let i=0;i<6;i++){
     const x=-36.774+i*6.15,z=-66.15+.163*sin(i*4.12);
     B(g,x,.098,z,5.929,.238,2.408,i%2?edge:0x8e6548);
     for(let side of [-1,1])C(g,x+side*2.145,.257,z,.302,.116,0x69583f,8)
   }
   for(const [x,z,dir] of [[-39.69,-63.893,-pi/2],[-39.69,-49.829,-pi/2],[-3.317,-66.636,pi],[16.165,-66.636,pi]]){
     const v=G(g,x,0,z);v.rotation.y=dir;
     for(let i=0;i<3;i++)B(v,0,1.141+1.886*i,0,1.749-.129*i,1.972,3.551-.121*i,i%2?oak:0x8e6548);
     C(v,0,6.249,0,.401,.733,0x544942,10);
     foliage(v,.317,3.098,-1.437,.942,1.241,.857,0x4d6a3c);
     h.box(x,3.128,z,dir===pi?1.749:3.551,6.256,dir===pi?3.551:1.749)
   }
   const face=G(g,0,0,-.96);
   // The central leaf, hinges, winch and bridge throat remain the original
   // parts. Only the casing around them changes between the small kits.
   for(let s of [-1,1]){
      B(face,s*11.674,9.713,-2.369,4.711,19.464,6.403,edge);
      B(face,s*11.542,9.692,.914,4.211,19.235,.264,rough?0xb77b4d:clay);
      B(face,s*13.582,9.721,1.131,.969,19.51,.844,rough?0x744b32:ivory);
      for(let y of [.719,6.647,15.331,18.621]){
        B(face,s*13.453,y,1.306,1.559,.943,.811,rough?0x59473a:brass);
        bolt(face,s*13.453,y,1.759,.222,rough?0x997348:deep)
      }
      h.box(s*11.728,9.902,-2.824,4.86,19.804,7.404)
   }
   const head=rough?19.945:23.178;
   B(face,0,(head+19.02)/2,-2.112,28.22,head-18.41,7.054,rough?0x825135:clay);
   B(face,0,head+.054,1.103,28.98,.987,1.99,rough?0x594431:deep);
   B(face,0,head+.5,1.274,29.18,.257,2.138,cap);
   h.box(0,head*.5+8.86,-2.721,28.94,head-16.36,7.512);
   if(rough){
     // The gate crest is intact but a few construction pegs are exposed,
     // a trim board hangs from one nail, blue paint survives in patches.
     for(let i=-2;i<=2;i++){
       const x=i*5.51;
       if(i===1||i===-2)C(face,x,21.35,.263,.442,1.63,0x735337,12);
       else{
         B(face,x,21.97,.84,3.109,2.834,2.61,0xb38a59);
         B(face,x,23.42,.893,3.231,.268,2.78,0x686659);
         bolt(face,x,21.836,2.18,.372,0x795035);
         h.box(x,21.96,-.3,3.2,2.86,2.711)
       }
     }
     B(face,-8.218,18.516,2.219,10.412,1.139,.228,0x704328).rotation.z=.127;
     bolt(face,-4.936,18.951,2.41,.251,0x634942);
     for(let i=0;i<10;i++)B(face,-12.9+i*.743,18.045+i*.095,2.345,.716,.092+rnd()*.278,.028,0xb39062);
     for(let i=0;i<3;i++){
       const u=G(face,-15.9,4.418+1.322*i,.751+i*.047);u.rotation.z=.22*sin(i*3.83);
       B(u,0,0,0,4.324,1.092,.326,[0x855331,0xab7447,0x658181][i]);
       for(let s of [-1,1])bolt(u,s*1.671,0,.183,.147,0x423831)
     }
     for(let j=0;j<3;j++){
       const p=G(g,16+j*1.231,6*.19,1.047);
       foliage(p,0,-.68,-.49,.721,.39+rnd()*.526,.757,0x5a7234);
       
     }
     // The old kit came with a dull wood block ridge on
     // the back ledge and a pigeon-blue patch over a leaking roof seam.
     for(let i=0;i<5;i++)B(g,x0,12.167,-8-i*4.945,w-4.61,.47,4.811,stain[i]);
     B(g,-4.511,12.525,-16,8.911,.339,6.953,0x3b6978).rotation.y=.116;
     for(let s of [-1,1])for(let u of [-1,1])C(g,-4.51+s*3.388,12.766,-16+u*2.533,.29,.278,0x5a4051,10)
   }else{
     // A toy landing target on the newly sealed roof, visible from above.
     for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){
       panel(g,x0+i*12.096,H+.296,-25.949+j*9.124,12.063,9.096,1).rotation.x=-pi/2
     }
     C(g,6.22,H+.331,-24.581,10.952,.077,deep,48);
     C(g,6.22,H+.392,-24.581,10.691,.068,brass,48);
     C(g,6.22,H+.448,-24.581,10.333,.074,sea,48);
     for(let j=0;j<12;j++){
       const a=j*pi/6;
       C(g,6.22+9.147*sin(a),H+.492,-24.581+9.147*cos(a),.387,.092,ivory,8)
     }
     const badge=G(g,6.22,H+.521,-24.581);badge.rotation.x=-pi/2;badge.scale.z=.053;
     starStamp(badge,0,0,0,8.09,gold);
     starStamp(badge,0,0,2.474,5.674,scarlet);
     h.box(6.22,H+.392,-24.581,20.265,.291,20.265);
     const v=G(g,-21.406,0,-29.974);
     paint(v,new T.CylinderGeometry(6.11,6.65,20.71,28,1,true),0,0,26.979,0);
     for(let [y,d,r,col] of [[18.123,.887,6.859,clay],[18.922,.512,6.961,ivory],[26.22,.963,6.911,sea],[26.948,.332,6.89,gold],[31.148,.607,6.731,biscuit],[32.047,1.345,7.004,deep],[33.097,.712,7.644,gold]])C(v,0,y,0,r,d,col,28);
     for(let j=0;j<8;j++){
       const t=G(v);t.rotation.y=j*pi/4;
       B(t,0,35.873,6.857,.732,4.299,.78,ivory);
       B(t,0,33.23,6.218,4.92,.683,.711,deep);
       if(j%2===0)glass(t,0,23.274,6.52,.992)
     }
     C(v,0,35.013,0,5.996,4.326,deep,24);
     C(v,0,37.204,0,7.634,.766,brass,28);
     spire(-21.406,37.55,-29.974,.972);waving(g,-21.406,56.116,-29.974,1,.87);
     h.box(-21.406,27.32,-29.974,12.83,21.068,12.83);
     for(let j=-2;j<=2;j++){
       B(face,j*5.778,25.049,.697,3.727,2.936,2.491,biscuit);B(face,j*5.778,26.603,.702,3.954,.49,2.764,ivory)
     }
     h.box(0,25.112,-.589,27.08,3.292,2.714);
     winged(face,0,20.67,1.947,1.417);
     for(let x of [-24.607,-18.102,16.804])glass(face,x,4.113,.171,x>0?1.021:1.212);
     for(let x of [-25.221,-18.787,17.671,26.205])disk(face,x,13.635,.698,.897,.387,sea);
     for(let x of [-25.221,-18.787,17.671,26.205])starStamp(face,x,13.674,.936,.776,gold)
   }
   h.shade(x0,0,-d*.5,w+17,d+17,.715)
 }
 if(rank<3)yield* earlyKeep();
 if(rank>=4)yield* eastRoof54(h,rank,panel,paint,spire,waving,glass,winged);
 // Main leaf, hand cut into the folded battlement. Under it the
 // drawbridge is the only heavy moving timber.
 const front=G(g,0,0,-.96);
 if(rank>=3){
 for(let s of [-1,1]){
   const r=G(front,s*21.75,0,0);
   B(r,0,13.022,rank>=4&&s===1?-2.836:-3.61,26.3,25.956,rank>=4&&s===1?5.602:7.15,biscuit);
   h.box(21.75*s,13,-4.43,26.3,26,7.01);
   panel(r,0,13.07,.008,26.28,26);
   for(let [y,b,t,c] of [[.53,1.06,.69,grain],[1.58,1.07,.53,clay],[2.21,.26,.79,biscuit],[2.49,.3,.88,ivory],[13.87,.42,.39,biscuit],[14.25,.34,.51,ivory],[25.52,.69,.69,clay],[26.02,.54,.94,ivory]]){
     if(s===1&&y<3){
       B(r,-7.77,y,t*.42,10.8-.29*t,b,t*1.16,c);B(r,9.01,y,t*.42,8.03-.29*t,b,t*1.16,c)
     }else B(r,0,y,t*.42,26.29-.29*t,b,t*1.16,c)
   }
   for(let i=0;i<3;i++){
     const x=-5.44+5.76*i;
     glass(r,x,16.36,.128,1.23);
     B(r,x,27.63,.04,3.31,2.61,1.52,biscuit);
     B(r,x,28.87,.012,3.45,.31,1.69,ivory)
   }
 }
 glass(front,-22.12,4.26,.122,1.29);
 // Gatehouse overlaps the side panels at the masonry seams.
 B(front,0,24.28,-2.36,27.45,10.32,7.28,biscuit);
 h.box(0,24.28,-3.32,27.47,10.32,7.28);
 panel(front,0,24.19,1.305,27.39,10.42);
 for(const s of [-1,1]){
   B(front,s*11.62,9.55,.44,3.9,19.1,1.59,clay); panel(front,s*11.62,9.56,1.267,3.93,19.11,1);
   B(front,s*13.4,13.91,1.3,1.34,27.82,.77,ivory);
   for(const [y,ht,c] of [[.81,1.62,grain],[1.84,.49,brass],[2.62,1.1,biscuit],[15.1,.94,biscuit],[18.67,.38,ivory],[24.75,1.72,clay],[26.5,1.96,red],[27.73,.47,gold],[28.41,.97,ivory]])B(front,s*13.49,y,1.31,1.96+ht*.064,ht,1.1+ht*.14,c);
   h.box(s*11.72,13.5,-.12,4.83,27,1.84)
 }
 }
 // A rectangular cart opening takes the vertical bridge. The curved upper
 // glazing is protected by a three-layer timber and gilt archivolt.
 const peak=17.56;
 B(front,0,peak+.82,-2.52,18.19,1.68,6.27,grain);
 B(front,0,9.2,-6.04,17.4,18.4,.48,ink);
 h.box(0,8.94,.3,17.21,17.88,.21);
 if(rank>=3){
 arch(G(front,0,peak,1.45),8.21,.15,0,deep);
 for(let j=-5;j<=5;j++){
   const a=j*.246;
   rod12(front,[2.62*sin(a),peak+1.2+2.62*cos(a),1.619],[7.72*sin(a),peak+.16+7.72*cos(a),1.619],.102,j%2?gold:ivory)
 }
 const visor=G(front,0,peak,1.67);
 shape(visor,[...arc(8.55,.23),...arc(8.06,.23,24,-1)],0,.35,gold);
 shape(visor,[...arc(9.22,.198),...arc(8.49,.198,24,-1)],-.06,.25,grain);
 }
 for(const s of [-1,1]){
   B(front,s*8.82,8.92,1.62,1.34,17.86,.91,grain);
   B(front,s*8.38,8.92,2.112,.22,17.78,.151,gold);
   for(const y of [1,4,7,10,13,16])bolt(front,s*8.91,y,2.114,.178);
   C(front,s*6.11,6.92,-3.53,.135,2.8,oak,10);
   C(front,s*6.11,5.54,-3.53,.78,.27,brass,12);
   C(front,s*6.11,4.99,-3.53,.42,.97,light,10);
 }
 // The interior garage is eight units high. Above its lintel a sunburst
 // transom fills the gatehouse all the way up to the drawbridge stops.
 B(front,0,12.77,-3.54,16.91,9.47,4.18,deep);
 B(front,0,8.41,-1.23,16.67,.76,1.46,grain);
 B(front,0,8.93,-.62,16.86,.261,.416,gold);
 for(let j=-2;j<=2;j++)glass(front,j*3.187,9.8,-1.36,.672);
 for(let j=-2;j<=2;j++)B(front,j*3.187,15.18,-1.293,.58,.58,.307,brass).rotation.z=pi/4;
 B(front,0,16.74,-1.16,16.81,.47,.71,clay);
 // Short carriage tunnel recedes inside the wall; painted doors open into
 // the full, independently loaded workshop beyond it.
 B(front,0,.166,-2.393,17.01,.366,7.54,0x684040);
 B(front,0,.361,-2.37,12.53,.036,7.37,0x534451);
 for(const s of [-1,1]){
   B(front,s*6.17,.389,-2.366,.148,.031,7.311,biscuit);
   B(front,s*7.77,4.19,-1.42,.75,8.27,.868,oak);
   B(front,s*7.777,4.27,-.947,.448,7.99,.163,brass);
   for(let j=0;j<4;j++)B(front,s*5.06,.394,.252-1.76*j,.265,.022,.963,brass);
   B(front,s*4.09,4.14,-5.72,8.053,8.17,.171,0x253149);
   for(let j=0;j<7;j++)B(front,s*(.71+1.04*j),3.97,-5.571,.968,7.69,.151,j%2?0x2f5364:0x244a5a);
   for(let yy of [.81,5.3,7.455])B(front,s*4.1,yy,-5.426,7.881,.255,.181,grain);
   for(let j=0;j<6;j++){
     B(front,s*(.876+1.102*j),6.368,-5.36,1.031,1.536,.113,grain);
     B(front,s*(.876+1.102*j),6.368,-5.274,.814,1.294,.085,j%2?light:fire)
   }
   B(front,s*.187,4,-5.429,.289,7.93,.283,brass);
   disk(front,s*.72,2.35,-5.25,.236,.22,brass);
   ring(front,s*.72,2.02,-5,.36,.063,gold)
 }
 B(front,0,17.64,1.62,16.57,.41,.66,biscuit);
 B(front,0,17.55,1.952,16.38,.22,.096,gold);
 if(rank>=3){
 B(front,0,28.99,1.07,29.78,1.01,1.52,clay);
 B(front,0,29.69,1.15,30.24,.49,1.84,ivory);
 for(let k=-3;k<=3;k++){
   B(front,k*4.39,31,1.06,2.58,2.24,2.13,biscuit);B(front,k*4.39,32.11,1.11,2.79,.47,2.29,ivory);
   B(front,k*4.39,31,2.19,1.89,1.93,.097,ivory)
 }
 }
 function winged(p,x,y,z,r){
   const a=G(p,x,y,z);a.scale.setScalar(r);
   for(const s of [-1,1]){
     for(let j=0;j<3;j++){
       const b=G(a,s*.52,-.64+j*.327,-.049+.044*j);
       const l=1.12+j*.436;
       shape(b,[0,0,s*l*.79,.21,s*l,.57,s*l*.48,.403,0,.317],0,.15,j===0?brass:j===1?gold:gleam)
     }
   }
   disk(a,0,0,.14,1.123,.3,grain,32);disk(a,0,0,.33,1.034,.17,gold,32);
   disk(a,0,0,.43,.89,.15,scarlet,32);starStamp(a,0,0,.56,.82,gleam)
 }
 if(rank>=3)winged(front,0,20.75,1.935,2.57);
 yield;
 // East wicket: inset oak boards and a hand-forged ring at Astro's reach.
 const door=G(front,23,.08,.38);
 arch(door,3.36,4.61,-.23,grain);
 frame(door,2.79,4.63,.57,-.04,.52,grain);
 frame(door,3.34,4.63,.24,.1,.49,ivory);
 frame(door,2.67,4.63,.144,.29,.22,gold);
 arch(door,2.63,4.63,.06,oak);
 const outline=new T.Shape(),points=[-2.5,.13,2.5,.13,...arc(2.5,4.63)];
 for(let j=0;j<points.length;j+=2)outline[j?'lineTo':'moveTo'](points[j],points[j+1]);
 outline.closePath();
 const wood=new T.ShapeGeometry(outline),uv=wood.attributes.uv;
 for(let j=0;j<uv.count;j++)uv.setXY(j,(uv.getX(j)+2.5)/5,uv.getY(j)/7.24);
 paint(door,wood,1,0,0,.199);
 for(let b of [.39,1.06,4.37]){
   const w=b<.5?5.02:3.72,x=(w-5.02)/2;
   R(door,x,b,.304,w,.315,.17,deep,.069);
   for(let i=-2;i<3;i++)bolt(door,x+w*.212*i,b,.412,.082,gold)
 }
 for(let y of [1,4.3])C(door,-2.46,y,.478,.147,.65,brass,10);
 disk(door,1.69,1.43,.292,.459,.19,grain);
 disk(door,1.69,1.43,.416,.373,.113,brass);
 ball(door,1.69,1.53,.52,.14,gold);
 ring(door,1.69,1.28,.65,.284,.064,gold);
 disk(door,0,5.683,.24,.847,.11,grain,24);
 disk(door,0,5.683,.33,.756,.09,gold,24);
 disk(door,0,5.683,.41,.659,.091,sea,24);
 starStamp(door,0,5.681,.47,.553,ivory);
 for(let j=0;j<7;j++){
   const a=(j+.5)*pi/7;
   B(door,3.06*cos(a),4.63+3.06*sin(a),.50,.137,.30,.053,brass).rotation.z=a+pi/2
 }
 for(let side of [-1,1]){
   B(door,3.03*side,.49,.31,.9,.97,.96,clay);
   B(door,3.03*side,1.01,.33,1.01,.24,1.04,biscuit);
   h.box(23+side*3.08,3.14,-.29,1,6.28,.98)
 }
 R(door,0,.04,.798,5.49,.228,1.42,biscuit,.073);
 h.box(23,.102,.233,5.51,.204,1.46);
 h.box(23,3,-.533,5.5,6,.63);
 h.shade(23,0,1.9,8.1,3.93,.45);
 // Storm lamps hang from little forged hooks. The panes stay warm after dusk.
 function lantern(x,y,z){
   const v=G(front,x,y,z);
   B(v,0,.7,0,.56,1.08,.25,grain);B(v,0,1.1,.66,.22,.21,1.38,grain);
   B(v,0,.85,.388,.161,.147,.792,grain).rotation.x=-.68;
   C(v,0,.867,1.18,.061,.46,brass,8);
   C(v,0,.509,1.18,.129,.419,deep,8,.631);
   C(v,0,.268,1.18,.626,.09,gold,8);
   C(v,0,-.227,1.18,.451,.94,light,8,.367);
   C(v,0,-.76,1.18,.459,.148,grain,8,.393);ball(v,0,-.92,1.18,.102,gold);
   for(let i=0;i<4;i++){
     let a=(i+.5)*pi/2;
     rod12(v,[.368*sin(a),-.71,1.18+.368*cos(a)],[.456*sin(a),.28,1.18+.456*cos(a)],.044,deep)
   }
 }
 for(const s of [-1,1]){lantern((rank===2?15.68:16.94)*s,rank===1?9.241:rank===2?11.391:5.21,.193);lantern(s*11.31,8.65,1.29)}
 // Brass hand lever.  An engraved cog and worn brass handle show its use.
 const wheel=G(g,11.28,1.86,.66);
 R(wheel,0,0,-.144,2.65,3.43,.51,grain,.11);R(wheel,0,0,.104,2.33,3.2,.21,deep,.08);
 disk(wheel,0,.028,.19,1.04,.19,ink,24);disk(wheel,0,.028,.31,.933,.14,brass,24);
 disk(wheel,0,.028,.41,.749,.143,grain,20);
 for(let k=0;k<8;k++){
   const a=k*pi/4;
   B(wheel,.931*sin(a),.03+.931*cos(a),.298,.216,.316,.147,gold).rotation.z=-a;
   B(wheel,.51*sin(a),.03+.51*cos(a),.511,.13,.529,.087,biscuit).rotation.z=-a
 }
 for(const s of [-1,1])for(let i of [-1,1])bolt(wheel,s*.961,i*1.359,.235,.117,gold);
 disk(wheel,0,.028,.536,.37,.247,brass,16);
 h.box(11.28,1.8,.956,2.67,3.45,.947);
 const crank=G(h.live,11.28,1.888,1.266);
 const lever=new T.Group();
 R(lever,0,.557,.11,.345,1.52,.215,gold,.09);
 disk(lever,0,1.147,.44,.176,.61,scarlet);disk(lever,0,1.147,.764,.225,.143,gold);
 disk(lever,0,0,.248,.19,.15,grain);
 crank.add(batch(lever));
 yield;
 // The +Y side of this leaf is walked on. Its painted shield turns
 // underneath the span, between the two sleepers, as the chains pay out.
 const deck=G(h.live,0,.237,1.31),beam=new T.Group();
 B(beam,0,0,8.3,15.81,.278,16.61,grain);
 for(const s of [-1,1]){
   B(beam,7.68*s,.024,8.316,.498,.364,16.618,deep);
   B(beam,7.68*s,.218,8.316,.16,.027,16.559,gold);
   B(beam,7.09*s,.156,8.29,.083,.041,16.553,biscuit)
 }
 panel(beam,0,.155,8.31,14.82,16.58,1).rotation.x=-pi/2;
 for(const y of [1.35,8.31,15.22]){
   B(beam,0,.172,y,14.88,.025,.281,deep);
   for(const s of [-1,1])for(let i=0;i<3;i++)C(beam,s*(7.11-i*.67),.199,y,.08,.03,gold,8)
 }
 const upright=G(beam,0,-.149,0);upright.rotation.x=pi/2;
 panel(upright,0,8.305,.008,14.86,16.598,1);
 for(let s of [-1,1]){
   B(upright,s*3.6,8.32,.028,7.18,15.08,.031,deep);
   for(let j=0;j<4;j++)B(upright,s*(.99+j*1.756),8.32,.041,1.639,14.88,.037,j%2?0x295777:0x214a70);
   B(upright,7.57*s,8.29,.028,.36,16.54,.029,brass);
   for(let j=0;j<11;j++)disk(upright,7.57*s,.796+1.49*j,.066,.104,.025,gold,10)
 }
 for(let j of [1.74,14.84]){
   B(upright,0,j,.06,14.98,.842,.044,ink);B(upright,0,j,.088,14.93,.048,.026,gold);
   for(let s of [-1,1])for(let i=0;i<4;i++)disk(upright,s*(2+i*1.53),j,.099,.153,.039,brass,10)
 }
 const crest=G(upright,0,8.36,.073);
 for(const [q,k,col] of [[1,.00,gold],[.947,.028,ruby],[.821,.054,scarlet]]){
   const p=G(crest,0,0,k);p.scale.setScalar(q);
   shape(p,[-4.59,4.48,-1.63,4.9,0,5.83,1.63,4.9,4.59,4.48,4.33,-.69,3.78,-2.16,2.18,-4.29,0,-5.51,-2.18,-4.29,-3.78,-2.16,-4.33,-.69],0,.018,col)
 }
 for(let j=0;j<16;j++){
   const a=j*pi/8,r=3.67+(j%2?-.54:0);
   shape(crest,[2.04*sin(a-.051),2.04*cos(a-.051),r*sin(a),r*cos(a),2.04*sin(a+.051),2.04*cos(a+.051)],.076,.014,gold)
 }
 const sun=G(crest,0,.12,.097);sun.scale.set(1,1,.042);
 starStamp(sun,0,0,0,2.96,gleam);
 for(let s of [-1,1]){
   const v=G(crest,s*5.85,-.16,.041);
   for(let i=0;i<3;i++)shape(v,[-.46,-.24+i*.72,.46,-.24+i*.72,.46,.12+i*.72,0,.54+i*.72,-.46,.12+i*.72],0,.028,gold)
 }
 deck.add(batch(beam));
 const closed=h.box(0,8.51,1.274,16.24,17.07,.51);
 const plate=h.box(0,-.56,9.1,15.93,1.12,17.64);
 function raiseBase(v){plate.y2=plate.box.max.y=v}
 const chains=[];
 for(const side of [-1,1]){
   // The fairleads and fixed hinge pins are fastened to the oak arch.
   const u=G(g,side*8.83,16.71,1.56);
   disk(u,0,0,.02,.53,.57,deep);disk(u,0,0,.35,.38,.19,brass);disk(u,0,0,.463,.194,.112,grain);
   C(g,side*8.19,.51,1.36,.445,1.29,brass,16).rotation.z=pi/2;
   const chain=G(h.live,side*8.83,16.71,1.95);
   const unit=new T.Group();
   // Rope stays at a fixed gauge instead of stretching the individual links.
   C(unit,0,.5,0,.092,1,grain,9);
   C(unit,0,.5,.074,.053,1,brass,8);chain.add(batch(unit));chains.push({side,chain})
 }
 const mast53=rank===1?19.52:rank===2?23.01:29.6,mount=G(g,0,mast53,-.42);C(mount,0,6.98,0,.224,13.96,oak,14);C(mount,0,1.36,0,.38,2.59,gold,14);
 ball(mount,0,14.01,0,.46,gold);
 if(rank===1&&!keep51('home'))g.remove(mount);
 const signal=G(h.live,0,42.71,-.42),cloth=new T.Group();
 waving(cloth,0,0,0,1,1.77,.28,false);signal.add(batch(cloth));
 // A sewn pennant is hoisted on taking possession, even when returning
 // from another area. Each individual movement settles before handoff.
 let drop=0,hoist=keep51('home')?1:0;
 const dir=V(),axis=V(0,1,0);
 function pose(){
   const s=drop*drop*(3-2*drop);
   deck.rotation.x=pi*(s-1)*.5;
   crank.rotation.z=pi*(.313-3.72*s);
   const cut=-deck.rotation.x;
   for(const {side,chain} of chains){
     dir.set(side*7.633,.238+15.86*sin(cut)+.203*cos(cut),1.32+15.86*cos(cut)-.203*sin(cut)).sub(chain.position);
     chain.scale.y=dir.length();chain.quaternion.setFromUnitVectors(axis,dir.normalize())
   }
   h.bridgeReady51=drop===1;
   closed.y2=closed.box.max.y=drop===1?-.012:17.04;
   // Guard the swing area until the last board has settled. The low deck
   // collider then replaces the temporary barrier; vehicles step up 0.44.
   raiseBase(drop===1?.439:drop>0?17.02:0)
 }
 function flag(t){
   signal.visible=hoist>.018;signal.position.y=mast53+1.1+11.71*hoist;
   signal.rotation.y=.08*sin(t*1.49)+.026*sin(4.07*t)
 }
 // Repair restores the mechanism. Returning to an empty yard leaves the
 // gate upright, ready for the next departure from either control.
 const rig=h.bridge50={amount:0,angle(u){drop=rig.amount=clamp(u,0,1);pose()}};
 pose();flag(0);
 h.tick((dt,t,p)=>{
   if(!h.roll50&&drop>0){
     const busy=abs(p.x)<12&&p.z<23&&p.z>-.7&&p.y<19;
     if(!busy||drop<1)rig.angle(drop+dt*(busy?2.4:-.62))
   }
   if(hoist<1&&keep51('home'))hoist=min(1,hoist+dt*.5);
   flag(t)
 })
}

// Start at the same reveal in both approaches. It opens onto a real room
// on each side. Local +Z faces the side wing, the painted key is double-sided.
function courtFrames55(g,western,n){
 const w=western?6:7,cy=western?7.8:8,C=cyl,G=group,B=cube,wood=n===5?0xffe0a4:0x8e482f,
   dark=n===5?0x46244f:0x163842,ink=0x132847,green=western?0x108179:n===5?0x902242:0x1b7267,
   warm=flat(0xffedab),gold=0xffb844,shiny=0xffd66c;
 const v=G(g,western?-40:40,0,western?18:21.5);v.rotation.y=(western?-1:1)*pi/2;
 const arc=(d,rise,hw,shift,thick,col)=>{
   const s=new T.Shape();
   s.moveTo(-hw,cy+.045+shift*.124);s.lineTo(hw,cy+.045+shift*.124);
   for(let i=0;i<=24;i++){
     let f=i/12,t=1-f;
     s.lineTo(t*hw,cy-.128-rise*t*t-shift)
   }
   s.closePath();mesh(v,new T.ExtrudeGeometry(s,{depth:thick,bevelEnabled:false}),col,0,0,d)
 };
 arc(-.482,2.57,w*.5+.022,.22,.964,dark);
 for(const k of [-1,1]){
   const p=G(v,0,0,k*.392);if(k<0)p.rotation.y=pi;
   for(let [off,c,delta] of [[.073,gold,.132],[.103,green,-.097]])arc(k>0?.484+off:-.484-off-.056,2.54,w*.5+.021+off*.236,delta,.056,c);
   for(let q of [-1,1]){
     const x=q*(w/2+.332);
     C(p,x,3.971,.17,.187,7.845,wood,8);
     for(let y of [.44,1.056,4.97,5.265,7.676])C(p,x,y,.178,.239,.172,gold,8);
     B(p,q*(w*.5-.544),cy-.534,.273,.406,.422,.139,shiny).rotation.z=.79;
     const u=G(p,x+q*.901,5.339,.128);
     B(u,0,.037,-.115,.423,2.329,.21,dark);
     C(u,0,0,.123,.249,1.341,warm,7);
     for(let j of [-1,1])C(u,0,.664*j,.124,.311,.129,gold,8)
   }
   B(p,0,cy+.406,.176,w+1.692,.748,.139,green);
   for(let i of [-1,1])B(p,0,cy+.402+i*.313,.283,w+1.819,.062,.109,gold);
   for(let j=-4;j<=4;j++)if(j&&abs(j)>1)B(p,w*j/7,cy+.41,.269,.232,.273,.104,shiny).rotation.z=pi/4;
   for(let [t,r,c] of [[.241,.978,gold],[.327,.831,ink],[.397,.726,green]])C(p,0,cy+.402,t,r,.112,c,20).rotation.x=pi/2;
   starStamp(p,0,cy+.401,.468,.568,shiny);
 }
}
// The welcome hall is a postage counter for the lost toys, made from a
// little chest of drawers. Its outdoor copy is seen through the conservatory.
function postalHall55(g,n,h){
 const oak=n===5?0xf5cd88:n===4?0x227165:0x9d5034,clay=0xb15730,wine=n===4?0x176f6a:0x95203f,
    navy=0x24335b,gold=0xefaa39,shine=0xffd568,teal=0x15777c,cream=0xffedbd,ink=0x251d39,lit=flat(0xfff1b7),
    S=[-1,1],G=group,B=cube,C=cyl,R=roundBox;
 function box(...a){if(h)h.box(...a)}
 const letter=(p,x,y,z,r=1,c=cream)=>{
   const u=G(p,x,y,z);u.scale.setScalar(r);
   B(u,0,0,.022,1.96,1.178,.053,c);
   for(let s of S)B(u,.466*s,.239,.056,1.15,.047,.021,clay).rotation.z=s*.592;
   C(u,0,-.051,.09,.161,.044,wine,10).rotation.x=pi*.5
 };
 const lamp=(p,x,y,z)=>{
   C(p,x,y,z,.333,1.376,lit,8);
   for(let s of S)C(p,x,y+s*.671,z,.394,.161,gold,8);
   B(p,x,y+.88,z-.377,.146,.20,1.211,ink);
   C(p,x,y+.981,z,.106,.627,clay,8)
 };
 // Carry the stripe from the conservatory into the vestibule.
 if(n>=4){
    B(g,33.356,.034,21.5,13.256,.018,5.51,wine);
    for(let k of S)B(g,33.364,.051,21.5+2.487*k,13.251,.011,.132,gold);
    for(let i of [27.5,28.7,29.9,31.1,32.3,33.5,34.7,35.9,37.1,38.3,39.5])for(let s of S)B(g,i,.055,21.5+s*2.075,.299,.012,.299,shine).rotation.y=pi/4
 }
 // Two deep rows of mail slots and a row of parcel drawers fill the
 // side of the tyre rack. The centre envelope can be seen from the lawn.
 const p=G(g,12.347,0,21);p.rotation.y=pi/2;
 B(p,0,5.461,.039,8.083,10.795,.363,navy);
 for(let x of [-3.978,3.978]){
   B(p,x,5.632,.312,.313,11.269,.735,oak);
   for(let y of [.548,2.742,6.644,10.52])B(p,x,y,.316,.457,.26,.847,gold)
 }
 B(p,0,1.227,.478,7.82,2.326,1.117,oak);
 for(let i=-1;i<=1;i++)for(let j=0;j<2;j++){
   const x=i*2.496,y=.689+j*1.067;
   B(p,x,y,1.07,2.353,.968,.166,teal);
   B(p,x,y,1.171,.661,.311,.074,gold);B(p,x,y+.077,1.22,.501,.066,.041,ink)
 }
 for(let j=0;j<4;j++){
   const y=2.441+j*1.108;
   B(p,0,y,.562,7.767,.147,1.312,j?oak:gold);
   if(j<3)for(let i=-2;i<=2;i++){
     if(i<2)B(p,(i+.5)*1.505,y+.567,.537,.106,1.026,1.002,oak);
     if((i+2*j)%3===0)letter(p,i*1.505,y+.422,.99,.577);
     else for(let k=0;k<2+(i+j+3)%4;k++)B(p,i*1.505,y+.125+k*.108,.757+.036*sin(i+j+k),1.119,.096,.777,k%2?cream:0xffc578)
   }
 }
 for(let s of S)lamp(p,s*2.921,7.593,.82);
 C(p,0,7.814,.354,1.795,.34,gold,24).rotation.x=pi*.5;
 C(p,0,7.814,.572,1.573,.17,wine,24).rotation.x=pi*.5;letter(p,0,7.811,.733,1.069);
 for(let y of [6.223,10.359])B(p,0,y,.142,7.734,.137,.312,gold);
 box(13.019,4.84,21,1.186,9.68,8.217);
 // Anchored locker behind the old coat pegs, with a parcel shelf.
 const q=G(g,33.443,0,11.655);
 B(q,0,3.75,.049,9.457,7.32,.451,navy);
 for(let s of S){
   B(q,4.632*s,3.93,.688,.291,7.634,1.627,oak);
   B(q,4.624*s,3.918,1.506,.147,7.231,.074,gold)
 }
 for(let [y,d,k] of [[.426,.504,oak],[.733,.128,gold],[4.063,.237,oak],[6.294,.231,oak],[6.553,.137,gold],[7.644,.356,oak]])B(q,0,y,.752,9.614+(d>.2?.018:0),d,1.681+(d>.2?0:.043),k);
 for(let i=-2;i<=2;i++){
   const x=1.722*i;
   B(q,x,3.694,.368,.203,.171,.644,clay);
   C(q,x,3.671,.735,.139,.172,gold,9).rotation.x=pi/2;
   if(i%2){
     R(q,x,2.615,.978,1.423,1.891,.703,i<0?wine:teal,.201);
     B(q,x,2.778,1.362,1.43,.147,.112,shine);
     ring(q,x,3.527,.847,.183,.04,gold)
   }
   const H=1.49+.342*sin(.691+i*2.6);
   B(q,x,4.213+H*.5,.784,1.531,H,1.116,i%2?clay:0xd79152);
   B(q,x,4.212+H*.5,.786,.258,H+.036,1.141,cream);
   B(q,x,4.212+H*.567,.775,1.569,.07,1.179,cream)
 }
 for(let x of [-.37,.37]){
   C(q,x,1.234,.951,.32,.92,ink);
   R(q,x,.967,1.071,.662,.426,1.072,ink,.14);
   C(q,x,1.697,.947,.354,.108,gold)
 }
 for(let s of S)lamp(q,s*3.736,8.985,.909);
 for(let i=-2;i<=2;i++)starStamp(q,i*1.513,7.059,.418,.29,gold);
 box(33.442,3.819,12.418,9.638,7.668,1.836);
 for(let [x,z,c] of [[36,16.631,navy],[35,27,teal]]){
    R(g,x,1.29,z,4.25,2.56,2.41,c,.18);box(x,1.28,z,4.25,2.56,2.41);
    B(g,x,1.84,z,4.34,.099,2.47,ink);
    for(let s of S)B(g,x+s*1.39,1.31,z,.27,2.63,2.5,gold);
    B(g,x,1.342,z-1.213,.687,.671,.161,shine)
 }
 // Dipped lantern on a cord announces the east turn.
 C(g,23,10.452,21.5,.062,4.127,clay,8);
 for(let [r,y,ht,c] of [[.347,9.057,.222,gold],[.837,8.579,.865,navy],[.746,7.576,1.23,lit],[.826,6.961,.176,gold],[.43,6.794,.229,navy]])C(g,23,y,21.5,r,ht,c,8);
 for(let s of S)for(let a of S)C(g,23+s*.534,7.632,21.5+a*.532,.046,1.367,gold,6)
}

// The Little Keep. Rooms are measured for the resident, not for the child
// who built the shell. +z is the bridge. The turret wraps around the newel.
function* interior51(h){
 const n=stage50(),palace=n===5,lush=n>=4;
 const g=h.g,B=cube,C=cyl,G=group,R=roundBox,oak=palace?0xffe3b2:lush?0x20675d:0x924932,bark=palace?0x363155:lush?0x0f4747:0x56283a,grain=palace?0xeaa859:lush?0x58a483:0xbc6741,
   brass=0xe5a334,honey=0xffd170,ember=0xc73042,ivy=0x177474,blue=palace?0x542754:lush?0x115a60:0x16436a,ink=0x172946,
   paper=0xffedc5,white=0xfff7da,light=flat(0xffe58e),red=palace?0x8e1948:lush?0x29786c:0xa62b3d,teal=0x158590;
 const roll=seed8(9151),pair=[-1,1],pole=(p,a,b,r,c)=>rod12(p,a,b,r,c),T0=2*pi;
 const sphere=(p,x,y,z,r,c)=>mesh(p,unit27(14,9),c,x,y,z).scale.setScalar(r);
 const art=(w,d,draw,lit=false)=>new (lit?T.MeshBasicMaterial:T.MeshLambertMaterial)({map:tex(w,d,draw)});
 const ground=(p,x,y,z,w,d,c)=>{const o=mesh(p,new T.PlaneGeometry(w,d),c,x,y,z);o.rotation.x=-pi/2;return o};
 const shade=(x,z,w,d,a=.46,y=0)=>yShade11(g,x,y+.071,z,w,d,a);
 function crest(p,x,y,z,r,theta=0){
  const a=G(p,x,y,z);a.rotation.y=theta;
  for(const [radius,at,c] of [[1,0,brass],[.93,.063,ink],[.854,.101,teal],[.73,.13,blue]])C(a,0,0,at,r*radius,.081,c,32).rotation.x=pi/2;
  starStamp(a,0,0,.194,r*.61,honey);
  for(let i=0;i<12;i++) sphere(a,r*.834*sin(i*pi/6),r*.834*cos(i*pi/6),.154,.047*r,brass);
  for(let k of pair)for(let i=0;i<3;i++){
   const w=r*(1.51-.39*i);B(a,k*(r*.85+w/2),r*(.46-i*.34),0,w,.24*r,.103,i===1?brass:honey).rotation.z=k*.165
  }
 }
 function lamp(p,x,y,z,r=1){
  const u=G(p,x,y,z);u.scale.setScalar(r);
  C(u,0,0,0,.37,1.11,light,8);
  for(let i of pair){C(u,0,i*.53,0,.475,.164,brass,8);C(u,0,i*.66,0,.312,.102,ink,8)}
  for(let i=0;i<6;i++)C(u,.355*sin(i*pi/3),0,.355*cos(i*pi/3),.021,1.11,brass,6)
  sphere(u,0,-.81,0,.135,brass);
 }
 // Wide lacquered boards, knots and age lines with staggered butt joints.
 const floor=art(1536,1152,(p,w,d)=>{
  p.fillStyle='#753828';p.fillRect(0,0,w,d);
  for(let j=0;j<40;j++){
   const y=j*d/40;
   for(let x=-358*roll();x<w;){
    const l=184+roll()*236;
    p.fillStyle=['#bb7348','#d38550','#c77b4b','#bf7446','#d08856','#d8905d'][Math.floor(roll()*6)];
    p.fillRect(x,y+.8,l-.9,d/40-1.1);
    p.fillStyle='#ffcf8caa';p.fillRect(x,y+.9,l-.9,1.06);
    for(let k=0;k<20;k++){
     let a=x+roll()*(l-58),b=y+roll()*25+2;
     p.strokeStyle=k%3?'#79261c25':'#ffe5a638';p.beginPath();p.moveTo(a,b);p.quadraticCurveTo(a+26,b+roll()*3,a+roll()*55,b);p.stroke()
    }
    if(roll()<.42){p.beginPath();p.ellipse(x+l*.31,y+14,6,1.73,0,0,T0);p.strokeStyle='#65352044';p.stroke()}
    x+=l
   }
  }
 });
 if(lush){
   const c=floor.map.image.getContext('2d');c.fillStyle=palace?'#a87253':'#6b3726';c.fillRect(0,0,1536,1152);
   for(let j=0;j<18;j++)for(let i=0;i<24;i++){
    c.save();c.translate(i*64,j*64);
    if(palace){
     c.fillStyle=(i+j)%2?'#ead9b6':'#fff3d9';c.fillRect(.62,.62,62.76,62.76);
     c.lineWidth=1;c.strokeStyle='#9b694222';
     for(let j=0;j<4;j++){let t=roll()*53;c.beginPath();c.moveTo(1,t);c.bezierCurveTo(21,t+17,41,t-15,63,t+2);c.stroke()}
     for(let x of [0,64])for(let y of [0,64]){
       c.fillStyle='#b78643';c.beginPath();c.moveTo(x,y);c.lineTo(x===64?54:10,y);c.lineTo(x,y===64?54:10);c.fill();
       c.fillStyle='#312752';c.fillRect(x===64?60:0,y===64?60:0,4,4)
     }
    }else{
     if((i+j)%2){c.translate(64,0);c.rotate(pi/2)}
     for(let q=0;q<4;q++){
      c.fillStyle=['#bc7241','#b96a40','#d68d51','#a85535'][Math.floor(roll()*4)];
      c.fillRect(.61,q*16+.52,62.84,14.95);
      c.fillStyle='#ffe3aa88';c.fillRect(1,q*16+1,62,1.3)
     }
    }
    c.restore()
   }
   floor.map.needsUpdate=true
 }
 if(decor50('floor')){
   const p=floor.map.image.getContext('2d');
   p.globalCompositeOperation='color';p.fillStyle=color8(decor50('floor'));p.fillRect(0,0,1536,1152);
   p.globalCompositeOperation='source-over';floor.map.needsUpdate=true
 }
 ground(g,0,.015,0,80,62,floor);h.box(0,-.51,0,81,1.02,63);
 const cloth=art(768,768,(p,w,d)=>{
  p.translate(384,384);
  const ray=(x,y,r,c,s=5)=>{
   p.beginPath();for(let i=0;i<s*2;i++){let t=i*pi/s,l=i%2?.47*r:r;p.lineTo(x+l*sin(t),y-l*cos(t))}p.closePath();p.fillStyle=c;p.fill()
  };
  for(let [l,c] of palace?[[384,'#24183a'],[378,'#dd9f43'],[370,'#461947'],[335,'#ffe289'],[330,'#8f1749']]:lush?[[384,'#132e44'],[378,'#efaa3a'],[370,'#084733'],[335,'#ffdd8f'],[330,'#11736c']]:[[384,'#51263a'],[378,'#df9938'],[370,'#821f41'],[335,'#ffc360'],[330,'#b82c43']]){p.fillStyle=c;p.fillRect(-l,-l,2*l,2*l)}
  for(let i=0;i<4;i++){for(let j=-6;j<=6;j++)ray(j*54,353,15,j%2?'#ed9842':'#ffe9ac',4);p.rotate(pi*.5)}
  for(let j of [-1,1])for(let i of [-1,1])ray(i*245,j*245,79,'#e76c40',4);
  for(let [r,c] of [[277,'#881b3b'],[262,'#e99737'],[249,'#ffdb81'],[241,'#173558'],[201,'#197887']]){
   p.fillStyle=c;p.beginPath();p.arc(0,0,r,0,T0);p.fill()
  }
  for(let i=0;i<32;i++)ray(222*sin(i*pi/16),222*cos(i*pi/16),12,'#ffc968',4);
  ray(0,0,196,'#114061',16);ray(0,0,164,'#e75936');ray(0,0,143,'#ffc761');ray(0,0,95,'#ffe8a0');
  for(let j=0;j<21000;j++){p.fillStyle=j%2?'#f8efbe28':'#4a051829';p.fillRect(768*roll()-384,768*roll()-384,3,1.5)}
 });
 ground(g,0,.057,-1,18.4,18.4,cloth);
 for(const u of pair)for(let i=0;i<34;i++)B(g,-8.72+i*.529,.043,-1+u*9.36,.287,.035,.338,0xffcd88)
 const timber=(p,x,y,z,w,e,d,c,collide=false)=>{B(p,x,y,z,w,e,d,c);if(collide)h.box(x,y,z,w,e,d)};
 // Local wall spans and doorways are cut once and trimmed on BOTH sides.
 function wall(x,z,L,H,col,along=false,doors=[],base=0){
  const v=G(g,x,base,z);if(along)v.rotation.y=-pi/2;
  function part(a,b,lo=0){
   const w=b-a,t=(a+b)/2,y=(lo+H)/2,e=H-lo;
   if(w<.02)return;
   h.box(x+(along?0:t),base+y,z+(along?t:0),along?.62:w,e,along?w:.62);
   let windows=[];
   if(!lo&&(abs(x)===40||abs(z)===31)){
    const positions=along?(x<0?[-24,-4,5,...(lush?[]:[18])]:[-24,-5,4,...(lush?[]:[21])]):z<0?[-33,-23,-14,0,8,17,34]:[-32,-22,-15,14.4,33];
    const span=palace?5.94:5.57;
    for(const center of positions)if(center-span/2>a+.47&&center+span/2<b-.47)windows.push([center-t,span,3.06,palace?11.08:10.16]);
   }
   if(windows.length)perforate53(G(v,t,0,0),w,H-(along?.028:0),.62,col,windows);
   else B(v,t,y-(along?.014:0),0,w,e-(along?.028:0),.62,col);
   if(!lo){
    B(v,t,1.37,0,w,2.7,.66,oak);
    const count=Math.ceil(w/1.04),u=w/count;
    for(let i=0;i<count;i++)B(v,a+u*(i+.5),1.37,0,u-.048,i%2?2.156:2.18,.69,lush?i%2?oak:palace?0xf4cd9a:0x1b5d54:i%2?0x87422e:0x8e442f);
    for(let [at,q,d,k] of [[.23,.46,.84,bark],[2.51,.26,.84,bark],[2.72,.21,.93,brass],[2.88,.12,.8,grain]])B(v,t,at,0,w,q,d,k);
   }
   for(let [at,q,d,k] of [[H-.3,.55,.82,bark],[H-.65,.13,.9,brass]])B(v,t,at,0,w,q,d,k)
  }
  let cur=-L/2;
  for(let [u,w,ht=6.9] of doors){
    const a=u-w/2,b=u+w/2;
    part(cur,a);part(a,b,ht);
    for(let j of pair){
      const end=u+j*(w/2+.29);
      B(v,end,ht*.5,0,.645,ht,1,oak);
      B(v,end,ht*.5,0,.115,ht,1.065,brass);
      for(let y of [.42,ht-1.167])B(v,end,y,0,.79,.33,1.18,honey);
      for(let i of pair){
       const o=G(v,u+j*(w/2-.513),ht-.52,i*.371);
       B(o,0,0,0,1.4,.27,.143,grain).rotation.z=-j*.785
      }
    }
    B(v,u,ht+.317,0,w+1.54,.649,1.12,bark);
    B(v,u,ht+.7,0,w+1.87,.175,1.28,brass);
    for(let i of pair)crest(v,u,ht+.352,i*.622,.598,i===1?0:pi);
    cur=b
  }
  part(cur,L/2)
 }
 const sand=decor50('wall')||(palace?0xffedc7:lush?0x95d1b1:0xf6ce92),cream=palace?0xffeacf:0xffdfa1,sea=decor50('wall')||(palace?0xb98e95:lush?0x4b9b82:0x457e8a);
 wall(-40,0,62,12.55,sand,true,lush?[[18,6,7.8]]:[]);wall(40,0,62,12.55,sand,true,lush?[[21.5,7,8]]:[]);
 if(lush)for(let side of [false,true])courtFrames55(g,side,n);
 wall(0,31,79.37,12.55,lush?sand:0xae5e38,false,[[0,16,8.2],[23,5.4,6]]);
 wall(0,-31,79.37,12.55,cream);
 // The rooms share a timber skeleton. Keep the outer hearth, headboard
 // and casework walls, then open the long views from the entry to the stair.
 const sandR=lush?sand:0xda8760;
 function runWall(a,b,z,c){wall((a+b)/2,z,b-a,11.23,c)}
 runWall(-39.65,-7.08,-14,sea);runWall(18.37,39.65,-14.104,sea);
 runWall(-39.65,-19.09,11,sand);runWall(27.95,39.65,11,sand);
 // A permanent island holds the tyre rack and the charging station. Both
 // ends of the bay are open to the hall and the south wall behind the car.
 for(let s of pair){
   if(s===1)wall(12,21,8.44,10.91,sea,true);
   else wall(-12,19.23,10.84,10.91,sea,true);
 }
 // Curves have their own thickness. Thin dark backs and gold pencil-lines
 // are inset into each beam so the front and back read from both rooms.
 function rib(a,x,y,z,w,rise,depth,c,rot=0,base=.46){
   const v=G(a,x,y,z);v.rotation.y=rot;
   for(let k=0;k<=1;k++){
     const S=new T.Shape(),X=w*.5-.052-(k?.046:0),L=base*(k?.265:1),drop=k?base*.37:0;
     for(let i=0;i<=18;i++){
       const t=i/18,xx=X*(2*t-1),yy=rise*(1-(2*t-1)**2)-drop;
       if(i)S.lineTo(xx,yy);else S.moveTo(xx,yy)
     }
     for(let i=18;i>=0;i--){
       const t=i/18,xx=X*(2*t-1),yy=rise*(1-(2*t-1)**2)-drop-L;
       S.lineTo(xx,yy)
     }
     S.closePath();const d=depth+(k?.044:0);
     mesh(v,new T.ExtrudeGeometry(S,{depth:d,bevelEnabled:false}),k?brass:c,0,0,-d/2);
   }
 }
 function arcade(x,z,w,rot=0,high=10.84){
   const v=G(g,x,0,z);v.rotation.y=rot;
   const rise=w>18?2.31:w>12?1.85:1.45;
   B(v,0,high+.206,0,w+.27,.575,.661,bark);
   B(v,0,high+.52,0,w+.285,.158,.787,brass);
   rib(v,0,high-rise+.091,0,w,rise,.626,oak,0,.523);
   for(let s of pair){
     B(v,s*(w*.5-.283),high-.94,0,.69,2.17,.76,oak);
     B(v,s*(w*.5-.283),high-2.039,0,.861,.185,.87,honey);
     for(let i=1;i<=2;i++){
       const t=.5-i*.063,l=rise*(2*t)**2;
       B(v,w*s*t,high-l*.5,0,.173,l,.411,grain)
     }
   }
   for(let k of pair)starStamp(G(v,0,high+.065,k*.403),0,0,0,.372,honey).rotation.y=k>0?0:pi
 }
 function pier(x,z,hgt=11.23,r=.47){
    const p=G(g,x,0,z);
    h.box(x,hgt*.5,z,r*1.94,hgt,r*1.94);
    C(p,0,hgt*.5,0,r,hgt,oak,12);
    for(let [y,q,c] of [[.41,.78,bark],[.92,.22,honey],[1.27,.111,brass],[7.98,.206,brass],[8.37,.498,grain],[hgt-.36,.62,bark]]){
      C(p,0,y,0,r+.188,q,c,12)
    }
 }
 for(let [x,z] of [[-19.2,11],[-11.69,11],[11.69,11],[27.81,11],[-6.79,-14],[18.3,-14]])pier(x,z);
 arcade(-15.445,11,7.51);arcade(0,11,23.38);arcade(19.75,11,16.12);
 arcade(5.755,-14,25.09);
 for(let s of pair){
   // Remove the interior side walls. Freestanding screens still carry the
   // shields above the benches without enclosing either work or sleep space.
   for(let z of [-8.4,4.6]){
     B(g,s*19.693,4.474,z,.536,8.923,4.426,s>0?sea:sandR);
     B(g,s*19.693,2.494,z,.643,.134,4.471,brass);
     B(g,s*19.693,.246,z,.698,.469,4.498,bark);
     h.box(s*19.693,4.47,z,.559,8.94,4.49);
     for(let i of pair)pier(s*19.693,z+i*2.124,11.27,.272)
   }
   arcade(s*19.693,-1.9,8.75,pi*.5);
   for(let z of [-8.4,4.6]){
      B(g,s*19.693,9.45,z,.775,1.413,4.518,oak);
      B(g,s*19.693,10.55,z,.635,1.105,4.507,bark)
   }
 }
 wall(-7,-22.5,16.36,12.451,0x287472,true,[[0,5.4,6.8]]);
 // The back of the drawer swings into the treasury. The pull hides in a shelf.
 const hidden=G(h.live,-7,0,-25.2),casework=G(new T.Group(),0,0,0);
 const stops=h.box(-7,3.39,-22.5,.69,6.78,5.4);
 function books(p,x,y,z,w,rows,rot){
   const a=G(p,x,y,z);a.rotation.y=rot;
   B(a,0,1.055*rows,-.28,w,2.11*rows,.198,bark);
   for(let j of pair)B(a,j*(w/2-.14),1.07*rows,.24,.28,rows*2.14,.94,oak);
   for(let i=0;i<=rows;i++){
     B(a,0,.116+i*2.1,.23,w,.203,1.04,i===rows?brass:grain);
     if(i===rows)break;
     let cur=-w/2+.295;
     while(cur<w/2-.736){
       let k=.38+roll()*.338,ht=1.01+roll()*.831,r=[red,ivy,blue,ember,ink,teal,0xffc054][Math.floor(roll()*7)];
       B(a,cur+k/2,i*2.1+.214+ht/2,.27,k-.028,ht,.75,r);
       for(let y of [.49,ht+.03])B(a,cur+k/2,i*2.1+y,.653,k-.067,.067,.031,honey);
       cur+=k
     }
   }
 }
 books(casework,0,0,2.69,5.29,3,pi/2);B(casework,.85,2.9,2.62,.94,.57,.31,ember);starStamp(casework,1.35,2.9,2.62,.212,honey).rotation.y=pi/2;
 hidden.add(batch(casework));
 let v=keep51('shelf')?1:0;
 function pivot(){hidden.rotation.y=-v*(2-v)*pi*.5;stops.y2=stops.box.max.y=v>.94?-.02:6.78}
 pivot();h.tick(dt=>{if(keep51('shelf')&&v<1){v=min(1,v+dt*1.34);pivot()}});
 books(g,-6.21,0,-16.99,4.28,3,pi/2);books(g,-6.21,0,-28.03,4.28,3,pi/2);
 // Project one uninterrupted floor pattern over all of the upper slabs.
 // The five-unit balcony strips use the same tile size as the wide wings.
 function upperFloor(x,y,z,w,d){
   const uv=ground(g,x,y,z,w,d,floor).geometry.attributes.uv;
   for(let i=0;i<uv.count;i++){
      uv.setXY(i,.5+(x+w*(uv.getX(i)-.5))/80,.5+(-z-7+d*(uv.getY(i)-.5))/60)
   }
 }
 // North tower rests on a real gallery. The curved stair's full sweep is open.
 for(const [x,z,w,d,y] of [[-10.61,-22.5,58.78,17,12],[21.84,-18.25,6.12,8.5,12]]){
   h.b(x,y-.42,z,w,.84,d,oak);upperFloor(x,y+.022,z,w,d)
 }
 const eave=lush?27.5:22.9,peak=palace?36.92:lush?33.87:28.72;
 // The kitchen supports its original loft. The rest of the front wing
 // carries an exposed timber ceiling all the way to the garage and gate.
 h.b(0,12.98,21.16,80,.862,19.7,0xa65e3c);
 for(let i=1;i<=4;i++)B(g,0,12.36,11.31+i*4,80,.45,.38,bark);
 for(let s of pair){
   if(!lush)h.b(s*30,11.62,-1.5,20,.76,25,oak);
   else{
     h.b(s*30,27.876,-1.5,20,.752,25,blue);
     for(let z of [-13.01,-7.3,-1.5,4.3,10.01])B(g,s*30,27.271,z,20,.439,.42,oak)
   }
 }
 // Two broad entrances from the lookout flank the sun clock. The sill of
 // each arch is flush with the gallery. The clock projects from the centre.
 function upperWall(a,b,z,c,hgt=eave-12,base=12,depth=.559){
   const k=b-a;if(k<=0)return;
   h.b((a+b)/2,base+hgt*.5,z,k,hgt,depth,c)
 }
 if(lush){
   upperWall(-40,-17,-14,blue);upperWall(-7,7,-14,blue);upperWall(17,40,-14,blue);
   for(let s of pair){
     upperWall(s*12-5,s*12+5,-14,blue,eave-20.94,20.94);
     const u=G(g,s*12,12,-14);
     rib(u,0,6.62,0,10.23,2.38,.812,oak,0,.66);
     for(let j of pair){
       B(u,j*5.043,4.412,0,.539,8.824,.826,oak);
       for(let h1 of [.322,5.91,8.55])B(u,j*5.04,h1,0,.782,.351,.946,honey)
     }
     for(let i of pair)crest(u,0,9.24,i*.491,.783,i>0?0:pi);
   }
   h.box(0,15.55,-12.939,6.951,7.11,1.063)
 }else{
   upperWall(-40,40,-14,blue);
   crest(g,0,17.032,-13.543,3.087);
   for(let s of pair){
     const v=G(g,11.46*s,17.28,-13.534);
     B(v,0,.51,0,3.646,7.016,.11,red);
     B(v,0,-2.946,0,2.566,2.566,.107,red).rotation.z=pi/4;
     B(v,0,4.017,0,4.919,.243,.254,brass);
     for(let k of pair)B(v,k*1.641,.505,.076,.126,6.91,.065,honey);
     starStamp(v,0,.536,.078,1.217,honey)
   }
 }
 for(let x of [-33,-25,-19,19,25,33])crest(g,x,16.367,-14.426,1.069,pi);
 // Full elevation window recesses above the entry. The guest loft blocks
 // the far west bay, where the book wall takes the place of a window.
 const paneX=lush?40:20;
 if(lush)upperWall(-40,-11.98,11,sea);
 const end=lush?-11.98:-20,L=paneX-end,x0=end+L*.5;
 {
  const p=G(g,x0,12,11),holes=[];
  for(const x of lush?[-7.94,0,7.94,16,24,32]:[-15,-7.5,0,7.5,15])holes.push([x-x0,palace?6.281:5.995,2.17,eave-13.64]);
  perforate53(p,L,eave-12,.648,blue,holes);h.box(x0,6+eave*.5,11,L,eave-12,.65);
  for(let h of [13.36,eave-1.024])B(p,0,h-12,0,L+.126,.196,.805,brass)
 }
 for(let s of pair){
   const X=s*paneX,p=G(g,X,12,-1.5);p.rotation.y=pi*.5;
   const holes=[-7.927,0,7.927].map(c=>[c,6.117,2.247,eave-13.662]);
   perforate53(p,24.872,eave-12,.653,s>0?blue:sea,holes);
   h.box(X,6+eave*.5,-1.5,.657,eave-12,24.899)
 }
 // Timber ribs, brass knots and two gable ends. The roof itself follows
 // the ridge pitch, with a stepped invisible backing for camera collision.
 const dy=peak-eave,slope=atan2(dy,20);
 for(let s of pair){
   const v=G(g,s*10,eave+dy*.5,-1.5);v.rotation.z=-s*slope;
   B(v,0,.312,0,hypot(dy,20)+.681,.713,25.289,palace?0x282750:lush?0x144658:0x442b45);
   for(let j=1;j<8;j++){
    const X=hypot(dy,20)*(j/8-.5);B(v,X,-.082,0,.113,.149,24.65,lush?brass:oak);
    if(j%2)for(let t of [-8.55,-3.23,3.23,8.55])starStamp(v,X,-.101,t,.393,honey,true)
   }
   for(let j=0;j<8;j++){
     const X=(j+.5)*2.5;h.box(s*X,peak-dy*X/20+.451,-1.5,2.5,1.057,25)
   }
   const shape=new T.Shape();shape.moveTo(-20,-.17);shape.lineTo(0,dy+.106);shape.lineTo(20,-.17);shape.closePath();
   mesh(g,new T.ExtrudeGeometry(shape,{depth:.448,bevelEnabled:false}),blue,0,eave,-1.5+12.5*s-.224);
   crest(g,0,eave+dy*.35,-1.5+12.135*s,1.574,s>0?pi:0)
 }
 for(let z of [-13.537,-7.43,-1.5,4.43,10.535]){
   for(let s of pair){
     B(g,10*s,eave+dy*.5-.266,z,hypot(20,dy)+.319,.633,.493,oak).rotation.z=-s*slope;
     B(g,10*s,eave+dy*.5-.575,z,hypot(20,dy)+.239,.129,.551,brass).rotation.z=-s*slope;
   }
   rib(g,0,eave-.419,z,40,dy*.573,.514,bark,0,.721);
   for(let s of pair)for(let x of [3.5,7.4,11.3]){
      const d=peak-dy*x/20-(eave+dy*.573*(1-(x/20)**2));if(d>.1)B(g,s*x,peak-dy*x/20-d*.5-.191,z,.177,d+.189,.324,brass)
   }
 }
 B(g,0,peak-.382,-1.5,.74,.677,25.044,bark);
 yield;
 if(lush){
   // Perspective changes as the player follows the continuous walkway.
   // Floor slabs never stack. One inner timber band finishes each edge.
   const slab=(x,z,w,d)=>{
     h.b(x,11.596,z,w,.808,d,oak);upperFloor(x,12.019,z,w,d);
     for(let k=-1;k<=1;k++)B(g,x,10.994,z+k*d*.302,w-.108,.407,.267,bark)
   };
   for(let s of pair)slab(s*26.5,-1.5,27,25);
   slab(0,-11.5,26,5);slab(0,8.5,26,5);
   for(let side of [0,1])for(let s of pair){
      const X=side?s*13:0,Z=side?-1.5:-1.5+7.5*s,L=side?15:26;
      const u=G(g,X,12,Z);if(side)u.rotation.y=pi/2;
      const N=side?12:20;
      B(u,0,-.401,0,L+(side?0:.19),.761,.261,blue);
      B(u,0,-.662,0,L-(side?.136:0),.118,.305,brass);
      for(let j=0;j<N+(side?0:1);j++){
         if(side&&j===0)continue;
         const x=L*(j/N-.5),main=j%4===0;
         C(u,x,.773,0,main?.133:.063,1.527,main?oak:brass,8);
         if(main){C(u,x,.321,0,.192,.611,brass,8);sphere(u,x,1.634,0,.173,brass)}
      }
      B(u,0,.126,0,L-.071,.19,.184,oak);
      B(u,0,1.479,0,L-(side?.069:0),.184,.238,bark);
      B(u,0,1.575,0,L-(side?.102:0),.057,.272,honey);
      h.box(X,12.764,Z,side?.241:L,1.528,side?L:.254);
      for(let j of pair){
        let v=G(u,j*L*.292,-1.26,0);v.rotation.y=pi*(side?s===1:s>0);
        B(v,0,-.852,0,2.21,2.713,.12,red);
        for(let i of pair)B(v,i*.989,-.897,.087,.084,2.562,.081,honey);
        B(v,0,-2.276,0,1.566,1.566,.117,red).rotation.z=pi/4;starStamp(v,0,-1.411,.095,.615,honey)
      }
   }
 }
 if(lush){
   // A hand-cranked duck roundabout occupies the western gallery. One
   // moving batch carries all the riders and turns independently of the tent.
   const X=-29.5,Z=-2,Y=12,top=G(g,X,Y,Z);
   const el=(p,x,y,z,a,b,d,c)=>{const o=mesh(p,unit27(12,8),c,x,y,z);o.scale.set(a,b,d);return o};
   ground(g,X,12.047,Z,12,12,cloth);
   shade(X,Z,12.55,12.55,.51,Y);
   for(let [y,r,e,c] of [[.276,4.24,.409,bark],[.49,4.17,.071,honey],[.89,4.08,.751,blue],[1.223,4.149,.105,brass],[1.321,4.116,.091,grain]]){
     C(top,0,y,0,r,e,c,32)
   }
   for(let [w,d] of [[8.46,3.29],[3.29,8.46],[6.42,6.42]])h.box(X,12.76,Z,w,1.45,d);
   h.box(X,15.758,Z,7.82,4.94,7.82);
   C(top,0,3.49,0,.461,4.33,brass,16);
   for(let i of [1.61,5.36])C(top,0,i,0,.813,.456,teal,12);
   for(let [y,r,e,c] of [[5.72,4.55,.172,honey],[6.12,4.44,.721,red],[6.49,4.61,.133,brass]]){
      C(top,0,y,0,r,e,c,32)
   }
   for(let i=0;i<16;i++){
      const t=i*pi/8,p=G(top);p.rotation.y=t;
      const stripe=new T.CylinderGeometry(.272,4.582,2.254,2,1,true,0,pi/8);
      mesh(p,stripe,i%2?white:red,0,7.621,0);
      starStamp(p,0,6.07,4.477,.284,honey);
      el(p,0,5.612,4.397,.118,.116,.118,light);
      if(i%2)el(p,0,.898,4.067,.124,.124,.118,honey)
   }
   C(top,0,9.096,0,.104,1.146,brass,10);sphere(top,0,8.744,0,.45,brass);
   starStamp(top,.07,9.791,0,.679,honey).rotation.y=pi/2;
   const rotor=new T.Group();
   C(rotor,0,1.427,0,4.071,.117,oak,32);
   for(let i=0;i<6;i++){
     const arm=G(rotor);arm.rotation.y=i*pi/3;
     const p=G(arm,0,2.713+.402*(i%2),2.866),c=[teal,ember,ivy][i%3];
     C(arm,0,3.52,2.866,.078,4.253,brass,8);
     el(p,0,0,0,1.048,.602,.655,honey);
     el(p,-.881,.297,0,.505,.243,.399,honey).rotation.z=-.653;
     el(p,.692,.729,0,.542,.562,.529,honey);
     el(p,1.142,.651,0,.423,.122,.288,0xe56332);
     for(let s of pair){
       el(p,-.18,.042,.513*s,.664,.35,.23,c).rotation.z=-.231;
       el(p,.885,.84,.468*s,.081,.095,.076,ink)
     }
     C(p,.689,1.265,0,.414,.153,c,12);
     C(p,.689,1.427,0,.156,.201,white,10,.282);sphere(p,.689,1.554,0,.106,c)
   }
   const wheel=batch(rotor);wheel.position.set(X,Y,Z);h.live.add(wheel);
   const knob=new T.Group();
   C(knob,0,0,-.378,.105,.854,brass,9).rotation.x=pi/2;
   for(let i of pair)ring(knob,i*.264,0,0,.269,.099,honey);
   const key=batch(knob);key.position.set(X+4.583,Y+.927,Z);key.rotation.y=pi/2;h.live.add(key);
   let wind=0;
   h.action(X+4.771,Y+1.22,Z,'Wind the duck carousel',()=>{
     wind=1;
     h.say('Duck parade','Six little captains take another lap around the tower.')
   },3.7);
   h.tick(dt=>{
     wheel.rotation.y+=dt*(.122+1.419*wind);
     key.rotation.z-=dt*wind*2.718;wind=max(0,wind-dt*.107)
   });
   // Shallow library shelves and window seats leave both ends wide open.
   for(let s of pair){
     const z=s<0?-12.93:9.427,x=-29.54;
     B(g,x,12.29,z-s*.531,12.39,.591,2.032,bark);
     B(g,x,12.613,z-s*.512,12.47,.083,2.129,brass);
     h.box(x,12.337,z-s*.531,12.39,.658,2.032);
     books(g,x,Y+.657,z,12.08,3,s<0?0:pi);
     h.box(x,15.33,z-s*.29,12.1,6.67,1.231);
     crest(g,x,20.712,z,1.306,s<0?0:pi);
     for(let j of pair){
       const u=x+j*7.39;
       lamp(g,u,17.551,z-s*.276,1.182);
       B(g,u,18.412,z+s*.456,.18,.169,1.778,bark)
     }
     R(g,-38.19,12.549,-1.47+s*6.67,1.896,.978,6.43,bark,.227);
     R(g,-38.16,13.13,-1.47+s*6.67,1.893,.395,6.39,red,.172);
     h.box(-38.19,12.661,-1.47+s*6.67,1.919,1.336,6.45)
   }
   yield;
 }

 // Entry runner, coat pegs, lost post box and a proper latch.
 const door=(x,w,z,H)=>{
  for(let i=0;i<Math.round(w/.65);i++){
    const W=w/Math.round(w/.65);
    B(g,x-w/2+W*(i+.5),H/2,z,W-.023,H,.48,i%2?0x853a2c:0x93472d)
  }
  for(let y of [.64,H-.64]){
    B(g,x,y,z-.29,w,.32,.172,bark);
    for(let i=0;i<w;i++)sphere(g,x-w/2+i+.42,y,z-.398,.089,honey)
  }
  h.box(x,H/2,z,w,H,.48)
 };
 door(23,5.46,31,6);crest(g,23,4.16,30.54,1.008,pi);
 B(g,21.3,1.736,30.61,.43,1.01,.33,bark);sphere(g,21.3,1.84,30.315,.215,brass);
 ground(g,23,.051,26,6.91,8.26,cloth);
 for(let s of pair)lamp(g,23+s*4.38,4.57,29.92);
 const gate=G(h.live,0,0,31),slats=new T.Group();for(let i=0;i<14;i++)B(slats,(i-6.5)*1.14,4,0,1.114,8,.525,oak);
 for(let y of [.6,4,7.5])B(slats,0,y,-.27,16,.438,.11,ink);crest(slats,0,4,-.47,2.3,pi);gate.add(batch(slats));
 gate.visible=true;
 h.box(0,4,31,16,8,.42);
 // Tie beams seat the braces above the columns. On the smaller keep,
 // a shallow fascia closes off the edge below the high windows.
 for(let z of [-11.68,9.636]){
   B(g,0,eave-.42,z,35.71,.597,.531,bark);
   B(g,0,eave-.673,z,35.43,.109,.593,brass);
   const d=peak-eave;
   for(let i of [-1,0,1]){
     const len=d*(1-abs(i)*.46);
     B(g,i*9.2,eave+len*.5-.324,z,.409,len,.458,oak)
   }
 }
 if(!lush)for(let z of [-14,11]){
   B(g,0,11.56,z,40.12,.932,.807,bark);
   B(g,0,11.67,z,40.07,.144,.903,honey)
 }
 // Four piers separate the main hall from the upper walks.
 for(let s of pair){
   for(let z of [-11.68,9.636]){
     const p=G(g,s*17.91,0,z);
     h.box(s*17.91,eave*.5,z,1.74,eave,1.74);shade(s*17.91,z,5,4);
     C(p,0,eave*.5,0,.741,eave,oak,10);
     for(let [y,r,e,c] of [[.45,1.18,.88,bark],[1,1.07,.26,brass],[1.38,.82,.55,grain],[4,.87,.31,brass],[10,.94,.34,brass],[12.38,1.04,.617,grain],[eave-2.37,1.12,.47,honey],[eave-1.21,1.3,.91,bark]])C(p,0,y,0,r,e,c,10);
     B(p,-s*4.46,eave-3.92,0,.78,11.43,.88,oak).rotation.z=s*.898;
     lamp(p,-s*1.53,6.19,0);B(p,-s*.76,7.13,0,1.78,.17,.17,bark);
   }
   const p=G(g,s*17.91,eave-5.94,-2.122);p.rotation.y=-pi*.5*s;
   B(p,0,.28,0,4.53,8.6,.119,red);B(p,0,4.72,0,5.05,.23,.22,brass);
   for(let i of pair){B(p,i*2.08,.3,.088,.131,8.51,.061,honey);B(p,i*.98,-3.75,.103,2.87,.22,.095,brass).rotation.z=.38*i}
   crest(p,0,-.75,.15,.918);
   C(p,0,4.89,0,.084,2.836,bark,8);
   B(g,s*17.91,eave-.461,-1.5,.544,.652,24.951,oak)
 }
 const chY=palace?17.43:lush?16.52:14.32;
 const ch=G(g,0,chY,-1.5);if(lush)luxury53(h,n);
 C(ch,0,(peak-chY+2.48)*.5,0,.132,peak-chY-2.39,brass,12);C(ch,0,2.53,0,.56,1.16,honey);
 for(let y of [0,.44])ring(ch,0,y,0,4.17,.144,brass).rotation.x=pi/2;
 for(let j=0;j<10;j++){
  let x=4.17*sin(j*T0/10),z=4.17*cos(j*T0/10);
  pole(ch,[0,3.3,0],[x,.49,z],.05,honey);lamp(ch,x,-.35,z,1.17)
 }
 for(let j=0;j<3;j++)ring(ch,0,.4,0,1.83,.081,honey).rotation.y=j*pi/3;
 sphere(ch,0,.4,0,.91,light);
 yield;
 // A continuous 270° winding stair. The contact function below uses the
 // same polar coordinates as the treads, so the inside edge never snags.
 const cx=27,cz=-22.5,R1=2.28,R2=7.69,N=42,sweep=pi*1.5,arc=i=>pi/2-i*sweep/N;
 const pos=(i,y,r)=>[cx+r*cos(arc(i)),y,cz+r*sin(arc(i))];
 function wedge(i,rin,rout,hi,thick,c){
   const p=new T.Shape();
   for(let [k,r] of [[i,rin],[i,rout],[i+1,rout],[i+1,rin]]){
     const inset=c===grain?0:c===brass?.053:.022;
     const [x,,z]=pos(k+(k===i?inset:-inset),0,r);p.curves.length||k!==i||r!==rin?p.lineTo(x,-z):p.moveTo(x,-z)
   }
   p.closePath();
   mesh(g,new T.ExtrudeGeometry(p,{depth:thick,bevelEnabled:false}),c,0,hi-thick,0).rotation.x=-pi/2
 }
 C(g,cx,11.4,cz,1.93,22.8,bark,24);h.box(cx,11.55,cz,3.36,23.1,3.36);
 for(let y of [.3,1.07,6,10,15,21.2])C(g,cx,y,cz,2.085,.34,brass);
 for(let j=0;j<N;j++){
   let y=(j+1)*12/N;
   wedge(j,1.9,7.8,y,.324,grain);wedge(j,3.43,6.43,y+.016,.028,0x125475);
   for(let r of [3.41,6.34])wedge(j,r,r+.1,y+.033,.03,brass);
   for(let r of [R1,R2]){
    const a=pos(j,y+1.53,r),b=pos(j+1,y+1.53+12/N,r);
    pole(g,a,b,.116,bark);
    const [x,,z]=a;
    if(j%2===0){
      C(g,x,y+.75,z,.092,1.628,brass,8);
      sphere(g,x,y+1.53,z,.17,brass)
    }
    const [rx,,rz]=pos(j+.5,0,r+(r<3?-.11:.235));h.box(rx,y+.58,rz,r<3?.19:.282,1.87,r<3?.19:.282)
   }
 }
 for(let k of [0,N])for(let r of [R1,R2]){
   const [x,,z]=pos(k,0,r);C(g,x,12*k/N+.91,z,.188,1.8,bark,10);sphere(g,x,12*k/N+1.92,z,.24,honey)
 }
 const progress=(x,z)=>{
   let a=pi/2-atan2(z-6000-cz,x-6000-cx);
   return a<-.36?a+T0:a
 };
 h.wind51={x:6027,z:5977.5,dx:1,dz:0,w:2.69,h:12,len:sweep*5,run:2.54,offset:.07,high:12,
   tilt:new T.Quaternion(),along(x,z){return 5*progress(x,z)},
   across(x,z){return abs(hypot(x-6027,z-5977.5)-5)},
   slope(x,z){return 12*clamp(progress(x,z)/sweep,0,1)},
   level(x,z){let u=clamp(progress(x,z)/sweep,0,1);return u*12+.15*min(1,u*N,(1-u)*N)}
 };
 // A small hoist gives less confident climbers a second route.
 function rail(x,z,X,Z){
   let n=Math.ceil(hypot(X-x,Z-z)/1.125);
   for(let i=0;i<=n;i++){
     let a=x+(X-x)*i/n,b=z+(Z-z)*i/n;
     C(g,a,12.85,b,i%4?.074:.125,1.69,i%4?ivy:oak,8);
     if(i%4===0)sphere(g,a,13.57,b,.183,honey)
   }
   pole(g,[x,13.5,z],[X,13.5,Z],.112,bark);
   h.box((x+X)/2,12.83,(z+Z)/2,abs(x-X)+.18,1.66,abs(z-Z)+.18)
 }
 rail(18.68,-30.81,18.68,-22.54);rail(24.78,-22.45,24.78,-14.22);
 for(let y of [.32,12.27]){
   C(g,12,y-.141,-23,2.14,.28,oak,24);C(g,12,y,.0-23,1.87,.081,brass,24);
   C(g,12,y+.043,-23,1.59,.035,ink,24);starStamp(g,12,y+.078,-23,.857,brass,true);
 }
 for(let s of pair){C(g,12+s*2,11.5,-23,.074,23,honey,8);h.box(12+s*2,10,-23,.15,20,.15)}
 const lift=G(h.live,12,0,-23);h.lift51=lift;
 // A lookout above the roof, crescent glazing, tiny star sights.
 for(let [x,z,w,a] of [[0,-31,80,0],[-40,-22.42,16.966,pi/2],[40,-22.42,16.966,-pi/2]]){
   const u=G(g,x,12,z);u.rotation.y=a;
   {
     B(u,0,1,0,w,2,.693,ivy);
     B(u,0,2.1,.07,w,.31,.84,honey);
     
     B(u,0,10.69,0,w,.795,.75,bark);
     let n=Math.round(w/5.67);
     for(let i=0;i<=n;i++){
       const x=w*(i/n-.5);B(u,x,6.07,.189,.39,8.32,.34,oak);
       for(let s of pair)B(u,x+s*.69,9.41,.23,2.2,.27,.16,honey).rotation.z=-.79*s
     }
   }
   h.box(x,17.56,z,a===0||a===pi?w:.55,11.14,a===0||a===pi?.55:w)
 }
 h.b(0,23.36,-22.55,80,.79,17,oak);
 for(let x=-38;x<40;x+=5.4)B(g,x,22.74,-22.52,.34,.73,17,bark);
 for(let x of [-35,-16,2,16,31]){C(g,x,21,-22.5,.041,4,bark);lamp(g,x,18.8,-22.5,1.25)}
 ground(g,-25,12.063,-22.5,11.45,11.45,cloth);
 for(let j=0;j<3;j++){let r=2.5-j*.46;C(g,-25,12.19+j*.39,-22.5,r,.38,j===1?brass:ink);h.box(-25,12.19+j*.39,-22.5,r*1.52,.38,r*1.52)}
 C(g,-25,17.47,-22.5,.143,9.72,brass);sphere(g,-25,22.29,-22.5,.425,honey);
 const flag=G(h.live,-25,0,-22.5),f=new T.Group();
 for(let j=0;j<20;j++){
    const v=j<13?0:(j-12)/8;
    for(let s of pair)B(f,.176+j*.309,s*(.845+v*.45),.165*sin(j*.42),.318,1.701-.89*v,.115,j<2?brass:ember)
 }
 if(ready50('kip'))for(let i=0;i<3;i++)for(let j of [-1,1]){
    const badge=G(f,4.32+.39*i,1.12-.12*i,.34*j);badge.rotation.y=j>0?0:pi;
    starStamp(badge,0,0,0,.163,[ivy,white,brass][i])
 }
 crest(f,2.5,0,.321,.935);crest(f,2.5,0,-.321,.935,pi);flag.add(batch(f));
 let t=keep51('home')?1:0;
 h.tick((dt,T)=>{if(keep51('home'))t=min(1,t+dt*.56);flag.visible=!!keep51('home');flag.position.y=15.1+t*4.75;flag.rotation.y=.135*sin(T*1.7)});
 yield;
 // The empty alcoves take familiar relics from the player's own save.
 const showcase=[['The crossed margins',has16('crest49')],['The first pennant',has16('pennant49')],['Three lights',!!stats.yardCrowns11]];
 ground(g,-23,.051,-22.5,17,11,cloth);
 for(let [j,x] of [[0,-31],[1,-23],[2,-15]]){
    const p=G(g,x,0,-26);
    C(p,0,1,0,1.44,2,oak,12);C(p,0,.24,0,1.6,.39,bark,12);
    C(p,0,1.89,0,1.59,.21,brass,12);C(p,0,2.05,0,1.49,.15,blue,12);
    h.box(x,1,-26,2.85,2.14,2.85);shade(x,-26,5,5);
    const relic=showcase[j][1];
    if(relic&&j===0){B(p,0,2.684,0,2.14,1.49,.108,paper).rotation.x=-.29;starStamp(p,0,2.74,.23,.47,ivy)}
    if(relic&&j===1){C(p,-.79,3.49,0,.052,2.86,brass,10);B(p,.25,4.25,0,2.1,1.257,.12,ember);starStamp(p,.25,4.25,.08,.49,honey)}
    if(relic&&j===2){lamp(p,0,3,0,1.14)}
    if(!relic)ring(p,0,2.16,0,.61,.056,honey).rotation.x=-pi/2;
    h.action(x,1.46,-24.64,showcase[j][0],()=>h.say(showcase[j][0],(relic?['Kip left a blank beneath the towers. Now there’s room for two signatures.','The pennant fits the deep groove in the wood. Someone has been keeping a place for you.','The backyard lanterns glow in miniature, right down to the little brass handles.']:['Two torn corners of a sketch would fit the clasps. Try the far ends of the Underpost.','A small inscription. “For the one who brings the post home.” Has Kip received his letter?','A faint smell of clover. Win a crown in the backyard to light this lantern.'])[j]),3)
 }
 // A raised plinth for the escape hatch, tucked behind two travelling trunks.
 for(let [x,z,c] of [[-37,-17,ivy],[-37,-27,red],]){
    R(g,x,1.29,z,4.25,2.56,2.41,c,.18);h.box(x,1.28,z,4.25,2.56,2.41);
    B(g,x,1.84,z,4.34,.099,2.47,bark);
    for(let s of pair)B(g,x+s*1.39,1.31,z,.27,2.63,2.5,honey);
    shade(x,z,7,4)
 }
 const hatch=G(g,-39.47,0,-22.5);hatch.rotation.y=pi/2;
 B(hatch,0,1.89,0,4.72,3.78,.28,bark);
 for(let j=-2;j<=2;j++)B(hatch,j*.831,1.73,.23,.797,3.46,.179,oak);
 for(let y of [.52,2.88])B(hatch,0,y,.34,4.17,.166,.114,brass);
 ring(hatch,0,1.39,.47,.374,.075,brass);lamp(hatch,0,5,.38);
 postalHall55(g,n,h);
 const post=G(g,16,.06,26.8);C(post,0,.93,0,.201,1.88,bark);
 R(post,0,2.11,0,2.41,1.55,1.24,red,.26);B(post,0,2.29,-.628,1.73,.196,.09,ink);
 B(post,0,2.18,-.825,1.336,.08,.49,paper).rotation.x=.32;
 C(post,1.092,2.76,0,.062,1.83,brass);B(post,1.417,3.43,0,.739,.55,.16,honey);
 h.box(16,1.5,26.8,2.5,3,1.4);shade(16,26.8,5,3);
 // Side benches and the round shields of the toy patrol.
 for(let s of pair)for(let z of [-8.4,4.6]){
    const x=17.69*s;
    B(g,x,.84,z,1.65,.279,4.17,grain);h.box(x,.48,z,1.7,.97,4.21);shade(x,z,3.24,6.48);
    for(let k of pair)B(g,x,.398,z+1.6*k,1.4,.816,.255,bark);
    const p=G(g,19.31*s,5.98,z);p.rotation.y=-s*pi/2;crest(p,0,0,0,1.03)
 }
}

// The Little Keep • the toy's work and sleep rooms. A king made his bed
// out of curtain scraps. The first guest has come a long way with the mail.
function* atelier51(h) {
 const palace=stage50()===5,lush=stage50()>=4;
 const g=h.g,G=group,B=cube,R=roundBox,C=cyl,J=rod12,signs=[-1,1],
   oak=palace?0xffdea4:0x8f482b, walnut=palace?0x302443:0x51283a, pine=palace?0xe2ae72:lush?0x369380:0xc27644, honey=0xe9a455, ink=0x22213c,
   brass=0xf1a434, glint=0xffdb77, red=palace?0x9a1647:lush?0x18766b:0xc3333d, claret=0x7c263e, clay=0xba4c38,
   sapphire=palace?0x562b60:lush?0x07534d:0x1a4683, night=palace?0x601241:lush?0x143f49:0x142847, sea=0x116376, teal=0x11918c, ice=0x86d3c6,
   cream=0xffe8bb, white=0xfff4d2, grey=0x8ca3ab, gun=0x424764, leaf=0x548440,
   mint=0x8fb748, goldLight=flat(0xffc859),lit=flat(0xfff4b3);
 function spot(x,z,a=0){let q=G(g,x,0,z);q.rotation.y=a;return q}
 function shade(x,z,w,d){h.shade(x,.05,z,w,d,.5)}
 function stop(x,z,w,d,top){h.box(x,top*.5,z,w,top,d)}
 function el(q,x,y,z,w,r,d,c){let o=mesh(q,unit27(12,8),c,x,y,z);o.scale.set(w,r,d);return o}
 function dot(q,x,y,z,r,d,c,n=16){const m=C(q,x,y,z,r,d,c,n);m.rotation.x=pi/2;return m}
 function star(q,x,y,z,r,c=brass){starStamp(q,x,y,z,r,c)}
 function cord(q,x,y,z,X,Y,Z,r,c){J(q,[x,y,z],[X,Y,Z],r,c)}
 function badge(q,x,y,z,r){
    const p=G(q,x,y,z);p.scale.setScalar(r);
    for(let j of signs){
      for(let i=0;i<3;i++){B(p,j*(1.05-.128*i),.27-i*.259,.02,1.31-.25*i,.177,.1,brass).rotation.z=j*.31}
    }
    dot(p,0,0,.052,.736,.18,walnut,24);dot(p,0,0,.155,.688,.067,brass,24);
    dot(p,0,0,.206,.588,.067,red,24);star(p,0,0,.267,.446,glint)
 }
 // Eight hand-drawn surfaces share an atlas, including the bridge plans,
 // embroidered bed mat, post office wallpaper and rally chart.
 const swatches=new T.MeshLambertMaterial({map:tex(1536,768,c=>{
   const blue='#153361',wine='#972a3e',milk='#ffedbb',sun='#ffbd48',pale='#c9e7d8',bright='#f46634',green='#1b7675';
   function rect(x,y,w,d,col){c.fillStyle=col;c.fillRect(x,y,w,d)}
   function disk(x,y,r,col,pen=0){c.beginPath();c.arc(x,y,r,0,2*pi);paint(col,pen)}
   function paint(col,w){if(w){c.strokeStyle=col;c.lineWidth=w;c.stroke()}else{c.fillStyle=col;c.fill()}}
   function stroke(col,w,...xy){c.beginPath();for(let i=0;i<xy.length;i+=2)c[i?'lineTo':'moveTo'](xy[i],xy[i+1]);if(!w)c.closePath();paint(col,w)}
   function sunburst(x,y,n,r,R,col){
     c.beginPath();for(let i=0;i<n*2;i++){
       const a=pi*i/n,b=i%2?R:r;
       c[i?'lineTo':'moveTo'](x+sin(a)*b,y-cos(a)*b)
     }c.closePath();paint(col,0)
   }
   function word(s,y,h=32,col=milk){c.textAlign='center';c.font='900 '+h+'px "Lilita One", sans-serif';c.fillStyle=col;c.fillText(s,192,y,332)}
   for(let k=0;k<8;k++){
     c.save();c.translate(k%4*384,Math.floor(k/4)*384);c.beginPath();c.rect(0,0,384,384);c.clip();c.lineJoin='round';
     if(k===0||k===2){
       const colors=k?[green,bright,wine,milk]:[blue,wine,'#397294',sun];
       [0,10,14,18,46,49,55,64].forEach((l,i)=>rect(l,l,384-2*l,384-2*l,[colors[2],colors[3],colors[0],colors[1],colors[3],colors[0],colors[3],colors[0]][i]));
       for(let i=0;i<4;i++){
         for(let j=0;j<13;j++){let x=j*26.7+31.8;stroke(colors[3],0,x-10,32,x,22,x+10,32,x,42);disk(x,32,4,colors[2])}
         sunburst(85,85,4,17,6,milk);c.translate(384,0);c.rotate(pi/2)
       }
       if(k){
         for(let j=0;j<5;j++)for(let i=0;i<5;i++){
           const x=i*46+100,y=100+j*46;
           if((i+j)%2){stroke(milk,0,x-20,y,x,y-20,x+20,y,x,y+20);sunburst(x,y,5,13,8,bright)}
           else if(i+j>0&&i+j<8){disk(x,y,14,wine);disk(x,y,11,sun);disk(x,y,9,wine);disk(x,y,5,milk)}
         }
       }else{
         disk(192,192,99,sun,3);disk(192,192,91,'#256592');disk(192,192,80,wine);
         sunburst(192,192,16,119,47,sun);sunburst(192,192,8,96,18,milk);disk(192,192,40,blue);sunburst(192,192,5,34,18,sun);
       }
       for(let j=0;j<384;j+=3)rect(0,j,384,1,'#ffcc9422')
     }else if(k===1||k===4){
       const f=k===1;
       rect(0,0,384,384,f?'#21556c':blue);
       for(let i=0;i<384;i+=24){
         rect(i,0,1,384,'#7fc6e648');rect(0,i,384,1,'#7fc6e648')
       }
       if(f){
         word('DRAWBRIDGE',49,39);stroke(milk,3,24,63,362,63);
         stroke(pale,5,31,307,31,93,52,93,52,124,83,124,83,93,106,93,106,307,356,307);
         disk(108,294,12,sun,6);disk(67,186,26,pale,3);disk(67,186,16,sun,4);
         stroke(milk,3,67,158,146,97,248,166);stroke(milk,3,49,166,143,91,249,160);disk(144,97,8,pale,5);
         stroke(sun,6,110,292,246,153,256,164,122,302);stroke(sun,3,121,288,317,288);
         stroke(milk,3,240,220,304,179,355,179);
         for(let i=0;i<4;i++)rect(310,149+6*i,40-i*4,3,pale);
         word('No. 01   /   WINCH PIN',356,21,sun)
       }else{
         for(let i=0;i<4;i++)disk(192,192,32*(i+1),pale,1.25);
         for(let j=0;j<41;j++)sunburst(8+(j*43)%365,61+(j*185)%262,4,4+2*(j%3),1.8,sun);
         stroke(milk,2,96,192,168,249,180,221,221,219,241,153,300,179);
         for(let [x,y] of [[96,192],[168,249],[180,221],[221,219],[241,153],[300,179]])sunburst(x,y,4,11,3.5,milk);
         word('NIGHT WATCH',43,27,sun);word('THE LITTLE BEAR',361,23,pale)
       }
     }else if(k===3){
       rect(0,0,384,384,'#faa942');disk(199,167,100,milk);
       stroke('#e06c2e',0,0,134,58,112,124,183,257,129,310,167,384,145,384,384,0,384);
       stroke(green,0,0,182,55,164,146,216,265,164,318,199,384,165,384,384,0,384);
       stroke(blue,0,0,202,120,243,298,218,384,191,384,384,0,384);
       stroke(milk,0,34,317,216,235,287,235,147,317);
       for(let j=0;j<2;j++)for(let i=0;i<24;i++)rect(i*16,350+j*16,16,16,(i+j)%2?blue:milk);
       rect(57,173,249,81,'#ce3029');rect(193,138,67,49,'#ce3029');rect(198,145,44,28,blue);
       for(let x of [110,260]){disk(x,246,33,blue);disk(x,246,20,milk);disk(x,246,9,blue)}
       disk(176,207,27,milk);c.save();c.translate(-16,0);word('1',219,34,blue);c.restore();
       word('FINCH LANE',57,55,blue);word('HILL CLIMB',339,33)
     }else if(k===5){
       rect(0,0,384,384,green);
       for(let j=0;j<8;j++)for(let i=0;i<8;i++){
         const x=24+i*48,y=24+j*48;
         if((i+j)%2){disk(x,y,15,milk);sunburst(x,y,8,13,7,bright);disk(x,y,5,sun)}
         else{stroke('#54a989',0,x-18,y,x,y-18,x+18,y,x,y+18);disk(x,y,5,milk)}
       }
     }else if(k===6){
       rect(0,0,384,384,wine);
       for(let j=0;j<4;j++)for(let i=0;i<12;i++)rect(i*32,91*j+10,18,5,i%2?sun:milk);
       word('LETTER ROOM',68,47);word('SORTED BY PAW',161,43);word('TEA  &  TOAST',254,44);word('LITTLE KEEP',348,46)
     }else{
       rect(0,0,384,384,'#353451');word('01',268,224);
       for(let j=0;j<4;j++){rect(19,18,75,8,sun);rect(18,19,8,75,sun);c.translate(384,0);c.rotate(pi/2)}
     }
     c.restore()
   }
 })});
 function print(q,x,y,z,w,d,k,flat=false,part=0){
   const a=new T.PlaneGeometry(w,d),uv=a.attributes.uv;
   for(let i=0;i<4;i++)uv.setXY(i,(k%4+.006+.988*uv.getX(i))/4,1-(Math.floor(k/4)+(k===6?(part*92+86-68*uv.getY(i))/384:.994-.988*uv.getY(i)))/2);
   const t=mesh(q,a,swatches,x,y,z);if(flat)t.rotation.x=-pi/2;return t
 }
 function frame(q,x,y,z,w,d,k,part=0){
   B(q,x,y,z,w+.23,d+.23,.131,walnut);B(q,x,y,z+.071,w+.094,d+.094,.037,honey);
   print(q,x,y,z+.1,w,d,k,false,part)
 }
 function carpet(x,z,w,d,k,a=0){
   let q=spot(x,z,a);
   B(q,0,.047,0,w,.033,d,k===0?night:claret);
   print(q,0,.076,0,w,d,k,true);
   for(let i=-19;i<20;i++)for(let j of signs)B(q,i*w/40,.05,j*(d/2+.098),w/61,.04,.197,i%3?cream:honey)
 }
 function books(q,x,y,z,n,a=0){
   for(let i=0;i<n;i++){
     const w=.178,H=.53+.08*sin(i*6.99)+.02*i,
     col=[red,sapphire,teal,brass,walnut][(i+a)%5];
     let p=G(q,x+i*.204,y,z);
     B(p,0,H/2,0,w,H,.406,col);
     B(p,0,H+.004,0,w*.76,.012,.367,cream);
     for(let k of [.12,.18,.83])B(p,0,H*k,.206,w*.94,.022,.018,glint);
     B(p,0,H*.59,.207,.08,.11,.018,cream)
   }
 }
 function herb(q,x,y,z,s=1){
    let p=G(q,x,y,z);p.scale.setScalar(s);
    C(p,0,.195,0,.254,.39,clay,18,.178);C(p,0,.371,0,.272,.103,cream);
    C(p,0,.421,0,.24,.033,walnut);
    for(let i=0;i<6;i++){
       let a=G(p);a.rotation.y=i*2.4;
       el(a,.11,.565+(i%3)*.049,0,.097,.157+(i%3)*.058,.051,i%2?leaf:mint).rotation.z=-.84+.17*(i%3)
    }
 }
 function cup(q,x,y,z,c=cream){
   C(q,x,y+.155,z,.186,.31,c,18,.152);
   C(q,x,y+.312,z,.171,.017,honey);
   C(q,x,y+.32,z,.149,.016,oak);
   ring(q,x+.19,y+.177,z,.085,.028,c)
 }
 function table(q,x,y,z,w,d,l=oak,top=pine){
   for(let s of signs)for(let t of signs){
     let X=x+s*(w/2-.173),Z=z+t*(d/2-.173);
     B(q,X,y*.48,Z,.181,y*.96,.181,l);B(q,X,.14,Z,.206,.12,.206,brass)
   }
   R(q,x,y-.112,z,w,.207,d,l,.064);R(q,x,y-.037,z,w+.066,.074,d+.07,top,.033)
 }
 function stool(q,x,z,c){
   C(q,x,.771,z,.531,.13,oak);C(q,x,.834,z,.517,.065,brass);C(q,x,.9,z,.505,.093,c);
   for(let i=0;i<3;i++){
     let k=G(q,x,0,z);k.rotation.y=2*pi*i/3;
     J(k,[.383,0,0],[.271,.731,0],.086,walnut)
   }
 }
 function chest(q,x,y,z,w,d,c){
    R(q,x,y+.467,z,w,.89,d,c,.052);R(q,x,y+.927,z,w+.046,.151,d+.063,oak,.051);
    B(q,x,y+.81,z+d/2,w-.083,.04,.058,brass);
    for(let a of signs){
      B(q,x+a*w*.391,y+.435,z+d/2+.024,.118,.869,.062,walnut);
      B(q,x+a*w*.391,y+1.009,z,.118,.029,d+.031,walnut);
      dot(q,x+a*w*.391,y+.189,z+d/2+.064,.043,.018,glint)
    }
    B(q,x,y+.738,z+d/2+.052,.302,.29,.074,brass);dot(q,x,y+.736,z+d/2+.099,.048,.044,walnut);return q
 }
 yield;
 // East chamber. The canopy is made from the scalloped hem of a theatre
 // curtain. Stars from the atlas have been stitched onto the counterpane.
 {
   const x=31,z=-10.56,q=spot(x,z);
   carpet(30,-1.88,10.75,10.08,0);
   shade(x,z,6.65,6.9);stop(x,z,3.96,4.24,1.06);
   R(q,0,.532,0,3.8,.28,4.09,oak);
   R(q,0,.785,0,3.518,.296,3.911,cream,.147);
   R(q,0,.94,.496,3.605,.251,2.933,sapphire);
   R(q,0,1.063,-.86,3.531,.131,.33,ice,.055);
   for(let j=0;j<3;j++)for(let i=0;i<5;i++)
     starStamp(q,(i-2)*.61,1.074,j*.762-.27,.123,j%2===i%2?glint:cream,true);
   R(q,0,1.111,-1.416,2.418,.351,.891,white,.171);
   for(let s of signs)B(q,s*.971,1.288,-1.415,.049,.033,.633,honey);
   R(q,0,1.376,-2.019,3.657,1.675,.146,oak,.057);
   R(q,0,1.43,-1.939,3.256,1.337,.079,night,.036);
   R(q,0,.722,2.037,3.71,.554,.161,walnut,.078);
   B(q,0,.995,2.042,3.723,.089,.209,brass);
   badge(q,0,1.722,-1.913,.47);badge(q,0,.697,2.122,.309);
   const post=1.907;
   for(let s of signs)for(let a of signs){
      const p=G(q,s*post,0,a*2.046);
      B(p,0,2.929,0,.174,5.858,.19,oak);B(p,0,.3,0,.312,.6,.33,walnut);
      for(let y of [.18,.53,1.897,2.132,4.88,5.794])B(p,0,y,0,.274,.086,.276,brass);
      for(let y of [1.875,4.642])B(p,0,y,0,.224,.191,.23,walnut);
      C(p,0,5.991,0,.063,.39,brass,12,.24);el(p,0,6.157,0,.146,.181,.146,glint);
      stop(x+s*post,z+a*2.046,.262,.274,5.88);
      // Pleated and tied drapes, bound in gold.
      const path=[[.347,.303],[.57,.291],[1.982,.147],[2.101,.131],[2.175,.154],[4.43,.329],[5.426,.508]];
      for(let i=0;i<path.length-1;i++){
        let [y,r]=path[i],[Y,S]=path[i+1];
        for(let k of [-1,0,1]){
          let o=C(p,s*(.12-.11*k),.5*(y+Y),a*(k*.121+.133),S,Y-y,i===2||i===3||i===0?brass:k?red:claret,10,r);
          o.scale.z*=.711
        }
      }
   }
   R(q,0,5.496,0,4.624,.326,4.972,night);
   B(q,0,5.724,0,4.732,.122,5.031,brass);
   B(q,0,5.269,0,4.728,.123,5.047,brass);
   for(let n=0;n<4;n++){
      const p=G(q);p.rotation.y=n*pi/2;
      const Z=n%2?2.228:2.413;
      for(let i=-3;i<=3;i++){
        const scallop=G(p,(n%2?.662:.607)*i,5.223,Z);
        el(scallop,0,0,0,.352,.433,.103,brass);el(scallop,0,.056,.025,.343,.407,.106,red)
      }
      if(n===0)badge(p,0,5.393,Z+.133,.861)
   }
   h.box(x,5.427,z,4.612,.647,4.833);
   if(lush){
    for(let s of signs){
     for(let i=0;i<5;i++){
      const z=-1.71+i*.82;
      const h0=palace?1.71-.29*abs(i-2):.64;
      C(q,2.08*s,5.84+h0/2,z,.062,h0,brass,9,.375);
      el(q,s*2.08,5.88+h0,z,.17,.21,.17,palace?red:teal)
     }
     R(q,s*1.165,1.392,-1.199,1.013,.684,.511,palace?claret:teal,.213).rotation.z=s*.28
    }
   }
   // A starry brass mobile turns freely. Turning in spins it for a while.
   const spun=new T.Group();
   C(spun,0,1.885,0,.033,3.74,brass,10);el(spun,0,0,0,.21,.24,.21,honey);
   for(let i=0;i<4;i++){
      let p=G(spun);p.rotation.y=i*pi/2;
      let y=-.8-(i%2)*.55;
      cord(p,0,0,0,1.073,.28,0,.03,brass);cord(p,1.073,.285,0,1.073,y,0,.014,glint);
      star(p,1.073,y,0,.263,i%2?glint:lit)
   }
   const toy=batch(spun);toy.position.set(x,4.07,z);h.live.add(toy);
   let spin=0;h.bed51=()=>{spin=4.28};
   h.tick((dt,t,p)=>{toy.visible=p.x>14&&p.z<15;if(toy.visible)toy.rotation.y+=dt*(.164+1.67*spin);spin=max(0,spin-dt*1.56)});
   const stand=spot(35.43,-11.11);
   table(stand,0,1.37,0,1.951,1.821);stop(35.43,-11.11,1.951,1.821,1.37);shade(35.43,-11.11,3.63,3.21);
   C(stand,0,1.43,0,.436,.11,brass);
   el(stand,0,1.78,0,.319,.341,.319,teal);
   C(stand,0,2.317,0,.367,.624,lit,20,.608);C(stand,0,2.02,0,.616,.079,brass,24);
   C(stand,0,2.636,0,.386,.069,brass,20);cup(stand,.56,1.372,.602,ice);
   const bench=spot(38.256,-2,-pi/2);
   table(bench,0,1.574,0,6.271,2.234,night,pine);stop(38.256,-2,2.249,6.316,1.574);shade(38.256,-2,4.6,8.13);
   print(bench,0,1.586,0,1.999,1.908,4,true).rotation.order='YXZ';
   books(bench,1.45,1.582,-.45,7,1);
   C(bench,1.48,1.797,.566,.218,.426,sea);
   for(let j=0;j<4;j++)C(bench,1.391+j*.07,2.081,.56,.027,.583,[red,brass,sapphire,mint][j],8).rotation.z=.24-j*.166;
   const globe=G(bench,-2.005,1.575,-.087);
   C(globe,0,.078,0,.466,.155,oak);C(globe,0,.389,0,.083,.684,brass);
   el(globe,0,1.09,0,.636,.636,.636,teal);ring(globe,0,1.09,0,.74,.047,brass);
   for(let i=0;i<6;i++){
     const a=G(globe,0,1.09,0);a.rotation.y=i*1.047;
     el(a,.066,.149*sin(i*3.43),.567,.198,.189,.077,i%2?honey:glint).rotation.z=i*.776
   }
   stool(bench,0,1.823,sapphire);stop(36.43,-2,1.023,1.023,.945);shade(36.43,-2,2.166,2.302);
   // A book nook opposite the bed. The round cushions are old buttons.
   const nook=spot(32.536,9.224,pi);
   for(let i=0;i<4;i++){
     B(nook,0,.204+i*.936,0,7.623,.161,1.052,i%2?oak:walnut);
     if(i!==3){books(nook,-3.368,.284+i*.936,0,8,2*i);books(nook,1.397,.284+i*.936,.075,10,3-i)}
   }
   for(let u of [-3.71,-1.183,1.183,3.71])B(nook,u,1.638,0,.184,2.87,1,oak);
   B(nook,0,1.608,-.51,7.34,2.861,.094,night);
   herb(nook,-1.851,3.106,0,1.354);frame(nook,0,5.781,-1.408,4.79,4.79,4);
   chest(G(nook,0,.284,0),0,0,0,1.688,.842,sea).scale.y=.75;
   stop(32.536,9.224,7.623,1.053,3.092);shade(32.536,9.224,9.137,2.75);
   for(let [X,Z,c] of [[27,6.56,red],[30.47,6.62,teal]]){
      C(g,X,.362,Z,1.104,.65,c,32);C(g,X,.613,Z,1.135,.116,brass,32);
      el(g,X,.704,Z,1.126,.147,1.126,c);
      for(let s of signs)for(let a of signs)C(g,X+s*.214,.846,Z+a*.214,.084,.028,walnut,10);
      stop(X,Z,1.895,1.895,.825);shade(X,Z,3.852,3.851)
   }
   // A freestanding wardrobe on the short north return.
   const robe=spot(24.452,-11.91);
   R(robe,0,2.094,0,4.202,4.015,2.045,night);B(robe,0,4.212,0,4.462,.242,2.234,oak);
   B(robe,0,4.405,0,4.658,.152,2.34,brass);
   for(let s of signs){B(robe,.998*s,2.063,1.052,1.89,3.491,.12,teal);B(robe,.998*s,2.063,1.128,1.641,3.201,.052,sea);
   el(robe,s*.267,1.854,1.197,.083,.083,.083,brass)}
   stop(24.452,-11.91,4.225,2.143,4.264);shade(24.452,-11.91,6.442,4.24);
   const trunk=spot(23.775,7.57,.075);chest(trunk,0,0,0,2.631,1.669,sapphire);stop(23.775,7.57,2.631,1.669,1);shade(23.775,7.57,4.697,3.774);
 }
 yield;
 function cog(q,x,y,z,r,c,n){
   const p=G(q,x,y,z);dot(p,0,0,0,.851*r,.11,c,24);dot(p,0,0,.057,r*.603,.027,gun,18);
   for(let k=0;k<n;k++){
     const a=G(p);a.rotation.z=2*pi*k/n;B(a,0,r*.898,0,r*3.03/n,r*.208,.113,c);
     if(k%2===0)B(a,0,r*.35,.079,r*.131,r*.644,.063,c)
   }
   dot(p,0,0,.093,.23*r,.088,brass,12);
   dot(p,0,0,.146,.13*r,.044,walnut,8);
   return p
 }
 function spanner(q,x,y,z,a,c=grey){
   const p=G(q,x,y,z);p.rotation.z=a;
   R(p,0,0,0,.102,1.144,.083,c,.044);
   for(let s of signs)B(p,s*.124,.562,0,.102,.303,.094,c).rotation.z=-.44*s;
   dot(p,0,.454,0,.146,.081,c);ring(p,0,-.601,0,.133,.065,c)
 }
 function drawers(q,x,y,z,w,H,d,n,c=teal){
   R(q,x,y+H*.5,z,w,H,d,walnut,.041);
   let h=(H-.154)/n;
   for(let i=0;i<n;i++){
     let a=y+.078+h*(i+.5),b=z+d/2;
     B(q,x,a,b+.022,w-.155,h-.042,.08,c);
     B(q,x,a,b+.092,w*.327,.116,.098,oak);
     B(q,x,a+.046,b+.167,w*.397,.05,.074,brass)
   }
 }
 function redCan(q,x,y,z){
   C(q,x,y+.295,z,.351,.59,red,18,.421);C(q,x,y+.657,z,.22,.132,gun,12,.312);
   C(q,x,y+.772,z,.095,.131,brass);cord(q,x,y+.807,z,x+.657,y+.965,z,.058,grey);
   ring(q,x-.4,y+.379,z,.243,.048,red);star(q,x,y+.333,z+.39,.127,cream)
 }
 // West forge. Small things are made on the broad workbench and the stool
 // has been pushed out of the way so that the old pin will fit in the vise.
 {
   const q=spot(-38.26,-2,pi/2);
   table(q,0,1.567,0,8.902,2.243,sea,honey);shade(-38.26,-2,4.783,11.321);
   stop(-38.26,-2,2.248,8.894,1.574);
   for(let s of signs)drawers(q,s*3.192,.055,0,1.818,1.282,1.815,3,sapphire);
   B(q,0,2.681,-1.051,8.195,2.211,.083,sea);
   for(let y of [1.81,3.463]) B(q,0,y,-.956,8.061,.104,.092,oak);
   for(let i=0;i<5;i++){
      let u=G(q,-2.814+i*1.098,2.662,-.825);u.scale.setScalar(.945+i*.04);
      spanner(u,0,0,0,.07,grey);dot(q,-2.814+i*1.098,3.46,-.849,.051,.141,brass)
   }
   redCan(q,-3.221,1.58,.32);
   const vise=G(q,0,1.574,.436);
   C(vise,0,.099,0,.721,.189,gun);R(vise,0,.269,0,1.145,.352,.651,teal);
   for(let s of signs){
     B(vise,s*.256,.497,0,.308,.328,.639,sea);
     B(vise,s*.227,.668,0,.279,.13,.739,grey)
   }
   C(vise,-.691,.369,0,.12,1.113,gun).rotation.z=pi/2;
   cord(vise,-1.222,.11,.231,-1.222,.63,-.231,.044,brass);
   for(let s of signs)el(vise,-1.222,.369+s*.26,-s*.231,.082,.082,.082,pine);
   // The swiveling press with a brass contact shoe.
   const press=G(q,2.523,1.579,.003);
   R(press,0,.111,0,1.413,.223,1.452,gun);
   C(press,0,.93,-.449,.132,1.581,grey);
   R(press,0,1.491,.062,.692,.559,1.389,red,.127);
   dot(press,0,1.483,.749,.185,.105,brass);
   C(press,0,.945,.476,.142,.61,gun);
   C(press,0,.727,.476,.184,.283,brass);
   J(press,[.371,1.457,.15],[.653,1.74,-.192],.052,oak);
   el(press,.653,1.74,-.192,.095,.095,.095,red);
   const rig=new T.Group();
   C(rig,0,0,0,.096,.492,grey);C(rig,0,-.24,0,.183,.104,brass);
   const m=batch(rig);m.position.set(-37.781,2.143,-4.523);h.live.add(m);
   let hit=0;h.work51=()=>{hit=5};
   h.tick((dt,t,p)=>{hit=max(0,hit-dt*3.2);m.position.y=2.141-.224*sin(hit*pi)**4;m.visible=p.x< -13&&p.z<15});
   // The lamp stem follows the joint over the vise.
   const lamp=G(q,-1.713,1.574,-.298);
   C(lamp,0,.102,0,.342,.19,walnut);
   cord(lamp,0,.193,0,-.33,1.254,.023,.065,clay);
   cord(lamp,-.33,1.254,.023,.644,1.819,.15,.062,clay);
   dot(lamp,-.33,1.254,.023,.126,.156,brass);
   const shadeLamp=G(lamp,.736,1.619,.181);shadeLamp.rotation.z=.51;
   C(shadeLamp,0,0,0,.166,.409,clay,16,.416);C(shadeLamp,0,-.186,0,.436,.065,brass,16);
   el(shadeLamp,0,-.188,0,.304,.144,.304,lit);
   stool(q,-3.27,2.263,red);stop(-35.997,1.27,1.068,1.06,.94);shade(-35.997,1.27,2.486,2.485);
   // A stitched rubber mat and a ruler used as a measuring rail.
   R(q,0,.046,3.519,8.77,.036,3.762,ink,.026);
   for(let s of signs){
     B(q,0,.076,3.518+s*1.632,8.394,.018,.053,grey);
     for(let i=-8;i<=8;i++)B(q,i*.478,.076,3.521+s*1.377,.135,.021,.282,brass).rotation.y=.73;
   }
   for(let i=-5;i<=5;i++)B(q,i*.672,.071,3.516,.077,.011,2.078,gun);
   const north=spot(-27.5,-12.251);
   frame(north,0,5.697,-1.375,5.002,5.081,1);
   table(north,0,1.505,0,6.341,2.165,oak,pine);
   stop(-27.5,-12.251,6.393,2.185,1.506);shade(-27.5,-12.251,8.23,4.521);
   print(north,0,1.516,0,2.368,1.877,1,true);C(north,-1.252,1.632,0,.13,1.922,cream,12).rotation.x=pi/2;
   for(let u=0;u<3;u++){C(north,1.887+u*.467,1.817,-.482,.178,.613,u===1?teal:claret,14);C(north,1.887+u*.467,2.151,-.482,.193,.086,brass,16)}
   books(north,-2.823,1.509,-.48,6);const spare=G(north,2.212,1.589,.564);spare.rotation.set(-pi/2,0,1.58);spanner(spare,0,0,0,.144);
   // A low cast-iron kiln. Foil flames in a firebox ringed in copper.
   const kiln=spot(-32.383,8.047,pi);
   B(kiln,0,.095,0,5.365,.19,4.099,gun);
   for(let s of signs)for(let a of signs)B(kiln,s*1.266,.405,a*.998,.268,.514,.256,ink);
   R(kiln,0,1.761,0,3.383,2.291,2.839,gun,.204);
   R(kiln,0,2.919,0,3.651,.247,3.072,walnut,.063);
   C(kiln,0,3.1,-.417,.698,.229,gun);
   C(kiln,0,7.753,-.417,.498,9.46,ink,24);
   for(let y of [3.372,3.554,6.793,11.936])C(kiln,0,y,-.417,.548,.105,clay);
   R(kiln,0,1.807,1.428,2.871,1.616,.113,brass);
   R(kiln,0,1.8,1.479,2.654,1.396,.094,ink);
   for(let j=-4;j<=4;j++){
     let f=G(kiln,j*.239,1.212,1.544);
     el(f,0,.316,0,.128,.368+.146*cos(j*4.12),.053,goldLight).rotation.z=.16*sin(j);
     el(f,0,.143,.031,.097,.199,.041,lit)
   }
   for(let k=0;k<2;k++)B(kiln,0,1.224+k*.249,1.617,2.685,.093,.068,gun);
   stop(-32.383,8.047,3.383,2.984,3.042);stop(-32.383,8.464,.91,.91,12.5);shade(-32.38,8.05,6.3,5.92);
   // Calibrated gear wall, winding key drawers and the brass casting bins.
   const gears=spot(-24.74,9.287,pi);
   drawers(gears,0,.06,0,5.922,2.551,1.964,5,sea);stop(-24.74,9.287,5.91,2.044,2.606);shade(-24.74,9.287,8.497,4.651);
   B(gears,0,5.432,-1.296,6.139,4.32,.195,walnut);
   for(let s of signs)B(gears,3.02*s,5.41,-1.139,.117,4.429,.187,brass);
   cog(gears,-1.211,5.123,-1.104,1.427,honey,14);cog(gears,.884,5.821,-1.062,1.008,brass,10);cog(gears,2.123,4.738,-1.018,.824,pine,8);
   for(let i=0;i<5;i++)C(gears,-2.1+i*1.105,2.913,.156,.414,.645,i%2?oak:brass,10,.326);
   const store=spot(-36.847,-10.83);
   for(let u of [-1,1]){chest(store,1.216*u,0,0,2.381,2.166,teal);chest(store,1.197*u,1.029,0,2.303,2.143,clay)}
   stop(-36.847,-10.83,4.693,2.212,2.074);shade(-36.847,-10.83,7.045,4.251);
 }
 yield;
 // Southwest lodging. The postage-stamp wallpaper belongs to an old
 // biscuit tin. Two settings. A spare napkin is waiting by the guest bunk.
 {
   const w=spot(-30.63,12.629);
   B(w,0,.772,0,14.402,1.433,1.969,sea);R(w,0,1.51,0,14.64,.206,2.206,cream,.057);
   stop(-30.63,12.629,14.554,2.098,1.606);shade(-30.63,12.629,16.64,3.712);
   for(let i=0;i<7;i++){
     let x=(i-3)*2.032;
     B(w,x,.826,.985,1.952,1.287,.112,teal);
     B(w,x,.804,1.051,1.718,1.074,.066,sea);
     B(w,x,1.218,1.125,.57,.074,.098,brass)
   }
   for(let i=-1;i<=1;i++)print(w,i*4.808,3.403,-1.124,4.806,3.61,5);
   for(let i=-1;i<=1;i++){
     B(w,i*4.808,5.29,-.795,4.805,.226,.81,oak);
     for(let n=0;n<4;n++){
       const x=i*4.808+(n-1.5)*.981;
       C(w,x,5.821,-.809,.348,.843,[ice,cream,red,teal][n],16);
       C(w,x,6.258,-.809,.357,.136,oak,16);dot(w,x,5.865,-.46,.201,.031,white,14);
       dot(w,x,6.311,-.812,.057,.108,brass)
     }
   }
   frame(w,0,3.893,-.883,4.49,1.007,6,2);
   const oven=G(w,-4.125,0,.014);
   R(oven,0,.84,1.116,2.065,1.476,.26,clay);
   R(oven,0,.746,1.262,1.819,.78,.086,ink);
   B(oven,0,.664,1.314,1.589,.074,.036,glint);
   for(let i of signs)dot(oven,i*.669,1.407,1.283,.118,.097,brass);
   B(oven,0,1.124,1.402,1.608,.082,.081,grey);
   B(oven,0,1.629,0,2.297,.05,1.988,ink);
   for(let s of signs)for(let a of signs)C(oven,.541*s,1.678,.45*a,.398,.087,gun,18);
   const kettle=G(oven,-.551,1.741,.45);
   el(kettle,0,.347,0,.423,.408,.43,red);C(kettle,0,.718,0,.264,.096,cream);el(kettle,0,.807,0,.088,.108,.071,brass);
   ring(kettle,0,.704,0,.421,.064,walnut);
   cord(kettle,.338,.362,0,.6,.563,0,.11,red);cord(kettle,.6,.563,0,.669,.693,0,.094,brass);
   const basin=G(w,3.343,1.615,0);
   R(basin,0,.054,0,2.041,.108,1.72,grey);R(basin,0,.115,0,1.735,.035,1.435,sea);R(basin,0,.138,0,1.621,.016,1.289,ice);
   for(let x of [-.61,.61])C(basin,x,.187,-.812,.131,.35,x<0?red:sapphire);
   cord(basin,0,0,-.831,0,.767,-.831,.065,brass);cord(basin,0,.767,-.831,0,.767,-.275,.065,brass);
   C(basin,0,.691,-.275,.086,.177,brass);
   herb(w,6.414,1.617,-.45,1.574);
   R(w,-.46,1.712,.136,2.887,.126,1.494,pine,.075);
   for(let i=-2;i<=2;i++){
     const p=G(w,i*.422-.519,1.77,.1);
     R(p,0,.257,0,.417,.538,.908,toastColor(i),.173);
     cord(p,0,.467,-.086,.081,.531,.092,.028,cream)
   }
   function toastColor(i){return i%2?0xda843a:0xe29a43}
   // A small pantry, with saucers stacked for company.
   const side=spot(-21.125,12.611);
   B(side,0,1.44,-.965,3.527,2.88,.114,claret);
   for(let s of signs)B(side,s*1.711,1.44,0,.129,2.88,1.878,oak);
   for(let i=0;i<=3;i++)B(side,0,.145+i*.908,0,3.656,.137,1.826,pine);
   for(let i=-1;i<=1;i++){
     for(let j=0;j<6;j++)C(side,i*1.015,.255+.123*j,.249,.422,.108,j%2?cream:ice,18,.371);
     cup(side,i*1.013,1.126,.142,[teal,cream,red][i+1]);cup(side,i*1.023,2.033,.145,white)
   }
   stop(-21.125,12.611,3.536,1.939,2.939);shade(-21.125,12.611,5.687,3.489);
   // A letter-box berth. Mouse ears are reflected in the carved headboard.
   const cot=spot(-32,24,pi);
   R(cot,0,.347,0,2.82,.607,3.748,claret);
   R(cot,0,.673,0,2.736,.344,3.61,white,.155);
   R(cot,0,.817,.481,2.862,.271,2.656,teal);
   R(cot,0,.963,-1.239,1.817,.32,.794,cream);
   B(cot,0,.967,-.7,2.716,.073,.231,ice);
   R(cot,0,1.059,-1.786,2.941,2.067,.256,oak);
   for(let s of signs){
     dot(cot,s*.522,2.285,-1.765,.34,.161,oak);
     dot(cot,s*.522,2.285,-1.679,.251,.037,honey);
     for(let j=0;j<8;j++)B(cot,s*1.13,.957,j*.244-.467,.129,.017,.13,j%2?cream:red);
     dot(cot,s*1.188,.347,1.863,.125,.095,brass)
   }
   dot(cot,0,1.991,-1.782,.602,.318,oak);dot(cot,0,1.991,-1.608,.471,.042,claret);
   B(cot,0,2.013,-1.553,.624,.39,.059,white);
   for(let s of signs)B(cot,s*.159,2.089,-1.513,.346,.021,.024,red).rotation.z=s*.563;
   dot(cot,0,2.004,-1.484,.059,.038,red);
   stop(-32,24,2.8,3.719,.942);stop(-32,25.79,2.903,.216,2.093);shade(-32,24,5.818,6.27);
   let tableSide=spot(-35.25,24.414);
   table(tableSide,0,1.175,0,1.572,1.561,oak,honey);stop(-35.25,24.414,1.56,1.58,1.178);shade(-35.25,24.414,3.135,3.479);
   C(tableSide,0,1.334,0,.282,.32,brass);C(tableSide,0,1.812,0,.22,.63,lit);
   C(tableSide,0,2.151,0,.284,.089,brass);ring(tableSide,0,2.322,0,.14,.04,brass);
   // Post sorting boxes on the west wall, leaving the window untouched.
   const mail=spot(-38.421,27.173,pi/2);
   B(mail,0,2.065,-.911,5.624,3.983,.207,walnut);
   for(let i=0;i<5;i++)B(mail,0,.193+.936*i,0,5.748,.146,1.82,pine);
   for(let j=0;j<5;j++)B(mail,(j-2)*1.389,2.019,0,.116,3.79,1.77,oak);
   for(let k=0;k<4;k++)for(let i=0;i<4;i++){
     let x=(i-1.5)*1.389,y=.259+k*.936;
     B(mail,x,y-.067,.911,.769,.119,.051,brass);B(mail,x,y-.067,.938,.614,.073,.014,cream);
     if((k*13+i*11)%5!==0){
       const l=G(mail,x,y+.332,.449);l.rotation.z=.029*sin(2*i+k);
       B(l,0,0,0,1.024,.615,.054,white);
       for(let s of signs)B(l,s*.249,.137,.037,.591,.031,.027,honey).rotation.z=s*.527;
       dot(l,0,.012,.057,.101,.036,k%2?red:teal)
     }
   }
   frame(mail,0,5.417,-1.193,5.12,1.283,6,0);
   stop(-38.421,27.173,1.791,5.769,4.041);shade(-38.421,27.173,3.42,7.97);
   const center=spot(-22.8,25.7);
   carpet(-22.8,25.7,8.97,7.273,2);
   C(center,0,.167,0,.947,.222,oak,26);C(center,0,.796,0,.273,1.141,walnut,16,.564);
   C(center,0,1.34,0,1.686,.208,oak,36);C(center,0,1.474,0,1.702,.079,honey,36);
   stop(-22.8,25.7,3.071,3.082,1.515);shade(-22.8,25.7,5.272,5.201);
   herb(center,0,1.52,-.08,.678);
   for(let s of signs){
     let place=G(center,s*1.049,1.516,0);place.rotation.y=s*pi/2;
     C(place,0,.045,0,.41,.072,white,18,.357);C(place,0,.09,0,.347,.04,teal,20);C(place,0,.114,0,.324,.022,cream,20);
     for(let k of signs){B(place,k*.551,.032,0,.065,.059,.613,grey);if(k===-1)el(place,k*.551,.044,-.241,.104,.034,.134,grey)}
     R(place,0,.19,0,.316,.129,.449,oak,.031);B(place,0,.255,0,.277,.024,.349,cream);
     cup(place,.632,0,-.636,s<0?red:ice);
     const chair=G(center,s*2.2,.064,0);chair.rotation.y=-s*pi/2;
     for(let a of signs)for(let b of signs)B(chair,a*.452,.366,b*.433,.127,.747,.125,oak);
     R(chair,0,.739,0,1.154,.148,1.104,oak);R(chair,0,.84,.014,1.091,.117,.953,s===1?teal:red,.057);
     for(let j of signs)B(chair,j*.45,1.16,-.478,.118,.945,.118,oak);
     R(chair,0,1.502,-.49,1.159,.406,.15,oak,.063);
     stop(-22.8+s*2.2,25.7,1.067,1.078,.95);stop(-22.8+s*2.688,25.7,.127,1.063,1.75);
     shade(-22.8+s*2.2,25.7,2.083,2.172)
   }
   const counter=spot(-14.326,27.528,-pi/2);
   chest(counter,0,0,0,2.852,1.854,sea);chest(counter,0,1.03,0,2.148,1.467,red);
   stop(-14.326,27.528,1.821,2.849,2.065);shade(-14.326,27.528,3.629,4.916)
 }
 yield;
 // The reverse of each upholstered hall bench is a fitted recess. The
 // workshop chest carries the builder's tools. The bedside chest holds books.
 for(let s of signs)for(let z of [-8.4,4.6]){
   const u=spot(s*20.016,z,s*pi/2),forge=s<0;
   B(u,0,5.59,.034,3.697,6.282,.163,forge?0x405570:night);
   for(let a of signs){
     B(u,a*1.825,5.581,.121,.141,6.45,.148,oak);
     B(u,a*1.794,5.579,.218,.047,6.303,.068,brass)
   }
   for(let y of [2.8,8.68])B(u,0,y,.191,3.741,.19,.283,pine);
   drawers(u,0,.093,.639,3.487,2.276,1.213,3,forge?teal:red);
   B(u,0,2.416,.665,3.73,.146,1.423,pine);
   stop(s*20.677,z,1.433,3.674,2.483);shade(s*20.64,z,2.554,4.33);
   if(forge){
     if(z<0){
       redCan(u,-.85,2.484,.757);
       redCan(u,.116,2.485,.817);
       B(u,0,5.985,.307,3.286,.153,.182,brass);
       for(let a=-1;a<=1;a++){
         const p=G(u,1.066*a,5.047,.44);p.scale.set(1.48,1.48,1.48);
         spanner(p,0,0,0,.093,a===0?honey:grey);
         dot(p,0,.552,.032,.063,.177,cream,9)
       }
     }else{
       frame(u,0,5.393,.224,2.991,3.031,1);
       books(u,-1.37,2.493,.744,5,1);
       herb(u,.974,2.491,.739,1.164)
     }
   }else{
     if(z<0){
       for(let j=0;j<3;j++){
         const y=3.562+1.189*j;
         B(u,0,y,.416,3.274,.126,.814,oak);
         books(u,-1.426,y+.072,.481,5,j);
         books(u,.39,y+.072,.513,6,j+2)
       }
       cup(u,-.919,2.489,.82,teal)
     }else{
       herb(u,-1.051,2.489,.773,1.078);
       books(u,.29,2.489,.782,5,1);
       // Oval moon mirror. The light is polished tin with a crescent inlay.
       const o=G(u,0,5.811,.253);o.scale.set(1,1.347,1);
       dot(o,0,0,.02,1.27,.141,brass,24);dot(o,0,0,.116,1.154,.062,ink,24);
       dot(o,0,0,.176,.765,.083,glint,24);dot(o,.221,.155,.24,.679,.064,ink,24);
       star(o,.448,-.024,.302,.347,cream)
     }
   }
 }
 // The east and west bays follow one shared cornice. The brackets sit
 // above the four alcoves to make their differing uses readable from below.
 for(let s of signs){
   for(let y of [10.07,10.302])B(g,19.695*s,y,-1.473,y===10.07?.878:.918,y===10.07?.338:.145,y===10.07?24.995:24.963,y===10.07?walnut:brass);
   for(let z of [-12.157,8.815])for(let a of signs){
      B(g,s*19.69,10.575,z+a, .642,1.167,1.883,oak)
   }
   // Sections on the two exposed ends are carried on brackets.
   for(let t of [-10.317,6.585])B(g,19.695*s,8.943,t+(t<0?-.724:.804),.486,2.278,.355,pine).rotation.x=t<0?-.885:.885;
   for(let z of [-8.4,4.6]){
     const t=spot(19.393*s,z,-s*pi/2);
     B(t,0,5.546,.008,3.732,5.914,.106,s<0?teal:night);
     for(let a of signs)B(t,a*1.738,5.56,.094,.098,5.593,.119,brass);
     for(let y of [2.787,8.352])B(t,0,y,.094,3.719,.108,.103,brass);
     B(t,0,3.276,.083,1.576,.733,.095,red);
     for(let i=-1;i<=1;i++)star(t,i*.489,3.296,.154,.211,honey)
   }
 }
 // The hoist sits in a red and cream postal niche. A dish rack wraps
 // round its left end, facing the breakfast table.
 {
   const m=spot(-12.394,18.95,-pi/2);
   B(m,0,8.707,.042,10.124,4.23,.108,night);
   for(let j of signs)B(m,j*4.91,8.71,.127,.134,4.283,.152,pine);
   for(let y of [6.75,10.611])B(m,0,y,.136,9.918,.184,.207,brass);
   for(let j=-4;j<=4;j++)B(m,1.069*j,8.749,.153,.448,.442,.201,j%2?goldLight:red).rotation.z=pi/4;
   const p=spot(-12.493,16.348,-pi/2);
   B(p,.004,4.685,.061,4.19,3.751,.191,teal);
   for(let j=0;j<3;j++){
     const y=2.992+j*1.127;
     B(p,0,y,.38,4.11,.111,.795,pine);
     for(let i=-2;i<=2;i++){
       const t=G(p,i*.749,y+.081,.419);
       if(i%2)cup(t,0,0,0,j%2?cream:red);
       else{
         C(t,0,.316,0,.26,.606,white,10);
         C(t,0,.663,0,.28,.11,honey,10)
       }
     }
   }
 }

 // Bay 01. Reserve a continuous sixteen-unit apron to the bridge.
 {
   const west=spot(-10.373,21,pi/2),east=spot(10.373,21,-pi/2);
   const r=spot(0,21);
   B(r,0,.034,0,15.853,.025,19.148,0x38334c);
   for(let s of signs){
     B(r,6.97*s,.065,0,.134,.021,19.054,cream);
     B(r,6.676*s,.065,0,.07,.018,19.059,honey);
     for(let k=0;k<18;k++)B(r,7.464*s,.066,k*1.052-8.928,.679,.027,.324,k%2?cream:brass).rotation.y=.472*s;
     for(let i=0;i<5;i++)B(r,s*3.691,.06,i*3.266-6.52,.074,.018,1.89,gun)
   }
   print(r,0,.071,0,5.974,5.974,7,true);
   for(let j=0;j<3;j++)for(let s of signs)B(r,s*1.483,.073,4.551+j*1.461,3.467,.02,.357,j===2?cream:brass).rotation.y=s*.518;
   frame(west,0,5.775,-1.249,5.255,5.23,3);
   drawers(west,0,.049,0,5.462,1.799,1.911,5,clay);stop(-10.373,21,2.042,5.5,1.857);shade(-10.373,21,4.085,7.644);
   R(west,0,1.91,0,5.614,.142,2.016,gun,.063);
   redCan(west,1.536,1.984,-.072);
   const tool=G(west,-1.175,1.983,0);
   R(tool,0,.271,0,1.913,.503,1.123,sapphire,.082);
   for(let s of signs){B(tool,s*.898,.571,0,.093,.466,1.074,sapphire);B(tool,s*.578,.393,.573,.157,.207,.065,brass)}
   B(tool,0,.802,0,1.932,.144,.145,honey);
   for(let i=0;i<6;i++)C(tool,.434*(i%3-1),.541,.308*(i<3?-1:1),.066,.435+.11*sin(i),i%2?honey:grey);
   // Four spare tyres, each with its own fork in the wall rack.
   const rack=G(east,0,0,0);
   for(let s of signs){
     for(let k of [-1,1])B(rack,s*3.698,3.38,k*.883,.209,6.76,.214,sea);
     for(let i=0;i<2;i++)B(rack,0,.412+3.241*i,s*.667,7.631,.166,.188,brass)
   }
   for(let i=0;i<4;i++){
     const a=G(rack,i%2?1.821:-1.821,i<2?1.762:5.011,.029);
     dot(a,0,0,0,1.393,1.149,ink,36);
     for(let k=0;k<30;k++){
       let f=G(a);f.rotation.z=k*pi/15;
       B(f,0,1.39,0,.206,.082,1.114,gun).rotation.y=.11
     }
     dot(a,0,0,.589,.893,.041,i%2?brass:red,26);
     dot(a,0,0,.611,.779,.058,grey,24);
     dot(a,0,0,.649,.588,.031,gun,26);
     for(let k=0;k<6;k++){
       const p=G(a);p.rotation.z=k*pi/3;
       B(p,0,.361,.694,.195,.714,.077,grey);
       dot(p,0,.32,.745,.062,.048,cream,8)
     }
     dot(a,0,0,.701,.251,.128,walnut);
     star(a,0,0,.773,.176,glint)
   }
   stop(10.373,21,1.855,7.587,6.649);shade(10.373,21,4.249,9.573);
   // Wind-up power dock salvaged from a battery checker.
   const dock=G(west,6.088,0,0);
   C(dock,0,.195,0,1.239,.353,gun,24);R(dock,0,1.488,0,1.763,2.461,1.565,red,.246);
   for(let y of [.61,2.461])B(dock,0,y,.794,1.631,.08,.087,cream);
   R(dock,0,3,0,1.991,1.424,1.643,white,.179);
   dot(dock,0,3.103,.81,.626,.127,gun,24);dot(dock,0,3.103,.882,.542,.065,lit,24);
   for(let k=-3;k<=3;k++){let a=G(dock,0,3.103,.928);a.rotation.z=k*.514;B(a,0,.455,0,.035,.123,.019,k===-3?red:ink)}
   let needle=G(dock,0,3.103,.951);needle.rotation.z=-.59;B(needle,0,.161,0,.052,.416,.051,red);dot(needle,0,0,.028,.083,.049,gun);
   for(let a of signs)ring(dock,a*.329,4.463,0,.307,.1,brass);
   C(dock,0,3.996,0,.105,.703,honey);
   badge(dock,0,1.428,.8,.449);
   stop(-10.373,14.912,1.797,1.901,3.697);shade(-10.373,14.912,4.537,4.151);
   for(let z of [14.623,27.383]){
      const q=spot(10.253,z);
      C(q,0,.154,0,.672,.248,ink);C(q,0,.857,0,.081,1.281,clay,24,.562);C(q,0,.768,0,.315,.263,cream,18,.419);
      C(q,0,1.531,0,.125,.114,cream);shade(10.253,z,2.301,2.301);stop(10.253,z,.921,.921,1.607)
   }
   const trunk=spot(-10.3,27.582,pi/2);
   chest(trunk,0,0,0,3.942,2.032,sapphire);stop(-10.3,27.582,2.032,3.93,1.039);shade(-10.3,27.582,3.827,5.771)
 }
 yield;
}

// No. 27 and the kitchen garden at No. 29 share this break in the cedar.
// The light wood in the split and a caught scrap of thread are visible low down.
function splinter50(p,x){
 const q=group(p,x,0,0),b=cube,raw=0xfbd19a,wood=0xb77549;
 const strip=(pts,d,c)=>{
   const s=new T.Shape();pts.forEach(([a,h],i)=>s[i?'lineTo':'moveTo'](a,h));s.closePath();
   mesh(q,new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false}),c,0,0,-d/2)
 };
 strip([[-1.296,4.27],[-1.296,1.76],[-.88,2.91],[-.79,2.44],[-.41,3.71],[-.1,3.05],[.32,3.75],[.91,2.64],[.95,3.17],[1.29,1.98],[1.29,4.27]],.77,wood);
 strip([[-1.28,1.78],[-.89,2.92],[-.94,3.8]],.786,raw);
 strip([[.45,3.58],[.91,2.64],[.76,4.21]],.79,raw);
 strip([[-1.28,0],[-1.28,1.31],[-.98,.39],[-.91,.68],[-.73,.28],[-.24,.11],[.42,.19],[.81,.34],[.99,.87],[1.02,.51],[1.283,1.51],[1.283,0]],.77,wood);
 b(q,0,1.67,-1.6,2.84,3.58,.22,0x33242d);
 b(q,0,.22,-.89,2.46,.17,1.31,0x688143);
 for(let j=0;j<16;j++){
   const a=j*2.399,r=.7+.27*(j%5),s=j%2===0?1:-1;
   const k=b(q,r*sin(a)+.88*s,.04,1.6+r*cos(a),.072+.05*(j%3),.073,.24+.15*(j%4),[wood,raw,0xe9af6e][j%3]);k.rotation.y=a*.6;
 }
 for(let s of [-1,1]){
   for(let j=0;j<5;j++){
    const z=mesh(q,unit27(7,4),[0x70a544,0xaabc4c,0x4c7f45][j%3],s*(1.2+.21*j),.35+.12*(j%3),.6+.17*j);
    z.scale.set(.19,.66+.16*(j%3),.083);z.rotation.z=s*(.61-.28*j);z.rotation.x=.31*j
   }
 }
 const fiber=[[1.41,1.66,.46],[1.27,1.52,.5],[.92,1.81,.4],[.81,1.61,.42],[.96,1.28,.45],[.83,1.19,.25],[.61,.83,-.16]];
 for(let i=1;i<fiber.length;i++)rod12(q,fiber[i-1],fiber[i],.036,i===3?0xf8cc69:0x377db3);
}
// No. 29. The two faces share picket widths, latches and the diamond inset.
// Keep the shrubs off this path so even the car's full axle clears the kerb.
function glassGate51(l){
 const q=group(l.g,-135,0,202),B=(...a)=>cube(q,...a),G=0x1b5654;
 const green=0x237461,cream=0xf6dc95,gold=0xe5ac52;
 for(let i=-4;i<=4;i++){
   const x=i*2.995,H=22.5-x*x*.023;
   B(x,(2.12+H)*.5,.028,2.89,H-2.12,.9,green);
   B(x,H+.13,.028,2.91,.33,1.023,0x74b688)
 }
 for(let d of [-1,1]){
   B(16*d,16.7,0,3.82,33.4,3.41,G);B(16*d,33.63,0,4.28,1.08,4.07,cream);
   B(16*d,31.6,0,4.1,.62,3.66,green);B(16*d,1.1,0,4.3,2.2,3.8,G);
   B(16*d,33.95,0,4.71,.4,4.6,gold);
   B(18.5*d,11,.91,3.57,22,.51,G);B(18.5*d,22.44,.91,3.57,1.04,1.22,green);
   B(5.56*d,17.66,-.51,4.18,.84,.114,0xa5c992).rotation.z=-d*.32;
   for(let y of [4.43,14.23]){
     B(11*d,y,-1,4,.69,.42,0x293b3d);
     for(let u of [10.1,12.6])cyl(q,d*u,y,-1.227,.179,.112,0xb18c53,10).rotation.x=pi*.5;
     cyl(q,d*13.9,y,-1.07,.303,2.82,0x333f3d,12)
   }
 }
 for(let y of [4.43,14.23])B(0,y,-.56,27.51,1.63,.96,0x419875);
 B(0,9.34,-.57,24.81,1.19,.76,0x419875).rotation.z=.329;
 B(12.64,16.42,-.92,4.67,.74,.82,0x25323a);
 B(11,15.39,-.912,1.8,3.44,.44,G);
 ring(q,11,15.12,-1.64,.91,.171,0xb28b4c).rotation.x=-.22;
 cyl(q,11,16,-1.48,.264,.79,gold,12).rotation.x=pi/2;
 for(let [z,r,c] of [[-.503,3.46,0xb1d0a3],[-.621,2.46,0x317867],[-.791,1.21,gold]])
    B(0,18.39,z,r,r,.146,c).rotation.z=pi*.25;
 const n=8;
 for(let i=0;i<n;i++)for(let j of [-1,1])B(5.48*j,-.078,-6.81-i*13.625,10.88,.29,13.56,0xd7b890);
 l.box(-135,-.111,147.5,21.86,.355,109);l.box(-135,11.5,202,28,23,1.52);
 for(let d of [-1,1])l.box(-135+16*d,16.7,202,3.86,33.4,3.45);
 l.shade(-135,.11,201,44,13);
 const spot=l.action(-135,1.1,199.83,'Through the side gate',()=>travel50('yard','lane'),4.82);
 spot.visible26=()=>(!!has50('gate')||!story13)&&player.z>5798&&player.y<2.55
}
// A tiny splinter of the vault latch under an old runner of ivy. The marble
// is on the next wall, caught in the last fork of the same stem.
function ivy51(h){
 const p=group(h.g,-41,0,-56),r=seed8(9181);
 p.rotation.y=-pi/2;
 cube(p,0,1.57,.76,3.55,3.11,.18,0x48252b);
 for(let i=-2;i<=2;i++)cube(p,i*.64,1.61,.91,.61,2.97,.13,i%2?0x905136:0x965735);
 for(let y of [.62,2.67])cube(p,0,y,1.01,3.15,.24,.16,0xb97440);
 ring(p,.83,1.54,1.19,.248,.051,0xb58738);
 const leaf=(a,u,v,w,s,j)=>{
   const m=mesh(a,unit27(7,4),[0x59873b,0x357449,0x78a340,0x82b14c][j%4],u,v,w);
   m.scale.set(.336*s,.57*s,.095*s);
   m.rotation.z=(j%2?-1:1)*(.42+r()*.83);m.rotation.y=.61*r()-.3
 };
 function trail(a,start,top,end,size,z){
   let last=[start,top,z];
   const count=Math.ceil((top-end)*1.54);
   for(let j=0;j<count;j++){
     const next=[start+.42*sin(j*.91+start),top-(top-end)*(j+1)/count,z+.08*sin(j*.51)];
     rod12(a,last,next,.052*size,0x4c6d39);
     leaf(a,next[0]+.29*(j%2?1:-1),next[1]-.19,next[2]+.03,j%2?size:1.3*size,j);
     last=next
   }
 }
 for(let i=-1;i<=4;i++)trail(p,i*1.37,7.98+3*r(),.57+1.23*r(),1.33,1.15);
 const q=group(h.g,7,0,-67.82);q.rotation.y=pi;
 for(let j=-5;j<=4;j++)trail(q,j*1.46,11+3.4*cos(j),j===0?2.56:.45+r(),1.31,.73);
 h.shade(7,.037,-69.6,12,4.11,.57);h.shade(-42,.045,-56,5,9,.58);
}

// The guest loft was built inside an old night-light projector. The windows
// carry the same seven little holes that appear on the hand-stitched rug.
function* castleAnnex50(h){
 const F=13.411,H=9.35,S=[-1,1],B=cube,C=cyl,G=group,Q=roundBox,J=rod12,K=starStamp,
   ink=0x172946,bark=0x51283a,oak=0x924932,grain=0xbc6741,brass=0xe5a334,honey=0xffd170,
   red=0xc73042,wine=0x882b42,teal=0x158590,blue=0x16436a,ivory=0xffedc5,
   sky=0x7ed6ce,cream=0xfff7da,glow=flat(0xffe58e),sparkle=flat(0xfff4bd),roll=seed8(7251);
 const spot=(p,x,y,z,a=0)=>{let q=G(p,x,y,z);q.rotation.y=a;return q};
 const el=(p,x,y,z,w,e,d,c)=>{let q=mesh(p,unit27(12,8),c,x,y,z);q.scale.set(w,e,d);return q};
 const dot=(p,x,y,z,r,d,c,n=14)=>{const q=C(p,x,y,z,r,d,c,n);q.rotation.x=pi/2;return q};
 const star=(p,x,y,z,r,c)=>{const k=K(p,x,y,z,r,c);k.scale.z=.45;return k};
 function lamp(p,x,y,z,s=1){
   let q=G(p,x,y,z);q.scale.setScalar(s);
   C(q,0,0,0,.331,.898,glow,10);
   for(let i of S){
     C(q,0,.46*i,0,.4,.111,brass,12);C(q,0,.569*i,0,.28,.12,ink,12);
     B(q,i*.296,0,.112,.054,.894,.104,oak)
   }
   ring(q,0,.741,0,.123,.034,brass)
 }
 // Lift doors share a vertical drum shaft with a numbered selector and a
 // knotted curtain pull. The lower one faces the long kitchen counter.
 function lift(g,y){
   const p=spot(g,-13.43,y,20.75,-pi/2);
   h.box(-13.43,y+(y?H:12.41)*.5,20.75,1.928,y?H:12.41,4.23);
   B(p,0,2.612,0,4.214,5.224,1.911,bark);
   for(let s of S){
     Q(p,s*1.967,2.617,.974,.354,5.234,.331,oak);
     B(p,s*1.976,2.557,1.156,.083,5.11,.043,brass);
     B(p,s*.892,1.953,.981,1.753,3.906,.132,teal);
     B(p,s*.888,1.976,1.066,1.498,3.655,.069,blue);
     for(let i=-1;i<=1;i++)B(p,s*.897+i*.381,1.16,1.117,.079,1.994,.065,teal);
     dot(p,s*.893,2.906,1.133,.536,.075,brass,28);
     dot(p,s*.893,2.906,1.183,.437,.06,glow,28);
     for(let i of S)B(p,s*.893,2.906,1.223,.054,.885,.047,oak).rotation.z=i*pi/4;
     B(p,s*.214,1.664,1.168,.087,.811,.174,honey)
   }
   B(p,0,4.051,1.053,4.219,.191,.284,brass);
   Q(p,0,5.284,.02,4.624,.214,2.36,grain);
   dot(p,0,4.674,1.119,.513,.216,brass,16);dot(p,0,4.674,1.244,.452,.083,ink,16);
   for(let i of S)B(p,i*.127,4.689,1.306,.387,.104,.066,glow).rotation.z=(y?1:-1)*i*.672;
   for(let j=0;j<2;j++){
     let x=j?1.221:-1.221;
     B(p,x,4.657,1.024,.864,.763,.246,oak);
     for(let i=0;i<=j;i++)B(p,x+.214*i-.107*j,4.657,1.165,.101,.391,.073,j===+!!y?glow:brass)
   }
   const ht=y?H:12.32;
   for(let x of [-1.767,-.91,.91,1.767])C(p,x,(ht+5.36)*.5,.183,.061,ht-5.36,brass,9);
   for(let x of [-1.33,1.33]){
      dot(p,x,ht-.86,.234,.543,.457,oak,20);dot(p,x,ht-.86,.483,.355,.213,honey,20);dot(p,x,ht-.86,.598,.127,.057,bark)
   }
   B(p,0,.115,1.121,4.245,.23,.478,honey);
   C(p,-2.331,3.387,.862,.032,3.796,brass,8);
   Q(p,-2.331,1.377,.862,.198,.394,.198,red);
   C(p,-2.331,1.091,.862,.089,.278,honey,9,.203)
 }
 lift(h.g,0);yield;
 h.room(-68,'The guest loft');
 const holder=h.parts[h.parts.length-1].holder,g=G(h.g,0,F,0);
 const box=(x,y,z,w,e,d)=>h.box(x,F+y,z,w,e,d);
 const shade=(x,z,w,d)=>yShade11(g,x,.046,z,w,d,.56);
 const plane=(p,x,y,z,w,d,c)=>{let m=mesh(p,new T.PlaneGeometry(w,d),c,x,y,z);m.rotation.x=-pi/2;return m};
 // The lower kitchen already owns the slab. Its top is the reference surface.
 const boards=new T.MeshLambertMaterial({map:tex(768,512,(c,w,d)=>{
   c.fillStyle='#663135';c.fillRect(0,0,w,d);
   for(let j=0;j<16;j++){
     const y=j*32;
     for(let x=-118*roll();x<w;){
       const l=111+144*roll();
       c.fillStyle=['#b7693f','#bb7348','#d08552','#c77b4b','#c9824d'][Math.floor(roll()*5)];c.fillRect(x,y+1,l-1,30.8);
       c.fillStyle='#ffdc97ac';c.fillRect(x,y+1,l-1,1.3);
       for(let k=0;k<16;k++){
         let a=x+roll()*(l-36),b=y+roll()*27+2;c.strokeStyle=k%3?'#66191841':'#ffd68a64';
         c.beginPath();c.moveTo(a,b);c.quadraticCurveTo(a+19,b+roll()*2,a+roll()*37,b);c.stroke()
       }
       x+=l
     }
   }
 })});
 plane(g,-26.05,.024,21.7,27.64,18.45,boards);
 function wall(x,z,L,side,c){
   const p=spot(g,x,0,z,side?pi/2:0);
   box(x,H*.5,z,side?.42:L,H,side?L:.42);perforate53(p,L,H,.42,c,z>30?[[-33.15-x,5.65,2.544,7.88],[-18.633-x,4.62,2.544,7.88]]:x< -39?[[z-25.37,6.053,2.544,7.88]]:[],false);
   B(p,0,1.068,0,L-.06,2.038,.448,oak);
   for(let i=0;i<Math.floor(L);i++)B(p,(i+.5)*L/Math.floor(L)-L/2,1.038,0,.899,1.683,.473,i%2?0x713638:0x87422e);
   for(let [Y,b,d,col] of [[.161,.321,.586,bark],[2.017,.246,.531,bark],[2.206,.133,.603,brass],[8.658,.122,.576,honey],[9.038,.617,.59,bark]])B(p,0,Y,0,L+(col===brass?.07:0),b,d,col)
 }
 wall(-26.05,12.557,27.85,false,decor50('wall')||0x376787);wall(-26.05,30.744,27.85,false,blue);
 for(let x of [-39.741,-12.332])wall(x,21.65,17.824,true,0x28616a);
 B(g,-26.05,H+.197,21.651,27.93,.394,18.7,ink);box(-26.05,H+.197,21.651,27.93,.394,18.7);
 for(let x of [-38,-32,-26,-20,-14])B(g,x,H-.258,21.65,.283,.497,18.312,bark);
 lift(h.g,F);
 // The pinhole map, from the little pilot's route across the northern sky.
 const pins=[[.13,.63],[.255,.46],[.37,.61],[.508,.603],[.633,.341],[.779,.437],[.867,.307]];
 function drawBear(c,w,d,ink1,ink2){
   c.lineWidth=2.5;c.strokeStyle=ink1;c.beginPath();for(let [u,v] of pins)c.lineTo(u*w,v*d);c.stroke();
   for(let [u,v] of pins){
     c.fillStyle=ink2;c.beginPath();
     for(let i=0;i<8;i++){const r=i%2?3.4:12;c.lineTo(u*w+sin(i*pi/4)*r,v*d+cos(i*pi/4)*r)}c.closePath();c.fill()
   }
 }
 function lightwell(x,z,a,w){
   const p=spot(g,x,5.21,z,a);
   for(let i of S){
     B(p,i*w*.494,0,.159,.119,5.368,.11,honey);
     B(p,0,i*2.678,.178,w+.352,.151,.19,brass);
     B(p,i*w*.419,0,.411,.107,5.223,.134,oak);
     for(let j=0;j<3;j++)el(p,i*(.46*w+.186*j),0,.381,.162,2.923,.173,j%2?red:wine);
     C(p,i*(.46*w+.184),-.829,.363,.46,.189,brass,12)
   }
   B(p,0,-2.865,.248,w+1.46,.186,.818,grain)
 }
 lightwell(-39.393,25.37,pi/2,6.053);lightwell(-33.15,30.337,pi,5.65);lightwell(-18.633,30.337,pi,4.62);
 const stitched=new T.MeshLambertMaterial({map:tex(512,512,(c,w,d)=>{
   for(let [b,col] of [[0,'#69203c'],[5,'#ffcf65'],[9,'#932140'],[29,'#ffe37c'],[34,'#275d73'],[39,'#143756']]){
     c.fillStyle=col;c.fillRect(b,b,w-2*b,d-2*b)
   }
   for(let i=0;i<4;i++){
      for(let j=1;j<=15;j++){c.fillStyle=j%2?'#ffbc4d':'#f7eabe';c.beginPath();c.ellipse(16+j*30,19,5,7,0,0,tau);c.fill()}
      c.translate(512,0);c.rotate(pi/2)
   }
   for(let r=73;r<=206;r+=43){c.beginPath();c.arc(256,256,r,0,tau);c.strokeStyle='#e39648';c.lineWidth=1.6;c.stroke()}
   drawBear(c,w,d,'#5fb4bd','#fff0a5');
   for(let i=0;i<5200;i++){c.fillStyle=i%2?'#f8efbe33':'#4a051833';c.fillRect(roll()*512,roll()*512,2.5,1.5)}
 })});
 plane(g,-29,.055,24.8,8.364,8.378,stitched);
 for(let j=0;j<23;j++)for(let s of S)B(g,-33+j*.364,.053,24.8+s*4.29,.206,.029,.225,honey);
 yield;
 // One warm berth for a lamplighter, one cool one for folded wings.
 for(let k=0;k<2;k++){
   const x=k?-22:-32,z=14.82,p=spot(g,x,0,z),tint=k?teal:red,edge=k?sky:honey;
   Q(p,0,.352,0,2.954,.589,3.65,bark,.171);
   Q(p,0,.655,0,2.874,.361,3.614,cream,.158);
   Q(p,0,.806,.508,2.978,.31,2.662,tint,.142);
   Q(p,0,.943,-1.185,2.06,.302,.798,ivory,.143);
   Q(p,0,.969,-.639,2.943,.104,.229,edge,.05);
   Q(p,0,1.121,-1.711,3.228,2.172,.237,oak,.125);box(x,1.121,z-1.711,3.214,2.228,.238);
   box(x,.475,z,2.982,.95,3.696);shade(x,z,5.243,6.113);
   for(let s of S){
     for(let j=0;j<8;j++)B(p,s*1.272,.964,j*.287-.438,.106,.02,.153,j%2?cream:edge);
     dot(p,1.243*s,.337,1.831,.101,.12,brass);
     for(let j of S){
       let v=s*1.64,u=1.767*j;
       C(p,v,1.856,u,.071,3.714,brass,9);
       C(p,v,.561,u,.129,1.105,oak,10);C(p,v,3.634,u,.156,.212,oak,10);el(p,v,3.904,u,.159,.192,.159,honey);
       box(x+v,1.872,z+u,.184,3.742,.184);
     }
   }
   for(let j=0;j<3;j++)for(let i=-1;i<=1;i++){
     let v=G(p,i*.712,.988,.012+j*.648);
     v.rotation.x=-pi/2;
     if(k){
       for(let s of S)B(v,s*.098,0,0,.304,.082,.025,j%2?cream:edge).rotation.z=s*.431
     }else star(v,0,0,0,.152,(i+j)%2?edge:cream)
   }
   Q(p,0,3.74,0,3.773,.212,3.979,blue);B(p,0,3.588,0,3.719,.109,3.926,brass);
   box(x,3.682,z,3.748,.323,3.961);
   for(let j=-3;j<=3;j++){
     el(p,j*.519,3.493,1.891,.294,.319,.107,j%2?tint:edge);
     B(p,j*.52,3.873,0,.481,.078,3.862,j%2?tint:edge)
   }
   for(let s of S)for(let j=0;j<3;j++)el(p,s*1.534,2.177,-1.376+j*.18,.153,1.49,.128,j%2?edge:tint);
   const totem=spot(p,0,2.094,-1.477);
   dot(totem,0,0,0,.655,.201,brass,22);dot(totem,0,0,.118,.588,.136,blue,22);
   // Little symbols give the beds an owner before an invitation is sent.
   if(k){
      for(let s of S)B(totem,s*.167,.02,.244,.51,.151,.066,cream).rotation.z=s*.538
   }else{
      for(let s of S)el(totem,s*.199,.038,.217,.132,.274,.06,sky).rotation.z=-s*.53;
      el(totem,0,-.083,.314,.135,.256,.078,glow)
   }
   const cab=spot(g,x-2.895,0,z);
   Q(cab,0,.634,0,1.82,1.199,1.67,oak);Q(cab,0,1.264,0,1.977,.153,1.805,grain,.07);
   box(x-2.895,.672,z,1.913,1.344,1.714);shade(x-2.895,z,3.17,2.912);
   for(let j of [-1,1]){
      Q(cab,0,.64+j*.259,.856,1.587,.439,.096,tint,.043);dot(cab,0,.64+j*.259,.98,.091,.197,brass)
   }
   let carpet=spot(g,x+2.696,0,z+.279);
   B(carpet,0,.044,0,1.369,.028,3.668,brass);B(carpet,0,.071,0,1.198,.028,3.479,tint);
   for(let j=-2;j<=2;j++)B(carpet,0,.089,j*.621,.303,.02,.303,edge).rotation.y=.785;
   if(k){
     // First takeoff. A paper plane circles the canopy, tied up by its tail.
     for(let i=0;i<3;i++)Q(cab,0,1.392+.109*i,0,1.12,.114,.81,i%2?blue:cream,.041).rotation.y=.122*i;
     C(cab,.531,1.859,-.415,.12,.304,ink);
     J(cab,[.53,1.952,-.42],[.682,2.594,-.244],.032,honey);
     el(cab,.657,2.51,-.246,.072,.328,.067,cream).rotation.z=-.192;
     for(let i=-1;i<=1;i++){
       const y=6.247+i*.717,v=spot(p,i*2.519,y,.352,pi*.27+i*.813);
       C(v,0,(H-y)*.5,0,.016,H-y,brass,6);
       const plane=G(v);plane.rotation.z=i*.274;
       for(let s of S){
         const coords=[0,.032,-1.025, s*.783,.16,.672, 0,.032,.422, 0,-.363,.462, 0,.032,.422, 0,.032,-1.025];
         let geo=new T.BufferGeometry();
         geo.setAttribute('position',new T.Float32BufferAttribute(coords,3));
         geo.setIndex(s===1?[0,2,1,3,4,5,0,1,2,3,5,4]:[0,1,2,0,2,1]);geo.computeVertexNormals();
         mesh(plane,geo,s<0?cream:ivory);
         J(plane,[0,.032,-1.025],[s*.783,.16,.672],.028,red)
       }
     }
   }else{
      lamp(cab,0,1.862,0,.816);C(cab,.648,1.513,.317,.178,.349,blue,12);C(cab,.648,1.717,.317,.13,.072,brass,12);
      // Five spent lamps, rewired in a swag along the head of the bed.
      for(let i=-2;i<=2;i++){
        let Y=5.938+.217*i*i;
        if(i<2)J(p,[i*1.382,Y,-1.287],[(i+1)*1.382,5.938+.217*(i+1)**2,-1.287],.041,bark);
        lamp(p,i*1.382,Y-.513,-1.287,.615)
      }
      for(let s of S)J(p,[s*2.764,6.806,-1.287],[s*2.764,6.806,-1.944],.102,brass)
   }
 }
 // A framed silhouette of Finch Lane, cut from two sheets of packing paper.
 const mural=new T.MeshLambertMaterial({map:tex(512,384,(c,w,d)=>{
    const sky=c.createLinearGradient(0,0,0,d);sky.addColorStop(0,'#25244d');sky.addColorStop(.66,'#256783');sky.addColorStop(1,'#e78465');
    c.fillStyle=sky;c.fillRect(0,0,w,d);c.fillStyle='#ffe39f';
    for(let i=0;i<42;i++){let x=roll()*w,y=roll()*220;c.fillRect(x,y,i%2?2:4,i%2?2:4)}
    c.beginPath();c.arc(326,131,87,0,tau);c.fill();
    for(let k=0;k<2;k++)for(let j=0;j<9;j++){
       const x=j*68-21*k,y=209+83*k+27*cos(j*1.37+k);
       c.fillStyle=k?'#152949':'#813448';c.fillRect(x,y,69,215);
       c.beginPath();c.moveTo(x-5,y);c.lineTo(x+33,y-39);c.lineTo(x+75,y);c.fill();
       c.fillRect(x+51,y-31,11,35);
       for(let u=0;u<3;u++)for(let v=0;v<2;v++){
          c.fillStyle=roll()>.56?'#ffdf82':'#135975';c.fillRect(x+10+18*u,y+11+28*v,11,18)
       }
    }
    for(let i=0;i<=21;i++){
       c.beginPath();c.fillStyle='#fff6c5';c.arc(42+i*13,103+34*Math.sin(i*.25),2.96,0,tau);c.fill()
    }
    c.beginPath();c.moveTo(339,60);c.lineTo(281,57);c.lineTo(309,72);c.lineTo(308,96);c.fill();
 })});
 for(let [x,z,a] of [[-27.17,12.892,0]]){
   const p=spot(g,x,4.971,z,a);Q(p,0,0,0,4.75,3.73,.166,bark,.056);
   B(p,0,0,.098,4.518,3.487,.055,honey);
   mesh(p,new T.PlaneGeometry(4.317,3.286),mural,0,0,.136);
   for(let i of S)J(p,[0,2.721,-.111],[i*1.724,1.834,-.075],.03,brass);
   dot(p,0,2.721,-.058,.112,.163,brass,10)
 }
 // A wind-up moon clock hangs on the west wall. The little brass weight
 // is the only moving piece, so its frame can join the static bedroom batch.
 const clock=spot(g,-39.39,5.67,17.68,pi/2);
 Q(clock,0,-1.373,.091,1.611,3.116,.322,bark);
 Q(clock,0,-1.393,.288,1.386,2.777,.112,ink);
 for(let [r,z,c] of [[1.987,.195,oak],[1.818,.346,brass],[1.721,.478,ink],[1.394,.516,blue]])dot(clock,0,0,z,r,.192,c,34);
 for(let j=0;j<12;j++){
    let dial=G(clock,0,0,.606);dial.rotation.z=j*pi/6;
    B(dial,0,1.521,0,j%3?.068:.128,.211,.073,ivory)
 }
 for(let [a,r] of [[.741,.864],[-1.143,1.15]]){
    let hand=G(clock,0,0,.703+r*.06);hand.rotation.z=a;
    B(hand,0,r*.411,0,.123,r*1.201,.067,honey);el(hand,0,r,.039,.121,.139,.044,glow)
 }
 dot(clock,0,0,.863,.23,.146,red);
 const pend=spot(h.live,-39.39,F+5.67,17.68,pi/2),swing=G(pend);
 B(swing,0,-2.051,.422,.066,1.057,.053,honey);dot(swing,0,-2.417,.444,.321,.089,brass,18);
 star(swing,0,-2.417,.538,.232,ivory);
 // Shared writing table, stitched book and the spare lens in its case.
 const table=spot(g,-24,0,29.4,pi);shade(-24,29.4,5.926,3.84);box(-24,.547,29.4,4.62,1.094,1.833);
 for(let s of S)for(let j of S){
   B(table,s*2.064,.506,j*.718,.162,1.012,.168,oak);B(table,s*2.064,.128,j*.718,.22,.256,.22,brass)
 }
 B(table,0,.881,0,4.364,.231,1.706,bark);Q(table,0,1.012,0,4.621,.164,1.841,grain,.064);
 B(table,0,1.138,0,2.434,.088,1.412,wine);
 for(let s of S){
   let page=G(table,.579*s,1.223,0);page.rotation.z=s*.087;
   Q(page,0,0,0,1.134,.179,1.291,ivory,.069);
   for(let j=-2;j<=2;j++)B(page,0,.094,.185*j,.687+.168*sin(j+s),.013,.038,oak);
   for(let j=0;j<3;j++)B(page,.466*s,.096,j*.271-.271,.064,.011,.083,brass)
 }
 lamp(table,1.829,1.588,0,.742);C(table,-1.722,1.177,.054,.362,.164,blue,18);
 C(table,-1.722,1.277,.054,.304,.072,brass,18);el(table,-1.722,1.32,.054,.241,.086,.241,sky);
 // Telescope and its knurled brass focusing wheel point out into the orchard.
 const scope=spot(g,-36.55,0,26.43,-1.26);
 for(let j=0;j<3;j++){
   const u=j*tau/3;J(scope,[sin(u)*1.071,0,cos(u)*1.071],[0,1.5,0],.076,grain);
   C(scope,sin(u)*1.071,.065,cos(u)*1.071,.132,.13,brass,8)
 }
 C(scope,0,1.536,0,.248,.321,brass);
 let tube=G(scope,0,1.877,0);tube.rotation.x=.524;
 for(let [k,r,w,c] of [[.847,.149,.782,ink],[.467,.236,.505,brass],[-.262,.318,1.174,blue],[-.769,.336,.132,brass],[-1.112,.398,.519,teal],[-1.391,.422,.135,brass],[-1.471,.343,.077,glow],[1.221,.176,.115,honey],[1.281,.113,.077,sky]])dot(tube,0,0,k,r,w,c,24);
 C(tube,.407,0,.024,.238,.439,honey,14).rotation.z=pi/2;
 box(-36.55,.917,26.43,1.62,1.834,1.68);shade(-36.55,26.43,3.312,2.483);
 yield;
 // Set one more brass planet in motion at each turn of the key.
 const base=spot(g,-29,0,24.8);
 for(let [y,r,d,c] of [[.291,1.479,.43,ink],[.571,1.296,.147,brass],[.719,1.213,.15,blue],[.889,1.022,.185,grain],[1.044,1.139,.13,honey],[1.156,.253,.147,bark]])C(base,0,y,0,r,d,c,32);
 for(let j=0;j<16;j++){
   const q=spot(base,0,.716,0,j*pi/8);
   B(q,0,0,1.21,.076,.092,.063,j%2?ivory:brass)
 }
 for(let s of S)ring(base,s*.165,.415,1.589,.185,.047,honey);
 dot(base,0,.415,1.512,.068,.312,brass);
 box(-29,.588,24.8,2.554,1.176,2.554);shade(-29,24.8,4.634,4.514);
 C(base,0,1.43,0,.099,.865,brass,10);el(base,0,1.919,0,.526,.526,.526,glow);
 const planets=[];
 for(let j=0;j<3;j++){
   let raw=new T.Group(),axis=spot(h.live,-29,F+1.919,24.8,j*tau/3),body=G(raw),r=1.024+j*.568;
   body.rotation.z=(j-1)*.16;
   C(body,0,0,r/2,.034,r,brass,8).rotation.x=pi/2;
   ring(body,0,0,0,r,.021,honey).rotation.x=pi/2;
   let size=[.137,.213,.33][j];
   el(body,0,0,r,size,size,size,[red,sky,teal][j]);
   if(j===2)ring(body,0,0,r,.465,.043,brass).rotation.x=1.082;
   axis.add(batch(raw));
   planets.push(axis)
 }
 // The three inlaid lights are above the book, between curtain and quill.
 B(g,-27.292,4.55,30.437,3.923,1.462,.146,bark);
 for(let i of S)B(g,-27.292,4.55+.695*i,30.341,3.918,.062,.12,brass);
 const tickers=[];
 for(let j=0;j<3;j++){
    let x=-28.476+j*1.184;
    dot(g,x,4.552,30.341,.506,.163,brass,20);
    dot(g,x,4.552,30.226,.417,.119,ink,20);
    let s=spot(h.live,x,F+4.552,30.096,pi);star(s,0,0,0,.302,sparkle);tickers.push(s)
 }
 let prev=-1,kick=0;
 h.tick((dt,t,p)=>{
   holder.visible=p.y>12.8&&p.x< -11.2&&p.z>11.5;
   if(!holder.visible)return;
   swing.rotation.z=.121*sin(t*3.1);
   const count=h.stars50|0;
   if(count!==prev){kick=prev<0?0:1;prev=count}
   for(let j=0;j<3;j++){
     tickers[j].visible=j<count;
     planets[j].rotation.y+=dt*((count>j?.582:.034)+kick*5.44)*(1-j*.251)
   }
   kick=Math.max(0,kick-dt*.632)
 })
}

// Starling motor works. The shell and both click-stops belong to this visit.
// The assigned ride is the same object that drives on Finch Lane.
function garage50(h){if(mayhem56)return;
 const inside=!!h.keep50;
 const action=()=>garageMenu50(h);
 if(!inside){
   h.action(11.28,1.56,2.02,'Garage',action,3.97,()=>player.z>6000.6&&!h.roll50);
   return
 }
 // The checker on the west side of Bay 01 doubles as a wind-up key.
 h.action(-9.38,1.35,14.912,'Garage',action,3.91,()=>player.y<5);
 h.action(0,1.16,28.88,'Garage',action,5.74,()=>player.y<5.8);
 trophy55(h);
 const last=stats.lastBridge50;
 const i=Number.isInteger(last)&&rides[last]&&ownsRide13(last)?last:[1,0,2,3,7,4,5,6].find(ownsRide13);
 if(i!=null){
    const preview=i>=4?makeFleet55(i):i===3?makeRex13():buildRide(rides[i].type);
    h.live.add(preview);preview.position.set(0,i===2?.58:.092,21);preview.rotation.y=-pi;
    h.shade(0,.098,21,i===4?8.67:i===3?6.3:5.29,i===3?8.5:5.94,.79);
    const high=[2.04,1.91,.79,4.33,6.16,2.5,2.04,2.36][i];
    h.box(0,high*.5,21,[5.18,2.28,1.34,3.33,6.87,2.33,2.9,2.54][i],high,[3.55,3.81,2.18,6.62,3.96,4.6,3.67,4.35][i]);
    h.tick((dt,t,p)=>{if(p.distanceToSquared(preview.position)<1250){preview.userData.pose(t,0,0,false);if(i===2)preview.position.y=.571+.086*sin(t*3.8)}})
 }
 h.action(0,1.1,21,'Garage',action,5.61,()=>player.y<5.8)
}

function badgeGarage50(i){
 // Original little enamel pins, one for each family toy.
 const art=[

 '<path fill="#fa5447" d="M39 20 23 6l-5 2 8 16-12 5-9-6-3 2 7 14 54-17q8-6 0-10l-10 3z"/><path fill="#ffd04c" d="M39 24 21 45l7 1 25-19z"/><path d="M62 5l7 22M46 14l4 4" stroke="#ffebbe" stroke-width="4"/>',
 '<path fill="#2183e9" d="m8 19 10 1 8-12h21l10 12 10 3v11H7z"/><path fill="#64f1ef" d="M30 12h14l6 8H24z"/><path fill="#ffd251" d="M8 23h16v7H8zm48 0h10v5H56z"/><circle cx="19" cy="35" r="9" fill="#253e67"/><circle cx="55" cy="35" r="9" fill="#253e67"/><path stroke="#ffc122" stroke-width="6" d="M19 35h.1M55 35h.1"/>',
 '<path fill="#9962e6" d="m5 24 11 4L57 9l9 4-8 10-42 15-11-6Z"/><path fill="#efdc45" d="m17 27 7-3 6 8-8 3zm28-12 7-3 5 9-7 3z"/><path stroke="#44fff5" d="m22 42 9-3m14-7 13-5M34 42l14-5" stroke-width="3"/>',
 '<path fill="#62cc6f" d="m4 11 14 11 12-2L38 5l14-2 14 6-2 12-17 1 1 9 5 8-11 4-5-10H26l-4 8H12l3-10Z"/><path fill="#fff1c2" d="m49 18 4 6 5-6 3 6 3-6"/><circle cx="48" cy="11" r="3" fill="#132343"/><path fill="#feb532" d="m21 20 1-8 8 7zm7-4 2-8 4 5z"/>',
 '<path fill="#f45d3e" d="M6 13h13l6 6h22l6-6h13l2 19H54v-6l-6 9v9H38V34h-5v10H23v-9l-6-9v6H4z"/><rect x="25" y="4" width="22" height="14" rx="6" fill="#ffc83e"/><path stroke="#163358" stroke-width="6" d="M31 11h10"/><path fill="#82f6ff" d="M32 24h8l-4 6z"/>',
 '<path stroke="#fff5b3" stroke-width="3" d="M9 5h45M30 5v9M10 40h39M21 31v9M39 31v9"/><path fill="#ef5034" d="M5 25q7-15 23-13 13 0 17 9l17-4 2-7h5l-1 16-23 1-5 7H12Z"/><path fill="#98f4fd" d="M9 24q5-10 17-10l-1 10z"/><path stroke="white" stroke-width="4" d="M34 17v10m-5-5h10"/>',
 '<rect x="8" y="28" width="56" height="15" fill="#192449" rx="8"/><path stroke="#a5e9ef" stroke-width="8" d="M19 35h.1M35 35h.1M51 35h.1"/><path fill="#63d894" d="M6 27l7-10h45l7 10zM18 17l6-11h21l4 11z"/><path fill="#ffbd4b" d="M41 10h24v7H41z"/><circle fill="#f85239" cx="65" cy="13.5" r="5"/>',
 '<path fill="#ffb33c" d="M3 34V17h8l8-10h18v15h25v12Z"/><path fill="#8de5fc" d="M17 16l5-7h11v8z"/><path stroke="#ffeac8" stroke-width="4" d="M43 20l14-15h8v10"/><path stroke="#ffca38" d="M65 13q7 8-3 6"/><circle fill="#203051" cx="17" cy="34" r="9"/><circle fill="#203051" cx="51" cy="34" r="9"/><path stroke="#7de5fd" stroke-width="6" d="M17 34h.1M51 34h.1"/>'
 ][i];
 return '<svg viewBox="0 0 72 48" aria-hidden="true" stroke="#131d39" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" fill="none">'+art+'</svg>'
}
function garageMenu50(h){
 if(h!==home26||ride||waiting18||h.roll50)return;
 if(!has50('bridge'))return talk16('A missing link','The brass wheel spins, but the chains stay put. Take a look at the workbench in the workshop off the great hall.',{face:'gear',remember:false});
 const open=rides.filter(r=>ownsRide13(r.i)).length;
 const description=['Take flight','Steer and smash','Glide over the grass','Stomp and roar',...fleetShort55];
 const cards=rides.map((r,i)=>{
   const yes=ownsRide13(i);
   return '<button class="'+(yes?'go':'held')+'" data-key50="'+i+'">'+badgeGarage50(i)+'<span><strong>'+safe16(r.name)+'</strong><small>'+(yes?description[i]:(i>3?'Earn • ':'Find in ')+safe16(ridePlaces13[i]))+'</small></span><b>'+(yes?'›':'?')+'</b></button>'
 }).join('');
 openStoryPanel13('<style>'+
 '.bay50{color:#fff1d6;text-align:left} .bay50 header{padding:1px 34px 12px 1px}.bay50 em{color:#60ebec;font:800 11px Nun,sans-serif;letter-spacing:1.6px}.bay50 h2{font:clamp(22px,5vw,31px)/1.12 Lilita;margin:4px 0;color:#fff1d6}.bay50 p{font:800 14px/1.36 Nun,sans-serif;margin:4px 0}.bay50 article{display:grid;gap:8px}.bay50 article button{display:flex;align-items:center;justify-content:flex-start;gap:11px;text-align:left;padding:9px 10px;border-radius:16px;background:#fff1d6;border:2px solid #101d3b;box-shadow:0 3px #101d3b;color:#101d3b}.bay50 article svg{width:58px;height:43px;flex:none;border-radius:12px;background:#305496;padding:4px}.bay50 article strong{display:block;font:19px/1.13 Lilita}.bay50 article small{display:block;margin-top:2px;font:800 13px/1.16 Nun,sans-serif}.bay50 article b{margin-left:auto;color:#101d3b;font:23px/29px Lilita;background:#ffca08;text-align:center;border-radius:50%;min-width:29px}.bay50 article .held{color:#cfdef3;background:#253f69}.bay50 article .held svg{filter:grayscale(.5);opacity:.78}.bay50 article .held b{background:#77cbdd}.bay50 article button:hover,.bay50 article button:focus-visible{outline:2px solid #14e4ff}.bay50 aside{font:800 14px/1.32 Nun,sans-serif;color:#ffcc62;margin-top:11px}.bay50 aside:empty{display:none}'+
 '@media(min-width:510px) and (max-height:560px){.bay50 header{padding-bottom:6px}.bay50 h2{font-size:22px;margin:2px 0}.bay50 article{grid-template-columns:1fr 1fr;gap:6px}.bay50 p{font-size:12px;margin:2px 0}.bay50 article button{gap:6px;padding:5px}.bay50 article strong{font-size:17px}.bay50 article svg{width:41px;height:34px}.bay50 article small{font-size:11px}.bay50 article b{min-width:23px;line-height:23px}}'+
 '</style><section class="bay50"><header><em>GARAGE &nbsp; • &nbsp; '+open+' OF '+rides.length+' READY</em><h2>Across the drawbridge</h2><p>'+(open?'Choose a ride. You take the wheel on the grass.':'Find a ride at No. 27 to bring it here. Tap one for a clue.')+'</p></header><article>'+cards+'</article><aside aria-live="polite"></aside></section>');
 for(let b of $('content13').querySelectorAll('[data-key50]')){
   b.onclick=()=>{
     if(!b.isConnected||h!==home26||waiting18)return;
     const i=+b.dataset.key50;
     if(!ownsRide13(i)){
       const hint=$('content13').querySelector('.bay50 aside');
       hint.textContent=garageHint13(i).text;hint.scrollIntoView({block:'nearest'});sfx('click8');return
     }
     closeStoryPanel13();
     if(h.keep50)travel50('yard','keep',()=>launchGarage50(home26,i));
     else launchGarage50(h,i)
   }
 }
}
function launchGarage50(h,i){
 if(!h?.yard50||h!==home26||!has50('bridge')||!ownsRide13(i)||!rides[i]||h.roll50)return;
 clearInput();warp(6000,.385,5998.49,pi);boardRide(i,true);
 if(!ride){h.jump(-7.49,.11,5.31,0);return}
 // A parked toy left on the runway is stowed before the new departure.
 for(const r of rides)if(r!==ride&&abs(r.obj.position.x-6000)<6.9&&abs(r.obj.position.z-6012)<19){
   r.obj.position.copy(r.home);r.obj.rotation.set(0,r.a,0);r.obj.visible=false
 }
 stats.lastBridge50=i;dirty=true;
 h.roll50={i,age:0,roll:0,initial:h.bridge50.amount};
 $('hud').style.visibility='hidden';
 grounded=true;toastTime=0;freeLook=0;shake=0;
 rollout50(0);shotGarage50();sfx('button')
}
function poseRide50(i,speed){
 const board=i===2;
 hero.visible=board;
 ride.speed=speed;ride.steer=0;ride.obj.visible=true;ride.obj.position.copy(player);
 ride.obj.rotation.set(0,-rideYaw,0,'YXZ');
 if(i===4)ride.obj.userData.leaping56=false;
 if(board){
   ride.obj.position.y+=.23+.046*sin(time*4);
   hero.position.copy(ride.obj.position);hero.position.y+=.31;
   hero.rotation.set(0,-playerAngle,0);
   hero.userData.pose(time,0,false,0,weapon,false,true,0,0,0)
 }
 ride.obj.userData.pose(time,speed,0,true)
}
function easeBridge50(a,b,u){
 u=clamp((u-a)/(b-a),0,1);return u*u*(3-2*u)
}
function rollout50(dt){
 const h=home26,q=h?.roll50;
 if(!q)return false;
 if(!ride||ride.i!==q.i){h.roll50=null;$('hud').style.visibility='';return false}
 if(q.return55)return parkMotion55(h,q,dt);
 const t=q.age+=dt,opening=easeBridge50(.13,1.46,t);
 h.bridge50.angle(q.initial+(1-q.initial)*opening);
 if(!q.thunk&&opening>=1){q.thunk=true;sfx('click8')}
 // Ease out of the dock, maintain a steady roll across the leaf, then coast
 // to a stop on the lawn. Preserve forward flight on the biplane.
 const u=q.roll=clamp((t-1.48)/3.82,0,1);
 const k=.22,progress=(u<k?u*u/(2*k):u>1-k?1-k-(1-u)*(1-u)/(2*k):u-k*.5)/(1-k);
 // The long tail rests diagonally in the carriage tunnel. Rumble
 // follows the tangent of a short turn before reaching the first plank.
 const start=q.i===3?-2.22:q.i===4?-2.676:-1.51,length=35.5-start;
 const z=start+length*progress,speed=length/(3.82*(1-k))*min(1,u/k,(1-u)/k);
 const bend=q.i===3?max(0,1-(z-start)/3):0;
 const y=.035+(.365+.039*easeBridge50(0,1.49,z))*(1-easeBridge50(17.81,19.31,z));
 player.set(6000+2.22*bend*bend,y,6000+z);vel.set(-1.48*speed*bend,0,speed);rideYaw=yaw=playerAngle=pi+Math.atan(1.48*bend);grounded=true;
 if(q.i===3)rumble13.step+=speed*dt*1.33;
 poseRide50(q.i,speed);
 if(u===1){
   h.roll50=null;clearInput();vel.set(0,0,0);accel=q.i===0?4:0;
   steer=0;takeoff=q.i===0?1.24:0;pitch=[-.105,-.24,-.19,-.305,-.268,-.23,-.175,-.22][q.i];
   freeLook=lookTime=0;$('hud').style.visibility='';updateGear();
   cameraStep(0,true);
   toast(ride.name,'Your turn! Head for the side gate at the glasshouse.',5,2.8)
 }
 return true
}
function shotGarage50(){
 const q=home26?.roll50;
 if(!q)return false;
 if(q.return55)return parkView55(q);
 const z=player.z-6000,hi=q.i===3,tall=camera.aspect<.83;
 const s=easeBridge50(1.13,3.48,q.age),follow=easeBridge50(9,32,z),orbit=2.95*(1-follow);
 const dist=(hi?(tall?15.67:13.36):([9.85,7.25,6.21,0,...fleetCam55][q.i]*(tall?(q.i===2?1.14:1.20):1)));
 const angle=[.105,.24,.19,.305,.268,.23,.175,.22][q.i],lift=[2.37,2.04,2.38,4.78,...fleetEye55][q.i];
 const look=V(6000,mix(8.53,lift,s)+player.y,6000+mix(.2,z,s));
 const radius=mix(tall?31:25,max(12.8,dist),s)*(1-follow)+dist*cos(angle)*follow;
 camera.position.set(6000+sin(orbit)*radius,look.y+mix(2.98,dist*sin(angle),follow),look.z-cos(orbit)*radius);
 camLen=dist;
 camera.lookAt(look);camera.updateMatrixWorld();return true
}
// Capture one-shot input too, including the multi-touch abilities.
for(const event of ['keydown','pointerdown','click'])addEventListener(event,e=>{
 if(!home26?.roll50)return;
 if(surface13())closeStoryPanel13();
 e.preventDefault();e.stopImmediatePropagation()
},{capture:true,passive:false});

function rideGate50(){
 if(!ride||underMode!==6||waiting18||home26?.roll50||frozen18()||isCourt18()||active||race13)return null;
 const out=!!home26?.yard50;
 if(out&&parkingArea55())return parkGate55(home26,ride.i);
 if(home26&&!out)return null;
 if(story13&&!out&&!has50('gate'))return null;
 const x=player.x-(out?6135:6451),z=out?6164-player.z:player.z-5798;
 if(abs(x)>11.32||z<.25||z>12.6||player.y>20.8||player.y<-.24)return null;
 const i=ride.i;
 return {garage50:true,name:out?'Ride to Finch Lane':'Ride to the castle',act(){
   const now=rideGate50();if(!ride||ride.i!==i||!now||now.park55)return;
   if(home26?.load55?.attached){toast('Cargo on the line','Deliver or release your cargo first.');return}
   if(out&&!has50('gate'))put50('gate');
   travel50(out?'lane':'yard',out?'yard':'lane',()=>{
     const x=out?6451:6135,z=out?5816:6146;
     warp(x,max(0,floorAt(x,1,z))+.025,z,out?pi:0);
     boardRide(i,true);
     if(ride){poseRide50(i,0);humanGrace18(5);cameraStep(0,true)}
   })
 }}
}

// Return is an explicit interaction, never a trigger volume that steals
// control. The ordinary exit button is still available beside the gate.
function parkingArea55(){
 const x=player.x-6000,z=player.z-6000;
 return abs(x)<(z<7?9.8:12.4)&&z>.32&&z<=32&&player.y>=-.24&&player.y<16
}
function parkGate55(h,i){
 return {garage50:true,park55:true,name:'Park',act(){
   if(!ride||ride.i!==i||h!==home26||!rideGate50()?.park55||!h.bridge50||job18||hide18.grab)return;
   if(!has50('bridge'))return toast('The bridge is jammed','Repair the chain at the workshop press.',4,2.8);
   if(h.load55?.attached)return toast('Cargo on the line','Deliver or release your cargo first.',4,2.7);
   const air=i===0||i===5;
   if(player.y>(air?8.5:2))return toast(air?'Fly a little lower':'Land first','Come down close to the lawn to park.',4,2.3);
   const x=player.x-6000,z=player.z-6000,staging=max(z,i===3?25:22.85);
   // Get clear of the swinging timber before the chains pay out. A low
   // flyer settles onto its wheels or skids during the same manoeuvre.
   const approach=clamp(.68+hypot(x,z-staging)/16+abs(delta(rideYaw))*.14+player.y*.042,.75,2.49);
   const opening=z>=(i===3?24.5:22.4)?0:approach-.12;
   const begin=max(approach,opening+1.37*(1-h.bridge50.amount))+.08;
   const clock=clamp((staging+2.55)/10.75,2.31,3.31);
   const before=camera.position.clone(),radius=clamp(before.distanceTo(player),3,22);
   const focus=before.clone().addScaledVector(camera.getWorldDirection(V()),radius);
   const orbit=before.clone().sub(focus);
   clearInput();ride.steer=0;steer=accel=jumpQueue=shake=toastTime=freeLook=aimTimer=0;fireQueued=false;
   if(i===3){rumble13.action=-1;rumble13.until=-1}
   for(const r of rides)if(r!==ride&&abs(r.obj.position.x-6000)<10&&abs(r.obj.position.z-6014)<19){
     r.obj.position.copy(r.home);r.obj.rotation.set(0,r.a,0);r.obj.visible=false
   }
   h.roll50={i,return55:true,initial:h.bridge50.amount,age:0,x,z,y:player.y,heading:delta(rideYaw),staging,
     approach,opening,begin,clock,end:begin+clock,focus,az:atan2(orbit.x,orbit.z),radius:hypot(orbit.x,orbit.z),rise:orbit.y};
   $('hud').style.visibility='hidden';sfx('button');rollout50(0);shotGarage50()
 }}
}
function parkMotion55(h,q,dt){
 const t=q.age+=dt,i=q.i,a=easeBridge50(0,q.approach,t);
 const open=clamp(q.initial+(t-q.opening)/1.37,q.initial,1);
 const close=clamp((t-q.end-.12)/1.36,0,1);
 h.bridge50.angle(open*(1-close));
 if(!q.thunk&&open>=1){q.thunk=true;sfx('click8')}
 if(!q.bell&&close>=1){q.bell=true;sfx('button')}
 // Accelerate into the span and ease to a stop just inside the arch.
 // Rumble turns into the wide side of the bay so the tail clears the leaf.
 const u=clamp((t-q.begin)/q.clock,0,1),k=.217;
 const progress=u<k?u*u/(2*k*(1-k)):u>1-k?1-(1-u)*(1-u)/(2*k*(1-k)):(u-k*.5)/(1-k);
 const length=q.staging+(i===3?1.83:2.563);
 const z=mix(q.z,q.staging,a)-length*progress;
 const bend=i===3?clamp((.95-z)/2.78,0,1):0;
 const x=q.x*(1-a)-2.441*bend*bend*bend;
 // Settle Rumble broadside before the door reaches the arc of his wag.
 const turn=i===3?mix(-Math.atan(2.634*bend*bend),-pi*.5,easeBridge50(q.end-.22,q.end+.37,t)):0;
 const deck=.035+(.365+.039*easeBridge50(0,1.49,z))*(1-easeBridge50(17.81,19.31,z));
 const y=mix(q.y,deck,a);
 const followSpeed=length/(q.clock*(1-k))*min(1,u/k,(1-u)/k);
 const alignSpeed=6*clamp(t/q.approach,0,1)*(1-clamp(t/q.approach,0,1))/q.approach;
 const vx=-q.x*alignSpeed+sin(turn)*followSpeed,vz=(q.staging-q.z)*alignSpeed-followSpeed;
 rideYaw=yaw=playerAngle=q.heading*(1-a)+turn;
 player.set(6000+x,y,6000+z);vel.set(vx,0,vz);grounded=a===1;
 const speed=vx*sin(rideYaw)-vz*cos(rideYaw);
 if(i===3)rumble13.step+=speed*dt*1.33;
 if(i===6)ride.obj.userData.turret55.rotation.y=0;
 poseRide50(i,speed);
 if(t>=q.end+1.74&&!waiting18&&!job18&&!frozen18()&&!hide18.grab){
   const r=ride;
   stats.lastBridge50=i;dirty=true;
   h.roll50=null;leaveRide(true);clearInput();vel.set(0,0,0);
   r.obj.visible=false;r.obj.position.copy(r.home);r.obj.rotation.set(0,r.a,0);
   $('hud').style.visibility='';
   travel50('keep','yard',next=>{
     if(!next?.keep50)return;
     if(i===4)next.jump(-4.14,.17,24.23,.84);else next.jump(-4.74,.17,23.38,1.105);pitch=i===4?.094:-.095;lookTime=6;cameraStep(0,true);
     sfx('click8');toast(r.name+' parked','The drawbridge is closed. Welcome home!',5,3.3)
   })
 }
 return true
}
function parkView55(q){
 const t=q.age,tall=camera.aspect<.83,higher=q.i===3||q.i===4;
 const pan=easeBridge50(0,max(1.21,q.approach),t);
 const close=easeBridge50(q.end-.26,q.end+1.41,t),crossing=easeBridge50(q.begin,q.end,t);
 const look=V(player.x+(6000-player.x)*.77,player.y+(higher?4.83:3.27),player.z-4.32);
 look.y+=1.22*(1-crossing);
 look.z=max(5998,look.z);
 look.lerp(V(6000,8.415,6001.32),close);
 look.lerp(q.focus,1-pan);
 const angle=q.az+delta(.257-.22*crossing-q.az)*pan;
 const radius=mix(q.radius,(tall?22.84:17.43)+2.33*crossing+close*5.41,pan);
 const rise=mix(q.rise,3.98+1.49*sin(crossing*pi)+1.57*close,pan);
 camera.position.set(look.x+radius*sin(angle),look.y+rise,look.z+radius*cos(angle));
 camLen=radius;camera.lookAt(look);camera.updateMatrixWorld();return true
}

// Everything here is measured from the center of the courtyard floor.
// The same arcade appears on the garden side and in the loaded castle.
// Between the corner towers the suites themselves form part of the curtain.
function gardenParts54(h,g,box){
 const B=cube,C=cyl,J=rod12,G=group,S=[-1,1],
  cream=0xffe2a9,biscuit=0xe5ad73,clay=0xad5a38,oak=0x804029,shadow=0x4f2837,
  deep=0x163650,sea=0x147777,coral=0xce303c,ruby=0x921c37,gold=0xf2af3d,
  copper=0xbc6930,um=0xffde79,mint=0x56b999,bulb=flat(0xffecab),
  dark=0x2a435b,accent=stage50()>=5?ruby:sea;
 const coin=(p,x,y,z,r,d,c,n=20)=>{const t=C(p,x,y,z,r,d,c,n);t.rotation.x=pi/2;return t};
 const rot=(p,x,y,z,a)=>{let t=G(p,x,y,z);t.rotation.y=a;return t};
 function badge(p,x,y,z,r,a){
   coin(p,x,y,z,r,.264,gold);coin(p,x,y,z+.164,r*.843,.126,deep);
   coin(p,x,y,z+.261,r*.715,.103,a);starStamp(p,x,y,z+.363,r*.61,um)
 }
 // The wall sees through a true opening, with a molded lip on both sides.
 // Each arch shares its soffit geometry, including the reveal at the crown.
 const r=1.423,spring=4.267,lip=.319,ledge=1.687,cap=6.353;
 function profile(width,ring,r=1.423,lip=.319){
   const sh=new T.Shape();
   sh.moveTo(-r,ledge);sh.lineTo(-r,spring);
   for(let j=1;j<=12;j++)sh.lineTo(-cos(pi*j/12)*r,spring+r*sin(pi*j/12));
   sh.lineTo(r,ledge);sh.lineTo(r+lip,ledge);sh.lineTo(r+lip,ring?spring:cap);
   if(ring)for(let j=1;j<=12;j++)sh.lineTo(cos(pi*j/12)*(r+lip),spring+(r+lip)*sin(pi*j/12));
   else sh.lineTo(-r-lip,cap);
   sh.lineTo(-r-lip,ledge);sh.closePath();
   return new T.ExtrudeGeometry(sh,{depth:width,bevelEnabled:false})
 }
 const aperture=profile(.941,false),outline=profile(1.224,true,1.391,.377);
 function lightwell(p,x,gate=false){
   const q=G(p,x,0,0);
   mesh(q,aperture,biscuit,0,0,-.4705);mesh(q,outline,cream,0,-.008,-.612);
   B(q,0,ledge-.047,0,3.839,.208,1.501,clay);
   B(q,0,ledge+.054,0,3.912,.119,1.526,cream);
   B(q,0,5.884,0,.461,.524,1.437,gold);
   for(let at of [-.509,.509])B(q,at,3.288,0,.099,3.207,.186,dark);
   B(q,0,4.291,0,2.852,.192,.231,oak);
   for(let j of S)B(q,.441*j,4.847,0,.108,1.423,.226,gold).rotation.z=j*.675;
   if(gate)for(let s of S)B(q,s*1.927,3.517,0,.201,3.632,1.207,deep)
 }
 function finial(p,y,z){
   B(p,0,y,z,1.754,1.265,1.423,cream);
   B(p,0,y+.682,z,1.873,.221,1.492,biscuit)
 }
 function curtain(x,z,dir,L,N,face=false){
   const p=rot(g,x,0,z,dir),w=L/N;
   B(p,0,.771,0,L,1.838,1.053,biscuit);
   for(let [y,b,d,c] of [[.423,.894,1.124,clay],[.937,.189,1.159,gold],[1.317,.332,1.083,cream],
                           [6.48,.54,1.196,cream],[6.727,.231,1.319,clay],[6.979,.342,1.516,deep],[7.187,.123,1.622,gold]]){
     B(p,0,y,0,L-.076,b,d,c)
   }
   let left=-L*.5;
   function fill(a,b){
      let W=b-a;
      if(W>.001)B(p,(a+b)*.5,(cap+ledge)*.5,0,W,cap-ledge,.987,biscuit)
   }
   for(let j=0;j<N;j++){
     const t=(j+.5)*w-L*.5;
     if(!(face&&j===Math.floor(N/2))){
       fill(left,t-r-lip);lightwell(p,t,face);left=t+r+lip
     }
     if(j>0){
       let v=G(p,t-w*.5,0,0);
       B(v,0,3.634,0,.527,5.322,1.234,cream);
       B(v,0,3.547,0,.231,4.862,1.311,clay);
       B(v,0,5.919,0,.724,.403,1.417,cream);
       B(v,0,1.568,0,.739,.357,1.427,cream);
       B(v,0,3.787,0,.711,.713,1.411,gold).rotation.z=pi/4
     }
   }
   fill(left,L*.5);
   const m=Math.max(1,Math.round(L/3.738));
   for(let i=0;i<m;i++){
     const v=G(p,(i+.5)*L/m-L*.5,0,0);finial(v,7.882,0)
   }
   if(face){
     for(let j of S){
       const v=rot(p,0,4.281,.527*j,j<0?pi:0);
       B(v,0,-.379,.029,3.853,4.018,.169,deep);
       B(v,0,-.425,.121,3.497,3.722,.096,accent);
       for(let k of S)B(v,k*1.531,-.425,.186,.088,3.608,.081,gold);
       B(v,0,-1.782,.147,2.287,2.287,.143,accent).rotation.z=pi/4;
       badge(v,0,0,.237,1.364,accent);
       B(v,0,2.019,.136,4.319,.338,.762,oak);
       B(v,0,2.184,.195,4.469,.175,.828,gold);
       for(let k of S)coin(v,1.919*k,1.717,.419,.216,.329,um,8)
     }
   }
 }
 // No lawn entrance. A royal standard marks the south end of the fountain axis.
 curtain(0,-29.67,pi,77.43,10);
 curtain(0,29.67,0,19.225,3,true);
 for(let i of S){
   curtain(24.051*i,29.67,0,28.847,4);
   const side=i*pi/2;
   curtain(38.619*i,-21.238*i,side,16.491,2);
   if(i<0)curtain(38.619*i,24.691*i,side,9.423,1);
   else {B(g,38.626,4.04,20.521,1.036,8.171,1.071,cream);B(g,38.627,4.066,28.376,1.033,8.238,2.81,biscuit)}
 }
 // The real parapet stops ground traffic. Aircraft can fly over it freely.
 const trap=!!h.yard50,air=trap?8.84:89;
 for(let k of S)box(0,air/2-.17,k*29.641,77.385,air,1.041);
 box(-38.564,air/2-.25,0,1.273,air,59.573);
 box(38.526,air/2-.18,-4.231,1.115,air,50.38);
 box(38.59,air/2-.17,28.21,1.108,air,2.876);
 // The passage has two actual windows on each side and a raised
 // threshold. The service crest and the runner mark the way back to tea.
 const gate=rot(g,38.776,0,24,-pi/2);
 box(38.722,air/2+3.817,24,.964,air-7.795,6.777);
 for(const i of S){
   B(gate,i*3.326,4.219,0,.592,8.423,.811,oak);
   for(const y of [.541,2.961,7.713])B(gate,i*3.321,y,0,.611,.291,.946,gold);
   C(gate,i*3.317,5.126,.777,.317,.877,bulb,9);
   for(let k of S)C(gate,i*3.317,5.126+k*.46,.771,.374,.174,gold,9)
 }
 B(gate,0,8.23,0,7.294,.96,.913,shadow);
 B(gate,0,8.731,0,7.714,.288,1.116,gold);
 const med=G(gate,0,8.513,.754);
 coin(med,0,0,0,1.087,.317,gold);coin(med,0,0,.21,.926,.249,ruby);
 const tools=G(med,0,0,.414);tools.rotation.z=.139;
 for(let s of S)B(tools,s*.347,-.153,0,.131,1.144,.154,cream);
 for(let i=-1;i<=1;i++)B(tools,.347+i*.134,.518,.037,.075,.428,.162,cream);
 B(tools,.347,.281,.02,.339,.155,.192,cream);
 coin(tools,-.347,.445,.014,.256,.143,cream).scale.y=1.273;
 const passage=G(g,44.946,0,24);
 B(passage,0,-.354,0,11.881,.423,6.792,clay);
 for(let i=0;i<12;i++){
   const x=i-5.456,y=.001-i*.009;
   B(passage,x,y-.105,0,.989,.219,6.481,i%2?biscuit:cream);
   for(let j of S){
     B(passage,x,y+.011,j*2.391,.943,.016,.481,deep);
     B(passage,x,y+.028,j*2.391,.291,.026,.272,gold).rotation.y=pi/4
   }
 }
 box(44.979,-.28,24,11.908,.481,6.511);
 B(passage,0,8.251,0,11.924,.71,7.211,deep);
 B(passage,0,8.717,0,11.873,.276,7.294,sea);
 for(let j=0;j<6;j++)B(passage,-5.321+2.036*j,8.845,0,.166,.161,7.183,gold);
 box(44.959,8.369,24,11.739,1.216,7.227);
 if(trap)box(45.019,4.217,24,12.142,8.877,7.319);
 for(let k of S){
   const v=G(passage,0,0,3.342*k);
   B(v,0,.839,0,11.634,1.902,.585,biscuit);
   B(v,0,7.254,0,11.617,1.324,.571,cream);
   B(v,0,6.614,0,11.696,.271,.783,deep);
   B(v,0,1.801,0,11.714,.223,.779,gold);
   for(let j=-1;j<=1;j++){
     let x=4.756*j;
     B(v,x,4.152,0,.997,5.018,.626,cream);
     B(v,x,4.083,0,.753,4.68,.82,clay);
     B(v,x,4.176,0,.153,4.73,.897,gold);
     for(let y of [2.227,6.115])B(v,x,y,0,1.308,.416,.966,cream)
   }
   for(let j of S){
     B(v,j*5.439,4.121,0,.807,5.021,.587,biscuit);
     B(v,j*2.372,4.139,0,.168,4.918,.253,oak);
     B(v,j*2.342,5.347,0,3.883,.166,.313,oak);
     B(v,j*2.352,8.097,0,6.029,.217,.962,gold);
     for(let i of S)B(v,j*2.372+i*.578,5.955,0,.111,1.637,.286,gold).rotation.z=-i*.773
   }
   box(44.882,4.201,24+k*3.35,12.181,8.722,.744)
 }
 for(let t of [-3.58,2.731]){
   const v=G(passage,t,0,0);
   B(v,0,7.741,0,.493,.581,6.232,oak);
   B(v,0,7.491,0,.567,.122,6.192,gold);
   C(v,0,6.962,0,.074,1.293,shadow,8);
   C(v,0,6.143,0,.528,.952,bulb,9);
   for(let j of S)C(v,0,6.179+j*.456,0,.592,.137,gold,9)
 }
 // Corner watchtowers echo the castle trim. The central pair carry the flags.
 for(let t of S)for(let k of S){
   const x=t>0&&k>0?35.584:37.947*t,z=t>0&&k>0?29.884:29.366*k,v=G(g,x,0,z);
   box(x,4.07,z,3.433,8.391,3.424);
   for(let [y,r,d,c] of [[3.873,2.004,7.994,biscuit],[.491,2.291,1.11,clay],[1.138,2.211,.217,gold],[6.729,2.128,.279,cream],[7.313,2.397,.632,deep],[7.722,2.489,.19,gold],[8.096,2.453,.59,cream]])C(v,0,y,0,r,d,c,16);
   for(let j=0;j<8;j++){
     let u=rot(v,0,0,0,j*pi/4);
     B(u,0,8.911,2.031,.992,1.252,.603,cream);
     B(u,0,9.542,2.044,1.105,.154,.716,biscuit);
     if(j%2===0){
       B(u,0,4.118,1.921,1.234,3.296,.221,cream);
       B(u,0,4.135,2.047,.738,2.487,.119,deep);
       B(u,0,4.041,2.119,.337,1.891,.058,bulb);
       B(u,0,4.34,2.157,.644,.126,.093,oak)
     }
   }
   C(v,0,9.039,0,1.183,1.396,sea,16,2.121);
   C(v,0,10.743,0,.103,2.617,deep,16,1.452);
   C(v,0,12.147,0,.147,.774,gold,9);
   ball(v,0,12.582,0,.331,um)
 }
 for(let s of S){
  let x=s*9.63,z=29.351,p=G(g,x,0,z);
  box(x,4.263,z,3.389,8.516,3.416);
  const accent=s===1?ruby:sea;
  for(let [y,r,H,c] of [[.632,2.083,1.225,clay],[1.31,2.189,.236,cream],[1.609,1.971,.383,gold],[4.441,1.859,5.494,biscuit],[6.921,1.934,.614,clay],[7.247,2.015,.184,cream],[7.541,2.178,.479,deep],[7.863,2.321,.226,gold]]){
   C(p,0,y,0,r,H,c,12)
  }
  for(let j=0;j<6;j++){
    const u=G(p);u.rotation.y=pi*j/3;
    B(u,0,8.542,1.827,1.038,1.264,.708,cream);
    B(u,0,9.183,1.827,1.211,.217,.882,gold)
  }
  C(p,0,8.885,0,.908,2.146,deep,12,1.719);
  C(p,0,10.887,0,.134,2.097,accent,12,.986);
  box(x,10.054,z,1.76,3.142,1.76);
  C(p,0,12.472,0,.106,3.037,gold,8);
  ball(p,0,14.082,0,.253,um);
  for(let j=0;j<6;j++){
   const w=G(p,s*(.336+.531*j),13.059+.09*sin(j*1.5),.139*sin(j*.817));
   B(w,0,0,0,.566,1.475-(j>3?.411*(j-3):0),.099,j===0?gold:accent)
  }
  const f=G(p,0,0,1.846);
  B(f,0,4.52,0,2.034,4.242,.197,accent);
  B(f,0,6.554,.072,2.331,.207,.33,gold);
  for(let k of S)B(f,k*.843,4.524,.131,.067,4.032,.112,gold);
  B(f,0,2.426,.013,1.409,1.407,.131,accent).rotation.z=pi/4;
  badge(f,0,4.497,.148,.774,accent);
  const lamp=G(p,-s*1.613,5.54,-.037);
  J(lamp,[0,.921,0],[-.887*s,.921,0],.082,shadow);
  C(lamp,-.784*s,.129,0,.423,1.18,bulb,8);
  for(let d of S)C(lamp,-.784*s,.131+d*.639,0,.489,.138,gold,8)
 }
 // Overlapping brush-painted tiles on two inclined, walkable roofs.
 const paint=seed8(9174);
 const shingles=new T.MeshLambertMaterial({map:tex(1024,384,(c,w,h)=>{
  c.fillStyle='#10304f';c.fillRect(0,0,w,h);
  for(let j=6;j>=-1;j--)for(let i=-1;i<=17;i++){
   const u=64*i+(j%2)*32,v=51*j,H=58+paint()*4;
   c.fillStyle='#112b45';c.beginPath();c.roundRect(u,v,64,H+5,[1,1,16,16]);c.fill();
   c.fillStyle=['#214b7c','#23568b','#265e94','#286590','#336e95'][Math.floor(paint()*5)];
   c.beginPath();c.roundRect(u+2,v,59,H,[0,0,14,14]);c.fill();
   c.strokeStyle='#81c2d566';c.lineWidth=2.3;c.beginPath();c.moveTo(u+5,v+31);c.quadraticCurveTo(u+3,v+H,u+19,v+H-4);c.lineTo(u+48,v+H-4);c.stroke()
  }
 })});
 shingles.map.anisotropy=4;
 return function roof(x,z,side){
   const accent=side===1?ruby:sea;
   const wing=G(g,x,8.832,z),rise=6.091,run=9.694,L=hypot(run,rise),slope=atan2(rise,run);
   for(let s of S){
     const pt=G(wing);pt.rotation.y=s*pi*.5;
     const r=G(pt,0,rise/2,run/2);r.rotation.x=slope;
     B(r,0,-.252,0,35.614,.47,L,deep);
     mesh(r,new T.PlaneGeometry(35.64,L+.019),shingles,0,.024,0).rotation.x=-pi/2;
     B(r,0,-.173,L*.5,35.74,.334,.249,gold);
     B(r,0,-.541,L*.5-.247,35.47,.498,.612,accent);
     for(let j=0;j<20;j++){
       const u=(j-9.5)*1.736;
       B(r,u,-.664,L*.5-.578,.253,.711,1.03,biscuit)
     }
     // Narrow horizontal slices keep landings within a quarter-step of the tiles.
     for(let i=0;i<20;i++){
       let v=rise*(1-(i+.5)/20);
       box(x+s*run*(i+.5)/20,8.77+v/2,z,run/20+.002,v+.21,35.643)
     }
   }
   B(wing,0,6.151,0,.537,.443,36.167,gold);
   for(let s of S){
     const end=G(wing,0,0,17.346*s);if(s<0)end.rotation.y=pi;
     const shape=new T.Shape();
     shape.moveTo(-run,0);shape.lineTo(run,0);shape.lineTo(0,rise);shape.closePath();
     mesh(end,new T.ExtrudeGeometry(shape,{depth:.472,bevelEnabled:false}),accent,0,0,-.615);
     B(end,0,.052,0,19.274,.427,.631,cream);
     for(let k of S){
       B(end,run*k*.5,rise*.5,.306,L+.186,.583,.586,shadow).rotation.z=-k*slope;
       B(end,run*k*.5,rise*.5,.576,L+.11,.273,.316,gold).rotation.z=-k*slope;
       B(end,run*k*.5,rise*.5,.801,L+.047,.093,.219,um).rotation.z=-k*slope;
       B(end,3.966*k,1.471,.218,2.232,.253,.287,cream).rotation.z=k*.725
     }
     badge(end,0,2.516,.209,1.891,accent);
     C(end,0,6.919,0,.176,1.721,copper,8);
     ball(end,0,7.871,0,.447,gold)
   }
   // Both gables get a pair of trailing roses and a carved wall trim.
   for(let j of S){
    const p=G(wing,0,-8.832,j*16.753);if(j<0)p.rotation.y=pi;
    for(let s of S){
      B(p,7.811*s,4.189,.031,.576,8.396,.464,shadow);
      B(p,7.811*s,4.121,.281,.219,8.086,.142,cream);
      B(p,7.811*s,7.607,.127,1.405,.572,.641,oak);
      C(p,7.324*s,3.278,.458,.166,6.787,sea,7);
      for(let i=0;i<11;i++){
       const a=(7.227+.267*sin(3*i))*s,b=.739+i*.584;
       const leaf=mesh(p,unit27(8,5),i%2?mint:sea,a,b,.621);
       leaf.scale.set(.629,.424,.242);
       if(i%3===1)ball(p,a,b,.837,.225,i%2?coral:um)
      }
    }
   }
 }
}

// The lamplighters live on the rear battlement. This is part of the yard,
// anchored to the north wall and the round tower behind the big gable.
function* roof54(h,n){
 if(n<4)return;
 h.room(-96,'The crown walk');
 const g=h.g,live=h.live,G=group,B=cube,C=cyl,R=rod12,S=[-1,1],F=34.6,H=39.8,west=n>=5;
 const seed=seed8(5407),ivory=0xffe4ad,cream=0xfff1d2,sand=0xeeb16c,clay=0xb55738,oak=0x90402d,dark=0x4a2332,
     blue=0x275392,teal=0x16818a,sea=0x13626d,ink=0x173352,navy=0x122646,scarlet=0xd62f3b,wine=0x90223b,coral=0xff6248,
     gold=0xffbd3c,honey=0xffdf89,brass=0xcb7b29,light=flat(0xffeda9),mint=0x4cd2ae;
 const at=(p,x,y,z,a=0)=>{const u=G(p,x,y,z);u.rotation.y=a;return u};
 const box=(x,y,z,w,d,e)=>h.box(x,y,z,w,d,e);
 const bulb=(p,x,y,z,a,b,d,c)=>mesh(p,unit27(9,6),c,x,y,z).scale.set(a,b,d);
 const coin=(p,x,y,z,r,d,c,k=14)=>C(p,x,y,z,r,d,c,k).rotation.x=pi/2;
 function lamp(p,x,y,z,big=1){
   const q=G(p,x,y,z);q.scale.setScalar(big);
   C(q,0,.17,0,.296,.295,ink,8);
   C(q,0,.736,0,.383,.938,light,8,.268);
   for(let s of S)B(q,s*.231,.711,.128,.059,.94,.191,brass);
   C(q,0,1.178,0,.403,.114,gold,8);C(q,0,1.404,0,.06,.389,teal,8,.512);
   C(q,0,1.641,0,.082,.24,gold,8)
 }
 function arch(p,x,y,z,l,r,thick,c){
  const pts=[];
  for(let j=0;j<=20;j++){let a=j*pi/20;pts.push([l*cos(a),r*sin(a)])}
  pts.push([-l,0],[l,0]);
  const s=new T.Shape();pts.forEach(([u,v],i)=>i===0?s.moveTo(u,v):s.lineTo(u,v));
  s.closePath();mesh(p,new T.ExtrudeGeometry(s,{depth:thick,bevelEnabled:false}),c,x,y,z)
 }
 const boards=(upper)=>new T.MeshLambertMaterial({map:tex(896,512,(p,w,d)=>{
   p.fillStyle='#532537';p.fillRect(0,0,w,d);
   for(let i=0;i<16;i++)for(let j=-1;j<7;j++){
    let x=128*j+32*(i%4),y=i*32;
    p.fillStyle=(upper?['#b54a38','#c2583f','#b95144','#c6573a']:['#d9874b','#d5915b','#db9152','#c77a43'])[Math.floor(4*seed())];
    p.fillRect(x+1,y+.72,126.5,30.52);
    p.fillStyle='#ffe5a580';p.fillRect(x+1,y+1,126,1.55);
    for(let k=0;k<10;k++){
      let X=x+2+seed()*73,Y=y+5+seed()*23;
      p.beginPath();p.strokeStyle=k%2?'#6f332642':'#fff3b136';
      p.moveTo(X,Y);p.quadraticCurveTo(X+19,Y+3-6*seed(),X+35+seed()*14,Y);p.stroke()
    }
    for(let s of [5,122])for(let t of [5,27]){p.fillStyle='#632e39';p.beginPath();p.arc(x+s,y+t,1.41,0,2*pi);p.fill()}
   }
 })});
 const lowerWood=boards(false),upperWood=boards(true);
 function deck(x,y,z,w,d,e=1.47){
  B(g,x,y-e*.5-.045,z,w,e,d,y>F?wine:oak);
  B(g,x,y-.375,z,w+.114,.338,d+.152,brass);
  B(g,x,y-.674,z,w+.177,.286,d+.208,ink);
  B(g,x,y-.985,z,w+.058,.176,d+.128,ivory);
  mesh(g,new T.PlaneGeometry(w,d),y===F?lowerWood:upperWood,x,y+.023,z).rotation.x=-pi/2;
  box(x,y-e/2,z,w,e,d)
 }
 // Buttresses carry the main deck on the existing wall. Two square piers
 // take the outer corners. Leave a passage under them for the blue marble.
 function pier(x,z,y,width=2.61){
  let p=G(g,x,0,z);
  B(p,0,y*.5,0,width,y,width,sand);
  for(let i of S)for(let j of S)B(p,i*(width/2-.166),y*.5,j*(width/2-.168),.425,y-.055,.423,ivory);
  box(x,y*.5,z,width+.32,y,width+.32);
  for(let [k,d,b,c] of [[.38,.75,.99,oak],[.895,.284,1.213,gold],[1.312,.576,.674,clay],
    [y*.354,.391,.419,clay],[y*.36+.233,.2,.583,ivory],[y*.682,.172,.541,brass],[y-.451,.878,1.66,ink],
    [y-1.19,.543,1.194,gold],[y-1.704,.624,.769,clay]])B(p,0,k,0,width+b,d,width+b,c);
  h.shade(x,.04,z,7.63,6.3,.63)
 }
 deck(0,F,-60.5,44,23,2.122);
 B(g,0,29.728,-57.145,43.2,5.939,17.79,sand);box(0,29.728,-57.145,43.2,5.939,17.79);
 B(g,0,31.921,-57.28,43.52,.443,18.124,clay);
 for(let i=-3;i<=3;i++){
  const x=i*6.89;
  B(g,x,29.67,-66,1.352,5.866,1.303,ivory);
  B(g,x,29.964,-68.66,1.14,.822,7.45,oak).rotation.x=.735;
  B(g,x,32.353,-69.48,1.538,.569,4.967,brass)
 }
 deck(0,H,-77,26.61,10,1.595);
 for(let s of S){
  const x=s*11.04;
  pier(x,-79.514,H-1.371);
  R(g,[x,23.89,-79.514],[x,37.51,-72.751],.58,oak);
  R(g,[x,28.62,-79.514],[x,37.75,-72.952],.258,gold);
  B(g,x,37.921,-76.688,2.478,.771,8.652,oak);
  B(g,x,26.546,-79.51,3.524,.299,3.773,teal);
  B(g,x,36.69,-72.42,2.952,3.934,1.877,sand)
 }
 B(g,0,37.301,-80.138,22.438,2.281,1.414,teal);
 B(g,0,36.21,-80.75,22.585,.227,.436,gold);
 for(let s of S){
   R(g,[11.06*s,26.11,-79.514],[1.86*s,36.717,-79.514],.541,clay);
   R(g,[11.06*s,24.511,-79.514],[.7*s,36.518,-79.514],.153,gold)
 }
 B(g,0,36.944,-81.012,2.922,2.919,.34,wine).rotation.z=pi/4;
 starStamp(at(g,0,36.908,-81.26,pi),0,0,0,1.358,honey);
 yield;
 // The west bridge runs behind the tall corner turret. It is narrow enough
 // to keep the spire visible from below, and broad enough for two toys.
 if(west){
   deck(-28.1525,H,-76,29.679,7.98);
   for(let x of [-43,-13.305])B(g,x,H+.032,-76,.162,.073,7.934,brass);
   deck(-50,H,-71,14,22);
   for(let [x,z] of [[-29.7,-76],[-45.44,-79.75],[-54.69,-79.75],[-54.69,-62.61],[-45.44,-62.61]]){
     pier(x,z,H-1.212,2.348)
   }
   for(let x of [-29.7,-45.44]){
    for(let s of S)R(g,[x,25.6,-76],[x+8.44*s,37.55,-76],.587,oak);
    for(let z of [-78.9,-73.096]){
     B(g,x+7.76,37.764,z,16.671,1.348,.938,teal);
     B(g,x+7.75,37.106,z,16.649,.175,1.07,gold)
    }
   }
   for(let x of [-54.69,-45.44]){
    B(g,x,37.891,-71.32,1.92,1.242,18.37,teal);
    for(let s of S)R(g,[x,26.18,-71+8.578*s],[x,37.86,-71],.496,oak)
   }
   B(g,-50,37.926,-62.55,9.462,1.424,1.292,clay)
 }
 yield;
 // Open timber rail with a wide cap. Its supports double as signal lanterns.
 function rail(x,y,z,w,a=0){
  let p=at(g,x,y,z,a),along=abs(sin(a))>.5;
  B(p,0,.207,0,w,.381,.401,ink);
  B(p,0,.431,0,w-.041,.114,.412,gold);
  B(p,0,1.423,0,w+.032,.186,.388,sea);
  B(p,0,1.566,0,w+.129,.119,.479,honey);
  let q=Math.max(1,Math.round(w/1.06));
  for(let i=1;i<q;i++)B(p,w*(i/q-.5),.925,0,.11,.946,.156,i%3?brass:gold);
  q=Math.max(1,Math.floor(w/6.18));
  for(let i=0;i<=q;i++){
    const X=w*(i/q-.5);
    B(p,X,.873,0,.489,1.727,.497,clay);
    B(p,X,1.756,0,.579,.137,.588,ivory);
    if(i%2&&i<q)lamp(p,X,1.81,0,.719)
  }
  box(x,y+.835,z,along?.451:w,1.676,along?w:.451)
 }
 for(let s of S){
   rail(21.706*s,F,-60.49,22.14,pi/2);
   rail(17.54*s,F,-71.698,7.798);
   rail(8.5*s,H,-72.286,9.066);
   B(g,8.495*s,37.192,-72.26,9.132,5.176,.496,sea);
   for(let y of [35.42,38.605])B(g,8.497*s,y,-71.963,9.084,.16,.23,gold);
   for(let k=0;k<3;k++)starStamp(g,(5.843+2.664*k)*s,37.11,-71.98,.701,honey);
   box(s*8.496,37.2,-72.39,9.128,5.2,.812);
   if(!west||s>0)rail(13.006*s,H,-77.05,8.89,pi/2)
 }
 rail(0,H,-81.713,25.437);
 if(west){
  for(let k of S)rail(-28.149,H,-76+k*3.696,29.489);
  rail(-56.704,H,-71,21.04,pi/2);
  rail(-43.296,H,-66.286,11.39,pi/2);
  rail(-43.296,H,-80.848,1.611,pi/2);
  for(let k of S)rail(-50,H,-71+k*10.693,12.844)
 }
 // Continuous walking contacts share the same rise as each visible tread.
 const stairs=h.stair(0,F,-62.5,0,-1,8,9.5,H-F,17,5.24,.038);
 for(let i=0;i<17;i++){
  const v=-62.5-(i+.5)*9.5/17,y=F+(i+.62)*(H-F)/17;
  B(g,0,y-.175,v,8.012,.291,.556,sand);
  B(g,0,y-.026,v,5.163,.064,.541,scarlet);
  if(i)B(g,0,y-.227,v+.259,7.957,.311,.103,oak);
  for(let s of S)B(g,s*2.34,y+.012,v,.082,.048,.531,honey);
  const tread=box(0,y-.29,v,8,.505,9.5/17);if(tread)tread.flight10=stairs
 }
 const delta=atan2(H-F,9.5);
 B(g,0,(F+H)/2-.561,-67.25,7.828,.581,hypot(9.5,H-F),clay).rotation.x=delta;
 for(let s of S){
  const x=3.833*s;
  for(let [off,t,c] of [[-.22,.712,ink],[1.43,.213,sea],[1.581,.124,gold]])B(g,x,(F+H)/2+off,-67.25,c===sea?.398:.362,t,hypot(9.5,H-F)+t*.061,c).rotation.x=delta;
  for(let i=0;i<=17;i++){
   let z=-62.5-i*9.5/17,y=F+i*(H-F)/17;
   C(g,x,y+.758,z,.105,1.508,brass,8);
   if(i<17)box(x,(F+y)/2+.78,z,.437,y-F+1.52,.576)
  }
  for(let [y,z] of [[F,-62.5],[H,-72]]){
   B(g,x,y+.912,z,.533,1.829,.509,teal);lamp(g,x,y+1.79,z,.914)
  }
  for(let i=0;i<8;i++)B(g,x, F+.314+(i*.292),-63.9-i*1.039,.412,.535+.578*i,.99,i%2?clay:dark)
 }
 yield;
 // The base of the round lantern and its matching pair of stair heads.
 // The gabled west door returns to the stair. The east end houses a kite rack.
 for(let i=0;i<9;i++){
  let z=-49.02-i*1.071,r=9.563;
  box(0,F+6.65,z,2*Math.sqrt(r*r-(z+48)**2),13.31,1.073)
 }
 for(let s of S){
   let x=s*15,p=at(g,x,F,-49.71,pi);
   B(p,0,2.925,-2.86,10.52,5.838,5.922,ivory);
   box(x,F+2.92,-46.85,10.526,5.91,5.936);
   box(x,F+3.097,-49.89,10.517,6.242,.482);
   for(let i of S){
    B(p,i*4.991,2.921,.122,.56,5.833,.51,oak);
    B(p,i*3.961,3.812,.208,.289,3.91,.287,clay);
    B(p,i*2.683,6.94,-2.811,6.551,.528,7.39,teal).rotation.z=-i*.441;
    for(let j=0;j<4;j++){
      B(p,i*(.68+j*1.416),8.124-j*.661,-2.817,1.573,.268,7.42+j*.073,(j+s)%2?blue:sea).rotation.z=-i*.427
    }
    B(p,i*2.789,6.994,.91,6.438,.334,.335,gold).rotation.z=-i*.44;
    lamp(p,i*3.716,2.455,.779,1.17);
    B(p,i*3.713,2.429,.473,.814,.186,1.292,clay)
   }
   for(let i=0;i<7;i++)B(p,0,5.784+i*.346,-2.917,10.772-i*1.543,.375,5.445-i*.072,i%2?sand:ivory);
   B(p,0,5.681,.271,11.13,.262,.698,oak);
   B(p,0,5.851,.49,11.186,.156,.511,gold);
   coin(p,0,6.732,.474,.849,.213,ink);
   starStamp(p,0,6.732,.635,.653,honey);
   if(s<0){
    B(p,0,1.846,.279,5.69,3.716,.514,dark);
    arch(p,0,3.702,.016,2.842,1.527,.517,dark);
    B(p,0,1.829,.498,5.217,3.712,.317,teal);
    arch(p,0,3.664,.437,2.603,1.332,.236,teal);
    for(let j=-4;j<=4;j++){
      let h1=3.59+1.31*Math.sqrt(1-j*j/22);
      B(p,j*.56,h1*.5,.697,.534,h1,.235,j%2?sea:teal)
    }
    for(let i of S){
      B(p,2.731*i,1.859,.642,.262,3.745,.512,brass);
      B(p,2.72*i,.462,.696,.449,.773,.544,ivory);
      for(let y of [.773,2.73]){
       B(p,2.137*i,y,.901,1.109,.242,.137,ink);
       coin(p,1.772*i,y,.984,.092,.06,gold,8)
      }
    }
    for(let i=0;i<12;i++){
      let a=pi*i/12,b=(i+1)*pi/12;R(p,[2.718*cos(a),3.723+1.477*sin(a),.753],[2.718*cos(b),3.723+1.477*sin(b),.753],.14,gold)
    }
    coin(p,0,3.31,.866,.936,.167,brass);coin(p,0,3.31,.986,.786,.113,ink);starStamp(p,0,3.31,1.063,.579,honey);
    coin(p,1.47,1.93,.846,.276,.305,brass);
    ring(p,1.48,1.682,1.099,.275,.079,gold);
    box(x,F+2.541,-50.595,5.53,5.157,.421);
   }else{
    B(p,0,2.836,.321,6.686,4.492,.341,ink);
    for(let y of [.647,5.025])B(p,0,y,.571,7.052,.196,.434,oak);
    for(let i of S)B(p,i*3.379,2.854,.592,.165,4.572,.311,brass);
    for(let i of [-1,0,1]){
     let a=G(p,i*2.025,3.187,.566);a.rotation.z=i*.232;
     B(a,0,0,.125,1.427,1.427,.103,[scarlet,gold,mint][i+1]).rotation.z=.785;
     B(a,0,0,.192,.061,2.075,.058,ivory);B(a,0,0,.197,2.09,.066,.052,ivory);
     for(let j=0;j<4;j++)B(a,.171*sin(j*1.7),-1.043-j*.236,.181,.351,.188,.06,j%2?coral:gold).rotation.z=.27*cos(j)
    }
    B(p,0,.468,.663,7.15,.78,1.278,oak);
    B(p,0,.931,.688,7.454,.183,1.459,gold);
    box(x,F+.655,-50.46,7.4,1.318,1.361)
   }
   for(let i of S){
    let X=i===1?21.149:9.963;
    B(g,s*X,F+1.199,-49.265,1.749,2.332,.495,sea);box(s*X,F+1.224,-49.253,1.812,2.444,.512)
   }
 }
 // The crisp octagonal wind rose is inlaid in both landings.
 function compass(x,y,z,r){
  const v=G(g,x,y+.054,z);v.rotation.x=-pi/2;
  coin(v,0,0,0,r,.045,gold,32);coin(v,0,0,.034,r*.94,.046,ink,32);coin(v,0,0,.058,r*.741,.028,teal,24);
  for(let i=0;i<16;i++){
   let u=at(v,0,0,.102);u.rotation.z=i*pi/8;
   B(u,0,r*.835,0,i%2?.043:.124,i%2?.161:.312,.013,i%2?honey:gold);
   if(i%2)continue;
   const m=G(u,0,r*(i%4?.221:.317),.018-i*.0011);m.scale.set(.226,i%4?.767:1.25,1);
   B(m,0,0,0,r*.397,r*.397,.014,i%4?sand:i===0?scarlet:ivory).rotation.z=.785
  }
  coin(v,0,0,.149,r*.146,.043,dark,16);coin(v,0,0,.187,r*.111,.038,gold,16)
 }
 compass(-15,F,-55.972,3.648);compass(-4.39,H,-76.92,3.93);
 function bench(x,y,z,a){
   let p=at(g,x,y,z,a);
   for(let s of S){
    B(p,2.451*s,.554,0,.334,1.104,1.769,oak);
    B(p,2.455*s,1.363,-.732,.254,1.992,.274,brass)
   }
   B(p,0,.843,0,5.826,.291,1.855,oak);
   for(let i=0;i<2;i++)B(p,0,1.449+i*.602,-.742,5.761,.491,.188,i?teal:sea);
   for(let i of S)roundBox(p,i*1.367,1.076,.038,2.694,.219,1.492,i===1?coral:gold,.107);
   box(x,y+.56,z,a===pi?5.739:1.885,1.112,a===pi?1.885:5.739);
   box(x-.716*sin(a),y+1.155,z-.716*cos(a),a===pi?5.711:.335,2.303,a===pi?.335:5.711)
 }
 function blooms(x,y,z){
   let p=G(g,x,y,z);C(p,0,.624,0,.813,1.197,clay,12,.552);
   C(p,0,1.175,0,.925,.286,gold,12);C(p,0,1.317,0,.777,.118,oak,12);
   box(x,y+.901,z,1.558,1.802,1.558);
   for(let i=0;i<7;i++){
    let a=i*2.391,xx=.607*sin(a),zz=.567*cos(a);
    bulb(p,xx,1.738+.207*sin(4*a),zz,.46,.792,.431,i%2?0x3b9958:0x167261);
    bulb(p,xx,2.303+.295*sin(4*a),zz,.341,.361,.396,i%3?0xff6051:0xffce32)
   }
 }
 for(let i of S){
   bench(i*20.199,F,-61.74,-i*pi/2);blooms(i*19.824,F,-65.958);blooms(i*19.817,F,-57.623)
 }
 bench(11.38,H,-77.076,-pi/2);blooms(10.643,H,-80.65);
 if(west){
   bench(-45.559,H,-68.918,-pi/2);blooms(-45.695,H,-64.173);
   compass(-49.489,H,-75.549,3.738);
 }
 yield;
 // Brass spyglasses line up with the red wagon and the garden's brass frog.
 function optic(x,z,tx,tz,y0){
   const v=at(g,x,H,z,-atan2(tx-x,z-tz));
   C(v,0,.182,0,1.17,.323,ink,20);
   C(v,0,.369,0,1.041,.126,gold,20);
   C(v,0,.89,0,.217,1.062,brass,12,.442);
   for(let i=0;i<3;i++){
     const u=at(v,0,0,0,i*pi*2/3);
     R(u,[0,1.48,0],[0,.45,.849],.094,teal)
   }
   for(let k of S)B(v,k*.428,1.612,0,.108,.72,.314,brass);
   C(v,0,1.928,0,.14,1.261,gold,10).rotation.z=pi/2;
   const tube=G(v,0,1.94,0);tube.rotation.x=atan2(y0-H-1.94,hypot(tx-x,tz-z));
   for(let [z1,r,d,c] of [[.737,.193,.139,ink],[.541,.173,.394,gold],[.111,.235,.514,teal],[-.113,.302,.286,brass],[-.464,.337,.561,ink],[-.789,.399,.204,gold],[-.963,.437,.248,teal],[-1.128,.461,.115,brass],[-1.196,.354,.027,0x48c8ec]])coin(tube,0,0,z1,r,d,c,20);
   for(let k of S)C(v,.602*k,1.919,0,.194,.183,brass,12).rotation.z=pi/2;
   box(x,H+1.194,z,1.838,2.388,1.818)
 }
 optic(3,-79.4,47,-111,4.7);if(west)optic(-53,-64,-91,-45,4);
 // An anemometer made from painted thimbles. The whorl catches the same
 // breeze as the paper flags and gives the western viewpoint its marker.
 function wind(x,y,z){
   const p=at(g,x,y,z),rotor=G(live,x,y+5.237,z),q=new T.Group();
   box(x,y+2.763,z,.886,5.526,.885);
   C(p,0,2.641,0,.139,5.311,brass,10,.266);
   for(let d of [.47,1.517,4.844])C(p,0,d,0,.352,.29,ink,10);
   for(let i=0;i<4;i++){
    const u=at(q,0,0,0,i*pi/2);
    B(u,.947,0,0,1.915,.081,.089,gold);
    coin(u,1.919,0,0,.425,.592,i%2?scarlet:teal,10);
    coin(u,1.919,0,.317,.461,.107,ivory,10);
    coin(u,1.919,0,.384,.368,.044,ink,10)
   }
   C(q,0,.042,0,.235,.55,honey,12);bulb(q,0,.332,0,.231,.244,.226,scarlet);
   rotor.add(batch(q));h.tick((dt,t)=>{rotor.rotation.y=t*1.49+.119*sin(t*3+x)})
 }
 wind(-11.369,H,-80.244);if(west)wind(-55.308,H,-80.116);
}

// Starling Motor Works. Keep each hinged part as one indexed plastic shell,
// including its trim, so the moving toy is cheap to draw from either side.
function makeFleet55(id){
 const T=THREE,V=T.Vector3,{sin,cos,abs,min,max,sqrt,PI}=Math,H=PI/2,TAU=PI*2;
 const ink=0x1a1c37,navy=0x172951,tire=0x24273a,iron=0x364669,slate=0x537294,
   steel=0x95bfda,white=0xfff9e9,sky=0x92e5ff,glass=0x153e68,aqua=0x4cf6fe,
   gold=0xffb720,sun=0xffde55,orange=0xff6f17,red=0xf53638,wine=0xab1933,
   rose=0xff5485,plum=0x5a267d,blue=0x217fdf,deep=0x1d4aaa,sea=0x01848c,
   mint=0x27dcc4,green=0xbdf341,sides=[-1,1];
 const at=(g,x=0,y=0,z=0)=>{let o=new T.Group();if(g)g.add(o);o.position.set(x,y,z);return o};
 const model=at(),data=model.userData;
 const batches=new Map(),plastic=new T.MeshPhongMaterial({vertexColors:true,shininess:47,specular:0x423d4d}),glow=new T.MeshBasicMaterial({vertexColors:true});
 function stamp(g,geo,c,x,y,z,rx=0,ry=0,rz=0,bright=false){
  if(!batches.has(g))batches.set(g,[]);
  const batch=batches.get(g)[+bright]??={vertices:[],normals:[],colors:[],index:[]};
  if(rx?.isQuaternion)geo.applyQuaternion(rx);
  else if(rx||ry||rz)geo.applyQuaternion(new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)));
  const p=geo.attributes.position,n=geo.attributes.normal,k=geo.index,offset=batch.vertices.length/3,col=new T.Color(c);
  for(let j=0;j<p.count;j++){
   batch.vertices.push(x+p.getX(j),y+p.getY(j),z+p.getZ(j));
   batch.normals.push(n.getX(j),n.getY(j),n.getZ(j));batch.colors.push(col.r,col.g,col.b)
  }
  for(let j=0;j<(k?k.count:p.count);j++)batch.index.push(offset+(k?k.getX(j):j))
 }
 function finish(){
  for(const [g,ar] of batches)ar.forEach(({vertices,normals,colors,index},i)=>{
    const geo=new T.BufferGeometry();geo.setIndex(index);
    for(const [k,a] of [['position',vertices],['normal',normals],['color',colors]])geo.setAttribute(k,new T.Float32BufferAttribute(a,3));
    const part=new T.Mesh(geo,i?glow:plastic);part.receiveShadow=!i;g.add(part)
  });
  batches.clear()
 }
 function B(g,x,y,z,w,h,d,c,r=0,rx=0,ry=0,rz=0,bright=false){
   r=min(r,w*.499,h*.499,d*.499);
   const q=r>0?3:1,geo=new T.BoxGeometry(w,h,d,q,q,q);
   if(r){
    const p=geo.attributes.position,n=geo.attributes.normal,pos=new V(),v=new V(),size=[w,h,d];
    for(let j=0;j<p.count;j++){
      pos.fromBufferAttribute(p,j);
      for(let a=0;a<3;a++){
       const k=pos.getComponent(a),u=size[a]*.5;
       v.setComponent(a,Math.sign(k)*(u-r));
       if(abs(k)<.75*u)pos.setComponent(a,v.getComponent(a))
      }
      pos.sub(v).normalize();n.setXYZ(j,pos.x,pos.y,pos.z);pos.multiplyScalar(r).add(v);p.setXYZ(j,pos.x,pos.y,pos.z)
    }
   }
   stamp(g,geo,c,x,y,z,rx,ry,rz,bright)
 }
 function O(g,x,y,z,a,b,d,c,n=14,rx=0,ry=0,rz=0,bright=false){
   stamp(g,new T.SphereGeometry(1,n,max(6,n>>1)).scale(a,b,d),c,x,y,z,rx,ry,rz,bright)
 }
 function C(g,x,y,z,r,h,c,ax='y',n=14,bright=false,bottom=r){
   stamp(g,new T.CylinderGeometry(r,bottom,h,n),c,x,y,z,ax==='z'?H:0,0,ax==='x'?-H:0,bright)
 }
 function R(g,x,y,z,r,w,c,ax='z',arc=TAU,rz=0){
   stamp(g,new T.TorusGeometry(r,w,6,16,arc),c,x,y,z,ax==='y'?H:0,ax==='x'?H:0,rz)
 }
 function L(g,a,b,r,c,end=r,n=9){
   const p=new V(...a),v=new V(...b).sub(p);
   p.addScaledVector(v,.5);
   stamp(g,new T.CylinderGeometry(end,r,v.length(),n),c,p.x,p.y,p.z,new T.Quaternion().setFromUnitVectors(new V(0,1,0),v.normalize()))
 }
 function star(g,x,y,z,r,c,ax='z',s=-1){
   const path=new T.Shape();
   for(let j=0;j<10;j++){
     const a=j*PI/5,u=j%2?r*.475:r;
     path[j?'lineTo':'moveTo'](sin(a)*u,cos(a)*u)
   }
   path.closePath();stamp(g,new T.ShapeGeometry(path),c,x,y,z,ax==='y'?-H:0,ax==='x'?s*H:ax==='z'&&s<0?PI:0)
 }
 let pilot,blink,drive,trigger=-20,last=0;
 function seat(g,y,z,k){
   pilot=data.socket55=at(g,0,y,z);pilot.visible=false;
   data.setPilot=(hero,index=0)=>{
     const source=hero?.getObjectByName('PilotHead');if(!source)return;
     const head=source.clone();head.position.set(0,0,0);head.rotation.set(0,0,0);
     blink=head.getObjectByName('PilotEyes');if(blink)blink.scale.y=1;
     data.sync65=hero.userData.bindPilot65?.(head);
     pilot.clear();pilot.add(head);pilot.scale.setScalar(id===4?k:k*([1,.866,.879,.975,1.005][index]||1));
     pilot.position.y=y+(id===4?[.004,.001,.019,-.015,-.024][index]||0:[0,0,.058,.02,.014][index]||0)
   }
 }
 function mech(){
  const frame=at(model,0,1.125,0),chest=at(frame,0,.492,0),arms=[],legs=[];
  // An empty locking collar takes the current toy's own head.
  // A 44 cm walking toy with an adapter well for a regular figure's
  // head. Only the armor gets bigger. The pilot keeps its exact scale.
  const scale=2.53;
  model.scale.setScalar(scale);
  seat(chest,.891,-.033,1/scale);
  C(chest,0,.751,-.033,.235,.062,iron,'y',24);
  R(chest,0,.788,-.033,.203,.021,steel,'y');
  C(chest,0,.786,-.033,.177,.014,ink,'y',24);
  for(let s of sides){
    B(chest,s*.284,.776,-.033,.071,.041,.162,navy,.009);
    for(let j=-1;j<=1;j++)B(chest,s*.284,.798,j*.051-.033,.046,.011,.023,aqua,0,0,0,0,true);
    B(chest,s*.206,.765,.171,.114,.04,.053,gold,.011,0,s*.714);
    B(chest,s*.206,.765,-.218,.114,.04,.053,gold,.011,0,-s*.714)
  }
  C(chest,0,.631,0,.473,.179,navy,'y',20);
  C(chest,0,.691,0,.422,.083,slate,'y',20);
  C(chest,0,.738,0,.361,.034,ink,'y',20);
  R(chest,0,.752,0,.354,.027,gold,'y');
  C(frame,0,.077,0,.472,.371,ink);
  for(let j=0;j<3;j++)C(frame,0,-.061+j*.119,0,.49,.049,slate);
  B(frame,0,-.025,0,1.11,.345,.753,deep,.087);
  B(frame,0,-.006,-.401,.55,.273,.144,gold,.047);
  B(frame,0,-.003,-.474,.295,.155,.055,ink,.021);
  B(chest,0,.208,0,1.33,.832,.869,white,.187);
  B(chest,0,.356,-.3,1.299,.55,.472,red,.126);
  B(chest,0,-.001,-.429,1.069,.34,.168,deep,.077);
  for(let s of sides){
    B(chest,s*.374,.262,-.529,.554,.162,.082,white,.025,0,0,s*.399);
    B(chest,s*.452,.017,-.539,.207,.061,.044,aqua,0,0,0,0,true);
    C(chest,s*.493,.197,.491,.192,.812,navy);
    C(chest,s*.493,.464,.491,.218,.257,steel);
    C(chest,s*.493,.605,.491,.168,.091,red);
    C(chest,s*.493,-.186,.491,.199,.209,iron,'y',12,false,.23);
    R(chest,s*.493,-.282,.491,.19,.029,gold,'y');
    C(chest,s*.493,-.295,.491,.146,.038,aqua,'y',12,true)
  }
  C(chest,0,.18,-.561,.306,.134,navy,'z',16);
  C(chest,0,.18,-.636,.264,.054,gold,'z',16);
  C(chest,0,.18,-.667,.218,.037,blue,'z',16);
  star(chest,0,.18,-.691,.183,white);
  // Battery backpack with recessed vents and a bright spine.
  B(chest,0,.169,.512,.733,.891,.386,ink,.091);
  B(chest,0,.174,.705,.646,.798,.073,deep,.031);
  R(chest,0,.283,.748,.225,.034,gold);
  C(chest,0,.283,.76,.2,.022,navy,'z');
  C(chest,0,.283,.777,.159,.019,aqua,'z',14,true);
  star(chest,0,.283,.791,.137,blue,'z',1);
  for(let j=0;j<3;j++)B(chest,(j-1)*.151,-.072,.757,.099,.1,.045,green,.006,0,0,0,true);
  for(let s of sides){
   // Piston shoulders, elbow bearings and over-sized finger plates.
   const shoulder=at(chest,s*.922,.355,0),elbow=at(shoulder,0,-.51,0);
   const fist=at(elbow,0,-.895,-.075);
   (data.fists57??=[]).push(fist);
   // Port on the outer elbow. Twin nozzles kick back along the
   // forearm when a punch fires, visible from the pilot's chase camera.
   const jet=at(elbow,.326*s,-.08,.017);
   jet.visible=false;
   for(let j of [-1,1]){
     C(elbow,.314*s,-.146,.018+.081*j,.051,.128,navy);
     C(elbow,.314*s,-.079,.018+.081*j,.052,.025,gold);
     C(jet,0,.407,.081*j,.009,.813,j>0?aqua:white,'y',7,true,.047)
   }
   arms.push({s,shoulder,elbow,jet});
   C(shoulder,-s*.201,-.023,0,.208,.431,iron,'x');
   B(shoulder,s*.021,.038,0,.612,.618,.886,red,.158);
   B(shoulder,s*.019,.202,0,.634,.332,.934,white,.122);
   B(shoulder,0,.251,0,.172,.266,.943,gold,.038);
   C(shoulder,s*.325,.006,0,.264,.092,navy,'x');
   C(shoulder,s*.379,.006,0,.202,.068,steel,'x');
   C(shoulder,s*.424,.006,0,.157,.047,deep,'x',10);
   star(shoulder,s*.424+s*.026,.006,0,.127,sun,'x',s);
   C(shoulder,0,-.35,0,.177,.369,iron);
   C(shoulder,0,-.298,0,.209,.081,steel);
   C(elbow,0,0,0,.187,.474,navy,'x',10);
   C(elbow,s*.229,0,0,.117,.076,gold,'x',8);
   B(elbow,0,-.331,0,.558,.527,.59,blue,.117);
   B(elbow,0,-.293,.003,.576,.135,.606,white,.036);
   B(elbow,0,-.539,0,.547,.127,.587,deep,.039);
   B(elbow,0,-.703,0,.451,.382,.405,tire,.081);
   for(let j=-1;j<=1;j++)B(elbow,s*.118,-.684+j*.126,-.127,.303,.124,.319,iron,.042);
   B(elbow,-s*.135,-.654,-.163,.207,.194,.239,slate,.061,.348);
   // Ankle stays aligned to the ground as hip/knee flex.
   const hip=at(frame,s*.352,-.002,0),knee=at(hip,0,-.46,0),ankle=at(knee,0,-.46,0);
   legs.push({s,hip,knee,ankle});
   B(hip,0,-.244,0,.409,.497,.41,white,.088);
   B(hip,0,-.239,-.192,.296,.171,.067,blue,.031);
   C(knee,0,0,0,.212,.568,navy,'x');
   C(knee,s*.271,0,0,.16,.076,steel,'x');
   C(knee,s*.318,0,0,.093,.057,gold,'x',8);
   B(knee,0,-.179,-.005,.548,.454,.538,deep,.076);
   B(knee,0,-.08,-.265,.45,.398,.172,blue,.063,-.172);
   B(knee,0,-.08,-.365,.207,.061,.026,white);
   B(knee,0,-.218,.276,.285,.161,.043,ink,.018);
   B(knee,0,-.218,.299,.191,.071,.028,aqua,0,0,0,0,true);
   B(ankle,0,-.077,-.116,.621,.257,.98,red,.092);
   B(ankle,0,-.195,-.111,.649,.121,1.005,ink,.048);
   B(ankle,0,-.079,-.443,.637,.221,.376,white,.071);
   B(ankle,0,-.054,.369,.439,.137,.07,gold,.019);
   // Rubber toe grooves, rear running lights and bolted ankle discs.
   C(ankle,s*.313,-.066,.057,.103,.036,navy,'x');
   C(ankle,s*.335,-.066,.057,.066,.023,gold,'x',8);
   for(let j=-1;j<=1;j++){
     B(ankle,j*.149,-.212,-.609,.091,.062,.023,iron,.007);
     B(ankle,j*.118,-.055,.408,.088,.056,.015,aqua,.004,0,0,0,true)
   }
   B(elbow,0,-.313,.299,.349,.244,.051,navy,.018);
   for(let j=-1;j<=1;j++)B(elbow,j*.097,-.313,.331,.056,.151,.019,gold,.008,0,0,-.376);
   for(let j of sides)C(elbow,s*.294,-.176+j*.152,.136,.042,.032,steel,'x',8)

  }
  // Feet stand on y=0.  In local space -Z is the front.  A planted boot
  // passes from the front to the back (+Z) as the suit advances. Only
  // the return stroke lifts. A shorter support interval lets it run.
  const ease=n=>n<=0?0:n>=1?1:n*n*(3-2*n);
  let phase=0,air=0;
  drive=(t,dt,v,u,on,a)=>{
    const speed=abs(v),hz=min(2.91,.53+.314*sqrt(speed)),reach=min(.474,speed/(4*scale*hz));
    const walk=reach/.474,duty=speed>.001?min(.5,2*reach*scale*hz/speed):.5;
    // Separate wind-up, drive, brief follow-through and recovery. The hit
    // frame is shared with collision and SFX. A diving suit holds the charge.
    const attack=on&&data.strike57,side=attack?.side||0,heavy=side===1;
    let prep=0,hit=0;
    if(attack&&t<attack.end){
      const span=attack.hit-attack.start,f=(t-attack.start)/span;
      const through=attack.diving?0:ease((f-.48)/.52);
      const hold=side?.052:.097;
      prep=ease(f/.48)*(1-through);
      hit=through*(1-ease((t-attack.hit-hold)/(attack.end-attack.hit-hold)))
    }
    const cover=prep+hit,slam=side?0:hit,punch=side?hit:0,load=side?prep:0,raise=side?0:prep;
    air+=((on&&data.leaping56?1:0)-air)*(1-Math.exp(-dt*22));
    if(speed>.11){const tmP=phase;phase=(phase+dt*hz*Math.sign(v)*(1-air)+1)%1;if(on&&Math.floor(tmP*2)!==Math.floor(phase*2))window.tmBolt?.(speed)}
    const plant=(1-air)*walk,shift=sin(TAU*(phase-duty*.5));
    const swing=Math.cos(TAU*(phase-duty*.5));
    // Shift over the supporting foot. Let the planted leg carry the
    // load first, then counter-rotate the chest and the opposing arm.
    let height=1.113-(.099*plant+.056*plant*swing*swing)*(1-slam)-.472*slam-.051*load-.06*punch+.029*raise;
    for(const leg of legs){
      const t=(phase+(leg.s>0?0:.5))%1;
      const f=max(0,(t-duty)/(1-duty)),q=sin(PI*f);
      const travel=t<duty?2*t/duty-1:1-2*f*f*(3-2*f)+.287*sin(TAU*f);
      leg.z=reach*travel*(1-air)-.193*leg.s*air;
      leg.lift=(.189+.09*walk)*q*q*plant+(.191+.096*leg.s)*air;
      // The knee can never fully lock. Keep the supporting ankle at the
      // sole's exact height even while compressing the landing suspension.
      height=min(height,.258+leg.lift+sqrt(.918*.918-leg.z*leg.z))
    }
    frame.position.y=height;frame.position.x=.039*swing*plant;
    const stride=shift*plant;
    chest.rotation.y=(.284*stride-.092*u)*(1-cover)+side*((heavy?.55:.431)*punch-.381*load);
    chest.rotation.x=-.132*plant*(1-cover)-.506*slam+.155*raise-.13*air+.062*load-.207*punch;
    chest.rotation.z=(-.076*swing*plant-.074*u)*(1-cover)+side*(.074*load-.094*punch);
    chest.position.y=.492+.013*sin(4*t)-.064*slam+.034*raise-.042*punch;
    chest.position.z=.052*load-.076*punch-.057*slam;
    for(const {hip,knee,ankle,z,lift} of legs){
      const y=height-.258-lift;
      const bend=Math.acos(min(1,sqrt(y*y+z*z)/.92)),angle=Math.atan2(-z,y);
      hip.rotation.x=angle+bend;knee.rotation.x=-2*bend;
      ankle.rotation.x=-angle+bend-.394*lift
    }
    for(const {s,shoulder,elbow,jet} of arms){
      // Open the elbow on the backswing and tuck the fist as it swings
      // forward. A small phase delay gives the armor weight on each step.
      const swingArm=s*stride,lag=s*sin(TAU*(phase-duty*.5)-.39)*plant;
      const arm=.119+.032*sin(3*t+s)+.87*swingArm-.71*air,flex=.437+.283*lag+.324*air;
      const striking=s===side;
      const pitch=side?(striking?-.785*load+(heavy?1.544:1.437)*punch:.466*load-.304*punch):1.818*raise+.787*slam;
      const bend=side?(striking?.911*load+.147*punch:1.012*load+.825*punch):.442*raise+.092*slam;
      jet.visible=striking&&punch>.62;
      if(jet.visible)jet.scale.y=(punch-.62)*3.46*(1+.13*sin(71*t));
      shoulder.rotation.x=arm*(1-cover)+pitch;
      shoulder.rotation.z=s*(.122+.112*plant*(1-cover)+.296*air*(1-cover)+.267*load+.218*raise+.061*slam+.14*punch);
      shoulder.rotation.y=s*(striking?.016*punch-.138*load:-.057*plant);
      shoulder.position.z=striking?.069*load-.118*punch:.037*punch;
      elbow.rotation.x=flex*(1-cover)+bend;
      elbow.rotation.y=-s*(.131*plant*(1-cover)+.163*load);
    }
  }
 }
 function helicopter(){
  const cabin=at(model,0,0,0),rotor=at(cabin,0,2.738,-.27),tail=at(cabin,.127,1.775,2.693),
    light=at(cabin,0,.817,-1.586);
  data.rescue55=at(cabin,0,.429,-.345);
  seat(cabin,1.863,-1.095,.874);
  // Rounded rescue pod, open cockpit and wraparound lower windscreen.
  O(cabin,0,.981,-.34,.842,.578,1.476,sea,20);
  O(cabin,0,1.139,-.348,.885,.563,1.502,white,22);
  O(cabin,0,1.25,-.407,.904,.371,1.481,orange,22);
  O(cabin,0,1.581,.053,.846,.681,.97,mint,20);
  O(cabin,0,1.829,.092,.676,.459,.784,sea,18);
  B(cabin,0,1.911,.137,.961,.548,1.19,sea,.261);
  B(cabin,0,1.605,-.483,.798,.94,.328,navy,.132);
  B(cabin,0,1.702,-.615,.623,.609,.112,iron,.055);
  O(cabin,0,1.536,-1.075,.604,.11,.668,ink,18);
  C(cabin,0,1.604,-1.086,.357,.154,navy,"y",18);
  R(cabin,0,1.662,-1.086,.317,.039,white,"y");
  // Open-topped bubble pod and wraparound handrails. The pilot's face,
  // antenna or hood all sit below the rotor and above the little cowl.
  O(cabin,0,1.39,-1.535,.624,.227,.412,navy,20,.212);
  O(cabin,0,1.412,-1.561,.609,.202,.409,glass,20,.205);
  O(cabin,0,1.431,-1.595,.573,.167,.387,0x3dc3e5,20,.204);
  O(cabin,-.209,1.49,-1.885,.159,.026,.06,white,10,.166,-.291,-.117,true);
  B(cabin,0,1.412,-1.944,.055,.322,.071,sea,.025,.245);
  B(cabin,0,2.071,-.481,1.248,.146,.365,mint,.063,-.052);
  for(const s of sides){
   L(cabin,[s*.616,1.42,-.807],[s*.553,2.059,-.516],.047,sea);
   L(cabin,[s*.631,1.421,-.588],[s*.558,2.081,-.426],.056,white);
   L(cabin,[s*.57,1.494,-.622],[s*.531,1.55,-1.499],.045,white);
   L(cabin,[s*.531,1.55,-1.499],[s*.358,1.495,-1.732],.045,white);
   O(cabin,s*.531,1.55,-1.499,.046,.046,.046,white,8);
   // Beacon nacelles and rescue insignia.
   C(cabin,s*.463,1.953,.211,.217,1.143,orange,'z');
   C(cabin,s*.463,1.953,-.341,.223,.143,white,'z');
   C(cabin,s*.463,1.953,-.417,.178,.039,navy,'z');
   C(cabin,s*.463,1.953,.777,.231,.087,iron,'z');
   C(cabin,s*.463,1.953,.837,.164,.065,ink,'z');
   C(cabin,s*.463,1.953,.875,.121,.023,aqua,'z',14,true);
   C(cabin,s*.842,1.347,-.044,.341,.131,sea,'x',22);
   C(cabin,s*.913,1.347,-.044,.293,.055,white,'x',22);
   B(cabin,s*.95,1.347,-.044,.029,.409,.129,orange);
   B(cabin,s*.953,1.347,-.044,.031,.129,.401,orange);
   for(let j=0;j<3;j++)B(cabin,s*.755,1.429,.387+j*.101,.118,.32,.053,navy,.022,.166);
   // Curved landing skids with flared toes and shock struts.
   for(let b of sides){
    L(cabin,[s*.426,.841,b*.644-.266],[s*.723,.158,b*.823-.244],.064,navy,.049);
    L(cabin,[s*.612,.433,b*.765-.244],[s*.723,.148,b*.823-.244],.086,white,.072)
   }
   L(cabin,[s*.738,.119,-1.447],[s*.738,.119,1.104],.096,sea,.096,12);
   L(cabin,[s*.738,.119,-1.45],[s*.738,.251,-1.767],.097,sea,.073);
   O(cabin,s*.738,.119,-1.445,.098,.099,.102,sea,9);
   O(cabin,s*.738,.248,-1.762,.076,.078,.075,orange,9);
   for(const b of [-.994,.534])C(cabin,s*.738,.113,b,.113,.341,navy,'z',10);
   // Flotation pontoons with orange end caps.
   C(cabin,s*.843,.594,-.214,.147,1.384,gold,'z');
   for(let b of sides){
    O(cabin,s*.843,.594,-.214+b*.693,.148,.147,.164,orange,10);
    C(cabin,s*.843,.594,-.214+b*.497,.155,.081,white,'z',12)
   }
   O(cabin,s*.837,1.012,-.617,.078,.082,.094,s<0?red:green,9,0,0,0,true)
  }
  // Long taper into a shrouded fan and broad tailplane.
  L(cabin,[0,1.341,.521],[0,1.695,2.538],.431,sea,.125,16);
  L(cabin,[0,1.384,.691],[0,1.684,2.37],.409,mint,.163,16);
  for(let [z,r,c] of [[1.373,.321,white],[1.534,.299,orange],[1.694,.274,white]])L(cabin,[0,1.384+(z-.691)*.178,z],[0,1.408+(z-.691)*.178,z+.147],r,c,r-.019,16);
  R(cabin,0,1.775,2.693,.419,.117,orange,'x');
  for(let s of sides){
   R(cabin,s*.085,1.775,2.693,.405,.05,white,'x');
   L(cabin,[s*.042,1.422,2.539],[s*.042,2.128,2.847],.041,navy);
   B(cabin,s*.443,1.586,1.995,.924,.095,.394,sea,.044,.094);
   B(cabin,s*.868,1.648,1.988,.079,.376,.447,orange,.039,.32);
   B(cabin,s*.868,1.716,2.022,.094,.061,.431,white,.019,.32);
   B(cabin,s*.86,1.681,1.789,.041,.064,.068,s<0?red:green,0,0,0,0,true)
  }
  C(cabin,0,1.775,2.693,.097,.393,ink,'x',10);
  C(tail,.069,0,0,.078,.077,gold,'x',12);
  for(let j=0;j<5;j++){
   const a=TAU*j/5;
   B(tail,0,.186*cos(a),.186*sin(a),.076,.27,.088,navy,.021,a);
   B(tail,0,.297*cos(a),.297*sin(a),.084,.05,.094,sun,.018,a)
  }
  B(cabin,0,2.182,2.841,.182,.267,.35,sea,.046,.367);
  O(cabin,0,2.333,2.89,.074,.084,.088,red,9,0,0,0,true);
  C(cabin,0,2.219,-.27,.341,.116,navy);
  C(cabin,0,2.476,-.27,.102,.534,steel);
  C(cabin,0,2.553,-.27,.189,.089,iron);
  C(cabin,0,2.341,-.27,.175,.156,gold);
  C(rotor,0,0,0,.212,.136,navy);
  C(rotor,0,.066,0,.183,.071,gold);
  O(rotor,0,.121,0,.122,.082,.122,orange);
  for(let j=0;j<3;j++){
    let a=j*TAU/3;
    const blade=(r,w,c,d=.17,h=.072)=>B(rotor,sin(a)*r,.012,cos(a)*r,d,h,w,c,.028,.02,a,.012);
    blade(.345,.496,iron,.1,.086);blade(1.214,1.692,navy,.205);
    blade(.596,.079,steel,.224,.098);blade(1.942,.06,white,.221,.092);
    blade(2.184,.28,gold,.228,.099);blade(2.326,.061,orange,.214,.103)
  }
  C(light,0,0,0,.206,.266,navy,'z');
  C(light,0,0,-.148,.193,.077,gold,'z');
  O(light,0,0,-.181,.16,.16,.06,0xfff4b5,14,0,0,0,true);
  let rpm=0;
  drive=(t,dt,v,u,on,a)=>{
   rpm+=(+on-rpm)*(1-Math.exp(-dt*7.7));
   rotor.rotation.y+=dt*(rpm*28+sin(a*PI)*12);
   tail.rotation.x-=dt*rpm*38;
   light.rotation.x=-.52-.105*cos(t*2.89)+.15*sin(a*PI);
   light.rotation.y=-u*.55+.198*sin(2.37*t)+(a<1?sin(a*TAU)*.73:0)
  }
 }
 function foam(){
  const grape=0x8547e5,lav=0xcaadff,violet=0x432779,lemon=0xbbf336;
  const hull=at(model,0,.831,0),turn=at(hull,0,.567,.022),tube=at(turn,0,.279,-.655),
    rollers=[],belts=[];
  seat(turn, .866,.253,1.07);
  data.turret55=turn;data.muzzle55=at(tube,0,0,-1.967);
  // The tread centreline has two straight runs and round end sprockets.
  const span=2.13,r=.421,long=2*span+TAU*r;
  function beltPoint(l){
    const d=(l%long+long)%long;
    if(d<span)return [span*.5-d,r,0];
    if(d<span+PI*r){
      const a=(d-span)/r;
      return [-span*.5-r*sin(a),r*cos(a),-a]
    }
    if(d<2*span+PI*r)return [d-1.5*span-PI*r,-r,-PI];
    const a=(d-2*span-PI*r)/r+PI;
    return [span*.5-r*sin(a),r*cos(a),-a]
  }
  for(let s of sides){
   const x=1.049*s,y=.486;
   C(model,x,y,-span*.5,r,.596,tire,'x',18);
   C(model,x,y,span*.5,r,.596,tire,'x',18);
   B(model,x,y,0,.592,r*2,span+.047,tire,.042);
   B(model,x+s*.298,y,0,.091,.526,2.12,iron,.035);
   for(let j=-1;j<=1;j++){
     const z=j*span*.5,wheel=at(model,x+s*.337,y,z);
     rollers.push({s,wheel});
     C(wheel,0,0,0,.352,.097,iron,'x',18);
     C(wheel,s*.044,0,0,.294,.068,j?grape:lemon,'x');
     C(wheel,s*.087,0,0,.231,.051,j?violet:navy,'x');
     C(wheel,s*.119,0,0,.117,.061,steel,'x',8);
     C(wheel,s*.157,0,0,.071,.037,gold,'x',6);
     for(let k=0;k<6;k++){
       const a=k*PI/3;
       B(wheel,s*.121,.183*cos(a),.183*sin(a),.032,.078,.047,j?lav:lemon,0,a)
     }
   }
   // A single draw call per moving belt, using one array of transformed links.
   const track=at(model,x,y,0),count=28;
   for(let j=0;j<count;j++)B(track,0,0,0,.672,.128,.163,j%2===0?0x3d465e:0x333852);
   belts.push({s,track,count,pos:0});
   B(hull,s*1.048,.222,0,.788,.176,3.481,grape,.082);
   B(hull,s*1.051,.231,-1.71,.767,.185,.17,violet,.048,.266);
   B(hull,s*1.041,.252,1.714,.748,.174,.132,violet,.046);
   B(hull,s*1.044,.229,1.779,.501,.124,.047,rose,.021,0,0,0,true);
   B(hull,s*1.073,.224,-1.806,.392,.121,.048,0xfff096,.022,0,0,0,true);
   for(let j=-1;j<=1;j++){
    B(hull,s*1.416,.174,j*.958,.139,.297,.886,lav,.052);
    B(hull,s*1.483,.176,j*.958,.044,.218,.756,j?violet:grape,.022);
    for(let k=-1;k<=1;k++)B(hull,s*1.509,.166,.168*k+j*.958,.017,.156,.079,j?grape:sun,0,-.399)
   }
  }
  B(hull,0,-.199,0,1.869,.589,3.26,violet,.189);
  B(hull,0,.128,0,1.911,.442,3.36,grape,.132);
  B(hull,0,-.06,-1.587,1.69,.271,.283,plum,.096,-.152);
  B(hull,0,.184,-1.058,1.556,.339,1.294,lav,.128,-.093);
  B(hull,0,.136,-1.699,1.4,.268,.198,navy,.093,-.093);
  // A smiling bumper and visible toy dart cartridges.
  for(let j=-2;j<=2;j++)B(hull,j*.189,.117+.015*j*j,-1.8,.149,.087,.031,lemon,.015,0,0,.148*j);
  for(let s of sides){
    B(hull,s*.466,.346,-1.336,.17,.054,.591,sun,.017,-.093);
    B(hull,s*.53,.273,1.215,.568,.228,.82,navy,.079);
    for(let j=-1;j<=1;j++){
      C(hull,s*.528,.311,1.207+j*.182,.091,.47,lemon,'x',10);
      C(hull,s*.722,.311,1.207+j*.182,.094,.123,orange,'x',12)
    }
    B(hull,s*.543,-.063,1.633,.393,.184,.184,ink,.057);
    C(hull,s*.543,-.068,1.73,.113,.103,steel,'z');
    C(hull,s*.543,-.068,1.786,.069,.046,navy,'z')
  }
  B(hull,0,.056,1.649,.566,.297,.13,white,.058);
  B(hull,0,.067,1.721,.449,.19,.044,violet,.022);
  star(hull,0,.061,1.746,.081,sun,'z',1);
  C(hull,0,.335,0,.879,.187,ink,'y',22);
  C(hull,0,.452,0,.792,.116,orange,'y',22);
  // The rounded bubble turret has a deployed hatch around the driver.
  B(turn,0,.229,0,1.699,.637,1.721,violet,.219);
  B(turn,0,.385,0,1.754,.499,1.742,grape,.185);
  B(turn,0,.309,.871,.804,.399,.147,lav,.069);
  B(turn,0,.301,.957,.703,.308,.064,navy,.027);
  for(let j=-1;j<=1;j++)B(turn,j*.202,.309,.998,.132,.191,.043,j?green:sun,.013);
  C(turn,0,.622,.243,.555,.122,violet,'y',20);
  C(turn,0,.684,.243,.507,.031,ink,'y',20);
  R(turn,0,.688,.243,.502,.054,orange,'y');
  for(let s of sides){
    C(turn,s*.864,.334,-.072,.315,.128,orange,'x',16);
    C(turn,s*.944,.334,-.072,.268,.079,white,'x',16);
    C(turn,s*.986,.334,-.072,.212,.044,violet,'x',16);
    star(turn,s*1.014,.334,-.072,.193,sun,'x',s);
    C(turn,s*.547,.48,-.842,.142,.13,ink,'z');
    C(turn,s*.547,.48,-.917,.097,.032,aqua,'z',14,true);
    C(turn,s*.637,.637,.57,.112,.193,plum)
  }
  L(turn,[.625,.64,.553],[.705,1.101,.683],.027,navy,.019);
  O(turn,.705,1.103,.683,.066,.066,.066,rose,10);
  // Bright safety barrel, ribbed sleeve, visible foam tip and recoil spring.
  C(turn,0,.279,-.846,.358,.432,navy,'z',16);
  C(turn,0,.279,-1.046,.306,.203,lav,'z',16);
  C(tube,0,0,-.644,.239,1.258,lemon,'z',18);
  for(let j=0;j<5;j++)C(tube,0,0,-.424-j*.117,.27,.058,violet,'z');
  C(tube,0,0,-1.162,.288,.276,grape,'z');
  C(tube,0,0,-1.355,.327,.183,sun,'z',18);
  C(tube,0,0,-1.587,.368,.397,orange,'z',18);
  C(tube,0,0,-1.511,.377,.098,white,'z',18);
  C(tube,0,0,-1.782,.243,.075,ink,'z',18);
  O(tube,0,0,-1.808,.192,.192,.156,lemon,14);
  drive=(t,dt,v,u,on,a)=>{
    const kick=a<.38?sin(a*PI/.38):0;
    tube.position.z=-.655+kick*.332;
    if(!on)turn.rotation.y=0;hull.rotation.x=.063*kick;
    for(let {s,wheel} of rollers)wheel.rotation.x-=(v-s*u*3)*dt/.421;
    for(let b of belts){
      const geo=b.track.children[0].geometry,p=geo.attributes.position,n=geo.attributes.normal;
      if(!b.xyz){b.xyz=p.array.slice();b.nor=n.array.slice()}
      else if(!v&&!u)continue;
      b.pos=(b.pos+(v-b.s*u*3)*dt)%long;
      for(let j=0;j<b.count;j++){
        const [z,y,a]=beltPoint(b.pos+j*long/b.count),c=cos(a),d=sin(a);
        for(let k=24*j;k<24*(j+1);k++){
          const i=k*3+1,h=b.xyz[i],l=b.xyz[i+1],ny=b.nor[i],nz=b.nor[i+1];
          p.array[i]=y+c*h-d*l;p.array[i+1]=z+d*h+c*l;
          n.array[i]=c*ny-d*nz;n.array[i+1]=d*ny+c*nz
        }
      }
      p.needsUpdate=n.needsUpdate=true
    }
  }
 }
 function wrecker(){
  const cadet=0x079ca7,teal=0x046579,amber=0xf48e0a,yellow=0xffc12b,
    chassis=at(model),wheels=[],beacon=at(chassis,0,2.262,-.639),
    key=at(chassis,0,1.784,.205),arm=at(chassis,0,1.204,.659);
  // Four chunky tyres and deeply dished, painted hub covers.
  for(let s of sides){
    for(let f of sides){
      const z=f*1.138,yaw=at(model,s*1.022,.526,z),disc=at(yaw);
      wheels.push({disc,yaw,f});
      C(disc,0,0,0,.486,.486,tire,'x',20);
      for(let j=0;j<16;j++){
        const a=j*PI/8;
        B(disc,0,.49*cos(a),.49*sin(a),.523,.073,.126,0x30354a,0,a,(j%2?1:-1)*.131)
      }
      C(disc,s*.24,0,0,.385,.068,ink,'x',20);
      C(disc,s*.291,0,0,.301,.051,white,'x',18);
      C(disc,s*.321,0,0,.25,.031,yellow,'x',18);
      C(disc,s*.346,0,0,.121,.059,teal,'x',12);
      C(disc,s*.382,0,0,.065,.034,steel,'x',6);
      for(let j=0;j<5;j++)C(disc,s*.348,.17*cos(j*TAU/5),.17*sin(j*TAU/5),.031,.036,navy,'x',7);
      B(chassis,s*1.003,1.09,z,.621,.133,1.052,teal,.063);
      for(let d of sides)B(chassis,s*1.01,.928,z+d*.546,.566,.124,.426,teal,.057,d*.902)
    }
    B(chassis,s*.988,.527,0,.392,.155,1.014,iron,.061);
    B(chassis,s*1.113,.609,0,.289,.084,.978,steel,.027);
    for(let j=-2;j<=2;j++)B(chassis,s*1.132,.662,.163*j,.261,.023,.062,navy)
  }
  B(chassis,0,.518,0,1.651,.397,3.422,ink,.119);
  B(chassis,0,.765,-.052,1.729,.413,3.525,teal,.11);
  B(chassis,0,1.009,-.959,1.788,.506,1.878,yellow,.126);
  B(chassis,0,1.279,-1.347,1.66,.154,.967,yellow,.071,.105);
  B(chassis,0,.638,-1.882,1.993,.241,.265,teal,.085);
  B(chassis,0,.603,-2.021,1.089,.177,.103,iron,.025);
  B(chassis,0,.976,-1.911,.863,.369,.11,navy,.051);
  for(let j=-2;j<=2;j++)B(chassis,j*.148,.981,-1.976,.052,.282,.043,steel,.021);
  for(let s of sides){
    C(chassis,s*.654,1.026,-1.887,.187,.113,teal,'z');
    C(chassis,s*.654,1.026,-1.951,.134,.072,white,'z',14,true);
    B(chassis,s*.616,.67,-2.026,.205,.329,.128,ink,.05);
    B(chassis,s*.518,1.349,-1.466,.143,.035,.642,white,0,.105);
    B(chassis,s*.346,1.353,-1.466,.064,.044,.643,teal,0,.105)
  }
  // The No. 29 service cab. Central tow badge and enamel running boards.
  B(chassis,0,1.541,-.607,1.731,1.101,1.19,yellow,.191);
  B(chassis,0,1.7,-.623,1.776,.611,1.247,glass,.165);
  B(chassis,0,1.712,-1.218,1.44,.529,.139,glass,.066,.25);
  B(chassis,0,1.757,-1.273,1.256,.222,.066,0x297ea3,.031,.25);
  B(chassis,0,1.76,-1.317,.064,.541,.061,white,.021,.25);
  B(chassis,0,1.712,-.026,1.36,.407,.169,0x286987,.062);
  B(chassis,0,2.046,-.626,1.853,.219,1.397,white,.103);
  B(chassis,0,2.007,-1.27,1.636,.092,.247,teal,.043);
  for(let s of sides){
    B(chassis,s*.789,1.716,-1.156,.131,.571,.161,yellow,.048,.18);
    B(chassis,s*.821,1.72,-.09,.134,.629,.177,yellow,.052);
    B(chassis,s*.893,1.714,-.574,.085,.584,.096,white,.036);
    B(chassis,s*.856,1.074,-.549,.104,.157,.919,cadet,.045);
    C(chassis,s*.894,1.127,-.495,.205,.08,white,'x');
    C(chassis,s*.943,1.127,-.495,.173,.041,teal,'x');
    star(chassis,s*.968,1.127,-.495,.151,sun,'x',s);
    B(chassis,s*.887,1.321,-.223,.043,.063,.218,navy,.019);
    L(chassis,[s*.817,1.494,-1.046],[s*1.12,1.526,-.995],.035,ink);
    B(chassis,s*1.101,1.601,-1.016,.187,.307,.152,teal,.041);
    B(chassis,s*1.101,1.606,-.944,.145,.228,.039,steel,.018)
  }
  C(chassis,0,2.143,-.639,.212,.125,teal);
  C(beacon,0,0,0,.161,.194,orange,'y',14,false,.18);
  O(beacon,0,.078,0,.167,.076,.167,amber,14);
  B(beacon,0,.004,0,.146,.108,.349,0xffdf51,.042,0,0,0,true);
  // Wind-up mechanism. Brass bow turns about a rear-facing axle.
  C(chassis,0,1.786,.119,.183,.361,navy,'z');
  C(key,0,0,.097,.123,.147,orange,'z');
  C(key,0,0,.173,.084,.061,sun,'z',8);
  B(key,0,0,.092,.438,.129,.104,gold,.046);
  for(let s of sides){
    R(key,s*.419,0,.097,.238,.068,gold);
    R(key,s*.419,0,.138,.238,.024,sun)
  }
  B(chassis,0,.985,.898,1.857,.209,1.533,iron,.076);
  B(chassis,0,.749,1.743,2.181,.378,.196,yellow,.084);
  B(chassis,0,.652,1.824,2.322,.186,.167,navy,.062);
  for(let s of sides){
    B(chassis,s*.818,.973,.929,.332,.574,1.413,yellow,.085);
    B(chassis,s*.908,1.308,.983,.29,.258,1.111,cadet,.077);
    B(chassis,s*1.048,1.305,.977,.031,.161,.938,teal,.013);
    for(let k=-1;k<=1;k++)B(chassis,s*1.07,1.313,.967+.246*k,.054,.096,.134,white,.019);
    B(chassis,s*.844,.849,1.834,.306,.164,.082,red,.031,0,0,0,true);
    B(chassis,s*.401,1.171,.659,.125,.418,.569,teal,.053);
    C(chassis,s*.4,1.239,.66,.127,.236,navy,'x');
    C(chassis,s*.534,1.239,.66,.081,.069,steel,'x',8)
  }
  for(let j=-2;j<=2;j++)B(chassis,.227*j,.853,1.851,.099,.159,.026,ink,0,0,0,-.45);
  C(arm,0,0,0,.177,.684,ink,'x');
  for(let j=-3;j<=3;j++)C(arm,j*.076,0,0,.193,.043,steel,'x',12);
  for(let s of sides){
   L(arm,[s*.316,.009,.055],[s*.108,.949,1.287],.093,orange,.079,8);
   L(arm,[s*.413,-.061,.723],[s*.167,.572,.772],.036,steel,.051);
   L(arm,[s*.413,-.061,.723],[s*.256,.271,.752],.071,navy,.073);
   C(arm,s*.135,.941,1.287,.164,.044,teal,'x');
   C(arm,s*.165,.941,1.287,.095,.038,gold,'x',8)
  }
  L(arm,[0,.094,-.146],[0,1.03,1.286],.031,navy);
  C(arm,0,.94,1.287,.13,.241,iron,'x');
  data.tow55=at(arm,0,.962,1.408);
  const cord=at(data.tow55),hook=at(cord);
  C(cord,0,-.321,.0,.027,.642,ink,'y',8);
  B(hook,0,-.645,0,.189,.224,.174,gold,.032);
  C(hook,0,-.648,.09,.057,.063,navy,'z',10);
  R(hook,0,-.88,0,.138,.045,orange,'z',PI*1.61,1.36);
  // Retract the cable, keeping the hook roughly full-size.
  drive=(t,dt,v,u,on,a)=>{
   const tug=sin(a*PI),dial=min(1,abs(v)/12);
   for(let {disc,yaw,f} of wheels){
     disc.rotation.x-=v*dt/.526;yaw.rotation.y=f<0?-.47*u:0
   }
   key.rotation.z+=dt*(.317*v+8*tug);
   beacon.rotation.y+=dt*(on?8.2:0);
   chassis.rotation.z=-.028*u;chassis.position.y=.017*dial*sin(t*16);
   arm.rotation.x=-.215*tug-.071*+!!data.towing55;
   cord.visible=!data.towing55;
   cord.rotation.set(-arm.rotation.x-.123*dial,-.23*u,.14*sin(t*3.7)*(.35+dial)+.239*u);
   cord.scale.y=1-.411*tug;
   hook.scale.y=1/cord.scale.y;hook.position.y=.6*(hook.scale.y-1)
  }
 }
 [mech,helicopter,foam,wrecker][id-4]();finish();
 data.trigger55=t=>{trigger=t};
 data.pose=(t,speed=0,steer=0,piloted=false)=>{
   const dt=max(0,min(t-last,.09));last=t;
   const a=min(1,max(0,(t-trigger)/.608));
   drive(t,dt,speed,steer,piloted,a);
   if(pilot){
    if(piloted)data.sync65?.(t);
    pilot.visible=!!piloted;
    pilot.rotation.set(.052+.025*sin(t*5),-.448*steer,-.14*steer);
    if(id===4){
      // The rider keeps looking downrange as the armored chest turns.
      const root=pilot.parent.rotation;
      pilot.rotation.x-=root.x*.56;pilot.rotation.y-=root.y*.76;pilot.rotation.z-=root.z*.61
    }
    if(blink)blink.scale.y=1-.97*max(0,1-abs((t%3.831)-2.156)/.084)
   }
 };
 data.pose(0);return model
}

// IDs and timer in seconds form the permanent scoreboard key.
const arenas56=[
 ['home','No. 27','Toybox tumble','robots',1,1,3,'Gallery to the big stairs'],
 ['yard','Backyard','Pool party','popsicles',5,3,1,'Pool deck and garden'],
 ['bell','Bell’s House','Pit stop','pylons',4,1,5,'Take the race line'],
 ['finch','Finch Lane','Parcel dash','parcels',5,4,1,'Tear down the street'],
 ['aviator','The Aviator’s','Air mail','planes',1,2,4,'Glide through the garden'],
 ['velvet','Velvet House','Midnight show','popcorn tubs',3,6,5,'Make a colorful mess'],
 ['orchard','Orchard End','Royal rumble','turrets',5,5,1,'Take to the sky'],
 ['keep','Grand Citadel','Crown chase','shields',4,2,3,'Hall to the fountain']
].map(([id,name,title,thing,gun,ride,extra,clue],ix)=>({id,name,title,thing,gun,ride,extra,clue,ix}));
const gunNames56=['Foam blaster','Laser zapper','Bubble wand','Paint popper','Bass cannon','Confetti rocket'];
const rides56=['Sky Ace','RC Racer','Hoverboard','Rumble','Big Bolt','Dragonfly','Pop Tank','Wind-Up Tow'];
const goals56=a=>[['Smash 8 '+a.thing,8],['Hit 3 golden stars',3],['Smash 6 with the '+gunNames56[a.gun].toLowerCase(),6]];

// Each route uses the house's own floor coordinates, including the sunroom sill,
// the two levels at No. 27 and the kerb ramps on Finch Lane.
function routes56(id){
 const stages={
  home:[0,[-84,0,68],[
   ['Music room landing',-73,0,68],['West gallery',-34,0,62],['Top of the stairs',0,0,66],
   ['Grand entry',0,-48,159],['Living room',-56,-48,136],['Sofa corner',-98,-48,157],
   ['Front windows',-54,-48,184],['Front hall',0,-48,185],['Dining room',55,-48,170]
  ]],
  yard:[3000,[-161,0,135],[
   ['Soccer pitch',-150,0,135],['Touchline',-123,0,99],['Pool path',-108,0,52],
   ['Pool deck',-66,0,30],['Pool corner',-27,0,11],['Back lawn',25,0,16],
   ['Clover strip',33,0,-26],['Treehouse path',48,0,-73],['Garden beds',97,0,-76]
  ]],
  orchard:[6000,[-112,0,37],[
   ['West lawn',-101,0,37],['Court wall',-68,0,36],['Chalk box',-34,0,39],
   ['Drawbridge',-5,0,32],['Front gate',36,0,31],['East lawn',77,0,47],
   ['Gate path',88,0,91],['Kitchen path',38,0,117],['Castle lawn',-13,0,101]
  ]],
  keep:[6000,[100,0,-4],[
   ['Throne aisle',100,0,6],['Sunburst hall',95,0,22],['West colonnade',73,0,21],
   ['Garden sunroom',51,-.0085,21],['Gatehouse',24,0,21],['Great hall',3,0,0],
   ['Guest kitchen',-26,0,18],['West arcade',-64,.14,18],['Fountain',-92,.14,10]
  ]],
  bell:[6000,[-107,0,86],[
   ['Family lounge',-96,0,86],['Lounge doorway',-52,0,69],['Entrance hall',-7,0,65],
   ['Sunroom arch',44,0,60],['Sunroom',89,0,43],['Butler’s pantry',90,0,0],
   ['Breakfast kitchen',91,0,-41],['Kitchen pass',57,0,-76],['Workshop stairs',13,0,-45]
  ]],
  aviator:[6000,[-115,0,-41],[
   ['Morning kitchen',-104,0,-41],['Kitchen aisle',-69,0,-51],['Switchback',-41,0,-86],
   ['Garden hall',0,0,-96],['Winter garden',56,0,-83],['Garden aisle',98,0,-59],
   ['East windows',113,0,-23],['Mail tube',65,0,-5],['Compass court',16,0,10]
  ]],
  velvet:[6000,[-82,0,98],[
   ['Shadow parlor',-82,0,87],['Cinema aisle',-82,0,39],['Front row',-55,0,40],['Lantern hall',3,0,61],
   ['Fireside',57,0,67],['East passage',74,0,18],['Marmalade kitchen',48,0,-42],
   ['Back hall',0,0,-42],['Washhouse',-23,0,-90]
  ]],
  finch:[6000,[-112,.07,-82],[
   ['North walk',-101,.07,-82],['No. 27 verge',-54,.07,-82],['Front path',0,.07,-82],
   ['North crossing',0,-2.2,-36],['South crossing',0,-2.2,22],['Velvet steps',0,.07,82],
   ['East walk',57,.07,82],['South pavement',116,.07,82],['Park approach',176,.07,82]
  ]]
 };
 const [base,[x,y,z],stops]=stages[id]||stages.home;
 const sections=stops.map(([label,X,Y,Z])=>[label,X+base,Y,Z+base]);
 return {spawn:[x+base,y+.09,z+base,Math.atan2(stops[0][1]-x,z-stops[0][3])],sections}
}

// A fresh iframe owns exactly one run. During loading it owns no clock or profile.
const match56={ready:false,running:false,near57:[],live:[],items:[],pads:[],route:[],counts:[0,0,0],done:[false,false,false],pick:0,aim:null};
function begin56(){
 const m=match56,a=m.map=arenas56.find(b=>b.id===ticket13.arena)||arenas56[0];
 const names={home:0,yard:5,bell:25,aviator:26,velvet:28,finch:6,orchard:50,keep:51};
 const id=names[a.id],stage=routes56(a.id);
 m.stage=stage;m.level=id>6?6:id;
 Object.assign(stats,{escape13:1,walked17:1,outdoor11:1,humans18:'off',extendedJetpack:false,hold46:1,plan18:plan18()});
 if(id===50||id===51)for(const k of ['seen','key','bridge','arrived','mend','wake','shelf','cog','tower','blue','home','court','star','royal','pump','water','citadel','gate'])put50(k);
 function ready(){
   warp(...stage.spawn);selectGun(0,false);pitch=-.115;lookTime=4;cameraStep(0,true);
   const now=stats.heroKit;for(let r of rides)if(!ride||r!==ride)r.obj.visible=false;
   makeCourse56(m);
   m.ready=true;chaos=combo=comboTime=toastTime=0;run13.goals=run13.hits=run13.combo=0;alarm.grace=10;
   $('toast').style.opacity=0;clockDisplay13();uiStep();panel56(0)
 }
 if(!id){ready();return}
 if(id===5){
   growYard11();setDepth8(5);yardRoot11.visible=true;camera.near=.225;camera.far=1030;camera.updateProjectionMatrix();
   for(const o of [ash8,lamp8,toolLight8,...lampPools])if(o)o.visible=false;
   ready();deepFrame8(0);return
 }
 const place=id===6?null:residence26(id);
 setDepth8(6);court18=false;camera.near=id===51?.135:place?.41:.225;camera.far=place?610:1350;camera.updateProjectionMatrix();
 for(const o of [ash8,lamp8,toolLight8,...lampPools])if(o)o.visible=false;
 afterLoad18=ready;startLoad18(false,true,place)
}
function arenaLive56(){return match56.running}
function countdown56(now){
 if(!match56.running){lastFrame=now;return true}
 if(document.hidden||waiting18||paused){lastFrame=now;return true}
 return tickSpeed13(now)
}
function settle56(){
 const m=match56;
 if(!m.running)return;
 m.running=false;
 const record=chaos>ticket13.best;
 sfx('mayhemTimeUp57','button');
 if(record)setTimeout(()=>sfx('mayhemRecord57','win'),215);
 const result={score:Math.round(chaos),goals:run13.goals,hits:run13.hits,combo:run13.combo,hero:crewIndex,counts:m.counts.slice(),done:m.done.slice()};
 setTimeout(()=>host13?.finish(result,ticket13),record?1500:650)
}
// Every venue has its own wind-up target. Models share geometry across the lane.
function model56(a,type,paint){
 const g=new T.Group(),B=cube,C=cyl,L=ball,W=0xfff2d9,K=0x13294e,R=0xf34749,Y=0xffbe1f,A=0x18cdd6,O=0xe27022,white=flat(0xfff7d9);
 const wheel=(x,y,z,r,w,c)=>{let b=C(g,x,y,z,r,w,c,16);b.rotation.x=pi/2;return b};
 function face(y,z,r=.112){for(let k of [-1,1]){L(g,.225*k,y,z,r,K);L(g,.225*k+.022,y+.036,z+r*.8,r*.345,white)}}
 if(type==='star'){
   C(g,0,.12,0,1.04,.224,K,24);C(g,0,.242,0,.91,.071,Y,24);
   C(g,0,.66,0,.117,.967,W,12);
   wheel(0,1.6,0,1.253,.37,K);wheel(0,1.6,.2,1.154,.12,O);wheel(0,1.6,.274,1.056,.08,0x841e43);
   starStamp(g,0,1.6,.327,.906,flat(0xffcf18));starStamp(g,0,1.6,.611,.598,flat(0xffea66));face(1.62,.772,.084);
   for(let i=0;i<12;i++)L(g,1.07*sin(i*pi/6),1.6+1.07*cos(i*pi/6),.316,.063,white)
 }else if(type==='gift'){
   B(g,0,.747,0,1.44,1.47,1.44,paint);B(g,0,1.426,0,1.54,.33,1.54,paint);
   B(g,0,.804,0,.3,1.603,1.571,W);B(g,0,.794,0,1.569,1.615,.282,Y);
   for(let k of [-1,1]){ring(g,k*.236,1.792,0,.231,.089,Y).scale.y=.711;B(g,.424*k,.77,.726,.183,.263,.062,K)}
   L(g,0,1.631,0,.21,Y)
 }else if(type==='tool'||type==='ride'){
   if(type==='tool'){
     B(g,-.27,-.357,0,.36,.77,.35,K).rotation.z=-.31;B(g,.013,.122,0,1.32,.625,.62,paint);
     B(g,-.16,.494,0,.74,.175,.253,K);L(g,-.5,.54,0,.141,W);
     for(let [x,r,t,c] of [[.753,.25,.32,K],[1,.37,.32,paint],[1.21,.22,.12,W]])C(g,x,.14,0,r,t,c,12).rotation.z=pi/2;
     starStamp(g,0,.144,.325,.207,Y)
   }else{
     wheel(0,0,0,.972,.56,K);wheel(0,0,.279,.725,.15,Y);wheel(0,0,.378,.551,.09,K);
     for(let j=0;j<8;j++){B(g,0,0,.446,.11,1.1,.082,W).rotation.z=j*pi/8}
     wheel(0,0,.523,.31,.106,R);wheel(0,0,.597,.151,.071,W)
   }
 }else if(a.id==='home'){
   for(let k of [-1,1]){B(g,.39*k,.235,0,.511,.439,.82,K);B(g,.859*k,.894,0,.412,.768,.691,paint);L(g,.886*k,.648,.291,.267,Y)}
   B(g,0,.827,0,1.21,.98,.878,paint);B(g,0,1.719,0,1.47,.997,1.076,Y);B(g,0,1.728,.537,1.207,.61,.14,K);
   for(let k of [-1,1])L(g,k*.304,1.72,.635,.122,flat(0x7dfeff));
   starStamp(g,0,.807,.457,.292,W);C(g,0,2.33,0,.057,.261,K,9);L(g,0,2.55,0,.183,R)
 }else if(a.id==='yard'){
   C(g,0,.124,0,.67,.218,K,16);B(g,0,.649,0,.291,1.17,.256,0xe7ac67);
   B(g,0,1.586,0,1.32,1.55,.71,paint);C(g,0,2.295,0,.661,.703,paint,24).rotation.x=pi/2;
   B(g,0,1.031,0,1.338,.403,.737,W);B(g,-.468,1.893,.364,.111,.715,.055,W);face(1.659,.381)
 }else if(a.id==='bell'){
   B(g,0,.133,0,1.822,.273,1.822,K);B(g,0,.282,0,1.741,.113,1.742,O);
   for(let j=0;j<5;j++)C(g,0,.522+.397*j,0,.807-.133*j,.398,j%2?W:0xff6129,18,.674-.133*j);
   C(g,0,2.31,0,.193,.192,K,12);L(g,0,2.52,0,.211,flat(0xffe852))
 }else if(a.id==='finch'){
   B(g,0,.94,0,1.48,1.87,1.41,0xc7824c);B(g,0,.969,0,.38,1.92,1.432,0xfcd684);
   B(g,0,1.21,.74,1.219,.83,.074,W);
   for(let j=0;j<3;j++)B(g,-.149,1.351-.147*j,.79,.69,.055,.039,K);
   B(g,.395,1.349,.789,.28,.29,.051,paint);B(g,0,.31,0,1.497,.132,1.434,R)
 }else if(a.id==='aviator'){
   C(g,0,.127,0,.781,.243,K,18);C(g,0,.753,0,.084,1.24,Y,10);C(g,0,1.613,0,.518,1.94,paint,15,.36).rotation.x=pi/2;
   for(let k of [-1,1]){B(g,0,1.58+k*.483,0,2.65,.173,.739,paint);B(g,1.04*k,1.612,0,.081,.892,.094,W)}
   B(g,0,1.606,.986,1.7,.159,.11,K).rotation.z=-.67;L(g,0,1.606,1.08,.233,Y);B(g,0,2.06,-.76,.177,.708,.55,R)
 }else if(a.id==='velvet'){
   C(g,0,.87,0,.641,1.739,R,16,.909);
   for(let j=0;j<8;j++){const h=group(g);h.rotation.y=j*pi*.25;B(h,0,.863,.77,.267,1.667,.096,W).rotation.x=.156}
   C(g,0,1.75,0,.939,.179,Y,24);for(let j=0;j<13;j++)L(g,.626*sin(j*2.4),1.95+.093*sin(j*7),.625*cos(j*2.4),.296,j%2?W:0xffdf81);
   L(g,0,2.17,0,.483,W);wheel(0,.895,.852,.473,.124,0x821033);starStamp(g,0,.9,.918,.341,Y)
 }else if(a.id==='orchard'){
   C(g,0,.93,0,.78,1.841,W,16,.672);C(g,0,.157,0,.882,.295,0xc66a37,16);C(g,0,1.803,0,.847,.273,Y,18);
   C(g,0,2.315,0,.987,.831,paint,16,.061);L(g,0,2.79,0,.137,Y);
   B(g,0,.945,.748,.439,.62,.133,K);wheel(0,1.23,.749,.218,.122,K)
 }else{
   C(g,0,.157,0,1.04,.307,K,16);C(g,0,.724,0,.162,1.254,Y,12);
   wheel(0,1.536,0,1.144,.34,Y);wheel(0,1.536,.209,.971,.141,paint);
   for(let k of [-1,1]){B(g,.267*k,1.587,.357,.165,1.386,.159,W).rotation.z=-.522*k}
   L(g,0,1.441,.424,.25,Y)
 }
 return batch(g)
}
function makeCourse56(m){
 const root=m.root=group(scene),palette=[0xdf3b48,0x24bfb2,0x8a55db,0x3985fb,0xff7d26],templates=new Map();
 const used=[],ground=group(new T.Group());
 function get(kind,color){
   const id=kind+color;
   if(!templates.has(id))templates.set(id,model56(m.map,kind,color));
   return templates.get(id).clone()
 }
 function place(sec,dx,dz,r,h,kind){
   const [name,cx,cy,cz]=sec;
   for(let j=0;j<55;j++){
     const d=1.33*Math.sqrt(j),x=cx+dx+sin(j*2.4)*d,z=cz+dz+cos(j*2.4)*d;
     const y=floorAt(x,cy+.38,z);
     if(abs(y-cy)>.54||used.some(o=>abs(o.y-y)<3&&hypot(o.x-x,o.z-z)<r+o.r+.08))continue;
     if(nearbySurfaces(x,z).some(o=>inside(o,x,z,r)&&o.y1<y+h&&o.y2>y+.36))continue;
     if([[-r,0],[r,0],[0,r],[0,-r]].some(([u,v])=>abs(floorAt(x+u,cy+.48,z+v)-y)>.52))continue;
     if(!underMode&&toys.some(o=>!o.state&&o.center.distanceToSquared(V(x,y+1,z))<(r+o.r)**2))continue;
     used.push({x,y,z,r});return V(x,y+.049,z)
   }
   return null
 }
 const groups=m.stage.sections;
 m.gates=[];
 for(let i=0;i<groups.length;i++){
   const s=groups[i],prev=i?groups[i-1].slice(1):m.stage.spawn;
   const angle=atan2(s[1]-prev[0],s[3]-prev[2]),ux=cos(angle),uz=-sin(angle);
   const here=(u,v,r,h)=>place(s,u*ux-v*uz,u*uz+v*ux,r,h);
   const gate={name:s[0],i,p:V(...s.slice(1)),taken:false};m.gates.push(gate);
   if([0,1,3,5,7].includes(i)){
     const v=i===1||i===5,id=v?m.map.ride:i===3?m.map.extra:m.map.gun;
     const p=here(0,i===0?-4.11:0,1.55,v&&id===4?7.4:v?4:3.14);
     if(p){
       const kind=v?'ride':'tool',color=v?0xffbe12:0x148ded,light=flat(v?0xffea48:0x5ffbff);
       const pad=group(ground,p.x,p.y,p.z);
       cyl(pad,0,.069,0,1.686,.148,0x173052,24);
       cyl(pad,0,.171,0,1.5,.123,color,24);
       ring(pad,0,.23,0,1.316,.088,light).rotation.x=pi/2;
       for(let k=0;k<10;k++)ball(pad,1.525*sin(k*pi*.2),.171,1.525*cos(k*pi*.2),.091,light);
       const item=group(root,p.x,p.y,p.z),model=get(kind,v?0xffbe12:guns[id][2]);
       item.add(model);const tip=group(item,0,3.253,0);
       for(let j of [-1,1])cube(tip,.336*j,0,0,.947,.287,.311,light).rotation.z=.566*j;
       m.pads.push({v,id,p,obj:item,model,used:false,name:s[0],gate})
     }
   }
   function prop(kind,u,v,color,r){
     const p=here(u,v,r,kind==='gift'?2.32:3.1);
     if(!p)return;
     const obj=get(kind,color);
     root.add(obj);obj.position.copy(p);obj.rotation.y=angle+pi;
     const height=kind==='gift'?1.94:kind==='star'?2.7:2.24;
     const o={stage56:true,kind,gate,obj,color,center:p.clone().add(V(0,height*.54,0)),r,h:height,state:0};
     m.items.push(o);m.live.push(o);
     yShade11(obj,0,-.02,0,r*2.5,r*2.5,.4);
   }
   if([2,5,groups.length-1].includes(i))prop('star',0,2.54,0xffce19,1.25);
   for(let [u,v] of [[-2.23,0],[2.23,0],[0,3.12]])prop('prize',u,v,palette[(i+(u<0?1:0))%5],1.11);
   for(let [u,v] of [[-4.45,1.01],[4.45,1.01],[.41,5.29]])prop('gift',u,v,palette[(i+(u<0?3:1))%5],.936)
 }
 root.add(batch(ground));
 fill57(m,used);
 m.first=m.pads.find(o=>!o.v&&o.id===m.map.gun);
 m.handle=m.pads.find(o=>o.v);
}
function targets56(){
 return match56.near57.concat(underMode?nearBugs8():toys)
}
function boom56(p,r,g){
 for(const o of match56.live)if(!o.state&&p.distanceToSquared(o.center)<(r+o.r)**2&&clearLine(p,o.center))pop56(o,g)
}
function pop56(o,g){
 const m=match56;
 if(o.state||!m.running)return;
 const star=o.kind==='star',gift=o.kind==='gift',special=g===m.map.gun;
 o.state=2;o.back=time+(star?999:gift?16:o.type57?15:12);o.obj.visible=false;
 if(o.type57)burst57(m,o,g);
 point(o.value57||(star?420:gift?85:130));hitTime=.131;
 spark(o.center,star?29:o.type57?6:13,o.color,8);
 if(!o.type57||o.kind==='barrel')wave(o.center,star?0xffeb57:o.color,star?4.49:o.type57?6.4:1.82);
 sfx(targetSound57(o,m),star?'star':o.kind==='barrel'?'boom':'pop');
 if(o.kind==='prize')m.counts[0]++;
 if(star)m.counts[1]++;
 if(special)m.counts[2]++;
 if(star)toast('Golden star',m.counts[1]+' of 3',3,1.2);
 for(const [i,[name,total]] of goals56(m.map).entries()){
  if(!m.done[i]&&m.counts[i]>=total){
    const n=[750,1500,1000][i];
    m.done[i]=true;point(n,false);run13.goals++;
    toast('Goal '+run13.goals+' of 3  +'+n,name,6,1.85);sfx('mayhemGoal57','win')
  }
 }
}
function nearPad56(b){
 return !b.used&&abs(player.y-b.p.y)<3.21&&hypot(player.x-b.p.x,player.z-b.p.z)<(b.v?3.74:2.53)
}
function collect56(b){
 if(!nearPad56(b)||!match56.running)return;
 if(b.v){
   stats.rides13|=1<<b.id;boardRide(b.id,true);
   if(!ride||ride.i!==b.id)return;
   toast(rides[b.id].name,'Ram the targets! Tap × to hop off.',4,2)
 }else{
   const firstKit71=!ownsGun13(10);
   stats.tools13|=(1<<b.id)|(7<<10);selectGun(b.id,false);
   toast(guns[b.id][0],firstKit71?crewNames[crewIndex]+' also has 3 signature toys in Gear!':guns[b.id][1],3,firstKit71?2.55:1.7)
 }
 b.used=true;b.obj.visible=false;
 point(125,false);sfx(b.v?'mayhemYellow57':'mayhemBlue57','star');spark(b.p,20,b.v?0xffd220:0x37efff,6)
}
function step56(dt){
 const m=match56;
 if(!m.running)return;
 updateCircuit57(m,dt);
 const moving=ride&&hypot(vel.x,vel.z)>2.1;
 for(const b of m.pads)if(!b.used){
   b.obj.position.y=b.p.y+.162*sin(3.08*time);b.obj.rotation.y=atan2(player.x-b.p.x,player.z-b.p.z);
   b.model.position.y=1.65;b.model.rotation.y=.66*sin(time*2.21);
   if(!b.v&&nearPad56(b))collect56(b)
 }
 for(const o of m.near57){
   if(o.type57)continue;
   if(o.state){
     if(time>o.back&&o.center.distanceToSquared(player)>49){o.state=0;o.obj.visible=true}
     else continue
   }
   const p=o.center;
   if(abs(p.x-player.x)>36||abs(p.z-player.z)>36)continue;
   o.obj.rotation.y=atan2(player.x-p.x,player.z-p.z);
   if(moving&&player.y<p.y+1.62&&player.y>p.y-(ride.i===4?6.89:ride.i===3?5.81:3.15)&&hypot(player.x-p.x,player.z-p.z)<o.r+(ride.i===3||ride.i===4?2.13:1.14))pop56(o,-1)
 }
 // Advance on reaching a landmark, including drive-bys. The chain loops.
 let next=m.gates[m.pick];
 if(player.distanceToSquared(next.p)<100){next.taken=true;m.pick=(m.pick+1)%m.gates.length}
}
function offer56(){
 const m=match56;
 if(!m.running||ride)return null;
 for(const b of m.pads)if(b.v&&!b.used&&abs(player.y-b.p.y)<3.8&&hypot(player.x-b.p.x,player.z-b.p.z)<3.74)
  return {name:'Ride '+rides[b.id].name,act(){collect56(b)}};
 return null
}

function initRace56(){
 setupChain57();
 document.body.classList.add('run56');
 const css=document.createElement('style');css.textContent=`
 .run56 #houseBtn,.run56 #bugbar,.run56 #alarm,.run56 #pouch16,.run56 .tabs,.run56 #tipbar,.run56 #cross18,.run56 #overlay .foot,.run56 #overlay header{display:none!important}
 .run56 #overlay{background:#0c1f4391}
 .run56 #overlay .panel{max-width:680px;border:3px solid #0b1630;border-radius:24px;background:#11234a;color:#fff3d5;height:auto;max-height:94dvh;overflow:hidden}
 .run56 #page{padding:clamp(12px,2.8vh,23px);color:#fff3d5;flex:auto}
 .run56 #page .status56{display:flex;align-items:center;gap:12px;padding-bottom:10px}
 .status56>img{width:clamp(45px,10vh,72px);height:clamp(45px,10vh,72px);background:#64e1ee;border-radius:50%;border:3px solid #0b1836;object-fit:contain}
 .run56 #page h3{font:clamp(21px,5.4vh,33px)/1.13 Lilita;margin:0;color:#fff3dc}
 .run56 #page em{font:900 clamp(12px,2.5vh,15px)/1.2 Nun;text-transform:uppercase;letter-spacing:.08em;color:#81f4e9}
 .run56 #page .status56>b{margin-left:auto;font:clamp(20px,5.2vh,32px) Lilita;color:#ffda31}
 .run56 #page .object56{background:#fff2d5;color:#142349;padding:0 13px;border-radius:14px}
 .object56>div{display:flex;gap:10px;align-items:center;padding:clamp(6px,1.4vh,11px) 0;font:clamp(15px,3.55vh,21px)/1.06 Lilita}
 .object56>div+div{border-top:1px dashed #13254650}.object56 span{margin-left:auto;white-space:nowrap;color:#075268}
 .object56 svg{width:1.25em;height:1.25em;flex-shrink:0}.object56 .won56{color:#006353}
 .run56 #page p{font:900 clamp(13px,2.8vh,16px)/1.32 Nun;color:white;margin:10px 0}
 .run56 #page p b{color:#7eeaff}.run56 #page p strong{color:#ffce42}
 .run56 #page .foot56{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}
 .run56 #page button{font:clamp(16px,3.2vh,21px)/1 Lilita;border:2px solid #0c1a36;box-shadow:0 3px #0b1431;background:#fff3db;color:#102043;min-height:42px;display:flex;align-items:center;justify-content:center;gap:6px;padding:8px 14px;flex:1}
 .run56 #page button.primary56{background:#ffcd29;flex:1.6}.run56 #page button.eq56{background:#7fe7eb}
 .run56 #page button svg{width:30px;height:27px;flex-shrink:0}
 .run56 #page .bag56{display:grid;gap:8px;grid-template-columns:repeat(2,minmax(0,1fr));margin:12px 0}
 .run56 #page .bag56 button{justify-content:flex-start;font-size:17px}
 .run56 #page .bag56 .kitPic{width:36px;height:30px;flex-shrink:0;object-fit:contain}
 .run56 #hud #task{max-width:min(39vw,244px);min-width:min(39vw,220px)}
 .run56 #hud #taskName{font-size:clamp(13px,2.1vw,18px)}
 .run56 #way{pointer-events:none}
 @media(max-width:535px){.run56 #hud #task{max-width:49vw;min-width:46vw}.run56 #page button{font-size:15px;padding:8px}.run56 #page .bag56{grid-template-columns:1fr}.run56 #tr{gap:5px}.run56 #pouch16{display:none!important}}
 @media(max-height:395px){.run56 #page .status56{padding-bottom:6px}.run56 #page p{margin:7px 0}.run56 #page .foot56{margin-top:8px}}
 `;document.head.append(css);
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&match56.running&&!paused&&!ended13)panel56(6);lastFrame=performance.now()})
}
function trail56(){
 const m=match56;if(!m.ready)return null;
 const next=m.gates[m.pick],get=m.first&&!m.first.used&&m.first.p.distanceToSquared(player)<700;
 const toRide=m.handle&&!m.handle.used&&m.handle.p.distanceToSquared(player)<225;
 const point=get?m.first.p:toRide?m.handle.p:next.p;
 $('taskName').textContent=get?gunNames56[m.map.gun]:toRide?rides56[m.map.ride]:next.name;
 $('taskNow').textContent=run13.goals+'/3';
 $('progress').style.width=(run13.goals*100/3)+'%';
 $('task').setAttribute('aria-label','Run goals');
 return player.distanceToSquared(point)>68?point:null
}
function panel56(i,confirm=false){
 const m=match56;
 if(ended13||!m.ready)return;
 paused=true;clearInput();$('hud').style.opacity=.3;$('overlay').hidden=false;
 document.querySelector('.panel').classList.remove('overview','wardrobe');
 const l=m.map,sec=Math.ceil(run13.left),bag=i===1&&m.running,page=$('page');
 function button(action,label,c=''){return '<button data-act="'+action+'" class="'+c+'">'+label+'</button>'}
 const header=`<div class="status56"><img alt="" src="${portraits[id65(crewIndex,crewSkin)]}"><div><em>${l.name} · ${m.running?'Paused':'Mayhem Mode'}</em><h3>${bag?'Your gear':l.title}</h3></div><b>${Math.floor(sec/60)}:${('0'+sec%60).slice(-2)}</b></div>`;
 if(i===7){rackHero65=crewIndex;page.innerHTML=crewPage();page.scrollTop=0;return}
 let body=header;
 if(confirm)body+='<p>Leave this run? Only finished runs count toward your record.</p><div class="foot56">'+button('end56','Leave')+button('play56','Keep playing','primary56')+'</div>';
 else{
  if(bag){
    body+='<div class="bag56">'+guns.map(([name],j)=>ownsGun13(j)?button('gun'+j,gunArt(j)+name,weapon===j?'eq56':''):'').join('')+rides.map((r,j)=>ownsRide13(j)?button('ride'+j,badgeGarage50(j)+(ride===r?'Hop off':r.name),ride===r?'eq56':''):'').join('')+'</div><p>'+(ownsGun13(10)?'Your three signature toys are ready. Collect more gear on the blue and yellow pads.':'Step onto a blue pad to get a weapon and your three signature toys. Yellow pads give you rides.')+'</p>'
  }else{
    body+='<div class="object56">'+goals56(l).map(([name,total],j)=>'<div class="'+(m.done[j]?'won56':'')+'">'+icon('star')+name+'<span>'+(m.done[j]?'✓':m.running?min(m.counts[j],total)+'/'+total:'+'+[750,1500,1000][j])+'</span></div>').join('')+'</div>';
    const next=m.gates[m.pick],v=m.handle;
    body+='<p>'+(m.running?'Next stop · '+next.name+' &nbsp; • &nbsp; '+chaos.toLocaleString('en-US')+' points':'Smash red barrels to set off a chain. Keep hitting for up to 8× points!')+'<br><b>'+gunNames56[l.gun]+' · '+(m.first?.name||'Blue pad')+'</b> &nbsp; <strong>'+rides56[l.ride]+' · '+(v?.name||'Yellow pad')+'</strong></p>'
  }
  body+='<div class="foot56">'+button('leave56','Quit')+button('suits65','Suits')+(m.running?button(bag?'goals56':'bag56',bag?'Goals':'Gear')+button('again56','Retry'):'')+button('play56',m.running?'Resume':'Go!','primary56')+'</div>'
 }
 page.innerHTML=body;page.scrollTop=0
}
function action56(a,j){
 const m=match56;if(!m.ready)return true;
 if(a==='leave56'){if(!m.running)exitToTitle13();else panel56(6,true)}
 else if(a==='end56')exitToTitle13();
 else if(a==='again56'){ended13=paused=true;host13?.retry56(ticket13)}
 else if(a==='bag56')panel56(1);
 else if(a==='goals56')panel56(6);
 else if(a==='play56'){
   if(!m.running){
     if(waiting18)return true;
     m.running=true;clearInput();combo=comboTime=chaos=0;sfx('mayhemGo57','button');toastTime=0;
     $('toast').style.opacity=0;lastUI=-1
   }
   resume()
 }else if(a.startsWith('gun')&&ownsGun13(j)){resume();selectGun(j)}
 else if(a.startsWith('ride')&&ownsRide13(j)){resume();if(ride?.i===j)leaveRide();else boardRide(j,true)}
 return true
}

// Finch Lane from the air. Both yards share one survey, with the centre of
// Orchard End at (0,0). The split paling at (-155,98) meets (271,65.355).
// Only scenery lives outside the fences. Build it as small, independent
// batches of coloured faces with no simulation, textures or collision boxes.
function blockView56(){
 const n=stage50(),old=yardRoot11.userData.block56;
 if(old&&old.userData.n===n)return;
 if(old){
   old.removeFromParent();old.traverse(m=>{if(m.geometry)m.geometry.dispose();if(m.material){m.material.map?.dispose();m.material.dispose()}})
 }
 const next=view56(yardRoot11,'home',n);next.position.set(426,0,-32.645);
 yardRoot11.userData.block56=next
}
function view56(parent,place,n){
 const root=group(parent);root.userData.n=n;root.name='Beyond the cedar';
 const home=place==='home',lane=place==='lane',side=place==='side',R=seed8(side?1764+n:lane?3356:92927);
 const cream=0xffedc4,sun=0xffbc48,sky=0x41778e,leaf=0x498352,red=0xbb493c,blue=0x234768,cedar=0xae6849,wood=0x774237,
   path=0xdec299,shadow=0x608d52,ink=0x373a54,grass=0x8cb85b,S=[-1,1],colours=new Map();
 let pos=[],norm=[],colour=[],ix=[],windows=[],lawns=[];
 // Keep distant mowing lines and speckled green edges in a small repeating
 // texture. Every strip shares one set of world-based UV coordinates.
 function lawn(x,z,w,d,c,y){
   let u=x-w*.5,r=x+w*.5,p=z-d*.5,q=z+d*.5;
   lawns.push(u,y,q,r,y,q,r,y,p,u,y,q,r,y,p,u,y,p)
 }
 function finish(){
   if(windows.length){
     const lightGeo=new T.BufferGeometry();
     lightGeo.setAttribute('position',new T.Float32BufferAttribute(windows,3));
     const mat=new T.MeshBasicMaterial({color:0xffd07e});
     const a=mesh(root,lightGeo,mat);
     a.onBeforeRender=()=>{mat.color.setHex(night?0xffc65b:0xf9deab)}
   }
   if(!lawns.length)return;
   const texR=seed8(9156),size=128;
   const t=tex(size,size,(c,w,h)=>{
     c.fillStyle='#8ab956';c.fillRect(0,0,w,h);
     for(let k=0;k<4;k++){c.fillStyle='#fff3950e';c.fillRect(0,32*k,w,16)}
     for(let j=0;j<48;j++){
       const x=texR()*w,z=texR()*h,r=12*texR()+5;
       for(let i of [-w,0,w])for(let k of [-h,0,h]){
         let a=x+i,b=z+k;if(a< -r||a>w+r||b< -r||b>h+r)continue;
         const g=c.createRadialGradient(a,b,0,a,b,r);g.addColorStop(0,j%2?'#46844b69':'#a6d6687e');g.addColorStop(1,'#88bb5700');
         c.fillStyle=g;c.fillRect(a-r,b-r,r*2,r*2)
       }
     }
     for(let i=0;i<1850;i++){c.fillStyle=i%2?'#32522d31':'#cee86c3c';c.fillRect(texR()*w,texR()*h,2,1.2)}
   });
   t.wrapS=t.wrapT=T.RepeatWrapping;
   const v=[];
   for(let k=0;k<lawns.length;k+=3)v.push(lawns[k]/214,lawns[k+2]/214);
   const g=new T.BufferGeometry();
   g.setAttribute('position',new T.Float32BufferAttribute(lawns,3));
   g.setAttribute('uv',new T.Float32BufferAttribute(v,2));
   g.computeVertexNormals();mesh(root,g,new T.MeshLambertMaterial({map:t}))
 }
 const tone=c=>{
    let k=colours.get(c);
    if(!k){const q=new T.Color(c);k=[q.r,q.g,q.b];colours.set(c,k)}
    return k
 };
 function flush(){
   if(!ix.length)return;
   const geo=new T.BufferGeometry();
   geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
   geo.setAttribute('normal',new T.Float32BufferAttribute(norm,3));
   geo.setAttribute('color',new T.Float32BufferAttribute(colour,3));geo.setIndex(ix);
   geo.computeBoundingSphere();
   mesh(root,geo,new T.MeshLambertMaterial({vertexColors:true}));
   pos=[];norm=[];colour=[];ix=[]
 }
 function face(c,a,b,d,e){
   if(c===0xfac875||c===0xffdc81){
    windows.push(...a,...b,...d);if(e)windows.push(...a,...d,...e);return
   }
   let i=pos.length/3;
   const u=b[0]-a[0],v=b[1]-a[1],w=b[2]-a[2],r=d[0]-a[0],s=d[1]-a[1],t=d[2]-a[2],
     x=v*t-w*s,y=w*r-u*t,z=u*s-v*r,f=1/(Math.sqrt(x*x+y*y+z*z)||1),k=tone(c);
   pos.push(...a,...b,...d);ix.push(i,i+1,i+2);
   if(e){pos.push(...e);ix.push(i,i+2,i+3)}
   for(let j=0;j<(e?4:3);j++){norm.push(x*f,y*f,z*f);colour.push(...k)}
 }
 function flat(x,z,w,d,c,y=-.31){
   const a=x-w/2,b=x+w/2,p=z-d/2,q=z+d/2;
   face(c,[a,y,q],[b,y,q],[b,y,p],[a,y,p])
 }
 function box(x,y,z,w,h,d,c){
   const a=x-w/2,b=x+w/2,p=z-d/2,q=z+d/2,u=y-h/2,v=y+h/2;
   face(c,[a,u,q],[b,u,q],[b,v,q],[a,v,q]);
   face(c,[b,u,p],[a,u,p],[a,v,p],[b,v,p]);
   face(c,[a,u,p],[a,u,q],[a,v,q],[a,v,p]);
   face(c,[b,u,q],[b,u,p],[b,v,p],[b,v,q]);
   flat(x,z,w,d,c,v);
   if(u>1)face(c,[a,u,p],[b,u,p],[b,u,q],[a,u,q])
 }
 function disc(x,y,z,w,d,c,m=10){
   for(let j=0;j<m;j++){let a=tau*j/m,b=tau*(j+1)/m;
    face(c,[x,y,z],[x+w*sin(a),y,z+d*cos(a)],[x+w*sin(b),y,z+d*cos(b)])
   }
 }
 function post(x,y,z,r,h,c,b=r,m=10){
   const f=y+h;
   for(let j=0;j<m;j++){
     const a=tau*j/m,u=tau*(j+1)/m,l=[x+r*sin(a),y,z+r*cos(a)],q=[x+r*sin(u),y,z+r*cos(u)],
       v=[x+b*sin(u),f,z+b*cos(u)],k=[x+b*sin(a),f,z+b*cos(a)];
     face(c,l,q,v,k);face(c,[x,f,z],k,v)
   }
 }
 const small=new T.IcosahedronGeometry(1,0),round=new T.IcosahedronGeometry(1,1);
 function bloom(x,y,z,w,h,d,c,simple=false){
   const p=(simple?small:round).attributes.position,k=tone(c),i=pos.length/3;
   for(let j=0;j<p.count;j++){
     const a=p.getX(j),b=p.getY(j),u=p.getZ(j);
     let shade=1+b*.19+.088*Math.cos(12*a+32*b)*Math.cos(24*u-20*b);
     pos.push(x+w*a,y+h*b,z+d*u);norm.push(a,b,u);colour.push(k[0]*shade,k[1]*shade,k[2]*shade);ix.push(i+j)
   }
 }
 function tree(x,z,r,t=0,far=false){
   const c=[[0x3b8151,0x62a34d,0x92bc51],[0x236f5d,0x458e65,0x70ad5c],[0xb55665,0xe48681,0xffb398],[0x357673,0x35816d,0x59a177]][t];
   disc(x-r*.11,-.213,z,r*.44,r*.315,shadow);
   post(x,-.75,z,r*.056,r*.75,wood,r*.029,6);
   bloom(x,r*.71,z,r*.38,r*.35,r*.35,c[0],far);
   bloom(x-r*.157,r*.771,z+r*.088,r*.255,r*.312,r*.259,c[1],far);
   if(!far)bloom(x+r*.19,r*.718,z-r*.08,r*.25,r*.274,r*.28,c[1],true);
   bloom(x+r*.031,r*.921,z+r*.032,r*.235,r*.252,r*.221,c[2],far)
 }
 function shrubs(x,z,len,axis=false,kind=0){
   const m=Math.max(1,Math.round(len/13));
   for(let i=0;i<m;i++){
     let a=(i+.5-m/2)*len/m,h=6+(i*47%17)*.28;
     bloom(x+(axis?0:a),h*.64,z+(axis?a:0),axis?8:11,h,axis?11:8,
      [leaf,0x76af47,0x49955f,0x80af4d][(i+kind)%4],true)
   }
 }
 function fence(x,z,w,axis=false,h=23){
   const l=axis?1.6:w,d=axis?w:1.6;
   box(x,h*.5-.5,z,l,h+1,d,cedar);
   box(x,h,z,l+.67,1.18,d+.67,0xd89562);
   const m=Math.round(w/29);
   for(let j=0;j<m;j++){
    const a=(j+.46-m/2)*w/m;
    box(x+(axis?0:a),h*.5,z+(axis?a:0),2.63,h+2.2,2.64,0x875038)
   }
 }
 // Recess the gable panels slightly behind the overhanging tiles.
 function roof(x,y,z,w,d,h,tile,wall,pitchX=false){
   if(pitchX){let a=w;w=d;d=a}
   const a=w/2,b=d/2,p=(i,j,k)=>pitchX?[x+k,y+j,z-i]:[x+i,y+j,z+k];
   for(let s of S){
     const v=b+2.8,k=a+3,lip=-2.8*h/b;
     let e=[p(-k,lip,s*v),p(k,lip,s*v),p(k,h,0),p(-k,h,0)];
     if(s<0)e.reverse();face(tile,...e);
     const left=p(-k,lip,s*v),right=p(k,lip,s*v);
     box((left[0]+right[0])/2,y+lip-.68,(left[2]+right[2])/2,pitchX?1.36:2*k,1.73,pitchX?2*k:1.36,cream);
     let j=[p(s*a,0,b),p(s*a,0,-b),p(s*a,h,0)];
     if(s<0)j.reverse();face(wall,...j)
   }
   box(x,y+h,z,pitchX?2.6:w+6.4,1.82,pitchX?w+6.4:2.6,tile)
 }
 function windowPane(x,y,z,t,across=false,k=0,sz=1){
   const a=t*(across?1:0),b=t*(across?0:1),p=(dist,w,h,c)=>box(x+a*dist,y,z+b*dist,across?1:w*sz,h*sz,across?w*sz:1,c);
   p(.28,18,21,cream);p(.99,15.25,18.92,k===0?0xfac875:k===1?0x408092:0x345873);
   p(1.307,.99,18.96,cream);p(1.413,15.31,1.33,cream)
 }
 const palette=[[0xe48662,0x923f49],[0x8ec4b8,0x35516a],[0xf5be73,0x984952],[0xb4829c,0x523e60],[0xeab889,0x506775],[0xda9e5e,0x754457],[0xa9bac0,0x704959]];
 function house(x,z,w,d,h,j,turn=false,trim=true){
   const [wall,tile]=palette[j%7],hi=h>61;
   flat(x-8,z+6,w+29,d+23,shadow,-.239);
   box(x,h/2-.28,z,w,h+.58,d,wall);
   box(x,3.6,z,w+2,8.2,d+2,0xad5b46);box(x,h-.67,z,w+3.1,2.39,d+3.2,cream);
   roof(x,h,z,w,d,Math.min(32,(turn?w:d)*.26),tile,wall,turn);
   box(x+w*.22,h+11.6,z+d*.14,10.4,34.7,11.4,0x964442);
   box(x+w*.22,h+28.6,z+d*.14,12.64,3,13.29,0x60424b);
   for(let s of S){
    if(hi)box(x+s*w*.488,h/2,z,2.52,h,d+1.09,cream);
    for(let r of hi?[.24,.74]:[.49]){
      for(let a of S)windowPane(x+a*w*.284,h*r+1.47,z+s*d*.5,s,false,(j+(r<.5?1:0)+a+2)%4);
      if(trim)windowPane(x+s*w*.5,h*r,z,s,true,1)
    }
    box(x,h-4.5,z+s*.5*d,w+1.2,.91,1.48,0xc27c58)
   }
   if(trim&&h>40){
     const f=z<0?1:-1;
     box(x,16.71,z+f*(d/2+.53),20,34.3,2.11,cream);
     box(x,15.1,z+f*(d/2+1.47),16.7,30.72,1.51,palette[(j+1)%7][1]);
     box(x,24.41,z+f*(d/2+2.25),10,6.84,.59,0xffd47f);
     box(x,35.41,z+f*(d/2+4.32),28,2.23,11,tile);
     flat(x,z+f*(d/2+11),27,24,path,-.124)
   }
 }
 function car(x,z,c){
   flat(x-1,z+.73,68,31,0x4d4b60,-.09);box(x,8.2,z,66,10,28,c);
   box(x-3,16,z,37,10,26,sky);
   box(x-3,21.53,z,38,2.29,27,c);
   for(let k of S){
    box(x-3,16,z+k*13,1.71,9.72,1.08,c);
    for(let m of S)box(x+20*k,5,z+12.9*m,10,10.6,3.62,ink)
   }
 }
 function districtRoad(x,z,w){
   flat(x,z,w,118,0x62677c,-.17);
   for(let s of S){
    flat(x,z+73*s,w,28,0xe5cfa9,-.194);
    flat(x,z+59*s,w,3,cream,-.041);
    for(let k=1;k<w/26;k++)flat(x-w/2+k*26,z+73*s,.91,26,0xb8997d,-.089)
   }
   for(let k=1;k<w/41;k++)flat(x-w/2+k*41,z,24,1.71,0xffce56,.012);
   for(let k=1;k<w/182;k++){
    let u=x-w/2+k*182;
    post(u,-.3,z-65,1.09,39,ink,.69,6);post(u,38.7,z-65,2.87,5.8,0xffdc81,2.33,6);
    post(u,44.53,z-65,3.24,3.18,blue,.69,6)
   }
 }
 function no27(){
   // The pool retains the scale of the player version, as do the treehouse,
   // kitchen threshold, soccer patch and the two dormers over the patio.
   const x=-498,z=260.645;
   flat(x,z,330,94,shadow,-.149);box(x,46.55,z,300,95,76,0xf0ab77);
   for(let a of [4,47,94])box(x,a,z,303,2.15,79,cream);
   for(let y of [3,51])for(let j of [-2,-1,0,1,2]){
     windowPane(x+57*j,y+22,z-38,-1,false,(j+2)%4,1.3);
     if(!(j%2))windowPane(x+150,y+19,z+13*j,1,true,1,.73)
     if(j===-2||j===2)continue;
     box(x+j*95,47,z,3,94,79.32,cream)
   }
   roof(x,95,z,306,82,20,0x743e41,0xb56d45);
   for(let k of [-177,38]){
     const u=k-426;
     box(u,99,z-34,69,11,14,0xf1aa76);
     roof(u,103.5,z-34,73,15,20,0x7f4849,0xe9a572,true);
     box(u,111,z-41.9,12,6,1.03,wood)
   }
   box(-564,109,250.6,13,30,14,0xb25f44);
   box(-564,124,250.6,14,2,15.5,0x714341);
   box(-426,18,z-38.9,23,37,2.3,cream);box(-426,16.8,z-40.2,19,35,1.1,blue);
   for(let j=0;j<10;j++)flat(-516+20*j,187,19.6,69.4,j%2?0xc7895e:0xc18353,-.108);
   for(let j of S){post(-426+j*37,-.4,153,.96,41,wood);shrubs(-426+j*113,183,59,true)}
   flat(-620,145,121,76,0x6dac67,-.19);flat(-620,145,2,76,cream,-.082);
   for(let s of S)box(-620+s*57,8.31,145,8,17.8,27,cream);
   flat(-264,171,51,46,0xfbe1a1,-.094);
   for(let k of S)box(-264+k*24,1.54,171,3,4,47,cedar);
   house(-208,-156,52,40,30,1,false,false);
   flat(-586,-27,242,147,0xe4c290,-.187);
   box(-586,7,-27,228,15,132,cream);box(-586,13.1,-27,228.2,1.47,132.2,0x39a9b7);
   flat(-586,-27,221,125,0x29c2de,14.64);
   for(let j=0;j<22;j++)flat(-685+(j*29%187),j*37%109-82,7+j%19,.63,0x7ee2e7,14.82);
   disc(-514,15.62,-39,9,9,0xf89e56);disc(-514,15.87,-39,5.1,5.1,0x26b5cf);
   box(-487,18.7,-68,59,2,10,blue);
   for(let j of S)box(-483,16.8,-68+j*5,4,4,1.17,cream);
   post(-314,-.78,-136,15,115,wood,8);
   box(-335,65.7,-129,88,4.71,71,wood);
   box(-352,79.5,-140,47.8,23,37.2,0x288791);roof(-352,91,-140,49,42,16,0xbf5138,0xe5a454,true);
   windowPane(-328,80,-140,1,true,1,.6);
   for(let i=0;i<9;i++){
     let u=-375+10*i;
     box(u,72,-94,1.24,10,1.41,cedar)
   }
   box(-335,76,-94,82,1.2,1.4,0xdda168);
   for(let j of S)for(let i=0;i<3;i++)bloom(-318+j*23,120+7*i,-135+19*(i-1),31,28,26,i===2?0x77ab4b:0x3e804a);
   for(let [u,v,k] of [[-198,163,84],[-458,-241,78],[-669,157,81],[-687,-197,93],[-573,-194,76]])tree(u,v,k,1);
   // Vegetable beds, irrigation strips and young lettuces.
   for(let j=0;j<8;j++){
     flat(-426+10*sin(j),78+j*8.83,8,6.23,path,-.05);
     flat(-391+j*13,108-j*1.1,9,5.2,0xe5b473,-.074)
   }
   shrubs(-283,34,137,true);shrubs(-243,147,47);
   for(let j=0;j<3;j++){
     let z=28+j*21;flat(-316,z,68,16,wood,-.133);
     for(let k=0;k<7;k++)bloom(-344+9*k,3,z,5,5.91,5,k%2?0x6aaf3f:0x95c452,true)
   }
 }
 function no29(){
   flat(0,-32,122,123,0xd6a981,-.139);disc(0,-.038,-34,57,50,0x39a8bf,18);
   house(44,205,144,79,48,0);
   fence(0,-165,307);fence(155,0,330,true,29);fence(-92,165,128);
   box(135,11,165,31,23,1.91,0x257762);
   post(135,9,166,3.09,4,cream);flat(135,123,22,85,path,-.148);
   const sand=n===1?0xb78058:n<4?0xd9996f:0xe3b478;
   function tower(x,z,r,h,flag=true){
     post(x,-.2,z,r,h,sand);post(x,h-3,z,r*1.09,3.11,cream);
     post(x,h,z,r*1.15,r*2.07,blue,.24,12);
     if(flag){post(x,h+r*2,z,.36,7,sun);box(x+2.82,h+r*2+5.11,z,5.8,2.82,.76,red)}
     box(x-r, h-8,z,1,5,2.83,blue)
   }
   const w=[0,43,56,81,81,81][n],d=[0,45,51,66,66,66][n],h=[0,11,18,26,26,26][n];
   box(0,h/2,-d/2,w,h,d,sand);
   box(0,h-.44,-d/2,w+1.81,1.2,d+1.34,cream);
   for(let i of S)for(let k of S)tower(i*(w/2-4),-d/2+k*(d/2-6),n<3?4:7,n<3?h+2:h+6,n>1);
   for(let j of S)for(let k=0;k<4;k++)box(j*(w/2),n===1?7.37:8,-10-d*.17*k,.99,6,3.45,0x4b8686);
   box(0,8,.73,16,16,1.61,blue);box(0,8,1.59,6,6,.46,red);
   if(n>=2)tower(0,n<3?-32:-48,9,n>=3?55:29);
   if(n>=3)roof(0,27,-32,43,31,10,0x326097,sand);
   if(n>=4){
     for(let s of S){
       box(s*30,33,-38,14,13,38,sand);roof(s*30,40,-38,15,38,6,0x267687,sand,true);
       tower(s*30,-25,6,49);
       box(-91,4,-39+s*29,77,8,1.74,sand);box(-91+s*38,4,-39,1.81,8,59,sand);
       for(let j=0;j<13;j++)box(-126+j*5.82,9,-39+s*29,4,2.48,2,cream);
       box(-91+s*29,5,-44,19,11,27,sand);roof(-91+s*29,11,-44,19,27,4,blue,sand,true)
     }
     flat(-91,-39,77,59,0xcc8256,-.083);
     for(let j=0;j<7;j++)flat(-91,-62+8*j,76,3,0xdf9b68,.022);
     disc(-91,.125,-39,9,9,0x37bada);post(-91,0,-39,2.5,6.1,sun);
     box(-48,4,-15,16,8.51,7,sand);box(-48,9,-15,16,1,7,blue);
     box(52,6,-11,25,12,23,sand);roof(52,12,-11,25,23,5,blue,sand);
     box(-3,37,-67,38,4,33,wood);
     if(n===5){
      box(-28,39,-75,51,1.3,8,wood);box(-52,39.119,-66,13,1.38,26.6,cream);
      box(102,11,-32,84,22,64,sand);roof(102,22,-32,85,64,15,blue,sand);
      for(let k of S)tower(134,-34+23*k,8,40)
     }
   }
   for(let [u,v,k] of [[n>3?-129:-111,n>3?32:9,58],[101,47,69],[-101,-123,78],[-83,124,64],[109,-97,80]])tree(u,v,k,1);
   shrubs(-145,-44,160,true);shrubs(-47,-152,146);
   flat(0,71,12,117,path,-.11);
   flat(14,116,65,12,path,-.09);
   flat(42,131,12,36,path,-.06);
   for(let i=0;i<14;i++)bloom(-140+i*19.6,3,-144,10,5.7,9,i%2?0x7e9739:leaf,true);
   box(-53,7,101,21,7,11,red);box(-53,10,101,21.57,1.12,12,cream);
   for(let s of S)for(let k of S)box(-53+s*7,3,101+k*5.31,6,6,2,blue)
 }
 function outskirts(){
   // A watershed and distant ridge, followed by individually fenced lots.
   for(let j=0;j<21;j++){
    const a=j*tau/21,r=196+R()*98;
    bloom(-290+1144*cos(a),-13,793*sin(a),r*1.58,128+R()*114,r*1.09,j%2?0x518b8e:0x5596a1)
   }
   for(let j=0;j<49;j++){
    const a=j*tau/49,x=-290+1005*cos(a),z=651*sin(a);
    if(x< -743||x>491||Math.abs(z)>601)tree(x,z,86+R()*72,j%3?1:0,true)
   }
   flush();
   for(let k=0;k<7;k++){
     const x=-744+185*k,z=-408+42*sin(k*1.2),h=55+29*(k%2)+9*R();
     house(x,z,121+k%3*8,89,h,k+2,k%3===0,false);
     flat(x,z+80,21,72,path,-.132);
     fence(x+91,-353,212,true,21);
     shrubs(x-6,-284,59);
     tree(x-52,-317+21*cos(k*2),77+R()*49,k%4);
     tree(x+73,z-28,99+R()*29,1,true)
   }
   flush();
   for(let k=0;k<8;k++){
    const x=-878+178*k;
    house(x,548+16*sin(k*2),114,93,51+31*(k%3===1),k,k%2===0,false);
    flat(x,477,16,86,path,-.107);
    tree(x-63,489,71+34*R(),k%4);
    shrubs(x+47,468,47)
   }
   flush();
   for(let s of S){
    const x=s>0?295:-894;
    for(let j=0;j<3;j++){
     const z=-169+j*208;
     house(x,z,98,131,64+(j%2)*19,j+(s===1?3:6),j%2===0);
     tree(x+s*59,z+51,89+R()*33,j%2?1:2);
     shrubs(x-s*68,z,72,true);
     fence(x,z+99,239,false,22);
     tree(x-s*75,z-49,68+R()*41,(j+1)%2)
    }
    flush()
   }
   districtRoad(-277,395,1781);
   for(let k=0;k<6;k++){
    const x=-920+283*k;
    car(x,395+(k%2?1:-1)*38,palette[k+1][0]);
    for(let i=0;i<8;i++)flat(x+85,348+i*13,22,6,cream,-.076)
   }
   flat(135,236,21,144,path,-.08);
   flat(-490,314,25,39,path,.041);
   shrubs(-9,295,145);shrubs(-662,291,88);shrubs(-299,274,66);
   for(let [x,z] of [[-688,297],[-295,272],[-92,275],[179,274],[301,293],[-786,256]]){
     tree(x,z,91,0);box(x+26,7.86,301,2.31,16.76,2.28,cream);box(x+26,17.14,301,8,5,6,red)
   }
   flush()
 }
 if(lane){
   // Keep the bridge to Buttercup and both lawns complete when one block
   // unloads. The apron stops at the fence and cannot cover the storm drain.
   for(let s of S){
     lawn(570,s*911,4570,1310,grass,-1.63);
     flat(570,446*s,3190,46,path,-.092);
     flat(570,498*s,3190,55,0x727786,-.103);
     for(let j=-13;j<14;j++)flat(570+j*106,498*s,32,2.47,cream,.018);
     for(let j=-10;j<=10;j++){
       const x=570+140*j;
       tree(x+16,537*s,87+34*R(),j%3?1:0,true);
       if(j%4===0)car(x,505*s,palette[(12+j)%7][0])
     }
     for(let j=0;j<8;j++){
       const x=711+123*j;
       flat(x,299*s,12.3,77,path,.113);shrubs(x+25,272*s,57)
     }
     for(let j=-4;j<=3;j++){
       const x=29+164*j;
       flat(x,320*s,16,124,path,.12);shrubs(x+39,273*s,69)
     }
     flush()
   }
   for(let s of S){
    const x=570+s*1596;
    lawn(x,0,1100,512,0x79aa52,-3.41);
    for(let j=0;j<3;j++)tree(570+s*(1151+64*j),176,104,0,true);
    flat(x,0,1100,119,0x696679,-3.16);
    for(let j=0;j<14;j++)flat(570+s*(1221+j*47),0,18,2,cream,-2.97)
   }
 }else if(side){
   lawn(0,-612,1460,412,0x83b953,-1.93);
   for(let j=-3;j<=3;j++)bloom(j*165,-8,-524,142,136+R()*94,96,0x60999e,true);
   for(let s of S){
    lawn(422*s,-246,545,329,0x7bac55,-1.58);
    shrubs(171*s,-230,98,true);
    for(let j=0;j<4;j++){
     tree((184+j*47)*s,-154-j*13,56+R()*26,1,true);
     flat(s*(171+j*11),-226,9,144,j%2?0x90b65a:0x9ac158,-.47)
    }
    house(219*s,-258,72,77,55,3+(s===1?1:0),false,true);
    for(let j=-2;j<3;j++)bloom(463*s,-16,-198+j*169,97,121+R()*54,147,0x439179,true)
   }
 }else{
   // Leave a cutout beneath No. 27's pool. The rest of the apron always
   // reaches behind the four fence runs, including directly below a camera.
   if(home){
     lawn(-451,-725,3016,914,grass,-.423);
     lawn(-451,704,3016,963,grass,-.423);
     lawn(439,-22.5,1190,491,grass,-.423);
     lawn(-1351,-22.5,1210,491,grass,-.423)
   }else lawn(-290,0,2910,2250,grass,-.423);
   outskirts();
   if(home)no29();else no27();
   flush();
   if(!home){fence(-458,-269,577,false,26);fence(-747,-22,491,true,29)}
   for(let j=0;j<9;j++){
     tree(-711+j*65,-294,61+28*R(),j%3?1:2,true)
   }
   shrubs(204,16,214,true);
   box(59,16,-220,73,33,45,0xe29760);roof(59,32.5,-220,74,46,15,0x427375,0xc47054);
   windowPane(41,19,-197,1,false,1,.82);
   box(74,13,-196,14,27,2,cream);box(74,12,-195,12,24,1.48,blue);
   shrubs(-52,-181,118);shrubs(-105,227,82,true);
   for(let j=0;j<6;j++)flat(-140+j*32,-224,27,56,j%2?0x72a447:0x7faf4c,-.16);
   shrubs(142,-219,62,true);
   if(!home){
     fence(-697,224,97,false,27);fence(-251.5,224,193,false,27);
     for(let j=0;j<5;j++)tree(-701+106*j,-256,77+14*R(),1,true);
     shrubs(-184,-36,146,true)
   }
 }
 flush();finish();small.dispose();round.dispose();
 return root
}

// Smash Circuit. Targets share one draw per mold and a single soft shadow pass.
const chainWindow57=3.25;
function multi57(n){return n>=65?8:n>=45?7:n>=30?6:n>=20?5:n>=12?4:n>=6?3:n>=3?2:1}
const hitIDs57={home:'robot57',yard:'popsicle57',bell:'pylon57',finch:'parcel57',aviator:'plane57',velvet:'popcorn57',orchard:'turret57',keep:'shield57',gift:'gift57',star:'mayhemGold57',brick:'brick57',block:'block57',bin:'trashBin57',can:'sodaCan57',barrel:'blastBarrel57',biter:'windUpBiter57',pin:'bowlingPin57',tile:'domino57'};
function targetSound57(o,m){return hitIDs57[o.kind==='prize'?m.map.id:o.kind]||'pop57'}
function setupChain57(){
 const el=document.createElement('div');el.id='chain57';el.hidden=true;
 el.innerHTML='<strong id="boost57"></strong><div><span id="count57"></span><i><b id="fuse57"></b></i></div>';
 $('scoreRow').after(el);
 const css=document.createElement('style');css.textContent=`
 .run56 #combo{display:none!important}
 .run56 #chain57:not([hidden]){display:flex;align-items:center;gap:7px;margin-top:4px;align-self:flex-start;width:fit-content;pointer-events:none;transform:rotate(-2deg);background:#101d3b;border:2px solid #101d3b;border-radius:11px;padding:1px 9px 1px 1px;color:#fff3df;font:16px/1 Lilita;box-shadow:0 2px 0 #101d3b66}
 #chain57 strong{background:var(--chain-color,#ffcd19);color:#101d3b;font:25px/1 Lilita;padding:4px 8px;border-radius:8px;letter-spacing:-.05em}
 #chain57 i{display:block;width:84px;background:#536182;border-radius:99px;height:5px;margin-top:4px}
 #chain57 b{display:block;height:100%;width:100%;background:var(--chain-color,#ffcd19);transform-origin:left;border-radius:99px}
 @media(max-height:450px),(max-width:440px){.run56 #chain57:not([hidden]){font-size:14px;margin-top:1px}#chain57 strong{font-size:21px}#chain57 i{width:72px}}
 `;document.head.append(css);match56.chainEl=el
}
function chainUI57(){
 const m=match56,el=m.chainEl;
 if(!el)return;
 if(comboTime<=0||!combo){el.hidden=true;m.lastChain=0;return}
 el.hidden=false;
 if(m.lastChain!==combo){
   const n=multi57(combo);
   if(multi57(m.lastChain||0)<n)el.animate?.([{scale:1},{scale:1.18,offset:.36},{scale:1}],{duration:220});
   m.lastChain=combo;$('count57').textContent=combo+(combo===1?' hit':' hits');$('boost57').textContent=n+'×';
   el.style.setProperty('--chain-color',n>=8?'#ff7662':n>=5?'#ffce1f':n>=3?'#8eff73':'#68edff')
 }
 $('fuse57').style.transform='scaleX('+max(0,comboTime/chainWindow57)+')'
}
function mold57(kind,c){
 const g=new T.Group(),B=(...a)=>cube(g,...a),C=(...a)=>cyl(g,...a),L=(...a)=>ball(g,...a);
 const ink=0x16223e,cream=0xffefc6,ruby=0xf62c4d,gold=0xffc426,mint=0x43ecd7,steel=0x678199,silver=0xc1dbde;
 switch(kind){
 case 'block':{
   B(0,.652,0,1.33,1.29,1.33,c);
   for(let k of [-1,1]){
     for(let j of [-1,1])C(k*.333,1.365,j*.333,.188,.14,c,9);
     B(0,.662,k*.669,1.126,1.078,.038,cream);
     B(0,.66,k*.696,.618,.616,.041,c).rotation.z=.785;
     B(0,.66,k*.728,.239,.239,.028,cream).rotation.z=.785;
     B(k*.668,.654,0,.052,1.076,1.08,cream);B(k*.707,.654,0,.042,.623,.623,c)
   }
   break
 }
 case 'brick':{
   B(0,.375,0,1.715,.747,.886,c);
   for(let j of [-1,1]){
     B(0,.383,j*.444,1.48,.52,.027,c);
     for(let k of [-1,1])B(.404*k,.392,j*.472,.39,.11,.041,cream).rotation.z=.41
   }
   for(let j of [-1,0,1])C(j*.51,.794,0,.164,.119,c,8);
   break
 }
 case 'bin':{
   C(0,.88,0,.879,1.654,steel,12,.752);
   for(let j=0;j<10;j++){let a=j*pi*.2;const b=B(.818*sin(a),.917,.818*cos(a),.079,1.28,.089,silver);b.rotation.y=a}
   C(0,.09,0,.808,.16,ink,14);C(0,1.64,0,.968,.175,ink,14);
   const lid=group(g,0,2.021,0);lid.rotation.z=-.34;
   cyl(lid,0,0,0,.985,.15,silver,14);cube(lid,0,.138,0,.483,.187,.167,ink);
   L(-.245,1.824,.37,.39,cream);L(.49,1.825,.129,.305,c);
   B(0,1,.879,.792,.67,.061,gold);B(0,1,.917,.175,.43,.036,ink).rotation.z=-.59;
   break
 }
 case 'can':{
   C(0,.618,0,.439,1.147,c,10);for(const y of [.088,1.162])C(0,y,0,.445,.126,silver,10);
   C(0,.335,0,.446,.097,cream,10);B(0,1.24,0,.16,.042,.283,ink);
   for(let j of [-1,1])B(0,.785,j*.428,.411,.422,.052,cream).rotation.z=.78;
   break
 }
 case 'barrel':{
   C(0,.96,0,.845,1.866,ruby,14);
   for(const y of [.118,.405,1.51,1.847])C(0,y,0,.893,.141,y<.18||y>1.62?ink:gold,14);
   C(0,2.01,0,.385,.201,ink,9);L(0,2.173,0,.253,gold);
   for(let i=0;i<4;i++){
     const plate=group(g);plate.rotation.y=i*pi/2;
     cube(plate,0,.963,.852,.709,.709,.064,cream).rotation.z=.7854;
     cube(plate,0,1.079,.901,.149,.445,.057,ink);
     cube(plate,0,.729,.9,.15,.139,.054,ink)
   }
   break
 }
 case 'pin':{
   C(0,.355,0,.558,.708,cream,12,.436);C(0,1.014,0,.241,.614,cream,12,.558);
   C(0,1.537,0,.229,.442,ruby,12);C(0,1.537,0,.235,.102,cream,12);
   C(0,1.858,0,.344,.206,cream,12,.225);C(0,2.039,0,.326,.156,cream,12,.344);C(0,2.187,0,.168,.145,cream,12,.326);
   break
 }
 case 'tile':{
   B(0,1.074,0,1.065,2.148,.452,c);
   for(let j of [-1,1]){
     B(0,1.07,j*.231,.961,.047,.024,cream);
     for(let [x,y] of [[0,.529],[-.233,1.39],[0,1.614],[.233,1.839]])B(x,y,j*.234,.167,.166,.034,cream)
   }
   break
 }
 case 'biter':{
   // A wind-up tin jaw. The whole toy springs forward on its rear rollers.
   for(let k of [-1,1]){
     C(k*.624,.307,0,.307,.254,ink,10).rotation.z=pi/2;
     C(k*.764,.307,0,.154,.042,gold,9).rotation.z=pi/2;
     B(k*.878,.89,0,.225,.51,.481,gold);
   }
   B(0,.556,0,1.484,.402,1.305,c);B(0,.94,0,1.376,.748,1.21,ink);
   B(0,1.397,0,1.643,.656,1.36,c);B(0,1.452,.681,1.48,.418,.13,ink);
   for(let k of [-1,1])B(k*.34,1.44,.767,.386,.125,.077,0xff432c).rotation.z=k*.273;
   for(let j=0;j<5;j++)B((j-2)*.247,j%2?.863:1.017,.662,.219,.257,.18,cream);
   C(0,1.896,0,.069,.373,gold,9);B(0,2.05,0,.535,.087,.124,gold);
   for(let k of [-1,1]){B(k*.337,2.07,0,.432,.424,.19,gold);B(k*.337,2.07,0,.174,.184,.202,ink)}
   break
 }
 }
 return batch(g).children[0]
}
function fill57(m,used){
 const types={
  block:[.842,1.445,48,[0x12aba8,0x2586ea,0xffaa16,0xef395a]],
  brick:[.865,.883,38,[0xf55e42,0xffad25,0x358be1]],
  pin:[.583,2.282,55,[0xffefe8]],
  tile:[.583,2.15,52,[0x7345cf,0x1e9bbf]],
  bin:[.987,2.45,92,[0x59e7d0]],can:[.447,1.273,42,[0xef2848,0x1797c9]],
  biter:[.965,2.25,235,[0x9336db]],barrel:[.899,2.39,115,[0xfe4150]]
 };
 m.batches57=new Map();m.debris57=[];m.near57=[];
 const rng=(()=>{let n=273871+m.map.ix*591;return ()=>((n=Math.imul(n,1664525)+1013904223|0)>>>0)/4294967296})();
 const spawn=m.stage.spawn,legs=m.stage.sections;
 const zones=new Map();
 const key=(x,z)=>Math.floor(x/7)*5000+Math.floor(z/7);
 function insert(o){const k=key(o.x,o.z);if(!zones.has(k))zones.set(k,[]);zones.get(k).push(o)}
 used.forEach(insert);insert({x:spawn[0],y:spawn[1],z:spawn[2],r:4.12});
 for(const b of m.pads)insert({...b.p,r:2.45});
 function fit(x,y,z,r,h){
   const f=floorAt(x,y+.5,z);if(abs(f-y)>.6)return;
   for(let u=-7;u<=7;u+=7)for(let v=-7;v<=7;v+=7){
     const a=zones.get(key(x+u,z+v));if(a)for(const t of a)if(abs(t.y-f)<3&&(t.x-x)**2+(t.z-z)**2<(r+t.r+.074)**2)return
   }
   if(nearbySurfaces(x,z).some(o=>inside(o,x,z,r)&&o.y1<f+h&&o.y2>f+.266))return;
   if(abs(floorAt(x-r,f+.4,z)-f)>.31||abs(floorAt(x+r,f+.4,z)-f)>.31||abs(floorAt(x,f+.4,z-r)-f)>.31||abs(floorAt(x,f+.4,z+r)-f)>.31)return;
   if(!underMode&&toys.some(o=>!o.state&&(o.center.x-x)**2+(o.center.z-z)**2<(o.r+r)**2&&abs(o.center.y-f)<2.77))return;
   insert({x,y:f,z,r});return V(x,f+.045,z)
 }
 function put(kind,p,rot,bunch,tint=0,above=0){
   const [r,h,value57,paints]=types[kind],color=paints[tint%paints.length],id=kind+color;
   if(!m.batches57.has(id))m.batches57.set(id,{kind,color,all:[]});
   const list=m.batches57.get(id);
   let obj=new T.Object3D();obj.position.copy(p);obj.position.y+=above;obj.rotation.y=rot;
   const o={stage56:true,type57:true,kind,obj,color,r,h,value57,state:0,bunch,above,home:p,center:obj.position.clone().add(V(0,h*.49,0)),seed:rng()*6.28};
   if(kind==='biter'){o.cool=1.1+rng()*2;o.charge=0;o.brain={hunting:true}}
   if(bunch)bunch.push(o);
   list.all.push(o);m.live.push(o)
 }
 function pile(t,x,y,z,rot,d){
   const bunch=[],ux=cos(rot),uz=-sin(rot),fx=sin(rot),fz=cos(rot);
   const columns=t==='brick'?5:t==='tile'?6:t==='pin'?3:t==='can'?3:1;
   const rows=t==='brick'?3:t==='block'?2+(d%2):t==='can'?2:1;
   for(let i=0;i<columns;i++){
     let u=(i-(columns-1)*.5)*(t==='brick'?1.835:t==='can'?1.05:1.41);
     let v=0;
     if(t==='tile'){v=u;u=sin(i*.72)*.58}
     if(t==='pin')v=-abs(u)*.76;
     let at=fit(x+ux*u+fx*v,y,z+uz*u+fz*v,types[t][0],types[t][1]*rows);
     if(!at)continue;
     for(let j=0;j<rows;j++)put(t,at,rot,bunch,d+i+j,j*(t==='brick'?.879:t==='block'?1.442:1.255));
     if(t==='pin'&&i===1)for(let sign of [-1,1]){
       let p=fit(x+sign*ux*.722+fx*1.23,y,z+sign*uz*.722+fz*1.23,.585,2.31);
       if(p)put(t,p,rot,bunch)
     }
   }
   return bunch.length
 }
 const mixes=['pin','can','block','tile','bin','block','barrel','biter','pin','block','brick','barrel','can','biter'];
 // Keep the central sightline to the pads. Fill the banks with targets, then
 // cross the lane with destructible barriers and rows of falling dominoes.
 const drops=[];
 const kinds57=i=>['block','pin','can','tile','block','tile','pin','bin'][i];
 for(let k=0;k<legs.length;k++){
   const [name,x,y,z]=legs[k],[lx,ly,lz]=k?legs[k-1].slice(1):spawn;
   const angle=atan2(lx-x,lz-z),ux=cos(angle),uz=-sin(angle),fx=sin(angle),fz=cos(angle);
   function plan(t,u,v=0,alt=y,r=angle){drops.push([t,x+u*ux+v*fx,alt,z+u*uz+v*fz,r,drops.length])}
   const len=hypot(x-lx,z-lz);
   // Each stop has an obvious splash target and a pair of roaming clockwork pests.
   for(let j of [-1,1]){
     plan('block',j*4.34,2.81);
     plan('barrel',j*6.85,1);
     plan('biter',j*7.21,-3.33);
     plan(k%2?'can':'pin',j*7.55,4.6);
     plan('bin',j*9.67,1.92);
     plan('block',j*3.42,-4.43)
   }
   if(k===0){
     // Distinct displays on the approach with a clear chute to the gun.
     const start=['tile','can','pin','block','tile','bin','can','block'][m.map.ix];
     for(const sign of [-1,1]){
       plan(start,sign*10.71,-3.72);
       plan('barrel',sign*11.9,-5.51);
       plan(kinds57(m.map.ix),sign*5.62,-6.3)
     }
     continue
   }
   const sections=max(2,Math.round(len/6.34));
   for(let i=1;i<sections;i++){
     const f=i/sections,v=f*len,alt=y+f*(ly-y);
     const t=i===Math.floor(sections/2)?'brick':mixes[(i+k*9+m.map.ix)%mixes.length];
     if(v<6.15||len-v<6.15)continue;
     plan(t,t==='brick'?0:1.61*sin(i+k),v,alt);
     if(t==='brick')plan('barrel',0,v+2.08,alt);
     for(const j of [-1,1])plan(mixes[(k*7+i*5+(j+1)*2)%mixes.length],j*(6.3+rng()*1.84),v,alt)
   }
 }
 // Reserve the big set pieces first. Smaller targets fit in the gaps.
 for(const [t,x,y,z,r,i] of drops.sort((a,b)=>(b[0]==='brick')-(a[0]==='brick')))pile(t,x,y,z,r,i);
 // Scatter clusters beyond the race line to reward a detour into open spaces.
 for(let k=0;k<legs.length;k++){
   const [name,x,y,z]=legs[k];
   for(let n=0;n<17;n++){
     const ring=(n<10?14.5:26)+rng()*7,dir=n*2.39996+3.5*k;
     const u=x+ring*sin(dir),v=z+ring*cos(dir);
     if(m.map.id==='home'&&(abs(u)>136||v<48||v>209))continue;
     if(m.map.id==='keep'&&(abs(u-6000)>111||abs(v-6000)>29))continue;
     if(m.map.id==='orchard'&&(abs(u-6000)>147||abs(v-6000)>149))continue;
     if(m.map.id==='finch'&&abs(v-6000)>98)continue;
     if(!clearLine(V(x,y+1.28,z),V(u,y+1.3,v)))continue;
     const kind=mixes[Math.floor(rng()*mixes.length)];
     pile(kind,u,y,v,dir+pi,n+k)
   }
 }
 // Off-route rooms, park, side paths and roof. Centers use actual playable floors.
 const detours={
   home:[[0,0,25],[-120,0,34],[-68,0,34],[55,0,35],[113,0,34],[70,-48,88],[-117,-48,84],[-66,-48,82],[6,-48,181]],
   yard:[[-136,0,14],[145,0,14],[82,0,95],[-216,0,61],[73,68,-138],[6,0,134],[139,0,-104]],
   finch:[[240,.22,-168],[316,0,115],[-200,.07,-82],[-225,.07,82],[171,.07,-82],[-95,.07,82],[246,.07,82],[-119,-2.2,0],[124,-2.2,0]],
   orchard:[[-88,0,91],[-72,0,-54],[80,0,-47],[104,0,-107],[-90,0,-107],[27,0,132],[-22,0,-101]],
   keep:[[0,0,-15],[31,0,-6],[-22,0,-13],[-65,.14,5],[66,0,-6]],
   bell:[[-66,0,-32],[-68,0,-80],[18,0,7],[-95,0,22],[42,0,-28]],
   aviator:[[-91,0,57],[-67,0,10],[3,0,69],[81,0,62],[28,0,-32]],
   velvet:[[-90,0,-15],[6,0,4],[24,0,-91],[77,0,-80],[-39,0,12]]
 };
 for(const [x,y,z] of detours[m.map.id]){
   const off=m.map.id==='home'?0:m.map.id==='yard'?3000:6000;
   const cx=x+off,cz=z+off;
   if(abs(floorAt(cx,y+.42,cz)-y)>.64||nearbySurfaces(cx,cz).some(o=>inside(o,cx,cz,.52)&&o.y1<y+1.82&&o.y2>y+.33))continue;
   for(let j=0;j<12;j++){
     const a=j*2.4,dist=5+1.16*j;
     const u=cx+sin(a)*dist,v=cz+cos(a)*dist;
     if(!clearLine(V(cx,y+1.16,cz),V(u,y+1.16,v)))continue;
     pile(['barrel','biter','block','tile','can','bin','biter','brick','block','pin','barrel','pin'][j],u,y,v,a,j)
   }
 }
 function sprites(mesh,n){
   const a=new T.InstancedMesh(mesh.geometry,mesh.material,n);
   a.instanceMatrix.setUsage(T.DynamicDrawUsage);a.frustumCulled=false;a.count=0;m.root.add(a);return a
 }
 for(const b of m.batches57.values())b.mesh=sprites(mold57(b.kind,b.color),b.all.length);
 m.shade57=sprites(yShade11(new T.Group(),0,0,0,1,1,.4),m.live.length);
 m.bits57=sprites(new T.Mesh(new T.BoxGeometry(1,1,1),new T.MeshLambertMaterial()),126);
 m.bits57.setColorAt(0,new T.Color(0xffc328));m.pose57=new T.Object3D();m.clip57=new T.Frustum();m.mat57=new T.Matrix4();m.ball57=new T.Sphere(V(),3.5);
 m.live.forEach(o=>{if(o.center.distanceToSquared(player)<128**2)m.near57.push(o)});
 drawCircuit57(m)
}
function drawCircuit57(m){
 if(!m.batches57)return;
 const shadow=m.shade57,pose=m.pose57;
 camera.updateMatrixWorld();
 m.clip57.setFromProjectionMatrix(m.mat57.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
 shadow.count=0;
 for(const b of m.batches57.values()){
   const mesh=b.mesh;mesh.count=0;
   for(const o of b.all){
     if(o.state||o.center.distanceToSquared(player)>128**2)continue;
     m.ball57.center.copy(o.center);if(!m.clip57.intersectsSphere(m.ball57))continue;
     o.obj.updateMatrix();mesh.setMatrixAt(mesh.count++,o.obj.matrix);
     if(!o.above){
       const s=o.r*2.43,f=o.obj.position;
       pose.position.set(f.x,o.home.y+.031,f.z);pose.rotation.set(-pi/2,0,0);pose.scale.set(s,s,1);
       pose.updateMatrix();shadow.setMatrixAt(shadow.count++,pose.matrix)
     }
   }
   mesh.visible=mesh.count>0;if(mesh.visible)mesh.instanceMatrix.needsUpdate=true
 }
 shadow.visible=shadow.count>0;shadow.instanceMatrix.needsUpdate=true;
 const bits=m.bits57;bits.count=0;
 for(let b of m.debris57){
   pose.position.copy(b.p);pose.rotation.set(b.age*b.spin,b.seed+b.age*6,b.age*4);
   const s=b.sz*min(1,b.life*3);
   pose.scale.set(s,s*.77,s*1.51);pose.updateMatrix();
   bits.setColorAt(bits.count,b.color);bits.setMatrixAt(bits.count++,pose.matrix)
 }
 bits.visible=bits.count>0;bits.instanceMatrix.needsUpdate=bits.instanceColor.needsUpdate=true
}
function burst57(m,o,g){
 const p=o.center;
 // Short, staggered propagation makes a stack fall in the direction it was hit.
 if(o.kind==='barrel'){
   for(const q of m.live)if(q!==o&&!q.state&&!q.break57&&p.distanceToSquared(q.center)<(7+q.r)**2&&clearLine(p,q.center)){
      q.break57=time+.052+p.distanceTo(q.center)*.023;q.via57=g
   }
   if(player.distanceToSquared(p)<144)shake=max(shake,.128)
 }else if(o.bunch.length>1){
   for(const q of o.bunch)if(q!==o&&!q.state&&!q.break57){
     const d=p.distanceTo(q.center);
     if((o.kind==='brick'||o.kind==='tile')&&d>2.2)continue;
     q.break57=time+.024+d*(o.kind==='tile'?.078:.039);q.via57=g
   }
 }
 o.break57=0;
 const color=new T.Color(o.color),n=o.kind==='brick'?3:o.kind==='biter'||o.kind==='barrel'?9:5;
 for(let j=0;j<n;j++){
   if(m.debris57.length>=126)m.debris57.shift();
   m.debris57.push({p:p.clone(),v:V(random(-5,5),random(3.6,10.8),random(-5,5)),age:0,life:random(.44,.88),spin:random(-15,16),seed:o.seed,floor:o.home.y+.146,sz:random(.112,.353),color:j%3?color:new T.Color(j%2?0xffdc40:0xffffda)})
 }
}
function biter57(o,dt){
 const p=o.obj.position,h=o.home;
 let x=player.x-p.x,z=player.z-p.z,d=hypot(x,z),inReach=d<15&&abs(player.y-p.y)<2.9&&!ride&&player.distanceToSquared(h)<235;
 o.cool-=dt;
 let retreat=o.cool>1.46;
 if((retreat||!inReach)&&o.charge<=0){x=h.x-p.x;z=h.z-p.z;d=hypot(x,z)}
 if(!retreat&&inReach&&o.cool<=0&&d<6.8&&d>.02&&clearLine(o.center,V(player.x,player.y+.77,player.z))){
    o.charge=.68;o.cool=2.59;o.dx=x/d;o.dz=z/d
 }
 let charge=o.charge>0,leap=charge&&o.charge<.32;
 let speed=charge?(leap?19:0):retreat?5.76:3.54;
 if(charge){x=o.dx;z=o.dz;d=1;o.charge-=dt}
 if(d>.07){
   o.obj.rotation.y=atan2(x,z);
   const u=p.x+x/d*min(d,dt*speed),v=p.z+z/d*min(d,dt*speed);
   if(abs(floorAt(u,h.y+.25,v)-h.y)<.33&&!nearbySurfaces(u,v).some(a=>inside(a,u,v,.74)&&a.y1<h.y+1.94&&a.y2>h.y+.33)){
      p.x=u;p.z=v
   }
 }
 if(leap&&!ride&&player.y-h.y<1.12&&player.y-h.y>-.75&&hypot(p.x-player.x,p.z-player.z)<1.44){
    o.charge=0;vel.x+=o.dx*6;vel.z+=o.dz*6;vel.y=max(vel.y,3.2);
    shake=max(shake,.07);spark(o.center,5,0xff7145,3);sfx('biterBump57','button')
 }
 p.y=h.y+(leap?.55*sin(pi*max(0,o.charge)/.32):.06*abs(sin(time*9+o.seed)));
 o.obj.rotation.x=charge?(leap?.17:-.23):.036*sin(time*13+o.seed);
 o.obj.rotation.z=(charge?.151:.063)*sin(time*(charge?36:9)+o.seed);
 o.center.copy(p);o.center.y+=1.06
}
function updateCircuit57(m,dt){
 const moving=hypot(vel.x,vel.z)>2.1;
 const reach=ride?.i===4||ride?.i===3?2.13:1.14;
 m.near57.length=0;
 for(const o of m.live){
   const dist=o.center.distanceToSquared(player);
   if(dist<128**2)m.near57.push(o);
   if(!o.type57)continue;
   if(o.state){
     if(time>o.back&&o.home.distanceToSquared(player)>81&&dist>64){
        o.obj.position.copy(o.home);o.obj.position.y+=o.above;
        o.center.copy(o.obj.position);o.center.y+=o.h*.49;
        o.state=0;o.obj.visible=true;o.charge=0;o.cool=1.76
     }
     continue
   }
   if(o.break57&&time>=o.break57){pop56(o,o.via57);continue}
   if(dist>30**2)continue;
   if(o.kind==='biter')biter57(o,dt);
   const dy=player.y-o.center.y;
   if(dy>1.6||dy<-(ride?.i===4?6.89:ride?.i===3?5.81:ride?3.15:1.83))continue;
   const d=(player.x-o.center.x)**2+(player.z-o.center.z)**2;
   if(ride&&moving&&d<(o.r+reach)**2){pop56(o,-1);continue}
   if(!ride&&d<(o.r+.41)**2){
     if(vel.y< -4&&dy>0){pop56(o,-1);vel.y=7.34}
     else if(moving&&o.kind!=='biter'&&o.kind!=='barrel')pop56(o,-1)
   }
 }
 for(let i=m.debris57.length-1;i>=0;i--){
    const b=m.debris57[i];b.life-=dt;if(b.life<0){m.debris57.splice(i,1);continue}
    b.age+=dt;b.v.y-=32*dt;b.p.addScaledVector(b.v,dt);
    if(b.p.y<b.floor){b.p.y=b.floor;b.v.y=abs(b.v.y)*.39;b.v.x*=.62;b.v.z*=.62}
 }
}
