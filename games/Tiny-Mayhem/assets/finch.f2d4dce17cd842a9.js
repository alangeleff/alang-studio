'use strict';
const laneRoot17=group(scene,6000,0,6000),laneWalls17=[],laneLots17=[],laneTargets17=[],laneSteps17=[];
laneRoot17.visible=false;
let built17=false,route17=-1,sky17,starfield17;
const layouts17=[
 [25,-316,-1,'Bell’s garage','truck','A light for Flick','The night rider'],
 [27,0,-1,'Home','bird','The golden post','The folded star'],
 [29,316,-1,'Glasshouse','snail','A song for Pearl','A little night light'],
 [26,-316,1,'Air mail','plane','The last dispatch','The lost pilot'],
 [28,0,1,'Velvet House','owl','The missing reel','After the credits'],
 [30,316,1,'Finch Park','ball','Sky captain','Under the lane']
];
const flag17=(id,k)=>'finch'+id+k,won17=(i,key='story')=>!!stats[flag17(layouts17[i][0],key)];
const laneCount17=k=>layouts17.reduce((n,l,i)=>n+(won17(i,k)?1:0),0);
function laneBox17(x,y,z,w,h,d){
 const b=uBox(x+6000,y,z+6000,w,h,d);gloomBoxes.pop();laneWalls17.push(b);return b
}
function act17(x,y,z,name,go,d=4){return spare8(L17(x,y,z),name,go,6,d,'quiet17/finch/'+[x,y,z].join('/'))}
function* lot17(i,fn){
 const [num,ox,s,name]=layouts17[i],g=new T.Group(),outer=group(laneRoot17,ox,0,0),live=group(outer),steps=[];
 if(s<0)outer.rotation.y=pi;
 let X=x=>ox+x*s,Z=z=>s*z;
 const done=k=>won17(i,k);
 const l={g,live,i,name,num,ox,s,done,root:outer,voice:voices18[num],
  world:(x,y,z)=>L17(X(x),y,Z(z)),box:(x,y,z,w,h,d)=>laneBox17(X(x),y,Z(z),w,h,d),
  shade:(x,y,z,w,d,a=.45)=>yShade11(g,x,y,z,w,d,a),
  action:(x,y,z,title,go,r)=>act17(X(x),y,Z(z),title,go,r),
  pad:(x,y,z,lift=32)=>{let p=pad(6000+X(x),y,6000+Z(z),'jump',0,g,x,y,z);p.lift=lift;return p},
  tick:f=>steps.push(f),
  win:k=>{if(done(k))return false;
   setStat(flag17(num,k),1,true);refreshShelf18();beat(voices18[num]+'.'+k);point(k==='story'?900:590,false);spark(player,33,0xffda38,7);
   toast(layouts17[i][k==='story'?5:6],k==='story'?'Finch Lane  •  '+laneCount17(k)+' of 6 stories':'Secrets  •  '+laneCount17(k)+' of 6',5,3.5);
   if(route17===i&&(k==='secret'?seekSecret17:!seekSecret17))route17=-1;tracking=false;save();return true},
  hint:()=>[name,'See what’s happening along the sidewalk.',0,108]
 };
 g.userData.lot25=l;laneLots17[i]=l;if(typeof fn==='function')yield* fn(l);
 let built=yield* batch18(g,false,74);outer.add(built);g.clear();
 laneSteps17.push((dt,t,x,y,z)=>{
   const xx=s*(x-ox),zz=s*z;
   live.visible=abs(xx)<261&&zz> -127;
   for(let f of steps)f(dt,t,xx,y,zz)
 });
 return l
}
function* growLane17(){
 if(built17)return;
 // curb drops 13 cm. Sloped crossings break the curb at three points.
 for(let s of [-1,1]){laneBox17(0,-6,162.5*s,952,12,187);laneBox17(0,-.07,81*s,952,.28,24);if(s<0)laneBox17(-477,80,0,2,200,514);laneBox17(477,80,s*176,2,200,160);laneBox17(0,80,s*257,956,200,2)}
 if(typeof culvert17==='function'){laneBox17(-59.5,-7.1,0,833,9.8,120);laneBox17(424.5,-7.1,0,103,9.8,120)}else laneBox17(0,-7.1,0,952,9.8,120);
 if(typeof street17==='function')yield* street17();else cube(laneRoot17,0,-.6,0,953,1.2,512,0xa2c25e);
 yield;yield* lot17(0,typeof garage17==='function'?garage17:null);
 yield;yield* lot17(1,typeof homeLot17==='function'?homeLot17:null);
 yield;yield* lot17(2,typeof glass17==='function'?glass17:null);
 yield;yield* lot17(3,typeof postLot17==='function'?postLot17:null);
 yield;yield* lot17(4,typeof cinema17==='function'?cinema17:null);
 yield;yield* lot17(5,typeof parkLot17==='function'?parkLot17:null);
 yield;flock17();yield;popUp17();yield;yield* neighbors43();
 built17=true
}
function indexLane17(x,z){return (z>0?3:0)+(x< -158?0:x>158?2:1)}
function laneName17(p){if(home26)return roomName26(home26,p);if(isCourt18()){let i=indexLane17(p.x-7140,p.z-6000);return abs(p.z-6000)<96?"Buttercup Court":courtLots18[i]?.name||"Buttercup Court"}let x=p.x-6000,z=p.z-6000;return abs(z)<96?'Finch Lane':layouts17[indexLane17(x,z)][3]}
function goLane17(reload=false){
 if(race13){toast("Speed Run","Stay inside the house.");return}
 if(waiting18)return;
 if(underMode===6){if(court18)air18(false);return}
 pick17=-1;
 if(story13&&!stats.escape13){denied13('Help Pipit open the bedroom first.');return}
 if(active)cancelTrial();mailRun=null;
 if(ride)leaveRide(true);leaveWater9();tracking=false;cellarTarget=-1;chosen11=null;
 court18=!!(reload&&stats.onCourt18&&stats.plan18);
 setDepth8(6);clearInput();enterAt8=time;
 const restoreHome26=reload&&residence26(stats.residence26);
 startLoad18(restoreHome26?false:court18,true,restoreHome26||null);camera.near=.225;camera.far=1350;camera.updateProjectionMatrix();route17=-1;
 for(let o of [ash8,lamp8,toolLight8,...lampPools])if(o)o.visible=false;
 hearts8=4;protect8=0;pending8=false;alarm.push.set(0,0,0);toastTime=0;
 stats.onCourt18=court18;if(court18)warp(6708,.11,6079,pi/2);else warp(6000,.17,5819,pi);pitch=.066;lookTime=3.2;
 if(!reload&&!stats.walked17)toast('No. 27 Finch Lane','Pipit is waving by the red mailbox.',3,3.8);
 stats.walked17=1;updateGear();nearby=null;$('context').hidden=true;$('pouch16').hidden=false;
 frameLane17(0);cameraStep(.02,true);sfx('button');save()
}
function leaveLane17(){
 endStreet18();laneRoot17.visible=false;route17=-1;tracking=false;
 for(let r of rides)if(r.obj.position.x>5000){r.obj.position.copy(r.home);r.obj.rotation.set(0,r.a,0);r.obj.visible=ownsRide13(r.i)}
 $('pouch16').hidden=!story13;
}
function toHouse17(){tracking=false;route17=-1;shift8(0,V(0,-48,208),0);pitch=-.052;cameraStep(.01,true)}
function stepLane17(dt){
 if(waiting18)return;
 pass18();
 if(!waiting18)streetTick19(dt)
}
function streetTick19(dt){
 if(home26){insideTick26(dt);return}
 const x=player.x-6000,z=player.z-6000;
 if(isCourt18())tickCourt18(dt);
 else for(let f of laneSteps17)f(dt,time,x,player.y,z);
 if(player.y< -23||x< -478||x>1618||abs(z)>258){
  if(court18)warp(6708,.11,6079,pi/2);else warp(6000,.17,5819,pi)
 }
}
function frameLane17(dt){
 if(home26){insideFrame26();return}
 const dark=night;
 scene.fog.color.setHex(dark?0x364672:0xffefce);scene.fog.density=dark?.00238:.00168;
 renderer.setClearColor(dark?0x28376a:0x83d3ff);
 sky.color.setHex(dark?0xb2c4ff:0xfffaff);sky.groundColor.setHex(dark?0x9672b6:0xc7c5ab);sky.intensity=dark?1.02:1.61;
 sun.color.setHex(dark?0x7484ff:0xffedc4);sun.intensity=dark?1.32:2.28;
 fill.color.setHex(0x99d4ff);fill.intensity=dark?.46:.75;
 frameLight46(1);
 if(sky17){sky17.position.copy(player).sub(laneRoot17.position);sky17.material.uniforms.dusk.value=dark?1:0}
 airLife25(laneRoot17);airLife25(courtRoot18);if(sky17?.birds25)sky17.birds25.visible=!dark&&detail25()>0;paintSky18(dark);if(starfield17)starfield17.visible=!!dark;
 for(let r of rides)r.obj.visible=r===ride||ownsRide13(r.i)&&r.obj.position.x>5000&&r.obj.position.distanceToSquared(player)<79000
}

// One continuous storm culvert under Finch Lane. The only transfers are the
// vertical climbs through the two curb grates. Everything below is walkable.
function culvert17(g){
 const X=365,Y=-17.5,iron=0x304353,edge=0x627c89,rust=0xb66438,wet=0x244350,
 gold=0xf3ad28,black=0x111e30,foam=flat(0x8fdede),warm=flat(0xffde83),light=flat(0xcff7fc);
 const B=(x,y,z,w,h,d,c)=>cube(g,X+x,y,z,w,h,d,c);
 const W=(x,y,z,w,h,d)=>laneBox17(X+x,y,z,w,h,d);
 const rng=seed8(35153);
 const trip=(s,down)=>{
  warp(6000+X,down?Y:0,6000+s*(down?46:78),(down?s>0:s<0)?0:pi);
  pitch=down?-.036:-.084;lookTime=2.19;cameraStep(.01,true);
  enterAt8=time;sfx(down?'floor8':'button')
 };
 // Grate bent out of its frame. The gaps in the bars fit a toy.
 for(const s of [-1,1]){
  const z=65.76*s;
  B(0,.155,z,15,.18,6.58,iron); B(0,.252,z,13.88,.058,5.64,black);
  B(0,2.19,z,14.1,4.04,.28,black);
  W(0,2.51,z,14.8,4.98,1.71);
  for(let side of [-1,1]){
   B(0,2.26,z+side*.43,6.2,4.43,.104,0x091725);
   for(let i=0;i<3;i++){
    let x=side*(3.68+i*1.27);
    B(x,2.28,z,.41,4.3,1.56,i===1?iron:edge);
    B(x,.313,z,.39,.127,5.73,edge);
   }
   B(side*6.95,2.42,z,.95,4.68,2.35,iron);
   B(side*6.95,.43,z,.98,.66,6.57,edge);
   B(side*2.62,3.287,z,.49,2.36,1.62,rust).rotation.z=side*.47;
   B(side*1.38,4.07,z,.45,.84,1.7,edge).rotation.z=side*.27;
   for(let q of [-1,1]){
    cyl(g,X+side*6.95,.853,z+q*2.23,.31,.23,rust,6);
    B(side*6.95,2.46,z+q*1.21,.59,.96,.175,gold)
   }
  }
  B(0,4.62,z,15.22,.84,2.41,iron);
  B(0,5.06,z,14.78,.146,2.09,edge);
  for(let i=-4;i<=4;i++)B(i*1.55,5.17,z,.65,.16,1.3,iron);
  yShade11(g,X,.1,z,23,11,.66);
  // A wet gold paper scrap catches the eye from each sidewalk.
  B(1.14,.322,z+s*2.66,.81,.052,2.23,gold).rotation.y=-s*.52;
  B(1.1,.358,z+s*2.7,.11,.042,2.6,warm).rotation.y=-s*.52;
  act17(X,1,z,'Slip through',()=>trip(s,true),5.82);
  act17(X,Y+1.1,s*55,'Climb out',()=>trip(s,false),5.25);
 }
 // Ceiling top matches the asphalt. Concrete invert and walls are sealed,
 // including the ends below the neighboring sidewalk collision volumes.
 W(0,-3.6,0,16,2.8,120);
 W(0,Y-1,0,16,2,120);
 B(0,Y-.46,0,16,.91,119,wet);
 B(0,Y+13.05,0,16,1.1,119,black);
 for(let s of [-1,1]){
  W(s*7.09,Y+6.25,0,1.82,12.5,120);
  B(s*7.16,Y+6.25,0,1.43,12.5,119,0x1b3044);
  B(s*5.72,Y+11.44,0,1.08,4.27,119,0x223d54).rotation.z=s*.802;
  B(s*5.72,Y+.98,0,1.08,4.27,119,wet).rotation.z=-s*.802;
  B(s*4.6,Y+.12,0,3.68,.365,116,0x47737b);
  W(s*4.6,Y+.15,0,3.68,.3,116);
  B(s*2.78,Y+.145,0,.23,.355,116,0x67989a);
  for(let i=-6;i<=6;i++)B(s*4.64,Y+.29,i*8.74,3.37,.062,.123,iron);
  // Small copper pipes share the tunnel, with stops and compression collars.
  cyl(g,X+s*5.66,Y+8.02,0,.524,116,s===1?rust:0x347f86,10).rotation.x=pi/2;
  for(let z=-48;z<=48;z+=16){
   cyl(g,X+s*5.66,Y+8.02,z,.73,.58,gold,10).rotation.x=pi/2;
   B(s*6,Y+8.02,z,1.15,1.86,.49,iron)
  }
  for(let k=-3;k<=3;k++){
   let z=k*16+4;
   B(s*6.23,Y+6.25,z,.63,7.39,1.03,0x334e66);
   for(let a of [-1,1])
    B(s*5.49,Y+6.25+a*5.11,z,.787,3.92,1.04,0x324c64).rotation.z=a*s*.79;
   if(s===1)B(0,Y+12.24,z,9.13,.47,1.04,0x324c64);
   // Pairs of glowing inspection lamps continue to the exit ladders.
   const h=Y+4.84;
   B(s*5.84,h,z,.49,2.69,1.57,iron);
   B(s*5.54,h,z,.23,2.17,1.12,k%2?light:warm);
   for(let j of [-1,1])B(s*5.36,h+j*.52,z,.21,.163,1.36,iron)
  }
  W(0,Y+6.25,58.5*s,16,12.5,3);
  B(0,Y+6.25,58.5*s,15.76,12.5,2.77,0x243d57);
  B(0,Y+6.25,56.95*s,5.67,12.5,.41,0x132537);
  for(let j of [-1,1]){
   cyl(g,X+j*1.89,Y+6.53,s*55.57,.224,11.94,gold,8);
   B(j*2.68,Y+6.28,56.48*s,.216,12.46,.29,edge)
  }
  for(let n=0;n<7;n++)B(0,Y+1.12+n*1.66,55.57*s,3.93,.22,.41,n%2?gold:0xffdf70);
  for(let n=-2;n<=2;n++)B(n*.88,Y+12.4,54.4*s,.594,.25,4.42,light);
  for(let m=0;m<3;m++)for(let j of [-1,1])
   B(j*.692,Y+7.71+m*1.55,56.65*s,1.76,.43,.097,warm).rotation.z=-j*.63;
 }
 // A finger-deep stream. Broken slivers of light in the water, drift leaves
 // and a bottle cap caught on a pebble by the low side outlet.
 B(0,Y+.014,0,5.59,.084,115.5,0x24778b);
 for(let i=0;i<850;i++)rng();
 const stream25=mesh(laneRoot17,new T.PlaneGeometry(5.59,115.5),waterSheet25(5.59,115.5,4),X,Y+.084,0);
 stream25.rotation.x=-pi/2;stream25.renderOrder=1;flit25(laneRoot17,[[-427,2.5,-66],[-266,2.7,65],[-184,2.5,-66],[-91,2.7,65],[-24,2.5,-65],[84,2.5,65],[182,2.6,-66],[288,2.7,65],[407,2.6,-66]]);
 for(let j=-2;j<=2;j++){
  let z=j*19.51;
  for(let i=-2;i<=2;i++){
   B(i*.895,Y+12.34,z,.674,.34,3.44,light);
   B(i*.895,Y+.085,z,.354,.013,2.78,0x91ccd0).rotation.y=.099
  }
 }
 for(let i=0;i<35;i++){
  let a=(i%2?1:-1)*(3.35+rng()*1.29),z=rng()*104-52;
  if(i%4)oval17(g,X+a,Y+.338,z,.12+rng()*.35,.184,.21+rng()*.29,i%2?iron:edge,true);
  else oval17(g,X+a,Y+.407,z,.442,.12,.96,i%3?rust:gold,true).rotation.y=rng()*pi
 }
 for(let j=0;j<3;j++)cyl(g,X-3.56,Y+.438+j*.153,-9,j===2?.795:.771,.174,j===2?gold:0xe44642,13);
 // Lost letter. Folded faces have independent front and back colours, like
 // a real paper boat. The little blue button is from June’s raincoat.
 const dinghy=group(laneRoot17,X+1.32,Y+.13,5.75);
 function fold(a,b,c,col){
  let shape=new T.BufferGeometry();
  shape.setAttribute('position',new T.Float32BufferAttribute([...a,...b,...c,...a,...c,...b],3));shape.computeVertexNormals();
  mesh(dinghy,shape,col)
 }
 for(let s of [-1,1]){
  const a=[s*.677,.076,-1.23],b=[s*.677,.076,1.23],c=[s*.961,.83,0],u=[0,1.58,-2.29],v=[0,1.58,2.29];
  fold(a,b,c,s<0?0xffb323:0xffe473);fold(a,c,u,0xffdc59);fold(b,c,v,0xffb52d);
  fold(a,u,[0,.08,-1.39],0xe68826);fold(b,v,[0,.08,1.39],0xffcd55);
  fold(u,c,[0,.342,0],0xb26a37);fold(v,c,[0,.342,0],0xe18d3b);
  if(s===1)fold([0,.36,-1.54],[0,.36,1.54],[0,1.88,0],0xfff1cd);
  const button=cyl(dinghy,s*.968,.574,0,.342,.108,0x2385aa,12);button.rotation.z=pi/2;
  for(let k of [-1,1])cyl(dinghy,s*1.037,.59,k*.136,.063,.064,black,7).rotation.z=pi/2
 }
 const boat=batch(dinghy);dinghy.clear();dinghy.add(boat);
 const spot=act17(X+1.32,Y+.84,5.75,'Unfold the boat',()=>{
  const l=laneLots17[5],found=l.done('secret');
  talk16('The raincoat pocket',
   '“I used to float messages to the park in the rain. Last night one sailed back. Someone had sewn my lost button to the side. The stitches were tiny. Even smaller than mine.”  — June',
   {face:'note',action:found?'Fold it back':'Set it afloat',go:()=>{
    if(!found)l.win('secret')
   }})
 },4.27);
 laneSteps17.push((dt,t,x,y,z)=>{
   dinghy.visible=y< -4.8&&abs(x-X)<10&&abs(z)<61;
   if(!dinghy.visible)return;
   spot.name=laneLots17[5].done('secret')?'Read the letter':'Unfold the boat';
   dinghy.position.y=Y+.118+.051*sin(t*2.38);
   dinghy.position.z=5.75+.331*sin(t);
   dinghy.rotation.z=.082*sin(t*1.64);dinghy.rotation.y=.68+.075*sin(t*.73)
 })
}

function makeSky18(){
 sky17=mesh(link18,new T.SphereGeometry(1190,36,22),skyMat25());sky17.frustumCulled=false;sky17.renderOrder=25;
 starfield17=null;swifts25(sky17,1190)
}
// The street is 7 m wide. Even the cracks in the path are visible at hero height.
const stone17=new T.DodecahedronGeometry(1,0),leafGeo17=new T.IcosahedronGeometry(1,0);
function oval17(g,x,y,z,w,h,d,c,low=false){let a=mesh(g,low?leafGeo17:stone17,c,x,y,z);a.scale.set(w,h,d);return a}
function tile17(g,x,y,z,w,h,mat,a=0,lay=false){
 let o=mesh(g,new T.PlaneGeometry(w,h),mat,x,y,z);
 o.rotation.order='YXZ';o.rotation.y=a;if(lay)o.rotation.x=-pi/2;return o
}
function plaque17(g,x,y,z,w,h,str,bg,fg='#fff6ce',rot=pi,lay=false){
 let t=tex(384,144,(c,W,H)=>{
  c.fillStyle=bg;c.fillRect(0,0,W,H);c.strokeStyle=fg;c.lineWidth=4;c.strokeRect(7,7,W-14,H-14);
  c.font='100px Lilita';c.textAlign='center';c.fillStyle=fg;c.fillText(str,W/2,105,W-42)
 });
 return tile17(g,x,y,z,w,h,new T.MeshLambertMaterial({map:t}),rot,lay)
}
function elm17(g,x,z,S,idx=0,solid=true,coll=laneBox17){
 const rng=seed8(811+Math.abs(~~(x*11+z))),c=[0x845033,0xa26036,0x683b35][idx%3],h=52*S;
 const zone=g.userData.zone25||0;
 const P=g.userData.lot25?.world(x,0,z)||(zone===1?B18:L17)(x,0,z);
 forest25.add(zone,idx%4===3?'copper':'oak',P,S,S,S,solid);
  if(solid){coll(x,h*.47,z,8.1*S,h*.94,8.1*S);yShade11(g,x-9*S,0,z,87*S,67*S,.6);yShade11(g,x,0,z,26*S,20*S,.77)}
 for(let j=0;j<7;j++){
  let a=j*2.4,u=sin(a),v=cos(a),l=(15+rng()*11)*S;
  let target=[x+u*l,h*(.95+rng()*.35),z+v*l];
  if(solid)coll(target[0],target[1]+8*S,target[2],17*S,17*S,16*S);
 }
 if(solid)coll(x,h+24*S,z,27*S,22*S,28*S)
}
function shrub17(g,x,z,w=9,h=7,coll=laneBox17){
 forest25.add(0,(Math.abs(Math.round(x))%3===0||z===102)?'bloom':'bush',g.userData.lot25?.world(x,0,z)||L17(x,0,z),w*.92,h,w*.54,false);
  yShade11(g,x,0,z,2*w,1.6*w,.56);coll(x,h*.41,z,w*1.13,h*.82,w*.64)
}
function car17(p,x,z,body,yellowRoof=false){
 // The sidewalk spring clears the rack. The leather case holds a holiday postcard.
 const side=Math.sign(z),lift=pad(6000+x-4,.102,6000+side*67,'jump',0,p,x-4,.1,side*67);
 lift.lift=46;
 const tag=group(p,x-4,32.92,z);tag.rotation.y=.41;
 cube(tag,0,0,0,4.45,.17,3.37,0xfff0bf);
 cube(tag,-1.08,.105,0,2,.046,3,0x4bbde7);
 for(let k=0;k<3;k++)cube(tag,.96,.135,-.74+k*.7,1.52,.066,.17,0x78523b);
 ball(tag,-1.13,.12,.3,.49,0xfad125);
 act17(x-4,33.51,z,'Turn the postcard',()=>{
   talk16(yellowRoof?'A postcard for Elsie':'A postcard from June',yellowRoof?'“I put a light on the bike for when you miss me. Three short flashes across the street means I made it home. Love, Dad.” A firefly footprint marks the stamp.':'“Dear Pearl, I saw the sea today. I wound up my music box and all the waves knew your song.” There’s still a grain of sand in the fold.',{face:yellowRoof?'fly':'snail'})
 },4.37);
 const g=group(p,x,-2.2,z),cream=0xffe9ba,chrome=0xc0d5db,trim=0x203347,glass=0x357293,red=0xbd392c;
 let B=(x,y,z,w,h,d,c,r=0)=>roundBox(g,x,y,z,w,h,d,c,r);
 B(0,8,0,76,8.7,31.8,body,2.45);B(.5,12,0,74,4.7,31.5,body,1.31);
 B(0,4.45,0,59,2,24,trim,.47);B(-2,19,0,48,11.7,28.9,glass,3.14);
 B(-2,25,0,49,2.54,30,cream,1.12);
 laneBox17(x,6.91,z,75,10.51,31.3);laneBox17(x-2,18,z,48,12.2,29.62);
 for(let s of [-1,1]){
  B(0,10.5,15.94*s,71,.94,.31,cream,.11);B(-1,15,15*s,52,1,.88,chrome,.21);
  B(38*s,6.04,0,2.04,3.01,32,chrome,.71);
  for(let j=-2;j<=2;j++)B(-2+j*11.81,19.33,s*14.49,1.18,10.41,.85,body,.34);
  for(let j of [-11,9])B(j,12.76,s*15.9,3.79,.64,.75,chrome,.26);
  for(let k of [-1,1]){
   const ax=k*25;
   for(let [r,d,t,c] of [[6.44,3.97,15,trim],[4.33,1.14,16.94,cream],[3.56,.99,17.24,chrome],[2.27,1.09,17.57,body],[1,.64,18,chrome]]){
    cyl(g,ax,6.44,s*t,r,d,c,22).rotation.x=pi/2
   }
   for(let j=0;j<5;j++)cyl(g,ax+2.79*sin(j*tau/5),6.44+2.79*cos(j*tau/5),s*17.83,.31,.31,trim,7).rotation.x=pi/2;
   laneBox17(x+ax,3.8,z+15.15*s,10.8,12,5.52);
   yShade11(g,ax,0,s*15,22,15,.72);
   B(37.36*k,10.8,10.59*s,2.45,4.22,6.2,k>0?flat(0xffebb1):red,.87)
  }
  B(17.4,16.2,16.64*s,3.44,2.61,3.01,body,.88);
  B(15.92,16.2,16.64*s,.72,2.19,2.64,chrome,.24);
  for(let a of [-1,1])B(13*a,27,11*s,1.53,2.17,1.74,trim);
  B(0,28,11*s,35,1.27,1.39,chrome,.4)
 }
 B(37.49,10.13,0,1.3,5,13.8,trim,.4);
 for(let j=0;j<4;j++)B(38.28,8.51+j*1.08,0,.43,.43,13.55,chrome);
 B(-4,31.26,0,24,7.11,17.3,yellowRoof?0xf79a29:0x37b2ad,1.7);
 for(let s of [-1,1])B(-4+7.42*s,31.28,0,1.79,7.54,17.71,0x733f39,.64);
 B(-4,31,9,4.62,1.32,1.05,chrome,.48);
 laneBox17(x-4,28.18,z,24,9.57,17.64);
 yShade11(g,0,0,0,118,54,.82);yShade11(g,0,0,0,91,45,.73)
}
// Single local atlas, tinted by vertex color. All the panes, stoops, cedar,
// brick and pavement in a lot share one material, even on the road between
// neighborhoods. The last owner leaving the street releases its canvas.
function streetAtlas25(){
 const cache=factory18||streetAtlas25;
 if(cache.atlas25)return cache.atlas25;
 const rng=seed8(6303),dim=[512,768,1024,1024][detail25()];
 const map=tex(dim,dim,(c,w)=>{
  const shade=(x,y,r,col)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,tau);c.fill()},
   fill=(x,y,W,H,col)=>{c.fillStyle=col;c.fillRect(x,y,W,H)},
   band=(y,t,stops)=>{let f=c.createLinearGradient(0,y,0,t);for(let [k,s]of stops)f.addColorStop(k,s);return f},
   stroke=(pts,width,col)=>{c.strokeStyle=col;c.lineWidth=width;c.beginPath();for(let [x,y] of pts)c.lineTo(x,y);c.stroke()},
   noisy=n=>{for(let k=0;k<n;k++)fill(256*rng(),256*rng(),.39+rng()*1.69,.38+rng(),k%2?'#824e4e23':'#ffffff37')};
  c.scale(w/1024,w/1024);c.lineCap='round';
  for(let i=0;i<16;i++){
   c.save();c.translate(i%4*256,Math.floor(i/4)*256);c.beginPath();c.rect(0,0,256,256);c.clip();
   fill(0,0,256,256,'#fff');
   if(i<4||i===14){
    // Warm grouted concrete, one broken corner and tiny tracks from a wet paw.
    fill(0,0,256,256,'#938584');fill(4,4,247,248,'#c8b6b1');fill(6,6,244,243,'#fff7ea');fill(8,8,240,239,'#fbf6ef');
    for(let k=0;k<40;k++)shade(256*rng(),256*rng(),rng()*31,k%2?'#cca08b11':'#faf8f90f');
    for(let k=0;k<90;k++)fill(11+244*rng(),256*rng(),rng()*34,.4,'#8355630a');
    for(let k=0;k<140;k++){
      let x=256*rng(),y=256*rng(),r=rng()*1.39;
      shade(x,y+.94,r,'#fff6');shade(x,y,r,k%2?'#4d3e3a38':'#be7b5133')
    }
    noisy(2100);
    if(i===1||i===14){
      let pts=[[68,253],[66,236],[72,219],[87,206],[86,186],[93,179],[97,164],[114,153],[116,133],[152,128],[165,117],[171,116],[185,94],[211,87],[242,89],[253,71]];
      stroke(pts,3.8,'#7746311b');stroke(pts,1.6,'#7347376b');
      stroke([[97,164],[87,151],[90,140],[70,131],[65,112],[51,110],[48,98]],1.1,'#5832374d')
    }
    if(i===2){
      for(let j=0;j<5;j++){
       let x=59+j*29,y=197-j*32+j%2*25;
       shade(x,y,6.51,'#8e625049');
       for(let a=-1;a<=1;a++)shade(x+8*a,y-9+abs(a)*3,2.88,'#82514449')
      }
    }
    if(i===3||i===14){
     c.save();c.translate(128,128);c.rotate(-.18);
     const chalk=(pts,col,w=4)=>{for(let j=0;j<6;j++)stroke(pts.map(([x,y])=>[x+rng()*4-2,y+rng()*3-1.5]),w*(.64+.41*rng()),col+'92')};
     if(i===3){
      // A hopscotch rocket and its shower of stars, in sidewalk chalk.
      chalk([[-26,48],[-28,-18],[-16,-52],[0,-68],[19,-49],[28,-18],[24,48],[-26,48]],'#278dae');
      for(let s of [-1,1])chalk([[27*s,10],[49*s,35],[54*s,62],[20*s,47]],'#eb5957');
      chalk([[-21,52],[0,92],[18,50]],'#f89734');
      chalk(Array.from({length:20},(_,k)=>[13*sin(tau*k/19),-14+13*cos(tau*k/19)]),'#3798cb');
      chalk([[-23,-34],[23,-34]],'#eb5957')
     }
     for(let k=0;k<6;k++){
       let r=9+rng()*8,x=i===3?(k%2?1:-1)*76:-72+(k%3)*77,y=i===3?Math.floor(k/2)*64-68:-58+Math.floor(k/3)*118;
       chalk(Array.from({length:11},(_,j)=>[x+sin(j*pi/5)*(j%2?.44:1)*r,y-cos(j*pi/5)*(j%2?.44:1)*r]),['#ff8c41','#20a4b9','#fc506e'][k%3],3)
     }
     c.restore()
    }
   }else if(i===4||i===5||i===10||i===11){
    // Weatherboard, slate, painted paneling and hand-sawn cedar.
    if(i===10||i===11){c.translate(256,0);c.rotate(pi/2)}
    let n=i===4?12:i===5?10:i===10?14:6;
    for(let k=0;k<n;k++){
     let h=256/n,y=k*h;
     fill(0,y,256,h+1,band(y,y+h,[[0,'#a6999a'],[.09,'#ddd3d0'],[.33,'#fbf6f5'],[.97,'#fffefd'],[1,'#b6afab']]));
     fill(0,y,256,h,'rgba(111,82,70,'+rng()*.12+')');
     if(i===5){
      for(let j=-1;j<7;j++){
       let x=j*42+k%2*21;
       fill(x,y,40,h,'rgba(90,72,82,'+rng()*.32+')');fill(x,y,2,h,'#766d73aa')
      }
     }else{
      for(let j=0;j<39;j++){
       let x=256*rng(),z=y+rng()*h;
       stroke([[x,z],[x+14,z-.34],[x+22,z+.39],[x+27+rng()*35,z]],.44+rng()*.52,i===11?'#94645639':'#78555016')
      }
      for(let j of [12,244]){shade(j,y+h*.47,1.14,'#c29f975d');shade(j,y+h*.52,.69,'#76545c4b')}
     }
    }
    noisy(1600)
   }else if(i===6||i===12){
    // Souvenir prints in a small frame on each staircase.
    let mail=i===6;
    fill(0,0,256,256,band(0,185,[[0,mail?'#237cb3':'#eb5a47'],[1,'#ffdb83']]));
    shade(190,68,45,'#fff5ac');
    c.fillStyle='#fffde2';
    for(let n=0;n<3;n++)shade(15+26*n,68-(n%2)*10,18,'#ffeaca');
    for(let j=0;j<10;j++)shade(30*j,192+10*cos(j),34+14*sin(j),mail?'#366d8a':'#215762');
    fill(0,187,256,69,mail?'#658eaa':'#987a71');
    for(let j=0;j<6;j++)fill(j*48,223,34,4,'#ffdc79');
    c.save();c.translate(126,mail?103:164);c.rotate(mail?-.24:0);
    if(mail){
      fill(-63,-9,128,24,'#d93338');fill(-58,-30,14,31,'#de2033');
      fill(-10,-20,26,15,'#7a4a52');fill(18,-28,7,52,'#f9bb39');
      fill(-11,-28,7,52,'#f9bb39');
      fill(-27,-34,66,9,'#fff18a');fill(-27,23,66,9,'#fff18a');
      fill(65,-25,4,56,'#54415d');shade(66,3,9,'#fabb42')
    }else{
      fill(-37,-40,58,42,'#d73c36');fill(-29,-33,42,26,'#8cdddf');
      fill(-72,-11,144,37,'#d73c36');fill(-72,4,144,6,'#ffd23b');
      for(let x of [-46,46]){shade(x,20,22,'#252c46');shade(x,20,12,'#f6bc4d')}
      shade(0,5,16,'#fffde0')
    }
    c.restore();noisy(650)
   }else if(i===7){
     fill(0,0,256,256,'#cebab0');
     for(let j=0;j<10;j++)for(let k=-1;k<6;k++){
       let x=k*51.2+j%2*25.6,y=j*25.6;
       fill(x,y,50,23.81,'#898087');fill(x+1.1,y+1.47,49,22.3,rng()>.46?'#fcf4ea':'#e7e0dc');
       fill(x+1.61,y+2.37,48,1.66,'#fff8');fill(x+1.29,y+2,48,22,'rgba(128,69,36,'+rng()*.18+')')
     }
     noisy(2900)
   }else if(i===8||i===9||i===13){
    // Painted sky and tree reflections, curtains behind a double seal.
    let warm=i===13;
    fill(0,0,256,256,band(0,256,[[0,warm?'#ba6848':'#285270'],[.29,warm?'#ffe6a0':'#65afcf'],[.67,warm?'#ffdd8f':'#b6e6eb'],[1,warm?'#fbb35a':'#4c829f']]));
    for(let j=0;j<13;j++){
      let x=j*23,y=172+16*cos(j*.63);
      shade(x,y,30,warm?'#e26c5836':'#49949760');fill(x-22,y,42,100,warm?'#db694e3b':'#2f637448')
    }
    for(let s of [-1,1]){
      c.save();c.translate(s===1?0:256,0);c.scale(s,1);
      for(let j=0;j<5;j++){
       let u=12+j*8;
       c.beginPath();c.moveTo(u,0);c.quadraticCurveTo(u,101,u*.51,139);c.lineTo(u,260);c.lineTo(u-11,260);c.lineTo(u*.51-8,139);c.quadraticCurveTo(u-10,99,u-9,0);c.fillStyle=j%2?'#faeee1a1':'#ffdeab9a';c.fill()
      }
      c.restore()
    }
    stroke([[-28,167],[137,-34]],27,'#ffffff61');stroke([[-28,211],[161,-26]],7,'#ffffff55');stroke([[63,273],[268,7]],21,'#ffffff25');
    fill(0,0,256,32,'#1e456a2c');fill(0,0,256,13,'#1834514c');
    c.strokeStyle=warm?'#995c36':'#38445f';c.lineWidth=11;c.strokeRect(2,2,252,252);
    if(i===9)for(let j=0;j<4;j++)fill(52+j*50,0,3,256,'#fff8dc9c')
   }else{
     fill(0,0,256,256,'#716c7c');asphalt25(c,256,256);noisy(2300)
   }
   c.restore()
  }
 });
 map.anisotropy=2;
 let m=new T.MeshLambertMaterial({map,vertexColors:true});
 cache.atlas25={m,parts:new Map()};return cache.atlas25
}
function panel25(g,i,x,y,z,w,h,d,col=0xffffff,angle=pi,lay=false){
 const kit=streetAtlas25(),key=i+':'+col+':'+!!d;
 if(!kit.parts.has(key)){
   const geo=d?new T.BoxGeometry():new T.PlaneGeometry(),uv=geo.attributes.uv,n=uv.count;
   const colors=new Float32Array(n*3),tint=new T.Color(col);
   for(let k=0;k<n;k++){
    const a=uv.getX(k),t=uv.getY(k);
    uv.setXY(k,(i%4+.012+a*.976)/4,1-(Math.floor(i/4)+.988-t*.976)/4);
    tint.toArray(colors,k*3)
   }
   geo.setAttribute('color',new T.BufferAttribute(colors,3));kit.parts.set(key,geo)
 }
 const m=mesh(g,kit.parts.get(key),kit.m,x,y,z);m.scale.set(w,h,d||1);
 if(!d){m.rotation.order='YXZ';m.rotation.y=angle;if(lay)m.rotation.x=-pi/2}
 return m
}
function asphalt25(c,w,h){
 const r=seed8(6021);
 for(let j=0;j<2900;j++){
   let x=r()*w,y=r()*h,s=.29+r()*1.92;
   c.fillStyle=['#fff3d71f','#070c251d','#1d1c351f','#cbd1dc23'][j%4];
   c.fillRect(x,y,s,.7+r())
 }
 // Repeated tire bands and small aggregate patches.
 for(let j of [0,.5,1])for(let t=-5;t<=5;t++){
   c.fillStyle='rgba(26,23,38,'+(.045*(1-abs(t)/6))+')';c.fillRect(0,h*(j+t*.013),w,h*.013+1)
 }
 for(let j=0;j<19;j++){
  let x=r()*w,y=r()*h;
  for(let k=0;k<21;k++){
   c.fillStyle=k%3?'#2d223521':'#dfdfce28';
   c.fillRect(x+29*r(),y+11*r(),1+3*r(),1+2*r())
  }
 }
}
function walk25(g,x,z,width,height,d,col,i,zone){
 const q=Math.abs(i+zone*19+(z>0?13:0));
 let art=q%13===1?(q%2?3:14):q%11===5?2:q%7===3?1:0;
 panel25(g,art,x,height-.74,z,width,1.48,d,col).rotation.y=pi*(i%2);
 if(art===3||art===14){
  for(let j=0;j<3;j++){
    const a=x+6+j,b=z-6+.98*j;
    const stick=cyl(g,a,height+.18,b,.18,1.47+j*.16,[0xff6771,0x318ed1,0xff9f2f][j],7);
    stick.rotation.order='YXZ';stick.rotation.x=pi/2;stick.rotation.y=1-.45*j
  }
 }
 if(q%7===5&&detail25()>0&&(zone!==0||!approaches35[z<0?0:1].some(([a,b])=>abs(a-x)<b/2+5))){
   const s=Math.sign(z),Z=s*57.61;
   cube(g,x,-2.078,Z,7.92,.138,3.82,0x596074);
   for(let j=-4;j<=4;j++)cube(g,x+.76*j,-1.992,Z,.49,.059,3.09,0x2d3444);
   cube(g,x,-1.938,Z,7.81,.12,.33,0x707d85)
 }
}
function windowTrim25(g,x,y,z,w,h,warm=false,fancy=false){
 pane46(g,panel25(g,warm?13:fancy?9:8,x,y,z,w,h,0),g.userData.lot25?.num);
 const ledge=fancy?0xfed9ae:0xf8dec2;
 for(let s of [-1,1]){
   cube(g,x+s*(w*.5+.72),y,z+.19,.48,h+1.25,.83,ledge);
   if(detail25()>0)cube(g,x+s*w*.41,y-h*.5-2.22,z+.11,1.26,2.63,1.97,ledge).rotation.x=-.45
 }
}
function houseTrim25(g,H,W,Z,trim,accent){
 for(let k of [-1,1]){
   const x=(W-3.38)*k;
   cyl(g,x,H/2,Z,.78,H,trim,9);
   for(let h of [3,H*.45,H-1.41])cyl(g,x,h,Z,.93,.85,accent,9);
   rod12(g,[x,2,Z],[x,.88,Z-3.97],.78,trim,9);
   for(let n=0;n<7;n++){
     let X=k*(W-10-n*(W-16)/7);
     cube(g,X,H-.92,Z-1,1.32,3.77,4.86,trim).rotation.x=-.65;
     cube(g,X,H-2.42,Z-1.97,1.61,.83,1.15,accent)
   }
 }
}
// Tiny clusters of visible blades at toy height, a softly mottled cut lawn
// at human height. Repetition is seamless at neighboring patch boundaries.
function lawnPaint25(repsX,repsY){
 const size=detail25()===0?384:512,rng=seed8(30185);
 let map=tex(size,size,(c,w,h)=>{
   c.fillStyle='#91c358';c.fillRect(0,0,w,h);
   c.scale(size/512,size/512);
   for(let k=0;k<73;k++){
     let x=512*rng(),y=512*rng(),r=19+83*rng(),tint=['255,241,107','41,136,85','214,240,123'][k%3];
     for(let dx of [-512,0,512])for(let dy of [-512,0,512]){
       let u=x+dx,v=y+dy;
       if(u< -r||u>512+r||v< -r||v>512+r)continue;
       let G=c.createRadialGradient(u,v,0,u,v,r);
       G.addColorStop(0,'rgba('+tint+',.24)');G.addColorStop(1,'rgba('+tint+',0)');
       c.fillStyle=G;c.fillRect(u-r,v-r,2*r,2*r)
     }
   }
   for(let k=0;k<2960;k++){
     let x=rng()*512,y=rng()*512,a=1.8+4*rng(),d=cos(x*.024+y*.05)*3;
     c.fillStyle=['#fffb982e','#3e8e662f','#70a9473f','#e2f99f49'][k%4];
     c.beginPath();c.moveTo(x,y);c.lineTo(x+d+1,y-a);c.lineTo(x+2.25,y);c.fill()
   }
   for(let k=0;k<192;k++){
     const x=512*rng(),y=512*rng(),a=1+4*rng();
     for(let j=-1;j<2;j++){
       c.fillStyle=j===0?'#b9de6ba8':'#43865169';
       c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+j*2,y-a,x+j*a,y-2.14*a+abs(j)*a);c.lineTo(x+2,y);c.fill()
     }
   }
   for(let k=0;k<12;k++){
     const x=512*rng(),y=512*rng();
     c.fillStyle='#ffe2bcad';c.beginPath();c.ellipse(x,y,2.75,1.52,rng()*pi,0,tau);c.fill()
   }
 });
 map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.set(repsX,repsY);map.anisotropy=2;
 return new T.MeshLambertMaterial({map})
}

function lamps25(parent,court){
 const arr=[],warm=[1,.63,.227];
 for(let s of [-1,1])for(let x of court?[-352,-197,-114,114,197,352]:[-160,158]){
   const u=court?x:x+s*12,z=(court?93:66)*s;
   arr.push([u,court?34:40.6,z,22,23,.42,warm],[u,court?34:40.6,z,39,47,.112,warm])
 }
 dayRoom25(parent,[],arr)
}
// Finch Lane. Distances are signed from the middle of the road. One source
// defines each concrete apron, its driving surface and the cut in the verge.
const walkCentres35=[-349,0,316];
const approaches35=[-1,1].map(d=>[
 [-349,25],d<0?[-258,94,1]:[-242,56,1],[0,25],[316,25]
]);
function paved35(X,Z){
 const x=X-6000,z=Z-6000,a=abs(z),s=z<0?-1:1;
 if(a<69)return approaches35[s<0?0:1].some(([u,w])=>abs(x-u)<w/2+3.5)||abs(x-365)<11||
   abs(x-(s<0?-132:192))<6||abs(x-(s<0?-172:-148))<4||abs(x-(s<0?146:170))<4;
 if(x< -158){
   if(s<0)return abs(x+357)<19||abs(x+258)<51||a>133;
   return abs(x+342)<16||abs(x+242)<33
 }
 if(x<158)return s<0?abs(x)<18||a<117&&abs(x)<141:abs(x+33.75)<14||abs(x)<16||a<107;
 if(s<0)return abs(x-360)<15||abs(x-240)<15||x>224&&x<376&&a<118||a>114&&abs(x-308)<17;
 return abs(x-238)<17||abs(x-389)<15||x>180&&x<315&&a>124||x>313&&a>=99
}
function* curb35(g,s){
 const drive=approaches35[s<0?0:1],L=55.8,H=69,A=-2.2,B=.07,k=(B-A)/(H-L),angle=-s*Math.atan(k);
 let edge=-820;
 const path=(x,y,a,w,h,d,c)=>cube(g,x,y,s*a,w,h,d,c);
 function run(x0,x1){
   const mid=(x0+x1)/2,w=x1-x0;
   path(mid,-1.192,61.43,w,2.428,2.87,0xa28f7a);
   path(mid,-.27,65.89,w,.54,6.22,0x95c54d);
   const n=Math.max(1,Math.round(w/24));
   for(let j=0;j<n;j++){
    const x=x0+(j+.5)*w/n;
    path(x,-.306,61.44,w/n-.078,.765,2.93,0xdbc8af);
    path(x,-2.198,57.83,w/n-.062,.123,4.306,0x93909b)
   }
   if(x1> -476){
    const a=max(-476,x0);
    laneBox17((a+x1)/2,-5.96,64.5*s,x1-a,11.92,9);
    laneBox17((a+x1)/2,-.151,61.45*s,x1-a,.452,2.9)
   }
 }
 for(const [x,w,garage] of drive){
   const l=x-w*.5,r=x+w*.5;
   run(edge,l);edge=r;
   // Shared top edge with the sidewalk. One walkable slope instead of
   // seven little boxes. The verge stops at the ends of the cuts.
   const surf=flight10(L17(x,A,L*s),0,s,w,H-L,B-A,1,w+2,0);
   const depth=H-L;
   const under=laneBox17(x,-3.45,s*(H+L)/2,w,2.48,depth);under.flight10=surf;
   const slab=(u,a,W,D,c,level=.004,th=.04)=>{
     const Y=A+k*(a-L)+level;
     return path(u,Y-th*.5*cos(angle),a+th*.5*sin(-angle)*s,W,th,D*hypot(1,k),c).rotation.x=angle
   };
   // The vertical side faces are embedded in the adjoining curb blocks.
   slab(x,(L+H)*.5,w-.008,depth,garage?0xd5beaa:0xeadabe,.003,.48);
   const n=garage?Math.round(w/22):2;
   for(let j=1;j<n;j++)slab(l+j*w/n,62.38,.105,13.01,0xa38b79,.023);
   for(let d of [-1,1]){
     slab(x+d*(w/2-.81),62.4,1.56,13.18,0xe0ccaf,.026);
     slab(x+d*(w/2-1.63),62.4,.116,13.18,0xb29a80,.032)
   }
   slab(x,56.61,w-3.4,1.51,0xaba19b,.024);
   if(!garage){
     slab(x,65.7,w-4,4.89,0xd49c62,.048);
     for(let j=-6;j<=6;j++)for(let r of [-1,1]){
       const a=65.72+.918*r;
       cyl(g,x+1.49*j,A+k*(a-L)+.082,a*s,.33,.094,0xffcd73,10).rotation.x=angle
     }
   }else slab(x,67.93,w-3.61,.103,0xae927e,.033);
   yield
 }
 run(edge,476);
}


// June's private cinema was dug into a weekend pile of topsoil. A light
// and two paper silhouettes are tucked inside, invisible from the street.
// The shell and its headroom share the same profile. Both entrances stay
// physically open. No locks, markers, automatic awards or transfers.
function* nooks36(g){
 const X=69,Z=-133,p=group(g,X,0,Z),rng=seed8(36341),sides=[-1,1],
   warm=0xffcb68,dark=0x35243c,bark=0x723723,clay=0x994f32,brass=0xe9a449,
   butter=0xffe8b0,berry=0xca3a36,mint=0x23877a,blue=0x1b4b7d,
   solid=(x,y,z,w,h,d)=>laneBox17(X+x,y,Z+z,w,h,d),
   beam=(x,y,z,w,h,d,c)=>{solid(x,y,z,w,h,d);return cube(p,x,y,z,w,h,d,c)};
 // Ring contours, outer bank clockwise, burrow counter-clockwise. Vary
 // the soil horizon and widen the chamber around the shoebox stage.
 const section=z=>{
   const q=.5+.5*cos(z*pi/18),h=8.18+2.31*q,w=13.7+3.8*q,r=3.54+2.48*q;
   return {r,h,w,q}
 };
 const pos=[],ix=[],col=[],N=24,K=16,ringLen=N+1+K+3;
 let cross=[];
 function add(x,y,z,c,tone){
   pos.push(x,y,z);new T.Color(c).multiplyScalar(tone).toArray(col,col.length)
 }
 for(let j=0;j<=24;j++){
   const z=1.5*j-18,{r,h,w,q}=section(z),e=sin(z*pi/36);
   for(let i=0;i<=N;i++){
     const t=pi*i/N,u=-cos(t),k=sin(t);
     const top=h*k*k*(1.04+.041*cos(2.3*z+5*t))+.62*k;
     add(w*u+.42*sin(2*t+z),top-.28,z+1.4*e*(1-k),k>.83+sin(z*.29+i*.72)*.07?0x799e3d:k>.7?0x90602a:0xa66a46,.69+.38*rng()+.19*k)
   }
   add(r,.0-.34,z,0x60351f,.7);
   for(let i=0;i<=K;i++){
      const t=i*pi/K,v=sin(t);
      add((r+.17*cos(6*t+z))*cos(t),2.34+v*(3.11+.88*q+.127*cos(18*t+z)),z,0x844328,.49+.26*rng()+.18*(1-q))
   }
   add(-r,-.34,z,0x60351f,.7);
   if(j)for(let i=0;i<ringLen;i++){
     const a=(j-1)*ringLen+i,b=(j-1)*ringLen+(i+1)%ringLen;
     ix.push(a,a+ringLen,b,b,a+ringLen,b+ringLen)
   }
   if(j===0||j===24){
     cross=[];
     let base=pos.length/3-ringLen;
     for(let i=0;i<ringLen;i++)cross.push(new T.Vector2(pos[(base+i)*3],pos[(base+i)*3+1]));
     for(let [a,b,c] of T.ShapeUtils.triangulateShape(cross,[]))ix.push(base+a,base+(j?b:c),base+(j?c:b))
   }
 }
 const bank=new T.BufferGeometry();
 bank.setAttribute('position',new T.Float32BufferAttribute(pos,3));
 bank.setAttribute('color',new T.Float32BufferAttribute(col,3));bank.setIndex(ix);bank.computeVertexNormals();
 mesh(p,bank,0xffffff);
 for(let j=0;j<12;j++){
   const z=-16.5+j*3,{r,h,w,q}=section(z);
   const roof=5.42+.85*q,high=h*1.049+.26;
   solid(0,(roof+high)/2,z,2*r,high-roof,3);
   for(let d of sides){
     for(let k=0;k<4;k++){
       const a=r+(w-r)*k/4,b=r+(w-r)*(k+1)/4,
         mid=(b+a)/2,y=h*(1-(mid/w)**2)+.25;
       solid(d*mid,y*.5,z,b-a,y,3)
     }
   }
 }
 yield;
 // Worn clay floor and chips in the trail. The dark core reads as depth in daylight.
 for(let j=0;j<7;j++){
   const z=(j-3)*5.26,r=section(z).r;
   oval17(p,0,.02,z,1.27*r,.053+.008*cos(j),6,j===0?0x5c331f:abs(z)<11?0x73412c:0x8a4d34);
 }
 yShade11(p,0,.039,0,25,49,.82);
 for(let d of sides){
   oval17(p,0,.015,d*19,5.6,.049,5.7,0x9f623c);
   for(let i=0;i<16;i++){
     let x=(rng()-.5)*16,z=d*(18.1+6.03*rng()),r=.19+.48*rng();
     if(abs(x)<3.72)r*=.35;
     oval17(p,x,.05,z,r,r*.5,r*.78,[0x825038,clay,0xc28b64][i%3])
   }
   for(let i=0;i<28;i++){
     const z=rng()*35-17.5,{r,w,h}=section(z),u=.57+.47*rng(),x=d*u*w,
       y=max(0,h*(1-u*u)+.15),v=.63+rng()*.59;
     oval17(p,x,y,z,1.33*v,v*.72,v*1.45,i%3===0?0x9c613e:0xb3734a);
     if(i%3===0)forest25.add(0,i%2?'sorrel':'sprout',L17(X+x,y+.25,Z+z),1.55,1.88,1.56)
   }
   for(let k=0;k<7;k++){
     const a=.39+.34*k,x=d*(6.72+1.62*k),z=d*17.92;
     oval17(p,x,1.9+2.3*cos(a),z,2.79,1.04+.3*sin(2*k),1.51,k%2?0xa56139:0x97532f).rotation.z=-d*.54;
   }
   for(let j=0;j<9;j++){
     const x=(rng()-.5)*4.6,z=d*(15.22+rng()*2.7),y=4.89-.14*x*x;
     const u=[x,y+.89,z],v=[x-.19,y-.16,z-.17],w=[x+.064,y-.41-.51*rng(),z+.06];
     rod12(p,u,v,.074,0x784521);rod12(p,v,w,.043,0x885130)
   }
   for(let j=0;j<4;j++){
     let x=d*(3.7+j*.059),z=(j-1.5)*8.54;
     yShade11(p,x,.047,z,4,3);
     oval17(p,x,.31,z,1.26,.6,.93,0x87513a)
   }
 }
 // The topsoil was put back upside-down in places. The vivid bands of
 // torn-out sod and the trodden clods lead to two much darker openings.
 for(let j=0;j<57;j++){
   let z=-17.5+35*rng(),{w,h}=section(z),u=(rng()-.5)*1.36,
      x=u*w,y=h*(1-u*u)+.02;
   if(abs(z)<14&&abs(u)<.12)continue;
   const grass=j%6===0?'buttercup':j%5===2?'sorrel':'sprout';
   forest25.add(0,grass,L17(X+x,y,Z+z),1.52+rng(),1.42+rng(),1.42+rng());
 }
 for(let d of sides)for(let c of sides){
    for(let j=0;j<7;j++){
      const x=c*(4.21+1.55*j),z=d*(18.1+1.67*rng()),height=4.83-.55*j;
      const cap=oval17(p,x,height*.51-.24,z,2.31,height*.58,1.63, [0xa26342,0x9b5e38,0x945037][j%3],true);
      cap.rotation.z=-c*.37;cap.rotation.y=.29*cos(j);
      forest25.add(0,j%3===0?'buttercup':j%4===3?'daisy':'sprout',L17(X+x,height*.85,Z+z),1.27,1.96,1.45)
    }
    for(let j=0;j<6;j++){
      let x=c*(4.38+1.5*j),z=d*(19.1+1.6*rng()),y=.1;
      oval17(p,x,y,z,.89+rng(),.47+rng()*.54,1.23,0xaa643e,true)
    }
 }
 // The lip slopes into the grass around a pair of weathered support sticks.
 // Their buried ends keep the paper stage shaded.
 for(let d of sides){
   for(let k of sides){
     const pole=group(p,k*3.25,1.98,d*17.48);
     pole.rotation.z=k*.109;
     roundBox(pole,0,0,0,.54,5.4,.32,0xc8915d,.12);
     solid(k*3.25,1.98,d*17.48,.54,5.03,.32)
   }
   roundBox(p,0,4.44,d*17.82,7.23,.71,.34,0xc38954,.15);
   solid(0,4.44,d*17.82,7.23,.71,.34);
   for(let u of sides)for(let j=0;j<2;j++)cyl(p,u*3.22,4.44+.17*(2*j-1),d*18.016,.083,.065,0x6c5044,9).rotation.x=pi/2;
 }
 // Small string of pierced foil stars suspended in the roof.
 for(const d of sides){
   const z=d*8.9;
   let prev=[-4.33,4.13,z];
   for(let j=0;j<7;j++){
     let x=(j-3)*1.18,y=4.18-.67*cos(x*.352);
     rod12(p,prev,[x,y,z],.032,0x573826);
     if(j%2===1){
       rod12(p,[x,y,z],[x,y-.35,z],.022,0x8c4e32);
       starStamp(p,x,y-.45,z,.21,flat(j===3?0xffad51:0xffef99))
     }
     prev=[x,y,z]
   }
   rod12(p,prev,[4.33,4.14,z],.032,0x69422d)
 }
 // Half-buried, child-size trowel. Finger-width grip and a painted steel scoop.
 const trowel=group(p,-10.79,.41,21.04);trowel.rotation.set(.25,-.31,-.48);
 roundBox(trowel,0,.71,0,1.36,2.51,.22,0x9eb7ba,.108);
 cyl(trowel,0,2.18,0,.173,1.6,0x7b8585,10);
 cyl(trowel,0,3.48,0,.326,1.91,berry,12,.29);
 cyl(trowel,0,2.61,0,.34,.22,butter,12);
 ring(trowel,0,4.51,0,.19,.09,warm);
 yield;
 // A fallen torch lights the children's waxed paper play. Everything inside
 // the opening is at authentic toy scale. A tiny pull-string sits by the lens.
 const z0=3.68;
 for(let d of sides){
   cube(p,4.82,.37,d*3.67,1.68,.53,1.16,0x8a4128);
   beam(4.94,2.41,d*3.83,.27,4.72,.21,0xe6af64);
   cube(p,4.76,4.25,d*3.59,.37,.4,.26,berry)
 }
 beam(4.97,2.48,0,.17,3.99,7.47,0xc48552);
 const stage=group(laneRoot17,X+4.82,2.51,Z);stage.rotation.y=-pi/2;
 const paper=cube(stage,0,0,0,7.14,3.62,.074,new T.MeshBasicMaterial({color:0x977451}));
 const torch=group(p,-3.61,.57,z0);torch.rotation.y=.56;
 cyl(torch,0,.0,0,.429,2.06,mint,20).rotation.z=pi/2;
 cyl(torch,1.14,.0,0,.55,.61,mint,20,.46).rotation.z=-pi/2;
 cyl(torch,1.473,.0,0,.55,.141,dark,20).rotation.z=pi/2;
 cyl(torch,1.551,.0,0,.48,.023,flat(warm),20).rotation.z=pi/2;
 cyl(torch,-.24,.46,0,.188,.111,berry,12);
 yShade11(p,-3.61,.036,z0,5,4,.8);
 const disc=(p,x,y,z,w,h,d,c)=>{
    const m=mesh(p,raw18('paperShapes36',()=>new T.SphereGeometry(1,20,10)),c,x,y,z);
    m.scale.set(w,h,d);return m
 };
 const figure=new T.Group(),owl=group(stage,-1.1,-.33,.081);
 disc(figure,0,.039,0,1.12,1.239,.04,flat(dark));
 for(let s of sides){
   cyl(figure,s*.794,.95,0,.052,.91,flat(dark),8,.31).rotation.z=-.497*s;
   disc(figure,s*.431,.43,.058,.331,.357,.027,flat(warm));
   disc(figure,s*.472,.456,.088,.166,.198,.018,flat(dark));
   disc(figure,s*.95,-.19,0,.38,.81,.038,flat(dark)).rotation.z=s*.4
 }
 cyl(figure,0,.023,.087,.155,.31,flat(warm),3).rotation.z=pi;
 owl.add(batch(figure));
 const flutter=group(stage,1.18,.46,.127),wings=[];
 for(let s of sides){
   const wing=group(flutter);wings.push(wing);
   disc(wing,.28*s,.066,0,.354,.218,.044,flat(dark)).rotation.z=.58*s;
   disc(wing,.21*s,-.124,0,.239,.167,.041,flat(dark)).rotation.z=-.62*s;
 }
 for(let s of sides){
   cube(p,4.76,2.47,s*3.47,.18,3.65,.25,berry);
   for(let j=0;j<6;j++)cube(p,4.62,1.1+.56*j,s*3.47,.086,.147,.18,butter).rotation.x=pi/4
 }
 for(let j=0;j<7;j++){
   const u=j-3;
   oval17(p,4.72,4.29, u,.094,.21,.56,0xae2740);
   oval17(p,4.70,4.1, u,.091,.073,.115,0xf9ba4e)
 }
 // Two markings read in either order bring a spectator back next time.
 const web=cube(stage,0,1.2,.098,.026,1,.022,flat(dark)),guest=group(stage,0,.74,.14);
 const spider=new T.Group();
 disc(spider,0,0,0,.35,.343,.045,flat(dark));
 for(let d of sides){
   disc(spider,d*.14,-.02,.054,.081,.114,.034,flat(warm));
   for(let j=0;j<4;j++){
     const ax=d*(.374+.062*j),ay=.299-.133*j;
     rod12(spider,[d*.196,.201-.103*j,0],[ax,ay,0],.034,flat(dark));
     rod12(spider,[ax,ay,0],[ax+d*.11,ay-.186,0],.034,flat(dark))
   }
 }
 guest.add(batch(spider));guest.visible=web.visible=false;
 const lit=v=>{guest.visible=web.visible=v&&stats.marks36===3;owl.visible=flutter.visible=v;paper.material.color.setHex(v?0xffeaa0:0x977451)};
 lit(false);
 let curtain=-90;
 const pull=act17(X-2.96,.68,Z+3.1,'Click the torch',()=>{
   curtain=time;lit(true);sfx('button');
   yaw=atan2(6000+X+4.82-player.x,player.z-6000-Z);pitch=.084;lookTime=2.37;cameraStep(0,true);
   spark(L17(X+4.29,1.05,Z),6,warm,1);
   pull.name='Replay the shadows'
 },3.24);
 // Carved initials on a fruit crate plank. A real notch catches the light.
 const tablet=group(p,-4.99,1.52,-3.2);
 tablet.rotation.y=pi/2;
 roundBox(tablet,0,0,0,4.8,2.27,.28,0xb97b46,.116);solid(-4.99,1.32,-3.2,.29,2.67,4.73);
 function carve(parent,seq,h=.154){
   for(let i=1;i<seq.length;i++){
     let [a,b]=seq[i-1],[c,d]=seq[i];
     rod12(parent,[a,b-.057,h],[c,d-.057,h],.044,0xffce87);
     rod12(parent,[a,b,h+.025],[c,d,h+.025],.054,0x623621)
   }
 }
 function mark(parent,h){
   carve(parent,[[-1.82,.48],[-1.06,.56],[-1.16,-.36],[-1.42,-.58],[-1.8,-.46],[-1.92,-.23]],h);
   carve(parent,[[-.29,0],[.28,.06]],h);carve(parent,[[0,.33],[0,-.32]],h);
   const a=[];for(let i=0;i<=5;i++)a.push([1.32+.63*sin(i*4*pi/5),.66*cos(i*4*pi/5)]);
   carve(parent,a,h)
 }
 mark(tablet,.161);
 act17(X-4.43,1.13,Z-3.2,'Read the scratches',()=>{
   stats.marks36=(stats.marks36||0)|1;
   talk16('The first audience','“I made the owl. You made the wings. We both held up the sheet. So who was sitting on the first bench by the swings?” A star is carved next to June’s J.',{face:'owl'})
 },3.31);
 laneSteps17.push((dt,t,x,y,z)=>{
   const u=t-curtain;
   stage.visible=abs(x-X)<44&&abs(z-Z)<52;
   if(!stage.visible||!owl.visible)return;
   if(u>18){lit(false);return}
   const attending=guest.visible;
   owl.rotation.z=.1*sin(3*u)-.16;owl.position.x=-1.57+.43*sin(1.8*u);
   if(attending){
      const drop=.23+1.38*(.5+.5*sin(2*u));
      web.position.y=1.79-drop*.5;web.scale.y=drop;
      guest.position.y=1.79-drop;guest.rotation.z=.29*sin(u*5)
   }
   flutter.position.set(1.62+.85*cos(u*1.92),.36+.71*sin(4*u),.127);
   for(let i=0;i<2;i++)wings[i].scale.x=.16+.84*abs(cos(10*u));
 });
 yield;
 // A second child carved the same mark in the BACK of the bench, just
 // below the varnish line. Read the message from the path behind the seat.
 const cut=group(g,218,9.14,239.302);
 mark(cut,.007);
 act17(218,3.2,241.4,'Trace the carved star',()=>{
   stats.marks36=(stats.marks36||0)|2;
   talk16('Under the varnish','“I was here before the picture started. I came every night. I was too small to reach the seat.” Someone has drawn eight footprints and a torch.',{face:'spider'})
 },5.84).visible26=()=>player.z>6239.35;
 for(let i=0;i<4;i++)for(let s of sides)oval17(g,221.57+.23*s,8.49+i*.38+.08*s,239.306,.074,.113,.048,bark,true);
 for(let s of sides)rod12(g,[221.57+s*.49,8.39,239.314],[221.57+s*.49,9.88,239.314],.039,bark);
 for(let i=0;i<5;i++)rod12(g,[221.08,8.45+.344*i,239.312],[222.03,8.45+.344*i,239.312],.029,bark);
 yield;
 // A failed delivery. The paper dart has a map in its folds. Its return
 // flight goes over the pavement, making the original box easy to find.
 const dart=new T.Group(),plane=group(laneRoot17,-365,.53,114);
 function paperFace(a,b,c,tint){
   const geo=new T.BufferGeometry();
   geo.setAttribute('position',new T.Float32BufferAttribute([...a,...b,...c],3));
   geo.setIndex([0,1,2,2,1,0]);
   // Separate front and back normals on the paper edges.
   const split=geo.toNonIndexed();split.computeVertexNormals();
   mesh(dart,split,tint);
 }
 for(let d of sides){
   const nose=[0,.07,-1.93],tip=[1.59*d,.46,1.62],fold=[.193*d,.07,1.62],fin=[0,-.56,1.29];
   paperFace(nose,fold,tip,butter);paperFace(nose,fin,fold,d>0?0xc98f51:berry);
   for(let j=0;j<3;j++){
     const c=-.96+.74*j,l=(c+1.93)/3.55;
     rod12(dart,[d*.228*l,.09,c],[d*1.34*l,.089+.33*l,c],.023,blue)
   }
 }
 plane.add(batch(dart));
 const letterShadow=yShade11(laneRoot17,-365,.019,114,5.4,5.4,.56);
 let launched=-100;
 const launch=act17(-365,.5,114,'Unfold the dart',()=>{
   talk16('The loop','“Finch says a letter has to go somewhere. Mine comes straight back. That makes me the pilot AND the postbox.”  — Jules',{face:'plane',action:'Let it fly',go:()=>{
     launched=time;yaw=-.98;pitch=.44;lookTime=4.45;cameraStep(0,true);sfx('chirp:whistle');spark(L17(-365,.5,114),8,warm,2.4)
   }})
 },3.47);
 launch.visible26=()=>time-launched>5.45;
 laneSteps17.push((dt,t,x,y,z)=>{
   if(!(plane.visible=letterShadow.visible=abs(x+365)<116&&abs(z-103)<132))return;
   const u=clamp((t-launched)/5.45,0,1);
   if(u===1){
     plane.position.set(-365,.53,114);plane.rotation.set(0,-.72,0);letterShadow.visible=true;return
   }
   const a=u*tau,dx=sin(a),dz=cos(a),l=sin(u*pi);
   plane.position.set(-365-38*l*l-5*dx,.53+14*l+7*l*dx,114-30*l*l+9*dx);
   plane.rotation.order='YXZ';plane.rotation.set(.29*dz,atan2(19*dx+5*dz,9*dz-15*dx),-.54*l);
   letterShadow.visible=false
 });
 yield;
 // Two pairs of practice cones on the real pitch. The lightly deflated
 // football can be dribbled, kicked into either end, or nudged by a car.
 const skin=new T.Group(),R=1.79,F=389,C=164,football=group(laneRoot17,F,R+.04,C-26);
 mesh(skin,new T.SphereGeometry(R,26,18),0xffedcc);
 const dirs=[],vert=new T.IcosahedronGeometry(1,0).attributes.position;
 for(let j=0;j<vert.count;j++){
   const v=V().fromBufferAttribute(vert,j).normalize();
   if(!dirs.some(n=>n.dot(v)>.99))dirs.push(v)
 }
 for(let n of dirs){
    const around=dirs.filter(v=>v.dot(n)>.42&&v.dot(n)<.49);
    if(around.length!==5)continue;
    for(let v of around){
      if(dirs.indexOf(v)<dirs.indexOf(n))continue;
      let old;
      for(let k=2;k<=6;k++){
        const pos=n.clone().lerp(v,k/8).normalize().multiplyScalar(R+.008);
        if(old)rod12(skin,old.toArray(),pos.toArray(),.023,0x64728a);
        old=pos
      }
    }
    const e=around[0].clone().addScaledVector(n,-n.dot(around[0])).normalize(),b=n.clone().cross(e);
    const points=[],index=[];
    const pt=(a,r)=>n.clone().addScaledVector(e,r*cos(a)).addScaledVector(b,r*sin(a)).normalize().multiplyScalar(R+.022);
    points.push(...pt(0,0).toArray());
    for(let j=0;j<5;j++){
      const a=(j+.5)*tau/5;
      points.push(...pt(a,.162).toArray(),...pt(a,.304).toArray());
      const i=j*2+1,k=((j+1)%5)*2+1;
      index.push(0,i,k,i,i+1,k,k,i+1,k+1)
    }
    const patch=new T.BufferGeometry();patch.setAttribute('position',new T.Float32BufferAttribute(points,3));
    patch.setIndex(index);patch.computeVertexNormals();mesh(skin,patch,n.y>.72?berry:blue)
 }
 football.add(batch(skin));
 const shade=yShade11(laneRoot17,F,.038,C-26,6.76,5.38,.62);
 for(let d of sides)for(let k of sides){
    const x=F+14.12*k,z=C+55.87*d,c=d>0?0xf2593d:0x127cb6;
    roundBox(g,x,.165,z,3.59,.314,3.59,c,.13);
    cyl(g,x,1.49,z,.51,2.45,c,16,1.47);
    cyl(g,x,1.46,z,.907,.59,butter,16,1.142);
    cyl(g,x,2.71,z,.331,.072,dark,16);
    laneBox17(x,1.21,z,1.84,2.42,1.84);
 }
 const bvel=V();let cooled=0,goals=0,net=-1;
 const kick36=(power)=>{
   if(time<cooled||net>0)return;
   cooled=time+.25;
   let dx=football.position.x+6000-player.x,dz=football.position.z+6000-player.z;
   const len=hypot(dx,dz);
   if(len<.18){dx=sin(yaw);dz=-cos(yaw)}else{dx/=len;dz/=len}
   bvel.set(dx*power,power*.214,dz*power);sfx('pop');
   if(power>35)spark(player,7,butter,2.8)
 };
 const toe=act17(F,R+.03,C-26,'Kick the ball',()=>kick36(64),5.46);
 toe.visible26=()=>net<0&&time>=cooled;
 laneSteps17.push((dt,t,x,py,z)=>{
    const o=football.position;
    if(!(football.visible=shade.visible=abs(x-F)<188&&abs(z-C)<172))return;
    if(net>0){
      if(t>net){net=-1;o.set(F,6,C-26);bvel.set(0,0,0)}
    }else if(abs(py+1-o.y)<1.76&&hypot(o.x-x,o.z-z)<(ride?4.61:2.15)&&hypot(vel.x,vel.z)>1.2)kick36(ride?58:18);
    const y0=R+.037;
    if(net<0&&(bvel.lengthSq()>.005||o.y>y0+.001)){
      o.addScaledVector(bvel,dt);bvel.y-=27*dt;
      if(o.y<y0){o.y=y0;bvel.y=abs(bvel.y)>.85?-bvel.y*.385:0}
      const damping=Math.exp(-dt*(o.y>y0+.02?.326:.884));
      bvel.x*=damping;bvel.z*=damping;
      football.rotation.x+=bvel.z*dt/R;football.rotation.z-=bvel.x*dt/R;
      if(abs(o.x-F)>59.5){o.x=F+Math.sign(o.x-F)*59.47;bvel.x*=-.675}
      if(abs(o.z-C)>54.4){
        const d=Math.sign(o.z-C);
        o.z=C+d*54.37;
        if(abs(o.x-F)<11.7){
          spark(L17(o.x,o.y,o.z),26,warm,7.4);sfx('chirp:whistle');
          net=t+2.66;goals++;bvel.set(0,0,0);o.y=y0;
          toast('Goal!',goals===1?'A little boot goes a long way.':goals+' on this visit',3,1.89)
        }else bvel.z*=-.672
      }
    }
    shade.position.set(o.x,.091,o.z);
    toe.p.set(o.x+6000,o.y,o.z+6000)
 });
}

function* street17(){
 lamps25(laneRoot17,false);porch46(laneRoot17);
 yield;let g=new T.Group(),rng=seed8(1724),cream=0xffedcb,navy=0x263751;
 yield;for(let i=0;i<36;i++){
  yield;let a=tau*i/36,R=550+200*rng(),x=R*cos(a),z=R*sin(a),h=147+159*rng();
  yield;for(let k=0;k<5;k++)rng();
  yield;if(cos(a)<.5)rng()
 }
 yield;const dry=tex(512,512,(c,w,h)=>{
  c.fillStyle='#696679';c.fillRect(0,0,w,h);
  for(let j=0;j<4100;j++){
   c.fillStyle=['#ffffff14','#220f2931','#31213838','#eaad8736'][j%4];c.fillRect(rng()*w,rng()*h,1+2*rng(),1+2*rng())
  }
  c.strokeStyle='#31263b77';c.lineWidth=1.82;c.beginPath();let x=163,z=0;c.moveTo(x,0);
  for(let i=0;i<20;i++)c.lineTo(x+=rng()*31-15,z+=rng()*16);c.stroke()
 });
 yield;asphalt25(dry.image.getContext("2d"),512,512);dry.wrapS=dry.wrapT=T.RepeatWrapping;yield;dry.repeat.set(41,3);
 yield;tile17(g,-172,-2.2,0,1296,120,new T.MeshLambertMaterial({map:dry}),0,true);
 yield;const lawn=tex(512,512,(c,w,h)=>{
  c.fillStyle='#95c54d';c.fillRect(0,0,w,h);
  for(let j=0;j<96;j++){c.fillStyle=j%3?'#ffe54b0e':'#369b620e';c.beginPath();c.arc(rng()*w,rng()*h,33+rng()*56,0,tau);c.fill()}
  for(let j=0;j<2860;j++){c.fillStyle=['#35745051','#effd7a78','#fff39171','#12775540'][j%4];let x=rng()*w,y=rng()*w;c.beginPath();c.moveTo(x,y);c.lineTo(x+1,y-4);c.lineTo(x+6,y-2);c.fill()}
 });
 yield;lawn.wrapS=lawn.wrapT=T.RepeatWrapping;yield;lawn.repeat.set(19,5);
 yield;const grassMat=new T.MeshLambertMaterial({map:lawn});
 yield;for(let s of [-1,1]){
  yield;tile17(g,-172,0,s*289.5,1296,441,grassMat,0,true);
  yield* curb35(g,s);
  yield;for(let j=-32;j<=19;j++){
   yield;walk25(g,j*24,81*s,23.835,.07,23.95,[0xf5e5d1,0xeedbcb,0xffecd8][(j+33)%3],j,0);

   yield;if(abs(j)<19){
    for(let n=0;n<18;n++)rng();
   }
  }
  yield;cube(g,472,-.825,81*s,7.99,1.79,23.95,0xe9d6be);cube(g,-172,-.21,81*s,1296,.406,24,0xac9981);
  yield;for(let i=-6;i<=6;i++){
   yield;const x=i*67+(s>0?17:-24),z=s*(111+134*rng());
   yield;if(abs(x)<440&&abs(x)>5){
    for(let j=0;j<72;j++)rng()
   }
  }
  // Beyond the playable block, backyard fences, neighboring roofs and trees.
  yield;for(let j=-9;j<=9;j++){
   yield;let x=j*71,z=s*(279+rng()*65);
   yield;elm17(g,x,z,.72+.81*rng(),j+10,false)
  }
  yield;for(let j=-4;j<=4;j++){
   yield;let x=j*164+31,z=s*(385+60*rng()),h=52+31*rng();
   yield;cube(g,x,h*.5,z,152,h,108,[0xe3c39c,0xd8906a,0x819aac,0x88b39c][(j+5)%4]);
   yield;for(let d of [-1,1])panel25(g,5,x,h+10,z+d*27,158,4,64,0x754254).rotation.x=d*.39;
   yield;cube(g,x,h-.72,z-54*s,151,2.37,3.1,0xffebcf);
   cube(g,x,.49*h,z-54*s,151,1.54,2,0xffddbe);
   for(let n=-2;n<=2;n++)for(let k=0;k<2;k++){
    let u=x+n*26,y=k?h-15.65:.239*h;
    cube(g,u,y,z-54.33*s,16.83,19.38,1.57,0xfff2db);
    panel25(g,(j+n*2+k+10)%5===0?13:8,u,y,z-55.17*s,14.47,17.14,0,0xffffff,s>0?pi:0);
    cube(g,u,y,z-55.49*s,.72,17.24,.57,0xfff2db);
    cube(g,u,y+1,z-55.49*s,14.66,.76,.65,0xfff2db);
   }
  }
  yield;for(let j=-23;j<=23;j++){
   yield;let x=j*20.58;yield;panel25(g,11,x,10.3,256*s,20.4,20.5,1.2,0xc48752);
   yield;for(let h of [5,19.86])cube(g,x,h,255.31*s,20.48,1.72,.97,0x975c3c);
   yield;cube(g,x+10.24,11,255*s,1.52,22,2.11,0x9a5b34)
  }
  yield;for(let j=-4;j<=4;j++)if(Math.abs(j)>1)elm17(g,s*(491+rng()*23),j*57,1.32,j+5,false);
  yield;for(let z of [-174,175]){
   yield;cube(g,475.6*s,9.1,z,1.27,18.1,162,0xbd7945);
   yield;for(let j=-4;j<=4;j++)cube(g,475*s,10.12,z+j*19,2.31,20.2,2.4,0xe3a86a)
  }
  // Two closed ends marked by actual striped barriers, with visible road continuing.
  yield;if(s<0)for(let z of [-77,-37,0,37,77]){
   yield;const f=group(g,s*471,0,z);
   yield;for(let k of [-1,1])for(let q of [-1,1])cube(f,2.43*q,4,k*12,1.44,15,1.75,cream).rotation.z=q*.43;
   yield;cube(f,0,9.5,0,1.78,5.4,35,cream);
   yield;for(let j=-2;j<=2;j++)cube(f,0,9.5,j*6.55,1.95,5.41,3.8,0xf76c31).rotation.x=.37;
   yield;for(let d of [-1,1])cyl(f,0,13.28,d*10,1.33,2.42,flat(0xffbc2b),9);
   yield;laneBox17(471*s,4.99,z,7,14,34)
  }
  yield;if(s<0)for(let k of [-1,1])for(let j=0;j<4;j++)elm17(g,(527+j*82)*s,93*k,.98+rng()*.45,j,false);
 }
 yield;for(let x of walkCentres35)for(let j=-6;j<=6;j++)cube(g,x,-2.162,j*8.27,23,.064,4.74,0xffedcb);
 yield;for(let j=-23;j<=16;j++)if(!walkCentres35.some(v=>abs(v-j*28)<26))for(let s of [-1,1])cube(g,j*28,-2.135,s*1.1,15,.057,.68,0xffc551);
 yield;for(let x of [-160,158])for(let s of [-1,1]){
  yield;elm17(g,x,s*111,1.02,s>0?2:0);
  yield;lampPost17(g,x+(s>0?12:-12),s*66,s);
 }
 yield;for(let i=0;i<11;i++)rng();
 for(let [x,z,v,k] of [[-433,-112,.89,2],[-428,113,.934,3],[-80,-130,.795,3]]){
   yield;elm17(g,x,z,v,k)
 }
 yield;car17(g,-128,-40,0xf35d38,true);yield;car17(g,196,40,0x28a4ba);
 yield;for(let i=0;i<244;i++){
   yield;let s=i%2?-1:1,x=(rng()-.5)*920,z=s*(48+rng()*33),y=abs(z)<55?-2.105:abs(z)<60?-2.05:.173;
   if(abs(z)>55.8&&abs(z)<69&&approaches35[s<0?0:1].some(([a,w])=>abs(a-x)<w*.5+1.35)){rng();rng();rng();continue}
   yield;let o=oval17(g,x,y,z,.42+rng()*.76,.083,1.12+rng()*.34,[0xfac447,0xe88034,0xa1b83d,0xb57440][i%4],true);yield;o.rotation.y=rng()*tau
 }
 yield;if(typeof culvert17==='function')culvert17(g);
 yield* nooks36(g);
 yield;const built=yield* batch18(g,false,86);yield;laneRoot17.add(built);
}
function lampPost17(g,x,z,s){
 const green=0x24505b,brass=0xc58b41;
 for(let [y,r,h,c] of [[2,2,4,green],[4,1.7,.92,brass],[20,.8,33,green],[36,1.2,.96,brass],[37,2.61,.82,green],[40.63,2.17,6.58,flat(0xffedb4)],[44,3,.79,green],[46,.53,1.4,brass]])cyl(g,x,y,z,r,h,c,8);
 cyl(g,x,45,z,.31,2,green,8,3.21);
 for(let a=0;a<4;a++)rod12(g,[x+2.13*sin(a*pi/2),37,z+2.13*cos(a*pi/2)],[x+2.13*sin(a*pi/2),44,z+2.13*cos(a*pi/2)],.21,green);
 laneBox17(x,22,z,2.47,44,2.47);
 cube(g,x,32,z-1.12*s,26,5.42,.58,green);
 plaque17(g,x,32,z-1.45*s,25.98,5.33,'Finch Lane','#087d72','#fff5ce',s>0?pi:0);
 yShade11(g,x,0,z,8,8,.6)
}
// The things the gardener missed. Keep the cut kerbs and walks clear.
// Positions are in street coordinates. Living things here are flowers and
// weeds. Drift seeds, leaves, loose kernels and lids on the wind after hits.
function popUp17(){
 const targets=[],batches=[],particles=[],rng=seed8(281636),stamp=new T.Object3D();
 const milk=0xfff3d3,pine=0x336754,butter=0xffbd2e,kelly=0x82b33e,ruby=0xe23d47;
 // Each reusable mesh costs a single batch, including the shadows. Everything
 // belongs to this street and is released with the street's loading ledger.
 function drawset(kind,count,source,material){
   const m=new T.InstancedMesh(source,material,count);
   m.name='Finch / '+kind;m.count=0;m.visible=false;m.frustumCulled=false;
   m.instanceMatrix.setUsage(T.DynamicDrawUsage);laneRoot17.add(m);batches.push(m);
   return m
 }
 function model(kind,count,build){
   const g=new T.Group();build(g);
   const o=batch(g).children[0];o.material.side=T.DoubleSide;
   return drawset(kind,count,o.geometry,o.material)
 }
 function emit(m,x,y,z,s=1,ry=0,rx=0,rz=0,d=s,h=s){
   if(m.count>=m.instanceMatrix.count)return;
   stamp.position.set(x,y,z);stamp.scale.set(s,h,d);
   stamp.rotation.set(rx,ry,rz,'YXZ');stamp.updateMatrix();
   m.setMatrixAt(m.count++,stamp.matrix)
 }
 const shadow=yShade11(new T.Group(),0,0,0,1,1,.53);
 const contact=drawset('ground contact',40,shadow.geometry,shadow.material);
 const tipGeo=new T.SphereGeometry(1,7,4);
 const bead=(p,x,y,z,a,b,c,col)=>{
   const o=max(a,b,c)<.18?mesh(p,tipGeo,col,x,y,z):ball(p,x,y,z,1,col);o.scale.set(a,b,c);return o
 };
 // A shallow folded blade follows the midrib, with two differently lit faces.
 const blade=(()=>{
   const a=[],idx=[];
   for(let i=0;i<=6;i++){
    let v=i/6,w=.48*sin(pi*v)**.69;
    for(let side of [-1,0,1])a.push(w*side,.18*sin(v*pi)+abs(side)*w*.34+.08*v,v);
    if(i<6)for(let j=0;j<2;j++){let t=i*3+j;idx.push(t,t+3,t+1,t+3,t+4,t+1)}
   }
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(a,3));
   g.setIndex(idx);g.computeVertexNormals();return g
 })();
 function leaf(p,x,y,z,angle,len,w,col,tip=0){
   const f=mesh(p,blade,col,x,y,z);f.scale.set(w,len,len);f.rotation.set(-tip,angle,0,'YXZ');return f
 }
 function rosette(g,r,y){
   for(let j=0;j<9;j++)leaf(g,0,y,0,j*2.39,r*(.76+.21*rng()),r*(j%2?.38:.49),j%3?[0x94c039,0x64a044][j%2]:0x398653,.27*rng())
 }
 function cloud(g,x,y,z,r){
   bead(g,x,y,z,.57*r,.57*r,.57*r,0xffefbf);
   // A cup of fine spokes at each seed. Both sides are visible in close-up.
   const points=[],index=[];
   for(let j=0;j<12;j++){
     const t=tau*j/12,v=index.length/3*3;
     points.push(0,0,0,.196*cos(t),.074,.196*sin(t),.188*cos(t+.32),.074,.188*sin(t+.32));
     index.push(v,v+2,v+1)
   }
   const parasol=new T.BufferGeometry();
   parasol.setAttribute('position',new T.Float32BufferAttribute(points,3));parasol.setIndex(index);
   parasol.computeVertexNormals();
   const spoke=new T.CylinderGeometry(.008,.015,1,4,1,true);
   for(let j=0;j<52;j++){
     const t=j*2.4,h=(j+.5)/26-1,v=sqrt(1-h*h),u=v*sin(t),w=v*cos(t),rj=r*(1+.043*cos(3*t));
     const dir=V(u,h,w),fluff=mesh(g,parasol,j%4?0xfffdee:0xffeed7,x+u*rj,y+h*rj,z+w*rj);
     fluff.quaternion.setFromUnitVectors(up,dir);
     const stalk=mesh(g,spoke,milk,x+.76*rj*u,y+.76*rj*h,z+.76*rj*w);
     stalk.scale.y=.53*rj;stalk.quaternion.copy(fluff.quaternion)
   }
 }
 function clock(g){
   rosette(g,1.47,.016);
   rod12(g,[0,.04,0],[.23,1.81,.06],.052,pine);
   rod12(g,[.23,1.81,.06],[.17,3.39,.16],.048,kelly);
   cloud(g,.17,3.39,.16,.518);
   rod12(g,[0,.08,0],[-.65,2.25,-.48],.047,pine);
   for(let i=0;i<16;i++)leaf(g,-.65,2.22,-.48,i*2.4,.34+.12*(i%2),.14,i%2?0xffd333:0xffae0c,.23+.07*(i%4));
   bead(g,-.65,2.32,-.48,.213,.132,.213,butter)
 }
 const autumn=[0xea662b,0xcf5631,0xf39225,0xfebd32,0xbe4627,0xe79923,0xe0522a];
 function leaves(g){
   for(let i=0;i<27;i++){
     const tier=Math.floor(i/9),u=i*2.4,sz=1.77-.27*tier,drift=.34+.46*rng();
     const q=group(g,.44*sin(i*7),.01+.18*tier+.031*rng(),.35*cos(i*3));
     q.rotation.y=u;
     leaf(q,0,.004,-.25,0,sz,sz*drift,autumn[i%7],-.086+.098*tier+.15*rng());
     if(i%4===1)rod12(q,[0,.037,-.28],[0,.25*sz,.64],.024,0x974b26)
   }
 }
 function caps(g){
   rosette(g,1.44,.012);
   for(const [x,z,h,r,c] of [[-.48,-.05,1.72,.69,0xd65727],[.62,.24,1.04,.43,0xf09627],[.36,-.48,.64,.304,0xb9481d]]){
     const t=group(g,x,0,z);t.rotation.z=-x*.22;
     cyl(t,0,h*.4,0,.185*r,h*.83,milk,12,.47*r);
     bead(t,0,h-.34*r,0,.98*r,.167*r,.98*r,0xffdaa2);
     mesh(t,new T.SphereGeometry(1,16,7,0,tau,0,pi*.5),c,0,h-.33*r,0).scale.set(r,.91*r,r);
     for(let j=0;j<8;j++){
       const a=2.399*j,v=.26+.09*j,f=.043+.071*r;
       const o=bead(t,v*sin(a)*r,h+r*(.91*sqrt(1-v*v)-.33),v*cos(a)*r,f,.029,f,milk);
       o.quaternion.setFromUnitVectors(up,V(v*sin(a),sqrt(1-v*v),v*cos(a)))
     }
   }
 }
 function pot(g){
   cyl(g,0,.878,0,1.23,1.756,0xb95932,24,.84);
   cyl(g,0,1.673,0,1.339,.368,0xe58047,24,1.323);
   cyl(g,0,1.858,0,1.161,.065,0x653b2b,22);
   cyl(g,0,.866,0,1.094,.159,0xf7bc63,24,1.06);
   rosette(g,1.45,1.89);
   for(let [x,y,z] of [[-.513,3.94,.198],[.49,3.2,.423],[.116,3.65,-.659]]){
    rod12(g,[0,1.9,0],[x,y,z],.047,pine);
    leaf(g,x*.44,1.8+.51*(y-1.8),z*.4,3.13*z,.721,.36,kelly,.27);
    const q=group(g,x,y,z);q.rotation.set(z*1.33,0,-x*1.23);
    for(let j=0;j<11;j++)leaf(q,0,0,0,j*tau/11,.61,.29,milk,-.04);
    bead(q,0,.09,0,.249,.144,.249,butter)
   }
 }
 function corn(g,x,y,z,r=1){
   const p=group(g,x,y,z);p.scale.setScalar(r);
   for(let i=0;i<3;i++)mesh(p,new T.SphereGeometry(1,7,4),i?0xffebad:0xffd36a,.082*sin(2.1*i),.07*(i===2),.087*cos(2.1*i)).scale.set(.133,.124,.115)
 }
 function popcorn(g){
   // Rolled paper carton, flower fold and a little trail towards the porch.
   const p=group(g,0,0,0);
   cyl(p,0,1.13,0,1.026,2.25,milk,28,.793);
   for(let j=0;j<9;j++)mesh(p,new T.CylinderGeometry(1.045,.807,2.168,4,1,true,j*tau/9,pi/9),ruby,0,1.135,0);
   for(let y of [.1,2.267])cyl(p,0,y,0,y>1?1.082:.839,.106,ruby,28);
   for(let k of [-1,1]){
     cyl(p,0,1.18,.938*k,.515,.077,0x721c38,24).rotation.x=pi/2;
     starStamp(p,0,1.18,k*.999,.393,butter).rotation.y=k<0?pi:0
   }
   for(let j=0;j<24;j++){
     const r=sqrt(j/24)*.927;
     corn(p,r*sin(j*2.4),2.562-r*.24+rng()*.113,r*cos(j*2.4),1.13)
   }
   for(let j=0;j<4;j++)corn(g,sin(j*1.67)*(1.32+rng()),.125,cos(j*1.67)*1.47,.95)
 }
 function cup(g){
   const p=group(g,0,.741,0);p.rotation.z=pi/2-.127;
   cyl(p,0,0,0,.83,2.04,milk,24,.573);
   cyl(p,0,-.941,0,.593,.153,0xf4d493,24);
   cyl(p,0,.044,0,.813,1.18,pine,24,.66);
   for(let s of [-1,1]){
    cyl(p,0,.058,.757*s,.403,.097,milk,22).rotation.x=pi/2;
    const bean=bead(p,0,.065,.827*s,.168,.28,.055,0x84462d);
    bean.rotation.z=.58;
    rod12(p,[-.123,.238,.89*s],[.121,-.111,.89*s],.02,0xffbc5c)
   }
   cyl(p,0,1.053,0,.917,.153,0x253147,24);
   cyl(p,0,1.194,0,.747,.143,0x34455a,24,.811);
   cyl(p,.554,1.269,0,.11,.023,0x101725,12);
   ring(p,0,1.273,0,.322,.031,0x263852).rotation.x=pi*.5
 }
 function juice(g){
   cube(g,0,.892,0,1.108,1.781,.827,0x119d9d);
   for(let s of [-1,1]){
     const y=s>0?1.681:.133;
     cube(g,0,y,0,1.125,.216,.839,0xffe083);
     const z=.431*s;
     cyl(g,0,.812,z,.412,.039,milk,24).rotation.x=pi/2;
     bead(g,0,.803,z*1.1,.331,.321,.053,0xff7126);
     bead(g,.086,1.195,z*1.13,.179,.095,.038,0x72b43e).rotation.z=.46;
     cube(g,0,1.397,z, .615,.072,.022,milk)
   }
   cyl(g,-.262,1.798,.112,.124,.03,milk,14);
   rod12(g,[-.26,1.79,.11],[-.33,2.25,.12],.051,ruby);
   rod12(g,[-.33,2.25,.12],[.099,2.44,.13],.05,ruby);
   for(let j=0;j<3;j++)cyl(g,-.288-j*.019,1.903+j*.123,.11,.054,.05,milk,10)
 }
 const items=[
  // Mature trees, swept kerb and front gardens on the house side.
  ['leaf',-421,-101],['caps',-408,-99],['clock',-383,-65.7],
  ['leaf',-322,-56.9],['cup',-198,-57.6],['clock',-186,-99.7],
  ['caps',-147,-102],['leaf',-176,-57.3],['cup',-81,-57.7],
  ['leaf',-69,-108],['caps',-58,-101],['clock',-35,-65.9],
  ['clock',44,-65.8],['leaf',132,-57.3],['caps',152,-100],
  ['pot',211,-99],['pot',215.1,-99.77],['leaf',280,-57.7],
  ['clock',341,-65.7],['caps',415,-98],
  // The park, street cinema and pilot's lawn opposite.
  ['leaf',-412,99.6],['clock',-391,103],['clock',-316,65.9],
  ['leaf',-192,57.4],['caps',-149,103],['clock',-81,65.7],
  ['corn',58,97],['leaf',147,57.4],['juice',239,57.45],
  ['clock',273,66],['juice',297,97],['leaf',349,57.7],['juice',412,96.8]
 ];
 const counts=k=>items.filter(([type])=>type===k).length;
 const spec={
   clock:[clock,1.19,4,2.72,0xfff9d3,'silk'],leaf:[leaves,1.82,1.24,.55,0xf4932f,'leaf'],
   caps:[caps,1.12,2.19,1.1,0xffb74c,'puff'],pot:[pot,1.34,4.15,1.91,0xff8e4a,'clay'],
   corn:[popcorn,1.21,2.88,1.31,0xffdb62,'corn'],cup:[cup,1.13,1.78,.85,0x58be97,'paper'],
   juice:[juice,.89,2.45,1.08,0xff992d,'splash']
 };
 for(let [k,a] of Object.entries(spec))a.push(model(k,counts(k),a[0]));
 const limit=42;
 const scraps={
   silk:model('parachute seeds',limit,p=>{
     rod12(p,[0,-.26,0],[0,.16,0],.013,0xe9c48a);
     bead(p,0,-.281,0,.028,.063,.032,0x844b2d);
     for(let j=0;j<6;j++)leaf(p,0,.14,0,tau*j/6,.165,.088,milk,.1)
   }),
   leaf:drawset('loose leaves',limit,blade,new T.MeshLambertMaterial({color:0xff952a,side:T.DoubleSide})),
   puff:model('spores',limit,p=>bead(p,0,0,0,.108,.112,.115,milk)),
   clay:model('broken terracotta',limit,p=>cube(p,0,0,0,.427,.106,.266,0xe98454)),
   corn:model('loose popcorn',limit,p=>corn(p,0,0,0)),
   paper:model('card scraps',limit,p=>cube(p,0,0,0,.313,.036,.531,milk)),
   splash:model('juice spray',limit,p=>bead(p,0,0,0,.105,.164,.115,0xff8f29)),
   lid:model('cup lid',limit,p=>cyl(p,0,0,0,.891,.169,0x36445a,25))
 };
 function scatter(kind,x,y,z,floor,dir){
   const floats=kind==='silk'||kind==='puff'||kind==='leaf';
   const count=kind==='puff'?18:kind==='corn'?14:11;
   for(let j=0;j<count;j++){
     const a=j*2.4+.4*rng(),d=1.25+4*rng(),k=kind==='paper'&&!j?'lid':kind;
     const ttl=floats?1.46+rng():.73+.63*rng();
     if(particles.length>=70)particles.shift();
     particles.push({shape:scraps[k],x,y,z,floor,age:0,a,ttl,floats,k,
       vx:d*cos(a)+1.37*(dir?.x||0),vz:d*sin(a)+1.37*(dir?.z||0),
       vy:3+6*rng(),s:k==='lid'?1:.79+.37*rng()})
   }
 }
 for(let [kind,x,z] of items){
    const [fn,r,h,cy,color,fx,m]=spec[kind],y=abs(z)<60?-2.13:0;
    const size=.933+.117*rng(),rot=(rng()-.5)*1.36+(z>0?pi:0);
    // A terracotta rim supports the toy. Move the same collider and its
    // ray bounds below the map when the pot breaks, restoring both together.
    const rim=kind==='pot'?laneBox17(x,y+.94*size,z,1.95*size,1.88*size,1.95*size):null;
    function setRim(show){
      if(!rim)return;
      rim.box.min.y=rim.y1=show?y:-90;rim.box.max.y=rim.y2=show?y+1.88*size:-89
    }
    const b={lane17:true,isBug:true,out11:true,center:L17(x,y+cy*size,z),r:r*size,h:h*size,
      state:0,alive:true,until:0,obj:new T.Group(),debris36:kind,
      hit:(d,g)=>{
        if(!b.alive)return;
        setRim(false);b.alive=b.obj.visible=false;b.until=time+32;b.state=2;
        scatter(fx,x,y+cy*size,z,y,d);spark(b.center,6,color,4.2);
        sfx(kind==='clock'?'petal.pop':kind==='juice'?'drip8':'pop');
        point(kind==='clock'||kind==='caps'?70:55);
        if(race13)run13.hits++;if(typeof g==='number')setStat('gun'+g,1)
      }};
    b.obj.position.set(x,y,z);
    laneTargets17.push(b);targets.push({b,x,y,z,size,rot,m,r,kind,setRim})
 }
 laneSteps17.push((dt,t,x,py,z)=>{
   for(const m of batches)m.count=0;
   for(const a of targets){
     const {b,x:u,y,z:w,size,rot,m,r,kind}=a;
     const dd=(u-x)**2+(w-z)**2;
     if(!b.alive&&t>b.until&&dd>26*26){a.setRim(true);b.alive=true;b.state=0}
     if(!(b.obj.visible=b.alive&&dd<217*217))continue;
     if(ride&&b.center.distanceToSquared(player)<(b.r+(ride.i===3?4:2.52))**2){b.hit();continue}
     // A sprint can kick up a drift just like a passing wheel. Walking
     // ordinarily, inspecting with the ruler and walking above it are safe.
     if(!ride&&grounded&&sprint10>.66&&vel.lengthSq()>164&&kind!=='pot'&&
        abs(py-y)<.4&&dd<(b.r+.32)**2){b.hit();continue}
     const s=size*(dd<164*164?1:clamp((217-sqrt(dd))/53,0,1));
     const sway=kind==='clock'?.064*sin(t*1.84+w)+.01*sin(t*4.8+u):0;
     emit(m,u,y,w,s,rot,0,sway);
     emit(contact,u,y+.035,w,r*s*2.91,0,-pi/2,0,1,r*s*2.47)
   }
   for(let j=particles.length-1;j>=0;j--){
     const a=particles[j],v=a.age+=dt;
     if(v>=a.ttl){particles.splice(j,1);continue}
     const drift=a.floats,t=v/a.ttl,s=a.s*min(1,4*(1-t));
     a.vy-=dt*(drift?5.55:21.44);
     a.x+=dt*(a.vx+(drift?1.49*sin(v*4+a.a):0));
     a.z+=dt*(a.vz+(drift?1.49*cos(v*4+a.a):0));
     a.y+=dt*a.vy;
     if(a.y<a.floor+.08){a.y=a.floor+.08;a.vy=abs(a.vy)*.39;a.vx*=.66;a.vz*=.66}
     const upright=a.k==='silk';
     emit(a.shape,a.x,a.y,a.z,s,a.a+v*3,upright?0:v*7,upright?.31*sin(v*5+a.a):a.a-v*5)
   }
   for(const m of batches){
     m.visible=m.count>0;
     if(m.visible)m.instanceMatrix.needsUpdate=true
   }
 })
}

// A pocket-sized pilot at Finch Park.
items16({kite17:['Caper','A little red kite with a newspaper tail. Run on foot across the striped grass at Finch Park to catch the wind.','kite']});
function* parkLot17(l){
 yield;const {g,live,box,action,pad,shade,tick,done,win}=l;
 yield;const red=0xe93e38,orange=0xff7b31,gold=0xffca30,blue=0x2076bf,navy=0x174470,
 skyC=0x36d8e5,cream=0xfff3cf,white=flat(0xfffbe0),dark=0x23314e,peach=0xffa389,
 mint=0x47b990,wood=0xad6745,ss=[-1,1],rng=seed8(3091),gem=new T.IcosahedronGeometry(1,0);
 function B(x,y,z,w,h,d,c,solid=false){if(solid)box(x,y,z,w,h,d);return cube(g,x,y,z,w,h,d,c)}
 function O(p,x,y,z,r,h,d,c){let m=mesh(p,gem,c,x,y,z);m.scale.set(r,h,d);return m}
 function pipe(p,a,b,r,c){let v=V(...b).sub(V(...a)),o=cyl(p,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,r,v.length(),c,8);o.quaternion.setFromUnitVectors(up,v.normalize());return o}
 function put(p,x,y,z){let m=batch(p);m.position.set(x,y,z);live.add(m);return m}
 function paper(p,x,y,z,c,a,b,d){
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute([...a,...b,...d,...a,...d,...b],3));geo.computeVertexNormals();
  mesh(p,geo,c,x,y,z)
 }
 function pennon(p,x,y,z,c){paper(p,x,y,z,c,[0,0,0],[8,-2,0],[0,-4,0])}
 // Finch Park. A paved entrance centred on the rubber play court and a
 // smaller flush apron at midfield. Leave the run-out of the slide free.
 for(let j=0;j<3;j++)for(let k of ss){
   panel25(g,j===2&&k===1?2:0,-78+6*k,-.11,98.75+j*11.5,12,.42,11.5,0xffebc6);
   panel25(g,0,-78+12.5*k,-.11,98.75+j*11.5,1,.42,11.5,0xcc8154)
 }
 box(-78,0,110.25,26,.2,34.5);
 for(let k of ss){
   panel25(g,0,73+k*5.5,-.11,97.5,11,.42,9,0xf6e8c8);
   B(73+10.59*k,.132,97.5,.42,.064,8.9,mint)
 }
 box(73,0,97.5,22,.2,9);
 // Inset kite in the pavers. Restrict the planting to two beds outside
 // the entrance. All top edges are landable from the playground side.
 const kiteMark=group(g,-78,.136,110.31);
 for(let j=0;j<4;j++){
   const a=j*pi*.5;
   const v=group(kiteMark);v.rotation.y=a;
   paper(v,0,0,0,[orange,blue,mint,red][j],[.08,0,.08],[.08,0,4.18],[4.18,0,.08])
 }
 for(let j of ss){
   const x=-78+j*28,z=106.6;
   panel25(g,4,x,1.064,z,22.51,2.12,11.83,0xb06842);
   box(x,1.17,z,22.51,2.34,11.83);
   B(x,2.17,z,22.86,.39,12.06,cream);B(x,2.39,z,21.31,.12,10.6,0x64423a);
   for(let k of ss){
     forest25.add(0,k===j?'bush':'bloom',l.world(x+4.93*k,2.32,z+1.3),5.3,5.65,3.63,false);
     box(x+4.93*k,4.67,z+1.3,7.9,4.51,5.94)
   }
   for(let k=0;k<7;k++)forest25.add(0,k%2?'daisy':'buttercup',l.world(x-8.72+2.91*k,2.44,z-3.16),1.35,1.88,1.34);
   shade(x,.02,z,32,17,.55)
 }
 yield;
 // Safety tiles, climbing tower and scalloped striped canopy.
 yield;for(let i=0;i<11;i++)for(let j=0;j<9;j++)
  B(-124+11*i,.052,133+11*j,10.78,.16,10.78,[(i+j)%2?0x3d949d:0x459da5,0xd48e58][+(j===8||!j||!i||i===10)]);
 yield;shade(-30,.13,185,67,65,.65);
 yield;B(-30,22.08,185,24,1.84,24,navy,true);yield;B(-30,22.7,185,24.37,.51,24.39,orange);
 yield;for(let i=0;i<13;i++)B(-41.03+1.84*i,22.99,185,1.73,.09,23.7,i%2?0xffdd76:gold);
 yield;for(let a of ss)for(let b of ss){
  yield;let X=-30+a*10.92,Z=185+b*10.92;
  yield;cyl(g,X,20,Z,.98,40,blue,10);yield;box(X,20,Z,1.75,40,1.75);
  yield;for(let y of [.6,20.69,31.64,39.3])cyl(g,X,y,Z,1.31,.89,mint,10);
  yield;O(g,X,40,Z,1.55,2.1,1.55,gold)
 }
 yield;for(let a of ss){
  yield;let X=-30+11*a;
  yield;for(let j=0;j<8;j++){
   yield;if(a===1)B(-39+j*2.55,26.62,196,.79,7.24,.93,j%2?orange:gold,true);
   yield;if(j<2||j>5)B(X,26.62,176+j*2.55,.94,7.24,.79,j%2?red:gold,true)
  }
  yield;for(let z of [176.5,193.5])B(X,30.04,z,1.22,1.25,6.24,gold,true)
 }
 yield;B(-30,30.05,196,22.15,1.32,1.24,red,true);
 for(let s of ss){
   B(-30+s*7.44,26.6,174,.72,7.25,.9,orange,true);
   B(-30+s*9.15,30.05,174,4.15,1.18,1.17,red,true)
 }
 yield;cyl(g,-30,45,185,.85,12,red,32,18.88);
 yield;cyl(g,-30,40.08,185,18.94,2.15,orange,8);
 yield;cyl(g,-30,54,185,.34,8,navy,8);yield;pennon(g,-30,58,185,gold);
 yield;for(let j=0;j<8;j++){
  yield;let a=j*pi/4,s=sin(a),c=cos(a);
  yield;pipe(g,[-30,51,185],[-30+19*s,39.3,185+19*c],.52,gold);
  yield;O(g,-30+19*s,39.16,185+19*c,1.11,1.4,1.11,cream)
 }
 // Clearance under the slide is real. Its sloped top uses the same
 // continuous tread logic as the house stairs, including the upper lip.
 yield;const f=flight10(l.world(-30,0,128),0,1,12.7,45,23,24,14,.046);
 yield;const slope=Math.atan2(23,45);
 yield;B(-30,11.08,150.5,13,.81,hypot(45,23),skyC).rotation.x=-slope;
 yield;for(let s of ss){
  yield;B(-30+6.72*s,12.34,150.5,1.08,2.92,51.14,gold).rotation.x=-slope;
  yield;O(g,-30+6.72*s,1.22,127.72,.68,1.58,1.1,orange);
  yield;for(let i=0;i<12;i++)box(-30+6.72*s,23*(i+.5)/12+.86,128+45*(i+.5)/12,1,3.39,3.8)
 }
 yield;for(let i=0;i<24;i++){
  yield;let a=(i+.5)/24;
  yield;box(-30,a*23-.55,128+45*a,12.4,1.24,1.9).flight10=f
 }
 yield;pad(-11,0,184,41);yield;pad(-49,0,184,41);
 // Swing set with two leather bucket seats. A toy can jump from them.
 yield;const arcs=[];
 yield;for(let x of [-123,-93,-63]){
  yield;for(let s of ss){
   yield;pipe(g,[x,0,178+14*s],[x,41,178],1.13,blue);
   yield;for(let j=0;j<5;j++)box(x,4+8*j,178+14*s*(1-(j+.5)/5),2.17,8.3,3.62);
   yield;cyl(g,x,.48,178+14*s,1.88,.88,orange,9)
  }
  yield;pipe(g,[x,22,171.5],[x,22,184.5],.61,red)
 }
 yield;pipe(g,[-126,41,178],[-60,41,178],1.18,gold);yield;box(-93,41,178,66,2.18,2.18);
 yield;for(let j=0;j<2;j++){
  yield;let x=-108+j*30;
  yield;const b=new T.Group();
  yield;for(let s of ss){
   yield;pipe(b,[s*5,0,0],[s*4.7,-31.8,0],.172,navy);
   yield;pipe(b,[s*4.7,-24.5,0],[s*4.7,-31.8,2.82],.17,cream);
   yield;pipe(b,[s*4.7,-24.5,0],[s*4.7,-31.8,-2.82],.17,cream);
   yield;O(b,s*5,-1,0,.86,.9,.86,orange)
  }
  yield;cube(b,0,-32,0,10.14,.95,6.35,red);
  yield;cube(b,0,-32.55,0,9.91,.27,5.99,navy);
  yield;shade(x,.13,178,19,16,.47);
  yield;let arc=put(b,x,41,178),last=-20;
  yield;for(let k=0;k<7;k++){
   yield;let xx=x-12+4*k;
   yield;paper(g,xx,40.65,177.87,[red,skyC,gold,mint][k%4],[-1.65,0,0],[0,-3.6,0],[1.65,0,0])
  }
  yield;const seat=action(x,9,178,'Launch!',()=>{
   if(ride)return;
   last=time;launchReset();vel.y=48;grounded=false;sfx('pad');spark(player,25,gold,6);
   alarm.push.set(0,0,-32);yaw=0;pitch=-.15;lookTime=2
  },4.62);
  yield;let perch=box(x,8.95,178,10.15,1.05,44);
  yield;const hinge=l.world(x,41,178);
  yield;perch.z1=hinge.z-3.22;yield;perch.z2=hinge.z+3.22;
  yield;arcs.push(t=>{
   let a=sin(1.2*t+j*2)*(.084+(t-last<6?.51*(1-(t-last)/6):0));
   arc.rotation.x=a;
   let z=178-32*sin(a),y=41-32*cos(a);
   let wz=hinge.z+z-178;
   if(grounded&&!ride&&abs(player.y-perch.y2)<.07&&inside(perch,player.x,player.z)&&abs(wz-perch.z)<1){
    player.y=y+.48;player.z+=wz-perch.z
   }
   seat.p.set(hinge.x,y+1,wz);perch.z=wz;
   perch.y1=y-.52;perch.y2=y+.48;perch.z1=wz-3.22;perch.z2=wz+3.22;
   perch.box.min.set(perch.x1,perch.y1,perch.z1);perch.box.max.set(perch.x2,perch.y2,perch.z2)
  });
  yield;pad(x,0,168,30)
 }
 // Benches with open foot wells, timber slats and bolted iron uprights.
 // A worn red backpack and a forgotten drink suggest a game in progress.
 yield;for(let x of [-98,-26,74]){
  const cedar=x===-26?0xbd6f3c:0xcb8043,bronze=0xd9a762;
  for(let s of ss){
   let u=x+11*s;
   for(let a of ss){
    B(u,3.22,236+a*2.91,1.12,6.44,1.19,navy,true);
    B(u,.43,236+a*2.91,1.86,.84,1.76,dark);
    shade(u,.024,236+a*2.91,5,4,.63)
   }
   B(u,6.56,236,1.46,1.17,8.61,navy,true);
   B(u,10,239.78,1.17,9.76,1.06,navy,true);
   B(u,8.97,233,.72,3.95,.82,navy,true);
   B(u,10.92,236,1.26,.8,7.08,navy,true);
   B(u,11.45,236,1.48,.49,7.2,cedar);
   for(let j=0;j<3;j++){
    let y=9.13+2.19*j;
    cyl(g,u,y,238.41,.224,.187,bronze,10).rotation.x=pi/2
   }
  }
  box(x,7.48,235.55,29.53,.99,7.53);
  for(let k=0;k<4;k++){
   const z=232.66+1.93*k;
   panel25(g,4,x,7.56,z,29.57,.82,1.81,k===1?0xe39c57:cedar);
   for(let s of ss)cyl(g,x+11*s,7.996,z,.221,.066,bronze,10)
  }
  for(let a=0;a<3;a++){
   panel25(g,4,x,9.13+2.19*a,238.87,29.53,2,.78,a===1?0xdc864b:cedar);
   box(x,9.13+2.19*a,238.87,29.53,2,.78)
  }
  B(x,6.52,236,22.3,.95,.84,dark,true);
  shade(x,0,236,49,24,.59);shade(x,.025,236,33,13,.48)
 }
 yield;
 const bag28=group(g,-30,7.98,235.53);bag28.rotation.y=-.14;
 roundBox(bag28,0,3.59,0,5.54,7.18,4.05,red,.98);
 roundBox(bag28,0,1.75,-2.12,4.41,3.15,1.15,navy,.51);
 cube(bag28,0,2.6,-2.71,3.98,.17,.17,gold);
 cube(bag28,-1.41,2.27,-2.78,.23,.69,.16,cream);
 for(let s of ss)roundBox(bag28,s*1.74,4.74,-1.95,.54,3.57,.44,orange,.18);
 const patch28=cyl(bag28,0,4.79,-2.04,1.03,.22,cream,18);patch28.rotation.x=pi/2;
 const patchStar28=group(bag28,0,4.79,-2.2);patchStar28.rotation.y=pi;
 starStamp(patchStar28,0,0,0,.81,red);
 const handle28=mesh(bag28,new T.TorusGeometry(.86,.18,6,15,pi),navy,0,7,0);
 box(-30,11.6,235.39,5.7,7.24,4.74);
 cyl(g,-24,9.96,235.83,1.06,3.96,mint,16,1.16);
 cyl(g,-24,12.13,235.83,1.11,.43,cream,16);cyl(g,-24,12.66,235.83,.55,.67,navy,14);
 box(-24,10.46,235.83,1.94,4.99,1.96);
 // A raised flower border leaves a continuous walk along the back of the seats.
 yield;for(let i=0;i<22;i++){
  const x=-142+13.54*i,h=5.38+2.1*cos(i*1.74);
  panel25(g,4,x,1.08,245.02,13.49,2.12,.95,0x9d5940);
  B(x,1.17,249.56,13.54,2.29,8.06,0x613f2d);
  box(x,1.13,249.32,13.54,2.26,9.49);
  forest25.add(0,i%3===1?'bush':'bloom',l.world(x,2.06,249.85),8,h,4.14,false);
  box(x,2.06+h*.34,249.85,10.22,h*.74,6.2);
  if(i%3===0)for(let j of [-3,0,3])forest25.add(0,j?'daisy':'buttercup',l.world(x+j,.01,243.33),1.71,1.72,1.68);
 }
 for(let [x,z,S,id] of [[-138,216,.73,3],[148,227,.59,2]]){
   elm17(g,x,z,S,id,true,box);
   for(let a=0;a<12;a++)forest25.add(0,a%2?'sprout':'sorrel',l.world(x+5.63*cos(a*.524),.01,z+5.63*sin(a*.524)),1.37,1.42,1.36)
 }
 yield;
 const turf28=tex(detail25()===0?512:768,detail25()===0?512:768,(c,w,h)=>{
  const r=seed8(225118);
  c.save();c.scale(w/140,h/124);
  for(let i=0;i<10;i++){c.fillStyle=i%2?'#88bd4d':'#7eb348';c.fillRect(14*i,0,14.12,124)}
  for(let i=0;i<106;i++){
   let u=r()*140,v=r()*124,R=3+8*r(),G=c.createRadialGradient(u,v,0,u,v,R);
   G.addColorStop(0,i%3?'#50832c20':'#fee8922f');G.addColorStop(1,'#9dc65b00');c.fillStyle=G;c.fillRect(u-R,v-R,R*2,R*2)
  }
  c.strokeStyle='#fff3cbdd';c.lineWidth=.52;c.strokeRect(7,6.25,126,111.5);
  c.beginPath();c.moveTo(7,62);c.lineTo(133,62);c.stroke();
  c.beginPath();c.arc(70,62,19.8,0,tau);c.stroke();
  for(let sign of [-1,1]){
   c.strokeRect(42,62+55.75*sign,56,-sign*13.76);
   c.strokeRect(54,62+55.75*sign,32,-sign*5.15)
  }
  for(let j=0;j<10120;j++){
   let x=r()*140,z=r()*124;
   c.fillStyle=['#2a674637','#ffe59944','#faff921e','#285b2841'][j%4];
   c.beginPath();c.moveTo(x,z);c.lineTo(x-.28+r()*.39,z-.28-r()*.34);c.lineTo(x+.21,z);c.fill()
  }
  c.restore()
 });
 tile17(g,73,.027,164,140,124,new T.MeshLambertMaterial({map:turf28}),0,true);
 for(let s of ss)for(let k of ss){
   const x=73+63*s,z=164+55.75*k;
   cyl(g,x,9,z,.25,18,cream,12);cyl(g,x,.31,z,.64,.62,navy,12);
   O(g,x,18,z,.41,.41,.41,gold);pennon(g,x,18,z,k>0?red:blue)
 }
 yield;const reel=group(g,72,.43,178);yield;reel.scale.setScalar(.48);
 yield;for(let s of ss)cyl(reel,s*.94,0,0,.9,.28,red,11).rotation.z=pi/2;
 yield;cyl(reel,0,0,0,.64,1.63,cream,11).rotation.z=pi/2;yield;shade(72,.04,178,4,3);
 // Caper is folded along two ash spars. The seam rises in the wind.
 yield;const kite=new T.Group(),points=[[0,5,0],[4.15,.7,.61],[0,-5.5,.12],[-4.15,.7,.61]];
 yield;for(let j=0;j<4;j++){
  yield;const u=points[j],v=points[(j+1)%4];
  yield;paper(kite,0,0,0,[red,orange,0xee403d,0xff6353][j],u,v,[0,.68,-.61]);
  yield;pipe(kite,u,v,.093,gold)
 }
 yield;for(let side of ss){
  yield;for(let s of ss){
   yield;O(kite,s*1.11,.74,.86*side,.47,.73,.29,dark);
   yield;O(kite,s*1.11-.08,.94,1.07*side,.17,.21,.12,white);
   yield;O(kite,s*1.83,-.24,.76*side,.45,.24,.18,peach)
  }
  yield;mesh(kite,new T.TorusGeometry(.84,.14,6,15,pi),dark,0,.11,.93*side).rotation.z=pi;
 }
 yield;let body=put(kite,-30,29,193),tail=[];
 yield;for(let i=0;i<7;i++){
  yield;let q=new T.Group();
  yield;pipe(q,[0,0,0],[0,-2.2,0],.063,cream);
  yield;for(let a of ss)O(q,a*.56,-1.87,0,.76,.51,.16,[skyC,gold,red][i%3]);
  yield;tail.push(put(q,0,0,0))
 }
 yield;const line=cyl(live,0,0,0,.057,1,white,5),anchor=V(),aim=V(),offset=V();
 yield;let running=0,prevX,prevZ,before=0,last=-80,flown=false,launchAt=-50,runAngle=0;
 yield;const airborne=V();
 yield;const pilot=action(-30,24,192,'Meet Caper',()=>{
  talk16('Caper','I drew a map of the clouds. Then I got caught on this roof! Take me to the striped grass. Run until I can see over the fence.',{
   face:'kite',action:'Untie the tail',item:'kite17',go:()=>{
    give16('kite17');sfx('star');pilot.range=0;running=before=0;flown=false;
    toast('Catch the wind','Run across the striped grass on foot.',4,4)
   }
  })
 },5.3);
 yield;const spool=action(72,1,178,'Tug the line',()=>{
  last=time;sfx('chirp:whistle');spark(player,12,cream,3);
  const p=body.position;
  yaw=atan2(p.x-(player.x-6316),player.z-6000-p.z)-.31;pitch=.64;lookTime=2.1
 },0);
 yield;l.hint=()=>{
  if(done('story'))return done('secret')?['Above the trees','Tug the reel on the grass to make Caper dance.',72,178]:['Under the lane','Caper spotted folded gold paper by a bent grate at the curb.',49,69];
  if(has16('kite17'))return ['Catch the wind','Run across the striped field on foot. Turns count. '+Math.floor(running/65*100)+'% aloft.',72,168];
  return ['Sky captain','A red kite is caught at the top of the slide. Climb up the blue chute or use a spring.',-30,128]
 };
 yield;tick((dt,t,x,y,z)=>{
  if(!live.visible){prevX=undefined;return}
  for(let a of arcs)a(t);
  const held=has16('kite17'),span=prevX===undefined?0:hypot(x-prevX,z-prevZ);
  prevX=x;prevZ=z;
  const outside=x<3||x>144||z<102||z>226;
  if(held&&dt>0&&!outside&&!ride&&grounded&&y<1&&span<dt*65){
   running+=span;
   if(running>=65){
    take16('kite17');win('story');last=launchAt=t;flown=true;
    airborne.set(x+34*sin(yaw)+11*cos(yaw),21,z-34*cos(yaw)+11*sin(yaw));
    pitch=.29;lookTime=2.1
   }else if(running>=32&&before<32){sfx('chirp:whistle');toast('Halfway up!','Keep running across the grass.',3,2.1)}
   before=running
  }
  let won=done('story'),lift=clamp(running/65,0,1);
  pilot.range=held||won?0:5.3;
  spool.range=won?4.5:0;
  const show=won||!held||!outside&&!ride;
  body.visible=show;line.visible=show&&(held||won);
  for(let o of tail)o.visible=show;
  if(!show)return;
  if(won){
   anchor.set(72,.61,178);
   const pulse=clamp(1-(t-last)*.3,0,1),release=clamp((t-launchAt-1.26)*.4,0,1);
   aim.set(72+23*sin(.28*t),34+3*sin(t)+4*pulse,143+8*cos(.43*t));
   if(release<1)aim.lerp(airborne,1-release);
   if(flown)body.position.lerp(aim,min(1,dt*3.1));else body.position.copy(aim);
   let p=body.position;
   const a=atan2(p.x-x,z-p.z);
   body.rotation.set(.69+.15*sin(t*1.5),-a,.27*cos(1.93*t)+pulse*sin(3.17*t),'YXZ');
  }else if(held){
   anchor.set(x,y+1.6,z);
   if(!line.userData.started){runAngle=yaw;line.userData.started=1}
   runAngle+=delta(yaw-runAngle)*min(1,dt*4.4);
   let u=sin(runAngle),v=cos(runAngle),D=16+14*lift,W=8.4+2.1*sin(t*2);
   body.position.set(x+D*u+W*v,9.12+5.99*lift+.86*sin(t),z-D*v+W*u);
   body.rotation.set(.24,-runAngle-.3,.21*cos(t*3),'YXZ')
  }else{
   body.position.set(-30,29.56+.23*cos(t*2.5),192.6);body.rotation.set(.12,0,.19*sin(t*2.63))
  }
  if(line.visible){
   offset.set(0,-2.54,-.22).applyQuaternion(body.quaternion).add(body.position).sub(anchor);
   line.scale.y=offset.length();line.position.copy(anchor).addScaledVector(offset,.5);
   line.quaternion.setFromUnitVectors(up,offset.normalize())
  }
  offset.set(0,-5.38,.1).applyQuaternion(body.quaternion).add(body.position);
  for(let j=0;j<tail.length;j++){
   let o=tail[j];o.position.copy(offset);
   if(held&&!won)o.rotation.set(.37,-runAngle,1.45-.18*lift+.36*sin(t*3-j*.7),'YXZ');
   else o.rotation.set(won?.84*sin(t*.8):.13,0,won?.74+.48*sin(t*3-j*.7):1.49+.21*sin(t*2-j*.63));
   offset.set(0,-2.16,0).applyQuaternion(o.quaternion).add(o.position)
  }
 })
}

const postGold17=0xffbf30;
function pane17(g,x,y,z,w,h,shutters,trim=0xfff0d2){
 cube(g,x,y,z,w+2,h+2,1.7,trim);cube(g,x,y,z-.94,w,h,.44,0x274664);
 windowTrim25(g,x,y,z-1.34,w-1,h-1);
 for(let dy of [1,2])cube(g,x,y+h*.5-dy*.96,z-1.42,w-1.23,.76,.22,0x345775);
 for(let dx of [-1,1]){
  cube(g,x+dx*w*.41,y,z-1.46,w*.113,h-.6,.33,0xffda90);
  if(shutters){
   let xx=x+dx*(w*.5+3.61);
   cube(g,xx,y,z,4.56,h+1,1.88,shutters);
   for(let j=-4;j<=4;j++)cube(g,xx,y+j*(h/10),z-1.1,3.9,.52,.57,shutters)
  }
 }
 cube(g,x,y,z-1.6,.77,h+1,.59,trim);cube(g,x,y,z-1.6,w+1,.88,.59,trim);
 cube(g,x,y-h*.5-1,z-1.1,w+4,1.69,3.28,trim)
}
function peak17(g,x,z,w,y,rise,depth,roof,face,cream){
 const a=Math.atan2(2*rise,w);
 for(let j of [-1,1]){
  let u=x+j*w*.251,h=y+rise*.5,l=hypot(w*.5,rise)+5;
  panel25(g,5,u,h,z,l,3.62,depth,roof).rotation.z=-j*a;
  cube(g,u,h,z-depth*.5-1,l+1,3.72,2.8,cream).rotation.z=-j*a
 }
 let shape=new T.Shape();shape.moveTo(-w/2,0);shape.lineTo(w/2,0);shape.lineTo(0,rise);shape.closePath();
 mesh(g,new T.ExtrudeGeometry(shape,{depth:depth-5,bevelEnabled:false}),face,x,y-.42,z-depth*.5+2)
}
function lawnBox17(g,lot,x,z,n,col){
 const s=group(g,x,0,z),oak=0x874530,milk=0xffedc5;
 roundBox(s,0,9,0,2.4,18,2.4,oak,.12);roundBox(s,0,15.4,-1,2.26,1.6,12,oak,.15);
 roundBox(s,0,17.68,-1,5.82,3.56,10.94,col,.42);
 cyl(s,0,19.22,-1,2.88,10.76,col,20).rotation.x=pi/2;
 for(let k of [-1,1]){
  cube(s,0,18.04,5.42*k-1,5.22,3.14,.21,col);
  cube(s,0,19.41,5.55*k-1,4.21,.58,.29,milk);
 }
 cube(s,3.03,20.39,1,.53,5.12,.53,0xf13c33);cube(s,3.03,22.09,-.12,.54,2.11,2.74,0xf13c33);
 if(n===26||n===27){
   cube(s,0,20.01,-6.52,4.88,.862,.26,0xe5b45f);
   cube(s,0,19.97,-6.682,4.49,.466,.123,0x131f3b);
   cube(s,0,20.345,-6.86,4.85,.163,.664,0xffdc96).rotation.x=.22
 }
 plaque17(s,0,17.84,-6.66,4.38,1.91,''+n,'#142948');
 lot.box(x,7.87,z,2.34,15.7,2.34);lot.box(x,18.88,z-1,5.68,6,10.74);lot.shade(x,0,z,14,18);
}
function kitchenPot17(l,x,z,c,S=1){
 let g=group(l.g,x,0,z);g.scale.setScalar(S);
 cyl(g,0,3.34,0,5,6.74,c,16,3.51);cyl(g,0,6.32,0,5.39,1.83,c,16);cyl(g,0,7.26,0,4.87,.13,0x694130,16);
 for(let i=0;i<9;i++){
  let dx=3.22*sin(i*2.4),dz=3.22*cos(i*2.4),h=11+sin(i*7)*2.4;
  rod12(g,[dx*.71,7,dz*.71],[dx,h,dz],.142,0x427741);
  oval17(g,dx,9,dz,1,2.4,.81,i%2?0x77bf44:0x37854b,true).rotation.z=dx*.44;
  for(let j=0;j<6;j++)oval17(g,dx+.93*cos(j*pi/3),h+.79*sin(j*pi/3),dz,.83,.69,.57,i%3?0xff6d54:0xfff5bd,true);
  oval17(g,dx,h,dz-.47,.67,.67,.48,0xffbd1d)
 }
 l.box(x,3.67*S,z,8.5*S,7.34*S,8.5*S);l.shade(x,0,z,17*S,15*S,.68)
}
function* homeLot17(l){
 yield;const {g,live,box,shade,action,done,win,tick}=l,melon=0xffc788,cream=0xfff2ce,wood=0xa6613a,
  aqua=0x117b81,blue=0x225582,slate=0x473451,coral=0xf54138,navy=0x263456;
 yield;const slab=(x,y,z,w,h,d,c)=>{box(x,y,z,w,h,d);return cube(g,x,y,z,w,h,d,c)};
 // The same paired green doors as in the grand entry.
 yield;slab(0,46,228,282,92,56,melon);
 for(let a of [-1,1])for(let j=0;j<3;j++)panel25(g,4,(j-1)*93.6,46,228+a*28.047,93.6,91,0,0xffc792,a>0?0:pi);
 houseTrim25(g,91,136,197.72,cream,aqua);
 yield;for(let i=1;i<30;i++)cube(g,0,i*3.05,199.98,281,.33,.26,0xe5a365);
 yield;for(let s of [-1,1]){
  yield;cube(g,s*138.25,46,199,5.14,92,2.68,cream);
  yield;for(let x of [56,96])for(let y of [24,68]){
   yield;pane17(g,x*s,y,199.35,23,23,aqua,cream);yield;box(x*s,y-12.4,197.9,27,1.68,3.2)
  }
  yield;slab(30*s,29.72,167,3.31,59.18,3.44,cream);
  yield;for(let y of [2.56,56.27])cube(g,s*30,y,167,5.11,4.77,5,0xf1d2a8);
  yield;kitchenPot17(l,s*21.6,178.5,s<0?coral:aqua,1.18);
  // Paint and corbels echo the front door. Leave daylight over the fanlight.
  yield;for(let y of [5.02,53.78])cube(g,30*s,y,167,4.55,.43,4.43,aqua)
  yield;for(let d=0;d<2;d++){
    const dx=d?0:-s,dz=d?1:0;
    cube(g,30*s+5.8*dx,54.3,167+5.8*dz,2.16,12.5,2.16,cream).rotation[d?'x':'z']=d?.7854:.7854*s;
    cube(g,30*s+5*dx,57.04,167+5*dz,d?3:10,1.67,d?10:3,cream)
  }
  // Low foundation border. The spring and June's boots get their own clear patch of grass.
  yield;const X=85.25*s;
  cube(g,X,.21,183.1,93,.6,19.4,0x784733);
  for(let d of [-1,1])cube(g,X+46.25*d,.36,183.1,.84,.94,20,0xb76e4b);
  for(let j=0;j<11;j++)cube(g,X+(j-5)*8.46,.43,173.45,8.33,1.02,1.22,j%2?0xc57c56:0xc17750);
  box(X,.16,183.06,93,.94,20.5);
  for(const [x,z,w,h] of [[48,183,10,7.6],[63,185,12,9.4],[78,182.7,10,6.5],[93,185,13,9.2],[111,185,12,8.3],[124,184,8,6.3]]){
    yield;shrub17(g,x*s,z,w,h,box);
  }
  for(let i=0;i<27;i++){
   let x=s*(41.5+3.36*i),z=176.3+sin(i*2.1);
   forest25.add(0,i%5===0?'sorrel':i%3?'daisy':'buttercup',l.world(x,.46,z),1.76,2.48+.62*cos(i),1.72,false);
  }
 }
 yield;const front=makeFoyer.facade17.clone();yield;front.position.set(0,.205,199.25);yield;g.add(front);
 yield;box(0,19.4,198.2,32,39,3.54);
 yield;box(0,46,198.21,29,14,2.83);
 yield;for(let side of [-1,1]){
   yield;if(side>0)plaque17(g,side*30,17.31,165.09,4.6,3.12,'27','#113a4f');
   yield;if(side>0)for(let y of [15.55,19.07])cube(g,side*30,y,165.31,4.75,.36,.86,0xe7b454)
 }
 yield;action(17.4,2,195,'Ring the bell',()=>{
   sfx('button');spark(l.world(17.4,4.05,196.17),11,0xffbb28,4);
   talk16('Pipit',done('story')?'I’ve never had so much mail. Yesterday I found a letter on my pillow. It was from my pillow.':'That bell shook my whole mailbox! There’s a letter on the red cord at the edge of the lawn. Will you read it for me?',{face:'bird'})
 },4.8);
 yield;for(let s of [-1,1]){
  yield;panel25(g,5,0,101,228+s*18,296,4.54,42,slate).rotation.x=s*.49;
  yield;for(let j=0;j<9;j++)cube(g,0,95+j*2.03,228+s*(34.82-3.79*j),294,.89,1.52,0x694353)
 }
 yield;box(0,99,228,293,15,67);yield;cube(g,0,93.34,193,297,3.72,6.91,cream);
 yield;for(let x of [-88,0,88])peak17(g,x,218,75,91,23,59,slate,melon,cream);
 yield;for(let x of [-88,0,88]){yield;cyl(g,x,100,189,5.41,1.2,aqua,16).rotation.x=pi/2;yield;ring(g,x,100,188.41,5.45,.92,cream);yield;starStamp(g,x,100,188,3.79,0xffce33)}
 yield;slab(0,60,181,73,4.32,39,cream);yield;peak17(g,0,180,71,61,12,41,slate,melon,cream);
 yield;cube(g,0,58.27,181,73.29,.71,39.29,aqua);
 yield;cube(g,0,58.99,181,73.17,.36,39.17,0xe0a34b);
 yield;for(let j=-4;j<=4;j++)cube(g,j*6.6,57.65,181,.48,.42,37.5,0xe7c699);
 yield;plaque17(g,0,65,158.34,9.91,4.25,'27','#113a4f');
 yield;for(let i=0;i<11;i++)cube(g,0,.02,165.38+i*3.05,68,.29,2.96,i%2?0xc58655:0xce915f);
 yield;cube(g,0,-.15,180.1,67.99,.4,32.42,0x8c512f);
 yield;box(0,.08,180.1,68,.17,32.41);
 // Paired brick courses turn into a small mail apron. All joints have solid backing.
 const step35=70.88/8;
 yield;cube(g,0,-.148,128.44,22,.357,70.88,0x9f795a);
 yield;box(0,-.02,128.44,22,.28,70.88);
 for(let j=0;j<8;j++){
  const z=93+(j+.5)*step35;
  yield;panel25(g,0,0,.009,z,18.22,.213,step35-.093,j%3?0xffedce:0xffe7c5);
  for(let d of [-1,1])for(let k of [-1,1]){
   cube(g,10.08*d,.012,z+step35*k*.25,1.75,.216,step35*.5-.09,((j+k/2)*2)%3?0xcc7756:0xd88a64);
  }
 }
 yield;cube(g,-16.4,-.078,101.86,10.8,.27,17.72,0x96563b);
 yield;box(-16.4,-.02,101.86,10.8,.28,17.72);
 for(let i=0;i<5;i++)for(let j=0;j<4;j++)cube(g,-12.08-i*2.16,.009,95.215+j*4.43,2.07,.209,4.33,(i+j)%3?0xcc7756:0xd88a64);
 // The airborne mailbird and June share this star with the dormers.
 yield;cyl(g,0,.131,150.581,3.97,.038,aqua,40);
 yield;cyl(g,0,.156,150.581,3.37,.028,cream,40);
 yield;cyl(g,0,.177,150.581,3.11,.028,navy,40);
 yield;starStamp(g,0,.21,150.581,2.54,0xffcb4e,true).scale.z=.072;
 // A pair of clipped flowering beds frames the path. Keep the middle of the lawn open.
 for(const side of [-1,1]){
   const x=side*26.5,z=side>0?130:131.5;
   yield;cube(g,x,.114,z,17,.45,31,0x805039);
   box(x,.16,z,17.5,.91,31.5);
   for(const d of [-1,1]){
    cube(g,x+d*8.5,.29,z,.68,.75,31.7,0xb36b44);
    cube(g,x,.29,z+15.5*d,16.66,.75,.65,0xc37951)
   }
   for(let j=-1;j<=1;j++){
     yield;shrub17(g,side*(28.8+1.05*j),z+9.3*j,5.64,4.25+1.1*cos(3*j),box)
   }
   for(let j=0;j<12;j++){
    const u=side*(20.8+1.28*sin(j*2.27)),a=z+j*2.43-13.29;
    forest25.add(0,j%4===0?'sorrel':j%3===0?'buttercup':'daisy',l.world(u,.33,a),1.51,2.1+.62*sin(j),1.52,false)
   }
   for(const [X,Z,W,H] of [[105,122,10,5.6],[120,117,9,7],[130,124,8,6.15]]){
     yield;shrub17(g,side*X,Z,W,H,box)
   }
 }
 yield;shade(0,0,184,218,36,.54);yield;shade(0,.165,192,65,26,.55);
 yield;for(let s of [-1,1]){yield;elm17(g,125*s,151,1.21,s<0?0:1,true,box);yield;shade(s*30,.16,167,13,9)}
 // The mailbird's outpost at the garden gate. A pull-cord reaches the grass.
 yield;lawnBox17(g,l,-21.5,105,27,0xd74338);letter49(l);
 yield;let cord=group(g,-21.5,0,105);
 yield;rod12(cord,[1.96,18,-6.66],[2.86,2.65,-5.96],.113,0xe94938);yield;ring(cord,2.86,1.86,-5.96,.91,.18,0xffcb35);
 yield;let note=group(live,-18.81,3.11,101.22),letter=new T.Group();
 yield;cube(letter,0,0,0,3.02,1.88,.276,cream);
 yield;for(let d of [-1,1])cube(letter,d*.64,.36,-.17,1.71,.108,.088,wood).rotation.z=d*.48;
 yield;starStamp(letter,0,0,-.29,.57,coral);
 yield;note.add(batch(letter));yield;note.rotation.y=pi;
 yield;action(0,1.18,193,'Go back inside',toHouse17,7.33);
 yield;const carrier=group(live,-16.5,2.3,104),parts={};yield;buildPipit17(carrier,parts);
 yield;shade(-16.5,.12,104,4.8,3.2,.51);
 yield;tick((dt,t,x,y,z)=>{
   carrier.visible=hypot(x+16.5,z-104)<123;
   if(!carrier.visible)return;
   let u=sin(t*3);
   carrier.position.y=1.85+u*.49;
   carrier.rotation.y=atan2(x+16.5,z-104);
   for(let i=0;i<2;i++)parts.wings[i].rotation.z=(i?1:-1)*(1.33+.65*sin(t*18))
 });
 yield;action(-17.5,1,102,'Pull the mail cord',()=>{if(lostMail18())return;
   if(done('story'))return talk16('Pipit','This morning I found five tiny thank-you notes. One of them smells like popcorn. Shall we send the birds up again?',{face:'bird',action:'Send them up',go:flashPost17});
   const count=laneCount17('story');
   if(count<5){stats.mailbox17=1;save();return talk16('Pipit','I dropped June’s letter when the lab flashed. Five gold scraps sailed away. I keep hearing voices wherever they landed. Can you find out who’s awake? '+count+' of 5 have answered.',{face:'bird',action:'Read the envelope',go:()=>talk16('The envelope','“To whoever’s still awake.” A little map shows a bicycle, a glass flower, a plane, an owl and a kite.',{face:'note'})})}
   talk16('Pipit','Five replies. Same handwriting? No. Same wish. June asked for someone to play with tomorrow. Every single one of them wrote “Me.”',{face:'bird',action:'Send the replies',go:()=>{
    win('story');setHour46(21);save();flashPost17();toast('First post','Golden wings • Look up!',6,4.25)
   }})
 },6.12);
 // A rolled-up star chart tucked into a dropped boot by the porch.
 if(approvedLayout32){

  const rubber=(p,rows,col)=>{
   const N=24,pos=[],ix=[];
   for(let i=0;i<rows.length;i++){
    const [y,w,d,z=0,e=1]=rows[i],pow=v=>Math.sign(v)*Math.pow(abs(v),e);
    for(let j=0;j<N;j++){
     const a=j*tau/N,k=i*N+j,jj=i*N+(j+1)%N;
     pos.push(w*pow(sin(a)),y,z+d*pow(cos(a)));
     if(i)ix.push(k-N,jj-N,k,jj-N,jj,k)
    }
   }
   const q=new T.BufferGeometry();
   q.setAttribute('position',new T.Float32BufferAttribute(pos,3));q.setIndex(ix);q.computeVertexNormals();
   return mesh(p,q,col)
  };
  for(let j=0;j<2;j++){
   yield;
   const x=37+3.37*j,z=164-.39*j,rot=j?-.067:.224,p=group(g,x,0,z);
   p.rotation.y=rot;
   const saffron=0xffbb1b;
   rubber(p,[[.069,.04,.06,-1.33],[.072,.95,2.51,-1.33,.65],[.18,1.043,2.61,-1.33,.65],[.54,1.045,2.625,-1.33,.65],[.61,1.027,2.594,-1.33,.65],[.63,.869,2.45,-1.33,.65]],navy);
   rubber(p,[[.486,.996,2.54,-1.33,.65],[.765,1.023,2.607,-1.33,.63],[1.03,1.01,2.55,-1.28,.66],[1.28,.963,2.31,-1.07,.7],[1.37,.948,2.06,-.842,.74],[1.48,.896,1.587,-.412,.81],[1.76,.859,1.302,-.132,.9],[2.25,.838,1.158,-.021],[2.84,.861,1.12],[4.53,1.051,1.238],[6.01,1.227,1.338],[6.47,1.246,1.352]],saffron);
   rubber(p,[[.637,1.027,2.602,-1.33,.65],[.748,1.037,2.621,-1.33,.65]],0xe28213);
   rubber(p,[[5.86,1.221,1.35],[5.99,1.233,1.362]],cream);
   rubber(p,[[6.014,1.231,1.342],[6.053,1.277,1.391],[6.442,1.299,1.422],[6.534,1.233,1.369],[6.533,1.12,1.233],[6.45,1.105,1.207]],coral);
   rubber(p,[[6.467,1.117,1.213],[5.8,1.047,1.141],[4.76,.919,1.03],[4.74,.009,.012]],navy);
   const badge=cyl(p,0,4.201,-1.222,.634,.118,wood,24);
   badge.rotation.x=pi/2+.059;
   starStamp(p,0,4.207,-1.323,.493,cream).rotation.set(-.059,pi,0);
   roundBox(p,0,6.42,1.407,.446,.927,.193,navy,.083);
   roundBox(p,0,6.632,1.517,.32,.116,.049,cream,.02);
   const mid=x-1.33*sin(rot),mz=z-1.33*cos(rot);
   box(mid,.655,mz,2.09,1.31,5.127);
   box(x,3.919,z,2.29,5.218,2.47);
   shade(mid,.006,mz,4.44,8.12,.69)
  }
 }else{
 yield;const boot=group(g,37,0,161);
 yield;for(let j=0;j<2;j++){
   yield;const p=group(boot,9*j,0,j*3);yield;p.rotation.y=j*.32-.4;
   yield;roundBox(p,0,1.6,0,7,3.1,13.5,navy,1.43);yield;roundBox(p,0,3.88,0,7.2,4.91,13.69,0xe99423,2.1);
   yield;cyl(p,0,8.11,3.13,3.83,9.88,0xffb728,13,3.45);yield;cyl(p,0,12.89,3.13,4.22,1.94,coral,13);
   yield;cyl(p,0,13.97,3.13,3.58,.3,navy,13);yield;starStamp(p,0,7.87,-.86,1.54,cream);
   yield;box(37+9*j,2.64,161+3*j,6.85,5.27,12.85);yield;box(37+9*j,9.39,164+3*j,6.73,9.65,6.75);yield;shade(37+9*j,0,161+3*j,16,23);
 }
 }
 yield;let find=group(live,37,approvedLayout32?6.505:14.76,164);
 if(approvedLayout32){
   // June's chart folded around a dark blue core.
   const note=group(find,.12,.04,-.09);note.rotation.z=-.323;
   cyl(note,0,0,0,.534,2.307,cream,24);
   cyl(note,0,1.156,0,.405,.027,wood,24);
   ring(note,0,1.183,0,.306,.065,cream).rotation.x=pi/2;
   cyl(note,0,.36,0,.552,.392,aqua,24);
   starStamp(note,0,.36,.556,.313,0xffed5a)
 }else{yield;starStamp(find,0,0,0,1.32,0xffed5a)}
 yield;action(37,approvedLayout32?6.35:14.59,164,'Reach into the boot',()=>{
   if(!done('secret'))win('secret');
   talk16('June’s star chart','“Pipit taught me to tell our house from the air. Look for the one star that never moves.” I pinned it to the roof for him.',{face:'note'})
 },4);
 yield;padHome17();
 function padHome17(){l.pad(46,0,151,34)}
 yield;l.hint=()=>done('story')&&!done('secret')?['The folded star','June left something in a rain boot on the porch.',37,164]:['The golden post',done('story')?'Check the mailbox to hear from the neighbors.':laneCount17('story')<5?'A letter hangs from the red mailbox outside No. 27.':'The five replies are waiting. Pull the cord on the red mailbox.',-18.5,101];
 yield;tick((dt,t)=>{note.position.y=3.18+.18*sin(4*t);note.visible=!done('story');find.visible=!done('secret');find.rotation.y=t*1.08});
}
// No. 26. Maisie's first solo. Open the post routes by taking her compass to Patch.
items16({
 compass17:['Spinning compass','The red needle spins like a propeller. A tiny orange tow truck is scratched into the back.','gear'],
 north17:['Steady compass','Patch slipped a bit of foil under the dial. Maisie’s plane is waiting in the grass at No. 26.','plane']
});
function fixNorth17(){
 talk16('Patch','I remember this compass. I made it for Maisie when she was scared to fly alone. Hear it buzz? There’s a bit of glowing paper stuck under the needle.',{face:'truck',item:'compass17',action:'Lift the dial',go:()=>{
  take16('compass17');give16('north17');sfx('star');save();
  talk16('Patch','Good as new. Tell Maisie I’ll be right here waving when she goes over.',{face:'truck',item:'north17'})
 }})
}
function mailPlane17(parent){
 let q=group(parent),g=new T.Group(),red=0xef4236,cream=0xffefbe,teal=0x1e6679,ink=0x243349;
 cyl(g,0,1.71,.36,1.26,7.51,red,16,.44).rotation.x=-pi/2;
 cyl(g,0,1.71,-3.25,1.31,.62,cream,16).rotation.x=pi/2;
 cyl(g,0,1.71,-3.64,.94,.44,teal,16).rotation.x=pi/2;
 for(let s of [-1,1]){
  roundBox(g,0,2.23+s*1.31,-.76,14.8,.31,2.63,red,.154);
  for(let k of [-1,1]){cube(g,k*5.81,2.23+s*1.31,-.76,.83,.332,2.57,cream);
   rod12(g,[k*5,.98,-.86],[k*4.61,3.44,.076+s*1.14-.76],.083,teal)}
  cyl(g,s*1.34,.51,-1,.51,.33,ink,12).rotation.z=pi/2;
  cyl(g,s*1.55,.51,-1,.26,.12,cream,12).rotation.z=pi/2;
  starStamp(g,s*3.5,3.71,-.78,.78,cream,true)
 }
 roundBox(g,0,1.71,3.56,4.69,.17,1.32,cream,.084);
 oval17(g,0,2.31,3.22,.16,1.32,.92,red);oval17(g,0,2.47,.58,.91,.62,1.23,teal);
 ball(g,0,1.71,-4.21,.47,0xffc030);
 q.add(batch(g));const prop=group(q,0,1.71,-4.07);
 for(let j of [-1,1])roundBox(prop,j*1.14,0,0,2.02,.36,.24,ink,.11);
 q.userData.prop=prop;return q
}
// The two houses at the west end of Finch Lane. Room coordinates are in the
// house's own frame. Every tread, doorway, prop and climbable ledge is baked
// into this visit's street, with collision data owned by the same street.
// A split sill or a hole in the old render. Local +z points out of the house,
// x runs along the wall. Cut faces extend all the way through the substrate.
// Maintain a clear 7.1 x 4.8 minimum through the irregular opening.
function gapDoors28(g,box,x,z,s,paint,trim,wood,through){
 const pair=group(g,x,0,z);pair.rotation.y=s*pi/2;
 const deep=through?3.4:6,half=6.5,high=8.7;
 const flax=wood?0xe6b478:0xe8c292,shadow=wood?0x855137:0x886955,
  raw=wood?0xb47947:0xc7a888,coal=wood?0x52312f:0x534148;
 const B=(x,y,z,w,h,d,c)=>cube(pair,x,y,z,w,h,d,c);
 const solid=(a,b,w,h)=>box(x-s*deep/2,b,z-s*a,deep,h,w);
 // The collision follows the narrowest edge. No invisible rectangle across the mouth.
 solid(0,7.9,13,1.6);
 solid(-5.66,3.55,1.68,7.1);solid(5.66,3.55,1.68,7.1);
 solid(-4.34,5.97,.96,2.26);solid(4.34,6.17,.96,1.86);
 const cut=wood?
   [[-4.97,0],[-5.62,1.43],[-4.77,1.98],[-5.64,2.63],[-4.48,2.55],[-5.02,4.9],[-3.83,4.49],[-4.68,5.45],[-2.66,5.84],[-3.79,6.22],[.19,6.72],[2.71,5.74],[4.7,5.93],[3.79,4.99],[5.78,4.82],[4.87,3.67],[5.42,2.66],[4.35,2.19],[5.18,1.13],[4.84,0]]:
   [[-5.56,0],[-4.83,1.04],[-5.44,2.63],[-4.69,3.02],[-4.92,4.65],[-3.91,5.39],[-2.84,5.38],[-1.95,6.39],[.23,6.75],[.99,6.21],[3.56,6.06],[4.32,4.63],[5.06,4.41],[4.62,3.21],[5.31,2.29],[4.87,1.96],[5.57,0]];
 function chip(path,f,d,c){
   let k=new T.Shape();path.forEach(([a,b],i)=>i?k.lineTo(a,b):k.moveTo(a,b));k.closePath();
   let geo=new T.ExtrudeGeometry(k,{depth:d,bevelEnabled:false,steps:1,curveSegments:1});
   return mesh(pair,geo,c,0,0,f-d)
 }
 const end=[[half,0],[half,high],[-half,high],[-half,0]];
 chip([...cut,...end],-.024,deep-.048,shadow);
 for(let face of (through?[0,-deep]:[0])){
  let tf=face? -1:1;
  const slab=(path,offset,d,c)=>chip(path,face+offset*tf+(tf<0?d:0),d,c);
  const grow=(r)=>cut.map(([a,b],i)=>[a+(a<0?-1:1)*r*(.68+.24*sin(i*32)),b===0?0:b+r*(.73+.25*cos(i*14))]);
  slab([...cut,...end],.011,.151,flax);
  slab([...grow(.31),...end],.067,.097,raw);
  slab([...grow(.77),...end],.109,.103,paint);
  if(wood){
    for(let [ax,ay,bx,by] of [[-5.49,5.12,-9.73,5.25],[4.34,5.29,11.43,5.1],[5.16,2.14,9.48,1.87],[-3.06,6.72,-7.78,7.88]]){
     slab([[ax,ay],[bx,by],[ax,ay+.147]],.186,.078,shadow)
    }
    // Exposed last nail, one board end pushed out by the split.
    slab([[-9.84,.27],[-5.74,.27],[-6.14,1.53],[-5.21,2.2],[-9.84,2.2]],.32,.53,paint);
    cyl(pair,-7.15,1.36,face+.46*tf,.207,.44,coal,11).rotation.x=pi*.5;
    slab([[4.72,5.45],[8.76,5.43],[8.76,7.13],[4.97,7.13],[5.98,6.72],[4.3,6.25],[6.03,6.12]],.29,.47,paint);
    slab([[4.76,5.52],[8.74,5.57],[4.52,5.86]],.37,.135,flax)
  }else{
    for(let path of [[[-2.3,6.79],[-3.58,8.23],[-3.38,9.32],[-5.22,11.78]],[[3.6,6.63],[5.92,7.06],[6.6,8.88],[8.48,9.32]],[[5.6,3.17],[7.42,4.43],[8.71,4.36],[9.8,5.64]],[[-3.58,8.23],[-5.39,9.1],[-6.04,8.87]]]){
     for(let j=1;j<path.length;j++){
      let [[a,b],[u,v]]=path.slice(j-1,j+1);
      let q=B((a+u)/2,(b+v)/2,face+tf*.131,hypot(a-u,b-v)+.04,.216-.039*j,.057,coal);
      q.rotation.z=atan2(v-b,u-a)
     }
    }
  }
  for(let k=0;k<11;k++){
    let a=(k%2?-1:1)*(5.04+.39*k),b=.46+(k*7%5)*.68,r=.185+.29*abs(sin(k*11));
    if(wood){
      let q=B(a,.13+r*.14,face+tf*b,1.23+r,.18+r*.16,.14+r*.29,k%2?flax:raw);q.rotation.y=k*.67
    }else{
      const q=mesh(pair,new T.DodecahedronGeometry(1,0),k%3?raw:flax,a,.105+r*.41,face+tf*b);
      q.scale.set(1.4*r,.86*r,r);q.rotation.y=k*.79
    }
  }
 }
 if(!through){
   // This short blind recess leads to a separate interior via a context action.
   B(0,4.01,-deep+.152,12.94,8.04,.26,0x201f29);
   for(let k=0;k<3;k++)B(-4.43+k*.33,2.51,-4.85+.34*k,.38,5.04,.31,0x4b3534).rotation.z=.34;
   box(x-s*(deep-.34),3.37,z,.67,6.74,12.98)
 }
}
// Broad metal rim, pivot, dark throat, screws and folded letter. This sits
// halfway up a real door. The use prompt stays on the mat below the flap.

// A load boundary stays solid for the camera and for a toy on the mat. Residents
// use the full opening. The vista is only a few metres deep and never streams
// the other scene. Positive local Z runs into the house, from either scene.
const laneDoors43=[];
function threshold43(lot,inside,x,y,z,H){
 const n=lot.num,vel=n===28,pilot=n===26,hand=pilot?-1:1;
 const frame=group(inside?lot.live:lot.root,x,y,z);
 if(inside)frame.rotation.y=pi;
 const A=vel?9:9.15,oak=vel?0x77404a:0x824735,dark=0x302437,ivory=0xffebc3,
       gold=vel?0xe6a051:0xeeb95e,paint=vel?0x285664:pilot?0xd84136:0x146963,
       inset=vel?0x153d4d:pilot?0xa52d37:0x0b4948;
 const both=[-1,1],hinges=[];
 for(const s of vel?both:[-hand]){
   const pivot=group(frame,s*(A-.26),0,0),tmp=new T.Group(),
         panel=group(tmp,-s*(vel?A*.5-.262:A-.26),0,0),
         box=(...a)=>cube(panel,...a),W=vel?A-.04:A*2-.06;
   box(0,H/2+.09,0,W,H-.33,1.34,paint);
   for(const side of both){
     const b=(u,v,t,w,h,d,k)=>box(u,v,side*t,w,h,d,k);
     const hx=vel?-s*2.83:-s*7.28,hy=vel?16.46:15.88;
     if(vel){
       b(0,24.06,.79,6.71,15.79,.33,gold);b(0,24.06,.98,6.21,15.28,.18,0x20334c);
       b(0,7.05,.78,6.67,9.42,.34,inset);b(0,7.05,.99,5.77,8.66,.21,paint);
       for(let j of both){
         const bead=cyl(panel,0,24.06+5.19*j,side*1.13,.52,.2,gold,12);bead.rotation.x=pi/2
       }
     }else{
       const Y=H*(pilot?.68:.709);
       b(0,Y,.79,14.6,13,.46,side>0?gold:ivory);
       b(0,Y,1.08,13.23,11.76,.21,dark);
       for(const j of both){
         if(!pilot){
           // Mrs Bell's six panes echo the leaded landing window above.
           for(let k=0;k<3;k++){
             const X=j*(k+.5)*2.21;
             b(X,Y,1.24,2.04,11.55,.17,[0xffdb86,0x97d1be,0xf7b067][k]);
             for(const t of both)b(X,Y+5*t,1.39,2.06,.97,.16,[0xc96335,0xffdc82,0x387883][k]);
             b(X,Y,1.37,1.22,1.22,.15,k===0?gold:dark).rotation.z=pi/4;
             b(X,Y,1.51,.9,.9,.16,k===1?0xff9149:0xffedb7).rotation.z=pi/4
           }
           b(0,Y+j*4.47,1.47,13.47,.21,.22,dark)
         }else for(const k of both){
           b(j*3.31,Y+k*2.97,1.22,6.02,5.38,.15,k===1?0xffdfa2:0xffbb74);
           b(j*3.31,Y+k*2.97,1.34,1.61,1.61,.15,ivory).rotation.z=pi/4
         }
         b(j*3.68,7.51,.82,6.11,9.39,.36,inset);
         b(j*3.68,7.51,1.045,5.12,8.45,.21,paint)
       }
       if(pilot){b(0,Y,1.29,13.64,.51,.34,ivory);b(0,Y,1.29,.46,12.12,.34,ivory)}
       b(0,1.17,.79,15.76,1.49,.31,inset)
     }
     if(vel?s>0:true){
       if(!vel&&side<0)letterPlate28(panel,0,H*.407,-.79,pilot);
       else{
         const v=vel?13.24:H*.407,w=vel?6.15:10.68;
         b(0,v,.79,w,2.36,.32,oak);b(0,v,1,w-.58,1.8,.19,dark);
         b(0,v+.37,1.31,w-.46,1.37,.35,gold).rotation.x=side*.23;
         if(side<0)b(.11,v-.37,1.47,3.21,.095,1.21,ivory).rotation.x=-.23
       }
     }
     b(hx,hy,vel?1.2:.85,1.62,3.84,.43,gold);
     b(hx,hy,1.47,.53,.53,.97,oak);
     mesh(panel,unit27(14,9),gold,hx,hy,side*2).scale.set(.77,.77,.71)
   }
   for(const y1 of [4,H*.5,H-4])cyl(panel,s*W*.5,y1,.49,.21,1.87,gold,10);
   pivot.add(batch(tmp));hinges.push([pivot,s])
 }
 const jamb=new T.Group(),B=(...a)=>cube(jamb,...a);
 if(inside){
   for(const s of both)B(s*(A+11)/2,18,1,11-A+.04,36,3.97,oak);
   B(0,36.51,1,2*A,1.05,3.96,oak);
   B(0,.05,0,2*A,.13,3.22,gold)
 }else{
   for(const s of both)B(s*(A+10)/2,H/2,1,10-A+.08,H,3.41,oak);
   B(0,H+.41,1,2*A,.94,3.4,oak)
 }
 frame.add(batch(jamb));
 const scene43=new T.Group(),behind=(...a)=>cube(scene43,...a);
 if(inside){
   // Beyond the jamb: porch, curb, a crown of trees, then the far pavement.
   const beam=vel?0xffd5a3:ivory,deck=vel?0xad674e:pilot?0xe1c99e:0xdca171;
   behind(0,-.16,-16,74,.32,31,deck);
   for(let j=1;j<7;j++)behind(0,.007,-4.5*j,73,.02,.077,oak);
   behind(0,-.48,-50,75,.55,40,0x8bb94a);
   behind(vel?22:0,-.17,-50,16,.19,38,0xefc588);
   behind(0,43,-16,75,1,39,beam);
   for(const s of both){
     const X=vel?(s<0?-22:0):s*16;
     behind(X,21.27,-29,1.8,42.6,1.8,beam);
     for(const t of [1.48,41])behind(X,t,-29,2.76,2.95,2.7,paint);
     if(vel){
       behind(X+11,14,-29,22,.81,1,beam);behind(X+11,2,-29,22,.71,1,beam);
       for(let j=1;j<=9;j++)behind(X+2.2*j,8,-29,.54,12,.54,beam)
     }else{
       const pot=pilot?0x226e85:0xc95330,px=s*13,pz=-24;
       cyl(scene43,px,2.51,pz,3.23,5,pot,16,2.31);
       cyl(scene43,px,4.83,pz,3.49,.83,pot,16);
       for(let j=-1;j<=1;j++){
         const tx=px+j*1.84,ty=11-j*j*1.8;
         rod12(scene43,[px,5,pz],[tx,ty,pz],.13,0x355c37,6);
         for(let k=0;k<5;k++)mesh(scene43,unit27(10,6),pilot?0xffc650:0xfc6a4f,tx+.71*cos(k*tau/5),ty+.71*sin(k*tau/5),pz).scale.set(.48,.51,.38);
         mesh(scene43,unit27(10,6),ivory,tx,ty,pz+.21).scale.set(.43,.43,.38)
       }
     }
   }
 }else{
   // Small, dimly lit return, in the colours of this address.
   const tone=vel?0x503359:pilot?0x3e6d8c:0x9b643c;
   behind(0,-.16,19,24,.31,38,oak);behind(0,H+.59,19,24,1,38,tone);
   for(const s of both){
     behind(s*10.14,H/2,19,.74,H,37,tone);
     behind(s*9.64,4.08,19,.34,8.16,37,inset);
     behind(s*9.41,8.26,19,.38,.43,37,gold);
     behind(s*9.62,H-1.34,19,.43,1.15,37,oak);
     behind(s*9.59,H-2.04,19,.51,.27,37,gold);
     behind(s*9.51,21.5,31,.63,5.1,2.56,oak);
     behind(s*8.45,20.8,31,2.13,.52,.6,gold);
     cyl(scene43,s*7.83,22.67,31,1,3.36,0xffdf94,12,1.52);
     cyl(scene43,s*7.83,21.09,31,1.56,.29,gold,12);
     behind(s*4.92,.088,18,.26,.055,32,gold)
   }
   behind(0,.028,18,11,.066,32,vel?0x92203b:pilot?0x223954:0x156763);
   behind(0,H*.5,37.53,24,H,1.51,dark);
   for(const s of both)behind(s*8.52,H/2,36.11,5,H,2,tone);
   behind(0,H-2,36.23,12,4,2,tone);
   behind(0,22,36.67,8.9,14,1,oak);behind(0,22,36.01,7.6,12.86,.39,gold);
   for(const s of both)for(const j of both)behind(s*1.73,22+j*3,35.75,3.22,5.78,.21,s===j?0xffbd6b:0xeb8c41)
 }
 const return43=batch(scene43);frame.add(return43);
 // Only the interior leaf rotates into playable space. Its collider is an
 // oriented strip, never an axis-aligned box covering the entire swing.
 const length=(vel?A:2*A)-.26;
 function slide(){
   if(!door.open||player.y>H||player.z<6101||abs(player.x-6000)>14||
      lot.bell39?.grab||lot.guest44?.grab||frozen18())return;
   const a=door.open*1.57,c=cos(a),sn=sin(a),r=ride?1.68:.44;
   for(const [,s] of hinges){
     const u=(player.x-6000)*s+A-.26,v=z+6000-player.z;
     const along=clamp(u*c+v*sn,0,length);
     const dx=u-along*c,dz=v-along*sn,d=hypot(dx,dz);
     if(d>=r+.8||d<.0001)continue;
     const amp=min(.63,r+.8-d)/d;
     const x1=player.x+s*amp*dx,z1=player.z-amp*dz;
     // Never jam the toy against a fixed wall or into the hall furniture.
     if(nearbySurfaces(x1,z1).some(o=>o.y1<player.y+1.6&&o.y2>player.y+.02&&insideBox43(o,x1,z1,r)))continue;
     player.x=x1;player.z=z1
   }
 }
 function insideBox43(o,x,z,r){return x>o.x1-r&&x<o.x2+r&&z>o.z1-r&&z<o.z2+r}
 const door={frame,open:-1,clip(p,d,dist){
   if(!this.open||p.y>H+dist||p.z<6103-dist||abs(p.x-6000)>12+dist)return dist;
   const a=this.open*1.57,c=cos(a),sn=sin(a);
   for(const [,s] of hinges){
     const u=(p.x-6000)*s+A-.26,v=6000+z-p.z;
     const normal=u*sn-v*c,speed=d.x*s*sn+d.z*c;
     if(normal*speed>=0||abs(speed)<1e-5)continue;
     const t=max(0,(abs(normal)-.93)/abs(speed));
     const along=(u+t*d.x*s)*c+(v-t*d.z)*sn;
     if(t<dist&&along>-.41&&along<length+.43&&p.y+t*d.y<=H)dist=max(.12,t-.18)
   }
   return dist
 },set(value){
   const u=clamp(value,0,1);if(this.open===u)return;
   this.open=u;return43.visible=u>0;
   for(const [pivot,side] of hinges)pivot.rotation.y=side*u*(inside?1.57:1.54)
 }};
 door.set(0);
 if(inside){lot.front43=door;lot.tick(slide)}else laneDoors43[n]=door;
 return door
}

function letterPlate28(g,x,y,z,air){
 const q=group(g,x,y,z);q.rotation.y=pi;
 const brass=air?0xf3bd55:0xc58639,lit=air?0xffe5a1:0xffce66,metal=0x874936,ink=0x302439;
 const b=(u,v,w,a,c,d,k,r)=>roundBox(q,u,v,w,a,c,d,k,r);
 b(0,0,0,8.81,2.96,.49,metal,.16);
 b(0,.046,.239,8.57,2.73,.28,brass,.116);
 b(0,.124,.397,7.19,1.98,.13,ink,.064);
 for(let a of [-1,1])for(let v of [-1,1]){
   cyl(q,3.898*a,.884*v,.426,.117,.099,lit,12).rotation.x=pi/2;
   cube(q,3.898*a,.884*v,.488,.126,.019,.025,metal).rotation.z=v*.59
 }
 cyl(q,0,1.082,.528,.147,7.37,lit,12).rotation.z=pi/2;
 const flap=group(q,0,1.056,.532);flap.rotation.x=air?-.593:-.217;
 roundBox(flap,0,-.736,0,6.99,1.48,.173,brass,.076);
 cube(flap,0,-.166,.093,6.79,.134,.036,lit);
 cube(flap,0,-1.29,.091,6.68,.087,.039,metal);
 if(air){
   const mail=group(q,-.107,-.164,.493);mail.rotation.x=.33;mail.rotation.y=-.073;
   cube(mail,0,0,.829,5.68,.119,1.76,0xfffbe2);
   for(let j=0;j<11;j++)cube(mail,(j-5)*.491,.062,1.571,.203,.034,.262,j%2?0xca4147:0x396da1).rotation.y=-.32;
   cube(mail,0,-.059,1.641,5.49,.045,.091,0xb59470)
 }
}
function* westEnd25(l,air){
 let g=l.g;const stamps25=[];
 const side=air?-1:1,X=x=>(air?-46:58)+x*side,Z=z=>(air?190:176)+z,
 W=air?79:65,D=air?64:74,H=air?93:96,y0=air?.23:5.81,y1=air?46:50,entry=air?-20:-17,
 wall=air?0x6da7bd:0xcd6643,cream=0xffebc3,paper=0xfff8db,oak=0x955135,honey=0xcf8242,
 ink=0x27394c,red=0xd84136,mint=0x6fc4b4,gold=0xffbc37,blue=0x2f7bb3,
 accent=air?0x1f5882:0x146963,light=air?0x9bdada:0xf7ba76,rand=seed8(air?226:225),
 swatches=[red,blue,mint,cream,ink,gold,accent],
 box=(x,y,z,w,h,d)=>l.box(X(x),y,Z(z),w,h,d),
 b=(x,y,z,w,h,d,c,solid=false)=>{
  if(solid){
   box(x,y,z,w,h,d);
   let lev=y>=y1?1:0,foot=y-h*.5-(lev?y1:y0);
   if(foot>=-.5&&foot<13&&d<D*.76&&w<W*1.29&&(foot<1||w*d>86)&&z>3)
    stamps25.push([x,z,w,d,foot,h,lev])
  }
  return cube(g,X(x),y,Z(z),w,h,d,c)
 },
 cylY=(x,y,z,r,h,c,n=10,r2=r)=>cyl(g,X(x),y,Z(z),r,h,c,n,r2),
 egg=(x,y,z,w,h,d,c)=>oval17(g,X(x),y,Z(z),w,h,d,c,true),
 drop=(x,y,z,w,d)=>yShade11(g,X(x),y+.117,Z(z),w,d,.61),
 rod=(x,y,z,u,v,t,r,c)=>rod12(g,[X(x),y,Z(z)],[X(u),v,Z(t)],r,c,8);
 const corn=air?37.4:approvedLayout32?43.67:39.9,vent=air?32:45; // One door per address. Close the outside scenery at the frame.
 box(-3,H/2,D/2,2*W-6,H,D);
 for(let [lo,hi] of [[-W,entry-10],[entry+10,W-6]])b((hi+lo)/2,H/2,D/2,hi-lo,H,D,wall);
 b(entry,(H+corn)/2,D/2,20,H-corn,D,wall);
 b(entry,y0/2,D/2,20,y0,D,wall);
 for(let [a,e] of [[0,vent-6.5],[vent+6.5,D]])b(W-3,H/2,(a+e)/2,6,H,e-a,wall,true);
 b(W-3,(H+8.7)/2,vent,6,H-8.7,13,wall,true);
 gapDoors28(g,l.box,X(W),Z(vent),side,wall,accent,air,false);
 l.action(X(W-.67),1.36,Z(vent),air?'Slip under the siding':'Squeeze through',()=>enter26(l.num,true),5.91);
 for(let j of [-1,1])b(entry+10*j,corn/2,-.53,1.62,corn,3,cream);
 b(entry,corn-.25,-.43,22.45,1.88,3.3,cream);
 const top=corn-y0,doorColor=air?red:accent;
 box(entry,y0+top/2,-.47,19.98,top,1.38);
 threshold43(l,false,X(entry),y0,Z(-.47),top-1.11);
 b(entry,y0+.16,-2.07,22,.42,4.69,oak);
 b(entry,y0+.116,-6,19,.23,6,air?accent:0xb34938);
 for(let s of [-1,1])b(entry+8.33*s,y0+.244,-6,.42,.07,5.9,gold);
 l.action(X(entry),y0+1.26,Z(-4.44),air?'Through the mail slot':'Use Bell’s mail slot',()=>enter26(l.num),8.86);
  // Siding, exposed corner boards, rain chains and drainage shoes.
 for(let s of [-1,1]){
   b((W-1.5)*s,H/2,-.43,3,H,1.9,cream);
   cylY((W-4.1)*s,H/2,-1.52,.69,H,accent,9);
   for(let h of [5,37,71,H-4.31])cylY((W-4.1)*s,h,-1.52,.8,.72,ink,9);
   rod((W-4.1)*s,2.5,-1.52,(W-4.1)*s,1,-5,.68,accent);
 }
 for(let h of [y1,H-1])b(0,h,-.6,2*W+1,1.64,2,cream);
 // Painted cladding is split at the entry. An oculus caps the porch.
 for(let [a,e] of [[-W,entry-10],[entry+10,W]])panel25(g,4,X((a+e)/2),y1*.5,Z(-.089),e-a,y1-.1,0,air?0x8cbcd3:0xdf7954);
 for(let j of [-1,1]){
   panel25(g,4,X(W*.5*j),(H+y1)*.5,Z(-.09),W,H-y1,0,air?0x8cbcd3:0xe6855c);
   panel25(g,4,X((W+.08)*-1),H*(.5+.236*j),Z(D*.5),D-.11,H*.472,0,wall,-side*pi*.5);
   panel25(g,4,X(W*.5*j),H*.5,Z(D+.08),W,H-.1,0,wall,0)
 }
 panel25(g,4,X(W+.07),(H+8.7)*.5,Z(D*.5),D-.12,H-8.7,0,wall,side*pi*.5);
 b(W+.115,8.865,D*.5,.55,.53,D-.04,air?0x436e86:0x974636);
 b(W+.16,9.18,D*.5,.69,.18,D-.04,air?0x96c2ce:0xe28a57);
 if(air)for(let [a,e] of [[0,vent-6],[vent+6,D]])for(let y of [2.28,5.31]){
  b(W+.041,y,(a+e)*.5,.089,.165,e-a,0x436e86)
 }
 let gx=air?entry:0,gy=air?50.6:106,gz=air?-13:-2.19,sz=air?3.13:5.8;
 for(let [r,d,col] of [[sz,0,cream],[sz*.8,-.62,accent],[sz*.65,-.99,ink]]){
  cyl(g,X(gx),gy,Z(gz+d),r,.93,col,16).rotation.x=pi*.5
 }
 for(let j=-2;j<=2;j++)b(gx,gy+j*sz*.23,gz-1.49,sz*(1.29-.16*abs(j)),.32,.3,cream);
 drop(W+1.4,.019,vent,9.12,22.1);
 yield;
}
function* postLot17(l){
 yield;let {g,live,action,tick,done,box,win,shade}=l;
 yield;const sail=0x6da7bd,red=0xc54836,cream=0xffedc5,brown=0x8e4a28,navy=0x213651,yellow=0xffc438,blue=0x166789;
 yield;const B=(x,y,z,w,h,d,c,solid=false)=>{if(solid)box(x,y,z,w,h,d);return cube(g,x,y,z,w,h,d,c)};
 yield* westEnd25(l,true);
 for(let i=1;i<30;i++){
  if(i<12){
   B(-80.5,i*3.18,189.79,89,.39,.48,0x528697);B(8.5,i*3.18,189.79,49,.39,.48,0x528697)
  }else B(-46,i*3.18,189.79,158,.39,.48,0x528697)
 }
 for(let j of [-1,1]){
  yield;panel25(g,5,-46,105,222+j*18,169,4,45,red).rotation.x=j*.59;
  for(let k=0;k<11;k++)B(-46,96+k*2,222+j*(36-k*3.1),168,1.56,2.2,0xb53934)
 }
 box(-46,102,222,162,17,68);yield;B(-46,94,185,168,3,3,cream);yield;B(-94,111.5,227,12,35,13,brown,true);yield;B(-94,129,227,14,3,15,cream);
 for(let x of [-100,-63,9])for(let y of [25,69]){
  yield;pane17(g,x,y,189.31,19,24,0x294567);yield;box(x,y-13.01,188,23,1.71,3.2)
 }
 B(-10,20,189.32,8.91,4.56,.66,cream);
 plaque17(g,-10,20,188.949,8.28,3.96,'26','#223365');
 yield;peak17(g,-26,183,47,46,14,15,0x315271,sail,cream);
 // Stay off the grass all the way from the public sidewalk to Finch's
 // mat. Wide bluestone landing with a red and cream brick soldier course.
 B(-26,-.096,182.45,40,.4,15.1,0xc38c65);box(-26,.03,182.45,40,.42,15.1);
 for(let j=0;j<2;j++)for(let k=0;k<3;k++)
    panel25(g,0,-26+(k-1)*13.3,.133,178.71+j*7.48,13.16,.22,7.34,0xe5d9cd);
 B(-26,-.109,133.95,23,.262,81.9,0xad856b);box(-26,-.04,133.95,23,.252,81.9);
 for(let j=0;j<6;j++){
   yield;
   panel25(g,j===2?2:0,-26,-.086,93+(j+.5)*13.65,20.72,.345,13.51,j%2?0xfce3c4:0xffecd6);
   for(let k=0;k<3;k++)for(let s of [-1,1])
     B(-26+s*10.95,-.057,93+(3*j+k+.5)*4.55,1.007,.281,4.42,k===1?0xe8b688:0xbb6550)
 }
 // Painted knees carry the front gable. Clear the door light and the upper glazing.
 B(-26,45.09,182.8,40.42,1.42,14.33,cream,true);
 B(-26,44.11,177.1,39.44,1.32,2.16,navy,true);
 for(let s of [-1,1]){
   const x=-26+17*s;
   yield;B(x,22.19,177.37,2.3,44.22,2.31,cream,true);
   for(let [y,w,h,c] of [[.675,4.26,.89,navy],[3.25,3.74,4.33,cream],[5.54,4.14,.44,navy],[6.02,3.75,.43,yellow],[42.72,3.74,1.52,cream],[41.83,3.17,.45,navy]])
      B(x,y,177.37,w,h,w,c);
   B(x-s*3.14,40.68,177.37,9.11,1.29,1.33,cream).rotation.z=-s*.785398;
   B(x,40.82,181,1.48,1.37,10.38,cream).rotation.x=-.785398;
   B(x,26.87,175.99,.78,4.77,.81,navy);
   B(x,26.73,174.914,1.62,3.37,1.58,flat(0xffe9a5));
   for(let y of [25.08,28.36])B(x,y,174.91,2.04,.42,1.95,navy);
   for(let u of [-1,1])B(x+u*.771,26.73,174.15,.133,3.12,.144,navy);
   kitchenPot17(l,x,168.32,blue,.81)
 }
 shade(-26,.097,188,53,32,.61);
 // Retired pilot's corrugated hangar. A large clear opening, lined with tool trunks.
 if(approvedLayout32){

  const spruce=0x184669,steel=0x335575,ochre=0xd8841a;
  yield;B(74,23.55,248,82,47.1,4,blue,true);
  for(let s of [-1,1]){
   yield;
   const x=74+40*s,c=74+s*34;
   B(x,23.48,207,3.72,46.96,81,blue,true);
   B(c,20.4,168,11,40.8,3.52,cream,true);
   B(c,3.1,166.031,10.81,6.2,.536,spruce);
   B(c,6.32,165.91,10.85,.473,.45,yellow);
   B(c-s*4.99,20.41,165.974,1.02,40.81,.6,steel);
   B(c+s*1.12,29.13,166.09,3.71,7.45,.56,spruce);
   B(c+s*1.12,29.13,165.7,2.72,6.51,.457,flat(0xffebbc));
   for(let y of [26.38,31.92])B(c+s*1.12,y,165.413,3.132,.31,.21,steel);
   for(let k=0;k<8;k++)B(74+s*38.041,23.401,175+k*9,.273,46.5,.513,spruce);
   B(74+s*30.47,44.33,206.3,1.13,2.88,77.76,steel);
   B(74+s*30.47,42.81,206.3,2.01,.452,77.76,spruce)
  }
  // Full-width continuous substrate below standing seams.
  yield;B(74,46.58,207,88,1.67,88,0x487986,true);
  for(let k=0;k<=17;k++)B(74,47.631,164.5+k*5,88,.688,.57,0x3a7489);
  yield;B(74,43.321,167,84.27,5.042,3.75,0xb93631,true);
  B(74,46.593,164.48,88.23,2.421,2.62,cream);
  for(let k=-5;k<=5;k++)B(74+k*7,43.211,165.086,2.99,4.08,.206,cream).rotation.z=-.31;
  B(74,41.066,164.923,84.51,.51,.583,spruce);
  for(let s of [-1,1])for(let k=0;k<5;k++)
   cyl(g,74+s*(7*k+5.3),46.357,163.104,.26,.21,steel,12).rotation.x=pi/2;
  for(let z of [177,203,233]){
   yield;B(74,44.956,z,77.89,1.88,1.38,spruce);
   B(74,43.75,z,36,.731,2.681,steel);
   B(74,43.328,z,34.813,.29,1.831,flat(0xfff1cb))
  }
 }else{
 yield;B(74,21,248,82,42,4,blue,true);
 yield;for(let s of [-1,1]){
  yield;B(74+40*s,21,207,3.72,42,81,blue,true);
  yield;B(74+s*34,20,168,11,40,3.52,cream,true)
 }
 yield;for(let k=0;k<18;k++)B(74,41,166+k*5,88,2.9,4.91,k%2?0x3a7489:0x487986);
 yield;box(74,41,207,88,3.5,86);
 yield;B(74,37,167,86,7,3,0xb93631,true);
 yield;for(let k=-5;k<=5;k++)B(74+k*7,37,165.36,3.26,7,.53,cream).rotation.z=-.31;
 }
 yield;B(74,.018,205,76,.36,81,0x90877f);yield;box(74,.075,205,76,.25,81);yield;shade(74,.2,213,118,138,.82);
 for(let s of [-1,1]){
   yield;
   const x=74+s*20;
   B(x,-.119,128.75,16,.252,71.5,0xa29b8e);box(x,-.036,128.75,16,.258,71.5);
   for(let j=0;j<4;j++)panel25(g,0,x,-.071,93+(j+.5)*17.875,15.88,.328,17.72,0xe5ddd1)
 }
 B(74,-.129,97,24,.282,8,0xada698);box(74,-.051,97,24,.28,8);
 panel25(g,0,74,-.075,97,23.88,.328,7.86,0xe5ddd1);
 B(74,.047,158,24,.38,114,0x455462);box(74,.11,158,24,.26,114);
 yield;for(let j=0;j<11;j++)B(74,.26,103+j*10,1.37,.063,4,cream);
 yield;for(let x of [63.36,84.64]){yield;B(x,.26,158,.52,.064,113,cream);yield;for(let j=0;j<9;j++)cyl(g,x,.44,109+j*13,.36,.5,flat(0xffce44),7)}
 yield;for(let x of [47,101])for(let j=0;j<3;j++){
  yield;let z=189+j*20,h=5+j*5;
  yield;roundBox(g,x,h/2,z,16,h,19.7,j%2?brown:blue,.51);
  yield;box(x,h/2,z,16,h,19.7);
  yield;for(let y of [1,h-1])B(x,y,z,16.3,.77,19.94,cream);
  yield;B(x,h*.58,z-10,3.6,1.23,.54,yellow);yield;shade(x,.21,z,28,31)
 }
 // A tilted paper plane caught in a field of hand-painted clouds.
 yield;for(let j=0;j<8;j++){yield;let x=41+j*9,h=18+7*cos(j*1.62);yield;oval17(g,x,h,245,6.71,2.3,.68,cream);yield;oval17(g,x-1,h+1,245,3.15,3.52,.83,cream)}
 yield;B(52,19.74,237.1,28,1.3,11,0xa46036,true);
 yield;l.pad(62,.21,221,37);
 yield;let atlas=group(g,52,20.61,237);yield;atlas.rotation.y=.29;
 yield;B(52,20.76,237,5.27,.76,4.76,red);yield;starStamp(atlas,0,.63,0,1.18,yellow,true);
 yield;if(!approvedLayout32){
   for(let s of [-1,1]){yield;rod12(g,[74+13*s,3.6,229],[74+13*s,40,229],.23,cream)}
 }else{
   // A desk-sized glider suspended over the storage crates.
   const wing=group(g,92,32.705,220),a=.214;
   wing.rotation.z=a;
   for(const s of [-1,1]){
     const u=s*6.04,x=92+u*cos(a),y=32.705+u*sin(a);
     rod12(g,[x,y,220],[x,45.88,220],.071,navy);
     cyl(g,x,45.65,220,.54,.51,navy,10);
     roundBox(wing,s*5.61,0,0,10.32,.57,3.81,cream,.28);
     roundBox(wing,s*10.905,0,0,1.12,.577,3.801,red,.263);
     roundBox(wing,s*8.481,0,0,.98,.621,3.84,red,.125);
     roundBox(wing,s*6.581,0,0,.32,.603,3.835,red,.111)
   }
   yield;
   cyl(wing,0,-.507,1.43,1.22,9.32,red,24,.44).rotation.x=-pi/2;
   cyl(wing,0,-.507,-3.201,1.218,.755,cream,24).rotation.x=pi/2;
   oval17(wing,0,-.507,-3.474,1.118,1.118,.837,navy);
   oval17(wing,0,.153,-.111,.937,1.297,1.708,sail);
   roundBox(wing,0,-.343,5.069,6.439,.289,2.197,cream,.144);
   oval17(wing,0,.477,5.04,.269,1.682,1.391,red);
   const prop=group(wing,0,-.507,-4.34);prop.rotation.z=-.426;
   for(const s of [-1,1])roundBox(prop,s*1.326,0,0,2.518,.477,.186,brown,.093);
   ball(prop,0,0,-.089,.56,yellow)
 }
 yield;lawnBox17(g,l,-48,107,26,blue);
 // The former bush at x −37 covered half of the walk. Follow the
 // house foundation, leaving both approaches and the mail box clear.
 for(let [x,z,w,h] of [[-116,173,8.7,7],[-101,173,8.4,8],[-87,171.4,7.75,5.4],[-73,173,9,7.8],[-58,173,7,5.56],[7,171,7.41,5.72],[20,171,7.57,6.46]]){
    yield;shrub17(g,x,z,w,h,box)
 }
 for(let [x,w] of [[-87,77],[13,34]]){
   B(x,.119,173.93,w,.285,16.96,0x996044,true);
   B(x,.17,165.55,w,.52,.67,brown,true);
   for(let j of [-1,1])B(x+j*(w*.5-.23),.148,173.96,.64,.513,17.116,brown,true)
 }
 // Jules' little weather vane. A working wind sock echoes the strip.
 const vane=group(live,109,26.83,131);
 B(109,.63,131,3.52,1.26,3.52,cream,true);
 cyl(g,109,13.68,131,.32,26.43,navy,16);
 box(109,13.44,131,.65,26.88,.65);
 for(let y of [1.35,4.3,26.34])cyl(g,109,y,131,.486,.5,yellow,16);
 const sack=new T.Group();
 ring(sack,1.93,0,0,2.02,.102,navy).rotation.y=pi/2;
 for(let s of [-1,1])rod12(sack,[0,0,0],[1.93,s*1.99,0],.09,cream);
 for(let j=0;j<7;j++){
   const t=.252+j*.026;
   cyl(sack,2.66+j*1.428,-.207-j*.469,0,2.066-j*.199,1.618,j%2?cream:red,20,1.867-j*.199).rotation.z=pi/2-t
 }
 vane.add(batch(sack));ball(g,109,27.43,131,.58,yellow);
 tick((dt,t)=>{vane.rotation.y=.28*sin(t*.93)+.118*sin(t*2.47);vane.rotation.z=.076*sin(t*3.04)})
 
 yield;let plane=mailPlane17(live);yield;plane.position.set(74,.26,131);
 yield;shade(74,.292,131,21,13,.58);
 yield;const head=group(live,62,0,124),pilot=new T.Group();
 // Maisie's folded scarf, brass aviator goggles and curled tail.
 yield;oval17(pilot,0,1.11,0,.9,1.04,.69,brown);
 yield;cyl(pilot,0,1.69,0,.93,.46,red,16);yield;oval17(pilot,1.01,1.7,.41,.81,.19,.27,red);
 yield;ball(pilot,0,2.59,0,1.26,0xbf703c);yield;ball(pilot,0,2.86,.15,1.33,0x673525);
 yield;for(let s of [-1,1]){
  yield;ball(pilot,s*1.12,3.23,.1,.63,0x9a5533);yield;ball(pilot,s*1.14,3.23,-.17,.44,0xffa986);
  yield;ball(pilot,s*.49,2.57,-1.08,.19,navy);yield;ball(pilot,s*.46,2.62,-1.23,.047,cream);
  yield;ball(pilot,s*.877,1.25,-.13,.29,cream);yield;oval17(pilot,s*.47,.35,-.15,.49,.34,.73,navy);
  yield;cyl(pilot,s*.51,3.42,-.98,.55,.34,red,14).rotation.x=pi/2;
  yield;cyl(pilot,s*.51,3.42,-1.16,.395,.09,blue,14).rotation.x=pi/2;yield;ball(pilot,s*.4,3.54,-1.24,.135,cream)
 }
 yield;oval17(pilot,0,2.19,-1.1,.57,.44,.512,cream);yield;ball(pilot,0,2.27,-1.57,.209,navy);
 yield;head.add(batch(pilot));yield;shade(62,.242,124,5.7,4.43,.57);
 yield;let launch=-1e4;
 yield;const ask=()=>{
  if(done('story'))return talk16('Maisie','First-class passage! I can drop you on any of the six sidewalks. You can call me from your street map, too.',{face:'pilot',action:'Pick a landing',go:()=>{route17=3;openMenu(5)}});
  if(has16('north17'))return talk16('Maisie','The needle’s steady. Wait, that’s Patch across the street! I thought he’d forgotten me. Would you wind the propeller for my first flight?',{face:'pilot',item:'north17',action:'Wind and release',go:()=>{
   launch=time;take16('north17');win('story');yaw=atan2(74-(player.x-5684),player.z-6131);pitch=.124;lookTime=2.24;
   toast('Special delivery','Air mail is open on the Lane map.',6,4);sfx('chirp:whistle')
  }});
  if(has16('compass17'))return talk16('Maisie','That orange tow truck across the road made my first compass. Ask him why the needle spins near that golden dust.',{face:'pilot'});
  talk16('Maisie','Ever since the gold came through my letter slot, my compass thinks every direction is north. See that little orange truck scratched on the back? He built it.',{face:'pilot',item:'compass17',action:'Take it to Patch',go:()=>give16('compass17')})
 };
 yield;action(62,1.3,124,'Talk to Maisie',ask,5.73);
 yield;action(74,1.1,127,'Check the plane',ask,5.84);
 yield;action(52,21,237,'Open the logbook',()=>{
  if(!done('secret'))win('secret');
  talk16('Maisie’s logbook','“Flight zero. I woke up with a paper feather stuck to my propeller. Someone had drawn a little mouse on it. She was wearing my goggles.”',{face:'pilot'})
 },4.72);
 yield;l.hint=()=>done('story')?(done('secret')?['First class','Call Maisie from your street map.',62,124]:['The lost pilot','A flight log is hidden high up at the back of the hangar. Try climbing the blue trunks.',52,237]):has16('compass17')?['True north','Who drew an orange truck on Maisie’s compass? Check the driveway at No. 25.',53,-147]:['The last dispatch',has16('north17')?'Bring the repaired compass back to the little red plane.':'Find the pilot on the runway at No. 26.',62,124];
 yield;tick((dt,t,x,y,z)=>{
   head.rotation.y=atan2(62-x,124-z);head.position.y=.229+.082*sin(3*t);
   let a=clamp((t-launch)/9.8,0,1);plane.userData.prop.rotation.z=t*(done('story')?31:4);
   if(a<1){const q=sin(pi*a);plane.position.set(74+42*sin(tau*a)-21*q,.26+42*q,131-266*q);plane.rotation.y=atan2(-84*cos(tau*a)+21*cos(pi*a),266*cos(pi*a));plane.rotation.z=.29*sin(tau*a)}
   else{plane.position.set(74,.26,131);plane.rotation.set(0,0,0)}
 })
}

// The five replies take flight. The birds stay near the roof star after the first night.
let postStart17=-1e5;
function flashPost17(){
 postStart17=time;pitch=.331;lookTime=4.5;yaw=pi;cameraStep(.01,true);sfx('chirp:whistle')
}
function flock17(){
 const fleet=group(laneRoot17),letters=[];
 const folds=(p,v,color)=>{
   const a=new T.BufferGeometry();a.setAttribute('position',new T.Float32BufferAttribute(v,3));
   return mesh(p,a,new T.MeshBasicMaterial({color,side:T.DoubleSide}),0,0,0)
 };
 for(let i=0;i<5;i++){
   const g=group(fleet),body=new T.Group(),w=[];
   oval17(body,0,0,0,.58,.71,1.94,flat(0xffc52b),true);
   oval17(body,0,.48,1.31,.68,.69,.69,flat(0xffe570),true);
   oval17(body,0,.49,1.98,.28,.22,.63,flat(0xff8738),true);
   for(let s of [-1,1]){
    ball(body,s*.51,.68,1.42,.107,0x3c2b47);
    const wing=group(g,0,0,.16);w.push(wing);
    folds(wing,[0,0,.89,s*3.39,.26,-1.83,0,.42,-1.55],0xffed72);
    folds(wing,[0,.42,-1.55,s*3.39,.26,-1.83,s*1.31,.04,-2.45],0xffad2c);
    folds(body,[0,0,-.4,s*1.41,.65,-3.08,0,.19,-2.16],0xffd143)
   }
   g.add(batch(body));letters.push({g,w})
 }
 laneSteps17.push((dt,t)=>{
   fleet.visible=won17(1);
   if(!fleet.visible)return;
   for(let i=0;i<5;i++){
    const {g,w}=letters[i],age=t-postStart17-.45*i,a=clamp(age/3.8,0,1),u=t*.38+i*1.257;
    const h=sin(u),c=cos(u),k=a*a*(3-2*a),e=sin(a*pi);
    g.visible=age>=0;
    g.position.set(12+k*(44*h-12)+(i-2)*4*e,4+k*(35+7*cos(2*u))+5*e,-101+k*(15+30*c)+22*e);
    g.rotation.set(-.45*e,atan2(c*k,1-k-h*k),.28*h);
    w[0].rotation.z=sin(t*7+i)*.74-.29;w[1].rotation.z=-w[0].rotation.z;
    if(age>0&&age<4.2&&dt>0&&Math.floor(12*age)!==Math.floor(12*(age-dt)))spark(L17(...g.position.toArray()),1,0xffd737,1.3)
   }
 })
}

// The Bells, 25 Finch Lane. Elsie fixed bicycles here long before Patch
// opened his tiny roadside recovery service on the very same concrete.
items16({
 elastic17:['Wide rubber band','From the Bells’ morning paper. A good fit for a slipping drive belt.','gear'],
 flick17:['Flick','A tiny wind-up firefly. Home is the chalk parking spot beside Patch.','fly']
});
function* garage17(lot){
 yield;const {g,live,box,shade,action,tick,done,win,pad}=lot;
 yield;const dark=0x203449,tire=0x26303d,denim=0x355064,steel=0x7692a3,chrome=0xc9dfd9,
 wood=0xae5d36,honey=0xe6a05b,plaster=0xffebbc,white=0xfff9da,brick=0xab4733,clay=0xcd6643,
 green=0x1b7872,jade=0x36ad99,blue=0x278dbb,gold=0xffb324,red=0xe43c30,copper=0xff751f,
 light=flat(0xffefac),signal=flat(0xffdb39),ice=flat(0x76fff0);
 yield;const B=(x,y,z,w,h,d,c,solid=false)=>{if(solid)box(x,y,z,w,h,d);return cube(g,x,y,z,w,h,d,c)};
 yield;const O=(p,x,y,z,w,h,d,c)=>{const a=mesh(p,new T.SphereGeometry(1,9,6),c,x,y,z);a.scale.set(w,h,d);return a};
 yield;const line=(p,a,b,r,c,n=7)=>{
  const s=V(...a),e=V(...b),dif=e.clone().sub(s),m=cyl(p,0,0,0,r,dif.length(),c,n);
  m.position.copy(s.lerp(e,.5));m.quaternion.setFromUnitVectors(up,dif.normalize());return m
 };
 yield;const faceDisk=(p,x,y,z,r,d,c,n=14)=>{const a=cyl(p,x,y,z,r,d,c,n);a.rotation.x=pi/2;return a};
 yield;const tireRing=(p,x,y,z,r,d,c,n=24)=>mesh(p,new T.TorusGeometry(r,d,6,n),c,x,y,z);
 yield;const make=(p,x,y,z,f)=>{let q=new T.Group();f(q);let o=batch(q);o.position.set(x,y,z);p.add(o);return o};
 yield;const low=(x,y,z,w,h,d,c)=>{const a=mesh(g,new T.DodecahedronGeometry(1),c,x,y,z);a.scale.set(w,h,d);return a};
 yield;const rng=seed8(25517);
 // The driveway changes color where the overhang shades the cement.
 yield;B(-58,.068,129.6,94,.136,73.2,0xd8bc99,true);
 yield;B(-58,.08,207.1,100,.16,81.8,0x847269,true);
 yield;for(let z of [109,133,157])B(-58,.136,z,93.8,.025,.219,0xb29479);
 yield;for(let x of [-97,-79,-37,-19])B(x,.136,129.64,.135,.028,72.82,0xc4a887);
 yield;for(let s of [-1,1]){
  yield;let x=-58+s*14;
  yield;for(let i=0;i<12;i++)B(x,.152,103+i*5,2.7,.024,3.8,0xd0b194);
 }
 yield;for(let i=0;i<54;i++)B(-102+89*rng(),.148,97+64*rng(),.25+.37*rng(),.016,.1+.115*rng(),i%3?0xc6a583:0xefd5b7).rotation.y=6*rng();
 // An inlaid front path and a level return walk. The return serves both
 // the side of the porch and the garage. Nothing bridges the little crawl space.
 B(41,-.1,117.225,30,.31,48.45,0xa46348);box(41,.036,117.225,30,.316,48.45);
 for(let j=0;j<4;j++){
    yield;
    panel25(g,j===1?14:0,41,.033,93+(j+.5)*12.1125,27.35,.322,11.94,j%2?0xf2d3ac:0xffe6c4);
    for(let k=0;k<3;k++)for(let s of [-1,1])B(41+s*14.3,.037,93+(j*3+k+.5)*4.0375,1.14,.316,3.85,k%2?0xb35439:0xb96147)
 }
 B(7.5,-.086,130.4,37,.271,16.1,0xa86e52);box(7.5,.03,130.4,37,.29,16.1);
 for(let j=0;j<3;j++)panel25(g,j===0?2:0,-11+(j+.5)*37/3,.03,130.4,12.216,.29,15.83,0xe6c69e);
 // Firefly chalk bay, hand-painted hopscotch numbers replaced by little wings.
 yield;for(let s of [-1,1]){
  yield;B(-47+s*1.78,.162,147,.13,.034,4,white);
  yield;const a=tireRing(g,-47+s*.51,.19,147,.53,.08,white,12);
  yield;a.scale.y=1.56;yield;a.rotation.order='YXZ';yield;a.rotation.x=pi/2;yield;a.rotation.y=s*-.49
 }
 yield;B(-47,.163,149.06,3.72,.037,.14,white);
 yield;for(let i=0;i<5;i++)B(-50+i*.45,.158,150.3,.31,.025,.117,[blue,white,red,green,gold][i]);
 // House and bike workshop have different ridge heights. Fill both gable ends.
 function roof(cx,base,cz,w,h,d,c){
   const rise=h/(w/2),slope=Math.atan(rise),span=hypot(w/2,h);
   for(let side of [-1,1]){
    const a=side>0?-slope:slope;
    panel25(g,5,cx+side*w/4,base+h/2,cz,span+1,2.25,d,c).rotation.z=a;
    B(cx+side*w/4,base+h/2-.48,cz-d/2-.56,span+2,2.89,1.33,white).rotation.z=a;
    for(let i=1;i<9;i++){
      let t=i/9;B(cx+side*w*t/2,base+h*(1-t)+1.08,cz,.53,.62,d-.41,0x375666).rotation.z=a
    }
    for(let j=0;j<8;j++){
     let t=(j+.5)/8,y=base+h*(1-t)+1.11;
     box(cx+side*w*t/2,(base+y)/2-1,cz,w/16,y-base+2,d)
    }
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute([-w/2,0,0,w/2,0,0,0,h,0],3));
    geo.setAttribute('uv',new T.Float32BufferAttribute([0,0,1,0,.5,1],2));geo.computeVertexNormals();
    let o=mesh(g,geo,side===1?brick:clay,cx,base-.4,cz+side*(d/2-4.36));o.rotation.y=side>0?0:pi
   }
   B(cx,base+h+1.06,cz,2.67,2.05,d+.73,0x22384c)
 }
 yield* westEnd25(lot,false);
 for(let i=0;i<25;i++){
  let y=7.92+i*3.55;
  if(y<(approvedLayout32?44:40)){
   B(12,y,175.72,38,.36,.71,0xb8553c);B(87,y,175.72,72,.36,.71,0xb8553c)
  }else B(58,y,175.72,130,.36,.71,0xb8553c)
 }
 yield;B(111,106,220,12,22,13,brick,true);yield;B(111,117.8,220,15,2.18,16,steel,true);
 yield;for(let i of [107.6,114.4])cyl(g,i,121,220,2.36,4.9,0x9c4334,10);
 yield;roof(58,97,211.1,139,24,82,denim);
 // Pale paint around the windows and bands of blue shadow over the curtains.
 function windowAt(x,y,z,w,h,shutters){
  B(x,y,z,w+1.45,h+1.72,1.73,plaster);
  B(x,y,z-.92,w-.61,h-.55,.424,dark);
  windowTrim25(g,x,y,z-1.31,w-1.41,h-1.62,x===100);
  for(let s of [-1,1]){
   B(x+s*w*.355,y,z-1.34,w*.197,h-1.91,.128,0xa9d7ca);
   B(x+s*w*.408,y,z-1.42,.53,h-1.96,.11,0x7fbdb9);
   if(shutters){
    const sx=x+s*(w*.5+4);
    B(sx,y,z-1.48,6.24,h+1.21,1.06,green);
    for(let i=-3;i<=3;i++)B(sx,y+i*h*.122,z-2.01,4.91,.6,.25,jade)
   }
  }
  B(x,y,z-1.53,.91,h,.58,white);B(x,y+1.32,z-1.55,w,.91,.67,white);
  B(x,y-h/2-.89,z-1,w+3.24,1.13,3.61,white,true);
  B(x,y+h/2+.81,z-.72,w+3,1.21,2.64,plaster)
 }
 yield;for(let x of [16,58,100])windowAt(x,73,175,23,23,true);
 yield;for(let x of [11,72,105])windowAt(x,24,175,19.2,20,false);
 // Workshop. A raised sectional door leaves a cavernous opening to duck under.
 yield;B(-58,22,248,103,44,3,0x7e5c43,true);
 yield;for(let side of [-1,1]){
   yield;B(-58+side*50.5,22,207,3,44,82,0x8a5341,true);
   yield;B(-58+side*45.5,22,165.5,13,44,3.4,clay,true);
   yield;B(-58+side*39.4,19,164,2.11,38,1.95,plaster);
   yield;B(-58+side*45.5,3,163.48,12,6,.79,brick);
   yield;for(let y of [12,21,30])B(-58+side*45.5,y,163.71,10,.65,.75,brick)
 }
 yield;B(-58,41.5,165,83,7,3,brick,true);
 yield;B(-58,37.88,165,81,1.77,3.88,plaster);
 yield;B(-58,44,206.8,106,2.9,85,white,true);
 yield;for(let j=0;j<6;j++)B(-58,39.66,169.2+6.72*j,77,.67,6.46,0xc9b89a);
 yield;for(let x of [-94,-22])B(x,38.98,188,1,.91,42,steel);
 yield;for(let z of [179,213,238]){
  yield;B(-58,37.7,z,43,.8,3.43,denim);
  yield;for(let s of [-1,1])B(-58,37.11,z+s*.72,41,.51,.52,light)
 }
 // Sun-bleached racing stripe, painted kick plates and the rolling tool cabinet.
 yield;for(let h of [-1,1]){
  yield;let a=-58+48.75*h;
  yield;B(a,4.8,207, .64,9.4,78,denim);
  yield;B(a,10,207,.64,.61,78,gold);
  yield;B(a,12,207,.64,1.98,78,plaster);
  yield;for(let b=0;b<6;b++)B(a-.13*h,18.4,171.92+b*13,1.16,36.7,1.26,wood);
 }
 yield;shade(-58,.18,201,144,97,.38);
 yield;shade(-68,.18,233,108,31,.41);
 yield;for(let x of [-17,-12])for(let z of [189,203]){
   yield;faceDisk(g,x,1.23,z,1.19,.9,tire);
   yield;faceDisk(g,x,1.23,z-.47,.56,.34,steel);
 }
 yield;B(-14.6,9.33,196,8.42,14.92,17.4,red);
 yield;B(-14.6,17.29,196,8.92,1.02,18.12,dark);
 yield;box(-14.6,8.95,196,8.92,17.7,18.12);
 yield;for(let j=0;j<5;j++){
   yield;B(-18.91,3.7+2.71*j,196,.43,2.52,15.8,0xac302b);
   yield;B(-19.16,4.39+2.71*j,196,.34,.62,12.6,chrome)
 }
 yield;shade(-15,.18,196,22,31,.67);
 yield;for(let j=0;j<3;j++){
   yield;const z=191+j*3.2,h=j===0?4.27:3;
   yield;cyl(g,-15,17.81+h/2,z,1.35,h,j===0?blue:honey,9);
   yield;cyl(g,-15,17.81+h,z,1.39,.38,chrome,9)
 }
 yield;roof(-58,44.7,206.4,112,20.4,90,denim);
 yield;faceDisk(g,-58,53.9,164.07,6.4,1.23,plaster,22);
 yield;faceDisk(g,-58,53.9,163.33,5.16,.63,green,22);
 yield;for(let j=-2;j<=2;j++)B(-58,53.91+j*1.61,162.95,j%2===0&&j?6.6:9,.55,.44,jade);
 // Underneath the porch is a proper little crawl space.
 yield;B(42,5.26,162,84,1.1,27,0x915231);const landing35=box(41,5.26,150.5,30,1.1,4);box(13,5.26,150.5,26,1.1,4);box(70,5.26,150.5,28,1.1,4);box(42,5.26,164,84,1.1,23);
 yield;for(let j=0;j<21;j++)B(2+j*4,5.854,162,3.91,.12,26.96,honey);
 yield;B(42,5.42,148.39,84.74,1.34,.7,plaster);
 yield;shade(42,0,160,135,47,.72);
 if(approvedLayout32){

  for(let x of [3,24,57,81]){
   yield;
   B(x,23.514,152,2.69,47.028,2.69,white,true);
   for(let y of [2.165,7.553,45.232])B(x,y,152,3.91,2.793,3.91,plaster);
   for(let y of [6.57,9.02,43.701,46.68])B(x,y,152,4.263,.439,4.263,white);
   B(x,42.82,152,3.08,.513,3.08,green);
   B(x,41.982,152,3.01,.234,3.01,gold);
   // Painted timber knees, joined into both the post and the front beam.
   const a=(x===3||x===57)?1:-1;
   B(x+a*4.864,41.7,152,11.56,1.435,1.55,white).rotation.z=a*.785398;
   B(x,41.77,157.24,1.53,1.423,11.88,plaster).rotation.x=-.785398
  }
  for(const [lft,rgt] of [[3,24],[57,81]]){
   yield;
   const w=rgt-lft-2.6,cx=(lft+rgt)*.5;
   for(let y of [8.593,21.538])B(cx,y,152,w,1.137,1.144,white);
   B(cx,22.341,152,w+.156,.662,1.651,green);
   B(cx,21.883,152,w,.186,1.441,gold);
   for(let k=1;k<=8;k++)B(cx+(k-4.5)*w/8.7,15.1,152,.692,12.155,.741,plaster);
   box(cx,15.343,152,w,14.654,1.611)
  }
 }else{
 yield;for(let x of [3,24,57,81]){
   yield;B(x,21.6,152,2.69,43.2,2.69,white,true);
   yield;for(let y of [2.2,8,40.42])B(x,y,152,3.91,2.6,3.91,plaster);
 }
 yield;for(let s of [-1,1]){
  yield;let x=41+s*27.75;
  yield;for(let y of [8.18,19.2])B(x,y,152,19.33,.98,.93,white);
  yield;for(let j=-3;j<=3;j++)B(x+2.66*j,13.64,152,.62,10.75,.67,plaster);
  yield;box(x,13.46,152,19.3,11.4,.85)
 }
 }

 // Two level, full-width timber treads. A narrow painted runner folds
 // over the nosing instead of hanging diagonally over the porch steps.
 const steps25=flight10(lot.world(41,.194,137.78),0,lot.s,30,14.72,5.616,2,0,0);
 landing35.flight10=steps25;
 steps25.level=(x,z)=>{
   const u=steps25.along(x,z),a=clamp((u-1.37)/4.32,0,1),b=clamp((u-8.51)/4.32,0,1);
   return .194+2.808*(a*a*(3-2*a)+b*b*(3-2*b))
 };
 B(41,1.396,145,30,2.792,7.054,wood);
 B(41,2.884,144.898,30.15,.241,7.27,plaster);
 box(41,1.501,145,30,3.002,7.13).flight10=steps25;
 for(let j=0;j<2;j++){
    const y=3.008+j*2.875,z=141.29+j*6.73;
    B(41,y-1.42,z,13,.001+2.81,.17,green);
    for(let s of [-1,1])B(41+s*5.81,y-1.4,z-.09,.241,2.8,.062,gold)
 }
 B(41,3.041,144.688,13,.076,6.95,green);
 for(let s of [-1,1])B(41+s*5.81,3.083,144.688,.242,.033,6.95,gold);
 B(41,6.12,148.42,13,.078,.804,green);
 B(41,5.942,150.841,13,.058,4.065,green);
 for(let s of [-1,1])B(41+s*5.81,5.976,150.84,.242,.026,4.04,gold);
 if(approvedLayout32){

  yield;B(42,48.302,162,89,2.6,32,green,true);
  B(42,48.56,146,90,1.16,1.32,white);
  B(42,47.377,145.975,89.67,.465,1.105,plaster);
  B(42,46.513,152,86,1.874,2.901,white,true);
  for(let k=0;k<10;k++)B(4.999+k*8.23,46.819,164,1.32,.773,21.523,plaster);
  for(let x of [14,70]){
    yield;
    cyl(g,x,46.624,159,2.036,.846,dark,20);
    cyl(g,x,46.088,159,1.643,.628,light,20,1.24);
    cyl(g,x,45.648,159,1.161,.367,gold,20)
  }
 }else{
 yield;B(42,42,162,89,2.6,32,green,true);
 yield;B(42,42,146,90,1.16,1.32,white);
 }
 yield;const plaque=tex(192,110,(c,w,h)=>{
  c.fillStyle='#183448';c.fillRect(0,0,w,h);c.strokeStyle='#ffc455';c.lineWidth=6;c.strokeRect(4,4,w-8,h-8);
  c.textAlign='center';c.fillStyle='#fff4c9';c.font='83px Lilita';c.fillText('25',96,84)
 });
 yield;mesh(g,new T.PlaneGeometry(8,4.58),new T.MeshLambertMaterial({map:plaque}),27,26,174.41).rotation.y=pi;
 yield;for(let x of [-103,-13,55]){
  yield;let z=x>0?172:161.81;
  yield;B(x,28,z+1.66,.84,8,3,dark);
  yield;cyl(g,x,30.12,z,1.13,1.91,dark,6,2.59);
  yield;cyl(g,x,27.46,z,1.82,3.53,light,6,1.38);yield;cyl(g,x,25.41,z,2.07,.77,dark,6,.61)
 }
 // The flower bed disappears behind a scuffed cedar fence on the east side.
 // Two old tires have found a second life holding marigolds.
 yield;for(let [x,z] of [[-115,114],[80,127]]){
   yield;tireRing(g,x,1.63,z,4.82,1.73,18).rotation.x=pi/2;
   yield;cyl(g,x,1.39,z,4.22,2.68,0x65392a,14);
   yield;box(x,1.57,z,10.66,3.14,10.66);
   yield;shade(x,0,z,21,18,.58);
   yield;for(let i=0;i<8;i++){
     yield;let a=x+2.61*cos(pi*i/4),b=z+2.61*sin(pi*i/4),t=5.18+1.65*sin(i*4.94);
     yield;line(g,[a,2.45,b],[a,t,b],.136,green,5);
     yield;low(a+.42,t*.78,b,.78,.32,.43,0x71a937).rotation.z=.54;
     yield;low(a,t,b,.89,.82,.85,i%2?gold:copper);
     yield;low(a,t+.53,b-.34,.54,.46,.43,i%2?0xffe157:gold)
   }
 }
 yield;for(let x of [-130,136]){
  yield;for(let k=0;k<12;k++)B(x,12.5,169+k*7,1.1,25,6.91,k%2?wood:0xbc7745);
  yield;for(let j=0;j<4;j++)B(x,13.1,169+j*26,2,26.2,2,honey);
  yield;box(x,12.5,207,1.21,25,84)
 }
 yield;for(let [x,z] of [[-126,137],[-120,157],[102,154],[121,153],[120,135],[-118,209],[117,175]]){
  yield;let r=7.03+rng()*1.87;
  shrub17(g,x,z,r,r*.86,box);
  for(let j=0;j<4;j++)rng()
 }
 // Tool wall. The missing helmet still has its own hook in the corner.
 yield;const benchX=-69,workTop33=.16+scale30.cm(93),bench33=y=>workTop33+y-20.26;
 const leg33=workTop33-1.92-.16;
 yield;B(benchX,bench33(19.3),238,60,1.92,14,honey,true);
 yield;for(let x of [-95,-43])for(let z of [233,243])B(x,.16+leg33*.5,z,2.9,leg33,2.9,green,true);
 yield;B(benchX,bench33(16.2),232.1,54,4.35,1.24,wood,true);
 yield;for(let i=0;i<3;i++){
  yield;B(benchX+(i-1)*17.7,bench33(16.19),231.2,17.24,3.67,.89,clay);
  yield;B(benchX+(i-1)*17.7,bench33(16.14),230.72,4.43,.87,.57,chrome)
 }
 yield;B(benchX,bench33(31.5),245.64,60,18.52,1.18,green);
 yield;for(let j=0;j<6;j++)for(let i=0;i<21;i++)B(-96+i*2.67,bench33(24.4+j*2.73),244.97,.36,.36,.13,0x17403a);
 yield;for(let j=0;j<5;j++){
  yield;const x=-77+j*4.91,h=10-j;
  yield;line(g,[x,bench33(36.43-h),244.11],[x,bench33(35.45),244.11],.44,chrome,8);
  yield;tireRing(g,x,bench33(36.63-h),244.09,.74,.24,steel,10);
  yield;for(let s of [-1,1])line(g,[x,bench33(35),244.09],[x+s*.95,bench33(36.13),244.09],.36,chrome);
  yield;faceDisk(g,x,bench33(36.63-h),243.67,.26,1.77,gold)
 }
 yield;for(let x of [-93,-88,-49,-45]){
  yield;B(x,bench33(32.33),244.34,1,8.66,1,wood);
  yield;B(x,bench33(36.47),244.22,4,1.8,1.7,steel);
  yield;B(x,bench33(30.01),244.19,1.24,4.41,1.41,x<-65?red:copper)
 }
 yield;B(-87,bench33(23.55),238,14,6.5,8,red,true);
 yield;B(-87,bench33(26.98),238,14.52,.76,8.54,0xff7342,true);
 yield;for(let x of [-91,-83])B(x,bench33(25),233.71,1.16,2.5,.6,chrome);
 yield;for(let x of [-90,-84])B(x,bench33(28.42),238,.74,2.72,.67,dark);
 yield;B(-87,bench33(29.45),238,6.79,.75,.68,dark);
 // Used tires form a rough staircase onto the bench. A spring is an alternate route.
 yield;for(let i=0;i<4;i++){
  yield;const x=(i===0||i===3)?-84.1:-97,z=i<2?209.92:222.82;
  yield;for(let j=0;j<=i;j++){
   yield;const y=2.25+4*j;
   yield;cyl(g,x,y,z,5.43,4,tire,14);
   yield;for(let s of [-1,1])cyl(g,x,y+s*.85,z,5.52,.28,denim,14);
   yield;faceDisk(g,x,y,z-5.4,.35,.19,j%2?plaster:steel,6);
  }
  yield;cyl(g,x,4.28+i*4,z,4.2,.19,dark,14);
  yield;cyl(g,x,4.37+i*4,z,3.46,.16,steel,14);
  yield;cyl(g,x,4.52+i*4,z,1.02,.48,denim,9);
  yield;box(x,2.2+i*2,z,10.14,4.36+i*4,10.16);
  yield;shade(x,.162,z,16,16,.66)
 }
 // Spare rims, assembled pump with T grip and a curling air hose.
 yield;for(let i=0;i<2;i++){
  yield;let x=-17-i*13.65;
  yield;tireRing(g,x,31,244.87,5.7,.445,tire);
  yield;for(let k=0;k<6;k++)line(g,[x,31,244.91],[x+5.3*cos(k*pi/3),31+5.3*sin(k*pi/3),244.91],.074,chrome,5)
 }
 yield;B(-20,.68,228,9,.99,4,denim,true);
 yield;cyl(g,-20,7.89,228,1.36,13.85,copper,12);
 yield;box(-20,8.55,228,2.66,16.83,2.65);yield;cyl(g,-20,16.24,228,.51,3.35,steel,9);
 yield;B(-20,17.86,228,7.88,1.2,1.66,dark,true);
 yield;faceDisk(g,-20,13,226.44,1.57,1,chrome);yield;faceDisk(g,-20,13,225.9,1.25,.14,white);
 yield;B(-20.3,13.22,225.78,.128,1.42,.12,red).rotation.z=.61;
 yield;const hose=new T.CatmullRomCurve3([V(-18.95,1,228),V(-11,1,227),V(-14.43,14,227.65),V(-17,18.4,228.24),V(-16.64,14,229)]);
 yield;mesh(g,new T.TubeGeometry(hose,12,.232,5,false),tire);
 yield;pad(-48,0,215.4,34);
 // Elsie’s sea-green roadster, up on a little stand. The dynamo is driven
 // by the spinning rear rim. A wheel, crank and lamp are separate assemblies.
 yield;const bike=group(g,-53,.18,180.4),cradle=group(live,-53,.18,180.4),theta=.474;
 yield;bike.rotation.y=cradle.rotation.y=theta;
 yield;const pos=(x,y,z)=>[-53+x*cos(theta)+z*sin(theta),.18+y,180.4-x*sin(theta)+z*cos(theta)];
 yield;const rods=(a,b,r,c)=>line(bike,a,b,r,c,9);
 yield;const parts=[];
 yield;for(let s of [-1,1]){
  yield;let wheel=make(cradle,s*9.2,7.32,0,p=>{
   tireRing(p,0,0,0,5.59,.509,tire,32);tireRing(p,0,0,-.245,5.116,.17,white,28);
   for(let i=0;i<10;i++){
     let a=pi*i/10,m=cos(a)*5.2,n=sin(a)*5.2;
     line(p,[m,n,0],[-m,-n,0],.052,chrome,5)
   }
   faceDisk(p,0,0,0,.68,1.37,steel);faceDisk(p,0,0,-.71,.31,.19,honey);
   cube(p,3.71,0,-.14,1.09,.534,.27,gold)
  });
  yield;parts.push(wheel);
  yield;const mud=new T.TorusGeometry(6.461,.29,6,19,pi*.84);
  yield;mesh(bike,mud,green,s*9.2,7.32,0).rotation.z=.25;
  yield;const p=pos(s*9.2,7.3,0);
  yield;box(...p,7.91,12.04,4.57);
  yield;shade(p[0],.17,p[2],14,9,.57);
  yield;for(let y of [6.6,10.5])rods([-9.2,7.28,s*.77],[-1.92,y,s*.38],.197,green);
  yield;rods([9.21,7.36,s*.89],[5.97,15.79,s*.4],.283,green);
  yield;rods([-11,0,s*3.24],[-9.2,7.32,s*1.28],.201,denim);
  yield;rods([10.7,0,s*2.88],[9.23,7.32,s*1.09],.18,denim);
 }
 yield;rods([-1,6.04,0],[-3.91,15.96,0],.497,green);
 yield;rods([-.87,6.04,0],[6.31,14.22,0],.533,jade);
 yield;rods([-3.12,13.38,0],[6.36,14.43,0],.437,green);
 yield;rods([-3.31,15.58,0],[-4.41,17.19,0],.32,chrome);
 yield;rods([5.59,16,0],[6.62,13.63,0],.529,green);
 yield;O(bike,-4.66,17.12,0,2.84,.79,1.2,0x803e2c);
 yield;rods([5.89,14.68,0],[5.89,18,0],.26,chrome);
 yield;rods([5.89,18,-4.21],[5.89,18,4.21],.27,steel);
 yield;for(let s of [-1,1]){
  yield;rods([5.89,18,s*4.21],[4.4,17.73,s*4.21],.44,0x713925);
  yield;rods([-9.24,7.34+s*.78,-1.03],[-1.34,6.24+s*1.65,-1.03],.097,dark)
 }
 yield;tireRing(bike,-1.34,6.24,-1.02,1.7,.24,chrome);
 yield;faceDisk(bike,-1.34,6.24,-1.03,.8,.78,green);
 yield;const pedal=make(cradle,-1.34,6.24,-1.2,p=>{
   for(let s of [-1,1]){
    line(p,[0,0,0],[0,2.84*s,0],.17,steel);
    cube(p,0,s*2.84,-1.05,.78,.61,2.41,gold);
    cube(p,0,s*2.84,-2.25,.8,.35,.15,red)
   }
 });
 yield;box(...pos(-1,9.6,0),5.3,10.16,3.42);
 yield;box(...pos(-4.66,17.12,0),4.94,1.1,2.83);
 yield;box(...pos(5.7,18,0),4.71,.53,7.63);
 // The black generator pulley sits at the end of a fork.
 yield;rods([-9.15,7.28,-.82],[-6.18,4.19,-1.56],.21,denim);
 yield;faceDisk(bike,-6.18,4.19,-1.59,.788,1.35,dark);
 yield;faceDisk(bike,-6.18,4.19,-2.28,.535,.14,steel);
 yield;const belt=make(cradle,0,0,0,p=>{
  for(let s of [-1,1])line(p,[-6.18+s*.31,4.19+s*.49,-2.44],[-1.34+s*.31,6.24+s*.49,-2.44],.096,gold)
  tireRing(p,-6.18,4.19,-2.44,.55,.084,gold,12);tireRing(p,-1.34,6.24,-2.44,.55,.084,gold,12)
 });
 yield;rods([5.92,15.8,0],[8,15.93,0],.34,chrome);
 yield;line(bike,[7.2,15.83,0],[9.55,15.35,0],1.24,red,15);
 yield;line(bike,[9.53,15.35,0],[9.84,15.28,0],1.34,chrome,15);
 yield;line(bike,[9.84,15.28,0],[9.93,15.26,0],1.11,steel,15);
 yield;const beam=group(live,0,0,0),source=V(...pos(9.98,15.26,0)),target=V(10.5,1.78,146.73);
 yield;line(beam,source.toArray(),source.clone().lerp(target,.002).toArray(),1.17,light,14);
 yield;const coneMat=new T.MeshBasicMaterial({color:0xffeb8a,transparent:true,opacity:.145,depthWrite:false,side:T.DoubleSide});
 yield;const cone=cyl(beam,0,0,0,6.04,source.distanceTo(target),coneMat,18,.993);
 yield;cone.quaternion.setFromUnitVectors(up,target.clone().sub(source).normalize());
 yield;cone.position.copy(source).lerp(target,.5);
 yield;const dust=group(beam);
 yield;for(let i=0;i<7;i++)O(dust,0,0,0,.128,.128,.128,light);
 // A heap of newspapers with a worn yellow band, rain boots on the porch.
 yield;for(let i=0;i<2;i++){
  yield;const x=72+6*i,z=162+i*2;
  yield;cyl(g,x,12.42,z,2.6,13,copper,12,2.26);
  yield;cyl(g,x,18.78,z,2.89,1.05,gold,12);yield;cyl(g,x,19.41,z,2.36,.34,brick,12);
  yield;roundBox(g,x,6.66,z-1.31,5.4,1.41,8.32,tire,.59);
  yield;O(g,x,8.38,z-1.81,2.65,2.18,4.1,copper);
  yield;box(x,12.44,z,5.2,13,5.22);yield;box(x,8.18,z-3.73,5,4.2,3.77)
 }
 yield;shade(65,0,142,24,17,.51);
 yield;for(let j=0;j<6;j++){
  yield;const p=group(g,65,.4+j*.58,142);yield;p.rotation.y=.09*sin(2.31*j);
  yield;roundBox(p,0,0,0,12.1,.55,8.86,j%2?plaster:0xe7d9bc,.22);
  yield;cube(p,.07,0,-4.412,11.71,.092,.051,0xa5a28d);
  yield;if(j===5){
   yield;cube(p,0,.291,3.04,10,.056,1.14,denim);
   yield;for(let i of [-1,0,1])for(let k=0;k<(i<0?3:6);k++)
    cube(p,3.44*i,.294,k*.86-3.44,2.79,.05,.31,steel);
   yield;cube(p,-3.44,.303,.674,2.86,.054,2.36,blue);
   yield;O(p,-3.63,.316,.74,.83,.05,.84,plaster)
  }
 }
 yield;box(65,1.8,142,12,3.6,9);
 yield;const band=make(live,65,1.91,142,p=>{
  for(let s of [-1,1])cube(p,1.5,0,s*4.63,1.86,3.64,.21,gold);
  cube(p,1.5,1.79,0,1.86,.25,9.32,gold);
  cube(p,1.5,1.943,0,.258,.056,9.12,copper);
 });
 // A folded paper feather tucked into the helmet.
 yield;const hat=make(live,-64,workTop33,236.31,p=>{
  mesh(p,new T.SphereGeometry(3.08,14,5,0,tau,0,pi/2),red,0,.47,0).scale.z=1.16;
  const rim=tireRing(p,0,.47,0,2.82,.361,white);
  rim.rotation.x=pi/2;rim.scale.y=1.17;
  for(let s of [-1,1]){
   O(p,s*1.21,3.196,.09,.34,.21,1.29,dark);
   O(p,s*2.276,2.173,-1.03,.38,.57,.97,brick)
  }
  roundBox(p,.06,.37,-3.26,4.04,.31,1.83,dark,.12);
  const crest=group(p,0,1.88,-3.14);
  crest.rotation.x=.456;
  faceDisk(crest,0,0,0,.891,.201,white,20);
  faceDisk(crest,0,0,-.113,.72,.082,green,20);
  for(let s of [-1,1])cube(crest,s*.202,.04,-.166,.172,.71,.065,white).rotation.z=-s*.79;
  cube(crest,0,-.23,-.166,.564,.19,.065,white)
 });
 yield;const feather=make(live,-64,bench33(20.44),234.7,p=>{
  for(let s of [-1,1])for(let i=0;i<6;i++)
   cube(p,s*.51,.031+i*.018,i*.53-1.63,1.11,.092,.66,i%2?gold:light).rotation.y=-s*.52;
  cube(p,0,.18,-.65,.18,.1,5.71,white)
 });
 // Little tow truck. Four wheels, sprung cab, roof beacon and an open J hook.
 yield;const truck=group(live,-53,.21,147);
 yield;shade(-53,.19,147,6.66,7.71,.53);
 yield;const cab=make(truck,0,0,0,p=>{
  roundBox(p,0,.83,0,3.44,.74,4.7,copper,.31);
  roundBox(p,0,1.17,-1.47,3.1,.66,1.39,gold,.25);
  roundBox(p,0,1.78,-.48,2.92,1.51,1.81,copper,.38);
  roundBox(p,0,1.99,-.52,3.061,1.06,1.89,0x244665,.26);
  roundBox(p,0,2.54,-.48,3.21,.31,2,white,.14);
  cube(p,0,.82,-2.37,3.26,.32,.36,chrome);
  line(p,[-.47,.88,-2.61],[0,.735,-2.64],.054,dark);
  line(p,[.47,.88,-2.61],[0,.735,-2.64],.054,dark);
  for(let s of [-1,1]){
   faceDisk(p,s*1.18,1.19,-2.18,.33,.25,denim);
   faceDisk(p,s*1.18,1.19,-2.33,.241,.1,light);
   cube(p,s*1.47,1.95,-1.16,.137,1,.14,copper);
   cube(p,s*1.47,1.95,.07,.137,1,.14,copper);
   cube(p,s*1.61,1.33,1.31,.237,.38,1.76,white)
  }
  line(p,[0,1,1],[0,2.75,2.83],.188,denim);
  line(p,[0,2.73,2.82],[0,1.79,2.82],.035,tire);
  faceDisk(p,0,2.69,2.84,.26,.21,gold);
  mesh(p,new T.TorusGeometry(.19,.066,5,11,0,pi*1.62),gold,.18,1.69,2.85).rotation.z=.93;
  cyl(p,0,2.76,-.4,.42,.238,tire,11)
 });
 yield;const eyes=make(cab,0,2.017,-1.47,p=>{
  for(let s of [-1,1])O(p,s*.53,0,0,.143,.29,.091,ice)
 });
 yield;const lamp=O(cab,0,2.91,-.39,.33,.403,.33,signal);
 yield;make(truck,0,0,0,p=>{
  for(let s of [-1,1])for(let z of [-1.34,1.46]){
   const ax=(x,r,h,c)=>cyl(p,s*x,.6,z,r,h,c,13).rotation.z=pi/2;
   ax(1.53,.634,.51,tire);ax(1.84,.434,.17,plaster);ax(1.96,.277,.18,red)
  }
 });
 yield;const fly=group(live,12,1.5,153);
 yield;const flyBody=make(fly,0,0,0,p=>{
  O(p,0,0,0,.66,.64,.58,gold);
  O(p,0,-.05,-.401,.595,.486,.272,dark);
  O(p,0,-.12,.626,.451,.417,.5,denim);
  for(let s of [-1,1]){
   O(p,.213*s,0,-.684,.075,.142,.042,ice);
   line(p,[s*.21,.42,-.022],[s*.45,.93,.01],.042,denim);
   O(p,.45*s,.93,.01,.114,.13,.114,signal);
   O(p,s*.197,-.534,.159,.169,.09,.189,steel);
   tireRing(p,s*.148,.672,.66,.153,.057,gold,9)
  }
  line(p,[0,.279,.64],[0,.637,.64],.042,copper)
 });
 yield;const tail=O(flyBody,0,-.126,1.02,.352,.374,.469,light);
 yield;const wings=[-1,1].map(s=>{
  let a=group(fly,s*.19,.13,.53);
  O(a,s*.585,0,0,.696,.092,.36,0x72daef);return a
 });
 // The clues are independent. A player may find the paper or Flick before Patch.
 yield;const lit=()=>stats.lamp25on17||done('story');
 yield;const on=()=>done('story')||has16('flick17');
 yield;const patchSpot=action(-53,1.2,147,'Talk to Patch',()=>{
   if(has16('compass17'))return fixNorth17();
   if(done('story'))return talk16('Patch',done('secret')?'Flick says she’s brave enough to explore now. One porch at a time.':'Flick saw a gold spark fall through Elsie’s workbench. I tried to look under that red helmet, but my wheels don’t do heights.',{face:'truck'});
   if(has16('flick17'))return talk16('Patch','You found my little sister! See the wings beside my wheels? I saved her a parking spot.',{
    face:'truck',action:'Set Flick down',item:'flick17',go:()=>{
     take16('flick17');win('story');sfx('chirp:whistle');
     talk16('Flick','I made my very own light on the way back! Look, Patch. You can close your eyes now. I’ll take the night shift.',{face:'fly'})
    }
   });
   stats.askedPatch17=1;
   talk16('Patch',lit()?'She always hid in the same place. Look under the front porch, between the two posts closest to the garage.':has16('elastic17')?'Elsie used that kind of rubber band to drive her bike lamp. Stretch it between the little wheels beside the pedals.':'Flick’s light went out. She vanished under the porch. Could you get Elsie’s bike lamp working? My sister always follows it home.',{face:'truck'})
 },4.94);
 yield;const paperSpot=action(65,1.05,137.7,'Check the papers',()=>{
   talk16('The Finch Gazette','A wide rubber band holds the morning papers together. Same flecks of yellow on the belt by the bike pedals.',{
    face:'note',item:'elastic17',action:'Slip it off',go:()=>{give16('elastic17');sfx('button');spark(paperSpot.p,12,gold,3.1)}
   })
 },5.85);
 yield;const bikeSpot=action(-57,1.34,177.2,'Inspect the bicycle',()=>{
   if(lit()){
    sfx('chirp:whistle');flashAt=time;wave(bikeSpot.p,0xffbe36,5);return
   }
   stats.belt25seen17=1;
   if(has16('elastic17'))return talk16('Bike dynamo','The band just reaches both wheels. One good push on the pedal should light the way.',{
    face:'gear',item:'elastic17',action:'Fit it and pedal',go:()=>{
     take16('elastic17');stats.lamp25on17=1;flashAt=time;sfx('pad');spark(bikeSpot.p,26,gold,4);
     yaw=-1.978;pitch=.091;lookTime=3.1;
     toast('A little glimmer','Something blinked under the porch.',4,3.96);save()
    }
   });
   talk16('Bike dynamo','The yellow belt fell apart. The only elastic this wide comes wrapped around the morning paper. Did anyone bring it in?',{face:'gear'})
 },5.15);
 yield;const flySpot=action(12,1.15,152,'Look under the porch',()=>{
   stats.foundFly17=1;
   if(!lit())return talk16('Flick','I can hear my brother calling me. Everything is so dark. I wish Elsie would turn on her bicycle light again.',{face:'fly'});
   talk16('Flick','You fixed it! I can see the chalk wings. My brother draws them beside his truck so I always know where to land. Can I come with you?',{
    face:'fly',action:'Offer a shoulder',item:'flick17',go:()=>{give16('flick17');sfx('star');spark(flySpot.p,19,gold,3)}
   })
 },5.17);
 yield;const hatSpot=action(-64,bench33(21.22),233.17,'Lift the helmet',()=>{
  if(done('secret'))return talk16('Elsie’s logbook','“No batteries. No motor. But when June’s bird passed over the bike, I heard a voice under the helmet ask for a night-light.”',{face:'feather'});
  talk16('The night rider','A folded feather, still warm. Between the creases, Elsie drew the tiny spark that flew from June’s letter into Flick’s tail.',{
    face:'feather',action:'Trace the spark',go:()=>{win('secret');wave(hatSpot.p,0xffbd32,7)}
  })
 },5.4);
 yield;lot.hint=()=>{
  if(done('story'))return done('secret')?['The night shift','Patch and Flick are keeping watch by the driveway.',-53,147]:['The night rider','Something glints under a red helmet on Elsie’s bench. Try the stacked tires.',-64,233];
  if(has16('flick17'))return ['Chalk wings','Bring Flick home to the orange tow truck on the driveway.',-53,147];
  if(lit())return ['A light for Flick','Check the gap under the front porch, where the bicycle beam lands.',12,152];
  if(has16('elastic17'))return ['Pedal power','Fit the band to the two wheels by Elsie’s bicycle pedals.',-57,177];
  if(stats.belt25seen17)return ['A paper round','The broken belt is elastic. Check the papers by the porch steps.',65,137];
  if(stats.askedPatch17||stats.foundFly17)return ['A lamp in the dark','The old green bicycle in the garage still has its headlamp.',-57,177];
  return ['A light for Flick','A little orange tow truck at the garage is calling for someone.',-53,147]
 };
 yield;let flashAt=-100;
 yield;tick((dt,t,x,y,z)=>{
  const carrying=has16('flick17'),powered=lit(),rescued=done('story');
  if(!live.visible)return;
  paperSpot.range=powered||has16('elastic17')?0:5.85;band.visible=!!paperSpot.range;
  flySpot.name=powered?'Talk to Flick':'Look under the porch';flySpot.range=on()?0:5.17;
  patchSpot.name=carrying?'Bring Flick home':'Talk to Patch';
  bikeSpot.name=powered?'Spin the pedals':has16('elastic17')?'Fix the dynamo':'Inspect the bicycle';
  hatSpot.name=done('secret')?'Read Elsie’s log':'Lift the helmet';
  const close=abs(x+35)<159&&z>41;
  belt.visible=beam.visible=!!powered;dust.visible=beam.visible&&close;
  if(powered&&close){
   const q=t-flashAt,v=dt*(q<4?10-q*2:.85);
   for(let wheel of parts)wheel.rotation.z-=v;
   pedal.rotation.z-=v*.51;coneMat.opacity=(night?.213:.138)+max(0,1-q)*.23;
   dust.children.forEach((a,i)=>{
    let u=(t*.41+i*.144)%1;a.position.copy(source).lerp(target,u);a.position.y+=sin(i+t*3)*.74
   })
  }
  const found=done('secret');
  hat.position.x=mix(hat.position.x,found?-70.31:-64,min(dt*5.4,1));
  hat.rotation.z=mix(hat.rotation.z,found?.18:0,min(dt*5.4,1));
  feather.position.y=bench33(found?21.57+.22*sin(t*3.2):20.44);
  feather.rotation.x=found?.84:0;
  feather.rotation.y=found?t:0;
  if(!close&&!carrying)return;
  const near=hypot(x+53,z-147)<16;
  let a=near?clamp(atan2(-x-53,147-z),-1,1):sin(t*.73)*.2;
  truck.rotation.y+=delta(a-truck.rotation.y)*min(1,dt*5);
  eyes.scale.y=sin(t*2.72)>.997?.12:1;
  lamp.scale.y=.29+.066*sin(9*t);
  cab.position.y=.061+.045*sin(t*5);cab.rotation.z=.021*sin(t*3);
  if(rescued){
    fly.position.set(-47+.83*cos(t*1.96),1.72+sin(t*2.5)*.376,147+.82*sin(t*1.96));
    fly.rotation.y=.66*sin(t*1.6)
  }else if(carrying){
    const f=playerAngle;
    fly.position.set(x+cos(f)*1.44,y+2.42+.22*sin(t*4),z+sin(f)*1.44);
    fly.rotation.y=pi-f
  }else{
    fly.position.set(12,1.31+.241*sin(t*2.5),powered?149.61:153);
    fly.rotation.y=clamp(atan2(12-x,fly.position.z-z),-1.32,1.32)
  }
  wings[0].rotation.z=-.4+sin(t*32)*.33;wings[1].rotation.z=-wings[0].rotation.z;
  flyBody.rotation.z=.14*sin(t*4);
  tail.visible=!!(rescued||powered&&sin(t*6)>-.64)
 });
}

// 29 Finch Lane. Pearl winds herself with the sound of raindrops.
items16({
 acornPearl17:['Acorn cup','A hollow cap worn smooth by the rain. Look for a drip at the copper downpipe.','leaf'],
 dewPearl17:['One perfect drop','A bright little bead of rain in an acorn cap. A silvery bud is waiting for it.','leaf'],
 pinPearl17:['Feather pin','A tiny gold pin, caught in the moonflower. It looks just like the missing piece of Pearl’s music box.','feather']
});
function* glass17(lot){
 yield;const {g,live,box,shade,action,tick,done,win}=lot;
 yield;const pink=0xeb8765,cream=0xffe4b6,vanilla=0xfff3d8,green=0x317867,mint=0x80d5a3,sage=0x63a947,deep=0x174954,inkG=0x243142,
   roof=0x963850,brown=0x784339,clay=0xc45f3e,gold=0xf9af3e,sunlit=flat(0xffd778),glow=flat(0x85fff5),ss=[-1,1],rand=seed8(293);
 yield;const sph=new T.SphereGeometry(1,9,6),ico=new T.IcosahedronGeometry(1,0),cells=new Map(),boxes=new T.BoxGeometry();
 yield;const mat=c=>{if(c.isMaterial)return c;if(!cells.has(c))cells.set(c,lam(c));return cells.get(c)};
 function ell(p,x,y,z,a,b,d,c,geo=sph){let o=mesh(p,geo,mat(c),x,y,z);o.scale.set(a,b,d);return o}
 function B(x,y,z,w,h,d,c,solid=false){if(solid)box(x,y,z,w,h,d);return ell(g,x,y,z,w,h,d,c,boxes)}
 function rod(p,x,y,z,u,v,w,r,c,n=6){
  let d=V(u-x,v-y,w-z),o=cyl(p,(x+u)/2,(y+v)/2,(z+w)/2,r,d.length(),mat(c),n);
  o.quaternion.setFromUnitVectors(up,d.normalize());return o
 }
 function made(p,x,y,z){let m=batch(p);m.position.set(x,y,z);live.add(m);return m}
 yield;const leafGeo=(()=>{
  let geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute([0,0,0,-1,.14,.46,0,.32,.51,1,.14,.46,0,-.075,1],3));
  geo.setIndex([0,1,2,0,2,3,1,4,2,3,2,4,0,2,1,0,3,2,1,2,4,3,4,2]);
  geo=geo.toNonIndexed();geo.computeVertexNormals();return geo
 })();
 yield;const smallLeaf=(()=>{
  let geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute([0,0,0,-1,.2,.46,1,.2,.46,0,-.07,1],3));
  geo.setIndex([0,1,2,1,3,2,0,2,1,1,2,3]);
  geo=geo.toNonIndexed();geo.computeVertexNormals();return geo
 })();
 function leaf(p,x,y,z,a,b,w,h,c){
  let m=ell(p,x,y,z,w,h*.85,h,c,h<2.7?smallLeaf:leafGeo);
  m.rotation.set(-b,a,0,'YXZ');return m
 }
 function daisy(x,y,z,c,r=1){
  const q=group(g,x,y,z);q.rotation.set(.56-rand()*1.52,rand()*2.2,0);
  for(let i=0;i<7;i++)leaf(q,0,0,0,i*tau/7,.18,r*.49,r,c);
  ell(q,0,.22*r,0,.44*r,.35*r,.44*r,0xffb82b,ico)
 }
 function pot(x,y,z,r,h,f=0){
  let a=r*1.31;
  cyl(g,x,y+a*.5,z,r,a,clay,11,r*.73);cyl(g,x,y+a-.32,z,r*1.07,.69,0xf9985a,11);
  cyl(g,x,y+a+.08,z,r*.92,.15,0x613336,11);
  if(f)cyl(g,x,y+a*.68,z,r*.926,.26,cream,11);
  box(x,y+a*.5,z,r*1.55,a+.14,r*1.55);shade(x,y,z,4*r,3*r);
  const l=h-a;
  rod(g,x,y+a,z,x,y+h,z,.13,green);
  for(let i=0;i<12;i++)leaf(g,x,y+a+l*.068*i,z,i*2.398+x,.13+rand()*.74,1.21*r*(1-i*.047),r*(1.85+rand())*(1-i*.04),[sage,green,0x9ecf50,0x339974][i%4]);
  if(f)for(let i=0;i<5;i++)daisy(x+cos(i*4)*r*.63,y+h-i*.76,z+sin(i*4)*r*.63,f,r*.44)
 }
 // Peach plaster with limestone courses, sea-glass shutters and a copper gutter.
 yield;B(-44,23.5,210,144,47,78,pink,true);
 for(let x of [-80,-8])panel25(g,7,x,26.35,170.89,72,39.21,0,0xff9475);
 yield;B(-44,3,170.6,144.5,6,1.3,0xb75749,true);
 yield;for(let j=0;j<23;j++)B(-113+j*6.29,3,169.95,5.96,5.5,.45,j%2?0xc56954:0xd8775c);
 yield;B(-44,6.6,170.1,144.7,1.2,2.43,cream,true);
 yield;for(let x of [-114.6,26.6])for(let j=0;j<9;j++)B(x,9.44+j*4.39,170.4,j%2?4:6,4.12,2.44,cream);
 yield;B(-44,46.9,209.6,150,2.6,84,cream,true);
 yield;B(-44,48.5,209.6,151,1.67,84.7,brown,true);
 yield;for(let s of ss){
  yield;let slab=panel25(g,5,-44,61.6,209+s*21.7,151,2.47,50.74,roof);
  yield;slab.rotation.x=s*.527;
  yield;for(let j=0;j<11;j++){
   yield;let z=2+j*4.06,y=74.3-z*.582;
   yield;B(-44,y+.92,209+s*z,151.5,.81,1.56,j%2?0xba4849:0xc8534b).rotation.x=s*.527;
   yield;box(-44,(y+46)*.5,209+s*z,151,y-46+1.34,4.08)
  }
  yield;for(let x of [-118.5,30.5])B(x,61.6,209+s*21.7,2.6,3.06,50.9,cream).rotation.x=s*.527;
  yield;const shape=new T.Shape();yield;shape.moveTo(-43,0);yield;shape.lineTo(43,0);yield;shape.lineTo(0,25);yield;shape.closePath();
  yield;let m=mesh(g,new T.ShapeGeometry(shape),cream,-44+s*72.1,48,209);yield;m.rotation.y=s*pi/2
 }
 yield;rod(g,-120,75.6,209,32,75.6,209,1.48,0xde6852,10);
 yield;B(-82,71,201,12,34,11,0xb65049,true);yield;B(-82,88,201,14,2.2,13,cream,true);
 yield;for(let y=73;y<87;y+=3)B(-82,y,201,12.22,.39,11.26,0xf48f6a);
 yield;const pane=flat(0xffd080);
 yield;for(let x of [-88,0]){
  yield;B(x,23,170.22,27,25,1.63,cream);
  yield;B(x,23,169.26,24.59,22.88,.44,deep);
  yield;for(let k of [-1,0,1])for(let j of ss)panel25(g,j===1?13:8,x+k*7.73,23+j*5.21,168.94,6.92,9.4,.37);
  yield;for(let s of ss){
   yield;B(x+s*16.92,23,169.72,6.33,24.1,1.44,green,true);
   yield;for(let j=0;j<11;j++)B(x+s*16.92,12.9+j*1.99,168.71,5.26,1.05,.65,mint).rotation.x=-.29;
  }
  yield;B(x,10.41,168.84,29,1.16,4.63,cream,true);
  yield;B(x,11.7,166.9,24,3.32,4.72,0x3e8290,true);
  yield;for(let i=0;i<16;i++){
   yield;let a=x-11+i*1.42,b=13.1+2.1*rand();
   yield;ell(g,a,b,166.5,1.85,1.81,2.17,i%2?sage:green,ico);yield;daisy(a,b+1.49,165.9,i%2?cream:0xff6598,1.2)
  }
 }
 // Side windows look onto the beds and the potting bench.
 yield;for(let side of ss){
  yield;let x=side>0?28:-116;
  yield;B(x+side*.22,3,210,.72,6.06,78,0xb75749);
  yield;B(x+side*.58,6.6,210,1.27,1.25,78.1,cream);
  yield;for(let z of [190,227]){
   yield;B(x+side*.28,24,z,.89,23,22,vanilla);
   yield;B(x+side*.81,24,z,.34,20.8,20,green);
   yield;for(let u of ss)for(let v of ss)B(x+side*1.01,24+u*5.02,z+v*4.78,.31,9.22,8.91,u>0?pane:0x58999d);
   yield;B(x+side*.86,12.72,z,2.14,1.12,24,cream,true)
  }
 }
 yield;B(-44,3,249.22,144.4,6.03,.79,0xb75749);
 yield;for(let x of [-93,-48,-2]){
  yield;B(x,25,249.31,26,22,1.14,vanilla);
  yield;for(let k of ss)B(x+k*5.88,25,249.92,10.52,19.66,.32,0x62a692);
  yield;B(x,25,250.11,25,1.08,.33,cream)
 }
 // No. 29. The garden climbs 16.7 cm from the garden walk to the porch.
 // Its entire width follows the stonework, even when approaching from the lawn.
 const walkY35=.095,porchZ35=154.825,run35=porchZ35-114,rise35=2.98-walkY35;
 const pitch35=-atan2(rise35,run35),span35=hypot(run35,rise35);
 const grade35=flight10(lot.world(-44,walkY35,114),0,lot.s,22,run35,rise35,1,23,0);
 const paving35=(x,z,w,d,tint,i=0)=>panel25(g,i,x,walkY35-.21,z,w,.42,d,tint);
 // The buried footings keep the edges grounded. Capped sides meet the porch fascia.
 function incline35(x,y,z,w,h,d,c,i=-1){
   const cy=y-.5*h*cos(pitch35),cz=z+.5*h*sin(-pitch35);
   const slab=i<0?B(x,cy,cz,w,h,d,c):panel25(g,i,x,cy,cz,w,h,d,c);
   slab.rotation.x=pitch35;return slab
 }
 for(let j=0;j<5;j++){
   const t=(j+.5)/5,z=114+t*run35,y=walkY35+t*rise35;
   for(let k of ss){
     incline35(-44+k*5.12,y,z,10.24,3.28,span35/5,j%2?0xffedcf:0xffe6be,0);
     incline35(-44+k*10.62,y+.015,z,.76,3.32,span35/5-.045,j%2?0xc77854:0xdc905d)
   }
 }
 for(let j=0;j<15;j++){
   const y=walkY35+rise35*(j+.5)/15;
   box(-44,y*.5,114+run35*(j+.5)/15,21.96,y,run35/15).flight10=grade35
 }
 yield;B(-44,1.49,162.4,48,2.98,15.15,0xb67951,true);
 yield;for(let x of [-64,-24]){
  yield;B(x,20.5,157,2.42,35,2.42,cream,true);
  yield;B(x,5.32,157,4.1,4.6,4.1,deep,true);
  B(x,7.76,157,4.3,.56,4.3,cream);
  B(x,36.67,157,2.73,.52,2.73,green);
  B(x,38.04,157,3.49,2.08,3.49,cream);B(x,39.08,157,4.48,.32,4.48,green)

 }
 yield;B(-44,40.2,162,52,1.94,21,deep,true);yield;B(-44,41.46,162,53,.88,21.7,0x44a79d,true);
 // Copper drip mould, star-cut porch mat, stone threshold.
 B(-44,39.72,151.46,52.88,.36,.51,0xe89452);
 B(-44,3.025,160,15.35,.091,7.68,deep);
 for(let k of ss){
  B(-44+k*6.77,3.086,160,.22,.042,6.04,cream);
  B(-44,3.086,160+k*3.12,13.8,.042,.21,cream);
  for(let j of ss)B(-44+2.97*k,3.098,160+.61*j,1.54,.048,.53,mint).rotation.y=-j*k*.57
 }
 B(-44,3.108,160,2.5,.046,2.5,gold).rotation.y=pi*.25;
 B(-44,3.146,160,1.51,.04,1.51,cream).rotation.y=pi*.25;
 B(-44,3.038,165.28,19.54,.117,2.34,cream,true);
 yield;B(-44,20.6,169,21.5,36,3.99,vanilla,true);yield;B(-44,19.92,166.84,18.5,33.82,.73,deep);
 yield;for(let s of ss){
  yield;B(-44+4.18*s,12.6,166.41,7.03,15,.22,green);
  yield;B(-44+4.18*s,28.59,166.4,7.03,12.8,.19,pane);
  yield;for(let k=0;k<2;k++)B(-44+4.18*s,26.33+k*4.5,166.19,7.12,.62,.45,deep)
 }
 yield;ell(g,-37,16,165.53,1.03,1.1,1.46,gold);
 yield;B(-44,20,166.26,8.03,1.63,.48,gold);yield;B(-44,20,165.99,6.78,.77,.16,inkG);
 yield;let sign=tex(128,92,c=>{c.fillStyle='#245160';c.fillRect(0,0,128,92);c.fillStyle='#fff2cf';c.textAlign='center';c.font='72px Lilita';c.fillText('29',64,72)});
 // Set the number on the outer face of the post, clear of plaster and shutters.
 B(-64,22.5,155.65,5,3.81,.42,gold);
 yield;mesh(g,new T.PlaneGeometry(4.65,3.43),new T.MeshBasicMaterial({map:sign}),-64,22.5,155.405).rotation.y=pi;
 // Downpipe draining over a little hollow stone.
 yield;rod(g,-118,46,165,29,46,165,.98,0xbd6d32,9);
 yield;rod(g,23,5,165,23,46,165,1.06,0x925043,10);yield;box(23,25,165,2.1,42,2.1);
 yield;for(let j=0;j<5;j++)cyl(g,23,7+j*9,165,1.24,.52,gold,10);
 yield;rod(g,23,5,165,23,4.56,161,1.06,0xb26a40,10);
 yield;ell(g,23,.14,161,4,.28,3,0x689baf);yield;ell(g,23,.38,161,2.72,.071,2.11,0x84eeed);
 yield;shade(23,0,161,12,10);
 // Faceted greenhouse. Frosted panes, sliding open front, cut-glass fanlight.
 yield;const glass=new T.MeshBasicMaterial({color:0x82f8f0,transparent:true,opacity:.19,side:T.DoubleSide,depthWrite:false});
 yield;const glint=new T.MeshBasicMaterial({color:0xfffcec,transparent:true,opacity:.31,depthWrite:false});
 yield;const paneG=new T.PlaneGeometry(1,1);
 function paneAt(x,y,z,w,h,a,b=0){let m=ell(g,x,y,z,w,h,1,glass,paneG);m.rotation.set(b,a,0,'YXZ')}
 yield;B(76,.1,198,88,.23,100,0xd4b490,true);
 yield;for(let i=0;i<9;i++)for(let j=0;j<10;j++){
  yield;const x=37.1+i*9.73,z=153.1+j*9.98;
  yield;B(x,.228,z,9.47,.087,9.74,j%2===i%2?0xf4d6a3:0xe9c291);
  yield;if(!(i%2||j%2))B(x,.281,z,1.42,.04,1.42,0x986d4f).rotation.y=pi/4
 }
 yield;for(let s of ss){
  yield;let x=76+43*s,z=198+49*s;
  yield;B(x,2.45,198,1.32,4.9,98,deep);yield;box(x,21,198,1.5,42,98);
  yield;paneAt(x,23.41,198,98,37,s*pi/2);
  yield;for(let y of [5,28,40.7])B(x,y,198,1.8,1,99,green);
  yield;for(let j=0;j<=8;j++)B(x,20.4,149+j*12.25,1.32,40.8,1.35,green);
  yield;for(let k of ss){
   yield;let w=s<0?32:43;
   yield;let cx=76+k*(43-w*.5);
   yield;B(cx,2.52,z,w,5,1.3,deep);yield;box(cx,21,z,w,42,1.46);
   yield;paneAt(cx,23,z,w,36,s<0?pi:0);
   yield;for(let y of [5,28])B(cx,y,z,w,1.04,1.73,green);
   yield;for(let j=0;j<4;j++){
    yield;let a=76+k*(43-w*j/3);
    yield;if(j&&j<3||s===1&&j===3&&k===1)B(a,20.4,z,1.12,40.79,1.48,green);
    yield;if(s===-1&&j===3)B(a,38.62,z,1.29,4.92,1.49,green);
    yield;if(s<0&&j<3)B(a-k*5.28,17.4,z-.151,.68,11,.06,glint).rotation.z=-.31;
   }
   yield;const glassPeak=new T.Shape();
   yield;glassPeak.moveTo(0,0);yield;glassPeak.lineTo(k*43,0);yield;glassPeak.lineTo(0,20);yield;glassPeak.closePath();
   yield;mesh(g,new T.ShapeGeometry(glassPeak),glass,76,41,z);
   yield;for(let j=1;j<=4;j++)B(76+j*8*k,51-j*1.88,z,.65,19.66-j*3.77,1,green)
  }
  yield;B(76,40.81,z,88,1.4,2.07,green);

  const spring33=s<0?36.28:30,rise33=s<0?4.06:10;
  if(s<0)box(76,(41.51+spring33-.575)*.5,z,22,41.51-spring33+.575,1.52);
  yield;let arch=mesh(g,new T.TorusGeometry(10.91,.58,6,25,pi),gold,76,spring33,z+s*.26);
  yield;arch.scale.y=rise33/10.91;
  yield;for(let j=1;j<8;j++)rod(g,76,spring33,z,76+10.7*cos(j*pi/8),spring33+rise33*sin(j*pi/8),z,.21,gold);
  yield;B(76,spring33,z,22,1.15,1.44,green);
  yield;for(let j=0;j<9;j++){
   yield;let p=149+j*12.25;
   yield;rod(g,76,61,p,x,41,p,.64,green);
   yield;if(j%2===1)rod(g,x,33,p,x-15*s,47,p,.48,green)
  }
  yield;for(let j=0;j<5;j++){
   yield;let a=j*8.6;
   yield;if(j||s===1)B(76+s*a,61-a*.465,198,1.21,1.33,99,green);
   yield;box(76+s*(a+4.3),59-a*.465,198,8.68,2.1,99)
  }
  yield;paneAt(76+21.5*s,51,198,98,47.5,-s*pi/2,1.137);
  yield;if(s<0)for(let k of ss)B(76+k*10.8,spring33/2,z,1.41,spring33,1.5,deep,true)
 }
 yield;for(let i=0;i<9;i++)ell(g,76,61.95,149+12.25*i,1.13,1.73,1.13,gold,ico);
 // Bench with its own little furnished room tucked down underneath.
 yield;B(45,14.2,214,16,1.19,56,0xa86238,true);
 yield;for(let x of [39,51])for(let z of [188,240])B(x,7,z,1.42,14,1.42,brown,true);
 yield;for(let k of ss){
  yield;for(let j=0;j<6;j++){
   yield;const x=k<0?45:109,z=161+14.53*j;
   yield;pot(x,k<0&&j>=2?14.86:.29,z,3.36+rand()*1.62,12+rand()*10,j%3===0?0:choosePetals(j))
  }
 }
 function choosePetals(i){return [0xff6279,cream,0x9a85ff,0xffb631][i%4]}
 yield;for(let x of [57,72,88])pot(x,.27,237,4.84,14+rand()*10,0xf9637a);
 yield;for(let x of [45,57,95,107]){
  yield;rod(g,x,26,172,x,44,172,.113,deep);yield;pot(x,20,172,3.18,10.32,0xff7a64);
  yield;for(let j of ss)rod(g,x,29,172,x+j*3,23,172,.115,cream)
 }
 // Two continuous routes, tied together by a level garden walk.
 for(let x of [-44,76]){
  for(let j=0;j<2;j++)for(let k of ss){
    paving35(x+5.12*k,98.25+10.5*j,10.24,10.5,0xffebc6);
    paving35(x+10.62*k,98.25+10.5*j,.76,10.5,0xdb9366)
  }
  box(x,.002,103.5,22,.186,21)
 }
 for(let j=0;j<10;j++)for(let k=0;k<2;k++){
   const x=-28.1+j*9.8;
   paving35(x,100.5+9*k,9.8,9,[0xffe9c6,0xf7e4c4,0xfff0d6][(k+j)%3],k===1&&j===4?2:0)
 }
 box(16,.002,105,98,.186,18);
 for(let j=0;j<4;j++)for(let k of ss){
   const z=118.25+j*8.5;
   paving35(76+k*5.12,z,10.24,8.5,j%2?0xffedcf:0xffe6be);
   paving35(76+k*10.62,z,.76,8.5,j%2?0xc77854:0xdc905d)
 }
 box(76,.002,131,22,.186,34);
 // Repeat the diamond from the welcome mat at each fork. Clumps of
 // clover soften the narrow patch of grass just inside the pavement.
 for(let x of [-44,76]){
   B(x,.117,103.5,3.67,.034,3.67,green).rotation.y=pi/4;
   B(x,.151,103.5,2.8,.036,2.8,cream).rotation.y=pi/4;
   B(x,.182,103.5,1.38,.029,1.38,clay).rotation.y=pi/4
 }
 for(let j=0;j<24;j++){
   const x=-31+4*j;
   forest25.add(0,j%4===0?'daisy':'sorrel',lot.world(x,0,94.48),1.08,.99,1.08)
 }
 // A narrow recess for Pearl, well clear of the path. Her porcelain saucer
 // sits amongst fallen petals at the edge of a sheltered paving stone.
 panel25(g,0,8,-.106,120,12,.343,12,0xffe2bb);
 box(8,-.106,120,12,.343,12);
 for(let j of ss){
   const x=8+j*8.6;
   forest25.add(0,'bush',lot.world(x,0,122),3.21,3.7,3.57,false);
   box(x,1.35,122,4.21,2.7,4.37);
   for(let k of ss)forest25.add(0,'buttercup',lot.world(x+k,0,117.4),1.27,2.18,1.4)
 }
 for(let k=0;k<6;k++){
   const x=-57.88-5.51*k,z=123+1.44*sin(k*.88);
   const m=cyl(g,x,.048,z,2.56+rand()*.15,.124,0xd6af80,16);
   m.scale.z*=1.29;m.rotation.y=.21*rand()
 }
 // The oak matches the avenue. Keep the acorns where Pearl remembers them.
 yield;elm17(g,-103,134,.88,0,true,box);
 for(let j=0;j<40;j++)rand()
 // A pair of slatted garden chairs in the shade.
 yield;for(let j=0;j<2;j++){
  const x=-90+17*j;
  yield;for(let k=0;k<6;k++){
   B(x,7.73,146+k*2.09,13.16,1,1.88,j?0x39746a:0xb5474b);
   B(x,10.22+2.14*k,156.3+.42*k,13.23,1.95,.97,green).rotation.x=.2
  }
  box(x,7.73,151.2,13.16,1.01,12.53);box(x,14.89,157.3,13.22,12.3,2.6);
  shade(x,.017,151,22,21,.61);
  yield;for(let s of ss){
   for(let k of ss)B(x+s*5.37,3.89,151.25+4.6*k,1.24,7.74,1.24,0xa86835,true);
   B(x+s*5.37,6.91,151.25,1.15,.96,11.48,brown);
   B(x+s*5.9,9.47,146.8,1.06,2.74,1.07,green,true);
   B(x+s*5.81,14.27,157.98,1.21,13.37,1.01,brown).rotation.x=.2;
   B(x+s*6.39,11.2,151.7,1.5,.94,11.13,cream,true)
  }
 }
 yield;glassGate51(lot);
 // Arching hedge enclaves. Cluster the flower heads so they read from the kerb.
 yield;for(let [x,z] of [[-152,181],[-116,111],[-80,106],[-15,142],[6,138],[48,140],[106,119],[134,154],[136,209]]){
   yield;shade(x,0,z,42,23,.45);yield;box(x,2.34,z,15.1,4.69,8);
   yield;for(let j=0;j<7;j++){
    yield;let a=x+(j-3)*2.4,b=z+sin(j)*1.72,u=2.48+rand()*1.41;
    if(j===0)forest25.add(0,'bush',lot.world(x,0,z),12,6.48,5.4);
    yield;for(let n=0;n<3;n++){
      yield;let p=a+rand()*3-1.5,q=b-2-rand()*2.76,h=3.5+rand()*4.4;
      yield;B(p,h*.5,q,.092,h,.092,green);
      yield;daisy(p,h,q,[cream,0xff879e,0xff6a4f][n],.74+rand()*.68)
    }
   }
 }
 yield;for(let j=0;j<133;j++){
   yield;let x=rand()*277-139,z=99+66*rand();
   yield;if(x< -124||abs(x-23)<6&&z>149||z>144&&x>29&&x<122||x<89&&x>-57&&z<116||
    abs(x+44)<13||abs(x-76)<13||x< -20&&x> -71&&z>151||
    x>-92&&x< -55&&abs(z-123)<7||abs(x-8)<8&&z<129)continue;
   yield;for(let a=0;a<4;a++)leaf(g,x,.05,z,a*1.61+j,.55+rand()*.7,.17+rand()*.27,.67+rand()*1.07,a%2?0x539337:0xbada42);
   yield;if(j%8===1)daisy(x,1.26,z,0xffecbe,.63)
 }
 yield;for(let i=0;i<7;i++){
  yield;let x=-94.8+15.97*rand(),z=127+9.76*rand();
  yield;let a=group(g,x,.47,z);yield;a.rotation.z=1.21+rand();
  yield;ell(a,0,0,0,.46,.74,.46,0xb3652c);
  yield;cyl(a,0,.37,0,.35,.39,brown,8,.56);yield;rod(a,0,.55,0,.15,.99,0,.081,brown)
 }
 yield;const cap=(()=>{
  const a=new T.Group();
  cyl(a,0,.229,0,.74,.458,0x8d4c27,12,.32);
  cyl(a,0,.47,0,.62,.034,0xffd68b,12);
  ring(a,0,.483,0,.68,.085,gold).rotation.x=pi*.5;
  for(let i=0;i<12;i++)ell(a,.54*sin(i*pi/6),.26,.54*cos(i*pi/6),.107,.18,.1,cream,ico);
  return made(a,-88,.26,121)
 })();
 yield;const drop=ell(live,23,4,161,.225,.475,.225,glow,ico);
 yield;const ripple=ring(live,23,.467,161,1,.039,glow);yield;ripple.rotation.x=-pi/2;
 // The moonflower is a music box built from a small jam jar and a
 // gramophone horn. Its petals unfurl, exposing the trapped golden pin.
 yield;const potX=76,potZ=196,center=group(g,potX,.29,potZ),flower=group(live,potX,6.75,potZ);
 yield;box(76,1.48,196,5.63,2.67,5.63);yield;shade(76,.291,196,17,14,.72);
 yield;cyl(center,0,.31,0,4.35,.61,deep,20,4.02);
 yield;cyl(center,0,1.51,0,3.63,1.84,0x166f81,20,3.23);
 yield;for(let y of [.64,2.11,2.53])cyl(center,0,y,0,y===.64?3.5:3.81,.19,gold,20);
 yield;cyl(center,0,2.45,0,3.42,.19,brown,18);yield;cyl(center,0,4.22,0,.28,3.77,green,9);
 yield;for(let i=0;i<8;i++){
  yield;leaf(center,0,2.57+i*.34,0,2.4*i,.14+i*.056,1.45,5.68-i*.39,i%2?green:sage);
  yield;ell(center,3.43*sin(i*pi/4),1.32,3.43*cos(i*pi/4),.33,.43,.33,sunlit,ico)
 }
 // A funnel at walking height catches the rain.
 yield;rod(center,0,1.6,-2.8,0,.64,-5.1,.29,gold);
 yield;cyl(center,0,.61,-5.1,.93,.74,gold,12,.24);yield;cyl(center,0,.99,-5.1,.76,.044,deep,12);
 yield;const petals=[];
 yield;for(let i=0;i<10;i++){
  yield;const angle=i*pi*.2;
  yield;petals.push(leaf(flower,.33*sin(angle),.025*i,.33*cos(angle),angle,1.23,i%2?1.28:1.78,i%2?3.83:4.42,[0xebe4ff,0xffe9c2,0xd6acfa,0xffe7f7,0xafc6fb][i%5]));
 }
 yield;const heart=ell(flower,0,.16,0,.86,.59,.86,sunlit);
 function feather(p){
  const a=new T.Group();
  rod(a,-.65,-.94,0,.57,.93,0,.061,gold);
  for(let s of ss)for(let j=0;j<6;j++){
   const x=-.39+j*.16,y=-.54+j*.24;
   const o=ell(a,x+.151*s,y+.065,0,.12+(6-j)*.014,.23+(6-j)*.024,.08,s===1?sunlit:gold,ico);
   o.rotation.z=s===1?-1.34:.37
  }
  const m=batch(a);p.add(m);return m
 }
 yield;const pin=feather(flower);
 // Pearl tilts toward visitors. The tiny music key turns independently.
 yield;const pRoot=group(live,8,.33,120),porcelain=0xfff3d7,coral=0xff9180;
 yield;const toy=new T.Group();
 yield;ell(toy,0,.34,0,1.59,.385,1.24,0xd58363);
 yield;ell(toy,0,.53,0,1.54,.431,1.18,porcelain);
 yield;ell(toy,0,1.59,.52,1.26,1.32,.88,0x38b6b3);
 yield;ring(toy,0,1.57,.52,1.241,.086,gold);
 yield;for(let s of ss){
  yield;let spiral=[];
  yield;for(let j=0;j<42;j++){
   yield;let a=j*.273,r=.079+j*.025;
   yield;spiral.push(V(s*(1.32-r*.49),1.59+r*sin(a),.52+.7*r*cos(a)))
  }
  yield;mesh(toy,new T.TubeGeometry(new T.CatmullRomCurve3(spiral),32,.082,5,false),cream);
 }
 yield;ell(toy,0,1.12,-.89,1.07,1.03,.91,porcelain);
 yield;for(let s of ss){
  yield;rod(toy,s*.43,1.71,-.87,s*.73,2.59,-1.03,.1,gold);
  yield;ell(toy,s*.73,2.6,-1.03,.379,.41,.379,porcelain);
  yield;ell(toy,s*.73,2.6,-1.34,.232,.29,.153,inkG);
  yield;ell(toy,s*.73+.075,2.71,-1.45,.066,.087,.06,vanilla);
  yield;ell(toy,s*.57,1.24,-1.65,.18,.084,.074,coral);
  yield;ell(toy,s*.37,.69,-1.82,.345,.18,.19,coral).rotation.z=s*.41;
 }
 yield;ell(toy,0,.69,-1.81,.149,.15,.221,gold);
 yield;mesh(toy,new T.TorusGeometry(.255,.046,5,11,pi),inkG,0,1.33,-1.797).rotation.z=pi;
 yield;const ceramic=batch(toy);yield;pRoot.add(ceramic);
 yield;const wind=feather(pRoot);yield;wind.position.set(0,3.41,.49);
 yield;cyl(g,8,.22,120,3.01,.31,porcelain,23,2.53);yield;ring(g,8,.41,120,2.81,.097,gold).rotation.x=pi/2;
 yield;shade(8,.22,120,7.91,5.22,.58);
 // Hidden beneath the potting bench, a cricket-size music hall.
 yield;const hall=group(g,43,0,226);yield;hall.rotation.y=pi/2;
 yield;cube(hall,0,1.03,0,6.88,1.38,3.97,deep);
 yield;cube(hall,0,1.76,0,7.21,.15,4.31,gold);
 yield;box(43,1.03,226,4.11,1.65,7);
 yield;for(let x of [-3.3,3.3])cube(hall,x,2.91,-1.59,.31,2.42,.32,gold);
 yield;cube(hall,0,4.19,-.84,7.21,.3,2.22,clay);
 yield;for(let j=0;j<9;j++){
  yield;let x=(j-4)*.72;
  yield;cube(hall,x,1.92,.58,.618,.21,2.57,vanilla);
  yield;ell(hall,x,3.73+sin(j)*.29,-1.64,.134,.153,.134,sunlit,ico);
  yield;if(j%3!==1)cube(hall,x+.29,2.1,-.03,.21,.29,1.42,inkG);
 }
 yield;shade(42,.284,226,17,16,.75);
 yield;const lit=Array.from({length:13},(_,i)=>ell(live,0,0,0,.09,.09,.09,i%2?sunlit:glow,ico));
 // A jar of light on top of the miniature piano. Its cap pops off and
 // the six motes dart out in sequence before taking up their own paths.
 yield;const jar=group(g,43,4.32,224),lid=group(live,43,5.78,224);
 yield;cyl(jar,0,.67,0,.61,1.34,glass,9);
 yield;cyl(jar,0,.08,0,.65,.16,0x398f89,10);
 yield;cyl(lid,0,0,0,.61,.25,gold,10);
 yield;let opening=-50,concert=-80,drinking=-8,lastDrop=-1,released=-8;
 yield;const flutter=V();
 yield;const capID='acornPearl17',dewID='dewPearl17',pinID='pinPearl17';
 yield;const awake=()=>!!stats.pearlBloom17,knows=()=>!!stats.metPearl17;
 yield;const nowPlaying=()=>{concert=time;wind.visible=true;sfx('chirp:whistle');spark(lot.world(8,2.33,120),24,0xffdf70,5)};
 yield;lot.hint=()=>{
  if(done('story'))return done('secret')?['Pearl’s duet','Pearl will play her duet again if you ask.',8,120]:['A little night light','The mice have a piano of their own. Listen beneath the potting bench.',47,226];
  if(has16(pinID))return ['The last note','That golden feather looks like a winding key. Show it to Pearl on the saucer.',8,120];
  if(awake())return ['A second voice','Something gleams between the open petals. Listen to the flower.',76,190];
  if(has16(dewID))return ['A thirsty flower','Look for the shut moonflower in the middle of the glasshouse. Its little brass funnel is at your feet.',76,190];
  if(has16(capID))return ['Silver rain','Listen for drops at the copper pipe between the cottage and the glasshouse. Hold the acorn cup under the drip.',23,161];
  if(knows())return ['A cup for a snail','Pearl used to serve tea under the oak. Have a look among the fallen acorns.',-88,121];
  return ['A song for Pearl','A little porcelain musician waits on a saucer among the paving stones.',8,120]
 };
 yield;const pearlSay=(text,extra={})=>talk16('Pearl',text,{face:'snail',...extra});
 yield;const pearl=action(8,1,120,'Talk to Pearl',()=>{
  if(done('story'))return pearlSay('Now the moonflower finishes every song I start. I wonder who’s singing on the next street over.',{action:'Play it again',go:nowPlaying});
  stats.metPearl17=1;
  if(has16(pinID))return pearlSay('A key folded from a paper feather! June made those on her porch. When her window glowed gold that night, my little clockwork heart began to beat.',{item:pinID,action:'Wind her shell',go:()=>{
   take16(pinID);nowPlaying();win('story')
  }});
  if(awake())return pearlSay('I heard a note! Did you listen for what came after? Put your ear to the flower.');
  if(has16(dewID))return pearlSay('Please pour that into the little brass funnel by the moonflower. I miss the way it sang.');
  if(has16(capID))return pearlSay('One drop is enough. Between my cottage and the glasshouse, the copper pipe drips like a clock.');
  pearlSay('I’m a music box. My key snapped, and now the moonflower won’t sing either. We used to play together in the rain.',{
   action:'Can we make rain?',go:()=>pearlSay('Try a drop from the copper downpipe. You’ll need a cup my size. June used to serve me acorn tea under that big oak.')
  })
 },5.2);
 yield;const cup=action(-88,.8,121,'Look at the acorn',()=>talk16('An acorn teacup','A hollow little cup lined with beeswax. Someone painted “Pearl” on the bottom.',{
  face:'leaf',item:capID,action:'Pick up the cup',go:()=>{give16(capID);sfx('star');cap.visible=false;cup.range=0}
 }),4.9);
 yield;const drain=action(23,.97,161,'Inspect the drip',()=>{
  if(has16(capID)){drinking=time;toast('Steady now…','Catch a drop from the copper pipe',2,1.8);return}
  talk16('Copper pipe',awake()?'The tapping of the water keeps time with the moonflower.':has16(dewID)?'One more drop and the little cup would spill.':'One drop at a time. A tiny cup would fit underneath. Acorn shells lie in the grass by the oak.',{face:'leaf'})
 },4.85);
 yield;const sing=action(76,.92,190.94,'Inspect the bud',()=>{
  if(has16(pinID)||done('story')){
   sfx('chirp:whistle');spark(lot.world(76,7.17,196),26,0xb3f7ff,6);
   return talk16('Moonflower',done('story')?'Every time Pearl winds up, a little wave of gold comes from the house next door.':'One of Pearl’s notes is caught in that feather.',{face:'music'})
  }
  if(awake()){
   return talk16('The missing note','A little gold feather flutters free. One side is made of folded paper. The other is brass, cut to fit a music box.',{
    face:'music',item:pinID,action:'Catch the feather',go:()=>{give16(pinID);sfx('star')}
   })
  }
  if(!has16(dewID))return talk16('The silent bud','A dry trail of water spots runs from the little brass funnel toward the copper downpipe outside. A tiny white shell is painted on the jar.',{face:'leaf'});
  talk16('Moonflower','The bud leans toward the water. A tiny glass bell rattles inside.',{
   face:'leaf',item:dewID,action:'Pour the rain',go:()=>{
    take16(dewID);stats.pearlBloom17=1;opening=time;
    sfx('drip8');pitch=.42;lookTime=2.32;
    yaw=atan2(sing.p.x-player.x,player.z-lot.world(76,0,196).z);spark(lot.world(76,6.72,196),22,0xffe395,4)
   }
  })
 },5.26);
 yield;const hidden=action(46.54,1,226,'Touch a tiny key',()=>{
  if(done('secret')){sfx('squeak9');spark(player,16,0xffeb88,4);return}
  talk16('The mouse piano','A music hall beneath the bench! A jar of fireflies glows inside the piano. “For the walk home,” reads the lid.',{
   face:'lamp',action:'Open the jar',go:()=>{released=time;win('secret')}
  })
 },3.41);
 yield;tick((dt,t,x,y,z)=>{
  if(!live.visible)return;
  const finished=done('story'),hasCup=has16(capID),water=has16(dewID),bloom=awake(),pinGone=has16(pinID)||finished;
  const near=hypot(8-x,120-z)<19;
  cup.range=(cap.visible=!bloom&&!water&&!hasCup)?4.94:0;
  hidden.name=done('secret')?'Play the tiny piano':'Touch a tiny key';
  drain.name=hasCup?'Catch a drop':'Inspect the drip';
  sing.name=!bloom?(water?'Water the bud':'Inspect the bud'):pinGone?'Listen closely':'Listen to the bloom';
  pearl.name=finished?'Pearl’s duet':has16(pinID)?'Show Pearl':'Talk to Pearl';
  sing.range=t-opening<1.49?0:5.26;
  wind.visible=finished;
  pRoot.visible=abs(8-x)<145&&abs(120-z)<154;
  drop.visible=ripple.visible=abs(23-x)<73&&abs(161-z)<73;
  if(near){
   const turn=atan2(8-x,120-z);
   pRoot.rotation.y+=delta(turn-pRoot.rotation.y)*min(1,dt*4.1)
  }
  const music=t-concert<4.11;
  ceramic.position.y=.036*sin(t*2.95)+(music?.27*abs(sin(t*8)):0);
  ceramic.rotation.z=music?.24*sin(t*6):.045*sin(t*2.66);
  wind.rotation.y=t*(music?5:.84);
  if(hasCup&&t-drinking<1.61){
   cap.visible=true;cap.position.set(23,.48,161);cap.rotation.z=0
  }else if(cap.visible){
   cap.position.set(-88,.31+.09*sin(t*3.27),121);
   cap.rotation.z=.28+.21*cos(t*2.24)
  }
  const droplets=t*1.43,progress=droplets%1;
  drop.position.y=4.18-3.61*progress*progress;ripple.scale.setScalar(.38+1.41*progress);
  if(progress<lastDrop&&abs(23-x)<9&&abs(161-z)<8)sfx('drip8');
  lastDrop=progress;
  if(hasCup&&drain.p.distanceToSquared(player)<25&&!ride&&t-drinking<1.61&&t-drinking>.1&&progress>.76){
   drinking=-10;take16(capID);give16(dewID);sfx('star');spark(player,17,0x86ebff,4);save();
   toast('One perfect drop','The moonflower trembles under glass.',4,3.8)
  }
  let f=bloom?clamp((t-opening)*.66,0,1):0;
  f=f*f*(3-2*f);
  for(let j=0;j<petals.length;j++)petals[j].rotation.x=-(1.37-f*(j%2?.92:1.31)+.044*sin(t*2.14+j*.68));
  pin.visible=bloom&&!pinGone;
  pin.position.set(0,1.45+.23*sin(t*3.11)-4.31*f*f,-6.15*f*f);
  pin.rotation.y=.46*sin(2*t);
  pin.scale.setScalar(.49+.51*f);
  heart.scale.setScalar(.63+.39*f+.098*sin(t*6));
  if(opening>=0&&t-opening>1.48){
   sfx('chirp:whistle');toast('A high, thin voice','Something gold is caught inside the flower.',4,3.1);
   spark(lot.world(76,7.26,196),31,0xffda66,7);opening=-50
  }
  const found=done('secret'),trail=found&&z>88&&abs(x)<152;
  const popped=found?clamp((t-released)*1.54,0,1):0;
  lid.position.set(43+3.69*popped,5.78+2.32*sin(popped*pi)-5.38*popped,224-.68*popped);
  lid.rotation.z=-pi*popped*2;
  for(let j=0;j<lit.length;j++){
   let a=lit[j],u=j+1,h=t*.74+u*2.48;
   if(j<6&&!music&&(!found||t-released<j*.12+.14)){
    a.visible=abs(x-43)<44&&abs(z-226)<53;
    a.position.set(43+.33*sin(h),5+.44*sin(h*1.73),224+.33*cos(h))
   }else if(j<6&&(trail||music)){
    let p=music?8:x,q=music?120:z,alt=music?3:y+1.21;
    if(hypot(a.position.x-p,a.position.z-q)>17)a.position.set(p,alt,q);
    a.position.lerp(flutter.set(p+sin(h)*2.18,alt+.92*cos(h*2.41),q+2.13*cos(h)),min(1,dt*19/u));a.visible=true
   }else if(!bloom&&j<10&&cup.range>0)a.position.set(-88+sin(h),1.13+.56*sin(h*2),121+cos(h)),a.visible=true;
   else if(bloom)a.position.set(76+4.8*sin(h),6.32+2.8*sin(h*1.13),196+4.8*cos(h)),a.visible=true;
   else a.visible=false
  }
 })
}

// Finch Lane, No. 28. The collector pulled the shutters down long ago.
// His littlest tenants opened a nickelodeon in the crawl space.
items16({
 tie28:['Curtain bow','A long loop of cherry red silk. Sturdy enough to hold a tiny acrobat.','ribbon'],
 print28:['The lost reel','Every frame is black except for one streak of gold. Its brass spool fits the projector on the red runner.','tape']
});
function* cinema17(lot){
 yield;const {g,live,box,shade,action,tick,done,win}=lot,H=pi/2,rnd=seed8(191028),ink=0x221c39,roof=0x373057,navy=0x243b5b,plum=0x704f7f,heather=0x916499,dusk=0x463555,
 milk=0xffdda8,bone=0xe5ac80,iron=0x3e3350,stone=0x675478,deep=0x291a31,red=0xbf2441,ruby=0xe0304b,rose=0xf95960,velvet=0x84213d,gold=0xf9ae37,
 oak=0x77404a,wood=0xa46350,teal=0x008e99,light=flat(0xffdd7d),ice=flat(0x8beeff),copper=0xc57047;
 yield;const B=(x,y,z,w,h,d,c,solid=false)=>{if(solid)box(x,y,z,w,h,d);return cube(g,x,y,z,w,h,d,c)};
 yield;const C=(x,y,z,r,h,c,n=10,b=r)=>cyl(g,x,y,z,b,h,c,n,r);
 yield;const ballGeo=new T.IcosahedronGeometry(1,0),bud=(p,x,y,z,a,b,d,c)=>{const m=mesh(p,ballGeo,c,x,y,z);m.scale.set(a,b,d);return m};
 yield;const bar=(a,b,r,c)=>rod12(g,a,b,r,c),S=[-1,1];
 yield;const prop=(x,y,z,fn)=>{let source=new T.Group();fn(source);let m=batch(source);live.add(m);m.position.set(x,y,z);return m};
 function disc(p,x,y,z,r,h,c,n=14,r2=r){let m=cyl(p,x,y,z,r,h,c,n,r2);m.rotation.x=-H;return m}
 yield;const dot=(x,y,z,r,c=light)=>disc(g,x,y,z,r,.26,c,8);
 yield;const plaque=(x,y,z,w,h,paint,res=256)=>{
  let t=tex(res,Math.max(32,Math.round(res*h/w)),paint);
  mesh(g,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t}),x,y,z).rotation.y=pi;return t
 };
 function star(c,x,y,r,col='#ffda70'){
  c.fillStyle=col;c.beginPath();
  for(let j=0;j<10;j++){let a=tau*j/10,d=j%2?.45*r:r;c.lineTo(x+d*sin(a),y-d*cos(a))}c.closePath();c.fill()
 }
 function soft(x,z,w,d,o=.48){shade(x,.027,z,w,d,o)}
 // The visitor arrives at the left bay. Three centred pairs of cut
 // stones carry the pavement to the copper rails. The little carpet lives
 // behind the screen of ivy at the foot of the veranda.
 const path35=-33.75,apron35=.07;
 yield;B(path35,-.281,105.5,20.8,.592,25,stone);
 for(let side of S){
   for(let j=0;j<3;j++)panel25(g,j===2&&side===1?1:0,path35+4.61*side,-.214,93+(j+.5)*25/3,9.14,.568,25/3-.06,j===1?0xdfc5b3:0xe8cebc);
   for(let j=0;j<12;j++)B(path35+9.82*side,-.159,93+(j+.5)*25/12,1.13,.458,25/12-.057,[oak,wood,0xc08165,wood][j%4])
 }
 box(path35,-.17,105.5,20.8,.48,25);
 yield;B(0,.042,151,10.26,.083,86,deep);
 yield;B(0,.099,151,9.8,.06,86,red);
 yield;for(let s of S){
  yield;B(s*4.42,.141,151,.2,.032,86,0xffc557);
  yield;B(s*3.9,.145,151,.076,.031,86,bone);
  yield;for(let j=0;j<10;j++)B(s*4.39,.175,109.65+j*4.01,.56,.027,.56,gold).rotation.y=pi/4
 }
 // Two stories of violet clapboard, a copper turret and the big rose window.
 yield;soft(0,199,292,129,.6);
 yield;box(0,46,225,213,92,52);
 for(const s of S)B(s*58.25,46,225,96.5,92,52,plum);
 B(0,71.25,225,20,41.5,52,plum);B(0,7.3,225,20,14.6,52,plum);
 for(let i=-1;i<=1;i++)for(let y of [33,71]){
   if(!i&&y===33){for(let s of S)panel25(g,4,s*22.75,y,198.94,25.5,38,0,0x966c9a)}
   else panel25(g,4,i*71,y,198.94,71,38,0,0x966c9a)
 }
 for(let i=-1;i<=1;i++)panel25(g,7,i*71,6.5,197.69,71,13,0,0x935e64);
 yield;B(0,6.9,198.38,214,13.8,1.23,dusk);
 yield;B(0,13.73,197.4,218,1.47,3.29,bone);
 yield;for(let k=0;k<22;k++)for(const s of k<10?S:[0])B(s*58.45,15.53+k*3.54,198.79,s?96.9:213.8,.38,.61,k%2?dusk:heather);
 yield;for(let x of [-105,-51,47,105]){
  yield;B(x,52.74,197.78,2.96,76.59,2.99,milk);
  yield;for(let y of [17,52,89])B(x,y,197.68,3.96,1.65,3.61,bone)
 }
 yield;for(let y of [52,89.4,91.6])B(0,y,197.8,216.5,1.4,3,milk);
 yield;B(0,92.31,224.1,224,2.18,59,ink,true);
 function attic(x,z,y,w,rise,depth){
  const a=Math.atan2(rise,w/2),l=hypot(w/2,rise);
  const shape=new T.Shape();shape.moveTo(-w/2,0);shape.lineTo(w/2,0);shape.lineTo(0,rise);shape.closePath();
  mesh(g,new T.ExtrudeGeometry(shape,{depth:depth,bevelEnabled:false}),heather,x,y,z);
  for(let s of S){
   panel25(g,5,x+s*w*.25,y+rise*.5,z+depth*.5,l+4,3,depth+4,roof).rotation.z=-s*a;
   B(x+s*w*.25,y+rise*.5-1.62,z-1.3,l+1,1.7,1.06,milk).rotation.z=-s*a;
   for(let j=1;j<8;j++)B(x+s*w*(j/16),y+rise*(1-j/8)-2.39,z-1.36,1.7,3.6,1.09,bone);
   for(let j=0;j<5;j++)box(x+s*w*(j+.5)/10,y+(rise*(1-(j+.5)/5)+1)*.5,z+depth*.5,w/10,rise*(1-(j+.5)/5)+1,depth+2)
  }
  C(x,y+rise+4,z+1.6,.58,9,ink);bud(g,x,y+rise+9,z+1.6,1.51,1.89,1.51,gold);
  disc(g,x,y+rise*.37,z-.8,w*.116,1.28,roof,18);ring(g,x,y+rise*.37,z-1.47,w*.11,.82,bone);
  for(let j=0;j<4;j++)B(x,y+rise*.37,z-1.62,w*.19,.82,.18,milk).rotation.z=pi*j/4;
  dot(x,y+rise*.37,z-1.88,1.42)
 }
 yield;attic(-73,191,93,65,34,59);yield;attic(-4,193,93,80,42,58);
 yield;for(let x of [-82,-28,0,29,90])for(let y of [34,71]){
   yield;if(x===0||x===90)continue;
   yield;let a=x===-82?18:14;
   yield;B(x,y,197.44,a+2,25,1.52,bone);yield;B(x,y,196.55,a,23,.59,ink);
   yield;if(y>55&&x===-28)B(x,y+2,196.12,a-1,17,.41,light);else pane46(g,panel25(g,8,x,y+2,195.98,a-1,17,0,0xa5a3d6),28);
   yield;for(let s of S){
    yield;B(x+s*(a*.5+3.8),y,197,5.64,23,1,roof);
    yield;for(let j=0;j<6;j++)B(x+s*(a*.5+3.75),y-9+j*3.6,196.33,5.62,.54,.47,dusk)
   }
   yield;B(x,y+1,195.74,.78,22,.56,milk);yield;B(x,y+3.1,195.69,a,.92,.62,milk);
   yield;B(x,y-12.5,196.3,a+3.1,1.47,4,bone);
   yield;if(x===-82||x===29&&y===71)for(let j of [-1,1])B(x,y+j*5,195.23,a+3.44,2.18,.59,wood).rotation.z=j*.24;
 }
 yield;disc(g,0,71,197,14.7,2.51,dusk,24);yield;ring(g,0,71,195.57,14.4,1.11,milk);
 yield;for(let j=0;j<8;j++){yield;let a=tau*j/8;yield;dot(8.46*sin(a),71+8.46*cos(a),195.38,3.1,j%2?0xf3a758:0x5fc5c3)}
 yield;dot(0,71,195.41,4.44);yield;dot(-1.39,72.04,195.18,3.41,dusk);
 // Copper-roofed observatory bay, just enough light through the blind.
 yield;const tr=19.36,tx=75,tz=199;
 yield;C(tx,51,tz,tr,102,plum,8).rotation.y=pi/8;
 yield;box(tx,51,tz,35,102,35);yield;box(tx,51,tz-18,15,102,3);
 yield;for(let y of [2,11,52,93,101])C(tx,y,tz,tr+.86,2.5,bone,8).rotation.y=pi/8;
 yield;for(let j=-1;j<2;j++){
  yield;let u=group(g,tx,0,tz);yield;u.rotation.y=j*pi/4;
  yield;for(let y of [31,72]){
   yield;cube(u,0,y,-18.1,11.55,26,1.1,milk);
   yield;cube(u,0,y,-18.81,10.09,24.67,.51,navy);
   yield;for(let k=0;k<7;k++)cube(u,0,y+10.9-k*2.33,-19.21,10.36,2.02,.39,dusk);
   yield;cube(u,0,y-5.59,-19.26,10.18,1,.13,light)
  }
 }
 yield;C(tx,122,tz,22,41,roof,8,.49).rotation.y=pi/8;
 yield;for(let j=0;j<3;j++){yield;let r=23-j*6.6;yield;C(tx,103+j*12,tz,r,1.98,copper,8,r-1.19).rotation.y=pi/8;yield;box(tx,109+j*12,tz,r*1.18,12,r*1.18)}
 yield;C(tx,144,tz,.64,9,iron);yield;bud(g,tx,149,tz,2.09,2.88,2.09,gold);
 // An antique door on the human-scale veranda, stairs offset to the left.

 yield;box(0,32.6,196.9,18,36,1.86);
 threshold43(lot,false,0,14.6,196.9,36);
 for(const s of S)B(10.24*s,32.6,196,2.41,36,3.37,milk);
 B(0,51.18,195.8,23,1.52,3.46,milk);
 yield;B(0,13.8,170,94,1.6,56,wood,true);
 for(let j=-1;j<=1;j++)panel25(g,11,j*31.2,14.654,170,31.2,55.8,0,0xbb745a,0,true);
 B(0,13.7,141.63,94,1.64,1.04,milk);
 yield;B(0,53.2,168,99,2.08,59,roof,true);
 B(0,51.71,138.48,99,1.97,1.09,bone);
 B(0,50.87,138.36,99,.34,1.36,copper);
 const rail33=(x,z,along,span,n)=>{
  const p=group(g,x,14.6,z);
  if(along)p.rotation.y=H;
  cube(p,0,2,0,span,1.21,1.21,bone);
  cube(p,0,16.31,0,span,1.21,1.48,bone);
  cube(p,0,17.04,0,span+.05,.42,1.71,copper);
  for(let j=0;j<n;j++){
   const u=span*((j+.5)/n-.5);
   cube(p,u,9,0,.76,13.37,.75,milk);
   cube(p,u,12.36,0,1.05,.65,1.02,copper)
  }
  box(x,23.225,z,along?1.71:span,17.25,along?span:1.71)
 };
 for(let i=0;i<5;i++){
  yield;let x=-45+i*22.5;
  B(x,33.38,144,2.2,37.56,2.2,milk,true);
  for(let y of [16.5,49.74])B(x,y,144,3.68,3.62,3.68,bone);
  for(let s of S)if((i!==0||s>0)&&(i!==4||s<0))B(x+s*3.46,49.71,144,8.33,.88,1.26,milk).rotation.z=s*.64;
  if(i<4&&i!==0)rail33(x+11.25,144,false,20.35,8);
  if(i!==2){B(x,6.5,144,3.08,13,3.09,dusk,true);B(x,2,144,4.1,4,4.1,stone,true)}
 }
 for(let s of S){
  yield;B(s*45,23.72,170,2.15,18.24,2.15,bone,true);
  B(s*45,32.71,170,2.51,.68,2.51,copper);
  rail33(s*45,157,true,23.9,9);
  rail33(s*45,183.52,true,24.99,10)
 }
 // Five 16.85 cm rises. The runner has an opaque stringer underneath
 // and independent walking data, so there is no open wedge beneath it.
 const rise35=14.6-apron35,run35=24,step35=rise35/5,start35=118,
       velvetSteps35=flight10(lot.world(path35,apron35,start35),0,lot.s,20,run35,rise35,5,9,.063);
 for(let j=1;j<=5;j++){
   const h=apron35+j*step35,f=start35+4.8*(j-.5),len=j<5?4.8:2.4,z=f+len*.5;
   for(let k of S){
      B(path35+k*7.26,(h-.26)*.5,z,5.58,h-.26,len,wood);
      B(path35+k*7.26,h-.13,z-.133,5.56,.26,len+.26,bone);
      B(path35+k*7.26,h-.41,f-.047,5.45,.245,.11,oak)
   }
   box(path35,h*.5,z,20,h,len).flight10=velvetSteps35
 }
 const angle35=-Math.atan2(rise35,run35),slope35=hypot(run35,rise35);
 const skirt35=new T.Shape();
 skirt35.moveTo(0,0);skirt35.lineTo(run35,0);skirt35.lineTo(run35,rise35);skirt35.lineTo(0,0);
 const solid35=mesh(g,new T.ExtrudeGeometry(skirt35,{depth:9.11,bevelEnabled:false}),oak,path35+4.555,apron35,start35);
 solid35.rotation.y=-H;
 B(path35,7.333,130,9.14,.172,slope35,velvet).rotation.x=angle35;
 for(let side of S){
   B(path35+side*4.06,7.46,130,.172,.097,slope35,gold).rotation.x=angle35;
   const X=path35+side*11.25;
   B(X,8.39,119.12,2.03,16.78,2.1,milk,true);
   B(X,1.37,119.12,2.84,2.74,2.87,dusk,true);
   for(let y of [2.85,15.98])B(X,y,119.12,2.49,.49,2.53,bone);
   B(X,17.04,119.12,2.62,.58,2.56,copper);
   C(X,18.02,119.12,.69,1.49,ink,16,.94);
   mesh(g,unit27(14,9),copper,X,18.89,119.12).scale.set(.898,1.11,.898);
   const p0=119.12,p1=144,dist=p1-p0;
   const L=hypot(dist,14.48),angle=-Math.atan2(14.48,dist);
   for(let [base,depth,thick,c] of [[1.76,2.53,2.51,oak],[3.03,.41,2.61,bone],[16.35,1.15,1.42,bone],[17.04,.37,1.74,copper]]){
      B(X,base+7.24,(p0+p1)*.5,thick,depth,L,c).rotation.x=angle
   }
   for(let j=1;j<10;j++){
      const z=p0+dist*j/10,y=14.48*j/10;
      B(X,y+9.47,z,.78,12.47,.78,milk);
      B(X,y+12.31,z,1.03,.58,1.03,copper)
   }
   for(let j=0;j<6;j++){
      const z=119.12+(j+.5)*dist/6,h=18.12+14.48*(j+.5)/6;
      B(X,.5*(h-17.14),z,2.28,h-17.14,dist/6,oak);
      box(X,h*.5,z,2.52,h,dist/6)
   }
 }
 // A letter flap on the right-hand leaf. Down in the crawl space
 // a film courier can use the missing board behind Iris's screen.
 yield;action(2.68,15.55,190.9,'Through the brass flap',()=>enter26(28),8.02);
 B(10,2.04,197.17,5.34,4.13,.74,ink);
 for(let j of S)B(10+j*2.76,2.07,196.54,.52,4.65,.72,oak).rotation.z=j*.16;
 yield;action(10,1,194.12,'Climb the torn lining',()=>enter26(28,true),3.56);
 // The doormat and the enamel fittings stay within the 36-unit surround.
 B(0,14.739,189.28,19.7,.108,9.36,deep);
 B(0,14.816,189.28,18.94,.078,8.61,velvet);
 for(let k of S){
    B(k*8.92,14.87,189.28,.174,.053,7.73,bone);
    B(0,14.87,189.28+k*3.78,17.77,.053,.174,bone);
    B(k*16.14,40.86,197.18,1.52,5.08,2.37,ink);
    B(k*16.14,42.34,195.34,.72,.78,3.21,copper);
    C(k*16.14,39.57,193.93,1.27,4.87,light,14);
    C(k*16.14,42.26,193.93,1.93,1.31,iron,14,.57);
    C(k*16.14,37.09,193.93,1.52,.5,iron,14);
    for(let u of S)B(k*16.14+u*1.24,39.52,193.84,.156,4.64,.34,iron)
 }
 yield;B(13.4,32,197.86,3.64,2.71,2.34,copper);
 plaque(13.4,32,196.64,3.4,2.47,(c,w,h)=>{
  c.fillStyle='#3a2d46';c.fillRect(0,0,w,h);c.fillStyle='#ffdf8d';c.font='130px Lilita';c.textAlign='center';c.fillText('28',w*.5,h*.78)
 });
 // Ivy hides the little queue. A low board broke away over the lawn.
 for(let k=0;k<9;k++){
   const x=-18.64+7.07*k,h=11.4+.79*sin(k*5.7),gap=k===3?5.29:0;
   let w=k===3?5.14:5.73,z=102.7;
   const f=group(g,x,0,z);
   if(k===3)f.rotation.z=-.043;
   cube(f,0,(gap+h)/2,0,w,h-gap,1.07,k%2?wood:oak);
   cube(f,0,h,0,w*.7,w*.7,1.041,wood).rotation.z=.785;
   box(x,(gap+h)/2,z,w,h-gap,1.1)
 }
 C(-20.28,6.5,101.96,1.5,13,ink,16);
 mesh(g,unit27(20,12),copper,-20.28,14,101.96).scale.set(1.96,2.26,1.96);
 B(13.12,8.71,103.59,69.35,1.33,1.05,wood,true);
 B(-12.26,3.04,103.59,19.04,1.26,1.05,wood,true);
 B(27.48,3.04,103.59,40.63,1.26,1.05,wood,true);
 for(let [x,w,h] of [[-15,5.47,7.4],[-7,4.48,5.72],[14,5.79,7.19],[24,6.92,8.1],[33,6.18,6.72],[41,4.81,5.24]]){
   shrub17(g,x,98.92,w,h,box)
 }
 for(let [x,z,w,h] of [[-59,135,11,9.23],[-77,143,16,12.9],[-77,181,12,8.3],[51,125,9.2,8.92],[100,159,16.4,11.54],[105,138,12.31,6.8]]){
   shrub17(g,x,z,w,h,box)
 }
 // Weathered pickets, evergreens, pumpkins and fallen leaves.
 yield;for(let s of S){
   yield;for(let i=0;i<15;i++){
    yield;const x=(48+i*6.81)*s,z=103,h=11+2*rnd();
    yield;B(x,h*.5,z,5.37,h,1.25,i%2?wood:oak).rotation.z=(rnd()-.5)*.094;
    yield;B(x,h,z,3.82,3.82,1.18,wood).rotation.z=.785;
    yield;if(i%4===0){
     yield;C(x,6.5,z-1.04,1.5,13,ink,8);
     yield;mesh(g,unit27(20,12),copper,x,14,z-1.04).scale.set(1.96,2.26,1.96)
    }
   }
   yield;box(95*s,6.2,103,99,12.4,1.55);
   yield;for(let y of [3.44,8.81])B(s*95,y,104.11,99,1.57,1.36,wood);
   // Match the lane's evergreen hedges. Their top edges stay below
   // the windows and their roots stay within the property line.
   for(let i=0;i<12;i++){
     const x=s*(129+rnd()*6),z=117+i*11.50,h=10+rnd()*8.9;
     yield;forest25.add(0,i%4===1?'bloom':'bush',lot.world(x,0,z),12.2,h,11.4,false);
     soft(x,z,30,22,.65)
   }
   for(let i=0;i<20;i++)rnd()
   yield;for(let [cx,cz,r] of [[15,112,3.3],[57,170,3.49],[100,118,3.82],[38,127,2.91]]){
    yield;let x=cx*s;
    yield;if(x<0&&cx===38)continue;
    yield;soft(x,cz,3.4*r,2.4*r);
    yield;pumpkin27(g,x,cz,r,cx);
    yield;box(x,.61*r,cz,r*1.52,r*1.22,r*1.56);
    yield;for(let j=0;j<8;j++){
      yield;let x0=x+(rnd()-.5)*r*2.4,z0=cz-r*1.32+rnd()*r*.58;
      yield;bud(g,x0,.41,z0,.43+rnd(),.32+rnd(),.37+rnd(),0xab583e)
    }
   }
 }
 // A garden swing the size of a reel of thread hangs from a shepherd's crook.
 yield;soft(76,135,32,22);yield;C(89,12,134,.57,24,iron);yield;box(89,11,134,1.12,22,1.12);
 yield;for(let j=0;j<7;j++){
  yield;let arc=i=>[83.5+5.5*cos(pi*i/7),24+5.5*sin(pi*i/7),134];
  yield;bar(arc(j),arc(j+1),.59,iron)
 }
 // Trailing violets in a painted hanging pot. The two tiny strips of
 // film attach beneath the drainage lip.
 yield;for(let j=0;j<4;j++){
   let a=.74+j*H;
   bar([78,24,134],[78+5.19*sin(a),16.22,134+5.19*cos(a)],.084,bone)
 }
 yield;C(78,13.56,134,3.71,5.4,teal,24,5.29);C(78,16.16,134,5.51,.69,gold,24);
 C(78,16.51,134,5.08,.26,deep,24);
 C(78,11.04,134,3.93,.41,copper,24);
 box(78,13.65,134,8.19,5.58,8.19);
 for(let k=0;k<12;k++){
   const a=k*2.4,u=sin(a),v=cos(a),x=78+3.76*u,z=134+3.76*v;
   mesh(g,unit27(9,7),k%2?0x338461:0x207059,x,17.34,z).scale.set(2.42,1.55,2.42);
   let y=18.42+.74*sin(3.5*k);
   for(let j=0;j<4;j++){
      const b=j*H+a;
      mesh(g,unit27(8,5),k%2?0xbc7dbb:0x9463bc,x+.75*sin(b)*v+u,y+.76*cos(b),z-.75*sin(b)*u+v).scale.set(.74,.72,.74)
   }
   mesh(g,unit27(8,5),milk,x+u*1.5,y,z+v*1.5).scale.set(.46,.46,.46);
   if(k%2===0)for(let j=0;j<4;j++){
     const b=a+.088*sin(j*2),r=5.88-j*.195;
     mesh(g,unit27(8,5),j%2?0x43925e:0x72b35c,78+sin(b)*r,17.13-.89*j,134+cos(b)*r).scale.set(.79,.88,.67)
   }
 }
 mesh(g,unit27(11,7),0x306f56,78,17.05,134).scale.set(3.17,1.64,3.17);
 // Film or silk replaces the same swing. The little acrobat cannot drop.
 function hanger(p,silk){
  const c=silk?ruby:ink;
  for(let s of S){
   cube(p,s*2.01,-4.54,0,.75,9.1,.171,c);
   for(let j=0;j<10;j++)cube(p,s*2.01,-.56-j*.848,-.101,.47,.45,.038,silk?rose:0xa59478)
  }
  cube(p,0,-9.08,0,4.74,.28,1.72,c);
 }
 yield;const tape=prop(78,10.86,134,p=>hanger(p,false)),silk=prop(78,10.86,134,p=>hanger(p,true));
 yield;const arach=prop(78,10.86,134,p=>{
   let a=group(p,0,-7.77,0);
   ball(a,0,.08,0,1.33,0x674796);
   for(let s of S){
    for(let j=0;j<4;j++){
     let h=.63-j*.35,u=2.01+j*.13;
     rod12(a,[.74*s,h,-.41],[u*s,h+.47,-.32],.125,ink);
     rod12(a,[u*s,h+.47,-.32],[(u+.2)*s,h-.19,-.5],.11,ink)
    }
    disc(a,s*.51,.28,-1.08,.46,.31,milk);disc(a,s*.51,.24,-1.25,.317,.14,ink);
    disc(a,s*.51+.087,.31,-1.34,.105,.05,light,7);
    bud(a,s*.47,-.42,-1.1,.28,.38,.21,s===1?red:rose)
   }
   Cc(a,0,1.4,0,.6,.63,ink);Cc(a,0,1.15,0,.84,.19,gold)
 });
 function Cc(p,x,y,z,r,h,c){return cyl(p,x,y,z,r,h,c,12)}
 // The ticket seller. Her eyes are mismatched camera lenses.
 yield;soft(0,124,6,4);
 yield;const iris=prop(0,.16,124,p=>{
  roundBox(p,0,1.22,.1,2.67,2.09,1.79,teal,.41);
  roundBox(p,0,1.85,-.15,2.96,1.97,1.99,0x235066,.46);
  cube(p,0,.82,-.88,1.84,.28,.14,gold);
  for(let s of S){
    let x=s*.719;
    bud(p,s*.84,.21,-.43,.61,.28,.86,gold);
    bud(p,s*1.36,1.14,.1,.43,.99,.68,teal).rotation.z=s*.16;
    bud(p,x*1.36,2.76,0,.52,.72,.6,teal).rotation.z=-s*.47;
    disc(p,x,1.99,-1.05,.72,.49,gold);disc(p,x,1.99,-1.33,.575,.21,ink);
    disc(p,x,1.99,-1.5,.41,.16,s===1?ice:light);disc(p,x,1.99,-1.61,.236,.11,navy);
    disc(p,x+.121,2.12,-1.68,.112,.03,flat(0xffffff),7)
  }
  bud(p,0,1.35,-1.46,.303,.379,.477,gold);
  Cc(p,.13,3.01,0,.914,.26,red).rotation.z=.13;bud(p,.18,3.24,0,.166,.2,.186,ink)
 });
 // A pair of popcorn cartons and velvet ropes flank the box office.
 yield;for(let s of S){
   yield;for(let j=0;j<4;j++){
    yield;let x=s*5.63,z=110+7.16*j;
    yield;C(x,1.42,z,.103,2.84,gold);yield;C(x,.18,z,.72,.31,ink);yield;bud(g,x,2.84,z,.39,.39,.39,gold);
    yield;if(j){yield;bar([x,2.58,z],[x,1.91,z-3.58],.16,ruby);yield;bar([x,1.91,z-3.58],[x,2.58,z-7.16],.16,ruby)}
   }
   yield;let x=12*s,z=125;
   yield;soft(x,z,12,10);yield;B(x,3.81,z,6.05,7.62,4.8,red,true);
   yield;for(let j=-2;j<=2;j++)B(x+1.24*j,3.81,z-2.426,.65,7.62,.062,milk);
   yield;B(x,7.48,z,6.41,.37,5.23,bone);
   yield;for(let j=0;j<30;j++)bud(g,x+5.4*(rnd()-.5),7.81+rnd()*.82,z+4.26*(rnd()-.5),.69,.71,.61,j%3?milk:0xffbf5d);
   yield;box(x,7.94,z,6.09,1.1,4.8);
   yield;for(let j=0;j<12;j++)bud(g,x+6.26*sin(j),.49,z+4.47*cos(j*5),.68,.67,.57,j%2?milk:bone)
 }
 // Illuminated marquee over the red runner.
 yield;B(0,11.44,140.43,36,3.08,4.74,velvet,true);
 yield;B(0,11.44,137.91,35.24,2.42,.31,gold);
 yield;plaque(0,11.44,137.72,17,2.42,(c,w,h)=>{
   c.fillStyle='#ffeaba';c.fillRect(0,0,w,h);c.fillStyle='#481932';c.font='48px Lilita';c.textAlign='center';c.fillText('N I G H T   O W L',w/2,h*.73);
   for(let x of [42,w-42])star(c,x,h/2,19,'#c53745')
 },512);
 yield;for(let s of S){
  yield;for(let j=0;j<8;j++)dot(s*(9.31+j*1.01),11.42,137.61,.338);
  yield;B(15.96*s,5.13,140.42,1.15,10.26,1.98,ruby,true);
  yield;for(let y=1;y<10;y+=1.34)dot(15.96*s,y,139.37,.288)
 }
 yield;soft(0,166,129,97,.89);
 yield;for(let s of S){
  yield;B(s*36,6.47,173,1.17,12.94,50,deep,true);
  yield;for(let j=0;j<7;j++)B(s*35.31,6.5,151+j*7,1.26,12.96,.41,oak);
  yield;for(let j=0;j<3;j++){
   yield;let z=154.5+14*j;
   yield;B(s*34.97,7,z,.76,3,1.83,copper);
   yield;B(s*34.52,7,z,.33,2.49,1.58,light);
   yield;for(let y of [5.52,8.48])B(s*34.56,y,z,.61,.43,2.01,bone)
  }
  yield;for(let j=0;j<3;j++)for(let i=0;i<3;i++){
    yield;const x=(6.61+3.97*i)*s,z=159+6.36*j;
    yield;B(x,.56,z,2.27,1.12,2.07,deep,true);
    yield;B(x,1.31,z,3.21,.54,2.87,ruby,true);
    yield;B(x,1.89,z-1.18,3.18,1.99,.45,velvet,true);
    yield;B(x,2.77,z-1.21,2.84,.48,.49,red);
    yield;B(x,2.04,z-1.43,.42,.42,.09,gold).rotation.z=.785;
    yield;for(let f of S)B(x+f*1.54,1.54,z,.29,.69,2.31,oak)
   }
   yield;for(let i=0;i<4;i++)C(s*(13+i*1.27),6.41,185.7,1.08,12.82,i%2?velvet:red,10);
   yield;box(15*s,6.41,185.7,6.08,12.82,2.01);
   yield;B(s*15,4.29,184.53,5.78,.51,.8,gold);
   yield;for(let j=0;j<7;j++)dot(s*11.92,1.68+j*1.62,184.42,.195)
 }
 yield;const bow=prop(-17,2.98,183.9,p=>{
  for(let s of S){
    bud(p,s*.88,.45,0,1.04,.79,.46,rose).rotation.z=.48*s;
    cube(p,s*.72,-.89,0,.73,2.38,.21,ruby).rotation.z=s*.48
  }
  ball(p,0,.27,-.24,.54,gold)
 });
 yield;B(0,6.44,186.76,24.08,12.82,.96,ink,true);
 yield;for(let y of [.72,12.41])B(0,y,185.89,24,.49,.71,copper);
 // Movie projector and brass flywheels.
 yield;B(-2.12,1.53,151,3.76,3.06,3.6,oak,true);
 yield;B(-2.12,2.93,151,4.27,.42,4,copper);
 yield;B(-2.12,4.24,151,2.92,2.31,3.1,navy,true);
 yield;disc(g,-2.12,4.23,152.96,.71,1.08,gold);yield;disc(g,-2.12,4.23,153.57,.5,.24,ice);
 yield;dot(-2.12,4.21,149.35,.49,red);
 yield;const wheels=[-1,1].map(s=>prop(-2.12+1.04*s,6.12,150.13,p=>{
  disc(p,0,0,0,.99,.43,gold);
  for(let j=0;j<5;j++)disc(p,.62*cos(tau*j/5),.62*sin(tau*j/5),-.22,.211,.14,ink,8);
  disc(p,0,0,-.25,.234,.34,copper)
 }));
 yield;const cone=mesh(live,new T.CylinderGeometry(.34,8.55,32,12,1,true),new T.MeshBasicMaterial({color:0xffeab1,transparent:true,opacity:.063,depthWrite:false,side:T.DoubleSide}),-1.06,5.3,169.7);
 yield;cone.quaternion.setFromUnitVectors(up,V(-2.12,-2.2,-32).normalize());
 // One silent short, drawn only while the screen is in range. A double take
 // halfway through reveals why Iris kept the last print after the place closed.
 yield;const film=plaque(0,6.62,186.14,22.8,11.34,(c,w,h)=>{c.fillStyle='#393453';c.fillRect(0,0,w,h)},512);
 yield;film.anisotropy=1;yield;film.minFilter=T.LinearFilter;yield;film.generateMipmaps=false;
 yield;let showAt=-2,lastFrame=-1;
 yield;const bat=prop(-9,2.16,193,p=>{
   for(let s of S){
    let a=group(p,s*.81,.14,0);
    for(let j=0;j<3;j++)bud(a,s*(.24+j*.51),.03+j*.19,0,.46,1-j*.12,.23,j===1?0xa882b8:0x8952b2).rotation.z=-s*.17;
    bud(p,.64*s,1.01,-.1,.39,.83,.4,plum).rotation.z=-s*.35
   }
   ball(p,0,0,0,1.11,ink);
   for(let s of S){disc(p,s*.45,.14,-1.03,.14,.14,light,8);bud(p,s*.25,-.29,-1,.108,.23,.152,milk)}
   cube(p,0,-1,0,1.35,.29,.89,ruby)
 });
 function frame(t){
  let f=Math.floor(t*12);if(f===lastFrame)return;lastFrame=f;
  let c=film.image.getContext('2d'),w=film.image.width,h=film.image.height,roll=done('story'),a=f%144/144;
  const black='#180f33',violet='#3a3360',apricot='#ffab60',yellow='#ffdf6c',white='#fff6cf';
  const dot=(x,y,r,col)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,tau);c.fill()};
  const path=(col,...pairs)=>{c.fillStyle=col;c.beginPath();for(let i=0;i<pairs.length;i+=2)c.lineTo(pairs[i],pairs[i+1]);c.closePath();c.fill()};
  c.fillStyle=black;c.fillRect(0,0,w,h);
  if(!roll){
   for(let r of [79,89]){c.strokeStyle='#735678';c.lineWidth=4;c.beginPath();c.arc(256,128,r,0,tau);c.stroke()}
   for(let i=0;i<5;i++)dot(256+44*sin(i*tau/5),128+44*cos(i*tau/5),21,violet);
   star(c,256,128,19,'#e67f62')
  }else{
   const sky=c.createLinearGradient(0,0,0,h);sky.addColorStop(0,black);sky.addColorStop(.69,'#755795');sky.addColorStop(1,apricot);
   c.fillStyle=sky;c.fillRect(0,0,w,h);
   for(let i=0;i<49;i++)star(c,(i*127)%475+20,23+(i*93)%130,2.8+sin(i+t*4),white);
   dot(153,75,42,white);
   for(let i=0;i<10;i++){
     let x=56*i-20,y=185+sin(i*7.98)*20;
     path(violet,x,y,x+30,y-29,x+60,y,x+60,h,x,h);
     for(let j=1;j<4;j++){c.fillStyle=(i+j)%3?apricot:black;c.fillRect(x+12*j,y+6,7,15)}
   }
   path(black,0,151,84,97,163,151,148,151,148,h,0,h);
   c.fillStyle=yellow;c.fillRect(45,148,70,50);c.fillStyle=black;c.fillRect(77,147,6,52);c.fillRect(44,169,74,7);
   c.fillStyle=white;c.font='30px Lilita';c.fillText('27',65,231);
   let wake=clamp((a-.64)*16,0,1);
   c.save();c.translate(399,168-abs(sin(wake*pi))*23);
   c.rotate(sin(a*18)*wake*.087);
   path(black,-57,82,-59,-76,-29,-54,31,-54,60,-76,57,82);
   for(let s of S){
     dot(s*28,-10,27,yellow);dot(s*28,-10,21,violet);c.fillStyle=black;c.fillRect(s*28-16,-12,32,5);
     if(wake>.23){dot(s*28,-10,18,'#70ebfa');dot(s*28-5,-14,11,black);dot(s*28-9,-20,5,white)}
   }
   path(apricot,-11,12,11,12,0,27);
   if(wake>.55)star(c,0,48,17,yellow);
   c.restore();
   let u=clamp((a-.05)/.61,0,1),x=80+319*u,y=166+46*u-132*sin(u*pi);
   if(u<1){
    for(let j=0;j<12;j++)star(c,x-j*4,y+4*sin(j+t*3),3.7-.25*j);
    c.save();c.translate(x,y);c.rotate(.7+sin(u*11)*.62);
    path(yellow,-31,0,-17,-9,17,-14,3,-4,35,-10,18,4,1,11,-22,6);
    path(white,-37,1,21,-5,-26,4);c.restore()
   }
   if(a>.76){
    let bx=515-(a-.76)*1970,by=67+13*sin(t*5);
    for(let s of S){let dy=sin(t*17)*19;
     path(black,bx,by,bx+s*15,by-16,bx+s*47,by+dy,bx+s*26,by+dy+9,bx+s*24,by+dy+16,bx,by+13)}
    dot(bx,by,12,black);dot(bx-4,by-2,1.8,yellow);dot(bx+4,by-2,1.8,yellow)
   }
  }
  c.fillStyle=black;for(let z of [0,496])c.fillRect(z,0,16,h);
  c.fillStyle=roll?white:violet;for(let z of [4,500])for(let i=-1;i<14;i++)c.fillRect(z,20*i+(roll?f*7%20:3),8,11);
  film.needsUpdate=true
 }
 function watch(preroll=0){
  showAt=time+preroll;lastFrame=-1;
  // Keep rides and special movement intact. On foot a ticket includes
  // the best spot in the house, clear of the lens and both brass wheels.
  if(!ride&&grounded&&!hook){
    player.copy(lot.world(0,.03,164));vel.set(0,0,0);nearby=null;
    playerAngle=lot.s>0?pi:0
  }
  const wall=lot.world(0,6,186),dx=wall.x-player.x,dz=wall.z-player.z;
  yaw=atan2(dx,-dz);pitch=.182;lookTime=14;cameraStep(0,true);sfx('click8')
 }
 yield;const owlSpot=action(0,1,124,'Talk to Iris',()=>{
   stats.iris17=1;
   if(done('story'))return talk16('Iris',done('secret')?'June’s paper feather gave me my first blink. Dusk gave me my first laugh. He signs our tickets with two little teeth marks.':'June’s paper feather! It slipped into my shutter and I woke up. But that bat isn’t on the film. Try looking behind the screen.',{face:'owl'});
   if(has16('print28'))return talk16('Iris','That’s my last reel! Feed it into the brass wheels just past the popcorn. See if we can find out what woke us up.',{face:'owl'});
   talk16('Iris','I used to be a camera. Then one night I blinked. I filmed the whole thing, but a little acrobat made a swing out of my only print!',{face:'owl',action:'Where is he?',go:()=>talk16('Iris','Follow the pickets toward the tall round tower. Look under the hanging basket of purple flowers. Please don’t let Spindle fall.',{face:'owl'})})
 },4.67);
 yield;const spiderSpot=action(78,2,134,'Meet Spindle',()=>{
   stats.spindle17=1;
   if(has16('print28')||done('story'))return talk16('Spindle','Now watch this! Four legs, two legs, one leg… no legs!',{face:'spider'});
   if(!has16('tie28'))return talk16('Spindle','You need the film? It’s holding me up! A red silk bow would make a fine swing. There was a loose one on the curtains by the screen.',{face:'spider'});
   talk16('Spindle','Oh, silk! Tie both ends to the basket. I’ll hang on while you wind up the film.',{face:'spider',item:'tie28',action:'Trade for the reel',go:()=>{
    take16('tie28');give16('print28');sfx('star');spark(player,14,gold,3);
    talk16('Spindle','Could you ask Iris to show it again? I always close all eight eyes at the scary bit.',{face:'spider',item:'print28'})
   }})
 },5.14);
 yield;const bowSpot=action(-17,1.4,183.02,'Untie the bow',()=>{
   talk16('A loose ribbon','A red bow dangles from the curtain. Someone has been practicing tiny knots in its tails.',{face:'ribbon',item:'tie28',action:'Slip it loose',go:()=>{give16('tie28');sfx('star')}})
 },4.36);
 yield;const run=action(-1.1,1.1,149.05,'Check projector',()=>{
  if(done('story'))return watch();
  if(!has16('print28'))return talk16('An empty projector','A strip of film trails toward the purple basket by the tower. Two brass wheels are still warm.',{face:'tape'});
  talk16('One more showing','The film smells of lilacs. In the first frame there’s a gold paper feather floating out of June’s upstairs window at number 27.',{face:'tape',item:'print28',action:'Roll film & take a seat',go:()=>{take16('print28');win('story');watch(3.55)}})
 },4.65);
 yield;const friend=action(-9,1,193,'A pair of ears',()=>{
  if(done('secret'))return talk16('Dusk','I’m practicing my autograph. Is it still an autograph if you bite it?',{face:'bat'});
  talk16('Dusk','I’ve been making shadows for Iris since opening night. Do you think she noticed me in the last scene?',{face:'bat',action:'Give a standing ovation',go:()=>{win('secret');spark(player,24,0xd083ff,4)}})
 },4.54);
 yield;lot.hint=()=>{
   if(done('secret'))return ['Curtain call','Dusk takes a bow when the film ends. Visit the projector to watch him again.',-1,149];
   if(done('story'))return ['After the credits','Iris swears the last shadow isn’t on the film. What’s behind the screen?',-9,193];
   if(has16('print28'))return ['The missing reel','Two brass wheels are waiting just past the popcorn cartons.',-1,149];
   if(has16('tie28'))return ['A silken swing','Find the tiny acrobat beneath the hanging basket by the tower.',78,134];
   if(stats.spindle17)return ['Borrowed silk','A loose red bow hangs from the curtain beside the movie screen.',-17,183];
   if(stats.iris17)return ['Eight little feet','Find the purple flowers hanging in a basket near the round tower.',78,134];
   return ['The missing reel','A little owl in a red beret is waiting by the popcorn.',0,124]
 };
 yield;tick((dt,t,x,y,z)=>{
  if(z< -137||abs(x)>264)return;
  let roll=done('story'),worn=roll||has16('print28');
  bow.visible=!worn&&!has16('tie28');bowSpot.range=bow.visible?4.36:0;
  bow.rotation.z=.14*sin(t*3);tape.visible=!worn;silk.visible=worn;
  arach.rotation.z=tape.rotation.z=silk.rotation.z=(worn?.3:.146)*sin(t*2);
  run.name=roll?'Replay the film':has16('print28')?'Load the reel':'Check projector';
  for(let m of wheels)m.rotation.z=roll?t*2.67:0;
  iris.position.y=.2+.142*abs(sin(t*2.37));iris.rotation.z=.079*sin(t*2.76);
  iris.rotation.y=abs(x)<14&&abs(z-124)<13?atan2(-x,124-z):.27*sin(t*1.1);
  cone.visible=roll;bat.visible=roll;friend.range=roll?4.54:0;
  bat.position.y=1.94+.26*cos(t*3);bat.rotation.z=done('secret')?.22*sin(t*3.1):pi;
  friend.name=done('secret')?'Talk to Dusk':'A pair of ears';
  if(roll&&done('secret')&&z>141&&z<184&&abs(x)<16){
   let a=((t-showAt)%12)/12;
   if(a>.78){bat.position.set(40-((a-.78)/.22)*80,8.31+sin(t*4.38),181.42);friend.range=0}
   else bat.position.set(-9,1.94+.26*cos(t*3),193)
  }else bat.position.set(-9,1.94+.26*cos(t*3),193);
  if(lastFrame<0||roll&&abs(z-184)<63&&abs(x)<59)frame(max(0,t-showAt))
 });
}

// Six drawings in June's envelope. The postcard is oriented the same way as the street.
const laneNotes17=[
 ['Help Patch bring his missing friend home before the last light goes out.','What did the cyclist leave in the garage?'],
 ['Five scraps of June’s letter sailed down Finch Lane. Bring their answers home.','Find out how Pipit spots his house from the sky.'],
 ['Help a porcelain snail remember the other half of her tune.','Follow a tiny duet among the flowerpots.'],
 ['Put an old pilot back in touch with her mechanic.','Find the record of Maisie’s very first flight.'],
 ['Get the picture show running at the little cinema under the porch.','Find out who’s been changing the ending.'],
 ['Set a little red kite free in Finch Park.','Follow a paper boat along a street beneath the street.']
];
const laneCards17=layouts17.flatMap(([n,x,s,loc,icon,story,secret],i)=>[story,secret].map((title,k)=>[title,laneNotes17[i][k],flag17(n,k?'secret':'story'),1]));
missions.splice(missions.length-challenges.length,0,...laneCards17);
function laneTask17(m){return laneCards17.includes(m)}
let pick17=-1,seekSecret17=false;
const addresses17=['Bell’s garage','Home','Glasshouse','Air mail','Velvet House','Finch Park'];
const faces17=['truck','house17','snail','pilot','owl','kite'];
function here17(){return abs(player.z-6000)<96?1:indexLane17(player.x-6000,player.z-6000)}
function laneCurrent17(i=route17>=0?route17:here17(),secret=route17===i&&seekSecret17){
 if(home26)return current26(home26);
 const l=laneLots17[i];if(!l)return {title:'Finch Lane',text:'Follow the street east.',p:L17(470,0,0)};
 let [title,text,x,z]=l.hint(),y=1;
 if(secret&&!won17(i,'secret')&&!won17(i)){
   title=layouts17[i][6];text=laneNotes17[i][1];
   [x,z]=[[-64,233],[37,164],[47,226],[52,237],[-9,193],[49,70]][i];
   if(i===4){text='First, get the film rolling in the little cinema.';[title,,x,z]=l.hint()}
 }
 if(i===0&&x===-64)y=21;if(i===1&&x===37)y=15;if(i===3&&z===237)y=21;
 if(i===5&&x===-30&&Math.abs(player.x-6286)<15&&player.z>6116){z=188;y=23}
 if(i===5&&player.y< -10&&!won17(5,'secret')){x=50;z=6;y=-16;text='A paper boat is caught in the middle of the tunnel.'}
 if(i===1&&stats.mailbox17&&!won17(1)&&laneCount17('story')<5){
   const order=[3,0,2,4,5],next=order.find(j=>!won17(j)),m=laneCurrent17(next,false);
   return {title:'The golden post',text:laneCount17('story')+' of 5 replies. '+m.text,p:m.p}
 }
 return {title,text,p:l.world(x,y,z)}
}
function laneHUD17(){if(home26)return hud26();if(porchRoute26){let dest=porchHUD26();if(dest)return dest}if(roadPin18||isCourt18())return streetHUD18();
 const m=route17<0?null:laneCurrent17(),k=m&&seekSecret17?'secret':'story',n=laneCount17(k);
 $('taskName').textContent=m?m.title:n===6?'Lane secrets':'Finch Lane';
 const a=!m&&n===6?laneCount17('secret'):n;
 $('taskNow').textContent=a+'/6';$('progress').style.width=100*a/6+'%';
 return m&&player.distanceToSquared(m.p)>21?m.p:null
}
function follow17(i,secret){
 if(race13)return;roadPin18=0;
 if(isCourt18()){air18(false,()=>follow17(i,secret));return}
 if(underMode!==6){
  if(story13&&!stats.escape13)return denied13(lockReason13('laneFront',0));
  if(story13&&!stats.walked17){frontMat17();return}
  goLane17()
 }
 if(waiting18&&!built17){afterLoad18=()=>follow17(i,secret);return}
 route17=i;seekSecret17=!!secret;pick17=i;const m=laneCurrent17();
 toast(m.title,m.text,6,4.2)
}
function seekLaneTask17(task){
 let j=laneCards17.indexOf(task);
 if(done(task)){toast('Already complete!',task[0]);return}
 follow17(j>>1,j%2)
}
function laneTaskMenu17(){if(isCourt18())return courtMenu18();
 let m=laneCurrent17(),i=route17>=0?route17:here17();
 return '<section class="quest13"><small>FINCH LANE  •  '+laneCount17('story')+'/6 STORIES  •  '+laneCount17('secret')+'/6 SECRETS</small><strong>'+safe16(m.title)+'</strong><p>'+safe16(m.text)+'</p><div><button class="bagButton16" data-act="pocket16">'+draw16('bag')+'Pockets</button><button data-act="gnav6">'+icon('pin')+'Street map</button><button class="read13" data-act="'+(route17>=0?'laneOff':'laneGo'+i)+'">'+(route17>=0?'Hide route':'Show route')+'</button></div></section>'
}
function laneGuide17(){if(isCourt18())return courtGuide18();
 const out=underMode===6,canGo=!story13||stats.walked17,i=pick17>=0?pick17:out?route17>=0?route17:here17():1;
 const m=out?laneCurrent17(i):{title:i===1?'Finch Lane':layouts17[i][5],text:i!==1?laneNotes17[i][0]:!canGo?'After the bedroom, try the double doors downstairs.':'June’s red mailbox is waiting at No. 27.'};
 const card=(j)=>'<button class="lot17'+(j===i?' picked17':'')+'" data-act="lanePick'+j+'" style="--tint:'+['#ffd89e','#ffc4b1','#aff3cd','#acf0fb','#dbcbff','#fff49f'][j]+'">'+
  '<span>'+(j===5?'★':layouts17[j][0])+'</span>'+(j===0||j===3||j===4?doorMark26():'')+draw16(faces17[j])+'<b>'+addresses17[j]+'</b><em>'+(won17(j)?'✓':'')+(won17(j,'secret')?'✦':'')+'</em></button>';
 const pin=out?'<i class="here17" style="left:'+clamp((player.x-5524)/9.52,1,99)+'%;top:'+clamp((player.z-5744)/5.12,1,99)+'%;transform:translate(-50%,-50%) rotate('+yaw+'rad)">▲</i>':'';
 const top='<div class="map17">'+[0,1,2].map(card).join('')+'<div class="road17"><b>FINCH LANE</b></div>'+[3,4,5].map(card).join('')+pin+'</div>';
 const b=(k,t,c='')=>'<button class="'+c+'" data-act="lane'+k+'">'+t+'</button>';
 return '<div class="fold17">'+top+'<div class="slip17"><small>✓ '+laneCount17('story')+'/6 stories &nbsp; ✦ '+laneCount17('secret')+'/6 secrets</small><strong>'+safe16(m.title)+'</strong><p>'+safe16(m.text)+'</p><div class="acts17">'+
 (out||canGo?'<button data-act="courtWalk" class="east18">Buttercup Court →</button>':'')+(stats.courtSeen18?'<button data-act="courtAir" class="fly17">'+draw16('plane')+'Fly to Court</button>':'')+
 (out?residenceButton26(layouts17[i][0])+(route17===i?b('Off','Hide route','on17'):b('Go'+i,'Show route','on17'))+(won17(3)?b('Fly'+i,draw16('plane')+'Fly here','fly17'):'')+(!race13?b('Night',night?'☀ Daytime':'☾ Nightfall'):'')+b('Home','Home • 27'):canGo?b('Door','Step outside','on17'):b('Front','To front door','on17'))+'</div></div></div>'
}
function frontMat17(){
 shift8(0,V(0,-48,213.4),pi);pitch=.08;cameraStep(.01,true);toast('The front door','Use the handle to step outside.',4,3.7)
}
function laneAction17(a,j){
 if(!a.startsWith('lane'))return false;
 if(a.startsWith('lanePick')){pick17=j;openMenu(5);return true}
 if(a==='laneNight'){setHour46(night?11:0);frameLane17(0);save();openMenu(5);return true}
 resume();
 if(a==='laneDoor'){let picked=pick17;goLane17();if(picked>=0&&picked!==1)follow17(picked,false)}
 else if(a==='laneFront')frontMat17();
 else if(a==='laneOff')route17=-1;
 else if(a==='laneHome')toHouse17();
 else if(a.startsWith('laneGo'))follow17(j,won17(j)&&!won17(j,'secret'));
 else if(a.startsWith('laneFly')&&won17(3)&&underMode===6){
   const [,x,s]=layouts17[j];
   warp(6000+x,.09,6000+s*86,s>0?pi:0);pitch=.095;lookTime=2.9;enterAt8=time;
   spark(player,28,0xffcc3d,8);sfx('chirp:whistle');stepLane17(0);cameraStep(.01,true);
   toast('Special delivery',addresses17[j],5,2);save()
 }
 return true
}

function* batch18(obj,room=false,tile=0,air34=false){
 obj.updateWorldMatrix(true,true);let inv=obj.matrixWorld.clone().invert(),parts=new Map(),res=new T.Group(),color=new T.Color(),tint10=new T.Color(),nv=V(),pv=V(),normal=new T.Matrix3(),tr=new T.Matrix4();let seq=0;
 obj.traverse(m=>{
  if(!m.isMesh)return;
  curve27(m,tile>0?true:'far');
  let mat=m.material, geo=m.geometry;
  let basic=mat.isMeshBasicMaterial, map=mat.map||mat.transparent||mat.side!==T.FrontSide||Array.isArray(mat),cast=room&&!basic&&!mat.transparent&&!geo.isPlaneGeometry&&geo.type!=='PlaneGeometry'&&m.getWorldPosition(v2).y<40;
  let k=(map?mat.uuid:(basic?'B':'L'))+(cast?'s':'n');
  if(!parts.has(k))parts.set(k,{arr:[],p:0,n:0,material:map?mat:basic?new T.MeshBasicMaterial({vertexColors:true}):new T.MeshLambertMaterial({vertexColors:true}),cast});
  const b=parts.get(k);b.arr.push(m);b.p+=geo.attributes.position.count;b.n+=geo.index?geo.index.count:geo.attributes.position.count
 });
 for(const family of parts.values())for(const b of tileMeshes11(family,tile,air34)){
  let extra=0,head=0;
  if(tile>=74&&b.n>2300){
   let near=[],fixed=[];
   for(const o of b.arr){
    const g=o.geometry,a=g.userData.low27;
    if(a&&g.parameters===undefined){near.push(o);head+=g.index.count;extra+=a.length}else fixed.push(o)
   }
   if(head>1000)b.arr=near.concat(fixed);else extra=head=0
  }
  const p=new Float32Array(b.p*3),n=new Float32Array(b.p*3),u=b.material.map?new Float32Array(b.p*2):null,c=new Float32Array(b.p*3),idx=b.p>65534?new Uint32Array(b.n+extra):new Uint16Array(b.n+extra);let j=0,k=0,far=b.n;
  for(const m of b.arr){if((seq++&15)===0)yield;
   if(extra&&m.geometry.userData.low27){for(let i of m.geometry.userData.low27)idx[far++]=j+i}
   const g=m.geometry,a=g.attributes,mat=m.material,trans=tr.multiplyMatrices(inv,m.matrixWorld);normal.getNormalMatrix(trans);
   for(let i=0;i<(g.index?g.index.count:a.position.count);i++)idx[k++]=j+(g.index?g.index.array[i]:i);
   for(let i=0;i<a.position.count;i++,j++){if(i&&!(i&4095))yield;
    pv.fromBufferAttribute(a.position,i).applyMatrix4(trans);
    if(m.userData.separate37)for(const [dim,value,bias] of m.userData.separate37)if(abs(pv[dim]-value)<.0011)pv[dim]+=bias;
    pv.toArray(p,j*3);
    if(a.normal)nv.fromBufferAttribute(a.normal,i).applyNormalMatrix(normal).toArray(n,j*3);
    if(u&&a.uv){u[j*2]=a.uv.getX(i);u[j*2+1]=a.uv.getY(i)}
    color.copy(mat.color||new T.Color());if(a.color)color.multiply(tint10.fromBufferAttribute(a.color,i));color.toArray(c,j*3)
   }
  }
  let g=new T.BufferGeometry();g.setIndex(new T.BufferAttribute(idx,1));g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('normal',new T.BufferAttribute(n,3));if(b.material.map)g.setAttribute('uv',new T.BufferAttribute(u,2));if(b.material.vertexColors)g.setAttribute('color',new T.BufferAttribute(c,3));
  let m=mesh(res,g,b.material);m.receiveShadow=!!room;m.castShadow=b.cast;g.computeBoundingSphere();
  if(extra){
   g.setDrawRange(0,b.n);
   const origin=V(),start=head,full=b.n,cheap=full-head+extra;
   let distant=false;
   m.onBeforeRender=function(r,scene,cam,geo){
    const {center,radius}=geo.boundingSphere;
    let d=origin.copy(center).applyMatrix4(this.matrixWorld).distanceTo(cam.position)-radius;
    if(!distant&&d>156){distant=true;geo.setDrawRange(start,cheap)}
    else if(distant&&d<135){distant=false;geo.setDrawRange(0,full)}
   }
  }
  // Still in a detached batch. Its street transform may be several frames away.
  if(tile&&!room&&b.n>5300)m.userData.streetTile19=true;
  if(tile&&b.material.vertexColors&&!b.material.map){
   let attr=g.attributes.color;
   for(let a=0;a<attr.count;a++){if(!(a%2048))yield;
     let floor=n[a*3+1],h=p[a*3+1],d=(tile>=60?h:h< -3?h+48:h),l=(.89+.11*clamp((d-.15)/5,0,1))*(floor<-.55?.82:floor>.5?1.025:1);
     c[a*3]*=l;c[a*3+1]*=l;c[a*3+2]*=.17+.83*l
   }
   if(tile>=60)lightMaterial11(b.material,false)
  }
 }
 return res
}

