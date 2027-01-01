'use strict';
const T=THREE,$=s=>document.getElementById(s), V=(...v)=>new T.Vector3(...v), pi=Math.PI,tau=pi*2,{sin,cos,abs,min,max,hypot,atan2,sqrt}=Math,clamp=(v,l,h)=>min(h,max(v,l)),choose=a=>a[Math.random()*a.length|0],mix=(a,b,f)=>a+(b-a)*f,delta=a=>atan2(sin(a),cos(a)),random=(a,b)=>mix(a,b,Math.random());
// Tiny Mayhem • Shared scale. See Tiny-Mayhem-Guardrails.md.
// The original house fixes the ruler. Never rescale physics, Astro or a
// neighbourhood to tune a single prop. Crown excludes hat and antenna.
const scale30=Object.freeze({
 metre:17.25, adult:162, child:130, astro:1.76,
 cm(v){return this.metre*v/100}, mm(v){return this.metre*v/1000},
 opening:200, gallery:124, rail:100, stairs:17, chair:45, worktop:75,
 machine:Object.freeze([39.6,31.5,16]),spool:Object.freeze([3,5]),buttonMM:15,
 // Sole-to-crown in unscaled rig space, at neutral pose. Measure when re-sculpting.
 crown:Object.freeze([24.256889585,24.198914653,24.511124433]),
 get adultRig(){return this.crown[0]},
 rig(kid,post){return this.cm(kid?this.child:this.adult)/this.crown[kid?2:post?1:0]}
});
const scene=new T.Scene(),camera=new T.PerspectiveCamera(64,1,.225,675), canvas=$('view'),touch=matchMedia('(pointer:coarse)').matches||navigator.maxTouchPoints>0;
document.body.classList.toggle('touch',touch);
const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'});
renderer.setClearColor(0x82c9fe);
const shadows=renderer.shadowMap;
shadows.enabled=true;shadows.type=T.PCFSoftShadowMap;shadows.autoUpdate=false;shadows.needsUpdate=true;
const sky=new T.HemisphereLight(0xfffaff,0xffd0c3,1.79),sun=new T.DirectionalLight(0xffefcb,2.05),fill=new T.DirectionalLight(0x9ddcff,.54);
sun.position.set(30,68,-47);fill.position.set(-30,23,45);sun.castShadow=true;
Object.assign(sun.shadow.camera,{left:-61,right:61,top:62,bottom:-62,near:1,far:175});
sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.00027;sun.shadow.normalBias=.041;
scene.add(sky,sun,fill);scene.fog=new T.FogExp2(0xffebcf,.0044);
// Living World • per-device rendering controls. This is independent of save slots.
let preset25=touch?1:2;
try{let v=localStorage.getItem('tm.worldDetail');if(/^[0-3]$/.test(v))preset25=+v}catch{}
const levels25=['Performance','Balanced','High','Ultra'],tips25=['Shorter grass range, simple water and lighter effects.','Soft light and nearby detail. A good fit for phones.','Longer views and more ground detail.','Full detail at a distance. Best on faster devices.'];
const pace25={cost:.024,bad:0,good:0,wait:60,down:0};
function detail25(){return max(0,preset25-pace25.down)}
function option25(){
 return '<section class="quality25"><div class="qtitle22"><b>Graphics</b><div role="group" aria-label="Graphics quality">'+levels25.map((name,i)=>'<button data-act="courtRender'+i+'" aria-pressed="'+(i===preset25)+'">'+name+'</button>').join('')+'</div></div><p aria-live="polite">'+tips25[preset25]+'</p></section>'
}
function setLook25(i){
 if(!levels25[i])return;
 preset25=i;quality=1;Object.assign(pace25,{cost:.024,bad:0,good:0,wait:72,down:0});
 try{localStorage.setItem('tm.worldDetail',''+i)}catch{}
 for(let el of document.querySelectorAll('.quality25 button'))el.setAttribute('aria-pressed',el.dataset.act==='courtRender'+i);
 const tip=document.querySelector('.quality25 p');if(tip)tip.textContent=tips25[i];resize();sfx('button')
}
function autoSize25(el){
 if(paused||waiting18||document.hidden||el>.21||el<.003)return;
 const p=pace25;
 p.cost+=.063*(min(el,.1)-p.cost);
 if(p.wait>0){p.wait--;return}
 p.bad=p.cost>.035?p.bad+el:max(0,p.bad-el*.9);
 p.good=p.cost<.023?p.good+el:max(0,p.good-el*2);
 if(p.bad>1.35&&(quality>.68||p.down<preset25)){
  if(quality<=.81&&p.down<preset25)p.down++;
  if(quality>.68){quality=max(.68,quality*.86);resize()}
 }else if(p.good>7.5&&(quality<1||p.down)){
  if(p.down)p.down--;else{quality=min(1,+((quality+.08).toFixed(3)));resize()}
 }else return;
 p.wait=74;p.bad=p.good=0
}

let quality=1;
function resize(){
 const w=innerWidth,h=innerHeight;
 camera.aspect=w/h;camera.fov=camera.aspect<.92?76:camera.aspect>2?61:64;camera.updateProjectionMatrix();
 renderer.setPixelRatio(min(devicePixelRatio,[1.25,1.6,1.85,2.25][preset25],sqrt((touch?[885000,1440000,1850000,2460000]:[1320000,1920000,2700000,4150000])[preset25]/(w*h)))*quality); renderer.setSize(w,h,false)
}
resize();addEventListener('resize',resize);
const timeUniform={value:0},v1=V(),v2=V(),v3=V(), up=V(0,1,0),forward=V(0,0,-1),white=0xfff6dc,ink=0x1c3152,yellow=0xffc41b,hot=0xf84258,aqua=0x13c9cd,blue=0x2676e5,purple=0x983bea,lime=0x9fe539;
const palette=[yellow,hot,blue,aqua,purple,0xff7c30,0xec457d,lime], staticGroup=new T.Group(),statics=[],toys=[],pads=[],pickups=[],rides=[],switches=[],aero=[],gates=[],paint=[],effects=[],shots=[],supports=[],zoneFlags=[];
let time=0,dt=0,paused=false,night=false,party=0,chaos=0,combo=0,comboTime=0,fireWait=0,flash=0,toastTime=0,toastLevel=0,hitTime=0,nearby=null,ride=null,weapon=0,yaw=0,pitch=-.16,lookTime=0,camLen=5.5,shake=0,jet=false,jetDelay=0,fuel=1,active=null,tracking=false,focusTask=90,walk=0,playerAngle=0,jumpQueue=0,jumpTime=0,coyote=0,comboBest=0,gamepadTimer=0;
const player=V(0,.02,29),vel=V(),ray=new T.Ray(),box3=new T.Box3();
let hero=buildHero(),grounded=true;
scene.add(hero);
const keys={},pointer={x:0,y:0,fire:false,jump:false,down:false},tweaks={moon:false,boost:false,magnet:false};
const group=(p,x=0,y=0,z=0)=>{let o=new T.Group();p.add(o);o.position.set(x,y,z);return o};
const lam=c=>new T.MeshLambertMaterial({color:c}),flat=c=>new T.MeshBasicMaterial({color:c});
function mesh(p,geo,c,x=0,y=0,z=0){let o=new T.Mesh(geo,c.isMaterial?c:lam(c));p.add(o);o.position.set(x,y,z);return o}
// Reuse source shapes during a single street bake. Rendered batches are
// separate buffers, so the scratch cache can disappear at hand-off.
let factory18=null;
function raw18(id,build){
 const a=factory18.shapes;
 let o=a.get(id);if(!o){o=build();if(a.size<2300)a.set(id,o)}return o
}
function cube(p,x,y,z,w,h,d,c){
 if(!factory18)return mesh(p,new T.BoxGeometry(w,h,d),c,x,y,z);
 const o=mesh(p,raw18('box',()=>new T.BoxGeometry(1,1,1)),c,x,y,z);
 o.scale.set(w,h,d);return o
}
function cyl(p,x,y,z,r,h,c,n=24,r2=r){
 const seg=max(r,r2)<.43?min(n,12):n;
 if(!factory18||r!==r2)return mesh(p,new T.CylinderGeometry(r,r2,h,seg),c,x,y,z);
 const o=mesh(p,raw18('cy'+seg,()=>new T.CylinderGeometry(1,1,1,seg)),c,x,y,z);o.scale.set(r,h,r);return o
}
function ring(p,x,y,z,r,thick,c){return mesh(p,new T.TorusGeometry(r,thick,6,r<.73?22:r<1.85?32:44),c,x,y,z)}
function ball(p,x,y,z,r,c){
 if(!factory18)return mesh(p,new T.SphereGeometry(r,12,8),c,x,y,z);
 const o=mesh(p,raw18('sp',()=>new T.SphereGeometry(1,12,8)),c,x,y,z);o.scale.setScalar(r);return o
}
function tex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t}
function solid(x,y,z,w,h,d){
 const s={x,z,x1:x-w/2,x2:x+w/2,y1:y-h/2,y2:y+h/2,z1:z-d/2,z2:z+d/2};
 s.box=new T.Box3(V(s.x1,s.y1,s.z1),V(s.x2,s.y2,s.z2));statics.push(s);return s
}
function inside(o,x,z,r=0){return x>o.x1-r&&x<o.x2+r&&z>o.z1-r&&z<o.z2+r}
function floorAt(x,y,z){
 let floor=x>2650?-25:x>500?(x>1150?-9.6:0):-48;
 for(const o of nearbySurfaces(x,z))if(o.y2<=y+.08&&o.y2>floor&&inside(o,x,z))floor=o.y2;
 const lane=walkingFlight10(x,z,y,0);
 if(lane&&lane.across(x,z)<lane.run+.12)floor=max(floor,lane.level(x,z));
 return floor
}
// Batch solid colors into a single indexed vertex-color mesh per material family.
// Soft, continuous silhouettes. Reuse a few resolutions per load, including on the
// less powerful profiles. Small fittings keep their existing inexpensive geometry.
const curves27=new Map();
function unit27(n,h){
 let k=n*100+h,o=curves27.get(k);if(!o){
  o=new T.SphereGeometry(1,n,h);o.userData.finished27=1;curves27.set(k,o)
 }
 return o
}
// Indexed, smooth geodesics. Sharing the pole vertices cuts down merged
// geometry and gives little berries a clean outline on the lowest detail tier.
function geo27(detail){
 const key='geo'+detail;if(curves27.has(key))return curves27.get(key);
 const g=new T.BufferGeometry(),a=new T.IcosahedronGeometry(1,detail).attributes.position;
 let id=new Map(),idx=[],points=[],uv=[];
 for(let i=0;i<a.count;i++){
   let v=V().fromBufferAttribute(a,i),k=v.toArray().map(n=>Math.round(n*1e5)).join('/');
   if(!id.has(k)){id.set(k,points.length/3);points.push(v.x,v.y,v.z);uv.push(0,0)}
   idx.push(id.get(k))
 }
 g.setAttribute('position',new T.Float32BufferAttribute(points,3));g.setAttribute('normal',new T.Float32BufferAttribute(points,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.userData.finished27=1;
 if(detail>0){
  let low=geo27(detail===3?1:0),a=low.attributes.position;
  const ids=Array.from({length:a.count},(_,i)=>id.get(V().fromBufferAttribute(a,i).toArray().map(n=>Math.round(n*1e5)).join('/')));
  if(ids.every(Number.isInteger))g.userData.low27=Array.from(low.index.array,i=>ids[i])
 }
 curves27.set(key,g);return g
}
function curve27(m,out){
 const g=m.geometry,P=g.parameters;if(!P||g.userData.finished27||m.isInstancedMesh||g.attributes.color||g.morphAttributes.position)return;
 const type=g.type,isBall=type==='SphereGeometry',isPoly=type==='IcosahedronGeometry'||type==='DodecahedronGeometry',isTube=type==='CylinderGeometry';
 if(!(isBall||isPoly||isTube)||g.attributes.position.version||m.material.map)return;
 let t=m.matrixWorld.elements,A=Math.hypot(t[0],t[1],t[2]),B=Math.hypot(t[4],t[5],t[6]),C=Math.hypot(t[8],t[9],t[10]);
 if(isTube){
  if(P.openEnded||P.radialSegments<7||P.radialSegments>=24||P.heightSegments!==1||P.thetaLength<6.28)return;
  const r=max(P.radiusBottom,P.radiusTop)*max(A,C);
  let n=r>6?26:r>=2.25?18:r>=1.3?14:r>.69?11:0;
  if(n<=P.radialSegments||!P.height||P.radiusTop+P.radiusBottom<=0)return;
  let key='c'+n+'|'+P.radiusTop+'|'+P.radiusBottom+'|'+P.height+'|'+P.thetaStart;
  let geo=curves27.get(key);
  if(!geo){
   geo=new T.CylinderGeometry(P.radiusTop,P.radiusBottom,P.height,n,1,false,P.thetaStart);
   geo.userData.finished27=1;
   if(curves27.size<196)curves27.set(key,geo)
  }
  m.geometry=geo;return
 }
 if(!isPoly&&(P.phiLength<6.28||P.thetaLength<3.14||P.widthSegments>=24||P.thetaStart||P.phiStart))return;
 if(isPoly&&(!out||P.detail>1))return; // indoor crystals and cut gems are intentional
 let r=P.radius||1,R=r*max(A,B,C),w=r*min(A,B,C);
 if(!isFinite(R)||R<.03)return;
 const detail=out==='far'?1:R<.61||w<.18&&R<1.35?0:R<2.72||w<.5&&R<5?1:R<9?2:3;
 if(isBall&&(R<.7||P.widthSegments*(P.heightSegments-1)*2>=20*(detail+1)**2))return;
 if(isPoly&&P.detail>detail)return;
 m.geometry=geo27(detail);
 if(r!==1){m.scale.multiplyScalar(r);m.updateWorldMatrix(false,false)}
}
// Tangent-fitted balloon with a pinched neck, rolled knot, two printed faces
// and a specular streak hugging the curvature. The same mesh fits every target.
function balloon27(p,x,y,z,r,color,drop,emblem=false){
 const m=group(p,x,y,z),cream=0xfff6dd;
 const profile=[[.041,-1.28],[.092,-1.196],[.178,-1.127],[.356,-1.012],[.544,-.864],[.693,-.693],[.823,-.497],[.917,-.289],[.978,-.083],[1,.118],[.979,.318],[.918,.516],[.829,.695],[.698,.851],[.55,.973],[.379,1.066],[.184,1.122],[0,1.14]];
 const lathe=()=>new T.LatheGeometry(profile.map(a=>new T.Vector2(...a)),28);
 const shell=mesh(m,balloon27.body??=lathe(),color);
 const attr=shell.geometry.attributes;
 if(!attr.color){
  const colors=[];
  for(let i=0;i<attr.position.count;i++){
   const s=attr.position.getY(i),k=clamp((s+1.2)/2.27,0,1);
   colors.push(.70+.46*k,.52+.6*k,.68+.42*k)
  }
  shell.geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 }
 const circle=(a,b,u,v,roll,c)=>{
   const t=new T.Vector3(Math.sin(a)*cos(b),sin(b),Math.cos(a)*cos(b));
   const o=mesh(m,unit27(9,6),c,t.x*.989,.128+t.y,t.z*.989);
   o.rotation.set(-b,a,roll,'YXZ');o.scale.set(u,v,.043);
 };
 for(let a of [0,pi]){
   circle(a-.78,.703,.102,.214,-.37,0xfffdf8);
   circle(a-.79,.415,.049,.052,.14,0xfff8e4);
   if(emblem){
    // Drape the screen print on the surface instead of floating a flat badge.
    const pos=[0,.113,1.008],idx=[];
    for(let j=0;j<10;j++){
     let f=j*pi/5,s=j%2?.225:.409,u=s*sin(f),v=s*cos(f);
     pos.push(u,.113+v,Math.sqrt(1-u*u-v*v)+.009);
     idx.push(0,(j+1)%10+1,j+1)
    }
    const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setIndex(idx);geo.computeVertexNormals();
    mesh(m,geo,cream).rotation.y=a
   }
 }
 let dark=new T.Color(color).multiplyScalar(.61).getHex();
 cyl(m,0,-1.34,0,.042,.17,color,13,.14);
 cyl(m,0,-1.258,0,.087,.072,dark,14);
 const h=drop/r;
 if(h>1.4){
  const path=new T.CatmullRomCurve3([V(0,-1.37,0),V(.068,-1.38-(h-1.38)*.21,0),V(-.052,-1.38-(h-1.38)*.62,0),V(.029,-h,0)]);
  mesh(m,new T.TubeGeometry(path,10,.018,5,false),cream)
 }
 m.scale.setScalar(r);return m
}
// Broad lobes, recessed blossom and stem ends, a curled vine and a veined leaf.
function pumpkin27(g,x,z,r,variant){
 const m=group(g,x,0,z);m.rotation.y=sin(x)*.46;
 const shell=new T.SphereGeometry(1,56,22);
 let a=shell.attributes.position,C=[];
 for(let i=0;i<a.count;i++){
  let xx=a.getX(i),yy=a.getY(i),zz=a.getZ(i),phi=atan2(zz,xx);
  let rays=cos(8*phi+.114*yy),ridge=.5+.5*rays;
  let q=(1-yy*yy),rad=1.09*(1-.104*ridge**2.25-.021*yy+.012*sin(3*phi))*Math.pow(max(q,.0001),-.094);
  let h=.672+yy*(.805-.218*Math.pow(abs(yy),12))+.013*cos(3*phi)*q;
  a.setXYZ(i,rad*xx,h,rad*zz);
  let t=(.79+.21*(yy+1)*.51)*(.97-.18*ridge**3)+.021*sin(32*phi+.3*yy);
  C.push(t,t*(.78+.29*q),t*.7)
 }
 shell.setAttribute('color',new T.Float32BufferAttribute(C,3));shell.computeVertexNormals();
 for(let j=0;j<=22;j++){
  let i=57*j,e=i+56,v=V().fromBufferAttribute(shell.attributes.normal,i).add(V().fromBufferAttribute(shell.attributes.normal,e)).normalize();
  for(let k of [i,e])shell.attributes.normal.setXYZ(k,v.x,v.y,v.z)
 }
 mesh(m,shell,variant%2?0xff862c:0xff9b35);
 const sprout=new T.CatmullRomCurve3([V(0,1.218,0),V(0,1.45,0),V(.076,1.638,-.041),V(.233,1.755,-.058)]);
 mesh(m,new T.TubeGeometry(sprout,9,.108,10,false),0x667934);
 const cut=cyl(m,.238,1.755,-.058,.105,.032,0xd6b569,12);cut.rotation.z=-.96;
 let coil=[];
 for(let j=0;j<=26;j++){let u=j/26,ang=10*u;coil.push(V(-.041-u*.76,1.381+.109*u+.12*sin(ang)*u,.031+u*.21+u*.13*cos(ang)))}
 mesh(m,new T.TubeGeometry(new T.CatmullRomCurve3(coil),23,.018,4,false),0x75a73a);
 let leaf=mesh(m,unit27(14,9),0x54873a,.40,1.38,.262);
 leaf.rotation.set(-.065,.8,-.061,'YXZ');leaf.scale.set(.23,.053,.5);
 rod12(m,[.037,1.436,-.034],[.719,1.422,.573],.015,0x9ac94d);
 m.scale.set(r,r,r)
}

function batch(obj,room=false,tile=0,subterranean25=false){
 obj.updateWorldMatrix(true,true);let inv=obj.matrixWorld.clone().invert(),parts=new Map(),res=new T.Group(),color=new T.Color(),tint10=new T.Color(),nv=V(),pv=V(),normal=new T.Matrix3();
 obj.traverse(m=>{
  if(!m.isMesh)return;
  curve27(m,!!factory18||tile>=60);
  let mat=m.material, geo=m.geometry;
  let basic=mat.isMeshBasicMaterial, map=mat.map||mat.transparent||mat.side!==T.FrontSide||Array.isArray(mat),cast=room&&!basic&&!mat.transparent&&!geo.isPlaneGeometry&&geo.type!=='PlaneGeometry'&&m.getWorldPosition(v2).y<40;
  let k=(map?mat.uuid:(basic?'B':'L'))+(cast?'s':'n');
  if(!parts.has(k))parts.set(k,{arr:[],p:0,n:0,material:map?mat:basic?new T.MeshBasicMaterial({vertexColors:true}):new T.MeshLambertMaterial({vertexColors:true}),cast});
  if(casts25&&tile&&tile<60)catch25(m);
  const b=parts.get(k);b.arr.push(m);b.p+=geo.attributes.position.count;b.n+=geo.index?geo.index.count:geo.attributes.position.count
 });
 for(const family of parts.values())for(const b of tileMeshes11(family,tile)){
  const p=new Float32Array(b.p*3),n=new Float32Array(b.p*3),u=new Float32Array(b.p*2),c=new Float32Array(b.p*3),idx=b.p>65534?new Uint32Array(b.n):new Uint16Array(b.n);let j=0,k=0;
  const wear25=(subterranean25||tile>0&&tile<60||tile===69)&&b.material.vertexColors&&b.material.isMeshLambertMaterial?new Uint8Array(b.p*4):null;
  for(const m of b.arr){
   const g=m.geometry,a=g.attributes,mat=m.material,trans=new T.Matrix4().multiplyMatrices(inv,m.matrixWorld);normal.getNormalMatrix(trans);
   // Two local edge coordinates + the square-root-encoded lengths of the two sides.
   // Reuses the existing vertices. No subdivisions or new draw calls.
   if(wear25&&g.type==='BoxGeometry'&&a.position.count===24){
    const param=g.parameters,e=trans.elements;
    const enc=(l,k)=>min(255,Math.round(21*sqrt(abs(l)*hypot(e[k],e[k+1],e[k+2]))));
    let x=enc(param.width,0),y=enc(param.height,4),z=enc(param.depth,8);
    if(min(x,y,z)>4)for(let i=0;i<24;i++){
     let n=4*(j+i);wear25[n]=a.uv.getX(i)*255;wear25[n+1]=a.uv.getY(i)*255;
     wear25[n+2]=i<8?z:x;wear25[n+3]=(i>=8&&i<16)?z:y
    }
   }
   for(let i=0;i<(g.index?g.index.count:a.position.count);i++)idx[k++]=j+(g.index?g.index.array[i]:i);
   for(let i=0;i<a.position.count;i++,j++){
    pv.fromBufferAttribute(a.position,i).applyMatrix4(trans).toArray(p,j*3);
    if(a.normal)nv.fromBufferAttribute(a.normal,i).applyNormalMatrix(normal).toArray(n,j*3);
    if(a.uv){u[j*2]=a.uv.getX(i);u[j*2+1]=a.uv.getY(i)}
    color.copy(mat.color||new T.Color());if(a.color)color.multiply(tint10.fromBufferAttribute(a.color,i));color.toArray(c,j*3)
   }
  }
  let g=new T.BufferGeometry();g.setIndex(new T.BufferAttribute(idx,1));g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('normal',new T.BufferAttribute(n,3));if(b.material.map)g.setAttribute('uv',new T.BufferAttribute(u,2));if(b.material.vertexColors)g.setAttribute('color',new T.BufferAttribute(c,3));
  if(wear25){g.setAttribute('wear25',new T.BufferAttribute(wear25,4,true));b.material.userData.wear25=true}
  if(subterranean25||tile===69)lightMaterial11(b.material,2);
  let m=mesh(res,g,b.material);m.receiveShadow=!!room;m.castShadow=b.cast;g.computeBoundingSphere();
  if(tile&&!room&&b.n>5300)stageTiles11.push(m);
  if(tile&&b.material.vertexColors&&!b.material.map){
   let attr=g.attributes.color;
   for(let a=0;a<attr.count;a++){
     let floor=n[a*3+1],h=p[a*3+1],d=(tile>=60?h:h< -3?h+48:h),l=(.89+.11*clamp((d-.15)/5,0,1))*(floor<-.55?.82:floor>.5?1.025:1);
     c[a*3]*=l;c[a*3+1]*=l;c[a*3+2]*=.17+.83*l
   }
   if(tile>=60)lightMaterial11(b.material,false)
  }
 }
 return res
}
const shadowTex=tex(64,64,g=>{let f=g.createRadialGradient(32,32,0,32,32,32);f.addColorStop(0,'#341536db');f.addColorStop(.49,'#34153686');f.addColorStop(1,'#40153900');g.fillStyle=f;g.fillRect(0,0,64,64)});
const shadowMat=new T.MeshBasicMaterial({map:shadowTex,transparent:true,depthWrite:false,opacity:.57}),flatGeo=new T.PlaneGeometry(1,1);
const shadows2=new T.InstancedMesh(flatGeo,shadowMat,1700),dummy=new T.Object3D();scene.add(shadows2);shadows2.frustumCulled=false;shadows2.renderOrder=1;let sc=0;
function upload25(attr,count){
  if(count>0&&attr.addUpdateRange){attr.clearUpdateRanges();attr.addUpdateRange(0,count*attr.itemSize)}
  if(count>0)attr.needsUpdate=true
}
function blob(x,y,z,w,d,angle=0,lane=null){dummy.position.set(x,y+(y< -47?.125:abs(y)<.001?.055:.031),z);dummy.rotation.set(-pi/2,0,angle);if(lane)dummy.quaternion.premultiply(lane.tilt);dummy.scale.set(w,d,1);dummy.updateMatrix();shadows2.setMatrixAt(sc++,dummy.matrix)}
function contact(){
 sc=0;
 if(!underMode){
 for(const s of statics)if(!s.kind&&s.x2-s.x1>.45&&s.x2-s.x1<72&&s.z2-s.z1<65&&(abs(s.y1)<.35||abs(s.y1+48)<.35))blob(s.x,s.y1 < -30?-48:0,s.z,(s.x2-s.x1)*1.55+1,(s.z2-s.z1)*1.55+1);
 for(const o of toys)if(o.obj.visible||o.drawProxy11){let p=o.obj.position,f=floorAt(p.x,p.y,p.z);const height25=p.y-f;
  if(height25>4.9)continue;
  let ground25=f+(abs(f)<.001?.106:f===-48?.039:0);
  blob(p.x,ground25,p.z,o.w*1.73+.74,o.d*1.73+.74,o.obj.rotation.y);
  if(height25<2.9&&o.h>1.1)blob(p.x-o.h*.26,ground25,p.z+o.h*.4,o.w*1.47+.37,o.h*1.21+o.d*1.1,-.52);
  if(height25<.4&&o.obj.visible&&p.distanceToSquared(camera.position)<840)
    blob(p.x,ground25,p.z,o.w*1.22+.22,o.d*1.22+.22,o.obj.rotation.y)}
 for(const r of rides){if(!r.obj.visible||!ownsRide13(r.i))continue;let p=r.obj.position;blob(p.x,floorAt(p.x,p.y,p.z),p.z,r.type==='plane'?6:3.7,5,r.obj.rotation.y);blob(p.x-.41,p.y,p.z+.42,r.i===0?6.3:3.4,4.3,r.obj.rotation.y)}
 }
 // Shared contact batch. Skip upper toys in a stack and distant projectiles.
 if(home26?.play38&&player.z>5874)for(const o of home26.play38.all){
   if(!o.alive||player.distanceToSquared(o.center)>154*154)continue;
   const {x,y,z}=o.center,H=Math.round(y/52)*52;
   if(y-o.h*.5>H+2.8)continue;
   const d=o.r*2.88,runway=home26.num===26&&H===52&&x>=6084&&x<=6108&&z>=6019&&z<=6099;
   blob(x,H+(runway?.215:.157),z,d,d*.84)
 }
 if(!ride&&!peek){
  const {x,y,z}=player,f=walkingFlight10(x,z,y,0);
  let deck=f&&f.across(x,z)<f.run-.18&&f.along(x,z)>.48&&f.along(x,z)<f.len-.48&&abs(f.level(x,z)-y)<.63?f:null;
  let surface=deck?f.slope(x,z)+f.offset:floorAt(x,y,z);
  // Contact belongs on top of the wood finish and woven rugs.
  if(!deck&&home26&&(abs(surface)<.01||abs(surface-52)<.01))surface+=.15;
  if(!deck&&underMode===6&&!home26&&!isCourt18()){
   const l=laneLots17[indexLane17(x-6000,z-6000)];
   if(l?.paintedFloor25?.((x-6000-l.ox)*l.s,surface,(z-6000)*l.s))surface+=.131
  }
  blob(x,surface,z,1.87,1.36,0,deck);
  blob(x-.28,deck?f.slope(x-.28,z+.49)+f.offset:surface,z+.49,1.13,2.73,-.5,deck)
 }
 if(ride?.i===4&&ride.obj.visible&&sc<1699){
  const {x,y,z}=player,f=home26?.roll50?y:floorAt(x,y+.14,z);
  if(y-f<9)blob(x,f,z,7.18,5.66,-rideYaw)
 }
 shadows2.count=sc;upload25(shadows2.instanceMatrix,sc)
}

// Tiny plastic patrols. Each articulated part is an indexed, vertex-painted mesh.
const buildPatrol=(()=>{
 const T=THREE,P=Math.PI,H=P/2,{sin,cos}=Math;
 const milk=0xfff5d5,ink=0x18213c,rubber=0x303252,steel=0xacbfd0,cyan=0x54f4ff,
       coral=0xfa4139,amber=0xffb71c,melon=0xff73a4,mint=0x46f2b9,aqua=0x15afa0;
 const hard=new T.MeshPhongMaterial({vertexColors:true,shininess:43,specular:0x363141});
 const shell=new T.MeshPhongMaterial({color:0x6bdbff,transparent:true,opacity:.20,depthWrite:false,specular:0xffffff,shininess:38});
 const cache=new Map();
 function part(p,x=0,y=0,z=0){
  const o=new T.Group();o.position.set(x,y,z);if(p)p.add(o);return o;
 }
 function surface(o,geo,c,x,y,z,rx=0,ry=0,rz=0){
  const b=o.buffer||(o.buffer={p:[],n:[],c:[],idx:[]}),a=geo.attributes;
  const base=b.p.length/3,k=new T.Color(c);
  if(rx||ry||rz)geo.applyQuaternion(new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)));
  for(let j=0;j<a.position.count;j++){
   b.p.push(a.position.getX(j)+x,a.position.getY(j)+y,a.position.getZ(j)+z);
   b.n.push(a.normal.getX(j),a.normal.getY(j),a.normal.getZ(j));b.c.push(k.r,k.g,k.b);
  }
  if(geo.index)for(let i of geo.index.array)b.idx.push(i+base);
  else for(let i=0;i<a.position.count;i++)b.idx.push(i+base);
 }
 function seal(obj,key){
  let i=0;
  obj.traverse(g=>{
   const a=g.buffer;if(!a)return;
   const id=key+'-'+i++;let geo=cache.get(id);
   if(!geo){
    geo=new T.BufferGeometry();geo.setIndex(a.idx);
    for(const [k,v]of [['position',a.p],['normal',a.n],['color',a.c]])geo.setAttribute(k,new T.Float32BufferAttribute(v,3));
    cache.set(id,geo);
   }
   delete g.buffer;
   const m=new T.Mesh(geo,g.lit?new T.MeshBasicMaterial({vertexColors:true}):hard);
   m.receiveShadow=!g.lit;g.add(m);if(g.lit)g.light=m;
  });
 }
 function oval(g,c,x,y,z,w,h=w,d=w,rx=0,ry=0,rz=0,n=8,m=4){
  surface(g,new T.SphereGeometry(1,n,m).scale(w,h,d),c,x,y,z,rx,ry,rz);
 }
 function cyl(g,c,x,y,z,r,h,ax='y',top=r,n=10){
  surface(g,new T.CylinderGeometry(top,r,h,n),c,x,y,z,ax==='z'?H:0,0,ax==='x'?-H:0);
 }
 // Bevelled boxes with one face, four chamfers and shared corner triangles per side.
 function block(g,c,x,y,z,w,h,d,r=0,rx=0,ry=0,rz=0){
  if(!r){surface(g,new T.BoxGeometry(w,h,d),c,x,y,z,rx,ry,rz);return}
  const e=new T.BufferGeometry(),v=[],n=[],idx=[],dims=[w/2,h/2,d/2];
  r=Math.min(r,...dims);
  for(let j=0;j<8;j++)for(let a=0;a<3;a++)for(let b=0;b<3;b++){
    const s=j&(1<<b)?1:-1;
    v.push((dims[b]-(a===b?0:r))*s);n.push(a===b?s:0);
  }
  const V=new T.Vector3(),B=new T.Vector3(),C=new T.Vector3(),M=new T.Vector3();
  function tri(a,b,c){
   V.fromArray(v,3*a);B.fromArray(v,3*b);C.fromArray(v,3*c);M.copy(V).add(B).add(C);
   if(B.sub(V).cross(C.sub(V)).dot(M)<0)idx.push(a,c,b);else idx.push(a,b,c);
  }
  function quad(a,b,c,d){tri(a,b,c);tri(a,c,d)}
  for(let j=0;j<8;j++){
   const a=j*3;tri(a,a+1,a+2);
   for(let k=0;k<3;k++){
    const u=(k+1)%3,l=(k+2)%3;
    if(!(j&(1<<k)))quad(a+u,a+l,a+l+3*(1<<k),a+u+3*(1<<k));
    if(!(j&((1<<u)|(1<<l))))quad(a+k,a+k+3*(1<<u),a+k+3*((1<<u)|(1<<l)),a+k+3*(1<<l));
   }
  }
  e.setAttribute('position',new T.Float32BufferAttribute(v,3));e.setAttribute('normal',new T.Float32BufferAttribute(n,3));e.setIndex(idx);
  surface(g,e,c,x,y,z,rx,ry,rz);
 }
 function band(g,c,points,n=20){
  surface(g,new T.LatheGeometry(points.map(p=>new T.Vector2(...p)),n),c,0,0,0);
 }
 function arch(g,c,x,y,z,r,t,start,span,rx=0,ry=0,rz=0){
  surface(g,new T.TorusGeometry(r,t,4,8,span).rotateZ(start),c,x,y,z,rx,ry,rz);
 }
 function buildSaucer(obj,i){
  const craft=part(obj),disc=part(craft),pilot=part(craft,0,1.005,.037),eyes=part(pilot,0,.036,.293),
        brows=part(pilot,0,.114,.33),grin=part(pilot,0,-.117,.363),glow=part(craft,0,.40,1.198);
  const shade=[0x7043de,0x2752ce,0xbf49d9][i%3];
  disc.lit=glow.lit=true;
  // A stepped, flared pressed-metal flying saucer. The colored lamps spin separately.
  band(craft,ink,[[0,.013],[.347,.013],[.50,.089],[.51,.17]]);
  band(craft,cyan,[[.51,.099],[.52,.142],[.516,.187]]);
  band(craft,shade,[[.5,.142],[.766,.183],[1.146,.265],[1.246,.326],[1.251,.361]]);
  band(craft,ink,[[1.241,.344],[1.255,.353],[1.255,.469],[1.226,.481]]);
  band(craft,milk,[[1.22,.466],[1.24,.481],[1.17,.531],[.79,.634],[.65,.64],[0,.613]]);
  band(craft,ink,[[.67,.651],[.634,.666],[0,.664]]);
  for(let q=0;q<8;q++){
   const a=(q+.5)*P/4;
   surface(craft,new T.BoxGeometry(.096,.009,.271).rotateX(.263),shade,.959*sin(a),.593,.959*cos(a),0,a);
  }
  band(craft,shade,[[.754,.625],[.766,.662],[.718,.693],[.669,.699],[.641,.64]]);
  band(craft,amber,[[1.217,.462],[1.247,.465],[1.241,.495],[1.17,.512]]);
  for(let j=0;j<12;j++){
   let a=j*P/6;
   block(disc,j%3===1?0xff92cd:j%3===2?0xffed7e:cyan,1.248*sin(a),.406,1.248*cos(a),.181,.067,.041,0,0,a);
  }
  cyl(craft,ink,0,.4,1.157,.197,.206,'z',.186,14);
  cyl(craft,amber,0,.4,1.247,.172,.082,'z',.166,14);
  cyl(craft,0x8d176b,0,.4,1.28,.139,.045,'z');
  oval(glow,0xff379b,0,0,.111,.118,.118,.073);
  oval(glow,0xffbee3,0,0,.158,.066,.066,.049);
  obj.userData.muzzle=part(glow,0,0,.219);
  // The cockpit is real transparent geometry. Sparse white strokes keep it visible edge-on.
  const dome=new T.Mesh(new T.SphereGeometry(.69,22,10,0,P*2,0,H),shell);
  dome.position.y=.674;dome.scale.y=1.27;craft.add(dome);
  oval(craft,0xd9faff,-.424,1.337,.198,.121,.038,.05,.053,-.42,.75);
  oval(craft,0xf3ffff,-.523,1.193,.244,.035,.046,.029,.05,-.42,.75);
  oval(pilot,mint,0,0,0,.481,.345,.378,0,0,0,14,8);
  cyl(pilot,shade,0,-.266,0,.296,.212,'y',.225);
  surface(pilot,new T.TorusGeometry(.47,.03,4,12,P).rotateX(-H).scale(1,1,.835),ink,0,-.022,0);
  block(pilot,shade,0,-.022,-.410,.251,.146,.079,.031);
  block(pilot,cyan,0,-.022,-.454,.162,.043,.012,0);
  arch(grin,ink,0,0,0,.069,.016,P+.1,P-.2);
  for(let s of [-1,1]){
   oval(pilot,aqua,s*.415,-.013,0,.132,.077,.105,0,0,s*.53);
   cyl(pilot,ink,s*.463,-.022,0,.138,.104,'x');
   cyl(pilot,amber,s*.517,-.022,0,.103,.03,'x');
   cyl(pilot,shade,s*.539,-.022,0,.059,.022,'x');
   block(pilot,aqua,s*.159,.324,0,.033,.176,.044,0,0,0,-s*.43);
   oval(pilot,amber,s*.203,.394,.01,.065);
   oval(eyes,ink,s*.183,0,.036,.089,.115,.053,0,s*.37,0,10,6);
   oval(eyes,milk,s*.185-.014,.039,.083,.027,.03,.015);
   oval(pilot,melon,s*.305,-.099,.269,.064,.03,.024,0,s*.57);
   block(brows,0xb51b44,s*.169,.002,.043,.213,.064,.038,0,0,s*.319,s*.41);
   oval(craft,mint,s*.275,.739,.459,.094,.092,.084);
   cyl(craft,ink,s*.277,.704,.455,.056,.125);
  }
  seal(obj,'saucer'+i%3);
  let spin=i,prev=0;
  obj.userData.pose=(time,walk=0,alert=false,attack=0)=>{
   const t=time+i*1.84,b=Math.min(1,Math.max(0,attack)),dt=Math.min(.09,Math.max(0,time-prev));
   prev=time;spin+=dt*(alert?6.5+b*15:1.4+walk*1.7);
   craft.position.y=.026+.028*sin(3.1*t)+.018*b*sin(51*t);
   craft.rotation.set(.035*sin(4*t)+walk*.072-.092*b,0,.055*cos(t*3)+.043*walk+.046*b*sin(30*t));
   pilot.rotation.set(.067*sin(4*t)+(alert?.144:0),alert?.046*sin(14*t):.324*sin(1.92*t),.087*sin(t*3));
   disc.rotation.y=spin;
   disc.light.material.color.setHex(alert?0xff3931:0xffffff);
   eyes.scale.y=alert?.81:Math.min(1,Math.max(.06,Math.abs(t%4.5-2.04)*15));
   brows.visible=alert;grin.rotation.z=alert?P:0;grin.position.y=alert?-.179:-.11;
   glow.scale.setScalar(1+b*(1+.076*sin(45*t)));
   glow.light.material.color.setScalar(1+b*2);
  };
 }
 function buildRex(obj,i){
  const body=part(obj,0,1.038,-.053),head=part(body,0,.997,.429),chin=part(head,0,-.339,.038),
        tail=part(body,0,-.116,-.358),eyes=part(head,0,.107,.446),brows=part(head,0,.217,.566),feet=[];
  const orange=[0xff8421,0xff9c16,0xff6925][i%3],dark=0xce3f1c,cream=0xffdc81;
  oval(body,orange,0,0,0,.7,.717,.61,0,0,0,12,7);
  oval(body,cream,0,-.048,.289,.54,.56,.40,0,0,0,12,8);
  cyl(body,ink,0,.505,.074,.433,.176);
  cyl(body,amber,0,.473,.083,.47,.09);
  cyl(body,ink,0,.041,.694,.132,.041,'z');
  cyl(body,cyan,0,.041,.719,.084,.018,'z',.084,6);
  for(let j=0;j<3;j++)block(body,dark,0,.406-.233*j,-.505-.056*j,.148,.216,.186,.052,.658);
  // The articulated counterweight carries two little spines and a red tail cap.
  cyl(tail,orange,0,.007,-.361,.123,.74,'z',.319,10);
  cyl(tail,coral,0,.027,-.846,.037,.347,'z',.146,9);
  for(let j=0;j<2;j++)block(tail,coral,0,.23-.053*j,-.32-.267*j,.128,.215,.197,.036,-.71);
  // Large rounded skull above a hinged cream jaw and toy teeth
  block(head,orange,0,0,-.047,1.463,.991,1.068,.238);
  block(head,orange,0,-.155,.532,1.293,.389,.964,.153);
  block(head,dark,0,-.322,.533,1.09,.098,.738,.047);
  block(chin,cream,0,-.18,.483,1.205,.208,.966,.083);
  block(chin,0x742343,0,-.085,.48,1.118,.069,.879,.031);
  oval(chin,0xf85b70,0,-.046,.629,.358,.047,.254);
  for(let j=0;j<3;j++)block(head,coral,0,.494-.131*j,-.147-.227*j,.204,.252,.253,.053,-.625);
  for(const s of [-1,1]){
   const boot=part(obj,s*.611,.631,-.073);feet.push(boot);
   // Rubber wheel hubs on the chunky boot legs
   cyl(boot,rubber,s*.021,.037,0,.317,.385,'x',.317,12);
   cyl(boot,orange,s*.191,.037,0,.277,.128,'x',.277,12);
   cyl(boot,ink,s*.252,.037,0,.178,.071,'x');
   cyl(boot,amber,s*.29,.037,0,.122,.056,'x',.122,6);
   block(boot,orange,0,-.188,.041,.449,.392,.43,.114);
   block(boot,ink,0,-.547,.132,.623,.17,.917,.065);
   block(boot,coral,0,-.391,.131,.628,.283,.918,.112);
   for(let j=-1;j<2;j++)block(boot,milk,j*.177,-.407,.551,.14,.127,.173,.048,-.17);
   block(body,dark,s*.675,.161,.258,.259,.264,.422,.074,.466,0,-s*.218);
   block(body,orange,s*.74,.081,.481,.249,.251,.285,.078);
   block(body,milk,s*.733,.064,.626,.163,.113,.107,.04);
   cyl(head,dark,s*.715,-.059,-.122,.226,.123,'x');
   cyl(head,ink,s*.775,-.059,-.122,.171,.052,'x');
   cyl(head,steel,s*.807,-.059,-.122,.104,.047,'x',.104,6);
   block(head,ink,s*.34,-.087,1.005,.113,.065,.044,.014,0,0,s*.102);
   oval(eyes,milk,s*.332,.03,-.014,.225,.224,.135,0,0,0,12,8);
   oval(eyes,ink,s*.307,.019,.099,.126,.161,.076,0,0,0,10,6);
   oval(eyes,milk,s*.31-.032,.073,.164,.043,.049,.019,0,0,0,6,3);
   block(brows,0x9f2530,s*.32,.009,.045,.381,.093,.069,.022,0,s*.14,s*.39);
   cyl(head,milk,s*.402,-.416,.922,.013,.194,'y',.089,6);
   cyl(head,milk,s*.555,-.395,.588,.012,.155,'y',.077,6);
  }
  seal(obj,'rex'+i%3);
  obj.userData.pose=(time,walk=0,alert=false,attack=0)=>{
   const t=time+i*1.81,stride=sin(t*9.9),b=Math.max(0,Math.min(1,attack)),opening=Math.min(1,b*2.22)*Math.min(1,(1-b)*5.3),
     snap=Math.max(0,(b-.78)/.22),sway=.053*stride*walk;
   feet.forEach((f,j)=>{
    const step=j?1:-1,lift=Math.max(0,step*cos(t*9.9))*walk;
    f.position.set((.611+.03*lift)*step,.631+.201*lift,-.073+.262*stride*walk*step);
    f.rotation.set(.181*lift*stride*step,step*.058,0);
   });
   body.rotation.set(.035*sin(t*3.9)+walk*.102-.098*opening+.14*snap,.065*walk*stride,sway);
   body.position.set(sway,1.038+.018*sin(t*4.2)+.044*walk*stride*stride-.056*b,-.053+.11*snap);
   head.rotation.set(.055*cos(4*t)+.041*walk*stride-.196*opening+.083*snap,alert?.022*sin(17*t):.213*sin(t*2.22),-.035*sin(t*4.24)-.62*sway);
   head.position.z=.429+.136*snap;
   chin.rotation.x=.072+.024*sin(t*5)+(alert?.034:0)+opening*.476-.08*snap;
   tail.rotation.set(.188+.165*cos(t*4.41),(.32+walk*.14)*sin(t*(alert?9.3:4.15)),0);
   eyes.scale.y=alert?.87:Math.min(1,Math.max(.04,Math.abs(t%3.8-1.08)*15));
   brows.visible=alert;
  };
 }
 return function buildPatrol(type,i=0){
  const o=part();(type==='saucer'?buildSaucer:buildRex)(o,Math.abs(i|0));o.userData.pose(0);return o;
 };
})();

// Small scenes to discover on the bedroom's quieter paths.
function makeDetails(root){
 const interior=houseGroups.bedLife=group(scene);
 const cream=0xfff4cd, red=0xf44036, coral=0xff7952, navy=0x203456, dark=0x151831,
       gold=0xffc432, skyBlue=0x79dcff, sea=0x00b6a5, oak=0xbe663a, walnut=0x713c38;
 const ell=(p,x,y,z,w,h,d,c,n=8,m=5)=>{let q=mesh(p,new T.SphereGeometry(1,n,m),c,x,y,z);q.scale.set(w,h,d);return q};
 function rod(p,a,b,r,c,n=6){
   let v=V(...a),end=V(...b),mid=v.clone().lerp(end,.5),length=end.sub(v).length();
   let o=cyl(p,mid.x,mid.y,mid.z,r,length,c,n);o.quaternion.setFromUnitVectors(V(0,1,0),end.normalize());return o
 }
 function shape(p,x,y,z,coords,c,d=.04){
   const s=new T.Shape(coords.map(a=>new T.Vector2(...a)));
   return mesh(p,new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false}),c,x,y,z-d/2)
 }
 function moving(p,draw){
   let q=new T.Group();draw(q);const obj=batch(q);p.add(obj);return obj
 }
 function dot(p,x,y,z,r,d,c,n=10){let q=cyl(p,x,y,z,r,d,c,n);q.rotation.x=pi/2;return q}
 function loops(p,x,y,z,r,t,c,n=12){return mesh(p,new T.TorusGeometry(r,t,4,n),c,x,y,z)}
 function decal(p,x,y,z,w,h,texture,luminous=false){
   return mesh(p,new T.PlaneGeometry(w,h),new (luminous?T.MeshBasicMaterial:T.MeshLambertMaterial)({map:texture}),x,y,z)
 }
 function local(p,x,y,z,yaw){const g=group(p,x,y,z);g.rotation.y=yaw;return g}
 const sides=[-1,1], smooth=v=>v<=0?0:v>=1?1:v*v*(3-2*v);
 // A little snack thief under the bed.
 const den=local(root,-39.445,0,-18,pi/2),mouseLane=local(interior,-39.445,0,-18,pi/2);
 function arch(w,h,d,c){
   let a=[[-w,0],[w,0]];
   for(let j=0;j<=16;j++){let t=pi*j/16;a.push([w*cos(t),h-w+w*sin(t)])}
   shape(den,0,0,d,a,c,.05)
 }
 arch(1.16,1.95,0,walnut);arch(1.085,1.88,.041,0xc67640);arch(.963,1.762,.083,0x261933);
 arch(.917,1.705,.12,0x100f21);
 for(let k=0;k<9;k++)dot(den,1.025*cos(pi*k/8),.783+1.026*sin(pi*k/8),.087,.031,.024,gold,6);
 const house=group(den,.03,2.14,.042);house.rotation.z=-.1;
 cube(house,0,0,0,1.02,.466,.119,walnut);cube(house,0,0,.061,.957,.39,.033,0xe89350);
 shape(house,0,-.04,.087,[[-.243,-.068],[.235,-.068],[.235,.149],[-.243,.02]],0xffdb34,.017);
 for(let j=0;j<3;j++)dot(house,-.122+j*.121,j===1?.02:-.076,.106,.036,.012,0xe47525,7);
 // Triangular cheese with rind, dimples and crumbs.
 const cheese=local(den,-.42,0,5.69,-.19);
 const wedge=[[-.52,-.46],[.51,.033],[.14,.557]];
 const slice=shape(cheese,0,0,0,wedge,0xffc426,.561);slice.rotation.x=-pi/2;slice.position.set(0,.006,0);
 const rind=shape(cheese,0,0,0,wedge,0xffe15b,.072);rind.rotation.x=-pi/2;rind.position.set(0,.53,0);
 for(const [x,z,r] of [[.087,-.247,.072],[-.216,.205,.069],[.227,-.04,.053],[-.018,.028,.097]]){
   cyl(cheese,x,.6,z,r,.016,0xe99121,9)
 }
 for(let j=0;j<3;j++)ell(cheese,-.21+j*.21,.14+(j%2)*.23,.312-j*.099,.096,.088,.027,0xee8e11).rotation.y=.451;
 for(let j=0;j<5;j++)ell(cheese,.514+.23*sin(j*3),.047,.399-j*.377,.065,.06,.086,gold,6,4);
 // A winding trail of crumbs, visible even in the shadow of the bed.
 for(let j=1;j<23;j++){
   let x=-.16+.71*sin(.59*j)+.163*sin(3.5*j),z=5.615+j*.882+.123*sin(2*j);
   let size=.085+.059*(.5+.5*sin(j*1.21));
   ell(den,x,.014,z,size*1.09,.015,size*1.29,walnut,6,3);
   let chip=mesh(den,new T.DodecahedronGeometry(size),j%3?0xffca32:0xffac14,x,.049,z);
   chip.rotation.set(.388,j*.6,0);chip.scale.y=.728
 }
 const mouse=group(mouseLane),fur=0x8987a0,pink=0xf9a6ad,hair=0xa49fb4;
 const body=moving(mouse,p=>{
   ell(p,0,.402,-.168,.437,.403,.674,fur,12,7);
   ell(p,0,.315,.064,.368,.296,.516,0xffdbc4);
   const points=[[0,.34,-.76],[-.159,.214,-.97],[-.172,.063,-1.206],[.159,.061,-1.493],[.09,.067,-1.731],[-.122,.128,-1.832]];
   mesh(p,new T.TubeGeometry(new T.CatmullRomCurve3(points.map(q=>V(...q))),18,.044,5),pink)
 });
 const head=moving(mouse,p=>{
   ell(p,0,0,0,.528,.48,.494,hair,12,8);
   ell(p,0,-.137,.368,.321,.217,.321,0xffdece);
   ell(p,0,-.061,.667,.115,.079,.092,0xff7b93,10,6);
   for(let s of sides){
     ell(p,s*.424,.319,-.103,.318,.338,.165,fur,11,7).rotation.y=s*.42;
     ell(p,s*.45,.329,-.008,.248,.253,.104,pink,10,6).rotation.y=s*.42;
     ell(p,s*.239,.082,.43,.097,.126,.079,dark,9,6);
     ell(p,s*.239-.021,.125,.496,.031,.037,.025,0xfffdf3,6,4);
     ell(p,s*.361,-.087,.347,.099,.049,.047,0xff97a3).rotation.y=s*.688;
     for(let j=-1;j<=1;j++)rod(p,[s*.18,-.145+j*.027,.546],[s*(.719-j*j*.04),-.14+j*.149,.584-j*.074],.011,0xffe6cb,4)
   }
 });
 const paws=sides.map(s=>moving(mouse,p=>{
    for(let n of sides)ell(p,n*s*.29,.087,n*.346,.104,.075,.161,pink,7,4)
 }));
 const mouseShadow=mesh(mouseLane,flatGeo,shadowMat);mouseShadow.rotation.x=-pi/2;mouseShadow.scale.set(1.6,2.41,1);
 function tickMouse(t){
    let f=(t+2.363)%10;
    let movingOut=smooth((f-.91)/1.89),returning=smooth((f-5.84)/1.728);
    let z=-.521+4.884*movingOut-6.041*returning+1.157*smooth((f-8.64)/1.36);
    let reach=clamp(z/4.363,0,1),arc=sin(reach*pi),run=arc>.01?arc**.36:0;
    let x=-.33*reach+arc*(f>5.45?-.59:.9);
    let belly=sin(f*22),yaw=.13*sin(f*5.3)*(1-run)+.46*cos(reach*pi)*(f>5.45?-1:1)*run;
    yaw+=pi*(smooth((f-5.3)/.61)+smooth((f-7.7)/.84));
    mouse.position.set(x,.045*run*abs(belly),z);mouse.rotation.y=yaw;
    body.scale.y=1+.026*sin(f*4.8);head.position.set(0,.597+.028*sin(t*6.6),.412);
    head.rotation.set(.19*.5*(1+sin(t*14))-.14*(1-reach),.106*sin(t*4),.066*sin(t*3.1));
    paws.forEach((q,j)=>{let s=j*2-1;q.position.set(0,.066*max(0,s*belly)*run,s*.15*cos(f*22)*run)});
    mouseShadow.position.set(x,.025,max(.17,z));mouseShadow.visible=mouse.visible=z>-1.24
 }
 // Tiny Town Express. Sample the same stadium-shaped curve for every axle.
 const trackRoot=group(root,-25,7,41),trainRoot=group(interior,-25,7,41);
 const half=6.25,rad=2.538,straight=2*half,loop=2*straight+tau*rad;
 function place(o,s,y=0){
   s=(s+loop)%loop;
   let side=s>=loop*.5?-1:1;if(side<0)s-=loop*.5;
   let a=s>straight?(s-straight)/rad:0;
   let x=s>straight?half+rad*sin(a):s-half,z=-rad*cos(a);
   o.position.set(side*x,y,side*z);o.rotation.y=(side<0?pi:0)-a
 }
 for(let j=0;j<69;j++){
   let m=cube(trackRoot,0,0,0,.246,.119,1.268,j%3?0x83442d:0xa65d36);
   place(m,j*loop/69,.096)
 }
 for(let s of sides)for(let b of sides){
   let r=rad+.381*b;
   cube(trackRoot,0,.188,s*r,straight+.047,.113,.112,0x8594ab);
   for(let i=0;i<20;i++){
     let a=pi*(i+.5)/20;
     cube(trackRoot,s*(half+r*sin(a)),.188,-s*r*cos(a),pi*r/20+.019,.113,.112,0x8594ab).rotation.y=-a
   }
 }
 const depot=local(trackRoot,-3.87,.015,.04,pi);
 solid(-28.87,8.148,41.04,3.535,2.296,1.74);
 cube(depot,0,.08,0,3.71,.16,1.623,walnut);
 cube(depot,0,.846,0,3.306,1.496,1.416,0xffe598);
 for(let s of sides){
   cube(depot,0,1.928,s*.445,3.701,.168,1.20,red).rotation.x=s*.62;
   cube(depot,1.646*s,1.133,0,.119,1.173,1.513,0xe68b3d);
   cube(depot,s*.963,.799,.721,.736,.876,.064,cream);
   cube(depot,s*.963,.793,.756,.603,.721,.037,0x236c9d);
   cube(depot,s*.963,.793,.775,.06,.73,.022,cream);
   cube(depot,s*.963,.83,.775,.629,.069,.022,cream);
 }
 cube(depot,0,2.233,0,3.76,.146,.28,0xca2e3a);
 cube(depot,0,.739,.749,.685,1.151,.103,0x128b88);dot(depot,.184,.769,.817,.075,.054,gold);
 cube(depot,0,1.575,.992,2.88,.517,.098,0xffdc89);
 decal(depot,0,1.578,1.048,2.762,.443,tex(488,80,(g,w,h)=>{
   g.fillStyle='#19375a';g.fillRect(0,0,w,h);g.fillStyle='#fff2c6';g.font='900 67px Arial, sans-serif';g.textAlign='center';g.fillText('TINY TOWN',244,63,418)
 }));
 const loco=moving(trainRoot,p=>{
   cube(p,0,.713,0,2.293,.179,1.108,red);
   cube(p,-.648,1.228,0,.791,.93,.996,0x188ec9);
   cube(p,-.648,1.738,0,1.003,.147,1.144,red);
   cube(p,-.646,1.819,0,.857,.063,1.062,0xe02433);
   for(let s of sides){
     cube(p,-.664,1.339,s*.503,.579,.491,.029,gold);
     cube(p,-.664,1.339,s*.523,.457,.377,.018,navy);
     cube(p,-.662,1.339,s*.543,.041,.39,.016,cream)
   }
   for(let [x,r,w,c] of [[.4,.357,1.415,0x117abf],[.066,.378,.083,gold],[.734,.378,.083,gold],[1.064,.391,.135,navy],[1.157,.297,.068,red],[1.21,.166,.046,0xffdc76]]){
     cyl(p,x,1.077,0,r,w,c,12).rotation.z=pi/2
   }
   cyl(p,.782,1.532,0,.197,.426,navy,10,.123);cyl(p,.782,1.748,0,.245,.096,gold,12);
   cyl(p,.782,1.8,0,.169,.025,dark,10);
   cyl(p,.185,1.42,0,.114,.201,gold,8,.166);
   cube(p,1.218,.591,0,.236,.224,1.124,red).rotation.z=.451;
   for(let j=-2;j<=2;j++)cube(p,1.302,.596,j*.193,.091,.226,.069,gold).rotation.z=.45;
 });
 function wheels(p,a,r){
   for(let x of [-a,a])for(let s of sides){
      dot(p,x,.248+r,.424*s,r,.181,navy,10);
      dot(p,x,.248+r,.52*s,r*.747,.038,red,10);
      dot(p,x,.248+r,.553*s,r*.337,.035,gold,8)
   }
 }
 moving(loco,p=>wheels(p,.686,.281));
 const conrod=moving(loco,p=>{
    for(let s of sides){
      cube(p,0,.532,s*.587,1.388,.067,.048,cream);
      for(let x of [-.686,.686])dot(p,x,.532,s*.615,.06,.044,navy,7)
    }
 });
 const carriage=[loco];
 for(let j=0;j<3;j++){
   carriage.push(moving(trainRoot,p=>{
     let l=j?1.73:1.364,c=[navy,sea,red][j];
     cube(p,0,.678,0,l,.153,.997,navy);
     cube(p,.0,.884,0,l-.066,.387,.958,c);
     cube(p,0,1.075,0,l,.073,.981,gold);
     cube(p,l*.5+.168,.661,0,.565,.094,.22,navy);
     wheels(p,j?.519:.407,.222);
     if(!j){
       for(let k=0;k<7;k++)ell(p,.416*cos(k*2.3),1.132+.095*sin(k),.209*sin(k*2.3),.223,.173,.197,0x353554,6,4)
     }else{
       cube(p,0,1.335,0,l-.084,.484,.937,cream);
       cube(p,0,1.599,0,l+.074,.147,1.123,c);
       for(let s of sides)for(let k=-1;k<2;k++)cube(p,.488*k,1.32,s*.474,.378,.353,.036,navy);
       if(j===2){
         cube(p,-.165,1.751,0,.826,.214,.813,red);
         cube(p,-.165,1.901,0,.922,.111,.904,navy);
         for(let s of sides)cube(p,-.165,1.764,.416*s,.529,.138,.026,cream)
       }
     }
   }))
 }
 function instances(g,c,n,p){
  let m=new T.InstancedMesh(g,c,n);m.frustumCulled=false;m.instanceMatrix.setUsage(T.DynamicDrawUsage);p.add(m);return m
 }
 const puff=instances(new T.SphereGeometry(1,7,4),new T.MeshBasicMaterial({transparent:true,opacity:.61,depthWrite:false,color:0xfff4d3}),6,trainRoot);
 const pose=new T.Object3D();
 let localTime=0, whistleAt=-10, fedAt=-10, bonusRun=0;
 makeDetails.whistle=()=>{whistleAt=localTime};
 makeDetails.feed=()=>{fedAt=localTime};
 function tickTrain(t){
   let burst=t-whistleAt,boost=smooth(burst/.34)*(1-smooth((burst-2.66)/1.42));
   bonusRun+=4.85*boost*max(0,t-localTime);
   let dist=t*3.56+bonusRun,d=(dist+6.57)%loop;
   const offsets=[0,2.26,4.222,6.413];
   for(let j=0;j<4;j++)place(carriage[j],d-offsets[j]);
   conrod.position.set(.079*cos(dist/.281),-.079*sin(dist/.281),0);
   for(let i=0;i<6;i++){
     let a=(i+dist*1.292)%6/6;
     place(pose,d+.782-(3.5+boost*1.21)*a,1.908+(1.55+boost*1.65)*a);pose.position.z+=a*.321*sin(5*a+t*4);
     pose.scale.setScalar((.09+.26*a)*min(1,(1-a)*4)*(1+boost*.919));pose.updateMatrix();puff.setMatrixAt(i,pose.matrix)
   }
   puff.instanceMatrix.needsUpdate=true
 }
 // A tiny illuminated aquarium on the high bookcase.
 const tank=group(root,33.5,24,-43.1), swimmers=group(interior,33.5,24,-43.1);
 solid(33.5,25.6,-43.1,4.8,3.2,3);
 cube(tank,0,.153,0,4.8,.306,3,navy);
 cube(tank,0,.354,0,4.623,.12,2.86,0xfbd082);
 cube(tank,0,3.08,0,4.8,.24,3,navy);
 cube(tank,0,2.941,0,4.699,.078,2.904,flat(0x79e5ee));
 cube(tank,0,.263,0,4.816,.041,3.009,sea);
 for(let s of sides)for(let b of sides)cube(tank,s*2.31,1.586,b*1.41,.102,2.735,.095,0x20638c);
 const surf=tex(512,320,(g,w,h)=>{
   let b=g.createLinearGradient(0,0,0,h);['#88f8eb','#2cd7ec','#0e99bc','#185698','#163d75'].forEach((c,j)=>b.addColorStop(j/4,c));
   g.fillStyle=b;g.fillRect(0,0,w,h);
   for(let j=0;j<10;j++){
      let x=sin(j*6.7)*220+240;
      g.fillStyle='#cdfff822';g.beginPath();g.moveTo(x,0);g.lineTo(x+15+10*cos(j),0);g.lineTo(x-65,227);g.lineTo(x-147,266);g.fill()
   }
   for(let j=0;j<140;j++){
     g.fillStyle='#ebfff957';g.beginPath();g.arc((j*169)%w,(j*27+j*j)%h,1+.54*sin(j),0,tau);g.fill()
   }
   for(let j=0;j<8;j++){
     g.strokeStyle='#5fffff4d';g.lineWidth=2;g.beginPath();for(let x=0;x<=w;x+=3)g.lineTo(x,5+j*4+sin(x*.063+j*.38)*5);g.stroke()
   }
 });
 decal(tank,0,1.633,-1.381,4.526,2.612,surf,true);
 const glass=new T.MeshBasicMaterial({color:0x8bfbff,transparent:true,opacity:.136,depthWrite:false});
 cube(tank,0,1.614,0,4.604,2.41,2.816,glass);
 for(let s of sides){
   cube(tank,0,2.823,1.409,4.548,.037,.011,flat(0x9aeff2));
   for(let j=0;j<2;j++)cube(tank,s*(1.697+j*.253),2.383-.201*j,1.424,.068-.043*j,.572,.012,flat(0xeaffff)).rotation.z=-.362;
   for(let j=0;j<5;j++){
     let q=group(tank,s*(1.586+.077*j),.377,-.546+.087*j);
     q.rotation.z=(j-2)*.299*s;
     let h=.776+.837*sin(pi*j/5);
     shape(q,0,0,0,[[0,0],[-.13,h*.46],[.069,h*.84],[.03,h],[.21,h*.839],[.07,h*.4],[.1,0]],[0x00c4a7,0x77ed8d,0x16a372,0x6ed66e,0x22cea0][j])
   }
 }
 for(let j=0;j<36;j++){
   const x=2.028*sin(7.551*j),z=1.105*cos(5.72*j);
   ell(tank,x,.414,z,.14+.086*cos(j*6.76),.084+.073*sin(j)**2,.133,[0xe98969,0xf0d393,0x49b9bd,0xf6b27d,0xfff2b4,0x1888ae,0x596cba][j%7],6,4)
 }
 const loot=local(tank,-1.146,.392,.623,.314);
 cube(loot,0,.207,0,.872,.427,.587,oak);cube(loot,0,.434,0,.929,.078,.622,walnut);
 cube(loot,0,.219,.314,.15,.194,.07,gold);dot(loot,0,.232,.351,.042,.021,navy,6);
 for(let s of sides)cube(loot,s*.317,.218,.0,.071,.471,.637,gold);
 const lid=group(loot,0,.449,-.28);lid.rotation.x=-.697;cube(lid,0,.084,.265,.898,.17,.553,oak);
 for(let s of sides)cube(lid,s*.317,.086,.265,.076,.20,.571,gold);
 for(let j=0;j<5;j++)ell(loot,.298*sin(4*j),.48+.03*j,.135+.066*cos(j*4),.122,.082,.112,flat(j%3?gold:0xffe673),6,4);
 const shoal=[];
 for(let i=0;i<3;i++){
   let fish=group(swimmers),skin=[0xff7b12,0xffbd17,0xf2482e][i],fins=[0xff4b22,0xff5916,0xffaa28][i];
   fish.scale.setScalar([1,.735,.554][i]);
   let tail=moving(fish,p=>{
     shape(p,0,0,0,[[.08,0],[-.264,.258],[-.391,.295],[-.29,.026],[-.376,-.253],[-.253,-.222]],fins,.064);
     ell(p,-.01,0,0,.091,.086,.085,skin)
   });tail.position.x=-.352;
   moving(fish,p=>{
     for(let side of [0,1]){
       const arc=side===0?1.96:pi-1.96;
       let body=mesh(p,new T.SphereGeometry(1,14,side===0?6:4,0,tau,side===0?0:1.96,arc),side===0?skin:0xffeaad);
       body.scale.set(.496,.319,.233)
     }
     ell(p,-.257,.21,0,.212,.079,.078,fins).rotation.z=-.632;
     for(let s of sides){
       ell(p,s*.0,-.059,s*.218,.161,.076,.049,fins,8,5).rotation.z=.376;
       ell(p,.274,.048,.189*s,.118,.129,.062,cream,8,6);
       ell(p,.294,.05,.246*s,.07,.08,.029,dark,7,5);
       ell(p,.308,.081,.269*s,.022,.026,.014,0xffffff,5,4)
     }
     ell(p,.464,-.066,0,.054,.047,.075,coral,6,4);
   });shoal.push({fish,tail})
 }
 const foam=instances(new T.TorusGeometry(1,.135,4,9),new T.MeshBasicMaterial({color:0xcaffff,transparent:true,opacity:.79,depthWrite:false}),12,swimmers);
 const crumbs=instances(new T.OctahedronGeometry(1),new T.MeshBasicMaterial({color:0xffdb36}),11,swimmers);
 function swim(t){
   let elapsed=t-fedAt,feeding=smooth(elapsed/.94)*(1-smooth((elapsed-3.46)/1.064));
   crumbs.visible=elapsed<3.7;
   if(crumbs.visible){
      for(let j=0;j<11;j++){
        let age=elapsed-j*.167,alive=age>=0&&age<1.86;
        pose.position.set(.093+sin(j*2.73)*.237,2.769-.674*age,.218+sin(age+j)*.18);
        pose.scale.setScalar(alive?.053*min(1,(1.86-age)*3.9):.0001);
        pose.rotation.set(t*2+j,3*j,age*2);pose.updateMatrix();crumbs.setMatrixAt(j,pose.matrix)
      }
      crumbs.instanceMatrix.needsUpdate=true
   }
   for(let j=0;j<3;j++){
     const a=t*(.81+j*.17)+j*2.017,q=shoal[j],x=sin(a)*1.569,z=.085+cos(a)*.694;
     let feedX=j===1?.632:-.377,feedY=2.361-.434*j+.103*sin(t*6.57+j);
     q.fish.position.set(mix(x,feedX,feeding),mix(2.237-.472*j+.144*sin(a*2.37),feedY,feeding),mix(z,.342-.12*j,feeding));
     let turn=atan2(.694*sin(a),1.569*cos(a));
     q.fish.rotation.set(0,turn+feeding*delta((j===1?pi:0)-turn)+.069*sin(12*t+j),mix(.086*cos(a*2.37),.213,feeding));
     q.tail.rotation.y=.447*sin(t*13+j)
   }
   for(let i=0;i<12;i++){
     let t1=(i*.381+t*(.359+.021*(i%4)))%1;
     pose.position.set((i%3?-1.1:1.721)+.138*sin(i*7.41+9*t1),.857+t1*1.955,i%3?.752:.445);
     pose.rotation.set(0,0,0);pose.scale.setScalar((.036+.017*(i%4))*min(1,t1*14,(1-t1)*9));
     pose.updateMatrix();foam.setMatrixAt(i,pose.matrix)
   }
   foam.instanceMatrix.needsUpdate=true
 }
 // A child's crayon expedition plan, tacked to the wainscot by the door.
 const mapBase=local(root,-5.8,3.45,45.589,pi);mapBase.rotation.z=-.029;
 const treasureMap=tex(1024,640,(g,w,h)=>{
   let seed=4711;
   function rand(){return ((seed=Math.imul(seed,1664525)+1013904223>>>0)>>>0)/4294967296}
   const pen='#25416c', scarlet='#dc423b',surf='#388cd4',sun='#ffb927',grass='#389f79',wood='#b16a3d',salmon='#fb9366';
   g.fillStyle='#fff4d7';g.fillRect(0,0,w,h);
   g.lineCap=g.lineJoin='round';
   function seg(pts,c=pen,b=6,fill=null,shake=1.1){
      g.beginPath();g.strokeStyle=c;g.lineWidth=b;
      let a=pts[0];g.moveTo(...a);
      for(let j=1;j<pts.length;j++){
         const p=pts[j],n=Math.ceil(hypot(p[0]-a[0],p[1]-a[1])/11);
         for(let k=1;k<n;k++)g.lineTo(a[0]+(p[0]-a[0])*k/n+(rand()-.5)*shake*2,a[1]+(p[1]-a[1])*k/n+(rand()-.5)*shake*2);
         g.lineTo(...p);a=p
      }
      if(fill){g.closePath();g.fillStyle=fill;g.fill()}
      g.stroke()
   }
   function rect(x,y,d,h,c,f,b=5){seg([[x,y],[x+d,y],[x+d,y+h],[x,y+h],[x,y]],c,b,f)}
   function oval(x,y,r,c,f,b=5,h=r){
     let points=[];for(let j=0;j<=23;j++){let a=j/23*tau;points.push([x+r*cos(a)+(rand()-.5)*2,y+h*sin(a)+(rand()-.5)*2])}seg(points,c,b,f)
   }
   function wash(x,y,d,h,c){
     g.save();g.beginPath();g.rect(x,y,d,h);g.clip();for(let j=-h;j<d;j+=7)seg([[x+j,y],[x+j+h,y+h]],c,4+rand()*4,null,2.4);g.restore()
   }
   for(let y=24;y<h;y+=32)seg([[0,y],[w,y]],'#82bdd169',1.2,null,0);
   seg([[63,0],[63,h]],'#e820353a',3,null,0);
   const letters={A:'0603401346 0434',B:'0600304142330303 033345364606',C:'4130100105163645',D:'00062645311000',E:'40000646 0323',F:'060040 0323',G:'41301001051636454323',H:'0006 4046 0343',I:'0040 2026 0646',J:'004045361605',K:'0006 400346',L:'000646',M:'0600234046',N:'06004640',O:'010516364541301001',P:'06003041423303',R:'06003041423303 1346',S:'413010010213334445361605',T:'0040 2026',W:'0016233640',Y:'002340 2326'};
   function label(text,x,y,size,c=pen,stroke=.91){
      g.save();g.translate(x,y);g.scale(size/6,size/6);
      for(let i=0;i<text.length;i++){
         let a=letters[text[i]];if(!a)continue;
         g.save();g.translate(i*6.232+.19*rand(),.38*rand());g.rotate((rand()-.5)*.114);
         for(let line of a.split(' ')){
            const pts=line.match(/../g).map(k=>[+k[0]+(rand()-.5)*.198,+k[1]+(rand()-.5)*.163]);
            seg(pts,c,stroke,null,.061)
         }g.restore()
      }g.restore()
   }
   letters.U='000516364540';letters.A='062046 1434';letters.B='06003041423303 3344453606';
   label('OPERATION',128,39,42);label('COOKIE',570,34,47,scarlet,1.14);
   seg([[123,96],[443,98],[872,88]],sun,8);seg([[128,104],[463,100],[855,93]],salmon,3);
   wash(111,151,251,193,'#6fe7d67a');wash(370,242,259,119,'#ffd3486c');
   wash(643,133,275,241,'#ff8a573f');wash(112,363,326,194,'#c5a4ea4c');
   wash(637,394,272,164,'#56c6ea44');
   seg([[360,236],[356,141],[100,144],[101,563],[453,560],[448,366],[626,366],[629,568],[917,569],[930,122],[628,130],[632,234],[360,236]],pen,8);
   seg([[356,242],[357,263]],pen,8);seg([[356,333],[355,359],[101,359]],pen,8);
   seg([[633,231],[631,259]],pen,8);seg([[630,336],[631,385],[915,386]],pen,8);
   seg([[447,368],[353,359]],pen,8);
   label('BEDROOM',137,167,27);label('HALL',435,256,24);label('KITCHEN',668,155,27);
   label('LOUNGE',146,391,25);label('BATH',677,419,25);
   rect(135,233,132,67,pen,'#fff9e9');rect(169,236,95,61,surf,'#65c7e4');
   rect(138,242,23,45,pen,'#fffaf4',3);seg([[136,216],[135,320]],wood,12);seg([[267,227],[269,315]],wood,10);
   starPath(g,219,268,21,'#fff8ba');
   rect(157,447,146,62,pen,'#f69639');rect(147,486,166,37,pen,'#fcb843');
   for(let x of [139,304])rect(x,468,23,56,pen,'#f29544');
   rect(717,480,133,42,pen,'#f0f6ff');seg([[701,481],[862,481]],surf,11);
   for(let j=0;j<4;j++)oval(752+j*15,458-j%3*13,9+j,surf,'#deffff',3);
   oval(846,255,51,wood,'#ffce74',6);
   for(let j=0;j<8;j++)oval(847+32*sin(j*4.3),253+30*cos(j*3.37),5+rand()*3,'#733a27','#824831',3);
   g.save();g.setLineDash([11,17]);seg([[272,287],[308,309],[386,295],[432,326],[525,306],[592,328],[677,280],[715,242],[763,266]],scarlet,9,null,.3);g.restore();
   seg([[743,241],[765,267],[728,274]],scarlet,8);
   seg([[778,300],[826,341]],scarlet,15);seg([[824,297],[782,345]],scarlet,14);
   for(let j=0;j<3;j++){
     seg([[788+34*j,208],[771+37*j,188]],sun,7);
     starPath(g,937+j*17,35+j%2*32,12-j,sun)
   }
   // The cat is the only obstacle on the way to the kitchen.
   seg([[477,431],[489,391],[517,418],[557,415],[577,389],[587,442],[583,484],[531,504],[483,483],[477,431]],wood,6,'#ffbe65');
   for(let s of [-1,1]){
      oval(533+s*25,448,6,pen,pen,2,10);
      for(let j=-1;j<=1;j++)seg([[533+s*35,466+j*6],[533+s*65,464+j*12]],pen,3)
   }
   oval(532,465,7,scarlet,scarlet,2,5);label('SHHH',492,525,22,scarlet);
   for(let j=0;j<24000;j++){g.fillStyle=j%2?'#fff8d52d':'#905c2910';g.fillRect(rand()*w,rand()*h,1+rand()*2,2)}
 });
 cube(mapBase,.034,-.05,-.041,7.138,4.47,.037,0xbc965f);
 decal(mapBase,0,0,.009,7.1,4.438,treasureMap);
 for(let s of sides)for(let b of sides){
   let c=s===b?red:blue;
   dot(mapBase,s*3.342,b*1.962,.038,.109,.083,c);
   ell(mapBase,s*3.342,b*1.962,.136,.108,.108,.115,c);
   ell(mapBase,s*3.342-.028,b*1.962+.024,.23,.035,.036,.027,cream,6,4)
 }
 const sparkle=local(interior,-5.8,3.45,45.589,pi);sparkle.rotation.z=-.029;
 const mark=moving(sparkle,p=>{
   shape(p,0,0,0,[[0,.134],[.029,.032],[.109,0],[.027,-.028],[0,-.134],[-.029,-.032],[-.109,0],[-.028,.032]],flat(0xfffcce),.011)
 });mark.position.set(2.633,.746,.039);
 makeDetails.step=(t,dt)=>{
   tickMouse(t);tickTrain(t);swim(t);localTime=t;
   mark.scale.setScalar(.36+1.07*(.5+.5*cos(t*3))**2);mark.rotation.z=.244*sin(t*4)
 };
 makeDetails.step(0,0)
}

/* The original nursery used y=0. The main floor sits one storey below. */
const LOWER=-48, houseGroups={}, outdoorParts=[], blockedCells=new Map(), allSlabs=[];
function roundBox(p,x,y,z,w,h,d,c,r=.12){
 if(r<=0)return cube(p,x,y,z,w,h,d,c);
 const geo=new T.BoxGeometry(w,h,d,3,3,3),a=geo.attributes.position,n=geo.attributes.normal,b=[w/2,h/2,d/2],v=V(),k=V();r=min(r,...b)*.985;
 for(let i=0;i<a.count;i++){
   v.fromBufferAttribute(a,i);
   for(let j=0;j<3;j++){
     let s=Math.sign(v.getComponent(j));k.setComponent(j,s*(b[j]-r));
     v.setComponent(j,abs(v.getComponent(j))>b[j]*.7?s:0)
   }
   v.normalize();n.setXYZ(i,v.x,v.y,v.z);v.multiplyScalar(r).add(k);a.setXYZ(i,v.x,v.y,v.z)
 }
 return mesh(p,geo,c,x,y,z)
}
function houseSlab(x,y,z,w,h,d,kind='shell'){
 let s=solid(x,y,z,w,h,d);s.kind=kind;allSlabs.push(s);return s
}
function worldCell(x,z){return (Math.floor(x/12)+24)*50+Math.floor(z/12)+10}
function indexSurfaces(){
 for(const o of platforms){
  for(let j=Math.floor((o.x1-2)/12);j<=Math.floor((o.x2+2)/12);j++)
   for(let k=Math.floor((o.z1-2)/12);k<=Math.floor((o.z2+2)/12);k++){
     let key=(j+24)*50+k+10;if(!blockedCells.has(key))blockedCells.set(key,[]);
     blockedCells.get(key).push(o)
   }
 }
}
const emptyGround=[];
function nearbySurfaces(x,z){if(x>500)return uNearby(x,z);return blockedCells.get(worldCell(x,z))||emptyGround}
const stairY=z=>-clamp((z-76)/1.5,0,48);
function homeArea(p){if(p.x>5000)return laneName17(p);if(p.x>2650)return yardLabel11(p);if(p.x>500)return underMode===1?roomTitles[cellarCell(p)]:tubeNames[underMode];
 const {x,y,z}=p;
 if(z<46)return wingAt(p)>=0?wingInfo[wingAt(p)].name:'Pilot’s room';
 if(railRide)return 'Grand staircase';
 if(z<76&&y>=-1)return 'Upstairs gallery';
 if(abs(x)<14.6&&z>=76&&z<148&&y>=stairY(z)-1&&y<stairY(z)+9)return 'Grand staircase';
 if(x < -45)return z>110?'Living room':x < -82?'Bathroom':'Laundry';
 if(x>45)return z<146?'Kitchen':'Dining room';
 return 'Grand entry'
}
function homeBuild(){
 const shell=new T.Group(),yard=new T.Group(),bone=0xfff2d9,trim=0xfbe6bd,dark=0x74443a,maple=0xd68b51,navy=0x293952,doorGreen=0x15888a;
 let seed=1026;
 function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 const clip=(x,y,z,w,h,d)=>houseSlab(x,y,z,w,h,d);
 const groundMap=tex(1536,1536,(g,w,h)=>{
  const pw=96;
  for(let j=0;j<16;j++)for(let i=0;i<4;i++){
   let x=j*pw,y=i*512-((j%3)*172);
   g.fillStyle=['#eab078','#ecb57f','#efbd89','#f2bf88','#e7aa75'][rand()*5|0];g.fillRect(x,y,pw,512);
   g.fillStyle='#8f523876';g.fillRect(x,y,1.7,512);g.fillRect(x,y,96,1.5);
   g.fillStyle='#ffda9c';g.fillRect(x+2,y,2,512);
   for(let q=0;q<23;q++){let off=x+5+rand()*85;g.strokeStyle=q%3?'#ba633019':'#fffde734';g.lineWidth=.4+rand();g.beginPath();g.moveTo(off,y);g.bezierCurveTo(off+rand()*13-6,y+96,off+rand()*11-5,y+435,off,y+512);g.stroke()}
   if(rand()<.45){let u=x+40+rand()*28,v=y+56+rand()*350;for(let a=1;a<6;a++){g.beginPath();g.ellipse(u,v,2*a,5*a,0,0,tau);g.strokeStyle='#bc642c33';g.stroke()}}
  }
 });
 groundMap.wrapS=groundMap.wrapT=T.RepeatWrapping;groundMap.repeat.set(3.75,2.25);
 let floor=mesh(shell,new T.PlaneGeometry(300,180),new T.MeshLambertMaterial({map:groundMap}),0,-48,136);floor.rotation.x=-pi/2;
 const lightwall=0xffdbac,cloud=0x77c4ce;
 function panel(p,x,y,w,h,depth,c,dz=0){return cube(p,x,y,dz,w,h,depth,c)}
 function side(x,z,a,len,base,top,windows,c,doorCuts=[]){
  let g=group(shell,x,base,z);g.rotation.y=a;
  let H=top-base,l=-len/2,u=len/2;
  let all=[...windows,...doorCuts].sort((a,b)=>a[0]-b[0]);
  const span=(m,n)=>{
   if(n<=m)return;
   let ww=n-m;
   panel(g,(m+n)/2,H/2+.025,ww,H-.05,.48,c,-.24);
   panel(g,(m+n)/2,3.6,ww,7.2,.3,bone,.06);
   panel(g,(m+n)/2,.48,ww,1.08,.55,trim,.22);
   panel(g,(m+n)/2,7.4,ww,.74,.64,trim,.26);
   panel(g,(m+n)/2,7.85,ww,.23,.67,maple,.25);
   for(let r=m+2.6;r<n;r+=5.1)panel(g,r,3.9,.28,6.2,.42,trim,.2);
  };
  for(let [lo,hi,sill,lintel] of all){
   span(l,lo);
   const width=hi-lo,hh=lintel-sill,k=(hi+lo)/2;
   if(sill>0)panel(g,k,sill/2+.025,width,sill-.05,.48,c,-.24);
   if(H>lintel)panel(g,k,(lintel+H)/2,width,H-lintel,.48,c,-.24);
   for(let sx of [lo,hi])panel(g,sx,(lintel+sill)/2,1.2,hh,1.4,bone,.16);
   panel(g,k,lintel,width+2.6,1.41,1.7,bone,.28);
   panel(g,k,lintel+.9,width+3,.47,1.84,trim,.26);
   if(sill>0){
    const depth=z===46&&k===115&&base<0?2.04:base<0&&abs(x)>149&&x>0&&k>0?2.7:3.28;
    panel(g,k,sill,width+2.6,1,depth,bone,depth/2-.17);
    const cx=x+cos(a)*k+sin(a)*(depth/2-.17),cz=z-sin(a)*k+cos(a)*(depth/2-.17);
    const sideways=abs(sin(a))>.5;
    const makeLedge=(y,w,h,d)=>houseSlab(cx,y,cz,sideways?d:w,h,sideways?w:d,'ledge');
    makeLedge(base+sill,width+2.6,1,depth);
    const top=houseSlab(x+cos(a)*k+sin(a)*.26,base+lintel+.214,z-sin(a)*k+cos(a)*.26,sideways?1.84:width+3,1.84,sideways?width+3:1.84,'cornice');
    for(let j=1;j<Math.ceil(width/15);j++)panel(g,lo+j*width/Math.ceil(width/15),sill+hh*.5,.47,hh,.73,bone);
    panel(g,k,sill+hh*.65,width,.45,.87,bone);
    panel(g,k,3.6,width,7.2,.3,bone,.06);panel(g,k,7.4,width,.74,.64,trim,.26);
    panel(g,k,.48,width,1.08,.55,trim,.22);
    if(z===46&&k===115&&base<0)for(let j=0;j<3;j++)
     bird25(g,k-13+4.92*j,lintel-.4,.88,[7.5,11.44,8.97][j],j===1?1.76:1.43,[0xff6371,0xffca45,0x17b9c3][j],[-.67,.295,2.65][j]);
    // Painted roman shades and pull cords
    for(let j=0;j<4;j++)panel(g,k,lintel-1.12-.6*j,width-.72,.7,.78,j%2?0x47abc3:0x2787a8,.68-.065*j);
    panel(g,hi-1.8,lintel-5,.061,5,.08,navy,1.22);ball(g,hi-1.8,lintel-7.38,1.22,.24,0xffb322)
   }l=hi
  }
  span(l,u);
  for(let [yy,h,d,cc] of [[1.06,2.1,.53,bone],[2.17,.35,.78,trim],[.29,.65,.96,bone]])panel(g,0,H-yy,len,h,d,cc,.18)
 }
 // Front, kitchen, living room, hallway and atrium windows.
 side(0,226,pi,300,-48,-3,[[-122,-69,14,41],[67,122,14,41]],0xffd6a5);
 side(150,136,-pi/2,180,-48,-3,[[-40,-10,24,41],[28,71,18,41]],0xb3dfd3);
 side(-150,136,pi/2,180,-48,-3,[[-51,1,16,41],[43,76,23,41]],0x75bcae);
 side(0,46,0,300,-48,-3,[[-77,-52,21,41],[97,133,19,41]],0x7cc8cc);
 side(-150,61,pi/2,30,0,46,[[-11,11,9,37]],lightwall);
 side(150,61,-pi/2,30,0,46,[[-11,11,9,37]],lightwall);
 side(-45,151.08,pi/2,149.84,-3,46,[],0xeec194);
 side(45,151.08,-pi/2,149.84,-3,46,[],0xeec194);
 side(0,226,pi,90,-3,46,[[-33,33,13,40]],0xe4a473);
 for(let s of [-1,1]){
  side(s*97.555,76,pi,104.89,0,46,[],0xeac49c);
  cube(shell,s*97.575,-1.565,151,104.85,3.13,150,bone);
  clip(s*97.5,-1.5,151,105,3,150);
  clip(45.27*s,21.5,151,.54,49,150);
  clip(s*97.5,23,76.3,105,46,.6);
  // Rhythm of tall, gilded pilasters along the double-height space.
  for(let z of [78,128,176,223]){
   const x=s*43.26;cube(shell,x,-1,z,3,94,3,0xfff1ce);
   for(let [y,w,h,c] of [[-46,5,4,trim],[-43.6,5.44,.68,maple],[-42.9,4.2,.68,bone],[-3,4,1,goldTone()],[-1.9,4.6,1.3,bone],[43,5,2,bone],[41.5,4.5,.83,maple]])cube(shell,x,y,z,w,h,w,c);
   clip(x,-1,z,3.45,94,3.45)
  }
  for(let i=0;i<3;i++){
   const art=group(shell,s*44.86,20,102+i*48);art.rotation.y=-s*pi/2;
   const color=[0xde654e,0x44b89c,0x447abc][i];
   panel(art,0,0,22,27,1,maple);panel(art,0,0,20,25,.51,bone,.61);panel(art,0,0,18,23,.3,color,1.1);
   let decal=tex(288,368,(g,w,h)=>{
    g.fillStyle=['#f47c62','#61caba','#64abeb'][i];g.fillRect(0,0,w,h);g.fillStyle='#ffde75';g.beginPath();g.arc(165,115,69,0,tau);g.fill();
    for(let k=0;k<5;k++){g.fillStyle=['#738fa1','#479293','#297b74','#275467','#1b395b'][k];g.beginPath();g.moveTo(-30,h);for(let u=-30;u<375;u+=12)g.lineTo(u,174+40*k+46*sin(5*k+u*.014));g.lineTo(375,h);g.fill()}
    for(let j=0;j<11;j++)starPath(g,rand()*w,rand()*123,3+rand()*5,'#fffde3')
   });
   mesh(art,new T.PlaneGeometry(18,23),new T.MeshLambertMaterial({map:decal}),0,0,1.43)
  }
 }
 function goldTone(){return 0xffb646}
 cube(shell,0,46.2,61,300,.4,30,bone);
 cube(shell,0,46.2,151,90,.4,150,bone);
 for(let z of [82,129,176.15,222])cube(shell,0,45.23,z,90.26,1.6,3,0xb07651);
 // Back door with honey trim, kick plate, port glass and brass knob.
 const bd=group(shell,72,-48,46.4);
 panel(bd,0,17,18,34,1,doorGreen,.33);
 for(let s of [-1,1])panel(bd,9.52*s,17.4,1.3,35,2.2,bone,.48);
 panel(bd,0,34.58,20.39,1.36,2.22,bone,.58);
 for(let s of [-1,1]){
  panel(bd,s*4,7.2,7.1,11.4,.48,0x076b77,1.05);
  panel(bd,s*4,7.2,6.16,10.4,.4,doorGreen,1.4)
 }
 panel(bd,0,24,15,16,.54,bone,1.03);
 panel(bd,0,24,13.81,14.78,.55,0x95e4fb,1.12);
 for(let j=-1;j<2;j++)panel(bd,j*2.26,24,.31,15,.4,bone,1.55);
 panel(bd,0,24,14,.36,.47,bone,1.55);
 ball(bd,-7.25,15.5,1.95,.96,0xffb126);
 panel(bd,0,1.34,17,1.61,.31,0xde9a4e,1.36);
 clip(72,-31,46.9,18,34,1.8);
 function doormat(x,z,txt,ang){
  const art=tex(512,224,(g,w,h)=>{
   g.fillStyle='#ad6341';g.fillRect(0,0,w,h);g.strokeStyle='#713b34';g.lineWidth=10;g.strokeRect(15,15,482,194);g.fillStyle='#623932';g.textAlign='center';g.font='bold 66px sans-serif';g.fillText(txt,w/2,134);
   for(let i=0;i<12000;i++){g.fillStyle=rand()>.5?'#ffeaba29':'#34182527';g.fillRect(rand()*w,rand()*h,3,4)}
  });
  let m=mesh(shell,new T.PlaneGeometry(16,7),new T.MeshLambertMaterial({map:art}),x,-47.94,z);
  m.rotation.set(-pi/2,ang,0,'YXZ')
 }
 doormat(72,53,'BACK YARD',0);
 // Room boundaries, wider than the view frustum so fast toys cannot escape.
 clip(0,-48.55,136,300,1.1,180);
 clip(0,-.65,0,80,1.3,92);
 clip(0,46.44,90,300,.88,272);
 clip(0,-1,226.51,300,94,1.02);
 clip(0, -25,45.6,300,49,.8);
 for(let s of [-1,1]){clip(s*150.5,-1,136,1,94,180);clip(s*40.4,23,0,.8,46,92)}
 clip(0,23,-46.4,80,46,.8);
 galleryWalls((x,w,b)=>clip(x,(b+46)*.5,45.92,w,46-b,.55));
 // The gallery-side trim projects past the plaster. Keep the camera outside
 // the casings without putting a barrier across the open thresholds.
 for(let x of [-120,-68,10.9,54,113]){
   for(let s of [-1,1])clip(x+s*8.95,17,46.88,1.46,34,1.76);
   clip(x,34.8,46.86,19.8,1.6,1.75)
 }

   // New handrail top at 17.26 u. Match each stepped section and the turned caps.
   for(const s of [-1,1]){
    clip(s*29,8.63,75.51,32,17.26,1.76);
    for(const x of [13.05,29.11,44.5])clip(x*s,10.33,75.51,2.27,20.66,2.27);
    for(let j=0;j<24;j++)houseSlab(s*12.85,stairY(77.5+j*3)+8.1,77.5+j*3,1.76,18.2,3.01,'rail');
    for(let j of [8,16,23])houseSlab(s*12.82,(j===23?-48:-2*(j+1)+.94)+10.33,j===23?147.91:77.5+j*3,2.27,20.66,2.27,'rail')
   }
   // Landing return, jambs, planks, lintel and lever. Local axes face east.
   clip(0,-25.5,70.125,26,45,11.75);
   clip(13.425,-30.25,75.75,.85,35.5,15.6);
   for(const k of [-1,1])clip(13.89,-30.25,75.75+8.34*k,1.78,35.5,1.36);
   clip(13.885,-11.675,75.75,1.77,1.65,18.9);
   clip(14.56,-31.93,69.93,1.96,4.22,2.5)
 for(let j=0;j<23;j++){let top=-2*(j+1);houseSlab(0,(top-48)/2,77.5+3*j,25.6,top+48,3,'step')}
 houseGroups.shell=batch(shell,false,59);
 scene.add(houseGroups.shell);
 for(let [name,fn] of [['foyer',makeFoyer],['east',makeEast],['west',makeWest]]){
  const root=new T.Group();fn(root);let g=batch(root,false,54);scene.add(g);houseGroups[name]=g;
 }
 outsideHome(yard,rand);buildWings();
 // The kitchen and laundry windows face a yard below the upper storey.
 for(let [x,y,w,h] of [[-64.5,-17,25,20],[115,-18,36,22]]){
  const pane=landscape10.add(x,y,45.82,0,w,h,0,x,y+48.5);
  face8(houseGroups.shell,x,y,45.82,w+.1,h+.1,pane)
 }
}
let houseSky,skyDay,skyNight,hCars=[],gardenClouds=[],outDay=-1;
function outsideHome(dummy,rand){
 // A neighborhood around the side windows. Everything past the glass is scenery.
 const ground=0x80c550,road=0x647486,leaf=[0x4eaa62,0x229564,0x8cce51],roofs=[0xbd5a43,0xb84050,0x34609a,0x75517b],colors=[0xffc975,0xff9271,0x80cbbb,0xf7e0b6];
 for(let i=0;i<1110;i++)rand();
 houseSky=mesh(scene,new T.SphereGeometry(480,40,28),skyMat25());houseSky.renderOrder=8;
 let load=(sx,sz,angle,first,last,name)=>{
  const parent=group(scene,sx,-48.5,sz);parent.rotation.y=angle;let block=new T.Group();
  // Local +z looks away from the house.
  const pad=(x,y,z,w,d,c)=>cube(block,x,y,z,w,.3,d,c),vista25=[];
  let m=(first+last)/2,size=last-first;
  pad(m,-.2,76,size,152,ground);pad(m,.01,48,size,18,road);
  for(let s of [-1,1])pad(m,.09,48+s*10.8,size,3.3,0xffe9c6);
  for(let i=first;i<last;i+=11)pad(i,.26,48,4,.29,white);
  for(let j=first+4;j<last;j+=3.4){
   let h=4+rand()*.18;cube(block,j,h*.5,21,3.25,h,.7,0xfff1c6);
   cyl(block,j,h+.75,21,0,1.5,0xfff1c6,4,2.18).rotation.y=.785
  }
  for(let j=first+16;j<last;j+=39){
   let h=17+rand()*10,c=colors[~~(rand()*4)],roof=roofs[~~(rand()*4)];
   const g=group(block,j,0,78);
   cube(g,0,h*.5,0,29,h,23,c);
   let tri=new T.Shape();tri.moveTo(-14.5,h);tri.lineTo(0,h+10);tri.lineTo(14.5,h);
   mesh(g,new T.ExtrudeGeometry(tri,{bevelEnabled:false,depth:22.94}),c,0,0,-11.47);
   for(let s of [-1,1]){
    cube(g,s*7.85,h+4.95,0,19.43,1.74,27,roof).rotation.z=-s*.604;
    for(let y of [5,h-5]){cube(g,s*8,y,-11.6,7,6.8,.51,0xfff2cf);cube(g,s*8,y,-11.9,5.87,5.77,.34,flat(0xffe49e));cube(g,s*8,y,-12.17,.32,6,.36,white);cube(g,s*8,y,-12.17,6,.32,.36,white)}
   }
   cube(g,0,5,-11.8,5.4,10,.64,roof);
   cube(g,8,h+8,2,4,11,4,roof);
   let x=j+16,z=24+rand()*10;
   vista25.push([x,z,.248+.09*rand(),.26+.068*rand()]);rand();
   let hill=mesh(block,new T.SphereGeometry(1,9,5),lscape(rand()),j,0,127);hill.scale.set(47,21+rand()*41,42)
  }
  const b=batch(block);parent.add(b);forest25.skyline(parent,vista25);
  for(let k=0;k<2;k++){
   const g=new T.Group(),s=k?1:-1;cube(g,0,2,0,10,2.42,4.65,k?hot:blue);cube(g,0,3.87,0,6.6,2.12,4,ink);cube(g,0,4.96,0,6.6,.3,4,k?hot:blue);
   for(let side of [-1,1])for(let dir of [-1,1])cyl(g,dir*3.35,1.5,side*2.14,1.18,1,ink,10).rotation.x=pi/2;
   let car=batch(g);parent.add(car);hCars.push({car,first,size,s})
  }
  for(let j=first;j<last;j+=118)rand();
  outdoorParts.push({parent,sx,sz,angle,first,last,name})
 };
 function lscape(a){return a>.5?0x4d9995:0x589fb1}
 load(0,226,0,-300,300,'front');
 load(-150,136,-pi/2,-200,200,'west');
 load(150,136,pi/2,-200,200,'east');
 // Rear windows have their own isolated 3D yard.
}
const coneMovie=new T.Frustum(),screenView=new T.Matrix4(),paneTest=new T.Box3();
function houseDraw(t,elapsed){
 frameLight46(0);
 let p=camera.position;
 coneMovie.setFromProjectionMatrix(screenView.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
 const cut=(x,y,z,a,b,c)=>{paneTest.min.set(x,y,z);paneTest.max.set(a,b,c);return coneMovie.intersectsBox(paneTest)};
 // Span the full doorway reveal, including both sets of trim. Keep both
 // sides loaded when the camera is in the threshold, even looking sideways.
 const crossing=p.y> -1&&abs(p.z-46)<2.2&&abs(p.x-10.9)<10;
 let portal=crossing||cut(.95,-.6,44.6,20.85,35.7,47.9),inBed=p.z<46.1&&abs(p.x)<40.5,bedView=inBed||portal&&p.z<98&&p.y> -10&&abs(p.x)<77&&wingAt(p)===-1,main=(!inBed||portal)&&wingAt(p)===-1;
 drawWings(p,cut,t,elapsed);
 if(wingAt(p)>=0)main=wingInfo[wingAt(p)].doorVisible;
 
 const onFloor=p.z>45.5&&(p.y<0||abs(p.x)<46),wing=main&&onFloor&&p.y<35;
 const showEast=wing&&p.x> -91&&cut(45,-48,46,150,-3,226),showWest=wing&&p.x<91&&cut(-150,-48,46,-45,-3,226);
 const high=p.y>=0&&p.z<76.5&&abs(p.x)>46;
 houseGroups.bedLife.visible=houseGroups.toyDeck.visible=bedView;
 houseGroups.galleryTrim.visible=main&&p.y>=-3;
 houseGroups.hallPads.visible=main;
 drawSmallToys(p,main,bedView,showEast,showWest,high);
 for(let r of rides)if(r!==ride)r.obj.visible=ownsRide13(r.i)&&(r.obj.position.z>45?main:wingAt(r.obj.position)>=0?wingInfo[wingAt(r.obj.position)].shown:bedView);
 houseGroups.doorShade.visible=!bedView&&portal&&wingAt(p)===-1;
 if(!bedView)makeRoom.exterior.visible=false;
 houseGroups.bed.visible=!frames||bedView;
 houseGroups.foyer.visible=main&&cut(-150,-48,45,150,46,227);houseGroups.west.visible=showWest;
 houseGroups.east.visible=showEast;
 houseGroups.shell.visible=main;
 houseSky.position.copy(p);houseSky.visible=main||showYard;
 if(night!==outDay){houseSky.material.uniforms.dusk.value=+night;outDay=night}
 for(let {parent,sx,sz,name} of outdoorParts){
  let east=name==='east'||name==='west',front=name==='front';
  if(east)paneTest.min.set(sx-1,-47,46),paneTest.max.set(sx+1,45,226);
  else if(front)paneTest.min.set(-150,-47,225),paneTest.max.set(150,46,227);
  else paneTest.min.set(sx-48,-47,45),paneTest.max.set(sx+48,-3,47);
  parent.visible=main&&(front?!high:east?(name==='east'?p.x>-65:p.x<65):p.y<0&&abs(p.x-sx)<143)&&coneMovie.intersectsBox(paneTest)
 }
 for(let {car,first,size,s} of hCars)car.position.set(first+((s*10*t%size+size+(s===1?size*.54:size*.32))%size),0,48+s*4);
 for(let [q,j] of gardenClouds)q.position.x=j+35*sin(t*.056+j);
 makeFoyer.step?.(t,elapsed);makeWest.step?.(t,elapsed);makeEast.step?.(t,elapsed)
}

// At long distances the patrol uses a few instanced shapes. Keep AI and collisions live.
let patrolLOD;
function patrolAtDistance(){
 const list={};
 for(const t of ['duck','rex','bot','saucer']){
   const g=new T.Group(),orb=(x,y,z,a,b,c,col)=>mesh(g,new T.SphereGeometry(1,7,5),col,x,y,z).scale.set(a,b,c);
   if(t==='duck'){
     orb(0,.56,0,.78,.56,.89,0xffcd18);orb(0,1.08,.33,.5,.5,.5,0xffd622);
     cube(g,0,.95,.83,.68,.15,.45,0xff6912)
   }else if(t==='bot'){
     cube(g,0,1.05,0,1.08,1.57,.84,blue);cube(g,0,1.59,0,1.47,.77,1.16,hot);cube(g,0,1.59,.57,1.14,.47,.15,ink);
     for(let a of [-1,1])cube(g,a*.36,.18,.04,.57,.34,.83,ink)
   }else if(t==='rex'){
     orb(0,1,-.1,.74,.89,1,0x63b944);orb(0,1.93,.37,1,.76,.88,0x78c642);
     cube(g,0,1.63,1.02,1.43,.24,.53,white)
   }else{
     cyl(g,0,.54,0,1.27,.39,0x7d55b6,10);orb(0,.81,0,.68,.71,.68,aqua);cyl(g,0,.37,0,1.07,.18,hot,10)
   }
   const q=batch(g).children[0],pool=new T.InstancedMesh(q.geometry,q.material,80);
   scene.add(pool);pool.frustumCulled=false;list[t]=pool
 }
 return list
}
function drawSmallToys(p,main,bed,east,west,high){
 patrolLOD??=patrolAtDistance();
 for(const m of Object.values(patrolLOD))m.count=0;
 for(let o of toys){
   const m=o.obj,a=m.position,n=p.distanceToSquared(a);
   let show=o.state!==2&&!(peek&&o.brain)&&n<(o.h>=5?26400:a.z>150&&abs(a.x)<45?20100:11900);
   if(show&&n>256){
     show=a.z<45.7?(wingAt(a)>=0?wingInfo[wingAt(a)].shown:bed):main;
     if(a.y< -3&&((high&&n>1100)||(a.x>46&&!east||a.x< -46&&!west)&&n>1600))show=false;
     if(a.y>=0&&a.z>46&&a.z<=76&&p.y< -3&&abs(a.x)>46)show=false
   }
   if(show&&o.brain&&!o.state&&n>2401){
     const l=patrolLOD[o.type];
     m.updateMatrix();l.setMatrixAt(l.count++,m.matrix);show=false
   }
   m.visible=show
 }
 for(const m of Object.values(patrolLOD)){m.visible=m.count>0;if(m.visible)m.instanceMatrix.needsUpdate=true}
}

/* The gallery and grand staircase. All surfaces are in house coordinates. */

// Folded houseplant leaves. The back faces have a lighter green bounce,
// a darker flank and a scalloped lip. The stripe runs down the centre rib.

// June's folded birds. One has found its way into Crumb's collection.
function bird25(g,x,top,z,span,size,tint,heading){
 const flight=group(g,x,top-span,z);flight.rotation.y=heading;flight.scale.setScalar(size);
 const paper=new T.Color(tint),buff=new T.Color(0xffedbe);
 const p=[],col=[];
 function fold(a,b,c,tone){
  for(let back=0;back<2;back++){
   p.push(...a,...(back?c:b),...(back?b:c));
   let ink=paper.clone().lerp(buff,back?.28:0).multiplyScalar(tone);
   for(let j=0;j<3;j++)col.push(ink.r,ink.g,ink.b)
  }
 }
 const tail=[-1.17,.8,0],chin=[.39,.27,0],crest=[0,.51,0],toe=[0,0,0],head=[.94,1.11,0];
 for(let s of [-1,1]){
  const flank=[.24,.18,.141*s],hip=[-.338,.17,.135*s],brow=[.772,1.085,.088*s],tip=[-.48,.75,1.14*s],mid=[-.076,.58,.75*s];
  fold(hip,flank,toe,.82);
  fold(hip,flank,crest,1.14);
  fold(hip,crest,tail,.91);
  fold(flank,crest,head,.81);
  fold(flank,head,brow,1.23);
  fold(brow,head,[1.163,.832,0],.76);
  fold(hip,flank,mid,1.21);
  fold(hip,mid,tip,.74);
  fold(tip,mid,flank,.97);
 }
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.Float32BufferAttribute(p,3));
 geo.setAttribute('color',new T.Float32BufferAttribute(col,3));geo.computeVertexNormals();
 mesh(flight,geo,0xffffff);
 const h=span-size*.442;
 cyl(g,x,top-h*.5,z,.028,h,0xcd8d52,5);
 cyl(g,x,top-.37,z,.12,.21,0xf7a82b,8,.179);
 cyl(g,x,top-h+.24,z,.121,.35,0xffce55,8,.073)
}

function frond25(parent,x,y,z,width,len,tint,k,small=false){
 const n=small?4:7,sides=small?[-1,0,1]:[-1,-.06,0,.06,1],p=[],col=[],ix=[];
 const base=new T.Color(tint),vein=new T.Color(0xc1db54);
 const bend=.23+.087*cos(k*4.73);
 for(let face=0;face<2;face++){
  for(let j=0;j<=n;j++){
   let v=j/n,q=sin(pi*v),half=width*(.018+q**.72*(1.12-.39*v));
   for(let l=0;l<sides.length;l++){
    let u=sides[l],a=p.length/3,h=abs(u),s=h*(.12*sin(k+8*v)+.156*cos(k*2+v*pi));
    p.push(half*u*(1+s)+.1*width*sin(v*pi*2+k)*q, len*(v-bend*.6*v*v*v+.05*h*q),
       len*bend*v*v+half*(.12*h+.14*h*h+.11*u*sin(v*4.5+k)));
    let c=base.clone().multiplyScalar((.53+.73*v+.12*u)*(face?.79:1));
    if(!h)c.lerp(vein,small?.29:.56);
    col.push(c.r,c.g,c.b);
    if(j&&l){
     let b=a-sides.length;
     if(face)ix.push(b-1,a,b,b-1,a-1,a);else ix.push(b-1,b,a,b-1,a,a-1)
    }
   }
  }
 }
 let geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.Float32BufferAttribute(p,3));
 geo.setAttribute('color',new T.Float32BufferAttribute(col,3));
 geo.setIndex(ix);geo.computeVertexNormals();
 return mesh(parent,geo,0xffffff,x,y,z)
}
function canopy25(g,x,y,z,w,h,d,c){
 const rnd=seed8((x*38776+z*3597)|0),geo=new T.SphereGeometry(1,14,10),p=geo.attributes.position,colors=[];
 for(let j=0;j<p.count;j++){
  const a=p.getX(j),b=p.getY(j),e=p.getZ(j);
  const k=.83+.14*sin(a*7+b*5)*cos(e*7+b*7)+.06*sin(9*e-5*a);
  p.setXYZ(j,a*w*k,b*h*k,e*d*k);
  const tint=new T.Color(c).multiplyScalar((.8+.36*b)*(.7+.3*k));
  colors.push(tint.r,tint.g,tint.b)
 }
 geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.computeVertexNormals();
 mesh(g,geo,0xffffff,x,y,z);
 for(let j=0;j<19;j++){
  const t=j*2.4,f=.23-rnd()*1.21,k=.77*sqrt(1-f*f),r=.83+rnd()*.42;
  const m=frond25(g,x+w*k*cos(t),y+h*f*.8,z+d*k*sin(t),r*.78,r*2.48,j%4?c:0x9ed347,j,true);
  m.rotation.set(1.71-.81*f,pi/2-t,(rnd()-.5)*1.33,'YXZ')
 }
}

function makeFoyer(root){
 const T=THREE,P=Math.PI,Q=P*2,cs=Math.cos,sn=Math.sin;
 const cream=0xffedca,ivory=0xfff7da,warm=0xfcd49c,oak=0xcb7446,wood=0x965033,walnut=0x662f32,dark=0x492d40,burgundy=0x851c39,ruby=0xc32b40,rose=0xf14f4f,gold=0xffbd49,brass=0xbb6833,gilt=0xffdf7b,blue=0x1d4266,teal=0x167278,sea=0x3aab9e,glow=flat(0xffefaa),opal=flat(0xfffbdc);
 const G=(p,x=0,y=0,z=0,a=0)=>{const g=group(p,x,y,z);g.rotation.y=a;return g},B=cube,R=roundBox;
 const sheet=(p,x,y,z,w,h,c)=>mesh(p,new T.PlaneGeometry(w,h),c,x,y,z);
 function rug(p,x,y,z,w,d,c){const q=sheet(p,x,y,z,w,d,c);q.rotation.x=-P/2;return q}
 function oval(p,x,y,z,w,h,d,c,n=10){const m=mesh(p,new T.SphereGeometry(1,n,Math.min(12,Math.max(5,n/2|0))),c,x,y,z);m.scale.set(w,h,d);return m}
 function line(p,a,b,r,c,n=8,rb=r){
   const u=V(...a),v=V(...b).sub(u),m=cyl(p,...u.clone().addScaledVector(v,.5).toArray(),rb,v.length(),c,n,r);m.quaternion.setFromUnitVectors(V(0,1,0),v.normalize());return m
 }
 function tor(p,x,y,z,rad,t,c,horizontal=true,n=24){let q=mesh(p,new T.TorusGeometry(rad,t,5,n),c,x,y,z);if(horizontal)q.rotation.x=P/2;return q}
 function disc(p,x,y,z,r,c,seg=24){return mesh(p,new T.CircleGeometry(r,seg),c,x,y,z)}
 function art(w,h,fn,repeat=1,lit=false){
   const map=tex(w,h,g=>fn(g,w,h));
   if(repeat>1){map.wrapS=T.RepeatWrapping;map.repeat.x=repeat}
   return lit?new T.MeshBasicMaterial({map}):new T.MeshLambertMaterial({map})
 }
 function rect(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
 function circle(g,x,y,r,c,h=r){g.fillStyle=c;g.beginPath();g.ellipse(x,y,r,h,0,0,Q);g.fill()}
 function polygon(g,col,pts){
   g.beginPath();g.moveTo(...pts[0]);for(let i=1;i<pts.length;i++)g.lineTo(...pts[i]);g.closePath();g.fillStyle=col;g.fill()
 }
 function star(g,x,y,r,c,n=4){
   polygon(g,c,Array.from({length:n*2},(_,i)=>[x+cs(P*i/n)*r*(i%2?.42:1),y+sn(P*i/n)*r*(i%2?.42:1)]))
 }
 function letters(g,x,y,t,size,c,w){g.fillStyle=c;g.font='900 '+size+'px Arial,sans-serif';g.textAlign='center';g.fillText(t,x,y,w)}
 function gradient(g,h,a,b){const c=g.createLinearGradient(0,0,0,h);c.addColorStop(0,a);c.addColorStop(1,b);return c}
 // Honey parquet and woven runners with a compass rose.
 const parquet=art(1024,1024,(g,w,h)=>{
  rect(g,0,0,w,h,'#a35d36');
  for(let j=0;j<12;j++)for(let i=-1;i<5;i++){
    const x=256*i+(j%3)*80,y=j*h/12,col=['#ec9657','#e89954','#f7b56f','#efa55b','#f6af68'][(113+3*j+i)%5];
    rect(g,x+1,y+1,254,h/12-2,col);rect(g,x+2,y+1,253,2,'#ffd48e');
    for(let k=0;k<14;k++)rect(g,x+(j*41+k*17)%95,y+5+k*5,88+sn(i+j+k)*47,1.6,k%3?'#f8d57f51':'#a5573436')
  }
 },9);
 const runner=art(512,512,(g,w,h)=>{
   rect(g,0,0,w,h,'#b52240');
   for(let s of [-1,1]){
     g.save();g.translate(0,s>0?h:0);g.scale(1,-s);
     for(let [y,t,c] of [[0,64,'#711d34'],[4,12,'#e78537'],[27,25,'#e0433e'],[59,5,'#ffce61'],[77,5,'#ed5846']])rect(g,0,y,w,t,c);
     for(let i=0;i<8;i++)star(g,32+i*64,39,17,'#ffda79');
     g.restore()
   }
   star(g,256,256,157,'#8d1639',8);star(g,256,256,141,'#e44644',8);
   star(g,256,256,104,'#f39138');star(g,256,256,85,'#ffdf80');star(g,256,256,48,'#b52240',8);
   for(let x of [0,512])star(g,x,256,113,'#f04549');
   for(let i=0;i<512;i+=5)rect(g,i,0,1,h,'#8b142524')
 },18);
 const wallpaper=art(512,512,(g,w,h)=>{
   rect(g,0,0,w,h,gradient(g,h,'#268e99','#65c1bc'));
   for(let i=0;i<5;i++)rect(g,w*i/5,0,51,h,'#9cffee1a');
   for(let i=0;i<5;i++)for(let j=0;j<5;j++)star(g,(i+.25+(j%2)/2)*w/5,(j+.5)*h/5,12,'#f6efab80')
 },8);
 // Main gallery. Stop the upper wall and wainscot short of the pilot's doorway.
 B(root,0,-1.58,61,300,2.84,30,oak);
 solid(0,-1.5,61,300,3,30);
 rug(root,0,0,61,300,30,parquet);
 rug(root,0,.023,61.75,290,14,runner);
 function panel(x,w,low){
   const h=46-low;
   B(root,x,low+h/2,46.125,w,h,.11,sea);
   sheet(root,x,low+h/2,46.279,w,h,wallpaper);
   if(low===0){
     B(root,x,4.06,46.32,w,8.12,.42,warm);
     const n=Math.ceil(w/5.6);
     for(let i=0;i<n;i++){
       let xx=x-w/2+(i+.5)*w/n;
       B(root,xx,4.06,46.55,w/n-.09,7.76,.22,cream);
       B(root,xx,4.417,46.669,w/n*.779,5.583,.114,0xf0d29a);
       B(root,xx,4.417,46.713,w/n*.695,5.157,.147,ivory);
       if(i%3===1)label11(root,15,xx,4.41,46.834,w/n*.55,w/n*.55)
     }
     B(root,x,.61,46.65,w,1.22,.56,oak);B(root,x,8.08,46.68,w,.86,.73,ivory);
     B(root,x,8.57,46.63,w,.2,.58,gold)
   }
 }
 galleryWalls(panel);gallery11(root);
 for(const [y,w,h,c] of [[44.1,.72,.47,gold],[44.62,1.03,.75,warm],[45.49,1.61,1.02,cream]])B(root,0,y,46.1+w/2,300,h,w*.93,c);
 // Painted casings and recessed panels.
 function casing(p,w,h,t=1.3){
   for(let s of [-1,1]){
     R(p,s*(w/2+t/2-.071),h/2,.69,t,h,1.52,cream,.15);
     B(p,s*(w/2+t*.6),h/2,1.48,.26,h,.17,warm);
     R(p,s*(w/2+t/2),1.1,.74,t+.48,2.2,1.79,ivory,.12)
   }
   R(p,0,h+.57,.7,w+t*2+.6,1.42,1.62,cream,.18);
   R(p,0,h+1.39,.84,w+t*2+1.16,.52,1.86,warm,.14)
 }
 function doors(x,name,col){
   const d=G(root,x,0,46.15);
   casing(d,16.6,34);
   if(x===-18){
     R(d,0,17,.56,16.64,33.96,.8,col,.22);
     for(let k of [-1,1])for(let v of [7.67,25.36]){
       B(d,3.92*k,v,.99,6.68,12.98,.33,warm);
       R(d,3.92*k,v,1.18,6.04,12.33,.32,col,.12)
     }
     R(d,5.88,16.54,1.2,2.13,3.76,.62,brass,.16);
     line(d,[5.88,16.57,1.48],[5.88,16.57,2.28],.59,gold);
     oval(d,5.88,16.57,2.54,1.04,1.04,.88,gold,14);
     oval(d,5.61,16.94,3.28,.29,.25,.13,ivory);
   }
 }
 for(let doorInfo of [[-120,'Observatory',blue],[-68,'Music Room',0xa24457],[-18,'Studio',0xe38339],[10.9,'Pilot Room',0],[54,'Library',0x396c61],[113,'Nursery',0xe07774]])doors(...doorInfo);
 function seascape(id){
  return art(512,384,(g,w,h)=>{
    const night=id===1;
    rect(g,0,0,w,h,gradient(g,270,night?'#262454':id===2?'#f96852':'#2f9fd9',night?'#a982bd':'#ffdb8c'));
    circle(g,id===2?160:344,121,63,night?'#fffed2':'#fff0a1');
    for(let i=0;i<15;i++)star(g,17+(i*151)%488,15+(i*51)%125,6,'#fff1bc');
    for(let y=0;y<3;y++){
      const pts=[[0,326]];
      for(let i=0;i<9;i++)pts.push([i*68,140+42*y+51*sn(i*1.74+id+y*.9)]);
      pts.push([512,326]);polygon(g,['#825f8b','#4d6792','#227482'][y],pts)
    }
    rect(g,0,238,w,146,gradient(g,390,'#217eaa','#49c1bd'));
    for(let i=0;i<24;i++)rect(g,(i*93)%512,244+(i*17)%128,22+17*sn(i),4,'#cffff8ac');
    const x=id===2?338:166;
    polygon(g,'#663249',[[x-81,286],[x+93,286],[x+67,317],[x-56,317]]);
    rect(g,x-68,295,142,6,'#ff8831');rect(g,x,118,5,177,'#783840');
    polygon(g,'#fff1d5',[[x-5,130],[x-78,273],[x-5,273]]);polygon(g,'#fffcd1',[[x+14,163],[x+66,274],[x+14,274]]);
    polygon(g,'#ff6940',[[x+4,118],[x+52,128],[x+4,142]])
  })
 }
 const prints=[0,1,2].map(seascape);
 function frame(p,x,y,z,w,h,artwork){
   B(p,x,y,z,w+1.81,h+1.81,.57,walnut);
   B(p,x,y,z+.29,w+1.43,h+1.43,.36,gold);
   B(p,x,y,z+.49,w+.91,h+.91,.23,ivory);
   sheet(p,x,y,z+.75,w,h,artwork)
 }
 for(let [x,i] of [[-95,0],[-43,1],[32,2],[83,0],[137,1]])frame(root,x,24.3,46.45,16.48,12.36,prints[i]);
 function sconces(p,x,y,z){
   label11(p,2,x,y+2.81,z-.177,17.923,19.764);
   R(p,x,y,z,2.94,5.16,.56,walnut,.23);B(p,x,y,z+.38,2.52,4.64,.32,gold);
   line(p,[x,y-.86,z+.4],[x,y-.86,z+2.65],.26,brass);
   line(p,[x,y-.86,z+2.66],[x,y+1,z+2.66],.31,gold);
   cyl(p,x,y+2.25,z+2.66,1.33,3.75,glow,10,2.38);
   cyl(p,x,y+.38,z+2.66,2.43,.22,gold,10);cyl(p,x,y+4.1,z+2.66,1.37,.23,gold,10)
 }
 for(let x of [-141,-82,-32,-4.54,23.17,69,97,126.1])sconces(root,x,24,46.8);
 // Gallery medallions on the inner walls and a framed triptych downstairs.
 for(let s of [-1,1]){
   const inner=G(root,97.5*s,0,75.88,P);
   for(let x of [-36,-12,12,36]){
     R(inner,x,25.08,.23,17.58,25.8,.41,warm,.19);
     B(inner,x,25.08,.48,16.61,24.9,.18,cream);
     B(inner,x,25.08,.61,15.96,24.19,.14,0xf1c898);
     const u=G(inner,x,25.31,.83);
     disc(u,0,0,.03,7.69,wood,32);disc(u,0,0,.13,7.39,gold,32);disc(u,0,0,.24,6.58,blue,32);
     tor(u,0,0,.39,6.12,.19,gilt,false);
     for(let k=0;k<8;k++){
       const a=k*P/4;
       const petal=oval(u,3.21*cs(a),3.21*sn(a),.47,2.24,.87,.33,k%2?0x54c3b9:gold,8);
       petal.rotation.z=a
     }
     oval(u,0,0,.56,1.7,1.7,.65,rose);
     oval(u,0,0,1,1.04,1.04,.33,gold)
   }
   for(let x of [-24,0,24])sconces(inner,x,23.82,.64)
 }
 for(let i=-1;i<=1;i++)frame(root,i*29,-23.17,46.51,22.42,16.81,prints[i+1]);
 // Balconies, fluted newel posts and the walnut stringers of the central stair.
 const rise=2/3,slope=Math.atan(rise),length=Math.hypot(48,72);
 function makeStair32(root){
 function sloped(x,y,z,w,h,len,c){
   const a=B(root,x,y,z,w,h,len,c);a.rotation.x=slope;return a
 }
 function spindle(x,y,z,h){
   if(approvedLayout32)h+=6.2;
   B(root,x,y+h*.5,z,.53,h,.53,ivory);
   for(let v of [1.46,h-1.69]){
     B(root,x,y+v,z,.85,.55,.85,warm);
     B(root,x,y+v+.28,z,.73,.19,.73,brass)
   }
   cyl(root,x,y+h*.5,z,.6,1.37,cream,6,.31)
 }
 function post(x,y,z){
   const lift32=approvedLayout32?6.2:0;
   R(root,x,y+5.68+lift32/2,z,1.69,11.38+lift32,1.69,wood,.16);
   if(approvedLayout32){
    for(const sign of [-1,1]){
     R(root,x,y+8.76,z+sign*.837,.82,11.34,.084,walnut,.039);
     R(root,x,y+8.76,z+sign*.887,.59,11.04,.059,oak,.027);
     R(root,x+sign*.837,y+8.76,z,.084,11.34,.82,walnut,.039);
     R(root,x+sign*.887,y+8.76,z,.059,11.04,.59,oak,.027)
    }
   }
   for(let [a,w,h,c] of [[.8,2.31,1.6,walnut],[1.67,2.23,.39,gold],[9.61,1.86,.28,brass],[11,2.31,1.04,walnut],[11.54,2.26,.29,gold]])B(root,x,y+a+(a>2?lift32:0),z,w,h,w,c);
   oval(root,x,y+12.59+lift32,z,1.27,1.4,1.27,oak,approvedLayout32?18:12);
   oval(root,x,y+13.9+lift32,z,.47,.57,.47,gold)
 }
 for(let s of [-1,1]){
   for(let x of [13.05,29.11,44.5])post(s*x,0,75.51);
   if(approvedLayout32){
    for(const [a,b] of [[13.05,29.11],[29.11,44.5]])for(let i=1;i<7;i++)spindle((a+(b-a)*i/7)*s,.42,75.5,9.92)
   }else for(let i=1;i<12;i++)if(i!==6)spindle((13.08+i*2.66)*s,.42,75.5,9.92);
   B(root,s*29,.44,75.51,31.94,.88,1.46,wood);
   R(root,s*29,10.44+(approvedLayout32?6.2:0),75.51,32,1.24,1.66,walnut,.28);
   B(root,s*29,9.9+(approvedLayout32?6.2:0),75.51,32,.22,1.75,gold);
   B(root,s*29,10.84+(approvedLayout32?6.2:0),75.51,32,.39,1.765,oak);
   B(root,s*29,-.64,76,32,1.11,.59,warm);
   B(root,s*29,-2.31,76,32,.64,.48,wood)
 }
 for(let i=0;i<24;i++){
   const z=77.5+3*i,top=-2*(i+1);
   if(i<23){
     // The new continuous flank carries the plaster, leaving one riser per step.
     if(approvedLayout32)B(root,0,top-1.19,z,25.89,1.98,3,0xfcd8aa);
     else B(root,0,(-48+top-.38)/2,z,26,48+top-.38,3,0xfcd8aa);
     B(root,0,top-.345,z-.036,26.51,.43,3.04,wood);
     B(root,0,top-.09,z-.015,26.73,.18,3.009,oak)
   }
   for(let s of [-1,1]){
     const x=12.82*s;
     if(i===23)post(x,-48,147.91);
     else if(i!==0&&i%8===0)post(x,top+.94,z);
     else if(approvedLayout32){
      // Two balusters per tread, based on the slope of the walnut stringer.
      for(let k of [-1,1])spindle(x,top+1-k*.5,z+k*.75,10.46)
     }else spindle(x,top,z,11.22)
   }
 }
 for(let s of [-1,1]){
   sloped(s*12.84,-24.11,112,1.74,1.75,length+.37,wood);
   sloped(s*12.84,-13.84+(approvedLayout32?6.2:0),112,1.63,1.21,length+.89,walnut);
   sloped(s*12.84,-13.34+(approvedLayout32?6.2:0),112.2,1.72,.37,length+.56,oak);
   sloped(s*12.84,-14.32+(approvedLayout32?6.2:0),111.68,1.76,.24,length+.6,gold);
   sloped(s*13.03,-27.35,111.2,.27,.46,length-4.85,brass);
   if(approvedLayout32){
    // The skirting ends at the casing instead of at the middle of the doorway.
    const strip32=(a,b)=>{
      B(root,s*12.91,-47.11,(a+b)/2,.64,1.76,b-a,wood);
      B(root,s*13.024,-46.19,(a+b)/2,.48,.18,b-a,oak)
    };
    if(s>0){strip32(64.125,66.91);strip32(84.59,143.76)}
    else strip32(64.125,143.76)
   }else B(root,s*12.91,-47.11,109.92,.64,1.76,67.68,wood)
 }
 sloped(0,-24.03,112,16.96,.16,length,ruby);
 for(let s of [-1,1]){
   sloped(s*7.81,-23.923,112.05,1.29,.041,length,burgundy);
   sloped(s*7.87,-23.85,112.05,.22,.06,length,gold);
   sloped(s*6.87,-23.824,112.04,.28,.04,length,gilt);
   for(let i=0;i<24;i++){
     const z=77.5+i*3;
     B(root,s*7.51,-i*2-.89,z+.054,.47,.073,.47,gold).rotation.set(slope,.78,0,'XYZ')
   }
 }
 // Riveted cellar door tucked below the stairs.
 if(approvedLayout32){
  // The 35.5-unit planked door moves uphill so the far corner clears the
  // stringer. Carry the plaster under the landing, leaving the rear hall open.
  B(root,0,-25.5,70.125,26,45,11.75,0xfcd8aa);
  B(root,0,-47.11,64.042,26.46,1.76,.34,wood);
  B(root,0,-46.19,64.024,26.53,.18,.43,oak);
  B(root,0,-3.64,64.03,26.48,1.32,.52,warm);
  B(root,0,-4.29,63.85,26.28,.21,.5,ivory);
  for(let a of [-1,1]){
    // One plaster skin from the landing through to the toe of the stair.
    // Separate riser solids otherwise leave bright vertical seams on the flank.
    const wall=new T.BufferGeometry(),face=13.044*a;
    wall.setAttribute('position',new T.Float32BufferAttribute([
      face,-48,64.125, face,-3.22,64.125, face,-3.22,75.93,
      face,-48,75.93, face,-.47,75.93, face,-48,147.225
    ],3));
    const indices=[0,1,2,0,2,3,3,2,5,2,4,5];
    wall.setIndex(a>0?indices:indices.reverse());wall.computeVertexNormals();mesh(root,wall,0xfcd8aa);
    B(root,13.04*a,-3.65,70.03,.46,1.3,11.94,warm);
    B(root,13.1*a,-4.28,70.03,.52,.2,11.94,ivory);
    R(root,12.92*a,-25.25,64.12,.56,41.77,.56,cream,.12)
  }
  const d=G(root,13,-48,75.75,P/2),span=35.5;
  casing(d,15.6,span,1.07);
  B(d,0,span/2,.284,15.69,span,.612,0x183942);
  for(let i=0;i<8;i++){
    const x=(i-3.5)*1.95;
    R(d,x,17.82,.578,1.916,35.32,.488,i%2?0x486e77:0x41707e,.086);
    B(d,x-.866,17.82,.821,.037,34.91,.019,0x639198)
  }
  // Brass and walnut sill, wrought straps, hinges and raised lock escutcheon.
  R(d,0,.136,1.029,15.67,.272,2.63,walnut,.076);
  B(d,0,.282,1.99,15.42,.052,.343,gold);
  for(const y of [3.04,32.46]){
    R(d,0,y,.943,15.6,1.42,.39,dark,.079);
    B(d,0,y+.637,1.149,15.43,.072,.029,0x854438);
    for(let x of [-6.83,-5.49,5.49,6.83])oval(d,x,y,1.157,.255,.255,.141,gold,10);
    cyl(d,-7.79,y,1.271,.257,2.37,walnut,12);
    for(const k of [-1,1])cyl(d,-7.79,y+1.12*k,1.271,.283,.254,gold,12)
  }
  R(d,5.82,16.32,.966,1.87,3.99,.437,dark,.169);
  R(d,5.82,16.32,1.21,1.48,3.58,.119,brass,.046);
  for(let y of [14.92,17.72])oval(d,5.82,y,1.291,.145,.145,.091,gilt);
  oval(d,5.82,16.9,1.658,.69,.713,.664,brass,15);
  tor(d,5.82,15.82,2.094,1.053,.207,gold,false,26);
  disc(d,0,9.98,.855,1.944,dark);disc(d,0,9.98,.886,1.68,gold);
  disc(d,0,10.29,.922,.499,dark);B(d,0,9.594,.931,.473,.979,.078,dark)
 }else{
 const cellar=G(root,13,-48,94,P/2);
 casing(cellar,15.6,28.44,1.07);
 for(let i=0;i<8;i++)B(cellar,(i-3.5)*1.95,14.22,.29,1.91,28.44,1.04,i%2?0x486e77:0x41707e);
 for(let y of [2.24,25.84]){
   B(cellar,0,y,.88,15.66,1.54,.27,dark);
   for(let x of [-6.83,-5.49,5.49,6.83])oval(cellar,x,y,1.08,.28,.28,.14,gold,7)
 }

 B(cellar,5.82,11.76,.96,1.94,3.94,.38,dark);
 oval(cellar,5.82,12.21,1.45,.83,.88,.71,brass);
 tor(cellar,5.82,11.21,1.96,1.08,.21,gold,false,13);
 disc(cellar,0,7.47,.84,2.16,dark);disc(cellar,0,7.47,.86,1.89,gold);
 disc(cellar,0,7.87,.9,.57,dark);B(cellar,0,7.15,.92,.53,1.12,.11,dark);
 }
 }
 makeStair32(root);
 // A real pendulum silhouette in a walnut grandfather clock.
 const clock=G(root,-16.4,-48,96,-P/2);
 solid(-16.4,-32.94,96,6.87,30.12,10.6);
 R(clock,0,13.72,0,9.06,27.43,5.85,wood,.23);
 R(clock,0,1.16,0,10.56,2.32,6.84,walnut,.17);
 B(clock,0,2.65,0,10.33,.52,6.71,gold);
 R(clock,0,10.17,2.92,6.39,13.39,.31,dark,.14);
 for(let s of [-1,1]){
   cyl(clock,3.82*s,10.44,3.04,.48,14.67,oak,8);
   for(let y of [3.56,17.22])cyl(clock,3.82*s,y,3.04,.59,.73,gold,8)
 }
 B(clock,0,11.57,3.19,.31,11.57,.15,gilt);
 disc(clock,0,6.75,3.24,2.21,brass);disc(clock,0,6.75,3.25,1.94,gold);disc(clock,0,6.75,3.28,1.32,gilt);
 R(clock,0,22.86,0,10.21,10.79,6.62,walnut,.42);
 tor(clock,0,22.88,3.44,4.25,.35,gold,false,30);
 disc(clock,0,22.88,3.48,4.12,cream,32);
 for(let i=0;i<12;i++){
   const a=i*P/6;B(clock,sn(a)*3.48,22.88+cs(a)*3.48,3.54,.18,.67,.13,walnut).rotation.z=-a
 }
 line(clock,[0,22.88,3.75],[-1.89,24.27,3.75],.18,blue);line(clock,[0,22.88,3.75],[2.18,24.93,3.75],.14,blue);
 oval(clock,0,22.88,3.82,.41,.41,.24,gold);
 B(clock,0,28.37,0,10.4,.61,6.73,oak);
 oval(clock,0,28.43,0,4.52,2.71,2.89,wood);
 for(let x of [-4.56,0,4.56])oval(clock,x,x===0?31.09:28.95,0,.62,.74,.62,gold);
 // A chandelier with two tiers of brass hoops and faceted crystal drops.
 const fixture=G(root,0,0,155);
 cyl(fixture,0,45.42,0,6.46,1.16,wood,32,5.41);
 cyl(fixture,0,44.32,0,4.33,1.01,gold,32,3.14);
 cyl(fixture,0,33.95,0,.39,20.62,brass,10);
 for(let i=0;i<4;i++)oval(fixture,0,28+4*i,0,.84,1.16,.84,gold);
 oval(fixture,0,24,0,2.39,3.1,2.39,gold,14);
 cyl(fixture,0,17.72,0,.63,9.79,brass,10);
 for(const [r,y,count] of [[13,17,12],[7.5,10,8]]){
   tor(fixture,0,y,0,r,.53,brass,true,40);
   tor(fixture,0,y+.57,0,r,.24,gilt,true,40);
   for(let i=0;i<count;i++){
     const a=i*Q/count+(count===8?.39:0),x=cs(a)*r,z=sn(a)*r;
     if(i%2===0)line(fixture,[0,24,0],[x,y,z],.22,gold);
     cyl(fixture,x,y+.94,z,.97,1.43,gold,10,.63);
     oval(fixture,x,y+2.85,z,1.17,1.85,1.17,opal,10);
     cyl(fixture,x,y-.92,z,.18,1.37,gilt,6);
     const crystal=mesh(fixture,new T.OctahedronGeometry(1.08),i%2?0x78dde6:gilt,x,y-2.46,z);crystal.scale.y=1.72
   }
 }
 oval(fixture,0,9.97,0,3.22,4.57,3.22,glow,18);
 cyl(fixture,0,6.42,0,2.18,1.25,gold,16,.53);
 mesh(fixture,new T.OctahedronGeometry(1.54),0x73d4eb,0,4.81,0);
 solid(0,11.7,155,6.36,15.3,6.36);
 // A stained-glass fanlight and twin sunburst entrance doors.
 const front=G(root,0,-48,226,P);
 function glasswork(g,w,h,arch){
   const ink='#5b3551',lemon='#ffde6b',aqua='#5ad7cd',verm='#ff7643',iv='#fff9be';
   const center=arch?[w/2,h]:[w/2,h*.52],r=arch?w*.478:w*.47;
   rect(g,0,0,w,h,'#273952');
   g.lineJoin='round';g.translate(...center);
   if(!arch){
     for(let i=-3;i<4;i++)for(let j=-7;j<=7;j++){
       const x=i*w*.25+(j%2)*w*.125,y=j*w*.14;
       polygon(g,[iv,'#47b7d6',aqua,'#3ba7c7','#99e7d7'][(i+j+11)%5],[[x,y-w*.134],[x+w*.118,y],[x,y+w*.134],[x-w*.118,y]])
     }
     for(let y of [-.79,.77]){
       circle(g,0,y*w,w*.148,ink);circle(g,0,y*w,w*.131,lemon);star(g,0,y*w,w*.107,'#ee7743')
     }
   }
   for(let i=0;i<24;i++){
     const a=i*Q/24;
     polygon(g,[aqua,'#4799ce','#ffca64','#6cc9e7'][i%4],[[0,0],[r*cs(a+.013),r*sn(a+.013)],[r*cs(a+.247),r*sn(a+.247)]])
   }
   const jewel=arch?.41:.71;
   circle(g,0,0,r*jewel,ink);circle(g,0,0,r*jewel*.963,'#ee8244');
   star(g,0,0,r*jewel*.91,iv,12);circle(g,0,0,r*jewel*.4,lemon);circle(g,0,0,r*jewel*.28,iv)
 }
 const windowGlass=art(320,704,(g,w,h)=>glasswork(g,w,h,false),1,true);
 const fanlight=art(896,448,(g,w,h)=>glasswork(g,w,h,true),1,true);
 B(front,0,19,.69,27,38,1.27,walnut);
 for(let s of [-1,1]){
   const x=6.51*s;
   R(front,x,19,1.18,12.88,37.74,1.15,0x12505d,.18);
   for(let [y,w,h] of [[7.1,9.94,9.16],[24.26,9.88,21.74]]){
     B(front,x,y,1.81,w+.6,h+.6,.5,gold);
     B(front,x,y,2.19,w,h,.61,blue);
     if(y>10)sheet(front,x,y,2.74,w-.76,h-.87,windowGlass);
     else{
       B(front,x,y,2.48,w-.66,h-.69,.31,teal);
       B(front,x,y,2.66,4.65,4.65,.32,blue).rotation.z=P/4;
       B(front,x,y,2.87,3.85,3.85,.19,gold).rotation.z=P/4;
       B(front,x,y,3,3.11,3.11,.17,teal).rotation.z=P/4;
       oval(front,x,y,3.21,1.22,1.22,.48,gold)
     }
   }
   R(front,x,1,1.93,12.44,1.33,.48,brass,.18);
   R(front,s*1.72,15.76,2.73,1.65,6.96,.5,brass,.13);
   for(let y of [13.21,18.31])line(front,[s*1.72,y,2.8],[s*1.72,y,4.15],.33,gilt);
   line(front,[s*1.72,12.93,4.15],[s*1.72,18.59,4.15],.39,gold,12);
   R(front,s*14.2,19.22,1.34,2.63,38.44,2.72,ivory,.24);
   B(front,s*14.2,19.18,2.79,.55,37.73,.36,warm);
   for(let y of [1.71,36.91])R(front,s*14.2,y,1.56,3.92,3.34,3.46,warm,.29)
 }
 const fan=new T.CircleGeometry(13.72,44,0,P),uv=fan.attributes.uv;
 for(let i=0;i<uv.count;i++)uv.setY(i,(uv.getY(i)-.5)*2);
 mesh(front,fan,fanlight,0,38.62,1.18);
 for(let [a,r,c] of [[14.29,1.55,cream],[13.37,.47,brass],[15.34,.53,warm]])
  mesh(front,new T.TorusGeometry(a,r,8,44,P),c,0,38.62,1.33);
 R(front,0,38.68,1.69,32.66,1.86,3.31,ivory,.25);
 B(front,0,38.85,3.38,31.83,.41,.22,gold);
 for(let x of [-20.5,20.5])sconces(front,x,24.36,1.32);
 R(front,-17.4,4.05,1.09,2.75,4.7,1.89,teal,.33);
 R(front,-17.4,4.05,2.06,2.46,4.14,.26,gold,.12);
 disc(front,-17.4,4.05,2.2,1.08,dark);
 oval(front,-17.4,4.05,2.32,.81,.81,.52,glow,16);
 for(let y of [2.5,5.6])disc(front,-17.4,y,2.21,.14,brass,10);
 const compass=art(1024,1024,(g,w,h)=>{
   rect(g,0,0,w,h,'#401531');
   g.translate(w/2,h/2);
   for(let [r,c] of [[508,'#89273b'],[495,'#f9b950'],[482,'#b92140'],[455,'#ffce73'],[448,'#72233f'],[387,'#f6ad50'],[373,'#c22d42'],[301,'#992041'],[289,'#cc3045']])circle(g,0,0,r,c);
   for(let i=0;i<32;i++){
     g.rotate(Q/32);
     star(g,0,418,i%2?20:27,i%2?'#e95149':'#ffda82',i%2?4:8);
     if(i%2===0)star(g,0,332,19,'#f77949')
   }
   star(g,0,0,302,'#67223c',16);star(g,0,0,279,'#ffa14b',16);
   star(g,0,0,269,'#ffd964',8);star(g,0,0,242,'#f77d3e',8);star(g,0,0,210,'#ffefae',4);
   circle(g,0,0,76,'#6a1838');circle(g,0,0,62,'#ffdb75');star(g,0,0,48,'#bc253b',8);
   for(let x=-512;x<512;x+=4)rect(g,x,-512,1,1024,'#6313221a')
 });
 const med=disc(root,0,-47.953,176,24.5,compass,72);med.rotation.x=-P/2;
 const welcome=art(576,256,(g,w,h)=>{
   rect(g,0,0,w,h,'#5a3027');rect(g,8,8,w-16,h-16,'#db883d');rect(g,17,17,w-34,h-34,'#61382c');rect(g,23,23,w-46,h-46,'#eea255');
   letters(g,w/2,157,'WELCOME',84,'#713921',445);
   for(let y of [58,198])for(let i=0;i<11;i++)star(g,68+i*44,y,12,'#ab592e');
   for(let x=0;x<w;x+=4)rect(g,x,0,1,h,'#60241447')
 });
 rug(front,0,.047,10.82,25.67,10.43,welcome);
 makeFoyer.facade17=front.clone();
 // Umbrella stand, coat hooks and the hall palms.
 function palm(x,y,z,s=1){
   const plant=G(root,x,y,z);
   plant.scale.setScalar(s);
   solid(x,y+3.1*s,z,6.61*s,6.2*s,6.61*s);
   cyl(plant,0,2.84,0,3.58,5.68,0xd9663b,28,2.53);
   cyl(plant,0,5.52,0,3.81,1.16,oak,28);cyl(plant,0,5.97,0,3.33,.49,wood,28);
   cyl(plant,0,4.47,0,3.45,.64,cream,28);
   cyl(plant,0,.18,0,2.86,.36,0xa34a36,28);
   cyl(plant,0,5.82,0,3.847,.16,gold,28);
   for(let j=0;j<17;j++){
    let a=j*2.4,d=1.2+.102*j;
    let pebble=mesh(plant,new T.IcosahedronGeometry(.27,0),[0x693e33,0x8a533d,0xaa7753][j%3],cos(a)*d,6.156,sin(a)*d);
    pebble.scale.set(1.26,.58,.84);pebble.rotation.y=a
   }
   for(let i=0;i<13;i++){
     const branch=G(plant,0,5.82,0,i*2.4);
     const h=7.24+3.16*sn(11*i),a=2.07+1.89*cs(11*i);
     line(branch,[0,0,0],[a,h,0],.17,teal,6);
     const m=frond25(branch,a,h,0,1.81,7.6+.76*cs(i*6),[0x159574,0x7cbd42,0x3ab667,0x52ad5e][i%4],i);
     m.rotation.set(.43+.47*cs(11*i),pi/2,.33*sn(6*i),'YXZ')
   }
 }
 palm(-29,-48,213,1.32);palm(35.9,-48,79.4,.98);palm(-140,0,52,.79);palm(143,0,51,.8);
 const stand=G(root,29,-48,214);
 solid(29,-33.55,214,5.13,28.9,5.13);
 cyl(stand,0,14.27,0,.57,28.54,wood,10,.85);
 oval(stand,0,28.91,0,1.15,1.24,1.15,gold);
 for(let i=0;i<5;i++){
   const p=G(stand,0,0,0,i*Q/5);
   line(p,[0,5,0],[4.48,.38,0],.41,walnut);
   oval(p,4.48,.49,0,.68,.49,.68,brass);
   line(p,[0,22,0],[3.8,24,0],.39,oak);
   line(p,[3.8,24,0],[4.17,26.34,0],.39,oak);
   oval(p,4.17,26.34,0,.61,.61,.61,gold)
 }
 const hat=G(stand,-3.52,25.55,-2.02);hat.rotation.z=.32;
 cyl(hat,0,0,0,5.14,.53,oak,22);cyl(hat,0,1.93,0,2.89,3.96,warm,22,3.36);cyl(hat,0,.94,0,3.36,1.04,0xd04239,22);
 const bucket=G(root,35,-48,209);
 solid(35,-43.97,209,5.82,8.06,5.82);
 cyl(bucket,0,3.89,0,2.94,7.78,teal,14,2.68);cyl(bucket,0,7.77,0,2.98,.29,gold,14);cyl(bucket,0,7.96,0,2.69,.21,blue,14);
 for(let i=0;i<3;i++){
   const umbrella=G(bucket,.97-i,7.82,.46*i-1,i*2.86);
   umbrella.rotation.z=.19+.091*i;cyl(umbrella,0,3.52,0,1.34,7.62,[rose,gold,blue][i],8,.62);
   cyl(umbrella,0,8.37,0,.18,2.41,brass,7);
   mesh(umbrella,new T.TorusGeometry(.91,.32,6,12,P),wood,.91,9.51,0)
 }
}

/* Sunny side of the house. Distances are measured from the kitchen floor. */
function makeEast(root){
 const o=group(root,0,-48,0),P=Math.PI,H=P/2,cream=0xfff5d9,ivory=0xfffce9,navy=0x233657,slate=0x58718b,steel=0xadcfda,
  gold=0xffbc24,honey=0xffc37a,oak=0xdb8642,brown=0x86472e,red=0xf14338,wine=0xa73035,orange=0xfe832b,
  cerise=0xeb5591,mint=0x56d5b9,sea=0x22ac9d,teal=0x137880,blue=0x2487d3,leaf=0x84bf3c,green=0x297d56;
 const b=cube,r=roundBox,lamps=flat(0xfff3ad),fore=flat(0xffc327);
 const add=(p,x,y,z,rot=0)=>{let a=group(p,x,y,z);a.rotation.y=rot;return a};
 function hit(p,x,y,z,w,h,d){
  const a=p.localToWorld(V(x,y,z)),v=p.localToWorld(V(x+w*.5,y,z+d*.5)).sub(a);solid(a.x,a.y,a.z,Math.abs(v.x*2),h,Math.abs(v.z*2))
 }
 function block(p,x,y,z,w,h,d,c,radius=0){
  hit(p,x,y,z,w,h,d);return radius?r(p,x,y,z,w,h,d,c,radius):b(p,x,y,z,w,h,d,c);
 }
 const C=(p,x,y,z,rad,h,c,bot=rad,n=14)=>cyl(p,x,y,z,rad,h,c,n,bot);
 function ell(p,x,y,z,a,h,d,c,n=9,m=5){let e=mesh(p,new T.SphereGeometry(1,n,m),c,x,y,z);e.scale.set(a,h,d);return e}
 function bar(p,s,e,r,c,n=7){
  const a=V(...s),v=V(...e).sub(a);let q=C(p,...a.addScaledVector(v,.5).toArray(),r,v.length(),c,r,n);
  q.quaternion.setFromUnitVectors(V(0,1,0),v.normalize());return q
 }
 function tor(p,x,y,z,rad,t,c,rx=0,start=0,span=2*P,n=12,k=4){
  const m=mesh(p,new T.TorusGeometry(rad,t,k,n,span).rotateZ(start),c,x,y,z);m.rotation.x=rx;return m;
 }
 const disk=(p,x,y,z,rad,d,c,n=12)=>{let a=C(p,x,y,z,rad,d,c,rad,n);a.rotation.x=H;return a};
 const ink=(w,h,draw)=>new T.MeshLambertMaterial({map:tex(w,h,g=>draw(g,w,h))});
 function face(p,x,y,z,w,h,c,rx=0,ry=0){
  let m=mesh(p,new T.PlaneGeometry(w,h),c,x,y,z);m.rotation.set(rx,ry,0);return m;
 }
 function fill(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
 function dot(g,x,y,r,c,d=r,rot=0){g.beginPath();g.ellipse(x,y,r,d,rot,0,2*P);g.fillStyle=c;g.fill()}
 function words(g,t,x,y,s,c,w=800,rot=0){
  g.save();g.translate(x,y);g.rotate(rot);g.fillStyle=c;g.textAlign='center';g.font=s+'px Lilita,Arial,sans-serif';g.fillText(t,0,0,w);g.restore()
 }
 function star(g,x,y,r,c){
  g.beginPath();for(let i=0;i<10;i++){let a=i*P/5;g.lineTo(x+sin(a)*r*(i%2?.47:1),y-cos(a)*r*(i%2?.47:1))}
  g.fillStyle=c;g.fill()
 }
 function slice(g,x,y,r,c){
  dot(g,x,y,r,'#ffac28');dot(g,x,y,r*.9,'#fff5b2');
  for(let i=0;i<8;i++){
   g.beginPath();g.moveTo(x,y);g.arc(x,y,r*.78,i*P/4+.046,(i+1)*P/4-.046);g.fillStyle=c;g.fill()
  }
  dot(g,x,y,r*.13,'#fff6d6');
 }
 function leafPair(p,x,y,z,k=1){
  for(let s of [-1,1])ell(p,x+s*k*.42,y+.26*k,z,.58*k,.15*k,.245*k,s===-1?leaf:green,7,4).rotation.z=s*.55;
 }
 function apple(p,x,y,z,s,c=red){
  ell(p,x,y+.86*s,z,s,.903*s,s,c,10,6);
  C(p,x,y+1.77*s,z,.086*s,.61*s,brown,.08*s,6).rotation.z=.28;leafPair(p,x,y+1.81*s,z,s*.89)
 }
 function pot(p,x,y,z,k=1){
  C(p,x,y+k*1.11,z,k*1.42,2.21*k,orange,k*1.02);C(p,x,y+k*2.15,z,k*1.56,.39*k,red);
  C(p,x,y+k*2.36,z,1.3*k,.08*k,brown);
  for(let j=0;j<9;j++){
   const a=j*2.37,f=add(p,x,y+k*2.31,z,a);
   const l=frond25(f,0,0,0,.73*k,(2.61+j*.136)*k,j%2===0?leaf:green,j);
   l.rotation.x=1.06-.113*j;l.rotation.z=sin(j*9)*.31;
  }
 }
 function mug(p,x,y,z,c,k=1){
  C(p,x,y+1.16*k,z,k,2.32*k,c,.84*k,16);
  C(p,x,y+2.33*k,z,k*.942,.042,cream,k*.942,16);
  C(p,x,y+2.354*k,z,k*.846,.035,brown,k*.846,16);
  tor(p,x+.91*k,y+1.21*k,z,.732*k,.17*k,c,0,-1.77,3.54);
  for(let s of [-1,1])disk(p,x+.28*s*k,y+1.42*k,z+.883*k,.086*k,.114*k,navy,7);
  tor(p,x,y+1.19*k,z+.955*k,.195*k,.044*k,navy,0,P,P,7)
 }
 // Citrus runner and the tiled backsplash
 const runner=ink(1024,256,(g,w,h)=>{
  fill(g,0,0,w,h,'#157c84');fill(g,9,9,w-18,h-18,'#ffe3a1');fill(g,14,14,w-28,h-28,'#159fa0');
  for(let x=40;x<w-20;x+=32){dot(g,x,30,4,'#fff9e0');dot(g,x,226,4,'#fff9e0')}
  for(let i=0;i<6;i++){
   let x=115+158*i;slice(g,x,132,58,i%2?'#ff8758':'#ffb12e');
   dot(g,x+48,72,32,'#98d758',13,-.65);dot(g,x-49,184,19,'#6dddac',10,-.72)
  }
 });
 face(o,112,.056,70,38,10,runner,-H);
 const tiles=ink(512,512,(g,w,h)=>{
  fill(g,0,0,w,h,'#dcc2a9');
  for(let i=0;i<4;i++)for(let j=0;j<4;j++){
   const x=i*128,y=j*128;
   fill(g,x+2,y+2,124,124,(i+j)%2?'#ffefd5':'#fffbe9');
   fill(g,x+4,y+4,121,3,'#ffffff');
   if((i+j*3)%4===0){
    dot(g,x+64,y+74,27,'#ffa72b');dot(g,x+81,y+42,19,'#1d9f88',8,-.42);dot(g,x+52,y+60,6,'#ffea88');
   }
  }
 });
 function tile(p,x,y,z,w,h){
  let m=face(p,x,y,z,w,h,tiles),uv=m.geometry.attributes.uv;
  tiles.map.wrapS=tiles.map.wrapT=T.RepeatWrapping;
  for(let j=0;j<4;j++)uv.setXY(j,uv.getX(j)*w/15,uv.getY(j)*h/15)
 }
 const back=add(o,0,0,46),east=add(o,150,0,0,-H);
 tile(back,90,21.8,.31,13,13.4);tile(back,115,17.1,.31,37,3.4);tile(back,141.7,21.8,.31,16.4,13.4);
 tile(east,70.6,22,.33,48,13.9);
 function knob(p,x,y,z,c=gold){disk(p,x,y,z,.33,.31,brown);disk(p,x,y,z+.211,.414,.29,c)}
 function handle(p,x,y,z,w,c=gold){
  for(let s of [-1,1])b(p,x+w*s*.41,y,z+.255,.279,.245,.54,brown);
  b(p,x,y,z+.49,w,.312,.32,c);
 }
 function cabinet(p,x,y,z,w,h,c,drawers=false){
  if(drawers){
   for(let j=0;j<3;j++){
    const yy=y+(j-1)*h/3;b(p,x,yy,z,w-.15,h/3-.118,.41,c);
    handle(p,x,yy+.17,z+.24,w*.51)
   }
  }else{
   b(p,x,y,z,w-.15,h,.42,c);b(p,x,y,z+.216,w-1.32,h-1.51,.09,c===mint?sea:0xf0dcad);
   b(p,x,y,z+.278,w-1.62,h-1.8,.071,c);knob(p,x+w*.29,y+h*.273,z+.31);
  }
 }
 function run(p,a,L,n,upper=false,top=true){
  let W=L/n,h=upper?12.4:13.5,d=upper?8.25:14.2,y=upper?33.3:7.72,c=upper?cream:mint;
  if(p===back&&!upper)housing9(root,84,149.7,46,60.2,-47.02,-33.53,teal,[1]);
  else block(p,a+L/2,y,d/2,L,h,d,upper?0xdcad75:teal,.15);
  if(!upper)b(p,a+L/2,.51,6.888,L,1.11,13.66,teal);
  for(let i=0;i<n;i++){
   if(p===back&&!upper&&i>=n-2){
     b(p,a+W*(i+.5),y,d+.09,W-.015,h-.31,.413,mint);
     continue
   }
   cabinet(p,a+W*(i+.5),y,d+.09,W,h-.31,c,!upper&&i%4===0)
  }
  if(top)block(p,a+L/2,y+h/2+.64,d/2+.27,L,1.29,d+1.08,upper?honey:cream,.185);
  b(p,a+L/2,y+h/2+.21,d+.779,L,.219,.08,upper?oak:honey);
  if(upper)b(p,a+L/2,y-h/2,4.04,L+.16,.412,8.62,honey)
 }
 run(back,84,65.7,8,false,false);
 run(back,84,12,2,true);run(back,134,15.5,2,true);
 housing9(root,84,149.7,46,61.30,-33.56,-32,cream,[1],.169);
 makeBasin9(root,1);
 for(let s of [-1,1]){
  C(back,114.1+2.69*s,16.47,2.56,.609,.95,steel);
  C(back,114.1+2.69*s,17,2.56,.486,.295,s<0?red:blue);
 }
 bar(back,[114.1,16,2.56],[114.1,20.61,2.56],.423,steel);
 tor(back,114.1,20.51,5.13,2.57,.411,steel,0,0,P,15,6).rotation.y=H;
 C(back,114.1,20.2,7.7,.523,.88,navy);
 hit(back,114.1,19.48,2.56,.99,6.99,1.2);
 let water=group(scene,114.1,-32.875,53.7);C(water,0,2.348,0,.173,4.696,new T.MeshBasicMaterial({transparent:true,opacity:.54,depthWrite:false,color:0x85ebff}),.222,12);
 pot(back,92.5,16,5.7,1.42);mug(back,101,16,10.1,red);
 let board=add(back,129.4,16.14,7.8,-.14);r(board,0,0,0,9.2,.29,6.62,oak,.132);
 for(let i=-1;i<=1;i++)apple(board,i*2.14,.137,.68*(i%2),1.28,i===1?leaf:red);
 // A hanging rail, spatulas, colored ladles, a pot and a fried egg
 run(east,61.4,8.6,1);run(east,88,38.93,5);run(east,61,9,1,true);run(east,88,7,1,true);
 block(east,79,7.89,7.566,17.94,15.78,15.132,ivory,.365);
 r(east,79,7.075,15.17,16.91,10.09,.461,steel,.217);
 r(east,79,6.86,15.471,15.16,8.51,.321,navy,.14);
 for(let j=0;j<3;j++)b(east,79,4.53+j*1.55,15.65,13.121,.138,.07,slate);
 b(east,79,10.882,15.981,14.68,.673,.71,slate);
 for(let s of [-1,1])for(let j=0;j<2;j++){
  const x=79+s*(4.03+j*2.68);disk(east,x,13.87,15.361,.876,.683,slate);disk(east,x,13.87,15.742,.723,.291,navy);
  b(east,x,14.25,15.925,.15,.539,.079,red);
  const X=79+s*4.317,Z=4.196+j*6.79;C(east,X,16.006,Z,3.031,.472,navy,3.031,16);
  for(let i=1;i<=3;i++)tor(east,X,16.256,Z,i*.699,.143,s===1&&j?fore:slate,H);
 }
 const clock=ink(256,96,g=>{
  fill(g,0,0,256,96,'#0f253c');words(g,'09:42',128,78,87,'#69e8ce');
 });
 face(east,79,13.962,15.183,4.654,1.906,clock);
 C(east,74.659,18.099,4.231,3.062,3.732,red,2.75,17);C(east,74.659,19.97,4.231,3.2,.49,wine,3.2,17);
 ell(east,74.659,20.21,4.231,3.05,.79,2.97,red,16);C(east,74.659,21.22,4.231,.71,.71,navy);
 for(let s of [-1,1])b(east,74.659+3.1*s,19.03,4.231,2.05,.517,1.33,navy);
 hit(east,74.66,18.48,4.23,5.863,5.38,5.876);
 C(east,83.317,16.727,10.991,3.46,.981,slate,3.13,18);
 C(east,83.317,17.23,10.991,3.141,.102,navy,3.141,18);
 b(east,87.499,16.886,11,4.466,.582,.863,navy);hit(east,83.317,16.54,10.99,6.3,1.482,6.3);
 for(let j=0;j<6;j++)ell(east,83.3+cos(j)*.798,17.34,11+sin(j)*.61,1.651,.205,1.43,ivory,8,4);
 ell(east,83.46,17.548,10.866,1.03,.69,.964,gold);
 block(east,79,28.518,6.812,18.7,2.236,13.675,steel,.365);
 b(east,79,28.25,13.701,18.55,.456,.119,navy);
 for(let i=0;i<3;i++)disk(east,84.9+i*.93,28.315,13.817,.261,.25,i===0?red:cream);
 block(east,79,37.15,4.218,9.014,15.402,8.23,steel,.156);
 for(let i=0;i<5;i++){
  const x=100.5+i*4.72,h=4.41+(i%3)*1.009;
  hit(east,x,16+h/2+.18,4,3.15,h+.36,3.15);C(east,x,16+h/2,4,1.649,h,[red,gold,mint,blue,ivory][i],1.649,12);
  C(east,x,16+h,4,1.774,.449,oak);C(east,x,16.31+h,4,.46,.407,brown);
  disk(east,x,16+h*.522,5.6,.982,.14,cream);disk(east,x,16+h*.522,5.7,.456,.16,[wine,oak,teal,navy,red][i]);
 }
 pot(east,122.7,16,10.4,.96);
 // Candy red two-door icebox with magnets and a hand-drawn map
 block(east,136.071,15.495,8,17.887,30.99,15.97,wine,.83);
 for(let [y,h] of [[9.279,18.203],[24.84,12.226]]){
  r(east,136.071,y,14.18,17.83,h,4.162,red,1.093);
  for(let s of [-1,1])b(east,129.718,y+s*h*.207,16.45,.642,.494,.778,navy);
  r(east,129.718,y,16.997,.84,h*.51,.817,steel,.28);
 }
 const mapArt=ink(384,384,(g,w,h)=>{
  fill(g,0,0,w,h,'#fff8d9');words(g,'SPACE CAMP',192,63,47,'#168795',339,-.04);
  fill(g,50,99,284,218,'#adddeb');
  for(let x=60;x<320;x+=27)dot(g,x,300,42,'#77bf5a',20);
  dot(g,106,145,29,'#ffbf38');
  for(let j=0;j<7;j++)star(g,170+36*Math.sin(j*4.21)+j*17,135+21*cos(j*2.3),6,'#fffce9');
  g.save();g.translate(190,229);g.rotate(.62);dot(g,0,47,17,'#ffab19',37);dot(g,0,0,28,'#e44231',63);fill(g,-24,-21,48,59,'#fff9e6');dot(g,0,-8,15,'#21629d');g.restore();
  words(g,'SATURDAY',192,356,28,'#d75136');
 });
 let art=add(east,137,13.232,16.29);art.rotation.z=-.122;face(art,0,0,0,6.4,6.4,mapArt);
 disk(east,136.4,16.13,16.438,.74,.49,green);
 for(let i=0;i<6;i++){
  let x=133.2+(i%3)*3.639,y=27.128-(i>>1)*3.821;
  if(i%2===0)disk(east,x,y,16.391,.859,.401,[gold,0,cream,0,sea,0][i]);
  else b(east,x,y,16.391,1.543,1.588,.411,i===3?gold:blue).rotation.z=.39*(i-2);
 }
 // Island with a low crawl-through centre, fluted legs and a breakfast bar.
 block(o,98,15.206,105,34,1.588,20,cream,.426);
 b(o,98,14.496,105,33.95,.309,19.89,honey);
 for(let s of [-1,1]){
  const x=98+s*10.101;
  block(o,x,7.216,103.826,10.581,14.43,15.849,teal,.209);
  for(let a of [0,P]){
   let row=add(o,x,7.441,103.826,a);
   for(let j of [-1,1])cabinet(row,2.585*j,0,7.972,5.153,13.351,a===P?mint:sea,j===s);
  }
  for(let v of [-1,1])b(o,x+s*5.27,7.225,103.905+7.851*v,.897,14.456,.92,honey);
 }
 for(let z of [96.23,111.33])b(o,98,13.51,z,9.734,1.936,.621,teal);
 for(let x of [87,98,109]){
  for(let s of [-1,1])for(let j of [-1,1]){
   const X=x+2.142*s,Z=119+2.142*j;
   bar(o,[X,.002,Z],[x+1.56*s,9.022,119+1.56*j],.392,oak);
   hit(o,x+1.87*s,4.526,119+1.87*j,.951,9.053,.951)
  }
  tor(o,x,3.29,119,2.706,.193,brown,H,0,2*P,16);
  C(o,x,9.174,119,3.571,.771,brown,3.451,16);
  C(o,x,9.743,119,3.433,.487,x===98?red:gold,3.562,16);hit(o,x,9.405,119,6.438,1.196,6.438);
 }
 // Chrome toaster and two individually launched slices
 const machine=add(o,90,16,103);
 block(machine,0,2.421,0,7.681,4.842,4.778,0xf64a31,.658);
 r(machine,0,.313,0,7.72,.502,4.815,navy,.247);
 r(machine,0,4.677,0,7.423,.513,4.593,steel,.224);
 for(let j of [-1,1]){
  r(machine,0,4.932,j*.991,6.599,.179,1.151,navy,.058);
  b(machine,0,5.024,j*.991,5.946,.049,.875,wine);
 }
 disk(machine,1.926,2.357,2.426,1.001,.347,cream);
 disk(machine,1.926,2.353,2.64,.694,.176,navy);
 b(machine,1.912,2.771,2.74,.103,.338,.091,ivory).rotation.z=-.273;
 for(let j=0;j<3;j++)disk(machine,-2.58+j*1.146,2.284,2.423,.373,.29,[gold,mint,cream][j]);
 b(machine,3.862,2.531,0,.082,2.963,.392,navy);
 const lever=group(scene,94.3,-28,103);r(lever,0,0,0,1.25,.402,1.82,navy,.141);
 const bread=[];
 for(const s of [-1,1]){
  const raw=new T.Group();
  r(raw,0,0,0,4.937,4.342,.789,brown,.261);
  for(let a of [-1,1]){
   ell(raw,1.261*a,1.968,0,1.689,.89,.417,brown,12);
   b(raw,0,0,a*.392,4.39,3.871,.049,honey);
   for(let v of [-1,1])ell(raw,v*1.16,1.742,a*.36,1.489,.826,.079,honey,10);
   for(let v of [-1,1])disk(raw,v*.842,.319,.438*a,.166,.081,brown,7);
   tor(raw,0,.128,.449*a,.519,.082,brown,0,P,P,7);
   for(let j=0;j<5;j++)disk(raw,-1.461+j*.709,-1.03-sin(2.2*j)*.249,.432*a,.094,.058,oak,6);
  }
  const slice=batch(raw);scene.add(slice);bread.push(slice)
 }
 let launch=-1;
 makeEast.toast=()=>{launch=0};
 const cereal=ink(384,512,(g,w,h)=>{
  fill(g,0,0,w,h,'#ef494a');dot(g,193,344,276,'#ffa42b',181);
  for(let i=0;i<15;i++)star(g,i*117%370,i*97%285,6+i%5,'#ffe798');
  words(g,'ROCKET',193,99,92,'#822758',355,-.075);
  words(g,'ROCKET',190,91,92,'#fffbe5',355,-.075);
  words(g,'LOOPS',192,169,96,'#2b4b77',302,-.075);words(g,'LOOPS',189,162,96,'#ffe954',302,-.075);
  dot(g,193,306,131,'#1577b6',118);
  for(let i=0;i<10;i++){let a=i*2*P/10,x=192+158*sin(a),y=311+113*cos(a);dot(g,x,y,22,['#85d764','#ffec7d','#ff6275'][i%3]);dot(g,x,y,10,'#ffab39')}
  g.save();g.translate(197,302);g.rotate(.51);
  dot(g,0,82,23,'#ff6a30',48);dot(g,0,72,15,'#ffe555',38);dot(g,0,7,85,'#ff403b',42);
  dot(g,0,-6,48,'#ff403b',97);fill(g,-43,-42,86,104,'#fffae4');dot(g,0,-7,31,'#2d396e');
  dot(g,-7,-16,11,'#73efdc');g.restore();
  words(g,'COSMIC CRUNCH',192,481,48,'#663344',311)
 });
 block(o,106,20.523,99,6.126,9.046,2.717,red,.081);
 for(let q of [0,P])face(o,106,20.52,99+cos(q)*1.41,6.092,9.021,cereal,0,q);
 const carton=ink(224,352,(g,w,h)=>{
  fill(g,0,0,w,h,'#35aac6');dot(g,73,316,152,'#fffaeb');dot(g,222,272,116,'#fffaeb');
  words(g,'MILK',112,105,93,'#fffcec',200,-.078);dot(g,112,234,72,'#298a9d');dot(g,112,234,63,'#fffcf2');
  dot(g,91,222,6,'#332557');dot(g,136,222,6,'#332557');dot(g,112,254,18,'#ff6970',10)
 });
 block(o,112,19.021,100,3.009,6.041,3.015,blue);
 for(let s of [-1,1])b(o,112,22.709,100+s*.762,3.061,.264,2.266,ivory).rotation.x=s*.77;
 b(o,112,23.738,100,3.021,.676,.299,blue);
 for(let q of [0,P])face(o,112,19.035,100+cos(q)*1.56,3.014,6.025,carton,0,q);
 C(o,108,17.49,106.883,3.53,2.98,blue,2.19,18);
 C(o,108,18.928,106.883,3.64,.292,mint,3.56,18);
 C(o,108,19.084,106.883,3.371,.077,ivory,3.371,18);
 hit(o,108,17.5,106.88,6.361,3.113,6.361);
 for(let i=0;i<28;i++){
  const spill=i>=19,a=i*2.411,d=2.983*Math.sqrt(i/20);
  let q=tor(o,spill?98+sin(a)*5:108+d*cos(a),spill?16.143:19.177,spill?110+cos(i*1.41)*3:106.887+d*sin(a),.316,.137,[red,leaf,gold,cerise,orange][i%5],H,0,2*P,9);
  q.rotation.z=a
 }
 bar(o,[109.171,19.211,107.317],[112.835,22.207,109.668],.186,steel);
 apple(o,99,16,99,1.39);mug(o,85.3,16,110.3,gold,1.18);
 function pendant(x,z,c){
  bar(o,[x,45,z],[x,32.91,z],.172,navy);
  C(o,x,33.662,z,.761,1.11,brown);
  C(o,x,32.006,z,1.51,3.046,c,4.169,19);
  C(o,x,30.487,z,4.172,.391,cream,4.342,19);
  C(o,x,30.217,z,3.861,.239,lamps,3.861,19);
  ell(o,x,30.02,z,1.06,.93,1.06,lamps);
  hit(o,x,31.62,z,6.929,3.029,6.929)
 }
 pendant(99,104,gold);pendant(111,104,red);
 // The birthday table. A graphic woven rug and six ladder-back chairs.
 const rug=ink(1024,768,(g,w,h)=>{
  fill(g,0,0,w,h,'#104e73');fill(g,6,6,w-12,h-12,'#3ba9b8');
  for(let i=0;i<7;i++){
   let r=12+i*10;g.lineWidth=4;g.strokeStyle=i%3===0?'#f6d690':'#147f87';g.strokeRect(r,r,w-2*r,h-2*r)
  }
  for(let i=0;i<21;i++)for(let j=0;j<15;j++){
   let x=102+41*i,y=98+41*j;g.save();g.translate(x,y);g.rotate(P/4);fill(g,-13,-13,26,26,(i+j)%2?'#3fb2b7':'#319caa');g.restore()
  }
  for(let i=0;i<4;i++)for(let j=0;j<4;j++){
   let x=74+292*i,y=74+207*j;if(i%3===0||j%3===0){dot(g,x,y,32,'#216579');star(g,x,y,24,'#ffde87')}
  }
 });
 face(o,97,.061,187,75,57,rug,-H);
 for(let s of [-1,1]){
  for(let j=0;j<48;j++)b(o,59.09+s*.019+37.894*(1+s),.055,159.6+j*1.155,1.215,.019,.419,cream);
  for(let u of [-1,1]){
   let x=97+19.07*s,z=187+9.195*u;
   block(o,x,5.87,z,2.38,11.74,2.38,oak,.212);
   for(let h of [1.071,9.187])b(o,x,h,z,2.703,.633,2.703,brown);
  }
 }
 block(o,97,12.142,187,44,1.716,24,honey,.439);
 b(o,97,11.727,187,44.022,.182,24.022,oak);
 block(o,97,10.519,187,40.2,1.79,20.991,oak,.226);
 const checks=ink(512,256,(g,w,h)=>{
  fill(g,0,0,w,h,'#fff7e6');
  for(let i=0;i<18;i++){fill(g,0,64*i,512,32,'#ff64495e');fill(g,i*28,0,14,256,'#ff524865')}
  for(let x=4;x<w;x+=11){fill(g,x,5,7,2,'#b7423d');fill(g,x,248,7,2,'#b7423d')}
 });
 face(o,97,13.036,187,43.978,9.892,checks,-H);
 for(let s of [-1,1])face(o,97+s*22.051,9.819,187,9.878,6.317,checks,0,H*s);
 function chair(x,z,a,c){
  const p=add(o,x,0,z,a);
  for(let s of [-1,1]){
   for(let k of [-1,1]){
    block(p,s*3.58,2.884,k*3.509,.771,5.777,.826,oak);
    b(p,s*3.58,.458,k*3.509,.812,.842,.863,brown)
   }
   b(p,3.58*s,2.101,0,.424,.409,7.332,honey);
   b(p,s*3.58,11.923,-3.66,.953,12.812,.947,oak);
   ell(p,s*3.58,18.26,-3.66,.682,.662,.682,gold,8,4)
  }
  for(let s of [-1,1])for(let k of [-1,1]){
    shoe11(p,s*3.58,k*3.509,.77,.829,4.972,brown,0xf7af3d);
    brad11(p,s*3.58,2.105,k*3.953,.134,k>0?0:P)
  }
  block(p,0,5.822,0,8.784,.894,8.71,oak,.24);
  hit(p,0,6.321,.241,8.467,.466,7.896);r(p,0,6.321,.241,8.467,.466,7.896,c,.18);
  for(let j=0;j<3;j++)b(p,0,10.426+j*3.274,-3.66,6.405,1.97,.539,j===2?c:honey);
  hit(p,0,11.918,-3.66,8.088,12.717,.914)
 }
 for(let s of [-1,1]){
  chair(97+28*s,187,-H*s,red);
  chair(85,187+19*s,s===1?P:0,s===-1?mint:gold);
  chair(109,187+19*s,s===1?P:0,s===1?mint:gold)
 }
 function plate(p,x,y,z,sz,c){
  C(p,x,y+.213,z,sz,.417,ivory,sz*.81,18);
  tor(p,x,y+.438,z,sz*.837,.077,c,H,0,2*P,19);
 }
 function meal(x,z,a,c,i){
  const p=add(o,x,13.12,z,a);
  b(p,0,0,0,9.92,.096,6.85,c);
  b(p,0,.057,0,9.69,.032,6.61,cream);
  b(p,0,.075,0,9.49,.031,6.46,c);
  plate(p,0,.113,0,3.537,teal);
  b(p,-4.546,.169,0,1.302,.111,5.709,cream);
  for(let s of [-1,1])b(p,4.555*s,.293,-.055,.311,.139,4.91,steel);
  for(let j=-1;j<2;j++)b(p,-4.554+j*.245,.334,-2.029,.113,.155,1.542,steel);
  ell(p,4.556,.359,-2.152,.587,.207,.994,steel);
  if(i<4){
   for(let j=0;j<=i;j++){
    C(p,0,.721+j*.491,0,2.263,.402,oak,2.146,16);
    C(p,0,.884+j*.491,0,2.212,.202,honey,2.212,16)
   }
   C(p,0,1.016+i*.49,0,1.427,.081,brown,1.427,11);
   b(p,0,1.167+i*.49,0,1.052,.242,.763,gold).rotation.y=.582;
   if(i>=2)hit(p,0,1.071,0,4.062,.54+i*.614,4.062)
  }else{
   for(let j=0;j<5;j++)ell(p,sin(j*2.4)*1.44,.683,cos(j*2.4)*1.47,.761,.616,.719,[leaf,red,orange,red,leaf][j],8,4)
  }
 }
 meal(86,178.45,P,gold,1);meal(108,178.45,P,blue,2);
 meal(86,195.55,0,mint,3);meal(108,195.55,0,red,4);
 meal(79.74,187,H,cerise,5);meal(114.26,187,-H,mint,2);
 mug(o,92,13.081,178.44,sea);mug(o,103,13.081,195.422,gold);
 mug(o,116.4,13.081,194.05,blue,1.38);
 // Strawberry layer cake with piped icing. Blow the candles out and watch tiny smoke rings.
 const cake=add(o,97,13.031,187);
 plate(cake,0,0,0,5.798,sea);
 C(cake,0,2.474,0,4.811,4.159,0xf48e99,4.811,21);
 C(cake,0,2.49,0,4.832,.511,cream,4.832,21);
 C(cake,0,4.678,0,4.937,.859,ivory,4.937,32);
 C(cake,0,5.071,0,3.823,.392,0xffaab4,3.823,21);
 hit(cake,0,2.65,0,9.213,5.271,9.213);
 for(let j=0;j<20;j++){
  const a=j*P/10;
  ell(cake,4.726*sin(a),4.31,4.726*cos(a),.541,.373+(j%3)*.332,.415,ivory,7,4);
  ell(cake,4.439*sin(a),.643,4.439*cos(a),.611,.397,.613,ivory,7,4);
  ell(cake,4.24*sin(a),5.146,4.24*cos(a),.614,.612,.633,ivory,7,4);
  if(!(j%2)){
   let x=3.634*sin(a),z=3.634*cos(a);
   ell(cake,x,5.914,z,.582,.87,.571,red,7,4);leafPair(cake,x,6.391,z,.818)
  }
 }
 let candles=new T.Group(),smoke=new T.Group(),age=9;
 for(let j=0;j<6;j++){
  let a=(j+.21)*2*P/6,x=2.029*sin(a),z=2.029*cos(a);
  C(cake,x,6.433,z,.278,2.547,[blue,leaf,cerise,orange,sea,red][j],.278,9);
  for(let k=0;k<4;k++)C(cake,x,5.516+k*.562,z,.294,.157,ivory,.294,9);
  C(cake,x,7.789,z,.057,.452,brown,.057,5);
  ell(candles,x,.474,z,.312,.615,.318,fore,7,5);
  ell(candles,x,.296,z,.328,.338,.343,lamps,7,5);
  tor(smoke,x,j*.436,z,.359,.097,0xb1c4ce,H);
  tor(smoke,x,j*.527+.843,z,.569,.078,ivory,H);
 }
 const flames=batch(candles),puffs=batch(smoke);scene.add(flames,puffs);
 makeEast.blow=()=>{age=0};
 // Sideboard and citrus crockery under the tall east window
 const side=add(o,145,0,187,-H);
 block(side,0,5.572,0,36.94,11.134,9.167,teal,.231);
 block(side,0,11.617,0,37.422,1.041,9.731,honey,.227);
 for(let j=0;j<5;j++)cabinet(side,7.303*(j-2),5.816,4.711,7.33,10.031,cream,j===2);
 for(let j=0;j<4;j++)plate(side,9.439,12.191+j*.364,0,3.151,red);
 mug(side,2.438,12.16,.684,red,1.412);mug(side,-2.713,12.16,.684,sea,1.421);
 pot(side,-11.242,12.16,.223,2.112);hit(side,-11.242,14.616,.223,5.914,5.162,5.921);
 pendant(97,187,sea);
 // Party bunting and wall clock. The hands match the range display.
 const clockFace=ink(384,384,(g,w,h)=>{
  fill(g,0,0,w,h,'#9b4034');dot(g,192,192,183,'#e9423e');dot(g,192,192,165,'#fff5dc');
  for(let j=0;j<60;j++){
   let a=j*P/30,x=sin(a),y=-cos(a);dot(g,192+x*148,192+y*148,j%5?2:3.6,'#184d66');
   if(j%5===0)words(g,String(j/5||12),192+119*x,202+119*y,32,'#1d4c69')
  }
  for(let [a,l,d] of [[9.7*P/6,73,11],[42*P/30,106,9],[.36,117,3]]){
   g.beginPath();g.moveTo(192,192);g.lineTo(192+sin(a)*l,192-cos(a)*l);g.strokeStyle=d>4?'#1b3566':'#f5612f';g.lineWidth=d;g.stroke()
  }
  dot(g,192,192,12,'#fccf55')
 });
 disk(east,154.4,29,.758,7.19,1.486,red,32);
 let clockArt=mesh(east,new T.CircleGeometry(7.099,36),clockFace,154.4,29,1.54);
 for(let i=0;i<11;i++){
  const x=165.606+i*3.964,y=38.6-4.1*sin(i*P/10);
  if(i<10)bar(east,[x,y,1.89],[x+3.964,38.6-4.1*sin((i+1)*P/10),1.89],.073,brown,5);
  const tri=new T.Shape();tri.moveTo(-1.837,0);tri.lineTo(0,-4.511);tri.lineTo(1.837,0);tri.closePath();
  mesh(east,new T.ShapeGeometry(tri),[gold,sea,red,blue,cerise][i%5],x,y,1.89).rotation.z=-.309*cos(i*P/10);
 }
 const citrus=ink(384,512,(g,w,h)=>{
  fill(g,0,0,w,h,'#23858b');for(let i=0;i<22;i++)dot(g,97*i%380,53*i%508,6,'#45aca5');
  words(g,'SUNSHINE',192,82,64,'#fff8ce',345);
  dot(g,188,254,137,'#fde5a3');slice(g,185,261,119,'#ff9f2d');
  dot(g,269,139,59,'#74da6d',25,-.56);
  words(g,'citrus grove',192,469,51,'#fff5c5',327);
 });
 const south=add(o,136.4,23.77,226,P);
 b(south,0,0,.47,15.852,20.921,.821,oak);
 b(south,0,0,.901,14.755,19.74,.309,cream);
 face(south,0,0,1.18,13.476,17.968,citrus);
 const under=shadowMat.clone();under.opacity=.45;
 for(let [x,y,z,w,d] of [[97,.106,187,66,43],[90,16.036,103,13,8],[108,16.046,107,9,9],[106,16.028,99,9.511,5],[112,16.022,100,5,5],[97,13.076,187,16,16],[85.3,16.041,110.3,4.31,4.31],[99,16.023,99,4.14,4.14],[92.5,16.046,51.7,6,6]])
  face(o,x,y,z,w,d,under,-H);
 for(let x of [85,109])for(let z of [168,206])face(o,x,.083,z,14.3,13.824,under,-H);
 for(let x of [69,125])face(o,x,.083,187,14.3,13.824,under,-H);
 breakfast11(o,east);
 makeEast.step=(t,dt)=>{
  age+=dt;
  flames.visible=age>8;flames.position.set(97,-27.04,187);flames.scale.y=1+.137*sin(17*t)+.071*cos(11*t);
  puffs.visible=age<1.23;
  if(puffs.visible){puffs.position.set(97+sin(age*3.26)*.621,-26.741+age*4.868,187);puffs.scale.y=1+age*.446}
  water.scale.x=water.scale.z=.951+.121*cos(19*t);
  if(launch>=0){launch+=dt;if(launch>2.51)launch=-1}
  lever.position.y=-28-(launch>=0&&launch<.29?2.09:0);
  for(let j=0;j<2;j++){
   const a=launch-.291-.164*j,l=Math.min(1,Math.max(0,a/1.643)),u=Math.sin(P*l),s=j?1:-1,
         kick=launch>=0&&a<0?-1.41:0,bounce=a>1.643?Math.abs(sin(11*(a-1.643)))*Math.max(0,1-(a-1.643)*2.5):0;
   const piece=bread[j];
   piece.position.set(90+s*u*3.24,-28.083+kick+u*(j?17.452:15.221)+bounce,103+s*(.994+u*1.372));
   piece.rotation.set(0,.51*u*s,l*s*P*2)
  }
 };
 makeEast.step(0,0)
}

/* The west wing. Coordinates below are measured up from the downstairs floor. */
function makeWest(root){
 const navy=0x1f3354,world=group(root,0,-48,0),live=group(scene,0,-48,0),R=roundBox,
   ivory=0xfff1d8,paper=0xfff8e5,milk=0xfffff6,cream=0xffdea0,wheat=0xe9a658,
   oak=0xb56841,walnut=0x7b3c32,coffee=0x482937,brass=0xf8af32,coal=0x172339,
   blue=0x2479be,teal=0x168f99,petrol=0x06596a,mint=0x6becbb,fern=0x299668,
   pink=0xff847c,orange=0xff8731,coral=0xf14b37,rust=0x9d3540,plum=0x64406e,ice=0xb7e5f1,
   graphite=0x3b506a,silver=0xc6d8e6,both=[-1,1];
 const rainbow=[coral,orange,brass,fern,teal,blue,petrol,plum,pink,ivory];
 let seed=76723,clock=0,spinAt=-20,bathAt=-20;
 const rnd=(q=1)=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)*q;
 const g=(p,x,y,z,a=0)=>{let o=group(p,x,y,z);o.rotation.y=a;return o};
 const ell=(p,x,y,z,w,h,d,c,n=12,m=7)=>{let o=mesh(p,new T.SphereGeometry(1,n,m),c,x,y,z);o.scale.set(w,h,d);return o};
 const dot=(p,x,y,z,r,d,c,n=16)=>{let o=cyl(p,x,y,z,r,d,c,n);o.rotation.x=pi/2;return o};
 const hoop=(p,x,y,z,r,d,c,n=22)=>mesh(p,new T.TorusGeometry(r,d,5,n),c,x,y,z);
 const plate=(p,x,y,z,w,h,c)=>mesh(p,new T.PlaneGeometry(w,h),c,x,y,z);
 const floorArt=(p,x,y,z,w,h,c)=>{let o=plate(p,x,y,z,w,h,c);o.rotation.x=-pi/2;return o};
 const art=(w,h,fn,lit=false)=>new (lit?T.MeshBasicMaterial:T.MeshLambertMaterial)({map:tex(w,h,fn)});
 const lit=flat;
 function stroke(p,x,y,z,x2,y2,z2,r,c,n=8){
   let v=V(x2-x,y2-y,z2-z),o=cyl(p,(x+x2)/2,(y+y2)/2,(z+z2)/2,r,v.length(),c,n);
   o.quaternion.setFromUnitVectors(V(0,1,0),v.normalize());return o
 }
 function hit(p,x,y,z,w,h,d){
    p.updateWorldMatrix(true,false);const m=p.matrixWorld.elements,u=V(x,y,z).applyMatrix4(p.matrixWorld);
    solid(u.x,u.y,u.z,abs(m[0])*w+abs(m[8])*d,h,abs(m[2])*w+abs(m[10])*d)
 }
 function block(p,x,y,z,w,h,d,c,r=.12){
    hit(p,x,y,z,w,h,d);return r?R(p,x,y,z,w,h,d,c,r):cube(p,x,y,z,w,h,d,c)
 }
 function oval(ctx,x,y,rx,ry,c,a=0){ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(x,y,rx,ry,a,0,tau);ctx.fill()}
 function rect(ctx,x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(x,y,w,h)}
 function poly(ctx,pts,c,thick=0){
    ctx.beginPath();for(let a of pts)ctx.lineTo(...a);
    if(thick){ctx.strokeStyle=c;ctx.lineWidth=thick;ctx.stroke()}else{ctx.fillStyle=c;ctx.fill()}
 }
 function text(ctx,s,x,y,size,c,maxw){ctx.font='900 '+size+'px Arial,sans-serif';ctx.fillStyle=c;ctx.textAlign='center';ctx.fillText(s,x,y,maxw)}
 function sky(ctx,h,...colors){let f=ctx.createLinearGradient(0,0,0,h);colors.forEach((c,i)=>f.addColorStop(i/(colors.length-1),c));return f}
 function grain(ctx,w,h,n=8500){for(let i=0;i<n;i++)rect(ctx,rnd(w),rnd(h),rnd(3)+1,rnd(3)+1,i%2?'#ffefbf1a':'#733c2712')}
 function bowl(p,x,y,z,r,c){
   cyl(p,x,y+r*.259,z,r,r*.519,c,24,r*.59);hoop(p,x,y+r*.509,z,r,.052*r,ivory).rotation.x=pi/2
 }
 function plant(p,x,y,z,k=1){
   const pot=g(p,x,y,z);pot.scale.setScalar(k);cyl(pot,0,1.76,0,2.302,3.472,coral,18,1.72);
   cyl(pot,0,3.301,0,2.432,.61,pink,18);
   cyl(pot,0,3.621,0,2.208,.083,walnut,18);
   for(let j=0;j<3;j++)cyl(pot,0,.885+j*.413,0,1.93+j*.067,.133,ivory,18);
   for(let j=0;j<14;j++){
     let shoot=g(pot,0,3.46,0,j*2.401),height=2.44+j*.509,tilt=.88-.055*j;
     stroke(shoot,0,0,0,0,height,2.601-.154*j,.111,0x278149,6);
     const leaf=g(shoot,0,height,2.601-.154*j);leaf.rotation.x=tilt;
     let c=[0x5eb837,0x007e61,0x10ad80,0x328641,0xb1d94f][j%5];
     frond25(leaf,0,0,0,1.217,4.89,c,j).rotation.z=.234*sin(j*2.44)
   }
 }
 const tile=(dark,light,accent,w=8)=>art(768,768,(c,W,H)=>{
   rect(c,0,0,W,H,dark);let r=768/w;
   for(let j=0;j<w;j++)for(let i=0;i<w;i++){
     let x=i*r,y=j*r;rect(c,x+1.85,y+1.85,r-3.7,r-3.7,(j+i)%2?light:accent);
     rect(c,x+2,y+2,r-4,1.8,'#ffffff91');rect(c,x+3,y+r-4,r-6,2,'#39657531');
     if((j+i)%2===1)poly(c,[[x+6,y+8],[x+r*.32,y+8],[x+6,y+r*.32]],'#ffffff3a')
   }
   grain(c,W,H,6400)
 });
 const bathFloor=tile('#6eaaad','#8ed8d4','#fff6dc',16),washFloor=tile('#d6b590','#ecd8ae','#ffedc7',12);
 const wallTile=tile('#91bdc2','#e2fff8','#c5eeed',9),panel=0x215669;
 floorArt(world,-116,.042,78,67.8,63.9,bathFloor);
 floorArt(world,-63.5,.042,78,36.99,63.9,washFloor);
 // Doors have deep jambs, passable thresholds, and continuous trim on both sides.
 function wallRun(p,a,b,front,back,tiled=0){
   let x=(a+b)/2,w=b-a;
   block(p,x,22.5,0,w,45,1.19,front,0);
   for(let s of both){
     cube(p,x,22.5,s*.602,w-.025,44.95,.081,s===1?front:back);
     if(tiled===s){
       let count=Math.max(1,Math.round(w/27));
       for(let i=0;i<count;i++)plate(p,a+w*(.5+i)/count,11.29,.713*s,w/count,22.582,wallTile).rotation.y=s===1?0:pi;
     }else{
       cube(p,x,4.2,.649*s,w,8.4,.071,ivory);
       for(let i=a+1;i<b;i+=4.737)cube(p,i,4.35,.716*s,.194,7.74,.12,cream)
     }
     for(let [y,dy,d,c] of [[.56,1.11,.529,wheat],[1.18,.283,.396,ivory],[tiled===s?22.55:8.443,.581,.424,tiled===s?teal:oak],[tiled===s?23.03:8.863,.274,.372,cream],[44.401,1.16,.741,ivory]]){
       cube(p,x,y,s*.721,w,dy,d,c)
     }
   }
 }
 function door(p,x,front,back){
   block(p,x,40.12,0,16,9.76,1.198,front,0);
   for(let s of both){
     R(p,x+s*8.372,17.721,0,1.013,35.442,2.059,ivory,.126);
     R(p,x+s*8.391,.649,0,1.191,1.299,2.172,cream,.095);
     cube(p,x,40.119,s*.616,15.94,9.68,.069,s===1?front:back);
     cube(p,x,44.392,s*.712,15.94,1.188,.722,ivory)
   }
   R(p,x,35.661,0,18.146,1.339,2.219,ivory,.125);R(p,x,36.649,0,18.53,.65,2.479,cream,.144);
   cube(p,x,.064,0,16,.101,1.699,oak)
 }
 let cross=g(world,0,0,110);
 wallRun(cross,-150,-145,panel,teal,-1);door(cross,-137,panel,teal);
 wallRun(cross,-129,-82,panel,teal,-1);wallRun(cross,-82,-69,panel,0xe39460);
 door(cross,-61,panel,0xe39460);wallRun(cross,-53,-45,panel,0xe39460);
 for(let [x,lo,color,flr,tiled] of [[-82,74,0xe39460,teal,-1],[-45,82,0xf1bd81,0xe39460,0]]){
    const w=g(world,x,0,0,pi/2);
    wallRun(w,-109.79,-lo-16,color,flr,tiled);wallRun(w,-lo,-46,color,flr,tiled);
    door(w,-lo-8,color,flr)
 }
 // Curved retro medallions, hand-tufted borders and fringe on the lounge rug.
 const carpet=art(1024,1024,(c,w,h)=>{
    const key='#fbd67e',ocean='#134e65',bone='#ffe9b1';
    for(const [k,col]of [[0,ocean],[11,key],[17,'#de4c31'],[30,'#f88a51'],[71,'#e55d36'],[82,bone],[96,ocean],[105,'#1b9693'],[120,'#0d7e82']])rect(c,k,k,w-2*k,h-2*k,col);
    for(let j=0;j<4;j++){
      for(let i=0;i<16;i++){
        const x=70+i*56;
        poly(c,[[x-21,50],[x,34],[x+21,50],[x,66]],i%2?bone:ocean)
      }
      c.translate(1024,0);c.rotate(pi/2)
    }
    for(let i=0;i<9;i++)for(let j=0;j<9;j++){
       let x=168+i*86,y=168+j*86;
       poly(c,[[x-37,y],[x,y-38],[x+37,y],[x,y+38]],(i+j)%2?'#148889':'#257889')
    }
    c.translate(512,512);
    for(let i=0;i<8;i++){
      oval(c,0,254,93,123,'#ffce69');oval(c,0,254,79,110,'#e85542');
      oval(c,0,309,35,52,bone);c.rotate(pi/4)
    }
    for(const [r,col] of [[240,ocean],[215,bone],[200,'#0da19a'],[182,ocean],[121,'#f17440']])oval(c,0,0,r,r,col);
    starPath(c,0,0,169,key);c.translate(-512,-512);grain(c,w,h,37000)
 });
 floorArt(world,-99,.046,166,55,56,carpet);
 for(let i=0;i<52;i++)for(let s of both)cube(world,-125.873+1.047*i,.073,166+28.63*s,.498,.087,1.74,0xffe3a7).rotation.y=.109*sin(i);
 // Vintage entertainment cabinet.
 const cabinet=g(world,-99,0,116.6);
 for(let s of both)for(let k of both)R(cabinet,s*20.982,.602,k*3.798,1.119,1.216,1.373,walnut,.14);
 block(cabinet,0,3.947,0,46.41,5.821,9.74,walnut,.236);
 block(cabinet,0,6.709,0,46.77,.58,10.302,wheat,.161);
 for(let j=-1;j<=1;j++){
    let q=g(cabinet,j*15.123,3.929,4.854);
    R(q,0,0,.025,14.527,4.052,.232,j?oak:coffee,.094);
    if(j){
      for(let i=0;i<22;i++)cube(q,-6.727+i*.647,0,.173,.174,3.777,.211,0xda8545);
      cube(q,0,.525,.299,4.135,.36,.462,brass)
    }else{
      R(q,0,-.241,.271,12.439,2.912,.527,coal,.172);
      for(let i=0;i<5;i++)cube(q,-4.643+i*.937,-.677,.566,.701,.28,.122,graphite);
      cube(q,-2.652,.37,.558,4.831,.417,.088,0x020e1f);
      for(let i=0;i<6;i++)cube(q,.674+i*.33,-.724,.552,.127,.448+rnd(.949),.071,lit(mint));
      dot(q,4.671,-.194,.596,.716,.292,graphite,20);
      dot(q,4.671,-.194,.781,.553,.124,silver,20)
    }
 }
 hit(cabinet,0,.565,0,43.209,1.143,8.038);
 for(let s of both){
    R(cabinet,s*13.713,7.264,-1.198,3.53,.522,5.591,graphite,.168);
    R(cabinet,s*13.713,8.393,-1.658,1.833,2.829,2.038,coal,.181)
 }
 block(cabinet,0,20.787,-2.327,38.86,23.524,2.451,coal,.63);
 cube(cabinet,0,20.843,-1.036,37.661,21.682,.177,0x0d192e);
 cube(cabinet,0,9.518,-1.018,3.327,.128,.2,lit(ice));
 dot(cabinet,17.251,9.484,-.947,.173,.084,lit(mint));
 for(let s of both){
   const p=g(cabinet,s*21.473,7,.045);
   block(p,0,5.857,0,3.57,11.702,5.93,coffee,.318);
   R(p,0,5.82,2.836,3.269,11.168,.336,coal,.165);
   for(let [y,r] of [[2.12,1.26],[5.842,1.26],[9.562,.819]]){
     dot(p,0,y,3.032,r,.15,graphite,20);
     hoop(p,0,y,3.116,r*.934,.108,brass);
     dot(p,0,y,3.132,r*.803,.133,coal);
     ell(p,0,y,3.205,r*.471,r*.471,.222,silver)
   }
 }
 // A low-resolution TV broadcast is re-drawn only near the set.
 const names=['Jet Cat in Orbit','Reef TV','Sunset Circuit'],screenTex=tex(576,324,()=>{}),screen=screenTex.image.getContext('2d');
 screenTex.generateMipmaps=false;screenTex.minFilter=T.LinearFilter;
 plate(cabinet,0,20.856,-.927,37.382,21.027,new T.MeshBasicMaterial({map:screenTex}));
 let channel=0,painted=-2;
 function show(t){
    const c=screen;c.save();c.lineJoin=c.lineCap='round';
    if(channel===0){
      rect(c,0,0,576,324,sky(c,324,'#151a4d','#343689','#b258bb'));
      for(let i=0;i<86;i++){
        let x=(i*43.789+576-t*(((i%4)+1)*7)%576)%576;
        starPath(c,x,(i*103.35)%324,1.22+1.071*(i%4),'#fff5da',t*.31+i)
      }
      c.save();c.translate(458,145);c.rotate(-.355);
      oval(c,0,0,137,24,'#bc95ed');oval(c,0,0,83,83,'#ffb837');oval(c,0,-12,78,61,'#ff7f32');
      for(let j=0;j<4;j++)oval(c,0,-38+j*16,51+j*6,5,'#ffc25e');
      c.beginPath();c.ellipse(0,0,137,24,0,0,pi);c.strokeStyle='#faaff8';c.lineWidth=13;c.stroke();c.restore();
      c.save();c.translate(133+45*sin(t*.81),169+21*cos(2*t));c.rotate(.182*sin(t*1.73));
      poly(c,[[-51,-25],[-112-19*sin(t*10),-6],[-50,16]],'#fc5849');poly(c,[[-50,-17],[-91,0],[-50,9]],'#ffdb47');
      oval(c,0,0,78,36,'#4579bb');oval(c,0,-12,72,32,'#78effc');
      const rows=['110000000011','121000000121','122111111221','111111111111','114411114411','114411114411','111113311111','011111111110'];
      rows.forEach((row,j)=>[...row].forEach((d,i)=>{if(+d)rect(c,-54+9*i,-101+9*j,9.1,9.1,['','#fff4d6','#ef874d','#df4224','#20203e'][d])}));
      for(let j=-1;j<2;j++)oval(c,j*39,7-6*abs(j),7,7,'#fff68e');c.restore();
      text(c,'JET CAT',288,286,67,'#96326e',454);text(c,'JET CAT',288,280,67,'#ffed9d',454)
    }else if(channel===1){
      rect(c,0,0,576,324,sky(c,324,'#2ee0d8','#087cb2','#0a2158'));
      for(let i=0;i<12;i++)poly(c,[[i*58,0],[i*58+27,0],[i*58-92+19*sin(t+i),230]],'#c5f7ff24');
      for(let i=0;i<17;i++){
        let x=35*i,y=183+52*cos(i);
        poly(c,[[x,324],[x+14,y+68],[x-13+8*cos(t+i),y],[x+34,259],[x+21,324]],i%2?'#0b5163':'#037c75')
      }
      for(let j=0;j<7;j++){
        let x=((t*(27+j*4)+j*77)%730)-70,y=95+j*19+16*sin(j+t*2),s=j===0?1.44:.77;
        c.save();c.translate(x,y);c.scale(s,s);
        poly(c,[[-25,0],[-49,-20],[-45+4*sin(t*14),20]],'#ff9842');oval(c,0,0,34,22,j%3?'#ffd440':'#fc683e');
        oval(c,12,-6,8,8,'white');oval(c,15,-6,5,5,'#163357');c.restore()
      }
      for(let i=0;i<21;i++){c.beginPath();c.arc((31*i)%576,324-(i*47+t*44)%350,i%5+3,0,tau);c.lineWidth=2;c.strokeStyle='#cbffffba';c.stroke()}
      text(c,'REEF TV',438,293,46,'#fffae4',230)
    }else if(channel===3){paintSignal16(c,t)
    }else{
      rect(c,0,0,576,324,sky(c,354,'#23216f','#d14f96','#ff9539'));
      oval(c,288,143,92,92,'#ffcb55');for(let j=0;j<5;j++)rect(c,198,94+j*16,178,4+j,'#e85881');
      for(let j=0;j<9;j++)poly(c,[[j*83-80,204],[j*83-30,82+93*abs(sin(2.24*j))],[j*83+40,204]],'#3d3479');
      poly(c,[[0,324],[255,196],[321,196],[576,324]],'#2b2d52');
      for(let j=0;j<11;j++){
         let a=((j+t*9)%11/11)**2;rect(c,285-3*a,193+a*132,5+10*a,2+11*a,'#ffdb81')
      }
      let x=278+85*sin(2*t);rect(c,x-64,266,128,31,'#ff4336');rect(c,x-41,244,82,29,'#fc5840');rect(c,x-34,249,68,16,'#9dfbff');
      for(let b of both){rect(c,x+b*46-13,291,27,16,'#141538');rect(c,x+b*44-9,273,19,10,'#ffecac')}
      text(c,'SUNSET CIRCUIT',288,87,52,'#fff4ac',495)
    }
    rect(c,22,18,81,31,'#17223dca');text(c,'CH 0'+(channel+1),63,41,20,'#ffffff',71);
    for(let y=1;y<324;y+=4)rect(c,0,y,576,1,'#101e4521');
    c.restore();screenTex.needsUpdate=true;painted=t
 }
 makeWest.tv=()=>{channel=(channel+1)%(story13?4:3);if(channel===3)tune16();show(clock);return names[channel]||'Channel 04'};
 show(0);
 // Walnut coffee table, popcorn and a TV remote.
 const table=g(world,-99,0,163);
 for(let s of both)for(let z of both){
   let x=12.049*s,k=6.234*z;
   block(table,x,3.049,k,1.401,6.097,1.447,walnut,.155);
   R(table,x,.45,k,1.452,.898,1.48,brass,.094)
 }
 hit(table,0,6.48,0,28,1.04,16);R(table,0,6.395,0,28,.87,16,oak,.415);R(table,0,6.862,0,27.695,.276,15.717,0xe49a55,.134);
 const snack=g(table,-9.48,7,-1.245);
 hit(snack,0,2.122,0,4.212,4.24,4.202);
 cyl(snack,0,1.831,0,2.22,3.664,ivory,24,1.622);
 for(let i=0;i<12;i++){
   let p=g(snack,0,0,0,i*pi/6);
   cube(p,0,1.824,1.895,.45,3.612,.075,coral).rotation.x=.163
 }
 hoop(snack,0,3.63,0,2.202,.12,coral).rotation.x=pi/2;
 for(let j=0;j<44;j++){
   let a=j*2.4,r=1.842*sqrt(j/44);
   ell(snack,r*cos(a),4.331-.313*r+rnd(.256),r*sin(a),.479,.479,.429,[ivory,cream,0xffd873][j%3],7,4)
 }
 for(let j=0;j<8;j++)ell(table,-5.35+2*sin(j*2),7.25,1.64+2.852*cos(j*1.6),.435,.273,.367,cream,7,4);
 localRemote();
 function localRemote(){
   let r=g(table,10,7,2,-.426);R(r,0,.234,0,2.855,.481,6.915,coal,.23);
   for(let j=0;j<4;j++)for(let k=-1;k<=1;k++)dot(r,k*.754,.495,2.494-j*.712,.234,.124,j===0?rainbow[k+2]:silver,9).rotation.x=0;
   cyl(r,0,.514,-1.05,.992,.184,graphite,18);cyl(r,0,.61,-1.05,.537,.194,teal,16);cyl(r,-.797,.528,-2.641,.297,.197,coral,12);
 }
 function books(p,x,y,z,n){
   let left=x;
   for(let j=0;j<n;j++){
     const w=.535+rnd(.718),h=3.68+rnd(1.63),d=3.443+rnd(.48);
     let c=rainbow[(rnd(10)|0)];
     cube(p,left+w/2,y+h/2,z,w,h,d,c);cube(p,left+w/2,y+h/2,z-.219,w*.786,h+.04,d-.298,ivory);
     for(let k of [h-.388,.437])cube(p,left+w/2,y+k,z+d*.5,w*.951,.157,.046,brass);
     left+=w+.066
   }
 }
 const shelves=g(world,-56.46,0,221.916,pi);
 block(shelves,0,14.876,-2.763,18.1,29.75,.626,walnut);
 for(let s of both)block(shelves,s*8.628,15,0,.846,30,6.204,wheat);
 for(let j=0;j<6;j++){
    let y=.628+5.911*j;block(shelves,0,y,0,18.521,.741,6.324,oak);
    if(j===5)break;
    let a=j%2?-.964:-7.802;
    books(shelves,a,y+.38,.528,7);hit(shelves,a+3.766,y+2.58,.528,7.516,4.35,3.848);
    if(j===1||j===4){
       let k=j===1?-5:5;
       cyl(shelves,k,y+1.132,.7,1.55,1.45,j===1?coral:teal,16,1.029);
       ell(shelves,k,y+2.712,.7,1.705,1.479,1.669,mint);
       cyl(shelves,k,y+4.163,.7,.736,.967,teal,16,.64)
    }
 }
 // A little bonus climb beside the books.
 for(let j=0;j<5;j++){
    let r=g(world,-61.588,.746+j*1.417,209.878,.093*sin(j*2.131));
    R(r,0,0,0,8.641,1.341,6.163,rainbow[j*2],.189);
    cube(r,0,0,.261,8.134,.959,5.915,paper)
 }
 hit(world,-61.588,3.536,209.878,8.665,7.072,6.21);
 // Deep-buttoned velvet couch.
 function seat(x,z,width,chair){
   let p=g(world,x,0,z,chair?pi/2:pi),length=chair?15.723:19,n=chair?1:3;
   const a=chair?0xbb4b32:petrol,b=chair?0xff8750:0x269f9c,c=chair?0xffae64:0x48bfb1;
   for(let s of both)for(let k of both){
      let lx=s*(width*.5-2.38),lz=k*(length*.5-2.21);
      cyl(p,lx,1.147,lz,.917,2.294,walnut,8,.648);hit(p,lx,1.147,lz,1.597,2.294,1.597)
   }
   block(p,0,4.236,0,width,4.941,length,a,1.458);
   R(p,0,3.378,0,width+.127,.448,length+.122,b,.186);
   block(p,0,10.28,-length*.5+2.44,width-.846,12.829,4.869,a,1.78);
   for(let s of both){
     block(p,s*(width/2-1.843),8.077,.522,3.769,7.539,length-.079,b,1.784);
     R(p,s*(width/2-1.843),10.235,.522,3.824,.388,length-.032,c,.178)
   }
   let f=(width-7.246)/n;
   for(let j=0;j<n;j++){
      let x=(j-(n-1)/2)*f;
      block(p,x,7.747,2.299,f-.097,2.506,length-4.374,b,1.157);
      R(p,x,7.802,2.299,f+.04,.209,length-4.279,c,.091);
      let q=g(p,x,12.535,-length*.5+5.814);q.rotation.x=-.188;
      R(q,0,0,0,f-.139,8.638,3.662,b,1.765);
      hit(p,x,12.92,-length*.5+5.742,f-.135,7.82,3.582);
      for(let s of both)dot(q,s*f*.209,.464,1.815,.424,.185,a)
   }
   return p
 }
 const couch=seat(-99,198.5,52,false),chair=seat(-136,157,19.47,true);
 function cushion(p,x,y,z,k,c,a){
    let o=g(p,x,y,z);o.scale.setScalar(k);o.rotation.z=a;o.rotation.x=-.36;
    R(o,0,0,0,7.13,7.176,2.821,c,1.378);
    R(o,0,0,0,7.206,7.247,.236,cream,.112);
    for(let j=-1;j<=1;j++)cube(o,0,j*1.293,1.421,4.839,.58,.048,j===0?ivory:brass).rotation.z=.69;
    hit(p,x,y,z,6.8*k,6.25*k,3.359*k)
 }
 cushion(couch,-17.9,12.409,.417,1.07,coral,-.283);cushion(couch,16.779,12.833,.386,1.192,brass,.316);cushion(chair,0,11.64,1,.831,teal,.39);
 for(let [x,z,y,c] of [[-129,177,3.17,brass],[-120,182,4.596,coral]]){
   block(world,x,y/2,z,9.709,y,8.891,c,1.54);R(world,x,y/2,z,9.798,.319,8.989,cream,.134)
 }
 // Reading lamp and greenery
 const lamp=g(world,-66,0,191);
 hit(lamp,0,12.122,0,1.014,24.239,1.014);hit(lamp,0,22.3,0,7.848,7.936,7.848);
 cyl(lamp,0,.385,0,3.955,.748,oak,24);cyl(lamp,0,1.163,0,2.144,.86,brass,20,3.517);
 cyl(lamp,0,12,.0,.332,22,brass,12);
 cyl(lamp,0,22.43,0,3.294,7.83,lit(0xffd886),32,5.498);
 for(let k=0;k<18;k++){
    let q=g(lamp,0,0,0,k*pi/9);cube(q,0,22.348,4.458,.143,7.98,.155,lit(0xffefbc)).rotation.x=-.274
 }
 for(let [r,y] of [[3.324,26.289],[5.506,18.568]])hoop(lamp,0,y,0,r,.17,coral,32).rotation.x=pi/2;
 stroke(lamp,2.443,21,0,2.443,15.578,0,.079,walnut);ell(lamp,2.443,15.381,0,.38,.481,.37,brass);
 for(let [x,z,r] of [[-143,124,1.31],[-55,148,1.26],[-131,218,.731]]){
    plant(world,x,0,z,r);hit(world,x,3.949*r,z,5.182*r,7.89*r,5.18*r)
 }
 // Fire bricks, a pair of blue vases and a dancing hearth.
 const hearth=g(world,-145.5,0,206,pi/2),flame=g(live,-145.5,0,206,pi/2);
 block(hearth,0,7.639,0,24.354,15.276,7.614,0xd46645,.188);
 for(let j=0;j<7;j++)for(let i=0;i<6;i++){
    let a=-10.012+i*4.018;
    R(hearth,a,1.893+j*1.913,3.788,3.928,1.783,.403,[0xcd5d3b,0xc85134,0xe1724e][(i+j*13)%3],.101)
 }
 block(hearth,0,15.447,0,26.204,1.106,8.899,ivory,.31);
 R(hearth,0,14.721,.588,25.24,.715,7.916,cream,.21);
 R(hearth,0,5.882,4.115,17.58,11.784,.652,walnut,.311);
 R(hearth,0,5.736,4.469,15.503,10.672,.328,0x401f2b,.125);
 block(hearth,0,.796,4.257,23.689,1.581,5.51,ivory,.2);
 for(let s of both){
   stroke(hearth,-6,2.072+s*.23,5.928,6,2.221-s*.21,5.809,.63,walnut,9);
   dot(hearth,6*s,2.023,6.214,.711,1.134,oak);
   ell(hearth,9.75*s,18.39,0,1.996,2.513,2.199,teal);
   cyl(hearth,9.75*s,20.916,0,1.131,2.42,teal,16,1.466);
   cyl(hearth,9.75*s,21.986,0,1.28,.577,brass,16)
 }
 const tongue=new T.Shape();tongue.moveTo(0,0);
 tongue.bezierCurveTo(-2,.28,-1.731,1.263,-.452,2.476);tongue.quadraticCurveTo(.337,3.836,-.307,5.361);
 tongue.bezierCurveTo(1.584,3.62,2.219,.272,0,0);
 const tongues=new T.InstancedMesh(new T.ShapeGeometry(tongue,7),lit(0xffffff),14);
 for(let j=0;j<14;j++)tongues.setColorAt(j,new T.Color(j%2?0xffd947:0xff6828));
 flame.add(tongues);tongues.boundingSphere=new T.Sphere(V(0,6,5),11);
 floorArt(hearth,0,.092,9.081,25.73,12.37,new T.MeshBasicMaterial({map:shadowTex,color:0xff8436,blending:T.AdditiveBlending,transparent:true,opacity:.44,depthWrite:false}));
 const hill=art(512,336,(c,w,h)=>{
   rect(c,0,0,w,h,sky(c,h,'#27538f','#ff936a','#ffdb63'));oval(c,376,128,61,61,'#ffed95');
   for(let j=0;j<5;j++){
      let pts=[[0,h]];for(let k=0;k<=32;k++)pts.push([k*16,166+j*27+28*sin(k*.276+j*1.83)-21*cos(k*1.277+j)]);
      pts.push([w,h]);poly(c,pts,['#987591','#5c5981','#40417a','#3a406a','#213050'][j])
   }
   for(let j=0;j<45;j++)starPath(c,rnd(w),rnd(125),rnd(4),'#fff2cc')
 });
 const painting=g(hearth,0,31.792,-3.477);
 R(painting,0,0,0,21,14.498,.694,walnut,.194);cube(painting,0,0,.335,19.822,13.363,.225,ivory);
 plate(painting,0,0,.489,18.694,12.3,hill);
 // Ceramic bathtub, soap foam and a whale mat.
 const tub=g(world,-137,0,71);
 // The tub is a ceramic shell with an open well.
 housing9(root,-146.68,-127.32,53.18,88.82,-47.94,-39.31,ivory,[0],.56);
 housing9(root,-146.99,-127.01,52.86,89.14,-39.63,-39.04,milk,[0],.28);
 R(tub,0,.51,0,19.391,.77,35.752,0x85cacf,.26);
 makeBasin9(root,0);
 for(let i=0;i<66;i++){
    let a=rnd(tau),u=sin(a),v=cos(a),r=.26+rnd(.84);
    ell(tub,7.75*Math.sign(u)*sqrt(abs(u)),8.381,15.415*Math.sign(v)*sqrt(abs(v)),r,.866*r,r,i%3?paper:ice,8,5)
 }
 function tap(p,x,y,z,k){
   let q=g(p,x,y,z);q.scale.setScalar(k);
   cyl(q,0,2.17,0,.32,4.26,silver,12);
   R(q,0,4.217,1.419,.632,.656,3.563,silver,.311);
   cyl(q,0,3.856,2.811,.427,.667,graphite,12);
   for(let s of both){
      cyl(q,s*1.746,.577,0,.502,1.154,silver,10);
      R(q,s*1.746,1.392,0,1.692,.46,.694,s===1?blue:coral,.211)
   }
 }
 tap(tub,0,8.98,-17.165,1.36);
 const foam=new T.InstancedMesh(new T.SphereGeometry(1,9,6),new T.MeshPhongMaterial({color:0x9beaff,transparent:true,opacity:.416,depthWrite:false,specular:0xfffffe,shininess:55}),39);
 const flecks=new T.InstancedMesh(new T.SphereGeometry(1,6,4),lit(0xe5ffff),39),matrix=new T.Object3D();
 let spout=g(live,-137,0,71);spout.add(foam,flecks);
 foam.frustumCulled=flecks.frustumCulled=false;
 makeWest.bath=()=>{bathAt=clock};
 function tickFoam(t){
    let u=t-bathAt,spell=clamp(u*2.13,0,1)*clamp((8-u)*.518,0,1);
    foam.count=flecks.count=spell>0?39:9;
    for(let j=0;j<foam.count;j++){
       let a=(t*(.094+.033*sin(j*7.447))+j*.367)%1;
       let x=sin(3.3*j+t*.331)*(6.24+spell*3.14),y=9.2+(9.99+19.177*spell)*a,z=13*sin(j*1.772)+sin(t+j)*1.825;
       let r=(.64+.386*sin(j*3.741))*(1+spell*.727)*min(1,(1-a)*7,a*11)*(j<9?1:spell);
       matrix.position.set(x,y,z);matrix.scale.setScalar(r);matrix.updateMatrix();foam.setMatrixAt(j,matrix.matrix);
       matrix.position.set(x+.816*r,y+.52*r,z+.19*r);matrix.scale.setScalar(r*.133);matrix.updateMatrix();flecks.setMatrixAt(j,matrix.matrix)
    }
    foam.instanceMatrix.needsUpdate=flecks.instanceMatrix.needsUpdate=true
 }
 const mat=art(768,512,(c,w,h)=>{
    rect(c,0,0,w,h,'#145688');rect(c,12,12,w-24,h-24,'#fff7c0');rect(c,24,24,w-48,h-48,'#21adc9');
    for(let i=0;i<13;i++)for(let j=0;j<7;j++)poly(c,[[38+i*53,50+j*67],[61+i*53,63+j*67],[85+i*53,50+j*67]],'#75d8e9',6);
    oval(c,334,300,193,120,'#153f84');oval(c,317,334,171,81,'#fef4d2');
    oval(c,331,279,186,87,'#234b99');oval(c,491,301,109,33,'#234b99',-.561);
    for(let s of both)oval(c,579+s*40,211,37,79,'#164886',s*.696);
    oval(c,222,273,23,23,'#162650');oval(c,228,266,8,8,'white');oval(c,268,305,25,13,'#ff8a90');
    for(let i=-1;i<=1;i++)oval(c,344+i*39,115+abs(i)*14,16,49,'#ffeeca',i*.629);
    grain(c,w,h)
 });
 floorArt(world,-110,.089,78,24,16,mat);
 const vanity=g(world,-104.5,0,53);
 housing9(root,-121.42,-87.58,47.524,58.476,-47.98,-35.86,teal,[2,3],.31);
 housing9(root,-122,-87,47,59,-36.07,-35.0,ivory,[2,3],.216);
 makeBasin9(root,2);makeBasin9(root,3);
 for(let s of both){
    const unit=g(vanity,s*8.46,0,0);
    for(let j of both){
       R(unit,4.036*j,6.119,5.551,7.875,9.496,.526,0x5dbcb9,.238);
       R(unit,4.036*j,6.119,5.837,6.663,8.41,.126,0x39a6a0,.062);
       dot(unit,1.325*j,8.713,6.116,.491,.658,brass)
    }
    tap(unit,0,13,-4.119,.875);
    R(unit,0,25.833,-5.946,15.19,18.959,1.21,brass,.533);
    R(unit,0,25.833,-5.326,14.342,18.154,.122,0x84c5dc,.046);
    R(unit,0,25.833,-5.239,13.888,17.69,.092,ice,.043);
    for(let j of [0,1])cube(unit,-2.141+2.287*j,26.81,-5.177,j?.674:2.236,15.973,.034,0xd5f7ff).rotation.z=-.528;
    cube(unit,0,36.369,-5.12,12.297,1.22,1.57,lit(0xffebb5))
 }
 function bottle(p,x,y,z,c,k){
   let q=g(p,x,y,z);q.scale.setScalar(k);R(q,0,2,0,2.516,3.944,1.92,c,.568);
   cube(q,0,2.136,.941,2.09,1.639,.119,ivory);dot(q,0,2.117,1.05,.53,.13,c);
   cyl(q,0,4.321,0,.706,.866,ivory,12);cyl(q,0,4.831,0,.633,.401,navy,12)
 }
 bottle(vanity,0,13,3.38,pink,.624);bottle(tub,6.42,8.951,-16.41,teal,.72);
 const wc=g(world,-93,0,101.492,pi);
 hit(wc,0,4.583,0,8.876,9.133,12.131);
 cyl(wc,0,2.842,0,3.776,5.663,paper,18,2.455);
 ell(wc,0,5.961,.63,4.618,2.437,6.402,ivory,20,9);
 ell(wc,0,7.734,.797,4.75,.531,6.411,ice,20,7);
 ell(wc,0,8.218,.891,4.763,.531,6.396,paper,20,7);
 block(wc,0,9.911,-5.992,9.132,9.262,3.38,paper,.81);
 R(wc,0,14.708,-5.99,9.673,.551,3.762,milk,.243);
 cyl(wc,0,15.048,-5.883,.713,.154,silver);
 // The wall-mounted towel rail and paper roll.
 const rail=g(world,-116,18,108.25,pi);
 stroke(rail,-10.35,0,.893,10.35,0,.893,.238,brass,12);
 for(let s of both){
    dot(rail,10.112*s,0,.52,.411,1.252,silver,12);
    let q=g(rail,s*4.174,-5.422,1.221);
    R(q,0,0,0,6.991,11.942,1.074,s===1?coral:teal,.49);
    R(q,0,-4.138,.531,6.862,.471,.058,ivory,.02);
    R(q,0,-4.917,.531,6.862,.16,.058,cream,.02);
    for(let k of [-1,0,1])R(q,k*1.937,.798,.347,.737,10.075,.506,s===1?0xff7753:0x2ba7b1,.225)
 }
 const holder=g(world,-101.662,11.617,106.376);
 for(let s of both)stroke(holder,s*2.062,0,.114,s*2.062,0,2.702,.23,silver);
 stroke(holder,-2.39,0,0,2.39,0,0,.236,oak);
 cyl(holder,0,0,0,1.626,3.727,paper,22).rotation.z=pi/2;
 cube(holder,0,-1.711,-1.555,3.626,3.45,.136,milk);
 for(let s of both)cyl(holder,1.871*s,0,0,.408,.064,walnut,10).rotation.z=pi/2;
 const towel=g(world,-116,0,98);
 for(let j=0;j<3;j++)R(towel,.445*sin(j*3.7),.743+1.344*j,0,10.238,1.567,6.327,[teal,ivory,coral][j],.756);
 hit(towel,0,2.128,0,10.31,4.256,6.33);
 plant(world,-87,0,65,.906);hit(world,-87,3.62,65,4.72,7.24,4.72);
 // Front-loading washer and dryer.
 const drums=[];
 const sign=art(384,92,(c,w,h)=>{rect(c,0,0,w,h,'#113657');text(c,'BUBBLE CO.',w/2,70,58,'#6df3d7',335)});
 for(let j=0;j<2;j++){
   let x=-71.46+j*16.23,frame=g(world,x,0,56.1),q=g(live,x,7.364,64.189);
   block(frame,0,8.474,0,15.978,16.958,15.51,j?ice:paper,.411);
   R(frame,0,.746,7.788,15.38,1.109,.326,graphite,.126);
   R(frame,0,14.171,7.781,14.988,3.044,.319,navy,.144);
   plate(frame,-3.397,14.177,7.957,7.686,1.842,sign);
   dot(frame,2.493,14.192,8.104,1.333,.491,silver);dot(frame,2.493,14.192,8.367,.968,.116,graphite);
   for(let k=0;k<4;k++)dot(frame,5.11+k%2*1.19,13.614+(k>1?1:0),7.978,.338,.397,lit(k===0?coral:k===1?brass:mint));
   dot(frame,0,7.364,7.894,5.092,.367,navy,42);
   hoop(frame,0,7.364,8.109,5.021,.414,silver,38);
   hoop(frame,0,7.364,8.261,4.541,.199,teal,36);
   let raw=new T.Group();
   for(let k=0;k<9;k++){
      let a=k*2.389,r=3.056-.071*k;
      let cloth=ell(raw,r*cos(a),r*sin(a),.015*k,.975,1.763,.254,rainbow[(j*3+k)%10],9,5);cloth.rotation.z=a;
      ell(raw,3.931*cos(a),3.931*sin(a),.181,.261,.262,.184,paper,7,4)
   }
   ell(raw,0,0,.186,1.732,1.682,.214,j?coral:brass);
   q.add(batch(raw));drums.push(q);
   for(let n of [0,1])cube(frame,-1.677+n*1.582,7.804,8.689,n?.422:1.114,7.166,.064,0xb9d9f4).rotation.z=-.517
 }
 makeWest.spin=()=>{spinAt=clock};
 bottle(world,-77,16.958,55,coral,.941);bottle(world,-74,16.958,53,teal,1.133);
 const basket=g(world,-74.75,0,98);
 hit(basket,0,4.9,0,9.956,9.8,10.41);
 cyl(basket,0,3.954,0,5.21,7.908,teal,24,4.563);
 for(let k=0;k<24;k++){
    let o=g(basket,0,3.982,0,k*pi/12);cube(o,0,0,4.89,.521,7.797,.266,mint).rotation.x=.083
 }
 for(let j=0;j<4;j++)hoop(basket,0,2+1.963*j,0,4.83+.165*j,.218,ivory,26).rotation.x=pi/2;
 for(let j=0;j<10;j++)ell(basket,3*sin(j*2.36),7.928+.92*sin(j),3*cos(j*2.36),1.964,1.644,1.916,rainbow[j]);
 // Sun-bleached laundry sign and clothesline.
 let badge=art(512,416,(c,w,h)=>{
     rect(c,0,0,w,h,'#fff0d1');rect(c,9,9,w-18,h-18,'#117983');
     rect(c,18,18,w-36,h-36,'#ffdd9b');rect(c,24,24,w-48,h-48,'#117983');
     text(c,'WASH DAY',w/2,92,60,'#ffeff0',402);
     oval(c,256,212,84,84,'#ffeabf');oval(c,256,212,71,71,'#033f58');
     oval(c,263,224,45,30,'#ff805b');oval(c,283,189,18,18,'#ffe89f');
     for(let i=0;i<12;i++){
       let x=256+(i%2?-1:1)*(121+55*sin(i*3.345)**2),y=132+32*(i>>1);
       oval(c,x,y,10,10,'#fff0d1');oval(c,x,y,6,6,'#117983')
     }
     text(c,'SPIN CLUB',w/2,365,51,'#ffd241',391);grain(c,w,h)
 });
 let signWall=g(world,-45.862,18.875,72.253,-pi/2);
 R(signWall,0,0,0,13.72,11.24,.485,walnut,.117);plate(signWall,0,0,.285,13.34,10.849,badge);
 const line=g(world,-63.5,29,78);
 stroke(line,-18.323,2,0,0,0,0,.097,walnut);stroke(line,0,0,0,18.373,2,0,.097,walnut);
 for(let j=-3;j<4;j++){
    let p=g(line,j*4.87,abs(j)*.534,0);p.rotation.z=.08*sin(j*11+1);
    let c=rainbow[j+3];
    R(p,0,-3.493,0,3.342,7.135,.856,c,.399);R(p,.812,-6.283,0,4.917,2.398,.992,c,.478);
    for(let k=0;k<2;k++)cube(p,0,-1.635-.956*k,0,3.366,.424,.886,paper);
    R(p,0,0,0,.444,1.826,1.011,oak,.188)
 }
 domestic11(world);
 makeWest.step=(t,dt)=>{
    clock=t;
    live.visible=!houseGroups.west||houseGroups.west.visible;
    if(!live.visible)return;
    let flash=clamp((7-(t-spinAt))/.93,0,1),speed=.606+flash*7.42;
    for(let j=0;j<2;j++)drums[j].rotation.z+=(j?1:-1)*dt*speed;
    if(t-painted>.116&&camera.position.z>114&&camera.position.x<-18&&camera.position.y<-2)show(t);
    if(camera.position.x<-50&&camera.position.z<149)tickFoam(t);
    for(let j=0;j<14;j++){
       let i=j>>1,k=(j%2?.64:1),sy=(.972+.169*sin(4*t+i*2.243)+.126*cos(6.4*t-i*2.473))*(1.261-.152*abs(3-i));
       matrix.position.set((i-3)*1.92,2.544,5.117+(j%2)*.119);
       matrix.scale.set(k,k*sy,k);matrix.rotation.z=.118*sin(3.897*t+i*.847);
       matrix.updateMatrix();tongues.setMatrixAt(j,matrix.matrix)
    }
    matrix.rotation.z=0;tongues.instanceMatrix.needsUpdate=true
 };
 tickFoam(0);makeWest.step(0,0)
}

// Upstairs, west: the star lab and the sound studio.
function makeLeftWing(index,root){
 const dynamic=root.dynamic=new T.Group(),R=roundBox,steps=makeLeftWing.step??=[];
 let seed=543210,clock=0;
 const pr=(n=1)=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)*n;
 const sides=[-1,1],navy=0x172245,black=0x100e2a,slate=0x364372,indigo=0x5146ac,orchid=0x9d56eb,rose=0xff4e98,
       coral=0xff593c,tomato=0xff4c3b,orange=0xff902c,yolk=0xffcd31,lemon=0xffee7e,cream=0xfff5dc,teal=0x12b8a3,cyan=0x3ce4ef,
       ocean=0x138cce,cobalt=0x2164d2,mint=0x68f4a1,ice=0x94deff,plum=0x7647a9,steel=0xbae1ef,oak=0x9c4b39,brass=0xe89031;
 const matCache=new Map(),glow=c=>{if(!matCache.has(c))matCache.set(c,flat(c));return matCache.get(c)};
 const g=(p,x,y,z,a=0)=>{let q=group(p,x,y,z);q.rotation.y=a;return q};
 function moving(p,draw){let s=new T.Group();draw(s);let o=batch(s);p.add(o);return o}
 const ell=(p,x,y,z,w,h,d,c,n=12,k=7)=>{let o=mesh(p,new T.SphereGeometry(1,n,k),c,x,y,z);o.scale.set(w,h,d);return o};
 const disc=(p,x,y,z,r,d,c,n=18)=>{let o=cyl(p,x,y,z,r,d,c,n);o.rotation.x=pi/2;return o};
 const tor=(p,x,y,z,r,d,c,n=24)=>mesh(p,new T.TorusGeometry(r,d,5,n),c,x,y,z);
 const loop=(p,x,y,z,r,d,c,n=28)=>{let o=tor(p,x,y,z,r,d,c,n);o.rotation.x=pi/2;return o};
 const plane=(p,x,y,z,w,h,m)=>mesh(p,new T.PlaneGeometry(w,h),m,x,y,z);
 const art=(w,h,draw,light=true)=>new (light?T.MeshBasicMaterial:T.MeshLambertMaterial)({map:tex(w,h,draw)});
 const down=(p,x,y,z,w,d,m)=>{let o=plane(p,x,y,z,w,d,m);o.rotation.x=-pi/2;return o};
 function rod(p,a,b,r,c,n=8){
   let v=V(...a),d=V(...b).sub(v),o=cyl(p,...v.addScaledVector(d,.5).toArray(),r,d.length(),c,n);
   o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());return o
 }
 function shape(p,x,y,z,path,d,c){
   let s=path.isShape||path.type==='Shape'?path:new T.Shape(path.map(q=>new T.Vector2(...q)));
   return mesh(p,new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false,curveSegments:9}),c,x,y,z-d/2)
 }
 function star(p,x,y,z,r,c,n=5){
   return shape(p,x,y,z,Array.from({length:2*n},(_,i)=>[sin(pi*i/n)*r*(i%2?.47:1),cos(pi*i/n)*r*(i%2?.47:1)]),r*.154,c)
 }
 function hit(p,x,y,z,w,h,d){
    p.updateWorldMatrix(true,false);let v=V(x,y,z).applyMatrix4(p.matrixWorld),m=p.matrixWorld.elements;
    return solid(v.x,v.y,v.z,abs(m[0])*w+abs(m[8])*d,h,abs(m[2])*w+abs(m[10])*d)
 }
 function block(p,x,y,z,w,h,d,c,b=.19){hit(p,x,y,z,w,h,d);return R(p,x,y,z,w,h,d,c,b)}
 // Interlocking rectangles approximate round platforms more accurately than a square collider.
 function foot(x,y,z,r,depth){
   for(let [w,d] of [[1.1,1.914],[1.613,1.613],[1.914,1.1]])solid(x,y-depth*.5,z,w*r,depth,d*r)
 }
 function rect(c,x,y,w,h,k){c.fillStyle=k;c.fillRect(x,y,w,h)}
 function grad(c,h,...colors){let fill=c.createLinearGradient(0,0,0,h);colors.forEach((k,i)=>fill.addColorStop(i/(colors.length-1),k));return fill}
 function oval(c,x,y,w,h,k,a=0){c.fillStyle=k;c.beginPath();c.ellipse(x,y,w,h,a,0,tau);c.fill()}
 function word(c,s,x,y,n,k,w=1000){c.fillStyle=k;c.font='900 '+n+'px Arial,sans-serif';c.textAlign='center';c.fillText(s,x,y,w)}
 function disk(c,x,y,r,k){oval(c,x,y,r,r,k)}
 function path(c,a,k,stroke=0){
   c.beginPath();for(let v of a)c.lineTo(...v);
   if(stroke){c.lineWidth=stroke;c.strokeStyle=k;c.stroke()}else{c.fillStyle=k;c.fill()}
 }
 function stars(c,n,w,h){
   for(let i=0;i<n;i++){
     let x=pr(w),y=pr(h),r=pr(2.2);
     if(i%11)disk(c,x,y,r,'#b1f6ffb3');else starPath(c,x,y,3+pr(7),i%3?'#fff6cb':'#ffcc6f',pr(1))
   }
 }
 function portrait(p,r){
   for(let s of sides){
     ell(p,s*r*.347,r*.116,r*.918,r*.098,r*.148,r*.064,glow(black),10,6);
     ell(p,s*r*.347-r*.02,r*.165,r*.969,r*.033,r*.037,r*.031,glow(cream),7,4);
     ell(p,s*r*.528,-.092*r,.841*r,.114*r,.059*r,.036*r,glow(0xff886c)).rotation.y=s*.512
   }
   let mouth=new T.TorusGeometry(.143*r,.024*r,6,15,pi*.85);mesh(p,mouth,glow(black),0,-.066*r,r).rotation.z=pi*1.075
 }
 if(index===0){
   const planets=makeLeftWing.planets=[[-105,3,31,4.9],[-104,7,19,4.2],[-104,11,7,4.5],[-105,15,-6,5],[-109,19,-18,4.9],[-114,23,-29,4.7],[-123.6,27,-37,5],[-139,30,-26,4.8]];
   const galaxy=art(1536,768,(c,w,h)=>{
     rect(c,0,0,w,h,grad(c,h,'#111435','#292561','#433f86','#194077','#132858'));
     for(let j=0;j<36;j++){
       let x=pr(w),y=263+139*sin(x*.006)+pr(200),r=112+pr(128);
       let f=c.createRadialGradient(x,y,3,x,y,r);f.addColorStop(0,j%2?'#a34fff5c':'#03d7ff39');f.addColorStop(1,'#383cc900');
       rect(c,x-r,y-r,r*2,r*2,f)
     }
     stars(c,1150,w,h);
     for(let i=0;i<17;i++){
       let x=pr(1280),y=82+pr(516),pts=[];
       for(let j=0;j<6;j++){
         x+=14+pr(53);y+=pr(97)-48;pts.push([x,y]);disk(c,x,y,4+pr(4),'#99ffff7f');disk(c,x,y,3,'#fffac8')
       }
       path(c,pts,'#a8fcff6e',1.91)
     }
     for(let j=0;j<3;j++)rect(c,0,728+j*9,w,j===1?4:2,j===1?'#6de9ed':'#bbabc788')
   });
   for(let s of sides){
     let wall=g(root,-121.5+s*26.639,0,0,-s*pi/2);
     plane(wall,0,25,.038,89.48,39.5,galaxy);
     R(wall,0,5.541,.139,89.16,.697,.424,indigo,.18);
     cube(wall,0,5.91,.283,89.14,.094,.184,glow(cyan))
   }
   const floor=art(1024,1024,(c,w,h)=>{
      let bg=c.createRadialGradient(512,512,0,512,512,514);bg.addColorStop(0,'#11a6bc');bg.addColorStop(.5,'#242961');bg.addColorStop(1,'#151c56');
      disk(c,512,512,510,bg);stars(c,850,w,h);
      for(let r of [508,498,441,426,312,297,165,154]){
        c.strokeStyle=r===498||r===297||r===154?'#06e8ed':'#ffdb70';c.lineWidth=r===498?12:3;c.beginPath();c.arc(512,512,r,0,tau);c.stroke()
      }
      c.translate(512,512);
      for(let i=0;i<72;i++){
        rect(c,-1.763,437,3.526,i%3?17:39,i%3?'#7ce1ff':'#ffd35e');c.rotate(tau/72)
      }
      for(let j=0;j<8;j++){
        starPath(c,0,-365,26,'#ffe167');let r=j%2?269:308;
        path(c,[[0,-r],[-48,-63],[0,0]],'#fff2b6');path(c,[[0,-r],[48,-63],[0,0]],'#f39738');c.rotate(pi/4)
      }
      disk(c,0,0,89,'#193c80');disk(c,0,0,70,'#ffb11d');disk(c,0,0,57,'#ffe882')
   },false);
   mesh(root,new T.CircleGeometry(20.583,72),floor,-121,.024,7).rotation.x=-pi/2;
   // Suspended orrery and glowing paper lantern sun.
   const solar=g(root,-121,34.3,7),sky=g(dynamic,-121,34.3,7);
   cyl(solar,0,8.426,0,.167,6.461,brass);
   cyl(solar,0,11.147,0,3.315,.86,indigo,24,2.78);
   loop(solar,0,10.689,0,2.32,.143,glow(lemon));
   const sun=g(solar,0,0,0);
   ell(sun,0,0,0,5.066,5.066,5.066,glow(0xffc83a),28,17);
   portrait(sun,5.066);sun.rotation.x=.96;
   const rays=g(dynamic,-121,34.3,7);rays.rotation.x=.96;
   rays.add(moving(new T.Group(),q=>{
     for(let j=0;j<14;j++){
       let h=g(q,0,0,0);h.rotation.z=tau*j/14;
       cyl(h,0,5.568,.013,.09,2.176,glow(j%2?0xffb327:0xffdb56),5,.845)
     }
   }));
   const orbital=[];
   for(let j=0;j<4;j++){
     let radius=8.507+j*4.263;
     let lane=g(solar,0,0,0);lane.rotation.set(.088+.033*j,0,j%2?.127:-.18);
     loop(lane,0,0,0,radius,.041,glow(j%2?0xfece7a:0xbefbff),64);
     let parent=g(sky,0,0,0);parent.rotation.copy(lane.rotation);
     const p=moving(parent,obj=>{
       for(let s of sides){
         const radiusP=[1.08,1.714,2.397,2.001][j]*(s>0?1:.715);
         const starlet=g(obj,radius*s,0,0,j+.355);starlet.scale.setScalar(radiusP);starlet.rotation.z=.385*s;
         let c=[orange,blue,rose,teal,orchid,cream,coral,cyan][j+(s>0?0:4)];
         ell(starlet,0,0,0,1,1,1,c,16,11);
         if(j===2||j===0&&s>0){
           cyl(starlet,0,0,0,1.012,.263,brass,18);
           loop(starlet,0,-.12,0,1.419,.129,glow(lemon));loop(starlet,0,-.12,0,1.627,.036,glow(orange))
         }else{
           for(let k=0;k<8;k++){
             let a=tau*k/8;
             ell(starlet,.834*cos(a),.359*sin(k*3.423),.834*sin(a),.237,.182,.27,j===1?mint:ice,7,4)
           }
           ell(starlet,1.42,.739,0,.233,.233,.233,cream,8,5)
         }
       }
     });orbital.push(p)
   }
   // Eight hovering planet cross sections. Their flat landing faces remain still.
   const tones=[0xdb8496,0xffb843,0x27c3e9,0xeb5739,0xf3a575,0xf4c15b,0x7dece8,0x4b7cf2];
   const accents=[0x723c66,0xdc632b,0x1770c4,0xa03428,0xbb6745,0xc57632,0x0cbec7,0x233880];
   const badges=art(512,512,(c,w,h)=>{
     disk(c,256,256,256,'#142856');disk(c,256,256,218,'#39427e');disk(c,256,256,185,'#1c2756');
     starPath(c,256,256,159,'#ffca40');starPath(c,256,256,102,'#fff6b6')
   });
   planets.forEach(([x,y,z,r],j)=>{
      const p=g(root,x,y,z),c=tones[j],b=accents[j];
      foot(x,y,z,r,min(y,1.51));
      let h=min(y-.75,r*.855);
      let half=mesh(p,new T.SphereGeometry(1,24,7,0,tau,pi*.5,pi*.5),c,0,-.48,0);
      half.scale.set(.979*r,h,.979*r);
      cyl(p,0,-.342,0,r,.591,b,28);
      cyl(p,0,-.127,0,r-.046,.254,c,32);
      cyl(p,0,-.093,0,r*.886,.204,navy,32);
      loop(p,0,-.02,0,r*.906,.085,glow(j%2?lemon:cyan),36);
      loop(p,0,-.005,0,r*.668,.055,glow(c),32);
      mesh(p,new T.CircleGeometry(r*.539,25),badges,0,.027,0).rotation.x=-pi/2;
      for(let k=0;k<8;k++){
        let a=tau*k/8;
        cube(p,.769*r*sin(a),.03,.769*r*cos(a),.246,.073,.461,cream).rotation.y=a
      }
      if(j>=4&&j<7){
        for(let k=0;k<3;k++)cyl(p,0,-.75-.515*k,0,r*sqrt(1-((.219+.52*k)/h)**2),.235,k===1?cream:b,28,r*sqrt(1-((.361+.52*k)/h)**2));
        if(j===5||j===6)loop(p,0,-1.676,0,r*(j===5?1.337:1.096),.287,glow(j===5?lemon:cyan),36).rotation.z=.207
      }else for(let k=0;k<11;k++){
        let a=k*2.414,dy=.258+.458*abs(sin(3.956*k)),d=.947*r*sqrt(1-dy*dy),scale=.279+pr(.448);
        ell(p,sin(a)*d,-.399-h*dy,cos(a)*d,scale,scale*.829,scale,j===2?mint:b,8,5)
      }
      if(y>4)solid(x,y-h*.5-.352,z,r*1.234,h,r*1.234)
   });
   // Giant brass telescope, tilted up through the window.
   const scope=g(root,-133,0,-23);
   foot(-133,5,-23,7,5);
   cyl(scope,0,2.142,0,6.47,4.284,slate,32,7);
   for(let j=0;j<5;j++)cyl(scope,0,4.239+.159*j,0,j===2?7.22:7,.16,j===2?glow(cyan):cobalt,32);
   loop(scope,0,4.98,0,6.219,.11,glow(lemon),42);
   for(let j=0;j<3;j++){
     let a=tau*j/3+.14,q=g(scope,0,0,0,a);
     rod(q,[0,5.21,5.593],[0,16.132,.551],.639,brass,12);
     rod(q,[0,8,4.222],[0,15,.966],.711,navy,12);
     rod(q,[0,9.018,4.12],[0,9.018,0],.138,brass);
     cyl(q,0,5.593,5.618,1.105,1.16,navy,12);
     hit(scope,sin(a)*5.34,6.912,cos(a)*5.34,1.734,3.819,1.743)
   }
   cyl(scope,0,11.808,0,.452,12.816,navy);
   cyl(scope,0,16.284,0,2.925,1.472,brass,24,2.453);
   let bearing=g(scope,0,0,0,.14);
   for(let s of sides){
     R(bearing,3.862*s,18.746,0,.843,6.773,1.87,navy,.385);
     R(bearing,2.159*s,16.81,0,4.301,1.631,1.742,cobalt,.341);
     let q=g(bearing,3.688*s,21,0,s*pi/2);disc(q,0,0,0,1.773,1.414,brass);disc(q,0,0,.86,1.283,.4,navy);star(q,0,0,1.102,.944,glow(lemon))
   }
   hit(scope,0,12.92,0,3.9,15.83,4.22);
   const telescope=g(bearing,0,21,0);telescope.rotation.x=.476;
   for(let [z,r,h,c]of [[-4,3.462,15.388,cobalt],[-11.379,4.068,2.292,navy],[-12.329,4.111,.447,brass],[-10.156,3.778,.352,glow(cyan)],[2.89,3.716,.634,brass],[5.331,2.906,3.887,indigo],[7.641,2.491,1.214,brass],[9.51,1.672,3.34,navy],[10.938,1.849,.801,glow(cyan)],[12.034,.911,1.681,brass],[13.19,1.341,1.238,black],[13.741,1.371,.324,brass],[13.959,.964,.215,glow(ocean)]]){
     disc(telescope,0,0,z,r,h,c,28)
   }
   ell(telescope,0,0,-12.585,3.813,3.813,.461,glow(cyan),24,11);
   for(let s of sides){
     let b=g(telescope,3.438*s,0,-5.4,s*pi/2);
     star(b,0,0,.071,1.644,glow(lemon));star(b,2,1.144,-.145,.665,glow(cream),4);
     for(let j=0;j<4;j++)dotScope(b,j)
   }
   function dotScope(p,j){disc(p,-2.471,1.161-j*.787,-.016,.163,.247,cream,8)}
   for(let j=0;j<2;j++)R(telescope,0,3.804,-3.222-j*4.679,.396,1.149,.472,brass,.138);
   disc(telescope,0,4.479,-5.86,.648,8.811,navy);
   for(let j=-3;j<=3;j++){
     let x=sin(.14)*j*3.277,z=cos(.14)*j*3.277,y=21-1.696*j,w=j>=2?3.564:6.127;
     hit(scope,x,y,z,w,w,4.315)
   }
   // Observer's dock and console.
   const pier=g(root,-136.7,0,-11);
   block(pier,0,11.512,0,14.24,.976,7.96,slate,.32);
   for(let s of sides)block(pier,s*5.716,5.719,0,1.417,11.424,5.9,navy,.255);
   cube(pier,0,11.521,4.012,13.667,.245,.113,glow(cyan));
   const pc=g(root,-143,0,6,pi/2);
   block(pc,0,3.249,0,16.413,6.482,8.35,navy,.591);
   block(pc,0,6.537,0,17.235,.913,8.861,steel,.29);
   block(pc,0,10.651,-2.535,15.7,7.013,2.001,indigo,.533);
   const display=art(768,288,(c,w,h)=>{
     rect(c,0,0,w,h,'#101742');
     for(let j=0;j<34;j++)rect(c,j*24,0,1,h,'#2b3971');
     for(let j=0;j<12;j++)rect(c,0,j*24,w,1,'#2b3971');
     for(let i=0;i<4;i++){c.beginPath();c.arc(146,143,107-i*24,0,tau);c.strokeStyle='#5ee8e7';c.lineWidth=2;c.stroke()}
     for(let j=0;j<9;j++)disk(c,128+77*sin(j*5),148+72*cos(j*3),5,'#ffff64');
     path(c,[[144,145],[225,70],[239,101]],'#70ffb5');
     word(c,'STAR SCAN',525,93,58,'#5af7ef',370);
     for(let j=0;j<34;j++)rect(c,332+11*j,235-108*abs(sin(j*.326)),7,110*abs(sin(j*.326)),j%5?'#20d7ee':'#ffc65e')
   });
   plane(pc,0,10.712,-1.491,14.355,5.76,display);
   for(let j=0;j<12;j++)for(let i=0;i<3;i++)R(pc,-6.665+j*1.197,7.168,.124+i*1.286,.957,.306,.953,[glow(cyan),steel,cream,glow(lemon)][(i+2*j)%4],.087);
   // A vertically docked rocket and countdown gantry.
   const rocket=g(root,-141,0,29,.47);
   foot(-141,2,29,5.49,2);cyl(rocket,0,1,0,5.488,2,navy,24);
   loop(rocket,0,1.692,0,5.509,.246,glow(orange));
   cyl(rocket,0,11.534,0,3.181,16.213,cream,24);
   cyl(rocket,0,22.875,0,.117,6.584,tomato,24,3.202);
   for(let j=0;j<3;j++)cyl(rocket,0,6.328+j*.842,0,3.23,.432,tomato,22);
   cyl(rocket,0,18.827,0,3.259,.647,navy,24);
   disc(rocket,0,14.726,3.131,2.066,.661,navy,22);tor(rocket,0,14.726,3.53,1.62,.22,brass);
   ell(rocket,0,14.726,3.615,1.457,1.457,.355,glow(ocean),16,10);
   ell(rocket,-.416,15.297,3.948,.54,.257,.066,glow(cream)).rotation.z=.563;
   for(let k=0;k<4;k++){
     let q=g(rocket,0,0,0,k*pi/2);
     shape(q,0,0,0,[[2.58,11.661],[4.951,7.166],[5.183,2.013],[4.121,2.013],[2.687,5.67]],1.031,tomato)
   }
   hit(root,-141,11.319,29,6.664,18.661,6.664);hit(root,-141,22.547,29,3.755,4.791,3.755);
   const motes=new T.InstancedMesh(new T.OctahedronGeometry(1),glow(lemon),90),dummy=new T.Object3D();
   motes.frustumCulled=false;dynamic.add(motes);
   steps[index]=(t,dt)=>{
      orbital.forEach((o,j)=>o.rotation.y=t*(.337-j*.052)*(j%2?-1:1)+1.86*j);
      rays.rotation.z=t*.143;
      for(let j=0;j<90;j++){
        let a=j*2.399+.149*t,r=13+7*sin(4.013*j);
        dummy.position.set(-121+sin(a)*r,16+12*sin(j*5.207)+1.157*cos(t+j),7+cos(a)*r);
        let k=.122+.084*sin(j+4.628*t);dummy.scale.set(k,k*1.961,k);dummy.updateMatrix();motes.setMatrixAt(j,dummy.matrix)
      }
      motes.instanceMatrix.needsUpdate=true
   }
 }else{
   const keys=makeLeftWing.keys={x:-85.5,z:-2,y:.24,n:14,w:2.5,d:11};
   const drums=makeLeftWing.drums=[[-82,2,24,5.4],[-51,4,20,5.2],[-83,3,-16,4.5],[-52,6,-18,5.3]];
   const notes=[tomato,orange,yolk,mint,cyan,cobalt,orchid,rose,orange,yolk,teal,ocean,indigo,rose];
   const keyTime=Array(14).fill(-10),drumTime=Array(4).fill(-10);
   makeLeftWing.press=i=>{if(i>=0&&i<14)keyTime[i]=clock};
   makeLeftWing.beat=i=>{if(i>=0&&i<4)drumTime[i]=clock};
   const pop=art(1024,512,(c,w,h)=>{
      rect(c,0,0,w,h,grad(c,h,'#29174f','#682b86','#dc5376','#f38e58'));
      for(let i=0;i<3500;i++)disk(c,pr(w),pr(h),1+pr(3),'#fff3b21a');
      for(let j=0;j<5;j++){
         let a=[];
         for(let i=0;i<177;i++)a.push([i*6,269+131*sin(.065*i+.356*j)+39*cos(.211*i+.194*j)]);
         path(c,a,['#4ae6d4','#fff4bc','#ffcb49','#ff839d','#573ca7'][j],5)
      }
      for(let j=0;j<24;j++){
         let x=pr(954),y=89+pr(355),k=['#ffc746','#251a50','#ffb4ca','#b3fcf0'][j%4];
         c.save();c.translate(x,y);c.rotate(pr(.918)-.459);
         let r=.473+pr(.897);c.scale(r,r);
         if(j%3){
           oval(c,0,0,16,11,k,-.33);rect(c,10,-58,6,58,k);path(c,[[10,-58],[42,-45],[46,-25],[14,-43]],k)
         }else starPath(c,0,0,18,k);
         c.restore()
      }
      for(let j=0;j<4;j++)rect(c,0,h-7-j*6,w,3,'#ffdc9a')
   });
   for(let s of sides){
     let wall=g(root,-67+s*26.249,0,0,-s*pi/2);
     plane(wall,0,26.189,.011,89.421,34.82,pop);
     cube(wall,0,8.74,.08,89.28,.654,.344,navy)
   }
   // A record-shaped rug with a playful record-label mascot.
   const record=art(1024,1024,(c,w,h)=>{
     disk(c,512,512,511,'#181536');disk(c,512,512,501,'#ffbe36');disk(c,512,512,488,'#271e4d');
     for(let r=245;r<485;r+=7){c.lineWidth=2;c.strokeStyle=r%3?'#695493':'#40346c';c.beginPath();c.arc(512,512,r,0,tau);c.stroke()}
     for(let s of sides){
       c.beginPath();c.moveTo(512,512);c.arc(512,512,485,s*1.472-.273,s*1.472+.149);c.fillStyle='#daded41a';c.fill()
     }
     disk(c,512,512,241,'#ff7b3c');disk(c,512,512,214,'#ce3275');
     for(let i=0;i<14;i++)starPath(c,512+sin(i*tau/14)*186,512+cos(i*tau/14)*186,17,'#ffe5a1');
     disk(c,512,512,156,'#fff2ac');disk(c,512,512,126,'#fd6e54');disk(c,512,512,42,'#211a48')
   },false);
   mesh(root,new T.CircleGeometry(12.34,64),record,-67,.018,22.5).rotation.x=-pi/2;
   // Chromatic floor keyboard. One shallow collision deck keeps fast runs smooth.
   const piano=g(root,-68,0,-2),kGroup=g(dynamic,-68,0,-2);
   block(piano,0,.105,0,36.2,.27,11.971,navy,.129);
   for(let s of sides){
     R(piano,0,.133,s*5.913,36.412,.26,.578,brass,.118);
     R(piano,s*17.978,.216,0,.718,.427,11.592,black,.184)
   }
   let caps=[];
   for(let i=0;i<14;i++){
      let x=(i-6.5)*2.5;
      const m=lam(notes[i]),key=R(kGroup,x,.217,0,2.431,.186,10.986,m,.071);
      caps.push(key);
      for(let j=0;j<2;j++)cube(piano,x,.313,4.067+j*.558,1.884,.043,.144,glow(cream));
      if([0,1,3,4,5].includes(i%7)){
        R(piano,x+1.247,.399,-2.316,1.401,.287,6.386,black,.136);
        R(piano,x+1.247,.544,.441,1.11,.027,.215,slate,.01)
      }
   }
   // Tension rods, metal hoops, throw levers and printed heads on spring drums.
   const headArt=art(512,512,(c,w,h)=>{
     for(let [r,k]of [[256,'#ffe7be'],[241,'#24375d'],[228,'#fff5d6'],[157,'#ec5a39'],[145,'#ffbe35'],[129,'#253159']])disk(c,256,256,r,k);
     for(let j=0;j<12;j++)starPath(c,256+191*sin(tau*j/12),256+191*cos(tau*j/12),21,j%2?'#e15456':'#3495ad');
     for(let j=0;j<2;j++)path(c,[[185,241+j*66],[256,185+j*66],[327,241+j*66]],'#fff7c7',22)
   });
   const rims=[];
   drums.forEach(([x,y,z,r],j)=>{
      const p=g(root,x,0,z),tone=[tomato,teal,orchid,orange][j];
      foot(x,y,z,r,y);
      cyl(p,0,y*.5,0,r*.96,y-.218,tone,32);
      for(let v of [.276,y-.298]){
        cyl(p,0,v,0,r,.288,navy,36);loop(p,0,v,0,r,.104,steel,36)
      }
      for(let i=0;i<14;i++){
        const q=g(p,0,0,0,tau*i/14);
        cyl(q,0,y*.5,r*.975,.094,y-.35,steel,7);
        cube(q,0,y*.5,r*.963,.347,min(.753,y*.29),.307,cream)
      }
      mesh(p,new T.CircleGeometry(r*.944,40),headArt,0,y,.0).rotation.x=-pi/2;
      let hoop=loop(dynamic,x,y-.16,z,r*.96,.161,flat(tone),36);
      rims.push(hoop)
   });
   // Oversized cassette deck, moving tape reels, glowing sound meters.
   let player=g(root,-68,0,-35),movingParts=g(dynamic,-68,0,-35);
   block(player,0,7.817,0,35.284,15.584,10.728,navy,.829);
   block(player,0,15.698,0,35.448,.604,10.928,rose,.271);
   R(player,0,7.932,5.368,34.849,14.627,.318,slate,.141);
   R(player,0,7.823,5.534,34.397,14.012,.192,black,.088);
   R(player,0,1.163,5.652,33.962,.471,.381,brass,.163);
   const pulse=[],wheels=[];
   for(let s of sides){
     let p=g(player,11.423*s,7.886,5.672);
     disc(p,0,0,0,5.308,.591,navy,36);
     tor(p,0,0,.38,5.057,.321,glow(s===1?rose:cyan),36);
     disc(p,0,0,.211,4.601,.386,plum,32);
     tor(p,0,0,.448,4.299,.225,black,32);
     tor(p,0,0,.476,3.457,.153,slate,32);
     for(let i=0;i<16;i++)disc(p,sin(i*tau/16)*4.467,cos(i*tau/16)*4.467,.561,.112,.19,steel,6);
     let q=moving(movingParts,k=>{
       disc(k,0,0,0,2.912,.506,black,30);disc(k,0,0,.271,2.466,.284,indigo,26);
       disc(k,0,0,.422,2.072,.35,navy,22);
       star(k,0,0,.675,1.769,glow(yolk));
     });q.position.set(11.423*s,7.886,6.276);pulse.push(q);
     R(player,13.246*s,18.464,-1.688,1.426,6.122,1.944,steel,.431);
     block(player,13.246*s,18.542,-1.688,1.27,5.093,1.528,navy,.361);
     for(let j=0;j<4;j++)cyl(player,7.49*s+j*.998*s,16.364,2.137,.411,.847,[tomato,orange,yolk,cyan][j],12)
   }
   block(player,0,21.418,-1.688,27.771,2.157,2.413,navy,.683);
   R(player,0,21.411,-1.688,16.321,2.382,2.604,indigo,.604);
   R(player,0,7.871,5.572,10.876,11.472,.513,navy,.213);
   R(player,0,11.543,5.835,9.897,3.731,.336,0x041631,.142);
   const meters=new T.InstancedMesh(new T.BoxGeometry(.413,1,.237),lam(0xffffff),18);
   movingParts.add(meters);meters.frustumCulled=false;
   for(let j=0;j<18;j++)meters.setColorAt(j,new T.Color(notes[j%14]));
   R(player,0,6.294,5.896,10.091,5.784,.43,steel,.209);
   R(player,0,6.577,6.194,9.544,4.46,.228,tomato,.112);
   R(player,0,6.491,6.319,7.933,2.868,.211,navy,.103);
   for(let s of sides){
     let q=moving(movingParts,p=>{
       disc(p,0,0,0,1.092,.163,cream,16);disc(p,0,0,.081,.714,.183,black,12);
       for(let i=0;i<6;i++)cube(p,.652*cos(i*pi/3),.652*sin(i*pi/3),.209,.399,.237,.104,cream).rotation.z=i*pi/3
     });q.position.set(2.515*s,6.51,6.517);wheels.push(q)
   }
   for(let i=-3;i<=3;i++)R(player,i*1.282,2.543,6.163,1.136,.779,1.114,i===-3?tomato:cream,.112);
   for(let s of sides)rod(player,[s*15.62,15.442,-3.522],[s*22.326,33.861,-3.522],.136,steel);
   // A matched pair of wall-mounted guitars, complete with tuners and bridge.
   for(let s of sides){
     const hook=g(root,-67+24.151*s,0,6,-s*pi/2),p=g(hook,0,16.218,0);p.rotation.z=.267*s;
     let color=s===1?tomato:teal;
     let body=new T.Shape();body.moveTo(-1.41,2.846);
     body.bezierCurveTo(-6.466,3.903,-6.637,.084,-5.04,-3.089);
     body.bezierCurveTo(-3.146,-6.941,-8.528,-6.912,-7.286,-12.486);
     body.bezierCurveTo(-6.334,-17.692,5.423,-18.564,7.397,-12.236);
     body.bezierCurveTo(8.983,-7.232,3.182,-6.702,4.979,-3.008);
     body.bezierCurveTo(6.13,-.221,6.681,3.745,1.44,2.846);body.closePath();
     shape(p,0,0,0,body,2.462,color);
     hit(hook,s*2.03,10.431,0,13.692,16.946,2.757);
     R(p,0,6.635,.924,2.487,16.731,1.173,oak,.184);
     R(p,0,6.549,1.551,2.154,16.208,.121,black,.052);
     for(let k=0;k<12;k++)cube(p,0,13.949-1.224*k,1.635,2.201,.132,.058,brass);
     R(p,0,16.671,1.136,3.086,5.292,1.346,cream,.412);
     for(let a of sides)for(let j=0;j<3;j++)R(p,a*1.842,15.418+j*1.304,1.237,1.171,.589,.772,steel,.196);
     disc(p,0,-5.292,1.314,3.081,.189,cream,24);
     disc(p,0,-5.292,1.423,2.652,.123,black,24);
     tor(p,0,-5.292,1.523,2.321,.114,yolk);
     R(p,0,-11.353,1.462,5.657,1.458,.638,navy,.153);
     for(let k=0;k<6;k++)cube(p,(k-2.5)*.307,1.822,1.819,.069,26.424,.059,steel);
     star(p,3.9,-10.215,1.341,1.388,glow(cream))
   }
   // Hanging mirror ball, with fixed mirror facets and moving star reflections.
   const rig=g(root,-67,35,-3),spinner=g(dynamic,-67,35,-3);
   cyl(rig,0,8.337,0,.153,5.324,navy);
   cyl(rig,0,10.605,0,2.174,.455,brass,18);
   let mirror=moving(spinner,q=>{
     ell(q,0,0,0,5.368,5.368,5.368,slate,28,16);
     for(let i=-6;i<=6;i++){
       let a=i*pi/14,r=5.431*cos(a),n=Math.round(30*cos(a));
       for(let j=0;j<n;j++){
         let p=g(q,0,0,0,j*tau/n);p.rotation.x=-a;
         cube(p,0,0,5.376,2*pi*r/n-.085,1.122,.179,glow([0x8df4fb,0xb9bafa,0xcc71e5,0x85ccff,0xfec2df,0xfffdaa,0x687adb][pr(7)|0]))
       }
     }
   });
   let garland=moving(spinner,q=>{
      for(let i=0;i<14;i++){
        let angle=i*tau/14,p=g(q,16*sin(angle),2.527*sin(i*1.346),16*cos(angle),angle);
        const c=glow(notes[i]);
        if(i%2)star(p,0,0,0,1.237,c);
        else{
          ell(p,-.421,-1.294,0,.833,.567,.285,c).rotation.z=.439;
          cube(p,.291,.191,0,.284,2.942,.229,c);
          cube(p,.927,1.186,0,1.581,.584,.231,c).rotation.z=-.303
        }
      }
   });
   const beamGlow=new T.MeshBasicMaterial({map:shadowTex,transparent:true,opacity:.58,depthWrite:false,blending:T.AdditiveBlending});
   const glints=new T.InstancedMesh(new T.PlaneGeometry(2.131,2.131),beamGlow,46),m=new T.Object3D();
   dynamic.add(glints);glints.frustumCulled=false;
   for(let j=0;j<46;j++)glints.setColorAt(j,new T.Color(notes[j%14]));
   steps[index]=(t,dt)=>{
     clock=t;
     for(let i=0;i<14;i++){
        const k=caps[i],p=max(0,1-(t-keyTime[i])*2.986);
        k.material.color.setHex(notes[i]).lerp(light,p);k.position.y=.217-.044*p
     }
     for(let i=0;i<4;i++){
       let pulse=max(0,1-(t-drumTime[i])*2.653),rim=rims[i];
       rim.material.color.setHex([tomato,teal,orchid,orange][i]).lerp(light,pulse);
       rim.scale.setScalar(1+pulse*.122);rim.position.y=drums[i][1]-.16+.451*pulse
     }
     mirror.rotation.y=t*.438;garland.rotation.y=-t*.221;
     wheels.forEach(o=>o.rotation.z=-1.834*t);
     pulse.forEach((o,j)=>o.scale.setScalar(.969+.089*sin(t*9+j)));
     for(let j=0;j<18;j++){
       let h=.33+1.534*abs(sin(t*3.615+j*.629))+.868*sin(j*.44+t*2.148)**2;
       m.position.set((j-8.5)*.506,10.178+h*.5,6.126);m.scale.set(1,h,1);m.rotation.set(0,0,0);m.updateMatrix();meters.setMatrixAt(j,m.matrix)
     }
     meters.instanceMatrix.needsUpdate=true;
     for(let j=0;j<46;j++){
       let a=j*2.399+t*.217,r=8.47+14*abs(sin(j*1.622));
       m.position.set(-67+r*cos(a),.037,-2+r*1.535*sin(a));m.scale.setScalar(.923+.456*cos(a*1.3+t));m.rotation.set(-pi/2,0,a);m.updateMatrix();glints.setMatrixAt(j,m.matrix)
     }glints.instanceMatrix.needsUpdate=true
   }
   const light=new T.Color(0xfffddf);
 }
 steps[index](0,0)
}

function makeRightWing(index,root){
 const T=THREE,P=Math.PI,tau=2*P,C=Math.cos,S=Math.sin;
 let seed=41239+index;
 const rnd=(n=1)=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return n*seed/4294967296},pick=arr=>arr[Math.floor(rnd(arr.length))];
 const dyn=root.dynamic=new T.Group();makeRightWing.step??=[];
 const cream=0xffedc5,white=0xfff5e3,ink=0x31223c,wood=0xb86937,walnut=0x734029,bark=0x9e532e,oak=0xee9b4b,gold=0xffbe3e,coral=0xec4849,pine=0x10494d,lagoon=0x12837c,mint=0x4fdac2,grass=0x75c842,berry=0xee5683,bubble=0xff8aae,violet=0x8d62d9,grape=0x623f9d,blue=0x4099f1,cloud=0x86e1f1,honey=flat(0xffdf68),milk=flat(0xfffee0);
 const K=cube,R=roundBox,G=(p,x=0,y=0,z=0,a=0)=>{const q=group(p,x,y,z);q.rotation.y=a;return q};
 const plane=(p,x,y,z,w,h,c)=>mesh(p,new T.PlaneGeometry(w,h),c,x,y,z);
 const egg=(p,x,y,z,w,h,d,c,n=10)=>{const q=mesh(p,new T.SphereGeometry(1,n,Math.max(5,n/2|0)),c,x,y,z);q.scale.set(w,h,d);return q};
 const tor=(p,x,y,z,r,t,c,s=22)=>mesh(p,new T.TorusGeometry(r,t,5,s),c,x,y,z);
 const tile=(p,x,y,z,r,c)=>mesh(p,new T.CircleGeometry(r,24),c,x,y,z);
 function rod(p,a,b,r,c,r2=r,n=8){
   const v=V(...a),u=V(...b).sub(v),q=cyl(p,...v.clone().addScaledVector(u,.5).toArray(),r2,u.length(),c,n,r);
   q.quaternion.setFromUnitVectors(V(0,1,0),u.normalize());return q
 }
 function deco(p,x,y,z,r,c,n=5,depth=.12){
   let s=new T.Shape();
   for(let i=0;i<2*n;i++){let a=P*i/n,d=r*(i%2?.47:1);s[i?'lineTo':'moveTo'](S(a)*d,C(a)*d)}
   return mesh(p,new T.ExtrudeGeometry(s,{depth,bevelEnabled:false}),c,x,y,z)
 }
 function solidBox(x,y,z,w,h,d,c,r=.2){solid(x,y,z,w,h,d);return R(root,x,y,z,w,h,d,c,r)}
 function floorSpot(x,z,w,d,c,y=.037){const q=tile(root,x,y,z,1,c);q.rotation.x=-P/2;q.scale.set(w,d,1);return q}
 function cable(p,start,end,dip,count,colors){
   let prev;
   for(let j=0;j<=count;j++){
     let k=j/count,q=start.map((v,i)=>v+(end[i]-v)*k-(i===1?S(k*P)*dip:0));
     if(prev)rod(p,prev,q,.063,walnut,.063,5);
     if(j>0&&j<count){
       cyl(p,q[0],q[1]-.19,q[2],.19,.4,walnut,6);
       egg(p,q[0],q[1]-.68,q[2],.42,.57,.42,flat(colors[j%colors.length]),7)
     }
     prev=q
   }
 }
 function artwork(w,h,fn){return new T.MeshLambertMaterial({map:tex(w,h,fn)})}
 function badge(p,x,y,z,r,label,c,angle=0){
   const g=G(p,x,y,z,angle),m=artwork(512,128,(a,w,h)=>{
      a.fillStyle=c;a.fillRect(0,0,w,h);a.strokeStyle='#ffdd87';a.lineWidth=6;a.strokeRect(10,10,w-20,h-20);
      a.fillStyle='#fff5c4';a.font='900 76px Arial, sans-serif';a.textAlign='center';a.fillText(label,w/2,91,426)
   });
   R(g,0,0,0,r+.42,r*.25+.44,.46,walnut,.17);plane(g,0,0,.28,r,r/4,m)
 }
 function garden(){
   const leaf=[0x347743,0x47953a,0x4ba941,0x3dab65,0x65b73d,0x72c94c,0x94cd44],books=[0xdd5934,0x39797b,0x863754,0x314e80,0x386341,0xdf943a,0x12a799];
   // Old botanical wallpaper with gold diamond stars.
   const wallpaper=artwork(512,512,(g,w,h)=>{
     g.fillStyle='#134a43';g.fillRect(0,0,w,h);
     for(let i=0;i<10;i++){g.fillStyle='#216558';g.fillRect(51.2*i,0,24,h)}
     for(let j=0;j<8;j++)for(let i=0;i<9;i++){
       const x=i*64+(j%2)*32,y=j*64+29;starPath(g,x,y,8,'#e6b85a');
       for(let s of [-1,1]){g.fillStyle='#3c7b58';g.beginPath();g.ellipse(x+12*s,y+9,7,3,.66*s,0,tau);g.fill()}
     }
   });
   for(let s of [-1,1]){
     const g=G(root,61+s*20.51,0,0,-s*P/2);
     for(let z of [-22.5,22.5])plane(g,z,25.5,0,45,39,wallpaper);
     for(let [y,h,c] of [[6.3,.66,wood],[6.89,.41,gold],[43.3,1.4,oak],[42.38,.38,gold]])K(g,0,y,.18,90,h,.44,c)
   }
   // Decorative rug and pebble trail.
   floorSpot(55.6,3,8.32,13.62,pine);floorSpot(55.6,3,8.08,13.31,gold,.046);floorSpot(55.6,3,7.77,12.84,lagoon,.057);
   for(let i=0;i<18;i++){
     const a=i*tau/18;
     deco(root,55.6+6.55*C(a),.077,3+10.85*S(a),.66,gold,4,.01).rotation.x=-P/2
   }
   deco(root,55.6,.08,3,4.22,cream,8,.018).rotation.x=-P/2;
   deco(root,55.6,.1,3,3.61,gold,4,.014).rotation.x=-P/2;
   for(let k=0;k<6;k++)floorSpot(55+2*S(k*1.66),18+3.61*k,2.8,1.58,k%2?0x76ab53:0x559857,.067);
   function shelf(x,z,a,len,height){
     const q=G(root,x,0,z,a),cell=6;
     solid(x,height/2,z,5.6,height,len);
     K(q,0,height/2-.24,-2.49,len,height-.48,.57,walnut);
     for(let s of [-1,1])R(q,s*(len/2-.47),height*.5-.214,0,.92,height-.428,5.44,wood,.09);
     for(let y=0;y<height-1.2;y+=cell){
       R(q,0,y+.4,0,len,.8,5.53,wood,.16);K(q,0,y+.52,2.79,len,.17,.12,oak);
       let l=1-len/2;
       while(l<len/2-1.65){
         let w=Math.min(.77+rnd(.97),len/2-l-1.04),h=3.21+rnd(1.81),ox=l+w*.5,oz=1.84+rnd(.78);
         K(q,ox,y+.83+h/2,oz-1.96,w,h,3.92,pick(books));
         for(let v of [.47,h-.4])K(q,ox,y+.83+v,oz+.027,w*.92,.12,.09,gold);
         if(rnd()>.43)K(q,ox,y+.95+h*.54,oz+.03,w*.58,h*.34,.08,cream);
         l+=w+.04
       }
     }
     R(q,0,height-.44,0,len+.33,.88,5.88,oak,.17);K(q,0,height-.63,2.94,len,.19,.14,gold)
   }
   shelf(43.5,10,P/2,39,31);shelf(43.5,-26,P/2,21,19);shelf(78.5,18,-P/2,28,25);
   // Brass library ladder and platforms climbing the west shelf.
   for(let k of [-1,1])rod(root,[50.2,0,12+k*2.26],[46.69,32,12+k*2.26],.28,wood);
   for(let i=0;i<14;i++){
     let y=1.42+2.22*i,x=50.2-y*.11;
     R(root,x,y,12,.82,.43,4.69,i%3?oak:gold,.15);
     if(i%3===0){
       solidBox(x+.63,y-.18,12,2.87,.74,4.82,wood,.08);
       K(root,x+2.11,y-.12,12,.19,.31,4.81,gold)
     }
   }
   // Each broad gilt volume is one step.
   for(let k=0;k<9;k++){
     const z=28.25-4.5*k,h=22/9,w=10.48+S(k*3.12)*.48;
     solid(69.5,h*(k+1)/2,z,w,h*(k+1),4.5);
     for(let j=0;j<=k;j++){
       const y=h*(j+.5),c=books[(k+j*2)%books.length];
       K(root,69.5,y,z,w-.39,h-.36,4.39,cream);
       for(let s of [-1,1])K(root,69.5,y+s*(h/2-.123),z,w,.246,4.49,c);
       K(root,69.5-w*.5+.22,y,z,.5,h-.05,4.52,c);
       for(let s of [-1,1])K(root,69.5-w*.5-.03,y,z+1.51*s,.126,h-.09,.18,gold);
       if(k===j){
         K(root,69.5,y,z+2.197,w-.47,.089,.04,0xe4b274);
         K(root,71.91,y+.38,z+2.24,.91,.94,.08,coral);
         deco(root,69.5,y+h/2+.02,z,.83,gold,4,.013).rotation.x=-P/2
       }
     }
   }
   // The old tree, with a circular brass-bound door in its trunk.
   const tree=G(root,71.5,0,-17);
   solid(71.5,16,-17,8.71,32,8.71);
   cyl(tree,0,17,0,3.25,34,bark,13,5.35);
   for(let i=0;i<13;i++){
     const a=i*tau/13;
     rod(tree,[C(a)*5.19,-.34,S(a)*5.19],[C(a)*2.98,33,S(a)*2.98],1.08,i%2?wood:bark,.38,7);
     if(i%2)rod(tree,[C(a)*6.63,.39,S(a)*6.63],[C(a)*3.78,8,S(a)*3.78],1.12,wood,.91,7)
   }
   const portal=G(tree,-6.03,5.03,0,-P/2);
   solid(66.49,4.75,-17,2.1,9.5,8.3);
   rod(portal,[0,0,-3.28],[0,0,.1],5.04,walnut,5.04,32);
   tor(portal,0,0,.23,4.63,.53,oak,32);
   tile(portal,0,0,.39,4.21,pine);
   for(let i=-4;i<=4;i++){
     const h=Math.sqrt(4.08**2-(.88*i)**2)*2;
     K(portal,.88*i,0,.49,.85,h,.26,i%2?lagoon:0x2a9484)
   }
   tile(portal,0,1.94,.76,1.18,honey);tor(portal,0,1.94,.84,1.23,.18,0x9f5d33);
   for(let i=0;i<2;i++)K(portal,0,1.94,.94,.18,2.34,.18,wood).rotation.z=i*P/2;
   egg(portal,1.97,-.36,.89,.54,.54,.44,gold);
   for(let y of [-1.82,1.82])R(portal,-2.91,y,.81,1.57,.52,.23,walnut,.09);
   for(let i=0;i<11;i++){
     const a=i*2.4,h=23+rnd(10),x=68+9.5*C(a),z=-17+S(a)*11;
     rod(root,[71.5,17+i*.86,-17],[(x+71.5)/2,h+2,(z-17)/2],1.73,bark,.94);
     rod(root,[(x+71.5)/2,h+2,(z-17)/2],[x,36,z],1.08,wood,.59);
     canopy25(root,Math.min(75.38,x),36.7+rnd(3),z,5.15,4.68,6.69,pick(leaf))
   }
   // A branching canopy overhead, with hanging vines and story lanterns.
   for(let i=0;i<8;i++){
     const z=-27+i*8,a=46+rnd(3);
     canopy25(root,a,39+rnd(2),z,4.99,4.44,6.7,pick(leaf));
     if(i%2===0)rod(root,[71,32,-16],[a,39,z],1.67,bark,.71)
   }
   for(let i=0;i<22;i++){
     const x=i%2?46+rnd(4):70+rnd(8),z=-29+rnd(53),y=25+rnd(8);
     rod(root,[x,y,z],[x,41,z],.085,0x41722f,.145,5);
     for(let j=0;j<5;j++){const s=j%2?1:-1;frond25(root,x,y+j*1.41,z,.78,2.18,pick(leaf),j,true).rotation.z=-2.17*s}
   }
   function lantern(p,x,y,z){
     cyl(p,x,y,z,1.12,2.22,honey,8,1.14);
     for(let s of [-1,1]){cyl(p,x,y+1.23*s,z,s===1?.56:1.25,.52,wood,8,s===1?1.31:.62);K(p,x+s*.78,y,z+.78,.13,2.24,.14,0x9f5d33)}
     tor(p,x,y+1.7,z,.41,.09,gold,12)
   }
   for(let [x,y,z] of [[52,24,-7],[58,28,10],[73,29,22],[48,14,-19],[62,21,-29],[58,16,24]]){
     lantern(root,x,y,z);rod(root,[x,y+1.9,z],[x,45.94,z],.09,walnut,.09,6)
   }
   cable(root,[41,32,22],[81,36,22],6.26,17,[0xffd574,0xffed97,0xffb968]);
   // Nook deck, a leaf awning and a luminous open book.
   solidBox(68.5,21.27,-17,19,1.3,15.91,wood,.33);
   for(let j=0;j<9;j++)K(root,60.1+j*2.1,22.01,-17,2.03,.1,15.75,oak);
   for(let j=0;j<6;j++)K(root,59.68,23.41,-24.1+j*2.81,.38,2.72,.38,wood);
   R(root,59.68,24.82,-17,.57,.57,15.08,oak,.16);
   for(let path of [[59.7,22,-24],[59.7,22,-9.89],[76.4,22,-9.89]])rod(root,path,[path[0],31.68,path[2]],.33,wood);
   for(let s of [-1,1])R(root,68.23+s*4.74,33.4,-17,10.73,.86,16.85,pine,.27).rotation.z=-s*.37;
   badge(root,67.6,31.13,-8.58,13.09,'THE HOLLOW','#165751');
   cable(root,[59.6,30.5,-9.18],[76.4,30.5,-9.18],1.3,11,[0xffed99,0xffd757]);
   const book=G(root,64,22.06,-17);
   cyl(book,0,.52,0,1.21,1.04,wood,10,1.4);
   for(let s of [-1,1]){
      const page=G(book,1.29*s,1.39,0);page.rotation.z=s*.22;
      R(page,0,-.19,0,2.78,.26,3.96,coral,.09);
      R(page,0,.06,0,2.59,.36,3.7,milk,.12);
      for(let j=0;j<7;j++)K(page,0,.274,(j-3)*.4,1.95-.29*(j%2),.04,.12,j%3?wood:coral)
   }
   deco(book,0,3.4,0,1.02,honey,5,.17);
   for(let i=0;i<9;i++){
      let x=56.7+S(i)*5,z=-17+i*4.29;
      if(x>53&&z>0)x=59.8;
      if(i===3||i===4)continue;
      const r=.61+rnd(.77);cyl(root,x,r*.64,z,.33*r,r*1.28,cream,8,.55*r);
      egg(root,x,r*1.46,z,r,r*.67,r,i%2?coral:0xe9782b);
      for(let j=0;j<3;j++)egg(root,x+C(j*2)*.6*r,r*1.94,z+S(j*2)*.6*r,.22*r,.13,.24*r,cream,6)
   }
   // Light-winged butterflies are shared instanced geometry.
   const model=new T.InstancedMesh(new T.SphereGeometry(1,8,5),flat(0xffffff),48),tmp=new T.Object3D();
   dyn.add(model);model.frustumCulled=false;
   for(let i=0;i<48;i++)model.setColorAt(i,new T.Color([0xffdf66,0x7cf6ff,0xff9ade,0xffefa3][(i/4|0)%4]));
   function flutter(t){
     let j=0;
     for(let k=0;k<12;k++){
       let x=53+13*(k%2)+4*S(t*.81+k),z=-24+4.61*k+3*C(t*.58+k),y=4+(k*7%22)+1.4*S(t*1.71+3*k);
       for(let s of [-1,1])for(let a of [0,1]){
         const f=S(t*15+k)*1.03,w=a?.37:.55;
         tmp.position.set(x+s*C(f)*w,y+S(f)*w+(a?-.32:.25),z+.25*a);
         tmp.rotation.set(.42+s*.19,k*.38+s*f,.34*s);tmp.scale.set(w*1.18,w,.13);
         tmp.updateMatrix();model.setMatrixAt(j++,tmp.matrix)
       }
     }
     model.instanceMatrix.needsUpdate=true
   }
   makeRightWing.step[index]=flutter;flutter(0)
 }
 function nursery(){
   const pastels=[berry,bubble,gold,mint,blue,violet,cream],clouds=[0xffde7d,0x91eee9,0xffabc4,0xaf8cff];
   const pattern=artwork(512,512,(g,w,h)=>{
     g.fillStyle='#7759bf';g.fillRect(0,0,w,h);
     for(let j=0;j<7;j++)for(let k=0;k<7;k++)starPath(g,(j+.5)*w/7,(k+.5)*h/7,13+rnd(17),pick(['#ffde91','#ffd1eb','#a887f5','#f1f1ff']),rnd(1));
     for(let x=0;x<w;x+=4){g.fillStyle='#ffe8e611';g.fillRect(x,0,1,h)}
   });
   function cloudPuff(p,x,y,z,w,c=white){
     for(let a of [-1,0,1])egg(p,x+a*.32*w,y+(a?0:.14*w),z,w*(a?.21:.26),w*(a?.18:.24),w*.14,c)
     egg(p,x,y-.1*w,z,w*.4,w*.083,w*.15,c)
   }
   // Rainbow murals and a mobile over the central play mat.
   for(let side of [-1,1]){
     const wall=G(root,115.5+side*32.79,0,0,-side*P/2);
     for(let k=0;k<6;k++)mesh(wall,new T.TorusGeometry(15.3-k*1.62,.9,6,28,P),[berry,0xff9c52,gold,mint,blue,violet][k],1,16,.01);
     cloudPuff(wall,-10,16,.23,13);cloudPuff(wall,13,16,.32,14);
     for(let j=0;j<12;j++){
       const x=rnd(77)-38.5,y=26+rnd(15);
       if(Math.abs(x)<14&&y<32)continue;
       deco(wall,x,y,.09+.043*j,.9+rnd(1.64),pick(pastels))
     }
   }
   floorSpot(112,16,15.43,13.6,grape);floorSpot(112,16,15.09,13.3,bubble,.046);
   floorSpot(112,16,13.6,11.99,cream,.057);floorSpot(112,16,12.8,11.23,cloud,.069);
   for(let i=0;i<16;i++)deco(root,112+C(i*tau/16)*10.9,.09,16+S(i*tau/16)*9.55,1.04,i%2?white:gold,5,.018).rotation.x=-P/2;
   deco(root,112,.119,16,7.13,white,5,.02).rotation.x=-P/2;
   deco(root,112,.15,16,6.26,gold,5,.02).rotation.x=-P/2;
   // Quilt walls leave an open passage all the way through the fort.
   function pillow(x,y,z,w,h,d,c,trim=white){
     solidBox(x,y,z,w,h,d,c,Math.min(w,h,d)*.48);
     R(root,x,y,z,w+.14,.19,d+.14,trim,.085)
   }
   for(let k of [-1,1])for(let j=0;j<3;j++){
     pillow(98+10.1*k,1.51+j*3.05,-18,5,3.02,23,[mint,berry,gold][j]);
     for(let u of [-1,1])deco(root,98+10.1*k,1.53+j*3.05,-6.39,.83,cream)
   }
   pillow(98,10.32,-18,25.32,2.36,23.3,bubble);
   for(let i=0;i<5;i++)pillow(97,1.1+i*2.22,-32.29-i*1.56,12,2.19,5,[cloud,mint,violet,bubble,gold][i]);
   // Overlapping embroidered coverlets form the pitched roof.
   for(let s of [-1,1]){
     const side=G(root,98+6.25*s,16.84,-18);
     side.rotation.z=-s*.733;
     R(side,0,0,0,17.56,.87,24.2,violet,.34);
     plane(side,0,.46,0,16.9,23.84,pattern).rotation.x=-P/2;
     R(side,0,0,12.16,17.56,1.21,.97,cream,.42);
     R(side,0,0,-12.1,17.56,1.19,.94,gold,.42);
     for(let j=0;j<7;j++)egg(side,8.34*s,0,-10+3.31*j,.72,.71,1.7,j%2?violet:bubble);
     for(let j=0;j<4;j++){
       let x=98+s*(1.6+j*3.1),y=22.46-(j+.5)*2.75;
       solid(x,y,-18,3.06,1.03,23.7)
     }
   }
   cable(root,[86,9.49,-5.68],[110,9.49,-5.68],1.06,11,clouds);
   cable(root,[87,10.3,-29.35],[109,10.3,-29.35],1.41,10,clouds);
   for(let j=0;j<3;j++){
     let x=93+j*5;
     const y=14+(j===1?3:0);
     lineStar(x,y,-6.8,y+(j===1?5:2),1.21+j*.21)
   }
   badge(root,98,10.28,-6.04,12.35,'FORT PUFF','#823b8a');
   floorSpot(98,-18,7.12,8.56,grape);floorSpot(98,-18,6.76,8.13,violet,.049);
   for(let j=0;j<11;j++)deco(root,98+5*C(j*tau/11),.071,-18+6*S(j*tau/11),.74,gold,5,.01).rotation.x=-P/2;
   // Four-sided inflatable ball pool.
   solid(132,1.8,-12,22,3.6,22);
   R(root,132,1.13,-12,22,2.26,22,violet,.74);
   for(let s of [-1,1]){
     for(let i=0;i<3;i++){
       const c=[blue,violet,bubble][i];
       R(root,132+12*s,.89+i*1.68,-12,2.22,1.86,24.21,c,.8);
       R(root,132,.89+i*1.68,-12+s*12,25.99,1.86,2.15,c,.83)
     }
     solid(132+12*s,2.59,-12,2.06,5.18,24);
     solid(132,2.59,-12+12*s,26,5.18,2.09)
   }
   pillow(130,.94,5.04,10,1.88,3.56,cloud);pillow(130,1.86,2.28,10,3.72,2.68,gold);
   for(let i=0;i<12;i++)for(let j=0;j<12;j++){
     let x=122+i*1.8+rnd(.34),z=-22+j*1.8+rnd(.34);
     egg(root,x,2.56+rnd(.26),z,1.08,1.06,1.04,pick(pastels),8)
   }
   for(let i=0;i<12;i++)deco(root,121+i*2,2.64,1.126,.64,i%2?cream:gold);
   // A soft toy with floppy ears and a little sailor collar.
   const rabbit=G(root,136,0,22,-1.91);
   solid(136,7.7,22,11.74,15.4,13.19);
   egg(rabbit,0,6,0,5.43,6.54,4.84,cream,18);
   egg(rabbit,0,5.62,3.18,3.67,4.51,2.17,white,16);
   for(let s of [-1,1]){
     egg(rabbit,s*4.48,2.27,2.85,3.26,2.61,3.7,cream,14);
     egg(rabbit,s*4.48,2.39,5.74,2.23,1.64,1.01,bubble);
     egg(rabbit,s*5.61,6.52,.74,2.04,3.86,2.62,cream).rotation.z=.53*s;
     const ear=G(rabbit,3.62*s,17.17,0);ear.rotation.z=-s*(s<0?.37:.14);
     egg(ear,0,3.09,0,2.58,6.41,1.91,cream,16);egg(ear,0,3.68,1.07,1.54,4.5,1.01,bubble,14)
   }
   egg(rabbit,0,14.51,0,7.42,6.05,5.84,cream,22);
   for(let s of [-1,1]){
      egg(rabbit,s*2.86,14.74,5.52,.67,.88,.48,ink);
      egg(rabbit,s*2.84-.19,15.02,5.91,.21,.24,.13,white,8);
      egg(rabbit,s*4.29,13.31,4.72,1.18,.73,.59,bubble);
      egg(rabbit,s*2.19,9.43,4.18,2.83,1.72,1.09,lagoon).rotation.z=.24*s;
      rod(rabbit,[0,13.23,5.84],[s*.76,13.01,5.78],.138,ink);
      rod(rabbit,[s*.76,13.01,5.78],[s*1.09,13.39,5.82],.138,ink)
   }
   egg(rabbit,0,13.88,5.93,.72,.47,.34,berry);
   egg(rabbit,0,9.37,4.8,1.14,1.08,.79,mint);
   deco(rabbit,0,9.39,5.64,.8,gold);
   // Blocks spelling NAP. The glossy faces are raised letters on both sides.
   for(let [i,x,y,z,c] of [[0,90,3.14,25,berry],[1,96.4,3.14,25,blue],[2,93.2,9.45,25,gold]]){
     solidBox(x,y,z,6.24,6.29,6.27,c,.42);
     const art=artwork(256,256,(g,w,h)=>{
       g.fillStyle='#fff0cd';g.fillRect(0,0,w,h);g.fillStyle=['#ea5071','#3285d6','#f69038'][i];g.textAlign='center';g.font='900 222px sans-serif';g.fillText('NAP'[i],128,206)
     });
     for(let s of [-1,1]){
       plane(root,x,y,z+s*3.18,4.9,4.9,art).rotation.y=s<0?P:0;
       plane(root,x+s*3.13,y,z,4.92,4.92,art).rotation.y=s*P/2
     }
   }
   solidBox(135,4.5,-35,17.61,9,13.22,mint,.68);
   for(let j=0;j<2;j++){
     R(root,135,2.45+j*4.11,-28.23,15.62,3.45,.69,white,.36);
     for(let s of [-1,1])egg(root,135+s*5,2.4+j*4.11,-27.54,.76,.76,.63,berry)
   }
   cyl(root,135,9.73,-36.68,5.39,1.46,violet,24,5.77);
   cyl(root,135,10.51,-36.68,5.03,.41,gold,24);
   const moon=new T.Shape();
   moon.moveTo(3.21,8.3);moon.bezierCurveTo(-12.79,11.42,-13.38,-10.42,1.73,-8.44);
   moon.bezierCurveTo(6.3,-7.98,8.55,-4.31,8.06,-1.77);
   moon.bezierCurveTo(-.96,-7.78,-5.8,3.42,3.21,8.3);
   mesh(root,new T.ExtrudeGeometry(moon,{depth:2.6,bevelSize:.45,bevelThickness:.39,bevelSegments:2}),honey,135,19,-38.03);
   solid(131,18,-36.6,6.49,16.3,3.26);
   deco(root,139.9,22,-35.92,3.02,milk,5,.53);
   deco(root,135.41,20.71,-35.91,.93,milk,5,.53);
   egg(root,129.61,19,-34.86,.48,.77,.29,ink);egg(root,130.44,17.62,-34.84,1.08,.48,.24,bubble);
   function lineStar(x,y,z,top,r){
      rod(root,[x,y,z],[x,top,z],.088,gold,.088,6);deco(root,x,y,z,r,honey,5,.43)
   }
   for(let i=0;i<8;i++)lineStar(86.42+8.04*i,29.64+S(i*4.1)*4.92,-28+rnd(45),45.94,1.25+rnd(1.08));
   cable(root,[83.1,34,23],[148,37,23],9,24,clouds);
   const mobile=G(dyn,113,34,7);
   const frame=new T.Group();
   tor(frame,0,0,0,10,.29,gold,32).rotation.x=P/2;
   rod(frame,[0,0,0],[0,12,0],.19,wood);
   for(let i=0;i<8;i++){
     let x=10*C(i*P/4),z=10*S(i*P/4),h=i%2?6:9.22;
     rod(frame,[0,4,0],[x,0,z],.12,oak,.12,6);
     rod(frame,[x,0,z],[x,-h,z],.062,white,.062,5);
     if(i%2)cloudPuff(frame,x,-h,z,6.45);
     else deco(frame,x,-h,z,2.54,honey,5,.56)
   }
   mobile.add(batch(frame));makeRightWing.step[index]=t=>{mobile.rotation.y=t*.22}
 }
 if(index===2)garden();else nursery()
}

const wingInfo=[
 ['Observatory',-150,-94,-120,14,0x252865,0x444090,0xffbc56,'observatory'],
 ['Music room',-94,-40,-68,14,0x6652a2,0xa16bd4,0xff6273,'musicRoom'],
 ['Library',40,82,54,11,0x205343,0x7c4133,0xffc65b,'library'],
 ['Nursery',82,150,113,11,0xf3a2ac,0xffdab3,0x68d3c6,'nursery']
].map(([name,a,b,x,win,wall,floor,trim,key],i)=>({name,a,b,x,win,wall,floor,trim,key,i}));
function wingAt({x,z}){return z>=46||abs(x)<=40?-1:x< -94?0:x<0?1:x<82?2:3}
function galleryWalls(panel){
 let from=-150;
 for(let x of [-120,-68,10.9,54,113]){
   panel((from+x-8.3)/2,x-8.3-from,0);panel(x,16.6,34);from=x+8.3
 }
 panel((from+150)/2,150-from,0)
}
const newSills=[],wingItems=[];
let upperView,upperLights=[],lastKey=-1,bandRun=0,drumLock=0,bedtime=0,arcStep=0;
function buildWings(){
 const bone=0xfff2de,glass=0x93e4ff;
 for(let w of wingInfo){
  let {x,a,b,win,wall,floor,trim,i}=w,c=(a+b)*.5,width=b-a,g=new T.Group();
  const floorTex=tex(512,512,(u,d,h)=>{
    let color=new T.Color(floor);u.fillStyle='#'+color.getHexString();u.fillRect(0,0,d,h);
    for(let j=0;j<8;j++){
     let v=64*j;u.fillStyle=j%2?'#ffffff0d':'#14062909';u.fillRect(0,v,d,64);u.fillStyle='#2f18351f';u.fillRect(0,v,d,1.6);
     u.fillRect(j*217%512,v,1.5,64);
     if(i===0||i===3)for(let k=0;k<5;k++)starPath(u,56+k*94+(j%2?17:0),v+32,8,'#fff6af33',.13*j)
    }
  });floorTex.wrapS=floorTex.wrapT=T.RepeatWrapping;floorTex.repeat.set(width/24,4);
  mesh(g,new T.PlaneGeometry(width,91),new T.MeshLambertMaterial({map:floorTex}),c,0,.5).rotation.x=-pi/2;
  cube(g,c,46.25,.5,width,.5,91,i===0?0x17183d:i===1?0x4a3567:bone);
  houseSlab(c,-.57,.5,width,1.14,91);
  for(let [xx,s] of [[a,1],[b,-1]]){
   cube(g,xx+s*.245,23,.435,.31,46,90.87,wall);
   cube(g,xx+s*.45,.64,.445,.52,1.2,90.83,trim);
   cube(g,xx+s*.5,44.88,.41,.87,1.14,90.65,trim);
  }
  for(let [lo,hi] of [[a,x-win],[x+win,b]])cube(g,(lo+hi)/2,23,-45.18,hi-lo,46,.36,wall);
  cube(g,x,5.5,-45.18,win*2,11,.36,wall);cube(g,x,41,-45.18,win*2,10,.36,wall);
  cube(g,x,23.5,-45.03,.53,25,.83,bone);cube(g,x,25.4,-44.95,win*2,.53,.83,bone);
  for(let s of [-1,1]){
    cube(g,x+win*s,23.5,-44.83,1.2,25.6,1.61,bone);
    cube(g,x+8.78*s,17,45.46,1.31,34,1.28,bone);
  }
  cube(g,x,36,-44.51,win*2+3,1.5,2.15,bone);cube(g,x,11,-43.63,win*2+3,1,3.26,bone);
  newSills.push(houseSlab(x,11,-43.68,win*2+3,1,3.36,'ledge'));houseSlab(x,36,-44.51,win*2+3,1.5,2.15,'cornice');
  const back=(lo,hi,y,h)=>cube(g,(lo+hi)/2,y,45.72,hi-lo,h,.3,wall);
  back(a,x-8.3,23,46);back(x+8.3,b,23,46);back(x-8.3,x+8.3,40,12);
  cube(g,x,34.41,45.32,19.47,1.53,1.49,bone);
  cube(g,x,.012,42,16,.023,7,trim);
  for(let s of [-1,1])cube(g,x+7.42*s,.029,42,.28,.012,7,bone);
  cube(g,c,.7,-44.85,width-.24,1.34,.68,trim);
  houseSlab(c,23,-45.3,width,46,.6);
  for(let xx of [a,b])houseSlab(xx,23,.5,.82,46,91);
  let fn=i<2?makeLeftWing:makeRightWing;
  if(i===3)for(let j=0;j<3;j++)bird25(g,x+8.01-j*4.67,35.52,-43.91,[11.5,7.36,12.1][j],1.59,[0xf36689,0x78e4eb,0xffaf36][j],-2.4+j*1.4);
  fn(i,g);upstairs11(g,i);if(i===2)makeOwlCovers12(g);
  w.body=batch(g,false,35);scene.add(w.body);if(g.dynamic){w.anim=g.dynamic;scene.add(g.dynamic)}
  w.door=mesh(scene,new T.PlaneGeometry(16.83,34.2),lam(wall),x,17,45.49);
 }
 const yard=new T.Group();
 let far=(x,y,z,sx,sy,sz,c)=>mesh(yard,new T.SphereGeometry(1,10,6),c,x,y,z).scale.set(sx,sy,sz);
 cube(yard,0,-31,-117,800,4,145,0x83c862);
 for(let j=-11;j<=11;j++){
   let x=j*32,z=-135-24*cos(j*7);
   far(x,0,z-22,55,31+18*sin(j*3),44,j%2?0x507ea1:0x528b89);
   cube(yard,x,-15,-102,23,30,24,[0x82ded0,0xf0b259,0xef997b][Math.abs(j)%3]);
   for(let s of [-1,1]){
     cube(yard,x+s*6.4,4,-102,16,1.6,28,j%2?0x905058:0x3f7395).rotation.z=-s*.56;
     cube(yard,x+s*6,-7,-89.8,5,6,.55,bone);cube(yard,x+s*6,-7,-89.38,4.1,5,.36,glass)
   }
   far(x+12,-2,-72,8,11,8,0x4d9461);far(x+14,1,-74,6,7,6,0x81b34c)
 }
 upperView=batch(yard);scene.add(upperView);
 for(let i=0;i<4;i++){
   let patch=new T.Group();
   for(let j=-2;j<=2;j++)mesh(patch,new T.SphereGeometry(1,9,6),bone,11*j,0,0).scale.set(15,7+(2-abs(j))*4,11);
   let m=batch(patch);scene.add(m);upperLights.push(m)
 }
}
let showYard=false;
function drawWings(p,cut,t,dt){
 const near=wingAt(p);
 showYard=near>=0||abs(p.x)>39&&p.y>0&&p.z<82;
 upperView.visible=showYard;
 upperLights.forEach((o,i)=>{o.visible=showYard;o.position.set((i-1.5)*96+32*sin(.052*t+i),49+i%2*14,-180)});
 for(let w of wingInfo){
  let {x,i}=w;w.doorVisible=(p.y>-1&&abs(p.z-46)<2.2&&abs(p.x-x)<10)||cut(x-10,-1,44.6,x+10,35.7,47.9);
  w.shown=i===near||near<0&&p.z>=45&&p.y>-17&&w.doorVisible&&abs(p.x-x)<91&&p.z<122;
  w.door.visible=!w.shown&&near<0&&p.z>=46&&w.doorVisible;
  w.body.visible=w.shown;
  if(w.anim)w.anim.visible=w.shown;
  if(w.shown)(i<2?makeLeftWing:makeRightWing).step?.[i]?.(t,dt)
 }
}
function addWingPlay(){
 for(let w of wingInfo){
   const x=w.x;
   toy('bot',x-3,0,30);toy('duck',x+2,0,24);toy('saucer',x+1,11,17);
   toy('balloon',x+3,7,28);toy('balloon',x+4,10,26);
   toy('gift',x-3.9,0,36)
 }
 const route=makeLeftWing.planets||[];
 const books=[[54,0,20],[69.5,22/9*3,19.25],[69.5,22/9*6,5.75],[69.5,22,-7.75],[61.8,22,-13.5]];
 const moons=[[113,0,22],[113,3,6],[131,7,-9],[135,10,-30],[113,12,-24],[98,11.5,-18]];
 for(let [idx,path,key] of [[0,route,'orbit'],[2,books,'pages'],[3,moons,'dreams']]){
  path.forEach(([x,y,z],i)=>{
   let g=new T.Group(),c=idx===0?0xffc52b:idx===2?0x58ede6:0xff77cd;
   if(idx===2){
    for(let s of [-1,1]){
     let f=group(g,s*.38,.09,0);f.rotation.z=-s*.24;
     cube(f,0,0,0,.83,1.2,.087,flat(0xfff9db));
     for(let j=-1;j<=1;j++)cube(f,0,j*.25,.06,.46,.06,.05,0xcd6a45)
    }
   }else starStamp(g,0,0,0,.76,flat(c));
   ring(g,0,0,0,1.21,.072,flat(idx===3?0xffdaa0:c));
   let obj=batch(g);scene.add(obj);wingItems.push({idx,p:V(x,y+1.32,z),i,obj,key,c})
  })
 }
}
function markDoor(i){
 const old=stats.doorBits||0;
 if(old&1<<i)return;
 stats.doorBits=old|1<<i;setStat('knocks',bitCount(stats.doorBits),true)
}
function wingActions(add){
 add(-18,0,51,'studio','Change hero',6,()=>{markDoor(2);openMenu(7)});
 add(-138,12,-11,'telescope','Call a comet',6,()=>{
   for(let j=0;j<10;j++){
    const from=V(-120+random(-12,12),40,random(-26,21)),to=V(-122+random(-13,13),2,random(-16,12));
    beam(from,to,0x80faff,.08);spark(to,18,0xffbc13,12)
   }
   arcStep=time+22;fuel=1;jetLock=false;sfx('pad');toast('Comet boost',touch?'Hold ↑ to fly free for 22 seconds':'Hold Space to fly free for 22 seconds',3)
 });
 add(-68,16,-35,'partyBox','Start a dance party',7,()=>trigger({what:'party',name:'Dance party',c:purple,p:player}));
 add(64,22,-14.6,'read','Turn the page',3.75,()=>{
   wave(player,0x4adfa1,8);warp(63,0,-17,-pi/2);sfx('shadow');toast('Through the page','The hollow tree has another door.',3)
 });
 add(64,0,-17,'passage','Turn the knob',3.4,()=>{warp(64,22,-13,0);spark(player,30,lime,9);sfx('pad');toast('Treehouse express','Back among the books',3)});
 add(135,9,-31,'moonLamp','Switch the moon lamp',6.6,()=>{
   trigger({what:'night',p:player,c:yellow,name:'Moon lamp'});bedtime=time+30;settle();alarm.truce=30;toast('Quiet time','30 seconds of peace',3)
 });
 add(129,0,22,'bunnyHug','Hug the giant bunny',6.4,()=>{
  fuel=1;alarm.shields=3;alarm.grace=10;wave(player,hot,9);sfx('win');toast('Bunny shield','10 seconds of protection',3)
 })
}
function wingStep(dt){
 const index=wingAt(player),{x,y,z}=player;
 for(const o of wingItems){
   const bits=stats[o.key+'Bits']||0;
   o.obj.visible=wingInfo[o.idx].shown&&!(bits&1<<o.i);
   if(!o.obj.visible)continue;
   o.obj.position.copy(o.p);o.obj.position.y+=sin(time*3+o.i)*.18;o.obj.rotation.y=time*1.7;
   if(o.idx===index&&player.distanceToSquared(o.p)<(ride?11:6.4)){
     const n=bitCount(bits)+1;
     stats[o.key+'Bits']=bits|1<<o.i;setStat(o.key,n,true);spark(o.p,23,o.c,7);point(160,false);sfx('star');
     toast(['Planet','', 'Flying page','Dream star'][index]+'   '+n+' / '+[8,0,5,6][index],'+160',1,1.04)
   }
 }
 drumLock-=dt;
 if(index<0){lastKey=-1;return}
 markDoor([0,1,3,4][index]);setStat(wingInfo[index].key,1,true);
 const k=makeLeftWing.keys;
 if(index===1&&k){
  let i=Math.floor((x-k.x)/k.w);if(i<0||i>=k.n||abs(z-k.z)>k.d*.5||y>1.16)i=-1;
  if(i!==lastKey&&i>=0){
   makeLeftWing.press?.(i);stats.keysBits=(stats.keysBits||0)|1<<i;setStat('piano',bitCount(stats.keysBits),true);
   wave(player,palette[i%8],1.9);spark(player,7,palette[i%8]);sfx('ivory'+i)
  }
  lastKey=i;
  for(let [j,[a,b,c,r]] of (makeLeftWing.drums||[]).entries()){
    if(drumLock<=0&&hypot(x-a,z-c)<r&&abs(b-y)<.49&&vel.y<=0&&!ride){
     makeLeftWing.beat?.(j);drumLock=.62;launchReset();grounded=false;vel.y=26;wave(player,aqua,7);sfx('boom');
     stats.drumBits=(stats.drumBits||0)|1<<j;setStat('drums',bitCount(stats.drumBits),true)
    }
  }
 }
 if(index===3&&x>121&&x<143&&z<-1&&z>-23&&abs(y-3.6)<.5&&vel.y<=0&&drumLock<=0&&!ride){
   drumLock=1.8;launchReset();vel.y=26;grounded=false;spark(player,37,hot,12);sfx('pad');setStat('pit',1,true);pitBounce12();wingEvent12('pit')
 }
}
function wingGoal(key){
 if(['pages','dreams','orbit'].includes(key))return closest(wingItems.filter(o=>o.key===key&&!(stats[key+'Bits']&1<<o.i)))?.p;
 if(key==='pit')return V(132,5,-12);
 if(key==='drums')return closest((makeLeftWing.drums||[]).map(([x,y,z],i)=>({p:V(x,y+1,z),i})).filter(a=>!(stats.drumBits&1<<a.i)))?.p;
 if(key==='piano'){const k=makeLeftWing.keys;if(k)return V(k.x+k.w*(.5+Array.from({length:k.n},(_,i)=>i).find(i=>!(stats.keysBits&1<<i))),1,k.z)}
 if(key==='knocks')return closest([-120,-68,-18,54,113].map((x,i)=>({p:V(x,0,i===2?51:39),i})).filter(a=>!(stats.doorBits&1<<a.i)))?.p;
}

const dims={saucer:[2.5,1.55,2.5],rex:[2,2.65,2.8],block:[1.6,1.6,1.6],can:[1.4,2.5,1.4],pin:[.8,2,.8],balloon:[1.35,2.1,1.35],target:[2.4,3,.64],bot:[1.6,2,1.3],duck:[1.6,1.6,1.85],ball:[3.8,3.8,3.8],domino:[.95,2,.38],pencil:[8,.7,.7],gift:[1.8,2,1.8],brick:[2.4,1.2,1.2],bear:[7,9,6],rocket:[3,7,3],dino:[6,7,7],castle:[12,10,7]};
const toyCache={},colorSeq={},platforms=[];
function toy(type,x,y,z,angle=0,idx=null){
 let i=idx??((colorSeq[type]=(colorSeq[type]||0)+1)%6),key=type+i;
 let obj=['bot','duck','saucer','rex'].includes(type)?liveModel(type,i):(toyCache[key]??=batch(buildToy(type,i))).clone();
 scene.add(obj);obj.rotation.y=angle;obj.position.set(x,y,z);
 let [w,h,d]=dims[type],o={obj,type,w,h,d,r:type==='pencil'?1.7:max(w,d)*.5,home:obj.position.clone(),source:obj.position.clone(),angle,i,state:0,timer:0,v:V(),spin:V(),color:palette[i%palette.length],phase:Math.random()*tau,center:V(),hp:1};
 o.center.copy(obj.position);o.center.y+=o.h*.55;toys.push(o);return o
}
function pyramid(type,x,y,z,n,ang=0){
 const w=dims[type][0]+.06,h=dims[type][1];
 for(let j=0;j<n;j++)for(let a=0;a<n-j;a++){
   let b=(a-(n-j-1)/2)*w;
   let o=toy(type,x+cos(ang)*b,y+h*j,z-sin(ang)*b,ang);
   if(j)o.stack=true;
 }
}
function starPath(g,x,y,r,c,rotation=0){g.fillStyle=c;g.beginPath();for(let i=0;i<10;i++){let a=rotation+i*pi/5,s=r*(i%2?.53:1);g.lineTo(x+sin(a)*s,y-cos(a)*s)}g.closePath();g.fill()}
function rug(){
 let t=tex(1536,1536,(g,w,h)=>{
  let circle=(r,c)=>{g.fillStyle=c;g.beginPath();g.arc(768,768,r,0,tau);g.fill()};
  [[768,'#973041'],[759,'#ef5245'],[736,'#fc9051'],[722,'#ffeacd'],[702,'#1598a0'],[680,'#106987'],[589,'#154566'],[581,'#fbd676'],[573,'#12b7b5'],[532,'#27c6b7'],[526,'#14ada8'],[450,'#0ea3a5'],[435,'#1bb0ad'],[328,'#118499'],[320,'#155481'],[304,'#fff6cf'],[287,'#ed5449']].forEach(([r,c])=>circle(r,c));
  for(let i=0;i<36;i++){let a=i*tau/36;starPath(g,768+sin(a)*635,768-cos(a)*635,36,i%2?'#ffe8bb':'#ffbe46',a)}
  starPath(g,768,768,260,'#a53255');starPath(g,768,760,252,'#fff0cc');starPath(g,768,760,211,'#ffbe39');
  for(let i=0;i<16;i++){let a=i*tau/16;starPath(g,768+sin(a)*411,768-cos(a)*411,48,'#a9ead0',a)}
  for(let i=0;i<150000;i++){g.fillStyle=i%2?'#03487217':'#ffffff18';g.fillRect(Math.random()*w,Math.random()*h,2,4)}
 });
 const mat=new T.MeshLambertMaterial({map:t});
 const carpet=mesh(staticGroup,new T.CircleGeometry(13.65,96),mat,0,.030,2);carpet.rotation.x=-pi/2;
}
const route=[[0,26],[12,22],[23,11],[17,0],[13,-15],[7,-29],[-5,-29],[-12,-15],[-12,3],[-20,14],[-27,24],[-15,31]];
function track(){
 const path=new T.CatmullRomCurve3(route.map(([x,z])=>V(x,.015,z)),true);
 function ribbon(off,w,c,mod=0){
  let pts=[],id=[];
  for(let i=0;i<=420;i++){let p=path.getPoint(i/420),a=path.getTangent(i/420);
   for(let s of [-1,1])pts.push(p.x+a.z*(off+w*s),p.y+(mod?.008:0),p.z-a.x*(off+w*s));
   let k=2*i;if(i<420&&(!mod||i%mod<mod/2))id.push(k,k+1,k+2,k+1,k+3,k+2)
  }
  let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pts,3));g.setIndex(id);g.computeVertexNormals();let m=lam(c);m.side=T.DoubleSide;mesh(staticGroup,g,m)
 }
 ribbon(0,2.32,0x354967);for(let s of [-1,1]){ribbon(s*2.1,.09,0xffe6c2,1);ribbon(s*2.275,.06,0xf8534c,1)}
 ribbon(0,.068,0xffd459,8);
}
// A single arrow riding a coil is readable from above. The bright rubber
// lip is visible even to a floor-level toy approaching the spring from behind.
let jumpFace;
function springFace(){
 if(jumpFace)return jumpFace;
 const map=tex(256,256,c=>{
  c.fillStyle='#ba183f';c.fillRect(0,0,256,256);
  c.fillStyle='#fa3150';c.beginPath();c.arc(128,128,123,0,tau);c.fill();
  c.lineCap=c.lineJoin='round';
  function outline(points,w,col){c.beginPath();points.forEach(([x,y],i)=>c[i?'lineTo':'moveTo'](x,y));c.lineWidth=w;c.strokeStyle=col;c.stroke()}
  const spring=[[128,107],[180,120],[75,144],[180,167],[79,191],[128,205],[128,215]];
  const foot=[[86,215],[170,215]];
  c.strokeStyle='#ffe9af';c.lineWidth=5;
  for(const a of [0,pi]){c.beginPath();c.arc(128,128,111,a-.43,a+.43);c.stroke()}
  for(const line of [spring,foot])outline(line,26,'#182846');
  outline(spring,13,'#fff8db');outline(foot,14,'#ffce28');
  const arrow=[[128,18],[202,86],[155,86],[155,109],[101,109],[101,86],[54,86],[128,18]];
  outline(arrow,14,'#182846');c.fillStyle='#ffde25';c.fill();
  outline([[77,78],[128,31],[151,52]],6,'#fff6aa')
 });
 return jumpFace=new T.MeshBasicMaterial({map})
}
function pad(x,y,z,type='jump',ang=0,parent=null,localX=x,localY=y,localZ=z){
 const jump=type==='jump',g=group(parent||(z>46?houseKit:staticGroup),localX,localY,localZ);
 g.rotation.y=ang;
 if(jump){
   cyl(g,0,.116,0,2,.21,ink,32);
   cyl(g,0,.217,0,1.97,.157,0xe6284a,32);
   for(let i=0;i<12;i++){
     const a=i*pi/6;
     cube(g,1.94*sin(a),.222,1.94*cos(a),.30,.122,.078,flat(i%3?white:yellow)).rotation.y=a
   }
   cyl(g,0,.317,0,1.785,.112,0xe12244,32,1.97);
   ring(g,0,.346,0,1.77,.066,flat(yellow)).rotation.x=pi/2;
   mesh(g,new T.CircleGeometry(1.726,40),springFace(),0,.383,0).rotation.x=-pi/2
 }else{
   cyl(g,0,.12,0,2,.22,ink,32);
   cyl(g,0,.235,0,1.8,.14,aqua,32);cyl(g,0,.315,0,1.45,.04,ink,32);
   ring(g,0,.31,0,1.72,.072,flat(0x51fff4)).rotation.x=pi/2;
   for(let i=0;i<2;i++)for(let s of [-1,1])cube(g,s*.475,.36,-.39+i*.78,.33,.057,1.15,flat(0x48ffe8)).rotation.y=s*.98
 }
 const spec={p:V(x,y,z),type,ang,cool:0,lift:33};
 pads.push(spec);return spec
}
function kiosk(x,y,z,what,name,c){
 const g=group(z>46?houseKit:staticGroup,x,y,z);
 cyl(g,0,.15,0,1.39,.3,ink);cyl(g,0,.37,0,1.19,.15,white);cyl(g,0,.54,0,.99,.28,c);cyl(g,0,.693,0,.68,.03,0xffeec5);
 starStamp(g,0,.716,0,.55,c,true);
 switches.push({p:V(x,y,z),what,name,c})
}
function starStamp(parent,x,y,z,r,c,lay=false){
 const s=new T.Shape();
 for(let i=0;i<10;i++){let a=-i*pi/5,k=i%2?r*.52:r;s[i?'lineTo':'moveTo'](sin(a)*k,cos(a)*k)}s.closePath();
 const m=mesh(parent,new T.ExtrudeGeometry(s,{depth:r*.18,bevelThickness:r*.08,bevelSize:r*.066,bevelSegments:1}),c,x,y,z);
 if(lay)m.rotation.x=-pi/2;return m
}
function setupWorld(){
 makeRoom(staticGroup,solid);rug();track();
 const g=new T.Group();starStamp(g,0,0,0,.46,0xff9b00);starStamp(g,0,0,.121,.371,flat(0xffeb45));
 const star=batch(g);
 function token(x,y,z){let obj=star.clone();scene.add(obj);pickups.push({obj,p:V(x,y,z),taken:false})}
 [[-1.7,23],[-2.6,18],[-1.9,13],[-8,26],[11,29],[25,31],[-30,31],[18,-7],[33,-14],[-28,-13],[-32,-23],[5,-26],[-7,-37],[7,41],[-28,12],[-20,24]].forEach(([x,z])=>token(x,1,z));
 [[-25,11,4],[-27,11,-9],[-26,13,-24.5],[24,14,-10],[25,14,-26],[16,7,-41],[16,13,-41],[16,19,-41],[26,26,-41],[-16.3,18,-42],[-18,8,41],[0,9,-44],[-25,30,0],[0,38,-15],[0,36,32],[29,34,27]].forEach(q=>token(...q));
 // Each landmark has its own silhouette and a reaction when zapped.
 toy('bear',-26,10,-16.8,.38,0);toy('dino',-6.6,0,-8,.45,0);toy('castle',-22.4,17,-42,0,0);toy('rocket',24.7,13,-22,-.6,0);
 toy('rocket',26,0,16,-.7,1);toy('bear',-32,0,18,.8,1);
 pyramid('block',7.6,0,14.5,4,-.36);pyramid('block',-24,0,28,4,.46);pyramid('block',3.7,0,-37,5);pyramid('block',-19,10,-8,3,-.7);
 pyramid('can',-8.7,0,7.6,3,.49);pyramid('can',29,13,-5,3,-.8);pyramid('can',16,0,36,4,-2.6);
 for(let j=0;j<4;j++)for(let k=0;k<=j;k++)toy('pin',(k-j/2)*1.55,0,-13-j*1.86);
 for(let j=0;j<16;j++){let a=j*.22;toy('domino',-21-4*cos(a),0,16.5+4*sin(a),a)}
 for(let j=0;j<17;j++){let a=j*.21;toy('domino',5+4*cos(a),0,-4-4*sin(a),a)}
 for(let j=0;j<3;j++)for(let k=0;k<5-j;k++){let o=toy('brick',22+(k-2+j/2)*2.43,1.05*j,24);if(j)o.stack=true}
 [[-5,0,-29],[7,0,-28],[-11,0,33],[18,0,10],[-8,10,0],[23,13,-17],[-19,10,-20],[-35,0,5],[8,0,37],[7,0,7],[30,0,-20]].forEach(([x,y,z],i)=>{if(i===4)x=-32;toy('bot',x,y,z,0,i%6)});
 [[-3,0,4],[9,0,-20],[-21,10,-2],[23,13,-26.8],[15,24,-42],[0,8,-44],[-34,0,25],[29,0,7.5],[-31,0,-9]].forEach(q=>toy('duck',...q));
 [[12,0,19],[17,0,-24],[-12,0,-26],[-33,10,-11],[-34,0,33],[31,0,12]].forEach(q=>toy('ball',...q));
 [[2.3,1.6,17],[-3.3,3.6,13],[4.7,5.6,8],[-8,5.2,20],[10.5,3.6,24],[-1.3,6,-7],[12,10,-14],[0,15,-32],[-11,20,-26],[-28,16,1],[-22,16,-12],[-5,20,16],[26,18,-6],[14,4,36],[20,9,31],[-21,9,26],[-31,4,31],[32,6,-32],[-4,2.6,-24],[27,28,32],[-33,28,-28],[18,26,-37],[1,32,3]].forEach(q=>toy('balloon',...q));
 [[0,0,7],[4,0,2],[-5,0,-1],[13,0,9],[-7,0,-15],[0,0,-33],[21,0,40],[26,13,-11],[-30,10,1],[-16.1,17,-41],[22,24,-41],[29,0,-10],[-20,0,-10]].forEach(([x,y,z])=>toy('target',x,y,z,atan2(-x,11-z)));
 [[-10,0,28,.6],[11,0,33,-.25],[15,0,5,1],[5,0,-21,.25],[22,13,-20,1.54],[-23,10,4,-.58],[32,0,7,.8],[-8,0,-33,.56],[-30,0,-3,-1]].forEach(q=>toy('pencil',...q));
 [[-30,0,-21.8],[-36,10,-14.6],[-34,10,4],[14,6,-42],[18,18,-42],[30,24,-42],[35,13,-11.3],[31,0,-24],[-25,7,41],[27,0,32],[-17,0,36],[0,0,-40]].forEach(q=>toy('gift',...q));
 [[-11,0,23],[8,0,27],[6,0,30],[16,0,14],[19,0,-12],[-14,0,-18],[-35,0,13],[-23,0,34],[25,13,-14],[23,13,-15],[12,0,-33],[-4,0,-37],[-26,10,2],[30,0,20],[3,0,-6],[-6,0,1],[-12,0,11],[-14,0,28],[19,0,31],[6,0,-30],[26,0,-29],[27,0,-28]].forEach((q,i)=>toy(i%3?'brick':'block',...q,i*.59));
 // Give the pad's outer rim a clear launch column, and keep the normal
 // bounce on low furniture. The tall bookcase and wardrobe need more lift.
 for(const [x,y,z,dir,lift=33] of [
   [-11.2,0,4,pi/2],[15,0,-8,-pi/2],[-6.6,0,-39,0],[-11.5,0,-35,.81],
   [15,0,-30,0,38],[-29,0,31.4,pi],[26,0,28.35,-pi/2,43],
   [-32.4,10,-18,0],[27.3,13,-26.8,0]
 ])pad(x,y,z,'jump',dir).lift=lift;
 for(const [x,z,a] of [[-8,18,.55],[22,7,.55],[-15,31.8,-1.43],[-6,-25.2,pi],[4,11,-.39]])pad(x,0,z,'speed',a);
 kiosk(-6,0,34,'party','Dance party',purple);kiosk(27,13,-8,'night','Swap day & night',blue);kiosk(-21,10,-16,'pop','Balloon storm',hot);kiosk(10,0,-26,'fireworks','Fireworks',yellow);kiosk(30,0,3,'storm','Brick shower',aqua);kiosk(-8,0,-21,'pins','Reset bowling alley',blue);kiosk(12,0,31,'magnet','Star magnet',purple);
 for(const [i,type,x,z,a] of [[0,'plane',-5.95,20.6,-2.37],[1,'buggy',6.1,22,2.42],[2,'board',-4,26,.87]]){
   const obj=buildRide(type);scene.add(obj);obj.position.set(x,i===2?.23:0,z);obj.rotation.y=a;rides.push({i,obj,type,home:obj.position.clone(),a,name:['Sky Ace','RC Racer','Hoverboard'][i],speed:0,steer:0})
 }
 // A high slalom above the furniture.
 const path=[[0,12,3],[-7,17,-22],[14,25,-34],[29,28,-8],[23,22,21],[2,19,34],[-23,22,25],[-28,23,-1],[-13,30,-19],[5,34,1]];
 path.forEach(([x,y,z],i)=>{
   let a=path[(i+1)%path.length],b=path[(i+path.length-1)%path.length],local=new T.Group();
   ring(local,0,0,0,3.65,.163,0xff8313);ring(local,0,0,0,3.45,.083,flat(0xffef68));
   for(let j=0;j<8;j++){let ang=j*pi/4;cube(local,sin(ang)*3.65,cos(ang)*3.65,0,.34,.44,.36,j%2?white:hot).rotation.z=-ang}
   let obj=batch(local);scene.add(obj);obj.position.set(x,y,z);obj.rotation.y=i?atan2(a[0]-b[0],a[2]-b[2]):-.14;aero.push({obj,p:obj.position,i})
 });
 for(const [x,z] of route){let obj=ring(scene,x,.26,z,3,.165,flat(0x51f8fa));obj.rotation.x=-pi/2;obj.visible=false;gates.push({obj,p:V(x,0,z)})}
 makeDetails(staticGroup);
 homeBuild();populateHouse();addWingPlay();initFamily8();initHoles8();
 if(!race13)solid(-99,-42,222.2,42,12,5.8);
 platforms.push(...statics);
 for(const o of toys)if(o.h>=7&&o.type!=='rocket'){
   let x=o.home.x,z=o.home.z,y=o.home.y,w=o.w*.34,d=o.d*.36,h=o.h*.86;
   platforms.push({x1:x-w,x2:x+w,z1:z-d,z2:z+d,y1:y,y2:y+h,box:new T.Box3(V(x-w,y,z-d),V(x+w,y+h,z+d))})
 }
 indexSurfaces();addPatrol();
 const room=houseGroups.bed=batch(staticGroup,true,32);scene.add(room);staticGroup.clear()
}

// Four continuous routes through the house. The timer and score use the bedroom trial system.
const houseTrials=[
 ['Breakfast circuit','Take the RC truck around the island and under the dining table. 13 gates in 85 seconds.',85,'breakfastCircuit'],
 ['Room to soar','Pilot the biplane through 15 rings across the lower floor in 110 seconds.',110,'roomToSoar'],
 ['Special delivery','Carry a gift up the grand staircase to the bedroom. 10 gates on foot in 65 seconds.',65,'parcelRun'],
 ['Spin cycle','Ride the board through the laundry, bathroom and living room. 13 gates in 80 seconds.',80,'spinCycle']
];
let tourMarker=null,tourParcel=null;
function startTour(i){
 const ground=points=>points.map(([x,z])=>V(x,-48,z));
 const routes=[
  {start:[61,-48,187],seat:1,path:ground([
    [61,155],[67,112],[69,78],[95,72],[120,76],[125,103],[123,132],[99,151],[97,185],[95,213],[67,216],[55,199],[58,171]
  ])},
  {start:[-116,-25,177],seat:0,path:[
    [-84,-25,177],[-45,-20,159],[1,-24,161],[43,-29,157],[73,-22,135],
    [76,-20,100],[83,-23,73],[116,-21,74],[124,-22,106],[118,-18,146],
    [112,-20,185],[87,-19,212],[47,-25,200],[0,-21,183],[-58,-23,159]
  ].map(p=>V(...p))},
  {start:[0,-48,209],seat:-1,path:[
    ...ground([[0,180],[0,152]]),...[132,111,91].map(z=>V(0,stairY(z),z)),
    V(0,0,75),V(9,0,62),V(11,0,47),V(10,0,34),V(0,0,16)
  ]},
  {start:[-25,-48,90],seat:2,path:ground([
    [-45,90],[-64,82],[-82,82],[-106,82],[-119,96],[-137,102],[-137,119],[-128,135],[-101,139],[-99,163],[-98,179],[-63,176],[-25,172]
  ])}
 ];
 const {start,seat,path}=routes[i-6],first=path[0],angle=atan2(first.x-start[0],start[2]-first.z);
 warp(...start,angle);
 if(seat!==-1){boardRide(seat,true);takeoff=0}
 const [name,desc,duration,key]=houseTrials[i-6];
 active={idx:i,ttl:duration,count:0,key,goal:path.length,name,wait:1.35,path,seat,origin:V(...start)};
 // One reusable arch turns into a complete hoop on the aerial course.
 if(!tourMarker){
  tourMarker=group(scene,0,0,0);
  for(let k=0;k<2;k++){
   const half=new T.Group();
   for(const [r,w,c] of [[1,.057,0x164885],[.969,.036,0x53fff2]])
    mesh(half,new T.TorusGeometry(r,w,6,30,pi),flat(c),0,0,0);
   for(let j=0;j<11;j++){
    const a=j*pi/10;cube(half,cos(a),sin(a),0,.153,.087,.138,flat(j%2?0xffb31b:0xfff2b1)).rotation.z=a;
   }
   const arc=batch(half);arc.rotation.z=k*pi;tourMarker.add(arc)
  }
  const gift=new T.Group();
  roundBox(gift,0,0,0,.74,.611,.641,0xf93e56,.044);
  roundBox(gift,0,.214,0,.794,.202,.685,0xff6668,.042);
  cube(gift,0,0,0,.14,.642,.693,yellow);cube(gift,0,0,0,.81,.648,.141,yellow);
  for(let s of [-1,1])ring(gift,s*.112,.413,0,.122,.038,yellow).rotation.y=.11*s;
  tourParcel=batch(gift);scene.add(tourParcel)
 }
 tourMarker.visible=true;tourMarker.children[1].visible=seat===0;tourParcel.visible=seat===-1;
 showTourGate();toast(name,desc,3,2.65)
}
function showTourGate(){
 const {count,path,origin,seat}=active,a=path[count],b=path[count-1]||origin;
 tourMarker.position.copy(a);tourMarker.position.y+=seat===0?1:.08;
 tourMarker.rotation.y=atan2(a.x-b.x,a.z-b.z);
 const r=seat===0?5.31:seat===1?4.43:seat===2?3.67:3.16;
 tourMarker.scale.setScalar(r)
}
function stepTour(dt){
 if(!active||active.idx<6)return;
 const a=active,q=a.path[a.count];
 if((ride?.i??-1)!==a.seat){
  cancelTrial();toast('Course left','Choose the challenge to try again.',2);return
 }
 if(a.seat===-1){
  tourParcel.position.copy(player);tourParcel.position.y+=1.05+.04*sin(time*5);
  tourParcel.position.x-=.55*sin(playerAngle);tourParcel.position.z+=.55*cos(playerAngle);tourParcel.rotation.y=-playerAngle
 }
 const r=tourMarker.scale.x;
 const reached=a.seat===0?player.distanceToSquared(q)<r*r:
    hypot(q.x-player.x,q.z-player.z)<r+.33&&abs(q.y-player.y)<r+1;
 if(reached){
  spark(tourMarker.position,18,0x43ffdf,8);sfx('star');point(100,false);
  advanceTrial(a.idx);if(active===a)showTourGate()
 }
}
function endTour(){
 if(tourMarker)tourMarker.visible=tourParcel.visible=false
}

// The first ten slots are common toys. The final three are always local to one hero.
const heroKits=[
 [
  ['Starburst','Keep firing for two alternating sprays of five stars.',0xffc22f,.44],
  ['Orbit disc','A spinning saucer hits toys on its way out and back.',0x23e7dd,.77],
  ['Moon well','Gather toys in a tiny black hole, then pop them out.',0xb275ff,2.25]
 ],[
  ['Button burst','Three buttons curve toward different toys.',0xff566d,.45],
  ['Zipper pull','Unzip a line of toys and reel them toward you.',0xffad32,.72],
  ['Patch mallet','Hold Fire to alternate floor slams and sweeping hits.',0xff79b2,.86]
 ],[
  ['Foam katana','Hold Fire to slash, cut back, then spin. Swats shots away.',0x71e7ff,.39],
  ['Star fan','Fling five spinning ninja stars in a wide fan.',0xffb329,.5],
  ['Smoke pop','Blanket the floor in smoke and hide for three seconds.',0xae8afe,4.5]
 ],[
  ['Sky darts','Send three foam jets flying in formation.',0xff8b39,.36],
  ['Drop beacon','Mark a spot for a parachute delivery that bounces toys away.',0x35ded1,1.46],
  ['Rotor gust','Lift a row of toys on a rolling wave of air.',0x72e4ff,.89]
 ],[
  ['Volt link','Jump a spark between up to five toys.',0x41eafe,.51],
  ['Nut hopper','Bank a spinning nut off walls and through stacks.',0xffbf29,.65],
  ['Core driver','Launch a charged core that bursts on impact.',0x9371ff,1.34]
 ]
];
const powerText=[
 'Dash through a gap at rocket speed.',
 'Dangle nearby toys on magic strings, then fling them away.',
 'Slip ahead and leave a decoy to distract the patrol.',
 'Spread your wings and steer across gaps.',
 'Drive a giant gauntlet forward to smash nearby toys.'
];
// Outlined toy cards share the silhouettes and colors of the held pieces.
function kitCard71(i,j){
 const grip='<path d="M13 20 7 37l12 1 8-16" fill="#284369"/><path d="M12 31l8 1" stroke="#7287ac" stroke-width="2"/>';
 const body='<path d="M8 12h33v16H8q-8-7 0-16Z" fill="'+(i===3?'#ff7e30':'#265ade')+'"/><path d="M10 16h14" stroke="#fff3af" stroke-width="2"/>';
 const art=[
   '<path fill="#ff8b32" d="M22 19 11 3h12l21 16h10v10H29l-7-10Z"/>'+body+'<path fill="#fffbea" d="M19 15 6 7h8l24 6 10-1q8 0 12 7l-24 4-20 8h-5l8-12Z"/><path fill="#49efff" d="m36 12 6-5h5l6 6Z"/>',
   body+'<rect x="18" y="8" width="26" height="22" rx="5" fill="#2ad2c6"/><path fill="#ffd121" d="M37 8h17v22H37z"/><rect x="50" y="5" width="8" height="28" rx="3" fill="#214562"/><path d="M28 14v10m-5-5h10" stroke="#fff8d1" stroke-width="4"/>',
   body+'<path fill="#61f4ff" d="M27 11 42 4v34l-15-9Z"/><circle cx="40" cy="21" r="17" fill="#116791"/><g transform="translate(40 21)" fill="#b6fffe">'+[0,120,240].map(a=>'<path transform="rotate('+a+')" d="M0 0 Q-13-14 3-13 L6-9Z"/>').join('')+'<circle r="5" fill="#ffb639"/></g>',
   body+'<path d="M31 8h21v7H31zm0 16h21v7H31z" fill="#ffd22c"/><path d="M33 5H22l-8 16h9l-6 16L39 15H28Z" fill="#6ef9ff"/><path d="m54 8-5 10 9 1-4 11" fill="none" stroke="#00d6ff" stroke-width="4"/>',
   body+'<rect x="27" y="6" width="13" height="29" rx="3" fill="#ffb934"/><g transform="translate(43 21)"><path d="M-16 0-8-14H8L16 0 8 14H-8Z" fill="#ffe148"/><circle r="7" fill="#264775"/><path d="m-7-10 13 .1" stroke="#fff4c2"/></g>',
   body+'<path fill="#493491" d="M21 11 27 6h24l7 6v16l-7 6H27l-6-4Z"/><circle r="13" cx="37" cy="20" fill="#9461f4"/><circle r="7" cx="37" cy="20" fill="#aefaff"/><path d="M51 5h8v30h-8Z" fill="#fdc32e"/>'
 ];
 return '<svg class="kitPic" viewBox="0 0 62 43" stroke="#102445" stroke-width="2.3" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+grip+art[(i-3)*3+j]+'</svg>'
}

function kitIcon(i,j){
 if(i>=3)return kitCard71(i,j);
 const badge='<path d="M0-12 3-4 12-4 5 2 7 11 0 6-7 11-5 2-12-4-3-4Z" fill="#ffdc32"/>';
 const rivet='<circle r="4" fill="#fff8d5"/>';
 const art=[
 '<path d="M10 23 3 38h13l6-13M4 13h48v14H4z" fill="#ef4649"/><path d="M33 7h14v25H33zM49 11h9v18H49z" fill="white"/><g transform="translate(21 18)">'+badge+'</g>',
 '<path d="M5 21 19 29 10 38h12l10-9h16l9-10z" fill="#32ccc9"/><path d="M12 20C14-2 47-3 49 20" fill="#cbf5ff"/><ellipse cx="31" cy="20" rx="28" ry="6" fill="#6bdc74"/><path d="M11 19h2m9 2h2m10 0h2m9-2h2" stroke="#162a5a"/>',
 '<circle cx="31" cy="21" r="17" fill="#9554eb"/><circle cx="31" cy="21" r="11" fill="#29284b"/><path d="M15 17Q-16 43 33 26T46 7" fill="none" stroke="#ffdf4a" stroke-width="4"/><circle cx="43" cy="9" r="4" fill="var(--tm-cream)"/>',
 '<path d="M19 22 10 37h11l8-11h27V14H21Z" fill="#eea83b"/><rect x="48" y="11" width="10" height="18" rx="2" fill="#80dbdf"/><circle cx="22" cy="18" r="15" fill="#f45d7c"/><circle cx="22" cy="18" r="11" fill="#ffa3aa"/><path d="M18 14l8 8m-8 0 8-8"/>',
 '<path d="M8 12H49V29H19z" fill="#36d2be"/><path d="M14 13h41v8H14zM42 7h16v19H42z" fill="#ffb52c"/><path d="M25 13v6m9-6v6"/><rect x="7" y="14" width="11" height="24" rx="5" fill="#ffce65" transform="rotate(24 12 26)"/>',
 '<g transform="rotate(28 31 20)"><rect x="26" y="16" width="10" height="26" rx="4" fill="#ffbe48"/><rect x="8" y="3" width="46" height="21" rx="6" fill="#f4779c"/><path d="M17 3v21M45 3v21m-18-14 8 8m-8 0 8-8"/></g>',
 '<path d="M19 26Q42 14 58 4 50 18 24 32Z" fill="#ccf7ff"/><path d="M19 25 5 34l4 6 15-10z" fill="#f44c4b"/><path d="M15 19 27 36" stroke-width="5" stroke="#fab735"/>',
 '<g transform="translate(31 21) rotate(21)"><path d="M-22 2Q-18-5-7-6L-4-19Q4-16 7-7L22-2Q18 5 7 6L4 19Q-4 16-7 7Z" fill="#ffba3b"/>'+rivet+'</g>',
 '<path d="M30 11C26 3 36 5 41 4" fill="none"/><rect x="23" y="9" width="14" height="9" rx="3" fill="#ffd552"/><circle cx="30" cy="26" r="13" fill="#8058d3"/><path d="m19 20 22 10" stroke="white"/><path d="m49 10 6 1m-9-5 3-3m-3 12 3 5" stroke="#ea7534"/>'
 ];
 return '<svg viewBox="0 0 62 44" stroke="#192e4c" stroke-linejoin="round" stroke-linecap="round" stroke-width="2.6" aria-hidden="true">'+art[3*i+j]+'</svg>'
}
function powerIcon(i){
 return '<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">'+[
  '<path d="M15 2 4 16h8l-1 10L24 11h-9Z" fill="#fff4af"/>',
  '<path d="M3 7 21 2M7 2 23 7M6 7v7M22 7v7M14 5v7"/><rect x="4" y="12" width="20" height="13" rx="6" fill="#fff4cc"/><path d="m8 16 3 4m-3 0 3-4m6 0 3 4m-3 0 3-4"/>',
  '<path d="M3 14 16 3l4 10-4 12Z" fill="#d6c4ff"/><path d="m12 14 10-10 4 10-4 10Z" fill="var(--tm-cream)"/><path d="M6 7H3m1 14h3"/>',
  '<path d="M2 15 14 4l12 11-9-1-3 10-3-10Z" fill="#e9fffb"/><path d="M14 5v16M4 19l5-1m10 0 5 1"/>',
  '<path fill="#fefaff" d="M5 12V7q2-4 5-1 2-4 5-1 4-2 5 2 4-1 4 3v7l-5 5H9L3 15Q1 10 5 12Z"/><path d="M10 6v5m5-6v6m5-4v4M5 12l8 1-2 4M8 23h13"/>'

 ][i]+'</svg>'
}
function kitPic(i,j){
 if(i>=3)return kitCard71(i,j);
 return typeof weaponCards==='undefined'?kitIcon(i,j):'<img alt="" class="kitPic" src="'+weaponCards[i*3+j]+'">'
}

const weaponCards=["astro-tool-1.8e4e5341c486fdfa.webp", "astro-tool-2.073271945b01fd4e.webp", "astro-tool-3.76a6d8da941b2746.webp", "rags-tool-1.18f2489b51d0921d.webp", "rags-tool-2.334ed2eed1f97ff8.webp", "rags-tool-3.9375470d015b418d.webp", "kage-tool-1.f6888ddd0aa99ef0.webp", "kage-tool-2.6c50fac68ac40392.webp", "kage-tool-3.614846a09e48b487.webp"];

const guns=[
 ['Foam blaster','Rapid darts send toys flying.',0xff743f,.158,49,1.6],
 ['Laser zapper','Pierce a whole row in one shot.',0x45f4ff,.24,0,2],
 ['Bubble wand','Float toys away in soapy bubbles.',0xc278ff,.34,32,3.2],
 ['Paint popper','Splat toys, walls and the floor.',0x42e895,.165,48,2.4],
 ['Bass cannon','Push back everything around you.',0xffd646,.92,0,9],
 ['Confetti rocket','Burst into a shower of color.',0xff406e,.64,34,6.4],
 ['Hookshot','Reel yourself toward a surface. On foot only.',0x26d5c4,.7,0,1],
 ['Vortex','Hold to collect toys. Release to fling them.',0xb579ff,.16,0,1],
 ['Freeze pop','Ice toys, then shoot to shatter the ice.',0x7adff7,.38,0,1],
 ['Superball','Bounce a spring ball off walls and toys.',0xff4e88,.45,0,1]
];
const places=[
 ['Bed bounce',-27,10,4,0,'bed'],['Under the bed',-27,0,-7,pi,'under'],['Computer desk',24,13,-6,0,'desk'],['Bookshelf',16,24,-41,pi,'shelf'],['Castle keep',-16.2,17,-39.4,-1.57,'castleTop'],['Window ledge',0,8.34,-44,pi,'sill'],['Toy chest',-21,7,41,0,'chest'],['Wardrobe',36,32,27,-pi/2,'closet'],['Star rug',0,0,2,0,'rug'],
 ['Gallery',0,0,75.6,pi,'gallery'],['Grand entry',0,-48,185,0,'entry'],['Living room',-94,-41,168,0,'lounge'],['Kitchen',99,-32,113,-.7,'kitchen'],['Dining room',97,-35,196,0,'dining'],['Bathroom',-118,-48,79,-.92,'wash'],['Laundry',-69,-48,76,0,'laundry'],['Front door',6,-48,217,2.8,'front'],['Back door',72,-48,59,0,'back'],['Basement door',23,-48,94,-pi/2,'cellar'],['Bedroom door',10.9,0,52,0,'room'],...wingInfo.map(w=>[w.name,w.x,0,34,0,w.key])
];
const challenges=[
 ['Sky slalom','Fly through 10 gold hoops in 90 seconds.',90,'sky'],
 ['Hot wheels','Steer the RC truck through 12 checkpoints in 75 seconds.',75,'race'],
 ['Bullseye rush','Hit 6 targets in 45 seconds.',45,'rush'],
 ['Balloon blitz','Pop 12 balloons in 45 seconds.',45,'blitz'],
 ['The floor is lava','Collect 5 stars above the floor in 90 seconds.',90,'lava'],
 ['Clean sweep','Send 35 toys flying in 35 seconds.',35,'sweep'],...houseTrials
];
// Each entry advances in free play, including unpinned challenges.
const missions=[
 ['Pop 5 balloons','Fire at floating balloons.','balloon',5],
 ['Topple a tower','Knock 8 letter blocks loose.','block',8],
 ["Barnstormer", "Fly through three gold hoops in one flight inside the house.", "flyRun12", 3],
 ['Seeing stars','Collect 6 spinning stars.','stars',6],
 ["Pop fly", "Shoot two balloons while airborne after launching from a spring pad. Separate jumps count.", "popFly12", 2],
 ['Tin tornado','Send 6 soda cans flying.','can',6],
 ["Bumper cars", "Bump five toys with the truck in one drive.", "bumper12", 5],
 ['Lucky strike','Knock down all 10 pins by the window.','pin',10],
 ['Bullseye','Hit 5 red and white targets.','target',5],
 ['Suds up','Float 6 toys with the bubble wand.','gun2',6],
 ["Overclock", "Zap five cans on the computer desk using the Laser zapper.", "deskBeam12", 5],
 ['Moon patrol','Use a blue night switch. Collect four stars high above the floor after dark.','afterDark12',4],
 ["Board tricks", "Jump the hoverboard off three different spring pads around the house.", "skate12", 3],
 ['Domino effect','Tip 12 dominoes in a chain.','chain',12],
 ["Big air", "Launch from four different spring pads around the house.", "springs12", 4],
 ['Robot rebellion','Catch 5 wandering windups.','bot',5],
 ['Quack attack','Send 4 rubber ducks tumbling.','duck',4],
 ['Confetti crew','Blast 12 toys with rockets.','gun5',12],
 ['Tag the room','Leave paint on 10 surfaces.','splat',10],
 ['Beach day','Kick or shoot 4 beach balls.','ball',4],
 ['Wrap party','Burst open 5 presents.','gift',5],
 ['Heavy bass','Hit 8 toys with the bass cannon.','gun4',8],
 ['Toy traffic','Bump 12 toys with the truck.','ram',12],
 ['Afterburner','Hit 3 teal boost pads.','speed',3],
 ['Star surfer','Collect a star on the board.','surf',1],
 ["Three stories", "Open one present on each of the three bookcase shelves in the bedroom.", "stories12", 3],
 ["Little runaway", "Rescue the wind-up mouse under the bed and take it back to the toy chest.", "mouseRescue12", 1],
 ["Guard duty", "Hit the bullseyes on the bed, the desk and the castle ledge.", "guard12", 3],
 ["Air mail", "Carry the paper plane from the bedroom window to the computer desk.", "airMail12", 1],
 ["Missing pieces", "Recover three puzzle pieces scattered across the bedroom to complete the picture on the toy chest.", "puzzle12", 3],
 ['Laser line','Zap 3 toys in a single beam.','pierce',3],
 ['Disco paint','Use the purple party switch. Splatter five toys with the Paint popper during dance parties.','dancePaint12',5],
 ['Light show','Press the yellow fireworks switch. Hit three bullseyes during fireworks shows.','fireAim12',3],
 ['Bounce house','Bounce off the bed twice.','bounce',2],
 ["Space race", "Shoot both bedroom rockets within 30 seconds. One is on the desk and one is on the floor.", "dual12", 1],
 ['Meteor shower','Press the turquoise switch below the desk.','storm',1],
 ['Party favors','Press the red switch on the bed. Blast eight balloons during 25-second balloon storms.','burstParty12',8],
 ['Star power','Use the star magnet near the truck. Gather eight stars while magnetized.','magnetic12',8],
 ['Back to school','Roll 4 giant pencils.','pencil',4],
 ['Construction crew','Scatter 10 toy bricks.','brick',10],
 ['Bear hug','Hit the giant teddy with a toy blaster.','bear',1],
 ['Prehistoric','Tickle the green dinosaur.','dino',1],
 ['Lift-off','Launch a model rocket by shooting it.','rocket',1],
 ['Castle siege','Fire at the castle above the dresser.','castle',1],
 ['On a roll','Chain 10 hits before your combo cools.','combo',10],
 ['Loop the room','Pass through 5 different sky rings.','hoops',5],
 ['Master pilot','Fly for 60 seconds in total.','airtime',60],
 ['Space ranger','Blast 12 toys from the plane.','airshot',12],
 ['Foam frenzy','Hit 20 toys with foam darts.','gun0',20],
 ['Color splash','Repaint 10 different toys.','gun3',10],
 ['Second chance','Reset the bedroom pins at the blue switch. Zap seven in total while the timer is running.','reStrike12',7],
 ['Treasure trail','Collect 20 stars around the room.','stars',20],
 ['Full toy box','Use six different toy blasters.','arsenal',6],
 ['Mayhem maker','Reach 10,000 points.','total',10000],
 ['Here comes trouble','Get the Toy Patrol to level 3.','wanted',3],
 ['Turn the tables','Zap 6 toys chasing you.','defend',6],
 ['Slippery escape','Let an active chase cool down.','escape',1],
 ['Air traffic control','Zap an angry flying saucer.','groundedUfo',1],
 ['Bubble trouble','Trap a chasing toy in a bubble.','bubbleCop',1],
 ['Dance truce','Start a dance party while the patrol is chasing you.','danceTruce',1],
 ["Rail to rocket", "Ride the upstairs banister and hit a teal speed pad in the grand entry within 20 seconds.", "railRush12", 1],
 ['Rail rider','Use the prompt beside either banister at the top of the stairs.','grind',1],
 ["House band", "Use the big telescope, boombox, enchanted book and moon lamp.", "wingStars12", 4],
 ["Postal service", "Finish three parcel deliveries to different spots from the front door.", "routes12", 3],
 ['Precious cargo','Ring the front bell and follow the marker to deliver a parcel.','parcel',1],
 ["The spare key", "Bring the brass key from the front door to the basement door under the stairs.", "keyDelivery12", 1],
 ["Commercial break", "Change the living room channel and pop three balloons in that room within 45 seconds.", "tvDash12", 1],
 ['Channel surfer','Use the remote on the living room coffee table.','tv',1],
 ["Couch surfing", "Bounce from the living room sofa and zap a toy before you land.", "surfHit12", 1],
 ['Rocket boots','Get a lift at the fireplace.','fireplace',1],
 ["Bubble pilot", "Turn on the bubble bath. Ride the bubbles to catch the three blue pearls in the air.", "bubbleRise12", 3],
 ['Soak and float','Turn on the bubble bath by the tub.','bubbles',1],
 ["Sock sorter", "Turn on the washer and catch the three striped socks in its updraft.", "socks12", 3],
 ['Tumble dry','Activate the washer to float above the floor.','spin',1],
 ["Duck soup", "Scatter birdseed, then zap three hungry ducks with the Bubble wand.", "duckBowl12", 3],
 ['Toast pilot','Launch from the toaster on the island.','toast',1],
 ["Bottled message", "Pick up the corked bottle by the kitchen sink and carry it to the bath.", "bottle12", 1],
 ["Keep cool", "Take the ice pop from the fridge roof to the birthday table before it melts in 60 seconds.", "iceRun12", 1],
 ['Feathered friends','Scatter birdseed at the back door.','flock',1],
 ["A little help", "Pop the five balloons floating over the birthday table.", "partyCrew12", 5],
 ["Party animal", "Blow out the candles, then unwrap three presents by the cake while the turbo boost lasts.", "presentRush12", 1],
 ['Birthday wish','Blow out the candles on the cake.','wish',1],
 ['Hang time','Latch onto three surfaces with the Hookshot.','zip',3],
 ['Deep freeze','Ice three toys with Freeze pop.','freeze',3],
 ['Ice breaker','Shoot a frozen toy to crack the ice.','shatter',1],
 ['Tornado alley','Hold the Vortex near a pyramid to gather five toys at once.','scoop',5],
 ['Off the walls','Bounce a single Superball four times. Aim into a corner.','ricochet',4],
 ['Cookie crumbs','Find three spinning cookies for a jetpack upgrade.','cookies',3],
 ['Snack stash','Find six cookies for a permanent star magnet.','cookies',6],
 ['Cookie collector','Find all twelve cookies to max out your jetpack.','cookies',12],
 ["Comet chase", "Call a comet at the Observatory telescope. Catch all 3 blue stars before the 22-second boost ends.", "cometChase12", 1],
 ['Planet hopper','Collect all eight stars above the planets. Gravity is lighter here.','orbit',8],
 ['Comet caller','Find the eyepiece on the big telescope.','telescope',1],
 ["Follow the lights", "Step on four glowing Music Room keys in order. Follow the moving diamond.", "keyGlow12", 4],
 ['Rainbow run','Light up all 14 floor keys.','piano',14],
 ['Drum roll','Bounce on all four drums.','drums',4],
 ['Party starter','Hit the switch on top of the big boombox.','partyBox',1],
 ["The missing word", "In the Library, step on the three book covers that spell OWL, in order.", "owlBooks12", 3],
 ['Loose leaves','Catch five flying pages among the books.','pages',5],
 ['Rabbit hole','Take a closer look at the old tree.','passage',1],
 ['Page turner','Try the enchanted book in the treetop.','read',1],
 ["The bedtime run", "Hug the Nursery bunny, bounce in the ball pit, then switch on the moon lamp.", "bedtimeRun12", 1],
 ['Dream catcher','Collect all six pink dream stars.','dreams',6],
 ["Pit stop", "Bounce three times in the nursery ball pit without touching the floor.", "pitStreak12", 3],
 ['Goodnight moon','Turn on the nursery lamp.','moonLamp',1],
 ['Bear necessities','Hug the giant bunny to recharge your shields.','bunnyHug',1],
 ["Stunt doubles", "Hit a bullseye with three different heroes. Switch under Pause → Heroes.", "troupe12", 3],
 ['Rocket rush','Use Astro’s dash three times.','special0',3],
 ['Pull the strings','Cast Puppet spell three times with Rags.','puppetCast',3],
 ['Seeing double','Leave three shadow doubles with Kage.','shadowCast',3],
 ['Space cadet','Use all three of Astro’s signature toys.','kit0',3],
 ['Sew much trouble','Use all three of Rags’s signature toys.','kit1',3],
 ['Ninja school','Use all three of Kage’s signature toys.','kit2',3],
 ...challenges.map(([name,desc,,key])=>[name,desc,key,1])
];
let stats={},usedGuns=0,passed=0,dirty=false,soundOn=true,lastSave=0,magnetTime=0,bonusTime=0,hopCD=0,goalPos=null,partyNext=0,fireworks=0;
function value(t){return min(Math.floor(stats[t[2]]||0),t[3])}
function done(t){return value(t)>=t[3]}
function setStat(k,n,largest=false){
 const old=stats[k]||0,next=largest?max(n,old):old+n;if(old===next)return;
 stats[k]=next;dirty=true;
 if(typeof belowEvent12==="function")belowEvent12(k,old,next);
 if(typeof statEvent12==="function")statEvent12(k,old,next);
 for(const t of missions){
  if(!mayhem56&&t[2]===k&&old<t[3]&&next>=t[3]){
   chaos+=race13?750:250;if(race13)run13.goals++;toast('Mission complete!',t[0]+(race13?'  +750':story13?'':'  +250'),2,2.35);sfx('win');spark(player,15,yellow,6);
   if(t===missions[focusTask]){focusTask=nextTask();tracking=false}
  }
 }
}
function point(base=50,chain=true){
 if(mayhem56){
   if(!match56.running)return;
   if(chain){
     run13.hits++;
     combo=comboTime>0?combo+1:1;comboTime=chainWindow57;
     if(combo===65)sfx('maxCombo57','star');
     run13.combo=max(run13.combo,combo)
   }
   chaos+=Math.round(base*(chain?multi57(combo):1));return
 }
 if(chain){combo=comboTime>0?combo+1:1;comboTime=2.25;setStat('combo',combo,true)}
 chaos+=Math.round(base*(chain?1+.1*min(10,combo-1):1));setStat('total',chaos,true)
}
function toast(a,b='',level=0,sec=1.8){
 if(toastTime>0&&level<toastLevel)return;
 toastTime=sec;toastLevel=level;
 let e=$('toast');e.textContent=a;if(b){let s=document.createElement('small');s.textContent=b;e.append(s)}e.style.opacity=1;e.classList.remove('pop');void e.offsetWidth;e.classList.add('pop')
}
function zoneCheck(){
 let {x,y,z}=player;setStat('altitude',Math.floor(y),true);
 if(grounded&&!ride&&z<46&&abs(x)<40){
  if(x<-15&&z<10.4&&z>-28.6){if(y>9)setStat('bed',1,true);if(y<3)setStat('under',1,true)}
  if(x>21&&z<5&&z>-29&&y>=12)setStat('desk',1,true);
  if(z<-37&&x>11&&y>23)setStat('shelf',1,true);
  if(z<-37&&x<-14&&y>16)setStat('castleTop',1,true);
  if(z<-43&&abs(x)<13&&y>7)setStat('sill',1,true);
  if(z>36&&x<-13&&y>6)setStat('chest',1,true)
 }
}
function objective(){if(underMode===5||!active&&tracking&&yardTask11())return yardGoal11();if(underMode||!active&&tracking&&extra8(missions[focusTask]))return objective8();
 if(active){
  if(active.idx>=6)return active.path[active.count];
  switch(active.idx){
   case 0:return aero[active.count]?.p;
   case 1:return gates[active.count]?.p;
   case 2:return nearestToy('target');
   case 3:return nearestToy('balloon');
   case 4:return nearestStar(true);
   default:return null;
  }
 }
 if(activity12.held)return activity12.held.end;
 if(mailRun&&(!tracking||['parcel','routes12'].includes(missions[focusTask][2])))return mailRun.p;
 if(!tracking)return null;
 let key=missions[focusTask][2],dest=places.find(p=>p[5]===key);
 if(typeof wingGoal12==="function"){let pt=wingGoal12(key);if(pt)return pt}
 if(typeof taskTarget12==="function"){let pt=taskTarget12(key);if(pt)return pt}
 let hp=houseGoal(key);if(hp)return hp;
 if(key==='danceTruce')key='party';if(key==='groundedUfo')key='saucer';
 if(key==='bounce')dest=places[0];
 if(key==='chain')key='domino';
 if(dest)return V(dest[1],dest[2]+1,dest[3]);
 if(key==='stars'||key==='surf')return nearestStar(false);
 if(key==='hoops')return aero.find(r=>!(passed&(1<<r.i)))?.p;
 if(key==='pad'||key==='speed')return closest(pads.filter(p=>p.type===(key==='pad'?'jump':'speed')))?.p;
 const r=rides.find(r=>r.type===key);if(r)return r.obj.position;
 const sw=switches.find(s=>s.what===key);if(sw)return sw.p;
 return nearestToy(key)
}
function closest(arr){let best=null,n=1e8;for(let a of arr){let d=player.distanceToSquared(a.p||a.center);if(d<n){best=a;n=d}}return best}
function nearestStar(high){return closest(pickups.filter(p=>!p.taken&&(!high||p.p.y>5)))?.p}
function nearestToy(type){return closest(toys.filter(o=>o.type===type&&o.state===0))?.center}
function startTrial(i){if(mayhem56)return;if(gameMode13==='roam')return toast('Free Roam','For a timed run, choose Mayhem Mode on the title screen.');
 const why=trialLimit13(i);if(why){denied13(why);return}
 cancelTrial();rebuild(false);if(i>=6)return startTour(i);let [name,desc,duration,key]=challenges[i];
 if(i===0){warp(0,11.35,21,0);boardRide(0,true);takeoff=0}
 else if(i===1){warp(-6,.01,28,1.22);boardRide(1,true)}
 else if(i===4)warp(-28,10,2,0);
 else{warp(0,0,22,0);selectGun(i===5?5:1,false)}
 active={idx:i,ttl:duration,count:0,key,goal:[10,12,6,12,5,35][i],name,wait:1.35};
 if(i===4)lava.visible=true;
 if(i===1)gates[0].obj.visible=true;
 toast(name,desc,3,2.8)
}
function cancelTrial(){
 endTour();
 if(active?.idx===4)for(const p of pickups)p.obj.visible=!p.taken;active=null;for(const a of aero)a.obj.visible=true;for(const gate of gates)gate.obj.visible=false;lava.visible=false;
}
function finishTrial(win){
 let a=active;cancelTrial();alarm.after=3;
 if(win){setStat(a.key,1,true);point(1000,false);toast('Challenge cleared!',a.name+'   +1,000',4,3);sfx('win');fireworks=3}
 else toast("Time’s up!",a.name+'   '+a.count+' / '+a.goal,3,2.5)
}
function advanceTrial(i){
 if(!active||active.idx!==i)return;
 active.count++;if(active.count>=active.goal)finishTrial(true)
}
function stepTrials(dt){
 if(active){
  if(active.wait>0)active.wait-=dt;else active.ttl-=dt;
  if(active.ttl<=0)finishTrial(false)
 }
 if(ride?.i===0){
   setStat('airtime',dt);
   for(const r of aero){
    let a=player.distanceToSquared(r.p);
    if(a<15&&(!r.lit||active?.idx===0&&r.i===active.count)){
      if(!r.lit){ringPass12(r.i);r.lit=true;passed|=1<<r.i;setStat('hoops',passed.toString(2).replaceAll('0','').length,true);sfx('star');spark(r.p,23,yellow,8);point(120,false)}
      if(active?.idx===0&&r.i===active.count){r.obj.visible=false;advanceTrial(0)}
    }else if(a>36)r.lit=false
   }
 }
 if(active?.idx===1&&ride?.i===1){
  let g=gates[active.count];if(player.distanceTo(g.p)<4.65){g.obj.visible=false;advanceTrial(1);if(active)gates[active.count].obj.visible=true;sfx('star');point(100,false)}
 }
 if(active?.idx===4&&player.y<.6){active.ttl-=5;warp(-26,10,4,0);toast('Hot feet!','Back to bed  −5 s',2)}
 for(const p of pickups){
   if(p.taken)continue;
   const high=p.p.y>5;
   if(active?.idx===4&&!high){p.obj.visible=false;continue}
   p.obj.visible=true;p.obj.rotation.y=time*2.25+p.p.x;p.obj.position.copy(p.p);p.obj.position.y+=sin(time*3+p.p.x)*.13;
   if(player.distanceTo(p.p)<(magnetTime>0?8:stats.cookies>=6?6:ride?3:1.72)){
     p.obj.visible=false;p.taken=true;spark(p.p,11,yellow,5);sfx('star');point(100,false);setStat('stars',1);if(ride?.i===2)setStat('surf',1);if(high)advanceTrial(4)
   }
 }
}

let audioCtx=null,lastPop=0,lastNote=0;
function audioInit(){if(!soundOn)return;try{if(!audioCtx)audioCtx=new (window.AudioContext||window.webkitAudioContext)();if(audioCtx.state==='suspended')audioCtx.resume().catch(()=>{})}catch{}}
function sfx(id){
 // A listener that plays a custom recording can preventDefault on this event.
 // The second argument is the built-in sound for an unhandled action.
 if(arguments.length>1){
    if(!soundOn)return;
    const handled=new CustomEvent('tinymayhem:sound',{detail:id,cancelable:true});
    if(!window.dispatchEvent(handled))return;
    id=arguments[1]
 }
 let a=audioCtx;if(!a||!soundOn||a.state!=='running')return;
 const now=a.currentTime;
 function chirp(f,f2,t,vol=.04,type='sine',off=0){
  const src=a.createOscillator(),env=a.createGain(),start=now+off;
  src.type=type;src.frequency.setValueAtTime(f,start);src.frequency.exponentialRampToValueAtTime(f2,start+t);
  env.gain.setValueAtTime(.0001,start);env.gain.exponentialRampToValueAtTime(vol,start+.008);env.gain.exponentialRampToValueAtTime(.0001,start+t);src.connect(env);env.connect(a.tmBus||a.destination);src.start(start);src.stop(start+t+.01)
 }
 if(typeof id==='string'&&id.startsWith('ivory')){
    const i=Number(id.slice(5)),freq=220*Math.pow(2,([0,2,4,5,7,9,11][i%7]+12*Math.floor(i/7))/12);
    chirp(freq*1.002,freq,.59,.071,'sine');chirp(freq*2,freq*2,.28,.024,'sine');
    chirp(freq*3.01,freq*3,.096,.011,'triangle');return
 }
 if(typeof id==='number'&&id>=10){
   let j=id-10;const [f,t,d]=[[920,179,.22],[476,1140,.31],[1180,52,.51],[451,1190,.17],[108,1800,.34],[193,43,.38],[1674,145,.19],[867,281,.21],[413,44,.55]][j];
   chirp(f,t,d,.066,j===6||j===4?'sawtooth':'triangle');
   if(j===3||j===7)chirp(f*1.26,t*1.22,d,.047,'sine',.077);
   if(j===2||j===5||j===8)chirp(f*.52,t*.61,d*.85,.082,'sine',.03);return
 }
 switch(id){
 case 'carousel.wind':chirp(162,460,.31,.049,'triangle');chirp(531,289,.52,.033,'triangle',.12);break;
 case 'shop.winder':chirp(264,820,.18,.05,'triangle');chirp(390,510,.14,.035,'triangle',.12);chirp(1070,743,.29,.04,'sine',.22);break;
 case 'petal.gate':chirp(162,252,.65,.048,'triangle');chirp(481,1157,.59,.03,'sine',.16);break;
 case 'axle.toot':chirp(489,422,.52,.057);chirp(728,644,.61,.035);break;
 case 'smile.release':case 'june.petal':chirp(505,740,.55,.049);chirp(990,1442,.78,.025,'sine',.18);break;
 case 'velvet.free':case 'grin.crack':chirp(318,62,.091,.056,'triangle');chirp(1684,931,.36,.045,'sine',.055);chirp(2118,1687,.22,.03,'sine',.118);break;
 case 'pip.stuck':chirp(331,91,.45,.058,'triangle');break;
 case 'pip.spring':chirp(155,985,.4,.07,'triangle');break;
 case 'pip.cherry':case 'poppy.baked':case 'poppy.crumbs':chirp(475,728,.105,.045);chirp(1144,1210,.25,.035,'sine',.09);break;
 case 'velvet.dance':case 'smile.happy':chirp(980,1230,.24,.033);chirp(788,1510,.23,.05,'triangle',.13);break;
 case 'pip.fixed':case 'axle.fitted':chirp(148,70,.102,.073,'triangle');chirp(838,880,.25,.031,'sine',.136);break;
 case 'human.step':chirp(93,32,.31,.128,'sine');chirp(160,44,.12,.055,'triangle',.024);break;
 case 'human.notice':chirp(310,700,.19,.054,'triangle');chirp(702,535,.24,.031,'sine',.156);break;
 case 'human.reach':chirp(194,65,.47,.082,'triangle');chirp(425,192,.32,.022);break;
 case 'human.caught':chirp(200,641,.46,.079);chirp(112,193,.33,.04,'triangle',.18);break;
 case 'human.escape':chirp(700,1200,.17,.072);chirp(1190,1770,.13,.041,'triangle',.14);break;
 case 'post.found':case 'mail.landing':chirp(249,540,.18,.05,'triangle');chirp(660,910,.21,.053,'sine',.14);break;
 case 'truck.horn':chirp(276,214,.25,.08,'triangle');chirp(397,338,.28,.045,'square',.055);break;
 case 'street.arrive':chirp(512,1211,.32,.055,'triangle');chirp(820,1350,.27,.04,'sine',.1);break;
 case 'memory.shelf':chirp(900,1450,.6,.038);chirp(1450,1720,.8,.02,'sine',.18);break;
 case 'petal.pop':chirp(411,1062,.095,.05);break;
 case 'pipe8':chirp(208,172,.83,.01,'triangle');chirp(841,620,.23,.006);chirp(209,136,.6,.005,'triangle',.18);break;
 case 'squeak9':chirp(693,1178,.105,.019,'triangle');chirp(1178,506,.158,.014,'triangle',.08);break;
 case 'drip8':chirp(401,1248,.114,.022);chirp(410,1180,.19,.005,'sine',.16);break;
 case 'floor8':chirp(93,53,.87,.024,'triangle');chirp(221,136,.57,.009,'triangle',.14);break;
 case 'click8':for(let n=0;n<5;n++)chirp(997+n*91,182,.054,.007,'triangle',.064*n);break;
 case 'jump':chirp(188,673,.22,.043,'triangle');break;
 case 'star':chirp(820,1360,.21);chirp(1430,1710,.17,.025,'sine',.07);break;
 case 'win':chirp(424,816,.18,.054,'triangle');chirp(940,2060,.39,.055,'sine',.12);break;
 case 'pop':if(now-lastPop>.04){chirp(random(330,530),48,.105,.075);lastPop=now}break;
 case 'boom':chirp(159,22,.35,.1,'triangle');chirp(91,23,.36,.055);break;
 case 'button':chirp(440,780,.129,.035);break;
 case 'pad':chirp(110,1070,.47,.078,'triangle');break;
 case 'whistle':chirp(922,822,.69,.042,'sine');chirp(1383,1233,.69,.022,'sine');break;
 case 'splash':chirp(277,761,.18,.035);chirp(321,1000,.23,.029,'sine',.11);break;
 case 'mouse':chirp(1510,2210,.107,.025);chirp(2120,1520,.116,.029,'sine',.121);break;
 case 'pew':chirp(720,130,.21,.039,'triangle');break;
 case 'tag':chirp(320,48,.33,.085,'triangle');chirp(100,74,.19,.07);break;
 case 'alarm':chirp(396,735,.216,.051,'triangle');chirp(735,396,.243,.04,'triangle',.2);break;
 case 'roar':chirp(184,69,.24,.047,'triangle');break;
 case 'quack':chirp(610,386,.17,.03,'sawtooth');break;
 default:if(typeof id==='number'){if(id>5){chirp([960,329,1560,420][id-6],[356,260,2530,85][id-6],.23,.053,'triangle');break}let f=[620,2100,355,620,99,210][id];chirp(f,id===2?1390:f*.14,[.103,.163,.21,.115,.47,.26][id],id===4?.105:.051,id===1?'sine':'triangle')}
 }
}
const fxGeo=new T.BoxGeometry(1,1,1),fxMat=new T.MeshBasicMaterial(),pool=new T.InstancedMesh(fxGeo,fxMat,420),col=new T.Color(),orbGeo=new T.SphereGeometry(1,15,10),bubbleMat=new T.MeshPhongMaterial({color:0x9dfaff,opacity:.34,transparent:true,depthWrite:false,shininess:72,specular:0xffffff}),lineGeo=new T.CylinderGeometry(1,1,1,9);
scene.add(pool);pool.frustumCulled=false;pool.count=0;
function spark(pos,n,c,force=5){
 for(let i=0;i<n;i++){
  if(effects.length>=415)effects.shift();
  let v=V(random(-1,1),random(-.45,1.5),random(-1,1)).normalize().multiplyScalar(force*random(.4,1.35));
  effects.push({p:pos.clone(),floor:pos.z<46?0:-48,v,rot:random(0,tau),life:random(.39,1.03),size:random(.065,.19),c:i%3?c:choose(palette)})
 }
}
const beams=[];
function beam(start,end,c,r=.055){
 let dir=V().subVectors(end,start),len=dir.length(),obj=mesh(scene,lineGeo,flat(c));
 obj.position.copy(start).lerp(end,.5);obj.quaternion.setFromUnitVectors(up,dir.normalize());obj.scale.set(r,len,r);beams.push({obj,life:.103});
}
function wave(p,c,rad){
 let obj=mesh(scene,orbGeo,new T.MeshBasicMaterial({transparent:true,opacity:.26,color:c,depthWrite:false}));obj.position.copy(p);obj.scale.setScalar(.1);beams.push({obj,life:.295,rad})
}
const stainGeo=new T.CircleGeometry(1,17);
function splat(p,normal,c){
 if(p.y<.07&&normal.y>0)p.y=.04;
 let obj=mesh(scene,stainGeo,new T.MeshBasicMaterial({color:c,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));
 obj.position.copy(p).addScaledVector(normal,.018);obj.quaternion.setFromUnitVectors(V(0,0,1),normal);obj.rotateZ(Math.random()*tau);
 obj.scale.set(random(.48,1.12),random(.51,.97),1);
 for(let i=0;i<5;i++){let a=Math.random()*tau;let b=mesh(obj,stainGeo,obj.material,1.24*sin(a),1.24*cos(a),0);b.scale.setScalar(random(.07,.24))}
 paint.push(obj);if(paint.length>55){let o=paint.shift();scene.remove(o);o.material.dispose()}setStat('splat',1)
}
function stepEffects(dt){
 for(let i=effects.length-1;i>=0;i--){
  let f=effects[i];f.life-=dt;if(f.life<=0){effects.splice(i,1);continue}
  f.p.addScaledVector(f.v,dt);f.v.y-=(f.chunk?23:14)*dt;if(f.p.y<(f.floor??-48)){f.p.y=f.floor||0;f.v.y=abs(f.v.y)*.42;f.v.x*=.72;f.v.z*=.72}
 }
 let i=0;
 for(let f of effects){let s=f.size*min(1,3*f.life);dummy.position.copy(f.p);dummy.scale.set(s,s*(f.chunk?.81:.49),s*(f.chunk?1.18:1.44));dummy.rotation.set(time*9+f.rot,time*5,time*13+f.rot);dummy.updateMatrix();pool.setMatrixAt(i,dummy.matrix);pool.setColorAt(i++,col.set(f.c))}
 pool.count=i;pool.instanceMatrix.needsUpdate=true;if(pool.instanceColor)pool.instanceColor.needsUpdate=true;
 for(let i=beams.length-1;i>=0;i--){
  let b=beams[i];b.life-=dt;if(b.life<=0){scene.remove(b.obj);b.obj.material.dispose();beams.splice(i,1);continue}
  if(b.rad){b.obj.scale.setScalar((1-b.life/.3)*b.rad);b.obj.material.opacity=b.life*.82}
  else {b.obj.scale.x*=.8;b.obj.scale.z*=.8}
 }
}
function resetToy(o){
 if(o.ice)unfreeze(o);
 if(o.brain)freshBrain(o);
 o.obj.position.copy(o.home);o.obj.rotation.set(0,o.angle,0);o.obj.scale.setScalar(1);o.obj.visible=true;
 o.state=0;o.timer=o.delay=o.flip=0;o.v.set(0,0,0);o.center.copy(o.home);o.center.y+=o.h*.55;
 if(o.bubble){scene.remove(o.bubble);o.bubble=null}
 if(o.tint){for(let [m,mat] of o.tint){m.material.dispose();m.material=mat}o.tint=null}
}
function knock(o,dir,force,g,chain=0){if(o.stage56){pop56(o,g);return}if(o.isBug)return bugHit8(o,dir,g);
 if(o.state===8){unfreeze(o);spark(o.center,19,0xabf6ff);setStat('shatter',1);sfx('shatter')}
 if(o.state)return;
 const t=o.type,p=o.obj.position,large=o.h>=7;
 let legit=g!==-2;
 if(legit){
  taskHit12(o,g);disturbance(o,g);
  point(large?110:(t==='gift'?180:55));setStat(t,1);if(g>=0)setStat('gun'+g,1);if(ride?.i===0&&g>=0)setStat('airshot',1);if(g===-1&&ride?.i===1)setStat('ram',1);
  if(t==='balloon')advanceTrial(3);if(t==='target')advanceTrial(2);advanceTrial(5);
  hitTime=.13;sfx(t==='duck'?'quack':'toy:'+t)
 }
 spark(o.center,t==='gift'||t==='balloon'?29:8,o.color,7);
 if(g===3){
  o.tint=[];o.obj.traverse(m=>{if(m.isMesh){o.tint.push([m,m.material]);m.material=m.material.clone();m.material.color.set(choose([0x56ef99,0xf969ba,0xc878ff,0x7cf6fe]))}});
  setStat('splat',1)
 }
 if((g===5||g===-4)&&['block','brick','can','bot','pencil'].includes(t)){
  let floor=floorAt(p.x,p.y,p.z);
  for(let j=0;j<9;j++){
   if(effects.length>=415)effects.shift();
   effects.push({p:o.center.clone(),v:V(random(-7,7),random(2,11),random(-7,7)),rot:j*.83,life:random(.87,1.96),size:random(.22,.54),c:j%4===0?white:o.color,chunk:true,floor})
  }
  o.state=2;o.obj.visible=false;o.timer=15;return
 }
 if(t==='balloon'||t==='gift'){o.obj.visible=false;o.state=2;o.timer=24;return}
 if(large){
  o.state=4;o.timer=t==='rocket'?4:1.9;
  if(t==='rocket')sfx('launch');else if(t==='castle')fireworks=2;
  return
 }
 if(t==='domino'){
  setStat('chain',chain+1,true);
  for(const a of toys)if(a.type===t&&!a.state&&a!==o&&a.home.distanceToSquared(o.home)<1.45&&!a.delay){a.delay=.085;a.chain=chain+1}
  o.state=5;o.timer=11;return
 }
 o.state=g===2?3:1;o.timer=g===2?3.3:(t==='ball'?8:4.6);o.flip=0;
 o.v.copy(dir).multiplyScalar(force*random(.79,1.17));o.v.y=max(3.1,o.v.y*.52+random(3.5,6));o.spin.set(random(-7,7),random(-4,4),random(-6,6));
 if(o.state===3){o.v.multiplyScalar(.32);o.bubble=mesh(scene,orbGeo,bubbleMat);o.bubble.scale.setScalar(max(o.w,o.h)*.8)}
}
function stepToys(dt){
 for(const o of toys){
  const p=o.obj.position,t=o.type;
  if(!o.state){
   if(o.delay>0&&(o.delay-=dt)<=0)knock(o,forward,3,-3,o.chain);
   if(t==='balloon'){p.y=o.home.y+sin(time*1.7+o.phase)*.39;p.x=o.home.x+sin(time*.8+o.phase)*.36;o.obj.rotation.z=.075*sin(time*2+o.phase)}
   if(o.brain)moveToy(o,dt);
   if(o.stack){
     let found=false;
     for(const a of toys)if(!a.state&&a.type===t&&a.home.y<o.home.y&&o.home.y-a.home.y<=o.h+.05&&abs(a.home.x-p.x)<o.w*.9&&abs(a.home.z-p.z)<o.d*1.12){found=true;break}
     if(!found)knock(o,V(random(-.6,.6),0,random(-.8,.8)),3,-3)
   }
  }else if(o.state!==7&&o.state!==8){
   o.timer-=dt;
   if(o.timer<=0){if(o.state===1||o.state===5){o.state=2;o.timer=12;o.obj.visible=false}else resetToy(o);continue}
   if(o.state===4){
    if(t==='rocket'){
     p.y=o.home.y+max(0,32-o.home.y)*sin(pi*o.timer/4);
     if(Math.random()<.75)spark(p,3,yellow,3)
    }else {o.obj.rotation.z=sin(o.timer*12)*o.timer*.085;p.y=o.home.y+abs(sin(o.timer*8))*o.timer*.5}
   }else if(o.state===5){
    o.obj.rotation.x=min(pi/2,(11-o.timer)*7);p.y=o.home.y+.19*sin(o.obj.rotation.x)
   }else if(o.state===1||o.state===3){
    let old=p.y;
    if(o.state===1&&o.v.lengthSq()>15){
     let dir=v3.copy(o.v).normalize(),len=o.v.length()*dt,normal=V();
     let start=V(p.x,p.y+min(.5,o.h*.4),p.z);
     let wall=roomHit(start,dir,len+.18,normal);
     if(wall<len+.16&&!normal.y&&normal.lengthSq()>.5)o.v.reflect(normal).multiplyScalar(.63)
    }
    p.addScaledVector(o.v,dt);let a=o.obj.rotation;
    if(o.state===3){
     o.v.y=4;o.v.x*=.96;o.v.z*=.96;a.y+=dt*2;o.bubble.position.copy(p);o.bubble.position.y+=o.h*.5;
     if(o.timer<.25||p.y>40){spark(p,12,aqua);scene.remove(o.bubble);o.bubble=null;o.state=1;o.timer=4;o.v.y=-2}
    }else{
     o.v.y-=23*dt;
     let bottom=floorAt(p.x,old+.08,p.z);
     if(p.y<=bottom){p.y=bottom;o.v.y=abs(o.v.y)*(t==='ball'?.76:.36);o.v.x*=.88;o.v.z*=.88;o.spin.multiplyScalar(.89);if(o.v.y<1)o.v.y=0}
     if(t==='ball'){a.x+=o.v.z*dt*.53;a.z-=o.v.x*dt*.53}
     if(o.v.lengthSq()>42&&o.timer>(t==='ball'?5:3.65)){
      const size=t==='ball'?o.r:.51;
      for(const other of toys){
       if(other.state||other.h>4||other===o||abs(other.center.x-p.x)>size+other.r)continue;
       let reach=size+other.r*.86;
       if(other.center.distanceToSquared(o.center)<reach*reach){
        knock(other,o.v.clone().normalize(),clamp(o.v.length()*.71,4,14),-3);o.v.multiplyScalar(.9)
       }
      }
     }
     else {a.x+=o.spin.x*dt;a.z+=o.spin.z*dt;a.y+=o.spin.y*dt}
     if(o.timer<.48)o.obj.scale.setScalar(o.timer/.48);
    }
    if(abs(p.x)>149.5){p.x=clamp(p.x,-149.5,149.5);o.v.x*=-.68}
    if(p.z< -45||p.z>225){p.z=clamp(p.z,-45,225);o.v.z*=-.68}
   }
  }
  o.center.copy(p);o.center.y+=o.h*(t==='balloon'||t==='target'?.63:.52)
 }
}
function roomHit(p,d,limit,normal,forCam=false){
 let best=limit;
 ray.set(p,d);
 if(p.x<500)for(let axis of ['x','y','z']){
  let edge=axis==='x'?149.7:axis==='z'?(d.z>0?225.7:45.7):d.y>0?45.9:48;
  let a=((d[axis]>0?edge:-edge)-p[axis])/d[axis];
  if(a>=0&&a<best){best=a;if(normal){normal.set(0,0,0);normal[axis]=d[axis]>0?-1:1}}
 }
 const ex=p.x+d.x*best,ey=p.y+d.y*best,ez=p.z+d.z*best,ax=min(ex,p.x),bx=max(ex,p.x),ay=min(ey,p.y),by=max(ey,p.y),az=min(ez,p.z),bz=max(ez,p.z);
 for(const o of (p.x>5000?laneWalls17:p.x>2650?yardWalls11:p.x>500?gloomBoxes:forCam?platforms:statics))if(!(forCam&&railRide&&o.kind==='rail')&&o.x2>=ax&&o.x1<=bx&&o.y2>=ay&&o.y1<=by&&o.z2>=az&&o.z1<=bz&&ray.intersectBox(o.box,v1)){
  let a=v1.distanceTo(p);if(a<best){best=a;if(normal){normal.set(0,0,0);for(let k of ['x','y','z']){if(abs(v1[k]-o[k+1])<.003){normal[k]=-1;break}if(abs(v1[k]-o[k+2])<.003){normal[k]=1;break}}}}
 }
 return best
}
function targetIn(p,dir,assist){
 let nearest=null,score=1e6;if(underMode===1||underMode>=5)assist=max(assist,touch?.127:.081);
 for(const o of (mayhem56?targets56():underMode?nearBugs8():toys)){
  if(o.state&&o.state!==8)continue;
  let v=v2.subVectors(o.center,p),along=v.dot(dir);if(along<.35||along>78)continue;
  if(p===camera.position&&((o.center.x-player.x)*dir.x+(o.center.z-player.z)*dir.z)<.1)continue;
  let error=sqrt(max(0,v.lengthSq()-along*along)),r=max(o.r,o.h*.37),mis=(error-r)/along;
  if(mis>assist)continue;
  let test=max(0,mis)*60+along*.029+error*.014-(o.brain?.hunting&&assist>.03?.55:0);
  if(test<score){let dist=v.length();if(roomHit(p,v.normalize(),dist)<dist-r-.3)continue;score=test;nearest=o}
 }
 return nearest
}
function collideRay(p,d,len,radius,all=false){
 let best=null,near=len;
 for(const o of (mayhem56?targets56():underMode?nearBugs8():toys)){
  if(o.state&&o.state!==8)continue;
  let v=v2.subVectors(o.center,p),a=v.dot(d),r=max(o.r,o.h*.4)+radius;
  if(a<-.3||a>near+r)continue;
  let c=v.lengthSq()-a*a;if(c>r*r)continue;
  let t=max(0,a-sqrt(max(0,r*r-c)));
  if(t>near)continue;
  if(all){knock(o,d,16,1);all.count++}else{best=o;near=t}
 }
 return best
}
function explode(p,r,g,force){if(mayhem56)boom56(p,r,g);if(underMode)blast8(p,r,g);
 spark(p,41,guns[g][2],11);wave(p,guns[g][2],r*.83);sfx(g===5?'burst':'boom');shake=max(shake,.145);
 for(const o of toys)if((!o.state||o.state===8)&&o.center.distanceTo(p)<r+o.r){let dir=V().subVectors(o.center,p).normalize();knock(o,dir,force,g)}
}
let fireQueued=false,locked=null;
function shoot(){if(frozen18())return;
 if(home26?.cases40?.blocked)return;
 if(ride?.i>=4){fire55();return}if(ride?.i===3){rexAction13(0);fireWait=.12;return}
 if(!ownsGun13(weapon)){fireWait=.32;return}
 if(home26?.bell39)home26.bell39.hear(player,weapon===5?3:weapon===4?2:1,'shot');
 street43?.hear(player,weapon===5?3:weapon===4?2:1,'shot');if(isCourt18())noise18(player,.7);const g=weapon,def=guns[g],kind=g<10?g:g+3*crewIndex;
 if(!underMode&&!active&&alarm.mode&&alarm.truce<=0)noise(g===5?3.7:g===4?2.8:g===1?1:.42);
 const d=camera.getWorldDirection(V());
 flash=1;fireWait=def[3]*(tweaks.boost?.48:1);beginSwing23(g,fireWait);usedGuns|=1<<kind;
 if(g>=10){signatureReady[kind-10]=time+fireWait;const kit=(usedGuns>>>(10+crewIndex*3))&7;setStat('kit'+crewIndex,kit.toString(2).replaceAll('0','').length,true)}
 setStat('arsenal',usedGuns.toString(2).replaceAll('0','').length,true);
 let p=player.clone();p.y+=ride?1.01:1.12;
 let focus=g===6?null:targetIn(camera.position,d,touch?.038:.022),aim=focus?focus.center.clone():camera.position.clone().addScaledVector(d,roomHit(camera.position,d,g===6?105:69));
 if(aim.sub(p).dot(d)>.02&&aim.x*d.x+aim.z*d.z>.01)d.copy(aim).normalize();
 if(!ride||ride.i===2){playerAngle=atan2(d.x,-d.z);hero.rotation.y=-playerAngle}
 if(kind>=19)sfx(['skyDarts71','dropBeacon71','rotorGust71','voltLink71','nutHopper71','coreDriver71'][kind-19],[10,13,18,14,17,12][kind-19]);
 else sfx(kind);
 if(crewIndex===2&&g<10&&(!ride||ride.i===2)){hero.userData.grip75(g,0,hero.userData.kage75.sight,time);hero.userData.muzzle=hero.userData.tip75}
 let from=ride&&ride.i!==2?p.clone().addScaledVector(d,1.9):hero.userData.muzzle.getWorldPosition(V());
 if(g>=10){
  if(crewIndex===2&&(!ride||ride.i===2)){
    hero.userData.wind75(g,combo24,d,time,swingLen23);
    if(g===10)deflect23(p)
  }else if((kind===15||kind===16)&&(!ride||ride.i===2))melee23(kind-10,p,d,from);
  else signatureFire(kind-10,p,d,from);
  return
 }
 if(g>=6){extraGun(g,p,d,from);return}
 if(g===4){explode(p,9,4,21);return}
 let length=roomHit(p,d,95);
 if(g===1){
  let hit={count:0};collideRay(p,d,length,.23,hit);setStat('pierce',hit.count,true);let end=p.clone().addScaledVector(d,length);
  beam(from,end,0x07ecff,.082);
  home26?.cases40?.impact(end);beam(from,end,0xf0ffff,.035);spark(end,9,aqua);return
 }
 let obj;
 if(g===2){obj=mesh(scene,orbGeo,bubbleMat);obj.scale.setScalar(.4)}
 else if(g===0||g===5){obj=mesh(scene,lineGeo,flat(def[2]));obj.scale.set(g===5?.19:.103,g===5?.86:.57,g===5?.19:.103);obj.quaternion.setFromUnitVectors(up,d)}
 else{obj=mesh(scene,orbGeo,flat(choose([aqua,lime,hot,purple,yellow])));obj.scale.setScalar(.19)}
 obj.position.copy(from);shots.push({p,d,obj,g,speed:def[4],left:80})
}
function stepShots(dt){
 for(let i=shots.length-1;i>=0;i--){
  const s=shots[i],{p,d,obj,g}=s;let distance=s.speed*dt,normal=V(),wall=roomHit(p,d,distance+.001,normal),hit=collideRay(p,d,min(wall,distance),g===2?.48:.22);
  p.addScaledVector(d,min(wall,distance));obj.position.copy(p);s.left-=distance;
  if(g===5)spark(p,2,yellow,2);
  if(hit||wall<=distance||s.left<=0||s.foam55&&rangeHit55(p)){
   if(!hit&&wall<=distance)home26?.cases40?.impact(p);
   if(s.foam55){foamPop55(hit?hit.center:p)}else if(g===5)explode(hit?hit.center:p,6.4,5,17);
   else if(hit)knock(hit,d,g===2?5:12,g);
   else if(g===3&&normal.lengthSq()>.2)splat(p,normal,obj.material.color);
   else spark(p,4,guns[g][2]);
   scene.remove(obj);if(g!==2)obj.material.dispose();shots.splice(i,1)
  }
 }
}

const lava=mesh(scene,new T.PlaneGeometry(80,92),new T.MeshBasicMaterial({color:0xff4b12,transparent:true,opacity:.69}),0,.085,0);lava.rotation.x=-pi/2;lava.visible=false;
let accel=0,rideYaw=0,takeoff=0,steer=0,lookBack=0,lookRate=0,aimTimer=0,jetLock=false,canBounce=0,freeLook=0,airJump=false,groundHeight=0,fireHold=0,boostDir=V(),starRefill=0;
let burstLeft=0,landingPulse=0,manualAim23=false,stride23=0;
function sustainedFlight(){return !!stats.extendedJetpack||time<arcStep}
let springUntil=-1,springTop=-Infinity;
function launchReset(){
 springUntil=-1;
 airJump=true;coyote=jumpQueue=0;jetLock=false;burstLeft=landingPulse=0;jet=false;fuel=1
}
function burstJump(board){
 // This is a single impulse. The visible exhaust lasts longer than the kick.
 const lift=(board?15.9:crewIndex===1?15.8:crewIndex===2?16.5:15.55)*(stats.cookies>=12?1.1:stats.cookies>=3?1.05:1);
 vel.y=max(vel.y,lift+clamp(vel.y*.125,0,1.55));
 burstLeft=.18;
 let p=player.clone();p.y+=board?.36:.08;
 wave(p,aqua,1.24);spark(p,12,aqua,3.4);sfx('jet')
}
function selectGun(i,announce=true){if(!guns[i])return;if(!ownsGun13(i)){if(announce&&!mayhem56)blockedGear13('gun',i);return}weapon=i;lastWeapon[crewIndex]=i;rearm();updateGear();if(announce){sfx('button');toast(guns[i][0],guns[i][1],0,1.25)}}
function warp(x=0,y=0,z=29,a=0){if(mayhem56&&match56.ready&&((x<500?0:x<2650?1:x<5000?5:6)!==match56.level))return;
 home26?.cases40?.cancel();
 if(home26?.bell39&&frozen18())home26.bell39.interrupt();if(street43&&frozen18())street43.reset();
 clearQuake22();manualAim23=false;endChain24();
 resetRuns12();
 leaveWater9();
 tickTricks(0,true);
 cancelPower();cancelGadgets();if(ride)leaveRide(true);if(x<500&&underMode)setDepth8(0);launchReset();coyote=.13;player.set(x,y+.03,z);vel.set(0,0,0);grounded=false;camLen=5.5;yaw=playerAngle=a;pitch=-.16;accel=0;bonusTime=0;shake=0;takeoff=0;lookTime=0;freeLook=0;aimTimer=0;nearby=null
}
function boardRide(i,summon=false){if(home26?.keep50&&!mayhem56){toast('Drawbridge garage','Pick a ride in the carriage bay.');return}if(frozen18())return;
 if(home26?.society){toast('On foot only','These mail runs are too narrow.');return}
 if(home26?.cases40?.where(home26.pos())){toast('No room to ride','Step out of the cupboard first.');return}
 if(!rides[i])return;if(i>=4&&ownsRide13(i)){
   if(!roomToBoard55(i,summon?player:rides[i].obj.position))return;
   readyFleet55(i)
  }
 if(!ownsRide13(i)){blockedGear13('ride',i);return}
 if(i===3&&(swimming9||!fitsRex13(summon?player:rides[i].obj.position))){toast('Rumble needs room','Try an open patch of dry floor',3);return}
 activity12.truck=0;activity12.flight.clear();
 if(underMode>=5&&swimming9){toast('Swim to the edge','Call your ride on land',3);return}
 if(underMode>=2&&underMode<5){toast('Tiny tunnels','Call your ride outside',3);return}
 endChain24();cancelPower();hook=null;railRide=null;if(ride)leaveRide(true);let r=rides[i];ride=r;if(i===3){fireWait=0;aimTimer=0;r.obj.visible=hero.visible=true}
 if(!summon){player.copy(r.obj.position);yaw=i===0?.28:i===1?.5:-r.obj.rotation.y}
 if(!underMode){player.y=max(-48,player.y);player.x=clamp(player.x,-148,148);player.z=clamp(player.z,-44,224)}
 if(i===0&&!underMode){for(const o of nearbySurfaces(player.x,player.z))if(o.y2<35&&o.kind!=='shell'&&inside(o,player.x,player.z,1.4)&&o.y1>player.y&&o.y1<player.y+5)player.y=floorAt(player.x,36,player.z)+.15}
 burstLeft=landingPulse=0;vel.set(0,0,0);rideYaw=yaw;playerAngle=yaw;pitch=i===0?-.105:i===3?-.305:-.24;takeoff=i===0?1.26:0;jet=false;accel=steer=bonusTime=0;freeLook=0;r.speed=0;if(i>=4)seat55(r);setStat(r.type,1,true);sfx('hop');nearby=null;updateGear();toast(r.name,i>=4?fleetNotes55[i-4]:i===3?'Stomp · Tail swipe · Roar':i===0?(touch?'Steer left · Up and down on right':'A / D steer · Space climbs · Shift dives'):i===1?'Steer and smash through toys':sustainedFlight()?'Jump and hold to glide':'Boost in the air · Hold to glide down',1,2.1)
}
function leaveRide(silent=false){
 if(!ride)return;
 const r=ride;r.obj.visible=true;if(r.i>=4){dropLoad55();hero.visible=true;hero.position.copy(player);r.obj.userData.pose(time,0,0,false)}
 if(r.i===3){
  hero.position.copy(player);hero.rotation.x=hero.rotation.z=0;hero.visible=true;
  rumble13.action=-1;rumble13.until=-1;rearm();
 }
 if(active&&((active.idx===0&&r.i===0)||(active.idx===1&&r.i===1))&&!silent)cancelTrial();
 let p=r.obj.position;p.copy(player);
 p.y=floorAt(p.x,p.y+.5,p.z)+(r.i===2?.23:0);r.obj.rotation.set(0,-rideYaw,0);r.speed=0;r.steer=0;ride=null;vel.multiplyScalar(.36);vel.y=5;grounded=false;fuel=1;takeoff=0;accel=0;jetLock=false;
 burstLeft=landingPulse=0;jet=false;if(!silent){sfx('hopoff');
  if(r.i>=4){stepOff55(r)}else if(r.i===3){
   // Hop from the saddle to the flank closest to the camera. Test both
   // flanks to avoid throwing the rider off a ledge or into a wall.
   let side=sin(rideYaw-yaw)>=0?1:-1;
   const dx=cos(rideYaw),dz=sin(rideYaw);
   for(let sign of [side,-side]){
    const x=player.x+2.9*dx*sign,z=player.z+2.9*dz*sign;
    if(abs(floorAt(x,player.y+.6,z)-player.y)<1.18&&!nearbySurfaces(x,z).some(o=>inside(o,x,z,.46)&&o.y2>player.y+.7&&o.y1<player.y+4.2)){side=sign;break}
   }
   player.y+=3.47;player.x+=.86*dx*side;player.z+=.86*dz*side;
   vel.set(17.6*dx*side,3.4,17.6*dz*side)
  }else {player.y+=.32;vel.x+=cos(yaw)*5;vel.z+=sin(yaw)*5}
  toast('On foot',sustainedFlight()?(touch?'Hold jump to fly':'Hold Space to fly'):(touch?'Tap ↑ again in midair':'Press Space again in midair'),0,1.35)}
 updateGear()
}
function resetRides(){
 if(ride)leaveRide(true);
 for(let r of rides){r.obj.visible=ownsRide13(r.i);r.obj.position.copy(r.home);r.obj.rotation.set(0,r.a,0);r.speed=0;r.steer=0}
}
function rebuild(announce=true){
 tickTricks(0,true);
 mailRun=null;spinLeft=bathTime=sweetPulse=0;cancelTrial();settle(false);alarm.truce=0;resetRides();for(let o of toys){o.home.copy(o.source);resetToy(o)};for(let s of pickups)s.taken=false;
 for(const p of paint){scene.remove(p);p.material.dispose()}paint.length=0;
 for(const s of shots){scene.remove(s.obj);if(s.g!==2)s.obj.material.dispose()}shots.length=0;effects.length=0;party=0;fireworks=0;magnetTime=0;comboTime=0;starRefill=0;
 if(announce){if(night)setHour46(11);hallSpawn();toast('House rebuilt','Mission progress kept',3);sfx('button')}
}
function trigger(sw){
 let id=sw.what;setStat(id,1,true);sfx('button');spark(sw.p,16,sw.c);
 switch(id){
 case 'night':setHour46(night?11:0);break;
 case 'pop':activity12.popUntil=time+25;for(let o of toys.filter(o=>o.type==='balloon'&&o.source.z<46&&o.state!==7)){resetToy(o);o.home.set(random(-13,15),random(1,22),random(-28,22));o.obj.position.copy(o.home)}break;
 case 'party':party=24;settle(true);alarm.truce=24;break;
 case 'magnet':magnetTime=35;break;
 case 'fireworks':fireworks=9;break;
 case 'storm':for(let o of toys.filter(o=>o.type==='brick'&&o.state!==7)){resetToy(o);o.obj.position.set(random(-10,10),random(12,32),random(-7,13));knock(o,forward,1,-2)}break;
 case 'pins':activity12.pinUntil=time+20;for(let o of toys.filter(o=>o.type==='pin'))resetToy(o);break
 }
 toast(sw.name,id==='party'?'24 seconds of peace':id==='magnet'?'35 seconds':id==='night'?(night?'Moonlight':'Sunshine'):'',1)
}
function interact(){if(mayhem56){if(ride)leaveRide();else offer56()?.act();return}
 if(home26?.cases40?.owns){home26.cases40.use(0);return}if(frozen18())return;
 if(railRide)return;if(ride&&nearby?.garage50)return nearby.act();if(ride)leaveRide();else if(nearby?.act)nearby.act();else if(nearby?.egg!=null)discover(nearby.egg);else if(nearby?.type)boardRide(nearby.i);else if(nearby)trigger(nearby);else openMenu(1)
}
// House-scale flights have real treads and a taut runner or loading strip.
// The straight middle lane never bumps. The outer wood lanes lift a toy
// toward the next nosing before it touches the riser. Follow the incline,
// not the footfall, with the camera.
const flights10=[];
function flight10(p,dx,dz,width,len,h,steps,run,offset=.06){
 const f={x:p.x,y:p.y,z:p.z,dx,dz,w:width*.5,len,h,steps,run:run*.5,offset,high:p.y+h,
   along(x,z){return (x-p.x)*dx+(z-p.z)*dz},
   across(x,z){return abs((x-p.x)*dz-(z-p.z)*dx)},
   slope(x,z){return p.y+h*clamp(this.along(x,z)/len,0,1)},
   level(x,z){
    let a=clamp(this.along(x,z)/len,0,1),q=a*steps,k=Math.floor(q),v=q-k;
    let lane=clamp((this.across(x,z)-this.run+.12)/.84,0,1);
    const ramp=p.y+h*a+offset*min(1,q*1.6,(steps-q)*1.6);
    if(!lane)return ramp;
    let t=clamp((v-.23)/.69,0,1);
    return mix(ramp,p.y+(k+t*t*(3-2*t))*h/steps,lane*lane*(3-2*lane))
   }
 };
 f.tilt=new T.Quaternion().setFromUnitVectors(up,V(-dx*h,len,-dz*h).normalize());
 flights10.push(f);return f
}
const entryFlight10=flight10(V(0,-48,148),0,-1,25.28,72,48,24,16.93,.098);
function walkingFlight10(x,z,y,e=.38){
 if(home26?.wind51&&stage50()>1&&y<25){const f=home26.wind51,l=f.along(x,z);if(l>=-e&&l<=f.len+e&&f.across(x,z)<f.w+.04&&y>=f.level(x,z)-1.1){let a=l/5;f.dx=cos(a);f.dz=-sin(a);f.tilt.setFromUnitVectors(up,V(-12*f.dx,f.len,-12*f.dz).normalize());return f}}
 for(let j=0;j<flights10.length;j++){
  let a=flights10[j];
  if(x<a.x-a.w-a.len||x>a.x+a.w+a.len)continue;
  let t=a.along(x,z);
  if(t< -e||t>a.len+e||a.across(x,z)>a.w+.025)continue;
  if(y>a.level(x,z)-1.02)return a
 }
 return null
}
function passesTread10(a,o,r){
 if(!a)return false;
 if(o.flight10===a||a===entryFlight10&&o.kind==='step')return true;
 // Don't let the capsule's radius catch the landing a few inches early.
 return abs(o.y2-a.high)<.002&&a.along(player.x,player.z)<a.len&&a.along(player.x,player.z)>a.len-r-.07
}
function moveAndCollide(dt,vehicle,plane){
 const h=ride?.i>=4?fleetHeight55[ride.i-4]:ride?.i===3?5.75:vehicle?1.68:ride?2.03:1.57,r=ride?.i>=4?fleetRadius55[ride.i-4]:ride?.i===3?1.68:plane?1.29:vehicle?.95:.4;
 const step=ride?.i===3||ride?.i===4?.86:vehicle?.48:.5;
 for(let k of ['x','z']){
  let old=player[k];
  player[k]=underMode?old+vel[k]*dt:clamp(old+vel[k]*dt,(k==='x'?-149.8:-45.75)+r,(k==='x'?149.8:225.75)-r);
  const path=walkingFlight10(player.x,player.z,player.y,r);
  for(const o of nearbySurfaces(player.x,player.z)){
   if(passesTread10(path,o,r))continue;
   if(player.y>=o.y2-.002||!inside(o,player.x,player.z,r))continue;
   if(player.y+h<=o.y1+.001){
     // A held stick can push the player beneath the lip before their
     // helmet clears it. Glide along this face on a spring's ascent only.
     if(time<springUntil&&vel.y>0&&o.y2<=springTop&&(old<=o[k+1]-r+.002||old>=o[k+2]+r-.002)){
       player[k]=old<o[k+1]?o[k+1]-r:o[k+2]+r;vel[k]=0
     }
     continue
   }
   if(o.y2-player.y<=step&&vel.y>=-2){player.y=o.y2;continue}
   if(old<=o[k+1]-r+.002)player[k]=o[k+1]-r;
   else if(old>=o[k+2]+r-.002)player[k]=o[k+2]+r;
   else if(player.y+h*.5>o.y2)player.y=o.y2;
   else player[k]=old;
   vel[k]*=.08
  }
 }
 let oldY=player.y,groundedBefore=grounded;
 player.y+=vel.y*dt;grounded=false;
 let lo=underMode>=5?-25:underMode===1?0:underMode>=2?-9.6:-48,hi=underMode>=5?166-h:underMode===1?89-h:underMode>=2?9-h:45.35-h;
 const onStairs=walkingFlight10(player.x,player.z,oldY,r);
 if(onStairs)lo=onStairs.level(player.x,player.z);
 for(const o of nearbySurfaces(player.x,player.z))if(inside(o,player.x,player.z,r-.002)){
   if(passesTread10(onStairs,o,r))continue;
   if(oldY>=o.y2-.01)lo=max(lo,o.y2);
   else if(oldY+h<=o.y1+.01)hi=min(hi,o.y1-h)
 }
 if(player.y>hi){player.y=hi;vel.y=min(0,vel.y);if(plane)takeoff=0}
 if(player.y<=lo+.001||onStairs&&groundedBefore&&vel.y<=0&&player.y-lo<1.1){player.y=lo;
  if(!plane&&vel.y< -6&&lo> -41&&lo<=-38&&player.x< -72&&player.x> -126&&player.z>=189&&player.z<=207&&canBounce<=0){
   launchReset();vel.y=22;canBounce=1.9;grounded=false;activity12.couchUntil=time+3;setStat('sofa',1,true);spark(player,17,yellow,7);sfx('pad')
  }else if(!plane&&vel.y<-9&&lo>9.6&&lo<12.2&&player.x<-15&&player.x>-40&&player.z<10.4&&player.z>-28.6&&canBounce<=0){
   launchReset();vel.y=18.6;canBounce=1.45;setStat('bounce',1);sfx('pad');spark(player,14,blue)
  }else{
   if(!groundedBefore&&vel.y< -3)landingPulse=clamp(-vel.y/17,.28,1);
   vel.y=0;grounded=true;groundHeight=lo;burstLeft=0
  }
 }
}
// Speeds in world units/s. The castle lawn is a yard even though it loads as a house.
function pace53(local,house,yard,lane){
 return underMode<5?local:home26&&!home26.yard50?house:underMode===5||home26?.yard50?yard:lane
}
function updatePlayer(dt){if(optic54||rollout50(dt)||frozen18()){clearAct71();return}
 let x=clamp(pointer.x+(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0),-1,1),z=clamp(pointer.y+(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0),-1,1);
 const basin=waterStatus9();
 const jump=pointer.jump||keys.Space,down=pointer.down||keys.ShiftLeft||keys.ShiftRight||keys.ControlLeft,newRide=ride?.i>=4,plane=ride?.i===0||ride?.i===5,car=ride?.i===1||ride?.i===6||ride?.i===7,rex=ride?.i===3,vehicle=plane||car||rex||newRide,board=ride?.i===2;
 if(keys.KeyI||keys.KeyK||keys.KeyJ||keys.KeyL)manualAim23=true;
 if(keys.KeyJ||keys.KeyL)yaw+=(keys.KeyJ?-1:1)*dt*2.7;
 if(keys.KeyI||keys.KeyK)pitch=clamp(pitch+(keys.KeyI?1:-1)*dt*1.7,-1.19,1.04);
 burstLeft=max(0,burstLeft-dt);landingPulse=max(0,landingPulse-dt*4.76);canBounce-=dt;hopCD-=dt;freeLook-=dt;bonusTime-=dt;lookTime-=dt;aimTimer-=dt;
 if(newRide){drive55(dt,x,z,jump,down)}else if(vehicle&&!rex){
  // Light stick travel is for parking and lining up rings. Full travel opens the throttle.
  steer=mix(steer,x*(.74+.26*abs(x)),1-Math.exp(-(car?13:10)*dt));
  const top=car?pace53(36,40,52,92):pace53(34,38,53,100);
  const cruise=plane?pace53(10,13.2,22.8,44.7):0;
  const throttle=z*(.55+.45*abs(z));
  const targetSpeed=plane?(z>0?mix(cruise,top,throttle):cruise*(1+.9*z)):
   z>0?top*throttle*(1-.30*steer*steer):top*.42*throttle;
  const braking=accel*targetSpeed<0||abs(targetSpeed)<abs(accel);
  accel=mix(accel,targetSpeed,1-Math.exp(-(plane?4.1:braking?13.5:8.1)*dt));
  const direction=car&&accel<-1?-1:1;
  rideYaw+=steer*dt*direction*(car?pace53(3.35,3.35,3.2,2.92):2.35);
  if(freeLook<0||abs(x)>.24){yaw+=delta(rideYaw-yaw)*(1-Math.exp(-dt*7.3));pitch=mix(pitch,plane?-.1:-.22,1-Math.exp(-2.5*dt))}
  let speed=accel*(bonusTime>0?1.45:1);
  vel.x=sin(rideYaw)*speed;vel.z=-cos(rideYaw)*speed;playerAngle=rideYaw;
  if(plane){
    takeoff-=dt;
    let target=down?-12:jump?12:takeoff>0?8.7:player.y-floorAt(player.x,player.y,player.z)<.72?2:0;
    vel.y=mix(vel.y,target*(underMode>=5?1.68:1),1-Math.exp(-6*dt));if(underMode!==1&&underMode<5&&player.y>42.1)vel.y=min(vel.y,0);
    if(Math.random()<.48)spark(player,1,white,1)
  }
  ride.speed=car?clamp(speed,-26,36):accel;ride.steer=steer
 }else{
  let input=hypot(x,z);if(input>1){x/=input;z/=input}
  let vx=x*cos(yaw)+z*sin(yaw),vz=x*sin(yaw)-z*cos(yaw),speed=(rex?pace53(23,27,34,54):board?pace53(28,32,40,64):(keys.ShiftLeft&&active?11.8:8.7)*(crewIndex===1?.97:crewIndex===2?1.19:1)*(stats.cookies>=9?1.25:1))*(sweetPulse>0?1.55:1);
  pilot71(vx,vz,input,dt);speed=speed10(speed,input,dt,basin);if(basin)speed=basin.i===4?11:crewIndex===2?6.84:5.93;
  if(tremor22.trip&&onFoot22())speed*=1-.335*tremor22.trip;
  let s=1-Math.exp(-(basin?6.3:grounded?15:7.8)*dt);
  if(bonusTime>0){vx+=boostDir.x*1.18;vz+=boostDir.z*1.18}
  vel.x=mix(vel.x,vx*speed,s);vel.z=mix(vel.z,vz*speed,s);
  if(input>.05&&(rex||aimTimer<=0))playerAngle+=delta(atan2(vx,-vz)-playerAngle)*(1-Math.exp(-dt*16));
  if(rex){
    const speed=hypot(vel.x,vel.z);
    steer=mix(steer,clamp(delta(playerAngle-rideYaw)*1.9,-1,1),1-Math.exp(-dt*8));
    rideYaw=playerAngle;ride.speed=speed;ride.steer=steer;
    if(grounded)rumble13.step+=min(18,speed*1.33)*dt
  }
  if(board){rideYaw=playerAngle;ride.speed=hypot(vel.x,vel.z);ride.steer=x}
  // Preserve the chosen aim, including on long sprints and strafes.
 }
 if(basin)swimStroke9(dt,basin,jump,down,z);
 else if(!plane){
   if(grounded){coyote=.13;airJump=true;jetLock=false;fuel=min(1,fuel+dt*1.5)}
   else coyote-=dt;
   const extended=sustainedFlight();
   if(jumpQueue>0&&boostAction?.i===3)boostAction=null;
   if(jumpQueue>0&&(coyote>0||airJump&&!rex&&!newRide)){
    const second=coyote<=0;
    if(second)airJump=false;
    if(second&&!extended&&!car)burstJump(board);
    else{
      vel.y=newRide?(ride.i===4?18.3:ride.i===7?12.6:8.85):rex?14.5:car?10.2:board?13.2:crewIndex===1?11.9:crewIndex===2?13.55:11.7;
      sfx('jump')
    }
    coyote=0;jumpQueue=0;jetDelay=.24;grounded=false;landingPulse=0
   }
   jetDelay-=dt;jumpQueue-=dt;
   const cap=board?9:12.7;
   // Coasting upward off a spring should never be slowed by the engine.
   const thrust=extended&&jump&&!rex&&!car&&!newRide&&!grounded&&jetDelay<=0&&fuel>0&&!jetLock&&vel.y<=cap;
   jet=!!thrust||burstLeft>0;
   if(thrust){
    vel.y=min(cap,vel.y+dt*54);fuel=max(0,fuel-dt*(stats.cookies>=12||time<arcStep?0:stats.cookies>=3?.229:.344));
    if(fuel<=0)jetLock=true
   }else vel.y=max(-32,vel.y-dt*(tweaks.moon||wingAt(player)===0?10.5:board&&jump&&(extended||vel.y<0)?9:27));
 }
 if(alarm.push.lengthSq()>.01){vel.addScaledVector(alarm.push,dt*14);alarm.push.multiplyScalar(Math.exp(-dt*7))}
 const drop46=vel.y;powerDrive(dt);roadLimit18();home26?.cases40?.steer(dt);if(!toolMotion(dt)){
   // Limit travel per collision pass to less than the width of the rider, including boosts.
   const parts=ride?max(1,Math.ceil(max(abs(vel.x),abs(vel.z))*dt/(board?.66:rex?2.6:plane?2.05:1.52))):1;
   for(let part=0;part<parts;part++)moveAndCollide(dt/parts,vehicle,plane)
 }
 if(grounded&&drop46< -9.4&&home26){
   const vol=min(3,-drop46/11);
   if(home26.bell39?.sleep46)home26.bell39.hear(player,vol,'land');
   else home26.pet47?.hear(home26.pos(),vol,'land')
 }
 if(grounded)jet=false;
 let moving=hypot(vel.x,vel.z);
 
 for(const pad of pads){
   if(pad.cool>time||plane||player.y>pad.p.y+.55||player.y<pad.p.y-.2||player.distanceToSquared(pad.p)>3.4)continue;
   pressPad12(pad);pad.cool=time+1.12;spark(pad.p,17,yellow,6);sfx('pad');
   if(pad.type==='jump'){
     launchReset();vel.y=pad.lift??33;
     springUntil=time+vel.y/27+.04;springTop=player.y+vel.y*vel.y/54;
     grounded=false;setStat('pad',1)
   }
   else{boostDir.set(vel.x,0,vel.z).normalize();if(moving<1)boostDir.set(sin(yaw),0,-cos(yaw));bonusTime=1.1;setStat('speed',1)}
 }
 if(!underMode&&(moving>.8||vel.y<-3))for(const o of toys){
  if(o.state||o.h>6||o.brain&&!ride&&vel.y>-5)continue;
  let p=o.obj.position;if(p.y>player.y+(ride?.i===4?5.44:rex?3.9:1.54)||p.y+o.h<player.y+.07)continue;
  let dist=hypot(p.x-player.x,p.z-player.z);
  if(dist<o.r+(ride?.i===4?2.59:rex?2.16:plane?1.9:car?1:board?.62:.4)){
   let dir=V(p.x-player.x,.22,p.z-player.z).normalize();
   if((car||rex)&&!o.state)sfx('bump');knock(o,dir,moving+(rex?10:3),-1)
  }
 }
 // A continuous leg cycle speeds up under a sprint. Approach and release
 // the stride smoothly when the stick crosses the dead zone.
 const pace23=clamp(moving/8.7,0,2.3);
 stride23=(stride23+dt*(crewIndex===0?13:crewIndex===1?15.1:14.35)*(.52+.48*pace23))%tau;
 walk=mix(walk,clamp(moving/7,0,1),1-Math.exp(-dt*11));
 if(!vehicle){
   hero.rotation.x=hero.rotation.z=0;hero.visible=!(boostAction?.i===2&&powerPhase()>.29&&powerPhase()<.68);hero.position.copy(player);hero.rotation.y=-playerAngle;
   if(board)hero.position.y+=.31+.23+.046*sin(time*4);
   hero.userData.status.empty=!grounded&&(sustainedFlight()?fuel<=0:!airJump);
   if(!acting71(dt,hypot(x,z),basin))hero.userData.pose(time,board?0:walk,!grounded&&!board,attackPose23(),weapon,!!jet,board,powerPhase(),vel.y,landingPulse,'auto',basin&&hero.userData.trick?'swim':'',stride23,combo24);
   if(basin)swimPose9(dt,moving);else if(tremor22.stagger)react22();
 }else hero.visible=false;
 for(const r of rides){
  let piloted=r===ride;
  if(piloted){
   r.obj.position.copy(player);if(board)r.obj.position.y+=.23+.046*sin(time*4);
   if(newRide)orient55(r);else r.obj.rotation.set(plane?clamp(vel.y*.034,-.41,.41):0,-rideYaw,plane?-steer*.47:car?-steer*.048:rex?0:-x*.14,'YXZ')
  }
  if(piloted||r.obj.visible)r.obj.userData.pose(time,r.speed,r.steer,piloted)
 }
 if(newRide)loadStep55(dt);if(!underMode){zoneCheck();tickWater9(dt)}
}
function cameraStep(dt,snap=false){if(shotGarage50()||scopeFrame54(dt))return;
 if(home26?.cases40?.camera40())return;
 let plane=ride?.i===0,car=ride?.i===1,tall=camera.aspect<.83;
 const rex=ride?.i===3;
 let dist=ride?.i>=4?fleetCam55[ride.i-4]*(tall?1.18:1):home26?.keep50?(tall?5.15:4.35):rex?(tall?15.67:13.36):underMode>=5&&!plane&&!car?(swimming9?5.15:6.21)*(tall?1.14:1):swimming9?(swimming9.i===0?3.94:3.27)*(tall?1.10:1):(plane?9.85:car?7.25:5.32)*(tall?1.20:1);
 const stairs=grounded&&!railRide&&walkingFlight10(player.x,player.z,player.y);
 const onRun=stairs&&abs(stairs.level(player.x,player.z)-player.y)<.09;
 if(onRun&&!plane&&!manualAim23&&!pointer.fire&&!keys.KeyR&&aimTimer<=0&&(lookTime<=0||lookTime>.6&&underMode)){
   const toward=sin(yaw)*stairs.dx-cos(yaw)*stairs.dz;
   const desired=-.145+Math.atan(stairs.h/stairs.len)*toward*.86;
   pitch=mix(pitch,clamp(desired,-.7,.39),1-Math.exp(-dt*5.15))
 }
 let target=player.clone();target.y+=ride?.i>=4?fleetEye55[ride.i-4]:rex?4.78:swimming9?1.47:plane?2.37:car?2.04:ride?2.38:2.015;
 if(home26?.lens36)target.y+=home26.lens36;
 if(home26?.cases40)target.y-=home26.cases40.lower;
 if(home26?.bell39?.grab||home26?.guest44?.grab||street43?.lead?.grab)dist+=min(1,(time-hide18.started)*1.12)*2.63;
 if(onRun)target.y+=stairs.slope(player.x,player.z)-player.y;
 let ceil=underMode>=5?166:underMode===1?89:45.8;
 for(let o of nearbySurfaces(player.x,player.z))if(inside(o,player.x,player.z)&&o.y1>=player.y+1.54)ceil=min(ceil,o.y1-.15);
 target.y=min(ceil,target.y);
 let offset=V(-sin(yaw)*cos(pitch),-sin(pitch),cos(yaw)*cos(pitch));
 if(onRun){
   let closing=(stairs.dx*offset.x+stairs.dz*offset.z)*stairs.h/stairs.len-offset.y;
   if(closing>.001)dist=min(dist,1.68/closing)
 }
 let len=clamp(roomHit(target,offset,dist+.4,null,true)-.38,.12,dist);
 if(home26?.front43?.open)len=home26.front43.clip(target,offset,len);
 camLen=snap?len:min(len,mix(camLen,len,1-Math.exp(-10*dt)));
 camera.position.copy(target).addScaledVector(offset,camLen);
 if(camLen<(ride?.i===4?3.73:rex?3.6:1.6)){camera.position.y-=min(.53,(1.6-(ride?.i===4?min(camLen,1.6):camLen))*.47);hero.visible=false;if(ride)ride.obj.visible=false}
 else if(ride)ride.obj.visible=true;
 camera.rotation.set(pitch,-yaw,0,'YXZ');
 if(shake>.002){camera.position.x+=random(-shake,shake);camera.position.y+=random(-shake,shake)}
 camera.updateMatrixWorld()
}
function atmosphere(dt){
 let a=night?1:0;
 party=max(0,party-dt);magnetTime-=dt;
 if(party>0){
   sky.color.setHSL((time*.29)%1,.87,.64);sun.color.setHSL((time*.29+.43)%1,.82,.68);
   if(time>partyNext){partyNext=time+.14;spark(V(player.x+random(-14,14),player.y+random(3,17),player.z+random(-16,21)),14,choose(palette),9)}
 }else{sky.color.set(night?0xa4a9ff:0xfffaff);sun.color.set(night?0x6999ff:0xffefcb)}
 shaftStrength25.value=.59+.21*detail25();warmth11.value=night?.13:1;sky.intensity=night?1.03:1.55;sun.intensity=night?1.03:2.38;fill.intensity=night?.39:.66;
 scene.fog.color.set(night?0x19244d:0xffe6cc);
 waterView9()
 if(fireworks>0&&time>lastNote){lastNote=time+.52;fireworks--;let p=V(player.x+random(-19,19),min(42,player.y+random(13,24)),player.z+random(-19,19));spark(p,87,choose(palette),16);sfx('far')}
 if(starRefill<=0&&pickups.every(p=>p.taken))starRefill=time+9;
 if(starRefill>0&&time>starRefill){starRefill=0;pickups.forEach(p=>p.taken=false)}
}

const symbols={
 star:'<path fill="var(--tm-star)" d="m12 1 3.5 6.7 7.6 1.1-5.5 5.5 1.3 7.5-6.9-3.6-6.9 3.6 1.3-7.5L1 8.8l7.6-1.1Z"/><path d="M6.8 11 10 10l1.6-3.4" stroke="var(--tm-cream)" stroke-width="1.8"/>',
 bolt:'<path fill="var(--tm-star)" d="M10 1h10l-6.7 8.5H21L6 23l3.1-9H3Z"/>',
 full:'<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>',
 small:'<path d="M9 4v5H4m16 0h-5V4M4 15h5v5m6 0v-5h5"/>',
 pause:'<path d="M8 5v14M16 5v14" stroke-width="5"/>',
 audio:'<path d="M3 9h4l5-5v16l-5-5H3z" fill="currentColor"/><path d="M16 8q4 4 0 8m3-11q6 7 0 14"/>',
 mute:'<path d="M3 9h4l5-5v16l-5-5H3z" fill="currentColor"/><path d="m16 9 6 6m-6 0 6-6"/>',
 wheel:'<circle cx="12" cy="12" r="9.6"/><path d="M3 10q9-2 18 0M3 12q8 0 8 9h2q0-9 8-9" fill="currentColor"/><circle cx="12" cy="12" r="1.6" stroke="none" fill="#fff"/>',
 up:'<path d="m4 12 8-9 8 9h-5v8H9v-8Z" fill="#fff"/>',
 down:'<path d="m4 12 8 9 8-9h-5V4H9v8Z" fill="white"/>',
 fire:'<circle cx="12" cy="12" r="8"/><path d="M12 1v5m0 12v5m11-11h-5M6 12H1"/><circle cx="12" cy="12" r="2.2" fill="currentColor"/>',
 close:'<path d="m6 6 12 12M6 18 18 6" stroke-width="3.3"/>',
 check:'<circle cx="12" cy="12" r="10" fill="#63e7bd"/><path d="m6.8 12.2 3.6 3.7 7-7"/>',
 pin:'<path fill="var(--tm-visor)" d="M12 22S4 14 4 9a8 8 0 1 1 16 0c0 5-8 13-8 13z"/><circle cx="12" cy="9" r="3"/>',
 plane:'<path fill="var(--tm-antenna)" d="M10 8 2 13v3l8-2v4l-3 2v2l5-1 5 1v-2l-3-2v-4l8 2v-3l-8-5q0-7-2-7t-2 7z"/>',
 buggy:'<path fill="#55bffa" d="M2 12 5 6h14l3 6v7H2z"/><path d="M2 12h20M7 16H5m14 0h-2m-12 3v2m14-2v2"/>',
 board:'<rect x="2" y="8" width="20" height="7" rx="3.5" fill="#aeef45" transform="rotate(-27 12 12)"/><path d="m9 20 9-4"/>'
};
function icon(s){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.35" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+symbols[s]+'</svg>'}
function gunArt(i){
 if(i>=10)return kitPic(crewIndex,i-10);
 let c='#'+guns[i][2].toString(16).padStart(6,'0');
 return '<svg viewBox="0 0 62 42" stroke="var(--tm-midnight)" stroke-linejoin="round" stroke-width="3" fill="'+c+'"><path fill="#4b6780" d="M12 21 7 37l11 1 6-15h7v7h-8"/><path fill="var(--tm-star)" d="M7 11h40v14H7z"/><rect x="2" y="9" width="36" height="18" rx="6"/><path d="M16 10V5h13v5M34 14h18v9H34z" fill="#fafafa"/><path d="M48 8h10v20H48z"/><path d="M9 16h10m-10 5h7" stroke-width="3" stroke-linecap="round"/><path d="M25 11h5l-4 7h4l-8 7 2-6h-3z" stroke="none" fill="#fff"/></svg>'
}
document.querySelectorAll('[data-icon]').forEach(e=>e.innerHTML=icon(e.dataset.icon));
let tab=0,lastGear=-1,firstInput=0,pressInfo=new Map(),stickID=null,aimID=null,hadStick=false,hideTimer=0,menuIndex=0,fullTried=false,controlTime=0;
let hintFlight=false;
function updateGear(){
 hintFlight=sustainedFlight();
 $('gun').innerHTML=gunArt(weapon)+'<div>'+guns[weapon][0]+'<small>Q &nbsp; SWITCH</small></div>';
 $('down').hidden=ride?.i!==0&&ride?.i!==5&&!swimming9;
 $('aux').innerHTML=icon(ride?'close':'wheel');$('rideBtn').innerHTML=icon(ride?'close':'wheel');
 $('aux').ariaLabel=$('rideBtn').ariaLabel=ride?'Exit ride':'Rides';
 $('jump').ariaLabel=ride?.i===0?'Climb':ride?.i===1?'Jump':hintFlight?'Jump or hold to fly':'Jump or boost in midair';
 $('touchHint').textContent=ride?.i===0?'Steer left · ↑ climb · ↓ dive':ride?.i===1?'Push to drive · Pull to reverse · ↑ jump':(window.innerWidth<910?'Past ring to dash · Drag to look · '+(hintFlight?'Hold ↑ to fly':'↑↑ boost'):'Push past the ring to dash · Right to look · '+(hintFlight?'Hold ↑ to fly':'↑ twice to boost'));
 let hints=ride?.i===0?[['A D','Steer'],['Space','Climb'],['Shift','Dive'],['E','Exit']]:ride?.i===1?[['W S','Drive'],['A D','Steer'],['Space','Jump'],['E','Exit']]:[['WASD','Move'],['Shift','Dash'],['Drag','Look'],['Space',hintFlight?'Jump / hold to fly':'Jump / tap again to boost'],['R','Fire'],['C','Power']];
 $('tipbar').innerHTML=hints.map(([k,a])=>'<span><kbd>'+k+'</kbd>'+a+'</span>').join('');
 $('tipbar').style.opacity=1;hideTimer=time+7;mountControls13();if(ride?.i>=4)dash55()
}
function updateAudio(){$('audio').innerHTML=icon(soundOn?'audio':'mute');if(host13)host13.audio(soundOn,ticket13)}
function uiStep(){
 if(gameReady13&&story13)tellSuit65();
 if(underMode)underHud8();else{patrolHud();$('bugbar').hidden=true}powerHUD();
 const task=missions[focusTask],n=value(task);
 const left12=Math.ceil(taskClock12(task[2])-time);$('taskName').textContent=done(task)?'Missions cleared!':(left12>0?left12+'s · ':'')+task[0];
 $('progress').style.width=(100*n/task[3])+'%';$('taskNow').textContent=n+'/'+task[3];
 $('pts').textContent=chaos.toLocaleString('en-US');if(!mayhem56)$('combo').textContent=combo>1&&comboTime>0?'×'+combo:'';
 const storyGoal=mayhem56?null:underMode===6?laneHUD17():story13?storyHUD13():null;
 let target=mayhem56?trail56():underMode===6?fleetTask55(storyGoal):storyGoal||objective();$('way').hidden=!target;
 if(target){
  let v=v1.copy(target);v.y+=active?.idx===0?0:1.5;v.project(camera);
  if(v.z>1){v.x=v.x>0?-3:3;v.y=0}
  const road48=underMode===6&&roadPin18&&!home26;
  if(road48&&abs(v.x)<.33&&player.distanceToSquared(target)<205*205)$('way').hidden=true;
  const guideY=(1-v.y)*.5*innerHeight;
  $('way').style.left=clamp((v.x+1)*.5*innerWidth,39,innerWidth-39)+'px';$('way').style.top=clamp(road48&&abs(v.x)<.27?min(guideY,innerHeight*.31):guideY,84,innerHeight-66)+'px';$('way').lastChild.textContent=Math.round(player.distanceTo(target))+'u'
 }
 $('activeChallenge').hidden=!active;
 if(active)$('activeChallenge').innerHTML='<b>'+Math.ceil(active.ttl)+'s</b> '+active.count+' / '+active.goal+' &nbsp; ×';
 if(hintFlight!==sustainedFlight())updateGear();
 const hasPack=!(ride?.i>=4)&&ride?.i!==3&&!swimming9&&ride?.i!==0&&ride?.i!==1;
 $('jump').dataset.burst=hasPack&&!hintFlight&&!grounded&&coyote<=0&&!railRide?(airJump?'ready':'spent'):'';
 $('fuel').hidden=!hasPack||!hintFlight||fuel>=.99;
 if(!$('fuel').hidden)$('fuel').firstChild.style.width=fuel*100+'%';
 nearby=null;
 if(!ride){
  let best=3.72;
  for(let r of [...rides,...switches]){if(r.obj&&Number.isInteger(r.i)&&!ownsRide13(r.i))continue;let d=player.distanceTo(r.obj?.position||r.p);if(d<best){nearby=r;best=d}}
 }
 if(!ride){let clue=clueNear();if(clue&&(!nearby||nearby.type))nearby=clue}
 if(!ride){if(!underMode)nearby=findHouseAction()||nearby;nearby=spots8()||nearby}else nearby=rideGate50();
 $('mapText').textContent=homeArea(player);
 if(mayhem56)nearby=offer56();const context=$('context');
 context.hidden=!nearby;
 let offer43=nearby?.name;
 if(street43&&nearby&&/^(Through the mail slot|Use Bell’s mail slot|Through the brass flap)$/.test(offer43)){
   let door=laneDoors43[offer43.includes('Bell')?25:offer43.includes('brass')?28:26];
   if(door?.open>.39)offer43='Slip through the door'
 }
 if(nearby&&offer43!==context.dataset.which){context.dataset.which=offer43;context.innerHTML='<kbd>E</kbd> '+(nearby.type?'Ride · ':'')+offer43}
 if(toastTime<=0)$('toast').style.opacity=0;
 const pictureOn=!!home26?.lens36;
 if(pictureOn||document.body.classList.contains('screening36'))document.body.classList.toggle('screening36',pictureOn);
 $('aim').className=hitTime>0?'hit':locked?'lock':'';
 if(firstInput&&time>hideTimer)$('tipbar').style.opacity=0;
 if(active||alarm.level||(firstInput&&time>firstInput+5))$('touchHint').style.opacity=0;
 if(!hadStick&&firstInput&&time>firstInput+7)$('stick').style.opacity=0
}
const tabs=['Missions','Toy box','Trials','Help','Stickers','Map'];
function openMenu(i=0,ridesOnly=false){if(mayhem56)return panel56(i);
 if(surface13()||ended13)return;
 if(i===5&&(!paused||tab!==5))pick17=courtPick18=-1,guideTab8=underMode===6?6:underMode===5?5:underMode===0?0:underMode===1?(inLab10()?4:1):underMode===4?0:2;paused=true;clearInput();tab=i;$('overlay').hidden=false;$('hud').style.opacity=.12;
 document.querySelector('.tabs').innerHTML=(gameMode13==='roam'?tabs.map((s,k)=>k===2?'World':s):tabs).map((s,k)=>'<button data-tab="'+k+'" class="'+(k===i?'selected':'')+'">'+s+'</button>').join('');
 const e=$('page');let html='',row=(action,s,sub,art,sel=false,cl='')=>'<button class="'+(sel?'sel ':'')+cl+'" data-act="'+action+'">'+(art||'')+'<div><strong>'+s+'</strong><small>'+sub+'</small></div></button>';
 const pan=document.querySelector('.panel');pan.classList.toggle('overview',i===6);pan.classList.toggle('wardrobe',i===7);
 if(i===6){html=pauseHome()}else if(i===7){rackHero65=crewIndex;rackDetail65=null;html=crewPage()}else if(i===0){
   let count=missions.filter(done).length;
   html='<h3>'+count+' / '+missions.length+' missions complete</h3><p>Pick a mission to follow its next step. You can work on others along the way.</p>';
   // Put nearby challenges first while always keeping the chosen card at the top.
   const rank=j=>{
    let task=missions[j],base=done(task)?100:j===focusTask?-20:0;
    if(j>=missions.length-challenges.length)return base+10;
    if(cards18.includes(task))return base+(isCourt18()?-12:6);if(laneTask17(task))return base+(underMode===6?0:5);if(yardTask11(task))return base+(underMode===5?0:7);
    if(extra8(task))return base+(underMode>0&&underMode<5?0:6);
    let wing=wingAt(player);
    if(wing>=0&&j>=[90,93,98,102][wing]&&j<[93,98,102,106][wing])return base+(underMode?4:-2);
    if(j>=90)return base+(underMode?4:player.y>=0&&player.z>45?0:2);
    if(j>=60)return base+(underMode?5:player.y<0?0:2);
    return base+(underMode?5:abs(player.x)<40&&player.z<46?0:1)
   };
   const list=[...missions.keys()].sort((a,b)=>rank(a)-rank(b));
   for(let j of list){let t=missions[j];if(race13&&(cards18.includes(t)||laneTask17(t)||yardTask11(t)||extra8(t)))continue;let ok=done(t),num=value(t);html+='<button class="line '+(ok?'done':j===focusTask?'sel':'')+'" data-act="task'+j+'">'+icon(ok?'check':j===focusTask?'pin':'star')+'<div><strong>'+t[0]+'</strong><small>'+t[1]+'</small></div><b>'+num+' / '+t[3]+'</b></button>'}
 }else if(i===1){
  const vehicles='<h3>Call a ride</h3><div class="grid three">'+rides.map((r,j)=>row('ride'+j,r.name,ride===r?'Hop off':['Fly the plane','Drive the truck','Surf the room','Roar, swipe and stomp',...fleetShort55][j],(r.i>=4?badgeGarage50(r.i):r.i===3?claw13:icon(r.type)),ride===r)).join('')+'</div>';
  const signature='<div class="collect"><img alt="" class="heroFace" src="'+portraits[id65(crewIndex,crewSkin)]+'"><div><b>'+crewNames[crewIndex]+' • Signature toys</b><small>'+powerText[crewIndex]+'</small></div></div><div class="signatureRow">'+heroKits[crewIndex].map(([n,s,c],k)=>row('gun'+(10+k),n,s,gunArt(10+k),weapon===10+k).replace('<button ','<button style="--sw:#'+c.toString(16).padStart(6,'0')+'75" ')).join('')+'</div>';
  const blasters=signature+'<h3>Shared toy box</h3><div class="grid">'+guns.slice(0,10).map(([n,s],j)=>row('gun'+j,n,s,gunArt(j),weapon===j)).join('')+'</div>';
  html=(ridesOnly?vehicles+blasters:blasters+vehicles)+'<h3>Playground switches</h3><div class="grid">'+row("chill","Peaceful play",alarm.mode?"Tap to disable chases":"Chases are off",icon("check"),!alarm.mode)+''+row('moon','Moon jumps','Lighter gravity',icon('up'),tweaks.moon)+row('boost','Turbo trigger','Double fire rate',icon('fire'),tweaks.boost)+'</div>'
 }else if(i===2&&gameMode13==='roam'){html=worldPage55()}else if(i===2){
  html='<h3>Beat the clock</h3><p>Starting a challenge resets the toys. Your points and missions stay with you.</p>';
  [6,7,8,9,0,1,2,3,4,5].forEach(j=>{const [n,desc,secs,key]=challenges[j];html+=row('trial'+j,n,desc,icon(stats[key]?'check':['plane','buggy','fire','star','bolt','wheel','buggy','plane','star','board'][j]),active?.idx===j,'line')});
 }else if(i===5){html=guide8()
 }else if(i===4){html=scrapbook(row)
 }else{
  html='<h3>How to play</h3>'+(touch?'<p>Drag anywhere on the left to move. Swipe on the right to look. Use the yellow crosshair to fire. Hold it for continuous fire and drag it to aim. Use the special move beside Jump.</p><p>Tap ↑ to jump. Tap ↑ again in the air for a short jet boost. Land to recharge. Tap your weapon to switch toys, or the wheel to call a ride. When flying, steer with the left stick and use ↑ and ↓ to change height.</p>':'<p>Move with WASD or the arrows. Drag to look or use I J K L. Use the yellow fire button or hold R to shoot ahead. Press C to use your special move. Use T to cycle signature weapons, Q for all weapons, and number keys for the shared ten.</p><p>Press Space to jump. Press again in midair for a short jet boost. Land to recharge. Use E near a switch or ride, V to call a ride, M for missions and F for fullscreen. Steer vehicles with A and D. Use W and S for speed. In the plane, Space climbs and Shift dives.</p>')+
  '<h3>Backyard</h3><p>Walk out through the kitchen, or tap the map and choose Yard. Pick a place there to get directions. Try the little red plane at the patio. Dive with ↓ or Shift, and hold jump to climb out. The lantern by the picnic has a note from June. Try Nightfall on the yard map to see fireflies.</p><h3>Dash</h3><p>Push the stick past the ring until it turns gold, or hold Shift while moving. Ease back for precise steps. Dashing turns off in water, narrow passages and timed trials.</p><h3>The wish engine</h3><p>Take the old lift or open Map, choose Basement and tap Ride lift. Find the console by the spinning star. Two missing memories are hidden in the sound archive and containment. In Peaceful play you can use each machine without a fight. Find Rowan’s recordings in the Album.</p><h3>Swimming</h3><p>Step into a tub or sink. Steer normally, hold ↓ or Shift to dive and hold ↑ or Space to swim up. Keep holding up and steer over the rim to jump out. Take your time. Toys can stay underwater.</p><h3>Project Spark</h3><p>Use the door below the stairs, or choose Basement on the map. Turn on the generator in the boiler room for a checkpoint. Pick a room on the map for optional directions. Dodge the colored warnings or run back out of the room. Peaceful play in the Toy box turns off chases. The map remembers secret entrances you’ve used.</p><h3>Jetpack</h3><p>Boost near the top of your jump for extra height. Red pads with a spring and one arrow pop you up. Teal double arrows dash forward. Hold toward a ledge as you bounce to land on top. Want a longer flight? Turn on Extended jetpack in Pause, then hold Jump to fly. Land to refuel. Cookies improve the boost or the flight time, depending on your setting.</p><h3>Meet the crew</h3><p>Choose a character in Pause or at the Studio door. Astro rockets ahead. Rags lifts up to seven small toys and tosses them away. Kage dashes through smoke, leaving a decoy for four seconds. Each hero has three signature toys above the ten shared weapons in Toy box. The round power button recharges after each move. You can also press B to change heroes.</p><p>Breaking toys raises the noise meter. The patrol chases you at level one. A red ! means an attack is coming. Dodge, zap them back or hide behind furniture to cool off. A purple dance switch buys a truce. Three hits send you back to spawn with your score. Timed trials are patrol-free.</p><p>Look for special prompts around the room. Check Stickers for clues. Red pads launch you. Teal pads boost speed. Run up to big colored buttons to try their effects. Toys return after a short break. Rebuild brings them all back now.</p><h3>Upstairs</h3><p>Try landing on all eight planets or calling a comet at the telescope. Bounce on the drums and run across the piano. Climb among the books in the Library. Jump through stars in the Nursery and try the moon lamp.</p><h3>House party</h3><p>Tap the blue map by your score or press H to travel. Walk up to a gold ! and use the prompt to play. Slide either banister from the top. Ring the front bell to take a delivery. The yellow marker leads to the drop. Fast travel leaves the parcel behind.</p><p>Choose a new blaster in the Toy box. Aim the Hookshot at walls or ledges to pull yourself up. Hold Vortex to grab toys and release to launch. Shoot ice twice to break it. The map lists your cookie upgrades.</p>'
 }
 e.innerHTML=html;e.scrollTop=0;decorateMenu13(i,e);
 if(i===5&&!home26)drawHouseMap()
}
function resume(){if(mayhem56&&!arenaLive56())return;
 paused=false;$('hud').hidden=false;$('overlay').hidden=true;$('hud').style.opacity=1;clearInput();canvas.focus({preventScroll:true});lastFrame=performance.now()
}
$('overlay').onclick=e=>{
 let b=e.target.closest('button');if(!b){if(e.target===$('overlay'))resume();return}
 if(b.dataset.tab!=null){openMenu(+b.dataset.tab);return}
 let action=b.dataset.act||b.id,j=Number(action.replace(/\D/g,''));
 if(waiting18||rackAction65(action,j)||menuAction13(action,j))return;
 if(guideAction8(action,j))return;
 if(b.classList.contains('sound')){soundOn=!soundOn;audioInit();updateAudio();b.innerHTML=icon(soundOn?'audio':'mute')+'Sound';sfx('button');save();return}
 if(action==='toggleFlight'){
  stats.extendedJetpack=!stats.extendedJetpack;
  b.setAttribute('aria-checked',String(stats.extendedJetpack));
  b.querySelector('.jetState').textContent=stats.extendedJetpack?'On':'Off';
  burstLeft=0;jet=false;updateGear();save();sfx('button');return
 }
 if(action==='enterCode'){applyCode();return}

 if(action==='chill'){alarm.mode=!alarm.mode;stats.chill=!alarm.mode;settle();save();b.classList.toggle('sel',!alarm.mode);b.querySelector('small').textContent=alarm.mode?'Tap to disable chases':'Chases are off';return}
 if(action==='cat'){stats.catOff=!stats.catOff;save();openMenu(4);return}
 if(action==='moon'||action==='boost'){tweaks[action]=!tweaks[action];b.classList.toggle('sel',tweaks[action]);return}
 resume();
 if(action==='reset')rebuild();
 if(action==='home'){cancelTrial();mailRun=null;hallSpawn();toast('Upstairs gallery')}
 if(action.startsWith('go')){cancelTrial();const dropped=!!mailRun;mailRun=null;let [n,x,y,z,a]=places[j];warp(x,y,z,a);if(j===9)hallSpawn();if(j===11)pitch=.19;if(j===10||j>=13&&j<=18)pitch=.21;if(j===12)pitch=.06;if(j>=20)pitch=.23;toast(n,dropped?'Parcel returned to front door':'')}
 if(action.startsWith('gun'))selectGun(j);
 if(action.startsWith('ride')){cancelTrial();if(ride===rides[j])leaveRide();else boardRide(j,true)}
 if(action.startsWith('trial'))startTrial(j);
 if(action.startsWith('task')){
  let t=missions[j];if(j>=missions.length-challenges.length){startTrial(j-missions.length+challenges.length);return}
  if(done(t)){toast('Already complete!',t[0]);return}
  cancelTrial();cellarTarget=-1;chosen11=null;focusTask=j;tracking=true;dirty=true;toast(t[0],t[1],1,3)
 }
};
// Android may never synthesize a click for a second finger. Handle one-shot
// skills on their own contact, independently of the held movement/aim pointers.
function skillButton23(id,activate){
 const b=$(id);
 const go=()=>{
  if(b.disabled||b.hidden||paused||waiting18||peek||!playing13||ended13||surface13())return;
  markInput();activate()
 };
 b.addEventListener('pointerdown',e=>{
  if(e.pointerType==='mouse'&&e.button!==0)return;
  e.preventDefault();
  if(b.hasPointerCapture?.(e.pointerId)===false)b.setPointerCapture(e.pointerId);
  go()
 });
 // Keyboard and assistive activations have no pointer click count.
 b.addEventListener('click',e=>{if(e.detail===0&&!e.pointerType&&!e.sourceCapabilities?.firesTouchEvents)go()})
}
function on(id,f){$(id).onclick=()=>{audioInit();f()}}
on('houseBtn',()=>openMenu(5));on('task',()=>openMenu(0));on('pause',()=>openMenu(6));on('gun',()=>openMenu(1));on('context',interact);on('activeChallenge',()=>{cancelTrial();toast('Free play')});
for(let id of ['rideBtn','aux'])on(id,()=>ride?leaveRide():openMenu(1,true));
on('audio',()=>{soundOn=!soundOn;audioInit();sfx('button');updateAudio();save()});
async function full(){
 try{
  if(host13){parent.full();return}
  if(document.fullscreenElement)await document.exitFullscreen();
  else if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen({navigationUI:'hide'});
  else if(document.documentElement.webkitRequestFullscreen)document.documentElement.webkitRequestFullscreen();
  else throw Error()
 }catch{toast('Fullscreen unavailable','Try opening the file in your browser.',2)}
}
on('full',full);document.addEventListener('fullscreenchange',()=>{$('full').innerHTML=icon(document.fullscreenElement?'small':'full');resize()});
function markInput(){if(!firstInput)firstInput=time||.001;audioInit()}
function clearInput(){
 if(home26?.bell39||street43)hide18.held=false;
 for(let k of Object.keys(keys))keys[k]=false;
 Object.assign(pointer,{x:0,y:0,fire:false,jump:false,down:false});jumpQueue=0;pressInfo.clear();stickID=null;aimID=null;pointer.far=false;sprint10=0;$('stick').classList.remove('rush10');fireQueued=false;$('stick').style.opacity=hadStick?0:.72;
 document.querySelectorAll('.down').forEach(el=>el.classList.remove('down'))
}
addEventListener('blur',()=>{if(window.tinyScriptsReady){clearInput();save()}});
document.addEventListener('visibilitychange',()=>{if(!window.tinyScriptsReady)return;if(document.hidden){clearInput();save()}lastFrame=performance.now()});
addEventListener('pagehide',()=>{if(window.tinyScriptsReady)save()});
addEventListener('contextmenu',e=>e.preventDefault());
addEventListener('keydown',e=>{
 if(waiting18)return;
 if(surface13()){if(e.code==='Escape'&&!e.repeat){e.preventDefault();closeStoryPanel13()}return}
 if(storyOpen8){if(['Escape','Space','Enter','KeyE'].includes(e.code)&&!e.repeat){e.preventDefault();endStory8()}return}
 if(typeof jetCat!=='undefined'&&jetCat.isOpen())return;
 if(peek){if(['Escape','KeyE','Space','Enter'].includes(e.code)&&!e.repeat){e.preventDefault();exitView()}return}
 if(e.target.tagName==='INPUT'){if(e.key==='Enter')applyCode();return}
 if(e.altKey||e.metaKey||e.ctrlKey)return;
 let k=e.code;if(['Space','ArrowUp','ArrowRight','ArrowDown','ArrowLeft','Tab'].includes(k))e.preventDefault();
 if(e.repeat)return;
 if(k==='Escape'||k==='KeyP'){if(paused)resume();else openMenu(6);return}
 if(k==='KeyH'){if(paused)resume();else openMenu(5);return}
 if(k==='KeyM'){if(paused)resume();else openMenu(0);return}
 if(paused)return;markInput();keys[k]=true;
 if(k==='KeyX'&&ride?.i===3)rexAction13(2);
 if(k==='KeyQ'){let i=weapon;do{i=(i+1)%guns.length}while(!ownsGun13(i));selectGun(i)}
 if(k==='KeyT')selectGun(weapon>=10?10+(weapon-9)%3:10);
 if(/^Digit[0-9]$/.test(k))selectGun((+k.slice(-1)+9)%10);
 if(['KeyY','KeyU','KeyO'].includes(k))request71(({KeyY:6,KeyU:7,KeyO:9})[k]);
 if(k==='KeyB')openMenu(7);
 if(k==='KeyV')openMenu(1,true);
 if(k==='KeyE')interact();
 if(k==='KeyG'&&home26?.cases40?.owns)home26.cases40.use(1);
 if(k==='KeyF')full();
 if(k==='Space')jumpQueue=.2;
 if(k==='KeyR'&&tap24())fireQueued=true;
 if(k==='KeyC')usePower()
});
addEventListener('keyup',e=>{keys[e.code]=false});
function look(dx,dy,isTouch){
 let scale=isTouch?min(.008,3.25/min(innerHeight,innerWidth)):.005;
 if(dx||dy)manualAim23=true;
 yaw+=dx*scale;pitch=clamp(pitch-dy*scale,-1.24,1.12);lookTime=.5;freeLook=1.1
}
function pointerStart(e){
 if(paused||peek)return;markInput();e.preventDefault();
 const isTouch=e.pointerType!=='mouse',x=e.clientX,y=e.clientY,id=e.pointerId,b=e.currentTarget;
 if(isTouch)document.body.classList.add('touch');
 let type=b===canvas?'look':b.id;
 if(type==='look'&&isTouch&&x<innerWidth*.43&&stickID==null){
   type='stick';stickID=id;hadStick=true;const stick=$('stick');
   Object.assign(stick.style,{opacity:1,translate:'-50% -50%',bottom:'auto',left:x+'px',top:y+'px'});stick.firstChild.style.transform='translate(0,0)'
 }
 if(type==='fire'){pointer.fire=true;fireQueued=tap24()}
 if(type==='jump'){pointer.jump=true;jumpQueue=.2}
 if(type==='down')pointer.down=true;
 if(b!==canvas)b.classList.add('down');
 b.setPointerCapture(id);pressInfo.set(id,{type,b,x,y,sx:x,sy:y,isTouch,button:e.button,at:performance.now(),drag:false})
}
function pointerMove(e){
 let o=pressInfo.get(e.pointerId);if(!o)return;
 let dx=e.clientX-o.x,dy=e.clientY-o.y,x=e.clientX-o.sx,y=e.clientY-o.sy;
 o.x=e.clientX;o.y=e.clientY;
 if(hypot(x,y)>(o.isTouch?7:3))o.drag=true;
 if(!o.drag)return;
 if(o.type==='stick'){
  let r=$('stick').clientWidth*.355,div=max(r,hypot(x,y));pointer.x=x/div;pointer.y=-y/div;pointer.far=hypot(x,y)>r*(pointer.far?1.32:1.64);if(!pointer.far)$('stick').classList.remove('rush10');
  $('stick').firstChild.style.transform='translate('+pointer.x*r+'px,'+(-pointer.y*r)+'px)'
 }else if(o.type==='look'||o.type==='fire'){
  if(o.drag)look(dx,dy,o.isTouch)
 }
}
function pointerEnd(e){
 let o=pressInfo.get(e.pointerId);if(!o)return;
 if(o.type==='stick'){stickID=null;pointer.x=pointer.y=0;pointer.far=false;$('stick').classList.remove('rush10');$('stick').style.opacity=0}
 if(o.type==='fire'){
  pointer.fire=[...pressInfo.values()].some(a=>a!==o&&a.type==='fire');
  if(e.type!=='pointerup'&&!pointer.fire)fireQueued=false
 }
 if(o.type==='jump')pointer.jump=[...pressInfo.values()].some(a=>a!==o&&a.type==='jump');
 if(o.type==='down')pointer.down=[...pressInfo.values()].some(a=>a!==o&&a.type==='down');
 pressInfo.delete(e.pointerId);
 if(![...pressInfo.values()].some(a=>a.b===o.b))o.b.classList.remove('down')
}
for(let el of [canvas,$('fire'),$('jump'),$('down')]){
 el.addEventListener('pointerdown',pointerStart);el.addEventListener('pointermove',pointerMove);
 for(let event of ['pointerup','pointercancel','lostpointercapture'])el.addEventListener(event,pointerEnd)
}

/* The Toy Patrol. The score is permanent. Noise and toy reactions live only in the current room. */
const citizens=[],pellets=[],navDecks=new Map();
const alarm={mode:true,heat:0,level:0,quiet:0,truce:0,shields:3,grace:0,seen:0,push:V(),plan:0,spent:0,burst:0,flash:0,face:0,max:0,nextShot:0,hitAt:-9,after:0};
function liveModel(t,i){
 if(t==='saucer'||t==='rex')return buildPatrol(t,i);
 let raw=buildToy(t,i),root=new T.Group();
 function part(x,y,z,fn){
  const g=new T.Group();for(let m of raw.children.slice())if(fn(m,m.position)){
   g.add(m);m.position.x-=x;m.position.y-=y;m.position.z-=z
  }
  const chunk=batch(g);root.add(chunk);chunk.position.set(x,y,z);return chunk
 }
 if(t==='bot'){
   let key=part(0,1.78,0,(m,p)=>p.y>1.73),arms=[],feet=[];
   for(let s of [-1,1]){
    arms.push(part(s*.484,.884,0,(m,p)=>m.isGroup&&p.x*s>0));
    feet.push(part(s*.26,.38,0,(m,p)=>p.y<.36&&p.x*s>0));
   }
   root.userData.pose=(t,walk,hunt,attack)=>{
    key.rotation.y=t*1.16;let swing=sin(t*10)*walk;
    for(let j=0;j<2;j++){
     let s=j*2-1;
     feet[j].rotation.x=.63*s*swing;feet[j].position.y=.38+max(0,-s*swing)*.14;
     arms[j].rotation.x=-.14+s*.61*swing-(hunt?.48:0)-attack*1.1;
     arms[j].rotation.z=s*(attack*.23+sin(t*2)*.09)
    }
   }
 }else{
  let wings=[-1,1].map(s=>part(.52*s,.65,0,(m,p)=>p.x*s>.60&&p.y<.64));
  root.userData.pose=(t,w,h,a)=>wings.forEach((b,j)=>b.rotation.z=(j?1:-1)*(.34+(.18+w*.42+a*.54)*sin(t*(h?16:8))))
 }
 root.add(batch(raw));return root
}
const signMaterial=[0xffac28,0xff4b4c,0x1cb8c2].map((c,i)=>new T.SpriteMaterial({map:tex(96,112,(g,w,h)=>{
 g.lineWidth=6;g.strokeStyle='#162942';g.fillStyle='#'+c.toString(16);
 g.beginPath();g.moveTo(39,84);g.lineTo(22,79);g.bezierCurveTo(-13,56,9,5,47,5);g.bezierCurveTo(100,3,108,74,60,84);g.lineTo(46,105);g.closePath();g.stroke();g.fill();
 g.fillStyle='#fffbe4';g.textAlign='center';g.font='1000 69px sans-serif';g.lineWidth=4;g.strokeText(i===2?'?':'!',48,71);g.fillText(i===2?'?':'!',48,71)
}),transparent:true,depthWrite:false}));
const navW=301,navN=navW*273,navCell=(x,z)=>clamp(Math.round(x)+150,0,300)+navW*clamp(Math.round(z)+46,0,272),cellX=i=>i%navW-150,cellZ=i=>(i/navW|0)-46;
function deckGrid(y,wide){
 const id=y*2+Number(wide);if(navDecks.has(id))return navDecks.get(id);
 let mask=new Uint8Array(navN),cells=[],cost=new Int32Array(navN),route=new Int32Array(navN),queue=new Int32Array(navN),pad=wide?1:.65;
 for(let i=0;i<navN;i++){
  let x=cellX(i),z=cellZ(i);if(abs(x)>148||z>224||z< -44)continue;
  if(y>0&&(abs(x)>38||abs(z)>44))continue;
  if(y===0&&(z>74||z< -43&&abs(x)>40))continue;
  if(y===-48&&z<48)continue;
  if(y>0&&(abs(floorAt(x,y+.08,z)-y)>.13||abs(floorAt(x+.55,y+.08,z)-y)>.13||abs(floorAt(x-.55,y+.08,z)-y)>.13||abs(floorAt(x,y+.08,z+(y===8?.36:.55))-y)>.13||abs(floorAt(x,y+.08,z-(y===8?.36:.55))-y)>.13))continue;
  if(nearbySurfaces(x,z).some(o=>o.y1<y+(wide?2.54:1.84)&&o.y2>y+.17&&inside(o,x,z,pad)))continue;
  mask[i]=1;cells.push(i)
 }
 function nearest(x,z){
   const idx=navCell(x,z);if(mask[idx])return idx;
   let best=Infinity,ans=0;
   for(let j of cells){let d=(cellX(j)-x)**2+(cellZ(j)-z)**2;if(d<best){best=d;ans=j}}
   return ans
 }
 const grid={mask,cells,cost,route,nearest,last:-1,solve(x,z){
  const target=nearest(x,z);if(this.last===target)return;
  this.last=target;cost.fill(-1);route.fill(-1);let head=0,tail=1;queue[0]=target;cost[target]=0;
  while(head<tail){
   let at=queue[head++];for(let k of [1,-1,navW,-navW]){
    let n=at+k;if(!mask[n]||cost[n]!==-1)continue;
    queue[tail++]=n;cost[n]=cost[at]+1;route[n]=at
   }
  }
 }};
 navDecks.set(id,grid);return grid
}
function clearLine(a,b){let d=V().subVectors(b,a),m=d.length();return m<.08||roomHit(a,d.normalize(),m,null,true)>m-.13}
function addPatrol(){
 for(let v of [['bot',-3.38,0,20.5,.57],['duck',2.53,0,23.6,-.63],['rex',3.6,0,16.4,-.46],['rex',-24,0,11,.54],['rex',18.5,0,-5,-.88],['saucer',-5.1,5.3,10.6,.23],['saucer',15,18,-26,-.4],['saucer',-28,20,1,1]])toy(...v);
 for(const o of toys)if(['bot','duck','rex','saucer'].includes(o.type)){
   const ufo=o.type==='saucer',map=ufo?null:deckGrid(o.source.y,o.type==='rex');
   const marker=new T.Sprite(signMaterial[0]);scene.add(marker);marker.visible=false;
   o.brain={map,marker,id:citizens.length,fly:ufo,duck:o.type==='duck',rex:o.type==='rex',point:V(),locked:V(),dashDir:V(),idleFacing:o.angle};
   if(map&&map.cells.length&&!map.mask[navCell(o.source.x,o.source.z)]){
    let j=map.nearest(o.source.x,o.source.z);o.source.x=cellX(j);o.source.z=cellZ(j);o.home.copy(o.source);o.obj.position.copy(o.home)
   }
   citizens.push(o);freshBrain(o)
 }
}
function freshBrain(o){
 let b=o.brain;
 Object.assign(b,{hunting:false,charge:0,rest:.5+Math.random(),markerWait:0,walk:0,step:0,think:random(.95,2.85),dash:0,sight:false,wait:0,stuck:0,avoid:0});
 b.point.copy(o.home);b.marker.visible=false;
}
function noise(amount){
 if(active||!alarm.mode||alarm.truce>0||alarm.after>0)return;
 if(time>alarm.burst){alarm.burst=time+.34;alarm.spent=0}
 let inc=min(amount,46-alarm.spent);alarm.spent+=inc;
 alarm.heat=clamp(alarm.heat+inc,0,100);alarm.quiet=0
}
function disturbance(o,g){
 if(o.brain){
   let b=o.brain;
   if(b.hunting&&g>=-1){setStat('defend',1);if(o.type==='saucer')setStat('groundedUfo',1);if(g===2)setStat('bubbleCop',1)}
   b.hunting=false;b.marker.visible=false;b.dash=0;b.charge=0;alarm.plan=min(alarm.plan,.22)
 }
 if(g===-3){noise(1.55);return}
 if(g===-1&&!ride){noise(1.1);return}
 noise(o.brain?13:o.h>=7?10:o.type==='target'||o.type==='balloon'?3.8:6.6);
 if(!active&&g>=0&&o.type==='rocket'&&night)discover(6);
 if(!active&&g===2&&o.type==='duck')discover(7);
}
function settle(partyTime=false){
 if(partyTime&&alarm.level>0)setStat('danceTruce',1);
 Object.assign(alarm,{heat:0,level:0,quiet:0,shields:3,seen:0,grace:0,plan:0,max:0,flash:0,after:0});
 alarm.push.set(0,0,0);
 for(let o of citizens){let b=o.brain;b.marker.visible=false;b.dash=0;b.hunting=false;b.charge=0;b.sight=false;b.think=0}
 for(let s of pellets)scene.remove(s.obj);pellets.length=0
}
function defensePlan(){
 const prey=fakeTarget();let tier=time<smokeUntil?0:alarm.level,goal=prey.clone();goal.y+=.94;
 let eligible=[];
 for(let o of citizens){
   let b=o.brain,p=o.obj.position,h=abs(p.y-prey.y),d=p.distanceTo(prey);
   b.sight=false;
   if(o.state||!tier){b.hunting=false;continue}
   if(d>81||b.fly&&tier<2||b.rex&&tier<2||!b.fly&&(h>12||b.rex&&h>2.9))continue;
   b.sight=d<39&&clearLine(o.center,goal);
   if(!b.fly)b.map.solve(prey.x,prey.z);
   let cost=b.fly?d:b.map.cost[navCell(p.x,p.z)];
   if(!b.fly&&(cost<0||h>4&&!b.sight))continue;
   let priority=(b.rex?7:b.fly?9:0)+(b.hunting?5:0)+(b.sight?5:0);
   eligible.push({o,rank:(.42*cost+.58*d)-priority})
 }
 eligible.sort((a,b)=>a.rank-b.rank);
 let squad=new Set(eligible.slice(0,[0,3,5,7][tier]).map(r=>r.o));
 if(tier>=2)for(let k of ['saucer','rex']){let r=eligible.find(r=>r.o.type===k);if(r&&r.rank<60)squad.add(r.o)}
 let visible=0;
 for(let o of citizens){
  let b=o.brain,awake=squad.has(o);
  if(awake&&!b.hunting){b.rest=.75+Math.random()*.65;b.charge=b.dash=0}
  if(!awake){if(b.hunting)b.think=0;b.charge=b.dash=0}
  b.hunting=awake;
  if(awake&&b.sight)visible++;
 }
 alarm.seen=visible;alarm.plan=.29
}
function alertStep(dt){
 let a=alarm;a.quiet+=dt;a.grace-=dt;a.truce-=dt;a.plan-=dt;a.flash-=dt;a.after-=dt;
 if(a.heat>0&&a.quiet>2.4)a.heat=max(0,a.heat-dt*(a.seen?4.1:10));
 let next=a.level;
 if(a.heat>=82)next=3;else if(a.heat>=54)next=max(next,2);else if(a.heat>=23)next=max(next,1);
 if(a.heat<=.01)next=0;else if(a.heat<40&&next>=2)next=1;else if(a.heat<69&&next===3)next=2;
 if(next!==a.level){
  if(next>a.level){
   toast(['','Toy patrol!','Reinforcements!','All toys on deck!'][next],['','Run or hide to cool down','Watch for wind-up jaws and flying saucers','Dodge the crossfire'][next],3,1.7);
   setStat('wanted',next,true);sfx('alarm');a.max=max(a.max,next)
  }else if(next===0){
   let escaped=a.max;a.max=0;
   if(escaped>=1)setStat('escape',1);
   toast('All clear!','The toys are playing again',3,1.5);sfx('star');a.shields=3
  }
  a.level=next;a.plan=0
 }
 if(a.level===0&&pellets.length){for(let s of pellets)scene.remove(s.obj);pellets.length=0}
 if(a.level>0&&a.shields<3&&time-a.hitAt>8.5){a.shields++;a.hitAt=time;sfx('button')}
 if(a.plan<=0&&(a.level||citizens.some(o=>o.brain.hunting)))defensePlan()
}
function pickDestination(o){
 const b=o.brain,p=o.obj.position,y=o.home.y;
 if(b.fly){
   b.point.set(clamp(o.home.x+random(-12,12),-145,145),clamp(y+random(-4.2,4.3),y<0?-45:3.6,37),clamp(o.home.z+random(-13,13),-41,218));
   b.think=random(3.3,7.4);return
 }
 if(!b.map.cells.length)return;
 if(Math.random()<.22){b.point.copy(p);b.think=random(.8,2.5);return}
 for(let i=0;i<14;i++){
   let radius=random(2,11),a=random(-pi,pi);
   let j=navCell(o.home.x+sin(a)*radius,o.home.z+cos(a)*radius);
   if(!b.map.mask[j])continue;
   let dest=V(cellX(j),y+1,cellZ(j));
   if(clearLine(o.center,dest)){b.point.copy(dest);b.think=random(3.2,8.3);return}
 }
 b.point.copy(o.home);b.think=2
}
const pelletGeo=new T.SphereGeometry(1,10,7),ammoMat=[flat(0xff486d),new T.MeshPhongMaterial({color:0x37efff,transparent:true,opacity:.8,specular:0xffffff,shininess:45}),flat(0xff9df4)],ammoHalo=new T.TorusGeometry(1,.14,5,13),ammoBand=flat(white);
function retaliate(o){
 const b=o.brain,dir=V().subVectors(b.locked,o.center).normalize();
 if(b.rex){
   b.dash=.51;b.dashDir.copy(dir).setY(0).normalize();sfx('roar');return
 }
 let kind=b.fly?2:b.duck?1:0;
 const muzzle=o.center.clone();if(b.fly&&o.obj.userData.muzzle)o.obj.userData.muzzle.getWorldPosition(muzzle);
 else muzzle.addScaledVector(dir,.54);
 if(!clearLine(o.center,muzzle))return;
 const shot=mesh(scene,pelletGeo,ammoMat[kind]);shot.position.copy(muzzle);
 let ring=mesh(shot,ammoHalo,ammoBand);ring.rotation.x=.94;
 let r=b.duck?.39:b.fly?.226:.219;shot.scale.setScalar(r);shot.quaternion.setFromUnitVectors(forward,dir);
 pellets.push({obj:shot,dir:V().subVectors(b.locked,muzzle).normalize(),speed:[14.4,10.9,19.3][kind],life:2.48,kind,r});
 spark(muzzle,5,kind===2?purple:kind===1?aqua:hot,3);sfx(b.duck?'quack':'pew')
}
function tagged(dir,kind){
 if(alarm.grace>0||time<shadowUntil||time<smokeUntil||!alarm.level||active)return;
 let a=alarm;
 if(catReady&&stickerCount()===8&&!stats.catOff&&!ride){catReady=false;a.grace=2.15;spark(catBuddy.position,23,aqua,6);sfx('star');toast('Jet Cat blocked it!', '',3,1.3);return}
 a.shields--;a.hitAt=time;a.grace=2.85;a.flash=.48;a.face=atan2(-dir.x,dir.z)-yaw;
 a.push.copy(dir).setY(0).normalize().multiplyScalar(14);shake=.162;
 spark(player.clone().addScaledVector(up,1.2),21,hot,7);sfx('tag');
 if(ride?.i!==0)vel.y=kind===1?9:5;
 if(a.shields<=0){
  settle();player.z>46?hallSpawn():warp();a.after=4.5;clearInput();flash=0;
  toast('Tagged out!','Back at spawn • Score kept',5,2.55);
  for(let o of citizens){if(!o.state&&o.obj.position.distanceTo(player)<12){o.obj.position.copy(o.home);freshBrain(o)}}
 }else if(a.shields===1)toast('One shield left!','Take cover to recharge',3,1.3)
}
function updateWatch(dt){
 alertStep(dt);
 for(let i=pellets.length-1;i>=0;i--){
  let s=pellets[i],pos=s.obj.position,len=s.speed*dt;
  s.life-=dt;let end=roomHit(pos,s.dir,len+.02,null,true);
  pos.addScaledVector(s.dir,min(len,end));s.obj.rotateZ(dt*7.5);
  let hit=pos.distanceToSquared(v2.copy(player).addScaledVector(up,ride?1.12:.94))<(ride?1.25:.8+s.r)**2;
  const fooled=decoy&&pos.distanceToSquared(v2.copy(decoy).addScaledVector(up,.96))<1.32;
  if(end<=len||hit||fooled||s.life<=0){
    scene.remove(s.obj);pellets.splice(i,1);spark(pos,6,s.kind===1?aqua:hot,3);
    if(hit&&!fooled&&end>len){tagged(s.dir,s.kind);if(!alarm.level)break}
  }
 }
}
function moveToy(o,dt){
 const b=o.brain,p=o.obj.position,t=o.type;
 const prey=b.hunting?fakeTarget():player;
 const dx=prey.x-p.x,dz=prey.z-p.z,flatDist=hypot(dx,dz),dy=prey.y-o.home.y,d3=p.distanceTo(prey),hunting=b.hunting;
 const dance=party>0&&!hunting,curious=!dance&&!hunting&&!ride&&abs(dy)<2.4&&flatDist<5.5;
 const lookAt=V().copy(prey).addScaledVector(up,1.02);
 b.rest-=dt;b.think-=dt;b.wait-=dt;b.avoid-=dt;
 let travel=0,facing=0,vx=0,vz=0,vy=0,turn=6.5;
 if(!hunting&&b.think<=0)pickDestination(o);
 let destX=b.point.x,destZ=b.point.z;
 if(hunting){
   const visible=d3<32&&clearLine(o.center,lookAt);
   const maxRange=b.rex?7.3:b.fly?20:b.duck?13:16;
   let close=visible&&d3<maxRange&&(!b.rex||abs(dy)<1.7);
   if(b.dash>0){
     b.dash-=dt;vx=b.dashDir.x*17;vz=b.dashDir.z*17;
     if(flatDist<2.04&&abs(dy)<2.14&&visible){if(!decoy)tagged(b.dashDir,3);else spark(decoy,7,purple);b.dash=0}
   }else{
    if(b.charge>0){
     b.charge+=dt/(b.rex?.9:b.fly?.89:b.duck?.77:.68);
     if(b.charge<.51)b.locked.copy(lookAt);
     if(b.charge>=1){
       if(clearLine(o.center,b.locked))retaliate(o);
       b.charge=0;b.rest=random(1.2,2.6)+(b.fly?.15:0)
     }
    }else if(close&&b.rest<=0&&time>=alarm.nextShot&&alarm.grace<1.6){
      b.charge=.001;b.locked.copy(lookAt);alarm.nextShot=time+(alarm.level===3?.45:.65)
    }
    if(!close||b.charge===0&&flatDist>maxRange*.63){
     destX=prey.x;destZ=prey.z;
     if(!visible&&!b.fly){
      const cell=navCell(p.x,p.z),follow=b.map.route[cell];if(follow>=0){destX=cellX(follow);destZ=cellZ(follow)}
     }
     let len=hypot(destX-p.x,destZ-p.z)||1;
     let speed=(b.rex?6.7:b.fly?10:b.duck?4.85:5.8)+alarm.level*.75;
     if(!b.charge&&(!visible||flatDist>maxRange*.5)){vx=(destX-p.x)/len*speed;vz=(destZ-p.z)/len*speed}
    }else if(b.charge===0&&!b.rex){
      let s=sin(time*1.73+b.id)*2,dist=max(flatDist,.15);
      vx=-dz/dist*s;vz=dx/dist*s;
      if(flatDist<3.4){vx-=3*dx/dist;vz-=3*dz/dist}
    }
   }
   if(b.fly)vy=clamp((max(prey.y<0?-45:3,prey.y+3.95+sin(time*1.9+b.id))-p.y)*2,-8.6,8.6);
   facing=b.charge>0?atan2(b.locked.x-p.x,b.locked.z-p.z):atan2(dx,dz);
   if(!visible&&!b.fly&&vx*vx+vz*vz>1)facing=atan2(vx,vz);
   turn=10
 }else if(dance){
   facing=atan2(dx,dz)+.57*sin(time*6+o.phase);
   if(b.fly)vy=sin(time*5)*1.9
 }else if(curious){
   facing=atan2(dx,dz);if(flatDist<1.9){vx=-dx*1.7;vz=-dz*1.7}
 }else{
   let rx=destX-p.x,rz=destZ-p.z,len=hypot(rx,rz);
   let speed=b.duck?1.6:b.rex?2.42:b.fly?3.25:2.05;
   if(len>.39&&b.wait<=0){
    vx=rx/len*speed;vz=rz/len*speed;facing=atan2(rx,rz);
   }else{facing=o.obj.rotation.y+.18*sin(time*4+o.phase);if(len<.39&&b.wait<=0){b.wait=random(.32,1.82);b.think=b.wait}}
   if(b.fly)vy=clamp(b.point.y-p.y,-1.98,1.98)
 }
 if(b.dash<=0&&b.charge===0){
  for(let other of citizens){
    if(o===other||other.state)continue;
    let q=other.obj.position,x=p.x-q.x,z=p.z-q.z,r=o.r+other.r+.21;if(abs(q.y-p.y)>1.9||abs(x)>r||abs(z)>r)continue;
    let l=hypot(x,z)||1;if(l<r){vx+=x/l*(r-l)*2.7;vz+=z/l*(r-l)*2.7}
  }
 }
 if(!b.fly&&b.dash<=0&&!dance){
   const avoid=(q,r)=>{
    let x=p.x-q.x,z=p.z-q.z,d2=x*x+z*z;
    if(d2>=r*r||d2<=.00001)return;
    let d=sqrt(d2),k=(r-d)*(hunting?2.3:4.4)/d;
    vx+=x*k;vz+=z*k
   };
   for(const a of toys){
    if(a.brain||a.state!==0||a.h>6||a.type==='pencil'||a.type==='domino')continue;
    const q=a.obj.position;
    if(abs(p.x-q.x)>3.5||abs(p.z-q.z)>3.5||abs(p.y-q.y)>1)continue;
    avoid(q,a.r+o.r*.8)
   }
   for(const r of rides)if(ride!==r&&abs(r.obj.position.y-p.y)<1.2)avoid(r.obj.position,(r.i===0?1.78:1.2)+o.r*.89)
 }
 let len=hypot(vx,vz),beforeX=p.x,beforeZ=p.z;
 if(b.fly){
  const free=(x,y,z)=>!nearbySurfaces(x,z).some(s=>inside(s,x,z,1.14)&&s.y1<y+1.54&&s.y2>y-.52);
  let nx=clamp(p.x+vx*dt,-148,148),nz=clamp(p.z+vz*dt,-44,224);
  if(free(nx,p.y,p.z))p.x=nx;else if(abs(vx)>.4)b.avoid=.63;
  if(free(p.x,p.y,nz))p.z=nz;else if(abs(vz)>.4)b.avoid=.63;
  if(b.avoid>0){vy=8;if(!hunting)b.think=min(b.think,.31)}
  const ny=clamp(p.y+vy*dt,-46.85,42.6);if(free(p.x,ny,p.z))p.y=ny;
  p.y+=dt*.42*cos(time*2.55+o.phase)
 }else{
  let nx=p.x+vx*dt,nz=p.z+vz*dt;
  if(b.map.mask[navCell(nx,p.z)])p.x=nx;
  if(b.map.mask[navCell(p.x,nz)])p.z=nz;
 }
 travel=hypot(p.x-beforeX,p.z-beforeZ);
 b.stuck=len>.9&&travel<.35*dt?b.stuck+dt:0;
 if(b.stuck>.33){b.think=0;b.wait=0;b.stuck=0}
 b.step+=travel*3.78;
 b.walk=mix(b.walk,dance?1:min(1,travel/max(.00001,dt*2)),1-Math.exp(-dt*14));
 const gait=b.step+o.phase,rate=dance?8:1;
 if(!b.fly){
   p.y=o.home.y+(dance?.36*abs(sin(time*6+o.phase)):(b.duck?.079:.064)*abs(sin(gait))*b.walk);
 }
 let r=o.obj.rotation;
 r.y+=delta(facing-r.y)*(1-Math.exp(-dt*turn));
 r.x=(b.charge>0?-.22*sin(pi*b.charge):b.dash>0?.22:0)+(curious?.078*sin(time*5):0);
 r.z=(b.duck?.155:b.rex?.035:.067)*sin(gait)*b.walk+sin(time*2.8+o.phase)*.024+(dance?.25*sin(time*rate+o.phase):0);
 if(curious&&!b.duck)r.z+=.14;
 if(b.fly)r.z+=.06*sin(time*2);
 o.obj.userData.pose(time+o.phase,b.walk,hunting,b.charge);
 const sign=b.marker,charge=b.charge>0||b.dash>0;
 sign.visible=(hunting&&d3<37||curious&&time%8<1.1)&&!(d3<1.2);
 if(sign.visible){
  sign.material=signMaterial[hunting?charge?1:0:2];let size=(charge?1.02+.21*sin(23*time):.73)*clamp((d3+5)/13,.88,2.1);
  sign.scale.set(size,size*1.16,1);sign.position.copy(p);sign.position.y+=o.h+.22+size*.55+.07*sin(time*5+b.id)
 }
}
function patrolHud(){
 let a=alarm,mode=time<smokeUntil?'Concealed':decoy?'Decoy active':a.truce>0?'Dance break':a.level===0?'Noise':a.seen?'Pursuit '+a.level:'Hiding';
 $('alarm').hidden=active||!a.mode||a.heat<.02&&a.truce<=0;
 if(!$('alarm').hidden){
  $('alertName').textContent=mode+(a.truce>0?' '+Math.ceil(a.truce)+'s':'');
  $('heatFill').style.width=(a.truce>0?a.truce/24*100:a.heat)+'%';
  $('heatFill').style.background=a.level===3?'var(--tm-antenna)':a.level===2?'#ff9c34':a.level===1?'var(--tm-star)':'var(--tm-visor)';
  $('hearts').hidden=!a.level;
  Array.from($('hearts').children).forEach((e,i)=>e.style.opacity=i>=a.shields?.21:1)
 }
 $('sting').style.opacity=clamp(a.flash*1.8,0,.79)
}

const finds=[
 ['The cheese thief','Follow the crumbs under the bed.','Peek inside',-36,0,-18,5.5],
 ['Tiny Town Express','Look for tracks on the toy chest.','Blow whistle',-25,7,41,10.2],
 ['Sunken treasure','Who lives in the water on the bookcase?','Feed the fish',33.5,24,-41,5.6],
 ['Operation Cookie','Look for a plan pinned up near the door.','Read the plan',-5.8,0,45,5.9],
 ['Frequent flyer','Use the binoculars on the windowsill.','Binoculars',0,8,-44.5,12.8],
 ['Jet Cat','Find the game on the computer keyboard.','Play Jet Cat',27.32,13.4,-16.65,5.4],
 ['Moon mission','Launch a model rocket after dark.'],
 ['Bubble bath','A rubber duck could use some soap.']
];
const stickerArt=[
 '<path fill="#ffc728" d="M3 11 18 4l4 7v9H3z"/><path d="M3 11h19"/><path d="M7 15h1m6 1h2M15 8h1"/>',
 '<path fill="#fa5743" d="M1 17V9h11V4h9v13Z"/><path d="M6 8V5M4 4h4m2-1h13m-7 5h2"/><circle fill="white" cx="6" cy="18" r="3"/><circle fill="white" cx="17" cy="18" r="3"/>',
 '<path d="M8 12Q16 1 23 12 17 22 8 13L2 18 3 6z" fill="#ff9643"/><path d="M17 11h1"/><circle cx="14" cy="4" r="1.2" fill="#fff"/>',
 '<path d="M2 4 9 2l6 3 7-2v17l-7 2-6-3-7 2Z" fill="#ffda8e"/><path d="m13 9 5 5m0-5-5 5M6 12h1" stroke="#b4294e"/>',
 '<path d="M10 17C-2 6 7 2 12 2s14 4 2 15" fill="#ff614a"/><path d="M12 3v11" stroke="#ffdd33"/><path d="M9 17h6v5H9Z" fill="#ffbd49"/>',
 '<path fill="#ffefca" d="M3 4 9 8h6l6-4v12q-2 7-17 2Z"/><path d="M8 12v2m8-2v2m-5 2h2"/>',
 '<path fill="#ca89fa" d="M5 15Q10 2 21 3 21 14 9 19z"/><circle cx="15" cy="9" r="2" fill="white"/><path d="m6 18-4 4M2 17l2-2m5 7 2-2"/>',
 '<path fill="#ffda37" d="M7 12A5 5 0 1 1 16 11L22 9q0 12-10 12t-9-8z"/><path d="M2 10h5m3-3v.4"/><circle cx="20" cy="4" r="2" fill="#4dfaff"/>'
];
function sticker(i){
 return '<svg class="sticker" viewBox="0 0 24 24" stroke="var(--tm-midnight)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" fill="none">'+stickerArt[i]+'</svg>'
}
const found=i=>!!((stats.stickers||0)&1<<i),stickerCount=()=>finds.filter((_,i)=>found(i)).length;
let peek=null,lastScenery=0,catBuddy=null,catCrown=null,catHalo=null,catTrail=0,catReady=true;
function initSecrets(){
 setupAmbience();
 let cat=new T.Group(),face=new T.Group();cat.add(face);
 let pattern=['0110000000000110','0121000000001210','0122111111112210','0111111111111110','1111111111111111','1114411111144111','1114411111144111','1121111331111211','1111144444411111','1111142222411111','0111114444111110','0011111111111100','0000333333330000','0003222222223000','0000111111110000','0000441441440000'];
 pattern.forEach((row,j)=>[...row].forEach((n,k)=>{
  if(n==='0')return;
  let w=j<12?.48:.28;
  cube(face,(k-7.5)*.059,(8-j)*.059,0,.06,.06,w,[0,0xfff5c4,0xff7761,0xff3621,ink][n])
 }));
 for(let s of [-1,1]){
  cube(cat,.286*s,-.263,-.163,.141,.235,.25,blue);
  cube(cat,.286*s,-.46,-.163,.095,.167,.112,flat(0x37fff0));
 }
 catBuddy=batch(cat);catBuddy.visible=false;scene.add(catBuddy);
 let crown=new T.Group();cube(crown,0,.52,0,.47,.095,.35,yellow);
 for(let j=-1;j<=1;j++)cube(crown,j*.178,.62,0,.106,.107+(1-abs(j))*.11,.31,0xffcd31);
 catCrown=batch(crown);catBuddy.add(catCrown);
 catHalo=mesh(catBuddy,orbGeo,new T.MeshBasicMaterial({color:0x47fff4,transparent:true,opacity:.18,depthWrite:false}));catHalo.scale.setScalar(.76)
}
function companion(dt){
 catBuddy.visible=stickerCount()>=4&&!stats.catOff&&!ride&&!peek&&camLen>2.45&&hero.visible;
 if(!catBuddy.visible)return;
 let q=V(player.x-1.12*cos(yaw)-.33*sin(yaw),player.y+1.48+.13*sin(time*4.8),player.z-1.12*sin(yaw)+.33*cos(yaw));
 if(!clearLine(q,v3.copy(player).addScaledVector(up,1.12))){catBuddy.visible=false;return}
 if(q.distanceToSquared(catBuddy.position)>36)catBuddy.position.copy(q);
 catBuddy.position.lerp(q,1-Math.exp(-12*dt));
 catBuddy.rotation.set(-.12,-yaw+.32*sin(time*2),sin(time*3.6)*.1,'YXZ');
 catCrown.visible=stickerCount()===8;catHalo.visible=catCrown.visible&&catReady&&alarm.level>0;
 if(time>catTrail&&walk>.3){catTrail=time+.145;spark(catBuddy.position,1,aqua,.3)}
}
function clueNear(){
 if(active||ride||peek)return;
 for(let i=0;i<6;i++){
  let [,,name,x,y,z,radius]=finds[i];
  if(abs(player.y-y)>2.4||hypot(player.x-x,player.z-z)>radius)continue;
  if(i===1&&(player.z<36.8||player.z>45)||i===4&&player.z>-42.8)continue;
  return {egg:i,name}
 }
}
function discover(i){
 let fresh=!found(i);
 if(fresh){
  stats.stickers=(stats.stickers||0)|(1<<i);point(300,false);sfx('win');save();
  let n=stickerCount();
  if(i>=6)toast(finds[i][0]+'!',n===8?'Jet Cat earned a shield!':n===4?'Jet Cat will follow you':n+' of 8 stickers  +300',4,2.5)
 }
 if(i===6){fireworks=11;return}
 if(i===7){sfx('quack');return}
 if(i===5){clearInput();paused=true;$('hud').hidden=true;jetCat.open();return}
 if(i===1){makeDetails.whistle?.();sfx('whistle')}
 if(i===2){makeDetails.feed?.();sfx('splash')}
 if(i===0)sfx('mouse');
 if(i===3||i===4)sfx('button');
 clearInput();peek={idx:i,begin:time,angle:0,tilt:0};$('hud').hidden=true;$('viewer').hidden=false;
 $('sceneTitle').innerHTML=sticker(i)+'<span>'+finds[i][0]+'<small>'+(fresh?'New sticker!  '+stickerCount()+' / 8':i===4?'Drag to look around':'Sticker collected')+'</small></span>';
 hero.visible=false;catBuddy.visible=false;pool.visible=false;
 for(let f of [...pellets,...shots,...beams])f.obj.visible=false;
 for(let o of citizens){o.obj.visible=false;o.brain.marker.visible=false}
}
function inspect(dt){
 let i=peek.idx,sec=time-peek.begin;
 let perspective=clamp((i===1?1.67:i===2?1.59:1.43)/camera.aspect,1,4.55);
 const aim=V(),cam=camera.position;
 let fov=44;
 switch(i){
 case 0:
   cam.set(-31.9,1.93,-14.04);aim.set(-36.4,.73,-17.9);fov=48;break;
 case 1:
   cam.set(-25+1.5*sin(sec*.45),13.8,29.4);aim.set(-25,7.65,41);fov=56;break;
 case 2:
   cam.set(33.6+sin(sec)*.6,25.83,-36.8);aim.set(33.5,25.63,-43);fov=39;break;
 case 3:
   cam.set(-5.8,3.45,39.5);aim.set(-5.8,3.45,45.6);fov=53;break;
 case 4:{
   let d=makeRoom.airDuck;cam.set(.06,12.4,-45.5);
   aim.copy(d);let t=clamp((sec-1.42)*.64,0,1);t=t*t*(3-2*t);
   if(peek.manual)t=0;
   aim.y-=t*1.2;
   fov=53-t*40;break
 }
 }
 if(i===4&&camera.aspect<1)perspective=min(2.28,perspective);
 camera.fov=clamp(2*180/pi*Math.atan(Math.tan(fov*pi/360)*perspective),9,138);
 camera.updateProjectionMatrix();camera.lookAt(aim);
 if(i===4){camera.rotation.reorder('YXZ');camera.rotation.y-=peek.angle;camera.rotation.x+=peek.tilt}
 camera.updateMatrixWorld()
}
function exitView(){
 if(!peek)return;
 peek=null;viewPtr=null;pool.visible=true;
 for(let f of [...pellets,...shots,...beams])f.obj.visible=true;
 for(let o of citizens)o.obj.visible=o.state!==2;
 clearInput();$('viewer').hidden=true;$('hud').hidden=false;resize();
 cameraStep(0,true);alarm.grace=max(alarm.grace,.65);lastFrame=performance.now();
 if(stickerCount()>=4&&!stats.metCat){stats.metCat=1;toast('Jet Cat joined you!','A new friend from the arcade',4,2.3)}
}
let viewPtr=null;
$('viewer').onpointerdown=e=>{if(e.target.closest('button'))return;viewPtr={x:e.clientX,y:e.clientY};$('viewer').setPointerCapture(e.pointerId)};
$('viewer').onpointermove=e=>{if(!viewPtr||!peek||peek.idx!==4)return;
 peek.manual=true;peek.angle=clamp(peek.angle+(e.clientX-viewPtr.x)*.004,-1.35,1.35);peek.tilt=clamp(peek.tilt-(e.clientY-viewPtr.y)*.004,-1.17,.92);
 viewPtr={x:e.clientX,y:e.clientY}
};
$('viewer').onpointerup=$('viewer').onpointercancel=()=>{viewPtr=null};
$('viewClose').onclick=exitView;
function secretsStep(dt){
 companion(dt);
 if(!alarm.level&&alarm.after<0)catReady=true
}
function scenery(dt){
 let diff=clamp(time-lastScenery,0,.1);lastScenery=time;
 if(peek)inspect(diff);
 makeRoom.outsideStep(time,diff);makeDetails.step(time,diff);updateAmbience(time)
}
function scrapbook(row){
 let n=stickerCount();
 let reward=n<4?'Find four stickers to meet Jet Cat.':n<8?'Jet Cat follows you. Collect all eight for a crown and a shield.':'Jet Cat blocks one hit per chase while following you on foot.';
 return '<h3>Secret stickers · '+n+' / 8</h3><p>'+reward+'</p>'+(n>=4?row('cat','Jet Cat',stats.catOff?'Tap to bring Jet Cat along':'Tap to let Jet Cat rest',sticker(5),!stats.catOff,'line'):'')+
 '<div class="grid scraps">'+finds.map(([name,hint],j)=>'<section class="card '+(found(j)?'won':'')+'">'+sticker(j)+'<div><strong>'+(found(j)?name:'Secret '+(j+1))+'</strong><small>'+hint+'</small></div></section>').join('')+'</div>'
}
let ambientLights,glowDust,clockLast=-10;
function setupAmbience(){
 const glow=tex(64,64,g=>{
   let f=g.createRadialGradient(32,32,0,32,32,32);f.addColorStop(0,'#fff');f.addColorStop(.15,'#ffffffae');f.addColorStop(.42,'#ffffff49');f.addColorStop(1,'#ffffff00');g.fillStyle=f;g.fillRect(0,0,64,64)
 });
 const lights=makeRoom.lights,geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.Float32BufferAttribute(lights.flatMap(p=>p.toArray()),3));
 geo.setAttribute('color',new T.Float32BufferAttribute(lights.flatMap((_,j)=>new T.Color([0xffac58,0xffe897,0xff6684,0x70cfff][j%4]).toArray()),3));
 const points=(g,n,vc)=>{
   let o=new T.Points(g,new T.PointsMaterial({size:n,transparent:true,opacity:.6,depthWrite:false,blending:T.AdditiveBlending,map:glow,vertexColors:vc}));scene.add(o);return o
 };
 ambientLights=points(geo,6,true);
 let dust=new T.BufferGeometry();dust.setAttribute('position',new T.BufferAttribute(new Float32Array(3*146),3).setUsage(T.DynamicDrawUsage));glowDust=points(dust,.23,false);glowDust.frustumCulled=false;
}
function updateAmbience(t){
 if(t-clockLast>.31){clockLast=t;makeRoom.tickClock()}
 ambientLights.visible=sample46().lamps.value>.001||party>0;ambientLights.material.opacity=party?.54+.42*sin(t*7):light46.lamps.value*(.58+.08*sin(t*2.7));
 let g=glowDust.geometry.attributes.position;
 for(let j=0;j<g.count;j++){
  const a=j*73.13;
  g.setXYZ(j,18.5*sin(a)+.67*cos(.71*t+a),15+12*sin(j*5.42)+.8*cos(.51*t+j),-26+18.4*cos(j*14.82)+1.4*cos(.44*t+2*a))
 }
 g.needsUpdate=true;glowDust.material.color.set(night?0xffde60:0xfffdd2);glowDust.material.opacity=night?.89:.62;glowDust.material.size=night?.34:.19
}

// The bedroom computer has one cartridge. All art is drawn on a 184-line pixel grid.
const jetCat=(()=>{
 const H=184,catX=42,night='#171737',lemon='#fff6a9',ice='#81fbff',pink='#ed6699';
 const {round,min,max,sin,cos,abs,random}=Math;
 const kitty=['0110000000000110','0121000000001210','0122111111112210','0111111111111110','1111111111111111','1114411111144111','1114411111144111','1121111331111211','1111144444411111','1111142222411111','0111114444111110','0011111111111100','0000333333330000','0003222222223000','0000111111110000','0000441441440000'];
 const ships=['00011000','00133100','01222210','12222221','33333333','00100100','01000010'],
       star=['0001000','0001000','0012100','1122211','0122210','0012100','0100010'],
       heart=['0110110','1211111','1111111','0111110','0011100','0001000'];
 const catInk=['#fff3c7','#ff7c69','#ff472f','#1e2446'],ufoInk=['#ffd444','#38ece9','#57a9f2'],goldInk=['#ffbe25','#fffbd2'];
 const glyph={
  A:'7e1111117e',B:'7f49494936',C:'3e41414122',D:'7f4141221c',E:'7f49494941',F:'7f09090901',
  G:'3e41415172',H:'7f0808087f',I:'41417f4141',J:'2040413f01',K:'7f08142241',L:'7f40404040',
  M:'7f020c027f',N:'7f0408107f',O:'3e4141413e',P:'7f09090906',Q:'3e4151215e',R:'7f09192946',
  S:'2649494932',T:'01017f0101',U:'3f4040403f',V:'1f2040201f',W:'7f2018207f',X:'6314081463',
  Y:'0304780403',Z:'6151494543',0:'3e5149453e',1:'00427f4000',2:'6249515146',3:'2249494936',
  4:'1814127f10',5:'2f49494931',6:'3e49494932',7:'0101710d03',8:'3649494936',9:'264949493e','+':'08083e0808'
 };
 for(const k in glyph)glyph[k]=glyph[k].match(/../g).map(s=>parseInt(s,16));
 let box,screen,g,quit,how,abort,frame,then,W,sky,mobile,phase,t,distance,y,vy,held,score,best,hp,cool,finished,nextGate,index,speed,chain,blink;
 let stars=[],things=[],dust=[];
 function rect(x,y,w,h,c){g.fillStyle=c;g.fillRect(round(x),round(y),w,h)}
 function text(s,x,y,size,color,align=0,bold=0){
  x=round(x-((s.length*6-1)*size+bold)*(1-align)*.5);
  for(let ch of s){
   if(glyph[ch])for(let j=0;j<5;j++)for(let k=0;k<7;k++)if(glyph[ch][j]>>k&1)
    rect(x+size*j,y+size*k,size+bold,size,Array.isArray(color)?color[k]:color);
   x+=size*6;
  }
 }
 function logo(s,Y){
  const size=min(4,Math.floor((W-21)/(s.length*6)));
  text(s,W/2+2,Y+4,size,night,0,2);text(s,W/2,Y+2,size,pink,0,1);
  text(s,W/2,Y,size,['#fffcdc','#fffcdc','#fff9bb','#fff9bb','#ffe679','#ffdb66','#ffba61'],0,1);
 }
 function spr(rows,colors,x,y,n=1){
  x=round(x-n*rows[0].length*.5);y=round(y-n*rows.length*.5);
  for(let j=0;j<rows.length;j++)for(let i=0;i<rows[j].length;i++){
   const k=+rows[j][i];if(k)rect(x+i*n,y+j*n,n,n,colors[k-1]);
  }
 }
 function cat(x,Y,n,thrust){
  const fire=thrust?4+round(2*sin(t*29)):2;
  for(let i=0;i<2;i++){
   const a=x+(i?1:-3)*n;
   rect(a,Y+8*n,2*n,fire*n,'#ff615b');rect(a,Y+8*n,n,(fire-1)*n,lemon);
  }
  const trail=round(sin(t*12)*n);
  rect(x-8*n,Y+5*n,6*n,n,'#ff4144');rect(x-10*n,Y+5*n+trail,3*n,n,'#fd8467');
  spr(kitty,catInk,x,Y,n);
  if(phase!==1&&(t+1.4)%3.1<.13){
   for(let j of [-5,3])rect(x+j*n,Y-3*n,n*2,n,catInk[0]);
  }
 }
 function ship(x,Y,n){
  spr(ships,ufoInk,x,Y,n);
  if(sin(x*.16+t*9)>0)rect(x-n,Y,n*2,n,'#fff9bc');
 }
 function burst(x,Y,c,n){
  for(let i=0;i<n;i++)dust.push({x,y:Y,dx:random()*83-52,dy:random()*78-39,c,life:.16+random()*.34});
 }
 function resize(){
  const bw=box.clientWidth-parseFloat(getComputedStyle(box).paddingLeft)-parseFloat(getComputedStyle(box).paddingRight),
    bh=box.clientHeight-parseFloat(getComputedStyle(box).paddingTop)-parseFloat(getComputedStyle(box).paddingBottom);
  const border=innerWidth<=537?10:16,availW=bw-border*2,availH=bh-border-56;
  W=round(min(368,max(213,H*availW/availH)));
  const scale=min(3.8,availW/W,availH/H);
  screen.width=W;screen.height=H;screen.style.width=round(W*scale)+'px';screen.style.height=round(H*scale)+'px';
  g=screen.getContext('2d',{alpha:false});g.imageSmoothingEnabled=false;
  sky=g.createLinearGradient(0,0,0,H);
  ['#161945','#203466','#304d88','#764399','#f484a1'].forEach((c,i)=>sky.addColorStop(i*.25,c));
 }
 function skybox(){
  rect(0,0,W,H,sky);
  for(let s of stars){
   const x=(s.x-distance*s.z%400+400)%400,c=sin(s.p+3.3*t)>.27?'#fffbd8':'#8fd7f0';
   rect(x,s.y,1,1,c);
   if(s.z>.41&&c==='#fffbd8'){rect(x-1,s.y,3,1,c);rect(x,s.y-1,1,3,c)}
  }
  // Crescent and blocky skyline on the far side of a receding grid.
  let moonX=phase!==1&&W<285?W+20:W-46;
  for(let j=-13;j<=13;j++){
   const r=round(Math.sqrt(169-j*j)),cut=j< -8?13:round(5-Math.sqrt(max(0,144-(j-4)**2)));
   if(cut>-r)rect(moonX-r,38+j,min(r*2,cut+r),1,'#f6c8e5');
  }
  for(let i=0;i<43;i++){
   const x=(i*10-distance*.095%430+430)%430-10,h=4+round(14*(.5+.5*sin(i*12.12)));
   rect(x,153-h,10,h,'#303474');if(i%4===1)rect(x+3,147-h,1,7,'#303474');
   for(let j=0;j<h-3;j+=4)rect(x+2,150-j,2,1,i%2?'#d782c6':'#6f92bf');
  }
  rect(0,153,W,31,'#383278');
  g.strokeStyle='#6e73bf';g.lineWidth=1;g.beginPath();
  for(let i=-19;i<=19;i++){g.moveTo(W/2+i*11,153);g.lineTo(W/2+i*28,185)}g.stroke();
  for(let j=0;j<7;j++)rect(0,153+(j+distance*.028%1)**2*.77,W,1,'#7886de');
  rect(0,152,W,1,'#ff90bf');
 }
 function card(x,Y,w,h,c){
  rect(x+3,Y,w-6,h,c);rect(x+1,Y+1,w-2,h-2,c);rect(x,Y+3,w,h-6,c);
 }
 function menu(){
  const x=round(W/2),start=phase===0;
  if(start){
   logo('JET CAT',17);
   text('BEST '+best,x,57,1,ice);
   cat(x,91+sin(t*4)*3,3,false);
   for(let side of [-1,1]){
    ship(x+side*W*.305,91+sin(3*t+side)*8,3);
    spr(star,goldInk,x+side*W*.354,60+side*6,1);
   }
  }else{
   rect(0,0,W,H,'#17173765');
   logo('CAT NAP',17);
   card(x-78,61,156,60,'#16183ee8');
   text('SCORE',x-36,70,1,ice);text('BEST',x+36,70,1,pink);
   text(String(score),x-36,83,2,lemon);text(String(max(score,best)),x+36,83,2,lemon);
   text(score>best?'NEW RECORD':'FLY AGAIN',x,106,1,score>best?lemon:ice);
  }
  const msg=mobile?(start?'TAP TO FLY':'TAP TO RETRY'):(start?'SPACE TO FLY':'SPACE TO RETRY'),w=msg.length*12+21;
  card(x-(w>>1),137,w,25,'#111333');card(x-(w>>1),134,w,25,'#138da7');card(x-(w>>1),132,w,23,'#71fff3');
  text(msg,x,137,2,night);
  text('DODGE UFOS   GRAB STARS',x,168,1,'#fff7b7');
 }
 function hud(){
  rect(0,0,W,19,'#101632cd');
  for(let i=0;i<3;i++)spr(heart,i<hp?['#ff527f','#fff6da']:['#394372','#536097'],10+i*17,10,2);
  text(String(score).padStart(4,'0'),W/2,3,2,lemon);
  text('BEST '+max(best,score),W-7,6,1,ice,-1);
  if(chain>=3&&blink>0)text('X'+min(4,1+Math.floor(chain/3)),catX+18,y-9,1,lemon,1);
 }
 function reset(){
  y=92;vy=0;held=false;score=0;best=stats.jetBest||0;hp=3;cool=0;distance=0;
  speed=69;chain=0;blink=0;things=[];dust=[];index=0;nextGate=145;
  for(let i=0;i<3;i++)things.push({x:59+i*17,y:85+i*8,kind:1});
 }
 function award(points){
  score+=points;if(score>(stats.jetBest||0))setStat('jetBest',score,true);
 }
 function game(dt){
  speed=min(132,69+distance*.011);
  distance+=speed*dt;cool-=dt;blink-=dt;
  vy=max(-112,min(112,vy+(held?-382:325)*dt));
  y+=vy*dt;
  if(y<32||y>159){y=y<32?32:159;vy=0}
  // Each wave reserves a clear route around a three-star trail.
  while(nextGate<distance+W+32){
   const lane=index<3?[0,2,1][index]:index%4===2?1:Math.floor(random()*3),mid=36+lane*60,
     blocked=lane===0?1:lane===2?1:(index%2?0:2);
   const pair=index%4===2||index>2&&index%3===0;
   for(let k=0;k<3;k++)if(k===blocked||pair&&k!==lane)
    things.push({x:nextGate,y:36+k*60,kind:0,wave:index*2+k,amp:k===1?min(17,6+index*.4):4});
   for(let j=-1;j<=1;j++)things.push({x:nextGate+j*18,y:mid+abs(j)*4,kind:j===0&&index%6===5?2:1});
   nextGate+=max(110,139-index*1.1);index++;
  }
  for(const o of things){
   let x=o.x-distance,Y=o.y+(o.kind===0?o.amp*sin(t*2.7+o.wave):2*sin(t*4+o.x*.084));
   if(x>W+14||x< -14)continue;
   if(o.kind===0){
    ship(x,Y,2);
    if(cool<=0){
     if(abs(x-catX)<12&&abs(Y-y)<10){
      hp--;chain=0;cool=1.6;burst(catX,y,'#fa6389',20);sfx('pop');o.done=true;
      if(!hp){finished=t;phase=2;held=false;screen.setAttribute('aria-label','Score '+score+'. Play again.');return}
     }
    }
    if(!o.passed&&x<catX-12){o.passed=true;award(5)}
   }else{
    if(o.kind===2)spr(heart,['#ff527f','#fff6da'],x,Y,2);else spr(star,goldInk,x,Y,1);
    if(abs(x-catX)<10&&abs(Y-y)<13){
     if(o.kind===2){hp=min(3,hp+1);award(35);sfx('win')}
     else {chain++;blink=.68;award(10*min(4,1+Math.floor(chain/3)));sfx('star')}
     burst(x,Y,lemon,9);o.done=true;
    }else if(!o.passed&&x<catX-10){o.passed=true;chain=0}
   }
  }
  things=things.filter(o=>!o.done&&o.x>distance-19);
  if(held&&random()<dt*45)dust.push({x:catX-3,y:y+10,dx:-speed,dy:18+random()*31,c:'#ffbf4c',life:.24});
  for(const p of dust){p.x+=p.dx*dt;p.y+=p.dy*dt;p.life-=dt;rect(p.x,p.y,2,2,p.c)}
  dust=dust.filter(p=>p.life>0);
  if(cool<=0||(t*14|0)%2)cat(catX,y,1,held);
  hud();
 }
 function tick(now){
  const dt=min(.042,max(0,(now-then)/1000));then=now;
  if(!document.hidden){
   t+=dt;skybox();
   if(phase===1)game(dt);else{distance+=dt*23;menu()}
  }
  frame=requestAnimationFrame(tick);
 }
 function press(){
  if(phase===2&&t-finished<.38)return;
  if(phase!==1){
   reset();phase=1;screen.setAttribute('aria-label','Flying. Hold to rise, release to dive.');vy=-71;
  }
  if(!held)sfx('jump');held=true;
 }
 function bind(o,event,fn,capture=false){o.addEventListener(event,fn,{capture,signal:abort.signal})}
 function keys(e){
  if(e.metaKey||e.ctrlKey||e.altKey)return;
  e.preventDefault();e.stopImmediatePropagation();
  const down=e.type==='keydown',k=e.code;
  if(e.repeat)return;
  if(k==='Escape'&&down)return close();
  if(k==='Tab'&&down)return (document.activeElement===quit?screen:quit).focus();
  if(['Space','ArrowUp','KeyW','Enter'].includes(k)){
   if(down&&document.activeElement===quit&&(k==='Enter'||k==='Space'))return close();
   if(down)press();else held=false;
  }
 }
 function open(){
  if(box)return;
  mobile=matchMedia('(pointer:coarse)').matches||document.body.classList.contains('touch');
  abort=new AbortController();
  box=document.createElement('div');box.id='jetArcade';box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');
  box.setAttribute('aria-label','Jet Cat arcade');
  box.innerHTML=`<style>
   #jetArcade{position:fixed;inset:0;z-index:40;display:grid;place-items:center;background:#09142ec9;padding:max(9px,env(safe-area-inset-top)) max(9px,env(safe-area-inset-right),env(safe-area-inset-left)) max(11px,env(safe-area-inset-bottom));touch-action:none;user-select:none}
   #jetArcade .crt{padding:12px 12px 0;background:var(--tm-cream);border:4px solid #171831;border-radius:23px;box-shadow:inset 0 4px var(--tm-cream),inset 0 -5px #dab99c,0 5px #171831}
   #jetArcade .glass{border-radius:10px;overflow:hidden;position:relative;box-shadow:0 0 0 5px #3a3252,0 -3px 0 6px #927580}
   #jetArcade canvas{display:block;image-rendering:pixelated;cursor:pointer;outline:none}
   #jetArcade .glass:after{content:"";position:absolute;inset:0;pointer-events:none;background:repeating-linear-gradient(#12183413 0 1px,transparent 1px 4px);box-shadow:inset 0 0 18px #120d4855}
   #jetArcade footer{height:52px;display:flex;align-items:center;gap:10px;color:#302846;font:800 clamp(12px,1.65vw,17px)/1.05 Nun,sans-serif}
   #jetArcade footer span{flex:1}
   #jetArcade footer i{width:10px;height:10px;border-radius:50%;box-shadow:0 0 0 2px #383451;background:#31eebb}
   #jetArcade button{font:normal 18px/1 Lilita,sans-serif;border:2px solid #282042;border-radius:10px;box-shadow:0 2px #282042;color:#171737;background:#ffb5a2;padding:6px 13px}
   @media(max-width:537px){#jetArcade .crt{padding:6px 6px 0;border-radius:17px}#jetArcade .glass{box-shadow:0 0 0 3px #3a3252}#jetArcade footer{gap:7px;padding:0 3px}#jetArcade button{font-size:16px}}
  </style><div class="crt"><div class="glass"><canvas tabindex="0" role="button" aria-label="Start Jet Cat"></canvas></div><footer><i></i><span></span><button type="button" aria-label="Exit Jet Cat">Exit</button></footer></div>`;
  document.body.append(box);screen=box.querySelector('canvas');quit=box.querySelector('button');how=box.querySelector('span');
  how.textContent=mobile?'Hold to rise • Release to dive':'Hold Space to rise • Release to dive';
  stars=Array.from({length:132},()=>({x:random()*400,y:random()*151,z:random()*.46+.04,p:random()*7}));
  phase=0;t=0;reset();resize();screen.focus({preventScroll:true});
  bind(window,'keydown',keys,true);bind(window,'keyup',keys,true);
  bind(window,'resize',resize);bind(window,'blur',()=>held=false);
  bind(box,'pointerdown',e=>{
   e.stopPropagation();if(e.target===quit||e.button!==0)return;
   e.preventDefault();screen.focus({preventScroll:true});box.setPointerCapture(e.pointerId);press();
  });
  for(let event of ['pointerup','pointercancel','lostpointercapture'])bind(box,event,e=>{e.stopPropagation();held=false});
  bind(box,'click',e=>{e.preventDefault();e.stopPropagation();if(e.target===quit)close()});
  then=performance.now();tick(then);
 }
 function close(){
  if(!box)return;
  cancelAnimationFrame(frame);abort.abort();box.remove();box=screen=quit=how=g=sky=abort=null;
  stars=[];things=[];dust=[];held=false;if(story13&&dirty)save();resume();
 }
 return {open,close,isOpen:()=>!!box};
})();

/* The two floors share a clock and patrol population. */
const houseKit=new T.Group(),callouts=[],treats=[],frontMail=[],quackers=[];
let nextDelivery=0,spinLeft=0,mailRun=null,bathTime=0,sweetPulse=0;
function populateHouse(){
 const rows={
 bot:[[-30,0,66],[16,0,62],[102,0,69],[-73,0,58],[-7,-48,164],[27,-48,128],[-66,-48,147],[-104,-48,179],[63,-48,161],[113,-48,77],[-63,-48,90],[27,-48,203]],
 duck:[[-5,0,63],[45,0,58],[-110,-48,97],[-114,-48,70],[-94,-48,81],[-34,-48,125],[115,-48,150],[64,-48,99]],
 rex:[[-114.3,0,62.7],[78,0,65],[22,-48,162],[-76,-48,128],[49,-48,78],[70,-48,193],[-20,-48,196]],
 saucer:[[0,-17,123],[108,-21,167],[-72,-29,151],[-94,-28,94],[27,-39,81],[18,7,62]],
 ball:[[-57,0,66],[28,0,61],[-15,-48,177],[74,-48,128],[-79,-48,158],[-112,-48,149],[-111,-48,87],[101,-48,213]],
 target:[[-40,0,56],[75,0,52],[-108,0,54],[139,0,60],[14,-48,181],[-26,-48,155],[126,-48,110],[87,-32,52],[-114,-35,54],[-135,-48,178],[-93,-41,159],[126,-48,163]],
 bear:[[-101,0,62],[132,-48,210]],dino:[[90,0,54],[-135,-48,132]],rocket:[[-37,-48,163],[-118,-48,168],[127,-48,91]],
 balloon:[[-10,-4,101],[-8.1,-2.3,103],[-8.9,-6,104],[10,-6.2,109],[8.1,-4.7,110],[10,-8.6,106],[-26,5,53],[-26,8,56],[16,3,54],[33,5,56],[-65,7,71],[121,6,54],[97,3,66],[-140,4,60],[7,-37,163],[-11,-42,181],[26,-44,186],[-27,-41,179],[-67,-41,160],[-93,-31,143],[-119,-40,178],[-64,-39,187],[-102,-39,77],[82,-27,106],[104,-29,189],[107,-28,184],[109,-31,189],[94,-26,181],[88,-29,186],[81,-43,149],[66,-39,75],[122,-44,156],[-26,-34,110]],
 gift:[[-125,0,70],[57,0,71],[-39,0,55],[123,-48,201],[97,-35,180],[91,-35,194],[113,-35,194],[-104,-41,163],[-85,-39,193],[36,-48,201]]
 };
 for(let [type,pts] of Object.entries(rows))for(let [x,y,z] of pts)toy(type,x,y,z,atan2(-x,(y>=0?65:152)-z));
 for(let i=0;i<6;i++)quackers.push(toy('duck',82+3.8*i,-48,67,-1));
 for(let i=0;i<5;i++)frontMail.push(toy('gift',8+i*2.1,-48,211+i%2*2,-.4+i*.24));
 for(let a of [['block',-12,0,56,4],['can',33,0,69,3],['block',-102,0,71,4],['can',121,0,68,3],['can',-20,-48,164,4,.28],['block',18,-48,169,5,-.56],['block',-63,-48,180,4],['can',-122,-48,136,4,1.34],['can',126,-48,77,5,-1.32],['can',108,-32,111,3],['block',67,-48,135,4,1.33],['block',115,-48,214,4],['can',-49,-48,72,3,1.57]])pyramid(...a);
 for(let i=0;i<24;i++){let a=i*.118-1.42;toy('domino',-24+10*cos(a),-48,205+10*sin(a),-a)}
 for(let [x,y,z,k,a] of [[-81,0,61,'speed',1.57],[43,0,64,'speed',-1.57],[-26,0,69,'speed',1.57],[25,-48,156,'speed',1.57],[-33,-48,154,'speed',-1.57],[64,-48,93,'speed'],[-66,-48,122,'speed']])pad(x,y,z,k,a);
 for(const [x,y,z,dir,lift=33] of [
   [-114,-48,65.4,0],[-119,-48,82,pi/2],[-73,-48,69.7,0],
   [-90,-48,177,0],[-108,-48,183,pi],[-116.7,-48,127,0],
   [74.4,-48,103.5,-pi/2],[116,-48,68,0],[127.8,-48,122.1,-pi/2],[138,-32.245,119.3,pi],
   [97,-48,168.4,pi],[98,-48,205.4,0],
   [22.6,-48,136.5,pi/2,35],[-22.6,-48,133.5,-pi/2,36],[-26,-48,196,2.965],[22.3,-48,198,-2.745,41.5]
 ])pad(x,y,z,'jump',dir).lift=lift;
 kiosk(-32,-48,190,'party','Dance party',purple);kiosk(24,-48,191,'night','Swap day & night',blue);kiosk(-70,-48,167,'fireworks','Fireworks',yellow);kiosk(74,-48,156,'magnet','Star magnet',purple);
 houseGroups.hallPads=batch(houseKit,false,45);scene.add(houseGroups.hallPads);houseKit.clear();
 houseGroups.toyDeck=new T.Group();scene.add(houseGroups.toyDeck);
 for(let a of [...pickups,...aero,...gates])houseGroups.toyDeck.add(a.obj);
 houseGroups.doorShade=cube(scene,10.9,17.1,45.5,17.45,35,.07,0x337797);
 makeTreats();makePrompts()
}
function hallSpawn(){
 warp(0,0,75.6,pi);pitch=-.34;lookTime=1.6;alarm.grace=max(alarm.grace,3)
}
function initHouse(){warp(-111,0,65,-.42);pitch=.165;lookTime=1.6;alarm.grace=max(alarm.grace,3);if(!missions[focusTask]||done(missions[focusTask]))focusTask=nextTask()}
function nextTask(){if(underMode===5)return yardNext11();if(underMode===1){let k=deepGoal8();if(k>=0)return k}
 let h=missions.findIndex((t,i)=>i>=90&&i<missions.length-challenges.length&&!done(t));if(h<0)h=missions.findIndex((t,i)=>i>=60&&i<90&&!done(t));
 return h>=0?h:max(0,missions.findIndex(t=>!done(t)))
}
function makeTreats(){
 const g=new T.Group();
 cyl(g,0,0,0,.92,.28,0xcb6a28,24,1);
 cyl(g,0,.14,0,.85,.16,0xffbe55,24,.96);
 for(let s of [-1,1]){
  for(let [x,z,r] of [[-.41,-.39,.12],[.15,-.61,.125],[-.56,.14,.13],[.54,.22,.13],[.15,.08,.16],[-.16,.59,.12],[.59,-.31,.087]])ball(g,x,s*.184,z,r,0x6c3121);
 }
 ring(g,0,0,0,1.19,.054,flat(0xffe062)).rotation.x=pi/2;
 const cookie=batch(g);
 const locations=[[-3,0,58],[-127,0,57],[114,0,68],[-7,-48,153],[20,-48,86],[-99,-39,194],[-138,-39,66],[-60,-31,57],[98,-32,107],[141,-17,135],[97,-35,196],[-6,-48,217]];
 locations.forEach(([x,y,z],i)=>{
  const obj=cookie.clone();scene.add(obj);let p=V(x,y+1.36,z);obj.position.copy(p);obj.rotation.order='YXZ';obj.rotation.x=pi/2;
  treats.push({i,p,obj})
 })
}
const perks={get 3(){return stats.extendedJetpack?'Jetpack lasts 50% longer':'Boost power +5%'},6:'Permanent star magnet',9:'Run 25% faster',get 12(){return stats.extendedJetpack?'Unlimited jetpack':'Boost power +10%'}};
const bitCount=n=>n.toString(2).replaceAll('0','').length;
function collectTreats(){
 const bits=stats.cookieBits||0;
 for(const {p,obj,i} of treats){
  if(bits&1<<i){obj.visible=false;continue}
  const d=player.distanceToSquared(p);
  obj.visible=d<12400;
  if(!obj.visible)continue;
  obj.rotation.y=time*1.75+i;obj.position.y=p.y+.19*sin(time*3+i);
  if(d<(ride?11:6.9)){
    stats.cookieBits=bits|(1<<i);const n=bitCount(stats.cookieBits);
    obj.visible=false;point(500,false);setStat('cookies',n,true);
    toast('Cookie '+n+' / 12',perks[n]||'+500 points',4,2.4);spark(p,23,yellow,8);sfx(perks[n]?'win':'star');save();break
  }
 }
}
function houseGoal(key){
 let more=wingGoal(key);if(more)return more;
 if(key==='cookies')return closest(treats.filter(a=>!((stats.cookieBits||0)&1<<a.i)))?.p;
 if(key==='knocks')return closest(callouts.filter(a=>a.key==='knocks'&&!(stats.doorBits&1<<a.door)))?.p;
 if(key==='sofa')return V(-99,-38,195);
 if(key==='downstairs')return V(0,-47,153);
 if(key==='sink')return V(115,-31,54);
 if(key==='table')return V(105,-34,192);
 if(key==='fridge')return V(142,-16,135);
 if(key==='fireplace')return V(-136,-47,202);
 if(key==='parcel')key='bell';
 return closest(callouts.filter(a=>a.key===key))?.p
}

// Pocket guide. Both floors use the same north as the camera's zero yaw.
function houseMap(){
 const here=underMode>=2?player.y>=-4.8:player.z<46||(player.z<76&&player.y>=-1),n=Number(stats.cookies)||0;
 const where=typeof homeArea==='function'?homeArea(player):here?'Upstairs':'Downstairs';
 const cookie='<svg viewBox="0 0 30 30"><path d="M26 15A12 12 0 1 1 15 3q-1 6 5 6 0 6 6 6Z" fill="#f8aa44" stroke="#523327" stroke-width="2"/><path d="M5 15Q6 8 12 6" stroke="#ffec9a" stroke-width="2.6" fill="none" stroke-linecap="round"/><g fill="#68332d"><circle cx="11" cy="13" r="2.6"/><circle cx="20" cy="19" r="2.3"/><circle cx="10" cy="21" r="2"/></g></svg>';
 const floor=(u,ids)=>'<section class="hm-floor hm-'+(u?'up':'low')+'"><div id="plan'+(u?1:0)+'" class="hm-board" aria-label="'+(u?'Upstairs':'Downstairs')+' floor plan"></div><div class="hm-stops">'+ids.map(i=>places[i]?'<button data-act="go'+i+'"><i style="background:'+housePin(i)+'"></i><span>'+places[i][0]+'</span></button>':'').join('')+'</div></section>';
 return `<style>
 #housemap{display:block;position:relative;font:800 13px Nun,sans-serif}
 #housemap .hm-head,#housemap .hm-row,#housemap .hm-counter{display:flex;align-items:center;justify-content:space-between;gap:6px}
 #housemap .hm-head{margin:0 0 8px}
 #housemap .hm-head b,#housemap .hm-counter b{font:21px Lilita;white-space:nowrap}
 #housemap .hm-here{display:flex;align-items:center;color:#a52845;font-size:13px;line-height:1.12}
 #housemap .hm-here svg{width:20px;height:20px;margin-right:4px}
 #housemap input{position:absolute;opacity:0;pointer-events:none}
 #housemap .hm-row{justify-content:flex-start;margin-bottom:9px;gap:5px}
 #housemap .hm-row label{display:flex;align-items:center;justify-content:center;font:16px Lilita;border-radius:10px;min-height:36px;cursor:pointer;border:2px solid #d1d6d0;padding:3px 13px;background:white}
 #housemap #hm-top:checked~.hm-row [for=hm-top],#housemap #hm-base:checked~.hm-row [for=hm-base]{color:white;background:#1c3859;border-color:var(--tm-midnight)}
 #housemap input:focus-visible~.hm-row{outline:2px solid #4382b2}
 #housemap .hm-floor{display:none;grid-template-columns:1.17fr 1fr;gap:10px;align-items:center}
 #housemap #hm-top:checked~.hm-up,#housemap #hm-base:checked~.hm-low{display:grid}
 #housemap .hm-board{position:relative;width:100%;border-radius:15px;overflow:hidden;background:#cbeee3}
 #housemap .hm-board svg{width:100%;height:auto;display:block}
 #housemap .hm-stops{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px}
 #housemap .hm-stops button{font:15px/1.05 Lilita;padding:6px;min-height:35px;border-radius:10px;gap:6px;box-shadow:0 1px #c9c7b6}
 #housemap .hm-stops button:hover{background:#fff3ad}
 #housemap .hm-stops i{width:11px;height:11px;border-radius:50%;flex-shrink:0;border:1.6px solid var(--tm-midnight)}
 #housemap .hm-counter{margin-top:13px;border-top:2px dashed #ddceae;padding-top:9px}
 #housemap .hm-counter b{font-size:18px}
 #housemap .hm-counter span{display:flex;align-items:center;font:18px Lilita;color:#873a16}
 #housemap .hm-counter svg{width:26px;height:26px;margin-right:4px}
 #housemap .hm-perks{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;margin-top:6px}
 #housemap .hm-perks div{display:flex;align-items:center;gap:5px;font:800 12px/1.13 Nun;padding:6px;border-radius:9px;background:#e8e7df;color:#506073}
 #housemap .hm-perks i{width:22px;height:22px;border-radius:50%;display:grid;place-items:center;background:white;font:15px Lilita;flex-shrink:0}
 #housemap .hm-perks .on{background:#b9f1d7;color:#184641}
 #housemap .hm-perks .on i{background:#197352;color:white}
 @media(max-width:615px){
 #housemap .hm-floor{grid-template-columns:1fr;gap:8px}
 #housemap .hm-board{max-width:410px;margin:auto}
 #housemap .hm-row label{flex:1}
 #housemap .hm-stops button{min-height:39px;padding:7px;font-size:15px}
 #housemap .hm-perks{grid-template-columns:1fr 1fr}
 #housemap .hm-here{font-size:12px}
 }
 @media(max-height:510px) and (min-width:616px){#housemap .hm-head{position:absolute;right:0;height:36px}#housemap .hm-head b{display:none}}
 </style><div id="housemap">
 <div class="hm-head"><b>Fast travel</b><span class="hm-here"><svg viewBox="0 0 20 20"><path fill="#f84458" stroke="#622b42" stroke-linejoin="round" stroke-width="1.8" d="M10 1 2 18 10 15 18 18Z"/></svg>${where}</span></div>
 <input id="hm-top" type="radio" name="hm" ${here?'checked':''}><input id="hm-base" type="radio" name="hm" ${here?'':'checked'}>
 <div class="hm-row"><label for="hm-top">Upstairs</label><label for="hm-base">Downstairs</label></div>
 ${floor(true,[20,21,22,23,9,19,8,0,1,2,3,4,5,6,7])}${floor(false,[10,11,12,13,14,15,16,17,18])}
 <div class="hm-counter"><b>Cookie perks</b><span>${cookie}${n} / 12</span></div>
 <div class="hm-perks">${[stats.extendedJetpack?'Jet time +50%':'Boost +5%','Star magnet','Run speed +25%',stats.extendedJetpack?'Unlimited jet':'Boost +10%'].map((s,j)=>{let v=(j+1)*3;return '<div class="'+(n>=v?'on':'')+'"><i>'+v+'</i>'+s+'</div>'}).join('')}</div></div>`
}
function housePin(i){if(i>=20)return ['#8f80f5','#ee82c1','#77cb87','#ffb293'][i-20];return i===9?'#f49bb6':i===19||i>=16?'#ffbe42':i<9?'#6fbfff':['#ffc77d','#94d9a3','#ffe372','#ef938a','#58d6e8','#bc9feb'][i-10]}
function drawHouseMap(){
 const here=underMode>=2?player.y>=-4.8:player.z<46||(player.z<76&&player.y>=-1),ink='#213b56',dark='#1c3251',white='#fff8db';
 for(let i=0;i<2;i++){
   const box=document.getElementById('plan'+i);if(!box)continue;
   let svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 222" aria-hidden="true"><g stroke-linejoin="round">';
   const add=s=>svg+=s;
   const rect=(x,y,w,h,c,r=3,stroke=ink,k=2)=>add('<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'" rx="'+r+'" stroke="'+stroke+'" stroke-width="'+k+'"/>');
   const dot=(x,y,r,c,s=ink,w=1.5)=>add('<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+w+'"/>');
   const line=(p,c,w=2)=>add('<path d="'+p+'" fill="none" stroke="'+c+'" stroke-linecap="round" stroke-width="'+w+'"/>');
   const label=(x,y,t,size=14)=>add('<text x="'+x+'" y="'+y+'" font-family="Lilita, sans-serif" text-anchor="middle" font-size="'+size+'" fill="'+dark+'" stroke="var(--tm-cream)" stroke-width="3.3" paint-order="stroke">'+t+'</text>');
   const leaf=(x,y)=>{dot(x,y,7,'#528554');dot(x+3,y-1,4,'#8ada70','none');dot(x-2,y-4,3,'#b4e95e','none')};
   const door=(x,y)=>{rect(x-9,y-3,18,6,'#ffbf43',2,ink,1.8)};
   for(let x=0;x<360;x+=12)line('M'+x+' 0v222','#b0e0d7',.85);
   for(let y=0;y<222;y+=12)line('M0 '+y+'h360','#b0e0d7',.85);
   let px,py;
   if(i){
     for(let [j,start,end,name,c] of [[0,12,74,'Orbit','#8f80f5'],[1,74,135,'Music','#ee82c1'],[2,225,272,'Books','#77cb87'],[3,272,348,'Nursery','#ffb293']]){
       let mid=(start+end)/2;
       rect(start,10,end-start,151,c,5,ink,2.2);line('M'+(mid-10)+' 10h20','white',5);label(mid,42,name,13);
       for(let n=0;n<4;n++) dot(mid+(n%2?9:-9),76+22*(n>>1),8,['#fff7c9','#f69065','#95daef','#adffe1'][n],ink,1.7);
     }
     rect(135,10,90,151,housePin(8),4,ink,2);
     rect(141,32,22,58,'#254b92',5);rect(144,35,16,13,'white');rect(200,37,18,53,'#d7914f',3);
     dot(181,80,14,'#36c1ab');label(180,120,'Pilot’s room',14);
     rect(12,161,336,50,housePin(9),6,ink,3);rect(24,181,312,11,'#c6455f',4,'#a14051',1.4);
     for(let x of [-120,-68,-18,10.9,54,113])door(180+1.12*x,161);
     label(180,192,'Gallery',16);
     px=180+player.x*1.12;py=player.z<46?10+(player.z+46)*1.64:162+(player.z-46)*1.44
   }else{
     rect(13,15,335,202,'#698e91',6,'none');
     rect(12,10,336,201,housePin(10),6,ink,3);
     for(let [x,y,w,h,j] of [[12,10,76,71,14],[88,10,42,71,15],[12,81,118,130,11],[230,10,118,112,12],[230,122,118,89,13]])rect(x,y,w,h,housePin(j),4,ink,2.3);
     rect(20,18,49,18,'#fcf8ed',8);rect(24,21,37,11,'#a1e9ef',5,'none');dot(64,26,2,ink);dot(36,25,2,'white','none');
     rect(96,19,25,28,'#f7f4e1',3);dot(109,34,8,'#8c6db7');dot(109,34,5,'#b6f2f2','none');
     rect(31,108,75,72,'#f7e996',15,'#e79f50',3);
     rect(20,94,24,74,'#199690',9);rect(20,90,80,23,'#2cbfb1',9);
     rect(51,117,31,24,'#bc7145',6);rect(50,188,43,13,'#795540',3);
     leaf(25,197);leaf(113,95);
     rect(326,18,14,92,'#fff6db');rect(279,17,61,16,'#fff6db');rect(264,41,49,21,'#83d3cd');
     for(let z of [47,54])for(let x of [273,280])dot(x,z,2.8,ink);
     rect(326,47,14,21,'#66a1b6');dot(303,51,6,'#fd6150');leaf(243,22);
     for(let x of [264,289,314])for(let y of [134,179])rect(x-6,y-5,12,10,'#b65744',3);
     rect(245,139,88,35,'#fbdb92',15);for(let x of [263,314])dot(x,156,8,white);
     rect(165,43,30,79,'#bc724a',1);
     for(let y=49;y<120;y+=7)line('M166 '+y+'h28','#74453d',1.45);
     rect(174,43,12,79,'#d13851',1,'#fbd268',1);
     dot(180,155,26,'#cb3c50',ink,2);dot(180,155,20,'#dd435c','#ffd663',3);
     door(261,11);door(180,210);rect(193,54,6,19,'#ffbf43',2);
     leaf(147,192);leaf(215,192);
     label(51,63,'Bathroom',13);label(109,62,'Wash',13);
     label(71,163,'Living room',16);label(288,87,'Kitchen',17);label(288,199,'Dining room',15);
     label(181,84,'Stairs',14);label(180,160,'Grand entry',15);label(181,199,'Front door',12);
     px=180+player.x*1.1;py=11+(player.z-46)*1.108
   }
   if(!underMode&&i===Number(here)){
     add('<g transform="translate('+px+' '+py+') rotate('+(yaw*180/Math.PI)+')">');
     dot(0,0,11.4,'#ff325c40','white',1.7);
     add('<path d="M0 -12 9 9 0 5 -9 9Z" fill="#f9445c" stroke="#641a34" stroke-width="2"/></g>')
   }
   box.innerHTML=svg+'</g></svg>'
 }
}

function makePrompts(){
 let paintT=tex(96,112,(g,w,h)=>{
  g.lineWidth=7;g.lineJoin='round';g.fillStyle='#ffcf27';g.strokeStyle='#182c4a';
  g.beginPath();g.moveTo(31,76);g.lineTo(48,105);g.lineTo(65,76);g.arc(48,45,39,1.16,1.98,true);g.closePath();g.fill();g.stroke();
  g.fillStyle='#182c4a';g.fillRect(43,21,10,31);g.beginPath();g.arc(48,63,6,0,tau);g.fill()
 });
 const mat=new T.SpriteMaterial({map:paintT,transparent:true,depthWrite:false});
 function add(x,y,z,key,name,range,act,door){
   let sign=new T.Sprite(mat);sign.scale.set(1.45,1.69,1);sign.position.set(x,y+2.8,z);scene.add(sign);
   let item={key,name,p:V(x,y,z),sign,range,door,cd:-1};
   item.act=()=>{
     if(item.cd>time||ride||railRide)return;
     if(key==='basement'&&!downstairs13()){lockTalk16();return}
     item.cd=time+.84;sfx('button');
     if(key!=='knocks'&&key!=='grind')setStat(key,1,true);
     if(!stats['event_'+name]){stats['event_'+name]=1;point(100,false)}
     act(item);if(typeof wingEvent12==="function")wingEvent12(key);if(typeof action12==="function")action12(key)
   };
   callouts.push(item)
 }
 for(let s of [-1,1])add(s*10.9,0,72.7,'grind','Slide down rail',5.2,()=>{
   hook=null;railRide={from:player.clone(),start:time,side:s};sfx('zip');fuel=1
 });
 wingActions(add);
 if(!race13)add(0,-47.87,220.5,'finchDoor','Step onto Finch Lane',9.8,()=>goLane17(),true);
 if(!race13)add(16.7,-48,approvedLayout32?75.75:94,'basement','Enter basement',7.6,()=>basement8());
 add(17.4,-48,220.8,'bell','Ring doorbell',6.9,()=>{
   for(let o of frontMail)if(o.state!==7)resetToy(o);
   sfx('star');spark(V(17.4,-44,223),34,yellow,9);
   if(active){toast('Special delivery','Presents by the front door',3);return}
   if(!mailRun){
     tracking=false;mailRun=[['coffee table',-99,-41,167],['kitchen island',99,-32,113],['bedroom rug',0,0,2],['laundry',-60,-48,68],['birthday cake',97,-35,194]][nextDelivery++%5];
     mailRun.p=V(...mailRun.slice(1))
   }
   toast('Parcel picked up','Follow the marker to the '+mailRun[0],3,3)
 });
 add(83,-48,55,'flock','Scatter birdseed',6.8,()=>{
   for(let [i,o] of quackers.entries()){
    if(o.state===7)continue;resetToy(o);o.obj.position.set(66+i*2.5,-48,65+abs(2-i));o.brain.point.set(70+i*.8,-48,52);o.brain.think=7
   }
   sfx('quack');spark(V(83,-47,55),36,yellow,8);toast('The breakfast club','Six hungry ducks heard you!',3)
 });
 add(-89,-41,165,'tv','Change channel',6.4,()=>{let show=makeWest.tv();sfx('pew');if(show!=='Channel 04')toast(show,'Living room TV',3);yaw=atan2(-99-player.x,player.z-115);pitch=.2;lookTime=3.5});
 add(-123,-48,71,'bubbles','Run a bubble bath',7.8,()=>{
   makeWest.bath();sfx('splash');bathTime=8;toast('Bubble lift','Rise on the bubbles and jump in',3);yaw=-pi/2;pitch=.22;lookTime=2
 });
 add(-71,-48,68,'spin','Spin the washer',6.6,()=>{
   makeWest.spin();spinLeft=7;shake=.21;sfx('pad');toast('Spin cycle','Ride the updraft!',3);yaw=0;pitch=.28;lookTime=1.8
 });
 add(90,-32,107,'toast','Pop the toast',6.9,()=>{
   makeEast.toast();sfx('pad');vel.y=27;grounded=false;fuel=1;toast('Breakfast launch','Fresh out of the toaster',3)
 });
 add(97,-35,192.7,'wish','Blow out candles',7.2,()=>{
   makeEast.blow();spark(V(97,-24,187),100,hot,12);wave(V(97,-26,187),yellow,12);sfx('win');
   toast('Make a wish!','20 seconds of turbo speed',3);sweetPulse=20
 });
 add(-136,-48,202,'fireplace','Light the rocket boots',7,()=>{
    spark(player,33,0xff7711,9);vel.y=36;grounded=false;fuel=1;sfx('dash');toast('Chimney sweep','Boots fully charged',3)
 })
}
function findHouseAction(){
 if(railRide||active)return null;let hit=null,best=Infinity;
 for(let item of callouts){
  let d=player.distanceToSquared(item.p);
  if(d<item.range**2&&d<best){best=d;hit=item}
 }
 return hit
}
function homeStep(dt){
 collectTreats();stepTour(dt);
 let {x,y,z}=player;
 if(mailRun&&player.distanceToSquared(mailRun.p)<22){
   let dest=mailRun[0];badgeBit12('routes12',['coffee table','kitchen island','bedroom rug','laundry','birthday cake'].indexOf(dest));mailRun=null;setStat('parcel',1);point(800,false);sfx('win');spark(player,28,aqua,8);
   toast('Parcel delivered!','+800   ·   Ring again for another',3,2.6)
 }
 let lower=y< -5;
 for(let a of callouts){
   const d=player.distanceToSquared(a.p);
   a.sign.visible=!['read','passage','finchDoor','basement'].includes(a.key)&&!active&&!ride&&!railRide&&d<720&&d>max(7,a.range*a.range*.74)&&a.p.distanceToSquared(camera.position)>32&&(lower===(a.p.y<0));
   if(a.sign.visible){a.sign.position.y=a.p.y+2.92+.23*sin(time*3+a.p.x);let w=1.24+sqrt(d)*.026;a.sign.scale.set(w,w*1.16,1)}
 }
 spinLeft-=dt;bathTime-=dt;sweetPulse-=dt;
 if(z<46)return;
 if(!ride){
  const inBath=!swimming9&&bathTime>0&&x> -127.1&&hypot(x+123,z-71)<5.4;
  if(inBath||spinLeft>0&&hypot(x+71,z-68)<5.7){
    let top=inBath?-29:-22;
    if(y<top+1){vel.y=clamp((top-y)*2,-3,8);grounded=false;fuel=1}
    if(Math.random()<.36)spark(player,2,inBath?0x87fff0:0xffc5ef,3)
  }
 }
 if(y< -6){
  let place=homeArea(player);
  if(y<=-46&&place==='Grand entry')setStat('downstairs',1,true);
  let k=({'Living room':'lounge','Dining room':'dining','Kitchen':'kitchen','Bathroom':'wash','Laundry':'laundry'})[place];
  if(k)setStat(k,1,true);
  if(x>=75&&x<=119&&z>174&&z<200&&y>=-35.15&&y< -24)setStat('table',1,true);
  if((swimming9&&swimming9.i===1)||(y>=-32.1&&y<=-29&&hypot(x-115,z-54)<7))setStat('sink',1,true);
  if(x>133&&z>126&&z<146&&y>=-17.1&&grounded)setStat('fridge',1,true)
 }
}

let hook=null,railRide=null,vortexTime=0;
const orbitToys=[],iceToys=[],rubber=[],stringMat=flat(0x22eacf),rubberMat=lam(0xff2972),rope=mesh(scene,lineGeo,stringMat),grip=mesh(scene,orbGeo,flat(yellow)),frostMat=new T.MeshPhongMaterial({color:0x7defff,opacity:.57,transparent:true,depthWrite:false,shininess:64});
rope.visible=grip.visible=false;grip.scale.setScalar(.33);
const frostGeo=new T.BoxGeometry(1,1,1),iceEdge=new T.EdgesGeometry(frostGeo),iceLine=new T.LineBasicMaterial({color:0xdcffff});
function cancelGadgets(){
 hook=null;railRide=null;rope.visible=grip.visible=false;
 for(const o of orbitToys)resetToy(o);orbitToys.length=0;
 for(const ball of rubber)scene.remove(ball.obj);rubber.length=0;
}
function extraGun(g,origin,d,from){
 if(g===6){
  if(ride){toast('On foot only','Hop off to use the hookshot');return}
  let distance=roomHit(origin,d,105);
  if(distance>=104.98||distance<1.75){beam(from,origin.clone().addScaledVector(d,min(38,distance)),aqua,.049);sfx('button');return}
  let end=origin.clone().addScaledVector(d,distance);
  hook={end,ttl:min(2.26,.26+distance/45),last:player.clone(),age:0};
  spark(end,13,aqua);setStat('zip',1);sfx('zip');
 }else if(g===7){if(underMode)blast8(origin,21,7,d,.55);
   vortexTime=time+.205;
   for(let o of toys){
     if(o.state||o.h>4||orbitToys.length>=7)continue;
     let v=V().subVectors(o.center,origin),n=v.length();if(n>21||(n>5.8&&v.dot(d)/n<.68)||!clearLine(origin,o.center))continue;
     if(o.brain){o.brain.marker.visible=false;o.brain.hunting=false}
     o.state=7;orbitToys.push(o);spark(o.center,5,purple)
   }
   if(!orbitToys.length){wave(origin.clone().addScaledVector(d,2.5),purple,1.5)}
   setStat('scoop',orbitToys.length,true)
 }else if(g===8){
  let len=roomHit(origin,d,61),o=collideRay(origin,d,len,.47),end=o?o.center:origin.clone().addScaledVector(d,len);
  beam(from,end,0x75edfc,.169);spark(end,14,0x93ffff);
  if(!o||o.isBug||o.h>4||o.state===8){if(o)knock(o,d,9,g);return}
  disturbance(o,g);setStat('freeze',1);point(80);hitTime=.13;
  o.state=8;o.timer=7.5;
  let obj=mesh(scene,frostGeo,frostMat);obj.add(new T.LineSegments(iceEdge,iceLine));
  obj.position.copy(o.center);obj.scale.set(o.w+.32,o.h+.19,o.d+.32);
  o.ice=obj;iceToys.push(o)
 }else{
   const obj=mesh(scene,orbGeo,rubberMat);obj.scale.setScalar(.39);obj.position.copy(origin);
   mesh(obj,ammoHalo,ammoBand).rotation.x=.87;rubber.push({obj,d:d.clone(),ttl:7.8,b:0})
 }
}
function unfreeze(o){
 if(!o.ice)return;
 scene.remove(o.ice);o.ice=null;iceToys.splice(iceToys.indexOf(o),1);o.state=0
}
function toolMotion(dt){
 if(hook&&!ride){
  let deltaP=V().subVectors(hook.end,player);deltaP.y-=1;
  let len=deltaP.length();hook.ttl-=dt;hook.age+=dt;
  if(len<1.98||hook.ttl<=0||hook.age>.18&&hook.last.distanceTo(player)<dt*1.7||jumpQueue>0){
   vel.multiplyScalar(.13);vel.y=clamp(vel.y,-3,5);hook=null;airJump=true
  }else{
   hook.last.copy(player);grounded=false;vel.copy(deltaP.normalize()).multiplyScalar(min(53,len*7));jet=false;
  }
 }else hook=null;
 if(railRide){
  const passed=time-railRide.start;
  if(passed>2.37){
   const f=clamp((passed-2.37)/.91,0,1);
   player.set(railRide.side*(12.84-6.5*f),mix(stairY(146.3)+(approvedLayout32?17.38:11.18),-47.91,f)+6.83*sin(f*pi),146.3+18*f);pitch=mix(-.57,-.11,f);
   if(f>=1){railRide=null;vel.set(0,-18,8);setStat('grind',1);point(300,false);sfx('star');spark(player,20,yellow)}
   return true
  }
  let p=railRide;let a=clamp((time-p.start)/2.37,0,1);
  if(a<.26){
   player.copy(p.from).lerp(V(p.side*12.84,approvedLayout32?18.42:12.22,78.1),a/.26);player.y+=5*sin(a*pi/.26)
  }else{
   let z=mix(78.1,146.3,(a-.26)/.74);
   player.set(p.side*12.84,stairY(z)+(approvedLayout32?17.38:11.18),z);
   if(Math.random()<.7)spark(player,2,yellow,3)
  }
  vel.set(0,0,0);grounded=false;playerAngle=yaw=pi;pitch=-.57;
  if(a>.993)sfx('pad')
  return true
 }
 return false
}
function toolStep(dt){
 rope.visible=grip.visible=!!hook;
 if(hook){
   const p=hero.visible?hero.userData.muzzle.getWorldPosition(V()):player.clone().addScaledVector(up,1);
   let v=V().subVectors(hook.end,p);rope.position.copy(p).lerp(hook.end,.5);rope.scale.set(.052,v.length(),.052);
   rope.quaternion.setFromUnitVectors(up,v.normalize());grip.position.copy(hook.end)
 }
 let hold=pointer.fire||keys.KeyR;
 if(orbitToys.length){
   let center=player.clone().addScaledVector(up,2.2),d=camera.getWorldDirection(V()),side=V(cos(yaw),0,sin(yaw));
   if(weapon!==7||!hold&&time>vortexTime){
    for(const [i,o] of orbitToys.entries()){
      o.state=0;let dir=d.clone().addScaledVector(side,(i-orbitToys.length/2)*.054);dir.y+=.11;
      knock(o,dir.normalize(),36,7)
    }
    sfx('boom');orbitToys.length=0;
   }else for(let i=0;i<orbitToys.length;i++){
    let o=orbitToys[i],a=time*3.6+i*2.39;
    let q=center.clone().addScaledVector(d,3.24).addScaledVector(side,cos(a)*2.64);q.y+=sin(a)*1.78;
    o.obj.position.lerp(q,1-Math.exp(-dt*9));o.obj.rotation.y+=dt*4;
    if(Math.random()<.12)spark(o.center,1,purple,1.2)
   }
 }
 for(let i=iceToys.length-1;i>=0;i--){
   let o=iceToys[i];
   if((o.timer-=dt)<=0){unfreeze(o);spark(o.center,7,0x82ebff);if(o.brain)freshBrain(o)}
   else if(o.timer<1.3)o.ice.visible=sin(time*25)>-.25
 }
 for(let i=rubber.length-1;i>=0;i--){
   let a=rubber[i],p=a.obj.position,n=V(),len=dt*48,d=roomHit(p,a.d,len+.001,n),o=collideRay(p,a.d,d,.44);
   p.addScaledVector(a.d,min(d,len));a.obj.rotation.x+=dt*12;if(Math.random()<.54)spark(p,1,0xffb2d3,.26);
   if(o&&!a.struck?.has(o)){if(o.isBug)(a.struck??=new Set()).add(o);knock(o,a.d,21,9);if(a.b)setStat('bank',1)}
   if(d<=len){
     a.struck?.clear();a.d.reflect(n);p.addScaledVector(n,.035);a.b++;setStat('ricochet',a.b,true);spark(p,7,0xff5d9b);sfx('ricochet')
   }
   if(a.b>=9||(a.ttl-=dt)<=0){scene.remove(a.obj);rubber.splice(i,1)}
 }
}

// Small toy projectiles use shared meshes. A callback owns each short-lived effect.
const tricks=[],toyFX=new Map(),kitGeometry={},castToys=new Set();
let decoy=null,smokeUntil=-1,shadowUntil=-1;
function markMat(c){
 if(!toyFX.has(c))toyFX.set(c,flat(c));return toyFX.get(c)
}
function fxGroup(p,ttl,tick,end){
 const root=new T.Group();root.position.copy(p);scene.add(root);
 tricks.push({root,ttl,age:0,tick,end});return root
}
function tickTricks(dt,clear=false){
 for(let i=tricks.length-1;i>=0;i--){
  let k=tricks[i];k.age+=dt;
  if(clear||k.tick(k.root,min(1,k.age/k.ttl),dt,k.age)===false||k.age>=k.ttl){
   scene.remove(k.root);tricks.splice(i,1);k.end?.(clear)
  }
 }
 if(clear){smokeUntil=shadowUntil=-1;decoy=null;alarm.plan=0}
}
function ringFX(p,r,c,slope=0){
 let obj=fxGroup(p,.34,(obj,a)=>{obj.scale.setScalar(.1+r*a);obj.rotation.x=pi*.5+slope;obj.children[0].scale.z=1-a});
 const m=mesh(obj,kitGeometry.ring??=new T.TorusGeometry(1,.022,4,36),markMat(c));m.rotation.z=Math.random()*pi;
}
function fxLine(g,p,q,r,c){
 let m=mesh(g,lineGeo,markMat(c)),dir=q.clone().sub(p);
 m.scale.set(r,dir.length(),r);m.position.copy(p).lerp(q,.5);m.quaternion.setFromUnitVectors(up,dir.normalize());return m
}
function mist(p,r,shade){
 for(let j=0;j<11;j++){
  const angle=j*tau/11,len=random(.45,1)*r,dx=cos(angle)*len,dz=sin(angle)*len,lo=random(-.58,.24);
  const puff=fxGroup(p,random(.58,.99),(root,a)=>{
    const q=1-(1-a)**3;
    root.position.set(p.x+q*dx,p.y+lo+a*1.72,p.z+q*dz);root.scale.setScalar((.25+.58*sin(a*pi))*r*.53*(1-a*a));
  });
  mesh(puff,orbGeo,markMat(j%3===0?0xfad9ff:j%3===1?0x9683ec:shade));
 }
}
function scatter(p,r,power,c,id,upkick=.12){if(mayhem56&&id>=10)boom56(p,id===12?8:r,id);if(underMode&&id!==12)blast8(p,r,id);
 const rr=r*r;
 for(const o of toys)if((!o.state||o.state===8)&&o.center.distanceToSquared(p)<rr&&clearLine(p,o.center)){
   let v=o.center.clone().sub(p).normalize();v.y+=upkick;knock(o,v,power,id)
 }
 wave(p,c,r*.78);spark(p,22,c,7);
}
function tagCandidates(p,d,reach,cone,cap,small=false){
 return (underMode&&!small?nearBugs8():toys).filter(o=>{
   if(o.state||(small&&(o.h>4.8||o.type==='domino')))return false;
   const delta=o.center.clone().sub(p),l=delta.length();
   return l<reach&&(l<2.8||delta.dot(d)>=l*cone)&&clearLine(p,o.center)
 }).sort((a,b)=>a.center.distanceToSquared(p)-b.center.distanceToSquared(p)).slice(0,cap)
}
function collectToys(list,p,puppet,id){
 const ttl=puppet?1.36:1.14,c=puppet?0xf75589:0x9e72ff;if(!puppet)sfx('well');
 let orbs=[];
 for(const o of list){
  if(o.state)continue;
  if(o.brain){o.brain.hunting=false;o.brain.marker.visible=false;o.brain.charge=0}
  o.state=7;castToys.add(o);orbs.push({o,base:o.obj.position.clone(),turn:o.obj.rotation.y,span:o.center.distanceTo(p)})
 }
 const dom=fxGroup(p,ttl,(root,a,dt,age)=>{
  const phase=age*6,bob=sin(a*pi),rise=min(1,a*3),e=1-(1-rise)**3;
  root.position.copy(p);
  if(!puppet){
   coreBall.scale.setScalar(.5+1.35*bob);coreBall.rotation.y=phase;
   for(let j=0;j<3;j++){
    let m=hoops[j];m.rotation.set(j+phase*.55,phase*.59,j*.3);
    m.scale.setScalar(1+1.8*bob+.2*j)
   }
  }else{
   spindle.position.set(0,3.25+.44*bob,0);spindle.rotation.y=.46*sin(phase);
   if(!orbs.length&&Math.random()<.2)spark(p,2,c,2);
  }
  for(let [j,z] of orbs.entries()){
   let {o,base}=z;if(o.state!==7||!castToys.has(o))continue;
   let v=o.obj.position,b=j*2.4+phase;
   if(puppet){
    let ceiling=roomHit(base.clone().addScaledVector(up,o.h),up,4.3);
    v.copy(base);v.y+=max(0,min(ceiling-.2,(2.6+.63*sin(b*1.53))*e));
    o.obj.rotation.z=.51*sin(b*1.71)*e;o.obj.rotation.y=z.turn+.68*sin(b)*e;
    let line=z.line,from=V((j%3-1)*1.05,0,0).applyQuaternion(spindle.quaternion).add(spindle.position);
    let to=v.clone().addScaledVector(up,o.h*.82).sub(p),axis=to.clone().sub(from);
    line.position.copy(from).lerp(to,.5);line.scale.set(.026,axis.length(),.026);line.quaternion.setFromUnitVectors(up,axis.normalize())
   }else{
    let dest=p.clone().add(V(cos(b)*1.44,.72*sin(b)+.35-o.h*.33,sin(b)*1.44));
    if(!clearLine(p,dest))dest.copy(p);
    v.copy(base).lerp(dest,e);v.y=max(v.y,floorAt(v.x,v.y+2.8,v.z));
    o.obj.rotation.y=z.turn+7*age
   }
   o.center.copy(v).addScaledVector(up,o.h*.5)
  }
 },cancel=>{
   for(const {o,base} of orbs){
    if(!castToys.delete(o)||o.state!==7)continue;
    if(cancel){resetToy(o);continue}
    o.state=0;
    let dir=(puppet?base:o.center).clone().sub(p);dir.y=0;
    if(dir.lengthSq()<.01)dir.set(random(-1,1),.4,random(-1,1));
    dir.normalize();dir.y=puppet?.34:.54;knock(o,dir,puppet?26:22,id)
   }
   if(cancel){sfx('wellstop');return}
   wave(p,c,puppet?5:7);ringFX(p,6,c);spark(p,33,puppet?yellow:aqua,8);sfx(puppet?'snap':'wellend')
 });
 const hoops=[];let spindle,coreBall;
 if(!puppet){
   coreBall=mesh(dom,orbGeo,markMat(0x382368));
   for(let i=0;i<3;i++)hoops.push(mesh(dom,ammoHalo,markMat([0xb374ff,0x663bdb,0x68f8ff][i])))
 }else{
   spindle=new T.Group();dom.add(spindle);
   fxLine(spindle,V(-1.46,0,0),V(1.46,0,0),.093,0xffbc54);
   fxLine(spindle,V(0,0,-1.22),V(0,0,1.22),.089,0xff7b60);
   for(const z of orbs)z.line=mesh(dom,lineGeo,markMat(0xffb3df));
   if(!orbs.length){
    for(let i=-1;i<=1;i++){
     fxLine(spindle,V(i,0,0),V(i,-1.17,0),.02,0xff97c7);
     mesh(spindle,orbGeo,markMat(c),i,-1.26,0).scale.setScalar(.175)
    }
   }
 }
 return orbs.length
}
function shadowDouble(){
 const p=player.clone(),echo=new T.Group();
 hero.updateWorldMatrix(true,true);
 const inv=new T.Matrix4().makeTranslation(-p.x,-p.y,-p.z);
 const shadowMat=kitGeometry.shadowMat??=new T.MeshBasicMaterial({vertexColors:true,color:0x9985eb,transparent:true,opacity:.74,depthWrite:true});
 const wasVisible=hero.visible;hero.visible=true;
 hero.traverseVisible(node=>{
  if(!node.isMesh)return;
  let image=mesh(echo,node.geometry,shadowMat);
  image.matrix.multiplyMatrices(inv,node.matrixWorld);image.matrixAutoUpdate=false
 });
 hero.visible=wasVisible;
 decoy=p;alarm.plan=0;shadowUntil=time+.65;home26?.bell39?.hear(p,3,'echo');street43?.hear(p,3,'echo');
 for(const o of citizens)if(o.brain.hunting){o.brain.charge=0;o.brain.dash=0}
 mist(p.clone().addScaledVector(up,.6),2.55,0x564290);
 const root=fxGroup(p,4.2,(g,a)=>{
  echo.position.y=.065*sin(time*9);echo.scale.setScalar(1-.8*max(0,(a-.9)*10)**2);
  if(a>.84)echo.visible=sin(time*44)>-.28
 },clear=>{
  if(decoy===p){decoy=null;alarm.plan=0}
  if(!clear){mist(p,1.65,0x5b4bc5);spark(p,14,0xa784ff)}
 });
 root.add(echo);
 mesh(root,ammoHalo,markMat(0x9d81ff),0,.036,0).rotation.x=pi/2
}
function fakeTarget(){return decoy||player}
function suppressPatrol(){
 smokeUntil=time+3;alarm.plan=0;alarm.seen=0;alarm.heat=max(0,alarm.heat-14);
 for(const s of pellets)scene.remove(s.obj);pellets.length=0;
 for(const o of citizens){const b=o.brain;b.hunting=false;b.sight=false;b.dash=b.charge=0;b.marker.visible=false}
}
function toyBlade(n){
 let key='poly'+n;if(kitGeometry[key])return kitGeometry[key];
 const sh=new T.Shape();
 for(let j=0;j<n*2;j++){const angle=j*pi/n+(j%2&&n===4?.39:0),r=j%2?.44:1;sh[j?'lineTo':'moveTo'](r*sin(angle),r*cos(angle))}
 sh.closePath();return kitGeometry[key]=new T.ExtrudeGeometry(sh,{depth:.12,bevelEnabled:false})
}
// Ripcord and AXLE use the same toy/bug/Mayhem contact path as the shared
// blasters. Capture origin, direction and owner slot before the player turns.
function signatureShot71(id,p,d,from){
 const stat=10+id,tone=heroKits[Math.floor(id/3)][id%3][2];
 const side=V(cos(yaw),0,sin(yaw));
 const list=()=>mayhem56?targets56():underMode?nearBugs8():toys;
 const ready=o=>(!o.state||o.state===8)&&o.alive!==false;
 const axis=V(0,0,-1);
 const flight=(v,speed,reach,r,draw,impact)=>{
   const q=p.clone();let distance=0;
   const root=fxGroup(from,reach/speed+.1,(g,a,dt,t)=>{
     const len=min(speed*dt,reach-distance),wall=roomHit(q,v,len+.002);
     const hit=collideRay(q,v,min(wall,len),r);
     const step=hit?clamp(hit.center.clone().sub(q).dot(v),0,min(len,wall)):min(len,wall);
     distance+=step;q.addScaledVector(v,step);
     g.position.copy(q);
     if(t<.07)g.position.lerp(from,(1-t/.07)**2);
     g.rotation.z+=dt*(id===9?1.3:7);
     if(Math.random()<.5)spark(q,1,tone,.71);
     if(hit||wall<=len||distance>=reach-.001){
       if(!hit&&wall<=len)home26?.cases40?.impact(q);
       impact(hit,q.clone().addScaledVector(v,-min(.08,step)),v);
       return false
     }
   });
   root.quaternion.setFromUnitVectors(axis,v);
   draw(root)
 };
 if(id===9){
   // Three foam planes with banked, swept wings and tiny contrasting tails.
   for(let j=-1;j<=1;j++){
     const v=d.clone().addScaledVector(side,j*.158).addScaledVector(up,j?.026:0).normalize();
     flight(v,j?44:51,48,.36,g=>{
       const pod=mesh(g,orbGeo,markMat(white));pod.scale.set(.132,.107,.54);
       for(const k of [-1,1]){
        const wing=mesh(g,fxGeo,markMat(tone),k*.28,.01,.046);
        wing.rotation.y=-k*.51;wing.scale.set(.58,.069,.217);
        const tip=mesh(g,fxGeo,markMat(white),k*.52,.045,.16);tip.scale.set(.071,.12,.22)
       }
       mesh(g,fxGeo,markMat(0x1adfde),0,.126,.338).scale.set(.069,.24,.2);
       g.rotateZ(.39*j)
     },(hit,q,v)=>{if(hit)knock(hit,v,17,stat);spark(q,6,tone,4)})
   }
 }else if(id===10){
   // The emitter paints the delivery point immediately. Let the canopy
   // unfold only as far as the room allows, even under shelves.
   const range=roomHit(p,d,36),hit=collideRay(p,d,range,.25);
   const q=p.clone().addScaledVector(d,max(0,hit?min(range-.17,hit.center.clone().sub(p).dot(d)):range-.17));
   if(!hit&&range<36)home26?.cases40?.impact(q);
   beam(from,q,tone,.06);ringFX(q,3.5,tone);
   const space=max(0,roomHit(q,up,9)-.17),k=min(1,space/5.4);
   const height=max(0,space-2.54*k);
   const pack=fxGroup(q,.64,(g,a)=>{
     g.position.copy(q).addScaledVector(up,height*(1-a*a));
     g.rotation.y=a*1.2;g.rotation.z=.102*sin(a*6.28);
     if(a>=1){
       scatter(q,7.6,23,tone,stat,.81);ringFX(q,6,yellow);sfx('dropLand71','boom');
       if(q.distanceToSquared(player)<128)shake=max(shake,.104)
     }
   });
   pack.scale.setScalar(k);pack.position.y+=height;
   mesh(pack,fxGeo,markMat(0xff8640)).scale.set(1.17,.94,1.17);
   mesh(pack,fxGeo,markMat(white)).scale.set(.28,.96,1.2);
   mesh(pack,fxGeo,markMat(white)).scale.set(1.2,.96,.28);
   for(const i of [-1,1])for(const j of [-1,1])fxLine(pack,V(i*.5,.37,j*.5),V(i*.93,1.8,j*.93),.025,white);
   for(let i=-2;i<=2;i++)mesh(pack,orbGeo,markMat(i%2?white:tone),i*.53,1.93-.044*i*i,0).scale.set(.46,.49,1.45-.146*i*i)
 }else if(id===11){
   // A rolling air column catches each toy once, starting at the muzzle.
   const length=max(.01,roomHit(p,d,20)-.05),seen=new Set();
   const wind=fxGroup(p,.485,(g,a)=>{
     const front=length*a;g.position.copy(p).addScaledVector(d,front);
     const r=1.15+front*.19;
     g.scale.setScalar(r*(a>.87?(1-a)/.13:1));g.rotateZ(.15);
     for(const o of list()){
       if(seen.has(o)||!ready(o))continue;
       const v=o.center.clone().sub(p),z=v.dot(d);
       if(z<-.28||z>front+o.r||v.lengthSq()-z*z>(r+o.r)**2||!clearLine(p,o.center))continue;
       seen.add(o);knock(o,d.clone().addScaledVector(up,1.16),19,stat)
     }
   });
   wind.quaternion.setFromUnitVectors(axis,d);
   for(let j=0;j<3;j++){
     const hoop=mesh(wind,kitGeometry.ring??=new T.TorusGeometry(1,.022,4,36),markMat(j===1?white:tone),0,0,.52*j);
     hoop.scale.setScalar(1-j*.225);
     mesh(wind,orbGeo,markMat(white),cos(2.094*j),sin(2.094*j),0).scale.set(.06,.15,.055)
   }
 }else if(id===12){
   // Nearest visible neighbours form a lightning chain. No repeat hits.
   const seen=new Set(),range=roomHit(p,d,40);
   let o=collideRay(p,d,range,.385),a=from.clone();
   for(let link=0;link<5;link++){
     const q=o?o.center.clone():p.clone().addScaledVector(d,range);
     const arc=fxGroup(a,.164,(g,t)=>{for(const m of g.children)m.scale.x=m.scale.z=.082*(1-t*t)});
     let v=V();const delta=q.clone().sub(a);
     for(let j=1;j<=5;j++){
       const next=delta.clone().multiplyScalar(j*.2);
       if(j<5)next.addScaledVector(side,random(-.3,.3)).addScaledVector(up,random(-.37,.37));
       fxLine(arc,v,next,.082,j%2?tone:white);v=next
     }
     spark(q,5,tone);
     if(!o){if(range<40)home26?.cases40?.impact(q);break}
     seen.add(o);knock(o,delta.normalize(),17,stat);
     let dist=9.3**2;o=null;a=q;
     for(const target of list()){
       if(seen.has(target)||!ready(target))continue;
       const r=a.distanceToSquared(target.center);
       if(r<dist&&clearLine(a,target.center)){dist=r;o=target}
     }
     if(!o)break
   }
 }else if(id===13){
   // Spin through a stack. Reflect at the actual surface normal with a
   // small separation to keep thin panels from spending every bounce.
   const pos=p.clone(),v=d.clone(),n=V(),seen=new Set();
   let banks=0;
   const nut=fxGroup(from,1.54,(g,a,dt,age)=>{
     const len=dt*45;n.set(0,0,0);
     const l=roomHit(pos,v,len+.001,n),step=min(l,len);
     for(const o of list()){
       if(seen.has(o)||!ready(o)||pos.distanceToSquared(o.center)>(step+max(o.r,o.h*.4)+.51)**2)continue;
       const delta=o.center.clone().sub(pos),z=clamp(delta.dot(v),0,step);
       if(delta.addScaledVector(v,-z).lengthSq()>(max(o.r,o.h*.4)+.48)**2||!clearLine(pos,o.center))continue;
       seen.add(o);knock(o,v.clone(),22,stat);spark(o.center,5,tone);
       if(seen.size===10)return false
     }
     pos.addScaledVector(v,step);g.position.copy(pos);if(age<.07)g.position.lerp(from,1-age/.07);
     g.quaternion.setFromUnitVectors(axis,v);g.rotateZ(age*16);
     if(l<=len){
       spark(pos,9,tone);home26?.cases40?.impact(pos);
       if(++banks>3||n.lengthSq()<.5)return false;
       v.reflect(n);pos.addScaledVector(n,.055);sfx('nutBank71','pop')
     }
   });
   mesh(nut,kitGeometry.hex71??=new T.TorusGeometry(.35,.169,5,6),markMat(tone));
   mesh(nut,kitGeometry.washer71??=new T.TorusGeometry(.31,.066,4,6),markMat(white),0,0,.136)
 }else{
   flight(d,36,36,.62,g=>{
     mesh(g,orbGeo,markMat(0xcaedff)).scale.setScalar(.443);
     for(let j=0;j<3;j++){
       const loop=mesh(g,ammoHalo,markMat(j===1?tone:0x39e5ff));
       loop.scale.setScalar(.632);loop.rotation.y=j*pi/3
     }
   },(hit,q,v)=>{
     scatter(q,8.8,28,tone,stat,.57);
     ringFX(q,7.3,0xa0faff,.52);ringFX(q,7.3,tone,-.52);
     sfx('coreBurst71','boom');
     if(player.distanceToSquared(q)<225)shake=max(shake,.162)
   })
 }
}

function signatureFire(id,p,d,from,beat=combo24){
 if(id>=9)return signatureShot71(id,p,d,from);
 const tone=heroKits[Math.floor(id/3)][id%3][2],statId=10+id;
 const side=V(cos(yaw),0,sin(yaw));
 const spray=(spread,upward=0)=>d.clone().addScaledVector(side,spread).addScaledVector(up,upward).normalize();
 function launch(start,v,type,speed,length,radius,hit,target=null){
   const pos=start.clone(),c=[0xffd129,0x47dfed,0xa787f5,0xff5782,0xffb43b,0xff94bc,0x9cf6ff,0xe9ecff][type];
   let dist=0,back=false;const struck=new Set();
   const root=fxGroup(pos,2.55,(g,a,dt,age)=>{
    if(target&&!target.state&&target.center.distanceToSquared(pos)>1&&clearLine(pos,target.center))v.lerp(target.center.clone().sub(pos).normalize(),min(1,dt*8)).normalize();
    if(back){
      let home=player.clone().addScaledVector(up,1.12);
      if(home.distanceToSquared(pos)<1){spark(pos,6,aqua);sfx('catch');return false}
      v.copy(home).sub(pos).normalize()
    }
    let len=dt*speed,wall=roomHit(pos,v,len+.01),o=collideRay(pos,v,min(len,wall),radius);
    let traveled=min(len,wall);pos.addScaledVector(v,traveled);dist+=traveled;
    g.position.copy(pos);g.rotation.z+=dt*(type===3?9:18);
    if(type===1)g.rotation.y+=dt*8;
    if(start===p&&age<.09)g.position.lerp(from,(1-age/.09)*.78);
    if(Math.random()<.54)spark(pos,1,c,.85);
    if(o||wall<=len||dist>=length){
     if(!o&&wall<=len)home26?.cases40?.impact(pos);
     if(o&&!struck.has(o)){hit(o,pos,v);if(o.isBug)struck.add(o)}
     if(type===1){
      if(wall<=len||dist>=length){
       if(back){spark(pos,4,aqua);sfx('catch');return false}
       back=true;struck.clear();dist=0;pos.addScaledVector(v,-.11);sfx('discback')
      }
      return
     }
     if(!o)hit(null,pos,v);return false
    }
   });
   root.position.copy(start===p?from:start);root.quaternion.setFromUnitVectors(V(0,0,1),v.clone().negate());
   if(type===0||type===7){
    let m=mesh(root,toyBlade(type===0?5:4),markMat(c));m.scale.setScalar(radius*1.35);
    mesh(root,orbGeo,markMat(type===0?white:0x382d5f),0,0,.038).scale.setScalar(radius*.37)
   }else if(type===1){
    mesh(root,orbGeo,markMat(0x188895)).scale.set(.83,.26,.8);
    mesh(root,ammoHalo,markMat(0xcdff36)).scale.setScalar(.83);
    mesh(root,orbGeo,markMat(aqua)).scale.set(.61,.41,.53)
   }else if(type===3){
    const q=mesh(root,orbGeo,markMat(tone));q.scale.set(.38,.38,.113);
    for(let i of [-1,1])for(let j of [-1,1])mesh(root,orbGeo,markMat(0x702847),i*.092,j*.092,.112).scale.setScalar(.044)
   }else{
    mesh(root,orbGeo,markMat(0x7741d8)).scale.setScalar(.53);
    mesh(root,ammoHalo,markMat(0x77ffff)).scale.setScalar(.54)
   }
 }
 if(id===0){
   let reach=15;
   launch(p,d,0,55,reach,.47,(o,q,v)=>{
    if(o)knock(o,v,19,statId);spark(q,15,yellow,6);
    for(let i=0;i<5;i++){
     let a=tau*i/5+beat*pi/5;launch(q.clone().addScaledVector(v,-.2),spray(.22*cos(a),.22*sin(a)),0,44,28,.235,(b,e,f)=>{if(b)knock(b,f,16,statId);spark(e,5,yellow)},null)
    }
   });
 }else if(id===1){
   launch(p,d,1,38,24,.78,(o,q,v)=>{knock(o,v,20,statId);spark(q,12,lime)})
 }else if(id===2){
   launch(p,d,2,42,28,.53,(o,q,v)=>{
     let center=q.clone().addScaledVector(v,-.59);
     if(underMode)blast8(center,10,12);else collectToys(tagCandidates(center,d,10,-1,8,true),center,false,statId);
     scatter(center,1.5,9,0xb787ff,statId)
   })
 }else if(id===3){
   let options=tagCandidates(p,d,38,.79,3);
   for(let j=0;j<3;j++)launch(p,spray((j-1)*.195,.026),3,37,48,.39,(o,q,v)=>{if(o)knock(o,v,14,statId);spark(q,7,tone)},options[j])
 }else if(id===4){
   const len=roomHit(p,d,34),q=p.clone().addScaledVector(d,len);
   if(len<34)home26?.cases40?.impact(q);
   let seam=fxGroup(p,.33,(root,a)=>{root.scale.setScalar(1-a**3)});
   fxLine(seam,from.clone().sub(p),q.clone().sub(p),.067,0xd37529);
   for(let i=.45;i<len;i+=.67){
    const k=d.clone().multiplyScalar(i);fxLine(seam,k.clone().addScaledVector(side,-.29),k.clone().addScaledVector(side,.29),.07,0xffdc56)
   }
   let count=0;
   for(const o of (mayhem56?targets56():underMode?nearBugs8():toys)){
    if(o.state&&o.state!==8)continue;
    const span=o.center.clone().sub(p),along=span.dot(d);
    if(along<0||along>len+.5||span.lengthSq()-along*along>(o.r+1.32)**2||!clearLine(p,o.center))continue;
    const v=span.negate().normalize();v.y+=.3;knock(o,v,clamp(along*1.08,9,28),statId);count++
   }
   if(count)shake=.09;spark(q,12,yellow)
 }else if(id===5){
   const q=p.clone().addScaledVector(d,min(2.4,roomHit(p,d,2.4)-.1));q.y-=min(.91,roomHit(q,V(0,-1,0),1)-.09);
   if(beat){
    scatter(q,8.6,27,tone,statId,.63);
    swordArc23(p,d,min(8,roomHit(p,d,8)),1,true)
   }else scatter(q,8.6,20,tone,statId,1.66);
   for(let j=0;j<3;j++)ringFX(q,7.5-j*1.12,[tone,white,yellow][j],.08*j);
   shake=beat?.18:.245
 }else if(id===6){
   swordArc23(p,d,min(7.8,roomHit(p,d,7.8)),beat);
   for(let o of (mayhem56?targets56():underMode?nearBugs8():toys)){
     if(o.state&&o.state!==8)continue;
     let diff=o.center.clone().sub(p);if(diff.length()>7.9+o.r||diff.normalize().dot(d)<.2&&beat!==2||!clearLine(p,o.center))continue;
     knock(o,diff.addScaledVector(up,beat===2?.66:.45),beat===2?26:21,statId)
   }
   deflect23(p);
 }else if(id===7){
   for(let j=-2;j<=2;j++)launch(p,spray(j*.19),7,58,45,.39,(o,q,v)=>{if(o)knock(o,v,15,statId);spark(q,6,0xff9b33)})
 }else{
   const q=p.clone().addScaledVector(d,min(roomHit(p,d,5)-.15,4));
   beam(from,q,tone,.106);mist(p,3.8,tone);mist(q,3.9,tone);ringFX(p,4.8,0xc2adff);
   suppressPatrol();toast('Vanished!','Hidden for 3 seconds',1,1.4)
 }
}

// Keep deflection responsive on button-down. Resolve a melee hit when the
// strike passes through the target. Follow running feet without changing aim.
function deflect23(p){
 for(let i=pellets.length-1;i>=0;i--){
  const s=pellets[i];
  if(s.obj.position.distanceToSquared(p)<64){
   sfx('parry');spark(s.obj.position,8,aqua);scene.remove(s.obj);pellets.splice(i,1)
  }
 }
}
function melee23(id,p,d,from){
 if(id===6)deflect23(p);
 const owner=hero,stamp=swingAt23,startZone=underMode;
 const beat=combo24,contact=stamp+swingLen23*(id===6?[.343,.385,.45][beat]:beat?.443:.466);
 fxGroup(p,swingLen23,(root,a)=>{
   if(frozen18()||hero!==owner||stamp!==swingAt23||underMode!==startZone)return false;
   if(time<contact)return;
   p.copy(player);p.y+=ride?1.01:1.12;
   signatureFire(id,p,d,from,beat);
   return false
 })
}
// A single tapered arc expands from the blade. The original hit cone and
// maximum reach are unchanged. Reuse the strip rather than adding 39 rods.
function swordArc23(p,d,length,beat=0,plush=false){
 if(!kitGeometry.cut23){
  const points=[],colors=[],ix=[];
  for(let i=0;i<=32;i++){
   const f=i/32,angle=(.5-f)*2.07,w=Math.pow(Math.sin(pi*f),.63),k=i*3;
   for(const r of [1-.188*w,1-.034*w,1])points.push(r*sin(angle),0,-r*cos(angle));
   colors.push(.04,.41,1,0,.09,.84,1,.68*w,1,1,1,.93*w);
   if(i)for(let j=k;j<k+2;j++)ix.push(j-3,j,j-2,j-2,j,j+1)
  }
  const geo=kitGeometry.cut23=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(points,3));
  geo.setAttribute('color',new T.Float32BufferAttribute(colors,4));geo.setIndex(ix)
 }
 const m=new T.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,side:T.DoubleSide});
 m.forceSinglePass=true;
 const full=beat===2,reverse=beat===1;
 if(plush)m.color.set(0xff6198);
 else if(reverse)m.color.set(0xa5ddff);
 const ttl=swingLen23*(full?.47:.56);
 const fan=fxGroup(p,ttl,(g,u)=>{
   g.scale.setScalar(.87+(length*.87-.87)*(1-(1-u)**2));
   m.opacity=(1-u*u)*(1-u*u);
   for(let i=0;i<g.children.length;i++){
    g.children[i].rotation.y=full?i*tau/3+u*2.34:((u-.42)*.75)*(reverse?-1:1)
   }
 },()=>m.dispose());
 fan.rotation.set(full?.045:Math.asin(clamp(d.y,-1,1)),-atan2(d.x,-d.z),full?.027:reverse?-.234:.254,'YXZ');
 if(full)length=7.8;
 for(let i=0;i<(full?3:1);i++)mesh(fan,kitGeometry.cut23,m).rotation.y=i*tau/3;
 fan.scale.setScalar(.86)
}

const crewNames=['Astro','Rags','Kage','Ripcord','AXLE'],powers=['Rocket dash','Puppet spell','Shadow step','Rescue glide','Power punch'],skins=['Classic','Solar Ace','Orbit Shark','Classic','Attic Party','Honey Bear','Nightfall','Jade Ronin','Foxfire'],tints=['f33532','2855cd','10aecb','b84a64','7540be','ed922e','f1253e','00ba95','fb5826'];
let crewIndex=0,crewSkin=0,crewTint=null,boostAction=null,coolUntil=0;
const loadedKits=new Map([[0,hero]]),lastWeapon=[10,10,10,10,10];
const signatureReady=new Float64Array(heroKits.length*3);
// Action timing is independent of the short-lived muzzle flash.
let swingAt23=-10,swingLen23=.22;
// One attack in flight, plus one short buffered tap. Animations are timed
// from the strike, even if a player releases Fire before contact.
let combo24=0,link24=-1,key24=-1;
function endChain24(){combo24=0;link24=key24=-1;swingAt23=-10;fireQueued=false}
function comboCount24(g){
 return ride&&ride.i!==2?0:crewIndex===2&&g===10?3:crewIndex===1&&g===12||crewIndex===0&&g===10?2:0
}
function tap24(){if(ride?.i===4)return !home26?.roll50&&fireWait<=.156;
 return fireWait<=0||(!railRide&&comboCount24(weapon)>0&&time<=link24&&fireWait<=(tweaks.boost?.085:.12))
}
function beginSwing23(g,interval){
 const n=comboCount24(g),key=g+crewIndex*16;
 combo24=n&&key===key24&&time<=link24?(combo24+1)%n:0;
 if(combo24===2)interval*=.56/.39;
 key24=key;link24=n?time+interval+.36:-1;
 fireWait=interval;
 const length=g===10&&crewIndex===2?(combo24===2?.56:.39):g===12&&crewIndex===1?.56:g>10&&crewIndex===2?.36:.22;
 swingAt23=time;swingLen23=min(length,interval)
}
function attackPose23(){return clamp(1-(time-swingAt23)/swingLen23,0,1)}
function rearm(){endChain24();fireWait=weapon<10?0:max(0,signatureReady[crewIndex*3+weapon-10]-time);flash=0;fireQueued=false}
// A gesture belongs to the on-foot toy. While posing, the actor can turn
// towards the viewer without ever changing the actual aim or movement vector.
const act71={i:-1,age:0,quiet:0,turn:0,from:null,loops:0,live:false};
const times71={0:12,6:3,7:3.6,9:4};
function clearAct71(){
 const s=act71;
 s.age=s.quiet=s.loops=0;s.i=-1;s.from=null;s.turn=0;s.live=false
}
function available71(){
 return !ride&&!boostAction&&!railRide&&!hook&&!frozen18()&&!swimming9&&!peek&&!optic54&&!home26?.roll50&&!home26?.cases40?.blocked&&!surface13()&&(!mayhem56||match56.running)
}
function request71(i){
 if(hero.userData.kage75?.action||!available71()||!grounded){return false}
 if(paused)resume();
 if(act71.i===i&&act71.live){clearAct71();return true}
 beginAct71(i,true);return true
}
function beginAct71(i,live=false){
 const a=act71,j=hero.userData.joints,prev=a.turn;
 a.i=i;a.live=live;a.age=0;a.quiet=0;a.prev=prev;
 a.goal=live?delta(yaw+Math.PI-playerAngle):0;
 const bones=new Set([j?.head,j?.body,j?.pelvis]);
 for(const limb of [...j?.arms||[],...j?.legs||[]]){
   for(const part of Object.values(limb))if(part?.isGroup)bones.add(part)
 }
 a.from=Array.from(bones).filter(Boolean).map(x=>[x,x.position.clone(),x.quaternion.clone()])
}
function gesture71(d,i,u){
 d.lab={i,u,inGame:true};
 try{d.pose(i===8?time:times71[i]*u,0,false,0,-1,false,false,0,0,0,'auto','',0,0)}
 finally{d.lab=null}
}
function acting71(dt,move,basin){
 const a=act71,b=boostAction;
 if(b?.i===3||b?.i===4){
   const f=powerPhase();
   gesture71(hero.userData,8,b.i===3?(f<.15?f*2:f<.88?.3+(f-.15)*.46:.636+(f-.88)*.364/.12):f);return true
 }
 const onKey=pointer.fire||keys.KeyR||fireQueued||pointer.jump||keys.Space||jumpQueue>0;
 if(hero.userData.kage75?.action||!grounded||move>.09||onKey||basin||!available71()||tremor22.stagger||attackPose23()>.015||(!a.live&&(aimTimer>.05||fireWait>0||human.stage>0))){
   clearAct71();return false
 }
 if(a.i<0){
   a.quiet+=dt;
   if(a.quiet<1.35)return false;
   beginAct71(0)
 }
 a.age+=dt;
 if(a.age>=times71[a.i]){
   if(a.i===0&&++a.loops<2)a.age-=12;
   else if(a.i===0){a.loops=0;beginAct71(9)}
   else beginAct71(0)
 }
 const u=a.age/times71[a.i],ease=x=>{x=clamp(x,0,1);return x*x*(3-2*x)};
 a.turn=mix(a.prev,a.goal,ease(a.age/.34))*(1-ease((u-.89)/.11));
 hero.rotation.y=-playerAngle-a.turn;
 gesture71(hero.userData,a.i,u);
 if(a.age>=.18)a.from=null;
 if(a.from){
   const blend=1-ease(a.age/.18);
   for(const [part,pos,q] of a.from){part.position.lerp(pos,blend);part.quaternion.slerp(q,blend)}
 }
 return true
}
function buttons71(){
 if(mayhem56&&!match56.running)return '';
 const ready=available71()&&grounded;
 const glyph=[
 'M4 13V8a1.35 1.35 0 0 1 2.7 0v4V5a1.4 1.4 0 0 1 2.8 0v6V3.8a1.4 1.4 0 0 1 2.8 0V11 5a1.4 1.4 0 0 1 2.8 0v9l2.3-2.3c1.9-1.9 4.1.1 2.7 2l-3.5 5.1C13.5 23.4 4 23.4 4 13Z',
 'M6 3h12v5c0 9-12 9-12 0V3ZM6 5H2q0 7 5 7m11-7h4q0 7-5 7M12 15v5m-5 1h10',
 'M12 2l2.9 6.7L22 10l-5.2 5 .9 7-5.7-3.2L5.8 22l1-7-5-5 7.2-1.3Z'
 ];
 return '<div class="act71">'+['Hello','Cheer','Solo'].map((word,j)=>'<button '+(ready?'':'disabled ')+'title="'+word+' ('+'YUO'[j]+')" data-act="emote'+[6,7,9][j]+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.84" stroke-linejoin="round" stroke-linecap="round"><path d="'+glyph[j]+'"/></svg>'+word+'</button>').join('')+(ready?'':'<small>Stand on solid ground to pose.</small>')+'</div>'
}
// Ripcord steers with the same move vector as on foot. The glider slows a
// fall and never replaces the room collision, step or lift pad code.
function startPower71(i){
 const isPilot=i===3;
 if(swimming9||home26?.roll50||hide18.play||hide18.grab)return;
 clearAct71();
 const angle=isPilot&&hypot(vel.x,vel.z)>1?playerAngle:yaw;
 boostAction={i,start:time,duration:isPilot?2.7:.855,bearing:angle,hit:false};
 playerAngle=angle;aimTimer=0;landingPulse=0;
 coolUntil=time+(isPilot?4.6:2.6);
 if(isPilot){
   if(grounded||coyote>0){vel.y=14.05;airJump=false}
   else vel.y=max(-2.56,vel.y);
   jet=false;jetDelay=.35;coyote=burstLeft=0;grounded=false;
   spark(player,14,0x76ffec,4);sfx('ripcordGlide71','pad')
 }else{
   sfx('axleWindup71','pew')
 }
 powerHUD()
}
function pilot71(vx,vz,input,dt){
 const a=boostAction;
 if(a?.i!==3)return;
 const angle=input>.12?atan2(vx,-vz):yaw;
 a.bearing+=delta(angle-a.bearing)*(1-Math.exp(-dt*8.7));
 playerAngle=a.bearing
}
function flyPunch71(a,f){
 if(f>=1||swimming9||ride||railRide||hook||pointer.fire||fireQueued||keys.KeyR||jumpQueue>0){
   boostAction=null;return
 }
 if(a.i===3){
   if(grounded&&time-a.start>.13){boostAction=null;return}
   vel.x=sin(a.bearing)*11.68;vel.z=-cos(a.bearing)*11.68;
   vel.y=max(-2.58,vel.y);jet=false;
   if(time>(a.plume||0)){
     a.plume=time+.115;
     for(const s of [-1,1])spark(V(player.x+cos(a.bearing)*s*.92,player.y+.96,player.z+sin(a.bearing)*s*.92),1,0x8bffed,1.08)
   }
 }else{
   playerAngle=yaw;
   if(f<.58){vel.x*=.22;vel.z*=.22}
   if(!a.hit&&f>=.465){
     a.hit=true;
     const dir=V(sin(playerAngle),0,-cos(playerAngle)),p=player.clone();p.y+=.84;
     p.addScaledVector(dir,min(1.58,max(.04,roomHit(p,dir,1.74)-.09)));
     if(mayhem56)boom56(p,4.17,-1);
     scatter(p,4.17,28,0x45ebff,-1,.37);spark(p,14,0xffdc37,5);
     shake=max(shake,.085);sfx('axlePunch71','boom')
   }
 }
}
function cancelPower(){hero?.userData.abort75?.();clearAct71();boostAction=null}
function dress(i,s,c=null,write=true){
 if(!canWear65(i,s))return false;
 c=typeof c==='string'&&/^#[0-9a-f]{6}$/i.test(c)?c:null;
 clearAct71();const changing=crewIndex!==i||!write;if(changing)cancelPower();const key=id65(i,s);
 if(write)lastWeapon[crewIndex]=weapon;
 crewIndex=i;crewSkin=s;crewTint=c;
 if(changing){guns.splice(10,3,...heroKits[i]);weapon=lastWeapon[i];rearm()}
 const last=hero;
 if(!loadedKits.has(key))loadedKits.set(key,buildHero(i,s));
 hero=loadedKits.get(key);hero.userData.setTint(c);applySuit65();rides[0].obj.userData.setPilot(hero,i);if(ride?.i>=4)ride.obj.userData.setPilot?.(hero,i);
 if(hero!==last){last.userData.abort75?.();hero.userData.abort75?.();scene.remove(last);scene.add(hero);hero.position.copy(player);hero.rotation.y=-playerAngle}
 $('power').innerHTML=powerIcon(i);$('power').style.background=['#ffa96d','#ffa1b9','#c59aff','#ffa462','#68e6ff'][i];$('power').title=powers[i]+' (C)';$('power').ariaLabel=powers[i];
 stats.heroKit={i,s,c};if(mayhem56)ticket13.suit65=s;
 if(write){updateGear();save()}return true
}
function initCrew(){
 startSuits65();
 let kit=stats.heroKit||{i:0,s:0,c:null};
 if(!canWear65(kit.i,kit.s))kit={i:mayhem56?ticket13.hero:0,s:0,c:null};
 dress(kit.i,kit.s,kit.c,false);skillButton23('power',usePower)
}
function powerHUD(){
 if(ride?.i===3){rexHUD13();return}
 let b=$('power'),fold=boostAction?.i===3,cool=fold?0:Math.ceil(coolUntil-time);
 if(b.classList.toggle('gliding71',fold)||b.ariaLabel==='Fold wings'){
   b.ariaLabel=fold?'Fold wings':powers[crewIndex];b.title=b.ariaLabel+' (C)'
 }
 b.hidden=!!ride||!!railRide;
 if(cool>0){b.dataset.cool=cool;b.disabled=true}else{delete b.dataset.cool;b.disabled=false}
}
function usePower(){if(frozen18()||hero.userData.kage75?.action)return;
 if(home26?.cases40?.blocked)return;
 if(ride?.i===3){rexAction13(1);return}
 if(!paused&&boostAction?.i===3){boostAction=null;powerHUD();return}
 if(paused||ride||peek||time<coolUntil||railRide)return;
 if(crewIndex>=3){if(!railRide){hook=null;startPower71(crewIndex)}return}
 clearAct71();
 hook=null;const i=crewIndex,y=i===2?yaw:hypot(vel.x,vel.z)>1?playerAngle:yaw;playerAngle=y;
 boostAction={i,start:time,duration:[.45,1.5,.65][i],dir:V(sin(y),0,-cos(y))};
 coolUntil=time+[2.6,5,6][i];landingPulse=0;
 if(i===1){
   const center=player.clone().addScaledVector(up,1.07);
   const n=underMode?blast8(center,13.5,'puppet'):collectToys(tagCandidates(center,boostAction.dir,13.5,-1,7,true),center,true,-1);
   toast(n?'Puppet spell ×'+n:'Puppet spell',n?'Watch the strings!':'Try it near small toys',1,1.35);
   sfx('puppet');wave(center,0xf76db5,4.8)
 }else{
   if(grounded||sustainedFlight())airJump=true;
   jetDelay=.29;burstLeft=coyote=0;grounded=false;
   if(i===0){vel.y=3.7;sfx('dash')}
   else{shadowDouble();vel.y=3.9;sfx('shadow');toast('Shadow step','The patrol will chase your double',1,1.6)}
 }
 spark(player,26,[yellow,0xff7698,purple][i],8);powerHUD();setStat(['special0','puppetCast','shadowCast'][i],1)
}
function powerPhase(){if(!boostAction)return 0;return clamp((time-boostAction.start)/boostAction.duration,0,1)}
function powerDrive(dt){
 let a=boostAction;if(!a)return;
 const f=powerPhase();
 if(a.i===3||a.i===4){flyPunch71(a,f);return}
 if(a.i===0){vel.copy(a.dir).multiplyScalar(36);vel.y=2.5;grounded=false;spark(player,2,hot,4)}
 if(a.i===2&&f>.2&&f<.74){
   vel.copy(a.dir).multiplyScalar(47);vel.y=.62;grounded=false;jet=false;
   spark(player,3,f<.5?0xa578fc:0xd9d9ff,3)
 }
 if(a.i===2&&f>=.74&&!a.out){a.out=true;sfx('arrive');vel.multiplyScalar(.27);mist(player,1.5,0x6853cd)}
 if(f>=1)boostAction=null
}
function applyCode(){
 const text=$('lookCode').value.trim().toLowerCase().replace(/[ -]/g,''),m=text.match(/^([arkpx])([0-8])([a-f0-9]{6})$/);
 if(!m){$('codeMsg').textContent='Use an 8-character code starting with '+(fullCast71()?'A, R, K, P or X':legacyCast65()?'A, R or K':'A')+'.';return}
 const i='arkpx'.indexOf(m[1]),s=+m[2];
 if(!canWear65(i,s)){
   $('codeMsg').textContent=i>=3&&!fullCast71()?'Choose '+crewNames[i]+' in Free Roam or Mayhem Mode.':i!==0&&!legacyCast65()?'Astro leads this story. Try Rags or Kage in Free Roam.':!i&&s>=3?'Unlock '+skins[id65(i,s)]+' in this story first. Tap its lock for a clue.':'That outfit is not available.';
   return
 }
 dress(i,s,'#'+m[3]);resume();toast('Look equipped',crewNames[crewIndex]+' · '+skins[id65(crewIndex,crewSkin)],2)
}

const portraits=["astro.bb4cbb78932f1692.webp", "astro-skin-2.dd1a5d1507472ce4.webp", "astro-skin-3.60cb31649326437a.webp", "rags.064002a3d953020b.webp", "rags-skin-2.7e8b0118a757ef92.webp", "rags-skin-3.7884c648b319f6d5.webp", "kage.847af27bf9fb88c8.webp", "kage-skin-2.a02d6cbb918d931d.webp", "kage-skin-3.c193a37d00716447.webp","astro-skin-4.75e6cfb1653e9de3.webp","astro-skin-5.b1343963109d92a0.webp","astro-skin-6.3331add8bea2e389.webp","astro-skin-7.e59b5e3ecfe14a06.webp","astro-skin-8.e8beac12a7bc11f2.webp","astro-skin-9.b60f2365aa29c2f1.webp"];
portraits.push('ripcord.032bc57a5aa3867c.webp','axle.0dbc733072f52699.webp','kage-skin-4.137147489aaa4584.webp');
const homeIcons=[
 '<path d="M24 62V32L50 12l26 20v30Z" fill="#ffec9c"/><path d="M13 33 50 5l37 28-7 8-30-23-30 23Z" fill="var(--tm-antenna)"/><path d="M41 62V43a9 9 0 0 1 18 0v19" fill="var(--tm-visor)"/><circle cx="52" cy="50" r="2" fill="white"/><path d="M23 62H12q-11-19 8-19 3-16 13-10 6 3 2 14 6 4 1 15Z" fill="#68cd78"/><path d="M24 66V48M24 56l5-5"/><path d="M15 65h73"/>',
 '<path d="M19 11h20l11 14L61 11h20L58 43H42Z" fill="var(--tm-antenna)"/><circle cx="50" cy="42" r="24" fill="#ffaf15"/><circle cx="50" cy="42" r="19" fill="var(--tm-star)" stroke="#fff39b"/><path d="m50 25 5 11 12 1-9 8 2 12-10-6-10 6 2-12-9-8 12-1Z" fill="var(--tm-cream)"/>',
 '<g transform="rotate(-12,50,36)"><path d="M44 21V5h12v16M69 26l9-10" fill="white" stroke-width="7"/><rect x="39" y="2" width="22" height="9" rx="3" fill="var(--tm-visor)"/><circle cx="50" cy="40" r="26" fill="#199edf"/><circle cx="50" cy="40" r="20" fill="var(--tm-cream)"/><path d="M50 21v19l15-8" fill="var(--tm-antenna)" stroke="var(--tm-antenna)" stroke-width="4"/><circle cx="50" cy="40" r="2" fill="var(--tm-midnight)"/><path d="M5 32h13M1 42h16M10 52h10" stroke="white"/></g>',
 '<path d="m12 26 11 13 9-7 10 22-19 9ZM63 29 73 8l14 8-11 26-14 4Z" fill="var(--tm-antenna)"/><path d="M22 39h58v26H22z" fill="#ff943f"/><path d="m22 39-11-13h56l13 13Z" fill="#98512c"/><circle cx="47" cy="24" r="17" fill="var(--tm-visor)"/><path d="M32 20q14 12 31 3M47 7q-9 21 4 33" stroke="var(--tm-cream)"/><path d="m14 52 8-13h58l9 13H63l-12-9-11 9Z" fill="var(--tm-star)"/><path d="m51 45 3 7 7 1-6 5 2 7-6-4-7 4 2-7-6-5 8-1Z" fill="var(--tm-cream)"/>'
];
function bigArt(i){return '<svg class="bArt" viewBox="0 0 100 72" stroke="var(--tm-midnight)" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" fill="none">'+homeIcons[i]+'</svg>'}
function teamPic(){
 if(fullCast71()){
   const cast=[1,2,3,4,0].filter(i=>i!==crewIndex);
   cast.push(crewIndex);
   return '<div class="teamPic squad71">'+cast.map(i=>'<img alt="" src="'+portraits[id65(i,crewIndex===i?crewSkin:0)]+'">').join('')+'</div>'
 }
 if(!legacyCast65())return '<div class="teamPic castStory65">'+[crewSkin===3?4:3,crewSkin===8?7:8,crewSkin].map((s,j)=>'<img alt="" src="'+portraits[id65(0,s)]+'">').join('')+'</div>';
 return '<div class="teamPic">'+[1,2,0].map(i=>'<img alt="" src="'+portraits[id65(i,crewIndex===i?crewSkin:0)]+'">').join('')+'</div>'
}
function pauseHome(){
 const card=(idx,title,c,art)=>'<button class="fun" data-tab="'+idx+'" style="--t:'+c+'"><span class="graphic">'+art+'</span><span>'+title+'</span></button>';
 return '<div class="pauseHome"><div class="pauseHead"><div class="logo brand15" role="img" aria-label="Tiny Mayhem"></div><span class="miniMedal">'+icon('star')+missions.filter(done).length+' / '+missions.length+'</span><button role="switch" aria-checked="'+!!stats.extendedJetpack+'" aria-label="Extended jetpack" data-act="toggleFlight" id="jetMode">Extended jetpack<span aria-hidden="true" class="jetState">'+(stats.extendedJetpack?'On':'Off')+'</span></button></div><div class="funGrid">'+
 card(7,'Heroes','var(--tm-visor)',teamPic())+card(5,'Rooms','#87e8af',bigArt(0))+card(1,'Toy box','#ff9e79',bigArt(3))+
 card(0,'Missions','var(--tm-star)',bigArt(1))+card(2,gameMode13==='roam'?'World':'Trials','#c9b2ff',bigArt(2))+card(4,'Stickers','#ffb9cd',sticker(5))+
 '</div><div class="pauseFoot"><button data-tab="3" class="less"><span>?</span> Help</button><button data-act="play" class="letsGo"><svg viewBox="0 0 30 30"><path fill="white" d="M6 4Q6 1 10 3L26 13Q29 15 26 17L10 27Q6 29 6 26Z" stroke="var(--tm-midnight)" stroke-width="3"/></svg>Play</button><button class="less sound">'+icon(soundOn?'audio':'mute')+'Sound</button></div></div>'
}
// The original nine global portrait slots and the original local outfit IDs
// in the save stay fixed. Astro's new local IDs 3–8 use portrait slots 9–14.
const wardrobe65=[
 {name:'Honey Comet',color:'#ffcd54',dye:'ffae11',place:'Backyard',goal:'Sun catcher',hint:'Water the seed in the backyard garden. Bounce up to the flower and catch the sunshine.',test:s=>s.petal11>=1,cue:'suitHoney65'},
 {name:'Pocket Arcade',color:'#ff82a3',dye:'ff397b',place:'Bedroom',goal:'Jet Cat',hint:'Find Jet Cat on the computer keyboard in the bedroom. Score 100 points in one game.',test:s=>s.jetBest>=100,cue:'suitArcade65'},
 {name:'Dial Tone',color:'#b6a0ff',dye:'9761ff',place:'Nursery door',goal:'One more page',hint:'Find the missing page with Quill. Read it to Bunny through the tin can at the nursery door.',test:s=>s.owlBooks12>=3,cue:'suitDial65'},
 {name:'Tiny Express',color:'#ff9476',dye:'e93235',place:'Buttercup Court',goal:'The missing wheel',hint:'Repair Pip’s lift in the nursery and bring the wheel back to Axle in the wooden crate.',test:s=>!!s.won18train,cue:'suitExpress65'},
 {name:'Crown Guard',color:'#89b9ff',dye:'2452d1',place:'Orchard End',goal:'A place of our own',hint:'Build the Watchtower at the castle. Climb the steps on the right and raise the pennant.',test:s=>!!s.fort50_home,cue:'suitCrown65'},
 {name:'Neon Kitsune',color:'#f7a0da',dye:'ff267d',place:'Velvet House',goal:'A flying entrance',hint:'Snap the striped clapper in the lantern hall. Beat the dominoes to the star tin and ride the fox as it springs out.',test:s=>!!s.home26_28_fox38,cue:'suitFox65'}
];
skins.push(...wardrobe65.map(o=>o.name),'Classic','Classic','Mantis');
tints.push(...wardrobe65.map(o=>o.dye),'fa521d','1748ea','f1253e');
const tones65=['#ffb677','#96aeff','#64e3ea','#ffa5af','#d6a7ff','#ffcd52','#b1bfff','#8bebc7','#ff935c',...wardrobe65.map(o=>o.color),'#ffa861','#6fcfff','#60e3c3'];
// IDs 15 and 16 follow Astro’s six unlocks. Leave old portrait, save and code IDs untouched.
const id65=(i,s)=>i===2&&s===3?17:i>=3?12+i:i===0&&s>=3?s+6:3*i+s;
const fullCast71=()=>gameMode13==='roam'||mayhem56;
const suitCount71=i=>i===0?9:i===2?4:i>=3?1:3;
const kit65=k=>k===17?[2,3]:k>=15?[k-12,0]:k>=9?[0,k-6]:[Math.floor(k/3),k%3];
const legacyCast65=()=>!story13||stats.legacyCast65===1;
const suitProgress65=()=>wardrobe65.reduce((mask,o,n)=>o.test(stats)?mask|1<<n:mask,0);
let seenSuits65=0;
const rewardLine65=[];
function canWear65(i,s){
 if(!Number.isInteger(i)||!Number.isInteger(s)||i<0||i>=(fullCast71()?crewNames.length:3)||s<0||s>=suitCount71(i))return false;
 if(mayhem56&&i!==ticket13.hero)return false;
 if(i!==0&&!legacyCast65())return false;
 return i!==0||!story13||s<3||wardrobe65[s-3].test(stats)
}
function startSuits65(){
 if(mayhem56&&(!Number.isInteger(ticket13.hero)||ticket13.hero<0||ticket13.hero>=crewNames.length))ticket13.hero=0;
 if(story13){
   // Keep the original three for older saves made as an alternate character.
   if(stats.legacyCast65==null)stats.legacyCast65=[1,2].includes(stats.heroKit?.i)?1:0;
   seenSuits65=suitProgress65()
 }
}
function checkSuits65(){
 const now=suitProgress65(),added=now&~seenSuits65;
 seenSuits65|=now;
 if(added)for(let n=0;n<6;n++)if(added&(1<<n))rewardLine65.push(wardrobe65[n]);
}
function tellSuit65(){
 if(!story13||!playing13||paused||ended13||surface13()||waiting18)return;
 checkSuits65();
 if(!rewardLine65.length||toastTime>0||human?.stage||$('hud').hidden)return;
 const suit=rewardLine65.shift();
 // Signal the host but let the Story ambience breathe in the clean build.
 sfx(suit.cue,'quiet65');
 toast(suit.name+' unlocked','Pause → Heroes to wear it',4,3.7);
 const badge=new Image();badge.className='earned65';badge.alt='';
 badge.src=portraits[9+wardrobe65.indexOf(suit)];$('toast').prepend(badge)
}
function applySuit65(){
 const ud=hero.userData;
 if(crewIndex!==0)return;
 if(ud.dial)ud.dial.icon=[0,1,2,3].includes(stats.call65)?stats.call65:0;
 if(ud.trick)ud.trick.target=crewSkin===7?Number(!!stats.guard65):Number(!!stats.fan65)
}
let rackHero65=0,rackDetail65=null,number65='';
function openRack65(which=crewIndex,detail=null){
 rackHero65=legacyCast65()&&!mayhem56?which:crewIndex;rackDetail65=detail;
 if(mayhem56){panel56(7);return}
 const page=$('page');page.innerHTML=crewPage();page.scrollTop=0
}
function afterSuit65(msg){
 if(mayhem56){panel56(6);return}
 resume();if(msg)toast(msg,skins[id65(crewIndex,crewSkin)],2)
}
function code65(){
 const i=rackHero65,s=i===crewIndex?crewSkin:0,k=id65(i,s);
 const tint=i===crewIndex?crewTint:null;
 return '<div class="codeBox"><label for="lookCode">Outfit code</label><input autocomplete="off" autocorrect="off" maxlength="10" spellcheck="false" id="lookCode" value="'+'ARKPX'[i]+s+(tint?tint.slice(1):tints[k]).toUpperCase()+'"><button data-act="enterCode">Equip</button></div><div id="codeMsg" role="status">Change the last six digits to try a custom color.</div>'
}
function detail65(s){
 const q=wardrobe65[s-3],hint=s===4?'Best score · '+Math.max(0,Number(stats.jetBest)||0)+' / 100':q.goal;
 return '<div class="clue65" style="--st:'+q.color+'"><div><img src="'+portraits[id65(0,s)]+'" alt=""></div><section><small>'+q.place+'</small><strong>'+q.name+'</strong><b>'+hint+'</b><p>'+q.hint+'</p><button data-act="rackBack">‹ All suits</button></section></div>'
}
function phone65(){
 return '<div class="phone65"><section><img src="'+portraits[11]+'" alt=""><strong>Dial Tone</strong><p>Call 808, 404 or 123. Look at the back of Astro’s helmet.</p><button data-act="rackBack">‹ All suits</button></section><div><output aria-live="polite">'+(number65+'···').slice(0,3)+'</output><div class="digits65">'+[1,2,3,4,5,6,7,8,9,'✕',0,'↻'].map((n,j)=>'<button data-act="number'+j+'" aria-label="'+(j===9?'Clear':j===11?'Redial':n)+'">'+n+'</button>').join('')+'</div></div></div>'
}
function crewPage(){
 if(rackDetail65==='phone')return phone65();
 if(typeof rackDetail65==='number')return detail65(rackDetail65);
 const i=rackHero65,one=mayhem56||!legacyCast65(),count=suitCount71(i);
 const top=one?'<div class="one65"><strong>'+crewNames[i]+'’s suits</strong>'+(mayhem56?'<button data-act="goals56">‹ Back</button>':'<span>'+ (3+bitCount(suitProgress65()))+' / 9</span>')+'</div>':
 '<div class="cast65'+(fullCast71()?' five71':'')+'">'+crewNames.slice(0,fullCast71()?crewNames.length:3).map((nm,h)=>'<button data-act="cast'+h+'" aria-pressed="'+(i===h)+'">'+(fullCast71()?'<img src="'+portraits[id65(h,h===crewIndex?crewSkin:0)]+'" alt="">':'')+nm+'</button>').join('')+'</div>';
 let tiles='';
 if(count===1){
   const n=id65(i,0),on=crewIndex===i;
   tiles='<button class="hero71" data-act="kit'+n+'" style="--st:'+tones65[n]+'" aria-pressed="'+on+'"><img src="'+portraits[n]+'" alt=""><span><b>'+powers[i]+'</b><small>'+powerText[i]+'</small><em>'+(on?'✓ Equipped':'Play as '+crewNames[i])+'</em></span></button>'
 }else for(let s=0;s<count;s++){
   const n=id65(i,s),lock=!canWear65(i,s),on=crewIndex===i&&crewSkin===s;
   tiles+='<button class="look65'+(on?' worn65':'')+(lock?' locked65':'')+'" data-act="kit'+n+'" style="--st:'+tones65[n]+'" aria-label="'+skins[n]+(lock?' · Unlock clue':on?' · Equipped':'')+'" aria-pressed="'+on+'"><img alt="" src="'+portraits[n]+'"><strong>'+skins[n]+'</strong>'+(on?'<i>✓</i>':lock?'<i>'+icon('lock')+'</i>':'')+'</button>'
 }
 const extra=i||crewIndex?'':crewSkin===5?'Dial a number':crewSkin===7?(stats.guard65?'Raise visor':'Lower visor'):crewSkin===8?(stats.fan65?'Three tails':'Nine tails'):'';
 const actions=extra?'<button data-act="suitAction">'+extra+'</button>':'';
 const help=count===1?'':story13&&i===0&&suitProgress65()!==63?'Tap a lock for a clue.':powers[i];
 return '<div class="rack65">'+top+'<div class="tiles65">'+tiles+'</div>'+(help||actions?'<div class="line65"><span>'+help+'</span>'+actions+'</div>':'')+((i===crewIndex)?buttons71():'')+(mayhem56?'':code65())+'</div>'
}
function rackAction65(a,j){
 if(/^emote[679]$/.test(a)){request71(j);return true}
 if(a==='suits65'){openRack65();return true}
 if(a==='rackBack'){openRack65(rackHero65);return true}
 if(/^cast[0-4]$/.test(a)){if(!mayhem56&&canWear65(j,0))openRack65(j);return true}
 if(a.startsWith('kit')&&/^kit\d+$/.test(a)){
   const [i,s]=kit65(j);
   if(!canWear65(i,s)){
     if(!i&&wardrobe65[s-3])openRack65(0,s);
     return true
   }
   if(crewIndex!==i||crewSkin!==s||crewTint)dress(i,s,null);
   if(mayhem56)panel56(6);
   else {resume();toast(skins[j],crewNames[i]+' · '+powers[i],2)}
   return true
 }
 if(a==='suitAction'&&crewIndex===0){
   if(crewSkin===5){number65='';openRack65(0,'phone');return true}
   if(crewSkin===7)stats.guard65=!stats.guard65;
   else if(crewSkin===8)stats.fan65=!stats.fan65;
   else return true;
   applySuit65();save();afterSuit65();return true
 }
 if(/^number\d+$/.test(a)&&rackDetail65==='phone'&&crewSkin===5&&!crewIndex){
   if(j===9)number65='';else if(j===11)number65=['000','808','404','123'][stats.call65||0]||'808';
   else number65+='123456789*0#'[j];
   if(number65.length===3){
     stats.call65=({'808':1,'404':2,'123':3})[number65]||0;
     applySuit65();save();afterSuit65(['A little love','Jet Cat','A little ghost','Golden duck'][stats.call65]);return true
   }
   $('page').querySelector('output').textContent=(number65+'···').slice(0,3);return true
 }
 return false
}

const familyURL="album.af360f26bdc548fd.webp";
// Project Spark. The cellar and the crawl spaces are in isolated sectors of the same scene.
// Keep their collision grids separate from patrol navigation on the two main floors.
let underMode=0,bugGrace=0,bugsReady=false,hearts8=4,hurtFade=0,lastCell=-1;
let cellarTarget=-1,light8=true,checkpoint8=22,ventStart=-1,ventFloor=-1,enterAt8=-1;
