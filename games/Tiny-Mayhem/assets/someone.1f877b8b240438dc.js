'use strict';
function* bellHouse39(h){
 const slides=h.slides39||[],holes=[],hand={x:0,y:0,z:0,weight:0};
 let installed=false,noise;
 function roll(d,p,moving){
   const ac=audioCtx;
   if(!ac||!soundOn||ac.state!=='running'||abs(d.y-p.y)>37)return;
   const volume=.126*clamp(1-hypot(d.x-p.x,d.z-p.z)/98,0,1)**1.4;
   if(volume<.004)return;
   const now=ac.currentTime;
   if(moving){
     if(!noise){
       const n=Math.floor(ac.sampleRate*.63);
       noise=ac.createBuffer(1,n,ac.sampleRate);
       const r=noise.getChannelData(0),rand=seed8(2539);
       let sm=0;
       for(let i=0;i<n;i++)r[i]=(sm=.72*sm+.28*(rand()*2-1))*(.7+.3*cos(tau*i/n*12))
     }
     const src=ac.createBufferSource(),filter=ac.createBiquadFilter(),env=ac.createGain(),len=d.motion>0?.54:.61;
     src.buffer=noise;
     filter.type='bandpass';filter.Q.value=.85;
     filter.frequency.setValueAtTime(224,now);
     filter.frequency.exponentialRampToValueAtTime(900,now+.12);
     filter.frequency.exponentialRampToValueAtTime(242,now+len);
     env.gain.setValueAtTime(.0001,now);env.gain.linearRampToValueAtTime(volume*1.78,now+.09);
     env.gain.linearRampToValueAtTime(.0001,now+len);
     src.connect(filter);filter.connect(env);env.connect(ac.destination);src.start(now);src.stop(now+len+.01)
   }
   // Roller tick or the soft double clack of wood meeting the stop.
   for(let j=0;j<2;j++){
     const s=ac.createOscillator(),env=ac.createGain(),t=now+.031*j,span=j?.054:.127;
     s.type='triangle';s.frequency.setValueAtTime((j?837:196)*(moving?1.4:.83),t);
     s.frequency.exponentialRampToValueAtTime(j?232:58,t+span);
     env.gain.setValueAtTime(.0001,t);env.gain.exponentialRampToValueAtTime(volume*(j?.23:.76)*(moving?.59:1),t+.005);
     env.gain.exponentialRampToValueAtTime(.0001,t+span);
     s.connect(env);env.connect(ac.destination);s.start(t);s.stop(t+span+.009)
   }
 }
 function tick(dt,t,p,b){
   const enabled=b?.enabled&&!tour31;
   hand.weight=0;
   if(enabled)b.doorHand=hand;
   for(const d of slides){
     if(!enabled){
       if(d.u!==1){d.u=1;d.place(1)}
       d.hold=0;d.motion=0;continue
     }
     // Start the opening before knees reach the doorsill. Keep enough
     // clearance for a toy following a person or travelling in a vehicle.
     const occupant=b.p,present=abs(p.y-d.y)<39.5&&p.y>d.y-3.4,
       resident=abs(occupant.y-d.y)<17,
       onTrack=(v,x,z)=>abs(v.x-d.x)<x&&abs(v.z-d.z)<z;
     const trigger=clamp(5.65+.469*(b.speed||0),11.4,24.6);
     const arrive=(resident&&onTrack(occupant,14.8,trigger))||(present&&onTrack(p,ride?14:10,ride?24:14));
     // Reach for the brass pull (recessed on the hall side). Release
     // it once the rollers have enough momentum to clear her shoulders.
     if(resident&&d.u<.82&&onTrack(occupant,10,trigger+3.3)){
       const x=d.leaf.position.x-d.hand*6,side=(occupant.z-d.z)*d.f;
       const weight=clamp((trigger+3.3-abs(side))/3.3,0,1)
          *clamp((.82-d.u)*3.8,0,1)*clamp((10-abs(occupant.x-x))/4,0,1);
       if(weight>hand.weight){
         hand.weight=weight;hand.x=x;hand.y=d.y+17;hand.z=d.z+d.f*(side>0?1.93:-.63)
       }
     }
     if(arrive)d.hold=t+2.42;
     const want=d.hold>t?1:0;
     if(!installed){d.u=want;d.place(want);continue}
     if(want===d.u){d.motion=0;continue}
     const sign=want?1:-1,step=dt*(sign>0?1.88:1.31);
     const next=clamp(d.u+step*sign,0,1),q=next*next*(3-2*next);
     const mid=d.x+d.hand*q*18.18;
     // If someone is standing against the parked panel, stop short
     // rather than sweep a body sideways. Always allow motion away.
     const unsafe=(v,r)=>abs(v.z-d.z-d.f*.16)<r+.652&&abs(v.x-mid)<r+8.98&&abs(v.x-mid)<abs(v.x-d.leaf.position.x);
     if((present&&unsafe(p,ride?1.72:.48))||(resident&&unsafe(occupant,4.82)))continue;
     if(d.motion!==sign){
       d.motion=sign;
       if(t-d.snd>.42){roll(d,p,true);d.snd=t}
     }
     d.u=next;d.place(q);
     if(d.u===want){d.motion=0;roll(d,p,false)}
   }
   installed=!!enabled
 }
 // Each open face is also the escape route. No script locks the player
 // in cover. The roof, base and returns are real surfaces for toys and
 // participate in sight and hearing checks, just like existing furniture.
 const ink=0x192534,teal=0x167771,cream=0xffedc8,red=0xbb3633,
   honey=0xe99638,brass=0xe9af4e,steel=0x92a3a8;
 function refuge(name,x,y,z,angle,W,H,D,k){
   const q=group(h.g,x,y,z);
   q.rotation.y=angle;
   const c=Math.round(cos(angle)),s=Math.round(sin(angle)),
      B=(a,b,d,w,u,v,col,r=0,solid=false)=>{
        if(solid)h.box(x+a*c+d*s,y+b,z-a*s+d*c,c!==0?w:v,u,c!==0?v:w);
        return r>0?roundBox(q,a,b,d,w,u,v,col,r):cube(q,a,b,d,w,u,v,col)
      };
   holes.push({name,x,y,z,r:Math.min(W/2-.48,D/2-.31)});
   yShade11(q,0,.021,0,W*1.58,D*1.62,.69);
   B(0,.133,0,W,.224,D,k,.08,true);
   B(0,H-.174,0,W,.378,D,k,.11,true);
   B(0,H/2,-D/2+.15,W-.034,H-.424,.29,k,.065,true);
   for(let i of [-1,1])B(i*(W/2-.168),H/2,.067,.322,H-.404,D-.235,k,.034,true);
   // Interior shadows stay in the same batch. Keep clearance at the lip.
   B(0,H/2,-D/2+.304,W-.656,H-.61,.07,0x402736);
   B(0,.258,-.107,W-.55,.055,D-.473,0x74434a);
   B(0,H-.384,0,W-.49,.069,D-.34,0x573237);
   yShade11(q,0,.245,-.641,W*1.53,D*1.72,.87);
   return {q,B}
 }
 {
   // A replacement wheel came in this red racing crate. The open mouth
   // points along the lift lane. A few washers have rattled to the floor.
   const W=8.44,H=5.47,D=7.18,{q,B}=refuge('Wheel crate',-137,0,-42,pi/2,W,H,D,0x893b2c);
   for(let i of [-1,1]){
     for(let j=0;j<5;j++){
       B(i*4.242,(j+.5)*1.008+.22,0,.088,.961,D-.26,j===3?cream:red);
       if(i===1)B(0,H+.042,(j-2)*1.329,W-.25,.131,1.231,j===2?cream:red)
     }
     for(let z0 of [-2.64,2.64]){
       B(i*4.3,H/2,z0,.21,H+.042,.55,ink,.04);
       for(let y0 of [.68,H-.68]){
         cyl(q,4.431*i,y0,z0,.133,.115,steel,10).rotation.z=pi/2
       }
     }
     for(let j=-3;j<=3;j++)for(let u of [-1,1]){
       B(i*4.309,3.748+.169*u,j*.579,.073,.33,.545,(j+(u+1)*.5)%2?ink:cream)
     }
     B(0,H+.156,i*2.64,W+.324,.215,.55,ink,.053);
     B(0,.148,i*3.61,W+.018,.218,.15,steel);
     B(4.032*i,H*.5,D*.51,.418,H+.038,.244,ink,.041);
     B(i*4.013,1.02,D*.504,.24,1.74,.399,red,.063)
   }
   B(0,H-.267,D*.507,W+.121,.615,.27,ink,.063);
   for(let j=-5;j<=5;j++)B(j*.716,H-.29,D*.53,.46,.449,.09,j%2?cream:red);
   B(0,H+.135,0,4.85,.055,2.72,cream).rotation.y=-.083;
   for(let i=0;i<8;i++)B(-1.57+.32*i,H+.192,0,i%3?.203:.087,.077,1.38,ink);
   for(let [x,z] of [[-2,4.23],[-1.39,4.95],[1.6,4.39]]){
     const o=mesh(q,new T.TorusGeometry(.298,.096,6,14),steel,x,.129,z);
     o.rotation.x=pi/2
   }
 }
 yield;
 {
   // The red sock from the washer is spilling over the edge of a fallen
   // cane hamper against the mudroom bench. Leave its mouth wide.
   const W=8.79,H=5.98,D=8.14,
      {q,B}=refuge('Laundry hamper',31,0,-117.5,-pi/2,W,H,D,0x8d5633);
   for(let i=-6;i<=6;i++){
     const k=i%3?0xe4a85d:0xf7c37a;
     B(.649*i,H+.041,0,.449,.152,D-.061,k);
     for(let j of [-1,1])B(j*4.399,H/2,.57*i,.123,H-.184,.38,k);
   }
   for(let i=-6;i<=6;i++){
     const k=i%2?0xd89346:0xe79e51;
     B(0,H+.091,.545*i,W+.162,.157,.293,k);
     for(let j of [-1,1])B(4.449*j,H/2,.54*i,.153,H,.245,k);
   }
   for(let j of [-1,1]){
     for(let i=-4;i<=4;i++)B(j*4.482,3+.572*i,0,.137,.247,D-.58,i%2?0xc77a38:0xf3bc72);
     for(let a of [-1,1])B(j*4.312,3,a*4.02,.71,H+.45,.486,teal,.14);
     B(0,H-.041,4.008*j,W+.38,.593,.469,teal,.174);
     B(0,.173,4.028*j,W+.28,.287,.351,teal,.078);
     B(j*4.422,H-.135,4.24,.314,.291,.134,cream)
   }
   for(let j of [-1,1]){
     B(j*2.76,H+.211,3.59,.328,.335,1.119,cream,.052);
     B(j*2.764,H-.106,4.278,.329,.551,.285,cream,.11)
   }
   const cloth=group(q,-2.97,.105,3.96);
   cloth.rotation.y=-.21;
   roundBox(cloth,0,.16,-.69,1.12,.321,3.72,red,.139);
   roundBox(cloth,.38,.186,1.23,1.89,.337,1.044,red,.144);
   for(let z of [-1.89,-1.5])cube(cloth,0,.316,z,1.044,.055,.196,cream)
 }
 yield;
 {
   // An open calico bin by the stack of fabric boxes. Contrast binding,
   // folded scraps and a herringbone seam echo the quilted race jacket.
   const W=7.69,H=3.85,D=7.89,{q,B}=refuge('Calico bin',123,52,86,pi,W,H,D,teal);
   for(let i of [-1,1]){
     B(0,H-.136,D*.504*i,W+.26,.48,.293,cream,.083);
     B(0,.126,D*.51*i,W+.22,.182,.191,cream,.062);
     B(i*W/2,H-.101,0,.249,.462,D+.26,cream,.083);
     B(i*(W/2-.099),H*.5,D*.501,.428,H-.49,.286,cream,.071);
     for(let j=-4;j<=4;j++){
       B(i*(W/2+.046),1.92,j*.739,.151,.53,.53,(j%2?0xf19560:cream)).rotation.x=.785;
       for(let u of [-1,1])B(i*(W/2+.065),1.94+u*1.039,j*.739,.129,.14,.35,cream)
     }
     B(i*3.28,H+.037,0,.24,.127,D-.143,brass)
   }
   B(0,H+.041,-.136,4.89,.129,3.846,0xac374c,.04);
   B(0,H+.124,-.136,4.26,.092,3.264,cream,.039);
   for(let i of [-1,1])for(let j of [-1,1])
    B(i*1.013,H+.191,-.136+j*.737,.85,.068,.85,(i*j>0)?red:honey).rotation.y=.78;
   // A ribbon leads into the shade and curls under the lining.
   for(let i=0;i<16;i++){
     const z=1.1+i*.35;
     B(1.09+.448*sin(i*.5),(z<4?.331:.097)+(i%2)*.009,z,.82,.076,.39,i%4?0xe9952f:cream).rotation.y=.533*cos(i*.5)
   }
 }
 yield;
 h.doors39={tick,holes,slides};
 yield
}

// Mrs Bell. Same crown, socket sculpture and joint lengths as the scale rig.
// Clip and bow, fitted double-stitched bib, chalk and shears, stitched shoes.
function bellRig39(parent){
 const S=scale30.cm(scale30.adult)/24.271473414; // Neutral crown of Bell's fitted hairstyle.
 const ink=0x18203b,ivory=0xffefcf,white=0xfffdf1,lemon=0xffd04b,gold=0xffb62a,
   red=0xe34546,berry=0xa0243a,teal=0x136863,mint=0x68d7bb,pine=0x0d494e,navy=0x21365d,
   rust=0x98422f,honey=0xf9ad26,brass=0xf4ab43,copper=0x994f33,blue=0x246cc4,denim=0x274c95,
   skin=0xe6a174,flush=0xe77657,hair=0x392031,lock=0x592937,glint=0x974534,
   pants=0x293550,shirt=0xffb56d,shoe=0xa54836;
 const p=group(parent),pel=group(p),ch=group(pel),neck=group(ch,0,10.017,.141),limbs=[];
 p.scale.setScalar(S);p.name='Mrs Bell';
 const fabric=new T.MeshPhongMaterial({vertexColors:true,shininess:19,specular:0x14111c});
 let panel32="";
 const bcol=new T.Color(),mt=new T.Matrix4(),nm=new T.Matrix3(),tv=V(),nrm=V(),unit=V(1,1,1),qrot=new T.Quaternion(),eul=new T.Euler(),pos=V();
 // Shapes are reused while building this figure. Cloth undercuts get a soft baked shade.
 const balls=new Map(),blocks=new Map();
 let P,N,C,I;
 function part(parent,name,draw,mat=fabric){
  P=[];N=[];C=[];I=[];panel32=name;draw();
  const geo=new T.BufferGeometry();geo.setIndex(I);
  for(let [k,a] of [['position',P],['normal',N],['color',C]])geo.setAttribute(k,new T.Float32BufferAttribute(a,3));
  geo.computeBoundingSphere();P=N=C=I=null;
  const o=new T.Mesh(geo,mat);o.name=name;parent.add(o);return o
 }
 function add(geo,c,x=0,y=0,z=0,rx=0,ry=0,rz=0,w=1,h=1,d=1){
  if(rx?.isQuaternion)qrot.copy(rx);else qrot.setFromEuler(eul.set(rx,ry,rz,'YXZ'));
  mt.compose(pos.set(x,y,z),qrot,unit.set(w,h,d));nm.getNormalMatrix(mt);bcol.setHex(c);
  const j=P.length/3,at=geo.attributes,nt=at.normal;
  for(let i=0;i<at.position.count;i++){
   tv.fromBufferAttribute(at.position,i).applyMatrix4(mt);nrm.fromBufferAttribute(nt,i).applyNormalMatrix(nm);
   let a=.963+.105*nrm.y-.072*max(0,-nrm.z);
   // Shadows caught at the hems, under the raised collar and down the inseam.
   // Baked once at construction. No shader pass or per-frame update.
   if(panel32==='outfit'){
    a*=.98-.216*max(0,1-abs(tv.y-6.618)*1.131)-.19*max(0,1-abs(tv.y-7.939)*.96)-.099*max(0,1-tv.y*.71);
    if(tv.y>7.99)a*=.62
   }else if(panel32==='hair')a*=.96+.076*nrm.y-.18*max(0,-tv.y/2.9);
   else if(panel32==='thigh')a*=.852+.148*clamp(tv.y*.764,0,1);
   else if(panel32==='shin')a*=.893+.117*clamp(tv.y*.964,0,1);
   else if(panel32==='shoes')a*=.91+.13*clamp(tv.y+.507,0,1);
   else if(panel32==='fingers'||panel32==='thumb')a*=.952+.063*max(-1,-tv.y);
   else if(panel32==='sleeve'||panel32==='forearm')a*=.99+.087*nrm.x*nrm.x-.123*max(0,1-abs(tv.y-3.47)*1.572);
   else if(panel32==='seat')a*=.81;
   P.push(tv.x,tv.y,tv.z);N.push(nrm.x,nrm.y,nrm.z);C.push(a*bcol.r,a*bcol.g,a*bcol.b)
  }
  const idx=geo.index;if(idx)for(let v of idx.array)I.push(v+j);
  else for(let k=0;k<at.position.count;k++)I.push(j+k)
 }
 function O(x,y,z,w,h,d,c,rz=0,ry=0,rx=0,n=10){
  if(!balls.has(n))balls.set(n,new T.SphereGeometry(1,n,max(4,n>>1)));
  add(balls.get(n),c,x,y,z,rx,ry,rz,w,h,d)
 }
 function B(x,y,z,w,h,d,r,c,rz=0,ry=0,rx=0){
  if(min(w,h,d)<.127&&max(w,h,d)<1.66)r=0;
  let key=[w,h,d,r].join('/'),geo=blocks.get(key);
  if(!geo){
   geo=new T.BoxGeometry(w,h,d,r?3:1,r?3:1,r?3:1);
   const a=geo.attributes.position,n=geo.attributes.normal;
   if(r){
    r=min(r,w*.49,h*.49,d*.49);
    for(let i=0;i<a.count;i++){
     tv.fromBufferAttribute(a,i);pos.set(Math.sign(tv.x)*(w*.5-r),Math.sign(tv.y)*(h*.5-r),Math.sign(tv.z)*(d*.5-r));
     if(abs(tv.x)<w*.4)tv.x=pos.x;if(abs(tv.y)<h*.4)tv.y=pos.y;if(abs(tv.z)<d*.4)tv.z=pos.z;
     tv.sub(pos).normalize();n.setXYZ(i,tv.x,tv.y,tv.z);tv.multiplyScalar(r).add(pos);a.setXYZ(i,tv.x,tv.y,tv.z)
    }
   }
   blocks.set(key,geo)
  }add(geo,c,x,y,z,rx,ry,rz)
 }
 // Horizontal sections [elevation, half width, half depth, z offset, x offset].
 function shape(rows,c,n=16,edge=1){
  const buf=[],idx=[];let j=0;
  const pow=a=>Math.sign(a)*Math.pow(abs(a),edge);
  for(let [y,w,d=w,z=0,x=0] of rows){
   for(let i=0;i<n;i++){
    const a=tau*i/n;buf.push(x+pow(sin(a))*w,y,z+pow(cos(a))*d);
    if(j){const k=j*n+i,l=j*n+(i+1)%n;idx.push(k-n,l-n,k,l-n,l,k)}
   }j++
  }
  // Split the cap normals from the fabric sides.
  const k=j*n;buf.push(...buf.slice(0,n*3),...buf.slice((j-1)*n*3));
  for(let i=1;i<n-1;i++){let u=k+n;idx.push(k,k+i+1,k+i,u,u+i,u+i+1)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(buf,3));g.setIndex(idx);g.computeVertexNormals();add(g,c)
 }
 function band(y,h,w,d,c,z=0,r=.055,n=16,edge=1){
  if(n===16&&w<1.37)n=12;
  if(h<.153){shape([[y-h*.5,w,d,z],[y+h*.5,w,d,z]],c,n,edge);return}
  r=min(h*.4,r);shape([[y-h*.5,w-r,d-r,z],[y-h*.5+r,w,d,z],[y+h*.5-r,w,d,z],[y+h*.5,w-r,d-r,z]],c,n,edge)
 }
 function arc(points,r,c,n=0,rad=6){
  if(r<.071){rad=4;if(n)n=max(4,Math.round(n*.84))}
  else if(r<.125)rad=5;
  let curve=new T.CatmullRomCurve3(points.map(v=>V(...v)));
  add(new T.TubeGeometry(curve,n||max(4,points.length*2),r,rad,false),c)
 }
 function ringAt(x,y,z,r,w,c,ry=0,rx=0,sy=1){
  add(new T.TorusGeometry(r,w,5,r>.7?28:12),c,x,y,z,rx,ry,0,1,sy,1)
 }
 function dot(x,y,z,r,c,ry=0){
  add(new T.CylinderGeometry(r,r,.092,r>.5?20:12),c,x,y,z,pi/2,ry)
 }
 // One continuous surface from chin to hairline. The same mold is sampled at
 // both viewing distances. All of the contours are part of the mesh itself.
 const face=group(neck);
 face.scale.set(.602,.684,.667);
 const porcelain=new T.MeshPhongMaterial({vertexColors:true,shininess:9,specular:0x060507});
 function mold(distant=false){
  const around=distant?24:60,rows=distant?15:38;
  const smooth=v=>{v=clamp(v,0,1);return v*v*(3-2*v)};
  const relief=(u,v)=>Math.exp(-u*u-v*v);
  const points=[],indices=[],tones=[];
  const clay=new T.Color(skin),dim=new T.Color(0xb4705f),
    penumbra=new T.Color(0x68424b),
    dusk=new T.Color(0x1d1527),lit=new T.Color(),tint=new T.Color();
  // Store soft, cool occlusion beneath the fringe in the vertex colors.
  // The surface normals supply moving light on the bridge, cheeks and chin.
  for(let j=0;j<=rows;j++){
   const y=-2.63+5.8*j/rows;
   const v=(y-.27)/2.903,rad=sqrt(max(.001,1-v*v)),chin=smooth((-y-.59)/2.2);
   const width=3.076*rad*(1.004-.068*chin);
   const depth=(2.943+.133*chin)*rad,zc=.343+.33*chin-.145*max(0,v);
   for(let i=0;i<around;i++){
    const a=tau*i/around,ang=a-.56*sin(a),f=cos(ang);
    const x=width*sin(ang),u=abs(x),mask=smooth((f-.06)/.51);
    const browY=-.018;
    const orbit=relief((u-(1.133))/.812,(y-browY-.051*(u-1.1))/.518);
    const brow=relief((u-1.12)/1.068,(y-browY-.512)/.411);
    const cheeks=relief((u-1.433)/.851,(y+.814)/.614);
    const bridge=relief(x/(.314),(y+.176)/.826);
    const nose=relief(x/(.468),(y+.621)/(.349));
    const noseBase=relief(x/.468,(y+.963)/.166);
    const lipY=y+(1.431)+.039*x*x;
    const mouth=relief(x/.785,lipY/.258);
    const groove=relief(x/.708,lipY/.139);
    const jaw=relief(x/1.191,(y+2.069)/.382);
    let z=zc+depth*f+mask*(.121*brow-.384*orbit+.108*cheeks+.222*bridge+
     (.431)*nose-.072*noseBase+.118*mouth-.163*groove+.218*jaw);
    points.push(x,y,z);
    // A curved shadow falls lower across the temples, and feathers into the ears.
    const shade=y+.431+.074*x*x-.16*(1-f)
      -.233*nose-.103*bridge-.21*cheeks+.14*orbit;
    lit.copy(clay).lerp(dim,smooth((shade+1.228)/1.158));
    lit.lerp(penumbra,smooth((shade+.476)/.699)).lerp(dusk,smooth((shade+.144)/.639));
    const shadow=smooth((f+.145)/.779);
    tint.copy(clay).lerp(lit,shadow).multiplyScalar((.94-.14*chin)*(1-mask*(.49*orbit+.189*noseBase+.081*groove)));
    tones.push(tint.r,tint.g,tint.b);
    if(j){
     const k=j*around+i,l=j*around+(i+1)%around;
     indices.push(k-around,l-around,k,l-around,l,k)
    }
   }
  }
  const cap=rows*around;
  for(let i=1;i<around-1;i++)indices.push(0,i+1,i,cap,cap+i,cap+i+1);
  const shell=new T.BufferGeometry();
  shell.setAttribute('position',new T.Float32BufferAttribute(points,3));
  shell.setIndex(indices);shell.computeVertexNormals();
  const start=C.length;add(shell,skin);
  for(let i=0;i<tones.length;i++)C[start+i]=tones[i];
  for(let s of [-1,1]){
   const ear=3.014;
   O(s*ear,-.356,.15,.531,.705,.512,skin,-s*.145,0,0,distant?8:12);
   if(!distant){
    O(s*(ear+.208),-.357,.538,.194,.361,.104,flush,0,s*.59);
    dot(s*3.117,-.888,.566,.199,brass,s*.572);ringAt(s*3.19,-1.197,.532,.28,.078,brass,s*.611)
   }
  }
 }
 part(face,'head',()=>mold(false),porcelain);
 part(face,'hair',()=>{
   // Swept temple waves flow back into a chignon.
   O(0,.55,-.624,3.282,3.202,2.973,hair,0,0,0,24);
   O(0,-.681,-1.78,3.107,2.25,1.956,hair,0,0,0,20);
   for(let s of [-1,1]){
     O(s*2.91,.703,.928,.492,1.38,1.025,hair,-.14*s,.24*s,0,14);
     O(s*2.763,.946,1.53,.52,1.248,.735,lock,-.205*s,.17*s,0,14);
     O(s*2.732,1.759,-.543,.694,1.317,2.008,lock,-s*.37,s*.13,.088,16);
     O(s*2.14,2.081,1.275,.815,.95,1.282,hair,-s*.47,-s*.57,0,14);
     arc([[s*2.972,.349,1.912],[s*2.921,1.19,2.079],[s*2.663,1.999,2.244]],.071,glint,8);
     arc([[s*2.728,.716,2.017],[s*2.667,1.193,2.21],[s*2.48,1.769,2.407]],.052,hair,7);
     O(s*1.567,.564,-2.851,1.456,1.799,1.232,hair,s*.477,.025,0,14)
   }
   O(-.891,2.196,2.294,2.016,.887,1.128,lock,.276,0,0,18);
   O(.07,2.883,1.657,2.629,.889,1.324,hair,.171,0,0,16);
   O(1.907,1.868,2.024,1.255,.788,.923,hair,-.558,.267,0,16);
   O(1.609,2.276,2.246,1.117,.63,.909,lock,-.556,.297,0,14);
   arc([[-2.543,1.653,2.717],[-1.791,1.743,3.173],[-.691,2.122,3.419],[.219,2.782,3.196]],.069,glint,11);
   arc([[-2.262,1.998,3.024],[-1.432,2.225,3.331],[-.697,2.61,3.342]],.051,hair,9);
   arc([[1.489,2.447,3.12],[2.209,1.949,2.917],[2.624,1.56,2.619]],.062,glint,8);
   O(0,1.221,-3.264,1.98,1.97,1.883,lock,0,0,0,16);
   for(let i=-2;i<=2;i++)O(.612*i,1.323-.154*i*i,-4.267+.192*i*i,.873,1.63-.1*i*i,.968,i===0?lock:hair,-.273,0,0,14);
 });
 const crown=group(face,0,0,0);
 part(crown,'spot kerchief',()=>{
   const ribbon=[[-3.291,.473,.14],[-3.316,1.754,.59],[-2.304,3.28,.96],[0,3.793,1.124],[2.205,3.281,.926],[3.325,1.746,.59],[3.298,.473,.142]];
   for(let j=-2;j<=2;j++)arc(ribbon.map(([x,y,z])=>[x,y-j*.054,z+j*.238]),.235,j===2||j===-2?berry:red,24);
   for(let j=-4;j<=4;j++){
     let a=j*.322;
     O(3.572*sin(a),.857+3.159*cos(a),1.249-.773*(1-cos(a))+.173*(j%2),.139,.115,.125,ivory)
   }
   // Two angled loops and a tied knot. Their color reappears at the hem.
   for(let s of [-1,1]){
     O(2.295+.741*s,3.177-.51*s,1.976,.724,1.126,.457,berry,-.44+s*.69,.372,.424,14);
     O(2.299+.771*s,3.187-.506*s,2.178,.664,1.036,.362,red,-.44+s*.69,.39,.424,14);
     for(let j=-1;j<2;j+=2)O(2.304+.77*s+.185*j,3.145-.51*s+.201*j,2.523-.093*s,.116,.126,.084,ivory)
   }
   O(2.331,3.119,2.339,.476,.488,.457,berry,.087,.033,0,12);
   O(2.305,3.184,2.385,.454,.403,.465,red,.217,.033,0,12)
 });
 // Outfits are fitted to the torso rather than painted onto the walking limbs.
 const cutX=.801,cutY=1.093,cutZ=.737;
 part(pel,'seat',()=>{
   shape([[-.526,1.699,.762,-.221],[-.331,1.858,1.037,-.192],[-.074,1.943,1.133,-.135],[.712,2.017,1.283,-.042],[1.37,1.943,1.16]],pants,20,.91)
 });
 part(ch,'outfit',()=>{
  shape([[6.526,1.224,1.131],[7.478,1.075,1.11],[8.274,1.069,1.121],[8.954,1.318,1.31]],skin,16);
  shape([[-.09,2.87,1.86],[.25,3.046,2.095],[2.949,2.451,1.955],[4.316,2.687,1.918],[5.24,2.778,1.921],[5.94,2.811,1.767],[6.47,2.532,1.519],[6.946,1.457,1.208]],shirt,22,.912);
  // Apron skirt shaped to the hip and a broad waist tie.
  shape([[-.837,3.024,2.19],[-.786,3.228,2.33],[.15,3.189,2.254],[1.53,2.981,2.153],[2.78,2.645,2.06]],teal,24,.905);
  band(-.693,.147,3.253,2.366,mint,0,.033,24,.905);
  band(2.742,.579,2.71,2.131,pine,0,.086,20,.905);
  band(2.94,.061,2.742,2.154,mint,0,.017,20,.905);
  B(0,4.201,1.749,3.451,3.016,.741,.323,teal);
  B(0,5.574,2.072,3.376,.195,.131,.08,pine);
  for(let s of [-1,1]){
    for(let i=-1;i<=1;i++){
      arc([[s*(1.314+.144*i),5.297,1.884],[s*(1.745+.144*i),6.178,1.328],[s*(1.829+.144*i),6.8,.298],[s*(1.695+.144*i),6.628,-1.173],[s*(1.213+.144*i),5.723,-1.751],[s*.125+.146*i,4.761,-2.014+.11*s],[-s*(1.723-.133*i),2.742,-1.678]],.151,i===1?pine:teal,20);
    }
    dot(s*1.316,5.277,2.114,.213,brass);dot(s*1.316,5.305,2.165,.103,lemon);
    B(s*.714,6.419,1.468,1.4,.803,.309,.144,ivory,s*.61,s*.173);
    O(s*.662,2.797,-2.271,.736,.424,.316,teal,s*.271);
    arc([[0,2.748,-2.246],[s*.521,2.111,-2.357],[s*.708,1.226,-2.557]],.199,pine,7);
    for(let i=0;i<5;i++)B(s*1.467,3.198+i*.329,2.103,.055,.178,.042,0,mint)
  }
  dot(0,2.78,-2.499,.281,pine,pi);
  // Miniature checkered pennant, brass clasp, two chalk pencils and shears.
  B(-.586,4.215,2.197,.085,1.617,.104,0,brass);
  O(-.586,5.082,2.196,.131,.131,.127,lemon);
  for(let i=0;i<4;i++)for(let j=0;j<3;j++)B(-.375+i*.313,4.199+j*.279,2.204,.313,.279,.079,0,(i+j)%2?ivory:ink);
  for(let s of [-1,1]){
    const y=s>0?1.232:1.16;
    B(1.371*s,y,1.977,1.914,1.657,.411,.211,pine,-.084*s,s*.311);
    B(1.371*s,y+.08,2.016,1.791,1.492,.388,.194,0x228b7b,-.084*s,s*.311);
    B(1.371*s,y+.756,2.043,1.837,.185,.417,.077,mint,-.084*s,s*.311);
    dot(.803*s,y+.37,2.403,.115,brass,.31*s)
  }
  for(let i=0;i<2;i++){
    const x=-1.401-.411*i,z=2.108-.178*i;
    B(x,2.389-i*.084,z,.282,.989,.28,.098,i?red:lemon,.117+i*.123,-.32);
    B(x-.041,2.732-i*.084,z,.286,.119,.292,.012,ivory,.117+i*.123,-.32);
    ringAt(1.107+.564*i,2.287,2.123-.178*i,.213,.101,brass,.31);
  }
  B(1.342,2.13,2.091,.143,.402,.107,.053,copper,.36,.311);
 }).scale.set(cutX,cutY,cutZ);
 // Local +Y runs down each bone. A cuff sits at the wrist, never at the elbow.
 function bone(name,fn){
  const g=group(p);g.name=name;
  const skinPart=part(g,name,fn);
  const lowerBody=name==='thigh'||name==='shin',width=lowerBody?(.799):(.734);
  skinPart.scale.set(width,.25,width+(name==='shin'?.037:lowerBody?.066:.019));
  return g
 }
 for(let s of [-1,1]){
  const foot=group(p),hand=group(p),fingers=group(hand),thumb=group(hand),elbow=group(p),knee=group(p);
  foot.name='foot';hand.name='hand';elbow.name='elbow';knee.name='knee';
  const soleLength=.818;
  foot.scale.set(.685,1,soleLength);
  hand.scale.set(.713,.891,.711);
  part(foot,'shoes',()=>{
   // Two-tone Mary Janes, stitched welt, band and brass buckles.
   shape([[-.858,1.16,2.288,.831],[-.816,1.299,2.344,.82],[-.515,1.337,2.453,.82],[-.408,1.305,2.429,.82]],0x422536,18,.774);
   shape([[-.509,1.344,2.467,.818],[-.383,1.356,2.469,.817],[-.324,1.31,2.427,.798]],0xc47445,18,.765);
   shape([[-.413,1.307,2.417,.821],[-.238,1.276,2.392,.804],[.069,1.226,2.305,.702],[.299,1.148,2.213,.644],[.456,1.061,1.678,.286],[.614,.966,1.221,-.028]],shoe,20,.75);
   shape([[.381,.996,1.514,.321],[.626,.932,1.271,.109],[1.201,.891,1.008,.061]],ivory,16);
   arc([[-1.041,-.098,2.771],[-.664,.327,2.421],[0,.436,2.128],[.664,.327,2.421],[1.041,-.098,2.771]],.057,0x7a302d,9);
   for(let i=-1;i<=1;i++)arc([[-1.117,.127,.77+i*.126],[-.737,.637,.791+i*.126],[0,.84,.842+i*.126],[.794,.62,.706+i*.126],[1.107,.115,.68+i*.126]],.137,shoe,12);
   B(1.087*s,.348,.772,.137,.547,.768,.048,brass,.356*s);
   B(1.126*s,.354,.762,.146,.288,.47,.046,berry,.356*s);
  });
  // Palm faces local +Z and fingers point down. Mirror the thumb AND finger lengths.
  part(hand,'palm',()=>{
   shape([[-.834,.692,.322,.094],[-.617,.818,.42,.048],[-.323,.853,.513],[.101,.785,.518],[.581,.612,.426],[.978,.535,.41]],skin,12);
   O(.429*s,.02,.239,.436,.678,.358,skin,-s*.214,0,0,12)
  });
  thumb.position.set(.614*s,.238,.183);
  part(thumb,'thumb',()=>{
   O(.194*s,-.399,.156,.309,.648,.319,skin,.39*s,0,-.32,12);
   O(.353*s,-.948,.435,.269,.537,.277,skin,-.134*s,0,-.584,12)
  });
  fingers.position.set(0,-.666,.037);
  part(fingers,'fingers',()=>{
   for(let j=0;j<4;j++){
    const x=s*(.574-.388*j),h=[1.191,1.355,1.242,.955][j],f=s*(1.5-j),curl=.05*j;
    shape([[-1.016*h,.048,.058,.349+curl,x+.037*f],[-.983*h,.118,.132,.312+curl,x+.037*f],[-.91*h,.163,.167,.269+curl,x+.036*f],
     [-.64*h,.175,.204,.133+curl*.72,x+.024*f],[-.562*h,.171,.204,.113+curl*.58,x+.023*f],
     [-.523*h,.192,.228,.09+curl*.44,x+.019*f],[-.119,.213,.27,.027,x+.012*f],[.137,.219,.307,.01,x]],skin,8)
   }
  });
  part(elbow,'elbow',()=>O(0,0,0,.679,.71,.692,shirt,0,0,0,12));
  part(knee,'knee',()=>O(0,0,0,.811,.859,.85,pants,0,0,0,12));
  const thigh=bone('thigh',()=>{
   shape([[-.569,1.022,1.162],[.228,1.297,1.422],[.943,1.329,1.393],[1.641,1.274,1.263],[2.649,1.122,1.163],[3.612,1.006,1.013],[4.026,.955,.94]],pants,16);
   // Outer leg cord and short parallel yoke seam.
   arc([[1.297*s,.288,.041],[1.333*s,.948,.006],[1.213*s,2.071,-.041],[1.091*s,3.003,-.073],[1.008*s,3.574,-.084]],.044,0x494465,8,4);
   arc([[1.277*s,1.353,-.074],[1.231*s,1.628,-.246],[1.099*s,1.923,-.646]],.04,0x282640,5,4)
  });
  const calf=bone('shin',()=>{
   shape([[-.123,.932,.913],[.239,.939,.902],[.613,1.001,.985,.046],[1.148,1.077,1.056,.114],[1.569,1.016,1.029,.12],[2.981,.781,.791,.045],[3.518,.826,.862,.034],[4.133,.797,.808]],pants,16);
   band(2.966,.508,.873,.911,0x48506b);
   band(3.197,.111,.885,.933,0x8196a2);
   band(3.63,.766,.874,.932,ivory);
   band(3.421,.103,.887,.945,rust)
  });
  const upper=bone('sleeve',()=>{
   O(0,.268,0,1.184,1.144,1.194,shirt,0,0,0,16);
   shape([[.13,1.149,1.128],[.62,1.206,1.205],[1.412,1.153,1.132],[2.355,.994,1.051],[2.691,.968,1.018],[3.441,.907,.933],[3.82,.961,.945],[4.044,.819,.86]],shirt,16);
   band(2.944,.974,1.038,1.089,0xf38855);band(2.573,.123,1.081,1.13,ivory);band(3.132,.133,1.063,1.131,ivory);
   B(1.131*s,2.338,0,.124,1.086,.405,.059,berry);
   dot(1.194*s,2.689,.022,.14,brass,s*pi/2)
  });
  const lower=bone('forearm',()=>{
   shape([[-.094,.869,.88],[.376,.947,.938],[.879,.939,.953],[1.31,.959,.952],[2.332,.739,.797],[3.59,.579,.577],[4.114,.536,.578]],skin,14);
   band(.332,1.19,1.028,1.094,shirt);
   band(.884,.227,1.073,1.114,0xf68855);
   if(s===-1){
     band(3.361,.386,.705,.738,rust);
     dot(-.657,3.35,.041,.403,brass,-pi*.5);dot(-.716,3.35,.047,.332,ivory,-pi*.5);
     B(-.768,3.419,-.022,.076,.293,.066,.012,ink,0,0,.687)
   }
  });
  limbs.push({s,foot,hand,fingers,thumb,knee,elbow,thigh,calf,upper,lower})
 }
 // Across the longest sightline the entire head spans only a few pixels.
 const farHead=part(neck,'distant face',()=>{
  mold(true);
  O(0,.318,-1.27,3.303,3.384,2.221,hair,0,0,0,14);
  for(let s of [-1,1]){
   O(s*2.909,1.049,.929,.495,1.242,.932,hair,-.191*s);
  }
  O(0,1.225,-3.413,1.922,1.823,1.609,hair);
  O(0,2.212,2.213,2.512,.704,.806,hair,0,0,0,12)
 },porcelain);
 farHead.scale.copy(face.scale);farHead.visible=false;
 // Keep the kerchief on the same pivot at both levels of detail.
 neck.add(crown);
 crown.scale.copy(face.scale);
 crown.scale.y*=.939;
 crown.position.multiply(face.scale);
 let far=false;
 // Every domestic object has one draw call. They are held in the same
 // coordinate system as the hands and keep moving with the character.
 const stack=part(p,'folded cotton',()=>{
   for(let j=0;j<3;j++){
     const y=.544*j;
     B(0,y,0,4.548-j*.127,.597,3.21-j*.112,.284,[0x186981,0xdf5b4b,ivory][j],0,.043*(j-1));
     B(.133-.137*j,y,1.581-.056*j,3.829,.088,.11,.041,[mint,ivory,red][j],0,.043*(j-1))
   }
   for(let i=-2;i<=2;i++)B(i*.72,1.391,-i*.029,.26,.069,.25,.028,i%2?red:teal,0,.786)
 });
 const needle=part(p,'needle driver',()=>{
   band(-.12,.986,.168,.158,red);band(-.629,.106,.155,.155,brass);
   band(.481,.228,.182,.189,ink);band(-1.098,.961,.067,.072,0xe6e1dc);
   B(0,-1.605,0,.157,.142,.056,0,navy)
 });
 const cup=part(p,'racing mug',()=>{
   shape([[-.673,.457,.457],[-.541,.539,.539],[.502,.611,.611],[.563,.565,.565]],ivory,22);
   band(.463,.129,.626,.626,teal);band(.548,.051,.555,.555,0x7c331e);
   ringAt(.729,-.037,0,.33,.088,teal);
   for(let i=0;i<16;i++)for(let j=0;j<2;j++){
     let a=tau*i/16;B(.588*sin(a),.244-.223*j,.588*cos(a),.227,.213,.061,0,(i+j)%2?berry:ivory,0,a)
   }
 });
 // The navy racing pennant on her cutting mat is being hemmed by hand.
 const pennant=part(p,'pennant',()=>{
   B(0,.022,0,4.65,.069,2.97,.027,navy);
   for(let i=-3;i<=3;i++)for(let j=0;j<2;j++)B(i*.55,.07,.51+j*.534,.54,.031,.514,0,(i+j)%2?ivory:teal);
   B(0,.069,-.873,4.63,.032,.43,.01,red);
   for(let i=-5;i<=5;i++)B(i*.39,.099,-.876,.18,.034,.054,0,ivory)
 });
 const wand=part(p,'house broom',()=>{
   band(8.883,16.766,.154,.154,0xbd6937,0,.104,10);
   band(16.977,.878,.231,.236,teal);band(16.53,.194,.234,.242,brass);
   B(0,1.064,0,4.201,.479,1.44,.185,teal);
   band(1.363,.284,.439,.461,0xefb348);
   for(let j=-5;j<=5;j++)B(.376*j,.476,0,.353,.773,1.223,.078,j%2?0xb68251:0xda9c59,j*-.015)
 });
 for(let prop of [pennant,stack,needle,cup,wand])prop.visible=false;
 const station=V(),armGoal=V(),sweep=V(),carryPos=V(),latch=V();
 let doorSide=0,reach=0,tuck=0;
 let slope=0;
 blocks.clear();balls.clear();
 const sh=mesh(p,flatGeo,shadowMat,0,.101,0);sh.scale.set(11.3,8,1);sh.rotation.x=-pi/2;
 const a=V(),b=V(),target=V(),axis=V(),pole=V(),tmp=V(),xAxis=V(),zAxis=V(),mx=new T.Matrix4(),raised=new T.Quaternion();
 const ease=v=>{v=clamp(v,0,1);return v*v*(3-2*v)};
 function orient(obj,along,out){
  xAxis.crossVectors(along,out);
  if(xAxis.lengthSq()<1e-6)xAxis.set(1,0,0);
  xAxis.normalize();zAxis.crossVectors(xAxis,along).normalize();
  obj.quaternion.setFromRotationMatrix(mx.makeBasis(xAxis,along,zAxis))
 }
 let low24=0,arm40=0,kneed40=0;
 function rod(m,f,t){
  axis.subVectors(t,f);m.scale.y=axis.length();m.position.copy(f);
  // Keep forearm roll continuous when a reaching arm points straight ahead.
  const fore=m.name==='forearm',xBias=fore?(m===limbs[0].lower?-1.48:1.48*(1-carrying)):m.name==='shin'?-.731:0;
  orient(m,axis.normalize(),tmp.set(xBias*low24,fore?-.706*low24:0,-1))
 }
 function hinge(mid,r1,r2,L,px,py,pz){
  axis.subVectors(b,a);const d=axis.length();axis.normalize();
  pole.set(px,py,pz).addScaledVector(axis,-axis.dot(pole)).normalize();
  mid.position.lerpVectors(a,b,.5).addScaledVector(pole,sqrt(max(.009,L*L-.25*d*d)));
  if(low24&&mid.name==='knee')mid.position.y=max(1.074,mid.position.y);
  if(kneed40&&mid===limbs[1].knee)mid.position.y=mix(mid.position.y,1.019,kneed40);
  if(arm40&&mid===limbs[1].elbow){
    mid.position.y=max(mid.position.y,1.27*arm40);
    const narrow=ease((mid.position.z-3.2)/1.16)*arm40;
    mid.position.x=mix(mid.position.x,min(mid.position.x,2.6),narrow)
  }
  rod(r1,a,mid.position);rod(r2,mid.position,b)
 }
 let prev=-1,motion=0,notice=0,attention=0,stare=0,chase=0,carrying=0,stance=0,dip=0;
 const head24=new T.Quaternion();
 // The cabinet frame is centred on the pull. Transform it once, then solve the
 // right arm to the handle in shoulder space, including the palm offset.
 const rail40=V(),goal40=V(),body40=V(),grip40=new T.Quaternion();
 function pose(h,t){
  const {cycle,speed,stage,dip:goalDip=0,focus,grab}=h;
  if(((h.dist??0)>(far?166:185))!==far){
   far=!far;face.visible=!far;farHead.visible=far;
   for(let l of limbs){l.fingers.visible=l.thumb.visible=!far;l.hand.scale.y=far?1.176:.891}
  }
  const clock=t,beat=sin(2.031*clock);
  const dt=t-prev,blend=(prev<0||dt<0||dt>.4)?1:1-Math.exp(-max(dt,0)*11);
  prev=t;
  // Follow the actual contact time on the way down and ease up after a miss.
  reach=goalDip>0||blend===1?goalDip:max(0,reach-max(0,dt)*2.92);
  if(focus&&(grab||goalDip>0))target.copy(focus).sub(p.position).applyAxisAngle(up,-p.rotation.y).multiplyScalar(1/S);
  // Keep the palm on target while allowing a high grab without touching a knee to the floor.
  dip=reach*(1-ease((target.y-2.61)/12.41));

  const peek=clamp(h.peek24||0,0,1),scan=clamp(h.look24||0,-1,1);
  const pull40=clamp(h.open40||0,0,1),check40=clamp(h.check40||0,0,1);
  const low40=min(1,pull40+check40),lean40=low40?check40/low40:0;
  const snatch40=check40*(grab?1:ease(reach));
  low24=max(peek,low40);arm40=check40;kneed40=ease((low40-.73)/.27);
  if(low40){
    if(h.knob40)rail40.copy(h.knob40).sub(p.position).applyAxisAngle(up,-p.rotation.y).multiplyScalar(1/S);
    else rail40.set(0,.95,5.55)
  }
  const high40=clamp((rail40.y*S-1.09)/9.9,0,1);
  const walkTo=speed>0?min(1,speed/2.78):0;
  motion+=blend*(walkTo-motion);
  attention+=blend*((stage===1?1:0)-attention);
  notice+=blend*(attention-notice);
  chase+=blend*((stage===2?1:0)-chase);
  carrying+=blend*((grab?1:0)-carrying);
  stance+=blend*((stage===3?1:0)-stance);
  const blendJob=clamp(h.work||0,0,1)*(1-dip)*(1-peek),
    bundle=clamp(h.bundle||0,0,1),job=h.job||'idle',age=h.age??clock;
  const sew=job==='sew',repair=job==='repair',fold=job==='fold',wash=job==='wash',tea=job==='tea',
    clean=job==='sweep',inspect=job==='inspect',period=age*.707,stroke=age*3.653+.433*sin(age*1.27);
  const w=motion*(1-dip),stepCos=cos(cycle)*w,pulse=(.5+.5*cos(cycle*2))*w;
  const tilt=notice*.293+chase*.236+stance*.126,turn=stepCos*(.112);
  // Weight arrives at the heel, runs up the leg, then reaches the kerchief.
  const phase22=(cycle/pi)%1,stepLoad=chase*w;
  const load22=phase22<.48?stepLoad*sin(pi*Math.sqrt(phase22/.48)):0;
  const settle22=phase22<.65?stepLoad*sin(pi*phase22/.65):0;
  slope+=(clamp(Number(h.onStair||0),-.665,.665)-slope)*min(1,blend*1.36);
  if(h.station)station.copy(h.station).sub(p.position).applyAxisAngle(up,-p.rotation.y).multiplyScalar(1/S);
  else station.set(0,wash?8.8:11.48,5.58);
  station.x=clamp(station.x,-2.389,2.389);station.y=clamp(station.y,3.84,16.94);station.z=clamp(station.z,3.13,8.128);
  const bend=blendJob*(sew?.317+.039*sin(stroke):repair?.237+.032*sin(stroke):fold?.286+.101*cos(period*3):wash?.648+.121*sin(stroke*.56):clean?.173:0);
  const sip=tea?ease((age-.68)*1.2)*(1-ease((age-2.672)*1.372)):0;
  const brush=sin(age*2.93+.191*cos(age*2.19));
  const hipDrop=blendJob*(wash?1.886+max(0,9-station.y)*.43:fold?.42:repair?.22:clean?.452:.043);
  const py=11.664-hipDrop-abs(slope)*2.337*w+.043*beat-.451*pulse+.21*chase*pulse-(.448)*load22-.377*chase-.618*notice-6.312*dip;
  const swivel=sin(1.504*clock),drift=sin(.672*clock),sway=.165*sin(cycle)*w+.059*beat*(1-motion)-.416*dip+.126*stepCos*load22;
  pel.position.set(sway+blendJob*(clean?.341*brush:.115*sin(period*2)),py,-1.292*dip-.426*bend);
  pel.rotation.set(0,-turn,.026*sin(cycle)*w+.011*swivel*(1-motion)*(1-dip));
  ch.rotation.set(.022+tilt+.046*load22+.083*w+dip*.993,turn*1.878-.115*dip,-.032*stepCos+.06*dip);
  ch.rotation.x+=bend+.151*abs(slope)*w;
  ch.rotation.y+=blendJob*(clean?.318*brush:tea?.072*swivel:sew?.066*sin(stroke):repair?.095*sin(stroke*.5):.097*swivel)-turn*.52*bundle;
  ch.rotation.z+=.024*blendJob*cos(2.19*age);
  // A small delay between stopping and tilting the head makes the moment
  // of recognition readable, without changing the timing of the encounter.
  const still=max(notice,chase,stance),quiet=1-still;
  if(blend===1)stare=stage===1?1:0;
  else stare=clamp(stare+(stage===1?1.275:-2.64)*max(0,dt),0,1);
  const intent=ease((stare-.292)/.708);
  const tiltHead=(.224)*intent;
  const look=sin(.674*clock)*.088+.051*sin(clock*.41);
  neck.rotation.set(.084+.035*settle22+.062*w+.324*notice+.375*chase+.413*stance-.392*dip-.206*carrying+.014*beat*quiet,
   look*quiet+.536*carrying,
   .018*sin(1.641*clock)*quiet+tiltHead+.094*carrying);
  // Look toward the work before placing the hands. A sound turns her
  // head first. A slightly delayed countertilt keeps the gaze stable.
  neck.rotation.x+=(sew||fold?.334:repair?.223:wash?.217:inspect?.168:tea?.182-.41*sip:clean?.283:.032)*blendJob+
    .077*abs(slope)*w+.067*bundle+.046*sin(age*2.78)*blendJob;
  neck.rotation.y+=blendJob*(inspect?.469*sin(period):clean?.224*brush:tea?.149*cos(age):.075*sin(age*1.51))+.397*scan*(1-peek);
  neck.rotation.z+=blendJob*(inspect?.137*sin(1.46*age):sew?.109:repair?-.066:.043*drift);
  crown.rotation.set(.014*beat*quiet+.024*pulse+.038*(settle22-load22)+.025*notice,.009*beat*quiet,.059);
  // First plant the near foot. The opposite knee comes down before the
  // shoulders lean in. Keep the head in house space so the eyes can
  // follow a low shelf independently of the pitched torso.
  if(peek){
   const breath=.052*beat*(1-dip);
   head24.copy(pel.quaternion).multiply(ch.quaternion).multiply(neck.quaternion);
   raised.setFromEuler(eul.set((.259)+.027*beat+.55*(1-peek)+.143*dip,
      .426*scan+.526*dip,(-.176)+.089*scan+.013*beat,'YXZ'));
   head24.slerp(raised,peek);
   const lean=dip*dip;
   const hipX=.69+.22*scan+2.381*lean,hipZ=-4.56+5.003*lean;
   const hipY=1.054+sqrt(5.313**2-(hipX-1.408)**2-(hipZ+1.605)**2)+breath;
   pel.position.lerp(tmp.set(hipX,hipY,hipZ),peek);
   pel.position.z-=(1.76)*sin(pi*peek)*dip;
   pel.quaternion.slerp(raised.identity(),peek);
   ch.quaternion.slerp(raised.setFromEuler(eul.set(1.601+.005*beat+.096*lean+.109*sin(pi*lean),-.073+.065*scan-.921*lean,0,'YXZ')),peek);
   neck.quaternion.copy(raised.copy(pel.quaternion).multiply(ch.quaternion).invert()).multiply(head24);
  }
  if(low40){
   // The front shoe plants, then the rear knee takes her weight. The hip
   // retreats before the torso tips, leaving space for the crown and scarf
   // beneath the sill. As the door clears, look from side to side.
   const shift=sin(pi*low40),stand=1-low40;
   const slide=clamp((rail40.z-5.54)*.68,-.46,.52);
   const settle=.061*beat;
   const steer=snatch40*clamp(target.x*.32,-1,1);
   const height=mix(4.12+1.46*high40,4.35,lean40)+settle;
   // Keep the reaching elbow outside the jamb until the hand goes deep.
   const wristDepth=mix(4.26,target.z,snatch40);
   const retreat=ease(snatch40*2.15)*clamp(11.11-wristDepth,0,3.09);
   const z=mix(-5.72+.49*high40,-4.77,lean40)+1.15*snatch40+slide-retreat;
   const x=.64+.15*scan*lean40+.09*steer;
   const bow=mix(1.286-.42*high40,1.53,lean40)+.012*beat+.069*snatch40;
   const swivel40=mix(-.603+.128*high40,-.085+.031*scan,lean40)-.04*snatch40+.02*steer;
   body40.set(x,height,z);
   head24.copy(pel.quaternion).multiply(ch.quaternion).multiply(neck.quaternion);
   raised.setFromEuler(eul.set(mix(.633-.491*high40,.269+.033*beat,lean40)+.25*stand+.088*snatch40,
     mix(.63,.462*scan,lean40)*(1-snatch40)+.48*steer,
     -.113+.14*lean40*scan+.024*beat,'YXZ'));
   head24.slerp(raised,low40);
   pel.position.lerp(body40,low40);
   pel.position.z-=(1.88+(grab?3.12:4.78)*lean40)*shift+2.15*sin(pi*lean40)*low40;
   pel.quaternion.slerp(raised.identity(),low40);
   ch.quaternion.slerp(raised.setFromEuler(eul.set(bow,swivel40,.049-.044*lean40,'YXZ')),low40);
   neck.quaternion.copy(raised.copy(pel.quaternion).multiply(ch.quaternion).invert()).multiply(head24)
  }
  // Household props and grips are solved together in the torso frame.
  // Bundle may be carried between stations, independent of the hand task.
  const tableCloth=(fold||wash)?blendJob:0,grasp=max(bundle,tableCloth);
  // Put the laundry under one arm so the other is free to catch a toy.
  tuck+=blend*((stage>0||grab?1:0)-tuck);
  pennant.visible=sew&&blendJob>.07;
  if(pennant.visible){
    pennant.position.set(station.x+.18*sin(stroke),station.y+.025,station.z+.26+.14*cos(stroke));
    pennant.scale.setScalar(ease(blendJob*1.72))
  }
  const iron=sin(age*3.164),lifted=ease((age-.48)*.671);
  stack.visible=grasp>.045;
  stack.position.set(station.x,station.y+.32+(wash?lifted*2.016:.058*iron),station.z-.328);
  const rock=sin(cycle)*w;
  carryPos.set(.203*rock,13.042+.076*beat-.28*pulse+.106*drift,4.629+.145*rock);
  carryPos.lerp(tmp.set(-3.07,py+.85,3.131+1.87*dip),tuck);
  if(low40&&grasp)carryPos.lerp(tmp.set(-5.47,3.72,1.44),low40);
  stack.position.lerp(carryPos,bundle);
  stack.rotation.set(.026*swivel,-.063*iron*tableCloth+.065*rock,.03*rock);
  stack.scale.setScalar(ease(grasp*2.6));
  wand.visible=clean&&blendJob>.068;
  if(clean){
    wand.position.set(-1.335+3.143*brush,.173,6.186-.889*cos(age*2.93));
    sweep.set(1.963-wand.position.x,14.093,3.941-wand.position.z).normalize();
    wand.quaternion.setFromUnitVectors(up,sweep);wand.scale.setScalar(ease(blendJob*1.63))
  }
  needle.visible=repair&&blendJob>.183;
  if(repair){
    needle.position.set(station.x+.394,station.y+1.701+.122*sin(2*stroke),station.z-.177);
    needle.rotation.set(.132,-.85*sin(stroke*1.728),.085+.083*sin(stroke*1.2));needle.scale.setScalar(ease(blendJob*1.95))
  }
  cup.visible=tea&&blendJob>.043;
  if(tea){
    cup.position.set(1.184+.162*cos(age),14.773+.078*beat,4.339);
    cup.position.lerp(tmp.set(.071,18.672+.088*beat,3.264),sip);cup.rotation.x=-.575*sip;
    cup.scale.setScalar(ease(blendJob*2.114))
  }
  sh.rotation.x=-pi/2-Math.atan(slope);
  sh.position.z=-1.08*peek-2.88*low40;
  sh.scale.y=8+12*peek+7*low40;
  // Latch the side at first contact. A sliding panel may pass across the torso as it opens.
  const knob=h.doorHand;
  let doorWeight=knob&&!grab&&stage===0?(1-max(bundle,blendJob,peek,reach))*clamp(knob.weight||0,0,1):0;
  if(doorWeight>.001){
    latch.copy(knob).sub(p.position).applyAxisAngle(up,-p.rotation.y).multiplyScalar(1/S);
    if(!doorSide)doorSide=latch.x<0?-1:1;
    doorWeight*=ease((latch.z+1.17)/2.69)*ease((9.13-hypot(latch.x,latch.z))/2.15);
  }else doorSide=0;
  for(const l of limbs){
   const {s,foot,hand,fingers,thumb}=l;
   // Phase zero is heel strike. Move the planted foot back by exactly one
   // patrol step while the root advances, then roll from toe to heel.
   const phase=((cycle/pi+(s===1?0:1))%2+2)%2,u=max(phase-1,0),lift=sin(pi*u)**2;
   const stride=(9.07-2.12*min(1,abs(slope)*84/52))/S;
   const stepZ=(phase<1?.5-phase:-.5-u+6*u*u-4*u*u*u)*stride*w;
   const roll=sin(tau*u)*(.319+.087*chase)*w;
   a.set(1.031*s,.063,0).applyQuaternion(pel.quaternion).add(pel.position);
   b.set(s*(1.093+.883*dip),.873+lift*w*(1.517)+max(0,roll)*1.963+max(0,-roll)*.947,stepZ+.234*s*notice+.55*dip*s);
   if(abs(slope)>.001){
     const rise=slope*stepZ;
     b.y+=rise+1.418*abs(slope)*lift+.363*abs(slope);
   }
   foot.position.copy(b);foot.rotation.set(roll,s*(.08+.227*dip),0);
   if(peek){
    if(s===1){
     const heelLift=1.465*peek;
     b.x=mix(b.x,3.078,peek);
     b.y=mix(b.y,.873,peek)+1.938*sin(heelLift)+.177*sin(peek*pi);
     b.z=mix(b.z,-6.405,peek);
     foot.rotation.set(mix(roll,0,peek)+heelLift,.08+.127*peek,0)
    }else{
     const plant=min(1,peek*1.65);
     b.lerp(tmp.set(-4.32,.873,1.94),plant);b.y+=.536*sin(pi*plant);
     foot.rotation.set(roll*(1-plant),-.08-.52*plant,0)
    }
    foot.position.copy(b)
   }
   if(low40){
    if(s>0){
      const step=clamp(low40*1.26,0,1);
      const rock=1.416*step;
      b.lerp(tmp.set(2.68,.873,-6.41),step);
      b.y+=1.979*sin(rock)+.263*sin(pi*step);
      foot.rotation.set(rock+.044*low40,.087+.21*step,0)
    }else{
      const step=clamp(low40*1.82,0,1);
      b.lerp(tmp.set(-4.32,.873,.422),step);b.y+=.414*sin(pi*step);
      foot.rotation.set(0,-.08-.568*step,0)
    }
    foot.position.copy(b);
    hinge(l.knee,l.thigh,l.calf,5.491-.179*low40,mix(.096*s,s>0?.308:-1.45,low40),s>0?-low40:0,
      s>0?mix(1,.934,low40):1)
   }else hinge(l.knee,l.thigh,l.calf,5.491-.178*peek,mix((.085+.422*dip)*s,s>0?(2.69-a.x)*.25:-1.53,peek),s>0?peek*(1.102-a.y)*.25:0,s>0?mix(1,(-1.605-a.z)*.25,peek):1);
   a.set(s*(2.246),6.537,.043).applyQuaternion(ch.quaternion).applyQuaternion(pel.quaternion).add(pel.position);
   // The upper arm trails the opposite foot. The forearm always flexes forward.
   const swing=-stepCos*s*(.424),arm=swing-.158-.236*chase+.026*beat+.032*swivel*s*(1-motion);
   const follow=.118*w*sin(cycle-.414)*s;
   const fore=arm+.359+.777*chase+.107*w+.057*sin(clock*2.3+s)+follow;
   b.set(a.x+s*(.855+w*.257+.071*beat),a.y-4.048*cos(arm)-3.989*cos(fore),a.z+4.048*sin(arm)+3.989*sin(fore));
   if(s===1){
    if(notice)b.lerp(tmp.set(3.933,py-1.737,2.598),notice);
    if(focus&&(reach>0||grab)){
     // The palm cups the back of the toy. Keep the space in front of the face clear.
     tmp.copy(target);tmp.x+=.71-.161*carrying;tmp.z-=.374-.097*carrying;tmp.y+=.17-.847*carrying;
     b.lerp(tmp,grab?1:ease(reach))
    }
   }else{
    if(notice)b.lerp(tmp.set(-3.965,py-1.832,2.413),notice);
    if(dip)b.lerp(tmp.set(-5.419,py-.576,1.642),dip)
   }
   const opening=s===doorSide?doorWeight:0;
   if(opening){
      armGoal.copy(latch);
      armGoal.z-=.85;armGoal.x+=s*.547;armGoal.y+=.083;
      b.lerp(armGoal,opening)
   }
   const handsBusy=(job==='idle'||job==='')?0:blendJob;
   let grip=opening*.674;
   if(handsBusy>.001){
     armGoal.copy(b);
     if(clean){
       const d=s<0?9.89:14.509;
       armGoal.copy(wand.position).addScaledVector(sweep,d);
       armGoal.x+=s*.445;armGoal.z-=.842;grip=1
     }else if(sew){
       armGoal.set(station.x+s*(1.86+.157*sin(stroke)),station.y+.823+.092*abs(sin(stroke+s)),station.z-1.088+.614*sin(stroke*.75+s*.292));
       grip=.14
     }else if(repair){
       if(s===1)armGoal.copy(needle.position).add(tmp.set(.443,.196,-.869+.068*cos(stroke)));
       else armGoal.set(station.x-1.185,station.y+.612,station.z-1.283+.159*cos(stroke));
       grip=s===1?.886:.147
     }else if(tea){
       if(s===1)armGoal.copy(cup.position).add(tmp.set(1.432,.007,-.729));
       else armGoal.copy(cup.position).add(tmp.set(-1.166,-.566,-.623));
       grip=.71
     }else if(inspect){
       if(s===1)armGoal.set(1.692,py+6.917+.124*swivel,2.891+.097*drift);
       else armGoal.set(.263,py+3.712,3.837);
       grip=s===1?.232:.483
     }
     b.lerp(armGoal,handsBusy);
   }
   const holding=grasp*(s===1?1-max(tuck,reach,carrying):1);
   if(holding){
     armGoal.copy(stack.position);
     armGoal.x+=s*(2.69-.646*(1-bundle)*iron);
     armGoal.z-=.788+.175*s*(1-bundle)*iron;
     armGoal.y+=.584+.269*s*(1-bundle)*cos(age*3.164);
     if(s<0)armGoal.lerp(tmp.copy(stack.position).add(axis.set(-.957,-.58,-1.12)),tuck);
     b.lerp(armGoal,holding);grip=.441
   }
   if(peek){
    // Brace on the ground. Free the near hand to scoop from the low pose.
    if(s===1){
     tmp.set(5.317,.863,6.41);
     if(dip)tmp.lerp(axis.copy(target).add(pole.set(.204,.42,-1.417)),grab?1:ease(dip))
    }else tmp.set(-5.33-.912*dip,.843,6.23-.66*dip);
    b.lerp(tmp,peek*peek);
    if(s!==1||!grab){
     b.y+=1.99*sin(peek*pi)*peek;
     if(s!==1||!dip)b.sub(a).clampLength(0,7.96).add(a)
    }
   }
   if(low40){
    if(s===1){
      // During the pull keep the wrist parallel to the slats, then cradle
      // the toy from the side. The right arm stays below the door header.
      grip40.setFromEuler(eul.set(-.049,-.128,.116,'YXZ'));
      goal40.copy(rail40).sub(tmp.set(.037,-.731,.973).multiply(hand.scale).applyQuaternion(grip40));
      goal40.lerp(tmp.set(3.32+rail40.x,1.147,3.73),lean40);
      if(snatch40>0){
        grip40.setFromEuler(eul.set(1.23,pi-.044,.052,'YXZ'));
        tmp.set(.037,-.731,.973).multiply(hand.scale).applyQuaternion(grip40);
        goal40.lerp(axis.copy(target).sub(tmp),snatch40);goal40.y+=.707*sin(pi*snatch40)
      }
      b.lerp(goal40,low40);
      b.x+=2.04*sin(pi*low40)*(1-+(!!grab));b.y+=1.51*sin(pi*low40)
    }else if(holding<.5){
      // The other hand supports her against the stile.
      b.lerp(tmp.set(-5.41,4.91+.431*high40,rail40.z-.407),low40)
    }
   }
   const think=s===-1?notice:0,scoop=s===1?dip:0;
   // Keep the wrist within a natural arm's length. Tall reaches adapt
   // to the counter height and low reaches get support from bent knees.
   b.sub(a).clampLength(0,8.251).add(a);
   // Lead with the palm, keeping the fingertips above the floor as the knees bend.
   if(s===1&&reach>0&&!peek&&!low40)b.y=max(b.y,.981+(1-reach)*5.672*(1-carrying));
   // Backward pole with a small outward bias. Never reverse it at the grab threshold.
   if(low40){
     hinge(l.elbow,l.upper,l.lower,4.075,s*(.461+low40*1.78),-.048*low40,-1);
   }else hinge(l.elbow,l.upper,l.lower,4.075,s*(.328+think*.28+scoop*.728+1.17*peek),
      -.136-notice*.762-.667*carrying+.466*peek-max(handsBusy,holding,opening)*.975,-1);
   hand.position.copy(b);axis.subVectors(l.elbow.position,b).normalize();
   orient(hand,axis,tmp.set(-s,.12+scoop*.464+.992*carrying,.028+.116*beat));
   if(peek){
    raised.setFromEuler(eul.set(pi*.5+.206,.08*s,pi,'YXZ'));
    hand.quaternion.slerp(raised,peek)
   }
   const gripAmt=max(handsBusy,holding,opening);
   if(gripAmt>.001){
     // Local +Z is the palm. The worktop hand lies flat, the other
     // grips turn inward toward the handle or the edge of the folded linen.
     const flat=!holding&&!opening&&(sew||repair&&s<0),upward=(tea||holding&&tuck>.42)&&s<0;
     raised.copy(hand.quaternion);
     axis.set(flat?0:.199*s,flat?.281:upward?-.173:.098,-1).normalize();
     orient(hand,axis,tmp.set(flat?0:-s,flat?-1:upward?1.12:holding?.467:.118,.119));
     hand.quaternion.slerp(raised,1-gripAmt)
   }
   fingers.rotation.x=-.194+.048*swivel-.178*w-.46*chase-.286*think-.594*carrying*(s===1?1:0);
   fingers.rotation.x=mix(fingers.rotation.x,.086-.467*scoop,peek);
   fingers.rotation.x=mix(fingers.rotation.x,-.104-1.08*grip,gripAmt);
   thumb.rotation.set(-.072-(s===1?.51*carrying:0)*(1-peek)+.493*peek,-s*(.147+.239*chase+.281*think),s*(-.081*w));
   if(low40&&(s>0||holding<.5)){
     grip40.setFromEuler(eul.set(-.049,-.128,.116,'YXZ'));
     if(s>0){
       grip40.slerp(raised.setFromEuler(eul.set(1.23,pi-.044,.052,'YXZ')),lean40);
       fingers.rotation.x=mix(fingers.rotation.x,mix(-.648,-.127,lean40)-.296*snatch40,low40);
     }else{
       grip40.setFromEuler(eul.set(.061,-.174,.147,'YXZ'));
       fingers.rotation.x=mix(fingers.rotation.x,-.113,low40)
     }
     hand.quaternion.slerp(grip40,low40)
   }
  }
 }
 // The shoe and the effects share a contact point, even while turning.
 const heels=limbs.map(l=>l.foot);
 function heel(side,out){
  const f=heels[limbs[0].s===side?0:1];
  return out.set(0,-.86,-.405).applyQuaternion(f.quaternion).add(f.position)
   .multiply(p.scale).applyQuaternion(p.quaternion).add(p.position)
 }
 // Sample the sculpted sockets on the current animated rig without a
 // world-matrix traversal. The house origin belongs to the caller.
 function eye24(out){
  return out.set(0,-.018,2.705).multiply(face.scale)
    .applyQuaternion(neck.quaternion).add(neck.position)
    .applyQuaternion(ch.quaternion).add(ch.position)
    .applyQuaternion(pel.quaternion).add(pel.position)
    .multiply(p.scale).applyQuaternion(p.quaternion).add(p.position)
 }
 // Center between the curved fingers and the thumb in house coordinates.
 function hand39(out){
   const l=limbs[1],m=l.hand;
   return out.set(.037,-.731,.973).multiply(m.scale).applyQuaternion(m.quaternion)
      .add(m.position).multiply(p.scale).applyQuaternion(p.quaternion).add(p.position)
 }
 return {obj:p,S,pose,heel,eye24,hand39}
}

// Mrs Bell uses two separate walkable floor surfaces joined by the actual oak
// stair flight. Local coordinates throughout. Only the loaded home's walls,
// furnishings and railings participate. Sliding leaves are operated by doors39.
function bellNav39(h){
 const f=h.stairs[0],sx=f.x-6000,z0=f.z-6000,z1=z0-f.len,H=f.h,R=5.16;
 const W=149,D=125,N=W*D,xx=i=>2*(i%W)-149,zz=i=>2*Math.floor(i/W)-124;
 const nav=[[],[]],open=[new Uint8Array(N),new Uint8Array(N)],ends=[V(sx,0,z0),V(sx,H,z1)];
 const vx=x=>(x+149)/2,vz=z=>(z+124)/2;
 const nbr=[-1,1,-W,W,1-W,1+W,-1+W,-1-W];
 const todo=new Int32Array(N),trace=new Int32Array(N),cost=new Float32Array(N),est=new Float32Array(N),place=new Int32Array(N);
 // Rasterise an adult's swept footprint. Empty spots within inaccessible toy
 // pockets are excluded by the flood from each landing. Keep box extents for
 // exact line sweeps during path smoothing and interrupts.
 for(const k of [0,1]){
   const wall=nav[k],walk=open[k],y=k*H;
   const block=(a,b,c,d)=>{
     if(a>145||b< -145||c>120||d< -120)return;
     wall.push({a,b,c,d});
     let l=max(0,Math.ceil(vx(a))),r=min(W,Math.floor(vx(b))+1);
     for(let j=max(0,Math.ceil(vz(c)));j<=min(D-1,vz(d));j++)walk.fill(2,j*W+l,j*W+r)
   };
   for(const o of laneWalls17){
     // Reserve the low box clasp even while it's open. Only full-height
     // doors make adult passages and have their parked space handled below.
     if((o.door39&&o.y2-o.y1>7)||o.flight10||o.y1>=y+29.28||o.y2<=y+1.09)continue;
     block(o.x1-6000-R,o.x2-6000+R,o.z1-6000-R,o.z2-6000+R)
   }
   // A moving leaf's live position cannot be baked into navigation. Keep the
   // parking end of the track clear and approach the slot between the jambs.
   for(let d of h.slides39||[])if(d.y===y){
     const x=d.x+18.18*d.hand,z=d.z+d.f*.16;
     block(x-8.97-R,x+8.97+R,z-.625-R,z+.625+R);
     for(const side of [-1,1]){
       const sill=d.x+7.16*side;
       block(sill-5,sill+5,z-6.35,z+6.35)
     }
   }
   // Allow either landing to reach the central runner. The workshop has
   // toy-only storage below the high end, never a standing adult route.
   block(sx-f.w,sx+f.w,z1+.01,k?-34:z0-.01);
   for(let j=0;j<D;j++)for(let i=0;i<W;i++)if(i<3||i>W-3||j<3||j>D-4)walk[i+W*j]=2;
   let n=0;
   const root=vx(sx)+W*vz(ends[k].z);
   todo[n++]=root;walk[root]=1;
   for(let j=0;j<n;j++)for(let m=0;m<4;m++){
     const t=todo[j]+nbr[m];
     if(!walk[t]){walk[t]=1;todo[n++]=t}
   }
 }
 const steps=(x,z,y)=>abs(x-sx)<f.w+1&&z<=z0+.001&&z>=z1-.001&&
   !(z> -34&&y>=H-1);
 const floor=(x,z,y)=>steps(x,z,y)?f.level(6000+sx,6000+z):y>=H-.5?H:0;
 function line(a,b,k){
   const x=a.x,z=a.z,px=b.x,pz=b.z,dx=px-x,dz=pz-z;
   const left=min(x,px),right=max(x,px),lo=min(z,pz),hi=max(z,pz);
   for(let o of nav[k]){
     if(o.a>right||o.b<left||o.c>hi||o.d<lo)continue;
     if(!dx||!dz)return false;
     const enter=max((dx>0?o.a-x:o.b-x)/dx,(dz>0?o.c-z:o.d-z)/dz);
     const exit=min((dx>0?o.b-x:o.a-x)/dx,(dz>0?o.d-z:o.c-z)/dz);
     if(enter<=exit)return false
   }
   return true
 }
 function free(x,z,y){
   if(abs(x)>144||abs(z)>120)return false;
   if(steps(x,z,y)&&z<z0&&z>z1)return abs(x-sx)<4.8&&abs(y-floor(x,z,y))<1.9;
   let p={x,z};return line(p,p,y>=H-.5?1:0)
 }
 function clear(a,b){
   if(!free(a.x,a.z,a.y)||!free(b.x,b.z,b.y))return false;
   if(steps(a.x,a.z,a.y)&&steps(b.x,b.z,b.y))return abs(a.x-sx)<4.8&&abs(b.x-sx)<4.8;
   return abs(a.y-b.y)<.5&&line(a,b,a.y>=H-.5?1:0)
 }
 function closest(p,k,needSight=false){
   const walk=open[k];
   const x=clamp(Math.round(vx(p.x)),1,W-2),z=clamp(Math.round(vz(p.z)),1,D-2);
   let id=-1,tol=Infinity,pt={x:0,z:0};
   const inspect=i=>{
     if(walk[i]!==1)return;
     const dx=p.x-xx(i),dz=p.z-zz(i),d=dx*dx+dz*dz;
     if(d>=tol)return;
     if(needSight){pt.x=p.x-dx;pt.z=p.z-dz;if(!line(p,pt,k))return}
     tol=d;id=i
   };
   for(let r=0;r<=14;r++){
     const l=max(1,x-r),u=min(W-2,x+r),i=z-r,j=z+r;
     for(let a=l;a<=u;a++){if(i>=0)inspect(i*W+a);if(j<D)inspect(j*W+a)}
     for(let b=max(1,i+1);b<=min(D-2,j-1);b++){inspect(b*W+l);inspect(b*W+u)}
     if(id>=0&&tol<=(r*2+1)**2)return id
   }
   if(id<0&&!needSight)for(let i=0;i<N;i++)inspect(i);
   return id
 }
 function nearest(p){
   if(steps(p.x,p.z,p.y)&&p.y< H+3&&abs(p.y-floor(p.x,p.z,p.y))<7.5){
     return V(sx,f.slope(sx+6000,p.z+6000),clamp(p.z,z1,z0))
   }
   const k=p.y>=H-.5?1:0,q=V(p.x,k*H,p.z);
   if(free(q.x,q.z,q.y)&&closest(q,k,true)>=0)return q;
   let i=closest(p,k);return V(xx(i),k*H,zz(i))
 }
 // A* with a reusable indexed heap. Diagonals never squeeze between
 // obstructed cells. The final continuous segments ignore grid directions.
 function route(a,b,k,out){
   if((a.x-b.x)**2+(a.z-b.z)**2<.001)return;
   if(line(a,b,k)){out.push(b);return}
   const walk=open[k],start=closest(a,k,true),goal=closest(b,k,true);
   if(start<0||goal<0)return;
   place.fill(-1);
   let count=0;
   const move=(i,v)=>{todo[i]=v;place[v]=i};
   const insert=(v,g,prev)=>{
     trace[v]=prev;cost[v]=g;
     const dx=abs(v%W-goal%W),dz=abs(Math.floor(v/W)-Math.floor(goal/W));
     const f=g+max(dx,dz)+min(dx,dz)*.4142;
     est[v]=f;
     let i=place[v]===-1?count++:place[v];
     while(i>0){
       const j=(i-1)>>1;
       if(est[todo[j]]<=f)break;
       move(i,todo[j]);i=j
     }
     move(i,v)
   };
   insert(start,0,-1);
   while(count){
     const id=todo[0],last=todo[--count];place[id]=-2;
     if(id===goal)break;
     if(count){
       let i=0;
       while(2*i+1<count){
         let j=2*i+1;if(j+1<count&&est[todo[j+1]]<est[todo[j]])j++;
         if(est[last]<=est[todo[j]])break;
         move(i,todo[j]);i=j
       }
       move(i,last)
     }
     for(let m=0;m<8;m++){
       const j=id+nbr[m];
       if(walk[j]!==1||place[j]===-2)continue;
       if(m>3&&(walk[id+(m<6?1:-1)]!==1||walk[id+(m===4||m===7?-W:W)]!==1))continue;
       let g=cost[id]+(m<4?1:1.414214);
       if(place[j]===-1||g<cost[j]-.0001)insert(j,g,id)
     }
   }
   if(place[goal]!==-2)return;
   let n=0;
   for(let i=goal;i>=0;i=trace[i])todo[n++]=i;
   let at=a;
   while(n>0&&!line(at,b,k)){
     let q=V(0,H*k,0),i=n-1;
     for(;i>=0;i--){
       q.set(xx(todo[i]),H*k,zz(todo[i]));
       if(!line(at,q,k))break
     }
     const j=i+1;
     if(j>=n)return;
     q.set(xx(todo[j]),H*k,zz(todo[j]));
     if(at.distanceToSquared(q)>.001)out.push(q);
     at=q;n=j
   }
   if(at.distanceToSquared(b)>.001)out.push(b)
 }
 // Round a corner with a quadratic arc only where every sampled segment
 // still has full overhead and lateral clearance. Never cut a stair landing.
 function corners(start,path){
   if(path.length<2)return path;
   const result=[];
   for(let j=0;j<path.length-1;j++){
     const b=path[j],a=j?path[j-1]:start,c=path[j+1];
     if(a.y!==b.y||c.y!==b.y){result.push(b);continue}
     const L=hypot(a.x-b.x,a.z-b.z),D=hypot(c.x-b.x,c.z-b.z);
     let r=min(8,.42*L,.42*D),done=false;
     while(r>=1.35){
       const u=r/L,v=r/D,left=(a.x-b.x)*u,lz=(a.z-b.z)*u,right=(c.x-b.x)*v,rz=(c.z-b.z)*v;
       const span=r>=4.5?4:2,k=b.y>0?1:0;
       const n=result.length;
       for(let i=0;i<=span;i++){
         const t=i/span,p=(1-t)**2,q=t*t;
         const point=V(b.x+p*left+q*right,b.y,b.z+p*lz+q*rz);
         if(i&&!line(result[result.length-1],point,k)){result.length=n;break}
         result.push(point)
       }
       if(result.length>n){done=true;break}
       r*=.54
     }
     if(!done)result.push(b)
   }
   result.push(path[path.length-1]);return result
 }
 function path(a,b){
   const out=[],goal=nearest(b);
   const k=p=>p.y<=.001?0:p.y>=H-.001?1:2;
   const start=a.y>.001&&a.y<H-.001&&steps(a.x,a.z,a.y)?nearest(a):V(a.x,a.y>=H-.5?H:0,a.z);
   const s=k(start),t=k(goal);
   if(s===t&&s!==2)route(start,goal,s,out);
   else{
     if(s!==2)route(start,ends[s],s,out);
     const dest=t===2?goal:ends[t];
     if(dest.distanceToSquared(s===2?start:ends[s])>.001)out.push(dest.clone());
     if(t!==2)route(ends[t],goal,t,out)
   }
   return corners(start,out)
 }
 return {path,floor,free,nearest,clear}
}

// No. 25 • Someone's Home. All local navigation and animation are in the
// fitted house's coordinates. Only perception, effects and controls use world space.
// Free-standing tambour cabinets in Bell’s house. Angle is from local +Z.
function cabinetSites40(h){
 return [
   {style:'hall',name:'Shoe cupboard',x:-6.45,y:0,z:-54,angle:pi/2},
   {style:'kitchen',name:'Breakfast cupboard',x:46.5,y:0,z:-92.7,angle:pi/2},
   {style:'pit',name:'Tool cupboard',x:-46.2,y:0,z:-76,angle:-pi/2},
   {style:'lounge',name:'Record cabinet',x:-140.2,y:0,z:76.75,angle:pi/2},
   {style:'stars',name:'Chart cupboard',x:44.2,y:52,z:-76,angle:pi/2},
   {style:'bedroom',name:'Toy cupboard',x:-97,y:52,z:20.2,angle:0},
 ]
}

// No. 25 • The Bells' six pull-up tambours. All construction points local to
// the base, shutter on +Z. One solid vertex-colour batch and one moving batch.
function cabinetModel40(h,site){
 const {x,y,z,angle,style}=site,root=group(h.live,x,y,z);
 root.rotation.y=angle;root.name=site.name;
 const g=new T.Group(),track=new T.Group(),floor=.34,top=14;
 const cream=0xffebc0,ivory=0xfff7de,brass=0xeaab40,shine=0xffdb78,copper=0xa55d31,silver=0x95a8b4,
  ink=0x19253e,red=0xd54237,blue=0x2d6595,aqua=0x57bfbb,mint=0x97d8ba,coral=0xf0835e,teal=0x0c746f;
 const [paint,trim,shade,panel,face,interior,lining]={
   pit:[0x224e5f,0xb63733,0x182b3a,0x34677a,0xc5423c,0x324853,0x4c5e60],
   hall:[0xad582d,0x6d3121,0x46261c,0xc88243,0x126a5e,0x73422e,0xb36d3e],
   lounge:[0x814129,0x4a2921,0x341f23,0xb2653f,0xb26937,0x513027,0x804c30],
   stars:[0x224e66,0x212440,0x161e33,0x42758b,0x2e596e,0x28364a,0x595574],
   bedroom:[0xe78976,0x993f51,0x6f3146,0xffc68b,0x448f8a,0x844349,0xc27b62],
   kitchen:[0x3ca393,0x116b64,0x154042,0xa3d9b9,0xffdda4,0x2e6361,0x5a8983]
 }[style];
 const pit=style==='pit',hall=style==='hall',radio=style==='lounge',star=style==='stars',toys=style==='bedroom',kitchen=style==='kitchen';
 const dark=(c,n=.76)=>new T.Color(c).multiplyScalar(n).getHex();
 const B=(x,y,z,w,u,d,c,r)=>r?roundBox(g,x,y,z,w,u,d,c,r):cube(g,x,y,z,w,u,d,c);
 const D=(x,y,z,r,h,c)=>cyl(g,x,y,z,r,h,c,14);
 const F=(x,y,z,r,d,c)=>{let o=cyl(g,x,y,z,r,d,c,20);o.rotation.x=pi/2;return o};
 const gem=(a,b,c,d,f)=>{let q=B(a,b,c,d,d,.05,f);q.rotation.z=pi/4;return q};
 const ballAt=(x,y,z,u,v,w,c)=>{let o=mesh(g,u<.4?unit27(10,6):unit27(14,9),c,x,y,z);o.scale.set(u,v,w);return o};
 const axes=[-1,1],decks=[floor,3.62,6.93];
 const deboss=(x,y,w,h,c)=>{
   B(x,y,5.018,w,h,.134,dark(c,.49));
   B(x,y+.061,5.096,w-.244,h-.273,.124,c)
 };
 function pull(a,b,w){
   for(let f of axes)F(a+f*(w*.5-.103),b,5.247,.124,.235,copper);
   B(a,b,5.36,w,.196,.19,pit?silver:brass,.064);
   B(a,b+.061,5.455,w-.243,.046,.036,pit?ivory:shine)
 }
 // Painted carcass and inset plinth. A shallow threshold keeps the toe
 // recess walkable at toy height. No wall surrogates across the opening.
 const shadow=group(h.g,x,y,z);shadow.rotation.y=angle;
 yShade11(shadow,0,.014,.56,32,18,.7);
 B(0,.123,-.31,19.13,.216,9.67,shade);
 B(0,.286,0,19.62,.108,10.28,lining);
 B(0,.229,4.91,9.19,.196,.57,trim);
 B(0,.246,5.209,8.64,.064,.052,brass);
 B(0,5.33,-5.03,19.56,10.004,.491,interior);
 B(0,5.29,-4.765,13.56,9.93,.082,dark(interior,.56));
 for(let i=-4;i<=4;i++)B(i*1.498,5.363,-4.713,1.463,9.651,.053,i%2?interior:dark(interior,.94));
 B(0,.588,-4.616,13.56,.557,.177,dark(interior,.63));
 for(let v of axes){
   B(9.53*v,6.41,-.18,.575,12.29,9.75,paint);
   B(9.838*v,6.42,-.22,.079,10.32,7.89,panel);
   for(let k of axes)B(9.893*v,6.41,3.79*k-.231,.108,10.42,.26,trim);
   for(let k of [1.28,11.64])B(9.895*v,k,-.219,.096,.255,7.86,trim);
   B(v*8.229,5.285,4.032,3.04,9.89,1.26,interior);
   B(v*7.174,5.29,4.833,5.32,9.883,.424,paint);
   B(v*4.686,6.003,4.979,.371,11.365,.56,trim);
   B(v*4.689,5.52,5.272,.121,10.171,.073,pit?silver:brass);
   B(v*9.537,5.461,5.033,.61,10.153,.421,trim);
   for(let u of [0.736,10.043])B(v*7.06,u,5.013,4.357,.64,.344,trim);
   // A narrow column of open pigeonholes on each inner side. Their
   // front edges are set back from both the jamb and the hiding pocket.
   for(let j=0;j<3;j++){
     const b=decks[j],box=j===2?3.22:3.31;
     B(9.26*v,b+box*.5,-.67,.177,box,7.91,dark(interior,.48));
     if(j)B(7.973*v,b-.115,-.628,2.546,.23,8.053,dark(lining,.76));
     B(6.737*v,b+.077,-.618,.133,.154,8.026,lining)
   }
   B(7.94*v,5.341,-4.426,2.51,10.001,.495,interior);
   B(6.839*v,5.32,3.304,.248,9.96,.27,dark(lining,.8));
   // Opposing panel treatments follow what each room stores.
   let a=7.053*v;
   if(radio){
     deboss(a,5.36,4.135,8.63,0x391f25);
     for(let j=-5;j<=5;j++)B(a+.318*j,5.36,5.177,.116,8.283,.064,j%2?0xb48154:0xc9945a);
     for(let j=-5;j<=5;j++)B(a,5.361+.714*j,5.222,3.735,.068,.058,0x805332);
     for(let u of [1.304,9.421])B(a,u,5.257,3.67,.087,.061,brass)
   }else if(pit||star){
     for(let j=0;j<(pit?4:3);j++){
       const cy=(pit?2.175:2.526)+j*(pit?2.133:2.82);
       deboss(a,cy,4.111,pit?2.026:2.704,pit?(j===3?red:panel):paint);
       pull(a,cy+(pit?.164:-.243),pit?2.887:1.552);
       if(star){
         B(a,cy+.673,5.191,1.516,.607,.095,copper);
         B(a,cy+.676,5.249,1.26,.411,.07,cream);
         for(let k=0;k<=j;k++)B(a+.251*(k-.5*j),cy+.676,5.299,.097,.28,.04,ink)
       }
     }
   }else if(kitchen){
     deboss(a,8.558,4.171,2.042,panel);pull(a,8.5,2.414);
     deboss(a,4.285,4.138,6.227,panel);
     B(a,4.286,5.202,3.279,5.472,.136,paint);
     F(a-1.13*v,6.214,5.358,.21,.293,brass);
     for(let j=-2;j<=2;j++)B(a+j*.533,4.245,5.288,.119,4.932,.066,trim)
   }else{
     deboss(a,5.373,4.131,8.608,panel);
     B(a,5.397,5.202,3.188,7.615,.136,toys?paint:dark(paint,.83));
     if(toys){
       gem(a,5.392,5.29,1.894,cream);
       for(let k of axes)for(let j of axes)gem(a+.439*k,5.397+j*.435,5.325,.562,k===j?teal:brass);
       for(let j of axes)gem(a,5.397+2.271*j,5.291,.677,red)
     }else{
       for(let j=-2;j<=2;j++)B(a,5.378+.488*j,5.31,2.54,.113,.097,shade);
       for(let j of axes)gem(a,5.391+2.517*j,5.287,.751,brass)
     }
   }
 }
 // Upper hollow for the rolling slats. The return curves under the cap.
 B(0,10.39,-.459,19.502,.30,9.659,dark(interior,.54));
 B(0,11.617,-.526,19.499,2.179,9.729,shade);
 B(0,11.757,4.452,9.209,2.523,.199,shade);
 for(let i of axes)B(i*7.184,11.611,4.902,5.412,2.58,.667,paint);
 B(0,12.536,5.206,19.604,1.817,.358,trim);
 B(0,13.287,.015,19.82,.364,10.429,pit?silver:shade,.094);
 B(0,13.669,0,20,.662,10.6,kitchen?cream:toys?0xe8ae6c:pit?0x415969:panel,.173);
 B(0,11.691,5.36,19.48,.16,.16,pit?silver:brass);
 B(0,12.404,5.382,18.625,1.074,.091,pit?red:radio?ink:paint);
 if(pit){
   for(let i=-13;i<=13;i++)for(let j=0;j<2;j++)B(i*.467,12.163+.468*j,5.465,.47,.47,.085,(i+j)%2?ink:cream);
   for(let f of axes)F(f*7.77,12.4,5.461,.374,.143,brass)
 }else if(radio){
   B(0,12.375,5.447,11.34,.65,.103,0x618888);
   for(let i=-14;i<=14;i++)B(i*.358,12.558,5.529,.044,.131+.148*(i%3===0),.063,cream);
   B(-1.66,12.361,5.575,.102,.611,.043,red);
   for(let f of axes){F(f*7.52,12.391,5.52,.432,.234,copper);F(f*7.52,12.391,5.665,.307,.146,brass)}
 }else if(star){
   for(let i=-5;i<=5;i++)gem(1.641*i,12.396,5.489,i%3?.217:.533,i%2?cream:shine)
 }else{
   for(let i of axes){B(i*5.726,12.391,5.453,6.24,.089,.081,brass);gem(i*2.11,12.37,5.472,.348,shine)}
   gem(0,12.402,5.464,.68,kitchen?teal:cream);
   gem(0,12.402,5.497,.383,toys?red:brass)
 }
 // The toy can slip behind either stile. Keep every cubby behind x=±6.70.
 for(let side of axes){
   const x=side*7.92;
   for(let j=0;j<3;j++){
     let f=decks[j],c=[red,aqua,brass,cream,teal,coral][j+(side===1?3:0)];
     if(toys&&j===0&&side===-1){
       ballAt(x,f+.754,-1,.754,.804,.738,0xd89952);
       ballAt(x,f+1.681,-1,.942,.904,.861,0xebae66);
       ballAt(x+.869,f+1.477,-1,.261,.371,.584,cream);
       ballAt(x+1.07,f+1.585,-1,.116,.116,.162,ink);
       for(let s of axes){
         ballAt(x,f+2.35,-1+.694*s,.243,.336,.31,0xc78c5a);
         ballAt(x+.793,f+1.837,-1+.323*s,.098,.115,.09,ink);
         ballAt(x+.562,f+.288,-1+.523*s,.482,.294,.386,cream)
       }
       D(x,f+1.015,-1,.827,.283,red)
     }else if(pit&&j===0){
       for(let k=0;k<3;k++){
         const a=.406+f;
         D(x,a,1.588-k*2.306,1.067,.732,ink);
         D(x,a+.4,1.588-k*2.306,.577,.095,silver);
         D(x,a+.455,1.588-k*2.306,.373,.068,shade)
       }
     }else if(kitchen){
       for(let k=0;k<3;k++){
         const a=1.832-k*2.428,h=1.762+.415*(k%2);
         D(x,f+h*.5,a,.941,h,dark(c,.62));D(x,f+h*.5,a,.956,h*.46,cream);
         D(x,f+h+.078,a,.89,.22,c);D(x,f+h+.2,a,.758,.109,ivory);
         ballAt(x-.94*side,f+h*.5,a,.071,.272,.272,c)
       }
     }else if(hall&&j===0){
       for(let k of axes){
         const a=.962*k-1.39;
         ballAt(x-side*.26,f+.421,a,.884,.407,.714,cream);
         ballAt(x-side*.126,f+.619,a,.882,.532,.708,c);
         B(x+.272*side,f+1.203,a,1.103,1.38,1.244,c,.321);
         B(x+.27*side,f+1.91,a,1.132,.216,1.283,brass,.1);
         B(x+.27*side,f+2.023,a,.864,.042,1.031,ink);
         for(let q of axes) B(x-.306*side,f+1.418+.139*q,a,.08,.122,1.04,cream)
       }
     }else if(star&&j<2){
       for(let k=0;k<5;k++){
         const a=1.86-k*1.299,b=f+1.32-.28*(k%3);
         D(x,b,a,.508,(b-f)*2,cream);
         D(x,b+.072,a,.529,.26,c);
         D(x,2*b-f+.014,a,.384,.034,copper)
       }
     }else if(radio){
       for(let i=-5;i<=5;i++){
         const a=i*.512-.81,H=2.174+.281*(i%2);
         B(x,f+.5*H,a,2.202,H,.462,[c,cream,ink,coral][(i+7)%4]);
         B(x-side*1.126,f+H*.75,a,.079,.145,.43,brass)
       }
     }else{
       for(let k of axes){
         let a=k*1.73-.69;
         B(x,f+.844,a,2.265,1.689,3.186,c);
         B(x,f+1.831,a,2.375,.338,3.275,dark(c,.69));
         B(x-side*1.131,f+.964,a,.106,.733,1.384,cream);
         B(x-side*1.193,f+.995,a,.046,.13,.839,shade)
       }
     }
   }
 }
 // Little traces from previous occupants. Darker edge band around the
 // lining and two gouges where they tugged at the shutter from inside.
 for(let edge of axes){
   B(6.51*edge,.34,-.107,.235,.022,9.036,dark(lining,.79));
   B(0,.34,4.319*edge-.107,12.766,.022,.244,dark(lining,.79))
 }
 for(let j of axes){
   B(j*4.876,1.732,4.611,.079,1.233,.036,dark(lining,.62)).rotation.z=j*.17;
   B(j*5.075,1.437,4.611,.066,.832,.036,dark(lining,.62)).rotation.z=j*.13;
   B(j*4.543,5.311,4.602,.078,9.818,.065,brass)
 }
 let k=['hall','kitchen','pit','lounge','stars','bedroom'].indexOf(style);
 for(let i=0;i<=k;i++)B(-4.86+i*.304,1.684,-4.642,.081,.973,.092,cream).rotation.z=.138;
 if(k>=4)B(-4.318,1.722,-4.592,.085,1.768,.083,cream).rotation.z=1.146;
 // Pierced slats form three real sightlines. No texture transparency or
 // screen-space holes. The inside of the pull has finger grips at toy height.
 const L=(x,y,z,w,h,d,c)=>cube(track,x,y,z,w,h,d,c);
 L(0,1.06,5,9.09,1.44,.244,trim);
 L(0,1.108,5.137,8.728,1.025,.076,face);
 L(0,.507,5.186,8.928,.144,.082,brass);
 for(let side of axes){
   L(side*1.75,1.09,5.297,.297,.381,.644,copper);
   L(side*1.75,1.09,5.197,.504,.644,.106,brass);
   L(side*4.137,2.811,5,.818,2.253,.192,trim);
   L(side*1.535,1.059,4.759,.215,.336,.293,brass)
 }
 const bar=cyl(track,0,1.09,5.62,.162,3.899,brass,12);bar.rotation.z=pi/2;
 L(0,1.14,5.776,3.86,.073,.028,shine);
 L(0,1.071,4.644,3.315,.173,.17,copper);
 L(0,1.121,4.556,3.196,.073,.06,shine);
 for(let y of [2.35,3.13]){
   L(0,y,4.996,9.085,.407,.203,face);
   L(0,y+.114,5.101,8.987,.095,.073,dark(face,.79))
 }
 for(let i=0;i<11;i++){
   const y=4.062+.696*i;
   L(0,y,4.99,9.088,.706,.179,dark(face,.56));
   L(0,y,5.096,9.078,.613,.107,(i===9||i===8)&&pit?cream:face);
   L(0,y-.061,4.893,9.04,.541,.068,dark(lining,.63))
 }
 root.add(batch(g));
 const slats=batch(track);root.add(slats);
 const geo=slats.children[0].geometry,P=geo.attributes.position,N=geo.attributes.normal;
 const rest=P.array.slice(),normals=N.array.slice();
 geo.boundingSphere=new T.Sphere(V(0,6.6,0),10.73);
 // Slats roll through a 90-degree return above the lintel. Update this
 // small batch only when its door moves. Reuse geometry, normals and UVs.
 let prior=-1;
 function set(u){
   if(u===prior)return;
   prior=u;
   for(let i=0;i<P.count;i++){
     const j=i*3,H=rest[j+1]+9.9*u,d=rest[j+2]-5,r=.89;
     const a=clamp((H-11.56)/r,0,pi*.5),C=cos(a),S=sin(a);
     P.array[j+1]=H<=11.56?H:11.56+(r+d)*S;
     P.array[j+2]=5+(r+d)*C-r-max(0,H-11.56-pi*r*.5);
     N.array[j+1]=normals[j+1]*C+normals[j+2]*S;
     N.array[j+2]=normals[j+2]*C-normals[j+1]*S
   }
   P.needsUpdate=N.needsUpdate=true
 }
 function handle(u,out){return out.set(x+5.62*sin(angle),y+1.09+9.9*u,z+5.62*cos(angle))}
 set(0);
 const w=angle===0?10.1:5.86,d=angle===0?5.86:10.1;
 const bounds=new T.Box3(V(-w,0,-d),V(w,top,d)).translate(h.world(x,y,z));
 return {set,handle,floor,top,root,bounds}
}

// Sliding cupboards. The two sides of a door share a physical opening.
// All transforms except the player's camera are relative to the loaded house.
function* cupboards40(h){
 const list=[],v=V(),w=V(),pp=V();
 const sinY=Math.sin,cosY=Math.cos;
 for(const s of cabinetSites40(h)){
   const dx=Math.round(sinY(s.angle)),dz=Math.round(cosY(s.angle));
   const point=(x,y,z,out=V())=>out.set(s.x+x*dz+z*dx,s.y+y,s.z+z*dz-x*dx);
   const across=a=>(a.x-s.x)*dz-(a.z-s.z)*dx;
   const depth=a=>(a.x-s.x)*dx+(a.z-s.z)*dz;
   const cabinet=cabinetModel40(h,s);
   function wall(x,y,z,width,height,deep){
     const q=point(x,y,z,v);
     return h.box(q.x,q.y,q.z,dx?deep:width,height,dx?width:deep)
   }
   wall(0,.17,0,20,.34,10.6);wall(0,12.12,0,20,3.76,10.6);
   wall(0,5.29,-5.01,13.4,9.9,.58);
   for(const side of [-1,1]){
      wall(8.35*side,5.29,0,3.3,9.9,10.6);
      wall(5.6*side,5.29,4.97,2.2,9.9,.66)
   }
   const leaf=wall(0,5.29,4.995,9,9.9,.35);
   const c={...s,dx,dz,point,depth,across,leaf,door:cabinet,open:0,end:0,stand:point(0,0,12),lip:point(0,1.21,5.63),facing:atan2(-dx,-dz),
     sheltered:a=>a.y>=s.y-.02&&a.y<s.y+9.9&&abs(across(a))<6.69&&depth(a)>-4.74&&depth(a)<4.65,
     near:a=>a.y>s.y-.57&&a.y<s.y+4.9&&abs(across(a))<5.25&&depth(a)>=4.65&&depth(a)<11.1,
     // A short roll is enough to shed light. The shutter cannot close on a head.
     go(to,span,who='toy'){
       if(this.end===to&&(this.open===to||this.motion))return;
       this.unattended=who==='toy'&&!!to;this.end=to;this.motion={who,from:this.open,span:max(.115,span*abs(to-this.open)),age:0};
       wood(c,to,who==='bell'?1:.76)
     },
     move(dt,a){
       const m=this.motion;if(!m)return;
       m.age+=dt;
       const r=clamp(m.age/m.span,0,1);
       let f=m.from+(this.end-m.from)*(.5-.5*cos(pi*r));
       const gap=ride?.i===3?1.96:ride?1.63:.84;
       if(this.end===0&&a.y>=s.y-.4&&a.y<s.y+10.1&&abs(depth(a)-4.995)<gap&&abs(across(a))<4.7+gap&&
           f*9.9+.34<a.y-s.y+(ride?.i===3?6.15:ride?2.62:2.17)){
         this.go(1,.36,'guard');return
       }
       this.open=f;leaf.box.min.y=leaf.y1=s.y+.34+9.9*f;
       cabinet.set(f);
       if(r>=1){this.motion=null;wood(c,this.end,.52,true)}
     }
   };
   cabinet.set(0);list.push(c);yield
 }
 function wood(c,opening,gain,stop=false){
   const ctx=audioCtx;if(!ctx||!soundOn||ctx.state!=='running')return;
   const loud=gain*clamp(1-player.distanceTo(w.set(c.x+6000,c.y+2,c.z+6000))/61,0,1)**1.7;
   if(loud<.012)return;
   for(let i=0;i<(stop?2:6);i++){
     const o=ctx.createOscillator(),a=ctx.createGain(),t=ctx.currentTime+.038*i+.002*i*i;
     const freq=stop?(i===0?245:141):(opening?294+i*36:488-i*39);
     o.type=stop?'sine':'triangle';o.frequency.setValueAtTime(freq,t);o.frequency.exponentialRampToValueAtTime(freq*.54,t+.061);
     a.gain.setValueAtTime(.0001,t);a.gain.exponentialRampToValueAtTime((stop?.174:.052)*loud,t+.005);a.gain.exponentialRampToValueAtTime(.0001,t+.076);
     o.connect(a);a.connect(ctx.destination);o.start(t);o.stop(t+.08)
   }
 }
 if(tour31)return;
 if(!$('shelter40')){
   $('hud').insertAdjacentHTML('beforeend',`<div hidden id="shelter40"><div id="sign40"></div><div id="row40"><button id="slip40"><kbd>E</kbd><svg viewBox="0 0 24 24"><path d="M11 4h9v16h-9M3 12h12m-5-5 5 5-5 5"/></svg><span></span></button><button id="shutter40"><kbd>G</kbd><svg viewBox="0 0 24 24"><path d="M4 19V5h16v14M5 9h14M5 13h14M10 16h4"/></svg><span></span></button></div></div><div hidden id="slats40"></div>`);
   skillButton23('slip40',()=>home26?.cases40?.use(0));
   skillButton23('shutter40',()=>home26?.cases40?.use(1));
 }
 const bar=$('shelter40'),sign=$('sign40'),moveBtn=$('slip40'),shutterBtn=$('shutter40'),shade=$('slats40');
 let drop=0,run=null,view=null,hold=0,locked=null,warn='',heldUntil=0;
 const local=()=>pp.set(player.x-6000,player.y,player.z-6000);
 const where=a=>list.find(c=>c.sheltered(a));
 const find=a=>where(a)||list.find(c=>c.near(a));
 const ang=c=>atan2(c.dx,-c.dz);
 function action(c,a){
   if(paused||!c||ride||hide18.grab||active||peek||hook||railRide||boostAction||a.y>c.y+8.75)return false;
   if(c.sheltered(a))return true;
   return c.near(a)&&a.y<c.y+1.38
 }
 function cancelView(){
   if(!view)return;
   view=null;shade.hidden=true;hero.visible=true;document.body.classList.remove('peering40')
 }
 function cancel(){
   if(run){vel.x=vel.z=0;run=null}
   hold=0;cancelView()
 }
 function uiOff(){bar.hidden=true;document.body.classList.remove('cupboard40')}
 function use(which){
   const a=local(),c=find(a);
   if(!action(c,a)||run||time<heldUntil)return false;
   const inside=c.sheltered(a);
   if(which&&view){cancelView();return true}
   if(which&&inside&&c.end===0){
      if(c.open>.04)return false;
      view=c;shade.hidden=false;document.body.classList.add('peering40');
      yaw=ang(c);pitch=.027;lookTime=.65;return true
   }
   if(which&&locked===c)return false;
   if(hide18.play)relax18();
   cancelView();
   const rushing=hypot(vel.x,vel.z)>13||time<rushUntil;
   heldUntil=time+.21;
   if(which){
      const to=c.end?0:1;
      if(!to&&abs(c.depth(a)-5)<1){h.toast('Mind your head','Step clear of the shutter first.');return true}
      c.go(to,to?.47:.31);
      report(c,to?'turn':'slam',to?20:57);
   }else{
      if(!inside&&locked===c)return false;
      const x=c.across(a),z=c.depth(a);
      // Use the same collision and step-up code as walking. Guide only the
      // short movement through the opening. Never place a toy through a wall.
      if(c!==locked||inside&&!c.end){c.go(1,.34);report(c,'turn',rushing?37:12)}
      run={c,inside,age:0,stage:abs(x)>2.7?0:1,rushing,fx:x};
      vel.x=vel.z=0;pointer.fire=false;fireQueued=false;bonusTime=0;hold=0;jumpQueue=0;
   }
   return true
 }
 let rushUntil=-1;
 function report(c,kind,radius){
   const b=h.bell39;
   if(!b?.enabled)return;
   if(abs(b.p.y-c.y)<23&&hypot(b.p.x-c.lip.x,b.p.z-c.lip.z)<=radius)b.hear(h.world(c.lip.x,c.lip.y,c.lip.z),kind==='slam'?1.35:.62,'shutter');
 }
 function impact(pos){
   v.set(pos.x-6000,pos.y,pos.z-6000);
   for(const c of list){
     if(abs(c.across(v))>10.1||abs(c.depth(v))>5.44||v.y<c.y||v.y>c.y+14.09)continue;
     if(time>(c.knock||0)){
       wood(c,0,1.52,true);c.knock=time+.26;
       h.bell39?.hear(h.world(c.lip.x,c.lip.y,c.lip.z),2.68,'shutter')
     }
     break
   }
 }
 // Guide an entry, keep the existing movement joystick and gravity live.
 function steer(dt){
   if(!run){if(hold>time){vel.x=vel.z=0;return}return}
   const a=local(),r=run,c=r.c,x=c.across(a),z=c.depth(a);
   if((r.age+=dt)>1.32||ride||hide18.grab||hook||railRide||boostAction||abs(x)>7||abs(z)>12.3||abs(a.y-c.y)>9.05){cancel();return}
   if(!r.stage&&abs(x)<.46)r.stage=1;
   let right=(r.stage&&!r.inside?r.fx*.21:0)-x;
   let forward=(r.stage?r.inside?9.16:-.77:r.inside?1.8:max(6.45,z))-z;
   if(c.open<.24&&r.stage)forward=0;
   const dist=hypot(right,forward);
   const rate=min(1/dt,(r.rushing?23:18)/max(.01,dist));
   vel.x=(c.dz*right+c.dx*forward)*rate;vel.z=(c.dz*forward-c.dx*right)*rate;
   if(r.inside||z<4.08){
     // Turn to face the light without changing aim anywhere else in the house.
     yaw+=delta(ang(c)-yaw)*(1-Math.exp(-dt*11.7));pitch=mix(pitch,.052,1-Math.exp(-dt*10));lookTime=.86
   }
   if(r.stage&&(r.inside?z>8.94:z<-.51)){
     if(!r.inside&&c!==locked){
       c.go(0,r.rushing?.24:.45);
       report(c,r.rushing?'slam':'turn',r.rushing?48:14)
     }
     vel.x=vel.z=0;hold=time+(r.inside?.03:.18);
     if(!r.inside){yaw=ang(c);pitch=.048;lookTime=1.25}
     playerAngle=yaw;run=null
   }
 }
 function camera40(){
   if(!view)return false;
   const c=view;
   if(!c.sheltered(local())||c.open>.04||ride||hide18.grab){cancelView();return false}
   const a=ang(c);
   yaw=a+clamp(delta(yaw-a),-.93,.93);pitch=clamp(pitch,-.22,.31);
   c.point(clamp(c.across(pp),-3.28,3.28),1.96,4.43,v);
   camera.position.set(v.x+6000,v.y,v.z+6000);hero.visible=false;
   camera.rotation.set(pitch,-yaw,0,'YXZ');camera.updateMatrixWorld();lookTime=.52;
   return true
 }
 function advance(dt,t,a){
   // Frame the floor while a toy folds up, so the hand and the toy stay visible.
   const low=!hide18.grab&&!ride&&where(a)?hide18.play?(crewIndex===0?.85:.50):.23:0;
   drop=mix(drop,low,1-Math.exp(-dt*13));
   if(hypot(vel.x,vel.z)>15.25&&!run)rushUntil=t+.34;
   for(const c of list)c.move(dt,a);
   if(view&&(view.open>.04||!view.sheltered(a)||hide18.grab||ride||hypot(vel.x,vel.z)>2.28))cancelView()
 }
 function show(t,a){
   if(view)hero.visible=false;
   const c=find(a);
   if(run||!action(c,a)){if(!bar.hidden)uiOff();return}
   const inside=c.sheltered(a),watch=c===locked;
   if(bar.hidden){bar.hidden=false;document.body.classList.add('cupboard40')}
   if(c.style!==bar.dataset.room)bar.dataset.room=c.style;
   const label=watch?warn:c.name,right=view?'Back':inside&&c.end===0?'Peek':c.end?'Shut':'Open';
   if(sign.textContent!==label)sign.textContent=label;
   bar.classList.toggle('threat',watch);
   moveBtn.hidden=watch&&!inside;
   shutterBtn.hidden=watch&&(!inside||c.end>0)&&!view;
   shutterBtn.disabled=inside&&!c.end&&c.open>.04;
   if(moveBtn.hidden&&shutterBtn.hidden){uiOff();return}
   const title=inside?'Slip out':'Hide';
   if(moveBtn.lastElementChild.textContent!==title)moveBtn.lastElementChild.textContent=title;
   if(shutterBtn.lastElementChild.textContent!==right)shutterBtn.lastElementChild.textContent=right;
   shutterBtn.classList.toggle('look40',right==='Peek');
   moveBtn.classList.toggle('out40',inside)
 }
 function finish(){cancel();uiOff();locked=null;warn=''}
 h.cases40={list,advance,show,steer,camera40,impact,find,where,use,cancel,cancelView,finish,
    get lower(){return drop},get hiding(){return !!run},get viewing(){return !!view},get blocked(){return !!(run||view)},
    get owns(){return !!(run||!bar.hidden)},
    lock(c,text){locked=c;warn=text||'';if(c&&run?.c===c&&!run.inside)cancel()},
    message(text){warn=text}
 }
 h.tick((dt,t,a)=>{advance(dt,t,a);show(t,a)})
}

function* resident39(h){
 const parent=h.live;
 const sensors=h.doors39;
 if(tour31||race13){
   h.tick((dt,t,p)=>sensors?.tick(dt,t,p,null));return
 }
 noticeUI18();
 const eye=$('sight18'),nightEl=$('night18');
 if(!$('bearing39'))$('hud').insertAdjacentHTML('beforeend','<div id="bells39" hidden></div><div id="bearing39" hidden><svg viewBox="0 0 24 17"><path d="M12 1.7L22.3 14 12 11 1.7 14Z" stroke="#101d3b" stroke-linejoin="round" stroke-width="3" fill="currentColor"/></svg></div>');
 const rim=$('bells39'),bearing=$('bearing39'),eyeLabel=eye.lastElementChild;
 const rig=bellRig39(parent),self=rig.obj,p=self.position;
 self.name='Mrs Bell';self.visible=false;
 const b=h.bell39={p,rig,mode:'walk',job:'idle',stage:0,enabled:false,cycle:0,speed:0,age:0,work:0,grab:false,bundle:0,
   focus:V(),station:V(),peek24:0,look24:0,wave:0,dip:0,onStair:0,dist:200,alert:0,suspect:0,seen:false};
 const ease=u=>{u=clamp(u,0,1);return u*u*(3-2*u)},approach=(a,c,k,dt)=>a+(c-a)*(1-Math.exp(-k*dt));
 const gap=(a,v)=>hypot(a.x-v.x,a.z-v.z),direction=v=>atan2(v.x-p.x,v.z-p.z);
 const local=(v,u)=>v.set(u.x-6000,u.y,u.z-6000),global=(v,u)=>v.set(u.x+6000,u.y,u.z+6000);
 const worldA=V(),worldB=V(),at=V(),tmp=V(),eyes=V(),aim=V(),lure=V(),last=V(),lost=V(),heel=V(),palm=V();
 const line=(a,c)=>clearLine(global(worldA,a),global(worldB,c));
 yield;
 // Elsie's mending box. A press stud holds the short front panel shut.
 // The panel has its own moving collider, backed by a permanent folded-cloth
 // route so a player who misses the prompt can still jump out.
 const ox=27,oz=117.18,brass=0xeaa538,lining=0xffdb95,green=0x11675f,edge=0x17363b,ink=0x1c243d;
 const part=new T.Group();h.g.add(part);part.position.set(ox,0,oz);
 function panel(g,x,y,z,w,d,c){cube(g,x,y,z,w,.22,d,c)}
 function stitch(g,x,y,z,w,n,c){
   for(let i=0;i<n;i++)cube(g,x+((i+.5)/n-.5)*w,y,z,.43*w/n,.07,.055,c)
 }
 const rear=4.81,H=5.83;
 h.shade(ox,.011,oz,21,15);
 for(let j of [-1,1]){
    h.box(ox+j*7,H/2,oz,.43,H,9.73);
    cube(part,j*7,H/2,0,.43,H,9.73,green);
    for(let y of [.25,H-.17])cube(part,j*7,y,0,.49,.26,9.77,edge);
    for(let z of [-4.68,4.68])cube(part,j*7,H/2,z,.52,H+.012,.5,brass);
    for(let y of [.74,H-.67])for(let k=0;k<13;k++)cube(part,j*7.231,y,-4.3+k*.708,.06,.075,.364,lining)
 }
 h.box(ox,H/2,oz+rear,14.06,H,.37);
 cube(part,0,H/2,rear,14,H,.37,green);
 panel(part,0,H-.08,rear,14.62,.481,edge);
 h.box(ox,.183,oz,14.18,.366,9.67);cube(part,0,.183,0,14.18,.366,9.67,0x7b3e34);
 for(let j=0;j<2;j++)for(let k=0;k<=j;k++){
   const x=4.52,z=2.6-j*3.45,y=1.073+1.38*k;
   h.box(ox+x,y,oz+z,4.2,1.38,3.4);
   cube(part,x,y,z,4.2,1.38,3.4,[0xe65545,0xeba941,0x568e80][j+k]);
   cube(part,x-2.11,y,z,.048,.17,3.32,lining)
 }
 const gateGroup=new T.Group();
 cube(gateGroup,0,H/2,0,13.49,H,.301,green);
 for(let y of [.137,H-.137]){
   cube(gateGroup,0,y,0,13.58,.24,.377,edge);
   for(let j of [-1,1])stitch(gateGroup,0,(y<1?.59:H-.59),j*.162,12.32,17,lining)
 }
 for(let s of [-1,1]){
    cube(gateGroup,0,H-.65,s*.21,1.75,1.42,.14,0x8a5033);
    const m=cyl(gateGroup,0,H-1.12,s*.36,.65,.22,brass);m.rotation.x=pi/2;
    const m2=cyl(gateGroup,0,H-1.12,s*.49,.35,.081,lining);m2.rotation.x=pi/2
 }
 for(let i of [-1,1]){
   const x=i*4.82;
   cyl(gateGroup,x,2.9,-.234,1.1,.25,0x208779).rotation.x=pi/2;
   const tr=ring(gateGroup,x,2.9,-.39,.91,.067,brass);
   for(let j of [1,-1])for(let k of [1,-1])cyl(gateGroup,x+.28*j,2.9+.28*k,-.38,.121,.08,edge,8).rotation.x=pi/2
 }
 const gate=batch(gateGroup);parent.add(gate);gate.position.set(ox,.04,oz-4.657);
 const solid=h.box(ox,H/2,oz-4.657,13.64,H,.375);solid.door39=true;
 let flip=0,openUntil=-1,boxed=false,lockUntil=0;
 const boxNear=()=>abs(player.x-6000-ox)<6.94&&abs(player.z-6000-oz+3.2)<7.91&&player.y<5.95;
 h.action(ox,1.42,oz-4.31,'Pop the clasp',()=>{
   openUntil=time+7;boxed=false;Flick();h.toast('Clasp open','Slip out while her back is turned.')
 },6.3,()=>!hide18.grab&&time>openUntil&&flip<.01&&boxNear());
 function Flick(){spark(h.world(ox,4,oz-4.65),11,brass,4);sfx('pop')}
 function flap(dt,t,a){
    if(t>openUntil&&flip>.01&&boxNear())openUntil=t+.85;
    const want=t<openUntil?1:0;
    if(want===flip)return;
    flip=clamp(flip+dt*(want?2.7:-1.5),0,1);gate.rotation.x=-1.585*ease(flip);
    solid.y2=max(.001,H*cos(gate.rotation.x));solid.box.max.y=solid.y2;
 }
 yield;
 // A soft pool under the reaching hand marks its commitment, even with audio off.
 const tell=new T.Group();parent.add(tell);tell.visible=false;
 const mat=new T.MeshBasicMaterial({color:0xff9838,depthWrite:false,transparent:true,opacity:.86});
 const halo=mesh(tell,new T.RingGeometry(.957,1,56),mat);halo.rotation.x=-pi/2;
 const fingers=new T.Group();tell.add(fingers);
 for(let j=-1;j<=2;j++){
   const pad=mesh(fingers,unit27(10,6),mat,(j-.5)*.72,0,-1.45+.16*abs(j-.5));pad.scale.set(.277,.04,.51-(j===2?.114:0))
 }
 mesh(fingers,unit27(12,8),mat,0,0,.06).scale.set(1.33,.04,.916);
 // A soft moving floor shadow projects ahead of her shoes. Shorten it at walls.
 const cast=new T.Group();parent.add(cast);
 const shadow=yShade11(cast,0,.14,0,10,20,.54);
 const ankle=yShade11(cast,0,.13,-1,8.9,6.2,.63);
 function floorShadow(){
   cast.visible=self.visible&&abs(b.onStair)<.01&&(p.y<1||p.y>51);
   if(!cast.visible)return;
   cast.position.copy(p);cast.rotation.y=self.rotation.y;
   const len=min(16,roomHit(worldA.set(p.x+6000,p.y+.46,p.z+6000),worldB.set(sin(self.rotation.y),0,cos(self.rotation.y)),16));
   shadow.scale.y=len+2;shadow.position.z=len*.47
 }
 yield;
 const nav=b.nav=bellNav39(h);
 yield;
 // Leave the entry swept, mend a racer downstairs, fetch a load, carry it
 // upstairs to the cutting table. An interruption preserves the unfinished job.
 const chores=[
   ['sweep',0,0,55,-5,0,47,5.7],
   ['repair',-107,0,-92,-108,19.05,-99.57,7.8],
   ['wash',-6,0,-99,-6,11.1,-92.81,5.8],
   ['fold',95,52,86,95,64.96,78.62,6.2],
   ['sew',95,52,86,93,64.96,78.57,6.8],
   ['inspect',-95,52,-26,-94,62,-44,4.7],
   ['idle',3,52,84,5,66,101,2.6],
   ['tea',108,0,-98,108,14,-112,7.3],
   ['inspect',-90,0,88,-91,8,73,4.5]
 ].map(([job,x,y,z,u,v,w,duration])=>({job,at:V(x,y,z),face:V(u,v,w),duration}));
 const heading=()=>self.rotation.y;
 const routeTo=v=>{route=nav.path(p,v);b.route=route;target.copy(v)};
 const target=V(),look=V(),from=V(),echo=V();
 let route=[],n=0,stop=0,carry=false,phase=0,nextPlan=0,wait=0,nextSight=0,round=0;
 let alerted=0,searchTurn=0,grace=0,reachEnd=0,baseYaw=0,basePitch=0,fade=0,unseen=0;
 let heard=0,heardAt=-2,noiseAgain=0,outside=false,shown=false,foot=0,lastPulse=-1,clack=-1;
 let started=false,mode='off',wantsPeek=false;
 function turn(a,dt,rate=3.75){
   let da=delta(a-heading());
   self.rotation.y+=clamp(da*(1-Math.exp(-10*dt)),-dt*rate,dt*rate);
   return abs(da)
 }
 function set(state,stage){
   b.mode=state;b.stage=stage;phase=0;route=[];b.route=route;nextPlan=0;
   if(stage!==3)tell.visible=false
 }
 function routine(){
   set('walk',0);const r=chores[n];b.chore=r.job;
   routeTo(r.at);b.seen=false;b.alert=0;alerted=0;heard=0;unseen=0;wantsPeek=false;
   searchTurn=0;wait=.32
 }
 function arrive(){
   const r=chores[n];set('work',0);b.job=r.job;b.station.copy(r.face);
   b.age=0;stop=r.duration+random(-.55,.95);b.speed=0
 }
 function noise(f,hz,d,amount,delay=0){
   if(!soundOn||!audioCtx||audioCtx.state!=='running'||amount<.001)return;
   const a=audioCtx,t=a.currentTime+delay,o=a.createOscillator(),g=a.createGain();
   o.type='sine';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(hz,t+d);
   g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(amount,t+.009);
   g.gain.exponentialRampToValueAtTime(.0001,t+d);
   o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+d+.005)
 }
 function footDown(side,a){
   if(outside||b.dist>113)return;
   const step=rig.heel(side,heel),d=gap(step,a),dy=abs(a.y-p.y);
   const close=clamp(1-d/113,0,1),rush=b.stage===2;
   let power=close**1.6*(dy>31?.31:1)*(rush?1:.68);
   noise(133+side*5,43,.305,power*.37);
   noise(399,101,.11,power*.079,.018);
   const force=clamp((68-d)/60,0,1)**1.6*(rush?1:b.stage?.54:.19);
   window.dispatchEvent(new CustomEvent('tinymayhem:footfall',{detail:{name:'Mrs Bell',side,distance:d,force,surface:'wood',x:6000+step.x,y:p.y,z:6000+step.z}}));
   const level=quakeMode22();
   if(mode!=='on'||level==='off'||dy>19||force<.02||b.grab)return;
   const q=tremor22;
   q.age=0;q.power=force*(level==='light'?.34:1)*(grounded?1:.45)*(hide18.play||ride?.36:1)*(dy>4?.34:1);
   q.delay=min(.105,d/265);q.side=side;
   q.pending=rush&&level==='full'&&d<29&&time>=q.nextTrip&&onFoot22();
   q.trip=q.stagger=0
 }
 function walk(dt,speed,stopShort=0){
   let dest=route[0];
   if(!dest){b.speed=0;return true}
   const d=gap(p,dest),angle=turn(direction(dest),dt,b.stage===2?6:3.85);
   const on=abs(dest.y-p.y)>.002,ramp=on?Math.sign(dest.y-p.y)*52/84:0;
   const left=route.length===1?max(0,d-stopShort):d;
   const speedLimit=(on?.71:1)*speed*clamp(1.35-angle*.59,.012,1);
   b.speed=approach(b.speed,route.length===1?min(speedLimit,2.9+left*3.14):speedLimit,9.5,dt);
   const stride=min(left,b.speed*dt);
   if(d>.00001)p.lerp(dest,stride/d);
   b.onStair=ramp;
   b.cycle+=pi*stride/(on?6.95:9.07);
   if(left-stride<=.012){
     if(!(route.length===1&&stopShort>0))p.copy(dest);
     route.shift();
     if(!route.length)b.speed=0
   }
   return !route.length
 }
 function relaxBody(dt){
   b.work=max(0,b.work-dt*2.63);
   b.bundle=approach(b.bundle,carry?1:0,6,dt);
   b.peek24=max(0,b.peek24-dt*2.82);
   b.dip=max(0,b.dip-dt*2.45);
   b.look24=approach(b.look24,0,5,dt)
 }
 function day(dt,t){
   let r=chores[n];
   if(b.mode==='walk'){
     relaxBody(dt);wait-=dt;
     // Glance into the room before turning a corner.
     if(route.length>1&&gap(p,route[0])<10&&abs(b.onStair)<.01){
       const glance=delta(atan2(route[1].x-p.x,route[1].z-p.z)-heading());
       b.look24=approach(b.look24,clamp(glance,-1,1),12,dt)
     }
     if(wait>0||b.work>.04||b.peek24>.01||b.dip>.01){b.speed=0;return}
     if(walk(dt,carry?15.1:17.15+.85*sin(.93*t)))arrive();
     return
   }
   const da=turn(direction(r.face),dt);
   if(da>.31)return;
   b.age+=dt;
   const busy=stop-b.age;
   b.work=ease(b.age/.6)*ease(busy/.62);
   const glance=sin(t*1.68)*.16+ease(1-abs(b.age-stop*.66)/.81)*.54;
   b.look24=approach(b.look24,glance,6,dt);
   if(b.job==='wash'&&busy<1.5)carry=true;
   if(b.job==='fold'&&b.age>.64)carry=false;
   b.bundle=approach(b.bundle,carry?1:0,4,dt);
   if(b.work>.7&&t>clack&&b.dist<60&&(b.job==='sew'||b.job==='repair')){
     const sewing=b.job==='sew';
     if(!sewing||sin(b.age*2.3)>-.25){
       noise(sewing?694:380,sewing?395:144,.078,.04*(1-b.dist/60));clack=t+(sewing?.108:.52)
     }
   }
   if(busy<=0){
     // On alternate rounds she brings her tea break forward. Always finish
     // the wash / carry / hem sequence before stopping for something else.
     if(round%2===1&&n===0)n=7;
     else if(round%2===1&&n===7)n=1;
     else if(round%2===1&&n===6)n=8;
     else if(n===8){n=0;round++}
     else n++;
     routine()
   }
 }
 // Hearing only supplies an origin. A hit on a distant object can replace
 // the muzzle noise, so a single shot can pull her away from the stairs.
 b.hear=(world,strength=1,kind='impact')=>{
   if(!b.enabled||mode!=='on'||outside||b.grab||b.mode==='reach'||b.mode==='miss'||time<grace||time<lockUntil)return;
   local(echo,world);
   const vertical=abs(echo.y-p.y),distance=gap(echo,p);
   if(echo.z< -126||distance>(39+strength*37)*(vertical>35?.59:1))return;
   if(kind==='feet'&&(time-heardAt<.85||distance>42||vertical>14))return;
   if(heard&&time-heardAt<.22&&strength<heard)return;
   lure.copy(echo);heard=strength;heardAt=time;
   if(kind==='shutter'&&b.stage===0&&time<hide18.safe)heard=0;
 };
 for(const o of h.targets){
   const hit=o.hit;if(typeof hit!=='function')continue;
   o.hit=function(...args){
     if(o.alive)b.hear(o.center,2.76);
     return hit.apply(this,args)
   }
 }
 const sheltered=a=>sensors.holes.some(c=>abs(a.y-c.y)<2.5&&gap(a,c)<c.r);
 // Knowledge is attached to an observed threshold or a sound, never to an
 // occupant. The same evidence results in the same check for an empty case.
 const cases=h.cases40,clueV=V(),faceV=V(),handStart=V(),pull=V();
 b.knob40=V();b.check40=b.open40=0;
 let pending40=null,invest40=null,witness40=null,sure40=false,until40=0,step40='',clock40=0,found40=0,
   abandoned40=false,acc40=0,airy40=0,notice40=0,leaf40=null,seenAt40=-1,lower40=0,withdrew40=false;
 const floorCase40=(a)=>cases?.list.find(c=>abs(a.y-c.y)<5.15&&abs(c.across(a))<6.3&&c.depth(a)>=-4.81&&c.depth(a)<12.45);
 function forget40(){
   pending40=invest40=witness40=leaf40=null;sure40=false;step40='';clock40=0;
   b.knob40.set(0,0,0);b.open40=b.check40=0;b.inspection='';cases?.lock(null);
 }
 function remember40(a){
   const c=floorCase40(a);
   if(!c||c.depth(a)>8.61||abs(c.across(a))>4.75){witness40=null;return}
   witness40=c;until40=time+3.6
 }
 function redirect40(){
   const c=floorCase40(last);
   if(!c||!cases)return false;
   const saw=c===witness40&&time<until40;
   // Do not go back to a cupboard without new evidence.
   if(!saw&&time<(c.revisit||0)&&time-heardAt>1.31)return false;
   pending40=c;sure40=saw;set('cupboard',4);b.alert=.69;heard=0;wantsPeek=false;wait=.13;
   routeTo(c.stand);return true
 }
 function beat40(name,text){
    step40=b.inspection=name;clock40=0;cases.message(text)
 }
 function reach40(c,toy){
    const q=c.across(toy),z=c.depth(toy);
    set('feel',3);b.dip=0;b.alert=1;
    c.point(clamp(q,-2.65,2.65),clamp(toy.y-c.y+.87,1.2,6.3),clamp(z,-.86,4.26),b.focus);
    beat40('feel','Dodge the hand!');cases.cancelView();
    tell.position.set(b.focus.x,c.y+.401,b.focus.z);tell.rotation.y=heading();tell.visible=true;
    noise(285,77,.67,.154)
 }
 function look40(a,t){
   if(t<grace||t<lockUntil||t<hide18.safe||t<max(smokeUntil,shadowUntil)||outside||boxed||sheltered(a)||abs(a.y-p.y)>25)return false;
   const d=gap(a,p);
   if(d>51||d>6.4&&abs(delta(direction(a)-heading()-b.look24*.33))>1.19)return false;
   rig.eye24(eyes);
   return line(eyes,faceV.set(a.x,a.y+(hide18.play?.49:1.1),a.z))
 }
 function abandon40(c,seen){
    abandoned40=seen;b.seen=seen;
    if(seen)last.copy(h.pos());
    lower40=b.check40;airy40=b.open40;
    beat40('stand','Go!')
 }
 function inspect40(dt,t,a){
   if(b.mode==='cupboard'){
     relaxBody(dt);
     if(phase<wait||b.peek24>.12||b.dip>.06||b.work>.08)return;
     const dest=pending40;
     if(!dest){routine();return}
     if(!walk(dt,sure40?22.1:18.3))return;
     if(gap(dest.stand,p)>.18){pending40=null;inspect();return}
     if(turn(dest.facing,dt,4.55)>.048)return;
     self.rotation.y+=delta(dest.facing-heading());b.speed=0;
     invest40=dest;pending40=null;set('check',4);
     cases.lock(dest,'Her hand is on the pull');
     beat40('kneel',dest.end?'Keep still…':'She’s checking…');
     b.peek24=b.dip=found40=acc40=0;abandoned40=false;
     return
   }
   const c=invest40;
   if(!c){forget40();routine();return}
   clock40+=dt;
   c.door.handle(c.open,b.knob40);
   const inCase=c.sheltered(a),dt40=clock40;
   if(step40==='kneel'){
     b.open40=ease(dt40/.85);b.alert=.63;
     if(dt40>.93){
       if(c.end!==1)c.go(1,.93,'bell');
       beat40('open',sure40?'Move to the side':'Hold Freeze')
     }
   }else if(step40==='open'){
     if(c.open>.998&&dt40>.22)beat40('lean',sure40?'Move to the side':'Hold Freeze');
   }else if(step40==='lean'){
     b.check40=ease(dt40/.56);b.open40=1-b.check40;
     if(dt40>=.56)beat40('look',sure40?'Move to the side':'Hold Freeze')
   }else if(step40==='look'){
     b.look24=sin(dt40*2.36)*.94;
     // If she saw the entry she feels along the middle even when the
     // toy has scrambled aside. A noisemaker alone only earns a look.
     if(sure40&&dt40>.54){
       sure40=false;
       reach40(c,c.point(0,.34,.54,clueV));return
     }
     if(dt40>3.43){
       beat40('back','Stay still…')
     }
   }else if(step40==='feel'){
     const u=dt40/.85;b.dip=ease((u-.12)/.88);
     halo.scale.setScalar(3.75-1.53*ease(u));mat.color.setHex(u<.51?0xffa526:0xff4437);
     fingers.scale.setScalar(.47+.45*ease(u));
     if(u>=1){
       const clear=c.open>.9&&line(c.point(0,3.22,6.15,clueV),faceV.copy(a).addScaledVector(up,.88));
       if(clear&&!outside&&gap(a,b.focus)<2.28&&abs(a.y+.88-b.focus.y)<2.48&&t>=max(smokeUntil,shadowUntil)){
          leaf40=c;withdrew40=true;handStart.copy(b.focus);
          pickup(a);from.copy(handStart);b.focus.copy(handStart);cases.lock(null);invest40=null;witness40=null;b.inspection='';return
       }
       set('check',4);b.alert=.46;beat40('recoil','Keep still…');acc40=0;noise(134,56,.21,.143)
     }
     return
   }else if(step40==='recoil'){
     b.dip=1-ease(dt40/.6);
     if(dt40>=.61){b.dip=0;beat40('look','Hold Freeze');clock40=1.39}
   }else if(step40==='back'){
     b.check40=1-ease(dt40/.48);b.open40=1-b.check40;b.look24*=.85;
     if(dt40>.5){c.go(0,.82,'bell');beat40('close','Almost clear…')}
   }else if(step40==='close'){
     if(c.open<.01||dt40>1.14||c.end===1)abandon40(c,false)
   }else if(step40==='stand'){
     const k=1-ease(dt40/.72);b.check40=lower40*k;b.open40=airy40*k;b.look24*=.88;
     if(dt40>=.72){
        const react=abandoned40||found40>.5,heardIt=heard&&t-heardAt<1.3;
        c.revisit=t+7;forget40();b.seen=false;nextSight=0;
        if(react){
          if(look40(a,t)&&!hide18.play)chase(a);else{witness40=null;search()}
        }else if(heardIt)beginListen(lure,.32);
        else routine()
        return
     }
   }
   // She may glimpse a runner on the way down, or come up empty if a
   // distraction drew her to the wrong cabinet. Never read through a shutter.
   if(t>=notice40){
     notice40=t+.052;b.seen=look40(a,t)
   }
   const opening=c.depth(a)<5.54&&abs(c.across(a))<4.55&&abs(a.y-c.y)<10;
   const inspecting=step40==='look'||step40==='lean'&&b.check40>.65;
   if((inCase||opening)&&inspecting){
      const moving=hypot(vel.x,vel.z)>1.8||!grounded;
      if(!sure40){
        if(b.seen&&!hide18.play)acc40+=dt*(moving?1.95:1);
        else acc40=max(0,acc40-dt*2.4);
        b.alert=clamp(.43+acc40*.92,.43,1);
        if(acc40>.61){reach40(c,a);return}
      }
   }else if(!inCase&&!opening&&b.seen&&!hide18.play){
     found40+=dt*(b.dist<15?2.1:1.25);last.copy(a);
     if(found40>.38&&step40!=='stand'&&step40!=='recoil'){abandon40(c,true);return}
   }else if(step40!=='stand')found40=max(0,found40-dt*.76);
   if(step40==='look'&&heard&&t-heardAt<1.22&&gap(lure,c.lip)>17&&!b.seen&&!sure40)abandon40(c,false)
 }
 function grabFrom40(t){
   // Keep the wrist and the toy inside the open bay until both have
   // cleared the lip. Only then rise into the standard five-tap escape.
   const age=t-hide18.started,c=leaf40;
   if(age>=1.24){leaf40=null;b.check40=b.open40=0;return}
   const pullOut=ease(age/.43),rise=ease((age-.43)/.81);
   c.point(.58,2.64,6.94,pull);
   b.focus.copy(handStart).lerp(pull,pullOut);
   b.focus.lerp(c.point(-3.17,18.4,7.39,clueV),rise);
   b.check40=1-rise;b.open40=0;b.dip=(1-rise)*.99;
 }
 // A door the player intentionally left open can catch her eye along a
 // regular chore route. Limit this to a real view of the front, once per use.
 function tidy40(t,a){
   if(!cases||b.stage||time<seenAt40||outside||t<grace||t<lockUntil||t<hide18.safe||b.seen)return;
   seenAt40=t+.29;
   for(const c of cases.list){
     if(c.end===0||c.open<.98||!c.unattended||c.revisit>t||abs(c.y-p.y)>1||c.depth(p)<9)continue;
     if(gap(c.lip,p)>46||abs(delta(direction(c.lip)-heading()))>.89)continue;
     rig.eye24(eyes);
     if(!line(eyes,c.point(0,6.5,5.63,faceV)))continue;
     c.unattended=false;beginListen(c.lip,.26);break
   }
 }

 function beginListen(v,amount){
   const just=b.stage===0;
   set('listen',1);last.copy(v);b.speed=0;heard=0;
   b.alert=max(b.alert,amount);wait=just?.68:.36;
   if(just){sound18('human.notice');noise(228,108,.41,.101)}
 }
 function chase(a){
   if(b.mode!=='chase'){
     set('chase',2);sound18('human.chase');noise(162,56,.48,.19);
     alerted=0
   }
   b.alert=1;last.copy(a);unseen=0;heard=0
 }
 function search(){
   if(redirect40())return;
   set('track',4);b.alert=.69;heard=0;
   routeTo(last);wait=.13;searchTurn=0;wantsPeek=false
 }
 function inspect(){
   set('search',4);b.speed=0;
   searchTurn=gap(last,p)>1?direction(last):heading();
   wait=random(3.35,4.23);wantsPeek=!carry&&abs(p.y-last.y)<5&&abs(b.onStair)<.1;
 }
 function sense(dt,t,a){
   if(b.mode==='check'||b.mode==='feel')return;
   tidy40(t,a);
   const safe=outside||t<grace||t<lockUntil||t<hide18.safe||boxed;
   if(b.mode==='miss'||b.mode==='reach'||b.grab)return;
   const mag=hypot(vel.x,vel.z),dash=mag>16||!!ride;
   if(!safe&&!hide18.play&&grounded&&dash&&mag>9&&b.dist<43&&t>noiseAgain){
     noiseAgain=t+.54;b.hear(player,.56,'feet')
   }
   const inside40=cases?.where(a);
   const dark=safe||t<max(smokeUntil,shadowUntil)||sheltered(a)||inside40&&inside40.open<.24;
   if(dark)b.seen=false;
   else if(t>=nextSight){
     nextSight=t+(b.stage===2?.045:.085);
     rig.eye24(eyes);
     const diff=abs(delta(direction(a)-heading()-b.look24*.52)),range=b.stage===2?103:b.stage?86:79;
     const cone=b.dist<6.2?pi:b.dist<19?1.56:b.stage?1.32:1.08;
     b.seen=b.dist<range&&diff<=cone&&abs(a.y-p.y)<36&&line(eyes,tmp.copy(a).addScaledVector(up,hide18.play?.395:1.17));
   }
   if(b.seen)unseen=0;else unseen+=dt;
   const still=hide18.play&&b.stage!==2;
   const moving=mag>1.7||!grounded||!!ride;
   const observed=b.seen&&!still;
   if(observed)remember40(a);
   if(b.mode==='cupboard'&&pending40){
     if(pending40===inside40||pending40===floorCase40(a)&&pending40.depth(a)<7.14){
       if(observed)sure40=true;
       if(!heard||gap(lure,pending40.lip)<11||sure40){heard=0;return}
     }
   }
   if(observed){
     if(b.stage===2){last.copy(a);heard=0;return}
     const rate=(moving?(dash?1.53:1.07):.53)*clamp(1.58-b.dist*.016,.44,1.66);
     b.alert+=dt*rate*(b.stage===4?1.83:1);
     if(b.alert>=1){chase(a);return}
     if(b.stage===0&&b.alert>=.19)beginListen(a,b.alert);
     if(b.stage===1)last.copy(a)
   }else if(b.stage<2)b.alert=max(0,b.alert-dt*(hide18.play?.58:.16));
   if(t-heardAt>1.34||safe)heard=0;
   if(heard>0&&!observed&&b.stage!==2&&(b.stage!==1||phase>.65||gap(lure,last)>6)){
     if((b.mode!=='track'&&b.mode!=='cupboard')||gap(last,lure)>4)beginListen(lure,heard>2?.38:.23);
     heard=0
   }
   if(b.stage===2&&unseen>.52){
     if(heard&&t-heardAt<1.35)last.copy(lure);
     search()
   }
 }
 function take(a,t){
   // Commit to the spot. The player can duck out after the arm starts moving.
   set('reach',3);b.speed=0;b.focus.copy(a);b.focus.y+=.87;
   reachEnd=.74;self.rotation.y+=delta(direction(a)-.128-heading());
   tell.visible=true;tell.position.set(a.x,a.y+.19,a.z);tell.rotation.y=heading();
   noise(297,68,.57,.18);
   b.alert=1
 }
 function miss(){
    set('miss',4);b.alert=.5;b.seen=false;wait=1.02;b.speed=0;
    noise(162,64,.18,.16)
 }
 function pickup(a){
   cases?.cancel();
   if(ride)leaveRide(true);
   endChain24();cancelPower();cancelGadgets();hook=null;railRide=null;clearInput();relax18();
   clearQuake22();hide18.grab=b.grab=true;hide18.started=time;vel.set(0,0,0);grounded=false;
   from.copy(a).y+=.87;b.focus.copy(from);baseYaw=yaw;basePitch=pitch;
   set('lift',3);sound18('human.caught')
 }
 function lift(t){
   const d=t-hide18.started,u=ease(d/1.12),a=heading();
   if(hide18.taps>=5&&d<3.75){
     sound18('human.escape');b.grab=false;relax18();clearInput();
     if(leaf40){leaf40=null;b.open40=b.check40=0}
     const away40=withdrew40?-1:1;withdrew40=false;
     yaw=baseYaw;pitch=basePitch;lookTime=1.48;vel.set(away40*9*sin(a),5,away40*9*cos(a));grace=t+4.1;miss();b.alert=0;b.dip=0;
     h.toast('Slipped away','Get out of sight before she looks down.');return
   }
   b.dip=1-u*.98;
   tmp.set(p.x+sin(a)*6.95+cos(a)*3.4,p.y+18.4,p.z+cos(a)*6.95-sin(a)*3.4);
   b.focus.copy(from).lerp(tmp,u);
   yaw=baseYaw+delta(-a+.126-baseYaw)*u;playerAngle=-a;pitch=mix(basePitch,.266,u);lookTime=.83;
   if(leaf40)grabFrom40(t);
   if(withdrew40&&d>=1.24){
     const shoulder=mix(4.61,6.95,ease((d-1.24)/.36));
     b.focus.set(p.x+sin(a)*shoulder+cos(a)*3.17,p.y+18.4,p.z+cos(a)*shoulder-sin(a)*3.17)
   }
   if(d>=3.75)nightEl.style.opacity=clamp((d-3.75)*2.75,0,1);
   if(d>=4.22){
     withdrew40=false;b.grab=false;relax18();clearInput();b.dip=0;fade=.61;openUntil=-1;boxed=true;lockUntil=t+6.5;
     warp(6000+ox-2,.49,6000+oz+.92,0);cameraStep(.03,true);
     h.toast('The mending box','Pop the clasp or climb the fabric. She’s left you here for repairs.');
     routine()
   }
 }
 function pursue(dt,t,a){
   if(b.grab){lift(t);return}
   if(b.mode==='cupboard'||b.mode==='check'||b.mode==='feel'){inspect40(dt,t,a);return}
   if(b.mode==='reach'){
     const u=phase/reachEnd;b.dip=ease((u-.07)/.93);b.peek24=0;
     halo.scale.setScalar(5.47-2.5*ease(u));mat.color.setHex(u<.53?0xffad1e:0xff5737);fingers.scale.setScalar(.56+.64*ease(u));
     if(u>=1){
       const there=gap(a,b.focus)<3.12&&abs(a.y+.87-b.focus.y)<3.38&&gap(a,p)<10.1;
       const handClear=there&&line(tmp.set(p.x,p.y+6,p.z),at.set(a.x,a.y+.94,a.z));
       if(!outside&&handClear&&!sheltered(a)&&t>=max(smokeUntil,shadowUntil))pickup(a);
       else miss()
     }
     return
   }
   if(b.mode==='search'){
     const u=phase/wait;
     b.look24=sin(u*tau*1.22);
     b.peek24=wantsPeek?ease((phase-.18)/.74)*ease((wait-phase)/.69):0;
     b.alert=max(.06,b.alert-.17*dt);
     turn(searchTurn+.63*sin(u*tau),dt,1.64);
     if(phase>=wait){b.peek24=0;routine()}
     return
   }
   relaxBody(dt);
   if(b.mode==='miss'){
     if(phase>wait){if(b.seen)chase(a);else inspect()}
     return
   }
   if(b.mode==='listen'){
     turn(direction(last),dt,3.9);
     if(phase>=wait&&(!b.seen||hide18.play||phase>2.58))search();
     return
   }
   if(b.peek24>.12||b.work>.03)return;
   if(b.mode==='track'){
     b.alert=max(.39,b.alert-.079*dt);
     if(phase>=wait&&walk(dt,18.3,4.85))inspect();
     return
   }
   if(b.mode==='chase'){
     const c=floorCase40(last);
     if(c&&c.depth(last)<5.62&&abs(c.across(last))<4.6){search();return}
     const d=gap(last,p);
     const eligible=b.seen&&a.y-p.y> -3.82&&a.y-p.y<19.2;
     // A clear gap between her knees and the toy is required, even if
     // she can see over the top of an intervening sofa or railing.
     if(eligible&&d<8.36&&d>3.7&&line(tmp.set(p.x,p.y+6,p.z),at.set(a.x,a.y+.87,a.z))){
       if(turn(direction(last)-.128,dt,6.14)<.238)take(a,t);
       return
     }
     if(t>=nextPlan){
        nextPlan=t+.208;
        if(d<=3.7&&eligible){
          const m=d>.5?direction(last):heading();
          routeTo(aim.set(last.x-6.7*sin(m),p.y,last.z-6.7*cos(m)))
        }else if(gap(last,target)>1.9||abs(last.y-target.y)>2||!route.length)routeTo(last);
     }
     if(walk(dt,26.85)){
       turn(direction(last),dt,4.35);
       alerted+=dt;
       if(alerted>1.15){search();nextSight=t+.48}
     }else alerted=0
   }
 }
 function resetHud(){
   human.near=false;human.stage=0;human.distance=Infinity;
   relax18();drawEye18(false,0);rim.hidden=bearing.hidden=true;eye.classList.remove('bell39');
   delete eyeLabel.dataset.n;nightEl.style.opacity=0;clearQuake22()
 }
 function hud(t,a){
   const active=mode==='on'&&!outside;
   const refuge=cases?.where(a);
   const near=active&&(refuge||boxed||b.grab||b.stage!==0||b.dist<84||hide18.play);
   human.near=near;human.distance=near?b.dist:Infinity;human.stage=near?b.stage:0;
   drawEye18(near,human.stage);
   const hot=b.stage===2||b.stage===3;
   rim.hidden=!near||!hot;
   bearing.hidden=!near||b.grab||b.dist>84||b.dist<3;
   if(!near)return;
   if(boxed){$('hush18').hidden=bearing.hidden=true;human.near=false}
   const c=hot?'#ff4c36':b.stage===4?'#aa60d8':b.stage===1?'#ffae00':'#00bdcf';
   if(!eye.classList.contains('bell39'))eye.classList.add('bell39');
   const d=t-hide18.started;
   const label=b.grab?'Wiggle!':b.mode==='reach'||b.mode==='feel'?'Dodge!':b.mode==='check'?(step40==='close'||step40==='stand'?'Searching':step40==='look'?hide18.play?'Stay still':'Checking':step40==='open'?'Opening':'Searching'):b.mode==='cupboard'?'Searching':refuge&&refuge.open<.13?'Hidden':b.mode==='chase'?'Run!':boxed?'Boxed in':sheltered(a)?'Hidden':hide18.play?'Stay still':b.stage===1?b.seen?'Freeze!':'Listening':b.stage===4?b.mode==='miss'?'Missed!':'Searching':b.seen?'Freeze!':abs(a.y-p.y)>37?(p.y>a.y?'Upstairs':'Downstairs'):b.speed>1?'Footsteps':'Nearby';
   if(eyeLabel.textContent!==label)eyeLabel.textContent=label;
   const fraction=b.grab?1-d/3.75:b.mode==='feel'?1-clock40/.85:b.mode==='reach'?1-phase/reachEnd:b.alert;
   eye.style.setProperty('--alert39',c);eye.style.setProperty('--level39',Math.round(100*clamp(fraction,0,1))+'%');
   if(!bearing.hidden){
     bearing.style.color=c;bearing.style.transform='rotate('+(atan2(p.x-a.x,a.z-p.z)-yaw)+'rad)'
   }
   if(hot){
     rim.style.opacity=quakeMode22()==='off'?.22:.45+.21*sin(11*t);
     if(t>lastPulse){
       const amp=b.grab?.177:clamp(.19-b.dist*.0018,.047,.17);
       noise(115,62,.18,amp);noise(99,53,.16,.78*amp,.152);lastPulse=t+(b.grab?.43:.59)
     }
   }
 }
 b.interrupt=()=>{
   cases?.finish();forget40();withdrew40=false;
   resetHud();b.grab=boxed=false;b.dip=b.peek24=b.work=0;fade=0;b.speed=0;
   grace=time+2.9;routine()
 };
 b.detach=()=>{b.interrupt();b.enabled=false;self.visible=cast.visible=tell.visible=false};
 function tick(dt,t,a){
   const option=humansMode18();
   if(mode!==option){
     if(mode!=='off'){
       if(b.grab){relax18();warp(6000+ox-2,.49,6000+oz+.92,0);openUntil=t+8}
       b.interrupt()
     }
     mode=option;b.enabled=mode!=='off';
     if(b.enabled&&!started){
       started=true;n=gap(chores[0].at,a)<26?1:0;p.copy(chores[n].at);self.rotation.y=direction(chores[n].face);
       grace=t+2.79;arrive()
     }
   }
   if(boxed&&(!boxNear()||a.y>=5.82))boxed=false;
   sensors.tick(dt,t,a,b);flap(dt,t,a);
   outside=a.z< -126;
   self.visible=b.enabled&&!outside;
   if(!b.enabled){
     cast.visible=false;
     if(!shown&&t>hintAt&&!story13&&!outside){
       shown=true;if(toastTime<=0)h.toast('Someone’s Home','Try Pause → Humans → On to meet Mrs Bell.')
     }
     return
   }
   if(fade>0){fade=max(0,fade-dt);nightEl.style.opacity=min(1,fade*2.35)}
   b.dist=hypot(p.x-a.x,p.z-a.z,.92*(p.y-a.y));phase+=dt;
   b.onStair=p.y>.03&&p.y<51.97?Math.sign(b.onStair||1)*52/84:0;
   if(mode==='on'){
     if(hide18.play&&(boxed||!hide18.held||hide18.crew!==crewIndex||outside))relax18();
     if(hide18.held&&human.near&&!cases?.hiding&&!b.grab&&!hide18.play&&grounded&&!ride&&!boostAction&&!hook&&!railRide){
       hide18.play=true;hide18.crew=crewIndex;hide18.started=t;vel.set(0,0,0)
     }
     sense(dt,t,a)
   }
   if(b.stage===0)day(dt,t);else pursue(dt,t,a);
   rig.pose(b,t);floorShadow();
   const landed=Math.floor((b.cycle+.57*pi)/pi);
   if(foot!==landed){foot=landed;footDown(landed%2?-1:1,a)}
   if(b.grab){
     rig.hand39(palm);player.set(palm.x+6000,palm.y-.85,palm.z+6000);
     cameraStep(.016,true)
   }
   if(frozen18())toyPose18(b.grab,dt);if(cases?.viewing)hero.visible=false;
   if(mode==='on')hud(t,a)
 }
 const hintAt=time+5.2;
 h.tick(tick)
}


function* bakeHome26(h){
 h.backX=h.num===25?20:h.num===26?0:-27;
 h.voids37=h.num===25?[-36,-14,-100,-34]:h.num===26?[-28,35,-103.25,-63.75,-18,18,33,101]:[-150,-84,-125,-31,-114,-30,-11,9,-150,-66,35,103];
 if(h.num===25)yield* shellBell37(h);else if(h.num===26)yield* shellPilot37(h);else if(h.velvet36)yield* shellVelvet37(h);else yield* mansionShell26(h);
 yield;
 if(!h.velvet36)mice26(h);
 h.action(0,1.4,122,h.court?'Back to Buttercup':'Back to Finch Lane',()=>outside26(false),7.1);
 if(!h.court&&!h.velvet36)h.action(148,1.4,0,'Squeeze through',()=>outside26(true),5.8);
 if(h.role==='racer')bike28(h);
 if(h.role==='pilot'){fly28(h);yield* sunday34(h)}
 if(!h.velvet36)life28(h);
 yield;
 if(h.velvet36){
   h.side=[-133,.08,101,pi*.5];
   yield* velvet36(h);
   yield* east36(h)
 }else if(h.court)yield* courtRooms26(h);
 else if(h.air)yield* airRooms26(h);else yield* bellsRooms26(h);
 if(!h.court){
   h.room(-5,'Floor play');const F=play38(h);
  if(h.num===25)yield* floorBell38(h,F);
  if(h.num===26)yield* floorAir38(h,F);
  if(h.num===28)yield* floorVel38(h,F);
  if(h.num===28)yield* pet38(h,F);
 }
 if(h.num===25){
   h.room(-6,'Bell');
   yield* bellHouse39(h);
   yield* cupboards40(h);
   yield* resident39(h);
 }
 if(h.pin&&!h.tasks.some(a=>a.id===h.pin&&!h.get(a.id)))h.pin=null;
 if(!h.court){
   yield* yard37(h);
   h.action(h.backX,1,-120,'Go into the garden',()=>{h.jump(h.backX,.22,-143,0)},6.6,()=>player.z>5874);
   h.action(h.backX,1,-133,'Back inside',()=>h.jump(h.backX,.14,-114,pi),7.6,()=>player.z<5874);
   planSetup37(h);
   yield* faces37(h)
 }
 for(let part of h.parts){
   yield;
   const geo=yield* batch18(part.g,false,part.i<0?58:80,!h.court);
   if(!h.court){
     part.static34=geo.children;
     const {sx,sz,i}=part,Y=i<4?0:52;
     if(i>=0)part.bounds34=new T.Box3(V(95*sx-55,Y-1,69*sz-56),V(95*sx+55,Y+50,69*sz+56));
     for(const o of part.static34){
       // A separate residence owns these tiles. Do not run street visibility
       // on them after the door and gallery tests.
       o.userData.streetTile19=false;
       o.geometry.computeBoundingBox();o.geometry.boundingBox.expandByScalar(.62);
       o.userData.foot34=o.geometry.boundingBox.clone().translate(h.world(0,0,0))
     }
   }
   part.holder.add(geo,part.live);part.g.clear();part.g=null;
   h.baked=(h.baked||0)+1;
 }
 h.g=h.live=null
}
function insideTick26(dt){
 let h=home26,p=h.pos();
 if(p.y< -15||p.y>(h.velvet36?159:115)||abs(p.x)>(h.velvet36&&p.x>149&&p.y>48&&p.y<103&&abs(p.z)<14?170:153)||p.z>(h.velvet36?147:128)||p.z<(h.court?-128:-297)){if(!h.court&&p.z< -126)h.jump(h.backX,.22,-143,0);else h.jump(...h.spawn);p=h.pos()}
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
 if(!h.court)return;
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
 if(h.roomPin!=null){let i=h.roomPin;
 if(h.places37&&i!==address26(h,player)){
   let [f,x,z]=h.places37[i];return {title:h.names[i],text:i===8?'Through the back door':h.labels37[f],p:L17(x,52*f+1,z)}
 }
 if(h.velvet36&&(i===0||i===4)&&i!==address26(h,player))return {title:h.names[i],text:'Use the west passage off the stair hall.',p:L17(-94,i?53:1,-18)};if(i===address26(h,player))h.roomPin=null;else return {title:h.names[i],text:i<4?"Downstairs":"Upstairs",p:L17(i%2?46:-46,i>=4?53:1,i%4<2?-61:61)}}
 let a=h.tasks.find(o=>h.pin===o.id&&!h.get(o.id));
 if(!a)return {title:h.name,text:'Open Missions to choose a lead, or Map to see each floor.',p:null};
 let p=a.route?a.route():a.id==='windup'?h.mice.find(o=>o.alive)?.center||a.p:a.p;
 return {...a,text:typeof a.hint==='function'?a.hint():a.hint,p}
}
function hud26(){
 const h=home26,n=h.tasks.filter(a=>h.get(a.id)).length,total=h.tasks.length,task=current26(h);
 $('taskName').textContent=task.title;$('taskNow').textContent=n+'/'+total;$('progress').style.width=100*n/total+'%';
 if(!task.p)return null;
 if(h.places37){
   const from=floor37(player.y),to=floor37(task.p.y),out=player.z<5874,want=task.p.z<5874;
   if(out&&!want)return L17(h.backX,1,-132);
   if(from!==to){
     const up=to>from;
     let stair=h.stairs[h.velvet36?(up?from:from-1):up?0:h.stairs.length-1];
     if(stair){
       if(h.num===26&&player.y>23&&player.y<31&&abs(player.x-6019)<21&&player.z<5938)stair=h.stairs[up?1:0];
       let d=(player.x-stair.x)*stair.dx+(player.z-stair.z)*stair.dz,
         w=(player.x-stair.x)*stair.dz-(player.z-stair.z)*stair.dx,
         on=abs(w)<stair.w+1&&abs(player.y-stair.y-clamp(d/stair.len,0,1)*stair.h)<4&&d>-4&&d<stair.len+4;
       const k=on?+up:+!up;
       return V(stair.x+k*stair.len*stair.dx,stair.y+k*stair.h+1,stair.z+k*stair.len*stair.dz)
     }
   }
   if(!out&&want)return L17(h.backX,1,-120);
   return task.p.distanceToSquared(player)>16?task.p:null
 }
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
// Conservative projected intervals. A static batch is hidden only if its box
// misses every portal. Tests are in house space and include a margin at jambs.
function vista34(h,x,y,z){
 function projects(q,lo,hi,t0,t1,l,r){
   return q+(lo-q)*(lo<q?t1:t0)<=r&&q+(hi-q)*(hi>q?t1:t0)>=l
 }
 function canSee(r,b){
   const u=b.min,v=b.max;
   if((y<48&&u.y>52||y>55&&v.y<50)&&!(h.velvet36&&x< -33&&z>8)&&!(h.velvet36&&r&&(r.i===2||r.i===6))){
     const t0=(51-y)/((y<48?v.y:u.y)-y),t1=(51-y)/((y<48?u.y:v.y)-y);
     if(!projects(x,u.x,v.x,t0,t1,h.velvet36?-36:-26,26)||!(projects(z,u.z,v.z,t0,t1,-104,27)||projects(z,u.z,v.z,t0,t1,29,104)))return false
   }
   if(!r||r.inside34)return true;
   // At each inside wall, project both extents of the batch onto the
   // door plane. Include the entire aperture and a generous trim allowance.
   if(r.side34){
     const a=r.sx*(r.sx<0?v.x:u.x),b=r.sx*(r.sx<0?u.x:v.x),p=x*r.sx;
     if(p>35||a<39)return true;
     const t0=(39-p)/(b-p),t1=(39-p)/(a-p),l=r.portals[0];
     if(projects(z,u.z,v.z,t0,t1,l.min.z-6001,l.max.z-5999)&&projects(y,u.y,v.y,t0,t1,l.min.y-1,l.max.y+1))return true
   }
   if(r.back34){
     const a=r.sz*(r.sz<0?v.z:u.z),b=r.sz*(r.sz<0?u.z:v.z),p=z*r.sz;
     if(p>9||a<13)return true;
     const t0=(13-p)/(b-p),t1=(13-p)/(a-p),l=r.portals[1];
     if(projects(x,u.x,v.x,t0,t1,l.min.x-6001,l.max.x-5999)&&projects(y,u.y,v.y,t0,t1,l.min.y-1,l.max.y+1))return true
   }
   return false
 }
 for(let r of h.parts){
   const room=r.i>=0;
   if(room){
     const up=r.i>=4;
     r.inside34=x*r.sx>35&&z*r.sz>9&&y>(up?48:-5)&&y<(up?110:55);
     r.side34=x*r.sx<43&&clipper11.intersectsBox(r.portals[0]);
     r.back34=r.portals.length===2&&z*r.sz<17&&clipper11.intersectsBox(r.portals[1]);
     if(h.velvet36&&(r.i===2||r.i===6)){
       r.inside34=(x< -34&&z>8)||h.parts.some(w=>(w.i===2||w.i===6)&&clipper11.intersectsBox(w.portals[0]))
     }
     r.holder.visible=r.inside34||((r.side34||r.back34)&&canSee(r,r.bounds34));
     if(!r.holder.visible)continue
   }
   if(!r.static34)continue;
   for(const m of r.static34)m.visible=canSee(room?r:null,m.geometry.boundingBox)&&clipper11.intersectsBox(m.userData.foot34)
 }
}

// Resolve flush layers once, before merging. Use the finished faces in house
// coordinates, so a rotated fitted cabinet is treated like one on the other wall.
// Shared source geometry and collision dimensions must stay untouched.
function* faces37(h){
 const axes=["x","y","z"],faces=new Map(),q=new T.Box3(),normal=V();
 let tested=0,lifted=0;
 for(const part of h.parts){
   part.g.updateWorldMatrix(true,true);
   let list=[];part.g.traverse(m=>{if(m.isMesh)list.push(m)});
   for(const m of list){
     const geo=m.geometry,mat=m.material,plane=geo.type==='PlaneGeometry';
     if((!plane&&geo.type!=='BoxGeometry')||mat.transparent||mat.opacity<1)continue;
     if(!(++tested%240))yield;
     const a=m.matrixWorld.elements;
     // Cardinal walls and decals only. Curved and skewed joinery is authored by hand.
     if([0,4,8].some(i=>+(abs(a[i])>.0001)+ +(abs(a[i+1])>.0001)+ +(abs(a[i+2])>.0001)!==1))continue;
     if(!geo.boundingBox)geo.computeBoundingBox();
     q.copy(geo.boundingBox).applyMatrix4(m.matrixWorld);
     if(plane)normal.set(0,0,1).transformDirection(m.matrixWorld);
     for(let i=0;i<3;i++){
       const n=axes[i],u=axes[(i+1)%3],v=axes[(i+2)%3];
       const x=q.min[u],z=q.min[v],X=q.max[u],Z=q.max[v];
       if(X-x<.038||Z-z<.038)continue;
       for(let d of [-1,1]){
        if(plane&&normal[n]*d<.999)continue;
        const y=(d===1?q.max:q.min)[n];
        const key=Math.round(y*1000)*8+i*2+(d>0?1:0);
        let bin=faces.get(key);if(!bin)faces.set(key,bin=[]);
        bin.push({m,mat,x,z,X,Z,y,d,n,area:(X-x)*(Z-z),order:0,plane})
       }
     }
   }
 }
 let rows=0;
 for(const bin of faces.values()){
   if(bin.length<2)continue;
   if(!(++rows%180))yield;
   bin.sort((a,b)=>a.x-b.x||b.area-a.area);
   // Area priority gives small inlays the front layer. Stable order for ties.
   for(let i=0;i<bin.length;i++){
     const a=bin[i];
     for(let j=i+1;j<bin.length;j++){
       const b=bin[j];if(b.x>=a.X-.012)break;
       if(b.z>=a.Z-.012||b.Z<=a.z+.012||(a.mat===b.mat&&!a.mat.map||!a.mat.map&&!b.mat.map&&a.mat.type===b.mat.type&&a.mat.color.equals(b.mat.color))||a.m===b.m)continue;
       const small=a.area<b.area?a:b,big=small===a?b:a;
       (small.behind||(small.behind=[])).push(big)
     }
   }
   bin.sort((a,b)=>b.area-a.area);
   for(const a of bin)if(a.behind){
     for(const b of a.behind)a.order=max(a.order,b.order+1);
     (a.m.userData.separate37||(a.m.userData.separate37=[])).push([a.n,a.y,a.d*.022*Math.min(4,a.order)]);
     lifted++
   }
 }
 h.surfacePass37={tested,lifted}
}
function visible26(h){
 if(!h.court){
  const out=player.z<5874;
  // A sight line must cross a real aperture to reach another storey.
  // Project the whole expanded tile, including its far edges. A tile that
  // straddles a landing never qualifies for occlusion at that landing.
  const ox=camera.position.x-6000,oy=camera.position.y,oz=camera.position.z-6000;
  const see37=q=>{
    if(!clipper11.intersectsBox(q))return false;
    if(out)return true;
    const lo=q.min,hi=q.max;
    if(lo.z<5873||hi.z>6146||lo.x<5849||hi.x>6170)return true;
    function opening(y,holes){
       if(!(oy<y-2&&lo.y>y+1||oy>y+2&&hi.y<y-1))return true;
       const s=(y-oy)/(lo.y-oy),t=(y-oy)/(hi.y-oy);
       const a=lo.x-6000-ox,b=hi.x-6000-ox,u=lo.z-6000-oz,v=hi.z-6000-oz;
       const x=ox+min(a*s,a*t)-3,X=ox+max(b*s,b*t)+3,z=oz+min(u*s,u*t)-3,Z=oz+max(v*s,v*t)+3;
       for(let k=0;k<holes.length;k+=4)if(X>holes[k]&&x<holes[k+1]&&Z>holes[k+2]&&z<holes[k+3])return true;
       return false
    }
    return opening(51,h.voids37)&&(!h.velvet36||opening(103,[-8,12,9,93]))
  };

  if(h.cases40)for(const c of h.cases40.list)c.door.root.visible=!out&&see37(c.door.bounds);
  for(let r of h.parts){
   r.holder.visible=r.i===-3?out:out?r.i<0&&r.i!==-5&&r.i!==-6:true;
   if(r.holder.visible&&r.static34)for(let m of r.static34)m.visible=see37(m.userData.foot34)
   if(r.i===-5&&r.holder.visible&&h.play38){
     // Project each small moving target through real stair and atrium openings.
     // This keeps the opposite storey quiet without popping at the top step.
     const bounds=h.play38.bounds||(h.play38.bounds=new T.Box3());
     for(const o of h.play38.all){
       const radius=max(o.r*1.7,o.h*.64)+1.75;
       bounds.min.copy(o.center).addScalar(-radius);
       bounds.max.copy(o.center).addScalar(radius);
       o.obj.visible=o.alive&&player.distanceToSquared(o.center)<185*185&&see37(bounds)
     }
   }
  }
  return
 }
 const x=camera.position.x-6000,z=camera.position.z-6000,y=camera.position.y;
 if((h.velvet36||h.role==='pilot')&&h.baked===h.parts.length)return vista34(h,x,y,z);
 const inWing=abs(x)>42.5&&abs(z)>16.5;
 for(let r of h.parts)if(r.i>=0){
  const upper=r.i>=4,inside=x*r.sx>35&&z*r.sz>9&&y>(upper?48:-5)&&y<(upper?110:55);
  if(h.role==='racer'){
   const hidden=abs(x)<9.44&&z> -98.16&&z< -61.4&&y<20;
   r.holder.visible=!hidden&&(inside||portal29(r.portals[0],x,y,z,upper,r,0)||r.portals.length>1&&portal29(r.portals[1],x,y,z,upper,r,1));
   continue
  }
  // A second well admits views of both floors. Keep portal testing on
  // the far side of the shaft so the hall never looks into an empty room.
  const atrium=h.role==='pilot'&&!inWing&&z> -34&&r.sz===1;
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
 let p=V(...approach26(info));p.z+=info.court?0:info.velvet36?3:info.air?6:-7;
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
// Address-specific wayfinding. The marker's floor, position on the drawing,
// and waypoint are derived from the same entry. Front path is at the bottom.
const floor37=y=>y>=101.6?2:y>=49.6?1:0;
function planSetup37(h){
 const bell=h.num===25,air=h.num===26;
 const pts=bell?[[-116,-21], [55,-40],[-63,52],[62,52],[-58,-21],[52,-35],[-50,61],[59,46]]:
 air?[[-55,-57],[58,-45],[-57,59],[48,61],[-52,-58],[46,-61],[-48,61],[53,50]]:
 [[-49,-60],[55,-54],[-45,63],[49,45],[-55,94],[48,-61],[-52,55],[48,61]];
 const places=h.places37=pts.map(([x,z],i)=>[i===4&&h.velvet36?2:+(i>=4),x,z]);
 const add=(t,f,x,z)=>{h.names.push(t);places.push([f,x,z])};
 add(h.gardenName,0,h.backX,-143);
 if(bell){
  add('Washhouse',0,17,-89);add('Washroom',0,118,0);
  add('The quilt room',1,3,87);add('Shower room',1,13,-55);add('Mudroom',0,-72,1)
 }else if(air){
  add('Tile washroom',0,-7,-24);add('Laundry',0,15,-24);
  add('Finch’s cabin',1,-11,-25);add('Garden vestibule',0,0,-113);add('Gull Rock',1,-72,0)
 }else{
  add('Washhouse',0,-19,-87);add('Tiled bath',1,99,0);add('Organ gallery',1,-54,-67);
  add('Tower library',0,-96,130);add('Lost property',0,-130,1);add('Tower lookout',1,-96,130)
 }
 add('Front door',0,0,114);
 h.labels37=bell?['Family floor','Quilt gallery']:air?['Compass court','Flight loft']:['The stalls','The circle','Under the gables'];
}
function room37(h,p){
 const x=p.x-6000,z=p.z-6000,f=floor37(p.y),a=abs(x);
 if(z< -126)return 8;
 if(!f&&z>=102&&a<16)return h.places37.length-1;
 if(h.num===25){
  if(f){
   if(z>=78&&a<39)return 11;
   if(x>=-13&&x<=37&&z<=-47&&z>=-99)return 12;
  }else{
   if(z< -80&&x>=-13&&x<39)return 9;
   if(abs(z)<13&&x>111)return 10;
   if(abs(z)<13&&x< -39)return 13
  }
 }else if(h.num===26){
  if(x>=-25&&x<=25&&z<=-13&&z>=-60)return f?11:x<=5?9:10;
  if(!f&&a<39&&z<=-103)return 12;
  if(f&&x< -39&&abs(z)<13)return 13
 }else{
  if(f===2)return x< -39?4:-1;
  if(z>124&&x<-75&&x>-117)return f?14:12;
  if(f){
    if(z<-31&&x>=-84&&x<-10)return 11;
    if(x>88&&abs(z)<13)return 10;
    if(x<-39&&z>=10)return 6;
    if(x>39&&abs(z)>13)return z>0?7:5
  }else{
    if(x<=-39&&z<=-13)return 0;
    if(x>=-39&&x<=33&&z< -70)return 9;
    if(x>33&&z<=-13)return 1;
    if(x< -39&&z>=13)return 2;
    if(x>33&&z>=13)return 3;
    if(x<-114&&abs(z)<13)return 13
  }
  return -1
 }
 return a>38.7&&abs(z)>12.7?(f?4:0)+(x>0?1:0)+(z>0?2:0):-1
}
function plan37(h){
 const here=room37(h,player),goal=current26(h).p,at=goal?room37(h,goal):h.roomPin,air=h.num===26,bell=h.num===25;
 const walls=bell?['M-39 -125V-13H-108M-124 -13H-150M-150 13H-39M-39 87V125M39 84V125M39 -125V-79M-13 -103V-80H9M25 -80H39M40 -13H80M108 -13H150M40 13H80M108 13H150M111 -13V-5M111 5V13',
 'M-39 -125V-13H-50M-66 -13H-150M-150 13H-39V53M-39 69V125M-39 78H-5M11 78H39V125M5 -47H-13V-99H37V-47H21M89 -13H150M83 13H150']:
 air?['M-150 -13H-116M-150 13H-49M-39 86V125M39 125V69M39 53V13H150M-25 -13V-60H25V-13M5 -60V-13M-25 -13H-15M1 -13H5',
 'M-25 -13V-60H25V-13H-3M-19 -13H-25M-150 13H-39V53M-39 69V125M-150 -13H-114M-76 -13H-46M44 -13H78M111 -13H150M44 13H119']:
 ['M-39 -125V-80M-39 -52V-13H-150M-39 -70H-32M-6 -70H33V-78M33 -102V-125M-37 13V36M-37 98V125M99 -13H150M99 13H150M42 21L29 41M29 91L42 111',
 'M39 -125V-69M39 -53V-13H150M39 125V69M39 53V13H150M88 6V13M88 -9V-13',
 'M-39 9V80M-39 108V125'];
 const symbol=(x,z,w,d,vertical)=>{
   let s='<rect x="'+x+'" y="'+z+'" width="'+w+'" height="'+d+'" rx="2" fill="#ffba49"/>';
   for(let j=1;j<10;j++)s+='<path stroke="#794235" stroke-width="2.2" d="'+(vertical?'M'+x+' '+(z+d*j/10)+'h'+w:'M'+(x+w*j/10)+' '+z+'v'+d)+'"/>';
   return s
 };
 function level(title,f){
   const outline=h.velvet36?f===2?'M-150 9H24V125H-150Z':'M-150 -125H150V125H-76V135L-86 145H-106L-116 135V125H-150Z':'M-150 -125H150V125H-150Z';
   const stairs=bell?symbol(-36,-100,22,84,true):air?symbol(-28,-103,43,19)+symbol(-28,-83,43,19)+'<path fill="#ffba49" d="M15 -103H34V-64H15Z"/>':
    (f!==2?symbol(-114,-11,84,20):'')+(f!==0?symbol(-8,9,20,84,true):'');
   let pins='',legend='';
   h.places37.forEach(([story,x,z],i)=>{
    if(story!==f)return;
    let label=safe16(h.names[i]),loc=here===i,pin=at===i,cls=loc?'you26':pin?'aim26':'';
    const n=i+1,A=air?[[ -95,-68 ],[94,-70],[-98,66],[96,65],[-99,-62],[90,-68],[-89,63],[98,69]]:
     bell?[[-96,-71],[93,-70],[-88,61],[98,70],[-86,-70],[97,-68],[-105,77],[97,70]]:
     [[-91,-58],[91,-71],[-99,61],[94,65],[-94,65],[101,-67],[-44,53],[97,63]];
    if(i<8)[x,z]=A[i];
    if(i===8)z=-149;
    if(air&&i===9){x=-14;z=-45}if(air&&i===10){x=15;z=-20}
    if(i===h.places37.length-1)z=112;
    let btn=' data-act="visitRoom'+i+'" class="'+cls+'"';
    pins+='<button '+btn+' style="left:'+((x+166)/332*100)+'%;top:'+((z+169)/332*100)+'%" aria-label="'+label+'">'+n+'</button>';
    legend+='<button '+btn+'><i>'+n+'</i>'+label+'</button>'
   });
   const voids=f===1&&h.velvet36?'<path fill="#162b45" d="M-150 -125H-84V-31H-150ZM-150 35H-66V103H-150Z"/>':f===1&&air?'<path fill="#162b45" d="M-18 33H18V101H-18Z"/>':'';
   const curve=h.velvet36&&!f?'<circle cx="0" cy="66" r="31" fill="none" stroke="#ffe0a3" stroke-width="3"/>':h.velvet36&&f===1?'<path fill="#54cfc9" stroke="#ffefcb" stroke-width="3" d="M147 -13H165V13H147"/>':'';
   const garden=f?'':'<path fill="#5ebf9e" d="M-149 -165H149V-129H-149Z"/><path stroke="#fff2cd" stroke-width="13" d="M'+h.backX+' -136v18"/>';
   let dot='';
   if(floor37(player.y)===f&&here===-1)dot='<circle cx="'+(player.x-6000)+'" cy="'+(player.z-6000)+'" r="8" fill="#17e1fd" stroke="#071e35" stroke-width="4"/>';
   return '<section><div class="print37"><svg viewBox="-166 -169 332 332" aria-hidden="true"><path fill="'+(f?'#7094b7':'#5596aa')+'" stroke="#ffefcb" stroke-width="4" d="'+outline+'"/>'+garden+curve+voids+stairs+'<path stroke="#fff2dd" fill="none" stroke-width="4" d="'+walls[f]+'"/>'+dot+'</svg>'+pins+'</div><div><strong>'+title+'</strong><div class="index37">'+legend+'</div></div></section>'
 }
 return '<article class="atlas26 chart37">'+tag26(h,true)+'<footer>'+safe16(roomName26(h,player))+' &nbsp; • &nbsp; Tap a room for directions</footer><main>'+h.labels37.map(level).join('')+'</main></article>'
}
function atlas26(h){
 if(h.places37)return plan37(h);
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
 return '<article class="atlas26">'+tag26(h,false)+(h.sunday34?h.sunday34():'')+'<div class="book26">'+items.sort((a,b)=>rank(a)-rank(b)).map(({a,j,done,unlocked,pin})=>{
  let room=roomName26(h,h.velvet36&&a.route&&!done?a.route():a.p),hint=typeof a.hint==='function'?a.hint():a.hint;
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
   if(porchRoute26)toast(residence26(n).name,n>30?'Follow the outside wall to the side door.':n===28?'Climb the side stairs to the brass letter flap on the veranda.':n===25?'Use the mail slot from the teal door’s mat.':'Stand on the red door’s mat to use the mail slot.',5,3.6);
   return true
 }
 if(!h)return true;
 if(a==='visitMap'||a==='visitBook'){openMenu(a==='visitMap'?5:0);return true}
 resume();
 if(a==='visitStreet'){outside26();return true}
 h.roomPin=null;
 if(a.startsWith('visitQuest')){
   if(h.velvet36&&n<6&&!h.tasks[n].available()){n=h.firstUnfinished36();if(n<0)return true;pin26(h,h.tasks[n].id);h.toast(h.tasks[n].title,current26(h).text);return true}
   let t=h.tasks[n];pin26(h,h.pin===t.id?null:t.id);
   if(h.pin){h.toast(t.title,current26(h).text);return true}
 }else{
   pin26(h,null);
   if(a.startsWith('visitRoom')){
    if(n===address26(h,player)){h.toast(h.names[n],'You’re here!');return true}
    h.roomPin=n;h.toast(h.names[n],h.places37?(n===8?'Through the back door':h.labels37[h.places37[n][0]]):n<4?'Downstairs':'Upstairs');return true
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
  pilot:['Last airlift','Call the pilot','rotor','We have one chopper grounded. Its spare rotor is upstairs, in the red case past the brass mail tube. Look between the weather tower and the runway.',131,0x295391,0xf55d49],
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
 for(let s of (role==='pilot'?[1]:[-1,1]))for(let y of [0,52])h.breakable(117*s,y,8.1,role==='train'?'block':role==='pilot'?'balloon':'gift',y===0?C:F)
}

// Room-by-room construction notes: the first column is the span in the
// main hall, the second is the opening from the cross passage. A dash
// (zero) closes a wall. Single entrances are always reachable from the hall.
const blueprints28={
 pictures:[[0,39],[32,24],[54,25],[46,24],[0,23],[16,0],[31,0],[16,0]],
 racer:  [[16,0],[30,27],[44,0],[40,27],[16,0],[16,0],[16,0],[16,0]],
 pilot:  [[48,49],[54,68],[31,0],[16,0],[40,0],[35,48],[16,0],[34,0]],
 tea:    [[44,58],[53,0],[33,56],[22,0],[40,0],[28,38],[22,0],[22,22]],
 clock:  [[32,52],[44,58],[39,0],[22,0],[22,0],[27,32],[22,22],[36,0]],
 nursery:[[48,0],[54,66],[28,47],[44,47],[29,22],[22,0],[22,0],[34,48]],
 train:  [[29,0],[34,36],[30,36],[46,0],[22,42],[32,42],[22,0],[22,0]],
 bakery: [[33,48],[50,48],[36,0],[40,0],[22,22],[22,0],[32,0],[22,37]]
};
// A cut-paper short. Only the 15-second projection uploads moving frames.
// The lens, stage, audience and screen stay in the same 3D room.
