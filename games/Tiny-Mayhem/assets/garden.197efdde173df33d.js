'use strict';
const stageTiles11=[],clipper11=new T.Frustum(),clipMatrix11=new T.Matrix4();
function tileBounds19(m){
 if(!m.geometry.boundingBox)m.geometry.computeBoundingBox();
 m.userData.bounds11=m.geometry.boundingBox.clone().applyMatrix4(m.matrixWorld).expandByScalar(.42)
}
function cullRooms11(){
 clipper11.setFromProjectionMatrix(clipMatrix11.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
 if(underMode>0){if(underMode<5)light46.arc.value=0;warmth11.value=underMode>=5?sample46().warm.value:night?.13:1;shaftStrength25.value=.52+.198*detail25()}
 if(home26&&(!waiting18||job18?.ready))visible26(home26);
 forest25.frame();
 for(let m of stageTiles11)if(m.parent?.visible){
  if(m.zone18!=null&&!drivers18[m.zone18].visible)continue;
  if(!m.userData.bounds11){m.updateWorldMatrix(true,false);tileBounds19(m)}
  m.visible=clipper11.intersectsBox(m.userData.bounds11)
 }
}

// Keep each physical toy and its rig intact. Distant copies share one or two
// instanced draws per family: the painted shell and the fixed-color trim.
(()=>{
 const cache=new Map(),solidWhite=0xffffff,ivory=0xfff6dc,red=0xf53f46,orange=0xffbf28,navy=0x1a2340,
   paint=[red,0x1982e5,0xffaa13,0x0fc0a7,0x9351ed,0xf84e92].map(x=>new T.Color(x)),
   ranges={duck:27,rex:34,saucer:34,bot:27,domino:23,brick:24,balloon:24,gift:27,can:28,pin:22,target:31,block:28,ball:34},
   cull=new T.Sphere();
 let root;
 function model(t,k,i){
  const tint=new T.Group(),fixed=new T.Group();
  function rect(x,y,z,w,h,d,c){return cube(c?fixed:tint,x,y,z,w,h,d,c||solidWhite)}
  function oval(x,y,z,w,h,d,c){return mesh(c?fixed:tint,new T.SphereGeometry(1,8,5),c||solidWhite,x,y,z).scale.set(w,h,d)}
  function tube(x,y,z,r,h,c,n=10){return cyl(c?fixed:tint,x,y,z,r,h,c||solidWhite,n)}
  const two=[-1,1];
  switch(t){
   case 'bot':
    rect(0,.75,0,.88,.68,.66);rect(0,1.36,0,1.13,.72,.9);rect(0,1.35,.442,.92,.5,.12,navy);rect(0,.73,.33,.62,.35,.035,ivory);
    rect(0,1.81,0,.38,.19,.11,orange);
    for(let s of two){rect(s*.26,.22,0,.438,.43,.64,navy);rect(s*.55,.65,0,.23,.52,.22);rect(s*.2,1.38,.508,.12,.23,.017,0x6afcff)}
    break;
   case 'duck':
    oval(0,.52,-.05,.76,.53,.84,0xffd729);oval(0,1.06,.285,.558,.55,.55,0xffd729);
    oval(0,.97,.779,.32,.1,.23,0xff721c);for(let s of two)rect(s*.34,1.2,.71,.14,.16,.14,navy);
    break;
   case 'rex':
    oval(0,1,-.05,.72,.72,.65,0xff8421);rect(0,2,.38,1.39,.96,1.16,0xff8421);
    rect(0,1.69,.74,1.2,.28,.75,0xffdc81);oval(0,.92,-.76,.24,.26,.66,0xff8421);
    for(let s of two){rect(s*.38,.29,0,.51,.57,.83,0xce3f1c);rect(s*.32,2.14,.97,.18,.21,.08,navy)}
    break;
   case 'saucer':
    tube(0,.4,0,1.24,.33,0x7043de,14);tube(0,.52,0,1.245,.12,ivory,14);
    oval(0,1,0,.51,.49,.45,0x67f7dd);rect(0,1,.41,.62,.19,.05,navy);break;
   case 'brick':
    rect(0,.5,0,2.39,.99,1.19);
    for(let s of two)for(let j=0;j<4;j++)tube(j*.6-.9,1.09,s*.3,.19,.2,0,6);
    break;
   case 'domino':
    rect(0,1,0,.95,2,.354);rect(0,1,0,.79,.053,.377,navy);
    for(let j=0;j<2;j++)for(let s of two)rect(s*.215,.53+j*.94+s*.21,0,.15,.15,.38,ivory);
    break;
   case 'ball':{
    let b=group(fixed,0,1.9,0);b.rotation.set(.267,.139,-.37);
    const stripe=new T.SphereGeometry(1.9,2,8,0,pi/4);
    [red,ivory,orange,ivory,0x1982e5,ivory,0x0fc0a7,ivory].forEach((c,j)=>mesh(b,stripe,c).rotation.y=j*pi/4);
    break
   }
   case 'block':{
    // Keep the actual letters on each side of the alphabet blocks.
    const src=buildToy(t,i);
    rect(0,.8,0,1.56,1.56,1.56,src.children[0].material.color);
    for(const face of src.children.slice(1)){
      const label=face.children[1],a=label.geometry.attributes,flat=new T.BufferGeometry();
      let pos=[];
      for(let j=0;j<a.position.count;j++)if(a.normal.getZ(j)>.99)pos.push(a.position.getX(j),a.position.getY(j),a.position.getZ(j));
      flat.setAttribute('position',new T.Float32BufferAttribute(pos,3));flat.computeVertexNormals();
      const plate=group(fixed,0,.8,0);plate.rotation.copy(face.rotation);
      cube(plate,0,0,.781,1.31,1.31,.011,ivory);
      mesh(plate,flat,label.material,0,0,.809).scale.copy(label.scale)
    }
    break
   }
   case 'balloon':
    mesh(tint,new T.LatheGeometry([[.03,.5],[.34,.75],[.61,1.16],[.682,1.42],[.584,1.8],[.3,2.035],[0,2.1]].map(a=>new T.Vector2(...a)),16),solidWhite);
    rect(0,.25,0,.021,.5,.021,ivory);oval(-.35,1.72,.471,.069,.134,.055,ivory);break;
   case 'gift':
    rect(0,.77,0,1.69,1.54,1.69);rect(0,1.4,0,1.8,.31,1.8);
    rect(0,.8,0,.25,1.6,1.83,orange);rect(0,.8,0,1.83,1.6,.25,orange);
    for(let s of two)oval(s*.26,1.74,0,.31,.142,.11,orange);break;
   case 'can':
    tube(0,1.26,0,.7,2.19);tube(0,1.25,0,.59,2.5,0xc4d4e2);
    for(let s of two){tube(0,1.21+s*.902,0,.714,.105,ivory);tube(0,1.25,.665*s,.478,.11,ivory).rotation.x=pi/2}
    break;
   case 'pin':
    oval(0,.56,0,.392,.66,.392,ivory);tube(0,1.21,0,.176,.7,ivory,7);
    tube(0,1.32,0,.186,.16,red,7);oval(0,1.75,0,.227,.247,.227,ivory);break;
   case 'target':
    rect(0,.09,0,1.65,.18,.55,navy);rect(0,.55,0,.37,.81,.26,orange);
    for(let j=0;j<7;j++)tube(0,1.8,-.045,j?1.126-(j-1)*.183:1.2,.252+j*.04,j?j%2?ivory:red:navy,16).rotation.x=pi/2;
    break;
  }
  const set=[],limit=toys.filter(o=>o.type===t).length+8;
  for(let group of [fixed,tint])if(group.children.length){
    const q=batch(group).children[0],m=new T.InstancedMesh(q.geometry,q.material,limit);
    m.count=0;m.frustumCulled=false;m.instanceMatrix.setUsage(T.DynamicDrawUsage);root.add(m);
    if(group===tint)m.setColorAt(0,paint[0]);
    set.push(m)
  }
  cache.set(k,set);return set
 }
 // Tokens and hoops each share a mesh. The original logical objects keep
 // driving the slalom, magnet and refill rules, including their visibility.
 function instances(items,r){
  if(!items.tier11){
   items.tier11=items[0].obj.children.map(q=>{
    const g=new T.InstancedMesh(q.geometry,q.material,items.length);
    g.frustumCulled=false;g.receiveShadow=q.receiveShadow;
    g.instanceMatrix.setUsage(T.DynamicDrawUsage);houseGroups.toyDeck.add(g);return g
   });
   for(let item of items)houseGroups.toyDeck.remove(item.obj)
  }
  let count=0;
  for(let {obj} of items)if(obj.visible){
   cull.center.copy(obj.position);cull.radius=r;
   if(!coneMovie.intersectsSphere(cull))continue;
   obj.updateMatrix();
   for(let g of items.tier11)g.setMatrixAt(count,obj.matrix);
   count++
  }
  for(let g of items.tier11){
   g.count=count;g.visible=count>0;if(count)g.instanceMatrix.needsUpdate=true
  }
 }
 drawSmallToys=function(p,main,bed,east,west,high){
  if(!root)houseGroups.proxyToys11=root=group(scene);
  root.visible=true;
  if(bed){instances(pickups,.7);instances(aero,4.3)}
  for(const m of root.children)m.count=0;
  for(const o of toys){
   const m=o.obj,a=m.position,n=p.distanceToSquared(a),range=ranges[o.type];
   let show=o.state!==2&&!(peek&&o.brain)&&n<(o.h>=5?26400:a.z>150&&abs(a.x)<45?20100:11900);
   if(show&&n>256){
    const w=wingAt(a);
    show=a.z<45.7?(w>=0?wingInfo[w].shown:bed):main;
    if(a.y< -3&&((high&&n>1100)||(a.x>46&&!east||a.x< -46&&!west)&&n>1600))show=false;
    if(a.y>=0&&a.z>46&&a.z<=76&&p.y< -3&&abs(a.x)>46)show=false
   }
   o.drawProxy11=false;
   if(show&&range&&!o.state){
    cull.center.copy(a);cull.center.y+=o.h*.5;cull.radius=max(o.w,o.d,o.h)*1.16+.55;
    show=coneMovie.intersectsSphere(cull);
    if(show){
     // A wide hysteresis band avoids switching tiers while idling near the boundary.
     o.useTier11=n>(range+(o.useTier11?-2:2))**2;
     if(o.useTier11){
      m.updateMatrix();
      const k=o.type==='block'?'block'+(o.i%6):o.type;
      for(const dst of cache.get(k)||model(o.type,k,o.i)){
       if(dst.instanceColor)dst.setColorAt(dst.count,paint[o.i%6]);
       dst.setMatrixAt(dst.count++,m.matrix)
      }
      o.drawProxy11=true;show=false
     }
    }
   }
   m.visible=show
  }
  for(const m of root.children){
   m.visible=m.count>0;if(!m.visible)continue;
   m.instanceMatrix.needsUpdate=true;
   if(m.instanceColor)m.instanceColor.needsUpdate=true
  }
 }
})();

// One print sheet for the house. Everything is merged into each room's existing
// static batches. Even the little pools of light use just a pair of triangles.
let sheet11;
function prints11(){
 if(sheet11)return sheet11;
 const image=tex(1024,1024,c=>{
   const white='#fff8dc',mint='#81efec',gold='#ffc648',ink='#393069',pink='#fd7183',blue='#2d77ca';
   const box=(x,y,w,h,t)=>{c.fillStyle=t;c.fillRect(x,y,w,h)};
   const oval=(x,y,r,h,t,a=0)=>{c.fillStyle=t;c.beginPath();c.ellipse(x,y,r,h,a,0,tau);c.fill()};
   const line=(d,t,w=3)=>{c.strokeStyle=t;c.lineWidth=w;c.stroke(new Path2D(d))};
   const fill=(d,t)=>{c.fillStyle=t;c.fill(new Path2D(d))};
   function star(x,y,r,t,points=4){
    c.beginPath();for(let j=0;j<points*2;j++){let a=j*pi/points,s=j%2?r*.4:r;c.lineTo(x+s*sin(a),y-s*cos(a))}
    c.fillStyle=t;c.fill()
   }
   function tile(k,paint){
    c.save();c.translate(k%4*256,(k>>2)*256);c.beginPath();c.rect(3,3,250,250);c.clip();c.lineCap=c.lineJoin='round';paint();c.restore()
   }
   // Split pools of daylight on the floor and spectral color from the entry windows.
   tile(0,()=>{
    c.translate(12,8);c.transform(.79,0,.162,.94,0,0);
    let f=c.createLinearGradient(0,18,0,240);f.addColorStop(0,'#fff7bb59');f.addColorStop(.68,'#fff6c835');f.addColorStop(1,'#ffeeb318');
    c.shadowColor='#ffe17db3';c.shadowBlur=11;
    for(let a of [7,131])for(let b of [11,98])box(a,b,116,b===11?78:138,f)
   });
   tile(1,()=>{
    c.shadowColor='#ffd72fa6';c.shadowBlur=6;
    c.translate(128,128);c.scale(.9,1);
    for(let i=0;i<12;i++){
     c.rotate(pi/6);
     fill('M0 31 L20 65 L0 112 L-20 65Z',['#68eaff64','#fcba327a','#ffd17783','#62f8da6c'][i%4]);
     oval(0,63,5,10,'#fff7b98a')
    }
    oval(0,0,29,29,'#fff688a6')
   });
   tile(2,()=>{
    let f=c.createRadialGradient(128,128,0,128,128,124);['#fffde278','#ffe69054','#ffc87124','#ffe08c0f','#ff9d4b00'].forEach((t,i)=>f.addColorStop(i/4,t));box(4,4,248,248,f)
   });
   tile(3,()=>{
    let f=c.createLinearGradient(0,22,0,254);f.addColorStop(0,'#efffff3f');f.addColorStop(.6,'#9becff04');f.addColorStop(1,'#58e5ff25');box(8,8,240,240,f);
    fill('M14 10 H79 L12 110Z M103 10 H126 L12 184 V148Z M226 8 H243 L66 248 H49Z','#efffff23');
    line('M13 81 V14 H120 M173 240 H241 V141','#fbfff452',2)
   });
   tile(4,()=>{
     for(let i=1;i<69;i++)oval(13+((i*73)%227),18+((i*39)%222),i%3*.8+.6,i%3*.8+.6,'#ffe4c694');
     let pts=[[19,131],[42,83],[95,112],[152,113],[183,149],[236,115],[197,64],[183,149],[123,201],[95,112],[83,43]];
     line(pts.map(([x,y],i)=>(i?'L':'M')+x+' '+y).join(''),'#78c7ffa1',2);
     for(let [x,y] of pts){oval(x,y,8,8,'#71e5ff44');star(x,y,9,'#fff992')}
   });
   // June's crayon drawing of her pilot.
   tile(5,()=>{
    box(9,8,238,239,'#e4d29d');box(8,6,238,239,'#fff8dd');
    for(let j=0;j<10;j++)box(10,22+22*j,235,1,'#3c74c730');
    line('M39 11 L41 238','#fa585150',2);
    const draw=(d,t,w)=>{c.save();for(let i=0;i<3;i++){c.globalAlpha=.48;c.translate(.65,.63);c.rotate(.007);line(d,t,w)}c.restore()};
    draw('M27 224 L145 208 L234 211 L122 225 L214 219','#60c492',6);
    draw('M93 130 Q50 94 95 56 Q141 32 174 71 Q210 128 145 138 Z',blue,4);
    draw('M78 90 Q78 73 119 77 Q161 70 151 114 Q119 133 87 116 Z',ink,7);
    draw('M95 91 L94 106 M127 90 L128 104',blue,6);
    draw('M112 47 L109 31 M97 144 L91 177 L147 177 L139 140 M97 148 L72 160 L57 135 M149 151 L181 172 M105 179 L90 200 L73 203 M131 181 L142 203 L154 201',blue,7);
    draw('M71 107 L59 107 L59 77 L70 74 M167 76 L189 72 L189 94 L171 97 M91 135 L155 135 L194 109 L202 134 L159 139',pink,7);
    oval(108,26,10,10,pink);star(118,159,19,gold,5);star(52,55,18,gold,5);star(201,41,21,gold,5);
    fill('M205 68 Q212 45 220 59 Q236 48 232 68 L220 85Z',pink);
    draw('M182 185 l9 3 l-7 23 M195 184 l9 14 l9 -14 M210 210 l17 -8',ink,2.2)
   });
   tile(6,()=>{
     for(let j=0;j<29;j++){
       let y=12+j*8;
       line('M7 '+y+' Q108 '+(y+5*cos(j))+' 252 '+y,j%3?'#b0663e50':'#edac5dae',2)
     }
     for(let x of [9,239])box(x,10,5,234,'#ba733646')
   });
   tile(7,()=>{
    oval(128,128,114,114,ink);oval(128,128,107,107,gold);oval(128,128,99,99,'#ac362c');oval(128,128,76,76,ink);
    star(128,128,72,'#fff6c2',5);star(128,128,51,gold,5);
    for(let i=0;i<24;i++)oval(128+87*sin(i*pi/12),128+87*cos(i*pi/12),4,4,white)
   });
   tile(8,()=>{
    box(6,8,244,240,'#463139');for(let j=0;j<11;j++){box(10,15+j*21,236,11,'#73585a');box(10,15+j*21,236,3,'#be8d77')}
    for(let x of [12,126,239])box(x,9,4,236,'#a1897e')
   });
   tile(9,()=>{
    for(let y of [9,16,238,245])box(8,y,240,3,'#d4984e');
    for(let n of [-1,1]){
     c.save();c.translate(128,128);c.scale(n,1);
     line('M27 0 Q38 -50 74 -56 Q119 -60 95 -8 Q62 44 54 1 Q50 -32 75 -31 M45 28 Q74 72 94 43 Q110 29 100 21','#ffc869',8);
     oval(75,-31,10,10,white);oval(96,37,6,6,white);c.restore()
    }
    star(128,128,42,'#fac066');star(128,128,25,'#fff7ae')
   });
   tile(10,()=>{
    oval(126,159,104,35,'#cf5889');for(let [x,y,w,h] of [[126,151,104,35],[64,136,42,40],[124,119,51,55],[179,131,41,42]])oval(x,y,w,h,white);
    for(let s of [-1,1]){oval(126+s*45,132,5,9,ink);oval(126+s*54,147,13,7,pink)}
    line('M111 143 Q126 160 141 143',ink,5);
    c.setLineDash([8,9]);line('M34 152 Q22 121 50 108 Q67 98 78 109 Q110 47 161 99 Q211 79 216 144 M40 158 Q128 197 212 156','#e3ab9b',3)
   });
   tile(11,()=>{
    for(let i=0;i<5;i++){c.translate(0,12);line('M6 99 Q60 45 124 92 Q196 139 250 84','#ffeb9377',2)}
    for(let [x,y,col] of [[23,85,mint],[71,62,pink],[134,95,gold],[193,86,mint]]){
      oval(x,y,14,10,col,-.49);line('M'+(x+11)+' '+(y-6)+' v-47 l16 9',col,6)
    }
   });
   tile(12,()=>{
     for(let [x,y,r] of [[46,65,30],[149,146,69],[71,176,29],[161,40,22],[217,213,17],[221,58,12]]){
      let grad=c.createLinearGradient(0,y-r,0,y+r);grad.addColorStop(0,'#fffede9f');grad.addColorStop(.41,'#a4ebff25');grad.addColorStop(1,'#54f5ff86');
      oval(x,y,r,r,grad);c.strokeStyle='#f8fff9b8';c.lineWidth=3;c.stroke();oval(x-r*.44,y-r*.51,.31*r,.124*r,'white',-.63)
     }
   });
   tile(13,()=>{
    fill('M84 127 L21 72 V181Z','#278aab');oval(148,128,87,69,'#3dbee1');
    for(let x of [109,144]){c.beginPath();c.moveTo(x,65);c.quadraticCurveTo(x-35,125,x,191);c.strokeStyle=white;c.lineWidth=16;c.stroke()}
    oval(193,114,11,14,ink);oval(197,110,3.8,4.6,'white');line('M197 143 Q206 151 214 141',ink,5);
    oval(154,154,23,10,'#278aab',-.36)
   });
   tile(14,()=>{
    fill('M21 9 H236 V245 L125 201 L21 245Z',pink);
    for(let x of [31,223])for(let j=0;j<14;j++)box(x,17+15*j,4,9,white);
    star(128,105,68,white,5);star(128,105,49,gold,5)
   });
   tile(15,()=>{
    for(let j=0;j<8;j++){
      c.save();c.translate(128,128);c.rotate(pi*j/4);
      oval(0,67,19,43,j%2?'#ffc65c':'#fff2b8');oval(0,63,8,25,'#b8643944');c.restore()
    }
    oval(128,128,30,30,'#bc6d39');oval(128,128,21,21,'#ffdc79')
   })
 });
 return sheet11=new T.MeshBasicMaterial({map:image,transparent:true,depthWrite:false})
}
function label11(o,id,x,y,z,w,h,yaw=0,roll=0,floor=false){
 const geo=new T.PlaneGeometry(w,h),uv=geo.attributes.uv;
 for(let j=0;j<4;j++)uv.setXY(j,((id%4)+.02+.96*uv.getX(j))/4,(3-(id>>2)+.02+.96*uv.getY(j))/4);
 let a=mesh(o,geo,prints11(),x,y,z);a.rotation.set(floor?-pi/2:0,yaw,roll,'YXZ');return a
}
function stamp11(o,k,x,y,z,w,d,ang=0){return label11(o,k,x,y,z,w,d,ang,0,true)}
// Small collar and shoe castings on chair and table legs.
function shoe11(p,x,z,w,d,y,wood,c){
 for(let [h,u,dr,ink] of [[.11,.19,.11,wood],[.27,.115,.142,c],[.414,.105,.075,wood],[y,.091,.128,c],[y+.11,.079,.065,wood]])cube(p,x,h,z,w+dr,u,d+dr,ink)
}
function brad11(o,x,y,z,r,yaw=0){
 const p=group(o,x,y,z);p.rotation.y=yaw;
 cyl(p,0,0,.04,r,.118,0xe6a345,8).rotation.x=pi/2;
 cube(p,0,0,.109,r*1.25,r*.275,.036,0x7b4d3d).rotation.z=.59
}
function card11(o,x,y,z,d,yaw=0,tilt=.09){
 let a=group(o,x,y,z);a.rotation.y=yaw;a.rotation.z=tilt;
 cube(a,0,0,0,d,d,.09,0xf6d89b);label11(a,5,0,0,.077,d*.999,d);
 for(let s of [-1,1])cube(a,s*d*.29,d*.46,.125,d*.316,d*.11,.051,0xffe5a6).rotation.z=s*.11
}
function bedroom11(root,desk,bed,dresser,closet){
 stamp11(root,0,-2.5,.093,-25.6,22,24,-.045);
 stamp11(root,2,-5,.089,6,25,23);
 for(let x of [-15.55,15.55]){
  for(let z of [-7,7]){
   // Recessed panels with brass screw heads and small maple fillets.
   for(let side of [-1,1])cube(desk,x+side*.981,5.54,z,.113,7.35,.97,0xd87c44);
   for(let a of [-1,1])cube(desk,x+a*.437,5.53,z+1,.108,7.69,.12,0xffbc5c);
   for(let y of [1.67,9.65])brad11(desk,x,y,z+1,.188)
  }
 }
 for(let x of [-9.48,0,9.48])for(let s of [-1,1])brad11(desk,x+s*3.9,10.42,7.453,.148);
 for(let x of [-10,10])for(let z of [-20,20]){
  for(let y of [1.1,3.3])cube(bed,x,y,z,1.94,.159,1.96,0xd19a53)
 }
 for(let s of [-1,1]){
   if(s===1)label11(bed,9,0,5.35,21.054,13.8,1.29);
   brad11(bed,s*9.4,5.35,21.056,.217);
   for(let j of [-1,1])label11(bed,9,s*11.044,5.32,8.44*j,13,1.21,s*pi/2);
   cube(bed,s*10.93,4.02,0,.16,.118,40.74,0x8d5038);
   for(let k of [3.2,6.85,10.5,14.15]){
     cube(dresser,s*8.943,k,4.142,.18,2.67,.089,0xffdf93);
     label11(dresser,15,s*7.83,k,4.155,1.33,1.34)
   }
   label11(closet,s<0?7:14,s*5.45,9,3.894,4.43,s<0?4.43:5.35,0,-s*.1)
 }
 card11(desk,15.36,10.331,0,1.879,pi/2,-.088)
}
function gallery11(root){
 const low=group(root,0,-48,0);
 for(let s of [-1,1]){
   stamp11(root,0,132*s,.101,61,23,22,s*pi/2);
   for(let x of [3,8,13]){
    stamp11(low,1,s*x,.147,198.7+x*.5,8,18.6,pi+.056*s)
   }
   // Plain lower panels receive thin inlays. Leave the gaps by the doors open.
   for(let z of [78,128,176,223]){
    let p=group(root,s*43.26,0,z);p.rotation.y=-s*pi/2;
    for(let y of [-40,2,39]){
      cube(p,0,y,0,3.59,.54,3.59,0xd59c54);
      cube(p,0,y+.411,0,3.41,.26,3.41,0xffda94)
    }
    for(let j of [-1,0,1])for(let y of [-21,20])cube(p,j*.78,y,1.51,.18,32,.134,0xe9c39b);
    for(let y of [-37.9,37.4,4.2,-4.2])label11(p,15,0,y,1.627,1.88,1.88)
   }
 }

 // Warm light on polished wood and an echo of the glasswork on the floor.
 stamp11(low,2,0,.137,157,53,43);
 stamp11(low,2,-29,.129,211,19,18);
 stamp11(low,0,1,.129,178,52,44,pi+.09);
 stamp11(low,0,-9,.134,65,29,18,.09);

}
function domestic11(world){
 // Rolling reflections on the ceramic bath and handles. Printed decals sit just
 // outside the shell, keeping the open basin and water collision unchanged.
 const right=group(world,-127.315,0,71);right.rotation.y=pi/2;
 for(let s of [-1,1]){
  label11(right,12,11*s,4.76,.095,5,4.2,0,.18*s);
  cube(right,0,s===1?7.53:1.5,-.178,34.1,.24,.482,s===1?0x73d5dc:0x71b3c8);
  for(let j=0;j<2;j++){
   let x=(j+.5)*3.77*s;
   label11(right,13,x,4.51+.83*cos(j+2*s),.12,3.68,2.68,0,.21*s)
  }
 }
 label11(world,12,-137,4.72,88.901,7.4,5.17);
 stamp11(world,0,-119,.143,73,20,25,pi*.48);
 stamp11(world,0,-65,.124,75.7,22.26,18.81);
 stamp11(world,0,-129,.136,133,27.26,35.81,pi*.5);
 stamp11(world,0,-98,.14,209.1,49.13,26.31,pi);
 stamp11(world,2,-66,.133,191,22,26);
 label11(world,3,-99,20.856,115.735,37.34,20.97);
 for(let j=0;j<2;j++){
   const x=-71.46+16.23*j;
   label11(world,8,x+5.46,1.96,63.936,3.46,1.024);
   label11(world,12,x-5.65,10.74,63.937,3.02,2.74,0,.4);
   for(let k of [0,1]){
     let a=group(world,x+5.032,6.5+k*2,64.156);
     cube(a,0,0,0,1.184,1.633,.5,0x3b506a);
     cyl(a,.4,0,.042,.38,1.41,0xc4d9e4,8);
     brad11(a,-.29,0,.278,.16)
   }
   for(let s of [-1,1])brad11(world,x+s*6.81,.71,64.07,.221);
   for(let k=0;k<11;k++){
     let a=(k-5)*.19;
     cube(world,x+2.493+1.46*sin(a),14.192+1.46*cos(a),64.116,.09,.216,.056,k===5?0xffff99:0x9dbad8).rotation.z=-a
   }
   let v=-104.5+(2*j-1)*8.46;
   label11(world,3,v,25.8,47.912,13.76,17.56);
   label11(world,2,v,36,48.699,19,8.68);
   for(let s of [-1,1])label11(world,15,v+4.036*s,5.913,58.973,2.24,2.24)
 }
 // Moulded brass and walnut underneath the coffee table.
 for(let s of [-1,1]){
  const p=group(world,-99,0,163);
  cube(p,0,5.875,s*6.101,24.87,.471,.732,0x723a33);
  cube(p,0,5.704,s*6.104,24.89,.099,.781,0xd49851);
  for(let k of [-1,1]){
   let x=s*12.049,z=k*6.234;
   cube(p,x,1.055,z,1.507,.104,1.517,0x56383b);
   for(let y of [1.24,5.47])cube(p,x,y,z,1.477,.11,1.501,0xd99852);
   brad11(p,x,4.88,z+k*.75,.165,k===1?0:pi)
  }
 }
 // The family's cat has been trying to help with the laundry.
 for(let i=0;i<6;i++){
   let p=group(world,-66.71-i*.91+cos(i*pi)*.69,.102,78+2.387*i);p.rotation.y=-.28;
   const toe=(u,v,r,d)=>{let q=mesh(p,new T.CircleGeometry(1,8),0xaa8060,u,0,v);q.scale.set(r,d,1);return q};
   toe(0,-.14,.33,.254).rotation.x=-pi/2;
   for(let j=-1;j<2;j++)toe(j*.33,.246-.123*j*j,.126,.173).rotation.x=-pi/2
 }
}
function breakfast11(o,east){
 stamp11(o,0,110,.141,77,34,26);
 stamp11(o,0,124,.128,110,21,22,-pi/2);
 stamp11(o,0,115,.128,181,42,28,-pi/2);
 stamp11(o,0,92,.132,204,49,28,pi);
 stamp11(o,2,94,.14,148,37,35);
 // Handwritten fridge art, compressor slots, tile badge and chromed hinge caps.
 label11(east,8,136.071,1.136,16.319,11.68,.965);
 card11(east,139.16,5.653,16.308,5.19,0,.114);
 label11(east,7,132.653,6.18,16.348,2.64,2.64,0,-.27);
 for(let y of [4.02,14.57,22.17,28.66]){
  cube(east,144.696,y,15.587,.791,1.41,.929,0x803939);
  cyl(east,145.126,y,15.652,.344,1.11,0xb7e3ef,7)
 }
 for(let s of [-1,1]){
   const x=98+s*15.398;
   let side=group(o,x,0,103.835);side.rotation.y=s*pi/2;
   for(let h of [1.83,12.91])cube(side,0,h,.012,14.881,.54,.22,0x38b6ac);
   for(let k of [-1,1]){
     cube(side,k*6.997,7.373,.012,.49,10.69,.22,0x38b6ac);
     for(let h of [1.82,12.91])brad11(side,k*7.01,h,.132,.178)
   }
   label11(side,15,0,7.176,.049,6.613,6.613)
 }
 for(let z of [96.23,111.33])label11(o,9,98,13.51,z+(z<100?-.371:.371),8.528,1.513,z<100?pi:0);
 for(let s of [-1,1]){
   for(let k of [-1,1]){
    const x=97+19.07*s,z=187+9.195*k;
    for(let v of [1.547,8.726])cube(o,x,v,z,2.51,.165,2.51,0xffc755);
    for(let j of [-1,1]){
      cube(o,x+1.182*j,5.134,z,.093,6.6,.882,0xad5631);
      cube(o,x,5.134,z+1.182*j,.882,6.6,.093,0xad5631)
    }
   }
   label11(o,9,97,10.485,187+s*10.543,24.26,1.477,s<0?pi:0)
 }
}
function upstairs11(g,i){
 const x=[-120,-68,54,113][i];
 if(i===0){
   stamp11(g,4,-120,.089,33,15,18);
   stamp11(g,4,-122,.076,-28,21,25,.91);
   const console=group(g,-143,0,6);console.rotation.y=pi/2;
   label11(console,3,0,10.712,-1.427,14.355,5.76);
   for(let s of [-1,1]){
    label11(console,8,4.923*s,3.011,4.205,4.493,2.38);
    for(let y of [1.182,5.175])brad11(console,s*7.37,y,4.19,.226)
   }
   for(let a of [-pi/4,.7854,2.35,-2.35]){
    let pod=group(g,-141,0,29);pod.rotation.y=.47+a;
    label11(pod,7,0,10.39,3.228,2.071,2.071);
    for(let y of [4.63,17.8])brad11(pod,0,y,3.19,.161)
   }
 }else if(i===1){
   stamp11(g,11,-67,.093,27.32,21.6,15.815,-.12);
   label11(g,11,-67,39.6,-44.921,25,7.719);
   for(let s of [-1,1]){
    let deck=group(g,-68+17.68*s,0,-35);deck.rotation.y=s*pi/2;
    for(let y of [3.74,9.12])label11(deck,8,0,y,0,7.67,3.69);
    for(let k of [-1,1])brad11(deck,k*4,13.858,0,.231)
   }
 }else if(i===2){
   stamp11(g,15,55.6,.093,3.15,7.46,7.46);
   for(let k=0;k<9;k++){
    const z=28.25-4.5*k,h=22/9,w=10.48+sin(k*3.12)*.48;
    for(let j=0;j<=k;j++)label11(g,9,69.5-w*.5-.071,h*(j+.5),z,2.41,1.771,-pi/2);
    label11(g,6,69.5,h*(k+.5),z+2.234,w-.88,h-.54);
    for(let s of [-1,1])stamp11(g,15,69.5+s*3.79,h*(k+1)+.04,z,1.35,1.35)
   }
   label11(g,2,65.075,6.1,-17,11,12,-pi/2)
 }else{
   for(let x of [124.52,131.95,139.38])label11(g,10,x,2.493,1.151,4.51,2.795);
   for(let y of [2.46,6.576])label11(g,10,135,y,-27.82,5.18,3.066);
   stamp11(g,10,98,.094,-18,10.828,10.82,.109);
   stamp11(g,2,135,.119,-25,26,20);
   for(let [u,y,z] of [[90,6.315,25],[96.4,6.315,25],[93.2,12.631,25]])stamp11(g,15,u,y,z,4.4,4.4)
 }
 // Send moonlight through the tall west windows.
 if(i>=2)stamp11(g,0,x,.117,-24.07,i===2?17:20,26,-.051)
}

// Once per room, project furniture footprints, reflected pools of lamp colour,
// grille shadows and window mullions into the floor's local UVs. One small
// sample in its existing material, no extra camera, no per-frame CPU work.
function patina11(g,i,start){
 const [l,t,r,b,H]=plan9[i],w=r-l,d=b-t,ox=cx8(i),oz=cz8(i);
 const N=i===12?512:256;
 const warm=0xffb653,ice=0x59ddff,mint=0x46ffe0,orchid=0xdc6bff,red=0xff376b;
 const radiance=tex(N,N,(ctx)=>{
  ctx.setTransform(N/w,0,0,N/d,N/2,N/2);
  ctx.fillStyle='#79777c';ctx.fillRect(-w/2,-d/2,w,d);
  const stain=(x,z,u,v,c,a,rot=0)=>{
   ctx.save();ctx.translate(x,z);ctx.rotate(rot);ctx.scale(u,v);
   const f=ctx.createRadialGradient(0,0,0,0,0,1);
   let rgb=color8(c);
   f.addColorStop(0,rgb);f.addColorStop(.3,rgb+'b6');f.addColorStop(.68,rgb+'40');f.addColorStop(1,rgb+'00');
   ctx.fillStyle=f;ctx.globalAlpha=a;ctx.fillRect(-1,-1,2,2);ctx.restore()
  };
  const wash=(...a)=>stain(...a);
  const pool=(x,z,u,v,c,a=.56)=>{
   wash(x,z,u,v,c,a);wash(x,z,u*.54,v*.44,0xfff6db,a*.79)
  };
  for(const [x,y,z,c] of lamps9[i])wash(x,z,54,48,c,.27);
  if(i===12){
   pool(43,-104,43,27,0xff6e23,.9);pool(43,-104,21,13,0xff8432,.93);
   for(let x of [-47,47])pool(x,36,51,59,warm,.34);
   for(let x of [-105,-83,-62])pool(x,-87,24,27,warm,.72);
   for(let x of [53,75,97])pool(x,105,13,30,x===75?red:ice,.62);
   for(let [s,z] of [[-1,-94],[-1,0],[-1,85],[1,27],[1,-100],[1,91]]){
    // A soft wash extends beyond the individual panes of each garden window.
    ctx.save();ctx.translate(84*s,z);ctx.transform(-s,.31,0,1,0,0);
    ctx.globalAlpha=.28;ctx.fillStyle='#ffdd9f';ctx.fillRect(-11,-19,23,38);
    for(let k of [0,1])for(let m of [0,1,2]){
     ctx.globalAlpha=.44;ctx.fillStyle='#fff2c8';
     ctx.fillRect(-10.9+k*12,-18.82+m*12.7,10.6,11.6)
    }
    ctx.restore();wash(s*84,z,24,33,0xffe9bc,.48)
   }
   for(let j=0;j<15;j++)wash(0,44+j*5.7,20,7,0x1a121f,.29);
  }
  if(i===17){pool(-29,-54,49,27,0xffc794,.42);for(let z=-66;z<70;z+=32.54)for(let s of [-1,1])pool(61*s,z,17,13,warm,.62)}
  if(i===21){pool(-25,-23,27,28,warm);pool(39,26,25,25,mint,.41)}
  if(i===0){
    for(let x of [-48,0])pool(x,-45,22,26,0xff6029,.88);
    for(let n=0;n<11;n++)wash(-42+n*9,-29,11,12,0x251427,.4);
    for(let z=16;z<63;z+=5)wash(-56,z,11,11,0x211724,.24)
  }
  if(i===2){for(let s of [-1,1]){wash(s*18,-25,6.6,32,0x8f6bff,.88);pool(s*9,-10,4,38,ice,.38)}}
  if(i===10)for(let s of [-1,1])pool(39*s,-21,33,34,warm,.7);
  if(i===4){
    for(let [x,z,c] of [[-53,-47,mint],[53,-47,ice],[-84,-57,0xc3ff64],[0,-52,mint]])pool(x,z,32,44,c,.93);
    for(let [x,z,c] of [[-51,-38,mint],[54,-37,ice],[0,-37,mint]])wash(x,z+5,7,36,c,.72)
  }
  if(i===24){pool(-8,-54,26,32,warm);pool(16,50,33,40,warm);wash(-41,52,22,30,orchid,.46)}
  if(i===25){
   pool(0,0,44,44,mint,.74);
   for(let [x,z,c] of [[-57,0,orchid],[57,0,warm],[0,-57,red],[0,57,mint]]){
    wash(x,z,x?51:9,x?9:51,c,.47)
   }
  }
  if(i===26){pool(-9,-54,56,32,orchid);pool(43,42,44,33,warm)}
  if(i===27)for(let s of [-1,1])for(let j of [-1,1]){
   const c=s>0?j<0?red:mint:j<0?warm:ice;
   pool(45*s,48*j,33,39,c,.94);wash(41*s,34*j,6.3,29,c,.76,.17*s*j)
  }
  if(i===28){pool(0,-58,48,53,red,.78);for(let x of [-40,40])for(let z of [-23,47])pool(x,z,37,34,red,.58)}
  if(i===29){for(let s of [-1,1])pool(s*32,54,36,38,warm,.75)}
  // Occlusion falls away from the foot of the object. Ignore the moving bookcase.
  for(let n=start;n<gloomBoxes.length;n++){
   const q=gloomBoxes[n],a=q.x2-q.x1,m=q.z2-q.z1;
   if(q.y1>3.6||q.y2<.8||q.flight10||live9.shelf?.collider===q||a+m<1.6)continue;
   const x=q.x-ox,z=q.z-oz;
   const dx=a*.65+1.95,dz=m*.65+1.95,c=0x1a1222;
   stain(x,z,dx,dz,c,q.y1>1?.35:.61);
   if(q.y2>4)stain(x-1.05,z+1.63,dx+1.8,dz+2.12,c,.33);
  }
  // Touch shadows beneath props that only have visual geometry.
  g.updateWorldMatrix(true,true);
  g.traverse(m=>{
   if(!m.isMesh||m.material.transparent||m.material.isMeshBasicMaterial)return;
   const e=m.matrixWorld.elements,p=m.geometry.parameters;
   if(!p||e[13]>10||e[13]<.12)return;
   let box=m.geometry.type==='BoxGeometry',cyl=m.geometry.type==='CylinderGeometry',round=m.geometry.type==='SphereGeometry';
   if(!box&&!cyl&&!round)return;
   let low=e[13]-.5*abs(e[5])*(box||cyl?p.height:2*p.radius);
   if(low<-.6||low>.92)return;
   const size=round?p.radius:cyl?max(p.radiusTop,p.radiusBottom):0;
   const u=hypot(e[0],e[2])*(box?p.width*.5:size),v=hypot(e[8],e[10])*(box?p.depth*.5:size);
   if(u+v<1||u+v>19||min(u,v)<.19)return;
   stain(e[12],e[14],u*1.3+1.5,v*1.3+1.5,0x170c21,.76,atan2(e[2],e[0]))
  });
  for(let edge of [0,1,2,3]){
   ctx.save();ctx.rotate(edge*pi/2);let a=(edge%2?d:w),h=(edge%2?w:d);
   let p=ctx.createLinearGradient(0,-h/2,0,-h/2+12);
   p.addColorStop(0,'#171128b0');p.addColorStop(.47,'#1711283a');p.addColorStop(1,'#17112800');
   ctx.fillStyle=p;ctx.fillRect(-a/2,-h/2,a,12);ctx.restore()
  }
 });
 radiance.colorSpace=T.NoColorSpace;radiance.anisotropy=1;
 for(const plane of g.children){
   const geo=plane.geometry;
   if(geo?.type!=='PlaneGeometry'||plane.position.y>.112||!plane.material.map||!plane.material.isMeshLambertMaterial||plane.material.transparent||abs(plane.rotation.x+pi/2)>.001||geo.parameters.width<31)continue;
   const a=geo.parameters.width,h=geo.parameters.height,uv=geo.attributes.uv;
   const frame=new T.Vector4(a/w/uv.getX(1),h/d/uv.getY(0),.5+(plane.position.x-a/2)/w,.5-(plane.position.z+h/2)/d);
   const m=plane.material=plane.material.clone();
   m.customProgramCacheKey=()=> 'softUnderground11';
   m.onBeforeCompile=shader=>{
    shader.uniforms.grain25=grainMap25();shader.uniforms.polish25=shaftStrength25;shader.uniforms.uPatina={value:radiance};shader.uniforms.uLocalFloor={value:frame};
    shader.fragmentShader='uniform sampler2D uPatina; uniform float polish25; uniform sampler2D grain25; uniform vec4 uLocalFloor;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
      vec3 bounced11=texture2D(uPatina,vMapUv*uLocalFloor.xy+uLocalFloor.zw).rgb;
      vec2 tile25=vMapUv*uLocalFloor.xy+uLocalFloor.zw;
      vec3 floor25=texture2D(grain25,tile25*9.5).rgb-.5;
      float rim25=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
      vec3 reflected25=polish25>.7?texture2D(uPatina,clamp(tile25+vec2(floor25.r*.006,-.052*rim25),.001,.999)).rgb:bounced11;
      outgoingLight*=bounced11*(1.79+floor25.r*.95+floor25.b*.63);
      outgoingLight+=max(vec3(0.),reflected25-.47)*(.59+floor25.b*.44)*rim25*rim25;
      vec3 spec11=max(vec3(0.),bounced11-.502);
      outgoingLight+=spec11*(.17+.26*pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.));
      #include <opaque_fragment>`);
   }
 }
}
// Diffuse glow planes share one map and one draw call per visible room.
// Colours are per vertex so warm and cool lights can coexist in the same batch.
function auraBelow11(g,x,y,z,w,h,c,a=.47,theta=0,tilt=0){
 const color=new T.Color(c).multiplyScalar(a);
 const m=auraBelow11.mat??=new T.MeshBasicMaterial({map:halo8.map,blending:T.AdditiveBlending,transparent:true,side:T.DoubleSide,depthWrite:false,vertexColors:true});
 m.forceSinglePass=true;
 let geo=flatGeo.clone();geo.setAttribute('color',new T.Float32BufferAttribute(Array(4).fill(color.toArray()).flat(),3));
 let p=mesh(g,geo,m,x,y,z);p.scale.set(w,h,1);p.rotation.set(tilt,theta,0,'YXZ');return p
}
function glowBelow11(g,i){
 const light=(...a)=>auraBelow11(g,...a),gold=0xffb554,fire=0xff632c,ice=0x43eafa,red=0xff4c81,lav=0xd58aff;
 if(i===12){
  light(43,10,-111.05,54,39,fire,.83);light(43,9,-108.12,34,21,gold,.34);
  for(let x of [-23,-19,21])light(43+x,33.79,-113.26,5.4,8,gold,.72);
  for(let x of [-47,47])for(let j=0;j<10;j++){let a=tau*j/10;light(x+16*cos(a),63,36+16*sin(a),12,13,gold,.46,-a,-.67)}
  for(let x of [53,75,97])light(x,12,106,24,14,x===75?red:ice,.22)
 }
 if(i===17){for(let z=-65.8;z<70;z+=32.54)for(let s of [-1,1])if(s<0||z< -17||z>44)light(s*60.94,23,z,13,29,gold,.56,pi/2)}
 if(i===2)for(let s of [-1,1])light(s*19,18,-29.26,13,53,0x777dff,.63);
 if(i===10)for(let s of [-1,1])light(s*39,32.57,-21,26,22,gold,.51,0,-.53);
 if(i===4){light(0,17,-38.8,34,32,ice,.21);light(0,6.5,-37.42,36,8,ice,.39)}
 if(i===24)for(let [x,y,z] of [[-8,32,-54],[16,37,50]])light(x,y,z,22,20,gold,.52,0,-.67);
 if(i===25){
  light(0,26,-1,46,46,gold,.42);light(0,25,0,48,47,ice,.25,pi/2);
  light(0,5.87,0,46,46,ice,.43,0,-pi/2)
 }
 if(i===26)for(let s of [-1,1])light(-10+s*20,34,-57,46,51,s>0?gold:lav,.23);
 if(i===28){
  light(0,39,-52,56,56,red,.31);light(0,39,-51.5,22,22,gold,.42);
  for(let n=0;n<12;n++){const a=tau*n/12;light(25.8*sin(a),39+25.8*cos(a),-61.81,9,19,fire,.41).rotation.z=-a}
 }
}
// Wavy, tapered layers around the ash bed, all in one animated mesh.
function fireBelow11(parent){
 const points=[],colors=[],idx=[],rand=seed8(294);
 const amber=new T.Color(0xffac38),light=new T.Color(0xfff69a),tip=new T.Color(0xff5521);
 for(let layer=0;layer<2;layer++)for(let k=0;k<11;k++){
  const mark=points.length/3,x=-11+2.2*k,z=layer?1.41:-1.25,y=(layer?4.2:7.3)+rand()*(layer?2.23:4.43)-abs(k-5)*.35;
  const lean=rand()*2-1;
  for(let j=0;j<=6;j++){
   const f=j/6,r=(layer?1.51:2.11)*(.76+.36*sin(f*pi*1.56+.49))*(1-f*f)+.013;
   let c=light.clone().lerp(amber,min(1,f*1.94)).lerp(tip,clamp(f*1.56-.37+(!layer?.23:-.25),0,1));
   for(let n=0;n<6;n++){
    points.push(x+r*sin(n*pi/3)+f*lean+.5*sin(f*6.1+k),y*f,z+r*cos(n*pi/3)*.54);
    colors.push(c.r,c.g,c.b);
    if(j>0){
      let h=mark+6*j,l=h+n,m=h+(n+1)%6;idx.push(l,m-6,m,l,l-6,m-6)
    }
   }
  }
 }
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.Float32BufferAttribute(points,3));
 geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));
 geo.setIndex(idx);geo.computeVertexNormals();
 const mat=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide});
 const flameTime={value:0};
 mat.onBeforeCompile=s=>{
  s.uniforms.flameTime=flameTime;
  s.vertexShader='uniform float flameTime;\n'+s.vertexShader.replace('#include <begin_vertex>',`
  #include <begin_vertex>
  float tBelow11=position.y/10.;
  transformed.x+=tBelow11*(sin(7.*flameTime+position.x*.6+position.y*.49)+.5*sin(11.*flameTime+position.z));
  transformed.y*=1.+.16*sin(position.x*1.02+position.z*.75+flameTime*6.)+.088*cos(flameTime*8.+position.x*.4);
  `)
 };
 mesh(parent,geo,mat);parent.userData.fireTime=flameTime
}
// Old vacuum flasks. Crimped bands, reflected lights in the glass and
// external steel corner clamps have readable silhouettes from the floor.
function vessel11(g,hue){
 for(let j=0;j<8;j++){
  const a=j*pi/4+.16,q=group(g);q.rotation.y=a;
  for(let [y,r] of [[4.43,7.37],[19.37,7.47]]){
   cube(q,0,y,r,.81,1.09,.27,0x263949);
   cyl(q,0,y,r+.17,.21,.16,0xc7936b,6).rotation.x=pi/2
  }
  if(j%2===0){
   cube(q,0,13.38,6.966,.153,7.1,.12,flat(0xbffffa));
   cube(q,.34,15.36,6.96,.077,2.72,.11,flat(0xd9fff8));
   cube(q,.02,8.4,6.945,.153,1.22,.11,flat(0x9de5f5));
  }
 }
 for(let a of [0,pi/2]){
   auraBelow11(g,0,6.41,0,20,8,hue,.52,a);
   auraBelow11(g,0,17.76,0,18,6,hue,.31,a)
 }
}
// Matching brushed-metal seams and inset wired glass on both elevator stops.
function liftTrimBelow11(g,z,c,down=false){
 const trim=0x8196a4,edge=0x253347;
 for(let s of [-1,1]){
  let x=s*(down?7.64:9),h=down?39:35,a=down?11:13;
  cube(g,s*.48,h/2,z,.63,h,.29,edge);
  for(let v of [-1,1]){
   cube(g,x,22+v*(down?4.7:3.24),z,a,.48,.33,trim);
   cube(g,x+v*(a*.5-.19),22,z,.41,down?9.37:6.34,.32,trim)
  }
  for(let j=-3;j<=3;j++)cube(g,x+j*1.28,22,z+.11,.144,down?9.02:5.96,.26,0x506477).rotation.z=-.19;
  cube(g,x,22,z+.34,a-.54,.17,.11,0x769bb6);
  for(let v of [2,15.8,29.37])cube(g,s*13.07,v,z,1.45,1.53,.35,0x33424e);
  for(let j=0;j<4;j++)cube(g,x+(j-1.5)*2.42,h-3.74,z,1.16,2.21,.28,j===1?flat(c):trim).rotation.z=-.47;
  auraBelow11(g,x,22,z+.41,13,7,c,.28)
 }
}
// Side-wall tension straps, stamped air returns and little pools of reflected light.
function tunnelBelow11(g,vent,i,j,slope,h){
 if(slope)return;
 const brass=0xdb9854,slate=0x303c57;
 if((i+j)%2===0){
   const c=vent?0x53e1ff:0xffab40;
   auraBelow11(g,0,.049,0,12.9,12.9,c,.26,0,-pi/2);
   auraBelow11(g,0,h-1.06,0,8,8,c,.78,0,-1.5);
   for(let n of [-1,1])cube(g,n*1.09,h-.7,0,.17,.59,1.69,vent?slate:brass)
 }
 if(vent){
   if((3*i+j)%4)return;
   let x=(j%2?-1:1)*3.52;
   cube(g,x,.036,0,2.5,.066,4.75,0x1c283e);
   for(let j=-5;j<=5;j++)cube(g,x,.085,j*.42,2.37,.07,.167,0x8497aa);
 }else{
   for(let dx of [-3,3]){
     const x=dx+.59*cos(11*i+dx),z=4.4*sin(11*j+dx);
     cyl(g,x,.035,z,.16,.09,0x4c3833,7);
     cube(g,x,.098,z,.202,.04,.05,0x291921).rotation.y=z
   }
 }
}
function enamelBelow11(g){
 const ice=0x75fbed,ox=0x284455,gold=0xac724b;
 const rand=seed8(47);
 const wet=tex(256,128,q=>{
   let f=q.createLinearGradient(0,0,0,128);
   for(let [i,c] of [[0,'#254357'],[.21,'#466e83'],[.57,'#518796'],[.92,'#3b596c'],[1,'#223344']])f.addColorStop(i,c);
   q.fillStyle=f;q.fillRect(0,0,256,128);
   for(let j=0;j<78;j++){
    q.fillStyle=j%2?'#7a553a27':'#142f3738';q.fillRect(256*rand(),128*rand(),rand()*4,rand()*37)
   }
   for(let n=0;n<2;n++){
     q.fillStyle='#101c2a';q.fillRect(126*n,0,3,128);
     q.fillStyle='#9cb8bc';q.fillRect(126*n+3,0,1,128);
     for(let j=0;j<6;j++){q.beginPath();q.fillStyle='#172337';q.arc(126*n+8,11+j*21,2.2,0,tau);q.fill()}
   }
 });
 wet.wrapS=T.RepeatWrapping;
 const mat=new T.MeshPhongMaterial({map:wet,specular:0x8fc7cf,shininess:34});
 for(let s of [-1,1]){
   for(let k of [-1,1]){
     panel8(g,33.21*s,4.52,k*4.925,41.43,8.97,mat,k>0?pi:0,false,9.04);
     for(let y of [1.18,7.82])cube(g,33.21*s,y,4.19*k,41.5,.2,2.91,0x304758).rotation.x=k*(y<2?-1:1)*pi/4;
   }
   for(let m=0;m<5;m++){
     let x=s*(14+9.6*m);
     for(let k of [-1,1]){
       cube(g,x,2.7,k*4.33,1.18,1.25,.56,ox);
       cube(g,x,2.7,k*4,1,.63,.22,flat(ice));
       auraBelow11(g,x,2.7,k*3.82,6,6,ice,.44,pi/2);
       for(let y of [6.92,7.64])cyl(g,x,y,k*3.6,.46,.39,gold,8).rotation.z=pi/2;
       if(m%2===0){
        const p=group(g,x,0,k*3.22);
        for(let t=0;t<4;t++)mesh(p,new T.OctahedronGeometry(1),t%2?0x386f66:0x368085,.57*sin(3*t),.15,.49*cos(7*t)).scale.set(.39,.54+.53*rand(),.36);
       }
     }
     auraBelow11(g,x,.051,0,6,10,ice,.21,0,-pi/2);
     for(let j=0;j<5;j++)cube(g,x+rand()-.5,.054,rand()*4-2,rand()*.39+.16,.036,.039,0x74b1be).rotation.y=rand()*.37
   }
   auraBelow11(g,s*50,6.78,0,9,9,ice,.39,0,-pi/2);
   auraBelow11(g,s*50,.25,0,10,10,ice,.47,0,-pi/2);
   for(let j=0;j<5;j++)cube(g,s*50,6.79,-1.8+j*.9,4,.25,.22,0x4c707b)
 }
 auraBelow11(g,0,.083,12,12,9,ice,.34,0,-pi/2)
}

// The back doormat and the yard share the same player, rides and inventory.
// Large outdoor props, flowers and wildlife are created only on first entry.
// The nursery. Local ellipsoids share a painted atlas. Twigs, fluted trunks, leaves,
// flowers and understory all use indexed geometry and a single lighting program.
const forest25=(()=>{
 const lists=[[],[],[],[]],bins=new Map(),group25=group(scene),grass=[],clock={value:0};
 const hull=new T.Sphere(),mat4=new T.Matrix4(),quat=new T.Quaternion(),color=new T.Color();
 group25.visible=false;
 let barkMap,plantMat,hedgeMat,woodMap,lastGrass='',shadeMat;
 function leaves(c,w,h,r,n,hedge=false){
  c.fillStyle=hedge?'#437d42':'#e5f1d6';c.fillRect(0,0,w,h);
  for(let i=0;i<n;i++){
   let x=r()*w,y=r()*h,l=(.54+r()*.65)*w*(hedge?.068:.058),a=r()*tau;
   c.save();c.translate(x,y);c.rotate(a);
   c.fillStyle=hedge?['#184c3c','#235e3e','#397944','#418447','#57973f','#6bad49'][r()*6|0]:['#5b7d6145','#45765961','#42663c38','#769c6553','#ffffebd7','#ffffc6c0'][r()*6|0];
   c.beginPath();c.moveTo(-l,0);c.bezierCurveTo(-l*.3,l*.74,l*.39,l*.45,l,0);c.bezierCurveTo(.15*l,-.65*l,-.31*l,-.48*l,-l,0);c.fill();
   c.fillStyle=hedge?'#e0ff6f29':'#fffee744';c.beginPath();c.moveTo(-l,0);c.quadraticCurveTo(-l*.1,l*.83,l,0);c.fill();c.restore()
  }
 }
 function hedge(){
  if(!hedgeMat)hedgeMat=new T.MeshLambertMaterial({map:tex(384,384,(c,w,h)=>{
   leaves(c,w,h,seed8(1928),940,true);
   let g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#dbef5b44');g.addColorStop(.22,'#24463300');g.addColorStop(1,'#062b37b8');c.fillStyle=g;c.fillRect(0,0,w,h)
  })});
  return hedgeMat
 }
 function material(){
  if(plantMat)return plantMat;
  woodMap=tex(1024,512,(c,w,h)=>{
   let r=seed8(1570);c.fillStyle='#fff';c.fillRect(0,0,w,h);
   c.save();c.beginPath();c.rect(0,0,512,512);c.clip();leaves(c,512,512,r,1470);c.restore();
   c.fillStyle='#efd9c1';c.fillRect(512,0,512,512);
   for(let i=0;i<314;i++){
    let x=512+r()*512,y=r()*640-128,l=25+r()*191,d=1+r()*11;
    c.fillStyle=['#82351f4b','#fff1d670','#96422a65','#56253955','#fffbebad'][i%5];
    c.beginPath();c.moveTo(x,y);c.bezierCurveTo(x-11,y+l*.46,x+10,y+l*.72,x,y+l);
    c.quadraticCurveTo(x+5+d,y+.63*l,x-d*.43,y+l*.24);c.fill()
   }
   for(let i=0;i<9;i++){
    let x=544+r()*445,y=62+r()*382;
    for(let j=4;j;j--){c.fillStyle=j%2?'#8850398b':'#ffedc7a4';c.beginPath();c.ellipse(x,y,2.6*j,5.5*j,.1,0,tau);c.fill()}
   }
   // A single cut-out for twigs with hand-painted vein lines and a light rim.
   c.clearRect(768,192,256,320);
   c.save();c.beginPath();c.rect(773,199,246,300);c.clip();c.translate(897,487);c.lineCap='round';
   function leaflet(x,y,a,len){
    c.save();c.translate(x,y);c.rotate(a);c.scale(len,len);
    c.beginPath();c.moveTo(0,.07);c.bezierCurveTo(-.48,-.22,-.22,-.78,.04,-1);
    c.bezierCurveTo(.24,-.7,.46,-.24,0,.07);c.closePath();c.fillStyle='#ccd7ac';c.fill();
    c.beginPath();c.moveTo(0,.06);c.bezierCurveTo(-.48,-.22,-.22,-.78,.04,-1);
    c.quadraticCurveTo(-.095,-.5,0,.06);c.fillStyle='#fffde7';c.fill();
    c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-.05,-.4,.04,-.87);c.lineWidth=.026;c.strokeStyle='#f9ffe0';c.stroke();
    c.restore()
   }
   for(let j of [-1,1,0]){
    c.save();c.rotate(j*.51);c.beginPath();c.moveTo(0,5);c.quadraticCurveTo(-13,-63,3,-183);c.lineWidth=5;c.strokeStyle='#a2af78';c.stroke();
    for(let k=0;k<6;k++){
     const s=k%2?1:-1;
     leaflet(-5,-24-k*26,s*(1.26-k*.092),57+r()*44)
    }
    leaflet(-1,-172,-.1+r()*.26,85+r()*29);c.restore()
   }
   c.restore();c.fillStyle='#fff';c.fillRect(827,502,151,10)
  });
  woodMap.anisotropy=1;
  plantMat=new T.MeshLambertMaterial({map:woodMap,vertexColors:true,side:T.DoubleSide,alphaTest:.42});
  plantMat.customProgramCacheKey=()=>'grove25';
  plantMat.onBeforeCompile=s=>{
   s.uniforms.wind25=clock;
   s.vertexShader='attribute float bend25; uniform float wind25;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
    #ifdef USE_INSTANCING
     vec3 root25=instanceMatrix[3].xyz;
     float phase25=dot(root25.xz,vec2(.277,.17))+wind25;
     float wave25=sin(phase25+position.y*.104+position.z*.26)+.43*sin(1.84*phase25+position.x*.31);
     transformed.x+=bend25*wave25;
     transformed.z+=bend25*.39*wave25;
    #endif`)
  };return plantMat
 }
 const styles={
  oak:[0x104c43,0x32814a,0x8cc340,0xd2e965],
  copper:[0x923b3a,0xd86b2a,0xffb427,0xffdf63],
  blossom:[0xa03558,0xe65b82,0xffa7b5,0xffdfc7],
  bush:[0x114e41,0x248054,0x74b73d,0xc6e853],
  bloom:[0x104746,0x20865f,0x57ae51,0xa3da55],
  hedge:[0x144a3b,0x347744,0x6ba73b,0xbfdc4e],
  crown:[0x155545,0x378449,0x91c539,0xd8e95a]
 };

 let laneMaterial29;
 function foliageMaterial29(){
  if(laneMaterial29)return laneMaterial29;
  const base=material(),mat=laneMaterial29=base.clone();
  mat.customProgramCacheKey=()=>'laneGrove29';
  mat.onBeforeCompile=s=>{
   base.onBeforeCompile(s);
   s.vertexShader=`attribute vec4 rest29;
    attribute vec3 lowNormal29,lowTint29;
    attribute vec2 growth29;
    varying float cover29;
    `+s.vertexShader.replace('#include <color_vertex>',`#include <color_vertex>
     cover29=growth29.y;
     vColor.xyz=mix(lowTint29*instanceColor.xyz,vColor.xyz,growth29.x);`)
    .replace('#include <beginnormal_vertex>',`#include <beginnormal_vertex>
     objectNormal=mix(lowNormal29,objectNormal,growth29.x);`)
    .replace(/float wave25=[\s\S]*?transformed\.z\+=bend25\*\.39\*wave25;/,`
     // W carries the coarse wind weight. Small leaves unfurl last.
     float detail29=rest29.w<0.?smoothstep(0.04,0.93,growth29.x):growth29.x;
     transformed=mix(rest29.xyz,transformed,detail29);
     float sway29=mix(max(0.,rest29.w),bend25,detail29);
     float wave29=sin(phase25+transformed.y*.104+transformed.z*.26)+.43*sin(1.84*phase25+transformed.x*.31);
     transformed.xz+=vec2(1.,.39)*sway29*wave29;`);
   s.fragmentShader='varying float cover29;\n'+s.fragmentShader.replace('#include <alphatest_fragment>',`#include <alphatest_fragment>
     if(cover29<.999 && fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))>cover29)discard;`)
  };
  return mat
 }
 function make(kind,lod,lane=false){
  const tree=['oak','copper','blossom'].includes(kind),near=lod===2,mid=lod===1,r=seed8(387132+(tree?12:0));
  const P=[],N=[],C=[],UV=[],B=[],I=[],palette=(styles[kind]||styles.bush).map(n=>new T.Color(n)),white=new T.Color(0xffffff);
  function tone(t){t=clamp(t,.001,2.999);let k=t|0;return palette[k].clone().lerp(palette[k+1],t-k)}
  const rests=[],lowN=[],lowC=[];
  let anchor=null;
  // Fine vertices on a subdivided grid start on the associated coarse
  // triangle edge. Matching its normals, tint and UV prevents a lighting jump.
  function split29(start,m,n,lathe=false){
   if(!lane||!near||anchor)return;
   for(let j=0;j<=n;j++)for(let k=0;k<=m;k++){
    let delta=!lathe&&j%2?(k%2?m:m+1):k%2;
    if(!delta)continue;
    let i=start+j*(m+1)+k,a=i-delta,b=i+delta;
    for(let t=0;t<3;t++){
     rests[i*4+t]=(P[a*3+t]+P[b*3+t])*.5;
     lowN[i*3+t]=(N[a*3+t]+N[b*3+t])*.5;
     lowC[i*3+t]=(C[a*3+t]+C[b*3+t])*.5
    }
    rests[i*4+3]=(B[a]+B[b])*.5
   }
  }
  function v(p,n,c,b=0,u=.892,w=.008){
   if(lane&&lod){
    if(anchor)rests.push(anchor.x,anchor.y,anchor.z,-1);else rests.push(p.x,p.y,p.z,b);
    lowN.push(n.x,n.y,n.z);lowC.push(c.r,c.g,c.b)
   }
   P.push(p.x,p.y,p.z);N.push(n.x,n.y,n.z);C.push(c.r,c.g,c.b);B.push(b);UV.push(u,w);return B.length-1
  }
  // A closed, lobed crown with continuous normals at the seam and a warm upper rim.
  function lobe(o,x,y,z,light,large=true){
   let m=near?large?14:10:mid?large?10:8:large?8:6,n=near?large?8:5:mid?5:4;
   if(lane&&(!anchor||mid)){
    m=(large?8:6)*(near?2:1);n=(large?4:3)*(near?2:1)
   }
   let start=B.length,seed=o.x*1.23+o.z*.91,wind=tree?.26:.014;
   for(let j=0;j<=n;j++){
    let h=-cos(pi*j/n),w=sin(pi*j/n);
    for(let k=0;k<=m;k++){
     let a=tau*k/m,U=cos(a)*w,D=sin(a)*w;
     let f=1+.084*sin(3*a+seed+h*3)*w+.051*sin(a*5-h*4.1+seed)*w+.046*cos(h*7+seed);
     let p=V(U*x,h*y,D*z).multiplyScalar(f).add(o);
     let nr=V(U,h*1.14,D).normalize();
     let c=tone(light+.93*h+.2*U-.17*D+.16*sin(seed+3*U+D*6)).multiplyScalar(.90+.19*h);
     v(p,nr,c,wind*(.7+h*.25),.007+.484*(1-abs(k*2/m-1)),.03+.94*j/n);
     if(k&&j){let b=start+j*(m+1)+k;if(j>1)I.push(b-m-2,b-1,b-m-1);if(j<n)I.push(b-m-1,b-1,b)}
    }
   }
   split29(start,m,n);
   if(lod){
    const sr=seed8(2791+Math.round(seed*28435)),ct=tree?(near?20:lane?8:10):(near?20:9);
    for(let i=0;i<ct;i++){
     let step29=lane&&tree&&near&&!anchor&&i<8?2:1;
     let j=(Math.floor(sr()*m/step29)+Math.floor(1+sr()*(n/step29-1))*(m+1))*step29+start;
     let norm=V().fromArray(N,j*3),a=atan2(norm.z,norm.x);
     let sz=tree?(3.43+sr()*4.37):(.17+.21*sr());
     const pos=V().fromArray(P,j*3).addScaledVector(norm,-sz*.12);
     let lift=tone(light+.23+norm.y*.71+sr()*.81);
     let prev29=anchor;if(lane&&!anchor&&(mid||!tree||i>=8))anchor=pos;
     if(i%6===0&&near&&(!lane||!tree||i>=8))sprig(pos,norm.x,norm.y*.7,norm.z,a,sz*.65,wind*.98,lift);
     else twig(pos,norm,sz*1.57,wind,lift,sr()*3.5);anchor=prev29
    }
   }
  }
  // Curved ridged leaves, also used as petals. Two planes catch the light differently.
  function leaf(o,a,h,l,w,c,bend,fold=.16){
   let u=cos(a),d=sin(a),A=V(u,h,d).normalize(),S=V(-d,0,u),Y=S.clone().cross(A);
   let p=o.clone().addScaledVector(A,l*.47),n=Y.clone().lerp(up,.26).normalize();
   const j=v(o,n,c.clone().multiplyScalar(.62),bend*.59);
   v(p.clone().addScaledVector(S,w),n.clone().addScaledVector(S,.35).normalize(),c,bend);
   v(p.clone().addScaledVector(Y,l*fold),n,c.clone().multiplyScalar(1.14),bend);
   v(p.clone().addScaledVector(S,-w),n.clone().addScaledVector(S,-.35).normalize(),c,bend);
   v(o.clone().addScaledVector(A,l),n,c.clone().lerp(white,.09),bend*1.32);
   I.push(j,j+1,j+2,j,j+2,j+3,j+2,j+1,j+4,j+3,j+2,j+4)
  }
  function twig(o,normal,L,wind,c,t){
   let side=V(-normal.z,0,normal.x).normalize();
   let along=normal.clone().addScaledVector(up,.29*sin(t)).normalize();
   let tangent=side.clone().cross(along);
   side.multiplyScalar(cos(t)).addScaledVector(tangent,sin(t));
   let n=normal.clone().lerp(up,.38).normalize();
   let low=o.clone().addScaledVector(along,-.18*L);
   let tip=o.clone().addScaledVector(along,.84*L);
   let j=v(low.clone().addScaledVector(side,L*.4),n,c.clone().multiplyScalar(.65),wind*.7,.754,.024);
   v(low.clone().addScaledVector(side,-L*.4),n,c.clone().multiplyScalar(.8),wind*.7,.995,.024);
   v(tip.clone().addScaledVector(side,L*.4),n,c.clone().multiplyScalar(1.34),wind*1.56,.754,.615);
   v(tip.clone().addScaledVector(side,-L*.4),n,c.clone().multiplyScalar(1.12),wind*1.52,.995,.615);
   I.push(j,j+1,j+2,j+2,j+1,j+3)
  }
  function sprig(o,dx,dy,dz,a,L,bend,c){
   let d=V(dx,dy,dz).normalize(),S=V(-sin(a),0,cos(a));
   for(let i of [-1,0,1]){
    let p=d.clone().addScaledVector(S,i*.66);p.y+=i?.1:.58;
    leaf(o,atan2(p.z,p.x),p.y,L*(i?.85:1),L*.274,c.clone().multiplyScalar(i?.85:1.08),bend)
   }
  }
  function bud(o,l,c,t){
   for(let j=0;j<6;j++)leaf(o,t+j*tau/6,.42+.1*cos(j),l,l*.429,c,.014,.18);
   for(let j=0;j<3;j++)leaf(o,t+j*tau/3,1.3,l*.51,l*.216,new T.Color(0xffb62a),.014,.21)
  }
  function stem(arr,m,base=0xab6540,bark=true){
   let rings=B.length,c=new T.Color(base);
   for(let j=0;j<arr.length;j++){
    let [x,y,z,s]=arr[j],o=V(x,y,z),t=j/(arr.length-1);
    let dir=V(...arr[min(j+1,arr.length-1)]).sub(V(...arr[max(j-1,0)])).normalize();
    let right=V(1,0,0);if(abs(dir.x)>.86)right.set(0,0,1);
    let f=right.cross(dir).normalize(),g=dir.clone().cross(f);
    for(let k=0;k<=m;k++){
     let a=tau*k/m,n=f.clone().multiplyScalar(cos(a)).addScaledVector(g,sin(a));
     let rad=s*(1+.076*cos(a*5+j*.62)+.065*sin(3*a));
     let light=(.95+.16*cos(a*5+t*2)+.09*sin(a*3))*(bark?.67+.33*min(y/8,1):1);
     let b=v(o.clone().addScaledVector(n,rad),n,c.clone().multiplyScalar(light),0,bark?.51+.23*k/m:.892,bark?.04+.94*t:.008);
     if(j&&k)I.push(b-m-2,b-m-1,b-1,b-1,b-m-1,b)
    }
   }
   split29(rings,m,arr.length-1,true)
  }
  if(tree){
   stem([[0,-1.6,0,7.4],[-.3,3,.14,5.32],[.72,13,.51,4.34],[-.49,24,1.06,3.78],[.44,31,1.4,3.58],[-1.6,46,.6,2.79],[3,64,0,1.4]],near?(lane?12:16):mid&&!lane?11:6);
   if(lod)for(let j=0;j<8;j++){
    let a=j*2.4,u=cos(a),d=sin(a),D=j%2?9:12.2;
    if(lane&&mid)anchor=V(0,.15,0);
    stem([[u*2.3,7+j%3,d*2.3,2.5],[u*4.18,2.4,d*4.18,2.65],[u*7+.73,.64,d*7-.4,1.44],[D*u,-.43,D*d,.37]],near?8:lane?4:5,0x99533b);
   }
   for(let j=0;j<7;j++){
    let a=j*2.4,x=sin(a),z=cos(a),d=19+4.6*cos(j*1.4),y=57+8.2*sin(j*4);
    anchor=null;
    stem([[0,25+j*1.19,1,2.77],[x*d*.48,35+j*.95,z*d*.49,2.02],[x*d,y+2,z*d,1.07]],near?(lane?10:9):5,0x985138);
    if(lane)anchor=V(x*d*.48,35+j*.95,z*d*.49);
    if(near)stem([[x*d*.38,33+j*.95,z*d*.39,1.31],[x*d*.62+z*7,42+j*.77,z*d*.62-x*7,.95],[x*d*.69+z*10,y,z*d*.69-x*10,.34]],5,0x9b5c38);
    anchor=null;
    lobe(V(x*d,y+4,z*d),19+2*x,16+4*z,20,1.11+.37*cos(j*4));
    if(lane&&mid)anchor=V(x*d,y+4,z*d);
    if(lod)lobe(V(x*d*1.32,y+7,z*d*1.32),14,13,15,1.43+.32*sin(j),false);
    if(lane&&near)anchor=V(x*d,y+4,z*d);
    if(near)lobe(V(x*d*1.45-8*z,y-.2,z*d*1.45+8*x),9,10,11,1.21+.44*sin(j),false)
   }
   anchor=null;lobe(V(5,79,-4),25,22,25,1.82);
   if(lane&&mid)anchor=V(5,79,-4);
   if(lod)for(let j=0;j<4;j++)lobe(V(18*sin(j*1.57),76+sin(j*3.79)*8,18*cos(j*1.57)),17,17,16,1.52+.25*j,false);
   if(near)for(let j=0;j<13;j++){
    let a=2.4*j,u=cos(a),d=sin(a),l=6.3+r()*2.55;
    if(lane)anchor=V(l*u,.074,l*d);
    twig(V(l*u,.074,l*d),V(u,.74+r(),d).normalize(),2.8+r()*2.13,.071,tone(1.1+r()*.84),a)
   }
  }else if(styles[kind]){
   let small=kind==='hedge';
   lobe(V(0,.41,0),.72,.61,.88,1.25);
   for(let j=0;j<(lod||lane?6:3);j++){
    let a=j*2.4,u=cos(a),d=sin(a),h=.32+.12*sin(4*j);
    lobe(V(.515*u,h,d*.49),.47,.48,.52,.88+.24*j,false)
   }
   if(kind==='bloom'&&lod)for(let j=0;j<(near?13:8);j++){
    let a=j*2.4,u=cos(a),d=sin(a),R=.655+.097*cos(a*5);
    let pos=V(u*R,.54,d*R),angle=.83+.17*cos(a*7);
    if(lane)anchor=pos;
    stem([[pos.x,.34,pos.z,.008],[u*(R+.12),angle,d*(R+.12),.008]],3,0x549142,false);
    bud(V(u*(R+.12),angle,d*(R+.12)),.137,new T.Color([0xff7791,0xffefd5,0xffc337][j%3]),a)
   }
  }else if(kind==='sprout'){
   let n=8;
   for(let j=0;j<n;j++){
    let a=j*2.4,u=cos(a),d=sin(a),h=.36+r()*.53,w=.079*r()+.038;
    let nr=V(u*.44,.89,d*.44),c=tone(.65+1.1*r());
    let k=v(V(u*.10-d*w,0,d*.10+u*w),nr,tone(0));
    v(V(u*.1+d*w,0,d*.1-u*w),nr,c.clone().multiplyScalar(.6));
    v(V(u*.24-d*w*.63,h*.51,d*.24+u*w*.63),nr,c,.041);
    v(V(u*.24+d*w*.63,h*.51,d*.24-u*w*.63),nr,c,.041);
    v(V(u*.53,h,d*.53),nr,tone(2.5),.17);
    I.push(k,k+1,k+2,k+2,k+1,k+3,k+2,k+3,k+4)
   }
  }else if(kind==='daisy'||kind==='buttercup'){
   let c=new T.Color(kind==='daisy'?0xfff8e6:0xffbc27);
   for(let j=0;j<3;j++){
    let x=sin(2.4*j)*.53,z=cos(2.4*j)*.53,y=1.56-.31*j;
    stem([[x,0,z,.045],[x+.14,y*.55,z-.03,.034],[x+.19,y,z,.029]],4,0x5e9b3b,false);
    bud(V(x+.19,y-.056,z),.41-j*.042,c,j);
    for(let k=0;k<2;k++)leaf(V(x+.11,.32+.2*k,z),k*pi+j,.49,.57,.14,tone(1.2+.51*k),.022)
   }
  }else if(kind==='sorrel'){
   for(let j=0;j<3;j++){
    let x=.41*sin(j*2.4),z=.41*cos(j*2.4),y=.29+.1*j;
    stem([[x,0,z,.024],[x+.1,y,z,.016]],3,0x5f933a,false);
    for(let k=0;k<3;k++)leaf(V(x+.1,y-.02,z),j*.37+k*tau/3,.12,.52,.21,tone(1.23+j*.21),.023,.18)
   }
  }else if(kind==='fallen'){
   for(let j=0;j<3;j++)leaf(V(j*.64,.039,sin(j*3.7)),j*2.2+.45,.04,.83+j*.22,.28,new T.Color([0xe88437,0xf2b332,0xb1ac38][j]),0,.07)
  }
  let geo=new T.BufferGeometry();
  for(let [name,a,n] of [['position',P,3],['normal',N,3],['color',C,3],['uv',UV,2],['bend25',B,1]])geo.setAttribute(name,new T.Float32BufferAttribute(a,n));
  if(lane&&lod){
   geo.setAttribute('rest29',new T.Float32BufferAttribute(rests,4));
   geo.setAttribute('lowNormal29',new T.Float32BufferAttribute(lowN,3));
   geo.setAttribute('lowTint29',new T.Float32BufferAttribute(lowC,3))
  }
  geo.setIndex(I);return geo
 }
 function shade25(){
  if(!shadeMat){
   const map=tex(256,256,(c,w,h)=>{
    let r=seed8(5109);c.translate(128,128);
    for(let i=0;i<420;i++){
     let a=tau*r(),l=99*sqrt(r()),x=cos(a)*l,y=sin(a)*l;
     c.fillStyle='rgba(17,49,66,'+(.14+r()*.23)+')';
     c.beginPath();c.ellipse(x,y,6+r()*15,4+9*r(),a,0,tau);c.fill()
    }
    c.globalCompositeOperation='destination-in';let q=c.createRadialGradient(0,0,18,0,0,124);q.addColorStop(0,'#000');q.addColorStop(1,'#0000');c.fillStyle=q;c.fillRect(-128,-128,w,h)
   });map.anisotropy=2;
   shadeMat=new T.MeshBasicMaterial({map,transparent:true,opacity:.57,depthWrite:false})
  }
  return shadeMat
 }
 function put(o,d,blend=-1,cover=1,scale=1){
  const lane=blend>=0,k=o.type+d+(lane?'lane':'');
  let b=bins.get(k);
  if(!b){
   let shadow=o.type==='shadow',geo=shadow?new T.PlaneGeometry(1,1).rotateX(-pi/2):make(o.type,d,lane);
   const size=o.type==='sprout'?1600:o.type==='hedge'?288:160;
   if(lane&&d)geo.setAttribute('growth29',new T.InstancedBufferAttribute(new Float32Array(size*2),2).setUsage(T.DynamicDrawUsage));
   let m=new T.InstancedMesh(geo,shadow?shade25():lane&&d?foliageMaterial29():material(),size);
   m.count=0;m.frustumCulled=false;m.matrixAutoUpdate=false;
   m.instanceMatrix.setUsage(T.DynamicDrawUsage);group25.add(m);
   b={m,old:[],changed:false};bins.set(k,b)
  }
  let m=b.m,j=m.count;if(j===m.instanceMatrix.count)return;
  m.count++;
  if(lane&&d){
   const g=m.geometry.attributes.growth29;g.setXY(j,blend,cover)
  }
  if(b.old[j]!==o||scale!==1){
   if(scale!==1){mat4.copy(o.mat);for(let i=0;i<12;i++)mat4.elements[i]*=scale}
   b.old[j]=scale===1?o:null;m.setMatrixAt(j,scale===1?o.mat:mat4);m.setColorAt(j,o.tint);b.changed=true
  }
 }
 function entry(a,type,p,w,h,d,angle,mult=1){
  let s=V(w,h,d),v=p.clone(),tall=type==='copper'||type==='oak'||type==='blossom';
  let y=tall?51*h:type==='shadow'?0:.51*h;
  let out={type,p:v,R:tall?56*max(w,h):max(w,d,h*.66)*1.23,Y:y,tint:new T.Color(mult,mult,mult),
    mat:new T.Matrix4().compose(p,quat.setFromAxisAngle(up,angle),s)};
  if(type!=='shadow'){
    let t=sin(p.x*23.673+p.z)*.5+.5;
    out.tint.multiply(color.setRGB(.51+t*.71,.83+t*.2,1.11-t*.45))
  }
  a.push(out)
 }
 function add(zone,type,p,w,h,d,shade,angle=0){
  let r=seed8(Math.floor(p.x*2011+p.z*173.1));
  if(type!=='hedge'&&type!=='bush'&&type!=='bloom'){angle=r()*tau;w*=.87+.26*r();d*=.87+.28*r()}
  if(type==='bush'||type==='bloom')angle+=r()*.32-.16;
  entry(lists[zone],type,p,w,h,d,angle,.82+r()*.28);
  if(shade)entry(lists[zone],'shadow',V(p.x-8*w,zone===3?.072:.161,p.z+4*d),84*w,1,71*d,0)
 }
 // Fixed world cells mean the same daisies grow back in the same places.
 // Keep paths, decking, driveways and interiors clear.
 function onGrass(x,z,yard){
  if(yard){
   x-=3000;z-=3000;
   return !(x< -313||x>262||z< -291||z>180||x>-306&&x< -23&&z>-150&&z<43||abs(x)<108&&z>112||x>130&&x<191&&z>112||x< -98&&x> -223&&z>80&&z<174||abs(x)<10||z< -129&&x< -41||z>-81&&x>62&&z<87||abs(z-74)<8||abs(x-107)<18&&abs(z+167)<20)
  }
  if(x>6186&&x<6461&&z>6101&&z<6227&&(x>=6318||x<=6308&&z>6126))return false;
  if(x<=6664&&(paved35(x,z)||abs(x-6069)<17&&abs(z-5867)<24))return false;
  z=abs(z-6000);
  if(z<63.7||z>138||z>68.4&&z<94.6)return false;
  let east=x>6664;x-=east?7140:6000;
  let u=abs(x-316*Math.round(x/316));
  return z<=68.4?u>18:abs(x)<465&&u>68&&u<147&&z<(east?134:139)
 }

 // Finch lawns never move or change species. Generate a small cell only
 // when it first enters the search radius and reuse it across visits.
 const lawns29=new Map();
 function lawn29(ix,iz){
  let key=ix*4096+iz,items=lawns29.get(key);
  if(items)return items;
  items=[];lawns29.set(key,items);
  for(let i=0;i<8;i++)for(let j=0;j<8;j++){
   let xx=ix*32+i*4,zz=iz*32+j*4;
   let r=seed8(Math.imul(xx,1687741)^Math.imul(zz,90769)),u=xx+r()*4-2,v=zz+r()*4-2;
   if(!onGrass(u,v,false))continue;
   let a=r()*tau,p=r(),w=.52+r()*.78,c=r(),h=w*(.55+r()*.51);
   entry(items,p<.032?'daisy':p<.06?'buttercup':p<.16?'sorrel':p<.21?'fallen':'sprout',V(u,.018,v),w,h,w,a,.88+c*.22);
   if(c>.67)entry(items,'sprout',V(u+.83*cos(a),.018,v+.91*sin(a)),.74*w,.59*h,.89*w,a+.52,.86)
  }
  return items
 }
 function lawnFrame29(pos){
  let reach=42+12*quality29;
  if(abs(pos.y)>reach+.5)return;
  let highX=Math.floor((pos.x+reach+3)/32),highZ=Math.floor((pos.z+reach+3)/32);
  for(let i=Math.floor((pos.x-reach-3)/32);i<=highX;i++)for(let j=Math.floor((pos.z-reach-3)/32);j<=highZ;j++){
   for(let o of lawn29(i,j)){
    let d=pos.distanceToSquared(o.p);if(d>reach*reach)continue;
    hull.center.copy(o.p);hull.center.y+=1;hull.radius=2.3;
    if(!clipper11.intersectsSphere(hull))continue;
    d=sqrt(d);
    let f=ramp29((reach-d)/24)*ramp29((d-1.1)/1.7);
    if(f>0)put(o,0,-1,1,f)
   }
  }
 }
 function grassAround(yard,q,cameraP){
  const x=8*Math.round(cameraP.x/8),z=8*Math.round(cameraP.z/8),key=x+','+z+','+q;
  if(key===lastGrass)return;
  lastGrass=key;grass.length=0;
  let n=[6,10,14,17][q];
  for(let i=-n;i<=n;i++)for(let j=-n;j<=n;j++){
   if(i*i+j*j>n*n)continue;
   let xx=x+i*4,zz=z+j*4;
   let r=seed8(Math.imul(xx,1687741)^Math.imul(zz,90769)),u=xx+r()*4-2,v=zz+r()*4-2;
   if(!onGrass(u,v,yard))continue;
   let a=r()*tau,p=r(),w=.52+r()*.78,c=r(),h=w*(.55+r()*.51);
   if(abs(i)+abs(j)>=1.08*n&&p<.23)p=.64;
   entry(grass,p<.032?'daisy':p<.06?'buttercup':p<.16?'sorrel':p<.21?'fallen':'sprout',V(u,.018,v),w,h,w,a,.88+c*.22);
   if(c>.67)entry(grass,'sprout',V(u+.83*cos(a),.018,v+.91*sin(a)),.74*w,.59*h,.89*w,a+.52,.86)
  }
 }
 // Keep each species, trunk and all large shadows fixed. The narrow moving
 // detail band is evaluated against a conservative bound, not the tree top.
 let quality29=1;
 function ramp29(x){x=clamp(x,0,1);return x*x*(3-2*x)}
 function detailLane29(o,D,pos){
  let tree=o.type==='oak'||o.type==='copper'||o.type==='blossom',q=quality29;
  if(o.type==='shadow'){put(o,0);return}
  if(!styles[o.type]){
   let f=ramp29((92+17*q-D)/38);
   if(f>0)put(o,0,-1,1,f);
   return
  }
  let extent=tree?o.R*.88:o.R*1.13;
  let width=tree?35+q*10:38+q*11,edge=extent+(tree?16+q*8:23+q*10);
  let blend=ramp29((edge+width-D)/width);
  if(!blend){
   // The branch and leaf layer extends past an entire street frontage.
   let middle=tree?ramp29((edge+width+100+q*21-D)/(100+q*21)):0;
   put(o,middle?1:0,middle);return
  }
  // Dissolve only the obstructing foliage as the camera passes through it.
  let cover=1;
  if(!tree&&D<o.R*1.28){
   let away=player.distanceTo(hull.center)-D;
   cover=1-ramp29((1.28-D/o.R)/.42)*ramp29((away+.75)/2.5)
  }
  if(cover>.001)put(o,2,blend,cover)
 }
 function frame(){
  const yard=underMode===5,lane=!yard&&!court18;
  if(home26||!yard&&underMode!==6){group25.visible=false;clock.value=time*1.39;return}
  group25.visible=true;let q=detail25(),pos=camera.position;clock.value=time*1.39;
  quality29+=clamp(q-quality29,-.019,.019);
  for(let {m} of bins.values())m.count=0;
  for(let zone of yard?[3]:[0,1,2]){
   if(zone!==3&&!drivers18[zone].visible)continue;
   for(let o of lists[zone]){
    hull.center.copy(o.p);hull.center.y+=o.Y;hull.radius=o.R*1.06;
    if(lane)hull.radius=o.R*1.26;
    if(!clipper11.intersectsSphere(hull))continue;
    let D=pos.distanceTo(hull.center),s=o.R;
    if(lane){detailLane29(o,D,pos);continue}
    if(o.type==='shadow'){if(D<(125+54*q))put(o,0);continue}
    let hedge=o.type==='hedge',factor=hedge?.58:1;
    if((o.type==='bush'||o.type==='bloom'||hedge)&&D<o.R*1.12&&
       player.distanceToSquared(hull.center)>D*D)continue;
    let near=(13+q*11+s*(.64+q*.34))*factor,mid=(48+q*21+s*(1.67+q*.76))*factor;
    if(o.R<15&&D>max(189+q*65,s*26))continue;
    if(!hedge&&o.R>20)mid+=q*21;
    let lod=D<near*(o.lod===2?1.076:1)&&(!hedge||q>1)?2:D<mid*(o.lod>0?1.054:1)?1:0;
    o.lod=lod;
    if(o.type==='daisy'||o.type==='buttercup'){if(D<59+q*22)put(o,0)}else put(o,lod)
   }
  }
  if(lane)lawnFrame29(pos);
  else if(abs(pos.y)<67){
   grassAround(yard,q,pos);
   for(let o of grass){
    hull.center.copy(o.p);hull.center.y+=1;hull.radius=2.3;
    if(pos.distanceToSquared(o.p)>6.9&&clipper11.intersectsSphere(hull))put(o,0)
   }
  }
  for(let b of bins.values()){
   let m=b.m;m.visible=m.count>0;
   if(m.visible&&m.geometry.attributes.growth29)upload25(m.geometry.attributes.growth29,m.count);
   if(b.old.length>m.count)b.old.length=m.count;
   if(b.changed){upload25(m.instanceMatrix,m.count);upload25(m.instanceColor,m.count);b.changed=false}
  }
 }
 // Window views each keep their original parallax, visibility rules and local scale.
 const distant=new Map();
 function skyline(parent,arr){
  const kind='oak';
  if(!distant.has(kind))distant.set(kind,make(kind,0));
  const m=new T.InstancedMesh(distant.get(kind),material(),arr.length);
  for(let j=0;j<arr.length;j++){
   const [x,z,r,h]=arr[j];
   m.setMatrixAt(j,mat4.compose(V(x,0,z),quat.setFromAxisAngle(up,j*2.38),V(r,h,r)));
   m.setColorAt(j,new T.Color([0xf8ffcc,0xc0efc4,0x8cdcdf,0xffdf9a][j%4]))
  }
  parent.add(m)
 }
 function bark(){
  material();
  if(!barkMap){
   barkMap=tex(384,384,c=>c.drawImage(woodMap.image,514,1,246,509,0,0,384,384));
   barkMap.anisotropy=2
  }
  return barkMap
 }

 function* warmLane29(){
  for(let o of lists[0]){
   if(!styles[o.type])continue;
   for(let d of [0,1,2]){
    if(d===1&&o.type!=='oak'&&o.type!=='copper')continue;
    let key=o.type+d+'lane';
    if(bins.has(key))continue;
    put(o,d,0);
    let b=bins.get(key);
    b.m.visible=false;b.m.count=0;b.changed=false;b.old.length=0;
    yield
   }
  }
 }
 return {add,hedge,frame,skyline,bark,clear(z){lists[z].length=0},warmLane29}
})();

const Y11=(x=0,y=0,z=0)=>V(3000+x,y,3000+z);
const pool11={x:2840,z:2940,w:228,d:132,y:-.82,bed:-23,depth:22.18,top:0,i:4,bubblePool:[]};
const yardRoot11=group(scene,3000,0,3000),yardWalls11=[],ySteps11=[],shadeKit11=new Map();
yardRoot11.visible=false;
let yardBuilt11=false,chosen11=null,wildFocus11=null;
function yBox11(x,y,z,w,h,d){
 const b=uBox(3000+x,y,3000+z,w,h,d);gloomBoxes.pop();yardWalls11.push(b);return b
}
function yAction11(x,y,z,title,key,range,callback){
 return spare8(Y11(x,y,z),title,callback,5,range,key)
}
function yWin11(key,points=350){
 if(stats[key])return false;
 setStat(key,1,true);point(points,false);sfx('star');spark(player.clone().addScaledVector(up,1.7),22,0xffda52,5);save();return true
}
function yTick11(fn){ySteps11.push(fn)}
function yWarp11(x,y,z,ang=0){
 leaveWater9();warp(3000+x,y,3000+z,ang);pitch=-.072;lookTime=2.9;bugGrace=2.65;
 cameraStep(0,true)
}
function yPad11(g,x,y,z,ang,lift=33){
 let p=pad(x+3000,y,z+3000,'jump',ang,g,x,y,z);p.lift=lift;return p
}
function yShade11(g,x,y,z,w,d,opacity=.45){
 let k=Math.round(opacity*10);
 if(!shadeKit11.has(k)){let m=shadowMat.clone();m.opacity=k/10;shadeKit11.set(k,m)}
 let o=mesh(g,flatGeo,shadeKit11.get(k),x,y+.051,z);o.scale.set(w,d,1);o.rotation.x=-pi/2;return o
}
function growYard11(){
 if(yardBuilt11)return;
 // Continuous terrain and the recessed pool. No invisible top across the water.
 const floor=(l,r,t,b)=>yBox11((l+r)/2,-12,(t+b)/2,r-l,24,b-t);
 floor(-320,-274,-300,190);floor(-46,270,-300,190);
 floor(-274,-46,-300,-126);floor(-274,-46,6,190);
 yBox11(-160,-23.5,-60,228,1,132);
 for(let s of [-1,1]){
  yBox11(s<0?-321:271,73,-55,2,202,493);yBox11(-25,73,-55+s*246,592,202,2)
 }
 let g=new T.Group();
 if(typeof yardArt11==='function')yardArt11(g);
 if(typeof yardPool11==='function')yardPool11(g);
 if(typeof yardTree11==='function')yardTree11(g);
 if(typeof yardPlants11==='function')yardPlants11(g);
 if(typeof yardCastle11==='function')yardCastle11(g);
 if(typeof yardKick11==='function')yardKick11(g);
 if(typeof yardGames11==='function')yardGames11(g);
 if(typeof yardLife11==='function')yardLife11(g);
 if(story13&&typeof initYardGarage13==='function')initYardGarage13(g);
 if(typeof yardTerrain11==='function')yardTerrain11(g);
 let built=batch(g,false,65);yardRoot11.add(built);
 built.traverse(o=>{o.updateMatrix();o.matrixAutoUpdate=false});yardRoot11.updateMatrix();yardRoot11.matrixAutoUpdate=false;
 yAction11(0,1,183.4,'Go inside','returnToKitchen11',7.2,backInside11);
 yardBuilt11=true
}
function yardLabel11(p){
 let x=p.x-3000,z=p.z-3000;
 if(z>114&&abs(x)<105)return 'Patio';
 if(x>128&&x<195&&z>111&&z<163)return 'Sandcastle';
 if(x< -99&&z>82)return 'Soccer field';
 if(x>0&&z< -86&&x<179)return 'Treehouse';
 if(x< -26&&z> -152&&z<56)return 'Swimming pool';
 if(x>62&&z>=-85&&z<89)return 'Garden';
 if(x< -46&&z< -155)return 'Hedge maze';
 if(z< -54)return 'Clover field';
 return 'Back lawn'
}
function goYard11(){if(race13){toast("Speed Run","Stay inside the house.");return}
 if(!gardenOpen13()){denied13(lockReason13('yardDoor',0));return}
 if(active)cancelTrial();mailRun=null;
 if(ride)leaveRide(true);leaveWater9();const follow=tracking&&yardTask11();tracking=false;cellarTarget=-1;chosen11=null;
 growYard11();setDepth8(5);clearInput();enterAt8=time;
 yardRoot11.visible=true;camera.near=.225;camera.far=1030;camera.updateProjectionMatrix();
 for(let o of [ash8,lamp8,toolLight8,...lampPools])if(o)o.visible=false;
 hearts8=4;protect8=0;pending8=false;alarm.push.set(0,0,0);toastTime=0;
 yWarp11(0,0,151,0);pitch=.095;lookTime=4.2;
 setStat('outdoor11',1,true);if(follow&&!done(missions[focusTask]))tracking=true;else focusTask=yardNext11();
 updateGear();nearby=null;$('context').hidden=true;
 yardFrame11(0);cameraStep(.02,true);sfx('button');save()
}
function backInside11(){
 tracking=false;chosen11=null;
 shift8(0,V(72,-48,56),pi);pitch=-.035;cameraStep(0,true);
 if(typeof yardTask11==='function'&&yardTask11())focusTask=nextTask()
}
function yardEnd11(){
 signalRun12.until=0;pinkFlock12.active=false;
 leaveWater9();yardRoot11.visible=false;wildFocus11=null;chosen11=null;fairStart11=-100;
 for(const s of seeds11)s.ball.removeFromParent();seeds11.length=outdoorTargets11.length=0;
 for(let r of rides)if(r.obj.position.x>2600){r.obj.position.copy(r.home);r.obj.rotation.set(0,r.a,0);r.obj.visible=false}
}
function yardUpdate11(t){
 bugGrace=max(0,bugGrace-t);hurtFade=max(0,hurtFade-t);
 for(let f of ySteps11)f(t,time);
 if(player.y< -27||abs(player.x-2975)>296||abs(player.z-2945)>246||pending8){
   pending8=false;hearts8=4;protect8=time+9;yWarp11(0,0,168);toast('Back on the patio','Shields full',5,2)
 }
}
function yardFrame11(t){
 const p=basinAt9(camera.position),dusk=night;
 if(submerged9!==!!p){submerged9=!!p;document.body.classList.toggle('dive9',submerged9)}
 scene.fog.color.setHex(p?(dusk?0x125288:0x249ac4):dusk?0x363767:0xfff3d6);scene.fog.density=p?.024:dusk?.0038:.00215;
 renderer.setClearColor(p?0x2788bb:dusk?0x293064:0x84dcff);
 sky.color.setHex(p?0x99ffff:dusk?0xa8bcff:0xfffaff);
 sky.groundColor.setHex(p?0x328ec9:dusk?0x9672b6:0xc8c3a0);sky.intensity=p?1.72:dusk?1.09:1.57;
 sun.color.setHex(p?0x9feafc:dusk?0x7691ff:0xffedc4);sun.intensity=p?1.9:dusk?1.37:2.31;
 fill.color.setHex(0x99d4ff);fill.intensity=.71;
 for(let r of rides)r.obj.visible=r===ride||ownsRide13(r.i)&&r.obj.position.x>2650&&r.obj.position.distanceToSquared(player)<46000;
 frameLight46(2);if(typeof weather11==='function')weather11(t,!!p)
}
const outdoorTargets11=[];

// Garden harvest. Keep the picked berries and packed lunch across sessions.
// A chase only lasts 15 seconds of play, so its clock stays local.
const berries12=[[112,1,49],[104,1,32],[85,1,42]];
const carrotRun12=[[112.39,-4.81],[97.39,-4.81],[121.39,-4.81]];
const hamper12=[43,1,145];
let rootStep12=0,rootEnd12=0;
function harvestGoal12(k){
 const berry=k==='basket12',chase=k==='tug12';
 if(berry||(!chase&&stats.basket12!==3)){
  let p=null,d=Infinity;
  berries12.forEach((v,i)=>{
    if((stats.berryBits12||0)&1<<i)return;
    const q=Y11(...v),r=q.distanceToSquared(player);
    if(r<d){d=r;p=q}
  });
  return d>8?p:null
 }
 if(chase||!stats.tug12){
  const [x,z]=carrotRun12[time<rootEnd12?rootStep12:0];
  const q=rootStep12?Y11(x,3.48,z+1.3):Y11(111,3.35,-2.52);
  return q.distanceToSquared(player)>9?q:null
 }
 const q=stats.packedLunch12?Y11(...hamper12):Y11(100,1,57.1);
 return q.distanceToSquared(player)>(stats.packedLunch12?26:15)?q:null
}
// June's kitchen garden. Stems, petal fans and seed heads are built in the
// local yard frame and become part of the same static batches as the beds.
function yardPlants11(g){
 const rand=seed8(11091),leaf=0x519b38,stem=0x39753a,light=0xa1cf42,shade=0x245143,soil=0x7b442e,
 wood=0xab582f,honey=0xf4ac4b,cedar=0x793e29,bark=0x482a29,mint=0x68dac8,cream=0xffeab6,
 brass=0xf7a629,dusk=0x403447,red=0xef4641,berry=0xc72440,pink=0xff7594,teal=0x1e8581,
 indigo=0x294d65,yellow=0xffd743;
 const ss=[-1,1],mats=new Map(),cyls=new Map();
 const mat=c=>{if(c.isMaterial)return c;if(!mats.has(c))mats.set(c,lam(c));return mats.get(c)};
 const sphere=new T.SphereGeometry(1,8,5),cubeGeo=new T.BoxGeometry(),budGeo=new T.IcosahedronGeometry(1,0);
 const B=(p,x,y,z,w,h,d,c)=>{let o=mesh(p,cubeGeo,mat(c),x,y,z);o.scale.set(w,h,d);return o};
 const E=(p,x,y,z,w,h,d,c)=>{let o=mesh(p,sphere,mat(c),x,y,z);o.scale.set(w,h,d);return o};
 const bud=(p,x,y,z,w,h,d,c)=>{let o=mesh(p,budGeo,mat(c),x,y,z);o.scale.set(w,h,d);return o};
 function tube(p,x,y,z,r,h,c,n=10,base=1){
  const k=n+'x'+base;
  if(!cyls.has(k))cyls.set(k,new T.CylinderGeometry(1,base,1,n));
  const o=mesh(p,cyls.get(k),mat(c),x,y,z);o.scale.set(r,h,r);return o
 }
 function rod(p,x,y,z,X,Y,Z,r,c,n=7,base=1){
  const v=V(X-x,Y-y,Z-z),o=tube(p,(x+X)/2,(y+Y)/2,(z+Z)/2,r,v.length(),c,n,base);
  o.quaternion.setFromUnitVectors(up,v.normalize());return o
 }
 const box=(x,y,z,w,h,d,c)=>{yBox11(x,y,z,w,h,d);return B(g,x,y,z,w,h,d,c)};
 function attach(p,x,y,z){
   const baked=batch(p);baked.position.set(x,y,z);yardRoot11.add(baked);return baked
 }
 // Curved, folded blades. Broad midrib and rolled outer ends catch the sun.
 function bladeShape(petal){
  const v=[],idx=[];
  const path=petal?[[0,.12,0],[.41,.86,.17],[.79,1,.16],[1,.12,.03]]:[[0,.09,0],[.33,1,.24],[.69,.78,.25],[1,.055,-.08]];
  for(let i=0;i<path.length;i++){
   let [z,w,y]=path[i],k=i*3;
   v.push(-w,y,z,0,y+.111*w,z,w,y,z);
   if(i)for(let e=0;e<2;e++){
    let a=k+e;idx.push(a-3,a,a-2,a-2,a,a+1,a-3,a-2,a,a-2,a+1,a)
   }
  }
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(v,3));
  // Separate the reverse faces before computing normals so the underside is shaded.
  geo.setIndex(idx);const result=geo.toNonIndexed();result.computeVertexNormals();return result
 }
 const greenBlade=bladeShape(false),silkBlade=bladeShape(true);
 function blade(p,x,y,z,a,tilt,len,r,c,petal=false){
   const o=mesh(p,petal?silkBlade:greenBlade,mat(c),x,y,z);
   o.rotation.set(-tilt,a,0,'YXZ');o.scale.set(r,len*.79,len);return o
 }
 function bloom(p,r,n,colors,core){
  for(let j=0;j<n;j++)blade(p,0,-.14,0,j*tau/n,.02+.075*sin(j*4.85),r*(1+.039*sin(j*8)),r*3.28/n,colors[j%colors.length],true);
  tube(p,0,0,0,r*.42,r*.167,core,14,.97);
  E(p,0,r*.066,0,r*.408,r*.111,r*.408,core)
 }
 // Here a garden fence is about thirty units tall. Ordinary sunflowers top
 // out just below that, with a special flat blossom the toy can ride up to.
 const small=(()=>{
  const v=[],idx=[];
  for(const row of [[0,.01,0],[.38,.92,.26],[1,.04,.02]])
    for(const edge of [-1,1])v.push(edge*row[1],row[2],row[0]);
  for(let i=0;i<4;i+=2)idx.push(i,i+2,i+3,i,i+3,i+1,i,i+3,i+2,i,i+1,i+3);
  const o=new T.BufferGeometry();o.setAttribute('position',new T.Float32BufferAttribute(v,3));o.setIndex(idx);
  const p=o.toNonIndexed();p.computeVertexNormals();return p
 })();
 function frond(p,x,y,z,a,tilt,len,r,c){
  const o=mesh(p,small,mat(c),x,y,z);o.rotation.set(-tilt,a,0,'YXZ');
  o.scale.set(r,len*.79,len);return o
 }
 function sunflower(x,z,h,r,a){
  let p=group(g,x,0,z);const w=.19+rand()*.07;
  tube(p,0,h*.5,0,w,h,stem,7,1.18);yBox11(x,h*.5,z,w*2,h,w*2);
  for(let k=0;k<7;k++){
   let len=3.18+1.45*rand(),angle=a+k*2.43;
   frond(p,0,h*(.143+k*.109),0,angle,.06+.19*rand(),len,len*.38,k%2?leaf:0x73b737)
  }
  const q=group(p,0,h,0);q.rotation.set(1.19+rand()*.21,a,0,'YXZ');
  for(let k=0;k<14;k++)frond(q,0,0,0,k*tau/14,.14-.061*(k%2),r*(.96+.08*rand()),.252*r,k%3?0xffcc2f:0xff9e21);
  tube(q,0,.12,0,r*.48,.48,0x683c21,10,.82);
  bud(q,0,.339,0,r*.368,.19,r*.37,0x96481c);
  for(let k=0;k<8;k++)bud(q,r*.34*sin(k*.786),.414,r*.34*cos(k*.786),.099,.086,.097,honey);
  yBox11(x,h,z,r*1.19,r*1.38,r*1.16);
  yShade11(g,x-.95,0,z+2.54,r*2.8,r*4,.32)
 }
 for(let i=0;i<9;i++)sunflower(73+9*i,-59+rand()*3,20.5+rand()*7.4,1.69+rand()*.65,.13+rand()*.73);
 for(let i=0;i<7;i++)sunflower(228+rand()*5,-8+11.6*i,19.8+rand()*7.59,1.75+rand()*.68,-1.29+rand()*.5);
 for(let [x,z,h,r] of [[73,10,23,2.18],[80,14,22,1.92],[74,-3,26,2.35],[192,66,27.2,2.44],[199,60,23,1.94],[205,66,24,1.8]])
    sunflower(x,z,h,r,-.67);
 function bed(x,z,w,d){
  box(x,1.44,z,w,2.88,d,soil);
  for(let s of ss){
   box(x,1.65,z+s*(d*.5-.39),w+.19,3.29,.78,wood);
   box(x+s*(w*.5-.39),1.65,z,.79,3.31,d-1.73,wood);
   B(g,x,2.83,z+s*(d*.5+.047),w,.21,.126,honey);
   B(g,x,1.06,z+s*(d*.5+.047),w,.137,.128,cedar);
   for(let k=-2;k<=2;k++)tube(g,x+.224*k*w,2.31,z+s*d*.5,.143,.19,dusk,6).rotation.x=pi/2;
   for(let q of ss)box(x+s*(w/2-.84),1.96,z+q*(d/2-.84),1.68,3.92,1.68,cedar)
  }
  for(let k=0;k<18;k++)bud(g,x+(w-3)*(rand()-.5),2.88,z+(d-3)*(rand()-.5),.18+rand()*.44,.11+rand()*.15,.28+rand()*.31,k%2?0x9c5a35:0x543128);
  box(x,.64,z+d*.5+1.68,9,1.28,3.27,0xb99177)
 }
 bed(105,-27,43.4,18);bed(105,0,43.4,18);
 bed(209,-51,40.8,16.8);bed(209,-25,40.8,16.8);
 // Only the little orange collar and fern-like tops peek above the soil.
 // Pulling this one briefly reveals the entire root and its smile.
 function carrot(p,x,y,z,favorite=false){
  let q=group(p,x,y,z),r=favorite?.573:.29+rand()*.15;
  if(favorite)tube(q,0,-.97,0,r*.944,2.29,0xff7623,9,.13);
  tube(q,0,.21,0,r,favorite?1.01:.46,0xf3731c,8,.88);
  bud(q,0,favorite?.73:.47,0,r,.31,r,0xff9814);
  const n=favorite?7:4;
  for(let k=0;k<n;k++){
   let a=k*2.41+rand()*.34,len=2.96+1.33*rand(),v=.93+k*.078;
   frond(q,0,favorite?.78:.46,0,a,v,len,.34+rand()*.19,k%2?light:leaf);
   if(k%2===0)
    frond(q,.73*sin(a),1.99,.73*cos(a),a+.92,.64,1.46,.31,k%4?0x77bc42:0x52a644)
  }
  if(favorite){
   for(let s of ss){
    E(q,s*.204,.56,.517,.066,.093,.069,dusk);bud(q,s*.208-.018,.604,.571,.024,.024,.024,cream);
    E(q,s*.31,.416,.461,.078,.042,.051,0xff5758);B(q,s*.045,.356,.579,.101,.034,.034,dusk).rotation.z=s*.292
   }
   for(let k=0;k<3;k++)B(q,0,-.23-.49*k,.5-k*.116,.173,.033,.068,0xca5016)
  }
 }
 for(let k=0;k<3;k++){
  let z=-4.87+k*4.64;
  B(g,105,2.89,z,39.8,.11,1.64,k%2?0x9b5839:0x67371e);
  for(let j=0;j<12;j++){
    let x=87+3*j+(k===0?1.39:0);
    if(j===8||j===3||j===11)continue; // Leave the path to the wiggly carrot clear.
    carrot(g,x,2.91,z+rand()*.43)
  }
 }
 for(let i=0;i<7;i++)for(let k of [-1,1]){
  let p=group(g,87+i*5.96,2.95,-27+k*3.52);
  bud(p,0,1.19,0,1.49,1.52,1.48,k>0?0x84b249:0x6e4066);
  for(let n=0;n<10;n++)frond(p,0,0,0,n*2.4,.31+.1*n,2.91,.94,k<0?(n%2?0x874974:0xb8749b):(n%2?0x59933e:0xa9d455));
  yBox11(87+i*5.96,4.17,-27+k*3.52,2.58,2.61,2.58)
 }
 const root=new T.Group();carrot(root,0,0,0,true);
 const turnip=attach(root,112.39,2.98,-4.81);
 for(const [x,z] of carrotRun12){
  yShade11(g,x,2.97,z,2.61,2.46,.71);
  tube(g,x,2.96,z,.68,.071,0x532b24,9)
 }
 const flare=new T.Group();
 starStamp(flare,0,0,-.102,.797,0xff8f0d);
 starStamp(flare,0,0,.086,.609,flat(0xfff383));
 const chaseStar=attach(flare,112.39,8.44,-4.81);
 let tug=-9,rootFrom=0;
 function resetCarrot(){
  rootEnd12=0;rootStep12=rootFrom=0;tug=-9;
  rootAct.p.copy(Y11(111,3.35,-2.52));rootAct.name='Tug the carrot'
 }
 const rootAct=yAction11(111,3.35,-2.52,'Tug the carrot','carrot11',3.27,()=>{
  if(time-tug<1.16||player.distanceToSquared(rootAct.p)>10.8)return;
  let [x,z]=carrotRun12[rootStep12];
  rootFrom=rootStep12;tug=time;
  sfx('pop');launchReset();grounded=false;vel.y=13;spark(Y11(x,4.3,z),19,0xff9634,4);
  if(stats.tug12)return;
  if(!rootStep12)rootEnd12=time+15;
  if(++rootStep12===3){
    rootStep12=0;rootEnd12=0;
    rootAct.p.copy(Y11(111,3.35,-2.52));rootAct.name='Tug the carrot';
    yWin11('tug12',690);hearts8=4;
    toast('Caught you!',stats.basket12===3?'Ring the bell at the striped cart':'Find three berries around the striped cart',5,2.6);
    return
  }
  const [X,Z]=carrotRun12[rootStep12];
  rootAct.p.copy(Y11(X,3.48,Z+1.3));
  toast('Catch that carrot! '+rootStep12+' / 3','Follow the moving star • '+Math.ceil(rootEnd12-time)+' seconds',5,2.08)
 });
 // A human-height bamboo frame, twine and small bunches of tomatoes.
 for(let z of [-51,-25]){
  for(let x of [193,201,209,217,225]){
   let h=21.8+rand()*2.76;
   tube(g,x,3+h*.5,z,.214,h,0xc29a52,7,1.11);yBox11(x,3+h*.5,z,.48,h,.48);
   for(let j=0;j<3;j++){
    let y=j*5.71+7.81,v=z+1.05+sin(j+x),r=.56+rand()*.209;
    let hue=j===2?0x98c742:x===225?0xff922b:red;
    rod(g,x,y+2.31,z,x+.78,y+.34,v,.154,stem,6);
    let a=rand()*tau;
    for(let n=0;n<6;n++)frond(g,x,y+.41+n*.67,z,a+n*2.12,.31,3.08+.75*rand(),1.01,n%2?leaf:stem);
    for(let n=0;n<3;n++){
     let k=n-1;
     bud(g,x+.68+k*1.14,y-.49*k*k,v+k*.23,r,r*.92,r,hue);
     bud(g,x+.68+k*1.14,y-.49*k*k+.85*r,v+k*.23,.36,.24,.36,stem)
    }
   }
   for(let n=0;n<4;n++)frond(g,x,3,z,1.577*n,.82,4.22,1.21,n%2?leaf:stem)
  }
  for(let j=0;j<4;j++){
   let y=6.61+j*5.86;
   rod(g,189,y,z-.32,229,y,z-.32,.16,0xf0cc7d);
   yBox11(209,y,z-.32,40,.34,.39);
   for(let x of [193,201,209,217,225])B(g,x,y,z-.23,.63,.43,.91,wood)
  }
 }
 // The can's spout angles directly over the mound.
 let vessel=new T.Group();
 tube(vessel,0,0,0,10.9,22,teal,18,1.03);
 for(let y of [-10.47,-7.75,7.75,10.47])tube(vessel,0,y,0,11.34,.91,y>9?honey:mint,18);
 tube(vessel,0,11.09,0,10.26,.24,0x125466,18);
 tube(vessel,0,11.27,0,8.72,.18,0x50bfd5,18);
 for(let n=0;n<9;n++)B(vessel,sin(4*n)*5.21,11.44,cos(n*7)*4.98,1.86,.091,.22,0xbff7f4);
 for(let n=0;n<11;n++){
   let u=n*pi/11,v=(n+1)*pi/11;
   rod(vessel,10.26*cos(u),9.8+14.1*sin(u),0,10.26*cos(v),9.8+14.1*sin(v),0,1.08,n<3||n>7?mint:wood);
   if(n===0||n===10)E(vessel,10.26*cos(u),9.8+14.1*sin(u),0,1.52,1.58,1.56,honey)
 }
 rod(vessel,-4,-6,-4,-13,18,-25,1.47,mint,11,2);
 rod(vessel,-12.64,17.04,-24.1,-14.1,20.93,-27.52,4.33,honey,12,.39);
 rod(vessel,-14.1,20.93,-27.52,-14.31,21.41,-27.97,4.38,brass,12);
 const badge=group(vessel,-5.46,0,9.56);badge.rotation.y=-.49;
 tube(badge,0,0,0,4.97,.63,cream,18).rotation.x=pi/2;
 tube(badge,0,0,.45,4.44,.36,honey,18).rotation.x=pi/2;
 for(let k=0;k<6;k++)E(badge,2.32*sin(k*pi/3),2.32*cos(k*pi/3),.71,.84,1.64,.29,cream).rotation.z=-k*pi/3;
 E(badge,0,0,1.11,1.42,1.42,.39,berry);
 const can=attach(vessel,158,1.91,2.11);
 can.scale.setScalar(.167);
 yBox11(158,1.891,2.11,3.42,3.78,3.39);
 yBox11(158,5.81,2.11,2.16,.34,.33);
 yShade11(g,158,0,2.11,7.48,6.9,.61);
 tube(g,158,.087,5.58,1.21,.173,indigo,14);
 tube(g,158,.228,5.58,1.09,.12,honey,14);
 tube(g,158,.316,5.58,.98,.073,teal,14);
 E(g,158,.367,5.79,.31,.071,.39,0x7bffff);
 mesh(g,new T.ConeGeometry(.32,.54,6),0x7bffff,158,.386,5.34).rotation.x=-pi/2;
 yBox11(158,.169,5.58,2.04,.336,2.05);
 rod(g,158,.16,4.51,158,.16,3.87,.091,indigo);
 tube(g,154,.15,-2,3.34,.31,soil,14,1.04);
 yBox11(154,.144,-2,5.73,.31,5.71);
 for(let j=0;j<14;j++)bud(g,154+cos(j*tau/14)*3.18,.28,-2+3.18*sin(j*tau/14),.79,.38,.54,wood).rotation.y=pi/2-j*tau/14;
 E(g,154,.48,-2,.88,.48,.99,0x904334);
 for(let j of ss)blade(g,154,.85,-2,j*pi/2,.19,1.77,.79,light);
 const giant=new T.Group();
 tube(giant,0,15.79,0,.284,31.58,stem,9,1.29);
 for(let j=0;j<6;j++){
  const y=5.1+j*4.36,s=j%2?1:-1;
  blade(giant,0,y,0,pi/2*s,.007,4.97,1.52,j%2?leaf:light);
  rod(giant,0,y,0,s*2.47,y+1.19,0,.11,stem,6)
 }
 const flower=group(giant,0,31.71,0);flower.scale.y=.61;
 bloom(flower,3.07,17,[0xff6951,red,0xff8c59],brass);
 const stalk=attach(giant,154,0,-2);
 const skyPad=yPad11(g,154,0,18,0,44.21);
 const lit=flat(0xfff7a8);
 // Border with a few herbs and naturalized yellow and white daisies.
 for(let [x,z] of [[87,17],[120,-40],[90,-46],[195,-8],[228,-12],[198,37],[232,23],[230,45],[125,45],[85,64],[219,53],[205,-62],[125,67],[212,68],[164,-47],[168,-51],[186,22],[169,61],[135,-23],[131,-21],[116,58],[80,-17],[207,31],[139,53]]){
  for(let k=0;k<7;k++)frond(g,x,.12,z,k*tau/7,.32+rand()*.72,1.56+rand()*2.29,.63,k%2?0x8abb36:0x589434);
  for(let k=0;k<2;k++){
   const h=2.01+rand()*2.48,u=x+rand()*3.11-.73,v=z+rand()*2.47;
   tube(g,u,h*.5,v,.049,h,leaf,5);
   let head=group(g,u,h,v);head.rotation.x=rand()-.44;
   for(let j=0;j<6;j++)frond(head,0,0,0,j*1.047,.28,.532,.186,k%2?0xffb131:cream);
   bud(head,0,.127,0,.219,.19,.21,honey)
  }
 }
 for(let k=0;k<14;k++)bud(g,154+sin(k*3.51),.08,3.71+1.08*k,.37,.099,.23,0xb18855);
 const orb=new T.Group();
 for(let j=0;j<5;j++)bud(orb,sin(j*tau/5)*.39,cos(j*tau/5)*.39,0,.29,.51,.27,lit).rotation.z=-j*tau/5;
 E(orb,0,0,0,.47,.47,.36,honey);
 const pollen=attach(orb,154,33.73,-2);
 function lockBloom(){
   yBox11(154,15.76,-2,.648,31.53,.65);
   for(let j=0;j<6;j++)yBox11(154+(j%2?1:-1)*2.52,6.13+j*4.36,-2,3.91,.42,2.52);
   yBox11(154,31.741,-2,5.67,.44,3.46);yBox11(154,31.741,-2,3.61,.44,5.63)
 }
 let pour=-20,grown=!!stats.grow11,bell=-14,awake=-15,growStart=-20;
 if(grown)lockBloom();
 const drops=new T.InstancedMesh(budGeo,flat(0x7ce9ff),28);drops.frustumCulled=false;drops.visible=false;yardRoot11.add(drops);
 const drop=new T.Object3D(),spout=V();
 yAction11(158,1,6.3,'Water the seed','grow11',3.38,()=>{
  if(time-pour<3.5)return;
  pour=time;if(!grown)growStart=time+1;
  yaw=-.047;pitch=.085;lookTime=3.68;sfx('splash');
  if(!yWin11('grow11',500)){hearts8=4;toast('Fresh water','Shields full',4,1.6)}
 });
 yAction11(154,32.12,-2,'Catch the sunshine','petal11',3.86,()=>{
   if(!grown)return;
   awake=time;yWin11('petal11',750);sfx('chirp:whistle');protect8=time+31;hearts8=4;
   wave(Y11(154,32.23,-2),0xffcd4f,22);spark(Y11(154,33.6,-2),51,yellow,16);
   toast('Sun catcher','30 seconds of protection',4,2.1)
 });
 // An overturned terracotta pot, hollow all the way in. A snail has furnished it.
 const smallHome=group(g,213,0,23);
 smallHome.scale.setScalar(.36);
 const pot=group(smallHome,-213,0,-23);
 const rim=(x,y,z,w,h,d)=>yBox11(213+(x-213)*.36,y*.36,23+(z-23)*.36,w*.36,h*.36,d*.36);
 const terra=0xc55837,apron=0xe78454,lip=0xe69c58;
 function turned(points,c){
  const geo=new T.LatheGeometry(points.map(p=>new T.Vector2(...p)),20);
  mesh(pot,geo,mat(c),213,8.8,23).rotation.x=pi/2
 }
 turned([[10.23,-11],[13.73,8.16],[13.78,11],[12.61,11],[9.21,-11],[10.23,-11]],terra);
 turned([[13.29,6.48],[14.74,6.66],[14.84,10.88],[14.31,11.52],[12.49,11.51],[12.45,10.74],[13.44,10.71],[13.29,6.48]],apron);
 turned([[14.76,7.87],[14.97,7.97],[14.97,8.82],[14.76,8.91]],lip);
 tube(pot,213,8.8,12.13,10.31,1.19,cedar,20).rotation.x=pi/2;
 rim(213,9.41,12.24,19.1,18.87,1.14);
 for(let j=0;j<4;j++){
  const z=14.56+j*5.81,r=10.01+j*1.14;
  rim(213,8.35+r,z,10.28,1.28,5.84);
  for(let s of ss){
   rim(213+s*(r-.19),7.22,z,1.92,14.66,5.85);
   rim(213+s*(r-.61),1.21,z,3.97,2.41,5.82);
   rim(213+s*.67*r,8.75+r*.696,z,r*.51,r*.39,5.83)
  }
 }
 yShade11(g,213,0,23,14.7,16.9,.73);
 rim(213,.167,25,11.21,.331,11.21);
 const rug=group(pot,213,0,25);
 tube(rug,0,.088,0,6.92,.13,0x51818a,16);
 tube(rug,0,.193,0,6.45,.11,0xf1ae55,16);
 tube(rug,0,.281,0,5.97,.091,0xa44044,16);
 for(let k=0;k<12;k++)B(rug,5.25*sin(k*pi/6),.345,5.25*cos(k*pi/6),.75,.082,.75,cream).rotation.y=k*pi/6+.78;
 // Glazed round windows, miniature doorknob, mushrooms, a string of jar lights.
 B(pot,213,3.7,12.9,7,7.4,1.2,bark);
 tube(pot,213,7.35,12.96,3.47,1.11,bark,16).rotation.x=pi/2;
 B(pot,213,3.45,13.42,5.96,6.91,.51,teal);
 tube(pot,213,6.96,13.4,2.96,.62,teal,14).rotation.x=pi/2;
 for(let k=-2;k<=2;k++)B(pot,213+k*1.14,3.42,13.74,.12,6.87,.16,shade);
 for(let s of ss){
   let x=213+s*5.86;
   tube(pot,x,6.44,13.21,2.11,.66,wood,12).rotation.x=pi/2;
   tube(pot,x,6.44,13.61,1.74,.36,lit,12).rotation.x=pi/2;
   B(pot,x,6.44,13.81,3.72,.21,.23,cedar);B(pot,x,6.44,13.88,.24,3.7,.26,cedar);
   for(let j=0;j<3;j++){
    let x=213+s*(7.19+.36*j),z=21.1+j*3.52,h=j===1?4.87:2.21;
    tube(pot,x,h/2,z,.58,h,cream,8,1.47);
    E(pot,x,h,z,1.94,1.37,1.93,j===1?berry:brass);
    for(let n=0;n<5;n++)bud(pot,x+1.14*sin(1.26*n),h+1.09,z+1.13*cos(1.26*n),.32,.21,.31,cream);
    rim(x,h*.5+.53,z,2.81,h+1.06,2.82)
   }
 }
 E(pot,211,3,14.02,.44,.44,.43,honey);
 for(let j=0;j<11;j++){
   let x=203+2*j,y=14-3.2*sin(j*pi/10);
   rod(pot,x,y,27,x+2,14-3.2*sin((j+1)*pi/10),27,.07,cedar,5);
   tube(pot,x,y-.52,27,.31,.62,brass,6);bud(pot,x,y-1.07,27,.61,.77,.61,j%2?lit:cream)
 }
 const pet=new T.Group();let rustle=-9;
 E(pet,0,.67,0,2.24,.68,1.06,0x8ecc7f);
 E(pet,.67,1.93,0,1.78,1.84,1.11,0xf17e48);
 for(let j=0;j<13;j++){
   const a=j*.71,b=(j+1)*.71,r=1.53-.099*j;
   rod(pet,.67+r*sin(a),1.93+r*cos(a),1.11,.67+(r-.1)*sin(b),1.93+(r-.1)*cos(b),1.11,.161,j%3?cream:honey,6)
 }
 E(pet,-1.56,1.47,.56,1.07,1.08,.81,0xa4dc82);
 for(let s of ss){
  const x=-1.56+s*.52;
  rod(pet,x,2,.62,x+s*.23,3.09,.9,.13,leaf,6);
  E(pet,x+s*.23,3.08,.9,.42,.41,.39,cream);
  E(pet,x+s*.23,3.07,1.19,.211,.22,.18,dusk);
  bud(pet,x,1.34,1.23,.19,.114,.13,pink)
 }
 E(pet,-1.56,1.37,1.39,.17,.11,.08,dusk);
 const snail=attach(pet,214.23,.13,20.83);snail.scale.setScalar(.324);
 yAction11(213,.82,24.5,'Say hello','burrow11',3.44,()=>{
   rustle=time;yWin11('burrow11',490);sfx('chirp:whistle');yaw=0;pitch=-.29;lookTime=2;
   toast('Good morning, Poppy!','A new friend in the flowerpot',4,2.2)
 });
 // A hand-pulled berry stand and an old brass service bell.
 const cart=group(g,100,0,46);
 function strawberry(p,x,y,z,r,u){
   let q=group(p,x,y,z);q.rotation.z=u;
   tube(q,0,-r*.17,0,r,r*1.51,red,9,.34);
   E(q,0,r*.531,0,r,r*.54,r,red);
   for(let j=0;j<5;j++)blade(q,0,r*1.11,0,j*tau/5,-.48,r*1.09,r*.33,stem);
   for(let k=0;k<9;k++){
     let v=k*.64-2.48,t=k%2;
     bud(q,r*(t?.914:.672)*sin(v),r*(t?.34:-.23),r*(t?.914:.672)*cos(v),r*.087,r*.136,r*.091,cream)
   }
 }
 for(let u of ss)for(let v of ss){
  let x=8.64*u,z=4.71*v;
  for(let [offset,r,d,c] of [[0,3.01,1.21,dusk],[.67,2.45,.27,honey],[1.02,.91,.89,teal]])tube(cart,x+u*offset,3.05,z,r,d,c,12).rotation.z=pi/2;
  tube(cart,x,14.09,z,.374,21.96,teal,8);
  yBox11(100+x,12.54,46+z,.81,25.12,.81);
  yBox11(100+x,3.02,46+z,2.22,6.01,4.31)
 }
 box(100,6.67,46,18.84,6.95,11.86,cedar);
 box(100,2.22,46,14.89,2.04,9.09,wood);
 for(let j=0;j<5;j++)B(cart,0,3.91+j*1.36,6.02,18.13,1.27,.43,j%2?honey:wood);
 box(100,10.19,46,19.4,.54,12.39,wood);
 for(let x of [-4,4])for(let z of [-2.53,2.53]){
  for(let side of ss){
    B(cart,x+side*3.47,11.04,z,.22,1.16,4.03,cedar);
    B(cart,x,11.04,z+side*2.04,7.17,1.16,.23,honey)
  }
  for(let j=-3;j<=3;j++)for(let k=-1;k<=1;k++){
    let xx=x+j*.91, zz=z+k*1.13, yy=11.42+.27*rand();
    if(k===1&&j%2)strawberry(cart,xx,yy,zz,.423,(rand()-.5)*.96);
    else{bud(cart,xx,yy,zz,.44,.47,.443,rand()>.31?red:0xf95536);bud(cart,xx+.08,yy+.43,zz,.28,.114,.26,leaf)}
  }
  yBox11(100+x,11.19,46+z,7.14,1.42,4.17)
 }
 for(let k=-4;k<=4;k++){
   let x=k*2.53,c=k%2?red:cream;
   for(let s of ss)B(cart,x,26.18,4*s,2.51,.59,8.41,c).rotation.x=s*.31;
   E(cart,x,24.62,7.94,1.32,1.37,.48,c)
 }
 yBox11(100,26.12,46,22.33,2.04,15.67);
 yShade11(g,100,0,46,33,25,.58);
 
 tube(g,100,.23,54.1,1.02,.46,teal,12);E(g,100,.48,54.1,.921,.69,.92,brass);
 tube(g,100,1.27,54.1,.121,.44,indigo,8);tube(g,100,1.54,54.1,.3,.18,honey,9);
 yBox11(100,.579,54.1,1.64,1.16,1.61);
 let flying=new T.Group();strawberry(flying,0,0,0,.433,0);
 const field=attach(flying,100,11.9,51);field.visible=false;
 // A little covered picnic hamper, with a checked liner and a bent cane handle.
 const hamper=group(g,43,.34,145);
 for(let j=0;j<6;j++)B(hamper,0,j*.367+.19,0,5.11+.114*j,.395,3.63+.088*j,j%2?honey:wood);
 for(let s of ss){
  for(let i=-2;i<=2;i++)B(hamper,i,1.11,s*1.99,.206,2.06,.23,cedar);
  B(hamper,0,2.23,s*2.05,5.97,.28,.244,cedar);
  B(hamper,s*2.86,2.23,0,.24,.28,4.18,cedar);
  for(let j=0;j<10;j++){
   let a=j*pi/10,b=(j+1)*pi/10;
   rod(hamper,2.71*cos(a),2.27+2.9*sin(a),s*1.04,2.71*cos(b),2.27+2.9*sin(b),s*1.04,.164,wood,6)
  }
  for(let i=-3;i<=3;i++)B(hamper,i*.7,2.02,s*2.21,.697,.894,.12,i%2?red:cream)
 }
 B(hamper,0,2.31,0,5.36,.29,4.09,0xffd7a7);
 yBox11(43,1.517,145,5.57,2.47,4.1);yShade11(g,43,.33,145,9,6.1);
 const lunch=new T.Group();
 B(lunch,0,.24,0,1.68,.48,1.03,honey);B(lunch,0,.48,0,1.78,.113,1.16,teal);
 for(let s of ss)strawberry(lunch,.426*s,.766,.23,.31,-s*.23);
 tube(lunch,0,.829,-.341,.215,1.39,0xff7d25,9,.28).rotation.z=1.51;
 for(let j=-1;j<=1;j++)frond(lunch,.68,.83,-.34,pi*.5,.47+j*.63,.61,.14,light);
 // The flying lunchbox folds its wings when it comes to rest.
 for(let side of ss){
  B(lunch,.359*side,.247,.531,.122,.167,.063,dusk);
  B(lunch,.547*side,.227,.538,.137,.068,.054,pink);
  B(lunch,side*.041,.162,.547,.107,.047,.038,dusk).rotation.z=side*.39;
 }
 const meal=attach(lunch,43,2.8,145);meal.visible=false;
 const fins=ss.map(side=>{
   const q=group(meal,.823*side,.243,0);
   E(q,.507*side,0,-.159,.577,.052,.228,0x6fdcea);
   E(q,.432*side,.017,.14,.508,.061,.208,cream);
   return q
 });
 const hamperAct=yAction11(43,1,145,'Serve lunch','lunch12',5.39,()=>{
   if(!stats.packedLunch12||stats.lunch12)return;
   yWin11('lunch12',1050);sfx('win');wave(Y11(43,3,145),0xf7d051,9);
   hearts8=4;protect8=time+34;
   toast('Lunch is served!','June shares her picnic • 34 seconds of protection',5,2.7)
 });
 const loose=berries12.map(([x,y,z],i)=>{
   const stamp=new T.Group();
   strawberry(stamp,0,0,0,.401,.182);
   for(let k=0;k<4;k++)bud(stamp,.617*sin(k*pi/2),.771+.51*(k%2),.617*cos(k*pi/2),.097,.174,.098,lit);
   const obj=attach(stamp,x,.63,z);
   const bit=1<<i;
   const act=yAction11(x,y,z,'Pick strawberry','berryPick12_'+i,3,()=>{
     if(stats.berryBits12&bit)return;
     stats.berryBits12=(stats.berryBits12||0)|bit;
     const count=bitCount(stats.berryBits12);
     setStat('basket12',count,true);
     spark(Y11(x,.89,z),22,red,5);sfx('star');point(130,false);save();
     toast(count===3?'Basket full!':count+' / 3 berries',count<3?'Look on all sides of the cart':stats.tug12?'Ring the bell on the cart':'Chase the smiling carrot in the garden',4,2.4)
   });
   return {obj,bit,act,x,z}
 });
 const bellAct=yAction11(100,1,57.1,'Ring the bell','berry11',4.16,()=>{
   if(time-bell<1.15)return;
   bell=time;served=false;sfx('star');hearts8=4;
   if(stats.tug12&&stats.basket12===3&&!stats.lunch12){
    setStat('packedLunch12',1,true);save();
    toast('Lunch to go','Carry it to the basket on the red picnic blanket',5,3);
    if(!tracking){
      const m=yardKey11.get('lunch12'),i=missions.indexOf(m);
      if(i>=0){focusTask=i;tracking=true}
    }
   }else toast('Fresh strawberry',stats.lunch12?'Shields full':stats.basket12===3?'Catch the carrot to pack a lunch':'Find three berries near the cart to pack a lunch',4,2.3)
 });
 let served=false,lastTick=-1;
 yTick11((dt,t)=>{
  const px=player.x-3000,pz=player.z-3000,near=(x,z,r=104)=>(x-px)**2+(z-pz)**2<r*r;
  // This pad sends heroes at differing run speeds to the same blossom.
  // Assist only a direct approach. Releasing or steering away still works.
  if(grown && !ride && !grounded && !tweaks.moon && skyPad.cool>0 &&
     t<skyPad.cool+1.27 && abs(px-154)<2.86 && pz>-2 && pz<20.2 &&
     (vel.y>0 || player.y>=31.9) && vel.z<-4.1 && abs(vel.x)<3.84){
    const stickX=pointer.x+(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0);
    const stickY=pointer.y+(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0);
    const flight=(vel.y+Math.sqrt(max(0,vel.y*vel.y+54*(player.y-31.96))))/27;
    if(flight>.045 && stickY*cos(yaw)-stickX*sin(yaw)>.22)vel.z=clamp((-2-pz)/flight,-12.67,-4.21)
  }
  const waveTime=t-rustle;
  snail.visible=near(213,18,84);
  if(snail.visible){
    const hop=clamp(sin(pi*min(1,waveTime/4.4)),0,1);
    snail.position.set(214.23+sin(t*1.1)*.26,.142+hop*.714*abs(sin(t*5)),20.83+1.42*hop);
    snail.rotation.set(0,.31*sin(1.88*t)+hop*2*pi,-.091*sin(t*3)+hop*.24*sin(t*8));
  }
  const serving=(t-bell)/1.41;
  field.visible=serving<1&&near(100,56,117);
  if(field.visible){
    field.position.set(100,11.72+7*sin(pi*serving)-10.55*serving,50+7*serving);
    field.rotation.set(t*2.58,t*5,0)
  }
  if(serving>=1&&!served&&serving<1.27){
    spark(Y11(100,1.28,57),27,0xff6973,8);sfx('pop');served=true
  }
  const a=t-pour,b=t-growStart,f=clamp(b/2.1,0,1),k=f*f*(3-2*f);
  const packed=!!stats.packedLunch12,delivered=!!stats.lunch12;
  bellAct.name=stats.basket12===3&&stats.tug12&&!packed?'Ring for lunch':'Ring the bell';
  hamperAct.range=packed&&!delivered?5.39:0;
  meal.visible=packed&&(delivered?near(43,145):!ride&&!swimming9);
  if(meal.visible){
   if(delivered){meal.position.set(43,2.819,145);meal.rotation.set(0,.14,0)}
   else{meal.position.set(px,2.81+player.y+.093*sin(5.8*t),pz);meal.rotation.set(0,-playerAngle,.061*sin(4*t))}
   for(let j=0;j<2;j++)fins[j].rotation.z=ss[j]*(delivered?-.53:.22+.68*sin(t*29))
  }
  for(let {obj,act,bit,x,z} of loose){
    const taken=!!(stats.berryBits12&bit);
    act.range=taken?0:3;
    obj.visible=!taken&&near(x,z,120);
    if(obj.visible){
      obj.position.y=.734+.167*sin(t*3.91+bit);
      obj.rotation.y=t*2.46+bit;
      if(near(x,z,34)&&rand()<dt*2.3)spark(Y11(x,1.48,z),2,0xffdc54,1.14)
    }
  }
  if(rootStep12){
   if(t>=rootEnd12){
    resetCarrot();
    if(near(105,0,79))toast('It got away!','Try again at the bouncing star',5,2.38)
   }else{
    const clock=Math.ceil(rootEnd12-t);
    rootAct.name='Tug '+(rootStep12+1)+' / 3 • '+clock+'s';
    if(clock<=5&&clock!==lastTick&&near(110,-4,32)){
      lastTick=clock;toast('Catch that carrot!','Only '+clock+(clock===1?' second':' seconds')+' left',5,.96)
    }
   }
  }
  const [xf,zf]=carrotRun12[rootFrom],[xt,zt]=carrotRun12[rootStep12];
  const phase=clamp((t-tug)/1.22,0,1),hop=sin(pi*phase),fwd=phase*phase*(3-2*phase);
  const sx=mix(xf,xt,fwd),sz=mix(zf,zt,fwd);
  turnip.visible=near(111,-4.8,177);
  if(turnip.visible){
   turnip.rotation.z=.086*sin(4*t)+hop*sin(t*9)*.24;turnip.position.set(sx,2.98+hop*4.12,sz)
  }
  chaseStar.visible=!stats.tug12&&near(111,-4.8,98);
  if(chaseStar.visible){
    chaseStar.position.set(sx,8.38+.46*sin(4.06*t)+hop*4,sz);
    chaseStar.rotation.y=t*2.42;chaseStar.scale.setScalar(rootStep12?1.26:1)
  }
  if(stats.grow11&&!grown&&b>=2.1){
    grown=true;lockBloom();spark(Y11(154,32,-2),42,0xffcf52,13);
    toast('In bloom','Bounce up to the flower!',4,2.3)
  }
  const pouring=a>=0&&a<3.47,tilt=pouring?min(1,a*1.71,(3.47-a)*1.41):0;
  can.visible=near(158,2,270);
  can.rotation.set(-tilt*.46,.573,tilt*.252,'YXZ');can.position.y=1.91+tilt*.52;
  stalk.visible=!!stats.grow11&&(grown||b>0)&&near(154,-2,390);
  stalk.scale.setScalar(grown?1:max(.002,k));
  pollen.visible=grown&&near(154,-2,168);
  pollen.position.y=33.75+.29*sin(3.1*t);
  pollen.rotation.y=t*1.86;
  drops.visible=pouring&&near(154,-2);
  if(drops.visible){
    spout.set(-14.3,21.4,-27.9).multiplyScalar(.167).applyQuaternion(can.quaternion).add(can.position);
    for(let j=0;j<28;j++){
     const u=(a*.95+j/28)%1;
     const r=.08+.05*sin(j*8),h=1-u;
     drop.position.set(mix(spout.x,154,u)+r*sin(7*j),mix(spout.y,.74,u*u)+u*.38*sin(5*j),mix(spout.z,-2,u)-.73*h*u+u*.33*sin(4*j));
     drop.scale.set(r,1.9*r,r).multiplyScalar(u<a*.95&&a<2.51+u?1:0);drop.updateMatrix();drops.setMatrixAt(j,drop.matrix)
    }
    drops.instanceMatrix.needsUpdate=true
  }
  if(t-awake<2&&rand()<dt*22)spark(Y11(154+2.41*sin(t*6.9),32.41,-2+2.41*cos(t*6.9)),4,0xffbf46,6)
 })
}

// The pool's water uses a tiny sky strip and an analytic wave normal.
// No mirrors or additional scene renders. Keep the glass separate from the tiles.
// Both pool routes share their positions with the mission compass. The relay
// survives a save. A timed jump only belongs to the current visit.
const relayBuoys12=[[-68,-24],[-81,-92],[-154,-71]];
const pinkRing12=[-122,-37],dash12={visit:-2,until:0,touched:false,warn:30};
function poolGoal12(k){
 if(k==='relaySwim12'){
  const p=relayBuoys12.find((_,i)=>!(stats.buoyBits12&(1<<i)));
  return p?Y11(p[0],-1,p[1]):null
 }
 if(dash12.visit!==enterAt8||dash12.until<=time)return Y11(-103,11.8,0);
 return dash12.touched?Y11(-208,1,-23):Y11(pinkRing12[0]+2.4,-.3,pinkRing12[1]+7.46)
}
const pinkFlock12={active:false,young:[]};
function pinkGoal12(){
 if(pinkFlock12.active){
  const chick=closest(pinkFlock12.young.filter((a,i)=>!(stats.pinkParade12Bits&1<<i)));
  if(chick)return chick.p
 }
 return Y11(-211,2.224,-25.74)
}
function yardPool11(g){
 const {w:W,d:D,y:Y}=pool11,X=pool11.x-3000,Z=pool11.z-3000,ink=0x152553,blue=0x0d6ec7,cyan=0x27e6e4,teal=0x117891,milk=0xfff8d9,ivory=0xfffefa,
       banana=0xffc34b,honey=0xf39426,coral=0xed414a,berry=0xdc3266,pink=0xff7ca5,mint=0x47e6bb,cedar=0xba6137,plum=0x692938,dark=0x562c37,
       I=[-1,1],H=pi/2,skyLight=flat(0xd1fff7),soda=flat(0x43ffee),lamp=flat(0xffed88);
 const slab=(x,y,z,w,h,d,col,r=0)=>{yBox11(x,y,z,w,h,d);return r?roundBox(g,x,y,z,w,h,d,col,r):cube(g,x,y,z,w,h,d,col)};
 const el=(p,x,y,z,a,b,c,col,n=10,m=6)=>{let o=mesh(p,new T.SphereGeometry(1,n,m),col,x,y,z);o.scale.set(a,b,c);return o};
 const tube=(p,pts,r,col,n=8,k=10)=>mesh(p,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(a=>V(...a))),k,r,n,false),col);
 const hoop=(p,x,y,z,r,d,col,ang=0,n=32,k=8,l=tau)=>mesh(p,new T.TorusGeometry(r,d,k,n,l),col,x,y,z).rotation.x=ang;
 const ground=(x,y,z,w,d,mat)=>{let o=mesh(g,new T.PlaneGeometry(w,d),mat,x,y,z);o.rotation.x=-H;return o};
 const root=group(yardRoot11,X,0,Z);
 const action=(x,y,z,title,key,r,act)=>yAction11(x,y,z,title,key,r,act);
 let seed=74;
 function rnd(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
 function tileMap(c,colors,n){
  c.fillStyle=colors[0];c.fillRect(0,0,512,512);let a=512/n;
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){
   const u=i*a,v=j*a;
   c.fillStyle=colors[1+Math.floor(rnd()*(colors.length-1))];c.fillRect(u+1,v+1,a-2,a-2);
   c.fillStyle='#ffffff54';c.fillRect(u+1,v+1,a-2,1.2);c.fillRect(u+1,v+1,1,a/2)
  }
 }
 // Sunken compass on the blue mosaic, seen from the tree.
 const bed=tex(1024,592,c=>{
   c.save();c.scale(.625,.625);
   for(let j=0;j<2;j++)for(let i=0;i<4;i++){c.save();c.translate(i*512,j*512);
   tileMap(c,['#8debf8','#1d93c2','#1989bf','#2cadc8','#31a5ca','#2caac4'],32);
   c.restore()}
   c.restore();c.translate(512,296);c.scale(1.14,1.14);
   for(let r of [156,128,57]){c.strokeStyle=r===128?'#0c659d':'#58eee3';c.lineWidth=4;c.beginPath();c.arc(0,0,r,0,tau);c.stroke()}
   for(let i=0;i<16;i++){
    c.rotate(pi/8);starPath(c,0,142,7,'#c5fff1');
    if(i%2===1)continue;
    c.beginPath();c.moveTo(0,-(i%4?77:116));c.lineTo(-24,-23);c.lineTo(0,0);c.lineTo(24,-23);c.closePath();c.fillStyle=i%4?'#236291':'#a9fff0';c.fill();
    c.beginPath();c.moveTo(0,-(i%4?77:116));c.lineTo(0,0);c.lineTo(24,-23);c.closePath();c.fillStyle=i%4?'#0b4c8b':'#65d8e9';c.fill()
   }
   starPath(c,0,0,36,'#ffe08b')
 });
 const sides=tex(512,512,c=>{
  tileMap(c,['#cdfff8','#75d6e5','#54cadf','#44c0de','#63d2e6'],16);
  for(let y of [0,448]){
    c.fillStyle='#144e9e';c.fillRect(0,y,512,64);
    c.fillStyle='#8effee';c.fillRect(0,y+5,512,4);c.fillRect(0,y+55,512,4);
    for(let j=0;j<8;j++)starPath(c,32+j*64,y+32,18,j%2?'#fffacd':'#65f1f9')
  }
 });
 sides.wrapS=T.RepeatWrapping;
 const lining=new T.MeshLambertMaterial({map:sides});
 const stripGeo=w=>{const geo=new T.PlaneGeometry(w,23.04),uv=geo.attributes.uv;for(let j=0;j<uv.count;j++)uv.setX(j,uv.getX(j)*w/23.04);return geo};
 ground(X,-22.98,Z,W,D,new T.MeshLambertMaterial({map:bed}));
 for(let s of I){
   mesh(g,stripGeo(W),lining,X,-11.49,Z+s*(D/2-.01)).rotation.y=s>0?pi:0;
   mesh(g,stripGeo(D),lining,X+s*(W/2-.01),-11.49,Z).rotation.y=-s*H;
 }
 const deck=tex(512,512,c=>{
  tileMap(c,['#c8956b','#ffd89d','#fbd190','#ffdfad','#ffdda7'],8);
  for(let i=0;i<3260;i++){
    c.fillStyle=i%3?'#a352331b':'#ffffe449';c.fillRect(rnd()*512,rnd()*512,1+rnd()*4,1+rnd())
  }
 });
 deck.wrapS=deck.wrapT=T.RepeatWrapping;
 for(let [x,z,w,d] of [[-167,29.5,282,47],[-167,-138,282,24],[-291,-60,34,132],[-36,-60,20,132]]){
   const t=deck.clone();t.repeat.set(w/48,d/48);t.offset.set((x-w/2)/48,-(z+d/2)/48);t.needsUpdate=true;
   ground(x,.024,z,w,d,new T.MeshLambertMaterial({map:t}))
 }
 // Contrasting bullnose coping along every edge.
 for(let s of I){
   const dx=W/2+1.22,dz=D/2+1.22;
   for(let j=3;j<W;j+=6)cube(g,X-W/2+j,.085,Z+s*dz,5.95,.205,2.49,j%24===3?milk:ivory);
   for(let j=3;j<D;j+=6)cube(g,X+s*dx,.085,Z-D/2+j,2.49,.205,5.95,j%24===3?milk:ivory);
   for(let j of I)cube(g,X+dx*s,.085,Z+dz*j,2.43,.205,2.39,milk);
   cube(g,X,.092,Z+s*(D/2+2.95),W+6.58,.074,.667,blue);cube(g,X+(W/2+2.95)*s,.092,Z,.667,.074,D+5.14,blue)
 }
 // Surface and floor share one clock. Cheap horizon reflections vary with view
 // angle, including treetops, fence, sky, clouds, specular flashes and wakes.
 const horizon=tex(256,128,c=>{
   let f=c.createLinearGradient(0,0,0,128);
   for(let [n,a] of [[0,'#2a9ff1'],[.62,'#83ebff'],[.81,'#fff8ad'],[1,'#67bfd0']])f.addColorStop(n,a);
   c.fillStyle=f;c.fillRect(0,0,256,128);
   for(let j=0;j<33;j++){
     c.fillStyle='rgba(255,255,238,.73)';c.beginPath();c.ellipse(32+93*sin(j*2.2)+80,55+22*cos(j*2.2),12,4,0,0,tau);c.fill()
   }
   for(let j=0;j<28;j++){
     c.fillStyle=j%2?'#41996a':'#508b4a';c.beginPath();c.arc(j*10-7,99+rnd()*19,7+rnd()*22,0,tau);c.fill()
   }
   for(let j=0;j<25;j++){c.fillStyle=j%2?'#9b714d':'#c6936c';c.fillRect(j*11,115,10,14)}
 });
 horizon.wrapS=T.RepeatWrapping;
 const water=waterSheet25(W,D,1,horizon),u=pool11.surface=water.uniforms;
 const top=mesh(root,new T.PlaneGeometry(W,D,56,34),water,0,Y,0);
 top.rotation.x=-H;top.renderOrder=2;
 const wash=waterSheet25(W,D,3,null,u),rays25=waterRays25(root,u,Y);
 let lightPlane=mesh(root,causticTray25(W,D,21.93,.079),wash,0,-22.904,0);lightPlane.rotation.x=-H;lightPlane.renderOrder=-2;
 // Patio furniture. The umbrella's ribs lead into sixteen individually sewn gores.
 function umbrella(x,z,cloth){
  // The scallop's underside is 190 cm above the tile. The pole, ribs,
  // fastener and walkable shells move together when cloth clearance changes.
  const rise=scale30.cm(190)-14.87+.024,stem=rise+21.78;
  cyl(g,x,stem*.5,z,.438,stem,milk,12);cyl(g,x,.57,z,2.92,1.11,teal,20,3.28);
  cyl(g,x,1.28,z,.778,.89,teal,12);cyl(g,x,1.74,z,.69,.17,honey,12);
  cyl(g,x,rise+15.72,z,.72,1.26,teal,12);
  cyl(g,x,16.75,z,.529,1.72,teal,12);cyl(g,x,17.48,z,.562,.16,honey,12);
  yBox11(x,stem*.5,z,.94,stem,.94);yBox11(x,.58,z,5.56,1.16,5.56);
  const cone=group(g,x,rise,z),count=16;cone.scale.set(1.48,1,1.48);
  for(let i=0;i<count;i++){
    let a=tau*i/count,w=tau/count;
    const p=(t,r,h)=>[r*sin(a+w*t),h,r*cos(a+w*t)];
    let verts=[];
    for(let j=0;j<4;j++){
      let h=j/4,k=(j+1)/4,A=p(h,6.3,20.29-.24*sin(h*pi)),B=p(k,6.3,20.29-.24*sin(k*pi)),
      C=p(h,13.71,16.73-.32*sin(h*pi)),D=p(k,13.71,16.73-.32*sin(k*pi)),
      E=p(h,13.84,16.63-1.63*sin(h*pi)),F=p(k,13.84,16.63-1.63*sin(k*pi));
      verts.push(0,21.82,0,...A,...B,...A,...C,...D,...A,...D,...B,...C,...E,...F,...C,...F,...D)
    }
    let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));geo.computeVertexNormals();
    mesh(cone,geo,i%2?milk:cloth);
    let backing=geo.clone(),pts=backing.attributes.position;
    for(let h=0;h<pts.count;h+=3){
     let v=V().fromBufferAttribute(pts,h),j=V().fromBufferAttribute(pts,h+1);
     pts.setXYZ(h,j.x,j.y,j.z);pts.setXYZ(h+1,v.x,v.y,v.z)
    }
    backing.computeVertexNormals();mesh(cone,backing,i%2?0xffdb96:cloth===teal?0x0b5669:0xd54d44,0,-.13,0);
    if(i%2===0)tube(cone,[[0,15.73,0],p(0,4.87,19.58),p(0,13.74,16.48)],.107,honey,5,6)
  }
  el(cone,0,22.02,0,.89,1.18,.89,honey);
  // Broad walkable zones under the cap, following the ribs.
  for(let [r,y,h] of [[12.4,17.41,1.07],[9.54,18.88,2.19],[6.37,20.44,2.17],[3.61,21.17,2.12]]){
    for(let k of [0,1])yBox11(x,rise+y-h*.5,z,1.48*r*(k?1.12:1.84),h,1.48*r*(k?1.84:1.12))
  }
  yShade11(g,x-6,.038,z+4,62,57,.45)
 }
 // The two pairs of deck chairs share a 69 × 198 cm hinged frame.
 // The same dimensions drive the deck, feet, slope and collision boxes.
 function chair(cx,cz,col,west=false){
  const p=group(g,cx,0,cz),cm=n=>scale30.cm(n);
  p.rotation.y=west?H:pi;
  const hit=(x,y,z,w,h,d)=>west?yBox11(cx+z,y,cz-x,d,h,w):yBox11(cx-x,y,cz-z,w,h,d);
  const width=cm(69),seat=cm(34),base=cm(132),back=cm(66),slat=cm(3),beam=cm(5),
        hinge=-cm(58),slope=.958,si=sin(slope),co=cos(slope),mid=hinge+base/2,
        sx=(width-beam)/2,leg=seat-slat-beam*.7,
        spine=group(p,0,seat-slat/2,hinge);
  spine.rotation.x=slope;
  for(const dir of I){
   const x=sx*dir;
   for(const z of [hinge+cm(6),hinge+base-cm(8)]){
    cube(p,x,leg/2,z,beam*.9,leg,beam,cedar);
    hit(x,leg/2,z,beam*.9,leg,beam)
   }
   cube(p,x,seat-beam*.54,mid,beam,beam,base,cedar);
   cube(spine,x,-beam*.22,-back/2,beam,beam,back,cedar);
   cyl(p,x+dir*beam*.5,seat-slat/2,hinge,.447,.215,banana,12).rotation.z=H;
   // Sprung support from the rear foot to the reclining frame.
   const end=back*.59,dy=end*si+slat*.65,dz=end*co+cm(5);
   cube(p,x,seat-slat*1.15+dy/2,hinge+cm(5)-dz/2,beam*.65,beam*.65,hypot(dy,dz),cedar).rotation.x=atan2(dy,dz)
  }
  const stripe=(width-2*beam)/9;
  for(let j=-4;j<=4;j++){
   cube(p,j*stripe,seat-slat/2,mid,stripe,slat,base,j%2?milk:col);
   cube(spine,j*stripe,0,-back/2,stripe,slat,back,j%2?milk:col)
  }
  hit(0,seat-beam*.5,mid,width,beam,base);
  const n=8,run=back*co/n,step=back*si/n;
  for(let j=0;j<n;j++)hit(0,seat+step*(j+.5)-beam*.65,hinge-run*(j+.5),width,beam*1.3,run+.021);
  roundBox(spine,0,slat*.5+cm(3.35),-back+cm(11),cm(48),cm(7),cm(16),milk,.565);
  hit(0,seat+si*(back-cm(11)),hinge-co*(back-cm(11))+cm(4.9)*si,cm(48),cm(16),cm(8.6));
  yShade11(g,cx,.059,cz,west?45:19,west?19:45,.51)
 }
 umbrella(-161,26,coral);chair(-175,28,cyan);chair(-147,28,coral);
 umbrella(-291,-59,teal);chair(-289.5,-76,banana,true);chair(-289.5,-42,teal,true);
 // A tipped pair of sunglasses and two tiny straws.
 for(let [cx,cz] of [[-160,31],[-286,-58]]){
  const p=group(g,cx,0,cz),x=0,z=0;p.scale.setScalar(.53);
  cyl(p,x,1.76,z,1.287,3.49,coral,12,.991);cyl(p,x,3.56,z,1.369,.236,milk,12);
  cyl(p,x,2.109,z,1.215,.569,milk,12,1.172);
  tube(p,[[x,3.633,z],[x+.31,5.12,z],[x+1.403,5.237,z]],.128,blue,6,4);
  yBox11(cx,.97,cz,1.24,1.94,1.24);
  for(let s of I){
   el(p,x+s*1.317,.167,z+3.346,1.214,.149,1.047,teal);
   el(p,x+s*1.317,.233,z+3.346,.991,.168,.87,ink);
   el(p,x+s*1.317-.32,.389,z+3.205,.108,.04,.377,skyLight,7,4).rotation.y=-.58
  }
  cube(p,x,.179,z+3.33,.72,.172,.284,teal)
 }
 // Pool ladder with a curve of polished rails and a rescue float.
 for(let s of I){
  let z=-58+s*4.19;
  tube(g,[[-43.6,.17,z],[-43.64,9.79,z],[-45.58,11.51,z],[-48.35,9.78,z],[-48.75,-2.3,z],[-48.75,-17.46,z]],.326,0xb3d3ec,8,16);
  cyl(g,-43.56,.249,z,.756,.329,ink,10);
  yBox11(-43.62,4.885,z,.609,9.77,.61);
  yBox11(-48.719,-3.84,z,.606,27.14,.606)
 }
 for(let j=0;j<5;j++){
  const y=-1.52-j*3.844;
  slab(-48.481,y,-58,1.24,.37,8.36,0xaddcee);
  cube(g,-48.488,y+.183,-58,1.04,.081,7.92,teal)
 }
 slab(-36,7.108,-34,1.04,14.216,1.04,cedar);
 for(let k of I){
  const p=group(g,-36+k*.926,8.947,-34);p.rotation.y=k*H;
  for(let n=0;n<8;n++){
   let b=group(p);b.rotation.z=n*tau/8;
   hoop(b,0,0,0,4.032,1.12,n%2?coral:ivory,0,5,7,tau/8+.0002)
  }
  hoop(p,0,0,0,5.406,.115,milk,0,22,5)
 }
 yBox11(-36,9.126,-34,3.976,9.474,9.58);
 yShade11(g,-38,.025,-31,10,15,.46);
 // The broad east deck has a sun towel and a pair of abandoned flip-flops.
 const towel=group(g,-36,.099,-14);towel.scale.setScalar(.86);towel.rotation.y=-.14;
 cube(towel,0,0,0,12,.128,24,teal);
 for(let s of I){
  for(let j=0;j<4;j++)cube(towel,0,.081,(10.72-j*.56)*s,11.98,.041,.32,j?milk:banana);
  for(let j=0;j<18;j++)cube(towel,(j-8.5)*.653,-.01,12.52*s,.277,.13,1.065,milk);
  let sole=group(g,-36+s*1.42,.025,2);sole.scale.setScalar(.62);sole.rotation.y=s*.22-.24;
  roundBox(sole,0,.379,0,3.59,.732,7.267,s>0?blue:coral,.311);
  tube(sole,[[-1.511,.611,.474],[-.141,1.357,-1.314],[1.503,.62,.441]],.238,banana,7,7);
  yBox11(-36+s*1.42,.254,2,2.2,.454,4.23)
 }
 for(let k=0;k<3;k++)starStamp(towel,0,.13,(k-1)*5,1.716,k===1?banana:milk,true).scale.z=.18;
 // Broad diving board with an assisted jump from the foot of the ladder.
 slab(-103,5,13,10,10,6.3,teal,.36);
 slab(-103,10.55,6.07,9.23,.914,23.64,milk,.287);
 for(let k of I){
  cube(g,-103+k*4.021,11.091,6.18,.494,.061,22.8,blue);
  tube(g,[[-103+k*4.711,.07,19.58],[-103+k*4.711,11.734,18.32],[-103+k*4.711,14.477,16.457],[-103+k*4.711,14.29,11.17],[-103+k*4.711,10.69,10.82]],.254,cyan,8,14)
 }
 for(let j=0;j<6;j++){
   let y=1.6*(j+1);
   slab(-103,y,19.63-y*.112,9.47,.461,1.47,j%2?blue:teal)
 }
 for(let j=0;j<7;j++)cube(g,-103,11.051,7+j*1.52,6.91,.082,.289,0xb5dcdf);
 starStamp(g,-103,11.108,-0.98,2.374,banana,true).scale.z=.43;
 yPad11(g,-103,.055,30,0,31.7);
 action(-103,11.8,0,'Cannonball!','poolFlight11',4.78,()=>{
   if(player.y<10.7||ride)return;
   launchReset();grounded=false;vel.set(-3.97,27.7,-13.36);boostDir.set(-.332,0,-.945);bonusTime=2.62;
   yaw=-.78;pitch=-.28;playerAngle=yaw;lookTime=3.2;
   if(!stats.pinkDash12){
    Object.assign(dash12,{visit:enterAt8,until:time+75,touched:false,warn:30});
    toast('Flamingo dash','Touch the pink lifebuoy • 75 seconds',4,2.7)
   }
   spark(player,21,0xffda52,5);sfx('pad');yWin11('poolFlight11')
 });
 // Pink flamingo inflatable. The central hole goes through the full ring.
 const fp=group(g,-211,-.573,-39.0);
 hoop(fp,0,0,0,11.74,2.92,pink,H,40,10);
 hoop(fp,0,0,0,11.74,2.97,berry,H,40,7,.22);
 for(let j=0;j<32;j++){
  const a=tau*j/32,u=sin(a),v=cos(a);
  yBox11(-211+u*11.74,-.626,-39.0+v*11.74,3.84+1.25*abs(u),5.43,3.84+1.25*abs(v));
  if(j%2===0)el(fp,11.74*u,2.892,11.74*v,.649,.149,.59,j%4?milk:berry,8,4)
 }
 for(let k of I){
  for(let j=0;j<3;j++)el(fp,11.71*k+k*.717*j,2.557-j*.588,j*1.39-2,2.46,.995,5.44-j*.614,j%2?pink:berry,12,6).rotation.x=-.27;
  el(fp,k,2.83,-12.04,1.63,1.159,3.763,k<0?berry:pink).rotation.x=.547
 }
 tube(fp,[[0,.43,12.3],[0,4.74,13.21],[0,10.95,10.693],[0,14.15,11.349],[0,15.13,13.3]],1.754,pink,12,18);
 yBox11(-211,6.43,-27.29,3.475,13.33,3.87);
 el(fp,0,15,13.959,3.741,3.826,3.743,pink,16,10);
 el(fp,0,14.782,16.657,2.393,2.427,2.541,milk,12);
 el(fp,0,14.173,18.491,2.008,1.744,2.573,honey,12).rotation.x=.391;
 el(fp,0,13.01,20.021,1.582,1.997,1.421,ink,12).rotation.x=.21;
 yBox11(-211,14.561,-24.186,6.35,6.63,7.42);yBox11(-211,13.41,-19.683,3.52,3.08,3.04);
 for(let k of I){
  el(fp,k*3.047,15.706,15.469,.6,.984,.723,ink);
  el(fp,k*3.44,16.12,15.52,.221,.258,.23,milk,7,4);
  el(fp,k*3.187,14.368,15.054,.529,.434,.905,berry);
  for(let j=0;j<2;j++)el(fp,k*(2.066+.8*j),18.1-j*.711,13.27,.612,1.493,.635,berry).rotation.z=k*(.826+.25*j)
 }
 el(fp,.12,1.671,14.326,.812,.671,.634,banana);
 let trill=-40,lastHonk=-50;
 action(-211,2.224,-25.74,'Honk!','poolFlame11',6.371,()=>{
  trill=time;pinkFlock12.active=true;sfx('squeak9');spark(Y11(-211,13,-17.42),22,0xff96be,8);yWin11('poolFlame11');
  if(dash12.visit===enterAt8&&time<dash12.until&&dash12.touched){
    dash12.until=0;
    if(yWin11('pinkDash12',890))toast('Flamingo dash','Honk! You beat the clock!',5,2.5)
  }
 });
 // Three runaway bath toys follow shallow spirals towards the pool bed.
 for(let [x,y,z] of [[-201,-5,-27],[-219,-9,-45],[-234,-13,-32]]){
   let toy=new T.Group();
   el(toy,0,0,0,.9,.67,1.07,pink);
   el(toy,0,.85,.56,.61,.62,.62,berry);
   el(toy,0,.72,1.13,.33,.186,.42,banana);
   for(let s of I){
    el(toy,s*.785,.17,-.18,.186,.38,.669,berry);
    el(toy,s*.38,1.02,.966,.112,.112,.112,ink);
   }
   const obj=batch(toy);yardRoot11.add(obj);obj.visible=false;
   pinkFlock12.young.push({x,y,z,obj,p:Y11(x,y,z)})
 }
 yTick11((dt,t)=>{
   for(let [i,a] of pinkFlock12.young.entries()){
    const o=a.obj;o.visible=pinkFlock12.active&&!(stats.pinkParade12Bits&1<<i)&&a.p.distanceToSquared(player)<9000;
    if(!o.visible)continue;
    const th=t*.77+2*i;
    o.position.set(a.x+2.4*sin(th),a.y+.77*sin(th*2),a.z+2.4*cos(th));o.rotation.y=th+pi/2;
    a.p.set(3000+o.position.x,o.position.y,3000+o.position.z);
    if(swimming9===pool11&&player.distanceToSquared(a.p)<11){
     o.visible=false;badgeBit12('pinkParade12',i);spark(a.p,13,pink,4);sfx('squeak9')
    }
   }
 });
 // Anchor two more inflatable rings on the far side.
 for(let [x,z,r,col] of [[...pinkRing12,5.1,berry],[-102,-94,6.4,mint],[-245,-103,5.7,honey]]){
  for(let j=0;j<10;j++){
    const a=tau*j/10,p=group(g,x,-.721,z);p.rotation.y=a;
    hoop(p,0,0,0,r,1.89,j%2?milk:col,H,4,8,tau/10+.00002)
  }
  for(let j=0;j<24;j++){
    const a=tau*j/24;
    yBox11(x+sin(a)*r,-.661,z+cos(a)*r,2.96,3.62,2.96)
  }
 }
 // Three anchored practice buoys. Each gold star lights green on contact.
 const buoys=relayBuoys12.map(([x,z],i)=>{
   const p=group(g,x,-.64,z),col=[coral,blue,teal][i];
   cyl(p,0,-11.42,0,.038,21.9,teal,4);
   cyl(p,0,-21.96,0,.91,.58,ink,8,1.25);
   el(p,0,0,0,2.21,1.46,2.21,col,12,7);
   hoop(p,0,.31,0,2.07,.225,ivory,H,16,6);
   cyl(p,0,2.42,0,.139,3.36,ivory,7);
   cyl(p,0,1.27,0,1.09,.37,banana,10,1.54);
   const crown=new T.Group();
   starStamp(crown,0,0,0,1.64,banana);
   for(const s of I)starStamp(crown,0,0,s*.31,1.24,flat(0xfff9a5));
   const beacon=batch(crown);root.add(beacon);
   beacon.position.set(x-X,4.21,z-Z);
   yBox11(x,-.58,z,3.46,2.59,3.46);
   yBox11(x,2.58,z,.34,4.21,.34);
   return {x,z,beacon,bit:1<<i}
 });
 const checkPoolEvents=(t,x,y,z,near)=>{
   for(let b of buoys){
     let found=!!(stats.buoyBits12&b.bit),d=hypot(x-b.x,z-b.z);
     if(!found&&swimming9===pool11&&y> -5.6&&d<5.3){
       stats.buoyBits12=(stats.buoyBits12||0)|b.bit;
       const count=bitCount(stats.buoyBits12);setStat('relaySwim12',count,true);
       point(180,false);sfx('star');spark(Y11(b.x,3.6,b.z),16,banana,4.2);
       if(count<3)toast('Star swimmers',count+' / 3 buoys',3,1.75);
       save();found=true
     }
     if(found!==b.found){
       b.found=found;
       for(let m of b.beacon.children)m.material.color.setHex(found?0x44ff99:0xffffff)
     }
     if(near)b.beacon.rotation.y=found?.41:t*1.68+b.bit;
   }
   if(!dash12.until||dash12.visit!==enterAt8)return;
   const left=dash12.until-t;
   if(left<=0){
     dash12.until=0;
     if(near)toast('Time’s up','Try another cannonball!',2,2.2)
   }else if(!dash12.touched&&!ride&&y<1.72&&y> -5.9&&hypot(x-pinkRing12[0],z-pinkRing12[1])<8.46){
     dash12.touched=true;sfx('star');spark(player,19,pink,4.5);
     toast('Honk the flamingo!',Math.ceil(left)+' seconds left',4,2.46)
   }else if(dash12.warn&&left<=dash12.warn){
     if(near)toast(dash12.touched?'Honk the flamingo!':'Touch the pink lifebuoy',dash12.warn+' seconds left',3,1.72);
     dash12.warn=dash12.warn===30?10:0
   }
 };
 // Vinyl beach ball with alternating panels and valve, about 40 cm across.
 const beach=group(g,-76,1.04,-39);beach.rotation.set(.7,.2,.93);
 for(let i=0;i<8;i++)mesh(beach,new T.SphereGeometry(3.35,4,14,i*pi/4,pi/4),i%2?ivory:[blue,coral,banana,mint][i/2]);
 for(let s of I)cyl(beach,0,3.32*s,0,.697,.11,ivory,14);
 cyl(beach,0,3.4,0,.194,.08,blue,8);
 yBox11(-76,.98,-39,5.14,5.63,5.14);
 // The sunken model ship left a trail of treasure across the tiles.
 const boatSize=.59,ship=group(g,-216,-23,-87);ship.scale.setScalar(boatSize);
 const shipBox=(x,y,z,w,h,d)=>yBox11(-216+x*boatSize,-23+y*boatSize,-87+z*boatSize,w*boatSize,h*boatSize,d*boatSize);
 const plank=(x,y,z,w,h,d,c)=>{cube(ship,x,y,z,w,h,d,c);shipBox(x,y,z,w,h,d)};
 plank(0,1.39,0,24,2.76,31,plum);
 for(let j=0;j<11;j++)cube(ship,-10.78+j*2.149,2.822,0,2.11,.093,30.97,j%3?0xcc7748:0xe0925a);
 for(let k of I){
   for(let [z,l,h] of [[-10.6,10.88,8.894],[5,20.27,6.492]]){
    plank(k*11.286,h*.5+.08,z,2.48,h,l,coral);
    plank(k*11.25,h+.146,z,2.597,.311,l-.041,banana);
    cube(ship,k*12.542,h-.9,z,.17,.59,l-.37,plum)
   }
   for(let j=0;j<4;j++){
    const p=group(ship,k*12.52,3.081,-9.546+j*6.94);p.rotation.y=k*H;
    cyl(p,0,0,.056,1.274,.274,banana,12).rotation.x=H;
    cyl(p,0,0,.251,.925,.17,ink,12).rotation.x=H;
    el(p,-.316,.274,.38,.153,.374,.066,soda,7,4).rotation.z=-.63
   }
   for(let j=0;j<3;j++){
     let x=(9.616-j*3.816)*k;
     plank(x,3.9,-17.731-j*2.572,4.389,7.73,2.7,coral);cube(ship,x,7.954,-17.731-j*2.572,4.461,.471,2.757,banana)
   }
   tube(ship,[[k*11.17,9.41,-15.12],[k*11.24,14.5,-16.97],[0,17.181,-8.5]],.144,cedar,5,6)
 }
 plank(0,7.01,-11.24,21.52,1.152,8.966,cedar);
 plank(0,5.767,-15.233,20.51,5.858,1,plum);
 cyl(ship,0,11.33,-6.57,.518,17.22,cedar,8);
 shipBox(0,11.33,-6.57,1.036,17.22,1.036);
 cyl(ship,0,18.68,-6.57,.315,18.788,honey,8).rotation.z=H;
 // Ragged striped sail billowing toward the deep end.
 for(let j=0;j<9;j++){
   let x=-8+j*2,verts=[];
   for(let v=0;v<5;v++){
     let point=(n,w)=>[w,18.55-(9.32-.092*j%2)*n/5,-6.77-2.62*sin(n*pi/5)];
     let A=point(v,x-1),B=point(v,x+1),C=point(v+1,x-1),D=point(v+1,x+1);
     verts.push(...A,...C,...B,...B,...C,...D,...B,...C,...A,...D,...C,...B)
   }
   let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));geo.computeVertexNormals();
   mesh(ship,geo,j%2?berry:milk)
 }
 shipBox(0,13.875,-8.497,17.995,9.212,2.854);
 // The chest remains open once found.
 const lid=group(root,-216-X,-23+5.67*boatSize,-87-1.881*boatSize-Z),lidParts=new T.Group();lid.scale.setScalar(boatSize);
 plank(0,4.214,-.13,7.667,2.671,4.81,plum);
 plank(0,5.343,-.13,7.776,.398,4.921,banana);
 for(let s of I){
  cube(ship,s*2.433,4.169,2.325,.873,2.708,.146,honey);
  cube(lidParts,s*2.433,.745,2.47,.775,1.542,4.998,honey)
 }
 roundBox(lidParts,0,.611,2.47,7.682,1.463,4.981,coral,.591);
 cube(lidParts,0,-.06,4.981,1.683,1.707,.293,banana);
 cyl(lidParts,0,.003,5.201,.358,.212,ink,7).rotation.x=H;
 lid.add(batch(lidParts));lid.rotation.x=stats.poolGold11?1.745:0;
 for(let i=0;i<13;i++)cyl(ship,2.973*sin(i*2.344),5.653,1.65*cos(i*3.891)-.13,.596,.219,i%3?banana:lamp,8).rotation.z=.335*cos(i);
 let reward=group(root,-216-X,-18.1,-87-Z);starStamp(reward,0,0,0,1.414,lamp);
 action(-216,-20.63,-84.08,'Open the chest','poolGold11',5.42,()=>{
  if(yWin11('poolGold11',780))toast('Captain June','A star from the deep',5,2.71);
  sfx('win');spark(Y11(-216,-18,-87),41,0xffd038,7)
 });
 // An old pool strainer, hanging from its last hinge.
 const pipe=group(g,-273.875,-16.86,-94);pipe.rotation.y=H;
 cyl(pipe,0,0,.091,4.335,.381,ink,26).rotation.x=H;
 hoop(pipe,0,0,.364,4.303,.497,0xb9dbe8,0,30,7);
 hoop(pipe,0,0,.409,3.637,.219,teal,0,30,7);
 for(let k=0;k<9;k++)el(pipe,4.342*cos(tau*k/9),4.342*sin(tau*k/9),.839,.134,.132,.135,0x476b8e,6,4);
 const gate=group(pipe,-4.137,0,1.112);gate.rotation.y=-1.12;
 hoop(gate,3.721,0,0,3.776,.338,0x7299a9,0,28,7);
 for(let k=-3;k<=3;k++)cyl(gate,k+3.722,0,0,.177,2*sqrt(14.24-k*k),0x739bad,6);
 for(let h of [-1,1])cyl(pipe,-4.016,h*.918,.973,.379,1.516,honey,8);
 yBox11(-269.484,-16.826,-91.504,6.961,7.373,1.362);
 action(-272,-17,-94,'Slip through','poolPipe11',4.38,()=>{
   yWin11('poolPipe11',470);tracking=false;cellarTarget=-1;
   shift8(4,V(1857,.023,609.7),pi);
   setStat('drainRoute9',1,true);sfx('splash');save()
 });
 // Five freestanding diving rings weighted to the bottom.
 const rings=[],marks=[[-115,-8,-18,.21],[-112,-11,-44,.09],[-119,-13,-73,.57],[-148,-12,-95,1.31],[-186,-15,-89,1.79]];
 for(let j=0;j<marks.length;j++){
    const [x,y,z,a]=marks[j],p=group(g,x,y,z);p.rotation.y=a;
    hoop(p,0,0,0,5.27,.534,[banana,pink,mint,coral,banana][j],0,32,7);
    for(let h=0;h<8;h++){
     const q=group(p);q.rotation.z=h*pi/4-.088;
     hoop(q,0,0,0,5.27,.603,milk,0,2,7,.176)
    }
    const height=y+23-5.27;
    cyl(p,0,-5.27-height/2,0,.281,height,blue,8);
    cyl(p,0,-y-22.63,0,1.441,.668,ink,10,1.837);
    const center=new T.Group();starStamp(center,0,0,0,1.14,lamp);let badge=batch(center);root.add(badge);
    badge.position.set(x-X,y,z-Z);rings.push({x,y,z,a,badge,j});
 }
 // Small coral outcrops, scattered coins and the missing plastic fish.
 for(let k=0;k<12;k++){
   let x=X+sin(k*2.387)*(k%3?100:67),z=Z+cos(k*2.387)*(k%3?55:48);
   if(x< -202&&x> -231&&z< -70&&z> -110)continue;
   let p=group(g,x,-22.96,z);p.rotation.y=k;
   for(let j=0;j<5;j++){
     const h=1.43+rnd()*2.27;
     let stalk=group(p,1.84*sin(j),-.24,1.633*cos(j));stalk.rotation.z=.61*sin(j+.54);
     el(stalk,0,h*.475,0,.464,h*.68,.283,[0x058c83,0x19cf92,0x78cc63][j%3],6,4)
   }
   el(p,1.627,.38,.532,1.673,.742,1.523,0x536899,8,4);
   let h=group(p,-2.344,.103,.515);h.rotation.x=-H;starStamp(h,0,0,0,1.071,k%2?coral:honey)
 }
 for(let i=0;i<12;i++){
  const x=-210+i*1.48+sin(i)*1.7,z=-75+i*2.832;
  cyl(g,x,-22.73,z,.673,.21,banana,8)
 }
 const school=[];
 for(let j=0;j<3;j++){
   let p=new T.Group(),col=[banana,pink,mint][j];
   el(p,0,0,0,1.434,.876,.597,col);el(p,-1.41,0,0,.54,.875,.266,coral,7,4);
   for(let s of I){el(p,.729,.185,s*.432,.223,.231,.12,ink,7,4);el(p,-.23,-.211,s*.528,.445,.255,.18,honey,7,4)}
   const fish=batch(p);root.add(fish);school.push(fish)
 }
 // Animated bubbles reuse one camera-facing batch even while swimming.
 const wet=tex(64,64,c=>{
  let f=c.createRadialGradient(32,32,0,32,32,30);
  f.addColorStop(0,'#b7ecff08');f.addColorStop(.81,'#d5fbff51');f.addColorStop(.934,'#ffffffe8');f.addColorStop(1,'#bef9ff00');c.fillStyle=f;c.fillRect(0,0,64,64);c.fillStyle='white';c.beginPath();c.ellipse(21,17,6,3,-.49,0,tau);c.fill()
 });
 let bubbles=new T.InstancedMesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:wet,transparent:true,depthWrite:false}),55);
 root.add(bubbles);bubbles.frustumCulled=false;
 let drip=0,wake=0,cache=new T.Object3D();
 yTick11((dt,t)=>{
   let x=player.x-3000,y=player.y,z=player.z-3000,near=hypot(x-X,z-Z)<163;
   checkPoolEvents(t,x,y,z,near);
   u.uTime.value=t;u.sun9.value=night?.43:1;
   const submerged=player.y<Y-1.02;
   const wet25=camera.position.y<Y-.14;lightPlane.visible=(near||player.y>29)&&(wet25||detail25()>0);rays25.visible=near&&wet25&&detail25()>0;
   lid.visible=near;reward.visible=near&&!!stats.poolGold11;bubbles.visible=near&&player.y<15;
   for(let item of rings)item.badge.visible=near&&!(stats.hoops11&(1<<item.j));
   for(let a of school)a.visible=near;
   if(!near)return;
   if(lid.rotation.x<1.745&&stats.poolGold11)lid.rotation.x=min(1.745,lid.rotation.x+dt*3.147);
   reward.rotation.y=t*1.65;reward.position.y=-17.75+.698*sin(t*2.36);
   if((t-trill)<1.27&&t>lastHonk){sfx('squeak9');lastHonk=t+.424;spark(Y11(-211,13,-17.42),6,0xff96be,4)}
   if(abs(y-Y)<2.18&&hypot(vel.x,vel.z)>1.08&&wake<t){
    u.wake9.value.set(x-X,Z-z,0);wake=t+1.276
   }
   if(u.wake9.value.z>=0)u.wake9.value.z+=dt;
   for(let {x:a,y:b,z:c,badge,j} of rings){
    if(!badge.visible)continue;
    badge.rotation.y=t*1.563;badge.position.y=b+.254*sin(j+t*3.373);
    if(submerged&&hypot(x-a,y+.84-b,z-c)<4.055){
     stats.hoops11=(stats.hoops11||0)|(1<<j);badge.visible=false;
     point(75,false);sfx('star');spark(player,12,0xffcc42,3.44);
     if(stats.hoops11===31)yWin11('poolRing11',775);
     else toast('Diving hoops',bitCount(stats.hoops11)+' / 5',3,1.73);
     save()
    }
   }
   for(let j=0;j<school.length;j++){
    let a=t*.258+j*.316,p=school[j];
    p.position.set(29*sin(a),-12+3.14*cos(2*a+j),28*cos(a)-4);
    p.rotation.set(0,a+.14*sin(11*t+j),.093*cos(t+j))
   }
   if(!bubbles.visible)return;
   if(t>drip){
    spawnBubble9(pool11,2782+rnd()*3,-18.47,2912,.21+rnd()*.27);
    if(x< -179&&z< -64)spawnBubble9(pool11,2727.74+rnd()*2,-17.03,2906+rnd(),.18+rnd()*.19);
    if(submerged)spawnBubble9(pool11,player.x+.261,player.y+1.14,player.z,.122+rnd()*.161);
    drip=t+.212
   }
   let n=0;
   for(let j=pool11.bubblePool.length-1;j>=0;j--){
    let a=pool11.bubblePool[j],age=t-a.a,h=-23+a.y+age*a.s;
    if(h>Y-.071){pool11.bubblePool.splice(j,1);continue}
    cache.position.set(a.x+.4*sin(3*age+j),h,a.z+.38*cos(2*age+j));
    cache.quaternion.copy(camera.quaternion);cache.scale.setScalar(2*a.r*min(1,age*6));cache.updateMatrix();bubbles.setMatrixAt(n++,cache.matrix)
   }
   bubbles.count=n;bubbles.instanceMatrix.needsUpdate=true
 })
}

// An unmarked route from the cracked second strainer in the outfall. It must be
// usable even before the first visit to the garden, so register just this spot
// upfront, with no sign, sprite texture or outdoor geometry in the tunnels.
underSpots.push({p:V(1857,.996,606.398),name:'Follow the bubbles',m:4,range:2.957,key:'drainPool11',
 sign:{visible:false},act:()=>{
   if(ride||active||time<enterAt8+.32)return;
   if(!gardenOpen13())return denied13('Blow out the birthday candles to open this route.');
   goYard11();yWarp11(-266,-16.606,-94,pi/2);yWin11('poolPipe11',470);
   waterStatus9();yardFrame11(0);sfx('splash');save()
 }});

// June's crow's nest. All of the motion is local to the garden, including
// the counterweighted basket, the return cable and a small wind-up visitor.
function yardTree11(g){
 const rand=seed8(39951),pick=a=>a[Math.floor(rand()*a.length)],
 bark=[0x673540,0x854237,0x9b533a,0x71333b],leaf=[0x2f905c,0x46a863,0x89bf45,0xbdd637,0x62b74a],
 boards=[0xd78049,0xe69b58,0xde8950,0xf3a257],dark=0x603043,wood=0x904539,red=0xe34837,
 yellow=0xffb72e,peach=0xffde92,rope=0xedb567,blue=0x187e98,sea=0x23b7b6,milk=0xfff0bf,
 navy=0x172342,aqua=flat(0x8dfffa),sun=flat(0xffea85),lit=flat(0xfff5c3),pairs=[-1,1];
 const b=(...a)=>cube(g,...a),y=(x,h,z,r,t,c,n=10,r2=r)=>cyl(g,x,h,z,r,t,c,n,r2),
 B=(x,h,z,w,t,d,c)=>{yBox11(x,h,z,w,t,d);return b(x,h,z,w,t,d,c)},
 globe=new T.IcosahedronGeometry(1,0),smooth=new T.IcosahedronGeometry(1,1);
 function orb(x,h,z,w,t,d,c,n=0,p=g){
  let o=mesh(p,n?smooth:globe,c,x,h,z);o.scale.set(w,t,d);return o
 }
 const bark25=new T.MeshLambertMaterial({color:0xcb8664,map:forest25.bark()});
 function line(a,e,r,c,n=6,s=r,p=g){
  let v=V(...a),u=V(...e),o=cyl(p,...v.clone().lerp(u,.5).toArray(),s,v.distanceTo(u),c,n,r);
  if(r>1.34&&(bark.includes(c)||c===wood||c===0x804539))o.material=bark25;
  o.quaternion.setFromUnitVectors(up,u.sub(v).normalize());return o
 }
 function disk(x,h,z,r,t,c,n=16){let o=y(x,h,z,r,t,c,n);o.rotation.x=pi/2;return o}
 function plank(x,h,z,w,d){return b(x,h,z,w,.96,d,pick(boards))}
 function deck(x,h,z,w,d,n){
  b(x,h-1.49,z,w-.39,1.56,d-.34,dark);
  for(let j=0;j<n;j++)plank(x-w/2+w*(j+.5)/n,h-.48,z,w/n-.082,d);
  for(let s of pairs){
   b(x,h-1.13,z+s*(d/2+.26),w+.4,2.12,.53,wood);
   b(x,h-2.7,z+s*(d/2-2),w+.8,2.55,2.22,dark)
  }
  yBox11(x,h-1.24,z,w,2.48,d)
 }
 function fence(x,z,endX,endZ,h=68){
  const n=Math.ceil(hypot(x-endX,z-endZ)/11);
  for(let j=0;j<=n;j++){
   const u=mix(x,endX,j/n),v=mix(z,endZ,j/n);
   B(u,h+7.31,v,1.42,14.62,1.42,wood);
   b(u,h+14.84,v,1.78,.57,1.78,peach)
  }
  let w=abs(x-endX),d=abs(z-endZ);
  for(let j of [3.65,8.91,14.21])B((x+endX)/2,h+j,(z+endZ)/2,w+1.04,1.14,d+1.04,j<3?wood:boards[2])
 }
 function cord(a,e,dip,n,flags){
  let last=a;
  for(let j=1;j<=n;j++){
   let f=j/n,pt=[mix(a[0],e[0],f),mix(a[1],e[1],f)-dip*sin(f*pi),mix(a[2],e[2],f)];
   line(last,pt,.106,navy,4);
   if(j<n){
    let [x,h,z]=pt;
    if(flags){
     let m=y(x,h-1.6,z,1.95,3.35,[red,peach,blue,yellow,sea][j%5],3,.06);
     m.rotation.y=atan2(a[2]-e[2],e[0]-a[0]);m.rotation.z=(rand()-.5)*.48
    }else{
     y(x,h-.35,z,.24,.64,navy,6);
     orb(x,h-1,z,.51,.68,.51,j%3?sun:lit);
    }
   }
   last=pt
  }
 }
 // Split trunk, exposed buttresses and a partly concealed mossy den.
 let x0=114,z0=-169;
 const vein=(x,z,dx,dz,h,r)=>{
  let mid=[x+dx*.58,h*.45,z+dz*.58];
  line([x,h,z],mid,r,pick(bark),7,r*.63);line(mid,[x+dx,-.8,z+dz],r*.71,pick(bark),7,1.7)
 };
 line([114,-5,-169],[114,29,-169],20,0x854337,13,15.7);
 line([114,26,-169],[115,76,-167],16.39,0x884539,13,13.45);
 line([115,74,-167],[107,138,-172],13.7,bark[1],11,7);
 yBox11(114,15,-169,30,30,29);yBox11(114,48,-169,24,36,24);yBox11(112,88,-168,22,40,22);
 for(let j=0;j<13;j++){
  let a=tau*j/13,c=cos(a),s=sin(a);
  line([114+18.5*s,0,-169+18.5*c],[114+14.35*s,41,-168+14.35*c],1.9,pick(bark),5,.41);
  line([114+14.53*s,38,-168+14.53*c],[110+11.14*s,101,-171+11.14*c],1.55,pick(bark),5,.28);
  if(j%2===1&&j!==7)vein(x0,z0,s*32,c*36,19+rand()*9,9.4)
 }
 // Curling shelf fungi, moss and cracked ridges mark the trunk.
 for(let j=0;j<9;j++){
  let h=4.1+j*2.57,x=106.9+5.15*sin(j*.95),z=-151.81-.17*h-.18*abs(111-x);
  y(x,h,z,3.27,.44,milk,11,2.73);
  y(x,h+.62,z,2.42,.85,j%2?0xa54226:0xe47835,11,3.28);
  yBox11(x,h+.34,z,4.58,1.39,4.19)
 }
 for(let j=0;j<7;j++){
  let h=68.4+j*2.21,x=120+3.42*cos(j*.92),z=-154.82-.02*(h-70);
  y(x,h,z,2.35,.43,peach,9,1.68);y(x,h+.51,z,1.71,.65,0xd3542d,9,2.33);
  yBox11(x,h+.33,z,3.12,1,3.11)
 }
 for(let j=0;j<14;j++){
  let x=122+5.11*cos(j*.51),z=-162+8.82*sin(j*.51);
  orb(x,68.31,z,2.16,.95,2.72,pick([leaf[1],leaf[2],leaf[4]]));
 }
 for(let j=0;j<4;j++){
  let u=111+j*2.51;
  line([u,69,-153.6],[u-.91,80+2.31*cos(j),-153.63],.97,bark[j],5,.32)
 }
 for(let [x,h,z,f] of [[114,35,-153.76,1.22],[106,75,-156.7,.72]]){
  for(let j=0;j<3;j++){
   let knot=mesh(g,new T.TorusGeometry((3.35-.96*j)*f,.285*f,4,14),j===1?0xb16937:dark,x,h,z+.07*j);
   knot.scale.y=1.48;knot.rotation.z=-.17
  }
 }
 // The den sits behind two fallen limbs. Its tiny occupant guards June's first coin.
 for(let s of pairs){
  line([99+s*7,0,-190],[99+s*3,8,-190],3.2,bark[0],7,2.4);
  yBox11(99+s*7,2.56,-190,4,5.12,6);
  orb(99+s*5,7.59,-190,5,2.2,4,0x638734)
 }
 line([91,8,-190],[107,9,-190],2.6,wood,7);yBox11(99,8,-190,15,3.62,4.6);
 yShade11(g,99,0,-190,15,22,.8);
 let squirrel=new T.Group();
 for(let s of pairs){
  orb(.38*s,.21,.13,.32,.25,.45,wood,0,squirrel);
  orb(.49*s,1.88,-.12,.24,.41,.18,wood,0,squirrel)
 }
 orb(0,.78,0,.64,.79,.61,0xe77838,1,squirrel);
 orb(0,1.34,0,.82,.66,.65,0xf59b4e,1,squirrel);
 orb(0,1.22,.48,.47,.31,.28,peach,1,squirrel);
 orb(0,1.38,.73,.116,.1,.1,navy,1,squirrel);
 for(let s of pairs)orb(.36*s,1.49,.52,.122,.138,.08,navy,1,squirrel);
 orb(.38,.99,-.82,.66,.61,.75,wood,1,squirrel);
 orb(.73,1.41,-.89,.61,.94,.52,0xf59243,1,squirrel);
 orb(.82,1.97,-.83,.54,.61,.47,peach,1,squirrel);
 cyl(squirrel,0,.4,.645,.43,.87,0xb26027,8,.26);cyl(squirrel,0,.79,.645,.46,.33,dark,8);
 const nutkin=batch(squirrel);yardRoot11.add(nutkin);nutkin.visible=false;
 y(99,.085,-189.1,2.14,.16,yellow,15);y(99,.191,-189.1,1.88,.071,peach,15);
 let chirp=-20;
 yAction11(99,.8,-191,'Share an acorn','acorn11',4.37,()=>{
  chirp=time;sfx('chirp:whistle');yWin11('acorn11',550);spark(Y11(99,2,-189),16,yellow,4)
 });
 // A grove of sculpted canopy lobes. Low-poly highlights sit on the lit edges.
 function clump(x,h,z,r){
  forest25.add(3,'crown',Y11(x,h-.97*r,z),r*1.38,r*2,r*1.38);
  for(let i=0;i<24;i++)rand();
   if(h+r*.68<161)yBox11(x,h+r*.37,z,r*1.27,r*.56,r*1.2)
 }
 line([112,91,-171],[113,102,-203],8,bark[0],8,6.2);
 for(let [x,h,z,r] of [[86,141,-172,26],[34,128,-176,21],[134,135,-161,27],[78,124,-215,26],[125,121,-217,25],[49,115,-205,20],[153,106,-159,16],[117,116,-127,17],[114,140,-187,24]]){
  let m=[(x+107)*.5,87+(h-111)*.39,(z-170)*.5];
  if(x<90){
   // The west bough forks behind the cabin and passes over the roof ridge.
   m[2]=-208;m[1]=112;
   line([112,102,-203],m,6.4,wood,8,4.8);
  }else line([112,75,-169],m,8.7,bark[0],8,5.3);
  line(m,[x,h,z],5.7,wood,8,2.42);clump(x,h,z,r)
 }
 // A lower branch supports the telescope and a tyre swing.
 line([111,18,-169],[64,31,-168],11,wood,8,6);
 line([69,30,-168],[34,61,-166],6.8,0x804539,8,4.58);
 for(let z of [-176,-151])line([34,55,-166],[33,84,z],4.75,wood,8,2.65);
 line([67,27,-167],[35,36,-128],6.5,wood,8,2.65);
 clump(25,43,-123,15);
 for(let s of pairs){
  line([44+s*3.2,34,-140],[44+s*3.2,13,-140],.37,rope,7);
  for(let h=12.4;h<14.52;h+=.53)y(44+s*3.2,h,-140,.6,.32,dark,7)
 }
 let tire=mesh(g,new T.TorusGeometry(5.66,1.93,8,21),0x28243a,44,8,-140);
 for(let s of pairs){
  let a=mesh(g,new T.TorusGeometry(5.66,.29,4,22),0xdccaae,44,8,-140+s*1.948)
 }
 for(let j=0;j<18;j++){
  const a=tau*j/18;
  b(44+7.39*sin(a),8+7.39*cos(a),-140,1.25,.61,1.79,navy).rotation.z=-a
 }
 for(let s of pairs)yBox11(44+5.84*s,8,-140,3.68,9.5,3.5);
 yBox11(44,13.56,-140,8,3.73,3.5);yBox11(44,2.12,-140,8,3.6,3.55);
 // Three timber towers. Each painted top has a launch pad pointing at the next.
 for(let j=0;j<3;j++){
  let x=151,z=-202+23*j,h=17*(j+1),r=9.77;
  for(let s of pairs)for(let k of pairs){
   b(x+s*2.43,h/2-1.9,z+k*2.43,1.64,h-3,1.64,wood);
   line([x+s*2.43,h-9,z+k*2.43],[x+s*5.17,h-3.6,z+k*5.17],.72,boards[0])
  }
  for(let q=4;q<h-5;q+=10.4)for(let k of pairs){
   b(x,q,z+k*2.48,6.7,1.7,1.75,boards[3]);b(x+k*2.48,q,z,1.75,1.67,6.62,boards[0])
  }
  y(x,h-3.85,z,8.54,1.12,dark,12,7.46);y(x,h-1.64,z,8.4,3.25,[0xe55253,0xf78734,0x18899e][j],12,8.53);
  yBox11(x,(h-4)/2,z,5.9,h-4,5.9);yBox11(x,h-2,z,14.74,4,14.74);
  for(let k=0;k<10;k++){
   const a=tau*k/10;
   y(x+6.95*sin(a),h+.016,z+6.95*cos(a),k%2?.48:.4,.085,navy,7)
  }
  const spring=j<2?yPad11(g,x,h,z+4,pi,36):yPad11(g,x-4,h,z,pi/2,36);spring.towerIndex=j
 }
 yPad11(g,151,0,-221,pi,36);
 deck(91,68,-161.5,90,73,26);
 deck(32,86,-159,27,42,10);
 for(let x of [51,92,132]){
  let z=x===92?-193:-131;
  B(x,32.4,z,3.83,64.8,3.83,wood);
  for(let a of pairs)line([x,49,z],[x+(x===132?-14:13),64,z+a*7],1.64,dark);
  for(let h of [2,3.2,55,56.2])b(x,h,z,4.17,.73,4.21,rope)
 }
 for(let z of [-148,-192])line([114,38,-168],[132,64,z],2.25,bark[1]);
 fence(47,-126,65,-126);fence(80,-126,107,-126);fence(122,-126,135,-126);
 fence(135,-126,135,-148);fence(135,-165,135,-197);fence(135,-197,47,-197);
 fence(47,-197,47,-149);
 fence(19,-139,44,-139,86);fence(19,-139,19,-179,86);fence(19,-179,44,-179,86);fence(44,-179,44,-153,86);
 yPad11(g,51.7,68,-144,pi/2,36);
 // Porthole telescope looking back across the yard.
 yShade11(g,34,86,-160,12,13);
 for(let j=0;j<3;j++)line([34+3*sin(j*tau/3),86,-160+3*cos(j*tau/3)],[34,91,-160],.42,wood);
 yBox11(34,87.91,-160,2.4,3.82,2.4);
 line([35.5,91.8,-164],[32,90.42,-155],.95,yellow,11,1.74);
 line([32.35,90.53,-155.9],[31.88,90.37,-154.85],1.87,navy,11);
 line([31.9,90.38,-154.91],[31.84,90.36,-154.74],1.47,aqua,11);
 line([35.31,91.71,-163.5],[35.99,91.95,-165.11],.58,navy,9);
 let peep=-10;
 yAction11(34,86.8,-165,'Look through','lookout11',5.05,()=>{
  peep=time;sfx('click8');yWin11('lookout11',650)
 });
 // Porch bunting and a tall rope pulley visible from the lawn.
 for(let x of [47,66,79,107,122,135]){
  b(x,78.1,-126,1.18,20.3,1.18,wood);b(x,88.36,-126,1.55,.7,1.55,yellow);
  yBox11(x,81.3,-126,1.18,12.8,1.18)
 }
 cord([47,87,-126],[66,87,-126],2.5,5,true);
 cord([79,87,-126],[107,87,-126],3.6,7,true);
 cord([122,87,-126],[135,87,-126],2.1,4,true);
 cord([19,93,-139],[47,87,-126],4.5,9,false);
 for(let x of [66,79])b(x,86.68,-120.6,1,2.2,12,dark);
 b(72.5,86.5,-116,15.2,2.45,1.82,wood);
 disk(72,84,-116,2.81,2.4,navy,13);disk(72,84,-114.7,2.28,.41,yellow,14);
 disk(72,84,-114.34,.84,.55,wood,11);
 for(let s of pairs){
  line([72+s*5.52,85,-117],[72+s*5.52,.1,-117],.268,rope,7);
  B(72+s*5.52,1.49,-117,1.97,2.98,2.4,blue);
  y(72+s*5.52,3.34,-117,1.35,.74,yellow,9)
 }
 yShade11(g,72,0,-117,22,17);
 // An open clubhouse with painted boards, attic port, shingled roof and two dormer rails.
 const plankwall=[0x217c89,0x25989c,0x278e98,0x1c7f8b];
 for(let s of pairs){
  const x=74+s*15;
  for(let j=0;j<10;j++)b(x,69.15+j*2.3,-154,17.94,2.22,.82,pick(plankwall));
  yBox11(x,79.5,-154,18,23,.82);
  b(74+s*6.25,79.8,-153.44,1.43,23.73,1.46,peach);
  yBox11(74+s*6.25,79.8,-153.44,1.43,23.73,1.46);
  for(let z of [-154,-191])B(74+s*23.9,79.9,z,1.76,23.8,1.92,wood);
  for(let j=0;j<10;j++){
   let h=69.15+j*2.3;
   if(j<3||j>7)b(74+s*24,h,-172.5,.82,2.23,35.09,pick(plankwall));
   else for(let side of pairs)b(74+s*24,h,-172.5+12.14*side,.82,2.23,10.7,pick(plankwall))
  }
  for(let k of [0,1]){
   yBox11(74+s*24,k?88.7:71.45,-172.5,.82,k?4.6:6.9,35);
   yBox11(74+s*24,80.65,-172.5+12.14*(k?-1:1),.82,11.5,10.7);
   B(74+s*24,k?86.39:74.94,-172.5,2.1,.77,15,peach)
  }
  // Small shuttered windows on the front, with an oil lamp painted on each panel.
  b(x,80.6,-153.33,9.9,10.7,.55,dark);b(x,80.6,-152.93,8.6,9.4,.32,0x244572);
  b(x,80.6,-152.66,.61,10,.33,peach);b(x,80.6,-152.65,9,.63,.36,peach);
  B(x,75.13,-152.64,11,.66,2.45,milk);
  for(let side of pairs){
   b(x+side*5.93,80.6,-153.19,2.5,10.2,.64,yellow);
   for(let j=0;j<5;j++)b(x+side*5.93,77+j*1.74,-152.75,2.1,.93,.32,boards[0])
  }
  let r=.556;
  b(74+13.6*s,99.91,-172,32.8,1.51,45.8,dark).rotation.z=-s*r;
  for(let k=0;k<6;k++){
   let dx=2.35+k*4.57;
   b(74+dx*s,109.53-dx*.622,-172,5.35,1.06,46.12,[0xdd3938,0xe44836,0xd23336,0xc92f38][k%4]).rotation.z=-s*r;
   // Narrow collision strips follow the actual incline so visitors can land on it.
   for(let a of [-1,1]){
    const m=dx+a*1.14;yBox11(74+s*m,109.43-m*.622,-172,2.29,1.39,46)
   }
  }
  b(74+13.91*s,100.16,-148.62,33.2,2.2,1.34,milk).rotation.z=-s*r
 }
 for(let j=0;j<10;j++)b(74,69.15+j*2.3,-191,46.1,2.22,.82,pick(plankwall));
 yBox11(74,79.5,-191,46.1,23,.82);
 for(let z of [-155,-191]){
  for(let j=0;j<7;j++)b(74,92.18+j*2.12,z,47-j*6.7,2.09,.87,boards[j%4]);
  yBox11(74,96.41,z,26,10,.87)
 }
 b(74,109.51,-172,2.13,1.96,47.16,red);B(74,110.46,-172,1.42,.45,47.12,0xf06544);
 b(74,91.04,-153.33,50,1.66,2.31,wood);
 disk(74,98,-152.84,4.09,1.02,wood);disk(74,98,-152.23,3.43,.41,yellow);
 disk(74,98,-151.89,2.93,.41,navy);starStamp(g,74,98,-151.61,2.06,lit);
 cord([51,90,-151],[97,90,-151],3.6,15,false);
 for(let i=0;i<2;i++){
  let x=59+i*30;
  b(x,70.3,-153.08,11,1.44,.76,blue);
  for(let j of pairs)line([x+j*3,70,-152.3],[x-j*3,74,-152.3],.32,peach,6)
 }
 // Sun-faded rug, sprawled roll of bedding and a survey map tacked behind the radio.
 y(74,68.027,-165,10.24,.054,0xdd5342,24);
 y(74,68.083,-165,9.42,.049,yellow,24);y(74,68.145,-165,8.58,.043,0x294569,24);
 starStamp(g,74,68.198,-165,5.6,milk,true).scale.z=.057;
 yShade11(g,57,68,-174,14,24);
 B(57,68.61,-174,8.16,1.21,20.62,0xec7c41);
 for(let k=0;k<4;k++)b(57,69.314,-177+3.89*k,8.1,.175,.78,peach);
 B(57,69.8,-181.72,6.8,1.13,4,milk);
 for(let s of pairs)b(57+s*3.67,69.25,-174,.56,.32,20.56,wood);
 for(let i=0;i<3;i++)B(90+1.27*sin(i*1.6),68.71+i*1.45,-181.5,9.83,1.41,7.1,[red,blue,yellow][i]);
 for(let j=0;j<3;j++)b(90+1.27*sin(j*1.6),68.71+j*1.45,-177.946,8.76,.77,.12,milk);
 const mapTex=tex(512,352,(c,w,h)=>{
  c.fillStyle='#ffe4a5';c.fillRect(0,0,w,h);
  c.fillStyle='#a4c966';c.beginPath();c.ellipse(255,170,219,149,0,0,tau);c.fill();
  c.lineWidth=13;c.fillStyle='#57c4d4';c.strokeStyle='#fff3bd';c.fillRect(104,151,119,101);c.strokeRect(104,151,119,101);
  c.fillStyle='#713e2a';c.fillRect(318,80,16,68);c.fillStyle='#45814d';
  for(let i=0;i<3;i++){c.beginPath();c.arc(280+i*46,85+sin(i*2)*20,33,0,tau);c.fill()}
  c.strokeStyle='#cf5531';c.lineWidth=6;c.setLineDash([8,7]);c.beginPath();c.moveTo(237,289);c.bezierCurveTo(442,204,82,86,343,122);c.stroke();
  c.setLineDash([]);c.beginPath();c.moveTo(322,103);c.lineTo(358,139);c.moveTo(322,139);c.lineTo(358,103);c.stroke();
  starPath(c,236,280,21,'#f68215',0);
  c.strokeStyle='#59314a';c.strokeRect(11,11,490,330);
  c.font='bold 22px sans-serif';c.fillStyle='#814420';c.fillText('June',423,321)
 });
 mesh(g,new T.PlaneGeometry(19,13),new T.MeshLambertMaterial({map:mapTex}),75,81,-190.44);
 for(let s of pairs)for(let j of pairs)disk(75+s*9,81+j*5.65,-190.29,.27,.47,red,7);
 // Salvaged tin radio. Its key flashes the tiny beacon, the ringing antenna and a trail of fireflies.
 yShade11(g,75,68,-185,17,11);
 B(75,70.22,-185,10.61,4.44,4.43,red);
 b(75,70.18,-182.72,9.69,3.65,.26,peach);
 disk(72.52,70.19,-182.51,1.47,.34,navy,12);
 for(let j=0;j<5;j++)b(72.52,69.25+j*.46,-182.28,2.46,.139,.27,wood);
 b(77.16,70.82,-182.46,4.27,1.02,.21,navy);b(77.02,70.82,-182.31,.21,.88,.13,yellow);
 for(let j=0;j<3;j++)disk(75.68+j*1.41,69.44,-182.44,.48,.49,[blue,red,yellow][j],9);
 line([71.5,72.3,-185],[69.6,78.6,-185],.167,navy);
 orb(69.6,78.6,-185,.53,.53,.53,yellow);
 let dialStart=-15,blink=0;
 let dial=group(yardRoot11,77.17,70.84,-182.18);cube(dial,0,0,0,4.02,.66,.11,aqua);
 let lamp=group(yardRoot11,74,98,-151.01);starStamp(lamp,0,0,0,2.09,aqua);
 dial.visible=lamp.visible=false;
 yAction11(75,.81+68,-180,'Send a signal','morse11',5.28,()=>{
  dialStart=time;blink=0;signalRun12.until=time+65;signalRun12.wire=false;yWin11('morse11',425);sfx('button')
 });
 // A pennant, pirate compass and improvised wind chimes.
 B(22.21,94.46,-176,1.14,17,1.14,wood);
 y(22.21,111.82,-176,.43,19.8,milk,7);orb(22.21,122,-176,1,1,1,yellow);
 const flag=new T.Shape();flag.moveTo(0,0);flag.lineTo(-15,-1);flag.lineTo(-10,-5);flag.lineTo(-14,-9);flag.lineTo(0,-8);flag.closePath();
 mesh(g,new T.ExtrudeGeometry(flag,{bevelEnabled:false,depth:.33}),red,22.04,120,-176);
 starStamp(g,16.17,115.57,-175.53,2.52,milk);
 for(let [x,z] of [[94,-130],[126,-130]]){
  for(let j=0;j<4;j++){let w=j*.66+x;
   line([w,80.9,z],[w,79.1,z],.06,navy,4);
   y(w,77.79-j*.15,z,.18,2.76+j*.25,[peach,sea,red,yellow][j],7)
  }
  b(x+.99,81.04,z,3.7,.38,.38,wood);
  line([x+1,81,z],[x+1,84,z+4],.11,navy)
 }
 // A path of little sawn logs and painted stones leads up to the basket.
 for(let j=0;j<5;j++){
  let z=-110+j*4,x=72+1.8*sin(j);
  y(x,.13,z,1.91,.25,wood,12);
  y(x,.302,z,1.68,.114,boards[j%4],11);yBox11(x,.174,z,3.22,.348,3.22)
 }
 for(let [x,z] of [[53,-128],[127,-117],[114,-218],[82,-119],[69,-137],[64,-113],[31,-145],[136,-195],[150,-227]]){
  for(let j=0;j<4;j++){
   let a=rand()*tau,r=rand()*2+.55,u=x+cos(a)*4.7,v=z+sin(a)*4.7;
   orb(u,r*.476,v,r,r*.73,.87*r,[0x86b745,0x568853,0xb58a61,0x7b7472][j]);
   if(r>1.68)yBox11(u,r*.487,v,r*1.34,r*.997,r*1.32)
  }
 }
 // A toy-made garland of warm light underneath the deck.
 cord([51,62,-130],[91,62,-130],11,12,false);cord([91,62,-130],[132,62,-130],11,12,false);
 line([91,62,-130],[91,66,-130],.121,navy);
 for(let s of pairs){
  line([72+5.5*s,.8,-117],[72+5.5*s,9.53,-117],.49,wood,8);
  y(72+5.5*s,10.47,-117,.82,2.01,sun,9);
  y(72+5.5*s,11.67,-117,.4,.72,red,7,1.22);
 }
 // A pulley basket, a cable car made from a matchbox and two accessible landings.
 const basket=new T.Group(),trolley=new T.Group();
 for(let j=-2;j<=2;j++)cube(basket,0,-.12,j*1.56,10.73,.24,1.5,boards[(j+2)&3]);
 for(let s of pairs){
  cube(basket,5.33*s,-.36,0,.81,.89,8.6,blue);
  for(let k of [0,1,2])cube(basket,5.31*s,.37+k*.83,0,.32,.71,7.83,k===2?yellow:blue);
  for(let a of pairs)line([s*5.34,0,a*3.6],[s*5.34,5,0],.21,rope,5,.21,basket);
  cube(basket,s*5.34,4.78,0,1.25,.76,1.12,yellow)
 }
 cube(basket,0,-.29,3.87,10.7,.76,.35,yellow);
 starStamp(basket,0,.075,0,1.96,red,true).scale.z=.2;
 const basketMesh=batch(basket);yardRoot11.add(basketMesh);basketMesh.position.set(72,.29,-117);
 B(72,67.5,-122.87,10.01,1,4.26,blue);
 yBox11(72,.14,-117,10.52,.28,7.81);
 const lip=.024;
 const route=f=>{
  const u=max(0,f-lip)/(1-lip);
  return [mix(114,12,f),mix(68.24,.38,u)-4.7*sin(u*pi),mix(-128.7,100,f)]
 };
 const cableAt=(f)=>{let [x,h,z]=route(f);return [x,h+4.2,z]};
 line(cableAt(0),cableAt(lip),.159,navy,6);
 for(let j=0;j<22;j++)line(cableAt(lip+(1-lip)*j/22),cableAt(lip+(1-lip)*(j+1)/22),.159,navy,6);
 for(let [x,h,z] of [[114,68,-128.7],[12,0,100]]){
  for(let s of pairs)B(x+s*3.45,h+2.66,z,.79,5.34,.79,wood);
  b(x,h+5.44,z,8.3,.81,1.14,yellow);
  y(x,h+5.91,z,.47,1.03,red,8);
  yShade11(g,x,h,z,11,4)
 }
 B(12,.14,100,6,.28,5.4,boards[0]);
 cube(trolley,0,-.14,0,2.91,.27,2.24,blue);
 for(let s of pairs){
  cube(trolley,0,.14,s*1.14,2.98,.31,.17,yellow);
  line([1.4*s,-.1,0],[.07*s,4.18,0],.106,navy,6,.106,trolley);
  cube(trolley,s*1.4,.07,0,.31,.51,2.14,sea)
 }
 cube(trolley,0,4.22,0,.77,.67,.98,red);
 let cart=batch(trolley);yardRoot11.add(cart);cart.position.set(...route(0));
 let travel=null,lower=-10;
 const zipAngle=atan2(-102,-228.7);cart.rotation.y=-zipAngle;
 function start(id){
  if(travel||ride)return;
  cancelPower();hook=null;launchReset();jumpQueue=0;
  travel={id,from:time,last:player.clone(),len:id?5.56:3.61};
  sfx(id?'whistle':'pad');bugGrace=travel.len+1.2
 }
 yAction11(72,.87,-117,'Ride the basket','treetop11',6.4,()=>start(0));
 yAction11(114,68.96,-128,'Ride the cable','zip11',5.52,()=>start(1));
 const ease=v=>v*v*(3-2*v);
 yTick11((dt,t)=>{
  let near=Y11(99,6,-190).distanceToSquared(player)<6100;
  nutkin.visible=near;
  if(near){
   let wig=t-chirp;
   nutkin.position.set(99,.268+max(0,1-wig*.5)*abs(sin(wig*8))*1.9,-189);
   nutkin.rotation.y=pi+sin(t*2.04)*.32+(wig<1.6?tau*ease(wig/1.6):0)
  }
  let flash=t-dialStart,local=Y11(75,72,-185).distanceToSquared(player)<7260;
  if(flash<6.9&&local&&blink*1.11<flash&&blink<6){
   spark(Y11(75,73,-185),12,blink%2?aqua.color.getHex():yellow,4);
   spark(Y11(74,99,-150),17,blink%2?yellow:0xff6868,7);sfx(blink===5?'whistle':'click8');blink++
  }
  lamp.visible=dial.visible=!!stats.morse11&&(flash<6.9?flash%.49<.35:sin(t*1.7)>.1);
  dial.visible=dial.visible&&local;
  if(t-peep<4.26){
   if(ride||Y11(34,86,-165).distanceToSquared(player)>42||abs(pointer.x)+abs(pointer.y)>.2||keys.KeyW||keys.KeyS||keys.Space||keys.KeyA||keys.KeyD)peep=-10;
   else{
    let k=(t-peep)/4.26;
    camera.position.copy(Y11(29.7,97.36,-128.81));
    camera.lookAt(Y11(mix(-148,142,ease(k)),4,mix(-35,55,k)));camera.updateMatrixWorld()
   }
  }
  if(travel&&(ride||travel.last.distanceToSquared(player)>46)){travel=null;lower=-10}
  if(!travel){
   let v=ease(clamp((t-lower-.18)*.39,0,1));
   basketMesh.position.y=mix(68.02,.29,v);cart.position.set(...route(0));cart.rotation.z=0;
   return
  }
  let f=clamp((t-travel.from)/travel.len,0,1),id=travel.id;
  if(id){
   const u=f*.66+ease(f)*.34;
   const p=route(u);cart.position.set(...p);cart.rotation.z=.08*sin(f*tau*3);
   player.copy(Y11(...p));yaw=zipAngle;pitch=-.269;
   if((t-travel.from)%.139<dt)spark(player,2,sun.color.getHex(),1.83)
  }else{
   const h=mix(.29,68.04,ease(min(1,f*1.19))),slide=ease(clamp((f-.83)/.17,0,1));
   basketMesh.position.y=h;
   player.copy(Y11(72,h+sin(slide*pi)*1.6,-117-14*slide));yaw=0;pitch=.128
  }
  vel.set(0,0,0);lookTime=1.6;playerAngle=yaw;hero.visible=true;hero.rotation.y=-yaw;
  hero.position.copy(player);jumpQueue=0;jet=false;grounded=false;cameraStep(dt,true);travel.last.copy(player);
  if(f>=1){
   if(!id)lower=t;
   travel=null;sfx('button');yWin11(id?'zip11':'treetop11',id?600:425);bugGrace=2.1;
   if(id){cart.position.set(...route(0));if(signalRun12.until>time&&!stats.signalSprint12){signalRun12.wire=true;toast('Signal received','Get to the striped patio lantern!',4,2.2)}}
  }
 })
}

// Summer seen from the height of a matchbox. A single texture holds the
// grass, paths and broad footprints of the yard's stationary objects.
let yardSky11,glowString11,byNight11,fireflySwarm11;
const yardColor11=(n)=>'#'+new T.Color(n).getHexString();
function yardTerrain11(g){
 const rng=seed8(49102),s=1536,grass=tex(s,s,(c,w,h)=>{
  c.fillStyle='#9fce50';c.fillRect(0,0,w,h);
  c.setTransform(w/590,0,0,h/490,320*w/590,300*h/490);
  for(let i=0;i<64;i++){
   let x=590*rng()-320,z=490*rng()-300,r=40+rng()*81;
   let a=c.createRadialGradient(x,z,0,x,z,r);a.addColorStop(0,i%2?'#2e996e8a':'#e6fa776f');a.addColorStop(1,i%2?'#44a76a00':'#ddf06300');c.fillStyle=a;c.fillRect(x-r,z-r,r*2,r*2)
  }
  for(let i=0;i<10;i++){c.fillStyle='#ffffc00b';c.fillRect(-320,i*54-300,590,27)}
  for(let i=0;i<22000;i++){
   let x=rng()*590-320,z=rng()*490-300,r=rng()*.75+.27;
   c.fillStyle=['#e0ea6888','#34885655','#5b934944','#d8f56366'][i%4];
   c.beginPath();c.moveTo(x,z);c.lineTo(x+.44*r,z-r*1.6);c.lineTo(x+.69*r,z-.27*r);c.lineTo(x+r*1.59,z-.98*r);c.lineTo(x+r,z+.3*r);c.fill()
  }
  // Swaths of shorter grass are the trails down to the swimming pool and orchard.
  for(let side of [-1,1]){
   c.lineCap='round';c.strokeStyle='#d6c86456';c.lineWidth=18;c.beginPath();c.moveTo(0,130);c.bezierCurveTo(15*side,67,38*side,83,79*side,42);c.stroke()
  }
  for(let o of yardWalls11){
   let w=o.x2-o.x1,d=o.z2-o.z1,h=o.y2;
   if(max(w,d)>160||o.y1>10||h<.85||o.y1< -1)continue;
   let x=o.x1-3000,z=o.z1-3000,s=min(16,h*.43);
   c.fillStyle='#163b514a';c.beginPath();c.moveTo(x,z);c.lineTo(x+w,z);c.lineTo(x+w,z+d);c.lineTo(x+w-s*.61,z+d+s);c.lineTo(x-s*.61,z+d+s);c.lineTo(x-s*.61,z+s);c.fill();
   c.fillStyle='#092e3c3d';c.fillRect(x-.55,z-.55,w+1.1,d+1.1)
  }
  for(let [x,z,r] of [[59,-114,87],[112,-169,70],[199,-199,42],[-108,-247,66],[-207,133,42],[-246,-145,63],[229,113,52]]){
   let a=c.createRadialGradient(x,z,r*.18,x,z,r);a.addColorStop(0,'#14375b6d');a.addColorStop(1,'#18336000');c.fillStyle=a;c.fillRect(x-r,z-r,r*2,r*2);
   for(let j=0;j<123;j++){let ang=rng()*tau,l=r*sqrt(rng());c.fillStyle=j%6?'#0945561d':'#fffabc27';c.beginPath();c.ellipse(x+cos(ang)*l,z+sin(ang)*l,rng()*11+1,1+rng()*6,ang,0,tau);c.fill()}
  }
 });
 grass.anisotropy=3;
 let mat=new T.MeshLambertMaterial({map:grass});
 function strip(a,b,t,d){
  let geo=new T.PlaneGeometry(b-a,d-t),uv=geo.attributes.uv;
  for(let j=0;j<4;j++)uv.setXY(j,(a+320+(b-a)*uv.getX(j))/590,(190-d+uv.getY(j)*(d-t))/490);
  mesh(g,geo,mat,(a+b)/2,0,(t+d)/2).rotation.x=-pi/2
 }
 strip(-320,-274,-300,190);strip(-46,270,-300,190);strip(-274,-46,-300,-126);strip(-274,-46,6,190);
 // Fine grass is streamed around the camera by forest25.
}
function yardArt11(g){
 const rng=seed8(9651),oak=0xa75b34,beech=0xd39254,cream=0xfff2d2,grass=0x59a25f,blue=0x2d7286,red=0xff6246,brass=0xffb83d,ink=0x263c4a;
 const B=(x,y,z,w,h,d,c,solid=false)=>{if(solid)yBox11(x,y,z,w,h,d);return cube(g,x,y,z,w,h,d,c)};
 const oval=(x,y,z,w,h,d,c)=>{let o=mesh(g,new T.DodecahedronGeometry(1,0),c,x,y,z);o.scale.set(w,h,d);return o};
 function bar(p,a,b,r,c,n=7){let v=b.clone().sub(a),q=a.clone().lerp(b,.5),o=cyl(p,q.x,q.y,q.z,r,v.length(),c,n);o.quaternion.setFromUnitVectors(up,v.normalize());return o}
 const skyMat=skyMat25();
 yardSky11=mesh(yardRoot11,new T.SphereGeometry(912,38,24),skyMat);yardSky11.renderOrder=25;yardSky11.frustumCulled=false;
 for(let i=0;i<216;i++)rng();swifts25(yardSky11,912);flit25(yardRoot11,[[18,13,168],[-25,13,172],[97,4,56],[138,5,33],[169,9,3],[-11,4,-72],[-115,3,132]]);
 // 1.83 m privacy fence. Posts and shorter pickets share a common ground line.
 for(let s of [-1,1]){B(-25,-2.6,-55+s*482,1520,3.6,474,0x7cb15b);B(-25+s*527.5,-2.6,-55,465,3.6,490,0x7cb15b)}
 for(let side=0;side<4;side++){
  const p=group(g,[-25,-321,271,-25][side],0,[-301,-55,-55,191][side]);
  p.rotation.y=[0,pi/2,-pi/2,pi][side];
  const L=side===0||side===3?592:492,n=Math.ceil(L/2.65),step=L/n;
  for(let j=0;j<n;j++){
   const x=(j+.5-n/2)*step,h=30.2+rng()*.37;
   if(side===3&&x>-104&&x<198)continue;
   cube(p,x,h/2,0,step-.035,h,.77,[0xbe7547,0xd08a57,0xc5814d,0xb9744c,0xcd8456][j%5]);
   if(j%10===4){
    cube(p,x,15.8,.88,1.83,31.6,1.83,0x925634);
    cube(p,x,31.55,.88,2.1,.73,2.1,0x72452f);
    for(let y of [6.5,24.5])cube(p,x,y,1.84,.26,.26,.17,0x74453c)
   }
   if(j%7===1){
    const loc=V(x,0,3).applyQuaternion(p.quaternion).add(p.position);
    forest25.add(3,j%4===1?'bloom':'bush',Y11(loc.x,0,loc.z),12.6,9.3+rng()*7,side===1?5.4:8,false,-p.rotation.y)
   }
  }
  for(let h of [6.5,24.5])for(let [l,r] of side===3?[[-L/2,-104],[198,L/2]]:[[-L/2,L/2]])cube(p,(l+r)/2,h,.78,r-l,1.84,.72,0xa4613e);
  if(side===3)continue;
  for(let j=0;j<4;j++){
   const x=j*159-236,y=77+rng()*14;
   cube(p,x,y*.5,-138,122,y,100,[0xe19767,0xffefb1,0x80c0bc,0xe97c68][j]);
   for(let k of [-1,1])cube(p,x+k*32,y+13,-138,72,5,109,0x705061).rotation.z=-k*.442;
   for(let s=0;s<11;s++)cube(p,x,y+1+2.52*s,-90,118-11.35*s,2.66,3.4,0xd2a789);
   for(let i of [19,y-19])for(let k=-1;k<=1;k++){
    cube(p,x+k*36,i,-87.61,19,21,1,cream);cube(p,x+k*36,i,-87,16,18,.48,0x52769c);
    cube(p,x+k*36,i,-86.65,.62,18,.34,cream);cube(p,x+k*36,i,-86.64,16,.72,.35,cream)
   }
  }
 }
 for(let j=0;j<31;j++){
  let a=j*2.4,x=462*sin(a),z=462*cos(a)-52,h=92+rng()*107,r=35+rng()*29;
  forest25.add(3,j%9?'oak':'blossom',Y11(x,0,z),r/31,(h+r)*.0101,r/31);
   oval(x*1.48,0,z*1.48,210,h*1.39,172,0x559aad)
 }
 for(let [x,z,k] of [[-241,133,76],[218,-194,85],[-44,-278,68],[239,128,65]]){
  forest25.add(3,x===218?'blossom':'oak',Y11(x,0,z),1.52,(k+51)*.0101,1.52,true);
  yBox11(x,k*.45,z,13,k*.91,13);
  for(let j=0;j<26;j++)rng();
 }
  // Kitchen threshold is 72 units east of the middle of the house.
 // Each storey is 48 units from floor to floor. Glazing sits behind trim.
 B(-72,46.4,228,300,95.2,75.8,0xc0794e);
 for(let i=0;i<35;i++)B(-72,1.34+2.68*i,190.15,300,2.64,.53,i%3?0xf3b783:0xefb381);
 B(-72,2.2,189.9,300,4.4,.58,0xc68962);
 for(let y of [47,93.5]){
  B(-72,y,189.44,302,1.77,1.44,cream);B(-72,y-.98,189.61,300,.31,1,0xa7674e)
 }
 for(let x of [-220.7,76.7,-91.5,-86.5])B(x,47,189.5,2.45,94,1,cream);
 for(let x of [-216,72]){
  cyl(g,x,46.8,188.25,.84,93.7,0xf4dbb6,9);
  for(let i=1;i<5;i++)cyl(g,x,i*20,188.25,.95,.68,0x97594b,9)
 }
 for(let s of [-1,1]){
  let z=228+s*21.6;
  B(-72,104,z,311,2.7,49,0x78434a).rotation.x=s*.43;
  for(let i=0;i<12;i++)B(-72,95.5+i*1.64,228+s*(42.15-i*3.58),311,.56,2,0x643c49);
 }
 B(-72,94.55,186.9,311,2.51,4.6,cream);B(-72,96,185.5,312,1.32,2.24,0x713f41);
 B(-138,109,218,12,29,14,0xb25f44);B(-138,124,218,14,2,15.5,0x6d4241);
 for(let x of [-177,38]){
  for(let i=0;i<18;i++)B(x,95+1.43*i,187.05,73-i*4.06,1.53,7.2,i%2?0xecad7b:0xf2b17a);
  for(let s of [-1,1]){
   B(x+s*19.5,107.3,198,49.73,3.18,38,0x763d42).rotation.z=-s*.616;
   B(x+s*19.5,106.7,178.6,49.69,2.19,1.48,cream).rotation.z=-s*.616
  }
  for(let i=0;i<5;i++)B(x,100+i*1.75,183.29,13-i*.87,1.05,.77,0x936047)
 }
 const glazing=new T.MeshLambertMaterial({map:tex(128,128,(c,w,h)=>{
   const gr=c.createLinearGradient(2,0,20,128);gr.addColorStop(0,'#245076');gr.addColorStop(.65,'#71b1c4');gr.addColorStop(1,'#d9e4ca');
   c.fillStyle=gr;c.fillRect(0,0,w,h);
   for(let i=0;i<11;i++){c.fillStyle='#23506147';c.beginPath();c.arc(13*i,120+rng()*17,12+rng()*18,0,tau);c.fill()}
   c.fillStyle='#ffffff29';c.transform(1,0,-.76,1,0,0);c.fillRect(93,0,14,h);c.fillRect(111,0,5,h)
 })});
 function windowPane(x,y,w,h){
   B(x,y,189.53,w+2.4,h+2,.92,cream);B(x,y,188.95,w+.54,h+.53,.35,0x794b38);
   mesh(g,new T.PlaneGeometry(w,h),glazing,x,y,188.7).rotation.y=pi;
   let n=Math.round(w/11);
   for(let j=1;j<n;j++)B(x+(j/n-.5)*w,y,188.56,.69,h,.42,cream);
   B(x,y+1.5,188.55,w,.74,.47,cream);B(x,y+h/2+.88,189,w+3.83,.94,1.47,cream);
   B(x,y-h/2-1.07,188.32,w+4.54,1.14,3.02,cream,true)
 }
 for(let [x,y,w,h] of [[-176,70,35,24],[-129,70,24,24],[-56,70,30,24],[-11,70,26,24],[38,70,33,24],
  [-181,30,19,20],[-136.5,31,25,20],[-48,29,38,24],[43,30,36,22]])windowPane(x,y,w,h);
 // Outside face of the kitchen back door. Both scenes share the X axis.
 // Keep the knob and hinge on their real sides when seen from the garden.
 const sill=.248,paint=0x15888a;
 B(0,17.4+sill,189.42,20.39,35,1,cream);
 B(0,17+sill,188.6,18,34,1.01,paint);
 for(const dir of [-1,1]){
   B(9.52*dir,17.4+sill,188.49,1.3,35,1.23,cream);
   B(4*dir,7.2+sill,187.99,7.1,11.4,.29,0x076b77);
   B(4*dir,7.2+sill,187.84,6.16,10.4,.24,paint)
 }
 B(0,34.58+sill,188.49,20.39,1.36,1.27,cream);
 B(0,24+sill,188,15,16,.36,cream);
 B(0,24+sill,187.74,13.81,14.78,.28,0x487e98);
 for(let j=-1;j<2;j++)B(j*2.26,24+sill,187.49,.31,15,.34,cream);
 B(0,24+sill,187.45,14,.36,.32,cream);
 B(-7.25,15.5+sill,187.8,1.46,3.1,.42,0x734537);
 ball(g,-7.25,15.5+sill,187.01,.96,brass);
 B(0,1.34+sill,187.8,17,1.61,.48,brass);
 yBox11(0,(35.26+sill)/2,188.54,20.39,35.26+sill,1.52);
 yBox11(-72,47.8,189.95,300,95.6,.61);
 for(let s of [-1,1]){
  B(s*14.2,28.8,188.87,2.08,4.78,1.9,ink);
  cyl(g,s*14.2,28.6,187.17,1.23,3.7,cream,6,.95);
  cyl(g,s*14.2,30.86,187.17,.51,1.35,ink,6,1.76);
  cyl(g,s*14.2,26.55,187.17,1.27,.42,ink,6)
 }
 for(let j=0;j<20;j++)B(-95+j*10,.109,154.4,9.96,.23,70,[0xd48b4c,0xd19458,0xe1a368][j%3]);
 B(0,.12,154.4,200,.05,70,0x894127);
 yBox11(0,-.271,154.4,200,.99,70);
 const grain=tex(1024,512,(c,W,H)=>{
   for(let j=0;j<10;j++){
    c.save();c.translate(j*102.4,0);c.fillStyle=['#d58c50','#e7ab69','#d8965a'][j%3];c.fillRect(0,0,103,H);
    c.lineWidth=1;
    for(let i=0;i<41;i++){let x=rng()*101;c.strokeStyle=i%2?'#8e4f292b':'#ffdb913d';c.beginPath();c.moveTo(x,0);c.bezierCurveTo(x+8,170,x-6,300,x,512);c.stroke()}
    c.fillStyle='#6a321eaa';c.fillRect(0,0,1.3,512);c.fillStyle='#ffc878';c.fillRect(1.6,0,1.1,512);
    for(let x of [14,88])for(let y of [13,498]){c.fillStyle='#683d2c';c.beginPath();c.arc(x,y,3.3,0,tau);c.fill();c.fillStyle='#fbe3ba';c.fillRect(x-1,y-1,2,2)}
    for(let s=0;s<2;s++){let x=12+78*rng(),y=60+375*rng();c.strokeStyle='#733f2538';for(let l=1;l<6;l++){c.beginPath();c.ellipse(x,y,1.59*l,4.21*l,.04,0,tau);c.stroke()}}
    c.restore()
   }
 });
 grain.wrapS=T.RepeatWrapping;grain.repeat.x=8;
 mesh(g,new T.PlaneGeometry(200,70),new T.MeshLambertMaterial({map:grain}),0,.248,154.4).rotation.x=-pi/2;
 B(0,.266,180,20,.08,12,0x96583b);B(0,.318,180,18,.043,10,0xd49756);
 for(let s of [-1,1])for(let j=0;j<3;j++){
  let x=s*(17+j*8.95),z=172+j*5.42;
  let r=[3.94,2.87,3.57][j],t=r*1.59+.25;
  cyl(g,x,.25+t*.5,z,r,t,0xb84b32,14,r*.69);cyl(g,x,t-.1,z,r*1.09,.91,0xe87842,14);cyl(g,x,t+.34,z,r*.93,.123,0x6e3f2f,14);
  for(let h of [1.34,1.66])cyl(g,x,t-h,z,r*(1.012-.3*h/t),.11,0xe89866,14);
  yBox11(x,t/2+.2,z,r*1.67,t+.4,r*1.67);yShade11(g,x,.238,z,r*3.65,r*3.65);
  for(let k=0;k<6;k++){
   let a=k*2.4,h=4+rng()*4.24,dx=sin(a)*r*.81,dz=cos(a)*r*.81;
   bar(g,V(x,t,z),V(x+dx,t+h,z+dz),.103,0x53823e);
   let o=oval(x+dx*.64,t+h*.44,z+dz*.64,1.33,2.9,.83,0x6fb53c);o.rotation.z=-sin(a)*.95;
   let fl=group(g,x+dx,t+h,z+dz);fl.scale.setScalar(.256);fl.rotation.order="YXZ";fl.rotation.y=a;fl.rotation.x=-.68;
   for(let q=0;q<8;q++){
    let a=q*tau/8;let petal=mesh(fl,new T.IcosahedronGeometry(1,0),[0xffc338,0xff6a67,0xffeffb,0xff9840][(j+k)%4],2.71*sin(a),2.71*cos(a),0);
    petal.scale.set(1.28,2.2,1.25);petal.rotation.z=-a
   }
   cyl(fl,0,0,0,1.62,1.98,0xff9834,10).rotation.x=pi/2
  }
 }
 for(let s of [-1,1]){cyl(g,37*s,20.72,120,.58,41.44,oak,9);yBox11(37*s,20.72,120,1.16,41.44,1.16);ball(g,37*s,41.49,120,.75,brass)}
 let strand=[];glowString11=flat(0xffeba6);
 for(let i=0;i<=18;i++){
  const x=(i-9)*4.1,y=34.6+.005*x*x;
  let pt=V(x,y,120);
  if(i)bar(g,strand.at(-1),pt,.069,ink);strand.push(pt);
  if(i%2===0)ball(g,x,y-.46,120,.49,glowString11);
  else{let q=cyl(g,x,y-1.56,120,.05,3.13,[0x08a895,red,brass,0x4893ff][(i>>1)%4],3,1.73);q.rotation.z=pi}
 }
 for(let i=0;i<34;i++){
  let side=i%2?1:-1,x=side*(7+3.58*(i>>1)),z=112-(i>>1)*(side<0?3.29:4.42)+sin(i*.7)*1.7;
  let tile=cyl(g,x,.089,z,5.35,.22,[0xffdfa3,0xe2bf8a,0xf8d79e][i%3],9);tile.scale.z=.71;tile.rotation.y=side*.38;
  yBox11(x,.08,z,8.16,.22,6.2)
 }
}
function weather11(dt,sub){
 yardSky11.visible=!sub;airLife25(yardRoot11,!sub);yardSky11.birds25.visible=!night&&detail25()>0;
 if(!sub){
  yardSky11.position.set(player.x-3000,player.y,player.z-3000);yardSky11.material.uniforms.dusk.value=+night;
  
 }
}

// A child's castle in soft play sand, with a real courtyard reached through
// three arched gates. All heights are measured from the grass line.
function yardCastle11(outer){
 // A 2.82m sandpit. Keep all animated residents, collisions and actions
 // in one sandpit coordinate space. Jump pads remain the size of the player.
 const S=.5,X=x=>81+x*S,Z=z=>68.25+z*S;
 function local(p){let o=group(p,X(0),0,Z(0));o.scale.setScalar(S);return o}
 buildSand12(local(outer),local(yardRoot11),
  (x,y,z,w,h,d)=>yBox11(X(x),y*S,Z(z),w*S,h*S,d*S),
  (x,y,z,name,key,dist,f)=>yAction11(X(x),1,Z(z),name,key,3.65,f),
  (x,y,z)=>Y11(X(x),y*S,Z(z)));
 yPad11(outer,X(152),.215,Z(161),0,28.5)
}
function buildSand12(g,yardRoot11,yBox11,yAction11,Y11){
 const rng=seed8(8046),gold=0xffc137,pine=0xb66939,oak=0x884036,dark=0x3c292c,rock=0xd69458,
 honey=0xe8a568,sand=0xf2be7e,pale=0xffd987,milk=0xffefd0,scarlet=0xf04a36,red=0xac2236,
 plum=0x411d42,blue=0x2580c7,azur=0x47c9fa,teal=0x188791,glass=0x5cefd6,navy=0x15395a;
 const ss=[-1,1],grain=new T.IcosahedronGeometry(1,0),egg=new T.SphereGeometry(1,8,5),boxGeo=new T.BoxGeometry(),cyls=new Map(),mats=new Map();
 const mat=c=>{if(c.isMaterial)return c;if(!mats.has(c))mats.set(c,lam(c));return mats.get(c)};
 const B=(p,x,y,z,w,h,d,c)=>{let o=mesh(p,boxGeo,mat(c),x,y,z);o.scale.set(w,h,d);return o};
 const block=(x,y,z,w,h,d,c)=>{yBox11(x,y,z,w,h,d);return B(g,x,y,z,w,h,d,c)};
 const E=(p,x,y,z,w,h,d,c,detail=false)=>{let o=mesh(p,detail?egg:grain,mat(c),x,y,z);o.scale.set(w,h,d);return o};
 const C=(p,x,y,z,r,h,c,n=10,r2=1)=>{
   let k=n+'_'+r2;if(!cyls.has(k))cyls.set(k,new T.CylinderGeometry(1,r2,1,n));
   let o=mesh(p,cyls.get(k),mat(c),x,y,z);o.scale.set(r,h,r);return o
 };
 function rod(p,x,y,z,u,v,w,r,c,n=7){
   const d=V(u-x,v-y,w-z);
   const o=C(p,(x+u)*.5,(y+v)*.5,(z+w)*.5,r,d.length(),c,n);o.quaternion.setFromUnitVectors(up,d.normalize());return o
 }
 function moving(p,x,y,z){let q=batch(p);yardRoot11.add(q);q.position.set(x,y,z);return q}
 const top=.43;
 const grains=tex(512,384,ctx=>{
  ctx.fillStyle='#efbd7e';ctx.fillRect(0,0,512,384);
  for(let n=0;n<230;n++){
   ctx.fillStyle=n%2?'#ffefac24':'#a5563318';ctx.beginPath();ctx.ellipse(512*rng(),384*rng(),3+32*rng(),1+8*rng(),rng()-.5,0,tau);ctx.fill()
  }
  for(let n=0;n<4100;n++){
   ctx.fillStyle=['#8c552c40','#fff4aa75','#d1924e91'][n%3];ctx.fillRect(512*rng(),384*rng(),1+1.7*rng(),1.45)
  }
 });
 const surface=mesh(g,new T.PlaneGeometry(94,64),new T.MeshLambertMaterial({map:grains}),161.5,top,136.5);
 surface.rotation.x=-pi/2;yBox11(161.5,.174,136.5,94,.512,64);
 // Smooth timber with gaps at the ends for the toys to get in.
 for(let s of ss){
   for(let z of [115.74,157.26])block(161.5+46.87*s,.81,z,1.84,1.62,23.2,pine);
   for(let x of [130.42,192.58]){
    block(x,.81,136.5+31.93*s,30.55,1.61,1.83,pine);
    B(g,x,1.66,136.5+31.93*s,30.27,.113,.45,0xf5ac54);
    for(let q of ss)C(g,x+12.92*q,1.686,136.5+31.93*s,.29,.18,navy,6)
   }
 }
 // The towers have staggered arrow slits, rolled battlements and pennants.
 function flag(x,y,z,len,c){
   C(g,x,y+len*.52,z,.21,len*1.16,pine,7);
   E(g,x,y+len*1.13,z,.62,.65,.62,gold);
   const ribbon=group(g,x,y+.82*len,z);
   const w=len*.142;
   for(let j=0;j<6;j++){
    const u=sin(j*1.17)*.84,v=sin((j+1)*1.17)*.84;
    B(ribbon,(j+.5)*w,0,(u+v)/2,hypot(v-u,w)+.034,len*(.46-.037*j),.19,c).rotation.y=atan2(u-v,w);
   }
   B(ribbon,.88,0,.61,.26,len*.43,.66,milk)
 }
 function tower(x,z,r,h,c){
   yShade11(g,x,top,z,r*3.45,r*3.51,.47);
   C(g,x,h/2+top,z,r*.88,h,c,12,1.13);
   C(g,x,1.53,z,r*1.058,2.18,rock,12,.99);
   C(g,x,h-.42,z,r*1.049,1.73,pale,12,.887);
   C(g,x,h-1.61,z,r*.966,.79,rock,12,.96);
   yBox11(x,h*.5+top,z,1.81*r,h,1.81*r);
   for(let j=0;j<8;j++){
     let a=tau*j/8,dx=.87*r*sin(a),dz=.87*r*cos(a);
     B(g,x+dx,h+1.46,z+dz,r*.39,2.21,r*.32,sand).rotation.y=a;
     yBox11(x+dx,h+1.43,z+dz,r*.339,2.12,r*.339);
     if(j%2===0){
      let p=group(g,x,h*.56,z);p.rotation.y=a;
      B(p,0,0,r*.946,1.37,3.07,.27,0xbb733f);
      B(p,0,0,r*.971,.81,2.55,.183,dark);
      B(p,0,1.71,r*.956,1.24,.79,.33,rock).rotation.z=pi*.25;
     }
   }
 }
 for(let s of ss)for(let q of ss){
   let x=169+17*s,z=130+15*q;
   tower(x,z,5.9,16.31,s===q?sand:honey);
   if(s===q)flag(x,16.74,z,8.26,q>0?scarlet:blue);
 }
 tower(169,115,6.23,23.13,sand);flag(169,23.55,115,11.81,scarlet);
 for(let s of ss){
   block(169+s*8.4,6.4,115,8.51,11.95,4.72,honey);
   for(let q of ss)B(g,169+s*8.4,11.45,115+q*2.43,8.48,.57,.34,pale)
 }
 function portcullis(x,z,a){
   const p=group(g,x,top,z);p.rotation.y=a;
   function blockAt(q,y,w,h,c){
     B(p,q,y,0,w,h,4.46,c);yBox11(x+(a?0:q),top+y,z-(a?q:0),a?4.46:w,h,a?w:4.46)
   }
   for(let j of ss){
     blockAt(j*8.29,4.34,7.91,8.66,honey);
     B(p,j*7.26,1.02,0,5.72,1.95,4.89,rock);
     B(p,j*6.59,5.44,0,5.89,.52,4.81,pale);
     B(p,j*4.33,6.34,0,1.84,1.34,4.69,sand).rotation.z=-j*.79
   }
   blockAt(0,10.42,24.48,3.58,sand);
   B(p,0,12.15,0,24.6,.68,5.21,pale);
   B(p,0,9.71,0,2.04,2.16,4.94,rock).rotation.z=pi/4;
   for(let side of ss){
    let q=group(p);q.rotation.y=side<0?pi:0;
    for(let j=-3;j<=3;j++){
      let u=j*.444;B(q,4.68*sin(u),5.4+3.47*cos(u),2.41,1.47,1.23,.43,j%2?rock:pale).rotation.z=-u;
    }
    B(q,0,10.53,2.54,.94,.94,.28,teal).rotation.z=pi*.25
   }
   for(let j=-3;j<=3;j++){
    B(p,j*3.32,13.1,0,1.84,1.57,3.88,j%2?sand:honey);
   }
   yBox11(x,12.94,z,a?3.8:21.95,1.82,a?21.95:3.8)
 }
 portcullis(169,145,0);portcullis(152,130,pi/2);portcullis(186,130,pi/2);

 // Inverted pail and a full-size scoop beside a buried skeleton.
 const bucket=group(g,199,top,117);bucket.scale.setScalar(.54);
 C(bucket,0,6.92,0,5.57,13.84,red,14,1.36);
 C(bucket,0,7.1,0,5.88,12.61,scarlet,14,1.29);
 for(let y of [.91,2.51])C(bucket,0,y,0,7.82,.77,y>1?gold:scarlet,14);
 C(bucket,0,13.96,0,5.51,.32,scarlet,14);
 C(bucket,0,14.17,0,4.25,.16,honey,14);
 for(let j=0;j<10;j++){
  let a=pi*j/10,b=pi*(j+1)/10;
  rod(bucket,7.86*cos(a),3.28-sin(a),7.96*sin(a),7.86*cos(b),3.28-sin(b),7.96*sin(b),.47,gold)
 }
 yBox11(199,4.23,117,6.74,7.64,6.74);yShade11(g,199,top,117,13,13,.51);
 const spade=group(g,126,top,153);
 spade.scale.setScalar(.53);spade.rotation.z=.29;
 B(spade,0,2.17,0,7.42,5.74,.85,blue);
 for(let j of ss){
  B(spade,j*3.52,2.18,.67,.58,5.61,1.38,azur);
  B(spade,j*1.41,3.04,.62,.43,3.96,.72,azur);
  rod(spade,j*.36,16,0,j*2.57,20.12,0,.65,blue)
 }
 C(spade,0,9.76,.32,.85,14.17,blue);C(spade,0,6.2,.34,1.22,4.03,azur);
 rod(spade,-2.41,20.04,0,2.47,20.04,0,1.09,azur,10);
 yBox11(125.61,1.65,153,3.9,2.9,.99);
 for(let j=0;j<4;j++)yBox11(125.02-.606*j,4.01+1.99*j,153,.85,2.12,.9);
 yShade11(g,124,top,153,9,3.5,.62);
 // The articulated find rises to show its profile, then settles back onto the sand.
 const find=new T.Group(),ivory=0xffefce;
 function bone(x,z,u,v,r){
   rod(find,x,.26,z,u,.26,v,r,ivory,6);
   for(let [a,b] of [[x,z],[u,v]])E(find,a,.29,b,r*1.35,r*1.11,r*1.31,ivory)
 }
 E(find,5.23,.24,-1.33,2.73,.44,2.64,ivory,true);
 E(find,7.71,.21,-.92,2.62,.44,1.48,ivory,true);
 E(find,5.2,.62,-1.53,.88,.22,.91,dark);
 for(let j=0;j<4;j++)E(find,6.24+j*.84,.33,.47,.44,.38,.68,ivory);
 bone(5.3,1.57,8.53,2.26,.43);
 for(let j=0;j<6;j++){
   let x=2.97-j*1.96;
   bone(x,-2.54,x-.98,-2.51+.059*j,.39);
   if(j<4)bone(x-.53,-1.8,x-1.44,.84,.25)
 }
 for(let j of ss){bone(j*2.21,.74,j*3.21,2.69,.51);bone(j*3.21,2.69,j*1.94,3.92,.41)}
 bone(-8.58,-2.26,-9.23,.46,.26);bone(-9.23,.76,-10.91,1.88,.19);
 const bones=moving(find,133,.46,138);
 let dugAt=-30;
 for(let n=0;n<20;n++)E(g,133+11.9*cos(n*.314),.62,138+6.51*sin(n*.314),.43+rng()*.52,.36,.62+rng()*.48,n%2?rock:pale);
 yAction11(129,1.04,148.9,'Dig in the sand','fossil11',5.81,()=>{
   dugAt=time;pitch=.067;yaw=.36;lookTime=4;
   yWin11('fossil11',520);sfx('pop');toast('A tiny dinosaur!','Buried under the sand',4,2.36)
 });
 // The keeper of the castle wears a little three-point crown.
 const buddy=new T.Group(),silver=flat(0xffeb74);
 E(buddy,0,1.21,0,1.79,1.14,1.39,scarlet,true);
 E(buddy,0,.91,.83,1.26,.69,.65,0xffb169,true);
 for(let j of ss){
  for(let n=0;n<3;n++){
    let z=.71*n-.86;
    rod(buddy,j,1,z,j*1.74,.79,z,.18,red);
    rod(buddy,j*1.74,.79,z,j*2.26,.16,z,.17,scarlet)
  }
  rod(buddy,j*.69,1.61,.49,j*.91,2.57,.62,.21,scarlet);
  E(buddy,j*.91,2.51,.62,.54,.63,.51,milk,true);
  E(buddy,j*.91,2.51,1.02,.34,.41,.28,plum,true);
  E(buddy,j*.91-.09,2.66,1.29,.111,.13,.133,milk);
  rod(buddy,j*1.04,1.12,.33,j*2.71,1.83,1,.33,red);
  E(buddy,j*2.66,1.93,1.06,.89,.72,.62,scarlet,true);
  for(let s of ss)E(buddy,j*2.66+.47*s,2.51,1,.38,.69,.39,scarlet,true).rotation.z=.23*s;
  B(buddy,j*.181,1.36,1.47,.38,.15,.11,plum).rotation.z=.33*j
 }
 C(buddy,0,2.44,-.41,.92,.63,gold,9,.81);
 for(let k=-1;k<=1;k++){
   mesh(buddy,new T.ConeGeometry(.43,.83,5),gold,k*.62,3,-.31);
   E(buddy,k*.62,3.41,-.31,.22,.22,.22,silver)
 }
 const crab=moving(buddy,169,top,125);
 let cheer=-6;
 C(g,169,.56,125,4.88,.23,teal,18);C(g,169,.735,125,4.21,.13,pale,18);
 yShade11(g,169,.803,125,5.71,3.31,.46);
 yAction11(169,.97,130,'Wake the king','crab11',5.95,()=>{
   cheer=time;yaw=0;pitch=.009;lookTime=2.33;protect8=time+18;hearts8=4;
   yWin11('crab11',590);sfx('chirp:whistle');spark(Y11(169,3,125),27,gold,6);
   toast('King Clack','Royal protection for 18 seconds',4,2.2)
 });
 // Shells and small coloured pebbles in the dry sand.
 for(let j=0;j<35;j++){
   let x=118+rng()*86,z=109+rng()*54;
   if(x>146&&x<192&&z<151||x<146&&z>130&&z<146)continue;
   E(g,x,.63,z,.32+rng()*.33,.28,.45,[milk,honey,rock,pale][j%4])
 }
 yTick11((dt,t)=>{
   const x=(player.x-3081)*2,z=(player.z-3068.25)*2;
   const d=t-dugAt,c=t-cheer;
   bones.visible=!!stats.fossil11&&(x-133)**2+(z-138)**2<57400;
   if(bones.visible){
     const fan=clamp(min((d-.14)*1.14,(4.96-d)*.73),0,1),angle=fan*fan*(3-2*fan);
     bones.rotation.x=angle*1.15;
     bones.position.y=mix(-.45,.47,clamp(d*.86,0,1))+4.38*sin(bones.rotation.x);
     if(d<1.3&&rng()<dt*13)spark(Y11(133+17*(rng()-.5),1,138+6*(rng()-.5)),7,pale,4)
   }
   crab.visible=(x-169)**2+(z-125)**2<51300;
   if(!crab.visible)return;
   const dance=max(0,1-c*.266),u=clamp(c*.27,0,1);
   crab.position.set(169+2.71*sin(c*6.46)*sin(u*pi),.76+.06*sin(t*3)+dance*abs(sin(c*7.2))*2.4,125);
   crab.rotation.set(.054*sin(t*3),.67*sin(c*6.25)*sin(pi*u)+.21*sin(t*2.4),.066*sin(t*3)+dance*.41*sin(c*7.23));
 })
}

// A miniature practice goal and one full-scale stitched football.
function yardKick11(g){
 const milk=0xfffbe8,navy=0x152449,red=0xff5735,yellow=0xffb326,blue=0x2197b1,home=-155,
       center=126,mouth=-200,span=17,R=1.83,half=34;
 const pairs=[-1,1];
 function rod(a,b,w,c=milk,n=6){
  let k=V(...a),u=V(...b),o=cyl(g,...k.clone().lerp(u,.5).toArray(),w,u.distanceTo(k),c,n);
  o.quaternion.setFromUnitVectors(up,u.sub(k).normalize());return o
 }
 function chalk(x,z,w,d,h=.065){cube(g,x,h,z,w,.047,d,milk)}
 // The goal is one net shell. Open at the front, with catching bars in back.
 for(let s of pairs){
  let z=center+span*s;
  rod([mouth,0,z],[mouth,17,z],.64,milk,10);
  yBox11(mouth,8.5,z,1.18,17,1.16);
  rod([-214,0,z],[mouth,16.88,z],.39,blue,8);
  rod([-214,.4,z],[mouth,.4,z],.39,milk);
  for(let j=0;j<6;j++)rod([mouth,.36+2.81*j,z],[mouth,1.63+2.81*j,z],.666,red,10);
  for(let j=1;j<8;j++){
   let x=-214+j*1.75,h=j*2.1;
   rod([x,0,z],[x,h,z],.067,milk,4);
   rod([x,h,z],[mouth,h,z],.077,milk,4);
   if(j%2)yBox11(x,h*.46,z,3.53,h*.92,.31)
  }
  yShade11(g,mouth,.015,z,4.5,8);
  chalk(-154.5,center+half*s,91.65,.55);
  chalk(-187,center+23.2*s,25.67,.45,.12);
  for(let x of [-109,-200]){
   let b=center+s*half;
   cyl(g,x,1.35,b,.35,2.68,red,9,1.52);
   cyl(g,x,1.55,b,1.01,.58,milk,9,1.25);
   cube(g,x,.186,b,3.4,.34,3.44,navy);
   yShade11(g,x,.16,b,6.4,6.2)
  }
 }
 for(let x of [-109,mouth])chalk(x,center,.49,half*2-.61);
 chalk(-174.12,center,.46,46,.12);
 const ring=mesh(g,new T.RingGeometry(11.5,12,32),milk,home,.109,center);ring.rotation.x=-pi/2;
 for(let x of [home,-181])cyl(g,x,.086,center,1.14,.124,milk,16);
 rod([mouth,17,center-span-.4],[mouth,17,center+span+.4],.64,milk,10);
 yBox11(mouth,17,center,1.19,1.19,35);
 for(let j=0;j<=20;j++){
  let z=center+span*(j*.1-1);
  rod([-214,.34,z],[mouth,17,z],.073,milk,4)
 }
 for(let j=0;j<10;j++){
  let x=-214+j*1.4,h=.34+j*1.666;
  rod([x,h,center-span],[x,h,center+span],j?.083:.35,j?milk:blue,4);
  yBox11(x,h,center,1.41,1.6,span*2)
 }
 // A cork score rail lights up as the family takes turns.
 cube(g,mouth,19.45,center,1.15,3.62,24.56,blue);
 cube(g,mouth+.66,19.45,center,.32,3.18,23.84,navy);
 yBox11(mouth,19.33,center,1.18,3.78,24.56);
 const bulb=starStamp(new T.Group(),0,0,0,1.21,flat(yellow)),bulbs=new T.InstancedMesh(bulb.geometry,bulb.material,8);
 yardRoot11.add(bulbs);bulbs.count=0;bulbs.frustumCulled=false;
 for(let j=0;j<8;j++){
  const z=center+(j-3.5)*2.88;
  const base=cyl(g,mouth+.97,19.45,z,.982,.31,0x516277,9);
  base.rotation.z=pi/2;
  bulb.position.set(mouth+1.175,19.45,z);bulb.rotation.y=pi/2;bulb.updateMatrix();bulbs.setMatrixAt(j,bulb.matrix)
 }
 // Truncate each icosahedron edge at its thirds. This gives 12 navy
 // pentagons and 20 ivory hexagons with a narrow inset around each patch.
 const iso=new T.IcosahedronGeometry(1,0),p=iso.attributes.position,
    vertices=[],edge=new Map(),hexes=[],fan=[],pos=[],norm=[],colors=[];
 const id=j=>{
  let q=V().fromBufferAttribute(p,j),i=vertices.findIndex(v=>v.distanceToSquared(q)<1e-7);
  return i<0?vertices.push(q)-1:i
 };
 function split(a,b){
  let key=a+':'+b;
  if(!edge.has(key)){
   const point=vertices[a].clone().lerp(vertices[b],1/3).normalize();
   edge.set(key,point);(fan[a]??=[]).push(point)
  }
  return edge.get(key)
 }
 for(let j=0;j<p.count;j+=3){
  let a=id(j),b=id(j+1),c=id(j+2);
  hexes.push([split(a,b),split(b,a),split(b,c),split(c,b),split(c,a),split(a,c)])
 }
 function tri(a,b,c,tint){
  const normal=b.clone().sub(a).cross(c.clone().sub(a));
  if(normal.dot(a)<0){let t=b;b=c;c=t}
  for(let v of [a,b,c]){
   pos.push(v.x,v.y,v.z);norm.push(v.x,v.y,v.z);
   colors.push(tint.r,tint.g,tint.b)
  }
 }
 function patch(arr,col){
  const c=arr.reduce((a,b)=>a.add(b),V()).normalize(),rim=arr.map(v=>v.clone().lerp(c,.034).normalize());
  const seam=new T.Color(0x566788),tint=new T.Color(col);
  for(let j=0;j<arr.length;j++){
   let n=(j+1)%arr.length;
   let a=rim[j],b=rim[n],mid=a.clone().add(b).normalize(),
      l=a.clone().add(c).normalize(),r=b.clone().add(c).normalize();
   tri(c,l,r,tint);tri(l,a,mid,tint);tri(l,mid,r,tint);tri(mid,b,r,tint);
   let outer=arr[j].clone().add(arr[n]).normalize();
   tri(arr[j],outer,a,seam);tri(a,outer,mid,seam);
   tri(outer,arr[n],b,seam);tri(outer,b,mid,seam)
  }
 }
 for(let h of hexes)patch(h,milk);
 fan.forEach((arr,i)=>{
  const n=vertices[i],v=n.clone().cross(up).normalize(),u=n.clone().cross(v);
  const angle=w=>atan2(w.dot(u),w.dot(v));
  patch(arr.sort((a,b)=>angle(a)-angle(b)),navy)
 });
 iso.dispose();
 const geo=new T.BufferGeometry();
 for(let [key,a] of [['position',pos],['normal',norm],['color',colors]])geo.setAttribute(key,new T.Float32BufferAttribute(a,3));
 const ball=mesh(yardRoot11,geo,new T.MeshPhongMaterial({vertexColors:true,specular:0x282429,shininess:28}),home,R,center);
 ball.scale.setScalar(R);
 const shadow=yShade11(yardRoot11,home,.13,center,6.4,6.4,.64),rot=V(),q=new T.Quaternion(),v=V(),p0=ball.position;
 let ready=-1,last=-1,returnAt=-1,won=false;
 function kick(aim){
  if(won||time<ready)return;
  const dx=p0.x-(player.x-3000),dz=p0.z-(player.z-3000),n=hypot(dx,dz)||1;
  const tx=mouth-p0.x,tz=center-p0.z,k=hypot(tx,tz)||1,alignment=(tx*dx+tz*dz)/(n*k);
  // The action button takes a straight shot. A tap with the bumper steers
  // the ball along the push, helping only when already facing the goal.
  const assist=aim?1:alignment>.51?.69:0;
  v.set(mix(dx/n,tx/k,assist),0,mix(dz/n,tz/k,assist)).normalize();
  v.multiplyScalar(aim?clamp(k*.91,54,86):ride?57:clamp(32+hypot(vel.x,vel.z),34,53));
  v.y=aim?14.9:11.4;last=time;ready=time+.53;
  sfx('pad');spark(Y11(p0.x,p0.y-.71,p0.z),11,yellow,4)
 }
 const spot=yAction11(home,1,center,'Kick at goal','goal11',5.4,()=>kick(true));
 yTick11((dt,t)=>{
  const x=player.x-3000,z=player.z-3000,near=abs(x-home)<185&&abs(z-center)<187;
  if(won&&t>=returnAt||!won&&last>0&&t-last>8){
   won=false;last=-1;ready=t+.24;v.set(0,0,0);
   // Return a missed ball to the spot, clear of any toy waiting there.
   p0.set(player.y<11&&hypot(x-home,z-center)<7?x-8:home,R,center)
  }
  ball.visible=shadow.visible=near;
  bulbs.visible=near&&!!stats.footy11;bulbs.count=((stats.footy11||1)-1)%8+1;
  if(!near&&last<0)return;
  let d=hypot(p0.x-x,p0.z-z);
  if(!won&&d<R+(ride?1.44:.46)&&abs(p0.y-player.y-1)<R+1.38){
   if(player.y>p0.y+1.3&&vel.y<=0){vel.y=17;grounded=false}
   else if(hypot(vel.x,vel.z)>1.3)kick(false)
   else if(d>.01&&d<R+.36){
    const nx=(p0.x-x)/d,nz=(p0.z-z)/d,u=v.x*nx+v.z*nz;
    if(u<0){v.x-=1.66*u*nx;v.z-=1.66*u*nz}
   }
  }
  if(last>=0&&!won){
   p0.addScaledVector(v,dt);v.y-=29*dt;
   if(p0.y<R){
    p0.y=R;v.y=v.y<-2.91?-v.y*.51:0;
   }
   const drag=Math.exp(-dt*(p0.y<=R+.012?1.34:.37));v.x*=drag;v.z*=drag;
   if(p0.z<center-half+R||p0.z>center+half-R){p0.z=clamp(p0.z,center-half+R,center+half-R);v.z*=-.74}
   if(p0.x>-109-R){p0.x=-109-R;v.x=-abs(v.x)*.77}
   if(p0.x<mouth+R&&abs(p0.z-center)>span-R-.5){p0.x=mouth+R;v.x=abs(v.x)*.69;sfx('pop')}
   if(p0.x<mouth+.42){
    won=true;returnAt=t+2.49;stats.footy11=(stats.footy11||0)+1;
    sfx('whistle');spark(Y11(mouth+2,14,center),58,yellow,14);
    if(!yWin11('goal11',650))point(150,false);
    save();toast('Goal!',stats.footy11===1?'First goal of the summer':stats.footy11+' goals',5,2.07);
    p0.y=R;v.set(0,0,0)
   }
   let speed=hypot(v.x,v.z);
   if(speed>.064){rot.set(v.z/speed,0,-v.x/speed);ball.quaternion.premultiply(q.setFromAxisAngle(rot,speed*dt/R))}
  }
  spot.p.set(3000+p0.x,won?235:p0.y-R+1,3000+p0.z);
  shadow.position.x=p0.x;shadow.position.z=p0.z;
  shadow.scale.set(6.4+(p0.y-R),6.4+(p0.y-R),1)
 })
}

// Local wildlife. The soft amber lights are a warning, not an unavoidable hit.
// Each guardian has a home range, a winding-up tell and a visible recovery.
let yCritters11=[],seeds11=[],yActive11=[];
function hitYard11(o,damage,dir,id){
 if(!o.alive||underMode!==5||!Number.isFinite(damage))return false;
 o.until=time+6;o.blink=.11;
 if(id===8||id===2)o.slow=time+(o.boss?.57:1.54);
 spark(o.center,7,o.tint,5);
 o.hp=max(0,o.hp-damage);o.rage=o.hp<=.45*o.maxHP;
 if(o.hp<=0){
  o.alive=false;o.state=2;o.obj.visible=o.shade.visible=o.tell.visible=false;
  o.revive=time+47;
  wave(o.center,o.tint,o.boss?12:4);spark(o.center,o.boss?63:23,o.tint,10);
  if(o.boss){
    wildFocus11=null;yWin11(o.key,1900);hearts8=4;protect8=time+11;sfx('win');
    setStat('yardCrowns11',yCritters11.filter(q=>q.boss&&stats[q.key]).length,true);
    toast(o.name+' is resting','Garden badges  '+stats.yardCrowns11+' / 3',5,2.5);save()
  }else{
    point(120,false);sfx('pop');setStat('bugs11',1);if(stats.bugs11%3===0)hearts8=min(4,hearts8+1)
  }
 }
 return true
}
function yardLife11(g){
 let rnd=seed8(527),navy=0x243046,lemon=0xffbe2a,rose=0xff5971,pearl=0xfff9df,green=0x1db48c,teal=0x337aa5;
 const cache=new Map();
 function critter(type){
   let bee=type==='bee'||type==='queen',skate=type==='midge',beet=type==='stag',butter=type==='silk',
   lady=type==='lady',ant=type==='ant',leg=ant?0x692e30:navy,shell=butter?0x8945ce:ant?0xc24b24:lady?0xfc443a:bee?lemon:skate?green:0x5462c8;
   let root=new T.Group(),g=new T.Group();
   const egg=(x,y,z,w,h,d,c,p=g,n=10)=>{let o=mesh(p,new T.SphereGeometry(1,n,6),c,x,y,z);o.scale.set(w,h,d);return o};
   function bar(p,x,y,z,X,Y,Z,r,c,t=r){
     let d=V(X-x,Y-y,Z-z),o=cyl(p,(x+X)*.5,(y+Y)*.5,(z+Z)*.5,t,d.length(),c,6,r);
     o.quaternion.setFromUnitVectors(up,d.normalize());return o
   }
   egg(0,.06,-.25,1.23,1.04,1.69,shell);
   egg(0,-.05,1.01,1.06,.93,.93,leg);
   if(bee){
    for(let j of [-.91,-.19,.57]){
     let m=ring(g,0,.04,j,1.04,.162,navy);m.scale.set(1.08,.92,1).multiplyScalar(j<-.9?.92:j<0?1:.885)
    }
    egg(0,-.27,1.61,.8,.51,.42,0xe58034);
    bar(g,0,0,-1.71,0,.16,-2.62,.47,navy,.046)
   }
   if(beet){
    egg(0,0,-.01,1.38,.83,1.41,0x2a3371);
    for(let s of [-1,1]){
     egg(.63*s,.55,-.32,.71,.88,1.66,s>0?0x7060d8:0x455cc7).rotation.z=-s*.26;
     for(let k of [0,1,2])egg(1.29*s,.62,.42-k*.58,.1,.15,.18,lemon)
    }
    bar(g,0,.22,1.58,0,1.31,2.78,.37,0x343164,.19);
    for(let s of [-1,1])bar(g,0,1.28,2.69,s*.62,2.19,2.99,.22,0xffae36,.042)
   }
   if(skate){
     for(let j=0;j<7;j++){
      let u=j/7;egg(0,u*u*1.56,-1.44-j*.73,.56-u*.27,.55-u*.27,.65,j%2?teal:0x54facc)
     }
     egg(0,1.18,-6.14,.53,.53,.73,lemon)
   }
   if(type==='queen'){
    const gold=0xffa51b;
    cyl(g,0,1.26,.89,.69,.36,gold,9,.61);
    for(let j=0;j<5;j++){let a=tau*j/5;bar(g,sin(a)*.52,1.35,.89+cos(a)*.51,sin(a)*.71,2.12,.89+cos(a)*.71,.32,gold,.03);egg(sin(a)*.71,2.12,.89+cos(a)*.71,.15,.17,.15,rose)}
    egg(0,1.35,1.54,.25,.3,.17,0x05e8de)
   }
   if(ant)egg(0,.22,-1.37,.97,.97,1.24,0x9d3622);
   for(let s of [-1,1]){
    let x=s*(skate?.81:.54);
    egg(x,.12,1.72,skate?.67:.41,skate?.71:.53,.38,skate?0x76edf5:pearl);
    egg(x,.065,1.97,.283,.39,.19,navy);egg(x-.066,.193,2.131,.094,.116,.046,flat(0xffffff),g,7);
    if(!lady&&!butter)egg(x,.62,1.84,.41,.107,.14,beet?lemon:leg).rotation.z=s*.32;
    if(!beet&&!skate){
      bar(g,.5*s,.66,1.27,s*1.02,1.39,1.62,.062,navy);egg(s*1.02,1.39,1.62,.133,.15,.133,lemon)
    }
    if(lady)for(let k of [0,1,2])egg(s*.77,.71,-1.02+.7*k,.29,.11,.28,navy).rotation.z=-s*.61;
    for(let k=-1;k<=1;k++){
     let a=.91*k;bar(g,s*.74,-.31,a,s*1.47,-.43,a*1.29,.123,leg);
     bar(g,s*1.47,-.43,a*1.29,s*1.61,-1.15,a*1.52,.115,leg);
     egg(s*1.62,-1.14,a*1.52,.225,.154,.27,leg,g,7)
    }
    if(bee||skate||butter){
     let wing=new T.Group(),n=skate?4.1:butter?3.8:2.82;
     for(let j of [1,-1]){
      const col=butter?(j===1?0xff8136:0xffcf25):j===1?0xc2f9ff:0x77dfea;
      egg(n*.54,.06,j*.82,n*.61,.117,j===1?.88:.73,butter?0x3d2468:teal,wing).rotation.y=-j*.24;
      egg(n*.53,.12,j*.82,n*.56,.143,j===1?.81:.63,col,wing).rotation.y=-j*.24;
      egg(n*.83,.23,j*1.05,n*.125,.068,.26,pearl,wing)
     }
     const a=batch(wing);root.add(a);a.name='wing'+s;a.position.set(.5*s,.51,-.54);a.rotation.y=s===1?0:pi
    }
   }
   // Wind-up opponents have a brass key and screws. The butterflies
   // and ladybirds are the only wild residents of the flower beds.
   if(!lady&&!butter){
    for(let s of [-1,1]){
     egg(s*1.19,.11,-.22,.105,.15,.15,0xffca5b);
     bar(g,s*1.284,.12,-.32,s*1.284,.12,-.12,.024,navy)
    }
    let h=type==='queen'?2.1:1.83;
    cyl(g,0,1.15,-.72,.31,.36,navy,9);
    cyl(g,0,h-.42,-.72,.128,1.21,0xb47425,8);
    for(let s of [-1,1])ring(g,s*.372,h+.25,-.72,.36,.113,0xffbd37)
   }
   let main=batch(g);root.add(main);main.name='body';return root
 }
 let fx=new T.Group();yardRoot11.add(fx);
 const pellets=[lemon,0x46ebfa,rose].map(c=>new T.MeshBasicMaterial({color:c}));
 let seedShape=new T.IcosahedronGeometry(.56,1);
 function add(kind,x,z,sz,name,key,life=3,calm=false){
   if(!cache.has(kind))cache.set(kind,critter(kind));
   let obj=cache.get(kind).clone();yardRoot11.add(obj);obj.scale.setScalar(sz);
   let flying=['midge','queen','silk','bee'].includes(kind);
   let y=flying?(name?6.6:3):1.31*sz;
   let shade=yShade11(yardRoot11,x,kind==='midge'?-1.21:0,z,6*sz,5*sz,.49);
   const tint=kind==='queen'?0xffb822:kind==='midge'?0x42f7f9:0xff5c48;
   let tell=mesh(yardRoot11,new T.RingGeometry(1.86,2,35),flat(tint),x,.136,z);tell.rotation.x=-pi/2;tell.visible=false;
   let b={obj,home:Y11(x,y,z),center:Y11(x,y,z),kind,r:max(.95,sz*1.47),h:max(1.86,sz*3.1),boss:!!name,flying,name,key,hp:life,maxHP:life,
    until:0,blink:0,slow:0,sz,anim:rnd()*99,calm,alive:!stats[key],stage:'wander',cool:rnd()+1.04,
    shade,tell,isBug:true,out11:true,state:0,tint,w:[obj.getObjectByName('wing1'),obj.getObjectByName('wing-1')],body:obj.getObjectByName('body')};
   obj.visible=shade.visible=false;b.pos=b.center;yCritters11.push(b)
 }
 add('stag',-7,5,2.41,'Ramjet','stag11',32);
 add('midge',-160,-60,1.9,'Skipper','midge11',27);
 add('queen',-18,-202,2.03,'Queen Marigold','queen11',41);
 for(let [x,z] of [[41,56],[-26,70],[70,26],[109,66],[193,83],[147,-66],[58,-100],[-32,-86],[-89,77],[-110,-147],[-45,-234],[-202,86],[-229,-148],[115,91]]){
  add(x%2?'bee':'ant',x,z,.46)
 }
 for(let j=0;j<19;j++)add(j%3?'silk':'lady',...[[31,92],[-11,119],[186,4],[226,69],[114,72],[-34,-10],[89,-57],[79,-152],[-59,-186],[77,27],[138,-58],[-165,60],[-63,89],[-84,121],[-194,-158],[26,-183],[-9,-63],[-18,83],[11,107]][j],(j%3?.172:.057)+rnd()*.032,'','',1,true);
 function pellet(b,phi,small=false){
  let dir=player.clone().addScaledVector(up,1.4).sub(b.center).normalize().applyAxisAngle(up,phi),
    ball=new T.Mesh(seedShape,pellets[b.kind==='midge'?1:b.kind==='queen'?0:2]);
  fx.add(ball);seeds11.push({b,ball,p:b.center.clone(),vel:dir.multiplyScalar(small?11.3:b.rage?19:15),life:3.98})
 }
 function drift(b,t,dt){
  const B=b.boss,d=B?8.2:b.calm?6.3:4.6;
  v1.set(b.home.x+d*sin(t*.65),b.home.y+(b.flying?1.47*cos(t*1.6):0),b.home.z+d*cos(t*.49));
  b.obj.rotation.y=atan2(v1.x-b.center.x,v1.z-b.center.z);
  b.center.lerp(v1,1-Math.exp(-1.62*dt))
 }
 yTick11((dt,t)=>{
  wildFocus11=null;outdoorTargets11.length=0;let nearest=1e4;
  for(let b of yCritters11){
   let {obj,home,kind,boss,sz,shade,tell}=b,pos=b.center,d=player.distanceTo(pos);
   if(!b.alive&&!boss&&t>b.revive&&d>47){b.alive=true;b.state=0;b.hp=b.maxHP;pos.copy(home)}
   tell.visible=false;
   if(!b.alive||d>(boss?390:99)){shade.visible=obj.visible=false;continue}
   obj.visible=true;shade.visible=d<94;
   let u=b.anim+t,sea=kind==='midge';
   let range=sea?69:boss?40:19;
   let fighting=!b.calm&&alarm.mode&&player.distanceTo(home)<range+14&&player.y>(sea?-18:-4)&&(d<range||t<b.until||b.stage==='charge');
   if(!b.calm&&d<102&&alarm.mode)outdoorTargets11.push(b);
   let fast=t>b.slow?dt:dt*.2,dx=player.x-pos.x,dz=player.z-pos.z,l=max(.01,hypot(dx,dz));
   if(!fighting){
    b.stage='wander';b.cool=boss?1.77:1.23;
    drift(b,u,dt)
   }else{
    if(boss&&d<nearest){wildFocus11=b;nearest=d}
    if(b.stage!=='charge')obj.rotation.y=atan2(dx,dz);
    b.cool-=fast;
    if(b.stage==='charge'){
      let v=b.dir;
      pos.addScaledVector(v,fast*(b.rage?35:26));
      if(l<4.05&&abs(player.y+1.2-pos.y)<5)bugHurt(pos,'push');
      if(b.cool<0||pos.distanceTo(home)>32){b.stage='rest';b.cool=1.14}
    }else if(b.stage==='wind'){
      tell.visible=true;
      tell.position.set(b.aim.x-3000,sea?-.51:.21,b.aim.z-3000);
      tell.scale.setScalar(1.86+.39*sin(24*t));
      if(b.cool<=0){
       b.stage='rest';b.cool=b.rage?.96:1.43;
       if(kind==='stag'){b.stage='charge';b.cool=1.17;b.dir=b.aim.clone().sub(pos).setY(0).normalize();sfx('pad')}
       else{
        const spread=sea?2:kind==='queen'?3:0;
        for(let k=-spread;k<=spread;k++)pellet(b,k*(sea?.255:.204),!boss);
        if(kind==='queen'&&b.rage)for(let j=0;j<9;j++)pellet(b,tau*j/9+.22);
        if(boss)sfx('pop')
       }
      }
    }else if(b.stage==='rest'){
      if(b.cool<0){b.cool=boss?.78:1.73;b.stage='wander'}
    }else{
      if(b.flying)pos.y=home.y+(boss?2:1.24)*sin(t*2.38+b.anim);
      let seek=clamp((l-(b.flying?(boss?14:7):boss?14:1.65))*.83,-6,boss?9:4.91);
      const w=b.flying&&boss?min(l*.54,8)*cos(t*1.25):0;
      let nx=pos.x+(dx*seek+dz*w)/l*fast,nz=pos.z+(dz*seek-dx*w)/l*fast;
      if(hypot(nx-home.x,nz-home.z)<(sea?48:boss?31:15)&&!uNearby(nx,nz).some(o=>o.y2>pos.y-.21&&o.y1<pos.y+1&&inside(o,nx,nz,sz*.64))){pos.x=nx;pos.z=nz}
      if(b.cool<=0&&(boss||b.flying)){
        b.aim=player.clone();b.stage='wind';b.cool=boss?.87:.54
      }
    }
    if(!boss&&!b.flying&&l<1.97&&abs(pos.y-player.y)<2.7)bugHurt(pos,'push')
   }
   if(b.w[0]){
    let angle=.51+.71*sin(u*(b.calm?10:27));
    b.w[0].rotation.z=b.w[1].rotation.z=angle
   }
   if(b.blink>0)b.blink-=dt;
   b.body.rotation.x=b.blink>0?-.225:b.stage==='wind'?-.28:.068*sin(6*u);
   b.body.rotation.z=.08*sin(5*u);
   obj.position.set(pos.x-3000,pos.y,pos.z-3000);
   shade.position.x=obj.position.x;shade.position.z=obj.position.z
  }
  for(let j=seeds11.length-1;j>=0;j--){
   let s=seeds11[j],p=s.p;s.life-=dt;
   p.addScaledVector(s.vel,dt);s.ball.position.set(p.x-3000,p.y,p.z-3000);
   let touch=p.distanceToSquared(player.clone().addScaledVector(up,1))<2.56;
   if(touch&&alarm.mode)bugHurt(s.b.center,'push');
   if(touch||!alarm.mode||s.life<0||!s.b.alive||uNearby(p.x,p.z).some(o=>o.y2>p.y&&o.y1<p.y&&inside(o,p.x,p.z))){
     fx.remove(s.ball);seeds11.splice(j,1)
   }
  }
 })
}

const signalRun12={until:0,wire:false},towers12=[[151,17,-198],[151,34,-175],[147,51,-156]];
const yCards11=[
 ['Basket run','Collect three lost strawberries near the striped cart.','basket12',3,112,1,49],
 ['Dear explorer','Read the postcard by the striped lantern on the patio.','postcard11',1,-18,.9,121],
 ['Flamingo dash','Use Cannonball, touch the pink lifebuoy and honk the flamingo in 75 seconds.','pinkDash12',1,-103,11.8,0],
 ['Star swimmers','Swim up to all three star buoys in any order.','relaySwim12',3,-68,-1,-24],
 ['Sunken treasure','Open the chest in the little red pirate ship.','poolGold11',1,-216,-20.63,-84.08],
 ['Triple spring','Start at the pad behind the tree. Bounce on the three tower pads in order.','towers12',3,151,.3,-221],
 ['Short and long','Use the signal light in the clubhouse.','morse11',1,75,68,-180],
 ['Just add water','Tip the watering can to wake June’s garden.','grow11',1,158,1,6.3],
 ['Sun catcher','Catch a sunbeam from the flower you grew.','petal11',1,154,32,-2],
 ['One summer night','With the pirate gold, tree signal and sunbeam, light the patio lantern.','fair11',1,-18,1,121],
 ['The deep five','Swim through all five diving hoops.','poolRing11',1,-115,-8,-18],
 ['Pink parade','Honk the flamingo. Dive after its three escaped pink chicks.','pinkParade12',3,-211,2.224,-25.74],
 ['Out on a limb','Look through the brass telescope.','lookout11',1,34,86,-165],
 ['Signal sprint','Send the clubhouse signal, ride the cable and touch the patio lantern within 65 seconds.','signalSprint12',1,75,68,-180],
 ['Carrot chase','Tug the smiling carrot three times before it hides. Follow the bouncing star!','tug12',1,111,3,-2.52],
 ['Picnic courier','Win Carrot chase and Basket run. Ring the cart bell, then deliver lunch to the picnic basket.','lunch12',1,100,1,57.1],
 ['Fossil hunt','Dig beside the blue shovel in the sandbox.','fossil11',1,145,1,143],
 ['Castle keeper','Wake up the sandcastle’s tiny resident.','crab11',1,165.5,1,133.25],
 ['Hat trick practice','Send the soccer ball into the goal.','goal11',1,-155,1,126],
 ['Snack break','Try a cookie from the picnic.','picnic11',1,53,1,151],
 ['Cloud circuit','Use the plane to fly through eight gold hoops.','skyloop11',8,1,1,139],
 ['Turn left twice','Reach the old trophy inside the hedge maze.','maze11',1,-146,1,-155],
 ['The secret tenant','Visit the hollow underneath the tree.','acorn11',1,91,1,-164],
 ['New neighbors','Poke around the overturned flowerpot.','burrow11',1,206,1,29],
 ['The long way home','Find a water passage to somewhere familiar.','poolPipe11',1,-250,-14,-89],
 ['Shoo, bug!','Tag eight ants or wasps with your blasters.','bugs11',8,38,1,54],
 ['Matador','Sidestep Ramjet and win the lawn badge.','stag11',1,-7,4,5],
 ['Pond patrol','Dodge Skipper’s spray and win the pool badge.','midge11',1,-160,6,-60],
 ['Royal jelly','Outfly Queen Marigold near the clover field.','queen11',1,-18,7,-202],
 ['Summer champions','Earn the three backyard boss badges.','yardCrowns11',3,-7,4,5]
];
const yardKey11=new Map(yCards11.map(c=>[c[2],c]));
missions.splice(missions.length-challenges.length,0,...yCards11);
function yardTask11(m=missions[focusTask]){return !!m&&yardKey11.has(m[2])}
function yardNext11(){
 let m=yCards11.find(t=>!done(t)&&(alarm.mode||!['bugs11','stag11','queen11','midge11','yardCrowns11'].includes(t[2])));
 return m?missions.indexOf(m):max(0,missions.findIndex(t=>!done(t)&&!yardTask11(t)))
}
function yardGoal11(){
 if(underMode===5&&chosen11){
   if(chosen11.distanceTo(player)<6){chosen11=null;return null}return chosen11
 }
 if(!tracking)return null;
 let card=missions[focusTask];if(underMode!==5)return V(72,-47,52);
 if(!yardTask11(card))return Y11(0,1,183);
 let [,,k,,x,y,z]=card;
 if(['basket12','tug12','lunch12'].includes(k)&&typeof harvestGoal12==='function')return harvestGoal12(k);
 if(k==='pinkDash12'||k==='relaySwim12')return poolGoal12(k);
 if(k==='towers12')return player.y<3&&hypot(player.x-3151,player.z-2779)>4?Y11(151,1,-221):Y11(...towers12[min(2,stats.towers12||0)]);
 if(k==='signalSprint12')return signalRun12.until<=time?Y11(75,68,-180):signalRun12.wire?Y11(-18,.9,121):Y11(114,68,-128);
 if(k==='pinkParade12')return pinkGoal12();
 if(k==='poolRing11'){
  let pts=[[-115,-8,-18],[-112,-11,-44],[-119,-13,-73],[-148,-12,-95],[-186,-15,-89]];
  return Y11(...(pts.find((q,j)=>!(stats.hoops11&1<<j))||pts[0]))
 }
 if(k==='fair11')for(let j of lanternPieces11)if(!stats[j])return Y11(...yardKey11.get(j).slice(4));
 if(k==='skyloop11'&&ride?.i===0)return planeRings11.find(r=>!(stats.flyloop11&1<<r.i))?.p;
 if(['bugs11','stag11','midge11','queen11','yardCrowns11'].includes(k)){
  let bug=yCritters11.filter(b=>!b.calm&&b.alive&&(k==='bugs11'?!b.boss:k==='yardCrowns11'?b.boss:b.key===k)).sort((a,b)=>a.center.distanceToSquared(player)-b.center.distanceToSquared(player))[0];
  return bug?.center
 }
 let pos=Y11(x,y,z);return player.distanceToSquared(pos)>16?pos:null
}
const yPlaces11=[
 ['Pool',-134,.2,12,113,38,36,31,'#57dbe9'],['Treehouse',72,1,-117,346,33,54,26,'#ffc062'],
 ['Garden',154,1,11,342,61,53,29,'#d7ed74'],['Hedges',-146,1,-152,120,14,35,15,'#7bc68b'],
 ['Patio',0,.4,152,233,89,32,13,'#ffb673'],['Soccer',-143,1,126,109,86,24,16,'#c4ef9a'],
 ['Sand',145,1,143,374,87,23,17,'#ffe695'],['Clover',-18,1,-174,226,21,18,14,'#e6baf8'],
 ['Lawn',0,1,45,227,57,21,21,'#b8ed89']
];
function yardGuide11(){
 const inY=underMode===5,x=player.x-3000,z=player.z-3000;
 const card=(j)=>{let [name,,,,,t,w,h,c]=yPlaces11[j];
  let [l,y,a,b]=[[26,50,39,32],[77,22,37,28],[79,59,31,27],[25,17,35,20],[54,91,27,12],[26,85,28,18],[80,87,28,16],[51,16,16,15],[54,57,15,17]][j];t=y;w=a;h=b;
  return '<button data-act="yardPick'+j+'" class="yf11" style="background:'+c+';left:'+l+'%;top:'+t+'%;width:'+w+'%;height:'+h+'%">'+name+'</button>'};
 const playerPin=inY?'<span style="position:absolute;pointer-events:none;left:'+((x+320)/5.9)+'%;top:'+((z+300)/4.9)+'%;transform:translate(-50%,-50%) rotate('+yaw+'rad);color:#f33f63;-webkit-text-stroke:1.5px white;filter:drop-shadow(0 1px 2px #153244);font:26px Lilita">▲</span>':'';
 let n=lanternPieces11.filter(k=>stats[k]).length;
 return '<div class="yardMap11"><div class="green11">'+yPlaces11.map((p,j)=>card(j)).join('')+playerPin+'</div><div class="side11">'+
 '<button data-act="yardDoor" class="call11">'+(inY?'Back to patio':'Enter backyard')+'</button>'+
 '<button data-act="yardNight">'+(night?'☀  Daytime':'☾  Nightfall')+'</button>'+
 (inY?'<button data-act="yardHome">Go indoors</button>':'')+
 '<div class="medals11"><b>✦ '+n+'/3 lights</b> &nbsp; ★ '+(stats.yardCrowns11||0)+'/3</div>'+
 '<small>Tap a place to follow a marker.</small>'+
 (inY&&yCritters11.some(b=>b.boss&&!b.alive)?'<button data-act="yardAgain">Rematch</button>':'')+
 '</div></div>'
}
function yardAction11(a,j){
 if(!a.startsWith('yard'))return false;
 if(a==='yardNight'){setHour46(night?11:0);openMenu(5);return true}
 resume();
 if(a==='yardHome'){backInside11();return true}
 if(a==='yardAgain'){
  alarm.mode=true;stats.chill=false;hearts8=4;bugGrace=3;
  for(let b of yCritters11)if(b.boss){b.alive=true;b.hp=b.maxHP;b.rage=false;b.stage='wander';b.state=0;b.center.copy(b.home);b.until=0}
  save();toast('Another round','All three guardians are back',4);return true
 }
 if(underMode!==5||a==='yardDoor')goYard11();
 if(a.startsWith('yardPick')){
  let [name,x,y,z]=yPlaces11[j];tracking=false;chosen11=Y11(x,y,z);
  toast(name,'Follow the yellow marker',4,1.8)
 }
 return true
}

// June's lantern picnic. The three little bulbs match the colors in the
// collection illustration. No combat is necessary to complete her wish.
const lanternPieces11=['poolGold11','morse11','petal11'];
const planeTrail11=[[0,12,83],[-10,27,11],[-29,42,-74],[-78,48,-161],[-169,42,-146],[-221,32,-64],[-200,25,47],[-118,19,101]];
let fairStart11=-100,planeRings11=[],launchZone11=0;
function yardGames11(g){
 const honey=0xffc145,navy=0x283566,glass=0x87e1eb,cream=0xfff1cb,gold=flat(0xffdd73),red=0xf34349,blue=0x256dd2;
 const rng=seed8(3521);
 // A little model glider and a runway from a cereal carton.
 const x=1,z=138;
 let runway=tex(256,512,c=>{
   c.fillStyle='#2c5467';c.fillRect(0,0,256,512);c.strokeStyle='#e0eabc';c.lineWidth=7;c.strokeRect(12,10,232,492);
   for(let j=0;j<5;j++){c.fillStyle='#fff3d1';c.fillRect(119,177+j*54,18,31)}
   for(let j=0;j<8;j++){c.fillStyle='#ffc547';c.fillRect(28+26*j,27,17,51)}
   c.fillStyle='#fff';c.textAlign='center';c.font='900 72px sans-serif';c.fillText('02',128,153)
 });
 let r=mesh(g,new T.PlaneGeometry(11,22),new T.MeshLambertMaterial({map:runway}),x,.269,z);r.rotation.x=-pi/2;
 let glider=group(g,x,.85,z-6.3);
 cyl(glider,0,0,0,.74,4.81,red,10,.23).rotation.x=-pi/2;
 cube(glider,0,.18,0,7.72,.23,1.74,cream);cube(glider,0,.12,2.11,2.78,.22,.75,honey);
 cube(glider,0,.69,1.91,.22,1.27,.92,red);ball(glider,0,.47,-.97,.49,navy);
 for(let a of [-1,1])cube(glider,a*3.4,.21,0,.48,.3,1.76,blue);
 yShade11(g,x,.28,z-6,10.22,6);
 yAction11(x,1,z+1,'Take off','runway11',6.8,()=>{
   if(!ownsRide13(0)){blockedGear13('ride',0);return}
   boardRide(0,true);rideYaw=yaw=0;pitch=.04;takeoff=1.01;
   toast('Cloud circuit','Fly through all eight hoops',4,2.42)
 });
 let n=0;
 for(let [x,y,z] of planeTrail11){
  const a=planeTrail11[(n+1)%8],b=planeTrail11[(n+7)%8];
  let ringRoot=new T.Group();
  ring(ringRoot,0,0,0,9,.42,gold);
  for(let k=0;k<8;k++){
   let theta=k*tau/8;
   cube(ringRoot,sin(theta)*9,cos(theta)*9,0,1.18,1.05,1.03,k%2?red:cream).rotation.z=-theta
  }
  let o=batch(ringRoot);yardRoot11.add(o);o.position.set(x,y,z);o.rotation.y=atan2(a[0]-b[0],a[2]-b[2]);o.visible=false;
  planeRings11.push({o,p:Y11(x,y,z),i:n++})
 }
 yTick11((dt,t)=>{
  for(let {o,p,i} of planeRings11){
    let bit=1<<i;
    o.visible=ride?.i===0&&!(stats.flyloop11&bit);
    if(o.visible&&player.distanceToSquared(p)<76){
      stats.flyloop11=(stats.flyloop11||0)|bit;o.visible=false;
      let count=bitCount(stats.flyloop11);setStat('skyloop11',count,true);sfx('star');spark(player,23,0xffda4c,7);
      toast('Cloud circuit',count+' / 8 hoops',3,1.35);point(210,false);save()
    }
  }
 });
 const lamp=group(g,-18,0,116);lamp.scale.setScalar(.55);
 cyl(lamp,0,1,0,5,2,navy,18);cyl(lamp,0,2.06,0,4.84,.45,honey,18);
 cyl(lamp,0,4.44,0,3.51,4.33,0x265079,18);
 cyl(lamp,0,6.74,0,4.21,.54,honey,18);
 cyl(lamp,0,7.61,0,2.15,1.37,red,18,4.22);
 ring(lamp,0,8.35,0,2.21,.254,honey);
 let bulbs=[];
 for(let j=0;j<3;j++){
  let glass=ball(yardRoot11,-18+(j-1)*1.2265,2.37,117.79-abs(j-1)*.44,.48,flat(0x7f97a2));bulbs.push(glass);
  ring(lamp,2.23*(j-1),4.31,3.49-abs(j-1)*.8,.95,.155,honey)
 }
 starStamp(lamp,0,7.1,4.1,1.38,0xffea77);
 yBox11(-18,2.06,116,4.4,4.12,4.4);yShade11(g,-18,0,116,10,9);
 let lanternButton=yAction11(-18,.9,121,'Read the postcard','fair11',5.32,()=>{
  if(!stats.postcard11||!lanternPieces11.every(k=>stats[k])){
   yWin11('postcard11');
   showStory8('Three little lights','June drew three things on the back of a postcard. A gold coin from her pirate ship, a blinking light in the treehouse, and a sunflower stretching up to the sun. “When you have them all, come back after supper.”',pageArt10(0));return
  }
  setHour46(21);fairStart11=time;yWin11('fair11',1800);sfx('win');yWarp11(0,.23,151,.064);pitch=.34;lookTime=5.3;bugGrace=6;toast('June’s lantern fair','Three lights • One summer night',6,2.66);save()
 });
 // Boot prints, a tip jar and a picnic blanket on the porch.
 for(let j=0;j<11;j++)for(let i=0;i<8;i++)cube(g,41+2.61*j,.285,132+2.61*i,2.606,.098,2.607,i%2?(j%2?cream:0xffb7ad):j%2?0xffb7ad:red);
 for(let j=0;j<2;j++){
   let p=group(g,47+14*j,.34,136+5*j);p.scale.setScalar(.225);
   cyl(p,4,6,4,4,11.97,j?0x44aaf1:0xffbe48,18,3.37);
   cyl(p,4,12,4,4.2,.65,cream,20);cyl(p,4,12.42,4,3,.18,j?0x4b65b4:0xf78540,20);
   starStamp(p,4,6,7.77,2.11,cream);cyl(p,4.3,15,4,.34,6,red,8).rotation.z=-.18;
   yBox11(47.9+14*j,1.72,136.9+5*j,1.52,2.76,1.52);yShade11(g,47.9+14*j,.327,136.9+5*j,3.75,3.8);
 }
 for(let [cx,cz] of [[53,147.4],[59,135.3]]){
  yShade11(g,cx,.326,cz,7.73,7.72);
  cyl(g,cx,.44,cz,2.23,.18,cream,24,1.84);
  cyl(g,cx,.545,cz,2.09,.074,0xff7651,24);
  cyl(g,cx,.61,cz,1.94,.08,cream,24);
  for(let k=0;k<4;k++){
  const x=cx+.85*sin(k*pi/2+.38),z=cz+.85*cos(k*pi/2+.38);
  cyl(g,x,.773,z,.68,.247,0xd98742,12,.71);cyl(g,x,.898,z,.61,.089,0xf7bd65,12,.682);
  for(let j=0;j<7;j++)cyl(g,x+sin(j*2.4)*(.39-j*.04),.942,z+cos(j*2.4)*(.39-j*.04),.086,.061,0x76412a,6);
  }
  yBox11(cx,.498,cz,3.16,.82,3.16)
 }
 yAction11(53,1,151,'Nibble a cookie','picnic11',4.83,()=>{yWin11('picnic11');hearts8=4;protect8=time+26;sfx('pop');toast('Cookie shield','Safe for 26 seconds',4,2)});
 // A hand-trimmed maze, with one winding path to every cell. The hedges
 // are passable from above, so the children can cheat with the airplane too.
 let open=new Set(),step=24,w=8,h=5;
 const pair=(a,b)=>min(a,b)*50+max(a,b),seen=new Set();
 function carve(a){
   seen.add(a);
   let col=a%w,row=a/w|0,neigh=[col?a-1:-1,col<w-1?a+1:-1,row?a-w:-1,row<h-1?a+w:-1];
   while(neigh.length){let k=neigh.splice((rng()*neigh.length)|0,1)[0];if(k!==-1&&!seen.has(k)){open.add(pair(a,k));carve(k)}}
 }
 carve(36);
 function hedge(x,z,a){
   let bush=group(g,x,0,z);bush.rotation.y=a;
   cube(bush,7.595,7.84,0,14.72,15.66,5.81,forest25.hedge());
   yBox11(x+7.595*cos(a),7.84,z-7.595*sin(a),a?5.81:14.72,15.66,a?14.72:5.81);
   forest25.add(3,'hedge',Y11(x+7.595*cos(a),12.35,z-7.595*sin(a)),9,5+rng(),3.8,false,a);
   rng();rng();rng();
 }
 for(let a=0;a<=w;a++)for(let b=0;b<=h;b++){
   let x=-254+a*step,z=-280+b*step,i=a+b*w;
   cube(g,x,7.88,z,9.54,15.76,9.54,forest25.hedge());yBox11(x,7.88,z,9.54,15.76,9.54);
   forest25.add(3,'hedge',Y11(x,11.78,z),6.1,7.2,6.1);
   if(a<w&&(b===0||b===h||!open.has(pair(i,i-w)))&&!(b===h&&a===4))hedge(x+4.4,z,0);
   if(b<h&&(a===0||a===w||!open.has(pair(i,i-1)))&&!(a===w&&b===1))hedge(x,z+4.4,-pi/2)
 }
 // A cast-off trophy serves as the night garden's firefly lighthouse.
 let beacon=group(g,-242,0,-268);
 cyl(beacon,1,1,0,4,2,navy,8);cyl(beacon,1,4,0,1.22,5,honey,10);
 cyl(beacon,1,8,0,4.36,5,honey,12,1.54);cyl(beacon,1,10.57,0,3.86,.34,0x9c622e,12);
 starStamp(beacon,1,13,0,3.12,0xff8034);starStamp(beacon,1,13,.65,2.6,gold);
 for(let s of [-1,1])ring(beacon,1+3.84*s,8.27,0,1.95,.32,honey);
 yBox11(-241,5,-268,5.4,10,5.4);
 yAction11(-241,1,-262,'Polish the trophy','maze11',5.28,()=>{
   yWin11('maze11',950);setHour46(night?8:21);toast('Firefly garden',night?'Night has fallen':'Good morning',5);
 });
 festival11();
 // Wind-tossed sparks are a single instanced draw at night.
 const flies=new T.InstancedMesh(new T.IcosahedronGeometry(.21,0),flat(0xffec76),146);
 flies.frustumCulled=false;yardRoot11.add(flies);
 const m=new T.Matrix4();
 yTick11((dt,t)=>{
   if(!stats.signalSprint12&&signalRun12.wire&&signalRun12.until>time&&player.distanceToSquared(lanternButton.p)<24){
    yWin11('signalSprint12',825);signalRun12.until=0;wave(player,0xffca30,6)
   }
   lanternButton.name=stats.postcard11&&lanternPieces11.every(k=>stats[k])?'Light the lantern':'Read the postcard';
   for(let j=0;j<3;j++)bulbs[j].material.color.setHex(stats[lanternPieces11[j]]?[0x77ecff,0xffe387,0xc5ff59][j]:0x627386);
   flies.visible=!!night;if(!night)return;
   const fair=t-fairStart11<21;
   for(let j=0;j<146;j++){
     let x=(j*163)%439-212,z=(j*117)%383-245,y=4+j%12;
     if(fair&&j<91){let a=j*2.4+t*.72;x=12+sin(a)*(.52*j+3);y=8+((j+t*7)%60);z=44+cos(a)*(.52*j+4)}
     let r=.54+.54*sin(j+t*2.4);
     flies.setMatrixAt(j,m.makeScale(r,r,r).setPosition(x+3*sin(t+j),y+2.5*cos(t*.83+j),z+5*sin(j+t*.48)))
   }
   flies.instanceMatrix.needsUpdate=true;
   if(fair&&t>launchZone11){launchZone11=t+.61;let p=Y11(10+random(-55,55),random(27,76),random(13,78));spark(p,81,choose(palette),22);spark(p,26,0xffefb1,10);sfx('pop')}
 })
}
// Additive pinlights share a texture and one draw. The same sprites make
// porch halos, distant stars and the three-color garden finale.
function festival11(){
 const glow=tex(64,64,c=>{
  let grad=c.createRadialGradient(32,32,0,32,32,32);
  for(let [r,col] of [[0,'#fffff8'],[.115,'#fffcdb'],[.22,'#ffeace9d'],[.43,'#fff4c744'],[1,'#fffde000']])grad.addColorStop(r,col);
  c.fillStyle=grad;c.fillRect(0,0,64,64)
 });
 const sh=new T.MeshBasicMaterial({map:glow,transparent:true,blending:T.AdditiveBlending,depthWrite:false,fog:false});
 const points=new T.InstancedMesh(flatGeo,sh,780),stamp=new T.Object3D(),color=new T.Color(),r=seed8(231);
 points.frustumCulled=false;points.renderOrder=4;points.visible=false;yardRoot11.add(points);
 let stars=[],fire=[],q=0;
 function halo(x,y,z,size,tint){
   stamp.position.set(x,y,z);stamp.scale.set(size,size,1);stamp.updateMatrix();
   points.setMatrixAt(q,stamp.matrix);points.setColorAt(q++,color.setHex(tint))
 }
 for(let j=0;j<175;j++){let a=r()*tau,b=r()*1.26+.21;stars.push([sin(a)*cos(b)*768,sin(b)*768,cos(a)*cos(b)*768,2+r()*4])}
 for(let j=0;j<27;j++){let c=[0xffab2a,0x46dfff,0xff568e,0xcd7aff,0x7dffac,0xffd261][j%6];
   fire.push([.69*j,(j%3-1)*43+7+14*r(),39+41*r(),29+27*r(),c,18+6*r()])
 }
 let next=0;
 yTick11((dt,t)=>{
  points.visible=night&&!submerged9;
  if(!points.visible||t<next)return;next=t+1/45;
  q=0;stamp.quaternion.copy(camera.quaternion);
  for(let i=0;i<stars.length;i++){
   const [x,y,z,s]=stars[i];halo(x+player.x-3000,y,z+player.z-3000,s+sin(t*2.1+i),0xfceaff)
  }
  for(let j=-8;j<=8;j+=2){let x=j*4.1;halo(x,34.14+.005*x*x,120,7.54,0xffbd48)}
  for(let i=0;i<3;i++)if(stats[lanternPieces11[i]])halo(-18+(i-1)*1.2265,2.37,118.27-abs(i-1)*.44,4.5,[0x6beaff,0xffb840,0xa2ff53][i]);
  let elapsed=t-fairStart11;
  if(elapsed<21)for(let [offset,x,y,z,c,rad] of fire){
   let a=(elapsed-offset)/1.92;if(a<0||a>=1)continue;
   let s=rad*(1-(1-a)**3),size=(1-a)*4.7;
   for(let j=0;j<38;j++){
    let u=j*2.4,v=j/19-1,d=sqrt(1-v*v);
    for(let k of [1,.91])halo(x+sin(u)*d*s*k,y+v*s*k-18*a*a,z+cos(u)*d*s*k,size*(k===1?1:.53),j%6?c:0xfff1c5)
   }
  }
  points.count=q;points.instanceMatrix.needsUpdate=points.instanceColor.needsUpdate=true
 })
}

// Physical side quests. A map pin is optional and never changes the rules.
// Bits remember individual rescues even if the game is closed mid-route.
const errands12={rooms:[],pets:[],bots:[],arches:[],pressure:['pump8','steam8','power8']};
function belowGoal12(k){
 const q=errands12;
 switch(k){
 case 'lantern12':return stats.fireflyJar12?{i:12,p:C8(12,0,.74,90)}:q.fire;
 case 'reel12':return stats.filmCan12?{i:17,p:C8(17,-20,.74,-18)}:q.reel;
 case 'pressure12':{let site=sites9[[6,1,12][stats.pressure12||0]];return site&&{i:0,p:C8(0,site[1],.74,site[2])}}
 case 'mendBots12':return q.bots.find(a=>!a.done());
 case 'dashRun12':return q.arches[stats.dashRun12||0];
 case 'ducklings12':{
   if(q.pets.some(a=>a.duck&&a.carried()))return {i:-1,p:mother12()};
   return q.pets.find(a=>a.duck&&!a.done())
 }
 case 'guppies12':return q.pets.find(a=>!a.duck&&!a.done()&&a.pool===swimming9)||q.pets.find(a=>!a.duck&&!a.done())
 }
}
function mother12(){
 const p=pools9[0],v=p.float.position;
 return V(p.x+v.x,p.y-1.26,p.z+v.z)
}
function belowEvent12(k,old,next){
 // A repeat press on an already-discovered machine is still a real action.
 if(k==='camp8'&&stats.fireflyJar12&&!stats.lantern12){
   setStat('lantern12',1,true);spark(C8(12,0,2,90),20,0xfde460,4)
 }else if(k==='movie8'&&stats.filmCan12&&!stats.reel12){
   setStat('reel12',1,true);spark(player,22,0xff9277,4)
 }else if(k===errands12.pressure[stats.pressure12||0]){
   setStat('pressure12',1);spark(player,14,0x72fddd,3)
 }
}
function setupBelow12(){
 const q=errands12,navy=0x1a3049,brass=0xf69836,teal=0x21b8b4;
 const lit=c=>flat(c),ell=(g,x,y,z,w,h,d,c)=>{
    let m=ball(g,x,y,z,1,c);m.scale.set(w,h,d);return m
 };
 function add(i,x,y,z,title,isDone,act,build){
   const p=C8(i,x,y,z),a={i,p,done:isDone,build};
   a.spot=spare8(p,title,()=>{
     if(a.done()||underMode!==1||player.distanceToSquared(p)>13.4)return;
     act();spark(p,15,0xffdb4d,3);sfx('star');save();a.spot.range=0
   },1,isDone()?0:3.6,'hushSide12');
   q.rooms.push(a);return a
 }
 q.fire=add(12,-7.5,1.45,29,'Catch firefly',()=>!!stats.fireflyJar12,()=>{
   stats.fireflyJar12=1;toast('A tiny spark','Light the camping lantern under the stairs',3,2.6)
 },g=>{
   cyl(g,0,.16,0,1.06,.32,teal,14);
   cyl(g,0,.36,0,.92,.14,brass,14);
   for(let s of [-1,1]){
     rod12(g,[.29*s,1.67,0],[.49*s,2.15,0],.052,navy);
     ball(g,.49*s,2.15,0,.12,lit(0xffcc51));
     ell(g,.79*s,1.5,0,.6,.27,.32,0xa8ecf0).rotation.z=.5*s
   }
   ell(g,0,1.08,0,.55,.67,.54,lit(0xffec64));ball(g,0,1.66,0,.46,navy);
   for(let s of [-1,1])ball(g,.18*s,1.7,.402,.09,lit(0xbafff7))
 });
 q.reel=add(24,-7,1,22,'Take film reel',()=>!!stats.filmCan12,()=>{
   stats.filmCan12=1;toast('June’s film','Play it in the cinema',3,2.7)
 },g=>{
   cyl(g,0,.24,0,1.54,.48,0xb14742,20);
   let spool=group(g,0,1.96,0);spool.rotation.x=pi/2;
   cyl(spool,0,0,0,1.25,.69,navy,20);
   for(let s of [-1,1]){
    cyl(spool,0,.4*s,0,1.5,.17,0xffcf6d,24);cyl(spool,0,.51*s,0,.25,.11,navy,10);
    for(let j=0;j<6;j++)cyl(spool,.89*cos(j*pi/3),.49*s,.89*sin(j*pi/3),.32,.04,0x934339,10)
   }
 });
 [[40,18],[-23,11],[25,-4],[18,19],[-6,-26]].forEach(([x,z],j)=>{
   const a=add(25+j,x,1,z,'Wind up robot',()=>!!(stats.botRepair12&1<<j),()=>{
    a.woke=time;stats.botRepair12=(stats.botRepair12||0)|1<<j;setStat('mendBots12',bitCount(stats.botRepair12),true)
   },g=>{
    let c=[teal,0xa679dd,0xec8b2f,0xe6566f,0x55bfea][j];
    for(let s of [-1,1]){
     roundBox(g,s*.38,.22,0,.61,.4,.87,navy);ball(g,s*.81,.99,0,.26,brass);
     ring(g,s*.19,2.78,0,.22,.071,brass)
    }
    roundBox(g,0,.84,0,1.27,1.09,1,c,.18);cyl(g,0,2.51,0,.07,.51,brass,8);
    roundBox(g,0,1.81,0,1.72,1.14,1.29,0xffdfa8,.21);
    roundBox(g,0,1.82,.63,1.46,.79,.22,navy,.12);
    for(let s of [-1,1])ell(g,s*.32,1.82,.76,.092,.19,.047,lit(0x86feff));
    ball(g,0,.85,.52,.18,lit(0xffe474))
   });q.bots.push(a)
 });
 for(let z of [18,-11,-40]){
   const j=q.arches.length;
   q.arches.push({i:12,p:C8(12,10,1,z),build(g){
    for(let s of [-1,1]){
      cyl(g,3.45*s,.14,0,.59,.26,navy,10);cyl(g,3.45*s,.33,0,.48,.16,brass,10);
      cyl(g,3.45*s,.73,0,.113,.84,lit(0x7af8ff),8)
    }
    mesh(g,new T.TorusGeometry(3.45,.125,6,32,pi),lit(0x7af8ff),0,1.1,0);
    cyl(g,0,4.59,0,.84,.28,navy,16).rotation.x=pi/2;
    const s=new T.Shape();s.moveTo(.3,.65);for(let [x,y] of [[-.47,-.07],[-.08,-.07],[-.24,-.69],[.49,.1],[.096,.1],[.3,.65]])s.lineTo(x,y);
    mesh(g,new T.ExtrudeGeometry(s,{depth:.41,bevelEnabled:false}),lit(0xffdc4c),0,4.6,-.205);
    for(let n=0;n<=j;n++)ball(g,(n-j/2)*.51,5.74,0,.16,lit(0xffeb9f))
   }})
 }
 // The original rubber duck floats freely on the surface. Her three small
 // copies can follow in a group, or be brought back one at a time.
 function animal(i,j,x,z,duck){
   let pool=pools9[i],p=V(pool.x+x,pool.bed+.9,pool.z+z),bit=1<<j;
   let a={i:-1,p,pool,j,x,z,duck,done:()=>!!(stats[duck?'rescued12':'fishBits12']&bit),carried:()=>!!(stats.followDuck12&bit)};
   a.spot=spare8(p,duck?'Wake duckling':'Catch toy fish',()=>{
    if(a.done()||swimming9!==pool||player.distanceToSquared(p)>5.29)return;
    if(duck){
      stats.followDuck12=(stats.followDuck12||0)|bit;
      if(!stats.duckHint12){stats.duckHint12=1;toast('It’s following you!','Swim up to the big duck',3,2.1)}
    }else{
      stats.fishBits12=(stats.fishBits12||0)|bit;
      setStat('guppies12',bitCount(stats.fishBits12),true)
    }
    a.spot.range=0;spark(p,9,0x78f7ff,2);sfx(duck?'quack':'star');save()
   },0,0,'hushPet12');
   a.build=g=>{
    if(duck){const d=pool.float.clone();d.position.set(0,0,0);d.scale.setScalar(.47);d.rotation.set(0,0,0);g.add(d);return}
    const c=[0xff732c,0x2dd1b6,0xf6659c][j];
    ell(g,0,0,0,.68,.42,.39,c);
    ell(g,-.08,.022,0,.12,.409,.397,0xfff1ae);
    ell(g,-.05,.41,0,.22,.19,.09,brass);
    for(let s of [-1,1]){
      ell(g,-.79,.16*s,0,.25,.18,.106,c).rotation.z=-.66*s;
      ball(g,.34,.08,.301*s,.122,0xfff6cd);
      ball(g,.368,.1,.398*s,.067,navy)
    }
   };q.pets.push(a)
 }
 [[2,-8],[5,-2],[-3,11]].forEach(([x,z],j)=>animal(0,j,x,z,true));
 for(let i=1;i<=3;i++)animal(i,i-1,i===1?-4.08:i===3?-2.14:2.14,0,false)
}
function rod12(g,a,b,r,c){
 const x=V(...a),y=V(...b),d=y.clone().sub(x),m=cyl(g,0,0,0,r,d.length(),c,7);
 m.position.copy(x.lerp(y,.5));m.quaternion.setFromUnitVectors(up,d.normalize())
}
function modelSide12(a,show){
 if(show&&!a.mesh){
   const g=new T.Group();a.build(g);a.mesh=batch(g);scene.add(a.mesh);a.mesh.position.copy(a.p)
 }
 if(a.mesh)a.mesh.visible=show;
 return show
}
function tickBelow12(dt){
 const q=errands12,c=underMode===1?cellarCell(player):-1;
 for(let a of q.rooms){
   if(!modelSide12(a,c===a.i&&(!a.done()||a.woke!=null&&time-a.woke<1.62)))continue;
   if(a.woke!=null){
     let t=(time-a.woke)/1.62;
     a.mesh.rotation.y+=dt*5.2;a.mesh.position.y=abs(sin(3*pi*t))*(1.75-t);
     a.mesh.scale.setScalar(min(1,(1-t)*4));continue
   }
   a.mesh.position.y=a===q.reel?0:.03+.092*(1+sin(time*2.6));
   a.mesh.rotation.y=a===q.reel?time*.66:atan2(player.x-a.p.x,player.z-a.p.z)
 }
 for(let j=0;j<q.arches.length;j++){
   const a=q.arches[j];
   if(!modelSide12(a,c===12&&j===(stats.dashRun12||0)))continue;
   a.mesh.position.y=0;
   if(!ride&&!railRide&&grounded&&sprint10>.61&&abs(vel.z)>8&&abs(player.x-a.p.x)<3.34&&abs(player.z-a.p.z)<1.31&&abs(player.y)<.4){
     a.mesh.visible=false;setStat('dashRun12',1);sfx('star');spark(player,15,0x59f8fa,4)
   }
 }
 // The whole brood may come home on the same stroke. Chime only once.
 const back=swimming9===pools9[0]&&stats.followDuck12&&stats.followDuck12!==stats.rescued12;
 if(back){
   const home=mother12();
   if(player.distanceToSquared(home)<10.8){
     stats.rescued12=stats.followDuck12;setStat('ducklings12',bitCount(stats.rescued12),true);
     sfx('quack');spark(home,8,0xffd153,2);save()
   }
 }
 for(const a of q.pets){
   const {j,duck,pool,p}=a;
   const here=!underMode&&player.y< -10&&abs(player.z-pool.z)<55&&abs(player.x-pool.x)<45;
   a.spot.range=here&&swimming9===pool&&!a.done()&&(!duck||!a.carried())?2.23:0;
   if(!modelSide12(a,here&&(!a.done()||duck)))continue;
   if(duck&&a.carried()){
     const home=mother12(),t=j*2.05+time*.38;
     let h=a.done()?home:player;
     p.set(clamp(h.x+2.42*cos(t),pool.x-7.3,pool.x+7.3),a.done()?pool.y:clamp(h.y+1,pool.bed+.45,pool.y),clamp(h.z+2.42*sin(t),pool.z-15,pool.z+15));
     a.mesh.position.lerp(p,1-Math.exp(-dt*5.5));a.mesh.rotation.y=atan2(p.z-h.z,h.x-p.x)
   }else{
     const t=time*1.18+j*2;
     p.y=pool.bed+(duck?.84:1.38)+.234*sin(t);
     if(!duck){
       const rx=pool.i===1?1.1:1.73;
       p.x=pool.x+a.x+rx*sin(t);p.z=pool.z+1.43*cos(t);
       a.mesh.rotation.y=atan2(1.43*sin(t),rx*cos(t))
     }else a.mesh.rotation.y=t*.32;
     a.mesh.position.copy(p)
   }
 }
}

// The Library books are part of the room mesh. Their covers are walkable
// before the house's surface index is built. Each letter stays legible at night.
const owlTiles12=[[50.5,26,'O','#b1384f'],[56,13,'W','#1659ac'],[51,-5,'L','#5a3297']];
const glowPath12=[4,11,2,8],wingRun12={stars:[],bits:0,running:false,lastBook:-1};
function makeOwlCovers12(g){
 for(let [x,z,letter,color] of owlTiles12){
  const book=group(g,x,0,z),binding=parseInt(color.slice(1),16);
  solid(x,.197,z,4.39,.394,5.45);
  cube(book,0,.226,0,4.23,.251,5.31,0xffe2ad);
  for(const y of [.069,.354])roundBox(book,0,y,0,4.39,.112,5.45,binding,.05);
  roundBox(book,-2.11,.212,0,.24,.392,5.41,binding,.104);
  cube(book,1.18,.233,3,.44,.062,1.12,0xff8a30);
  const ink=tex(192,240,c=>{
   c.fillStyle=color;c.fillRect(0,0,192,240);
   c.strokeStyle='#ffc861';c.lineWidth=4;c.strokeRect(7,7,178,226);
   for(let y of [27,212]){
    c.fillStyle='#ffd37f';c.fillRect(28,y-1.5,45,3);c.fillRect(119,y-1.5,45,3);
    starPath(c,96,y,11,'#ffd37f')
   }
   if(story13){paintCover14(c,letter);return}
   c.textAlign='center';c.font='bold 154px Georgia,serif';
   c.fillStyle='#421237';c.fillText(letter,96,175,150);
   c.fillStyle='#fff0b0';c.fillText(letter,96,170,150)
  });
  mesh(book,new T.PlaneGeometry(4.07,5.15),new T.MeshBasicMaterial({map:ink}),.079,.421,0).rotation.x=-pi/2
 }
}
function initWing12(){
 if(story13)initEcho14();
 const r=wingRun12;
 function ornament(i,draw){
  const p=new T.Group();draw(p);
  const o=batch(p);wingInfo[i].anim.add(o);o.visible=false;return o
 }
 const ice=flat(0x77ffff),white=flat(0xfffbe3),sun=flat(0xffc834);
 for(let j=0;j<3;j++){
   const m=ornament(0,p=>{
     starStamp(p,0,0,-.19,1.52,flat(0x0661ee));
     starStamp(p,0,0,.13,1.23,ice);
     starStamp(p,0,0,.38,.69,white);
     ring(p,0,0,.04,1.72,.078,ice);
     for(let i=0;i<5;i++)ball(p,-i*.24,2.11+i*.65,0,.23-i*.034,i%2?white:ice)
   });
   r.stars.push(m)
 }
 if(!story13){
 r.diamond=ornament(1,p=>{
   for(let s of [-1,1]){
     cube(p,s*1.02,.423,0,.145,.055,10.21,white);
     cube(p,0,.423,s*5.03,2.08,.055,.162,ice)
   }
 });
 r.gem=ornament(1,p=>{
   mesh(p,new T.OctahedronGeometry(.745),ice).scale.y=1.34;
   mesh(p,new T.OctahedronGeometry(.425),white,0,0,.49).scale.y=1.36;
   ring(p,0,0,0,1.11,.069,white)
 });
 r.seals=owlTiles12.map(([x,z])=>{
   let badge=ornament(2,p=>{
      cyl(p,0,0,0,.749,.102,0xe07937,12);cyl(p,0,.063,0,.621,.047,0x177b65,12);
      starStamp(p,0,.089,0,.48,sun,true)
   });
   badge.position.set(x+1.5,.46,z+2.1);return badge
 });
 // The carved owl pops out of the last book when its name is complete.
 r.owl=ornament(2,p=>{
  ball(p,0,0,0,.828,0x794436).scale.y=1.1;
  ball(p,0,-.09,.29,.667,0xf5c989);
  for(let s of [-1,1]){
   let ear=mesh(p,new T.ConeGeometry(.27,.69,5),0x72402b,.489*s,.72,0);ear.rotation.z=-s*.44;
   ball(p,.36*s,.236,.519,.399,0xffedab);
   ball(p,.352*s,.24,.819,.206,0x202844);
   ball(p,.34*s-.046,.318,.992,.062,white);
   ball(p,s*.73,-.13,0,.32,0xb16a36).scale.set(1,1.68,1);
   ball(p,s*.33,-.755,.281,.211,0xffbb31)
  }
  mesh(p,new T.ConeGeometry(.161,.332,5),0xff9d23,0,.008,1.012).rotation.x=pi*.67
 });
 }
 // Carry a tiny sleepy companion from the big rabbit to its moon lamp.
 r.sleepy=ornament(3,p=>{
  for(let s of [-1,1]){
    for(let i=0;i<2;i++){
     const ear=ball(p,.253*s,.499,.098*i,i?.092:.145,i?0xf28c93:0xfff4da);
     ear.scale.set(1,i?3.35:3,1);ear.rotation.z=-.25*s
    }
    ball(p,s*.177,.043,.439,.067,0x303250);
  }
  ball(p,0,0,0,.46,0xfff4da);
  ball(p,0,-.046,.464,.063,0xe47383);
  ball(p,0,-.392,0,.357,0x4dcbb7);
  starStamp(p,0,-.38,.29,.22,sun)
 })
}
function wingGoal12(key){
 if(story13&&key==='keyGlow12'&&(stats.keyGlow12||0)<4)return musicHint14().p;
 if(story13&&key==='owlBooks12'&&(stats.owlBooks12||0)<3)return libraryHint14().p;
 const r=wingRun12;
 if(key==='cometChase12'&&!stats.cometChase12){
  if(r.running&&time<arcStep)return r.stars.find((o,j)=>!(r.bits&1<<j))?.position;
  return V(-138,12,-11)
 }
 if(key==='keyGlow12'&&(stats.keyGlow12||0)<4){
  const k=makeLeftWing.keys;
  return V(k.x+(glowPath12[stats.keyGlow12||0]+.5)*k.w,.77,k.z+2.2)
 }
 if(key==='owlBooks12'&&(stats.owlBooks12||0)<3){
  const [x,z]=owlTiles12[stats.owlBooks12||0];return V(x,.56,z)
 }
 if(key==='bedtimeRun12'&&!stats.bedtimeRun12){
  return stats.bedStep12===2?V(135,9,-31):stats.bedStep12===1?V(132,4,-12):V(129,0,22)
 }
}
function wingStarsFall12(){
 const r=wingRun12,u=clamp(time-arcStep+22,0,22);
 for(let i=0;i<3;i++){
  const o=r.stars[i],a=.67*u+i*2;
  o.visible=r.running&&!(r.bits&1<<i);if(!o.visible)continue;
  const fall=max(0,1-u/(12+2.6*i));
  o.position.set([-126,-114,-129][i]+2.22*sin(a),1.69+[18,23,19][i]*fall+.41*sin(2*a),[.7,15,26][i]+1.92*cos(a));
  o.quaternion.copy(camera.quaternion);o.rotation.z+=.13*sin(a)
 }
}
function wingEvent12(k){
 const r=wingRun12;
 if(k==='telescope'&&!stats.cometChase12){
   r.running=true;r.bits=0;r.hurry=false;wingStarsFall12();
   const a=r.stars[0].position;
   yaw=atan2(a.x-player.x,player.z-a.z);pitch=.186;lookTime=2.4;
   toast('Catch 3 blue stars!',touch?'Hold ↑ to fly • 22 seconds':'Hold Space to fly • 22 seconds',4,3.17)
 }
 if(stats.bedtimeRun12)return;
 if(k==='bunnyHug'&&!stats.bedStep12){
   setStat('bedStep12',1,true);toast('A little bunny joined you!',story13?'“One jump in the sea of colors?”':'Bounce in the ball pit together',4,2.62);save()
 }else if(k==='pit'&&stats.bedStep12===1){
   setStat('bedStep12',2,true);toast('One last hop',story13?'“Please turn on the moon.”':'Switch on the moon lamp',4,2.28);save()
 }else if(k==='moonLamp'&&stats.bedStep12===2){
   setStat('bedtimeRun12',1,true);spark(player,21,0xffd24f,6);point(350,false);
   toast('Goodnight, little bunny','Fast asleep by the lamp',5,2.6);save()
 }
}
function tickWing12(dt){
 const r=wingRun12,idx=wingAt(player),onFoot=!ride&&!railRide;
 if(r.running){
   if(time>=arcStep){
    r.running=false;
    if(idx===0)toast('The stars drifted away','Call another comet to try again',3,2.3)
   }else if(!r.hurry&&time>arcStep-6&&idx===0){
    r.hurry=true;toast('Comet chase','6 seconds left!',3,1.4)
   }
   wingStarsFall12();
   if(idx===0&&onFoot)for(let [i,o] of r.stars.entries()){
    const p=o.position;
    if(!o.visible||hypot(player.x-p.x,player.y+.89-p.y,player.z-p.z)>3.16)continue;
    r.bits|=1<<i;o.visible=false;point(120,false);spark(p,22,0x58ffff,7);sfx('star');
    if(r.bits===7){r.running=false;setStat('cometChase12',1,true);save()}
    else toast('Comet chase',bitCount(r.bits)+' / 3 stars • '+Math.ceil(arcStep-time)+'s',3,1.24)
   }
 }
 if(story13)tickEcho14(idx,onFoot);
 else if(wingInfo[1].shown||idx===1){
   let n=stats.keyGlow12||0;
   if(idx===1&&onFoot&&grounded&&lastKey===glowPath12[n]&&n<4){
     setStat('keyGlow12',++n,true);point(75,false);save();
     if(n<4)toast('Follow the diamond',n+' / 4 lights',2,1.39)
   }
   r.gem.visible=r.diamond.visible=n<4;
   if(n<4){
     const k=makeLeftWing.keys;
     r.diamond.position.set(k.x+(glowPath12[n]+.5)*k.w,0,k.z);
     r.gem.position.set(r.diamond.position.x,2.34+.255*sin(time*3.9),k.z+1.62);
     r.gem.quaternion.copy(camera.quaternion);r.gem.scale.setScalar(.97+.105*cos(time*5));
     r.diamond.children[0].material.color.setRGB(.78+.2*cos(time*5),1,1)
   }
 }
 if(!story13&&(wingInfo[2].shown||idx===2)){
   let n=stats.owlBooks12||0,hit=-1;
   if(idx===2&&grounded&&onFoot&&abs(player.y-.394)<.09)hit=owlTiles12.findIndex(([x,z])=>abs(player.x-x)<2.21&&abs(player.z-z)<2.72);
   if(hit>=0&&hit!==r.lastBook&&n<3){
     if(hit===n){
       setStat('owlBooks12',++n,true);point(120,false);spark(player,12,0xffcd44,4);sfx('star');save();
       if(n<3)toast('The missing word','OWL'.slice(0,n)+'_'.repeat(3-n)+' • Find '+('OWL'[n]),3,1.87)
     }else if(hit>n)toast('Spell OWL','Step on '+('OWL'[n])+' next',2,1.87)
   }
   r.lastBook=hit;r.seals.forEach((o,i)=>o.visible=i<n);
   r.owl.visible=n===3;
   if(n===3){
     r.owl.position.set(51,1.39+.045*sin(time*2.5),-6.92);
     r.owl.rotation.y=atan2(player.x-51,player.z+6.92)
   }
 }
 if(wingInfo[3].shown||idx===3){
   r.sleepy.visible=!!stats.bedStep12;
   if(stats.bedtimeRun12){
     r.sleepy.position.set(140,9.76+.049*cos(time*2),-31.14);r.sleepy.rotation.set(-.08,0,-.826)
   }else if(r.sleepy.visible){
     r.sleepy.visible=idx===3;
     r.sleepy.position.set(player.x-1.28*cos(yaw),player.y+1.92+.129*sin(time*3.77),player.z-1.28*sin(yaw));
     r.sleepy.rotation.y=-yaw
   }
 }
}

// Actual play objectives. The exploration flags are still available to the
// map and world logic. A flag for a room or a shelf never pays out a mission.
const activity12={
 packages:[],loose:[],album:[],airUntil:0,couchUntil:0,railUntil:0,feederUntil:0,
 truck:0,flight:new Set(),pit:0,held:null,wing:['telescope','partyBox','read','moonLamp'],
 rounds:{tvDash12:{n:3,secs:45},presentRush12:{n:3,secs:20},dual12:{n:2,secs:30}}
};
function badgeBit12(key,i){
 if(i<0||i>30)return;
 const slot=key+'Bits',old=stats[slot]|0,mask=old|1<<i;
 if(old===mask)return;
 stats[slot]=mask;setStat(key,bitCount(mask),true)
}
function pressPad12(pad){
 if(underMode){
  if(underMode===5&&pad.towerIndex!=null&&pad.towerIndex===(stats.towers12||0)){
   setStat('towers12',pad.towerIndex+1,true);spark(pad.p,15,0xffcd3c,5)
  }
  return
 }
 if(pad.type==='jump'){
   const i=pads.indexOf(pad);
   for(let key of ride?.i===2?['springs12','skate12']:['springs12']){
    let padIds=stats[key+'Pads']??=[];
    if(!padIds.includes(i)){padIds.push(i);setStat(key,padIds.length,true)}
   }
   activity12.airUntil=time+4.2
 }else if(activity12.railUntil>time&&abs(pad.p.x)<44&&pad.p.z>120&&pad.p.y< -45)setStat('railRush12',1,true)
}
function pitBounce12(){setStat('pitStreak12',++activity12.pit,true)}
function statEvent12(k,old,next){
 if(story13&&!old&&["tape10","seam10","free10","postcard11","poolGold11","petal11","morse11","fair11"].includes(k))laterPockets16(k);
 if(story13&&k==="bedtimeRun12"&&!old)moonCell16(true);
 if(k==='grind')activity12.railUntil=time+20;
 if(k==='stars'&&magnetTime>0)setStat('magnetic12',next-old);
 if(k==='stars'&&night&&!underMode&&player.y>5)setStat('afterDark12',next-old)
}
function trialWindow12(key){
 const w=activity12.rounds[key];if(stats[key])return;
 w.end=time+w.secs;w.seen=new Set()
}
function action12(k){
 const q=activity12;
 if(q.wing.includes(k))badgeBit12('wingStars12',q.wing.indexOf(k));
 if(k==='tv')trialWindow12('tvDash12');
 if(k==='wish')trialWindow12('presentRush12');
 if(k==='flock')q.feederUntil=time+55
}
function ringPass12(i){activity12.flight.add(i);setStat('flyRun12',activity12.flight.size,true)}
function taskHit12(o,g){
 const {x,y,z}=o.source,t=o.type,q=activity12;
 if(g===-1&&ride?.i===1)setStat('bumper12',++q.truck,true);
 if(g<0)return;
 if(t==='balloon'&&time<q.popUntil)setStat('burstParty12',1);
 if(t==='pin'&&time<q.pinUntil)setStat('reStrike12',1);
 if(g===3&&party>0)setStat('dancePaint12',1);
 if(fireworks>0&&t==='target')setStat('fireAim12',1);
 if(t==='balloon'&&!grounded&&!ride&&time<q.airUntil)setStat('popFly12',1);
 if(!grounded&&!ride&&time<q.couchUntil)setStat('surfHit12',1,true);
 if(t==='can'&&y>=13&&x>23&&z<0&&g===1)setStat('deskBeam12',1);
 if(t==='target'){
  badgeBit12('troupe12',crewIndex);
  if(y===10||y===13||y===17)badgeBit12('guard12',[10,13,17].indexOf(y))
 }
 if(t==='gift'&&x>10&&z===-42)badgeBit12('stories12',[6,18,24].indexOf(y));
 if(t==='balloon'&&y<0&&x>70&&z>175)badgeBit12('partyCrew12',q.birthday.indexOf(o));
 if(t==='duck'&&g===2&&time<q.feederUntil)badgeBit12('duckBowl12',quackers.indexOf(o));
 let k=t==='balloon'&&x< -53&&z>115?'tvDash12':
       t==='gift'&&x>80&&y===-35?'presentRush12':
       t==='rocket'&&y>=0&&abs(x)<40&&z<46?'dual12':null;
 if(!k||stats[k])return;
 let w=q.rounds[k];
 if(k==='dual12'&&!(w.end>time))trialWindow12(k);
 if(w.end>time){
  w.seen.add(o);
  if(w.seen.size>=w.n){w.end=0;setStat(k,1,true)}
 }
}
function resetRuns12(){
 const q=activity12;
 q.airUntil=q.couchUntil=q.railUntil=q.pit=q.feederUntil=q.popUntil=q.pinUntil=0;
 for(let w of Object.values(q.rounds))w.end=0;
 q.truck=0;q.flight.clear();
 if(q.held){q.held.spot.p.copy(q.held.start);q.held.spot.name=q.held.take;q.held=null}
}
function initTasks12(){
 const q=activity12,red=0xff465b,blue=0x09acd4,navy=0x1c345a,yellow=0xffbb1e,pink=0xf287ac,pearl=0xfff4cf;
 q.birthday=toys.filter(o=>o.type==='balloon'&&o.source.x>70&&o.source.z>175&&o.source.y<0);
 // A physical prop rides over the player's shoulder until handed in.
 // Fast travel returns it to its starting point. Re-using a terminal always works.
 function delivery(key,start,end,take,give,hint,build,seconds=0){
   let g=new T.Group();build(g);let obj=batch(g);scene.add(obj);obj.visible=false;
   let a={key,start:V(...start),end:V(...end),obj,take,give,hint,seconds};
   const spot=a.spot=spare8(a.start.clone(),take,()=>{
    if(stats[key]||time<a.cool||q.held&&q.held!==a)return;
    a.cool=time+.52;
    if(!q.held){
      q.held=a;spot.p.copy(a.end);spot.name=give;a.until=seconds?time+seconds:Infinity;
      focusTask=missions.findIndex(m=>m[2]===key);tracking=true;dirty=true;
      spark(player,13,yellow,4);toast(take,hint,3,2.6)
    }else if(q.held===a&&time<a.until){
      q.held=null;obj.visible=false;spot.range=0;spot.m=-1;spot.sign.visible=false;
      setStat(key,1,true);point(325,false);wave(player,yellow,5);save()
    }
   },0,2.86,key);
   q.packages.push(a)
 }
 delivery('mouseRescue12',[-28,.8,-9],[-20,7.94,41],'Rescue Pipkin','Tuck Pipkin in','Back to the bedroom toy chest',g=>{
   ball(g,0,0,0,.48,0x796692).scale.z=1.17;
   for(let s of [-1,1]){
    ball(g,.34*s,.35,.18,.258,0xa6819d);ball(g,.34*s,.37,.26,.21,pink);
    ball(g,.196*s,.095,.448,.079,navy)
   }
   ball(g,0,-.02,.551,.086,pink);cyl(g,0,.52,-.3,.052,.36,yellow);ring(g,0,.83,-.3,.136,.05,yellow)
 });
 delivery('airMail12',[5,9.24,-43.62],[33,13.9,-8],'Take paper plane','Post the letter','Deliver to the computer desk',g=>{
   for(let s of [-1,1]){
    let o=cyl(g,s*.313,0,0,.027,1.75,pearl,3,.56);o.scale.z=.16;o.rotation.order='YXZ';o.rotation.y=-s*.315;o.rotation.x=pi/2;
    cube(g,s*.128,-.09,0,.078,.196,1.57,blue).rotation.y=-s*.125
   }
   starStamp(g,0,.07,.19,.234,red).rotation.x=-pi/2
 });
 if(!story13)delivery('keyDelivery12',[21,-47.06,213],[16.6,-47.1,approvedLayout32?75.75:94],'Take spare key','Hang up key','On the hook by the basement door',g=>{
   ring(g,0,.38,0,.346,.105,yellow);cube(g,0,-.232,0,.137,.875,.155,yellow);
   for(let y of [-.61,-.39])cube(g,.14,y,0,.28,.12,.157,yellow);
   cube(g,0,.02,0,.46,.19,.21,red)
 });
 delivery('bottle12',[123,-31.12,57],[-122,-47.1,77],'Pick up bottle','Launch the bottle','Take the message to the bath',g=>{
   cyl(g,0,-.13,0,.38,.98,0x2ecdc0,10);cyl(g,0,.39,0,.166,.21,blue,10,.38);cyl(g,0,.54,0,.174,.22,0x22cce0);cyl(g,0,.724,0,.142,.177,0xb46331);
   cyl(g,0,-.17,0,.391,.42,pearl,10);starStamp(g,0,-.165,.406,.185,red)
 });
 delivery('iceRun12',[142,-16.08,135],[103,-34.15,194],'Grab ice pop','Serve ice pop','Get to the birthday table in 60s',g=>{
   cube(g,0,-.51,0,.172,.64,.16,0xd28d43);
   for(let j=0;j<3;j++)cube(g,0,-.173+j*.298,0,.742,.302,.46,[blue,pearl,red][j]);
   ball(g,0,.556,0,.373,red).scale.set(1,.62,.61)
 },60);
 function token(key,i,x,y,z,col){
   let p=V(x,y,z),g=new T.Group();
   if(key==='socks12'){
    for(let j=0;j<4;j++)cube(g,0,j*.253-.29,0,.6,.257,.32,j%2?col:pearl);
    cube(g,.174,-.418,0,.966,.351,.365,col);ball(g,.62,-.417,0,.181,pearl)
   }else if(key==='bubbleRise12'){
    ball(g,0,0,0,.48,col);ball(g,-.178,.188,.35,.142,pearl);ring(g,0,0,0,.58,.047,0x84edff)
   }else{
    cube(g,0,0,0,1.17,.98,.24,col);ball(g,.546,0,0,.258,col).scale.z=.49;ball(g,0,.47,0,.235,col).scale.z=.49;
    starStamp(g,0,0,.146,.324,pearl);
    // Three panels of a little racing car connect on top of the toy chest.
    let tile=new T.Group();cube(tile,0,0,0,1.5,1.85,.26,col);
    cube(tile,0,-.038,.19,1.504,.582,.15,red);
    if(i===1){cube(tile,0,.358,.176,1.44,.57,.185,red);cube(tile,0,.376,.277,1.14,.362,.075,navy)}
    else{ball(tile,0,-.366,.26,.353,navy).scale.z=.35;ball(tile,0,-.366,.34,.18,pearl).scale.z=.33}
    let o=batch(tile);scene.add(o);o.position.set(-30.72+(i-1)*1.501,7.93,39.04);o.rotation.y=pi;q.album.push(o)
   }
   let obj=batch(g);scene.add(obj);obj.visible=false;q.loose.push({key,i,p,obj,col})
 }
 for(let i=0;i<3;i++){
   token('socks12',i,-71+[0,-3.84,3.74][i],-42+i*7.38,68+[.6,1,-.35][i],[red,blue,yellow][i]);
   token('bubbleRise12',i,-123+[0,-.37,1][i],-43+i*5.88,71+[.32,3.52,-3.58][i],[0x238cda,0x23addd,0x246fd9][i]);
   token('puzzle12',i,...[[-4,1,15],[-32,11,0],[33,33,31]][i],[yellow,blue,0x6bd59e][i])
 }
}
function tickTasks12(dt){
 const q=activity12;
 if(grounded){q.couchUntil=q.airUntil=0;q.pit=0}
 if(q.held&&time>=q.held.until){
   const a=q.held;a.spot.p.copy(a.start);a.spot.name=a.take;q.held=null;
   toast('It melted!','Get a fresh ice pop on the fridge.',3)
 }
 for(const a of q.packages){
  const held=q.held===a,near=!underMode&&!stats[a.key]&&(!q.held||held)&&!active;
  a.spot.m=near?0:-1;
  const o=a.obj;o.visible=!!near&&(held||player.distanceToSquared(a.start)<4100);
  if(o.visible){
   if(held)o.position.set(player.x+.79*cos(yaw),player.y+1.75+.073*sin(time*5),player.z+.79*sin(yaw));
   else{o.position.copy(a.start);o.position.y+=sin(time*2.64)*.161}
   o.rotation.y=held?-yaw:time*1.47;o.scale.setScalar(held?.65:1.12)
  }
 }
 for(let i=0;i<3;i++)q.album[i].visible=!underMode&&!!(stats.puzzle12Bits&1<<i)&&player.distanceToSquared(q.album[i].position)<6000;
 for(const a of q.loose){
  const {p,obj,key,i}=a;
  obj.visible=!underMode&&!(stats[key+'Bits']&1<<i)&&player.distanceToSquared(p)<4600&&
    (key==='puzzle12'||(key==='socks12'?spinLeft:bathTime)>0);
  if(!obj.visible)continue;
  obj.position.copy(p);obj.position.y+=.22*cos(time*3+i);obj.rotation.y=time*2.78;obj.rotation.z=.315*sin(time*4+i);
  const dx=player.x-p.x,dz=player.z-p.z,dy=player.y+1.22-p.y;
  if(!ride&&dx*dx+dz*dz+dy*dy<(key==='puzzle12'?3.86:5.69)){
   spark(p,14,a.col,4);sfx('star');badgeBit12(key,i);obj.visible=false
  }
 }
}
// Re-evaluate only the pinned card. Each pin advances with the objective
// and can point to a moving toy, active launch pad or the next puzzle piece.
function taskTarget12(key){
 if(story13&&key==='keyDelivery12'&&!stats.keyDelivery12)return !stats.wish?houseGoal('wish'):signalHint16().p;
 const q=activity12,pack=q.packages.find(a=>a.key===key);
 if(pack)return q.held===pack?pack.end:pack.start;
 let w=q.rounds[key],live=w?.end>time;
 const toy=f=>closest(toys.filter(o=>!o.state&&f(o,o.source)))?.center;
 const point=k=>callouts.find(o=>o.key===k)?.p;
 const pad=f=>closest(pads.filter((p,i)=>p.p.x<500&&f(p,i)))?.p;
 const need=i=>i>=0&&!(stats[key+'Bits']&1<<i);
 switch(key){
 case 'burstParty12':return q.popUntil>time?nearestToy('balloon'):switches.find(s=>s.what==='pop')?.p;
 case 'reStrike12':return q.pinUntil>time?nearestToy('pin'):switches.find(s=>s.what==='pins')?.p;
 case 'dancePaint12':return party>0?toy(o=>o.h<6):closest(switches.filter(s=>s.what==='party'))?.p;
 case 'fireAim12':return fireworks>0?nearestToy('target'):closest(switches.filter(s=>s.what==='fireworks'))?.p;
 case 'afterDark12':return night?nearestStar(true):closest(switches.filter(s=>s.what==='night'))?.p;
 case 'magnetic12':return magnetTime>0?nearestStar(false):closest(switches.filter(s=>s.what==='magnet'))?.p;
 case 'stories12':return toy((o,p)=>o.type==='gift'&&p.z===-42&&p.x>10&&need([6,18,24].indexOf(p.y)));
 case 'troupe12':return need(crewIndex)?nearestToy('target'):point('studio');
 case 'guard12':return toy((o,p)=>o.type==='target'&&need([10,13,17].indexOf(p.y)));
 case 'deskBeam12':return toy((o,p)=>o.type==='can'&&p.y>=13&&p.x>23&&p.z<0)||V(29,14,-5);
 case 'partyCrew12':return toy(o=>need(q.birthday.indexOf(o)))||V(99,-27,185);
 case 'puzzle12':case 'socks12':case 'bubbleRise12':
  if(key==='socks12'&&spinLeft<=0)return point('spin');
  if(key==='bubbleRise12'&&bathTime<=0)return point('bubbles');
  return closest(q.loose.filter(a=>a.key===key&&need(a.i)))?.p;
 case 'railRush12':return q.railUntil>time?pad(p=>p.type==='speed'&&abs(p.p.x)<44&&p.p.z>120&&p.p.y< -45):houseGoal('grind');
 case 'routes12':return mailRun?.p||point('bell');
 case 'duckBowl12':return q.feederUntil>time?toy(o=>need(quackers.indexOf(o)))||point('flock'):point('flock');
 case 'wingStars12':return point(q.wing.find((k,i)=>need(i)));
 case 'dual12':return toy((o,p)=>o.type==='rocket'&&p.y>=0&&abs(p.x)<40&&p.z<46&&!(live&&w.seen.has(o)));
 case 'tvDash12':return live?toy((o,p)=>o.type==='balloon'&&p.x< -53&&p.z>115&&!w.seen.has(o)):point('tv');
 case 'presentRush12':return live?toy((o,p)=>o.type==='gift'&&p.x>80&&p.y===-35&&!w.seen.has(o)):point('wish');
 case 'skate12':case 'springs12':
   if(key==='skate12'&&ride?.i!==2)return rides[2].obj.position;
   return pad((p,i)=>p.type==='jump'&&!stats[key+'Pads']?.includes(i));
 case 'flyRun12':return ride?.i===0?closest(aero.filter(o=>!q.flight.has(o.i)))?.p:rides[0].obj.position;
 case 'bumper12':return ride?.i===1?toy(o=>o.h<5):rides[1].obj.position;
 case 'pitStreak12':return V(132,4,-12);
 case 'surfHit12':return q.couchUntil>time?toy((o,p)=>p.x< -55&&p.z>151):houseGoal('sofa');
 case 'popFly12':return q.airUntil>time?nearestToy('balloon'):pad(p=>p.type==='jump');
 }
}
function taskClock12(k){
 const q=activity12;
 if(underMode===5)return k==='pinkDash12'&&dash12.visit===enterAt8?dash12.until:k==='tug12'?rootEnd12:k==='signalSprint12'?signalRun12.until:0;
 if(underMode)return 0;
 return q.rounds[k]?.end||({iceRun12:q.held?.key===k?q.held.until:0,duckBowl12:q.feederUntil,
  railRush12:q.railUntil,reStrike12:q.pinUntil,burstParty12:q.popUntil,magnetic12:time+magnetTime,fireAim12:time+max(0,fireworks)*.52,dancePaint12:time+party,cometChase12:wingRun12.running?arcStep:0,socks12:time+spinLeft,bubbleRise12:time+bathTime})[k]||0
}

// A fresh game instance is created for each mode. Only the parent launcher
// keeps durable records.
