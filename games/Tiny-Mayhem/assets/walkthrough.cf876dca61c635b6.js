'use strict';
// Walkthrough — reference scale from the first house
// A standing visitor uses the same floor and stair data as the toys, but
// needs clearance for the full figure. Sample every overlapping grid cell.
// The toy's index only pre-pads obstacles by two units.
const sweep31=new Set();
function roomFor31(x,z,y,height,r,placing){
 if(underMode>=2&&underMode<=4)return NaN;
 if(!underMode&&(abs(x)>150-r||z< -46+r||z>226-r))return NaN;
 const rise=min(3.65,height*.12),toe=rise+.045;
 const flight=walkingFlight10(x,z,y+(placing?rise:0),r);
 const onFlight=flight&&y<=flight.level(x,z)+(placing?height:.01)+rise;
 const path=onFlight?flight:null;
 let ground=path?path.level(x,z):-Infinity;
 sweep31.clear();
 const stride=r>6?1:2;
 for(let a=-1;a<=1;a+=stride)for(let b=-1;b<=1;b+=stride){
   const surface=nearbySurfaces(x+r*a,z+r*b);
   for(const o of surface)sweep31.add(o)
 }
 // Pick a structural floor on mode changes. Don't enlarge a toy where
 // it's standing on a bed or a worktop, or on the wrong side of a slab.
 if(!path)for(const o of sweep31){
   if(o.y2>y+toe||o.y2<=ground||!inside(o,x,z,.009)||o.kind==='step'||o.flight10)continue;
   const w=o.x2-o.x1,d=o.z2-o.z1;
   if(min(w,d)<r*.83)continue;
   if(placing){
     if(!underMode&&abs(o.y2)>.2&&abs(o.y2+48)>.2)continue;
     if(home26&&underMode===6&&abs(o.y2)>.2&&abs(o.y2-52)>.2&&abs(o.y2-104)>.2)continue;
     if(underMode&&min(w,d)<r*1.35)continue
   }
   ground=o.y2
 }
 if(!Number.isFinite(ground)||(!placing&&abs(ground-y)>toe))return NaN;
 if(placing&&ground<y-height*.95)return NaN;
 const top=ground+height;
 for(const o of sweep31){
   if(o.y2<ground+.03||o.y1>top-.03)continue;
   if(path&&(o.flight10===path||path===entryFlight10&&o.kind==='step'))continue;
   const dx=max(0,o.x1-x,x-o.x2),dz=max(0,o.z1-z,z-o.z2);
   if(dx*dx+dz*dz>=r*r)continue;
   // A foot can cross the edge of a landing before the body centre.
   if(path&&o.y2<=path.high+.02&&o.y2<=ground+r*path.h/path.len+.37)continue;
   if(o.y2-ground<=toe)continue;
   return NaN
 }
 return ground
}
function fit31(height,r=height*.167){
 // Look for a clear spot nearby, preferring the current floor and room.
 if(underMode>=2&&underMode<=4)return false;
 const x=player.x,z=player.z,y=player.y;
 for(let ring=0;ring<=15;ring++){
   let steps=ring?ring*6:1;
   for(let j=0;j<steps;j++){
    const angle=tau*j/steps,xx=x+sin(angle)*ring*2.7,zz=z+cos(angle)*ring*2.7;
    const floor=roomFor31(xx,zz,y,height,r,true);
    if(!Number.isFinite(floor))continue;
    player.set(xx,floor,zz);vel.set(0,0,0);grounded=true;groundHeight=floor;return true
   }
 }
 return false
}
function move31(dt,vx,vz,height,r=height*.167,ghost=false,vy=0){
 const x=player.x,z=player.z;
 if(ghost){
   player.x+=vx*dt;player.z+=vz*dt;player.y+=vy*dt;
   grounded=false;vel.set(vx,vy,vz);return hypot(vx,vz)
 }
 if(dt<=0||(!vx&&!vz)){vel.set(0,0,0);return 0}
 const n=max(1,Math.ceil(hypot(vx,vz)*dt/1.12)),dx=vx*dt/n,dz=vz*dt/n;
 for(let j=0;j<n;j++){
   const xx=player.x+dx,zz=player.z+dz;
   let y=roomFor31(xx,zz,player.y,height,r,false);
   if(Number.isFinite(y)){player.set(xx,y,zz);continue}
   if(dx&&dz){
     // Slide along jambs and furniture instead of sticking on contact.
     y=roomFor31(xx,player.z,player.y,height,r,false);
     if(Number.isFinite(y)){player.set(xx,y,player.z);continue}
     y=roomFor31(player.x,zz,player.y,height,r,false);
     if(Number.isFinite(y)){player.set(player.x,y,zz);continue}
   }
   break
 }
 vel.set((player.x-x)/dt,0,(player.z-z)/dt);grounded=true;groundHeight=player.y;
 return hypot(vel.x,vel.z)
}

// Reference walks start on the floor, not at the toy map's shelves, sofas or counters.
// Columns are ID, label, group, world layer, world XYZ and heading. Layers 6 and 7
// both use the street renderer. A ninth field selects a separately baked interior.
function destinations31(){
 const home='Original house',yard='Backyard',lane='Finch Lane',court='Buttercup Court',tiny='Toy passages';
 const a=[
  ['rail32','Gallery rail','Scale checks',0,20,0,66.7,1.96],
  ['door32','Cellar door','Scale checks',0,21,-48,109,-1.32],
  ['counter32','Sink counter','Scale checks',0,104,-48,67,1.27],
  ['line32','Lineup floor','Scale checks',0,0,-48,173,0],
  ['boots32','Rain boots','Scale checks',6,5975,0,5845,-.12],
  ['hangar32','Hangar','Scale checks',6,5758,.24,6151,pi],
  ['porch32','Bell’s porch','Scale checks',6,5635.1,5.82,5840.7,-.275],
  ['bench33','Bell’s workbench','Scale checks',6,5748,.16,5779,-.30],
  ['glass33','Glasshouse arch','Scale checks',6,6240,0,5871,-.12],
  ['velvet33','Velvet veranda','Scale checks',6,5988,14.6,6177,2.56],
  ['deck33','Pool chairs','Scale checks',5,2864,0,3012,2.80],
  ['patio33','Patio door','Scale checks',5,2993,.25,3176,3.01],
  ['bedroom','Pilot’s room',home,0,0,0,29,0],
  ['gallery','Upstairs gallery',home,0,8,0,61,-2.85],
  ['observatory','Observatory',home,0,-120,0,34,0],
  ['music','Music room',home,0,-68,0,34,0],
  ['library','Library',home,0,55,0,35,.13],
  ['nursery','Nursery',home,0,113,0,34,0],
  ['entry','Grand entry',home,0,0,-48,194,0],
  ['living','Living room',home,0,-69,-48,131,-2.35],
  ['kitchen','Kitchen',home,0,69,-48,88,.99],
  ['dining','Dining room',home,0,62,-48,173,2.05],
  ['bath','Bathroom',home,0,-117,-48,84,-.22],
  ['laundry','Laundry',home,0,-66,-48,82,0],
  ['yard','Back patio',yard,5,3000,0,3151,0],
  ['pool','Poolside',yard,5,2866,0,3012,-.33],
  ['garden','Garden',yard,5,3153,0,3013,-.70],
  ['treehouse','Treehouse deck',yard,5,3073,68,2862,0],
  ['finch','Finch Lane',lane,6,6000,.09,5917,pi/2],
  ['house25','Bell’s house',lane,6,6000,0,6086,0,25],
  ['loft','Bell’s sewing loft',lane,6,6060,52,6061,1.79,25],
  ['house26','Aviator’s house',lane,6,6000,0,6086,0,26],
  ['court34','Airship gallery',lane,6,5973,52,6049,2.37,26],
  ['bench34','Finch’s flight bag',lane,6,5904,0,5993.4,pi,26],
  ['coast34','Gull Rock',lane,6,5891,52,5996.5,3.75,26],
  ['cinema','Iris’s cinema',lane,6,6000,0,6109,pi],
  ['b37porch','Bell’s washhouse',lane,6,6020,.12,5886,0,25],
  ['garden25','The quilt garden',lane,6,6020,.12,5857,0,25],
  ['garden26','Kite meadow',lane,6,6000,.12,5857,0,26],
  ['garden28','Firefly arbor',lane,6,5973,.12,5857,0,28],
  ['attic37','Puppet studio',lane,6,5951,104.06,6094,-pi/2,28],
  ['vel36','Velvet House',lane,6,6000,0,6108,0,28],
  ['stage36','The dress circle',lane,6,5947,52,6093,-1.25,28],
  ['owl36','Shadow parlor',lane,6,5943,0,6069,-pi/2,28],
  ['glass','Glasshouse',lane,6,6240,.22,5832,0],
  ['park','Finch Park',lane,6,6316,0,6115,pi],
  ['court','Buttercup Court',court,7,7119,.09,6080,pi/2]
 ];
 // Derive door IDs from this visit's layout. A public garden has no indoor shell.
 const plan=stats.plan18?.slots;
 addresses28.forEach(([fallback],i)=>{
   const role=plan?plan[i]?.role:fallback,name=family26[role]?.[0];
   if(name)a.push(['house'+(31+i),name,court,7,6000,0,6086,0,31+i])
 });
 for(const [n,x,z,r] of [[12,816,854,0],[17,675,790,-pi/2],[21,674,917,-pi/2],[24,964,803,pi/2],
   [0,639,683,0],[10,794,685,0],[4,955,675,0],[2,784,596,0],[25,820,1412,0],[26,719,1345,-pi/2],
   [27,922,1345,pi/2],[28,820,1240,0],[29,922,1170,pi/2]]){
   a.push(['cell'+n,roomTitles[n],n<25?'Basement':'Facility',1,x,0,z,r])
 }
 a.push(['duct','Air ducts',tiny,2,1353,0,613,pi/2],['wall','Inside the walls',tiny,3,1593,0,613,pi/2],
  ['drain','The outfall',tiny,4,1814,0,620,pi/2]);
 return a
}
function travelList31(){return destinations31().map(row=>row.slice(0,3))}
function travel31(id,arrived){
 if(!tour31||waiting18||job18||story13||race13)return false;
 const row=destinations31().find(d=>d[0]===id);if(!row)return false;
 const [,,,layer,x,y,z,a,num]=row,to=layer===7,street=layer>=6;
 if(to&&!stats.plan18)stats.plan18=plan18();
 const visit=num?residence26(num):null;
 if(num&&!visit)return false;
 if(active)cancelTrial();
 mailRun=null;pending8=false;chosen11=null;cellarTarget=tubeTarget8=-1;
 if(underMode===6)humansReset18();
 fresh26();
 const arrive=()=>{
   warp(x,y+.04,z,a);
   pitch=-.09;lookTime=3;enterAt8=time;springUntil=0;bugGrace=5;
   if(arrived)arrived(id);
   cameraStep(.01,true)
 };
 if(street){
   const hadStreet=underMode===6;
   if(hadStreet&&(num?home26?.num===num:!home26&&court18===to)){
     arrive();streetTick19(.001);frameLane17(0);return true
   }
   // Keep the existing load screen through GPU submission, including when
   // going directly from one house to a second house on another street.
   setDepth8(6);
   camera.near=visit?.41:.225;camera.far=visit?610:1350;camera.updateProjectionMatrix();
   for(const o of [ash8,lamp8,toolLight8,...lampPools])if(o)o.visible=false;
   afterLoad18=arrive;
   startLoad18(to&&!visit,!hadStreet||!!visit||!!home26,visit);
   return true
 }
 if(layer===1)prepCellar(cellarCell(V(x,y,z)));
 else if(layer===5)growYard11();
 else if(layer){makeDeepMats();buildTube8(layer);ventStart=-1;ventFloor=0}
 setDepth8(layer);
 if(layer===1)lastCell=cellarCell(V(x,y,z));
 if(layer===5){
   yardRoot11.visible=true;camera.near=.225;camera.far=1030;camera.updateProjectionMatrix();
   for(const o of [ash8,lamp8,toolLight8,...lampPools])if(o)o.visible=false
 }
 arrive();
 if(layer)deepFrame8(0);else houseDraw(time,0);
 return true
}

// Two fixed world marks, taken from the actual rendered scene, in game units.
// Ray queries happen on explicit taps only. Projecting two positions costs no draw calls.
function createRuler31(excludeArray,unitsPerMeter=scale30.metre){
 const ink='#101D3B',star='#FFCA08',aqua='#14E4FF',cream='#FFF1D6';
 const root=document.createElementNS('http://www.w3.org/2000/svg','svg');
 root.setAttribute('aria-hidden','true');
 root.style.cssText='display:none;position:fixed;inset:0;width:100%;height:100%;overflow:hidden;z-index:14;pointer-events:none;font-family:Lilita,Nun,sans-serif;font-weight:400;';
 const tip=(letter,col)=>'<g><circle r="4.3" stroke="'+ink+'" stroke-width="2" fill="'+col+'"/><g><circle r="10" fill="'+col+'" stroke="'+ink+'" stroke-width="2.4"/><text text-anchor="middle" y="4.5" fill="'+ink+'" font-size="14">'+letter+'</text></g></g>';
 root.innerHTML='<g fill="none" stroke-linecap="round"><path stroke="'+ink+'" stroke-width="5"/><path stroke="'+aqua+'" stroke-width="2.4" stroke-dasharray="6 5"/></g>'+tip('A',star)+tip('B',aqua)+
  '<g><rect x="-42" y="-14" width="84" height="28" rx="14" fill="'+ink+'" stroke="'+cream+'" stroke-width="2"/><text y="5" font-size="16" text-anchor="middle" fill="'+cream+'"/></g>';
 document.body.appendChild(root);
 const [line,pa,pb,tag]=root.children,points=[],ray=new T.Raycaster(),center=new T.Vector2(0,0);
 const va=new T.Vector4(),vb=new T.Vector4(),vp=new T.Matrix4();
 function reset(){points.length=0;root.style.display='none'}
 function mark(){
  // camera and object matrices belong to the last completed render. Ignore
  // particles, the tester's body, shadow quads, sky and translucent HUD effects.
  camera.updateMatrixWorld();
  ray.near=camera.near;ray.far=camera.far;ray.layers.mask=camera.layers.mask;ray.setFromCamera(center,camera);
  const meshes=[];
  function scan(o){
   if(!o.visible||excludeArray.includes(o))return;
   if(o.isMesh){
    const m=o.material;
    if(m&&m.visible!==false&&m.depthWrite!==false&&m.opacity!==0)meshes.push(o)
   }
   for(const child of o.children)scan(child)
  }
  scan(scene);
  const hits=ray.intersectObjects(meshes,false);
  if(!hits.length)return false;
  const p=hits[0].point;
  if(points.length===1&&points[0].distanceToSquared(p)<.0001)return false;
  if(points.length===2)reset();
  points.push(p.clone());
  if(points.length===2){
   const d=points[0].distanceTo(p)/unitsPerMeter;
   tag.lastElementChild.textContent=d<.1?(d*100).toFixed(1)+' cm':d<1?Math.round(d*100)+' cm':d.toFixed(d<100?2:1)+' m'
  }
  update();return true
 }
 const move=(o,x,y)=>o.setAttribute('transform','translate('+x.toFixed(1)+' '+y.toFixed(1)+')');
 function update(){
  if(!points.length)return;
  const w=innerWidth,h=innerHeight;
  vp.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
  va.copy(points[0]).applyMatrix4(vp);
  vb.copy(points[1]||points[0]).applyMatrix4(vp);
  // Clip the segment in homogeneous space. Turning away from a pin must
  // never mirror it across the screen, even when the camera passes it.
  let lo=0,hi=1;
  for(let axis of ['x','y','z'])for(let sign of [1,-1]){
   const a=va.w+sign*va[axis],b=vb.w+sign*vb[axis];
   if(a<0&&b<0){root.style.display='none';return}
   if(a<0)lo=Math.max(lo,a/(a-b));else if(b<0)hi=Math.min(hi,a/(a-b))
  }
  if(lo>hi){root.style.display='none';return}
  const screen=(q,t,L)=>L*(.5+.5*((1-t)*va[q]+t*vb[q])/((1-t)*va.w+t*vb.w)*(q==='y'?-1:1));
  const x=screen('x',lo,w),y=screen('y',lo,h),u=screen('x',hi,w),v=screen('y',hi,h);
  const pair=points.length===2,dx=u-x,dy=v-y,len=Math.hypot(dx,dy);
  const nx=len>.5?dx/len:1,ny=len>.5?dy/len:0;
  const limit=(v,min,max)=>Math.min(max,Math.max(min,v));
  function pin(o,x,y,k,on){
   o.style.display=on?'':'none';
   if(on){
    move(o,x,y);
    move(o.lastElementChild,limit(x+k*nx*22,15,w-15)-x,limit(y+k*ny*22,15,h-15)-y)
   }
  }
  pin(pa,x,y,-1,lo===0);pin(pb,u,v,1,pair&&hi===1);
  line.style.display=tag.style.display=pair?'':'none';
  if(pair){
   const path='M'+x.toFixed(1)+' '+y.toFixed(1)+'L'+u.toFixed(1)+' '+v.toFixed(1);
   for(const edge of line.children)edge.setAttribute('d',path);
   // Stand clear of the crosshair and keep the readout on the canvas.
   let cx=(x+u)*.5,cy=(y+v)*.5;
   if(Math.abs(dx)>=Math.abs(dy))cy+=cy>h*.65?-36:36;
   else cx+=cx>w*.58?-59:59;
   move(tag,limit(cx,51,w-51),limit(cy,25,h-25))
  }
  root.style.display='block'
 }
 return {mark,reset,update,get count(){return points.length}}
}

// Fixed calibration shared with the build tools, NPCs and furniture.
const measure31=Object.freeze({
 metre:scale30.metre,cm:scale30.adult,height:scale30.cm(scale30.adult),
 astro:scale30.astro,hat:25.31,eye:21.472
});
let visit31=null;
function makeVisit31(){
 const F=measure31,standard=30.96,person=group(scene),bench=group(scene),
  stride={cycle:0,speed:0,stage:0,dist:0,wave:0,focus:V(),grab:false},
  ruler=createRuler31([person,hero,bench],F.metre),bodyAt=V(),toyAt=V(),spawnAt=V(),floorPt=V(),aim=V(),trail=V(),
  tools=document.createElement('div');
 let cm=F.cm,size=F.height/scale30.adultRig,eye=size*F.eye,tall=size*F.hat,rad=tall*.164,
  mode='body',air=false,marking=false,comparing=true,panel='',lift=0,range=34,
  toySpeed=0,heading=0,headingDown=-.18,ready=false,poseAt=0,facing=pi,
  destination='bedroom',lastLabel='',flashID,airJump31=true,weight=0;
 const tiny=()=>underMode>1&&underMode<5;
 let who32=0,style32=1,zoom32=1.13,rig,details32,gridOn32=false,zooming32=false,adult32=F.cm,kid32=scale30.child;
 const avatars32=['Mabel','Rory','Kit'],sizes32=()=>who32===2?[105,115,125,scale30.child,140]:[141,155,scale30.adult,165,172];
 const picture={
  grid:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18M15 3v18M3 9h18M3 15h18"/>',
  duo:'<circle cx="8" cy="7" r="3.6"/><path d="M1 20v-1a7 6 0 0 1 14 0v1ZM15 4a3 3 0 1 1 0 6m3 4q5 1 5 6h-4"/>',
  zoom:'<circle cx="10" cy="10" r="7"/><path d="M15 15l6 6M6.5 10h7m-3.5-3.5v7"/>',
  trim:'<path d="M3 20v-9l9-8 9 8v9zM9 20v-7h6v7"/>',
  undo:'<path d="M9 4 3 10l6 6m-5-6h10a6 6 0 1 1 0 12"/>',
  edit:'<path d="M2 15v7h7L22 9 15 2zM12 5l7 7M3 15l6 6"/>',
  map:'<path d="M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16M15 5v16"/>',
  body:'<circle cx="12" cy="4.6" r="2.6"/><path d="M5 8.5l7 1.6 7-1.6m-7 1.6v4L8 21m4-7 4 7" stroke-width="2.7"/>',
  eye:'<path d="M1.8 12Q12-3.2 22.2 12Q12 27.2 1.8 12Z"/><circle cx="12" cy="12" r="3.1"/>',
  toy:'<rect x="3" y="6" width="18" height="14" rx="5"/><path d="M12 6V2m-2 0h4m-6 9v2m8-2v2m-6 3h4"/>',
  rule:'<path d="M2 15L15 2l7 7L9 22ZM6 11l3 3m0-6 2 2m1-5 3 3"/>',
  settings:'<path d="M3 6h5m4 0h9M3 17h9m4 0h5"/><circle cx="10" cy="6" r="2.7"/><circle cx="14" cy="17" r="2.7"/>',
  up:'<path d="M12 21V4m-7 7 7-7 7 7" stroke-width="3.1"/>',
  down:'<path d="M12 3v17M5 13l7 7 7-7" stroke-width="3.1"/>',
  fly:'<path d="M3 9l18-6-6 18-4-8zM21 3 11 13"/>',
  shoe:'<path d="M3 10V4h7l1 5 5 4 4 1q2 0 2 4v2H3zm0 7h18M10 11l3-2m0 4 2-1"/>',
  x:'<path d="M5 5l14 14M19 5 5 19"/>',plus:'<path d="M4 12h16M12 4v16"/>',minus:'<path d="M4 12h16"/>',
  reset:'<path d="M4 11a8 8 0 1 1 2 7M4 4v7h7"/>',full:'<path d="M8 3H3v5m13-5h5v5M8 21H3v-5m13 5h5v-5"/>',
  exit:'<path d="M11 4H4v16h7m-2-8h12m-5-5 5 5-5 5"/>',pin:'<path d="M12 22S4 14 4 9a8 8 0 1 1 16 0c0 5-8 13-8 13Z"/><circle cx="12" cy="9" r="2.8"/>'
 };
 const ic=k=>'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" stroke="currentColor" stroke-width="2.15" stroke-linejoin="round" stroke-linecap="round">'+picture[k]+'</svg>';
 const btn=(k,n,svg=k,extra='')=>'<button type="button" data-tour="'+k+'" title="'+n+'" aria-label="'+n+'">'+(svg?ic(svg):'')+extra+'</button>';
 const bodyButton=(k,n)=>btn(k,n,k,'<span>'+n+'</span>');
 tools.id='walk31';
 tools.innerHTML='<div id="top31">'+btn('places','Choose a place','map','<span><small id="where31"></small><b id="place31"></b></span>')+
  '<div id="modes31">'+bodyButton('body','Human')+bodyButton('eye','Eyes')+bodyButton('toy','Astro')+'</div>'+
  btn('rule','Measure')+btn('settings','Scale settings')+'</div>'+
  '<div id="quick32">'+btn('duo','Compare people')+btn('grid','25 cm grid')+btn('zoom','Camera distance')+'</div>'+
  '<div id="ab32">'+btn('original','Previous details',null,'Earlier')+btn('sample','Approved details',null,'Current')+'</div>'+
  '<div id="presets31" hidden></div><div id="lens32" hidden>'+btn('near32','Move camera closer','minus')+'<input id="lensInput32" type="range" min="75" max="190" step="1" aria-label="Camera distance">'+btn('far32','Move camera back','plus')+btn('normal32','Reset distance',null,'100%')+btn('lensclose','Close camera control','x')+'</div>'+
  '<div id="refs32" hidden>'+btn('undo','Remove last figure','undo')+btn('sweep','Clear figures','x','<span>Clear</span>')+'</div>'+
  '<div id="flight31">'+btn('rise','Rise','up')+btn('drop','Descend','down')+btn('fly','Fly','fly')+'</div>'+
  '<div id="tape31" hidden><i></i>'+btn('mark','Mark point',null,'Mark A')+btn('clear','Reset measurement','reset')+'</div>'+
  '<div hidden role="status" id="note31"></div><div hidden id="shade31"><section id="panel31" role="dialog" aria-modal="true" aria-labelledby="caption31"></section></div>';
 document.body.classList.add('tour31');document.body.appendChild(tools);
 const button=k=>tools.querySelector('[data-tour="'+k+'"]');
 const flight=button('fly'),upKey=button('rise'),dnKey=button('drop');
  // Measure each design at rest. Hair is included, hats are measured separately.
 const collection32=new Map(),static32=new Map();
 function model32(who,style){
   const key=who*2+style;
   if(collection32.has(key))return collection32.get(key);
   const r=(style?walkModel32:walkModel18)(person,who===2,who===1?1:0),p=r.obj;
   r.pose({cycle:0,speed:0,stage:0,wave:0,focus:V(),grab:false},0);
   p.scale.setScalar(1);p.updateWorldMatrix(true,true);
   const inv=person.matrixWorld.clone().invert(),op=new T.Matrix4(),q=V();
   let head=0,tip=0;
   p.traverseVisible(m=>{
    if(!m.isMesh||m.geometry===flatGeo)return;
    const v=m.geometry.attributes.position;op.multiplyMatrices(inv,m.matrixWorld);
    let hat=false;
    for(let it=m;it&&it!==p;it=it.parent)if(it.name==='headwear')hat=true;
    for(let j=0;j<v.count;j++){
      const y=q.fromBufferAttribute(v,j).applyMatrix4(op).y;
      if(!hat)head=max(head,y);tip=max(tip,y)
    }
   });
   // Detect a future change of crown height before a pose can hide the mismatch.
   if(style&&abs(head-scale30.crown[who])>.04)console.warn('Check the reference height of '+avatars32[who],head);
   // Rig eye coordinates are local to its parent. Movement stays in world units.
   const a={rig:r,head,tip,eye:r.eye24(V()).y,key};collection32.set(key,a);p.visible=false;return a
 }
 function setMeasures32(n){
   cm=n;size=F.metre*n/(100*details32.head);eye=details32.eye*size;tall=details32.tip*size;
   rad=tall*(style32?.14:.164);person.scale.setScalar(size);
 }
 function loadRig32(who,style,n){
   if(rig)rig.obj.visible=false;
   who32=who;style32=style;details32=model32(who,style);
   rig=details32.rig;rig.obj.visible=true;
   setMeasures32(n);
 }
 function adjust32(who,style,n){
   if(tiny()){notify('Select a larger room on the map');return}
   const old=[who32,style32,cm],pos=mode==='toy'?bodyAt:player;
   const target=clamp(Math.round(n),who===2?90:120,who===2?155:205);
   loadRig32(who,style,target);
   if(!(air&&mode!=='toy')&&!Number.isFinite(roomFor31(pos.x,pos.z,pos.y,tall,rad,false))){
     loadRig32(...old);if(panel)menu('');notify('Too tight here · Step into open space or fly');return
   }
   if(who===2)kid32=cm;else adult32=cm;
   pose(weight);cam(0,true);sync();
   if(panel)updateHeight()
 }
 function height(n){adjust32(who32,style32,n)}
 function setZoom32(n){
  zoom32=clamp(Math.round(n),75,190)/100;
  $('lensInput32').value=Math.round(zoom32*100);
  button('normal32').textContent=Math.round(zoom32*100)+'%';
  if(ready){cam(0,true);if(panel)updateHeight()}
 }
 $('lensInput32').addEventListener('input',e=>setZoom32(+e.target.value));
 function sync32(){
   const small=tiny(),ab=!underMode||underMode===6&&!home26&&!isCourt18();
   $('presets31').hidden=!comparing||small||zooming32||marking;
   $('ab32').hidden=!ab;
   $('refs32').hidden=!refs32.length;
   $('lens32').hidden=!zooming32;
   button('duo').hidden=small;
   for(const [k,active] of [['grid',gridOn32],['zoom',zooming32],['original',!sample32],['sample',sample32]]){
    button(k).setAttribute('aria-pressed',String(active))
   }
   const presets=$('presets31'),kids=who32===2;
   if(presets.dataset.kids!==String(kids)){
    presets.dataset.kids=String(kids);
    presets.innerHTML=sizes32().map(n=>btn('cm'+n,n+' cm',null,n)).join('')
   }
   for(const n of sizes32())button('cm'+n).setAttribute('aria-pressed',String(n===cm));
   tools.classList.toggle('taping32',marking);
   tools.classList.toggle('air32',air);
   tools.classList.toggle('limited32',small);
   $('lensInput32').value=Math.round(100*zoom32);
   button('normal32').textContent=Math.round(100*zoom32)+'%'
 }
 function switchSite32(value){
  if(value===sample32)return;
  const street=underMode===6&&!home26&&!isCourt18();
  if(!street&&underMode){notify('Samples are in the main house and on Finch Lane');return}
  clearInput();lift=0;marking=false;zooming32=false;ruler.reset();chooseStructure32(value);
  const done=()=>{
   let moved=false;
   if(mode==='toy'&&!Number.isFinite(roomFor31(bodyAt.x,bodyAt.z,bodyAt.y,tall,rad,false))){
    const keep=player.clone(),speed=vel.clone(),floor=groundHeight,onGround=grounded;player.copy(bodyAt);
    if(fit31(tall,rad)){bodyAt.copy(player);lastWalk.copy(player);moved=true}
    player.copy(keep);vel.copy(speed);grounded=onGround;groundHeight=floor
   }
   if(!air&&mode!=='toy'&&!Number.isFinite(roomFor31(player.x,player.z,player.y,tall,rad,false))){
    air=!fit31(tall,rad);bodyAt.copy(player);lastWalk.copy(player);moved=true
   }
   if(!air&&mode==='toy'){
    if(nearbySurfaces(player.x,player.z).some(o=>inside(o,player.x,player.z,.42)&&o.y1<player.y+1.72&&o.y2>player.y+.1)){
     parkToy(true);player.copy(toyAt);lookAtAdult();moved=true
    }
   }
   for(let i=refs32.length-1;i>=0;i--){
    let r=refs32[i],p=r.obj.position;
    if(!Number.isFinite(roomFor31(p.x,p.z,p.y,r.tall,r.radius,false)))remove32(i)
   }
   sync();pose(0);cam(0,true);
   if(moved)notify('New geometry here · Moved clear');
   else if(!street&&!['rail32','door32'].includes(destination))notify('Compare the gallery rail and cellar door on the map');
   else if(street&&!['boots32','porch32','hangar32'].includes(destination))notify('Compare the rain boots, hangar and Bell’s porch');
  };
  if(street){
    // Fully release the previous street and its spatial index. Re-use
    // the existing covered loader and preserve the viewer and camera.
    endStreet18();afterLoad18=done;startLoad18(false,true,null)
  }else done()
 }
 let grids32=null;
 function makeGrid32(){
   // Ten 25 cm squares high, metre divisions and half-metre ticks.
   const sheet=group(bench),u=F.metre;
   function grid(cols,rows,wall){
    const texture=tex(cols*64,rows*64,g=>{
     const w=cols*64,h=rows*64;
     g.fillStyle='rgba(25,62,102,.08)';g.fillRect(0,0,w,h);
     for(let axis=0;axis<2;axis++)for(let i=0;i<=(axis?rows:cols);i++){
      let j=axis?rows-i:i-cols/2,major=j%4===0;
      g.beginPath();g.moveTo(axis?0:i*64,axis?i*64:0);g.lineTo(axis?w:i*64,axis?i*64:h);
      g.lineWidth=major?6:3;g.strokeStyle=major?'#101d3bb8':'#101d3b88';g.stroke();
      g.lineWidth=major?3:1.35;g.strokeStyle=major?'#38fcff':'#fffeeed9';g.stroke();
     }
     if(wall){
      g.font='bold 25px Nun, sans-serif';g.textBaseline='middle';g.textAlign='center';
      for(let j=2;j<=rows;j+=2)for(let x of [60,w-60]){
       const y=max(22,h-64*j);g.fillStyle='#101d3bed';g.fillRect(x-53,y-19,106,38);
       g.fillStyle=j%4?'#fff1d6':'#45faff';g.fillText((25*j)+' cm',x,y)
      }
     }
    });
    const m=new T.MeshBasicMaterial({map:texture,transparent:true,depthWrite:false,opacity:wall?.83:.68,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
    const plane=mesh(sheet,new T.PlaneGeometry(cols*u/4,rows*u/4),m);
    if(!wall)plane.rotation.x=-pi/2;
    return plane
   }
   return {sheet,wall:grid(16,10,true),base:grid(16,12,false)}
 }
 function gridStep32(){
   if(!gridOn32){if(grids32)grids32.sheet.visible=false;return}
   if(!grids32)grids32=makeGrid32();
   const {sheet,base,wall}=grids32;
   sheet.visible=true;const pt=mabel?bodyAt:player;
   sheet.position.copy(pt);sheet.rotation.y=-yaw;
   base.position.set(0,.17,0);
   const first=mode==='eye'||mode==='body'&&!person.visible;
   wall.position.set(0,1.25*F.metre,first?-F.metre*1.8:-.4);
   if(!mabel)wall.position.z=-3.5;
 }
 function update32(){
   gridStep32();labels32()
 }

  // Freeze visible poses once. All copies of one design share baked meshes.
 const refs32=[],vTag32=V(),deltaTag32=V();
 const labelLive32=document.createElement('span');
 labelLive32.className='flag32 liveTag32';tools.prepend(labelLive32);labelLive32.hidden=true;
 function frozen32(d){
   if(!static32.has(d.key)){
     // A moving visitor must not leave a measured copy mid-stride.
     d.rig.pose({cycle:0,speed:0,stage:0,dist:0,wave:0,focus:V(),grab:false},0);
     d.feet32=[d.rig.heel(-1,V()),d.rig.heel(1,V())];
     const root=d.rig.obj.clone();root.visible=true;
     root.position.set(0,0,0);root.rotation.set(0,0,0);root.scale.setScalar(1);
     const omit=[];root.traverse(o=>{if(!o.visible)omit.push(o)});
     for(const o of omit)o.removeFromParent();
     static32.set(d.key,batch(root))
   }
   return static32.get(d.key).clone()
 }
 function remove32(i){
   const [r]=refs32.splice(i,1);r.obj.removeFromParent();r.flag.remove()
 }
 function clearRefs32(){while(refs32.length)remove32(refs32.length-1);labelLive32.hidden=true}
 function specs32(who,style,cm){
   const d=model32(who,style),k=cm*F.metre/(100*d.head);
   return {d,who,style,cm,k,tall:k*d.tip,radius:k*d.tip*(style?.14:.164)}
 }
 function anchor32(p,s,dir){
   const obj=frozen32(s.d);
   obj.position.copy(p);obj.scale.setScalar(s.k);obj.rotation.y=dir;bench.add(obj);
   const flag=document.createElement('span');flag.className='flag32';tools.prepend(flag);flag.hidden=true;
   const feet=s.d.feet32.map(f=>f.clone().multiplyScalar(s.k).applyQuaternion(obj.quaternion).add(p));
   refs32.push({...s,obj,feet,flag});return obj
 }
 function compare32(k){
   if(tiny()||waiting18)return;
   if(air){notify('Land before placing people');return}
   const line=k==='line32',single=k==='place32',duo=k==='pair32';
   if(single&&refs32.length>=5){notify('Five copies placed · Clear or undo one');return}
   if(mode!=='body')view('body');
   const at=player.clone(),rot=yaw,orig=specs32(who32,style32,cm);
   function pt(d,s){
    const x=at.x+d*cos(rot),z=at.z+d*sin(rot);
    const h=roomFor31(x,z,at.y,s.tall,s.radius,false);
    if(!Number.isFinite(h)||abs(h-at.y)>.36)return null;
    if(single&&refs32.some(r=>r.obj.position.distanceTo(V(x,h,z))<r.radius+s.radius+.7))return null;
    if(d){
      aim.copy(at);aim.y+=s.tall*.49;trail.set(Math.sign(d)*cos(rot),0,Math.sign(d)*sin(rot));
      if(roomHit(aim,trail,abs(d)+.1,null,true)<abs(d))return null
    }
    return V(x,h,z)
   }
   function free(msg){notify(msg||'More room needed · Try Lineup floor on the map',3500)}
   const spacing=who32===2?11.8:style32?12.8:14.35;
   if(!pt(0,orig))return free('Step clear of the other figures first');
   if(line){
    const sizes=sizes32(),test=sizes.map(n=>specs32(who32,style32,n));
    let pts;
    for(const gap of [spacing,spacing*.93,spacing*.86]){
     let row=test.map((s,i)=>pt((i-2)*gap,s));
     if(row.every(Boolean)){pts=row;break}
    }
    if(!pts)return free();
    clearRefs32();height(sizes[2]);
    pts.forEach((p,i)=>{if(i!==2)anchor32(p,test[i],-rot)});
    setZoom32(max(zoom32*100,camera.aspect<1?190:130));
   }else{
    const other=single?orig:specs32(who32,1-style32,cm);
    let off;
    for(let gap of [14.8,13.4,12.25,11.3])for(let sign of [1,-1]){
     if(!off&&gap>orig.radius+other.radius+.45)off=pt(sign*gap,other)
    }
    if(!off)return free();
    if(duo){clearRefs32();anchor32(off,other,-rot)}
    else{anchor32(at,orig,facing);player.copy(off);bodyAt.copy(off);lastWalk.copy(off);groundHeight=off.y}
   }
   clearInput();if(!single)facing=-rot;
   weight=0;stride.speed=0;stride.cycle=0;vel.set(0,0,0);pose(0);cam(0,true);sync()
 }
 function labels32(){
   if(!refs32.length){labelLive32.hidden=true;return}
   const near=mode==='toy'?toyAt:player;
   function tag(o,pt,ht,name,visible){
    o.hidden=true;if(!visible||pt.distanceTo(near)>159)return;
    vTag32.copy(pt);vTag32.y+=ht+1.38;
    deltaTag32.subVectors(vTag32,camera.position);
    const len=deltaTag32.length();
    if(len<2)return;
    if(time-(o.time32??-2)>.18){
     o.time32=time;o.blocked32=roomHit(camera.position,deltaTag32.normalize(),len+.25,null,true)<len-.27
    }
    if(o.blocked32)return;
    vTag32.project(camera);
    if(abs(vTag32.z)>1||abs(vTag32.x)>.99||abs(vTag32.y)>.99)return;
    const x=(vTag32.x+1)*innerWidth*.5,y=(1-vTag32.y)*innerHeight*.5;
    if(o.textContent!==name)o.textContent=name;
    o.style.transform='translate('+Math.round(x)+'px,'+Math.round(y)+'px) translate(-50%,-100%)';o.hidden=false
   }
   const mixed=refs32.some(r=>r.style!==style32),different=refs32.some(r=>r.who!==who32);
   const title=(w,s,h)=>(different?avatars32[w]+' ':mixed?(s?'New ':'Old '):'')+h;
   tag(labelLive32,bodyAt,tall,title(who32,style32,cm),person.visible);
   for(const r of refs32)tag(r.flag,r.obj.position,r.tall,title(r.who,r.style,r.cm),r.obj.visible);
 }

 function notify(msg,duration=2600){
  const e=$('note31');clearTimeout(flashID);e.textContent=msg;e.hidden=false;
  flashID=setTimeout(()=>{e.hidden=true},duration)
 }
 function sync(){
  for(let k of ['body','eye','toy','rule','fly']){
   button(k).setAttribute('aria-pressed',String(k==='rule'?marking:k==='fly'?air:mode===k))
  }
  upKey.hidden=!(air||mode==='toy');dnKey.hidden=!air;
  upKey.title=air?'Rise':'Jump';upKey.setAttribute('aria-label',upKey.title);
  flight.innerHTML=ic(air?'shoe':'fly')+'<span>'+(air?'Walk':'Fly')+'</span>';
  flight.title=air?'Land and walk':'Fly through walls';flight.setAttribute('aria-label',flight.title);
  $('tape31').hidden=!marking;
  sync32();
  button('mark').textContent=ruler.count===0?'Mark A':ruler.count===1?'Mark B':'New A';
  lastLabel='';label()
 }
 function label(){
  const name=homeArea(player)||'House tour';
  let scale=mode==='toy'?'Astro · 10 cm':Math.round(cm)+' cm';
  let home=home26?.name??(['Home','Below','Vents','Walls','Drain','Yard',isCourt18()?'Buttercup':'Finch'][underMode]||'Tour');
  if(lastLabel!==name){$('where31').textContent=home+'  /  '+scale;$('place31').textContent=lastLabel=name}
 }
  function menu(tab){
  if(waiting18)return;
  clearInput();lift=0;
  const e=$('panel31');$('shade31').hidden=!tab;panel=tab;
  if(!tab){e.replaceChildren();lastFrame=performance.now();canvas.focus({preventScroll:true});return}
  $('note31').hidden=true;
  const map=tab==='places',duo=tab==='duo',help=tab==='help32';
  const title=map?'Choose a place':duo?'Compare people':help?'Tour controls':'Scale lab';
  let out='<header><div><small>TINY MAYHEM &nbsp; / &nbsp; NO SAVES</small><h2 id="caption31">'+title+'</h2></div><div class="icons32">'+(tab==='settings'?btn('help32','Tour controls',null,'?'):'')+btn('close','Close','x')+'</div></header><div class="scroll31">';
  const action=(id,label,icon=null,desc='')=>btn(id,label,icon,'<span>'+label+(desc?'<small>'+desc+'</small>':'')+'</span>');
  const row=(items,c='')=>'<div class="row31 '+c+'">'+items.map(a=>action(...a)).join('')+'</div>';
  if(map){
    let last='';
    for(const [id,name,group] of travelList31()){
     if(last!==group){
      out+=(last?'</div>':'')+'<h3>'+group+'</h3><div class="grid31">';last=group
     }
     out+=btn('go-'+id,name,null,'<span>'+name+'</span>')
    }
    out+='</div>'
  }else if(duo){
    out+='<div class="live32"><span>'+avatars32[who32]+' · '+cm+' cm</span><b>'+refs32.length+' / 5 placed</b></div>'+
      row([['place32','Stand here','pin','Leave a copy at your feet'],['pair32','Both designs','duo','Same height, side by side'],['line32','Height lineup','body','Five heights in a row']],'choices32')+
      '<p>Stand where you want the figure. You’ll step aside when it’s placed. Walk around it or switch to Astro. Copies stay put until you clear them or travel.</p>'+
      row([['toward32','Face camera'],['undo','Undo'],['sweep','Clear all']],'manage31')+
      row([['go-line32','Open floor','trim'],['settings','Change person','settings'],['places','Map','map']],'manage31');
  }else if(help){
    out+='<p>Choose a scene under Scale checks on the map. Current is the live build. Earlier previews the previous gallery, cellar entrance, rain boots, porch and hangar. Other improvements stay in both views.</p>'+
    '<p>Human lets you walk. Eyes uses the model’s eye height. Astro lets you see the person from toy level. Fly passes through walls. The camera pulls in near walls and may switch to eye level in tight spaces.</p>'+
    '<p>The standard adult is 162 cm from sole to crown. Kit uses 130 cm. Allow extra room for hats. Each grid square is 25 cm wide. The upright grid follows the person being tested. Use the ruler to mark two points on actual surfaces.</p>'+
    '<p>Use the two-person icon for a side-by-side test. Stand here leaves a stationary copy. Height lineup works best on the open floor. References clear when you travel.</p>'+
    '<p>Drag left to walk and right to look. In flight use the arrows to rise or descend. On a keyboard, use WASD, Shift to run, 1–3 for views, M for places and P for settings. G toggles flight. Space and Ctrl move up and down.</p>'+
    '<p>B switches buildings, X switches the model, C opens comparisons, N places a copy, V toggles the grid, [ and ] change the camera distance. R toggles the ruler and E places a mark.</p>'+row([['settings','Scale lab','settings'],['places','Map','map'],['exit','End tour','exit']],'manage31')
  }else{
   out+='<section id="scale31"><div class="stats31"><strong>Height</strong>'+btn('smaller','Shorter','minus')+'<b id="height31"></b>'+btn('taller','Taller','plus')+'</div>'+
    '<div class="heightrow32" id="quickHeights32"></div><div class="twins32">'+row([['who0','Mabel'],['who1','Rory'],['who2','Kit']],'radio32')+row([['look1','Refined'],['look0','Classic']],'radio32 style32')+'</div>'+
    '<div class="compare31"><p id="ratio31"></p>'+btn('pin','Pin sizes','pin',comparing?'Hide sizes':'Pin sizes')+'</div></section>'+
    row([['duo','Compare','duo'],['zoom','Camera','zoom'],['grid','Grid','grid']],'manage31 tools32')+
    row([['reset','Reset spot','reset'],['full','Full screen','full'],['exit','End tour','exit']],'manage31');
  }
  e.innerHTML=out+'</div>';e.scrollTop=0;
  if(tab==='settings')updateHeight();
  if(duo&&!refs32.length)for(const k of ['undo','sweep'])e.querySelector('[data-tour="'+k+'"]').disabled=true;
  if(map&&button('go-'+destination))button('go-'+destination).setAttribute('aria-current','location');
  button('close').focus({preventScroll:true})
 }
 function updateHeight(){
  if(!$('height31'))return;
  $('height31').textContent=cm+' cm';
  $('ratio31').textContent=(size*details32.head/F.astro).toFixed(1)+' Astros tall · '+Math.round(tall*100/F.metre)+' cm with hat';
  const el=$('quickHeights32');
  if(el.dataset.who!==String(who32)){
    el.dataset.who=String(who32);
    el.innerHTML=sizes32().map(n=>btn('size'+n,n+' cm',null,n)).join('')
  }
  const set=(k,v)=>$('panel31').querySelector('[data-tour="'+k+'"]').setAttribute('aria-pressed',String(v));
  for(let i=0;i<3;i++)set('who'+i,who32===i);
  for(let i=0;i<2;i++)set('look'+i,style32===i);
  for(let n of sizes32())set('size'+n,cm===n);
  set('grid',gridOn32)
 }
 function use32(k){
   if(/^cm\d+$/.test(k)||/^size\d+$/.test(k)){height(+k.replace(/\D/g,''));return true}
   if(k.startsWith('who')){const n=+k.slice(-1);adjust32(n,style32,n===2?kid32:adult32);return true}
   if(k.startsWith('look')){adjust32(who32,+k.slice(-1),cm);return true}
   switch(k){
    case 'switch32':adjust32(who32,1-style32,cm);notify(style32?'Refined':'Classic');break;
    case 'pin':comparing=!comparing;menu('');sync();break;
    case 'duo':if(tiny()){menu('');notify('Choose a larger space on the map');break}menu(k);break;
    case 'help32':menu(k);break;
    case 'swap32':case 'sample':case 'original':switchSite32(k==='swap32'?!sample32:k==='sample');break;
    case 'grid':if(panel)menu('');gridOn32=!gridOn32;sync();if(gridOn32)notify('Each square is 25 cm');break;
    case 'near32':case 'far32':setZoom32(zoom32*100+(k==='near32'?-10:10));break;
    case 'normal32':setZoom32(100);break;
    case 'lensclose':zooming32=false;sync();break;
    case 'zoom':
     if(mode==='eye')view('body');
     if(panel)menu('');
     zooming32=!zooming32;marking=false;resetMarks();break;
    case 'sweep':case 'undo':
     if(panel)menu('');
     if(k==='sweep')clearRefs32();else if(refs32.length)remove32(refs32.length-1);
     sync();break;
    case 'toward32':menu('');facing=-yaw;break;
    case 'place32':case 'pair32':case 'line32':if(panel)menu('');compare32(k);break;
    default:return false
   }
   return true
 }

 function exit(){
  clearInput();ended13=true;host13?.home(ticket13)
 }
 function resetMarks(){ruler.reset();sync()}
 function actions(key){
  if(waiting18||ended13)return;
  if(use32(key))return;
  switch(key){
   case 'close':menu('');break;
   case 'places':case 'settings':menu(key);break;
   case 'reset':menu('');go(destination);break;
   case 'body':case 'eye':case 'toy':view(key);break;
   case 'rule':zooming32=false;marking=!marking;resetMarks();if(marking)notify('Aim at a surface and mark two points');break;
   case 'mark':if(marking&&!ruler.mark())notify('Aim at a different surface');sync();break;
   case 'clear':resetMarks();break;
   case 'fly':fly();break;
   case 'full':full();break;
   case 'exit':exit();break;
   default:if(key.startsWith('go-')){menu('');go(key.slice(3))}
  }
 }
 tools.addEventListener('click',event=>{
  const key=event.target.closest('button')?.dataset.tour;
  if(key)actions(key);else if(event.target===$('shade31'))menu('')
 });
 for(let b of [upKey,dnKey]){
  b.onpointerdown=e=>{e.preventDefault();e.stopPropagation();b.setPointerCapture(e.pointerId);lift=b===upKey?1:-1;if(!air)jumpQueue=.17};
  b.onpointerup=b.onpointercancel=b.onlostpointercapture=()=>{lift=0}
 }
 const shortcuts={KeyB:'swap32',KeyC:'duo',KeyV:'grid',KeyN:'place32',KeyX:'switch32',BracketLeft:'near32',BracketRight:'far32',Digit1:'body',Digit2:'eye',Digit3:'toy',KeyM:'places',KeyH:'places',KeyP:'settings',KeyG:'fly',KeyF:'full',KeyR:'rule',KeyE:'mark',Backspace:'clear'};
 window.addEventListener('keydown',e=>{
  if(e.metaKey||e.altKey||e.code==='F5'||e.code==='F12')return;
  e.stopImmediatePropagation();
  if(e.code==='Escape'){if(!e.repeat)actions(panel?'close':zooming32?'lensclose':marking?'rule':'settings');return}
  if(panel&&((e.code==='KeyC'&&panel==='duo')||(e.code==='KeyP'&&panel==='settings')||(e.code==='KeyM'&&panel==='places'))){if(!e.repeat)actions('close');return}
  if(panel||waiting18||ended13)return;
  if(shortcuts[e.code]){e.preventDefault();if(!e.repeat)actions(shortcuts[e.code]);return}
  if(e.code==='Space'||e.code.startsWith('Arrow'))e.preventDefault();
  if(e.code==='Space'&&!e.repeat)jumpQueue=.2;
  keys[e.code]=true
 },true);
 window.addEventListener('blur',()=>lift=0);
 // The human remains an actual, full-size 3D model when Astro takes over.
 // Its buffer has one owner for the lifetime of this disposable session.
 // Test the full camera boom as well as the landing. Floors alone can
 // put Astro under a table or behind a stack of bricks during a comparison.
 function parkToy(wide=false){
  let best=-1;toyAt.copy(bodyAt);
  const aspect=camera.aspect,shoulder=aspect>1.05?-.35:0;
  if(wide&&destination==='bedroom'&&abs(bodyAt.x-10.6)<.05&&abs(bodyAt.z-1.1)<.05){
   toyAt.set(20.7,.035,17.1);playerAngle=yaw+pi;return
  }
  place:for(const reach of (wide?[22,18,15,12,8.9]:[9.4,7.9])){
   for(const d of [2.38,-2.38,1.77,-1.77,2.93,-2.93,1.19,-1.19,0,pi]){
    const a=yaw+d,x=bodyAt.x+sin(a)*reach,z=bodyAt.z-cos(a)*reach;
    let y=floorAt(x,bodyAt.y+1.45,z);
    if(!Number.isFinite(y)||abs(y-bodyAt.y)>2.35)continue;
    if(nearbySurfaces(x,z).some(o=>inside(o,x,z,.59)&&o.y1<y+1.86&&o.y2>y+.08))continue;
    aim.copy(bodyAt);aim.y+=1.44;trail.set(sin(a),0,-cos(a));
    if(roomHit(aim,trail,reach+.65,null,true)<reach+.5)continue;
    let score=0;
    if(wide){
     aim.set(x,y+1.78,z);trail.set(sin(a-shoulder)*cos(.275),-sin(.275),-cos(a-shoulder)*cos(.275));
     const behind=min(aspect<.9?6.5:5.75,roomHit(aim,trail,6.9,null,true)-.53);
     score=behind>=4.6?2:behind>=2.5?1:0;
     if(behind>2.5){
      aim.addScaledVector(trail,behind);
      trail.copy(bodyAt);trail.y+=eye;trail.sub(aim);
      const len=trail.length();trail.normalize();
      if(roomHit(aim,trail,len+.5,null,true)>len)score++;
      if(!underMode&&toys.some(o=>{
        let p=o.obj.position;
        return p.y<aim.y+1.78&&p.y+o.h>aim.y-.25&&hypot(aim.x-p.x,aim.z-p.z)<o.r+1.27
      }))score=0
     }
    }
    if(score>best){toyAt.set(x,y+.035,z);best=score}
    if(!wide||score===3)break place
   }
  }
  if(best===-1){toyAt.copy(bodyAt);toyAt.x+=rad*.89;toyAt.z+=.43}
  playerAngle=yaw+pi
 }
 let oldView='body',lastWalk=V(),mabel=true;
 function arrive(id){
  destination=id;
  if(id.endsWith('32'))mode=oldView='body';
  if(id==='bedroom'){
    player.set(10.6,.04,1.1);yaw=.34;pitch=-.13
  }else pitch=-.19;
  if(id==='loft'){player.set(6083.28,52.06,6055.43);yaw=.43}
  if(id.endsWith('34'))pitch=id==='court34'?-.104:id==='bench34'?-.34:-.25;else if(id.endsWith('33'))pitch=id==='deck33'?-.205:-.128;else if(id.endsWith('32'))pitch=({rail32:-.13,door32:-.11,counter32:-.15,line32:-.09,boots32:-.16,hangar32:-.022,porch32:-.061})[id]??-.14;
  if(tiny()){
   if(mabel)oldView=mode;
   mode='toy';mabel=false;toyAt.copy(player);air=false;playerAngle=yaw;
   notify('Toy passage · Astro fits here')
  }else{
   if(!mabel)mode=oldView;
   mabel=true;
   air=!fit31(tall,rad);
   if(air)notify('No standing room · Fly is on');
   bodyAt.copy(player);lastWalk.copy(player);parkToy(mode==='toy');
   facing=id==='bedroom'?-.11:id==='loft'?.52:id==='counter32'?pi:(id.endsWith('32')||id.endsWith('33'))?-yaw:pi-yaw;
   if(mode==='toy'){heading=yaw;headingDown=pitch;player.copy(toyAt);air=false;lookAtAdult()}
  }
  stride.speed=0;stride.cycle=0;weight=toySpeed=0;lift=0;
  vel.set(0,0,0);if(mode!=='toy'){heading=yaw;headingDown=pitch}
  spawnAt.copy(player);range=36;
  sync();pose(0);cam(0,true)
 }
 function go(id){
  clearRefs32();zooming32=false;ruler.reset();clearInput();lift=0;marking=false;$('note31').hidden=true;
  if(!travel31(id,arrive)){sync();notify('Use another stop on the map')}
 }
 function lookAtAdult(){
  yaw=atan2(bodyAt.x-toyAt.x,toyAt.z-bodyAt.z);
  pitch=clamp(atan2(eye*.475,bodyAt.distanceTo(toyAt)+2),.29,.63);playerAngle=yaw;
  if(camera.aspect>1.05)yaw+=.35
 }
 function view(k){
  if(k===mode)return;
  if(k!=='toy'&&tiny()){notify(avatars32[who32]+' won’t fit. Choose a larger space on the map.');return}
  clearInput();vel.set(0,0,0);lift=0;
  if(k==='toy'){
   oldView=mode;heading=yaw;headingDown=pitch;bodyAt.copy(player);
   if(air&&!fit31(tall,rad)){bodyAt.copy(lastWalk);player.copy(bodyAt)}else bodyAt.copy(player);
   air=false;parkToy(true);player.copy(toyAt);lookAtAdult();
   stride.speed=0
  }else if(mode==='toy'){
   toyAt.copy(player);player.copy(bodyAt);
   yaw=heading;pitch=headingDown;air=!fit31(tall,rad);bodyAt.copy(player);
   if(!air)lastWalk.copy(player);
   toySpeed=0
  }
  mode=k;sync();pose(0);cam(0,true)
 }
 function fly(){
  clearInput();lift=0;vel.set(0,0,0);
  if(!air){
   lastWalk.copy(player);air=true;notify(touch?'Fly through walls · Arrows move up and down':'Fly through walls · Space up, Ctrl down')
  }else if(mode==='toy'){
   let floor=floorAt(player.x,player.y+.07,player.z);
   if(!Number.isFinite(floor)||floor< -49||player.y<floor-.3||nearbySurfaces(player.x,player.z).some(o=>inside(o,player.x,player.z,.4)&&o.y2>floor+.1&&o.y1<floor+1.7)){
    player.copy(lastWalk);notify('Back at your last foothold')
   }else player.y=floor+.06;
   air=false;toyAt.copy(player)
  }else{
   if(!fit31(tall,rad)){player.copy(lastWalk);notify('Back at your last standing spot')}
   if(fit31(tall,rad)){air=false;bodyAt.copy(player)}
  }
  sync();cam(0,true)
 }
 function pose(speed){
   const toy=mode==='toy';
   if(toy)toyAt.copy(player);else bodyAt.copy(player);
   if(mabel){
    person.position.copy(bodyAt);person.rotation.y=facing;
    stride.speed=toy||air?0:speed/size;rig.pose(stride,time)
   }
   hero.position.copy(toyAt);hero.rotation.set(0,-playerAngle,0);
   hero.userData.pose(time,toy?toySpeed:0,toy&&!grounded&&!air,0,weapon,false,false,0,toy?vel.y:0,0,'auto','',stride23,0)
 }
 // Clamp through flight to the current scene, preventing accidental jumps
 // into an unloaded world. Use the map to cross those boundaries.
 function limits(){
  if(!underMode){player.clamp(V(-148,-48,-45),V(148,45,225))}
  else if(home26){player.clamp(V(5851,0,home26.court?5876:5708),V(home26.velvet36&&player.y>=52&&abs(player.z-6000)<14?6168:6149,home26.velvet36?153:101,home26.velvet36?6144:6124))}
  else if(underMode===6){const base=isCourt18()?7140:6000;player.clamp(V(base-475,-22,5745),V(base+475,165,6255))}
  else if(underMode===5){player.clamp(V(2670,-40,2670),V(3330,172,3330))}
  else if(underMode===1){
   if(!allRooms10.some(i=>{const [l,t,r,b]=plan9[i];return player.x>=l&&player.x<r&&player.z>=t&&player.z<b}))player.copy(floorPt);
   player.y=clamp(player.y,0,plan9[cellarCell(player)][4]-2)
  }else if(tiny()){player.y=clamp(player.y,-9,8);player.x=clamp(player.x,spawnAt.x-136,spawnAt.x+136);player.z=clamp(player.z,spawnAt.z-154,spawnAt.z+154)}
 }
 function tick(d){
  if(!ready||panel)return;
  if(keys.KeyJ||keys.KeyL)yaw+=(keys.KeyJ?-1:1)*d*2.13;
  if(keys.KeyI||keys.KeyK)pitch=clamp(pitch+(keys.KeyI?1:-1)*d*1.54,-1.4,1.25);
  const toy=mode==='toy',mx=pointer.x+(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0),
   mz=pointer.y+(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0),amount=hypot(mx,mz),boost=pointer.far||keys.ShiftLeft||keys.ShiftRight;
  const run=(air?36:toy?8.7:21.6)*(boost?(air?2.35:toy?1.7:1.55):1)*(underMode>=5&&!home26&&boost?1.43:1);
  const vx=(mx*cos(yaw)+mz*sin(yaw))*run/max(1,amount),vz=(mx*sin(yaw)-mz*cos(yaw))*run/max(1,amount);
  let speed=0;floorPt.copy(player);
  if(air){
   const dy=clamp(lift+(keys.Space?1:0)-(keys.ControlLeft||keys.ControlRight||keys.KeyQ?1:0),-1,1);
   speed=move31(d,vx,vz,tall,rad,true,dy*run*.78)
  }else if(!toy){
   speed=move31(d,vx,vz,tall,rad);
   lastWalk.copy(player);
   if(speed>.12){
    facing+=delta(atan2(vel.x,vel.z)-facing)*(1-Math.exp(-13*d));
    stride.cycle+=d*speed*pi/((who32===2?6.23/.77:7.87)*size)
   }
  }else{
   vel.x=vx;vel.z=vz;
   if(grounded)airJump31=true;
   if(jumpQueue>0&&(grounded||airJump31)){
    if(!grounded)airJump31=false;
    vel.y=grounded?11.7:15.55;grounded=false;jumpQueue=0
   }
   jumpQueue-=d;vel.y=max(-32,vel.y-27*d);canBounce=99;
   moveAndCollide(d,false,false);speed=hypot(vel.x,vel.z)
  }
  if(air||underMode>=5)limits();
  if(toy){
   if(speed>.1)playerAngle+=delta(atan2(vx,-vz)-playerAngle)*(1-Math.exp(-13*d));
   toySpeed=mix(toySpeed,air?0:min(speed/7,1),1-Math.exp(-12*d));stride23+=d*13*toySpeed
  }
  weight=speed;
  if(!underMode)atmosphere(d);
  else if(home26)insideTick26(d);
  else if(underMode===6)streetTick19(d);
  else if(underMode===1&&cellarCell(player)!==lastCell){lastCell=cellarCell(player);prepCellar(lastCell)}
  timeUniform.value=time
 }
 // Camera pivots around the waist in third person. At a narrow wall it
 // moves to the calibrated eye, avoiding a view through the back of the head.
 function cam(d,snap){
  if(!ready)return;
  const toy=mode==='toy',third=mode==='body',base=toy?1.78:standard*.516;
  let show=false;
  aim.copy(player);aim.y+=base;
  const orbit=toy?min(pitch,.275):pitch;
  trail.set(-sin(yaw)*cos(orbit),-sin(orbit),cos(yaw)*cos(orbit));
  const desired=(toy?(camera.aspect<.9?6.5:5.75):standard*(camera.aspect<.88?1.48:1.19))*zoom32;
  const limit=mode==='eye'?0:max(.12,roomHit(aim,trail,desired+1,null,true)-(toy?.53:1.24));
  range=snap?min(limit,desired):min(limit,desired,mix(range,desired,1-Math.exp(-d*9)));
  if(toy){
   camera.position.copy(aim).addScaledVector(trail,range);
   show=mabel;hero.visible=range>1.46;
  }else{
   const mixEye=third?clamp((range/standard-.15)/.32,0,1):0;
   show=third&&range*mixEye>standard*.26;
   camera.position.copy(player);camera.position.y+=mix(eye,base,mixEye);
   camera.position.addScaledVector(trail,range*mixEye);
   hero.visible=true
  }
  person.visible=show;camLen=range;
  camera.rotation.set(pitch,-yaw,0,'YXZ');camera.updateMatrixWorld()
 }
 function framePose(d){
  if(!ready)return;
  pose(weight);cam(d,false);
  if(time-poseAt>.13){label();poseAt=time}
 }
 // Keep contact on finished floors and rugs. Use the existing shadow batch.
 const boot=V();
 function footprints(){
  for(const r of refs32){
   const a=r.obj.rotation.y,k=r.k;
   for(const f of r.feet)blob(f.x+sin(a)*k,r.obj.position.y+.145,f.z+cos(a)*k,4.25*k,6.14*k,a)
  }
  if(mabel&&person.visible&&(!air||mode==='toy')){
   for(const side of [-1,1]){
    rig.heel(side,boot);boot.multiplyScalar(size).applyQuaternion(person.quaternion).add(person.position);
    const y=floorAt(boot.x,boot.y+.32,boot.z);
    if(abs(y-boot.y)<1.4)blob(boot.x+sin(facing)*size,y+.145,boot.z+cos(facing)*size,4.25*size,6.14*size,facing)
   }
  }
  if(hero.visible){
    const {x,y,z}=toyAt,s=floorAt(x,y,z);if(abs(y-s)<5)blob(x,s+.14,z,1.93,1.56)
  }
 }
 function render(){
  update32();if(marking)ruler.update()
 }
 function begin(){
  for(const ring of aero)ring.obj.visible=false;
  loadRig32(0,1,F.cm);ready=true;
  travel31('bedroom',arrive);
  notify(touch?'Tap the map for scale checks':'WASD to walk · M for scale checks',2300)
 }
 return {begin,get test(){return {sample:sample32,who:who32,style:style32,zoom:zoom32,grid:gridOn32,figures:refs32.length,eye,tall,rad,cm}},footprints,step:tick,framePose,camera:cam,render,get view(){return mode},get air(){return air},get height(){return cm},get ruler(){return ruler},get person(){return person},get where(){return destination},go}
}

const samples32=[],rules32=[[],[]];
function buildRails32(draw){
 if(!tour31){draw();return}
 const selected=sample32;
 for(let i=0;i<2;i++){
   sample32=!!i;const start=statics.length,at=allSlabs.length;
   draw();rules32[i]=statics.splice(start);allSlabs.splice(at)
 }
 sample32=selected;const use=rules32[+selected];
 statics.push(...use);allSlabs.push(...use)
}
function chooseStructure32(value){
 if(!tour31||sample32===value)return;
 const old=new Set(rules32[+sample32]);sample32=value;
 for(let list of [platforms,statics,allSlabs]){
   let w=0;for(let k of list)if(!old.has(k))list[w++]=k;
   list.length=w;list.push(...rules32[+value])
 }
 blockedCells.clear();indexSurfaces();
 samples32.forEach((o,i)=>o.visible=i===+value);
 const marker=callouts.find(a=>a.key==='basement');
 if(marker){marker.p.z=marker.sign.position.z=value?75.75:94;marker.sign.visible=false}
}
