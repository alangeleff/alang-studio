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
 function tick(dt,t,p,owner){
   const enabled=owner?.enabled,mate=owner?.other44;
   hand.weight=0;
   if(enabled)owner.doorHand=null;
   if(mate?.enabled)mate.doorHand=null;
   for(const d of slides){
     const x=d.side?d.x:d.axis?(d.y?-11:-7):d.x,z=d.side?d.start:d.z;
     const dist=q=>abs(q.y-d.y)>17?1e6:hypot(q.x-x,q.z-z);
     const b=mate?.enabled&&dist(mate.p)<dist(owner.p)?mate:owner;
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
         b.doorHand=hand;hand.weight=weight;hand.x=x;hand.y=d.y+17;hand.z=d.z+d.f*(side>0?1.93:-.63)
       }
     }
     if(arrive||h.pet47&&abs(h.pet47.level-d.y)<5&&onTrack(h.pet47.at,12,15)||mate?.enabled&&abs(mate.p.y-d.y)<17&&onTrack(mate.p,15,23)||enabled&&abs(owner.p.y-d.y)<17&&onTrack(owner.p,15,23))d.hold=t+2.42;
     const want=d.hold>t?1:0;
     if(!installed){d.u=want;d.place(want);continue}
     if(want===d.u){d.motion=0;continue}
     const sign=want?1:-1,step=dt*(sign>0?1.88:1.31);
     const next=clamp(d.u+step*sign,0,1),q=next*next*(3-2*next);
     const mid=d.x+d.hand*q*18.18;
     // If someone is standing against the parked panel, stop short
     // rather than sweep a body sideways. Always allow motion away.
     const unsafe=(v,r)=>abs(v.z-d.z-d.f*.16)<r+.652&&abs(v.x-mid)<r+8.98&&abs(v.x-mid)<abs(v.x-d.leaf.position.x);
     if((present&&unsafe(p,ride?1.72:.48))||(resident&&unsafe(occupant,4.82))||mate?.enabled&&abs(mate.p.y-d.y)<17&&unsafe(mate.p,4.82)||enabled&&abs(owner.p.y-d.y)<17&&unsafe(owner.p,4.82))continue;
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
// v8.6 • Company. All positions on the adult navigation mesh, in local units.
// The host always takes the inner mark first. The outer mark faces the path
// home, so the visitor can leave even if the host lingers over the work.
function social44(num){
 // The scheduler also uses this off-camera. Keep just one plan per address.
 const plans=social44.plans??=new Map();
 if(plans.has(num))return plans.get(num);
 const p=(x,z)=>V(x,0,z),beats=[];
 function pair(a,b){
   return (name,duration,host,guest,lookA=b,lookB=a)=>beats.push({name,duration,
      host:{at:a.clone(),face:lookA.clone(),job:host},
      guest:{at:b.clone(),face:lookB.clone(),job:guest}})
 }
 if(num===25){
   // Finch brings the workshop its first air race. Bell has already patched
   // his wing. He times a practice lap on the old station watch.
   const foyer=pair(p(-6,72),p(3,88)),pit=pair(p(-74,-49),p(-92,-44)),
     bench=pair(p(-62,-51),p(-81,-49));
   foyer('An early delivery',6,'welcome44','salute44');
   pit('The invitation',7,'listen44','dispatch');
   pit('One good wing',11,'wing44','study44');
   bench('A lap against the clock',8,'race44','timepiece');
   bench('Bank into the turn',9,'listen44','bank44');
   bench('A promise kept',6,'bye44','salute44');
 }else if(num===28){
   // By June’s fire, a freshly darned Palace banner is unrolled for a private
   // dress rehearsal. She takes Bell's ticket and parts an invisible curtain.
   const foyer=pair(p(6,70),p(-3,87)),fire=pair(p(84,56),p(65,62)),
     hearth=pair(p(87,38),p(69,46));
   foyer('A private invitation',6,'usher44','welcome44');
   fire('The last gold stitch',11,'study44','silk44');
   fire('Admit one',7,'tickets','listen44');
   hearth('Curtain up',8,'curtain44','lookUp44');
   hearth('An audience of one',9,'bow44','clap44');
   hearth('After the matinee',6,'bye44','bow44');
 }else if(num===26){
   // Beside the little travel piano June shows how a ticket becomes a bird.
   // Finch demonstrates banking, and the bird attempts its own first glide.
   const foyer=pair(p(-8,68),p(1,86)),piano=pair(p(-120,45),p(-102,48)),
     keys=pair(p(-123,35),p(-104,37));
   foyer('A caller in velvet',6,'salute44','bow44');
   piano('One last ticket',7,'listen44','tickets');
   piano('The folding lesson',8,'study44','paperBird');
   keys('A lesson in wind',8,'bank44','listen44');
   keys('The first glide',11,'follow44','fly44');
   keys('Clear for takeoff',6,'bye44','salute44');
 }
 if(beats.length)plans.set(num,beats);
 return beats
}

function bellRig39(parent,pilot=false,velvet=false){
 const S=scale30.cm(scale30.adult)/(velvet?24.951068521:pilot?24.250964937:24.271473414); // Neutral crown of Bell's fitted hairstyle.
 const ink=0x18203b,ivory=0xffefcf,white=0xfffdf1,lemon=0xffd04b,gold=0xffb62a,
   red=0xe34546,berry=0xa0243a,teal=0x136863,mint=0x68d7bb,pine=0x0d494e,navy=0x21365d,
   rust=0x98422f,honey=0xf9ad26,brass=0xf4ab43,copper=0x994f33,blue=0x246cc4,denim=0x274c95,
   skin=velvet?0xd99884:pilot?0xd28b62:0xe6a174,flush=0xe77657,hair=velvet?0x70677c:pilot?0x354051:0x392031,lock=velvet?0xb4abbc:pilot?0x647084:0x592937,glint=velvet?0xf0e1da:pilot?0xabb7bb:0x974534,
   pants=velvet?0x302440:pilot?0x253650:0x293550,shirt=velvet?0x7d1f43:pilot?0x8e472f:0xffb56d,shoe=velvet?0x401e30:pilot?0x593230:0xa54836;
 const p=group(parent),pel=group(p),ch=group(pel),neck=group(ch,0,10.017,.141),limbs=[];
 p.scale.setScalar(S);p.name=velvet?'June Marlow':pilot?'Finch':'Mrs Bell';
 const fabric=new T.MeshPhongMaterial({vertexColors:true,shininess:19,specular:0x14111c});
 let panel32="";
 const oxblood=0x532b29,pecan=0xae603d,seam=0xd48a55,sky=0x6dbeca,fleece=0xfbe1a5,slate=0x333e55;

 const plum=0x411833,satin=0xb2354c,piping=0xffc367,glove=0xffe9cc,
  lapel=0x361832,lining=0x9c2c47,gem=0x1f9989,gilt=0xd08e4d;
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
 face.scale.set(velvet?.575:pilot?.619:.602,.684,.667);
 const porcelain=new T.MeshPhongMaterial({vertexColors:true,shininess:9,specular:0x060507});
 function mold(distant=false){
  const around=distant?24:60,rows=distant?15:38;
  const smooth=v=>{v=clamp(v,0,1);return v*v*(3-2*v)};
  const relief=(u,v)=>Math.exp(-u*u-v*v);
  const points=[],indices=[],tones=[];
  const clay=new T.Color(skin),dim=new T.Color(0xb4705f),
    penumbra=new T.Color(velvet?0x4a293e:0x68424b),
    dusk=new T.Color(velvet?0x130e21:0x1d1527),lit=new T.Color(),tint=new T.Color();
  // Store soft, cool occlusion beneath the fringe in the vertex colors.
  // The surface normals supply moving light on the bridge, cheeks and chin.
  for(let j=0;j<=rows;j++){
   const y=-2.63+5.8*j/rows;
   const v=(y-.27)/2.903,rad=sqrt(max(.001,1-v*v)),chin=smooth((-y-.59)/2.2);
   const width=3.076*rad*(1.004+(velvet?-.136:pilot?.101:-.068)*chin);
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
    const lipY=y+(1.431)+(velvet?-.023:.039)*x*x;
    const mouth=relief(x/.785,lipY/.258);
    const groove=relief(x/.708,lipY/.139);
    const jaw=relief(x/1.191,(y+2.069)/.382);
    let z=zc+depth*f+mask*(.121*brow-.384*orbit+.108*cheeks+.222*bridge+
     (velvet?.556:pilot?.61:.431)*nose-.072*noseBase+.118*mouth-.163*groove+.218*jaw);
    points.push(x,y,z);
    // A curved shadow falls lower across the temples, and feathers into the ears.
    const shade=y+(velvet?.577:.431)+.074*x*x-.16*(1-f)
      -.233*nose-.103*bridge-.21*cheeks+.14*orbit;
    lit.copy(clay).lerp(dim,smooth((shade+1.228)/1.158));
    lit.lerp(penumbra,smooth((shade+.476)/.699)).lerp(dusk,smooth((shade+.144)/.639));
    const shadow=smooth((f+.145)/.779);
    tint.copy(clay).lerp(lit,shadow).multiplyScalar((.94-.14*chin)*(1-mask*(.49*orbit+.189*noseBase+(velvet?.28:.081)*groove)));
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
  if(velvet){
      dot(s*3.155,-.806,.552,.228,piping,s*.527);
      arc([[s*3.155,-.807,.56],[s*3.199,-1.215,.516]],.058,gilt);
      O(s*3.209,-1.435,.516,.246,.337,.219,glove,0,0,0,12)
    }else
    if(!pilot){dot(s*3.117,-.888,.566,.199,brass,s*.572);ringAt(s*3.19,-1.197,.532,.28,.078,brass,s*.611)}
   }
  }
 }
 function aviatorHair(farHead){
   const n=farHead?10:18;
   O(0,.55,-.69,3.276,3.165,2.833,hair,0,0,0,n+2);
   O(0,-.477,-1.759,2.97,2.121,1.59,hair,0,0,0,n);
   for(const s of [-1,1]){
     O(2.775*s,1.32,.192,.671,1.31,2.08,lock,-.31*s,.091*s,-.218,n);
     O(2.862*s,.451,1.294,.394,1.18,.626,lock,.176*s,.365*s,0,n);
     O(2.643*s,1.354,1.737,.472,1.112,.824,hair,-s*.294,-s*.411,0,n);
     // A broad, slightly drooping chevron moustache.
     O(.68*s,-1.142,3.013,.918,.352,.307,lock,-s*.26,s*.283,0,n);
     O(1.297*s,-1.353,2.73,.427,.231,.224,lock,-s*.584,s*.524,0,n-2);
     if(!farHead){
       arc([[s*.171,-.94,3.379],[s*.735,-1.029,3.31],[s*1.29,-1.27,3.032],[1.51*s,-1.47,2.833]],.051,glint);
       for(let i=0;i<3;i++)arc([[s*2.901,.319+i*.228,1.644],[s*(3.17+i*.01),.833+i*.268,1.174],[s*3.33,1.388+i*.233,.201],[s*(3.146-i*.156),1.38+i*.235,-.917]],.063,i===0?glint:i===1?hair:0x8694a2,12);
       O(s*1.68,.35,-2.41,1.303,1.688,.64,hair,s*.373,-s*.418,.145,n);
     }
   }
   O(-1.705,1.847,2.001,1.232,.862,.822,hair,.371,-.397,.139,n);
   O(-.325,2.498,2.013,2.462,.916,1.254,hair,-.274,-.034,0,n+2);
   O(1.715,2.037,2.116,1.044,.781,1.037,lock,-.781,.351,0,n);
   O(-1.138,2.905,1.41,1.791,.694,1.326,lock,.242,-.04,0,n);
   if(!farHead){
     for(let i=0;i<3;i++)arc([[-2.338,2.184+.147*i,2.45-.163*i],[-1.496,2.445+.244*i,3.096-.181*i],[-.161,2.38+.281*i,3.261-.115*i],[1.087,2.055+.228*i,3.074-.061*i],[1.964,1.535+.161*i,2.888-.051*i]],.066,i===2?0x81939e:lock,14);
     for(let i=-2;i<=2;i++)arc([[i*1.15,1.6,-2.945+.28*i*i],[i*1.05,.327,-3.464+.269*i*i],[i*.945,-1.32,-3.212+.241*i*i]],.051,lock);
   }
 }

 // Silver finger waves tucked into a high French twist. A pair of old brass
 // reel pins hold it in place. The main silhouette stays at both LODs.
 function juneHair(far){
   const n=far?10:20;
   O(0,.41,-.947,3.253,3.139,2.803,hair,0,0,0,n);
   O(0,1.982,.579,3.057,1.773,1.963,lock,0,0,0,n);
   O(0,2.445,-2.042,2.45,1.96,2.002,hair,.187,0,-.22,n);
   O(.21,2.794,-2.633,2.086,1.613,1.617,lock,.284,0,.144,n);
   O(-.242,.249,-3.129,2.193,2.191,1.121,lock,.457,0,0,n);
   for(const s of [-1,1]){
     O(s*2.25,1.737,-.512,1.234,1.522,2.497,lock,-.558*s,-s*.22,-.344,n);
     O(s*2.813,.762,1.216,.493,1.273,.971,hair,-.189*s,.072*s,-.358,n);
     O(s*2.701,1.016,1.553,.636,1.479,.883,lock,-.305*s,.124*s,-.206,n);
     if(!far){
       for(let j=0;j<3;j++){
         arc([[s*(2.933-.117*j),.319+.184*j,2.007+.108*j],[s*(3.328-.076*j),1.088+.177*j,1.365+.346*j],[s*(3.335-.049*j),1.511+.292*j,-.119],[s*(2.865-.223*j),1.783+.341*j,-1.723],[s*(1.901-.21*j),1.692+.422*j,-3.211]],j===2?.073:.056,j===1?hair:glint,17);
       }
     }
   }
   O(.987,2.078,2.04,1.982,1.146,1.204,lock,-.457,.22,0,n);
   O(-1.537,2.251,2.168,1.461,.832,1.118,lock,.436,-.256,.17,n);
   O(-.384,2.529,2.131,1.563,.899,1.167,lock,-.326,-.044,-.224,n);
   if(far)return;
   for(let j=0;j<3;j++){
     arc([[-1.475,2.502+.24*j,3.047-.185*j],[-.329,1.813+.286*j,3.247+.014*j],[.721,1.501+.269*j,3.236-.056*j],[1.806,1.882+.218*j,3.135-.146*j],[2.586,1.85+.088*j,2.367-.184*j]],j===0?.123:.066,j===1?hair:glint,16);
     arc([[-2.924,1.186+.134*j,2.108],[-2.53,1.804+.233*j,2.832-.105*j],[-1.943,2.108+.223*j,3.125-.096*j],[-1.574,2.412+.16*j,3.152-.084*j]],.061,j===1?hair:glint,11);
     arc([[-1.731+.29*j,.778-.376*j,-3.91],[.002,1.714-.249*j,-4.163],[1.741,2.342-.164*j,-3.651]],.067,j===1?hair:glint,12)
   }
   for(let j=0;j<2;j++){
     const r=.682-.16*j,x=2.937+.336*j,y=2.731-.848*j,z=1.173+.729*j;
     dot(x,y,z,r,plum,.82);ringAt(x+.05,y,z+.04,r,.071,piping,.82);
     for(let k=0;k<5;k++){
       let u=k*tau/5,a=.594*r*sin(u);
       dot(x+.074+.682*a,y+.594*r*cos(u),z+.069-.731*a,r*.244,piping,.82)
     }
   }
 }

 part(face,'head',()=>mold(false),porcelain);
 part(face,'hair',()=>{
  if(velvet){juneHair(false)}else
   if(pilot){
    aviatorHair(false)
   }else{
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
   }
 });
 const crown=group(face,0,0,0);
 if(!pilot&&!velvet)part(crown,'spot kerchief',()=>{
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
  if(velvet){
    // Tailored Palace dinner jacket. Inset satin waist, braided frogs, enamel
    // clasp, box pleat and ticket pocket. Trim follows the sewn contours.
    shape([[-.109,3.093,2.569],[.518,2.994,2.327],[2.258,2.397,1.864],[3.23,2.376,1.832],[4.807,2.751,1.965],[5.716,2.833,1.863],[6.523,2.582,1.54],[6.983,1.314,1.171]],shirt,26,.881);
    band(-.036,.187,3.156,2.597,plum,0,.047,26,.881);
    band(.116,.075,3.102,2.51,piping,0,.023,26,.881);
    band(2.18,.616,2.534,1.961,plum,0,.046,24,.881);
    band(2.374,.093,2.532,1.982,gilt,0,.022,24,.881);
    B(0,2.177,1.999,.924,.593,.133,.069,piping);B(0,2.181,2.07,.631,.32,.105,.066,shirt);
    band(7.083,1.071,1.497,1.452,plum,0,.137,20);
    band(7.479,.147,1.508,1.473,piping,0,.041,20);
    for(const s of [-1,1]){
      O(1.164*s,6.067,1.523,1.761,.628,.499,lapel,.51*s,.275*s,.14,18);
      arc([[s*2.295,6.57,1.435],[s*1.367,5.756,1.94],[s*.322,5.272,2.089]],.059,piping,10);
      arc([[s*.872,6.794,-1.34],[s*1.519,5.751,-1.702],[s*1.218,4.361,-1.854],[s*.879,2.411,-1.825]],.113,plum,13);
      arc([[s*1.664,6.261,-1.388],[s*1.504,4.534,-1.773],[s*1.186,2.401,-1.726]],.049,gilt,9);
      arc([[s*.871,1.904,-1.871],[s*1.02,1.109,-2.079],[s*1.394,.196,-2.222]],.119,plum,9);
      for(let j=0;j<3;j++){
         const x=(1.138-.123*j)*s,y=4.816-j*.834,z=1.942-.039*j;
         O(x,y,z,.216,.196,.157,piping,0,.263*s,0,12);
         arc([[x,y,z-.026],[.463*s,y-.132,z+.069],[0,y-.162,z+.101]],.086,gilt,8)
      }
      B(s*1.523,1.035,1.82,1.794,.385,.27,.101,lapel,.263*s,s*.341);
      B(s*1.523,1.102,1.921,1.83,.073,.183,.028,gilt,.263*s,s*.341);
      O(s*.632,6.604,1.799,.676,.424,.412,lining,.224*s,.234*s,0,14)
    }
    B(0,6.576,2.079,.854,.854,.239,.096,piping,pi*.25);
    B(0,6.576,2.198,.627,.627,.205,.147,gem,pi*.25);
    O(-.095,6.68,2.314,.082,.131,.039,white,-.476);
    // The Palace sunburst across the back.
    for(let j=-3;j<=3;j++){
      const a=j*.273;
      B(1.097*sin(a),3.62+1.09*cos(a),-1.965+.058*j*j*.31,.131,1.136-.034*abs(j),.139,.026,j%2?gilt:piping,-a,-.15*sin(a))
    }
    dot(0,3.581,-1.94,.595,piping,pi);dot(0,3.581,-2.002,.443,plum,pi);
    }else
   if(pilot){
  // Waxed bomber with a ribbed hem, double shearling collar and a strip of his old station scarf.
  shape([[-.092,2.638,1.853],[.263,2.89,2.03],[1.217,2.973,2.204],[3.53,2.91,2.123],[4.731,3.027,2.03],[5.978,3.071,1.805],[6.541,2.859,1.504],[6.984,1.556,1.296]],shirt,26,.791);
  band(.072,.801,2.941,2.044,oxblood,0,.096,26,.79);
  band(-.103,.091,2.955,2.074,pecan,0,.036,26,.79);
  band(7.102,1.208,1.576,1.582,berry,0,.198,20);
  band(7.341,.38,1.616,1.618,red,0,.092,20);
  band(6.434,1.064,2.628,1.896,fleece,-.149,.292,24);
  B(0,6.442,1.844,1.259,1.298,.439,.204,berry,-.02);
  O(-.157,6.818,1.838,.713,.456,.483,red,.215,-.116,0,16);
  for(const s of [-1,1]){
    O(1.477*s,6.217,1.244,1.588,.616,.951,fleece,s*.43,s*.25,.09,18);
    O(1.081*s,5.935,1.715,1.111,.437,.596,fleece,s*.532,s*.218,0,14);
    B(1.462*s,1.773,2.044,1.824,1.84,.405,.213,oxblood,0,s*.223);
    B(1.462*s,1.789,2.089,1.73,1.71,.398,.19,pecan,0,s*.223);
    B(1.462*s,2.31,2.169,1.854,.692,.417,.181,shirt,0,s*.223);
    dot(1.46*s,2.23,2.398,.131,brass,.223*s);
    arc([[.12*s,5.345,-1.972],[1.501*s,5.568,-1.765],[2.354*s,5.88,-1.43],[2.826*s,6.316,-.709]],.086,oxblood);
    arc([[.158*s,5.271,-1.978],[1.492*s,5.481,-1.783],[2.352*s,5.809,-1.433]],.033,seam);
    for(let i=0;i<3;i++){
      const x=(1.38-i*.16)*s;
      B(x,3.582-i*.276,-2.106+.025*x*x,1.739-i*.331,.181,.114,.048,fleece,.184*s,-.108*s);
    }
  }
  // Twin wings around an air-mail roundel on the back.
  dot(0,3.191,-2.162,.939,navy,pi);dot(0,3.191,-2.236,.773,ivory,pi);dot(0,3.191,-2.289,.481,red,pi);
  arc([[0,.081,2.04],[0,1.371,2.253],[0,3.467,2.155],[0,5.342,1.997],[0,6.513,1.625]],.153,oxblood,18);
  for(let i=0;i<17;i++)B(0,.44+i*.271,2.285+.119*min(1,i/3)-.018*max(0,i-4)-.028*max(0,i-14),.112,.096,.147,0,brass);
  ringAt(0,5.097,2.166,.173,.062,brass);
  B(0,4.783,2.186,.206,.501,.082,0,brass);
  B(-1.36,4.337,1.927,1.687,.671,.187,.078,oxblood,0,-.21);
  for(let i=0;i<3;i++)B(-1.36+(i-1)*.389,4.345,2.044+(i-1)*.078,.315,.311,.066,0,[red,ivory,sky][i],0,-.21);
  dot(1.4,4.417,1.996,.367,brass,.198);dot(1.4,4.417,2.052,.219,navy,.198);
  for(let s of [-1,1])for(let i=0;i<2;i++)B(1.398+s*(.561-.103*i),4.56-i*.227,2.004-.128*s,.611-.187*i,.149,.105,.041,brass,.196*s,.191);
   }else{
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
   }
 }).scale.set(cutX,cutY,cutZ);
 // Local +Y runs down each bone. A cuff sits at the wrist, never at the elbow.
 function bone(name,fn){
  const g=group(p);g.name=name;
  const skinPart=part(g,name,fn);
  const lowerBody=name==='thigh'||name==='shin',width=lowerBody?(.799):(.734);
  skinPart.scale.set(width,.25,width+(name==='shin'?.037:lowerBody?.066:.019));
  return g
 }
 let usherFinger;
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
  if(velvet){
    shape([[.202,1.174,1.875,.454],[.684,1.116,1.346,.228],[1.318,1.025,1.104,.04]],shoe,16);
    arc([[-1.174,-.114,2.116],[-.83,.254,2.267],[0,.388,2.487],[.83,.254,2.267],[1.174,-.114,2.116]],.072,gilt,13);
    B(0,.436,2.431,.397,.407,.159,.048,piping,pi*.25,0,-.624);
    for(let k=0;k<2;k++)dot((1.15-.041*k)*s,.353+k*.459,.264,.187,piping,s*pi/2)
    }else
   if(pilot){
   shape([[.192,1.159,1.771,.459],[.578,1.202,1.486,.318],[1.149,1.107,1.207,.039]],shoe,16);
   arc([[-1.017,-.171,2.59],[-.721,.191,2.308],[0,.413,2.047],[.721,.191,2.308],[1.017,-.171,2.59]],.05,oxblood,10);
   for(let i=0;i<3;i++)arc([[-.769,.4+.228*i,1.371-.202*i],[0,.529+.228*i,1.853-.233*i],[.769,.4+.228*i,1.371-.202*i]],.073,seam,6);
   B(0,.831,-1.129,.471,.893,.242,.077,pecan);
   }else{
   shape([[.381,.996,1.514,.321],[.626,.932,1.271,.109],[1.201,.891,1.008,.061]],ivory,16);
   arc([[-1.041,-.098,2.771],[-.664,.327,2.421],[0,.436,2.128],[.664,.327,2.421],[1.041,-.098,2.771]],.057,0x7a302d,9);
   for(let i=-1;i<=1;i++)arc([[-1.117,.127,.77+i*.126],[-.737,.637,.791+i*.126],[0,.84,.842+i*.126],[.794,.62,.706+i*.126],[1.107,.115,.68+i*.126]],.137,shoe,12);
   B(1.087*s,.348,.772,.137,.547,.768,.048,brass,.356*s);
   B(1.126*s,.354,.762,.146,.288,.47,.046,berry,.356*s);
   }
  });
  // Palm faces local +Z and fingers point down. Mirror the thumb AND finger lengths.
  part(hand,'palm',()=>{
   shape([[-.834,.692,.322,.094],[-.617,.818,.42,.048],[-.323,.853,.513],[.101,.785,.518],[.581,.612,.426],[.978,.535,.41]],velvet?glove:skin,12);
   O(.429*s,.02,.239,.436,.678,.358,velvet?glove:skin,-s*.214,0,0,12)
  });
  thumb.position.set(.614*s,.238,.183);
  part(thumb,'thumb',()=>{
   O(.194*s,-.399,.156,.309,.648,.319,velvet?glove:skin,.39*s,0,-.32,12);
   O(.353*s,-.948,.435,.269,.537,.277,velvet?glove:skin,-.134*s,0,-.584,12)
  });
  fingers.position.set(0,-.666,.037);
  function digits(first,end){
   for(let j=first;j<end;j++){
    const x=s*(.574-.388*j),h=[1.191,1.355,1.242,.955][j],f=s*(1.5-j),curl=.05*j;
    shape([[-1.016*h,.048,.058,.349+curl,x+.037*f],[-.983*h,.118,.132,.312+curl,x+.037*f],[-.91*h,.163,.167,.269+curl,x+.036*f],
     [-.64*h,.175,.204,.133+curl*.72,x+.024*f],[-.562*h,.171,.204,.113+curl*.58,x+.023*f],
     [-.523*h,.192,.228,.09+curl*.44,x+.019*f],[-.119,.213,.27,.027,x+.012*f],[.137,.219,.307,.01,x]],velvet?glove:skin,8)
   }
  }
  part(fingers,'fingers',()=>digits(velvet&&s===1?1:0,4));
  if(velvet&&s===1){
    usherFinger=part(hand,'usher index',()=>digits(0,1));usherFinger.position.copy(fingers.position)
  }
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
  if(velvet){
    band(3.41,1.045,.885,.911,shoe);band(2.92,.141,.901,.934,gilt)
    }else
   if(pilot){
   band(3.145,.627,.901,.927,0x354662);band(3.347,.105,.912,.951,0x657183);band(3.721,.81,.894,.965,shoe)
   }else{
   band(2.966,.508,.873,.911,0x48506b);
   band(3.197,.111,.885,.933,0x8196a2);
   band(3.63,.766,.874,.932,ivory);
   band(3.421,.103,.887,.945,rust)
   }
  });
  const upper=bone('sleeve',()=>{
   O(0,.268,0,1.184,1.144,1.194,shirt,0,0,0,16);
   shape([[.13,1.149,1.128],[.62,1.206,1.205],[1.412,1.153,1.132],[2.355,.994,1.051],[2.691,.968,1.018],[3.441,.907,.933],[3.82,.961,.945],[4.044,.819,.86]],shirt,16);
  if(velvet){
    band(.767,.295,1.249,1.258,lapel,0,.012,16);band(.941,.1,1.258,1.266,piping,0,.025,16);
    for(let j=0;j<2;j++)arc([[.785*s,1.612+.384*j,-.79],[1.118*s,1.961+.384*j,0],[.785*s,1.612+.384*j,.79]],.101,gilt)
    }else
   if(pilot){
   band(3.419,.162,.987,1.001,oxblood);
   // Enamel roundel stitched into the left sleeve.
   if(s===-1){
     for(let i=0;i<3;i++)dot(-1.107-i*.066,1.56,.023,.657-i*.191,[navy,ivory,red][i],-pi/2)
   }else {
     B(1.066,1.55,0,.166,1.19,.86,.036,oxblood,.093);
     for(let i=0;i<3;i++)B(1.162-i*.019,1.291+i*.242,.01,.08,.123,.587,0,i===1?ivory:brass,.093)
   }
   }else{
   band(2.944,.974,1.038,1.089,0xf38855);band(2.573,.123,1.081,1.13,ivory);band(3.132,.133,1.063,1.131,ivory);
   B(1.131*s,2.338,0,.124,1.086,.405,.059,berry);
   dot(1.194*s,2.689,.022,.14,brass,s*pi/2)
   }
  });
  const lower=bone('forearm',()=>{
  if(velvet){
    shape([[-.137,.869,.88],[.376,.959,.958],[.882,.99,1.025],[1.489,1.0,.996],[2.744,.824,.851],[3.059,.757,.738],[3.969,.609,.61]],shirt,16);
    band(3.226,.951,.892,.879,lapel);
    for(let j=0;j<2;j++)band(2.952+j*.511,.122,.909,.917,piping);
    band(3.799,.288,.767,.766,glove);
    dot(.887*s,3.208,.051,.127,piping,s*pi*.5)
    }else
   if(pilot){
   shape([[-.137,.869,.88],[.376,.959,.958],[.882,.99,1.025],[1.489,1.0,.996],[2.744,.863,.886],[3.059,.789,.758],[3.969,.609,.61]],shirt,16);
   band(3.414,.918,.805,.82,oxblood);
   band(3.211,.158,.824,.847,pecan);
   band(3.673,.096,.824,.847,seam);
   }else{
   shape([[-.094,.869,.88],[.376,.947,.938],[.879,.939,.953],[1.31,.959,.952],[2.332,.739,.797],[3.59,.579,.577],[4.114,.536,.578]],skin,14);
   band(.332,1.19,1.028,1.094,shirt);
   band(.884,.227,1.073,1.114,0xf68855);
   if(s===-1){
     band(3.361,.386,.705,.738,rust);
     dot(-.657,3.35,.041,.403,brass,-pi*.5);dot(-.716,3.35,.047,.332,ivory,-pi*.5);
     B(-.768,3.419,-.022,.076,.293,.066,.012,ink,0,0,.687)
   }
   }
  });
  limbs.push({s,foot,hand,fingers,thumb,knee,elbow,thigh,calf,upper,lower})
 }
 // Across the longest sightline the entire head spans only a few pixels.
 const farHead=part(neck,'distant face',()=>{
  mold(true);
  if(velvet){juneHair(true)}else
   if(pilot){
   aviatorHair(true)
   }else{
  O(0,.318,-1.27,3.303,3.384,2.221,hair,0,0,0,14);
  for(let s of [-1,1]){
   O(s*2.909,1.049,.929,.495,1.242,.932,hair,-.191*s);
  }
  O(0,1.225,-3.413,1.922,1.823,1.609,hair);
  O(0,2.212,2.213,2.512,.704,.806,hair,0,0,0,12)
   }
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
 const stack=part(p,pilot?'Sunday mail':'folded cotton',()=>{
   if(pilot){
    for(let j=0;j<6;j++){
      const y=.173*j;
      B(.047*sin(j),y+.01,.012*j,3.724,.174,2.632,.055,[fleece,ivory,0xb9dedd][j%3],0,.019*(j-3))
    }
    for(let j=-5;j<=5;j++)for(let s of [-1,1])B(j*.315,.987,1.232*s+.062,.148,.024,.221,0,j%2?red:navy,0,.416);
    for(let j=0;j<3;j++)B(-.883,.994,.44-j*.192,1.048-.173*j,.027,.063,0,slate);
    B(1.259,.991,-.607,.539,.039,.71,0,red);
    B(0,.453,.01,3.866,1.099,.098,.031,oxblood);B(0,.451,.011,.105,1.125,2.87,.031,oxblood);
    O(.002,1.036,.021,.255,.084,.251,berry);
   }else{
   for(let j=0;j<3;j++){
     const y=.544*j;
     B(0,y,0,4.548-j*.127,.597,3.21-j*.112,.284,[0x186981,0xdf5b4b,ivory][j],0,.043*(j-1));
     B(.133-.137*j,y,1.581-.056*j,3.829,.088,.11,.041,[mint,ivory,red][j],0,.043*(j-1))
   }
   for(let i=-2;i<=2;i++)B(i*.72,1.391,-i*.029,.26,.069,.25,.028,i%2?red:teal,0,.786)
   }
 });
 const needle=part(p,velvet?'splice driver':pilot?'grease pencil':'needle driver',()=>{
   if(pilot){
    band(-.134,2.417,.119,.117,lemon);band(.969,.148,.13,.132,copper);
    band(1.147,.224,.126,.121,red);
    shape([[-1.671,.022],[-1.569,.046]],ink,8);shape([[-1.572,.045],[-1.344,.118]],ivory,8);
   }else{
   band(-.12,.986,.168,.158,red);band(-.629,.106,.155,.155,brass);
   band(.481,.228,.182,.189,ink);band(-1.098,.961,.067,.072,0xe6e1dc);
   B(0,-1.605,0,.157,.142,.056,0,navy)
   }
 });
 const cup=part(p,velvet?'hollyhock china':pilot?'Gull Rock enamel':'racing mug',()=>{
   shape([[-.673,.457,.457],[-.541,.539,.539],[.502,.611,.611],[.563,.565,.565]],ivory,22);
  if(velvet){
    band(.491,.114,.627,.623,piping);band(.548,.051,.555,.555,0x7c331e);
    ringAt(.729,-.037,0,.33,.088,plum);
    band(-.481,.103,.581,.577,piping);
    for(let j=0;j<10;j++)B(.567*sin(j*tau/10),-.011,.567*cos(j*tau/10),.218,.221,.064,0,plum,.785,j*tau/10)
    }else
   if(pilot){
    band(.493,.122,.629,.632,navy);band(.548,.051,.555,.555,0x7c331e);
    ringAt(.729,-.037,0,.33,.088,navy);
    for(let i=0;i<3;i++)dot(0,-.044,.606+i*.042,.29-i*.081,[navy,ivory,red][i]);
   }else{
   band(.463,.129,.626,.626,teal);band(.548,.051,.555,.555,0x7c331e);
   ringAt(.729,-.037,0,.33,.088,teal);
   for(let i=0;i<16;i++)for(let j=0;j<2;j++){
     let a=tau*i/16;B(.588*sin(a),.244-.223*j,.588*cos(a),.227,.213,.061,0,(i+j)%2?berry:ivory,0,a)
   }
   }
 });
 // The navy racing pennant on her cutting mat is being hemmed by hand.
 const pennant=part(p,pilot?'coastal chart':'pennant',()=>{
   if(pilot){
    B(0,.022,0,5.217,.067,3.021,.024,ivory);
    B(0,.063,0,4.961,.026,2.766,.007,sky);
    for(let i=0;i<4;i++)B(-1.835+i*.617,.082,-.781+.109*sin(i),1.273,.024,.73,.002,fleece,0,.191*i);
    for(let i=0;i<9;i++)B(-1.403+i*.409,.106,-.37+i*.151,.249,.023,.065,0,red,0,-.43);
    for(let i=-1;i<=1;i++)B(i*1.564,.125,0,.036,.014,2.961,0,ivory);
   }else{
   B(0,.022,0,4.65,.069,2.97,.027,navy);
   for(let i=-3;i<=3;i++)for(let j=0;j<2;j++)B(i*.55,.07,.51+j*.534,.54,.031,.514,0,(i+j)%2?ivory:teal);
   B(0,.069,-.873,4.63,.032,.43,.01,red);
   for(let i=-5;i<=5;i++)B(i*.39,.099,-.876,.18,.034,.054,0,ivory)
   }
 });
 const wand=part(p,pilot?'marine binoculars':'house broom',()=>{
   if(pilot){
    B(0,0,0,1.643,.378,.597,.167,oxblood);
    dot(0,0,.297,.213,brass);
    for(const s of [-1,1]){
      const x=s*.826;
      // Long brass barrels, navy wraps, flared sights and deeply recessed glass.
      for(const [z,d,r,c] of [[-.841,.314,.416,ink],[-.612,.19,.391,brass],[-.018,1.135,.527,navy],[.1,.135,.537,brass],[.543,.161,.584,pecan],[.863,.568,.619,navy],[1.124,.118,.647,brass]]){
         add(new T.CylinderGeometry(r,r,d,16),c,x,0,z,pi/2)
      }
      dot(x,0,1.166,.517,ink);dot(x,0,1.182,.42,0x1b6a89);
      O(x+.104,.168,1.236,.151,.081,.018,0x92eafd,.519)
    }
   }else{
   band(8.883,16.766,.154,.154,0xbd6937,0,.104,10);
   band(16.977,.878,.231,.236,teal);band(16.53,.194,.234,.242,brass);
   B(0,1.064,0,4.201,.479,1.44,.185,teal);
   band(1.363,.284,.439,.461,0xefb348);
   for(let j=-5;j<=5;j++)B(.376*j,.476,0,.353,.773,1.223,.078,j%2?0xb68251:0xda9c59,j*-.015)
   }
 });
 const timepiece=pilot?part(p,'station watch',()=>{
   dot(0,0,.01,.639,copper);ringAt(0,0,.059,.568,.094,brass);
   dot(0,0,-.036,.508,ivory);dot(0,0,.086,.509,lemon);
   dot(0,0,.132,.38,navy);dot(0,0,.18,.276,red);
   for(let j=0;j<12;j++)B(.426*sin(j*pi/6),.426*cos(j*pi/6),-.1,.04,.092,.031,0,navy,-j*pi/6);
   B(-.131,.075,-.106,.062,.312,.039,0,ink,.985);B(.118,.117,-.129,.049,.377,.033,0,ink,-.771);
   ringAt(0,.751,.02,.153,.039,brass);O(0,.61,.026,.112,.095,.109,brass)
 }):null;
 if(timepiece)timepiece.visible=false;
 const listener=V(),scopeQ=new T.Quaternion(),scopeEye=V(),sightQ=new T.Quaternion();
 let listen=0;
 // Each outing brings one piece of paper to life. The journal bends at
 // its spine, the envelope slides free, and the crane flexes at two creases.
 let pages43=[],paper43;
 if(velvet){
   // Double-sided folded paper, with the metal edge of the old ticket
   // still visible along one fold. Each wing turns around its own root.
   const fold43=(a,b,c,colour)=>{
     let tri=new T.BufferGeometry();
     tri.setAttribute('position',new T.Float32BufferAttribute([...a,...b,...c,...a,...c,...b],3));
     tri.computeVertexNormals();add(tri,colour)
   };
   paper43=part(p,'Palace ticket crane',()=>{
     for(let s of [-1,1]){
       let tip=[.05*s,1.391,.983],keel=[.042*s,-.365,.052],centre=[.383*s,.21,-.14],tail=[.021*s,.914,-1.961];
       fold43(keel,tail,centre,piping);
       fold43(keel,[.054*s,.289,.926],centre,ivory);
       fold43([.054*s,.289,.926],centre,tip,0xffe8a7);
       fold43([.054*s,.289,.926],tip,[.061*s,1.335,1.211],ivory);
       fold43(tip,[.061*s,1.335,1.211],[.013*s,.844,1.664],satin);
       fold43([0,.366,.661],[0,.639,-.343],centre,white)
     }
   });
   for(let s of [-1,1]){
     let wing=part(paper43,'folded wing',()=>{
       let tip=[1.969*s,.07,-.996],ridge=[1.073*s,.156,-.259],front=[0,0,.479],back=[0,0,-.529];
       fold43(front,ridge,tip,white);
       fold43(back,tip,ridge,piping);
       fold43(back,ridge,front,ivory);
       fold43([.199*s,.005,-.469],[.696*s,.023,-.605],[.667*s,.057,-.54],satin)
     });
     wing.position.set(.252*s,.194,-.079);pages43.push(wing)
   }
 }else if(pilot){
   paper43=part(p,'First class airmail',()=>{
      B(0,0,0,3.571,1.994,.08,0,ivory);
      for(let side of [-1,1])for(let j=-5;j<=5;j++)
         B(.303*j,side*.886,.045,.149,.196,.047,0,j%2?red:navy,.35);
      B(-1.226,.406,.053,.502,.542,.056,0,teal);dot(-1.224,.409,.06,.144,lemon);
      for(let j=0;j<3;j++)B(.169,.052-j*.207,.054,1.37-.188*j,.068,.044,0,slate);
      for(let s of [-1,1])B(s*.823,.432,-.056,1.928,.051,.044,0,0xbb9569,.521*s);
      dot(0,-.066,-.066,.244,berry)
   })
 }else{
   paper43=group(p);
   for(let s of [-1,1]){
     let page=part(paper43,s>0?'race results':'Finch Gazette',()=>{
       B(1.531*s,0,0,3.062,3.772,.092,0,ivory);
       B(1.529*s,1.667,.056,2.724,.079,.046,0,red);
       B(1.529*s,1.405,.051,2.692,.29,.042,0,ink);
       for(let r of [-1,1])for(let j=0;j<7;j++){
          if(r===1&&j<4)continue;
          B((1.484+r*.674)*s,1.026-j*.397,.053,1.184-.078*(j%3),.101,.035,0,slate);
          B((1.518+r*.674)*s,.856-j*.397,.053,1.103-.055*(j%4),.058,.035,0,0x86725c)
       }
       B(2.169*s,.412,.055,1.222,1.331,.036,0,s>0?teal:blue);
       if(s>0){
         B(2.154,.438,.083,.851,.228,.052,0,red);B(2.187,.615,.087,.318,.211,.052,0,lemon);
         for(let k of [-1,1])dot(2.159+k*.278,.282,.106,.138,ink)
       }else{
         dot(-2.188,.401,.076,.428,ivory);dot(-2.188,.401,.124,.249,red)
       }
       for(let j=0;j<8;j++)B(1.522*s,1.434-j*.394,-.06,2.72-.111*(j%4),.093,.04,0,slate)
     });pages43.push(page)
   }
 }
 paper43.visible=false;
 for(let prop of [pennant,stack,needle,cup,wand])prop.visible=false;
 const station=V(),armGoal=V(),sweep=V(),carryPos=V(),latch=V();
 let doorSide=0,reach=0,tuck=0;
 let slope=0;

 let torch,flame,handle,spool,stubs,foil,hush=0;
 const localLight=V(),spot=V(),lift42=V(),Q42=new T.Quaternion(),tiltQ=new T.Quaternion();
 if(velvet){
   // The Palace inspection lamp has a hinged head which tilts down to seat level.
   handle=part(p,'brass grip',()=>{
     band(-.06,1.803,.244,.244,plum);
     band(-.932,.144,.293,.293,piping);
     band(.689,.247,.295,.296,gilt);
     arc([[0,.786,0],[0,.976,.241],[0,1.017,.74]],.182,piping,8);
     for(let i=0;i<5;i++)band(-.736+.282*i,.052,.253,.253,gilt)
   });
   torch=part(p,'Palace lamp',()=>{
     for(const [z,a,b,d,k] of [[-.39,.34,.279,.194,gilt],[-.01,.398,.391,.637,plum],[.111,.428,.428,.139,piping],[.532,.777,.388,.617,gilt],[.829,.799,.789,.096,piping],[.919,.792,.784,.128,plum],[1.028,.801,.801,.113,piping]]){
       add(new T.CylinderGeometry(a,b,d,22),k,0,0,z,pi/2)
     }
     dot(0,0,1.052,.703,ink);
     for(const s of [-1,1])dot(s*.402,0,-.099,.167,piping,s*pi/2)
   });
   flame=part(torch,'tungsten',()=>{
      dot(0,0,1.101,.646,0xffbb42);
      O(0,0,1.157,.551,.551,.121,0xfffcd6,0,0,0,18)
   },new T.MeshBasicMaterial({vertexColors:true}));
   spool=part(p,'Palace reel',()=>{
      add(new T.CylinderGeometry(1.466,1.466,.466,32),0x36223a,0,0,0,pi/2);
      for(const s of [-1,1]){
        dot(0,0,.251*s,1.838,gilt);
        ringAt(0,0,s*.286,1.764,.071,piping);
        dot(0,0,.332*s,.493,plum);
        dot(0,0,.412*s,.273,brass);
        for(let j=0;j<6;j++){
          const x=1.059*sin(j*tau/6),y=1.059*cos(j*tau/6);
          dot(x,y,.313*s,.414,plum);ringAt(x,y,.347*s,.419,.039,piping)
        }
      }
   });
   stubs=part(p,'Palace tickets',()=>{
     for(let j=0;j<3;j++){
       const x=.424*(j-1),a=-x*.73;
       B(x,0,j*.119,.856,1.84,.07,.02,[gilt,ivory,satin][j],a);
       for(let k=0;k<3;k++)B(x+(.546-.143*k)*sin(a),-.546+.143*k,.051+j*.119,.536,.057,.021,0,plum,a);
       dot(x-.36*sin(a),.39,.074+j*.119,.236,plum)
     }
   });
   for(const o of [torch,handle,spool,stubs])o.visible=false;
 }
 function lamp42(out){
    return out.set(0,0,1.298).multiply(torch.scale).applyQuaternion(torch.quaternion)
      .add(torch.position).multiply(p.scale).applyQuaternion(p.quaternion).add(p.position)
 }
 function ray42(out){return out.set(0,0,1).applyQuaternion(torch.quaternion).applyQuaternion(p.quaternion)}

 // Bell's air racer and mended banner. Baked colour, no new material or
 // texture. The other two residents reuse their watch, tickets and crane.
 let racer44,rotor44,banner44;
 if(!pilot&&!velvet){
   racer44=part(p,'Bell • stitched wing',()=>{
     O(0,0,-.063,.456,.464,1.778,red,0,0,0,16);
     O(0,.286,-.448,.325,.235,.442,sky,0,0,0,14);
     O(0,0,1.31,.386,.389,.294,navy);
     B(0,.165,-1.502,2.077,.124,.684,.056,ivory);
     O(0,.409,-1.532,.109,.54,.398,red);
     for(let s of [-1,1]){
       B(1.806*s,.244,.296,.086,1.076,.088,0,brass,.157*s);
       B(.834*s,.252,.307,.077,1.118,.078,0,navy,-.218*s);
       O(.611*s,-.629,.527,.112,.277,.278,ink);
       B(.471*s,-.441,.503,.075,.522,.076,0,brass,.707*s)
     }
     for(let y of [-.234,.732]){
       B(0,y,.33,5.086,.172,1.068,.081,red);
       for(let s of [-1,1]){
         B(2.001*s,y,.33,.32,.185,1.078,.076,ivory);
         B(2.257*s,y,.33,.108,.18,1.076,.057,navy)
       }
     }
     // Patch on the port wing, visible from the toy's low vantage.
     B(-1.303,-.324,.318,.809,.036,.919,0,honey,0,.089);
     for(let k=-2;k<=2;k++)B(-1.303+.133*k,-.351,.616,.037,.037,.162,0,berry,0,.141);
   });
   rotor44=part(racer44,'wind-up propeller',()=>{
     O(0,0,.03,.179,.179,.238,gold);
     for(let s of [-1,1]){
       O(0,.598*s,0,.134,.593,.061,ink);
       B(0,1.001*s,0,.194,.093,.126,0,ivory)
     }
   });
   rotor44.position.set(0,0,1.713);
   banner44=part(p,'Palace • new hem',()=>{
     B(0,0,0,4.866,2.803,.098,.046,plum);
     for(let i=-4;i<=4;i++)B(.5*i,0,0,.502,2.63,.14,0,i%2?satin:lining);
     for(let s of [-1,1]){
       B(0,s*1.245,0,4.735,.111,.161,.041,piping);
       B(s*2.282,0,0,.137,2.356,.157,.032,gilt);
       O(0,0,s*.092,.91,.92,.039,piping,0,0,0,20);
       O(.274,.118,s*.142,.833,.84,.033,lining,0,0,0,18);
       for(let j of [-1,1]){
         B(1.522*j,.021,s*.101,.483,.481,.061,0,piping,.7854);
         O(1.522*j,.021,s*.164,.137,.133,.057,ivory)
       }
       for(let i=-6;i<=6;i++)B(.292*i,-1.061,s*.081,.113,.047,.038,0,ivory,.269);
     }
   });
   racer44.visible=banner44.visible=false
 }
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
   if(usherFinger)usherFinger.visible=!far;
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

  const lamp=velvet&&!grab?clamp(h.lamp42||0,0,1)*(1-low24)*(1-reach):0;
  if(velvet)hush=h.hush42==null?hush+blend*((h.mode==='holdframe'&&!grab?1:0)-hush):clamp(h.hush42,0,1);
  const quiet42=velvet&&!grab?ease(hush)*(1-low24)*(1-reach):0;

  const blendJob=clamp(h.work||0,0,1)*(1-lamp)*(1-dip)*(1-peek),
    bundle=clamp(h.bundle||0,0,1),job=h.job||'idle',age=h.age??clock;
  const sew=job==='sew'||pilot&&job==='chart',repair=job==='repair',fold=job==='fold'||pilot&&job==='mail',wash=job==='wash',tea=job==='tea',
    clean=job==='sweep',inspect=job==='inspect',period=age*.707,stroke=age*3.653+.433*sin(age*1.27);
  const glass=pilot&&job==='glass',watch=pilot&&job==='timepiece',radio=pilot&&job==='radio',chart=pilot&&job==='chart';
  const news43=job==='gazette',post43=job==='dispatch',bird43=job==='paperBird',
    out43=news43||post43||bird43,pull43=post43?ease((age-.733)/.798):0,
    lift43=bird43?ease((age-1.6)*.83)*(1-ease((age-5.26)*.791)):0;
  const viewing=glass?ease((age-.369)/1.12):0;
  const checkTime=watch?ease((age-.212)/.89):0;
  const takeBearing=pilot?clamp(h.listen41||0,0,1)*(grab?0:1)*(1-max(dip,low24)):0;
  paper43.visible=out43&&blendJob>.021;
  listen+=blend*(takeBearing-listen);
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
  if(pilot&&radio)station.y=clamp(station.y,7,16.94);
  const bend=blendJob*(radio?.379+.077*max(0,11-station.y):sew?.317+.039*sin(stroke):repair?.237+.032*sin(stroke):fold?.286+.101*cos(period*3):wash?.648+.121*sin(stroke*.56):clean?.173:0);
  const read43=out43?blendJob*(post43?pull43:news43?(h.read43??ease((age-.18)*.877)):1):0;
  const sip=tea?ease((age-.68)*1.2)*(1-ease((age-2.672)*1.372)):0;
  const brush=sin(age*2.93+.191*cos(age*2.19));
  const hipDrop=blendJob*(radio?1.03+.513*max(0,11-station.y):wash?1.886+max(0,9-station.y)*.43:fold?.42:repair?.22:clean?.452:.043);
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
  if(pilot){
    // The head turns before the shoulders, the raised hand pauses at the ear.
    neck.rotation.x+=blendJob*(watch?.253+.248*checkTime:glass?-.151*viewing:radio?.138:0)-.174*listen;
    neck.rotation.y+=blendJob*(glass?.319*sin(age*1.006)*viewing:watch?.247:radio?-.178:0)+listen*(.15+.058*swivel);
    neck.rotation.z-=blendJob*(radio?.143:glass?.054:watch?.12:0)+listen*.104;
    ch.rotation.z-=listen*.064;
    ch.rotation.y+=listen*.099;
  }

  if(velvet){
    const listen42=clamp(h.tilt42||0,-1,1);
    // The projectionist can hold a pose very still, even while her hand moves.
    neck.rotation.z+=.291*listen42-.079*quiet-.048*chase;
    neck.rotation.x+=.063*quiet+.042*chase+.203*blendJob*(job==='reel'||job==='tickets');
    if(h.aim42&&lamp>0){
      localLight.copy(h.aim42).sub(p.position).applyAxisAngle(up,-p.rotation.y).multiplyScalar(1/S);
      localLight.y-=py+9.96;
      const yaw=Math.atan2(localLight.x,localLight.z);
      const pitch=Math.atan2(-localLight.y,hypot(localLight.x,localLight.z));
      neck.rotation.y=mix(neck.rotation.y,clamp(yaw,-.694,.694),lamp);
      neck.rotation.x=mix(neck.rotation.x,clamp(pitch*.741-ch.rotation.x,-.238,.613),lamp);
    }
    neck.rotation.z=mix(neck.rotation.z,-.086+listen42*.158,quiet42);
    neck.rotation.x=mix(neck.rotation.x,.269-.21*notice,quiet42)
  }

  if(out43){
    // Follow the columns, the postmark, or the bird's head.
    ch.rotation.x+=blendJob*(post43?.16-.138*pull43:news43?.07:.127-.169*lift43);
    neck.rotation.x+=blendJob*(news43?.109+.378*read43+.061*sin(2.57*age):post43?.231+.365*pull43:.516-.225*lift43);
    neck.rotation.z+=read43*(post43?-.131:news43?-.031:.215);
    neck.rotation.y+=read43*(news43?.171*sin(1.323*age):bird43?-.231*lift43:-.118);
    const amount=ease(blendJob*1.33);
    if(news43){
      const foldIn=1-read43;
      paper43.position.set(.089*drift,13.672+read43*2.407+.047*beat,4.743+.443*read43);
      paper43.rotation.set(.451+.602*foldIn,.054*swivel,.052*drift);
      for(let j=0;j<2;j++)pages43[j].rotation.y=(j===0?-1:1)*(.246+1.142*foldIn+.073*sin(age*3.24));
      paper43.scale.setScalar(amount)
    }else if(post43){
      const lift=ease((age-1.374)*1.32),stow=ease((age-4.194)*.973);
      paper43.position.set(.193*pull43-.63*stow,17.268-.988*pull43+.028*beat-2.489*stow,8.228-3.764*pull43-1.366*stow);
      paper43.rotation.set(1.571-1.156*lift,.107*swivel*lift,-.159*lift*drift);
      paper43.scale.setScalar(ease((age-.552)*3.14)*amount*(1-.826*stow))
    }else{
      // Tug the tail delicately to flex the creases, then hold still.
      const flex=ease((age-1.01)*2.1)*(1-ease((age-4.97)*3))*(.5+.5*sin(age*4.172));
      paper43.position.set(-.841*lift43,13.611+4.522*lift43+.113*beat,4.716+.63*lift43);
      paper43.rotation.set(.099*sin(age*2.16),.991+.261*sin(age*.887),-.049-.061*swivel,'YXZ');
      for(let j=0;j<2;j++)pages43[j].rotation.z=(j===0?-1:1)*(.827-.759*flex);
      paper43.scale.setScalar(amount)
    }
  }
  // Ease each person's gestures on the shared beat clock. Hunting, hiding,
  // grabbing and doors always have priority over the social pose.
  const visit44=blendJob>.001&&!stage&&!grab&&!low40&&job.endsWith('44');
  const wing44=visit44&&job==='wing44'&&racer44,silk44=visit44&&job==='silk44'&&banner44;
  const glide44=visit44&&job==='fly44'&&velvet,track44=visit44&&job==='follow44';
  if(racer44){racer44.visible=!!wing44;banner44.visible=!!silk44}
  let move44=0,lean44=0,sweep44=0,raise44=0,spread44=0,applause44=0;
  if(visit44){
    const late=job==='listen44'||job==='study44'?1.021:0;
    const phase=age-late;
    const nod=.197*sin(pi*clamp((phase-.836)/.83,0,1))**2+
      .126*sin(pi*clamp((phase-1.528)/.703,0,1))**2+.116*sin(pi*clamp((phase-4.434)/1.337,0,1))**2;
    // Present, pause for the other person, then draw the hands back.
    move44=ease((age-.308)*1.04)*(1-ease((age-4.414)*.963));
    sweep44=sin(1.574*age-.972);
    if(wing44||silk44||glide44||track44){
      const clock44=age-(track44?.232:0);
      raise44=ease((clock44-.38)*.59)*(1-ease((clock44-8.74)*.69));
      const tilt=sin((clock44-2.37)*1.278)*raise44;
      const dip44=sin((clock44-.97)*2.488)*raise44;
      const amount=ease(blendJob)*ease(age*2.29)*(1-ease((age-9.835)*1.16));
      if(wing44){
        racer44.position.set(.91*tilt,13.467+3.873*raise44+.357*dip44,3.997+1.89*raise44);
        racer44.rotation.set(-.117-.141*dip44,.418*tilt,-.344*tilt,'YXZ');
        racer44.scale.setScalar(amount);
        const spin=clamp(age-1.39,0,8.03);
        rotor44.rotation.z=.501+13.67*spin-1.42*sin(1.25*spin)
      }else if(silk44){
        spread44=.197+.803*ease((age-1.32)*.609)*(1-ease((age-8.47)*.953));
        banner44.position.set(.143*tilt,13.127+3.057*raise44+.119*dip44,3.616+1.604*raise44);
        banner44.rotation.set(-.11+.267*(1-spread44),.313*tilt,-.084*dip44,'YXZ');
        banner44.scale.set(spread44*amount,amount,amount)
      }else if(glide44){
        paper43.visible=true;
        paper43.position.set(2.446*tilt,13.714+4.994*raise44+.862*dip44,4.089+1.393*raise44);
        paper43.rotation.set(-.247*dip44,1.014*cos((age-2.37)*1.278),-.408*tilt,'YXZ');
        for(let j=0;j<2;j++)pages43[j].rotation.z=(j===0?-1:1)*(.451+.362*sin(age*4.728));
        paper43.scale.setScalar(amount)
      }
      neck.rotation.x+=blendJob*(track44?.264-.189*raise44-.052*dip44:.437-.311*raise44-.063*dip44);
      neck.rotation.y+=blendJob*(track44?-.162:silk44?.073:glide44?.291:.113)*tilt;
      ch.rotation.y+=blendJob*(track44?-.078:.122)*tilt;
      ch.rotation.z-=blendJob*.073*tilt
    }else if(job==='clap44'){
      applause44=ease((age-.689)*1.08)*(1-ease((age-6.182)*.744));
      neck.rotation.x+=blendJob*(nod-.099*applause44);
      ch.rotation.x+=blendJob*.024*applause44*sin(10.68*age)
    }else if(job==='bow44'){
      lean44=ease((age-.604)*.867)*(1-ease((age-3.087)*.633));
      ch.rotation.x+=blendJob*.467*lean44;pel.position.z-=blendJob*1.027*lean44;
      neck.rotation.x+=blendJob*(.103*lean44+.63*nod)
    }else if(job==='curtain44'||job==='lookUp44'){
      const delay=job==='lookUp44'?.377:0;
      raise44=ease((age-.341-delay)*.624)*(1-ease((age-5.91)*.751));
      spread44=ease((age-2.127-delay)*.616)*(1-ease((age-5.784)*.535));
      neck.rotation.x-=blendJob*.263*raise44;
      neck.rotation.y+=blendJob*.258*spread44*sin(age*1.825);
      ch.rotation.x-=.088*blendJob*raise44
    }else if(job==='study44'||job==='listen44'){
      lean44=ease((age-.783)*.792)*(1-ease((age-5.417)*.707));
      neck.rotation.x+=blendJob*(nod+.141*lean44);
      ch.rotation.x+=blendJob*lean44*(job==='study44'?.191:.089);
      neck.rotation.z+=blendJob*.185*lean44;
      if(job==='study44')neck.rotation.y-=.118*blendJob*sin((age-2.561)*1.278)
    }else if(job==='race44'||job==='bank44'){
      move44=ease((age-.459)*.886)*(1-ease((age-6.233)*.764));
      neck.rotation.y+=blendJob*move44*.178*sweep44;
      ch.rotation.z-=blendJob*.106*move44*sweep44;
      neck.rotation.x+=blendJob*(.186*move44+.087*cos(age*2.49))
    }else{
      neck.rotation.x+=blendJob*nod;
      neck.rotation.z+=blendJob*.096*move44*(velvet?1:-1);
      ch.rotation.y+=blendJob*.096*sweep44
    }
  }
  if(h.wave>.002&&h.hello43>=0){
     neck.rotation.x+=h.wave*(pilot?.23*sin(2.71*h.hello43):-.14);
     neck.rotation.z+=h.wave*(pilot?.063:-.097)
  }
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
  stack.position.set(station.x,station.y+(pilot?.183:.32)+(wash?lifted*2.016:(pilot?0:.058)*iron),station.z-.328);
  const rock=sin(cycle)*w;
  carryPos.set(.203*rock,13.042+.076*beat-.28*pulse+.106*drift,4.629+.145*rock);
  carryPos.lerp(tmp.set(-3.07,py+.85,3.131+1.87*dip),tuck);
  if(low40&&grasp)carryPos.lerp(tmp.set(-5.47,3.72,1.44),low40);
  stack.position.lerp(carryPos,bundle);
  stack.rotation.set(.026*swivel*(pilot?bundle:1),-.063*iron*tableCloth+.065*rock,.03*rock);
  stack.scale.setScalar(ease(grasp*2.6));
  wand.visible=clean&&blendJob>.068;
  if(clean){
    wand.position.set(-1.335+3.143*brush,.173,6.186-.889*cos(age*2.93));
    sweep.set(1.963-wand.position.x,14.093,3.941-wand.position.z).normalize();
    wand.quaternion.setFromUnitVectors(up,sweep);wand.scale.setScalar(ease(blendJob*1.63))
  }
  if(glass||radio||listen>.001||watch){
    // Compute the ear and the centre of the binocular eyepieces in the same
    // frame as the forearm IK. This keeps both grips anchored as he pans.
    scopeQ.copy(pel.quaternion).multiply(ch.quaternion);
    scopeEye.copy(neck.position).applyQuaternion(scopeQ).add(pel.position);
    scopeQ.multiply(neck.quaternion);
    listener.set(2.891,-.936,-.241).applyQuaternion(scopeQ).add(scopeEye);
    if(glass){
      wand.visible=blendJob>.075;
      sightQ.setFromEuler(eul.set(.318,.075*swivel,.081*beat));
      wand.quaternion.copy(sightQ).slerp(scopeQ,viewing);
      tmp.set(0,0,1).applyQuaternion(wand.quaternion);
      h.lensYaw41=atan2(tmp.x,tmp.z);
      wand.position.set(.147*swivel,14.34,3.894);
      wand.position.lerp(tmp.set(0,-.041,3.278).applyQuaternion(scopeQ).add(scopeEye),viewing);
      wand.scale.setScalar(ease(blendJob*1.36))
    }
    if(watch){
      timepiece.position.set(1.827+.109*beat,12.746+4.264*checkTime+.081*swivel,3.119+.827*checkTime);
      timepiece.rotation.set(.88-.207*checkTime,.217,.153*drift);
      timepiece.scale.setScalar(ease(blendJob*1.65))
    }
  }
  if(pilot)timepiece.visible=watch&&blendJob>.122;
  needle.visible=(repair||chart)&&blendJob>.183;
  if(repair||chart){
    needle.position.set(station.x+.394,station.y+1.701+.122*sin(2*stroke),station.z-.177);
    needle.rotation.set(.132,-.85*sin(stroke*1.728),.085+.083*sin(stroke*1.2));needle.scale.setScalar(ease(blendJob*1.95))
  }
  if(chart){
    needle.position.x=station.x+.347+.641*sin(stroke*.474);
    needle.position.z=station.z+.151*cos(stroke);
    needle.position.y=station.y+1.813+.016*sin(stroke);
    needle.rotation.x=.084*sin(stroke*1.74)
  }
  cup.visible=tea&&blendJob>.043;
  if(tea){
    cup.position.set(1.184+.162*cos(age),14.773+.078*beat,4.339);
    cup.position.lerp(tmp.set(.071,18.672+.088*beat,3.264),sip);cup.rotation.x=-.575*sip;
    cup.scale.setScalar(ease(blendJob*2.114))
  }

  const reel42=velvet&&job==='reel',ticket42=velvet&&job==='tickets';
  if(velvet){
    spool.visible=reel42&&blendJob>.043;
    stubs.visible=ticket42&&blendJob>.043;
    if(reel42||ticket42){
      const prop=reel42?spool:stubs,up42=ease((age-.227)*.716);
      prop.position.set(.169*swivel,13.381+up42*(reel42?3.061:1.786)+.131*beat,4.926+.227*drift);
      prop.rotation.set(.679-.487*up42,.141*swivel,reel42?-.97*age:-.147*swivel,'YXZ');
      prop.scale.setScalar(ease(blendJob*1.429))
    }
    torch.visible=handle.visible=lamp>.046;
    flame.visible=lamp>.277;
    if(quiet42){
      scopeQ.copy(pel.quaternion).multiply(ch.quaternion);
      scopeEye.copy(neck.position).applyQuaternion(scopeQ).add(pel.position);
      scopeQ.multiply(neck.quaternion);
      tiltQ.copy(scopeQ).multiply(Q42.setFromEuler(eul.set(.251,-1.49,pi+.42,'YXZ')));
      // Work back from the fingertip to the wrist, so it follows a tilted head.
      lift42.set(.016,-.838,2.34).applyQuaternion(scopeQ).add(scopeEye)
        .sub(tmp.set(.434,-1.649,.166).applyQuaternion(tiltQ));
    }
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

     if(visit44){
       if(wing44){
         armGoal.set(s*1.295,-1.117,-.604)
           .applyQuaternion(racer44.quaternion).add(racer44.position);grip=.192
       }else if(glide44){
         // The far hand lets go as the bird climbs. Hold it under the
         // trailing fold so the wings stay visible from floor level.
         if(s>0)armGoal.set(.293,-.351,-1.149).applyQuaternion(paper43.quaternion)
           .add(paper43.position).add(tmp.set(.106,-.637,-.678));
         else armGoal.set(-.788,-.902,-.778).add(paper43.position)
           .lerp(tmp.set(-2.01,14.077+.214*beat,3.008),raise44)
       }else if(silk44){
         armGoal.set(s*(.533+2.294*spread44),.403,-.857).applyQuaternion(banner44.quaternion).add(banner44.position);grip=.581
       }else if(job==='clap44'){
         armGoal.lerp(tmp.set(s*(.539+.986*(1+cos(10.68*age))*.5),16.143+.27*beat,4.899),applause44)
       }else if(job==='bow44'){
         if(s>0)armGoal.lerp(tmp.set(1.574,15.913,3.053+1.355*lean44),move44);
         else armGoal.z-=1.319*lean44
       }else if(job==='curtain44'){
         armGoal.lerp(tmp.set(s*(.912+6.696*spread44),19.301-.825*spread44,5.603-1.563*spread44),raise44);
         grip=.472*(1-spread44)
       }else if(job==='race44'||job==='bank44'){
         const race=job==='race44';
         const angle=2.731*age;
         if(s>0)armGoal.lerp(tmp.set(2.409+(race?3.174*sin(angle):3.536*sweep44),
             16.662+(race?.443*sweep44:1.216*cos(age*1.574)),5.111+(race?1.426*cos(angle):.853*cos(age*1.574))),move44);
         else if(!race)armGoal.lerp(tmp.set(-2.833,14.084,3.482),move44)
       }else if(s>0){
         if(job==='welcome44'||job==='bye44')armGoal.lerp(tmp.set(4.867+.768*sin(6.293*age),18.402+.152*beat,3.843),move44);
         else if(job==='usher44')armGoal.lerp(tmp.set(6.947,15.104+.472*beat,3.723),move44);
         else if(job==='salute44')armGoal.lerp(tmp.set(3.007,21.543,3.381),move44);
         else if(job==='study44')armGoal.lerp(tmp.set(1.467,18.521,3.567),lean44);
         else if(job==='listen44')armGoal.lerp(tmp.set(3.597+.736*beat,14.741+.634*swivel,4.372),.66*lean44)
       }
     }else      if(news43){
       armGoal.set(3.217*s,-.756,-.094).applyQuaternion(pages43[s>0?1:0].quaternion)
         .applyQuaternion(paper43.quaternion).add(paper43.position);
       armGoal.x+=s*.483;armGoal.z-=.831;grip=.42
     }else if(post43){
       if(s===1)armGoal.set(1.45,-.641,-.173).applyQuaternion(paper43.quaternion).add(paper43.position);
       else armGoal.lerp(tmp.set(-1.41,-.716,-.253).applyQuaternion(paper43.quaternion).add(paper43.position),pull43);
       armGoal.x+=s*.509;armGoal.z-=1.031-.425*pull43;grip=s>0?.517:.314*pull43
     }else if(bird43){
       armGoal.set(s>0?.23:-.18,s>0?-.698:-.143+.139*sin(age*4.172),s>0?.25:-1.126)
         .applyQuaternion(paper43.quaternion).add(paper43.position);
       armGoal.x+=s*.411;armGoal.z-=.829;grip=s>0?.153:.358
     }else
     if(reel42){
       const grabY=(-.39+.624*sin(age*.968+s))*(s>0?1:-1);
       armGoal.set(s*(2.224-.132*grabY*grabY),grabY,-.765+.211*s*swivel).add(spool.position);
       grip=.437
     }else if(ticket42){
       armGoal.set(s*(1.221+.076*swivel),s>0?-.355+.274*sin(stroke):-.676,-.686).add(stubs.position);
       grip=.389
     }else
     if(glass){
       armGoal.set(s*1.713,-.396,-.76).applyQuaternion(wand.quaternion).add(wand.position);
       grip=.66
     }else if(watch){
       if(s>0){armGoal.copy(timepiece.position).add(tmp.set(.798,-.625,-.531));grip=.562}
       else armGoal.set(-2.55,py-.51,.206)
     }else if(radio){
       if(s>0){armGoal.copy(listener);grip=.17}
       else{armGoal.copy(station);armGoal.x-=.181+.214*sin(stroke*.55);armGoal.y+=.245+.066*cos(stroke);armGoal.z-=.838;grip=.47}
     }else if(chart){
       if(s===1)armGoal.copy(needle.position).add(tmp.set(.572,-.56,-.916));
       else armGoal.set(station.x-1.542,station.y+1.152,station.z-1.06);
       grip=s===1?.82:.127
     }else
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
     armGoal.x+=s*((pilot?2.389:2.69)-.646*(1-bundle)*iron);
     armGoal.z-=.788+.175*s*(1-bundle)*iron;
     armGoal.y+=(pilot?.711:.584)+(pilot?.086:.269)*s*(1-bundle)*cos(age*3.164);
     if(s<0)armGoal.lerp(tmp.copy(stack.position).add(axis.set(-.957,-.58,-1.12)),tuck);
     b.lerp(armGoal,holding);grip=.441
   }
   // Lift both hands over the lip of a table before reaching across it.
   if(pilot&&!low24&&!dip&&(fold||chart))b.y+=sin(pi*max(handsBusy,holding))*(chart?2.74:1.92);

   const listening=pilot&&s>0?max(listen,radio?blendJob:0):0;
   if(listening&&!low40&&!peek)b.lerp(listener,listening);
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
        goal40.lerp(axis.copy(target).sub(tmp),snatch40);goal40.y+=.707*sin(pi*snatch40);if(pilot||velvet)goal40.x-=(velvet?.371:.263)*sin(pi*snatch40)
      }
      b.lerp(goal40,low40);
      b.x+=2.04*sin(pi*low40)*(1-+(!!grab));b.y+=1.51*sin(pi*low40)
    }else if(holding<.5){
      // The other hand supports her against the stile.
      b.lerp(tmp.set(-5.41,4.91+.431*high40,rail40.z-.407),low40)
    }
   }
   if(velvet&&!grab){
     if(lamp&&s<0){
       armGoal.set(-3.588-.343*stepCos,py+2.834+.132*swivel,4.007+.331*stepCos);
       b.lerp(armGoal,ease(lamp*1.316))
     }else if(quiet42&&s>0){
       // Let the wrist arc out over the lapel before the index comes to rest.
       b.lerp(lift42,quiet42);b.z+=1.385*sin(pi*quiet42)
     }
   }
   const greeting=s===1&&!stage&&h.wave>.002?h.wave:0;
   if(greeting){
     if(pilot)armGoal.set(3.53,py+10.37,3.62);
     else armGoal.set(5.47+.963*sin(8.13*h.hello43),py+9.38+.17*swivel,3.6);
     b.lerp(armGoal,greeting)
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
   }else hinge(l.elbow,l.upper,l.lower,4.075,s*(.328+(s>0?quiet42*1.024:0)+1.63*listening+think*.28+scoop*.728+1.17*peek),
      -.136-greeting*2.6-listening*1.527-notice*.762-.667*carrying+.466*peek-max(handsBusy,holding,opening)*.975-(s>0?quiet42*2.77:0),-1+(s>0?quiet42*2.46:0));
   hand.position.copy(b);axis.subVectors(l.elbow.position,b).normalize();
   orient(hand,axis,tmp.set(-s,.12+scoop*.464+.992*carrying,.028+.116*beat));
   if(peek){
    raised.setFromEuler(eul.set(pi*.5+.206,.08*s,pi,'YXZ'));
    hand.quaternion.slerp(raised,peek)
   }
   // Preserve the hanging hand and let open palms relax between gestures.
   const gripAmt=max(visit44&&!silk44?0:handsBusy,holding,opening);
   if(gripAmt>.001){
     // Local +Z is the palm. The worktop hand lies flat, the other
     // grips turn inward toward the handle or the edge of the folded linen.
     const flat=!holding&&!opening&&(sew&&(!chart||s<0)||repair&&s<0),upward=(tea||holding&&tuck>.42)&&s<0;
     raised.copy(hand.quaternion);
     axis.set(flat?0:.199*s,flat?.281:upward?-.173:.098,-1).normalize();
     orient(hand,axis,tmp.set(flat?0:-s,flat?-1:upward?1.12:holding?.467:.118,.119));
     hand.quaternion.slerp(raised,1-gripAmt)
   }
   if(greeting){
     raised.copy(hand.quaternion);
     orient(hand,tmp.set(pilot?.72:-.173*sin(8.13*h.hello43),-1,pilot?.17:0),pole.set(0,pilot?-1:0,1));
     hand.quaternion.slerp(raised,1-greeting)
   }
   if(visit44){
     const flat44=job==='bank44'||job==='race44';
     const wave44=job==='welcome44'||job==='bye44',salute44=job==='salute44';
     const up44=wing44||glide44||job==='usher44'||job==='listen44';
     const turn44=job==='clap44'||job==='curtain44';
     const study44=job==='study44',chest44=job==='bow44';
     const wrist44=wing44||glide44?1:turn44?max(raise44,applause44):study44||job==='listen44'?lean44:move44;
     if(wing44||glide44||turn44||s>0&&(wave44||salute44||up44||flat44||study44||chest44)){
       raised.copy(hand.quaternion);
       if(study44)orient(hand,axis.set(.23,-.937,.147).normalize(),tmp.set(-1,0,-.3));
       else if(chest44)orient(hand,axis.set(.957,-.258,.144).normalize(),tmp.set(0,.2,-1));
       else if(turn44)orient(hand,axis.set(.137*s,-.943,-.284).normalize(),tmp.set(-s,0,0));
       else if(wave44||salute44)orient(hand,axis.set(salute44?.796:-.198*sin(6.29*age),-1,salute44?.196:0).normalize(),tmp.set(0,salute44?-1:0,1));
       else orient(hand,axis.set(.144*s,-.053,-1).normalize(),tmp.set(flat44?.593*sweep44:-.371*s,up44?1:-1,.118));
       hand.quaternion.slerp(raised,1-blendJob*wrist44)
     }
   }
   fingers.rotation.x=-.194+.048*swivel-.178*w-.46*chase-.286*think-.594*carrying*(s===1?1:0);
   fingers.rotation.x=mix(fingers.rotation.x,.086-.467*scoop,peek);
   fingers.rotation.x=mix(fingers.rotation.x,-.104-1.08*grip,gripAmt);
   thumb.rotation.set(-.072-(s===1?.51*carrying:0)*(1-peek)+.493*peek,-s*(.147+.239*chase+.281*think),s*(-.081*w));
   if(pilot&&!low40&&!peek){
     const liftHand=glass?blendJob:watch&&s>0?blendJob:0;
     const strength=max(listening,liftHand);
     if(strength>.001){
        // Fingers curl inward to the barrels or back towards the ear.
        raised.copy(hand.quaternion);
        axis.set(.186*s,listening>.01?-1:-.643,listening>.01?.172:-.785).normalize();
        orient(hand,axis,tmp.set(-s,.016,listening>.01?.066:.122));
        hand.quaternion.slerpQuaternions(raised,hand.quaternion,strength);
        fingers.rotation.x=mix(fingers.rotation.x,listening>.01?-.139:-.678,strength)
     }
   }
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

   if(velvet&&s<0&&lamp){
     const raise=ease(lamp*1.316);
     // Wrist follows the turned grip, the lamp head pivots independently.
     axis.set(0,-.189,-1).normalize();
     raised.copy(hand.quaternion);orient(hand,axis,tmp.set(1,.065,.121));
     hand.quaternion.slerpQuaternions(raised,hand.quaternion,raise);
     fingers.rotation.x=mix(fingers.rotation.x,-1.171,raise);
     thumb.rotation.y+=.18*raise;
     handle.position.set(0,-.813,.79).multiply(hand.scale).applyQuaternion(hand.quaternion).add(hand.position);
     torch.scale.setScalar(ease(lamp*2.18));handle.scale.copy(torch.scale);
     torch.position.copy(handle.position).addScaledVector(tmp.set(0,1.024,.797),handle.scale.x);
     if(h.aim42){
       spot.copy(h.aim42).sub(p.position).applyAxisAngle(up,-p.rotation.y).multiplyScalar(1/S).sub(torch.position).normalize()
     }else spot.set(.114,-.357,1).normalize();
     torch.quaternion.setFromUnitVectors(tmp.set(0,0,1),spot)
   }
   if(velvet&&s===1){
     if(quiet42){
       hand.quaternion.slerp(tiltQ,quiet42);
       fingers.rotation.x=mix(fingers.rotation.x,-1.683,quiet42);
       thumb.rotation.y-=.257*quiet42
     }
     usherFinger.rotation.x=mix(fingers.rotation.x,.078,quiet42)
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
 return {obj:p,S,pose,heel,eye24,hand39,lamp42,ray42,pel,ch,neck,limbs,sh}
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
     // Low quilt at the foot of the veranda bed is below shoulder height.
     const m=k&&o.z1>6089&&o.z1<6092&&o.x1>6002&&o.x1<6005?4:R;
     block(o.x1-6000-m,o.x2-6000+m,o.z1-6000-m,o.z2-6000+m)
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
 if(h.num===28)return [
  {style:'palace',name:'Ticket cabinet',x:-73,y:0,z:16.8,angle:0},
  {style:'thunder',name:'Thunder chest',x:-114,y:0,z:-20.5,angle:pi},
  {style:'orange',name:'Marmalade press',x:13,y:0,z:-62.5,angle:0},
  {style:'domino',name:'Games cabinet',x:142.5,y:0,z:101,angle:-pi/2},
  {style:'cinema',name:'Reel locker',x:-42,y:52,z:117.4,angle:pi},
  {style:'organ',name:'Organ cupboard',x:31.5,y:52,z:-85,angle:-pi/2},
  {style:'paper',name:'Puppet chest',x:-62,y:104,z:16.5,angle:0}
 ];
 if(h.num===26)return [
  {style:'flight',name:'Flight locker',x:32,y:0,z:90,angle:-pi/2},
  {style:'wireless',name:'Music cabinet',x:-126,y:0,z:20.6,angle:0},
  {style:'sort',name:'Airmail sorter',x:140.5,y:0,z:76,angle:-pi/2},
  {style:'seed',name:'Seed cupboard',x:140.5,y:0,z:-76,angle:-pi/2},
  {style:'kite',name:'Kite chest',x:-103,y:52,z:20.8,angle:0},
  {style:'prop',name:'Parts locker',x:140,y:52,z:64,angle:-pi/2}
 ];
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
   palace:[0x761332,0x48182d,0x2d1124,0xcb9142,0xa51e3a,0x542d39,0x9e5644],
   thunder:[0x265060,0x142537,0x1d2539,0x487784,0x355367,0x2a3845,0x526a76],
   orange:[0x8c4227,0x692a23,0x44202a,0xebbc78,0xf7d598,0x6e402e,0xa7643b],
   domino:[0x15635c,0x532339,0x34192e,0x9d542e,0x27776d,0x542939,0x854145],
   cinema:[0x1e303e,0x141d2f,0x0f1826,0xa8633a,0x28535d,0x25393c,0x475c63],
   organ:[0x492443,0x30182f,0x22162b,0xac633c,0x834450,0x4c253b,0x785345],
   paper:[0x2a626a,0x23424f,0x222b43,0xe5ac54,0x3d8a89,0x345357,0x658789],
   flight:[0x2c5680,0x73351f,0x3b2531,0xd0914c,0x1e4b69,0x563328,0x985739],
   wireless:[0x964c29,0x522231,0x37182b,0xdb883f,0x85402d,0x472327,0x80412b],
   sort:[0xe55344,0x1d3e63,0x19223c,0xffdf9e,0x265b85,0x5d4335,0xbb7e4e],
   seed:[0x237960,0x114d46,0x123737,0x91c681,0xc6dc8a,0x294938,0x97603c],
   kite:[0x5ba8c4,0x235389,0x16253f,0xffedc9,0xffc15d,0x314571,0x6889aa],
   prop:[0x234461,0x2d6e8e,0x182a43,0x8ac3d9,0x446b8e,0x1a374b,0x426178],
   pit:[0x224e5f,0xb63733,0x182b3a,0x34677a,0xc5423c,0x324853,0x4c5e60],
   hall:[0xad582d,0x6d3121,0x46261c,0xc88243,0x126a5e,0x73422e,0xb36d3e],
   lounge:[0x814129,0x4a2921,0x341f23,0xb2653f,0xb26937,0x513027,0x804c30],
   stars:[0x224e66,0x212440,0x161e33,0x42758b,0x2e596e,0x28364a,0x595574],
   bedroom:[0xe78976,0x993f51,0x6f3146,0xffc68b,0x448f8a,0x844349,0xc27b62],
   kitchen:[0x3ca393,0x116b64,0x154042,0xa3d9b9,0xffdda4,0x2e6361,0x5a8983]
 }[style];
 const pit=style==='pit',hall=style==='hall',radio=style==='lounge',star=style==='stars',toys=style==='bedroom',kitchen=style==='kitchen';
 const airmail=h.num===26,flight=style==='flight',wire=style==='wireless',sort=style==='sort',seed=style==='seed',kite=style==='kite',prop=style==='prop';
 const palace=h.num===28,boxOffice=style==='palace',foley=style==='thunder',jam=style==='orange',
   tiles=style==='domino',reels=style==='cinema',organ=style==='organ',paper=style==='paper';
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
   if(palace){
     deboss(a,5.38,4.133,8.527,boxOffice||organ?panel:trim);
     B(a,5.38,5.18,3.67,8.06,.103,boxOffice?shade:paint);
     if(boxOffice){
       // Scalloped ticket stub, lit marquee corners and fluted art deco fan.
       for(let i=-2;i<=2;i++){
         const q=.239*i;
         B(a+Math.sin(q)*2.67,5.87+Math.cos(q)*2.67-1.78,5.271,.226,2.44,.065,brass).rotation.z=-q
       }
       F(a,5.597,5.364,.696,.113,brass);F(a,5.597,5.467,.376,.121,cream);
       B(a,3.477,5.336,2.773,1.83,.088,0xf2b66d);
       for(let t of axes){
         F(a+t*1.386,3.477,5.408,.317,.086,shade);
         B(a+t*.813,3.477,5.394,.071,1.77,.053,trim)
       }
       gem(a,3.477,5.423,.735,red)
     }else if(foley){
       // The sliding thunder board's cloud, little lightning flash and two trim pots.
       for(let t=-1;t<=1;t++)F(a+1.001*t,7.622-.526*abs(t),5.277+.054*(t+1),t?.748:1.021,.118,t?ivory:cream);
       for(let t of axes){
         B(a+t*.229,5.312+t*.709,5.326,.363,2.132,.089,shine).rotation.z=-.642;
         F(a+t*.894,2.444,5.326,.659,.201,silver);
         F(a+t*.894,2.444,5.536,.488,.31,shade);
         B(a+t*.894,2.68,5.723,.094,.392,.091,cream).rotation.z=.24*t
       }
       B(a,5.311,5.406,1.663,.305,.076,shine)
     }else if(jam){
       // Orange slices, painted beneath the old pantry varnish.
       for(let t of axes){
         const q=5.37+t*1.925;
         F(a,q,5.302,1.49,.129,0xf98e23);F(a,q,5.392,1.246,.067,cream);F(a,q,5.463,1.099,.086,0xffb232);
         for(let i=0;i<3;i++)B(a,q,5.523+i*.026,.074,2.258,.03,cream).rotation.z=pi*i/3;
         ballAt(a+v*.697,q+1.38,5.424,.715,.246,.112,0x62914e).rotation.z=.462*v
       }
     }else if(tiles){
       B(a,5.378,5.319,3.148,6.62,.174,cream,.069);
       B(a,5.379,5.432,3,.172,.085,brass);
       for(let t of axes){
         const p=5.38+1.669*t;
         if(t!==v)F(a,p,5.46,.276,.105,red);
         for(let i of axes)for(let j of axes)if(i===j||t===1)F(a+.74*i,p+.75*j,5.46,.276,.105,ink)
       }
     }else if(reels){
       for(let t of axes){
         const q=5.385+t*2.05;
         F(a,q,5.312,1.749,.151,shade);
         F(a,q,5.414,1.612,.118,t===v?brass:silver);
         for(let i=0;i<5;i++)F(a+.975*cos(tau*i/5),q+.975*sin(tau*i/5),5.493,.417,.069,ink);
         F(a,q,5.517,.398,.167,t===v?red:trim)
       }
     }else if(organ){
       for(let j=-2;j<3;j++){
         const height=7.627-(2+j*v)*.812;
         D(a+j*.676,1.655+.5*height,5.27,.285,height,brass);
         B(a+j*.676,2.911,5.54,.384,.331,.08,shade);
         B(a+j*.676,3.142,5.59,.409,.134,.079,shine)
       }
     }else{
       // Two of Nell's Paper Fox hand puppets.
       gem(a,5.33,5.296,2.553,cream);
       for(let t of axes){
         gem(a+t*.956,6.443,5.382,.947,t===v?red:0xd66a32);
         B(a+t*.534,5.299,5.403,.184,.466,.123,ink).rotation.z=t*.18;
         gem(a,5.345+t*2.845,5.367,.566,brass)
       }
       gem(a,4.349,5.388,.589,ink)
     }
   }else if(airmail){
     // No. 26 keeps the old roller hardware, with joinery of its own.
     if(flight){
       deboss(a,5.39,4.19,8.574,paint);
       B(a,5.343,5.184,1.11,8.272,.096,trim);
       for(const y0 of [2.02,8.654]){
          B(a,y0,5.27,1.46,1.626,.172,brass,.113);
          B(a,y0-.068,5.383,.98,1.121,.113,trim);
          F(a,y0+.238,5.486,.224,.134,shine)
       }
       F(a,5.33,5.239,1.36,.167,cream);F(a,5.33,5.339,1.02,.089,blue);
       F(a,5.33,5.404,.56,.092,red)
     }else if(wire){
       deboss(a,5.36,4.112,8.57,shade);
       for(let i=-3;i<=3;i++)B(a+.464*i,5.366,5.232,.224,7.93-.41*i*i,.177,panel,.074);
       for(let j of axes){B(a,5.364+3.953*j,5.291,2.146,.147,.083,brass);gem(a,5.364+3.401*j,5.376,.471,brass)}
     }else if(sort){
       for(let j=0;j<4;j++){
         const oy=2.255+j*2.084;
         deboss(a,oy,4.123,1.96,j%2?paint:blue);
         B(a,oy,5.197,3.544,1.54,.123,shade);
         for(let i=0;i<2+(j+(v>0?1:0))%3;i++){
           const t=oy-.62+i*.235;
           B(a,t,5.301,3.12+i*.068,.21,.213,[cream,coral,ivory,aqua][i]);
           B(a+v*.623,t,5.426,.58,.164,.08,i%2?blue:red)
         }
       }
     }else if(seed){
       deboss(a,5.389,4.114,8.614,panel);
       B(a,5.389,5.193,3.546,7.929,.113,paint);
       B(a,4.814,5.301,.134,5.954,.073,shine);
       for(let i=0;i<5;i++)gem(a+(i%2?1:-1)*.7,i*.87+2.73,5.36,1.017,i%2?mint:panel).scale.y*=.58;
       for(let i=0;i<5;i++)F(a+.663*sin(i*tau/5),7.568+.663*cos(i*tau/5),5.356,.465,.117,cream);
       F(a,7.57,5.461,.524,.15,brass)
     }else if(kite){
       deboss(a,5.369,4.119,8.541,paint);
       gem(a,6.83,5.234,2.359,panel);
       for(let i of axes){gem(a+.698*i,6.83,5.301,1.024,i===v?red:aqua);gem(a,6.83+.7*i,5.31,1.002,i===v?brass:blue)}
       for(let i=0;i<4;i++)B(a+.27*(i%2?1:-1),4.833-.841*i,5.266,.118,1.046,.072,cream).rotation.z=i%2?.568:-.568;
       gem(a,2.199,5.331,.866,brass)
     }else{
       for(let i=0;i<2;i++){
          const q=3.322+i*4.211;
          deboss(a,q,4.111,4.077,panel);
          F(a,q,5.232,1.554,.186,ink);F(a,q,5.346,1.34,.1,blue);
          B(a,q,5.453,.49,2.506,.17,cream,.097).rotation.z=(i?1:-1)*.763*v;
          F(a,q,5.557,.477,.215,red)
       }
     }
   }else if(radio){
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
 if(palace){
   if(boxOffice||paper){
     for(let n=-7;n<=7;n++)F(n*1.194,12.412,5.491,.291,.171,n%2||boxOffice?ivory:brass)
   }else if(foley||organ){
     for(let s of axes)for(let i=0;i<10;i++)B(s*(.489+i*.854),12.393,5.496,.332,.234+.586*(.5+.5*cos(i*1.32)),.119,i%2?shine:cream)
   }else if(reels){
     B(0,12.401,5.466,18.251,.919,.054,shade);
     for(let j=-7;j<=7;j++){
       B(j*1.175,12.401,5.513,.947,.532,.061,j===3?red:cream);
       for(let t of axes)B(j*1.175,12.401+t*.376,5.514,.349,.097,.046,ivory)
     }
   }else{
     gem(0,12.415,5.467,.669,cream);
     for(let s of axes)for(let j=0;j<5;j++){
       gem(s*(1.636+j*1.706),12.414,5.442,.478,j%2?shine:jam?teal:cream)
     }
   }
 }else if(airmail){
   if(wire){
      B(0,12.395,5.451,13.244,.972,.086,ink);
      for(let i=-10;i<=10;i++){
        B(i*.616,12.391,5.509,.566,.91,.083,cream);
        if(![2,6].includes((i+10)%7))B(i*.616+.308,12.573,5.571,.29,.57,.093,ink)
      }
      for(let s of axes){
        F(7.89*s,12.189,5.556,.331,.124,brass);
        B(7.89*s+.236,12.481,5.609,.148,.966,.117,brass)
      }
   }else if(sort||prop){
      B(0,12.398,5.442,17.941,.774,.082,cream);
      for(let j=-11;j<=11;j++)B(j*.75,12.398,5.512,.362,.774,.064,prop?j%2?brass:ink:j%2?red:blue).rotation.z=-.477
   }else{
      for(let s of axes)for(let j=0;j<3;j++)B(s*(1.52+2.28-j*.58),12.737-.322*j,5.493,5.41-j*1.16,.187,.087,cream);
      F(0,12.412,5.524,.687,.183,brass);F(0,12.412,5.665,.499,.143,flight?red:trim);
      gem(0,12.419,5.788,.413,cream)
   }
 }else if(pit){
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
     if(palace){
       if(jam||foley){
         for(let k=-1;k<=1;k++){
           const z=-.655+k*2.254;
           D(x,f+1.048,z,.934,2.101,jam?[0xef7627,0x932539,0xf9ad31][(j+1+k)%3]:panel);
           D(x,f+2.214,z,.818,.327,jam?cream:silver);
           D(x,f+1.05,z,.956,.948,jam?cream:shade);
           B(x-side*.94,f+1.044,z,.079,.273,.76,jam?paint:brass)
         }
       }else if(organ||reels||tiles){
         for(let k=-1;k<=1;k++){
           const z=-.66+k*2.338;
           if(reels){
             D(x,f+1.117,z,1.08,1.828,k?shade:c).rotation.z=pi/2;
             for(let t of axes)D(x+t*.943,f+1.117,z,1.119,.131,k?silver:brass).rotation.z=pi/2;
             D(x-side*1.042,f+1.117,z,.335,.096,ink).rotation.z=pi/2
           }else if(organ){
             D(x,f+1.02,z,.876,2.034,trim);
             D(x,f+2.074,z,.977,.21,ivory);D(x,f+.319,z,.895,.251,brass)
           }else for(let t of axes){
             const u=z+t*.52;
             B(x,f+1.019,u,1.86,2.039,.955,t===side?cream:ink);
             for(let n of axes)B(x-.973*side,f+1.019+n*.527,u,.076,.354,.354,t===side?ink:cream)
           }
         }
       }else{
         for(let t of axes){
           let z=-.677+t*1.773;
           for(let n=0;n<4;n++)B(x,f+.291+n*.594,z,2.113,.568,3.277,[c,ivory,panel,cream][n]);
           B(x-side*1.086,f+1.185,z+.624,.071,2.371,.412,boxOffice?red:brass)
         }
       }
     }else if(seed){
       for(let k=-1;k<=1;k++){
         let z=-.67+k*2.398;
         cyl(g,x,f+.854,z,.916,1.704,0xbe6236,16,.729);
         D(x,f+1.699,z,1.026,.383,0xf59a57);D(x,f+1.908,z,.871,.052,0x513027);
         if(k===j-1)for(let t of axes)ballAt(x,f+2.184,z+t*.239,.197,.546,.238,panel).rotation.x=.754*t
       }
     }else if(flight&&j===0){
       for(let t of axes){
         let z=-.678+t*1.711;
         ballAt(x,f+1.241,z,1.069,1.317,1.243,copper);
         D(x,f+.236,z,1.029,.458,trim);
         B(x-.9*side,f+1.21,z,.216,.31,1.57,trim);
         for(let m of axes){
           const q=z+m*.49;
           D(x-.91*side,f+1.213,q,.531,.289,brass).rotation.z=pi/2;
           D(x-1.07*side,f+1.213,q,.415,.11,blue).rotation.z=pi/2;
           B(x-1.15*side,f+1.344,q+.09,.06,.091,.368,ivory)
         }
       }
     }else if(sort||flight){
       for(let t of axes){
         let z=-.678+t*1.711;
         B(x,f+1.062,z,2.21,2.131,3.283,flight?copper:0xdeae71,.083);
         B(x-side*1.112,f+1.1,z,.063,2.118,.227,flight?brass:cream);
         B(x-side*1.127,f+1.114,z,.078,.211,3.262,cream);
         B(x-side*1.138,f+1.609,z+.979,.068,.676,.925,ivory);
         B(x-side*1.183,f+1.688,z+1.191,.066,.351,.269,c)
       }
     }else if(prop){
       for(let t=-1;t<=1;t++){
         const z=-.691+t*2.381;
         for(const [r,u,w,C]of [[1.103,.841,.021,ink],[.641,.169,.528,silver],[.32,.19,.64,paint]]){
           D(x-side*w,f+1.117,z,r,u,C).rotation.z=pi/2
         }
       }
     }else if(kite){
       for(let t=-1;t<=1;t++)for(let [u,z]of [[.691,.556],[.691,-.556],[1.701,0]]){
          const q=-.8+t*2.202+z;
          D(x,f+u,q,.546,2.216,t%2?c:cream).rotation.z=pi/2;
          D(x-side*1.115,f+u,q,.291,.072,shade).rotation.z=pi/2
       }
     }else if(toys&&j===0&&side===-1){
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
      }else if(wire){
       for(let i=0;i<6;i++){
         let a=1.756-i*1.052,k=[c,teal,red,ink,aqua,cream][i],b=f+1.242+.145*(i%2);
         B(x,b,a,2.04,(b-f)*2,.933,k);
         for(let s of axes)B(x-side*1.036,b+s*.83,a,.041,.077,.78,brass);
         B(x-side*1.047,b+.144,a,.065,.79,.685,ivory);
         B(x-side*1.099,b+.181,a+.063,.04,.51,.082,ink);
         B(x-side*1.099,b-.079,a-.054,.041,.179,.309,ink)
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
 if(airmail){
   // Chalk outline of a paper aeroplane, tucked inside.
   for(let t of axes){
     B(.36,3.73+t*.552,-4.62,3.288,.095,.066,cream).rotation.z=-t*.342;
     B(-.779,3.73+t*.544,-4.621,1.385,.101,.07,cream).rotation.z=-t*.871
   }
   B(.69,3.719,-4.621,2.505,.094,.067,cream);
   for(let j=0;j<4;j++)B(-1.14-j*.762,3.73-.102*j*j,-4.61,.494,.088,.074,cream).rotation.z=.231*j
 }
 if(palace){
   // Little flipbook. The three chalk actors hold their marks while the
   // fourth appears to move from panel to panel. In the attic it holds the strings.
   for(let i=0;i<3;i++){
      const a=-2.83+i*1.879,u=2.67;
      F(a,u+1.93,-4.574,.38,.052,cream);B(a,u+.978,-4.554,.648,1.04,.048,cream);
      for(let t of axes){
        B(a+t*.274,u+.258,-4.523,.225,.779,.036,cream).rotation.z=t*.298;
        B(a+t*.535,u+1.126,-4.512,.191,.813,.048,cream).rotation.z=t*.652
      }
   }
   const [x0,y0,j,q,l,r,m,n]={
      palace:[2.81,3.25,0,0,-.568,.568,-.298,.298],
      thunder:[2.81,3.25,.12,.234,-.71,2.59,-.343,.52],
      orange:[2.94,3.18,.645,-.224,-.631,-.335,-1.22,-.523],
      domino:[2.9,4.36,.32,-.39,-1.38,1.49,-.42,.92],
      cinema:[2.64,6.628,2.23,.03,-.291,1.839,-.44,.727],
      organ:[.099,6.983,pi,.238,-.707,.873,-.368,.368],
      paper:[-.947,6.771,0,.259,-1.376,1.376,-.226,.226]
   }[style];
   const mark=0x0c0816;
   const X=(x,y)=>x0+x*cos(j)-y*sin(j),Y=(x,y)=>y0+x*sin(j)+y*cos(j);
   const place=(x,y,w,h,a,z=-4.631)=>B(X(x,y),Y(x,y),z,w,h,.025,mark).rotation.z=j+a;
   place(0,.392,.67,1,0);
   F(X(-.36*sin(q),1.418),Y(-.36*sin(q),1.418),-4.648,.412,.043,mark);
   for(let t of axes){
     const arm=t<0?l:r,leg=t<0?m:n;
     place(t*.203+.496*sin(arm),.739-.496*cos(arm),.183,1.063,arm,-4.615);
     place(t*.143+.383*sin(leg),-.015-.383*cos(leg),.215,.854,leg,-4.6)
   }
   if(paper){
      B(x0,7.291,-4.585,5.395,.157,.036,brass);
      for(let i=-1;i<=1;i++){
        const x=x0+i*1.879;
        B(x,6.132,-4.622,.052,2.312,.021,brass);
        for(let t of axes)B(x+t*.59,5.501,-4.626,.039,3.109,.023,brass)
      }
   }
   B(-.26,2.391,-4.622,8.047,.096,.07,cream)
 }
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
   for(const actor of [b,b.other44])if(actor?.enabled&&abs(actor.p.y-c.y)<23&&hypot(actor.p.x-c.lip.x,actor.p.z-c.lip.z)<=radius)
     (actor.localHear44||actor.hear)(h.world(c.lip.x,c.lip.y,c.lip.z),kind==='slam'?1.35:.62,'shutter');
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

// No. 26 has a rear switchback. Treat the two sloped flights and the
// intermediate landing as one reversible path, including when search aborts.
function pilotNav41(h){
 const H=52,R=5.16;
 const steps=[V(-35,0,-73),V(-28,0,-73),V(15,26,-73),V(24,26,-73),V(24,26,-94),V(15,26,-94),V(-28,52,-94),V(-35,52,-94)];
 const W=149,D=125,N=W*D,xx=i=>2*(i%W)-149,zz=i=>2*Math.floor(i/W)-123.625;
 const nav=[[],[]],open=[new Uint8Array(N),new Uint8Array(N)],ends=[steps[0],steps[7]];
 const vx=x=>(x+149)/2,vz=z=>(z+123.625)/2;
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
   for(let d of h.slides39||[])if(d.y===y){
     const x=d.side?d.x:d.park,z=d.side?d.park:d.z;
     const dx=(d.side?.64:d.full*.5)+R,dz=(d.side?d.full*.5:.64)+R;
     block(x-dx,x+dx,z-dz,z+dz)
   }
   // The lower run and its upper neighbour both limit standing room.
   // Block the whole well except at the two mouths.
   block(-28.92-R,35.92+R,-104.17-R,-62.83+R);
   for(let j=0;j<D;j++)for(let i=0;i<W;i++)if(i<3||i>W-3||j<3||j>D-4)walk[i+W*j]=2;
   let n=0;
   const root=vx(-35)+W*Math.round(vz(ends[k].z));
   todo[n++]=root;walk[root]=1;
   for(let j=0;j<n;j++)for(let m=0;m<4;m++){
     const t=todo[j]+nbr[m];
     if(!walk[t]){walk[t]=1;todo[n++]=t}
   }
 }
 function floor(x,z,y){
   if(x>=-28.1&&x<=35&&z>=-103.25&&z<=-63.75){
      return 26+clamp((15-x)/43,0,1)*(z<-83.5?26:-26)
   }
   return y>=H-.5?H:0
 }
 function flight(p,slack=7.5){
   // Searches can reverse between the last nav cell and the first tread.
   if(p.x>=-35&&p.x< -28){
      if(abs(p.z+73)<.01&&abs(p.y)<.05)return {u:(p.x+35)/7,v:V(p.x,0,-73)};
      if(abs(p.z+94)<.01&&abs(p.y-52)<.05)return {u:7-(p.x+35)/7,v:V(p.x,52,-94)}
   }
   if(p.x< -28||p.x>35||p.z< -103.2||p.z> -63.8||abs(p.y-floor(p.x,p.z,p.y))>slack)return null;
   let u;
   if(abs(p.x-24)<.01&&p.z>=-94&&p.z<=-73)u=3+(-73-p.z)/21;
   else if(p.x<=15)u=p.z<-83.5?5+(15-p.x)/43:1+(p.x+28)/43;
   else if(p.z> -77)u=2+clamp((p.x-15)/9,0,1);
   else if(p.z< -90)u=5-clamp((p.x-15)/9,0,1);
   else u=3+(-73-p.z)/21;
   const i=Math.floor(u),a=steps[i],b=steps[i+1];
   return {u,v:V(mix(a.x,b.x,u-i),mix(a.y,b.y,u-i),mix(a.z,b.z,u-i))}
 }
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
   if(x>=-35&&x<=24.01&&(abs(z+73)<.01||abs(z+94)<.01||abs(x-24)<.01&&z>=-94&&z<=-73)){
     if(abs(y-floor(x,z,y))<.11)return true
   }
   let p={x,z};return line(p,p,y>=H-.5?1:0)
 }
 function clear(a,b){
   if(!free(a.x,a.z,a.y)||!free(b.x,b.z,b.y))return false;
   if(a.y!==b.y||a.y===26){
     const A=flight(a),B=flight(b);return !!A&&!!B&&max(A.u,B.u)<=Math.floor(min(A.u,B.u))+1
   }
   return line(a,b,a.y>=H-.5?1:0)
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
   const ramp=flight(p);
   if(ramp)return ramp.v;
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
     if(a.y!==b.y||c.y!==b.y||b.y===26||b.x>=-35.01&&b.x<=-28&&b.z<=-72&&b.z>=-95){result.push(b);continue}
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
   const out=[],goal=nearest(b),from=flight(a,.4),to=flight(goal,.4);
   const s=a.y>=H-.5?1:0,t=goal.y>=H-.5?1:0;
   if(!from&&!to&&s===t)route(a,goal,s,out);
   else{
     if(!from)route(a,ends[s],s,out);
     const u=from?from.u:s*7,v=to?to.u:t*7,d=u<v?1:-1;
     for(let j=d===1?Math.floor(u)+1:Math.ceil(u)-1;d*(v-j)>=-.00001;j+=d)out.push(steps[j].clone());
     if(to&&abs(v-u)>.00001&&abs(v-Math.round(v))>.00001)out.push(goal);
     if(!to)route(ends[t],goal,t,out)
   }
   return corners(a,out)
 }
 return {path,floor,free,nearest,clear}
}

// A model-railway crossing with a wind-up warning bell. It lives by the
// mail train and works even before Finch has a fuse for the lounge radio.
function crossing41(h){
 const x=69.5,y=.15,z=63,g=new T.Group(),live=h.live;
 const D=0x152a43,S=0x226791,G=0xf6ae34,R=0xdb4031,I=0xfff4d1,L=0x783726;
 const put=(p,u,v,w,a,b,d,k)=>cube(p,u,v,w,a,b,d,k);
 const disk=(p,u,v,w,r,d,k)=>{let o=cyl(p,u,v,w,r,d,k,24);o.rotation.z=pi/2;return o};
 const attach=(group,u,v,w)=>{const a=batch(group);a.position.set(x+u,y+v,z+w);live.add(a);return a};
 h.shade(x,y+.01,z,4.1,3.26,.53);h.box(x,y+1.165,z,2.2,2.33,1.63);
 roundBox(g,0,.18,0,2.63,.36,2.09,D,.108);
 roundBox(g,0,.78,0,2.22,1.1,1.63,S,.094);
 put(g,0,1.31,0,2.27,.09,1.68,I);
 disk(g,-1.101,.81,0,.412,.15,D);disk(g,-1.19,.81,0,.326,.082,G);
 for(let s of [-1,1]){
   put(g,.61,1.88,.578*s,.175,1.22,.162,G);
   for(let i=0;i<4;i++)put(g,-.72+.42*i,.756,.819*s,.18,.64,.041,I).rotation.z=.5
 }
 cyl(g,.61,2.14,0,.229,.69,L,18);
 cyl(g,.61,2.42,0,.736,.59,G,28,.38);
 cyl(g,.61,2.166,0,.782,.108,L,28);
 cyl(g,.61,2.216,0,.807,.095,G,28);
 cyl(g,.61,2.78,0,.26,.175,D,20);
 cyl(g,.61,2.9,0,.127,.143,G,16);
 put(g,.12,2.88,.69,.135,3.09,.135,D);
 for(let f of [-1,1]){
   const m=group(g,.13+f*.071,4.096,.69);m.rotation.x=f*.58;
   put(m,0,0,0,.109,.341,1.979,I);
   for(let j of [-1,1])put(m,-.007,0,j*.78,.12,.349,.334,R)
 }
 const mast=attach(g,0,0,0),wheel=new T.Group();
 put(wheel,-.08,0,0,.14,.137,1.07,L);
 for(let s of [-1,1])disk(wheel,-.114,0,s*.46,.193,.159,G);
 const key=attach(wheel,-1.241,.81,0);
 const gong=new T.Group();
 put(gong,0,.537,0,.096,1.15,.103,L);
 disk(gong,0,1.068,0,.172,.373,R);
 const striker=attach(gong,-.656,1.36,0);
 const flag=new T.Group();
 disk(flag,0,0,0,.291,.117,0xffd949);
 disk(flag,-.087,0,0,.212,.127,0xff4834);
 const light=attach(flag,-.008,3.292,.693);
 let until=-100,hit=-100,cool=0;
 const spot=h.world(x,1.7,z);
 function ring41(gain){
   if(!soundOn||!audioCtx||audioCtx.state!=='running'||gain<.003)return;
   const ctx=audioCtx;
   for(const [f,len,amp] of [[1390,.49,.088],[3540,.081,.021],[185,.091,.07]]){
     const o=ctx.createOscillator(),a=ctx.createGain(),t=ctx.currentTime;
     o.frequency.value=f;a.gain.setValueAtTime(.0001,t);a.gain.exponentialRampToValueAtTime(amp*gain,t+.003);
     a.gain.exponentialRampToValueAtTime(.0001,t+len);o.connect(a);a.connect(ctx.destination);o.start(t);o.stop(t+len+.02)
   }
 }
 const ready=()=>time>=cool&&!hide18.grab;
 const wind=()=>{
   if(!ready())return;
   until=time+4.25;cool=until+12;hit=0;
   h.toast('Crossing bell','Four seconds. Get clear of the train!');
   sfx('button')
 };
 h.action(x,1,z,'Wind the crossing bell',wind,4.45,ready);
 h.crossing41={wind,ready};
 h.tick((dt,t,a)=>{
   const near=a.y<39&&a.z>0&&a.x> -61;
   mast.visible=striker.visible=key.visible=near;
   const age=t-until;
   if(age>=hit*.32&&hit>=0&&hit<5){
     if(hit===0)h.bell39?.hear(spot,4.3,'train');
     const d=player.distanceTo(spot);
     ring41(.88*max(.05,1-d/181)**2);hit++
   }
   if(!near){light.visible=false;return}
   key.rotation.x=age<0?age*3.74:0;
   striker.rotation.z=age>=0&&age<1.6?-.53*max(0,cos(19.635*age)):-.031;
   light.visible=age<1.55&&(age<0?cos(age*10)>.01:cos(age*19.635)>.01)
 });
}

// The Marlow cinema has two independent stairways separated by a walk
// through the dress circle. Either flight can be interrupted at any point.
function velvetNav42(h){
 const H=52,R=5.16;
 const flights=[
   [V(-23,0,-1),V(-30,0,-1),V(-114,52,-1),V(-121,52,-1)],
   [V(2,52,2),V(2,52,9),V(2,104,93),V(2,104,100)]
 ];
 const floorId=y=>y>=103.52?2:y>=51.52?1:0;
 const W=149,D=125,N=W*D,xx=i=>2*(i%W)-149,zz=i=>2*Math.floor(i/W)-123.625;
 const nav=[[],[],[]],open=nav.map(()=>new Uint8Array(N)),ends=[flights[0][0],flights[0][3],flights[1][3]];
 const vx=x=>(x+149)/2,vz=z=>(z+123.625)/2;
 const nbr=[-1,1,-W,W,1-W,1+W,-1+W,-1-W];
 const todo=new Int32Array(N),trace=new Int32Array(N),cost=new Float32Array(N),est=new Float32Array(N),place=new Int32Array(N);
 // Rasterise an adult's swept footprint. Empty spots within inaccessible toy
 // pockets are excluded by the flood from each landing. Keep box extents for
 // exact line sweeps during path smoothing and interrupts.
 for(const k of [0,1,2]){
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
   for(let d of h.slides39||[])if(d.y===y){
     const x=d.side?d.x:d.park,z=d.side?d.park:d.z;
     const dx=(d.side?.64:d.full*.5)+R,dz=(d.side?d.full*.5:.64)+R;
     block(x-dx,x+dx,z-dz,z+dz)
   }

   if(k<2)block(-114-R,-30+R,-11-R,9+R);
   if(k>0)block(-8-R,12+R,9-R,93+R);
   // Leave room for hanging laundry, the foyer columns, the sconces
   // and Nell's fragile biscuit cinema even after its towers crumble.
   if(k===0){
     block(-4-R,24+R,-75.36-R,-71+R);
     block(73.2-R,86.8+R,-99.8-R,-88.64+R);
     block(103.85-R,108.2+R,80.91-R,85.16+R);
     block(39.82-R,44.93+R,18.75-R,23.88+R);
     block(39.82-R,44.93+R,82.12-R,87.25+R)
   }
   if(k===1){
     block(33.5-R,37+R,-43.73-R,-40.27+R);
     block(-53.6,-42.4,93.4,104.6);
     block(81.5-R,94+R,-71.5-R,-63+R);
     block(-150,-84+R,-125,-31+R);
     block(-150,-66+R,35-R,103+R)
   }
   if(k===2){block(-150,150,-125,9+R);block(24-R,150,9,125)}
   for(let j=0;j<D;j++)for(let i=0;i<W;i++)if(i<3||i>W-3||j<3||j>D-4)walk[i+W*j]=2;
   let n=0;
   const root=Math.round(vx(ends[k].x))+W*Math.round(vz(ends[k].z));
   todo[n++]=root;walk[root]=1;
   for(let j=0;j<n;j++)for(let m=0;m<4;m++){
     const t=todo[j]+nbr[m];
     if(!walk[t]){walk[t]=1;todo[n++]=t}
   }
 }

 // Include the short flat approach at both ends of the treads. This makes a
 // reversal immediately before the first step return by the same mouth.
 function flight(p,slack=7.5){
   for(let i=0;i<2;i++){
     const side=i?abs(p.x-2):abs(p.z+1),along=i?p.z-9:-30-p.x;
     if(along<=-7||along>=91||side>9.9)continue;
     if((along<0||along>84)&&side>.00001)continue;
     const d=clamp(along/84,0,1),y=H*(i+d);
     if(abs(y-p.y)>slack)continue;
     const u=along<0?1+along/7:along>84?2+(along-84)/7:1+d;
     return {i,u,v:i?V(2,y,p.z):V(p.x,y,-1)}
   }
   return null
 }
 function floor(x,z,y){
   const on=flight({x,z,y});
   return on?on.v.y:floorId(y)*H
 }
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
   const p={x,z,y},q=flight(p,.05);
   if(q&&abs(q.v.x-x)+abs(q.v.z-z)<.001)return true;
   return abs(y-floorId(y)*H)<.01&&line(p,p,floorId(y))
 }
 function clear(a,b){
   if(!free(a.x,a.z,a.y)||!free(b.x,b.z,b.y))return false;
   const A=flight(a),B=flight(b);
   if(A||B)return !!A&&!!B&&A.i===B.i&&max(A.u,B.u)<=Math.floor(min(A.u,B.u))+1;
   return a.y===b.y&&line(a,b,floorId(a.y))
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
   const ramp=flight(p);
   if(ramp)return ramp.v;
   const k=floorId(p.y),q=V(p.x,k*H,p.z);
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
     if(a.y!==b.y||c.y!==b.y||flight(a,.05)||flight(b,.05)||flight(c,.05)){result.push(b);continue}
     const L=hypot(a.x-b.x,a.z-b.z),D=hypot(c.x-b.x,c.z-b.z);
     let r=min(8,.42*L,.42*D),done=false;
     while(r>=1.35){
       const u=r/L,v=r/D,left=(a.x-b.x)*u,lz=(a.z-b.z)*u,right=(c.x-b.x)*v,rz=(c.z-b.z)*v;
       const span=r>=4.5?4:2,k=floorId(b.y);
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
   const out=[],goal=nearest(b),from=flight(a,.4),to=flight(goal,.4);
   // Even sectors are floors, odd ones are flights. A mid-chase change of
   // floor may require a walk across the middle landing in either direction.
   const start=from?2*from.i+1:2*floorId(a.y);
   const end=to?2*to.i+1:2*floorId(goal.y);
   const step=start<end?1:-1;
   let at=a;
   for(let j=start;;j+=step){
     const k=j>>1;
     if(j%2===0){
       const dest=j===end?goal:step>0?flights[k][0]:flights[k-1][3];
       route(at,dest,k,out);
       if(at.distanceToSquared(dest)>.001&&(!out.length||out[out.length-1].distanceToSquared(dest)>.001))return [];
       at=dest
     }else{
       const rise=flights[k];
       const u=j===start?from.u:step>0?0:3,v=j===end?to.u:step>0?3:0,d=u<v?1:-1;
       for(let t=d===1?Math.floor(u)+1:Math.ceil(u)-1;d*(v-t)>=-.0000001;t+=d)out.push(rise[t].clone());
       if(j===end&&abs(v-u)>.0000001&&abs(v-Math.round(v))>.0000001)out.push(goal);
       at=step>0?rise[3]:rise[0]
     }
     if(j===end)break
   }
   return corners(a,out)
 }
 // The same centerline is used for perception, approach and travel.
 function stair45(p){
   const f=flight(p,3.7);
   if(!f)return null;
   const axis=flights[f.i];
   return {index:f.i,foot:axis[1],top:axis[2],u:clamp(f.u-1,0,1),at:f.v}
 }
 // Include the two waiting spaces beyond each flight for crowd
 // avoidance only. A footstep in the hallway is still hallway evidence.
 function landing45(p){
   const step=stair45(p);
   if(step)return step;
   for(let i=0;i<flights.length;i++){
     const [,foot,top]=flights[i];
     const end=p.y===foot.y?foot:p.y===top.y?top:null;
     if(!end)continue;
     const edge=(end===foot?1:-1)*(i?end.z-p.z:p.x-end.x);
     if(edge>=0&&edge<19&&abs(i?p.x-end.x:p.z-end.z)<10)return {index:i,foot,top}
   }
   return null
 }
 return {path,floor,free,nearest,clear,stair45,landing45}
}

// A pool of lamplight on the actual architecture. Sample a cone against the
// same boxes that stop a sight line, including moving doors and shutters.
// Use one transparent draw for the spot and the dust-lit air, no shadow pass.
function lantern42(parent,rig,b){
 const g=new T.BufferGeometry(),N=28,bands=[.005,.24,.54,.83,.93,1],K=N*bands.length;
 const pos=new T.BufferAttribute(new Float32Array((K+2*N)*3),3);
 const rgb=new T.BufferAttribute(new Float32Array((K+2*N)*3),3);
 const ix=new T.BufferAttribute(new Uint16Array(K*6),1);
 g.setAttribute('position',pos);g.setAttribute('color',rgb);g.setIndex(ix);
 // A side-on ray crosses less dust at the edges of the cone. Fade
 // those edges, retaining a hot core when looking into the lens.
 const norm=new T.BufferAttribute(new Float32Array((K+2*N)*3),3);
 g.setAttribute('radial',norm);
 const m=new T.ShaderMaterial({
   uniforms:{strength:{value:0}},vertexColors:true,transparent:true,
   depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,
   vertexShader:`
     attribute vec3 radial;
     varying vec3 ink,axis,sight;
     void main(){
       vec4 world=modelMatrix*vec4(position,1.);
       sight=cameraPosition-world.xyz;
       ink=color;axis=radial;
       gl_Position=projectionMatrix*viewMatrix*world;
     }`,
   fragmentShader:`
     varying vec3 ink,axis,sight;
     uniform float strength;
     void main(){
       float edge=abs(dot(normalize(sight),axis));
       float path=dot(axis,axis)<.25 ? 1. : .13+1.05*smoothstep(.0,.54,edge);
       gl_FragColor=vec4(ink*path,strength);
     }`
 });
 const lamp=new T.Mesh(g,m);parent.add(lamp);lamp.frustumCulled=false;lamp.visible=false;
 const O=V(),light=V(),dx=V(),dy=V(),D=V(),v=V(),w=V(),clip=V(),test=V(),beam=new T.Ray();
 const angles=Array.from({length:N},(_,j)=>[cos(tau*j/N),sin(tau*j/N)]);
 const near=[],len=new Float32Array(K),power=[.53,.45,.38,.31,.43,.008];
 const spread=.173,limit=92;
 let active=false;
 // A physical cone and a separate clear eye line are BOTH required for a catch.
 function shines(a){
   if(!active||b.lamp42<.62)return false;
   v.copy(a);v.y+=hide18.play?.42:1.08;
   D.subVectors(v,O);
   const d=D.dot(light);
   if(d<0||d>limit||D.lengthSq()>d*d+(d*spread+.47)**2)return false;
   return clearLine(w.set(O.x+6000,O.y,O.z+6000),test.set(v.x+6000,v.y,v.z+6000))
 }
 function draw(energy){
   lamp.visible=active=energy>.015;
   if(!active)return;
   rig.lamp42(O);rig.ray42(light);light.normalize();
   if(!Number.isFinite(light.x+O.y)||light.lengthSq()<.99){lamp.visible=active=false;return}
   w.set(O.x+6000,O.y,O.z+6000);
   // Reject even a short beam when the arm goes round a corner before
   // the head. Both endpoints must be on the same side of the wall.
   rig.eye24(test);test.x+=6000;test.z+=6000;
   if(!clearLine(test,w)){lamp.visible=active=false;return}
   dx.crossVectors(light,up).normalize();dy.crossVectors(dx,light);
   m.uniforms.strength.value=energy;
   v.copy(w).addScaledVector(light,limit);
   const pad=limit*spread+1,l=min(v.x,w.x)-pad,r=max(v.x,w.x)+pad,
    lo=min(v.y,w.y)-pad,hi=max(v.y,w.y)+pad,s=min(v.z,w.z)-pad,t=max(v.z,w.z)+pad;
   near.length=0;
   for(const o of laneWalls17)if(o.x1<r&&o.x2>l&&o.y1<hi&&o.y2>lo&&o.z1<t&&o.z2>s)near.push(o.box);
   let idx=0;
   function tri(a,c,d){
     // Never stretch the spot across a drop, chair back or open doorway.
     if(max(len[a],len[c],len[d])-min(len[a],len[c],len[d])>2+len[a]*.18)return;
     ix.setXYZ(idx,a,c,d);idx+=3
   }
   for(let j=0;j<N;j++){
     const q=(j+1)%N;
     const [u,f]=angles[j];
     v.copy(dx).multiplyScalar(u).addScaledVector(dy,f);
     for(let i=0;i<bands.length;i++){
       const k=i*N+j;
       D.copy(light).addScaledVector(v,bands[i]*spread).normalize();
       beam.set(w,D);
       let d=limit*limit;
       for(const box of near)if(beam.intersectBox(box,clip))d=min(d,clip.distanceToSquared(w));
       d=len[k]=sqrt(d);
       const gain=power[i]*clamp((limit-d)/15,0,1)*clamp(d/6,0,1);
       test.copy(O).addScaledVector(D,d-.23);
       pos.setXYZ(k,test.x,test.y,test.z);rgb.setXYZ(k,gain,.739*gain,.389*gain)
     }
     const a=K+j,c=a+N;
     test.copy(O).addScaledVector(v,.347);
     pos.setXYZ(a,test.x,test.y,test.z);rgb.setXYZ(a,.304,.224,.135);
     norm.setXYZ(a,v.x-.173*light.x,v.y-.173*light.y,v.z-.173*light.z);
     norm.setXYZ(c,v.x-.173*light.x,v.y-.173*light.y,v.z-.173*light.z);
     test.copy(O).addScaledVector(D,max(.12,len[K-N+j]-.27));
     pos.setXYZ(c,test.x,test.y,test.z);rgb.setXYZ(c,.06,.045,.027);
     ix.setXYZ(idx,a,c,K+q);ix.setXYZ(idx+3,K+q,c,K+N+q);idx+=6;
   }
   for(let j=0;j<N;j++){
     const q=(j+1)%N;
     for(let i=0;i<bands.length-1;i++){
       const a=i*N+j,c=i*N+q;
       tri(a,c,a+N);tri(c,c+N,a+N)
     }
   }
   g.setDrawRange(0,idx);ix.needsUpdate=norm.needsUpdate=pos.needsUpdate=rgb.needsUpdate=true
 }
 return {draw,shines,O,light}
}

// Finch Lane. Sweep a 162 cm adult plus hat, shoulder room and stride.
// All points are lane-local. A single connected surface includes the two
// raised porches, their stairs and the dropped kerbs. Replanning at any
// fraction of a stride uses exactly the same surface as a planned trip.
function laneNav43(){
 const R=5.16,H=29.6,W=319,D=147,N=W*D;
 const xx=i=>3*(i%W)-477,zz=i=>3*Math.floor(i/W)-186;
 const vx=x=>(x+477)/3,vz=z=>(z+186)/3;
 const wall=[],walk=new Uint8Array(N);
 const nbr=[-1,1,-W,W,1-W,1+W,-1+W,-1-W];
 const todo=new Int32Array(N),trace=new Int32Array(N),cost=new Float32Array(N),est=new Float32Array(N),place=new Int32Array(N);

 function block(a,b,c,d){
   if(a>462||b< -462||c>245||d< -177)return;
   wall.push({a,b,c,d});
   let l=max(0,Math.ceil(vx(a))),r=min(W,Math.floor(vx(b))+1);
   for(let j=max(0,Math.ceil(vz(c)));j<=min(D-1,vz(d));j++)walk.fill(2,j*W+l,j*W+r)
 }
 // The porches are floors here. Their undersides, toy forts and hiding
 // spots stay reachable to toys only. Test everything above each deck.
 for(const o of laneWalls17){
   const a=o.x1-6000,b=o.x2-6000,c=o.z1-6000,d=o.z2-6000;
   const deck=(a>=-401&&b<=-315&&d<=-148&&c>=-176)?5.81:
     (a>=-48&&b<=48&&c>=141.9&&d<=199)?14.6:0;
   if(o.y2<=deck+.85||o.y1>=deck+H||o.flight10)continue;
   block(a-R,b+R,c-R,d+R)
 }
 // Stay on public paths and front approaches. Keep the whole Home plot
 // off limits, including the garden, plus the garages and greenhouse.
 block(-500,-461,-300,300);block(460,500,-300,300);
 block(-500,500,-300,-169);block(-500,500,244,300);
 block(-500,-386,-190,-93);block(-205,500,-190,-92);
 block(-386,-378,-190,-134);block(-378,-367,-158,-134);
 // Bell's return path joins the driveway behind a strip of grass. Keep
 // the lawn intact and leave the middle of the steps clear of railing.
 block(-346,-205,-190,-158);block(-347,-305,-158,-135);
 block(-345,-303,-124,-91);block(-386,-368,-123,-92);
 block(-500,-358,116,300);block(-500,-372,94,116);
 block(-358,-352,156,300);block(-332,-269,156,300);
 block(-331,-276,94,156);block(-279,-199,157,300);
 block(-215,-41,94,300);block(-27,155,94,139);
 block(-27,155,139,149);block(-44,-39,144,300);
 // The velvet runner is just over nine units wide. Stay on its slope.
 block(-43,-37.95,115,147);block(-29.55,-25,115,147);
 block(39,155,149,300);block(-42,40,190,300);
 // Keep off the swing arcs, play structure, tree roots and culvert.
 block(193,260,153,203);block(267,311,122,206);
 block(352,379,-70,70);
 // Crossing is via the actual curb cuts at the zebra crossings and
 // driveways. The street itself stays available during a chase.
 for(const side of [-1,1]){
   let left=-470;
   for(let [x,w] of [[-349,7],side<0?[-258,40]:[-242,21],[0,7],[316,7],[478,0]]){
     block(left,x-w,side<0?-68.99:55.79,side<0?-55.79:68.99);
     left=x+w
   }
 }
 let n=0;
 const root=vx(0)+W*vz(0);
 todo[n++]=root;walk[root]=1;
 for(let j=0;j<n;j++)for(let m=0;m<4;m++){
   const t=todo[j]+nbr[m];
   if(walk[t]===0){walk[t]=1;todo[n++]=t}
 }
 function floor(x,z){
   const s=abs(z);
   if(s<69)return -2.2+2.27*clamp((s-55.8)/13.2,0,1);
   if(s<=93)return .07;
   if(z<0){
     if(x< -305){
       // Same two eased rises and flat tread as steps25.level.
       const a=clamp((s-139.15)/4.32,0,1),b=clamp((s-146.29)/4.32,0,1);
       return .194+2.808*(a*a*(3-2*a)+b*b*(3-2*b))
     }
     return .14
   }
   if(x< -305)return z>=174.9?.24:.09;
   if(x< -150)return x>=-254&&x<=-230&&z>101?.24:.09;
   if(x<50){
     const t=clamp((z-118)/24,0,1);
     return .07+14.53*t+.063*min(1,t*8,(1-t)*8)
   }
   return 0
 }
 function line(a,b){
   const x=a.x,z=a.z,px=b.x,pz=b.z,dx=px-x,dz=pz-z;
   const left=min(x,px),right=max(x,px),lo=min(z,pz),hi=max(z,pz);
   for(let o of wall){
     if(o.a>right||o.b<left||o.c>hi||o.d<lo)continue;
     if(!dx||!dz)return false;
     const enter=max((dx>0?o.a-x:o.b-x)/dx,(dz>0?o.c-z:o.d-z)/dz);
     const exit=min((dx>0?o.b-x:o.a-x)/dx,(dz>0?o.d-z:o.c-z)/dz);
     if(enter<=exit)return false
   }
   return true
 }

 function closest(p,needSight=false){
   const x=clamp(Math.round(vx(p.x)),1,W-2),z=clamp(Math.round(vz(p.z)),1,D-2);
   let id=-1,tol=Infinity,pt={x:0,z:0};
   const inspect=i=>{
     if(walk[i]!==1)return;
     const dx=p.x-xx(i),dz=p.z-zz(i),d=dx*dx+dz*dz;
     if(d>=tol)return;
     if(needSight){pt.x=p.x-dx;pt.z=p.z-dz;if(!line(p,pt))return}
     tol=d;id=i
   };
   for(let r=0;r<=14;r++){
     const l=max(1,x-r),u=min(W-2,x+r),i=z-r,j=z+r;
     for(let a=l;a<=u;a++){if(i>=0)inspect(i*W+a);if(j<D)inspect(j*W+a)}
     for(let b=max(1,i+1);b<=min(D-2,j-1);b++){inspect(b*W+l);inspect(b*W+u)}
     if(id>=0&&tol<=(r*3+1)**2)return id
   }
   if(id<0&&!needSight)for(let i=0;i<N;i++)inspect(i);
   return id
 }

 function nearest(p){
   if(line(p,p)&&closest(p,true)>=0)return V(p.x,floor(p.x,p.z),p.z);
   const i=closest(p),x=xx(i),z=zz(i);return V(x,floor(x,z),z)
 }
 // A* with a reusable indexed heap. Diagonals never squeeze between
 // obstructed cells. The final continuous segments ignore grid directions.
 function route(a,b,out){
   if((a.x-b.x)**2+(a.z-b.z)**2<.001)return;
   if(line(a,b)){out.push(b);return}
   const start=closest(a,true),goal=closest(b,true);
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
   while(n>0&&!line(at,b)){
     let q=V(0,0,0),i=n-1;
     for(;i>=0;i--){
       q.set(xx(todo[i]),0,zz(todo[i]));
       if(!line(at,q))break
     }
     const j=i+1;
     if(j>=n)return;
     q.set(xx(todo[j]),0,zz(todo[j]));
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
     const L=hypot(a.x-b.x,a.z-b.z),D=hypot(c.x-b.x,c.z-b.z);
     let r=min(8,.42*L,.42*D),done=false;
     while(r>=1.35){
       const u=r/L,v=r/D,left=(a.x-b.x)*u,lz=(a.z-b.z)*u,right=(c.x-b.x)*v,rz=(c.z-b.z)*v;
       const span=r>=4.5?4:2;
       const n=result.length;
       for(let i=0;i<=span;i++){
         const t=i/span,p=(1-t)**2,q=t*t;
         const point=V(b.x+p*left+q*right,b.y,b.z+p*lz+q*rz);
         if(i&&!line(result[result.length-1],point)){result.length=n;break}
         result.push(point)
       }
       if(result.length>n){done=true;break}
       r*=.54
     }
     if(!done)result.push(b)
   }
   result.push(path[path.length-1]);return result
 }


 // Split continuous, swept segments at each change of grade. Never
 // interpolate from a porch all the way to the street in one sloping line.
 const grades=[-150.61,-149.53,-147.37,-146.29,-143.47,-142.39,-140.23,-139.15,-93,-69,-55.8,55.8,69,93,101,118,121,139,142,174.9];
 function path(a,b,num){
   const goal=nearest(b),raw=[],out=[];
   route(a,goal,raw);
   if(!raw.length)return out;
   let prev=a;
   for(const q of corners(a,raw)){
     const dz=q.z-prev.z;
     for(let j=0;j<grades.length;j++){
       const z=grades[dz>0?j:grades.length-1-j];
       if((z-prev.z)*(z-q.z)>=0)continue;
       const x=prev.x+(q.x-prev.x)*(z-prev.z)/dz;
       if(z< -93&&x>=-305||z===101&&(x< -270||x> -214)||
          z>=118&&z<=142&&(x< -42||x> -24)||z>142&&(x< -358||x> -325))continue;
       out.push(V(x,floor(x,z),z))
     }
     q.y=floor(q.x,q.z);out.push(q);prev=q
   }
   return out
 }
 function free(x,z){const p={x,z};return line(p,p)&&closest(p,true)>=0}
 return {path,nearest,floor,free,clear:line}
}

// Local to Finch Lane. Each outing has a small reason to go downstairs,
// a distraction out on the street, and one last thing before going in.
// Preserve the order. In particular, the Gazette is beside the steps,
// the postbox opens on the pavement, and June needs a clear view of the sky.
function errands43(num,round=0){
 const stop=(job,duration,x,y,z,u,v,w)=>({job,duration,at:V(x,y,z),face:V(u,v,w)}),late=round%2===1;
 if(num===25){
  const headlines=stop('gazette',6.9,-372,.194,-130,-386,4,-139),
        dynamo=stop('inspect',4.9,-262,.136,-154,-263,15,-180.4),
        crumbs=stop('sweep',6.4,-373,5.81,-164.2,-372,5.81,-151),
        broom=stop('sweep',5.6,-357,.194,-115,-342,.194,-105),
        tea=stop('tea',4.8,-359,5.81,-158,-342,22,-96),
        wait=stop('inspect',4.9,-304,.07,-85,-342,24,82);
  return late?[crumbs,broom,wait,dynamo,tea]:[headlines,dynamo,wait,crumbs]
 }
 if(num===26){
  const crossing=stop('inspect',3.8,-342,.07,82,-304,24,-85),
        letter=stop('dispatch',5.8,-364,.07,92,-364,19.98,100.45),
        runway=stop('timepiece',3.8,-244,.24,146,-242,16,186),
        weather=stop('glass',7.4,-164,.07,82,-313,66,-88),
        bird=stop('glass',6.8,-342,.086,119,-114,61,14),
        time=stop('timepiece',3.5,-342,.086,119,-364,18,100),
        tea=stop('tea',4.7,-342,.24,179.53,-359,19,85);
  return late?[bird,runway,weather,tea]:[time,letter,crossing,weather,runway,tea]
 }
 const bird=stop('paperBird',7.5,11.25,14.6,155,5,44,90),
       queue=stop('tickets',5.3,17,14.6,172,3,30,152),
       sweep=stop('sweep',5.8,17,14.6,172,3,14.6,152),
       ivy=stop('inspect',4.2,67,.07,82,68,8,104),
       foot=stop('inspect',4.2,-33.75,.07,101,-18,5,100),
       check=stop('tickets',5.7,-149,.07,83,-231,27,101),
       tea=stop('tea',4.7,20,14.6,155,-12,31,55);
 return late?[sweep,check,foot,bird]:[queue,bird,ivy,foot,tea]
}

// One small record per front door, measured in seconds of active play.
// No invisible rigs in unloaded houses and no wall-clock catch-up on resume.
const residents43=[25,26,28];
let street43=null;
const onPlot43=a=>a.y< -5.2||a.z< -93&&abs(a.x)<156;
// Three invitations. Each reservation is a single record shared by both
// properties and the street. Off-screen times are active game seconds.
const hosts44=[25,28,26],incoming44=n=>({25:26,26:28,28:25})[n];
const travel44={26:{25:35.996105,28:52.275868},25:{26:32.889899,28:56.425346},28:{25:55.115533,26:54.383399}};
const indoors44=q=>q.phase==='arrive'||q.phase==='stay'||q.phase==='farewell'||q.phase==='depart';
const visiting44=num=>stats.company44?.visitor===num&&indoors44(stats.company44);
function newDay44(){
 stats.company44={index:0,wait:105,phase:'free',host:0,visitor:0,clock:0,beat:0};
}
function stepVisit44(q,phase){
 q.phase=phase;q.clock=0;q.seats=null;dirty=true;
 if(phase==='arrive')q.beat=0;
 if(phase==='returning'){
   const s=stats.out43[q.visitor];
   s.span=travel44[q.host][q.visitor];s.age=0
 }
}
function endTrip44(num,s){
 const q=stats.company44;
 if(q?.visitor===num&&q.phase==='going'){
    stepVisit44(q,'arrive');s.age=0;return
 }
 if(q?.visitor===num&&q.phase==='returning'){
   q.index=(q.index+1)%3;q.host=q.visitor=0;q.wait=44;stepVisit44(q,'free')
 }
 return43(num,s)
}
function appointments44(dt){
 const q=stats.company44,bag=stats.out43;
 if(q.phase==='free'){
   if(!canVisit46()||(q.wait-=dt)>0)return;
   q.host=hosts44[q.index];q.visitor=incoming44(q.host);stepVisit44(q,'prepare')
 }
 const h=bag[q.host],g=bag[q.visitor];
 if(!h.away&&!h.exit)h.left=max(h.left,29);
 if(q.phase==='prepare'&&!g.away&&!g.exit){
    if(h.away||h.entry||h.exit||g.entry)g.left=max(4,g.left);
    else g.left=0
 }
 // No ghost agents. Outside the property, allow walking time between
 // rooms. Snapshots are kept only for the currently occupied scene.
 if(indoors44(q)&&home26?.num!==q.host){
   q.clock+=dt;
   if(q.phase==='stay'){
     const plan=social44(q.host),beat=plan[q.beat];
     const walk=q.beat===0?5:q.beat===1?(q.host===25?17:11):2;
     if(q.clock>walk+beat.duration){
       if(q.beat===plan.length-1)stepVisit44(q,'farewell');
       else {q.beat++;q.clock=0;q.seats=null}
     }
   }else if(q.clock>=(q.phase==='farewell'?(q.host===25?18:12):4.6)){
      stepVisit44(q,q.phase==='arrive'?'stay':q.phase==='depart'?'returning':'depart')
   }
 }
}
function clocks43(){
 if(!stats.out43){
   stats.out43={};
   for(const num of residents43){
     const here=home26?.num===num;
     stats.out43[num]={away:false,age:0,round:0,entry:0,exit:0,
       left:here?69:num===25?3:num===26?14.37:35,span:num===25?59.583:num===26?82.608:78.908}
   }
 }
 if(!stats.company44)newDay44();
 return stats.out43
}
function leave43(s){
 s.away=true;s.age=s.exit=s.entry=0;dirty=true;
 const q=stats.company44;
 if(q?.phase==='prepare'&&stats.out43[q.visitor]===s&&!stats.out43[q.host].away&&!stats.out43[q.host].entry&&!stats.out43[q.host].exit){
   stepVisit44(q,'going');s.span=travel44[q.visitor][q.host]
 }
}
function return43(num,s){
 s.round++;s.span=(num===25?[59.583,62.123]:num===26?[82.608,71.618]:[78.908,75.305])[s.round%2];s.away=false;s.age=s.exit=0;s.entry=4.6;
 s.left=(num===25?69:num===26?96:114)+[9,0,24,14,33][(s.round*3+num)%5];
 dirty=true
}
function clock43(dt){
 if(race13||!stats.out43||waiting18||humansMode18()==='off')return;
 clocks43();appointments44(dt);mailClock48(dt);
 for(const num of residents43){
   const s=stats.out43[num];
   if(s.away){
     if(!street43&&!visiting44(num)&&(s.age+=dt)>=s.span)endTrip44(num,s)
   }else{
     s.entry=max(0,s.entry-dt);
     if(s.wake46>0)s.wake46=max(0,s.wake46-dt);
     if(!bedHour46(num))s.round46=false;
     // Finish a committed crossing or appointment, but no new errands at night.
     if(!s.exit&&evening46(num)&&!(stats.company44.phase==='prepare'&&stats.company44.visitor===num)){
        s.left=max(8+num%5*5,s.left);continue
     }
     s.left=max(0,s.left-dt);
     if(!s.left&&home26?.num!==num){
        // Let an unfinished departure finish behind the door.
        s.exit+=dt;
        if(s.exit>=4.6)leave43(s)
     }
   }
 }
 if(time-lastSave>12)dirty=true
}
// The outdoor clock and its route use the same metric. Interruptions stop
// the watch. On a reload, evaluate just one point of the current leg.
// Company uses exactly the same feet, sidewalk grades and interruption
// clock as solo errands. Only the two ends and the stops change.
function entry44(num,caller=false){
 const [x,y,z,sign]=num===25?[-357,5.81,-175.53,-1]:num===26?[-342,.23,189.53,1]:[0,14.6,196.9,1];
 // The visitor stands close enough to knock and reach the real latch.
 return {sign,porch:V(x-(caller&&num!==28?1.6:0),y,z-sign*(caller?7.4:10)),
         back:V(x,y,z+sign*(num===28?14:23.6))}
}
function scoreVisit44(from,to,nav){
 const outward=({26:25,25:28,28:26})[from]===to;
 const num=outward?from:to,stops=[];
 function stop(x,z,job,dx=0,dz=0,duration=0){
   const at=V(x,nav.floor(x,z),z);
   stops.push({at,job,face:V(x+dx,at.y,z+dz),duration})
 }
 // Use the west crossing between the two front paths. June and the
 // Captain stay on the park side. No through traffic at number 27.
 if(from===28)stop(-33.75,81,num===28?'tickets':'inspect',-42,5,1.94);
 if(from===25||to===25){
   const s=from===25?1:-1;
   if(num===26)stop(-349,-s*81,'timepiece',-6,s*28,1.81);
   else stop(-349,-s*81,'inspect',-21,s*25,1.12);
   stop(-349,s*81)
 }else if(from===26)stop(-342,81,'inspect',39,-8,1.29);
 else stop(-342,81);
 if(to===28)stop(-33.75,81);
 // Bell taps twice, Finch gives a quick double and an afterthought,
 // June leaves an uncomfortable silence between her two knocks.
 const beats=!outward?null:num===25?[.53,.88]:num===26?[.54,.78,1.37]:[.63,1.82];
 return Object.assign(score43(num,0,nav,{from,to,stops,beats}),{from,to,beats})
}
function score43(num,round,nav,trip=null){
 const {porch,back,sign}=entry44(trip?.from??num);
 let pos=trip?.origin||porch,span=0,yaw=sign===1?pi:0;
 const legs=[],rate=trip?.origin?17.55:num===25?17.13:num===26?16.15:13.82;
 const aim=(p,q)=>atan2(q.x-p.x,q.z-p.z);
 function add(d,kind,q=pos,a=yaw,job=null){
   const len=pos.distanceTo(q);
   legs.push({p:pos,q,len,yaw,a,start:span,d,kind,job});
   span+=d;pos=q;yaw=a
 }
 function turn(a){
   const change=abs(delta(a-yaw));
   if(change>.18)add(.11+change/(num===28?2.9:3.89),'turn',pos,a)
 }
 function travel(dest){
   const path=nav.path(pos,dest,num);
   for(let i=0;i<path.length;i++){
     const q=path[i],len=q.distanceTo(pos);
     if(len<.008)continue;
     const angle=aim(pos,q);
     if(!i||abs(delta(angle-yaw))>1.24)turn(angle);
     const slope=abs(q.y-pos.y)/len;
     const pace=rate*(slope>.22?.71:1)*(.99+.047*sin(span+.37*num));
     add(len/pace,'walk',q,angle)
   }
 }
 if(!trip?.origin){
   pos=back;
   add(.92,'open');
   add(2.48,'out',porch);
   add(.84,'close')
 }
 for(const job of trip?.stops||errands43(num,round)){
   travel(job.at);
   if(!job.job)continue;
   turn(aim(pos,job.face));
   add(job.duration,'work',pos,aim(pos,job.face),job)
 }
 if(!trip?.origin){
   const end=trip?entry44(trip.to,true):{porch,back};
   travel(end.porch);turn(aim(pos,end.back));
   if(trip?.beats)add(trip.beats[trip.beats.length-1]+1.92,'knock');
   add(.92,'open');add(2.48,'in',end.back);add(.84,'close')
 }
 for(let i=0;i<legs.length;i++)if(legs[i].kind==='walk'){
   legs[i].slowIn=legs[i-1]?.kind!=='walk';legs[i].slowOut=legs[i+1]?.kind!=='walk'
 }
 return {legs,span}
}
function* neighbors43(){
 if(race13)return;
 const nav=laneNav43(),list=[],a=V(),bag=clocks43();
 yield;
 const manager=street43={list,nav,lead:null,reset(){
   for(const b of list)b.interrupt();
   manager.lead=null
 },hear(v,n,k){
   for(const b of list)if(!manager.lead||!manager.lead.stage||manager.lead===b)b.hear(v,n,k)
 }};
 // One resident owns the chase, bearing and capture at a time. A bystander
 // keeps their appointment. No shared evidence or remote alert.
 for(const num of [...residents43,48]){
    const post48=num===48,scores=[];
    for(let i=0;i<2;i++){scores.push(post48?postRound48(i,nav):score43(num,i,nav));yield}
    if(post48){
       const mail=stats.mail48??={age:0,round:0,span:scores[0].span,away:mailHours48()};
       mail.spans=scores.map(q=>q.span);
       if(!mailHours48()){mail.away=false;mail.age=mail.round=0;mail.span=mail.spans[0]}
    }
    const s=post48?stats.mail48:bag[num],span=scores[s.round%2].span;
    const visitCache={},trip44=()=>{
       const q=stats.company44;
       if(q.visitor!==num||q.phase!=='going'&&q.phase!=='returning')return null;
       const outward=q.phase==='going';
       return visitCache[q.phase]??=scoreVisit44(outward?num:q.host,outward?q.host:num,nav)
    };
    const length44=trip44()?.span||span;
    if(s.away)s.age=length44*clamp(s.age/s.span,0,1);
    s.span=length44;
    const h={num,live:laneRoot17,pilot41:num===26,doors39:{holes:[]},targets:[],world:L17,
       trip44,lane43:manager,post48,front43:laneDoors43[num],scores,nav,interval42:0,
       tick:f=>h.cb=f,get:()=>false,toast:(title,desc)=>toast(title,desc,5,3.2)};
    yield* resident39(h);
    const b=h.bell39;b.num=num;b.step43=h.cb;b.s=s;b.scores=scores;
    list.push(b);yield
 }
 // This greeting is possible only when their errands overlap. A player
 // who draws one of them away can cause them to miss each other entirely.
 let waveAt=-10,paired=false;
 const eyeA=V(),eyeB=V();
 function across(dt,t){
    const [bell,finch]=list;
    const facing=bell.enabled&&finch.enabled&&bell.mode==='work'&&finch.mode==='work'&&
       bell.job==='inspect'&&finch.job==='inspect'&&bell.work>.21&&finch.work>.21&&
       bell.p.z> -90&&finch.p.z<88;
    if(!paired&&facing){
       paired=true;
       if(clearLine(eyeA.set(6000+bell.p.x,24,6000+bell.p.z),eyeB.set(6000+finch.p.x,24,6000+finch.p.z)))waveAt=t
    }else if(!facing)paired=false;
    for(const b of [bell,finch]){
       const u=t-waveAt-(b===bell?0:.64);
       const k=facing?clamp(min(u*2.8,(2.21-u)*2.6),0,1):0;
       b.wave=mix(b.wave,k*k*(3-2*k),1-Math.exp(-15*dt));b.hello43=u
    }
 }
 manager.tick=(dt,t,x,y,z)=>{
   a.set(x,y,z);across(dt,t);
   const mode=humansMode18(),old=manager.lead;
   let focus=null,nearest=Infinity;
   if(mode==='on'&&!onPlot43(a)){
     for(const b of list){
        if(!b.s.away||b.num!==48&&(visiting44(b.num)||b.s.age<4.24||b.s.span-b.s.age<4.24))continue;
        const d=b.p.distanceTo(a)-(old===b?9:0);
        if(b.stage||b.grab){focus=b;break}
        if(d<nearest&&d<169){focus=b;nearest=d}
     }
   }
   if(old!==focus){
     if(old?.stage)old.interrupt();
     if(!focus&&old)old.clear43();
     manager.lead=focus
   }
   // Evaluate the active encounter last, so a recessed doorway or another
   // person's torch can never clear the player's current indicator.
   for(const b of list)if(b!==focus)b.step43(dt,t,a);
   if(focus)focus.step43(dt,t,a)
 };
 laneSteps17.push(manager.tick)
}
// One front door, cupboard lock, capture and HUD. The actors share the
// host's actual walkable geometry, but keep separate senses and memories.
function* pair44(h){
 const base=h.tick,visitor=incoming44(h.num);
 const duo=h.duo44={home:h,actions:social44(h.num),lead:null,post:null,again:0,stage:'',block:0};
 const other=Object.assign(Object.create(h),{num:visitor,pilot41:visitor===26,isGuest44:true,targets:[],tick:f=>duo.next=f});
 h.tick=f=>duo.first=f;
 yield* resident39(h);
 h.tick=base;
 const host=duo.host=h.bell39;
 yield* resident39(other);
 const guest=duo.guest=h.guest44=other.bell39;
 host.other44=guest;guest.other44=host;
 const savedHear=host.localHear44=host.hear,interrupt=host.interrupt,detach=host.detach;
 host.hear=(...args)=>{savedHear(...args);if(guest.enabled&&args[2]!=='feet')guest.hear(...args)};
 host.interrupt=()=>{duo.post=null;duo.inspector=null;interrupt();guest.interrupt();duo.lead=null;cues44(null)};
 host.detach=()=>{detach();guest.detach();cues44(null)};
 const q=stats.company44,s=stats.out43[visitor];
 duo.q=q;
 let knock=false,was=false,joined=false,past=-1;
 const beats=visitor===25?[.53,.88]:visitor===26?[.54,.78,1.37]:[.63,1.82];
 const priority=b=>b.grab?5000:b.mode==='reach'||b.mode==='feel'?4000:b.mode==='holdframe'?3300:b.mode==='release'?2150:
    (b.stage===2?2600:b.stage===4?1800:b.stage===1?1200:b.seen?700:0)-min(500,b.dist)+(duo.lead===b?7:0);
 function exchange(dt,t){
   // A brief call-out carries the last confirmed sighting. The listener
   // covers another approach and must actually spot the toy to grab it.
   if(hide18.grab||t<hide18.safe||t<h.interval42){duo.post=null;return}
   const signal=duo.post;
   if(signal&&t>=signal.due){
     duo.post=null;
     signal.listener.reply44(signal.at,signal.source)
   }
   if(t<duo.again||duo.post)return;
   const caller=host.stage===2&&host.seen&&(!(guest.stage===2&&guest.seen)||host.dist<=guest.dist)?host:guest.stage===2&&guest.seen?guest:null;
   if(!caller)return;
   const listener=caller.other44,gap=caller.p.distanceTo(listener.p);
   if(gap>132||abs(caller.p.y-listener.p.y)>54||listener.stage===3)return;
   if(listener.stage===2&&listener.dist<caller.dist)return;
   duo.post={at:caller.last44.clone(),source:caller.p.clone(),listener,due:t+.56+gap*.0028};
   duo.again=t+7.5
 }
 h.tick((dt,t,a)=>{
   const on=humansMode18(),here=q.host===h.num,active=on!=='off'&&here&&indoors44(q);
   const eta=s.span-s.age,soon=here&&q.phase==='going'&&eta<9;
   const busy=host.stage||guest.stage||t<h.interval42||hide18.grab;
   if(soon&&on!=='off'){
     const elapsed=4.24+beats[beats.length-1]+1.92-eta;
     if(elapsed>0&&!knock){
       knock=true;
       if(!busy&&a.z>=-126)toast(visitor===26?'Tap tap… tap':visitor===25?'Two quick knocks':'A knock… then another',guest.rig.obj.name+' is at the door.',4,3.1)
     }
     if(a.z>=-126)for(const u of beats)if(elapsed>=u&&past<u&&elapsed-u<.12)host.knock44(a);
     past=elapsed
   }else {past=-1;knock=false}
   if(guest.grab&&on!=='on'){guest.grab=false;relax18();host.box44(t)}
   if(!active&&was){
     guest.end44();host.end44();duo.post=null;duo.inspector=null;
     joined=false;duo.lead=null;duo.block=0
   }
   const start=active&&!was;
   duo.active=active;duo.soon=soon;was=active;
   const beat=duo.actions[q.beat]||duo.actions[0];
   if(start){
     guest.join44(q.seats?.g,beat.guest);
     if(q.seats?.h)host.restore44(q.seats.h);
     if(q.phase==='stay'&&!q.seats&&!busy)host.restore44([...beat.host.at.toArray(),atan2(beat.host.face.x-beat.host.at.x,beat.host.face.z-beat.host.at.z)]);
     duo.again=t+1;duo.post=null
   }
   if(duo.stage!==q.phase||duo.index!==q.beat||busy){
     duo.stage=q.phase;duo.index=q.beat;duo.block=0;joined=false
   }
   duo.block+=dt;
   const halt=busy||t<h.interval42;
   duo.pause=halt;
   duo.beat=soon?duo.actions[0]:beat;
   duo.go=on!=='off'&&(soon||active);
   duo.first(dt,t,a);
   if(active||guest.enabled)duo.next(dt,t,a);
   if(active){
     if((q.phase==='arrive'||q.phase==='depart')){
       if((q.clock+=dt)>=4.6){
         h.front43.set(0);
         if(q.phase==='arrive')stepVisit44(q,'stay');
         else {stepVisit44(q,'returning');guest.end44()}
       }
     }else{
       if(on==='on'&&a.z>=-126)exchange(dt,t);
       if(!halt&&!host.stage&&!guest.stage){
         if(q.phase==='stay'&&host.ready44&&guest.ready44){
           if(!joined){joined=true;host.work=guest.work=0}
           if((q.clock+=dt)>=beat.duration){
             if(q.beat===duo.actions.length-1)stepVisit44(q,'farewell');
             else {q.beat++;q.clock=0;q.seats=null;dirty=true}
           }
         }else if(q.phase==='farewell'&&guest.ready44)stepVisit44(q,'depart')
       }
     }
     if(indoors44(q)){
       const st=q.seats??={h:[],g:[]};
       host.snapshot44(st.h);guest.snapshot44(st.g)
     }
   }else duo.post=null;
   if(on==='on'&&host.enabled&&a.z>=-126){
      const two=active&&guest.enabled&&q.phase!=='arrive'&&q.phase!=='depart';
      const lead=duo.lead=two&&!host.boxed44&&priority(guest)>priority(host)?guest:host;
      if(frozen18())toyPose18(lead.grab,dt);
      if(h.cases40?.viewing)hero.visible=false;
      lead.hud44(t,a);
      if(two)cues44(host,guest,lead,a,t);else cues44(null)
   }else{
      if(on==='on'&&host.enabled)host.hud44(t,a);
      cues44(null)
   }
 })
}
// A Pocket Sky • one little handmade device gets passed along the lane.
// Only the three handoffs are saved. A dropped thread or an interrupted
// paper flight can always be tried again on the next visit.
function post46(h){
 if(race13||h.court||![25,26,28].includes(h.num))return;
 const stage=h.num===25?0:h.num===26?1:2;
 const done=()=>stats.post46||0,ready=()=>nightPost46()&&done()===stage;
 const group46=()=>new T.Group(),root=group(h.live);
 const amber=0xffb534,ink=0x16273d,skyBlue=0x31c6ce,red=0xe34552,ivory=0xffebbf,honey=0xc57839;
 const gold=flat(0xffdc73),ice=flat(0x80f8ff),white=flat(0xfff9d7);
 const pack=(q,x=0,y=0,z=0)=>{const obj=batch(q);root.add(obj);obj.position.set(x,y,z);return obj};
 const soft=(q,x,y,z,w,H,d,c)=>{const n=mesh(q,unit27(14,9),c,x,y,z);n.scale.set(w,H,d);return n};
 const ring=(q,x,y,z,r,t,c,angle=pi/2)=>{const n=mesh(q,new T.TorusGeometry(r,t,6,22),c,x,y,z);n.rotation.x=angle;return n};
 const turn=x=>clamp(x,0,1),smooth=x=>{const v=turn(x);return v*v*(3-2*v)};
 function finish(to){if(done()===to-1){stats.post46=to;dirty=true;save()}}
 // A stitch of pale light is visible only when the mechanism can be used.
 const pool=new T.MeshBasicMaterial({map:tex(64,64,c=>{
   const f=c.createRadialGradient(32,32,0,32,32,32);
   f.addColorStop(0,'#ffbe5c');f.addColorStop(.44,'rgba(255,148,55,.38)');f.addColorStop(1,'rgba(231,82,51,0)');
   c.fillStyle=f;c.fillRect(0,0,64,64)
 }),transparent:true,depthWrite:false,blending:T.AdditiveBlending});
 const glow=mesh(root,new T.PlaneGeometry(5.5,5.5),pool);glow.rotation.x=-pi/2;
 const signal=group46();
 for(let i=-1;i<=1;i++){
   const c=i?gold:ice,x=i*.69,y=i?.11:.38;
   soft(signal,x,y,0,.042,.27,.042,c);soft(signal,x,y,0,.15,.039,.15,c)
 }
 const light=pack(signal);
 root.visible=false;
 function mark(x,y,z,on,t,r=1){
   light.visible=glow.visible=on;
   if(!on)return;
   light.position.set(x,y+1.69+.19*sin(t*3),z);light.rotation.y=t*.7;
   glow.position.set(x,y+.028,z);glow.scale.setScalar(r);
   pool.opacity=.64+.19*sin(t*3)
 }
 if(!stage){
   // The tiny notch on the right end of the winder lines up with
   // the loose tail. It pays out as the toy takes the end away.
   const x=103.35,y=52+scale30.cm(21)+.037,z=54.15;
   root.position.set(x,y,z);
   h.box(x,y+.773,z,2.235,1.55,1.22);
   const w=group46(),q=group46();
   cube(q,0,.113,0,2.29,.226,1.3,ink);
   cube(q,0,.229,0,2.12,.063,1.16,skyBlue);
   for(const side of [-1,1]){
     cube(q,side*.93,.603,0,.19,.82,.59,honey);
     soft(q,side*.93,1.017,0,.101,.31,.299,honey);
     cyl(q,side*1.055,1,0,.184,.117,amber,14).rotation.z=pi/2;
     cyl(w,0,.704*side,0,.642,.109,ivory,20)
   }
   cyl(w,0,0,0,.448,1.381,skyBlue,24);
   for(let i=-5;i<=5;i++)ring(w,0,i*.113,0,.455,.053,i%2===0?ice:0x89dedd);
   cube(w,0,0,.494,.09,1.32,.054,red);
   pack(q);const bobbin=pack(w,0,1,0);bobbin.rotation.order='ZXY';bobbin.rotation.z=-pi/2;
   const thread=cyl(root,0,0,0,.049,1,ice,7),a=V(0,1.46,0),v=V();
   let pulling=false,rolled=0;
   const active=()=>ready()&&!pulling;
   h.action(x,y+.59,z,'Pull the loose thread',()=>{
     pulling=true;rolled=0;
     h.toast('A note from a felt mouse','“I can’t see the stars under my seat.” Walk away to unwind a length.')
   },3.4,active);
   h.tick((dt,t,p)=>{
     const near=abs(p.y-y)<18&&hypot(p.x-x,p.z-z)<65;
     root.visible=near;
     if(!ready()||!near||ride){pulling=false;thread.visible=false}
     if(!near)return;
     mark(0,.079,0,ready()&&!pulling,t,.8);
     if(pulling){
       v.set(p.x-x,p.y-y+1,p.z-z).sub(a);
       rolled=max(rolled,v.length());bobbin.rotation.y=rolled*2.12;
       if(rolled>=8.8){
         pulling=false;finish(1);thread.visible=false;
         h.toast('A length of starlight','Airmail tag • Under the typewriter desk in Dispatch at No. 26.')
       }
     }else v.set(1.24,-1.14,.38);
     thread.visible=ready();thread.position.copy(a).addScaledVector(v,.5);
     thread.scale.y=v.length();thread.quaternion.setFromUnitVectors(up,v.normalize())
   });
   return
 }
 if(stage===1){
   // Rails fabricated from two pencils. The envelope lands in the
   // single open bottom pigeonhole, between two tied parcels.
   const desk=V(113,.012,96),slot=V(65.935,.91,109.71);
   const base=group46(),fold=group46(),path=group46();
   for(let s of [-1,1]){
     cyl(base,0,.122,.52*s,.119,3.71,s===1?skyBlue:red,6).rotation.z=pi/2;
     cyl(base,1.64,.122,.52*s,.124,.21,amber,12).rotation.z=pi/2;
     cyl(base,-1.994,.122,.52*s,.003,.305,ivory,10,.12).rotation.z=pi/2;
     cyl(base,-2.16,.122,.52*s,.002,.087,ink,8,.036).rotation.z=pi/2;
     cube(base,1.352,.251,.517*s,.396,.51,.264,ink);
   }
   cube(base,1.352,.11,0,.44,.22,1.38,ink);
   pack(base,...desk.toArray());
   // Folded paper, coloured collars and a gold stamp. Local nose +Z.
   function wing(points,c){
     const geom=new T.BufferGeometry();
     geom.setAttribute('position',new T.Float32BufferAttribute([...points,...points.slice(6),...points.slice(3,6),...points.slice(0,3)],3));
     geom.computeVertexNormals();mesh(fold,geom,c)
   }
   for(const d of [-1,1]){
     wing([0,0,1.72,d*1.45,.19,-1.232,d*.163,.049,-.716],ivory);
     wing([0,0,1.72,d*.163,.049,-.716,0,-.311,-1.137],red);
     wing([d*.096,.045,.41,d*.45,.082,-.859,d*.778,.116,-.98],skyBlue);
     rod12(fold,[0,.01,1.72],[d*1.45,.2,-1.232],.037,red);
     rod12(fold,[0,.006,1.72],[d*.163,.064,-.716],.022,ice);
   }
   starStamp(fold,0,.071,-.28,.299,gold,true);
   const mail=pack(fold),curve=new T.CatmullRomCurve3([
      V(113,.58,96),V(106,2.8,96),V(95,3.17,96.14),V(83,4.19,95.6),
      V(73,2.94,95.12),V(67,2.63,97.4),V(65.935,2.23,103.59),V(slot.x,slot.y+.33,slot.z)]);
   const vec=V(),aim=V();
   for(let i=1;i<24;i++){
     curve.getPointAt(i/24,vec);curve.getTangentAt(i/24,aim);
     if(vec.z>105)continue;
     const stitch=cube(path,vec.x,.041,vec.z,.077,.021,.604,i%4?ice:gold);
     stitch.rotation.y=atan2(aim.x,aim.z)
   }
   const trail=pack(path);
   // The discarded wrapper remains as a tiny seating plan. Its silver
   // stitch leads from the recognised gold star to the opposite end.
   const plan=group46();
   cube(plan,0,.039,0,3.97,.078,2.81,ivory);
   cube(plan,0,.081,.019,3.76,.037,2.61,ink);
   for(let d of [-1,1])for(let row of [0,1])for(let i=0;i<2;i++){
     const x=d*(.493+.734*i),z=.043+.781*row;
     cube(plan,x,.136,z,.598,.058,.569,row&&i&&d<0?skyBlue:red);
     if(row&&i)starStamp(plan,x,.174,z,.235,d>0?gold:ice,true)
   }
   cube(plan,0,.141,-.735,3.121,.073,.369,ivory);
   const chart=pack(plan,slot.x,slot.y,slot.z);chart.visible=false;
   let flight=-1,unfolded=99;
   h.action(desk.x,.61,desk.z,'Send the pattern',()=>{
     flight=0;h.toast('A Pocket Sky','Follow the paper dart to the low sorting drawers.')
   },4.24,()=>ready()&&flight<0);
   h.action(slot.x,1.18,slot.z,'Unfold the star chart',()=>{
     unfolded=0;finish(2);h.toast('Seat diagram • No. 28','Beneath the back row in the Shadow parlor. Opposite the star seat.')
   },4.42,()=>ready()&&flight===1);
   h.tick((dt,t,p)=>{
     root.visible=p.y<28&&p.x>24&&p.z>38;
     if(!root.visible&&flight<0)return;
     chart.visible=done()>=2;
     if(chart.visible){
       unfolded=min(1,unfolded+dt*1.28);chart.scale.x=.065+.935*smooth(unfolded);
       chart.rotation.y=(1-smooth(unfolded))*.21
     }
     if(!ready()){flight=-1;mark(0,0,0,false)}
     else if(flight===1)mark(slot.x,slot.y,slot.z-1,true,t,.8);
     else mark(desk.x,.02,desk.z,flight<0,t);
     if(flight>=0)flight=min(1,flight+dt*.266);
     trail.visible=flight===1;
     mail.visible=done()<2;
     if(mail.visible){
       const u=turn(flight);
       curve.getPointAt(u,mail.position);curve.getTangentAt(u,aim);
       mail.rotation.set(-aim.y*sin(pi*u),atan2(aim.x,aim.z),sin(u*tau*2)*.33,'YXZ')
     }
   });
   return
 }
 // The tin's pinholes paint one tiny sky below a cinema seat.
 // A single cluster of stars, orbiting the mouse, leaves the aisle clear.
 const x=-69,y=.144,z=49;
 root.position.set(x,y,z);
 h.box(x,y+.759,z,1.623,1.52,1.622);
 h.box(x+.51,y+.69,z-1.81,.871,1.38,.849);
 const tin=group46(),drum=group46(),mouse=group46(),sky=group46();
 const indigo=0x344070;
 cyl(tin,0,.174,0,.972,.346,indigo,28);
 ring(tin,0,.259,0,.96,.047,amber);
 ring(tin,0,.089,0,.96,.046,skyBlue);
 cyl(tin,0,.36,0,.858,.107,honey,26);
 cyl(drum,0,.419,0,.643,.82,indigo,26,.819);
 soft(drum,0,.821,0,.655,.352,.654,ink);
 ring(drum,0,.82,0,.649,.056,amber);
 for(let i=0;i<11;i++){
   const a=i*tau/11;
   soft(drum,.662*sin(a),.886,.662*cos(a),.063,.062,.063,i%2?ice:gold);
   starStamp(drum,.745*sin(a),.407,.745*cos(a),.126,i%2?amber:ivory).rotation.y=a
 }
 soft(drum,0,1.151,0,.279,.176,.279,gold);pack(tin);
 const constellator=pack(drum,0,.41,0);
 // A felt mouse with a pink waxed nose and mismatched button eyes.
 soft(mouse,0,.413,-.186,.368,.489,.411,0x91708b);
 soft(mouse,0,.482,.073,.299,.367,.185,ivory);
 soft(mouse,0,.966,0,.464,.445,.446,0xaf889b);
 for(let d of [-1,1]){
   soft(mouse,d*.36,1.269,-.11,.24,.244,.132,0x997284);
   soft(mouse,d*.359,1.264,-.007,.171,.178,.044,0xff9e9c);
   soft(mouse,d*.184,1.024,.403,.08,.088,.069,d<0?indigo:ink);
   soft(mouse,d*.184-.011,1.058,.462,.019,.023,.017,white);
   soft(mouse,d*.309,.571,.18,.075,.229,.082,0xffbda7).rotation.z=-d*.45;
   soft(mouse,d*.168,.124,.153,.15,.128,.187,0xffbda7)
   for(let i=-1;i<=1;i++)rod12(mouse,[d*.096,.882,.52],[d*.496,.886+.114*i,.518],.008,ivory)
 }
 soft(mouse,0,.881,.444,.194,.154,.169,ivory);soft(mouse,0,.938,.595,.091,.071,.072,red);
 ring(mouse,0,.683,0,.33,.079,skyBlue);starStamp(mouse,0,.667,.341,.101,amber);
 const tail=new T.CatmullRomCurve3([V(0,.24,-.46),V(-.19,.079,-.669),V(-.64,.042,-.805),V(-.94,.044,-.623),V(-1.02,.061,-.305),V(-.864,.181,-.199)]);
 mesh(mouse,new T.TubeGeometry(tail,22,.054,7,false),0xee9890);
 for(let i=0;i<5;i++)rod12(mouse,[-.064,.31+i*.063,.243],[.004,.334+i*.063,.26],.011,honey);
 const stitch=pack(mouse,.51,.018,-1.81);stitch.rotation.y=-.34;
 const arcs=[[-2.1,2.24,.35],[-1.4,2.12,1.41],[-.64,2.53,1.93],[.45,2.84,1.71],[1.21,2.46,1.413],[2.09,2.32,.449],[1.84,2.683,-.585]];
 for(let i=1;i<arcs.length;i++)rod12(sky,arcs[i-1],arcs[i],.019,ice);
 for(let i=0;i<26;i++){
   const a=i*2.398,r=1.24+i%7*.213;
   const [u,v,w]=arcs[i]||[r*sin(a),1.05+.76*sin(i*1.08),r*cos(a)];
   const m=starStamp(sky,u,v,w,i<7?.133:.059+.037*(i%3),i%4===2?ice:i%4===1?white:gold);
   m.rotation.set(.302,atan2(u,w),a,'YXZ')
 }
 const dome=pack(sky,0,1.544,0);
 let age=99;
 const canShow=()=>nightPost46()&&done()>=2&&age>=13;
 const run=()=>{age=0;finish(3)};
 h.action(x,y+1,z,'Thread the lantern',run,3.84,()=>canShow()&&done()===2);
 h.action(x,y+1,z,'Replay A Pocket Sky',run,3.84,()=>canShow()&&done()===3);
 h.tick((dt,t,p)=>{
   age+=dt;
   root.visible=p.y<24&&hypot(x-p.x,z-p.z)<54;
   if(!root.visible)return;
   const a=smooth(age/1.77)*smooth((13-age)/1.72);
   mark(0,.032,0,canShow()||a>0,t,1.12+.45*a);
   dome.visible=age<13;dome.scale.setScalar(max(.002,a));dome.rotation.y=age*.58;
   constellator.rotation.y=min(age,13)*1.41;
   stitch.rotation.x=-a*(.189+.088*sin(age*2.2));
   stitch.rotation.y=-.34+.34*a*sin(age*1.47);
   if(age>=9.57&&age-dt<9.57&&hypot(x-p.x,z-p.z)<13){
     h.toast('A Pocket Sky','“I’ve never seen the stars before. Is that little one ours?”')
   }
 })
}

// Beside the guest-free adult beds. Keep navigation rooted on clear floor.
// Sit on the lip, swing the knees up, then lie back. On waking the same
// sequence plants the soles before the ordinary chase animation takes over.
function bed46(h,b,rig,self){
 const bell=h.num===25,finch=h.num===26,june=h.num===28;
 const at=bell?V(19,52,85):finch?V(-13,52,-39):V(50,52,-98);
 const face=bell?pi:-pi/2,pillow=bell?V(30,63,96.42):finch?V(.3,63.55,-52):V(62.86,63.37,-113);
 const {pel,ch,neck,limbs,sh,S}=rig;
 // The head is to the left and the footboard to the right in this frame.
 const high=(bell?9.51:finch?10.48:9.86)/S,lip=(bell?5.07:finch?6.12:6.02)/S;
 const depth=(bell?11.78:finch?13.92:13.51)/S,head=(bell?-.32:finch?-2.18:-3.68)/S;
 const smooth=u=>(u=clamp(u,0,1),u*u*(3-2*u));
 const a=V(),w=V(),pole=V(),axis=V(),side=V(),out=V(),end=V(),flat=V(),mx=new T.Matrix4(),q=new T.Quaternion(),angles=new T.Euler();
 function align(m,y,z){
   side.crossVectors(y,z).normalize();out.crossVectors(side,y);
   m.quaternion.setFromRotationMatrix(mx.makeBasis(side,y,out))
 }
 function bone(m,u,v){
   axis.subVectors(v,u);m.position.copy(u);m.scale.y=axis.length();
   align(m,axis.normalize(),flat)
 }
 function hinge(j,m,n,r,rest=0){
   axis.subVectors(w,a);
   const d=axis.length();axis.normalize();
   pole.addScaledVector(axis,-axis.dot(pole)).normalize();
   const ring=sqrt(max(.003,r*r-.25*d*d));
   j.position.lerpVectors(a,w,.5);
   if(rest){
     // Intersect the elbow's bend circle with the mattress plane. Retain
     // the outward solution and the same sleeve length through each breath.
     const rise=side.set(0,1,0).addScaledVector(axis,-axis.y);
     const k=clamp((high+.78-j.position.y)/max(.0001,ring*rise.length()),-.992,.992);
     rise.normalize();out.crossVectors(axis,rise);
     rise.multiplyScalar(k).addScaledVector(out,(pole.dot(out)<0?-1:1)*sqrt(1-k*k));
     pole.lerp(rise,rest).normalize()
   }
   j.position.addScaledVector(pole,ring);
   bone(m,a,j.position);bone(n,j.position,w)
 }
 // A small lap quilt comes up over both shoes. Its piping, folded cuff
 // and woven stripes share a single mobile draw call.
 const grid=new T.BufferGeometry(),pos=[],uv=[],ix=[],N=24,M=32;
 // Stitched pennants, airmail chevrons and June's old cinema stars.
 const map=tex(384,512,(c,W,H)=>{
   const [dark,body,edge,trim]=bell?['#154648','#22766d','#ffdf93','#e35f46']:finch?['#1b365e','#3d6597','#fff4d3','#e06142']:['#401431','#782049','#efba6b','#ca647b'];
   c.fillStyle=body;c.fillRect(0,0,W,H);
   for(let i=0;i<5;i++)for(let j=0;j<4;j++){
     const x=65+j*84+42*(i%2),y=119+i*75;
     if(x>334)continue;
     c.save();c.translate(x,y);c.strokeStyle=trim;c.lineWidth=3;
     if(bell){
       c.rotate(Math.PI/4);c.fillStyle=(i+j)%2?trim:edge;
       c.fillRect(-18,-18,36,36);c.fillStyle=dark;
       c.beginPath();c.moveTo(-18,18);c.lineTo(18,18);c.lineTo(-18,-18);c.fill();
     }else if(finch){
       c.fillStyle=(i+j)%2?edge:trim;
       for(let s of [-1,1]){
         c.beginPath();c.moveTo(0,-17);c.lineTo(24*s,16);c.lineTo(0,i%2?5:9);c.fill()
       }
     }else{
       c.fillStyle=(i+j)%2?edge:trim;
       c.beginPath();
       for(let n=0;n<8;n++){const r=n%2?6:18;c.lineTo(r*.75*sin(n*pi/4),r*cos(n*pi/4))}c.fill()
     }
     c.restore()
   }
   c.strokeStyle=dark;c.lineWidth=31;c.strokeRect(0,0,W,H);
   c.fillStyle=dark;c.fillRect(0,0,W,67);c.fillStyle=edge;c.fillRect(0,13,W,33);
   c.fillStyle=body;c.fillRect(0,21,W,15);c.strokeStyle=edge;c.lineWidth=3;
   c.setLineDash([6,4]);c.strokeRect(23,73,W-46,H-96);c.setLineDash([]);
   c.strokeRect(8,7,W-16,H-14)
 });
 for(let i=0;i<=M;i++)for(let j=0;j<=N;j++){
   const p=i*(N+1)+j;
   uv.push(j/N,1-i/M);pos.push(0,0,0);
   if(i&&j)ix.push(p-1,p,p-N-2,p,p-N-1,p-N-2)
 }
 const attr=new T.Float32BufferAttribute(pos,3);grid.setAttribute('position',attr);grid.setAttribute('uv',new T.Float32BufferAttribute(uv,2));grid.setIndex(ix);
 const quilt=mesh(self,grid,new T.MeshLambertMaterial({map,side:T.DoubleSide}));
 quilt.visible=false;quilt.frustumCulled=false;quilt.name='Foot quilt';
 // Three walkable surfaces share the mattress's existing spatial index.
 // Only raise them once the sleeper has settled. If the toy was already
 // on that patch of bedding, carry it with the rising cloth.
 const listen=pillow.clone();listen.y+=6.75;
 const top=at.y+high*S;
 function restSurface(from,to,width,rise){
   const along=(head+(from+to)/2)*S,len=(to-from)*S;
   const o=h.box(at.x+(bell?-along:depth*S),-201,at.z+(bell?depth*S:along),
      bell?len:width*S,1,bell?width*S:len);
   o.restTop=top+rise*S;
   return o
 }
 const surfaces=[restSurface(-12.8,-7.3,5.36,5.7),restSurface(-7.3,.63,5.69,3.42),
    restSurface(.63,(bell?13.68:finch?16.86:16.54)-.7,6.69,4.32)];
 function surface(on){
   for(const o of surfaces){
     o.box.min.y=o.y1=on?top-.18:-202;
     o.box.max.y=o.y2=on?o.restTop:-201;
     if(on&&player.y>=top-1.7&&player.y<o.y2&&inside(o,player.x,player.z,ride?1.7:.41))
       player.y=o.y2
   }
 }
 let last=-1,stir=0,oldTime=-1;
 function cover(k){
   if(k===last)return;
   if((k===1)!==(last===1))surface(k===1);
   last=k;quilt.visible=k>.001;
   if(!quilt.visible)return;
   const far=bell?13.68:finch?16.86:16.54,start=mix(far-1,.58,k);
   for(let i=0;i<=M;i++)for(let j=0;j<=N;j++){
     const v=i/M,u=j/N*2-1,x=mix(start,far,v),r=abs(u),fall=smooth((far-x)/1.26)*(.99+.01*sin(x*2.5));
     const dome=1-smooth((r-.43)/.57);
     const heel=smooth((x-7)/3);
     const y=.08+fall*((4.14+.41*heel)*dome+.21*sin(14*u+v)*dome+.11*cos(3*x+u))+.21*(i<=3)+.13*(i===0)-.085*(i===M)-.72*(i===0)*dome;
     attr.setXYZ(i*(N+1)+j,head+x,high-.07+y*min(k*2.8,1),-depth+u*5.24)
   }
   attr.needsUpdate=true;grid.computeVertexNormals()
 }
 const shadow=mesh(self,flatGeo,shadowMat,head-1,high+.062,-depth);
 shadow.rotation.x=-pi/2;shadow.visible=false;shadow.scale.set(19,10,1);
 function reset(){cover(0);shadow.visible=false;sh.visible=true;stir=0;oldTime=-1}
 function pose(progress,t){
   if(progress<=0){reset();return}
   const v=progress,settle=smooth(v/.32),swing=smooth((v-.34)/.47),lift=smooth((v-.29)/.27),rest=smooth((v-.57)/.36);
   const yaw=pi*.5*swing,back=smooth((v-.38)/.51),leave=smooth((v-.21)/.23);
   // A scuff or a soft landing disturbs the nearest ear before the
   // sleeper commits to waking. Ease the impulse over several frames.
   const pulse=clamp((b.rustle46||0)*.58+(b.look24||0)*2.3,0,1)*rest;
   stir=mix(stir,pulse,oldTime<0?1:1-Math.exp(-clamp(t-oldTime,0,.18)*9));oldTime=t;
   const breath=sin(t*(bell?1.43:finch?1.28:1.55)+h.num),turn=sin(t*.29);
   const hipY=high+1.32,seat=lip+1.95;
   const hx=head*swing,hz=-seat*settle-(depth-seat)*swing;
   pel.position.set(mix(pel.position.x,hx,settle),mix(pel.position.y,hipY,settle)+.21*sin(pi*swing),hz);
   q.copy(pel.quaternion);
   pel.quaternion.setFromEuler(angles.set(-1.574*back,yaw,0,'YXZ')).slerp(q,1-settle);
   ch.rotation.set(mix(ch.rotation.x,.24+.18*sin(pi*settle),settle)+back*((bell?.003:finch?-.08:-.027)+.014*breath+.069*stir),-.16*sin(pi*swing),-.08*sin(pi*swing),'XYZ');
   neck.rotation.set(mix(neck.rotation.x,.19,settle)-.125*rest+.023*breath*rest+.17*stir,
     mix(neck.rotation.y,(bell?-.79:finch?-.57:-.79)+.061*turn-(june?.51:.37)*stir,rest),.039*rest);
   const reach=sin(pi*swing),rot=yaw;
   const cf=cos(rot),sf=sin(rot),legY=mix(.873,high+1.27,lift);
   for(const l of limbs){
     const {s,foot,knee,thigh,calf,hand,elbow,upper,lower}=l;
     const length=mix(6.2,finch?10.89:10.88+.026*s,rest);
     const x=s*(1.21+.27*reach);
     a.set(1.031*s,.063,0).applyQuaternion(pel.quaternion).add(pel.position);
     end.set(hx+x*cf+length*sf,legY+reach*(1.29+.57*s),hz+length*cf-x*sf);
     end.z=mix(-2.41*settle,end.z,leave);
     w.copy(foot.position).lerp(end,smooth(v/.28));foot.position.copy(w);
     q.copy(foot.quaternion);
     foot.quaternion.setFromEuler(angles.set(-1.33*lift,rot+s*(.1+.23*lift),0,'YXZ')).slerp(q,1-settle);
     flat.set(-sf*(1-lift),-lift,-cf*(1-lift));
     pole.set(sf*(1-lift)+.116*s*cf,lift,cf*(1-lift)-.116*s*sf);
     hinge(knee,thigh,calf,5.491);
     a.set(s*2.246,6.537,.043).applyQuaternion(ch.quaternion).applyQuaternion(pel.quaternion).add(pel.position);
     // Bell cradles her middle. Finch lets one hand fall beside him.
     // June keeps both white gloves neatly crossed at her heart.
     const tuck=june||bell&&s>0||finch&&s<0;
     end.set(s*3.69,.48,2.96).lerp(tuck?w.set(s*(june?.855:1.05),june?3.64+.73*s:2.32,2.47+.085*s+(finch?.25:0)+stir*.11):w.set(s*3.46,-.72,.52),rest);
     end.applyQuaternion(ch.quaternion).applyQuaternion(pel.quaternion).add(pel.position);
     w.copy(hand.position).lerp(end,smooth(v/.29));
     hand.position.copy(w);
     pole.set(s*(.69+.81*rest),-.39,-.76-.31*rest).applyQuaternion(ch.quaternion).applyQuaternion(pel.quaternion);
     hinge(elbow,upper,lower,4.075,rest);
     axis.subVectors(elbow.position,w).normalize();
     if(tuck)axis.lerp(out.set(-.19,.16,-s).normalize(),rest*.79).normalize();
     flat.set(-s*(tuck?1-rest:.87),.14,-(tuck?.93:.29)*rest).applyQuaternion(ch.quaternion).applyQuaternion(pel.quaternion);
     q.copy(hand.quaternion);align(hand,axis,flat);hand.quaternion.slerp(q,1-smooth(v/.27));
     l.fingers.rotation.x=mix(l.fingers.rotation.x,-.31-.39*stir,rest)
   }
   sh.visible=v<.4;shadow.visible=v>.62;
   cover(smooth((v-.814)/.186))
 }
 return {at,face,pillow,listen,pose,reset}
}

function* resident39(h){
 const lane=h.lane43,duo=h.duo44,visitor=!!h.isGuest44,property=duo?.home||h;
 const pilot=h.pilot41===true;
 const velvet=h.num===28;
 const parent=h.live;
 const sensors=h.doors39;
 if(race13){
   h.tick((dt,t,p)=>sensors?.tick(dt,t,p,null));return
 }
 noticeUI18();
 const eye=$('sight18'),nightEl=$('night18');
 if(!$('bearing39'))$('hud').insertAdjacentHTML('beforeend','<div id="bells39" hidden></div><div id="bearing39" hidden><svg viewBox="0 0 24 17"><path d="M12 1.7L22.3 14 12 11 1.7 14Z" stroke="#101d3b" stroke-linejoin="round" stroke-width="3" fill="currentColor"/></svg></div>');
 const rim=$('bells39'),bearing=$('bearing39'),eyeLabel=eye.lastElementChild;
 const rig=h.post48?walkModel32(parent,false,1,true):bellRig39(parent,pilot,velvet),self=rig.obj,p=self.position;
 self.name=h.post48?'Rory':velvet?'June Marlow':pilot?'Captain Finch':'Mrs Bell';self.visible=false;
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
 const ox=velvet?-19:pilot?26:27,oz=velvet?116.1:pilot?117.4:117.18,brass=0xeaa538,lining=velvet?0xffe0ac:pilot?0xffedbc:0xffdb95,green=velvet?0x841d42:pilot?0x2d5680:0x11675f,edge=velvet?0x321633:0x17363b,ink=0x1c243d;
 let openUntil=-1,boxed=false,lockUntil=0,boxNear=()=>false,flap;
 if(!lane&&!visitor){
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
 if(velvet){
   // Red leather returns case with a crescent catch, reels and paper stubs.
   for(let j of [-1,1]){
     const x=4.53*j;
     cyl(gateGroup,x,2.86,-.216,1.43,.15,brass,28).rotation.x=pi/2;
     cyl(gateGroup,x,2.86,-.316,1.213,.087,edge,28).rotation.x=pi/2;
     for(let k=0;k<5;k++)cyl(gateGroup,x+.79*cos(k*tau/5),2.86+.79*sin(k*tau/5),-.38,.283,.083,brass,12).rotation.x=pi/2;
     cyl(gateGroup,x,2.86,-.39,.18,.091,lining,12).rotation.x=pi/2;
     for(let t of [-1,1])cube(part,j*7.3,H/2,3*t,.14,H-.53,.46,brass)
   }
   for(let i=0;i<2;i++){
     const y=1.797+i*1.38,z=2.6-i*3.45;
     cube(part,4.52,y,z,4.2,.065,3.42,lining);
     for(let j=-2;j<=2;j++)cube(part,3.63,y+.04,z+j*.61,.08,.034,.29,green);
     cyl(part,5.06,y+.067,z,.85,.083,0xb31a41,24);
     cyl(part,5.32,y+.116,z-.11,.711,.048,lining,24)
   }
 }else if(pilot){
   // Left luggage at the front door. The improvised ramp is a bundle of letters.
   for(const side of [-1,1]){
     const w=side*4.7;
     cube(gateGroup,w,2.92,-.21,3.51,2.25,.14,lining);
     for(let k=-4;k<=4;k++)for(const v of [-1,1])
       cube(gateGroup,w+.37*k,2.92+v*.997,-.313,.19,.194,.058,k%2?0xdc4234:0x246096).rotation.z=-.47;
     const q=mesh(gateGroup,unit27(10,6),edge,w,2.91,-.307);q.scale.set(.3,.65,.089);
     for(const e of [-1,1])cube(gateGroup,w+e*.55,2.93,-.324,1.24,.249,.06,edge).rotation.z=e*.18;
     cube(gateGroup,w,2.46,-.339,.72,.17,.063,edge);
     for(let k=0;k<2;k++){
       cube(part,side*6.71,1.49+2.56*k,0,.107,.38,9.45,lining)
     }
   }
   for(let j=0;j<2;j++){
     const yy=1.784+1.38*j;
     cube(part,4.52,yy,2.6-j*3.45,4.18,.032,3.37,lining);
     for(let k=0;k<3;k++)cube(part,3.93,yy+.035,2.23-j*3.45+k*.31,1.76-k*.25,.03,.081,edge);
     cube(part,5.89,yy+.037,3.46-j*3.45,.73,.042,.77,0xe64436)
   }
 }else for(let i of [-1,1]){
   const x=i*4.82;
   cyl(gateGroup,x,2.9,-.234,1.1,.25,0x208779).rotation.x=pi/2;
   const tr=ring(gateGroup,x,2.9,-.39,.91,.067,brass);
   for(let j of [1,-1])for(let k of [1,-1])cyl(gateGroup,x+.28*j,2.9+.28*k,-.38,.121,.08,edge,8).rotation.x=pi/2
 }
 const gate=batch(gateGroup);parent.add(gate);gate.position.set(ox,.04,oz-4.657);
 const solid=h.box(ox,H/2,oz-4.657,13.64,H,.375);solid.door39=true;
 let flip=0;
 boxNear=()=>abs(player.x-6000-ox)<6.94&&abs(player.z-6000-oz+3.2)<7.91&&player.y<5.95;
 h.action(ox,1.42,oz-4.31,velvet?'Lift the reel latch':pilot?'Flip the luggage latch':'Pop the clasp',()=>{
   openUntil=time+7;boxed=false;Flick();h.toast(pilot?'Latch open':'Clasp open',velvet?'Out before the next show…':pilot?'Slip out while he’s away.':'Slip out while her back is turned.')
 },6.3,()=>!hide18.grab&&time>openUntil&&flip<.01&&boxNear());
 function Flick(){spark(h.world(ox,4,oz-4.65),11,brass,4);sfx('pop')}
 flap=(dt,t,a)=>{
    if(t>openUntil&&flip>.01&&boxNear())openUntil=t+.85;
    const want=t<openUntil?1:0;
    if(want===flip)return;
    flip=clamp(flip+dt*(want?2.7:-1.5),0,1);gate.rotation.x=-1.585*ease(flip);
    solid.y2=max(.001,H*cos(gate.rotation.x));solid.box.max.y=solid.y2;
 }
 yield;
 }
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
   cast.visible=self.visible&&abs(b.onStair)<.01&&(lane||p.y<1||p.y>51||property.pilot41&&abs(p.y-26)<.02);
   if(!cast.visible)return;
   cast.position.copy(p);cast.rotation.y=self.rotation.y;
   const len=lane?(heldDoor44?.open?4:9):min(16,roomHit(worldA.set(p.x+6000,p.y+.46,p.z+6000),worldB.set(sin(self.rotation.y),0,cos(self.rotation.y)),16));
   shadow.scale.y=len+2;shadow.position.z=len*.47
 }
 yield;
 const nav=b.nav=visitor?duo.host.nav:lane?h.nav:velvet?velvetNav42(h):pilot?pilotNav41(h):bellNav39(h);
 yield;
 // Leave the entry swept, mend a racer downstairs, fetch a load, carry it
 // upstairs to the cutting table. An interruption preserves the unfinished job.
 // An old Sunday habit. Finch checks his watch at the compass, tries the
 // receiver, collects the morning post and walks it up to the model airfield.
 // Table anchors are in house units and include the actual top surfaces.
 const run41=[
   ['timepiece',1,0,62,-22,15,77,5.52],
   ['radio',-93.08,0,97,-93.08,10.51,103.15,7.9],
   ['inspect',-44,0,48,-78,24,71,3.1],
   ['tea',-97,0,-56,-97,13.88,-64,6.8],
   ['mail',101,0,82.5,101,scale30.cm(76)+.06,90.7,6.2,true],
   ['mail',64,52,77.25,64,66.1,85.72,5.65],
   ['inspect',84,52,62,97,56,94,3.5],
   ['chart',87,52,-61.7,87,52+scale30.cm(scale30.worktop)+.13,-53.52,8.25],
   ['glass',-2,52,22,-2,75,118,5.85],
   ['inspect',-100,52,-58.3,-101,52+scale30.cm(scale30.worktop)+2,-75,4.44],
   ['glass',97,0,-57,99,23,-120,5.86]
 ].map(([job,x,y,z,u,v,w,duration,pick])=>({job,at:V(x,y,z),face:V(u,v,w),duration,pick}));

 // Keep the old Palace routine intact, even on an empty Sunday. She counts
 // admissions, seats a missing guest, tests the sound and checks Nell's film.
 const show42=velvet?[
   ['tickets',0,0,64,-21,14,78,4.75],
   ['inspect',0,0,64,0,1,106,5.8],
   ['inspect',-55,0,59,-112,1,72,5.1],
   ['tickets',-106,0,67,-70,9,89,3.85],
   ['reel',-61,0,-33,-50,9,-33,5.69],
   ['inspect',-71,0,-67,-117,1,-87,4.1],
   ['tea',124.5,0,-102,125,17.93,-115,6.28],
   ['reel',-53,52,-75,-79,68,-83,4.84],
   ['inspect',67,52,-61,113,53,-75,4.6],
   ['idle',60,52,49,95,62,69,3.55],
   ['inspect',11,52,-10,-42,53,-25,4.7],
   ['repair',-87,104,58.4,-87,117.27,49,6.46],
   ['inspect',-68,104,71,-119,105,74,5.8],
   ['reel',-48,52,68,-61,70,68,5.98],
   ['inspect',-48,52,68,-112,2,69,5.21],
   ['idle',-106,0,67,-136,29,69,3.95]
 ].map(([job,x,y,z,u,v,w,duration])=>({job,at:V(x,y,z),face:V(u,v,w),duration})):null;

 const chores=velvet?show42:pilot?run41:[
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
 // Captain Finch listens for a second sound, takes a bearing, then tries
 // the route an escaping toy was following. All remembered points come
 // from observations and impacts. No player coordinates enter a blind search.
 const log41={last:V(),prev:V(),velocity:V(),estimate:V(),anchor:V(),when:-10,
   second:false,trail:false,distance:0,turn:0,quiet:false,recheck:-1};
 function note41(a,t){
   const s=log41,span=t-s.when;
   if(span<.058)return;
   if(span<.35&&gap(a,s.prev)<10){
      s.estimate.subVectors(a,s.prev).setY(0).multiplyScalar(1/span);
      s.velocity.lerp(s.estimate,.68)
   }else s.velocity.set(0,0,0);
   s.when=t;s.prev.copy(a);s.last.copy(a)
 }
 function plan41(){
   const s=log41;
   s.second=false;s.trail=false;
   s.anchor.copy(last);
   // Extrapolate up to one body-length past the last sighting. The map
   // and a clear eye ray constrain the guess. Never follow a turn we missed.
   if(s.when<0||time-s.when>1.15||s.velocity.length()<4.1||gap(last,s.last)>2.5||abs(last.y-s.last.y)>3)return;
   const guess=s.estimate.copy(s.velocity).normalize().multiplyScalar(min(18,s.velocity.length()*1.06)).add(s.last);
   if(s.last.y>4&&s.last.y<51||s.last.y>57)return;
   const q=nav.nearest(guess);
   if(!q||abs(q.y-s.last.y)>4||gap(q,s.last)<5||gap(q,s.last)>20)return;
   const u=V().copy(s.last).addScaledVector(up,2),v=V().copy(q).addScaledVector(up,2);
   if(!line(u,v))return;
   s.trail=true;last.copy(q)
 }
 function pass41(point){
   const s=log41;
   if(point)s.anchor.copy(point);
   const destination=lane?back43:chores[n].at;
   routine();
   // Walk back toward the interrupted errand. A search sometimes ends
   // with a look over the shoulder, especially after an actual chase.
   if(time<s.recheck||boxed||outside||abs(p.y-s.anchor.y)>18||gap(destination,p)<15||
      (time-s.when>10&&!s.trail&&!point&&random(0,1)<.32))return;
   s.second=true;s.recheck=time+8.4;s.distance=random(10.6,18.8);s.turn=0;
   s.quiet=false
 }
 function second41(dt,t){
   const s=log41;
   if(!s.second)return false;
   if(b.stage!==0||outside||abs(b.onStair)>.01||abs(p.y-s.anchor.y)>20||!route.length){
      s.second=false;return false
   }
   s.distance-=b.speed*dt;
   if(s.distance>0)return false;
   s.second=false;
   s.turn=direction(s.anchor);
   set('backcheck',4);b.alert=.39;b.speed=0;nextSight=0;
   return true
 }
 function glance41(dt){
   const s=log41;
   if(b.mode!=='backcheck')return false;
   b.work=max(0,b.work-3*dt);b.speed=0;
   // Head leads shoulders. Stay just long enough for a careless dash to
   // register before heading back to the original station.
   const a=delta(s.turn-heading());
   b.look24=approach(b.look24,phase<.8?clamp(a*2,-1,1):.76*sin((phase-.82)*4),10,dt);
   if(phase>.14)turn(s.turn,dt,4.82);
   if(phase>1.15&&!b.seen)b.alert=max(.08,b.alert-dt*.31);
   if(phase>2.07&&(!b.seen||hide18.play)||phase>3.3)routine();
   return true
 }
 function pilotShift41(dt,t){
   b.listen41=approach(b.listen41,(b.mode==='listen'&&!b.seen&&!carry&&b.work<.35||
      b.mode==='backcheck'&&phase>.29&&phase<1.23&&!carry)?1:0,8.7,dt);
   b.scanning41=b.mode==='work'&&b.work>.74&&b.age>1.39&&b.job==='glass';
   if(b.mode!=='listen'&&b.mode!=='track'&&b.mode!=='cupboard')log41.quiet=false
 }
 function ritual41(t,dt,busy){
   const carryFrom=b.job==='mail'&&chores[n].pick,carryTo=b.job==='mail'&&!chores[n].pick;
   if(carryFrom&&busy<1.77)carry=true;
   if(carryTo&&b.age>.91)carry=false;
   b.bundle=approach(b.bundle,carry?1:0,4,dt);
   // Station-specific foley, attenuated through the flight loft.
   if(b.work>.57&&t>clack&&b.dist<73&&!outside){
     const gain=(1-b.dist/73)**1.6;
     if(b.job==='timepiece'){
       noise(1310,430,.043,gain*.05);clack=t+.49
     }else if(b.job==='mail'||b.job==='chart'){
       noise(608,275,.112,.039*gain);noise(411,133,.13,.037*gain,.112);clack=t+1.27
     }else if(b.job==='radio'){
       noise(932,540,.065,.05*gain);noise(732,305,.045,.037*gain,.135);clack=t+1.66
     }else if(b.job==='tea'&&busy<1.13){
       noise(1301,1227,.17,.035*gain);clack=t+1.72
     }
   }
   if(busy<=0){

     // He makes the morning delivery in order. On the return leg a changed
     // forecast can send him to the windows before he stops for tea.
     if(n===chores.length-1){round++;n=0}
     else if(n===2&&round%2===1)n=4;
     else if(n===9&&round%2===1)n=3;
     else if(n===3&&round%2===1)n=10;
     else n++;
     routine()
   }
 }

 if(pilot){b.listen41=0;b.stations41=run41;h.captain41=b}
 const pool42=velvet?lantern42(parent,rig,b):null;
 const spot42=velvet?V():null,frame42=velvet?V():null;
 let stillUntil42=0,quiet42=0,grip42=0,warning42=0,sweep42=0,base42=0;
 if(velvet){
   h.marlow42=b;b.stations42=show42;b.torch42=pool42;b.tilt42=b.lamp42=b.hush42=0;
   b.aim42=spot42;b.lit42=false;
   h.screening42=()=>{
     if(!b.enabled||b.grab)return;
     // Give the audience its fifteen seconds. Releasing the film never
     // teleports June, nor does it promote a hunt past the safe period.
     if(b.sleep46){h.interval42=time+15;return}
     b.interrupt();grace=time+16.6;h.interval42=time+15;
     const balcony=p.y>26;
     set('screen',0);b.speed=0;
     routeTo(balcony?show42[13].at:show42[2].at)
   }
 }
 function hush42(){
   if(!velvet)return;
   pool42.draw(0);b.lit42=false;b.lamp42=b.tilt42=b.hush42=0;delete eye.dataset.frame;
   warning42=grip42=stillUntil42=quiet42=0;
 }
 function ritual42(t,dt,busy){
   if(b.job==='idle')b.look24=approach(b.look24,.41*sin(.91*b.age),6,dt);
   if(b.work>.55&&b.dist<68&&!outside&&clack<t){
     const k=(1-b.dist/68)**1.48;
     if(b.job==='tickets'){
       noise(1661,242,.048,k*.079);noise(830,92,.08,k*.044,.087);clack=t+.91
     }else if(b.job==='reel'||b.job==='repair'){
       noise(701,166,.047,k*.056);clack=t+(b.job==='reel'?.21:.46)
     }else if(b.job==='tea'&&busy<1.71){
       noise(1350,1246,.129,k*.04);clack=t+1.97
     }
   }
   if(busy<=0){
     if(n===show42.length-1){round++;n=0}
     // On alternate rounds she goes from the sound trays straight up
     // to check the projector. The tea break waits until the show ends.
     else if(round%2&&n===5)n=7;
     else if(round%2&&n===14)n=6;
     else if(round%2&&n===6)n=15;
     else n++;
     routine()
   }
 }
 // Breathy air through an usher's teeth, followed by two dry clicks
 // from the lamp. No speech sample, network asset or music bed.
 let breath42=null;
 function shush42(){
   const ac=audioCtx;
   if(!soundOn||!ac||ac.state!=='running')return;
   if(!breath42||breath42.sampleRate!==ac.sampleRate){
     breath42=ac.createBuffer(1,Math.floor(ac.sampleRate*1.31),ac.sampleRate);
     const wave=breath42.getChannelData(0),r=seed8(2861);
     for(let j=0;j<wave.length;j++)wave[j]=r()*2-1
   }
   const o=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain(),t=ac.currentTime+.24;
   o.buffer=breath42;f.type='bandpass';f.Q.value=1.81;
   f.frequency.setValueAtTime(2619,t);f.frequency.exponentialRampToValueAtTime(1685,t+1.17);
   const amount=.105*clamp(1-b.dist/133,.2,1);
   g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(amount,t+.23);
   g.gain.linearRampToValueAtTime(.73*amount,t+.69);g.gain.exponentialRampToValueAtTime(.0001,t+1.3);
   o.connect(f);f.connect(g);g.connect(ac.destination);o.start(t)
 }
 function lock42(a,t){
   set('holdframe',1);b.speed=0;b.alert=.42;b.seen=true;heard=0;
   frame42.copy(a);last.copy(a);grip42=0;warning42=t+.79;
   wait=2.94+.34*(round%2);
   noise(1550,220,.07,.103);noise(551,88,.22,.057,.09);
   shush42()
 }
 function pose42(dt,t){
   // The torch is hand-driven. Give the rig an aim on the floor or a
   // remembered patch of it, never the hidden player's coordinates.
   const hold=b.mode==='holdframe',scan=b.mode==='beam',probe=b.mode==='listen';
   const work=b.mode==='work'&&b.job==='inspect',walk=b.mode==='track';
   let raised=0,cant=0;
   if(hold){
     spot42.copy(frame42);spot42.y+=.83;
     raised=1;cant=.94*ease(phase/.53)
   }else if(work||scan||probe||walk){
     let d=39,angle=heading(),e=p.y+.1;
     if(scan||work){
       const u=work?b.age/stop:phase/wait;
       const drift=sin(tau*(u-.037))*(work?.61:.86);
       const goal=work?b.station:last;
       const toward=work?direction(goal):base42;
       d=work?gap(goal,p):min(57,15+gap(last,p)+17*(1-cos(u*tau)));
       angle=toward+drift;
       e=work?goal.y:abs(p.y-goal.y)<14?goal.y+.54:p.y+.3;
       raised=work?b.work:ease(phase/.36);
       b.look24=approach(b.look24,drift,9,dt);
       cant=.28+.24*sin(u*tau)
     }else if(probe){
       d=clamp(gap(last,p),9,73);angle=direction(last);
       e=clamp(last.y+.62,p.y-34,p.y+13);
       raised=ease((phase-.16)/.36);cant=.65
     }else{
       d=min(33,max(12,gap(last,p)));angle+=.31*sin(3.15*phase);raised=.93
     }
     angle=heading()+clamp(delta(angle-heading()),-.81,.81);
     spot42.set(p.x+sin(angle)*d,e,p.z+cos(angle)*d);
   }else if(b.mode==='check'&&step40==='look')cant=.71;
   if(outside||b.onStair||t<h.interval42||b.grab||b.open40>.02||b.dip>.01)raised=0;
   const was=b.lamp42;
   b.lamp42=approach(b.lamp42,raised,raised>was?11:15,dt);
   b.tilt42=approach(b.tilt42,cant,6.8,dt);
   if(was<.41&&b.lamp42>=.41&&b.dist<74){
     const q=.096*(1-b.dist/74);noise(1300,590,.039,q);noise(712,133,.092,q*.55,.058)
   }
   b.hush42=approach(b.hush42,hold?1:0,hold?4.9:3.3,dt);
   if(hold&&!outside)eye.dataset.frame=hide18.play?'quiet':'move';
   else delete eye.dataset.frame
 }
 function search42(){
   set('beam',4);b.speed=0;wait=3.62+.34*(sweep42++%3);
   base42=gap(last,p)>2?direction(last):heading();
   b.peek24=0;b.alert=.54
 }
 function action42(dt,t){
   if(b.mode==='holdframe'){
     relaxBody(dt);turn(direction(frame42),dt,3.3);
     b.look24=approach(b.look24,.042*sin(3.7*phase),6,dt);
     b.alert=clamp(.6-.17*phase+grip42,.071,1);
     if(phase>=wait){
       // Her hand drops. Give a toy a real window to leave, and turn
       // away from the patch it outlasted instead of immediately relocking.
       set('release',4);b.alert=.11;stillUntil42=t+3.85;
       base42=heading()+(sweep42++%2?1:-1)*2.43;quiet42=t+1.24;if(duo?.active)humanGrace18(1.24);
       noise(715,241,.061,.05)
     }
     return true
   }
   if(b.mode==='release'){
     turn(base42,dt,2.79);b.alert=max(0,b.alert-dt*.24);
     if(phase>1.34)routine();
     return true
   }
   if(b.mode!=='beam')return false;
   relaxBody(dt);
   turn(base42+.28*sin(phase*tau/wait),dt,2.23);
   b.alert=max(.16,b.alert-.138*dt);
   if(phase>wait)inspect();
   return true
 }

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
   set('walk',0);reach43=false;const r=chores[n];b.chore=r.job;
   if(lane){if(behind43)routeTo(back43)}else routeTo(r.at);b.seen=false;b.alert=0;alerted=0;heard=0;unseen=0;wantsPeek=false;
   searchTurn=0;wait=.32
 }
 function arrive(){
   const r=chores[n];set('work',0);b.job=r.job;b.station.copy(r.face);
   b.age=0;stop=r.duration+random(-.55,.95);b.speed=0;
   if(pilot&&r.job==='tea'&&h.get('sunday34'))stop+=2.35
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
   const soft41=velvet&&!rush?(b.stage?.24:.54):pilot&&log41.quiet&&!rush?.22:1;
   let power=soft41*close**1.6*(dy>31?.31:1)*(rush?1:.68);
   noise(133+side*5,43,.305,power*.37);
   noise(399,101,.11,power*.079,.018);
   const force=soft41*clamp((68-d)/60,0,1)**1.6*(rush?1:b.stage?.54:.19);
   window.dispatchEvent(new CustomEvent('tinymayhem:footfall',{detail:{name:self.name,side,distance:d,force,surface:lane?(p.y>1?'wood':p.y< -1?'road':'pavement'):'wood',x:6000+step.x,y:p.y,z:6000+step.z}}));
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
   const mate=b.other44;
   if(mate?.enabled&&abs(p.y-mate.p.y)<9){
     const r=mate.p,d=gap(p,r);
     if(d<11&&d>.01&&(dest.x-p.x)*(r.x-p.x)+(dest.z-p.z)*(r.z-p.z)>0){
       // At a stair the adult in front has right of way. A paused
       // visitor can step clear or take the lead from a real clue.
       const stairs=nav.landing45&&(nav.landing45(p)||nav.landing45(r)||d<10&&gap(p,dest)<12&&nav.landing45(dest));
       if(stairs&&!mate.stage&&(b.mode==='track'||b.stage===2)&&mate.clearWay45?.(b,stairs)){
         b.speed=0;return false
       }
       const trailing=mate.stage===3||b.stage&&mate.stage&&(stairs||mate.dist<b.dist);
       if(trailing&&d<9.76&&(mate.speed>2.5||mate.stage===3||time<mate.stairStart45)){b.speed=0;return false}
       // One detour per waypoint. Never sidestep a sidestep, go
       // backwards to avoid a shoulder or step off a stair runner.
       if(!stairs&&d<10.3&&b.via45!==dest&&b.around45!==dest&&abs(p.y-dest.y)<.01&&time>(b.pass44||0)){
         b.pass44=time+.48;
         const theta=atan2(r.x-p.x,r.z-p.z);
         for(const angle of [theta+1.47,theta-1.47]){
           const aside=V(p.x+sin(angle)*8.52,p.y,p.z+cos(angle)*8.52);
           if(gap(aside,dest)+1<gap(p,dest)&&gap(r,aside)>10&&gap(r,dest)>8&&nav.clear(p,aside)&&nav.clear(aside,dest)){
             b.around45=dest;b.via45=aside;route.unshift(aside);dest=aside;break
           }
         }
       }
     }
   }
   const d=gap(p,dest),angle=turn(direction(dest),dt,b.stage===2?6:3.85);
   const on=lane?abs(dest.y-p.y)>.145*d:abs(dest.y-p.y)>.002,ramp=on?Math.sign(dest.y-p.y)*(property.pilot41?26/43:52/84):0;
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
   if(velvet&&b.mode==='screen'){
     if(t>=h.interval42){routine();return}
     // At a screening the former projectionist stays in the side aisle.
     // She watches the screen, then checks the seat where the fourth ticket is.
     relaxBody(dt);
     if(walk(dt,16.94)){
       b.station.set(-134,26,69);
       if(h.get('cast36')&&h.interval42-t<3.55)b.station.set(-69,4,89);
       turn(direction(b.station),dt,3.2);
       b.look24=approach(b.look24,.25*sin(phase),4.2,dt)
     }
     return
   }
   if(pilot&&second41(dt,t))return;
   let r=chores[n];
   if(b.mode==='walk'){
     relaxBody(dt);wait-=dt;
     // Glance into the room before turning a corner.
     if(route.length>1&&gap(p,route[0])<10&&abs(b.onStair)<.01){
       const glance=delta(atan2(route[1].x-p.x,route[1].z-p.z)-heading());
       b.look24=approach(b.look24,clamp(glance,-1,1),12,dt)
     }
     if(wait>0||b.work>.04||b.peek24>.01||b.dip>.01){b.speed=0;return}
     if(walk(dt,velvet?13.9+.78*sin(1.24*t):pilot?(carry?14.55:16.82+1.08*sin(.91*t)):carry?15.1:17.15+.85*sin(.93*t)))arrive();
     return
   }
   const da=turn(direction(r.face),dt);
   if(da>.31)return;
   b.age+=dt;
   const busy=stop-b.age;
   b.work=ease(b.age/.6)*ease(busy/.62);
   const glance=sin(t*1.68)*.16+ease(1-abs(b.age-stop*.66)/.81)*.54;
   const jules=pilot&&r.job==='tea'&&h.get('sunday34')?ease((3.52-busy)/.73)*ease(busy/.78):0;
   b.look24=approach(b.look24,mix(glance,.91,jules),6,dt);
   if(velvet){ritual42(t,dt,busy);return}
   if(pilot){ritual41(t,dt,busy);return}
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
   if(!lane&&!visitor&&h.pet47&&kind!=='feet'&&kind!=='pet47')h.pet47.hear(local(echo,world),strength,kind);
   
   if(!b.enabled||mode!=='on'||outside||visitor&&(duo.host.boxed44||!duo.active)||lane&&lane.lead!==b||b.grab||b.mode==='reach'||b.mode==='miss'||(time<grace&&!b.sleep46)||time<lockUntil)return;
   local(echo,world);
   if(b.sleep46){rustle46(echo,strength,kind);return}
   const vertical=abs(echo.y-p.y),distance=gap(echo,p);
   const reach41=velvet?(kind==='foley'?295:kind==='slate'?171:39+strength*37):pilot?(kind==='train'?232:43+strength*39):39+strength*37;
   if((lane?onPlot43(echo):echo.z< -126)||distance>(kind==='pet47'?max(reach41,154):reach41)*(vertical>35?(velvet?(kind==='foley'?.8:vertical>76?.36:.68):pilot?.68:.59):1))return;
   if(kind==='feet'&&(time-heardAt<(pilot?.69:.85)||distance>(pilot?56:42)||vertical>14))return;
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
   b.knob40.set(0,0,0);b.open40=b.check40=0;b.inspection='';
   if(!duo||duo.inspector===b){cases?.lock(null);if(duo)duo.inspector=null}
 }
 function remember40(a){
   const c=floorCase40(a);
   if(!c||c.depth(a)>8.61||abs(c.across(a))>4.75){witness40=null;return}
   witness40=c;until40=time+3.6
 }
 function redirect40(){
   const c=floorCase40(last);
   if(!c||!cases||duo&&b.other44?.mode==='cupboard'||duo?.inspector&&duo.inspector!==b)return false;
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
     if(!walk(dt,sure40?22.1:pilot&&log41.quiet?13.65:18.3))return;
     if(gap(dest.stand,p)>.18){pending40=null;inspect();return}
     if(turn(dest.facing,dt,4.55)>.048)return;
     self.rotation.y+=delta(dest.facing-heading());b.speed=0;
     if(duo){
       if(duo.inspector&&duo.inspector!==b){pending40=null;inspect();return}
       duo.inspector=b
     }
     invest40=dest;pending40=null;set('check',4);
     cases.lock(dest,pilot?'His hand is on the pull':'Her hand is on the pull');
     beat40('kneel',dest.end?'Keep still…':pilot?'He’s checking…':'She’s checking…');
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
        else if(pilot)pass41(c.lip);else routine()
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
   if(pilot){
     log41.second=false;log41.quiet=!b.seen;
     wait=log41.quiet?(just?.99:.64):.32
   }
   if(velvet){wait=b.seen?.91:1.07;b.peek24=0}
   if(just){sound18('human.notice');noise(228,108,.41,.101)}
 }
 function chase(a){
   if(pilot){log41.second=false;log41.quiet=false}
   if(b.mode!=='chase'){
     set('chase',2);sound18('human.chase');noise(162,56,.48,.19);
     alerted=0
   }
   b.alert=1;last.copy(a);unseen=0;heard=0
 }
 // Keep a short history of visible movement. A glimpse on the stairs
 // can earn a few more steps in that direction, never a live target.
 const stairLast45=V();
 let stairSeen45=-10,stairDir45=0;
 function note45(a,t){
   const dt=t-stairSeen45;
   if(dt<.082)return;
   const dy=a.y-stairLast45.y;
   stairDir45=dt<.46&&abs(dy)>.18&&abs(dy)<9?Math.sign(dy):0;
   stairSeen45=t;stairLast45.copy(a)
 }
 function trail45(step){
   if(step.u<=0||step.u>=1)return step.at;
   const recent=time-stairSeen45<1.6&&gap(last,stairLast45)<3&&abs(last.y-stairLast45.y)<3;
   const dir=recent&&stairDir45||Math.sign(step.at.y-p.y);
   if(!dir)return step.at;
   const advance=recent&&stairDir45?31:abs(step.at.y-p.y)>1?17:0;
   return step.foot.clone().lerp(step.top,clamp(step.u+dir*advance/84,0,1))
 }
 // Never leave an idle partner planted in the narrow centerline.
 b.clearWay45=(walker,step)=>{
   if(!duo?.active||!duo.pause||b.mode==='screen'||boxed||time<property.interval42)return false;
   if(b.mode==='yield45')return !!route.length;
   const cross=step.index===0;
   if(abs(cross?p.z-step.foot.z:p.x-step.foot.x)>8.6)return false;
   if(p.y===step.top.y||p.y===step.foot.y){
     const end=p.y===step.top.y?step.top:step.foot;
     const along=cross?-1:1,sign=end===step.top?1:-1;
     const away=(cross?walker.p.z<end.z:walker.p.x<end.x)?1:-1;
     for(const side of [away,-away]){
       const shift=sign*along*9,offset=side*11.5;
       const bay=end.clone();bay.x+=cross?shift:offset;bay.z+=cross?offset:shift;
       if(nav.clear(p,bay)&&gap(walker.p,bay)>9){
         set('yield45',0);routeTo(bay);return true
       }
     }
   }
   // Already on a tread, so look into the observed route ahead.
   // The trailing adult yields while the leader starts to move.
   const clue=walker.last44;
   if(!clue||gap(clue,p)<6||gap(p,clue)>gap(walker.p,clue)||!nav.stair45(p))return false;
   last.copy(clue);search();b.stairStart45=time+.32;
   return true
 };
 function search(){
   if(pilot){log41.quiet=b.stage!==2;log41.anchor.copy(last);log41.second=false}
   if(redirect40())return;
   if(pilot)plan41();
   const step=nav.stair45?.(last);
   set('track',4);b.alert=.69;heard=0;
   routeTo(step?trail45(step):last);wait=.13;searchTurn=0;wantsPeek=false
 }
 function inspect(){
   set('search',4);b.speed=0;
   searchTurn=b.onStair||nav.stair45?.(p)?heading():gap(last,p)>1?direction(last):heading();
   wait=random(3.35,4.23);wantsPeek=!carry&&abs(p.y-last.y)<5&&abs(b.onStair)<.1;
 }
 function sense(dt,t,a){
   if(b.mode==='check'||b.mode==='feel'||duo&&t<property.interval42)return;
   tidy40(t,a);
   const safe=outside||b.other44?.mode==='holdframe'||visitor&&duo.host.boxed44||velvet&&t<quiet42||t<grace||t<lockUntil||t<hide18.safe||boxed;
   if(velvet&&b.mode==='reach'&&!safe&&t>=max(smokeUntil,shadowUntil)){
     const c=floorCase40(a);
     if(c&&c.depth(a)>=4.36&&c.depth(a)<8.62&&c.open>.075&&abs(c.across(a))<4.75&&
        abs(delta(direction(a)-heading()))<1.18&&(rig.eye24(eyes),line(eyes,faceV.set(a.x,a.y+1.13,a.z)))){
        witness40=c;until40=t+3.64;last.copy(c.lip)
     }
   }
   if(b.mode==='miss'||b.mode==='reach'||b.grab)return;
   const mag=hypot(vel.x,vel.z),dash=mag>16||!!ride;
   if(!safe&&!hide18.play&&grounded&&dash&&mag>9&&b.dist<(pilot?57:43)&&t>noiseAgain){
     noiseAgain=t+.54;b.hear(player,.56,'feet')
   }
   const inside40=cases?.where(a);
   const dark=safe||t<max(smokeUntil,shadowUntil)||sheltered(a)||inside40&&inside40.open<.24;
   if(dark)b.seen=false;
   else if(t>=nextSight){
     nextSight=t+(b.stage===2?.045:.085);
     rig.eye24(eyes);
     const pan41=pilot&&b.scanning41?(b.lensYaw41||0):b.look24*.52;
     const diff=abs(delta(direction(a)-heading()-pan41)),range=velvet?(b.stage===2?112:b.lamp42>.52?96:74):pilot?(b.scanning41?156:b.stage===2?110:b.stage?91:84):b.stage===2?103:b.stage?86:79;
     const cone=b.dist<6.2?pi:b.dist<19?1.56:pilot&&b.scanning41?.48:b.stage?1.32:1.08;
     const paper=lane&&b.mode==='work'&&b.read43>.64&&a.y<p.y+12&&diff<.84;
     b.seen=!paper&&b.dist<range&&diff<=cone&&abs(a.y-p.y)<(velvet?63:pilot?60:36)&&line(eyes,tmp.copy(a).addScaledVector(up,hide18.play?.395:1.17));
   }
   if(velvet){
     const lit=b.lit42=!dark&&b.stage!==2&&pool42.shines(a);
     if(lit){
       rig.eye24(eyes);
       b.seen=line(eyes,tmp.copy(a).addScaledVector(up,hide18.play?.42:1.08))
     }
     if(b.mode==='holdframe'){
       // Once she pins a silhouette, the torch stays on the FIRST spot.
       // Movement is evidence only while she has a fresh unobstructed view.
       rig.eye24(eyes);
       const clear=!dark&&b.dist<103&&abs(delta(direction(a)-heading()))<1.32&&
         line(eyes,tmp.copy(a).addScaledVector(up,hide18.play?.42:1.08));
       b.seen=clear;
       if(!clear){
         if(heard&&t-heardAt<1.18){beginListen(lure,.34);return}
         if(phase>.3){stillUntil42=t+1.08;search()}
       }else if(!hide18.play){
         remember40(a);
         if(witness40)last.copy(witness40.lip);
         const moved=gap(a,frame42)>1.92||abs(a.y-frame42.y)>1.45;
         if(t>=warning42&&(phase>1.66||mag>1.51||!grounded||!!ride||moved||heard>0&&gap(a,lure)<6))
           grip42+=dt*3.89;
         else grip42=max(0,grip42-2*dt);
         if(grip42>=.37)chase(a)
       }else grip42=0;
       heard=0;return
     }
     if(lit&&b.seen&&b.other44?.stage!==2&&b.other44?.stage!==3&&b.other44?.mode!=='check'&&t>=stillUntil42&&!inside40&&!b.onStair&&
       (b.mode==='beam'||b.mode==='work'||b.mode==='listen'||b.mode==='track')){
       lock42(a,t);return
     }
   }
   if(b.seen)unseen=0;else unseen+=dt;
   const still=hide18.play&&b.stage!==2;
   const moving=mag>1.7||!grounded||!!ride;
   const observed=b.seen&&!still;
   if(observed){remember40(a);if(pilot)note41(a,t);if(nav.stair45)note45(a,t)}
   if(b.mode==='cupboard'&&pending40){
     if(pending40===inside40||pending40===floorCase40(a)&&pending40.depth(a)<7.14){
       if(observed)sure40=true;
       if(!heard||gap(lure,pending40.lip)<11||sure40){heard=0;return}
     }
   }
   if(observed){
     if(b.stage===2){last.copy(a);heard=0;return}
     const rate=(moving?(dash?1.53:1.07):.53)*clamp(1.58-b.dist*.016,.44,1.66);
     b.alert+=dt*rate*(velvet?(b.mode==='listen'&&phase<.46?.29:b.stage===4?1.74:1.17):b.stage===4?1.83:pilot?(b.scanning41?1.92:1.13):1);
     if(b.alert>=1&&(b.mode!=='cover44'||phase>1.28||b.dist<10)){chase(a);return}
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
   if(b.other44?.stage===3||b.other44?.grab||b.other44?.mode==='holdframe')return;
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
   if(duo){
      duo.post=null;const other=b.other44;
      if(other.grab){miss();return}
      other.standby44();duo.inspector=null
   }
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
     yaw=baseYaw;pitch=basePitch;lookTime=1.48;vel.set(away40*9*sin(a),5,away40*9*cos(a));grace=t+4.1;if(duo)humanGrace18(4.1);miss();b.alert=0;b.dip=0;
     h.toast('Slipped away',pilot||h.post48?'Get out of sight before he looks down.':'Get out of sight before she looks down.');return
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
     if(lane){
        boxed=false;grace=t+6;humanGrace18(6);
        warp(6000,.17,5819,pi);cameraStep(.03,true);
        h.toast('Home safe',self.name+' left you on the front step.');routine();return
     }
     if(visitor){boxed=false;fade=0;duo.host.box44(t);routine();return}
     b.box44(t)
   }
 }
 b.box44=t=>{
     fade=.61;boxed=true;openUntil=-1;lockUntil=t+6.5;humanGrace18(6.5);
     warp(6000+ox-2,.49,6000+oz+.92,0);cameraStep(.03,true);
     if(velvet)h.toast('Film returns','Lift the latch or climb the ticket books. June is counting the seats again.');else if(pilot)h.toast('Lost property','Flip the latch or climb the letters before he comes back.');else h.toast('The mending box','Pop the clasp or climb the fabric. She’s left you here for repairs.');
     routine()
 };
 b.standby44=()=>{forget40();b.dip=b.peek24=0;if(b.enabled){routine();b.speed=0}};
 function pursue(dt,t,a){
   if(b.mode==='cover44'){
     relaxBody(dt);
     if(phase<wait){turn(direction(last),dt);return}
     if(phase>6.7||walk(dt,velvet?18.8:20.9)){inspect();wait=2.6}
     return
   }
   if(b.grab){lift(t);return}
   if(velvet&&action42(dt,t))return;
   if(pilot&&glance41(dt))return;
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
     if(phase>=wait){b.peek24=0;if(pilot)pass41();else routine()}
     return
   }
   relaxBody(dt);
   if(b.mode==='miss'){
     if(phase>wait){
       if(b.seen)chase(a);
       else if(velvet&&witness40&&t<until40){last.copy(witness40.lip);search()}
       else inspect()
     }
     return
   }
   if(b.mode==='listen'){
     turn(direction(last),dt,pilot?(phase<.34?1.26:4.31):3.9);
     if(phase>=wait&&(!b.seen||hide18.play||phase>2.58))search();
     return
   }
   if(b.peek24>.12||b.work>.03)return;
   if(b.mode==='track'){
     b.alert=max(.39,b.alert-.079*dt);
     if(phase>=wait&&walk(dt,velvet?15.63:pilot&&log41.quiet?12.87:18.3,nav.stair45?.(target)?0:4.85)){
       if(velvet&&!b.onStair&&!nav.stair45?.(p))search42();else inspect()
     }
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
     if(walk(dt,lane?(velvet?37.42:pilot?35.45:36.32):velvet?29.68:26.85)){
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
   const near=active&&(refuge||boxed||b.grab||b.stage!==0||b.dist<(velvet?103:84)||hide18.play);
   human.near=near;human.distance=near?b.dist:Infinity;human.stage=near?b.stage:0;
   drawEye18(near,human.stage);
   const hot=b.stage===2||b.stage===3;
   rim.hidden=!near||!hot;
   bearing.hidden=!near||b.grab||b.dist>(velvet?103:84)||b.dist<3;
   if(eye.classList.contains('doze46')!==!!(b.sleep46&&!rising46))eye.classList.toggle('doze46',!!(b.sleep46&&!rising46));
   if(!near)return;
   if(boxed){$('hush18').hidden=bearing.hidden=true;human.near=false}
   const c=b.sleep46?(rising46?'#ff8344':b.rustle46>.08?'#ffbd2d':'#837aff'):hot?'#ff4c36':b.stage===4?'#aa60d8':b.stage===1?'#ffae00':'#00bdcf';
   if(!eye.classList.contains('bell39'))eye.classList.add('bell39');
   const d=t-hide18.started;
   const label=b.grab?'Wiggle!':b.mode==='reach'||b.mode==='feel'?'Dodge!':b.mode==='check'?(step40==='close'||step40==='stand'?'Searching':step40==='look'?hide18.play?'Stay still':'Checking':step40==='open'?'Opening':'Searching'):b.mode==='cupboard'?'Searching':refuge&&refuge.open<.13?'Hidden':b.mode==='chase'?'Run!':boxed?'Boxed in':sheltered(a)?'Hidden':hide18.play?'Stay still':b.stage===1?b.seen?'Freeze!':'Listening':b.stage===4?b.mode==='miss'?'Missed!':b.mode==='cover44'?'Cutting off':'Searching':b.seen?'Freeze!':abs(a.y-p.y)>37?(p.y>a.y?'Upstairs':'Downstairs'):b.mode==='chat'?'Talking':b.mode==='goodbye'?'Leaving':h.post48&&b.read43>.64?'Sorting mail':h.post48?'Rory':b.speed>1?'Footsteps':'Nearby';
   const reading=b.sleep46?(rising46?'Waking up':b.rustle46>.08?'Stirring…':b.sleep46===1?'Asleep':'Drowsy'):velvet&&!boxed&&!b.grab&&(!refuge||refuge.open>.14)&&!sheltered(a)?(
     b.mode==='holdframe'?(hide18.play?'Shhh…':'Hold Freeze'):
     b.mode==='release'?'Go now!':
     (b.mode==='beam'||b.mode==='work'&&b.lamp42>.5)&&!b.seen?'Lamplight':
     b.mode==='track'&&!b.seen?'Soft steps':label):pilot&&!boxed&&!b.grab&&(!refuge||refuge.open>.14||b.mode==='backcheck')?(
     b.mode==='backcheck'?(hide18.play?'Stay still':'Looking back'):
     b.mode==='track'&&log41.quiet?'Quiet steps':
     b.scanning41&&!b.seen?'Scanning':label):label;
   if(eyeLabel.textContent!==reading)eyeLabel.textContent=reading;
   const fraction=b.sleep46?(rising46?1-b.sleep46:b.rustle46):velvet&&b.mode==="holdframe"?1-phase/wait:b.grab?1-d/3.75:b.mode==='feel'?1-clock40/.85:b.mode==='reach'?1-phase/reachEnd:b.alert;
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
   clearBed46();
   stairSeen45=-10;stairDir45=0;cases?.finish();forget40();withdrew40=false;
   hush42()
   if(pilot){log41.second=log41.trail=log41.quiet=false;log41.when=-10;log41.recheck=-1;b.listen41=0}
   resetHud();b.grab=boxed=false;b.dip=b.peek24=b.work=0;fade=0;b.speed=0;
   grace=time+2.9;routine()
 };
 const s43=h.post48?stats.mail48:clocks43()[h.num],front43=h.front43,step43=V(0,0,property.velvet36?114:111.5);
 const hand43={weight:0,x:0,y:0,z:0};
 let ready43=false,missing43=false,reach43=false,alert43=false,behind43=false,rest43=0;
 let beat43='',nextCue43=0,prior43=0;
 const back43=V();
 // Only the actor crossing a threshold owns its hinge. A host who
 // is indoors must never shut the door on a visitor in the street.
 let heldDoor44=null;
 function latch43(k,near,gate=h.num){
   const door=lane?(k>0?laneDoors43[gate]:heldDoor44):front43;
   if(!door)return;
   if(lane){
     if(heldDoor44&&heldDoor44!==door)heldDoor44.set(0);
     heldDoor44=k>0?door:null
   }
   const prev=door.open;
   door.set(k);
   if(!near)return;
   if(prev===0&&k>0){
     noise(1087,343,.067,.055);noise(570,137,.14,.049,.096);noise(218,164,.35,.021,.16)
   }else if(k===0&&prev>0){
     noise(136,37,.26,.19);noise(509,133,.068,.078,.062)
   }
 }
 function tread43(x,y,z,dt){
   const dx=x-p.x,dz=z-p.z,g=hypot(dx,dz);
   b.onStair=g>.0001&&abs(y-p.y)>.15*g?clamp((y-p.y)/g,-.61,.61):0;
   b.speed=min(18,g/max(.001,dt));
   if(g<1.25)b.cycle+=pi*g/(b.onStair?6.95:9.07);
   p.set(x,y,z)
 }
 function through43(dt,t,a,inward){
   const u=visitor?duo.q.clock:inward?4.6-s43.entry:s43.exit;
   const v=clamp((u-1.02)/2.5,0,1);
   const swing=ease((u-.17)/.83)*ease((4.6-u)/.96);
   const j=abs(a.x)<97&&a.z>16&&a.y<65;
   latch43(swing,j);
   b.seen=false;b.work=0;b.look24=(inward?1:-1)*.36*sin(u*1.87);
   self.rotation.y=inward?pi:0;
   b.mode=inward?'comeIn':'stepOut';
   const clearance=property.velvet36?110:101;
   const start=inward?clearance:mix(step43.z,clearance,ease((u-.14)/.7));
   tread43(0,0,mix(start,137.5,inward?1-v:v),dt);
   if(!inward&&u<1)b.cycle-=2*pi*b.speed*dt/9.07;
   const hand=hand43;hand.weight=0;
   if(!inward&&u<1){
     const side=property.pilot41?1:-1,hinge=property.velvet36?8.74:8.89,arm=property.velvet36?7.1:16.17;
     hand.x=side*(arm*cos(swing*1.57)-hinge);
     hand.y=16.05;hand.z=122.67-arm*sin(swing*1.57);
     hand.weight=.84*ease(u/.25)*ease((.99-u)/.53);b.doorHand=hand
   }
   if(!inward&&!visitor&&(s43.exit+=dt)>=4.6){
     latch43(0,j);leave43(s43);missing43=true;
     resetHud();hush42();self.visible=cast.visible=b.enabled=false;
     b.alert=b.speed=0;reach43=false
   }
 }
 function inside43(dt,t,a){
   if(s43.away){
     if(!missing43){resetHud();hush42();missing43=true;forget40()}
     b.enabled=self.visible=cast.visible=tell.visible=false;
     b.dist=Infinity;b.seen=false;heard=0;
     if(!alert43&&!visiting44(h.num)&&!(stats.company44.visitor===h.num&&stats.company44.phase==='going')&&s43.span-s43.age<2.74&&a.z>=-126){
        alert43=true;
        noise(1851,701,.106,.043);noise(1611,738,.112,.039,.16);noise(957,370,.13,.037,.34);
        if(toastTime<=0)toast(velvet?'A key turns twice':pilot?'Keys at the door':'The front latch clicks',self.name+' is coming back.',3,2.38)
     }
     return true
   }
   if(s43.entry>0||s43.exit>0){
     const inward=s43.entry>0;missing43=inward;
     through43(dt,t,a,inward);b.dist=p.distanceTo(a);grace=t+2.19;
     return true
   }
   if(missing43){
     p.set(0,0,velvet?110:101);self.rotation.y=pi;
     latch43(0,true);missing43=alert43=false;grace=t+2.42;
     b.speed=0;b.work=0;routine()
   }
   return false
 }
 function toDoor43(dt,t){
   if(s43.left>0&&reach43){reach43=false;routine()}
   if(s43.left>0||carry||boxed||b.mode==='screen'||t<h.interval42||b.mode==='work'||!reach43&&(b.seen||b.alert>.06))return false;
   if(!reach43){
     reach43=true;log41.second=false;set('porch',0);routeTo(step43)
   }
   relaxBody(dt);
   if(b.work>.02)return true;
   if(walk(dt,velvet?14.1:pilot?16.36:17.21)&&turn(0,dt)<.05){
     if(gap(step43,p)>1.6){
       // No teleport through a blocked route. Finish another job and retry.
       s43.left=11;reach43=false;routine()
     }else{
       s43.exit=.001;reach43=false;b.speed=0;heard=0;b.alert=0;
       resetHud()
     }
   }
   return true
 }
 function wander43(dt,t,a){
   const s=s43;
   // Finish an encounter before clocking off. Only leave out of view,
   // never by fading as the toy comes close.
   if(h.post48&&mode!=='off'&&mailHours48()!==s.away&&!b.stage&&!b.grab){
     const unseen=q=>{
       if(q.distanceToSquared(a)<96*96)return false;
       const v=worldA.set(q.x+6000,q.y+14,q.z+6000).project(camera);
       return v.z>1||abs(v.x)>1.32||abs(v.y)>1.53
     };
     let round=0,age=0,ok=!h.shift48||unseen(s.away?p:h.scores[0].legs[0].p);
     if(!s.away&&!ok){
       // If dawn breaks while the center crossing is in view, let him
       // approach it from further along the opposite sidewalk instead.
       let best=Infinity;
       for(let i=0;i<2;i++)for(const leg of h.scores[i].legs){
         if(leg.kind!=='walk'||abs(leg.q.x)>65||leg.len<130||leg.p.z<65)continue;
         for(let k=.08;k<.96;k+=.08){
           const at=worldB.lerpVectors(leg.p,leg.q,k),d=at.lengthSq();
           if(d<best&&unseen(at)){round=i;age=leg.start+leg.d*k;best=d;ok=true}
         }
       }
       // Direct time changes must never leave the route unstaffed.
       if(!ok){
         // A wide camera above the street can see the whole block.
         // Choose the further of the two inbound walks, already heading in.
         round=a.x>0?0:1;
         const leg=h.scores[round].legs.find(l=>l.kind==='walk'&&abs(l.q.x)<65&&l.len>130&&l.p.z>65);
         age=leg?leg.start+leg.d*.29:0;ok=true
       }
     }
     if(ok){
       s.away=mailHours48();s.age=age;s.round=round;s.span=s.spans[round];
       if(!s.away&&lane.lead===b){lane.lead=null;resetHud()}
     }
   }
   if(h.post48)h.shift48=true;
   hand43.weight=0;
   if(!s.away||visiting44(h.num)||mode==='off'){
     if(ready43){ready43=false;beat43='';rest43=0;hush42();lastPulse=-1}
     b.enabled=self.visible=cast.visible=tell.visible=false;b.dist=Infinity;
     if(heldDoor44)latch43(0,false);
     return
   }
   b.enabled=true;outside=false;
   const active=lane.lead===b&&mode==='on';
   if(!ready43){
      ready43=true;prior43=s.age;rest43=0;
      set('walk',0);b.seen=false;b.speed=b.work=b.dip=b.look24=b.peek24=0;heard=0;
      b.alert=0;beat43='';b.job='idle';b.stage=0;
      grace=t+.42
   }
   if(fade>0){fade=max(0,fade-dt);nightEl.style.opacity=min(1,fade*2.35)}
   b.dist=p.distanceTo(a);phase+=dt;
   if(active){
      if(hide18.play&&(!hide18.held||hide18.crew!==crewIndex))relax18();
      if(hide18.held&&human.near&&!b.grab&&!hide18.play&&grounded&&!ride&&!boostAction&&!hook&&!railRide){
        hide18.play=true;hide18.crew=crewIndex;hide18.started=t;vel.set(0,0,0)
      }
      if(!b.stage&&!behind43)back43.copy(p);
      sense(dt,t,a)
   }else{
     heard=0;b.seen=false;b.alert=0
   }
   if(b.stage){
     b.wave=b.read43=0;
     behind43=true;
     pursue(dt,t,a)
   }else if(behind43){
     relaxBody(dt);
     if(!(pilot&&second41(dt,t))&&walk(dt,velvet?14.31:16.07)){
       if(gap(p,back43)>1)routeTo(back43);
       else {behind43=false;beat43='';rest43=.26}
     }
   }else{
     const tour=h.trip44()||h.scores[s.round%2];
     s.span=tour.span;
     if(rest43>0){rest43-=dt;b.speed=0}
     else{
       const u=s.age,leg=tour.legs.find(l=>u<l.start+l.d)||tour.legs[tour.legs.length-1];
       const span=u-leg.start,k=clamp(span/leg.d,0,1),kind=leg.kind;
       const door=kind==='open'||kind==='close'||kind==='in'||kind==='out';
       const path=kind==='walk'||kind==='in'||kind==='out';
       const near=leg.p.distanceToSquared(a)<94*94;
       const targetOpen=kind==='open'?ease(tour.to&&u>2?(k-.28)/.72:k):kind==='close'?ease(1-k):door?1:0;
       const gate=u<4.24?(tour.from??h.num):(tour.to??h.num);
       latch43(targetOpen,near,gate);
       b.doorHand=hand43;
       if(kind==='open'&&u>2&&tour.to){
         // The hinged side and the height belong to the destination.
         // Follow the knob just until the leaf swings out of reach.
         const angle=1.54*targetOpen,c=cos(angle),sn=sin(angle),pair=gate===28;
         const reach=pair?7.068:16.17;
         hand43.weight=ease(k*4.8)*ease((.75-k)*3.1);
         hand43.x=leg.p.x+(pair?-8.74+reach*c+2*sn:10.49-reach*c-2*sn);
         hand43.y=leg.p.y+(pair?16.46:15.88);
         hand43.z=leg.p.z+(gate===25?-1:1)*(7.4+reach*sn-2*c)
       }else if(kind==='open'&&u>2){
         hand43.weight=ease(k*4)*ease((1-k)*2.5);
         hand43.x=leg.p.x+(velvet?-1.68:-7.1);hand43.y=p.y+16.02;
         hand43.z=leg.p.z+(h.num===25?-1:1)*(8.3+5.7*targetOpen)
       }
       if(beat43!==leg){
         beat43=leg;phase=0;nextCue43=0;
         b.mode=leg.job?'work':'walk';b.job=leg.job?.job||'idle';b.chore=b.job;
         stop=leg.d;b.work=0;
         if(leg.job)b.station.copy(leg.job.face);
         if(!prior43||abs(prior43-u)<.000001)self.rotation.y=leg.yaw+delta(leg.a-leg.yaw)*(kind==='turn'?ease(k):path?1:0)
       }
       if(kind==='knock'){
         const beats=tour.beats,last=beats[beats.length-1];
         // Advance past any taps missed in a loading screen. Do not
         // replay a burst of old knocks when a search is interrupted.
         let tap=0;
         for(const at of beats)tap=max(tap,ease(1-abs(span-at)/.124));
         while(nextCue43<beats.length&&beats[nextCue43]<=span){
           const at=beats[nextCue43++];
           if(near&&span-at<.105){
             const v=.155*clamp(1-leg.p.distanceTo(a)/94,0,1);
             noise(214,63,.126,v);noise(621,223,.046,.34*v,.011)
           }
         }
         hand43.weight=ease(span/.41)*ease((last+.57-span)/.44);
         hand43.x=leg.p.x+(gate===25?-3.64:3.64);
         hand43.y=leg.p.y+19.7+.44*tap;
         hand43.z=leg.p.z+(gate===25?-1:1)*(4.14+2.45*tap)
       }
       if(path){
         const q=leg.q,r=leg.p;
         // Accelerate away from a stop. Keep speed across path seams.
         const eased=door?mix(k,ease(k),.37):leg.slowIn&&leg.slowOut?mix(k,ease(k),.39):
             leg.slowIn?k-.64*k*(1-k)**2:leg.slowOut?k+.64*k*k*(1-k):k;
         tread43(mix(r.x,q.x,eased),mix(r.y,q.y,eased),mix(r.z,q.z,eased),dt);
         turn(leg.a,dt,6.21)
       }else{
         p.copy(leg.p);b.speed=b.onStair=0;
         turn(leg.yaw+delta(leg.a-leg.yaw)*(kind==='turn'?ease(k):1),dt,5.38)
       }
       b.age=span;b.work=leg.job?ease(span/.66)*ease((leg.d-span)/.62):0;
       // The Gazette dips briefly above the race results. A lower
       // sightline exactly matches the paper and head animation.
       b.read43=h.post48&&leg.job&&b.job!=='cap48'?b.work*ease((span-.17)/.61)*ease((leg.d-span-.64)/.68):b.job==='gazette'?b.work*ease((span-.22)/1.11)*(1-ease((span-3.32)/.51)*ease((4.93-span)/.59)):0;
       const glance=kind==='turn'?clamp(delta(leg.a-heading()),-1,1):
        kind==='knock'?.39*sin(pi*clamp((span-leg.d+1.43)/1.43,0,1)):
        leg.job?.job==='glass'?.42*sin(1.37*span):leg.job?.job==='tickets'?-.21:
        .144*sin(t*1.38)+.21*sin(.73*t+h.num);
       b.look24=approach(b.look24,glance,7,dt);
       if(near&&leg.job&&span>nextCue43){
         const v=.036*clamp(1-b.dist/94,0,1);
         nextCue43=span+1.38;
         if(b.job==='tickets'||b.job==='timepiece')noise(1460,623,.048,v);
         if(b.job==='sweep')noise(441,193,.13,v*.42);
         if(b.job==='paperBird'||b.job==='gazette'||b.job==='dispatch'||b.job==='sort48'){
           for(let i=0;i<6;i++)noise(820+59*i,132+47*i,.052,v*.28,i*.032)
         }
       }
       prior43=s.age;s.age+=dt;
       if(s.age>=tour.span&&h.post48)nextRound48(s);
       else if(s.age>=tour.span){
         endTrip44(h.num,s);if(!s.away)s.span=h.scores[s.round%2].span;
         behind43=ready43=false;beat43='';hush42();latch43(0,near);
         self.visible=cast.visible=b.enabled=false;return
       }
     }
   }
   b.dist=p.distanceTo(a);self.visible=true;
   // Preserve the silhouette across the street. Idle distant rigs need
   // fewer joint updates. Transition to a full-rate pose well before sight.
   if(!active&&b.dist>225&&t<nextPose43)return;
   nextPose43=t+(b.dist>411?.088:.044);
   if(pilot)pilotShift41(dt,t);
   if(velvet)pose42(dt,t);
   rig.pose(b,t);floorShadow();
   if(velvet)pool42.draw(b.dist<165?ease((b.lamp42-.36)/.49)*clamp((165-b.dist)/28,0,1):0);
   const landed=Math.floor((b.cycle+.57*pi)/pi);
   if(foot!==landed){foot=landed;footDown(landed%2?-1:1,a)}
   if(active){
     if(b.grab){rig.hand39(palm);player.set(palm.x+6000,palm.y-.85,palm.z+6000);cameraStep(.016,true)}
     if(frozen18())toyPose18(b.grab,dt);
     hud(t,a)
   }
 }
 let nextPose43=0;
 // The bed belongs to the resident. Its pose is visual, leaving the
 // navigation root by the mattress so the return to pursuit is continuous.
 const bed=b.bed46=!visitor&&!lane?bed46(h,b,rig,self):null;
 b.sleep46=b.rustle46=0;
 const sound46=V();
 let rising46=false,dream46=false,next46=0,rest46=0,flinch46=0;
 const bedtime46=()=>bed&&bedHour46(h.num)&&!s43.away&&!s43.exit&&!s43.entry&&
   !duo.go&&!(stats.company44.host===h.num&&stats.company44.phase!=='free')&&!boxed&&!b.grab;
 function clearBed46(){
   if(!bed)return;
   if(b.sleep46||rising46)bed.reset();
   rising46=dream46=false;
   b.sleep46=b.rustle46=rest46=flinch46=0
 }
 function settle46(){
   if(!bedtime46()||s43.wake46>0)return;
   set('asleep',0);p.copy(bed.at);self.rotation.y=bed.face;
   b.job='idle';b.work=b.age=b.speed=b.alert=b.bundle=0;
   b.seen=carry=false;heard=0;b.sleep46=1;s43.round46=true
 }
 function rustle46(at,strength,kind){
   if(rising46||outside||at.z< -126||mode!=='on'||time<h.interval42)return;
   const ear=bed.pillow;
   const dx=gap(at,ear),dy=abs(at.y-ear.y);
   const distance=hypot(dx,dy*1.55);
   const footstep=kind==='feet',hard=kind==='land',shot=kind==='shot'||kind==='echo';
   const range=(footstep?42:hard?59:kind==='pet47'?191:kind==='foley'||kind==='train'?236:shot?93+13*strength:55+21*strength)*(pilot?1.21:velvet?.93:1);
   if(distance>=range)return;
   // A floor or closed door muffles small sounds. Big crashes still travel.
   const small=footstep||hard;
   if(small&&dy>22)return;
   if(!shot&&time<next46&&strength<3)return;
   const occluded=dy>32||!line(bed.listen,tmp.copy(at).addScaledVector(up,1.1));
   let bump=(footstep?.56:hard?.53+strength*.21:shot?1.13+strength*.37:.25+strength*.44);
   bump*=(occluded?(small?.61:.69):1)*(1-.77*distance/range);
   if(shot&&dx<31&&dy<17)bump=max(1,bump);
   if(kind==='pet47')bump*=1.46;
   if(pilot)bump*=1.16;
   if(velvet&&kind==='foley')bump*=1.42;
   if(bump<.08)return;
   next46=time+(small?.35:.16);flinch46=.8;
   sound46.copy(at);b.rustle46=min(1,b.rustle46+bump);
   if(b.rustle46>=1){
     dream46=true;rising46=true;s43.wake46=17;
     set('rising',1);b.alert=.47;
     if(b.dist<92){noise(142,73,.32,.08);noise(241,93,.48,.043,.13)}
   }
 }
 function sleeping46(dt,t,a){
   const wanted=bedtime46();
   if(!wanted&&!rising46){
     rising46=true;set('rising',0)
   }
   if(mode==='on'&&!rising46&&!hide18.play&&!outside&&!cases?.hiding&&t>hide18.safe&&grounded&&
      (hypot(vel.x,vel.z)>15.25||ride&&hypot(vel.x,vel.z)>6))rustle46(a,.58,'feet');
   if(!rising46){
     flinch46=max(0,flinch46-dt);
     if(!flinch46)b.rustle46=max(0,b.rustle46-dt*(pilot?.112:.18));
     b.sleep46=min(1,b.sleep46+dt/(velvet?3.15:2.65));
     b.mode=b.sleep46===1?'asleep':'settling'
   }else{
     b.sleep46=max(0,b.sleep46-dt/(dream46?(pilot?1.55:velvet?2.12:1.82):2.95))
   }
   b.seen=false;b.speed=b.work=0;heard=0;
   b.look24=sin(flinch46*5)*flinch46*.28;
   if(!b.sleep46&&rising46){
     const check=dream46;clearBed46();
     grace=t+.24;nextSight=t+.22;unseen=0;
     if(check){beginListen(sound46,.52);wait=velvet?.83:pilot?.34:.57}
     else {routine();wait=.83}
   }
 }
 function toBed46(dt,t){
   if(!bed)return false;
   const headingHome=b.mode==='lastRound'||b.mode==='lastLook'||b.mode==='bedtime';
   if(!bedtime46()||t<h.interval42||s43.wake46>0){
     if(headingHome){b.work=0;routine()}
     return false
   }
   if(carry||b.mode==='work'||b.mode==='screen')return false;
   // One last habit before turning in. If interrupted, don't repeat it.
   const habit=chores[velvet?8:pilot?8:4];
   if(!headingHome){
     if(b.alert>.1||b.seen)return false;
     log41.second=false;reach43=false;
     if(!s43.round46){s43.round46=true;set('lastRound',0);routeTo(habit.at)}
     else {set('bedtime',0);routeTo(bed.at)}
   }
   if(b.mode==='lastLook'){
     b.age=phase;b.work=ease(phase/.68)*ease((3.69-phase)/.55);
     b.look24=.22*sin(phase*1.6);
     if(phase>3.69){b.work=0;b.job='idle';set('bedtime',0);routeTo(bed.at)}
     return true
   }
   relaxBody(dt);
   if(b.work>.06||b.peek24>.04||b.dip>.02)return true;
   if(!walk(dt,velvet?13.4:pilot?15.65:14.3))return true;
   if(b.mode==='lastRound'){
     if(turn(direction(habit.face),dt)<.07){
       b.job=habit.job;b.age=0;b.station.copy(habit.face);set('lastLook',0)
     }
     return true
   }
   if(gap(p,bed.at)>1.28||abs(p.y-bed.at.y)>.41){s43.wake46=7;routine();return true}
   if(turn(bed.face,dt)<.042){
     rest46+=dt;
     if(rest46>.48&&!b.seen&&b.alert<.09){
       self.rotation.y=bed.face;set('settling',0);b.job='idle';b.bundle=b.speed=b.alert=b.look24=0;
       b.rustle46=0;b.sleep46=.0001;heard=0;rest46=0
     }
   }
   return true
 }


 b.hud44=hud;b.last44=last;
 b.snapshot44=r=>{p.toArray(r);r[3]=self.rotation.y};
 b.restore44=r=>{started=true;p.fromArray(r);self.rotation.y=r[3];set('walk',0);b.speed=b.work=0};
 b.join44=(r,mark)=>{
   if(r)b.restore44(r);
   else {p.copy(mark.at);self.rotation.y=direction(mark.face)}
   started=true;b.stage=0;b.mode='visit';b.ready44=false;grace=time+2.7;b.speed=b.work=b.alert=0;
   b.job='idle';heard=0;b.seen=false;log41.second=false
 };
 b.end44=()=>{
   stairSeen45=-10;stairDir45=0;b.ready44=false;heard=0;
   if(!visitor){
     if(!b.stage&&['visit','chat','goodbye','yield45'].includes(b.mode))routine();
     return
   }
   b.enabled=self.visible=cast.visible=tell.visible=false;hush42();b.stage=0;b.grab=false;b.speed=0;b.seen=false;
   b.dip=b.check40=b.open40=b.work=b.peek24=0;forget40();b.mode='away';b.alert=0
 };
 b.knock44=a=>{
   const v=.18*clamp(1-a.distanceTo(step43)/310,.18,1);
   noise(212,61,.151,v);noise(608,205,.05,v*.4,.005)
 };
 b.reply44=(v,origin)=>{
   if(!b.enabled||b.grab||outside||time<grace||time<lockUntil||b.stage===3||b.mode==='check'||b.mode==='holdframe'||b.mode==='cupboard'||b.mode==='miss'||b.mode==='release'||b.dist<10&&b.seen&&b.stage===2)return;
   // A lateral offset projected off a flight can send the listener
   // to the wrong floor. Preserve a better, personal sighting.
   if(nav.stair45?.(v)){
     if(!b.stage&&!b.seen)beginListen(v,.31);
     return
   }
   const side=atan2(v.x-origin.x,v.z-origin.z)+(visitor?1:-1)*1.13;
   for(const shift of [0,-2.26,pi]){
     const a=side+shift,q=nav.nearest(V(v.x+20*sin(a),v.y,v.z+20*cos(a)));
     if(!q||abs(q.y-v.y)>6||gap(v,q)<10||gap(q,origin)<13)continue;
     if(pilot)log41.second=false;
     set('cover44',4);b.alert=.62;last.copy(v);routeTo(q);wait=.37;heard=0;
     b.speed=0;noise(356,160,.18,.043);return
   }
   if(!b.stage)beginListen(v,.3)
 };
 function attend44(dt,t){
   if(!duo)return false;
   b.ready44=false;
   if(!duo.go){
     if(!visitor&&(b.mode==='visit'||b.mode==='chat'||b.mode==='goodbye'||b.mode==='yield45'))routine();
     return false
   }
   if(!visitor&&b.mode==='screen')return false;
   if(b.mode==='yield45'&&duo.pause){
     relaxBody(dt);
     if(walk(dt,14.6))turn(direction(b.other44.p),dt);
     return true
   }
   const q=duo.q,bye=q.phase==='farewell'||q.phase==='depart';
   const mark=duo.beat[visitor?'guest':'host'],goal=bye&&visitor?step43:mark.at;
   if(b.mode!=='visit'&&b.mode!=='chat'&&b.mode!=='goodbye'||target.distanceToSquared(goal)>.03){
     log41.second=false;set(bye?'goodbye':'visit',0);routeTo(goal);reach43=false
   }
   b.bundle=approach(b.bundle,0,6,dt);
   if(duo.pause||visitor&&q.phase==='stay'&&q.beat===1&&duo.block<1.18){
     relaxBody(dt);b.speed=0;
     if(!duo.pause||b.other44.stage&&abs(p.y-b.other44.p.y)<25)turn(direction(b.other44.p),dt,2.85);
     return true
   }
   if(route.length){
     relaxBody(dt);if(b.work>.04||b.dip>.02)return true;
     if(!walk(dt,velvet?14.13:pilot?16.41:17.19))return true
   }
   if(gap(p,goal)>1.7||abs(p.y-goal.y)>.42){routeTo(goal);return true}
   b.speed=0;
   const face=bye?(visitor?0:direction(b.other44.p)):direction(mark.face);
   if(turn(face,dt)<.08)b.ready44=true;
   if(bye||q.phase!=='stay'||!b.ready44||!b.other44.ready44){
     relaxBody(dt);b.look24=.15*sin(t*1.7);return true
   }
   b.mode='chat';b.job=mark.job;b.station.copy(mark.face);b.age=q.clock;
   b.work=min(1,b.work+dt*2.1,ease((duo.beat.duration-q.clock)/.58));
   b.look24=.08*sin(t*1.61+h.num);
   return true
 }
 b.clear43=resetHud;
 b.detach=()=>{b.interrupt();b.enabled=false;self.visible=cast.visible=tell.visible=false};
 function tick(dt,t,a){
   const option=humansMode18();
   if(mode!==option){
     if(mode!=='off'){
       if(b.grab){relax18();if(visitor)duo.host.box44(t);else if(lane)warp(6000,.17,5819,pi);else warp(6000+ox-2,.49,6000+oz+.92,0);openUntil=t+8}
       if(option!=='watch'||b.mode!=='asleep')b.interrupt();else b.rustle46=0
     }
     mode=option;b.enabled=mode!=='off';
     if(lane){ready43=false;behind43=false}else if(!visitor&&b.enabled&&!started){
       started=true;n=gap(chores[0].at,a)<26?1:0;p.copy(chores[n].at);self.rotation.y=direction(chores[n].face);
       grace=t+2.79;arrive();settle46()
     }
   }
   if(lane){wander43(dt,t,a);return}
   if(boxed&&(!boxNear()||a.y>=5.82))boxed=false;
   b.enabled=mode!=='off'&&(visitor?duo.active:!s43.away);
   if(!visitor){sensors.tick(dt,t,a,b);flap(dt,t,a);b.boxed44=boxed}
   outside=a.z< -126;
   self.visible=b.enabled&&!outside;
   if(visitor&&!b.enabled){cast.visible=false;return}
   const crossing=visitor&&(duo.q.phase==='arrive'||duo.q.phase==='depart');
   if(crossing){
     through43(dt,t,a,duo.q.phase==='arrive');b.dist=p.distanceTo(a);grace=t+1.92
   }
   if(crossing||!visitor&&mode!=='off'&&inside43(dt,t,a)){
     if(b.enabled){
       if(pilot)pilotShift41(dt,t);
       if(velvet)pose42(dt,t);
       rig.pose(b,t);floorShadow();
       const step=Math.floor((b.cycle+.57*pi)/pi);
       if(foot!==step){foot=step;footDown(foot%2?-1:1,a)}
     }
     return
   }
   if(!b.enabled){
     latch43(0,false);
     cast.visible=false;
     if(!shown&&t>hintAt&&!story13&&!outside){
       shown=true;if(toastTime<=0)h.toast(velvet?'Still Frame':pilot?'Second Look':'Someone’s Home',velvet?'Try Pause → Humans → On to meet June Marlow.':pilot?'Try Pause → Humans → On to meet Captain Finch.':'Try Pause → Humans → On to meet Mrs Bell.')
     }
     return
   }
   if(fade>0){fade=max(0,fade-dt);nightEl.style.opacity=min(1,fade*2.35)}
   b.dist=hypot(p.x-a.x,p.z-a.z,.92*(p.y-a.y));phase+=dt;
   b.onStair=((p.y>.03&&p.y<51.97&&(!property.pilot41||abs(p.y-26)>.02))||property.velvet36&&p.y>52.03&&p.y<103.97)?Math.sign(b.onStair||1)*(property.pilot41?26/43:52/84):0;
   if(mode==='on'){
     if(hide18.play&&(boxed||!hide18.held||hide18.crew!==crewIndex||outside))relax18();
     if(hide18.held&&human.near&&!cases?.hiding&&!b.grab&&!hide18.play&&grounded&&!ride&&!boostAction&&!hook&&!railRide){
       hide18.play=true;hide18.crew=crewIndex;hide18.started=t;vel.set(0,0,0)
     }
     if(!b.sleep46&&!b.other44?.grab)sense(dt,t,a);else{b.seen=false;heard=0}
   }
   if(b.sleep46)sleeping46(dt,t,a);
   else if(b.other44?.grab){relaxBody(dt);b.speed=0}
   else if(b.stage===0){if(!attend44(dt,t)&&!visitor&&!toBed46(dt,t)&&!toDoor43(dt,t))day(dt,t)}else pursue(dt,t,a);
   if(pilot)pilotShift41(dt,t);
   if(velvet)pose42(dt,t);
   rig.pose(b,t);floorShadow();
   if(b.sleep46){bed.pose(b.sleep46,t);if(b.sleep46>.42)cast.visible=false}
   if(velvet)pool42.draw(self.visible&&b.dist<165?ease((b.lamp42-.36)/.49)*clamp((165-b.dist)/28,0,1):0);
   const landed=Math.floor((b.cycle+.57*pi)/pi);
   if(foot!==landed){foot=landed;footDown(landed%2?-1:1,a)}
   if(b.grab){
     rig.hand39(palm);player.set(palm.x+6000,palm.y-.85,palm.z+6000);
     cameraStep(.016,true)
   }
   if(!duo&&mode==='on')hud(t,a)
 }
 const hintAt=time+5.2;
 h.tick(tick)
}


function* bakeHome26(h){
 if(h.society||h.castle50){
    if(h.castle50)yield* build50(h);else yield* secret49(h);if(h.castle50)yield* faces37(h);
    for(let part of h.parts){
      yield;
      const geo=yield* batch18(part.g,false,32);
      for(const o of geo.children)o.userData.streetTile19=false;
      part.holder.add(geo,part.live);part.g.clear();part.g=null;h.baked=(h.baked||0)+1
    }
    h.g=h.live=null;return
 }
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
  if(h.num===28||h.num===25&&!race13)yield* pet38(h,F);
  if(!race13)post46(h);
 }
 if(h.num===25||h.num===26||h.num===28){
   h.pilot41=h.num===26;
   h.room(-6,h.velvet36?'June Marlow':h.pilot41?'Captain Finch':'Bell');
   if(h.velvet36)yield* velvetDoors42(h);
   else if(h.pilot41){
     yield* pilotDoors41(h);
     crossing41(h)
   }else yield* bellHouse39(h);
   yield* cupboards40(h);
   if(race13)yield* resident39(h);else yield* pair44(h);
 }
 if(h.pin&&!h.tasks.some(a=>a.id===h.pin&&!h.get(a.id)))h.pin=null;
 if(!h.court){
   yield* yard37(h);
   h.action(h.backX,1,-120,'Go into the garden',()=>{h.jump(h.backX,.22,-143,0)},6.6,()=>player.z>5874);
   h.action(h.backX,1,-133,'Back inside',()=>h.jump(h.backX,.14,-114,pi),7.6,()=>player.z<5874);
   planSetup37(h);
   yield* faces37(h)
   h.room(-7,"The Underpost");surface49(h);yield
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
 if(h.castle50){if(abs(p.x)>(h.yard50?156:141)||abs(p.z)>(h.yard50?166:38)||p.y< -2||p.y>(h.yard50?128:78)){h.jump(...h.spawn);p=h.pos()}}else if(p.y< -15||p.y>(h.velvet36?159:115)||abs(p.x)>(h.velvet36&&p.x>149&&p.y>48&&p.y<103&&abs(p.z)<14?170:153)||p.z>(h.velvet36?147:128)||p.z<(h.court?-128:-297)){if(!h.court&&p.z< -126)h.jump(h.backX,.22,-143,0);else h.jump(...h.spawn);p=h.pos()}
 for(let cb of h.ticks)cb(dt,time,p);
 for(let o of h.targets){
   if(!o.alive&&time>o.until){o.state=0;o.alive=true}
   o.obj.visible=o.alive&&player.distanceToSquared(o.center)<157*157
 }
}
function insideFrame26(){
 if(home26.castle50)return light50(home26);
 const h=home26,p=h.pos();
 if(h.society){
   scene.fog.color.setHex(0x44305f);scene.fog.density=.0121;renderer.setClearColor(0x241931);
   sky.color.setHex(0xffe5fc);sky.groundColor.setHex(0xf5a189);sky.intensity=1.58;
   sun.color.setHex(0xffcf9b);sun.intensity=2.07;fill.color.setHex(0xabbaff);fill.intensity=.78;
   for(let r of rides)r.obj.visible=false;
   return
 }
 const dark=night;
 scene.fog.color.setHex(dark?0x384969:0xffedd4);scene.fog.density=dark?.0044:.00262;
 renderer.setClearColor(dark?0x151f3f:0x85c9f5);
 sky.color.setHex(dark?0xbbbdf5:0xfffaff);sky.groundColor.setHex(dark?0xc982a3:0xffc097);sky.intensity=dark?1.24:1.74;
 sun.color.setHex(dark?0xffbd8a:0xffe9c2);sun.intensity=dark?1.24:2.26;
 fill.color.setHex(dark?0x8896ff:0xa7d4ff);fill.intensity=dark?.5:.61;
 if(h.marlow42?.enabled&&p.z>=-126){
   // Cooler spill from the windows, warm lamps in the stalls. No post pass.
   const m=h.marlow42,a=m.hush42,k=m.lamp42*clamp((121-m.dist)/65,0,1);
   scene.fog.color.setHex(dark?0x312442:0x675575);
   scene.fog.density=dark?.0055:.00355;
   sky.color.setHex(dark?0x8887d8:0xc7c4ee);sky.groundColor.setHex(0xb07794);
   sky.intensity*=.94-.163*k-.091*a;
   sun.color.setHex(dark?0xffba73:0xffd6af);sun.intensity*=.88-.32*k-.25*a;
   fill.color.setHex(0xae9cff);fill.intensity*=1+.26*a;
 }
 frameLight46(3);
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
 if(h.castle50)return guide50(h);
 if(h.society)return target49(h);
 if(h.back49&&!h.pin&&h.roomPin==null){
   const {guide:[x,z],clue}=ports50[h.num],area=L17(x,1,z);
   return {title:'The Underpost',text:clue,p:player.distanceToSquared(area)>22*22?area:null}
 }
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
     const cap52=h.castle50&&geo.type==='CylinderGeometry';if((!plane&&!cap52&&geo.type!=='BoxGeometry')||mat.transparent||mat.opacity<1)continue;
     if(!(++tested%240))yield;
     const a=m.matrixWorld.elements;
     // Cardinal walls and decals only. Curved and skewed joinery is authored by hand.
     if([0,4,8].some(i=>+(abs(a[i])>.0001)+ +(abs(a[i+1])>.0001)+ +(abs(a[i+2])>.0001)!==1))continue;
     if(!geo.boundingBox)geo.computeBoundingBox();
     q.copy(geo.boundingBox).applyMatrix4(m.matrixWorld);
     if(plane)normal.set(0,0,1).transformDirection(m.matrixWorld);
     for(let i=0;i<3;i++){
       const n=axes[i],u=axes[(i+1)%3],v=axes[(i+2)%3];if(cap52&&abs(a[4+i])<.0001)continue;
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
function visible26(h){if(h.castle50){if(h.keep50)showLevels52(h);return}
 if(h.society)return;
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
    if(x>33&&z>=13&&!(x<38.3&&z>=111))return 3;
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
 if(h.castle50)return atlas50(h);
 if(h.society)return atlas49(h);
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
 if(h.castle50)return journal50(h);
 if(h.society)return book49(h);
 let items=h.tasks.map((a,j)=>({a,j,done:h.get(a.id),unlocked:a.available(),pin:h.pin===a.id}));
 const rank=b=>b.done?4:b.pin?0:!b.unlocked?3:address26(h,b.a.p)===address26(h,player)?1:2;
 return '<article class="atlas26">'+tag26(h,false)+(h.sunday34?h.sunday34():'')+'<div class="book26">'+items.sort((a,b)=>rank(a)-rank(b)).map(({a,j,done,unlocked,pin})=>{
  let room=roomName26(h,h.velvet36&&a.route&&!done?a.route():a.p),hint=typeof a.hint==='function'?a.hint():a.hint;
  return '<button data-act="visitQuest'+j+'" '+(done?'disabled class="solved26"':pin?'class="aim26"':'')+'>'+stamp26(done?4:pin?2:3)+'<div><strong>'+safe16(a.title)+'</strong><em>'+safe16(room)+(done?' &nbsp; • &nbsp; Solved':pin?' &nbsp; • &nbsp; Tracking':'')+'</em>'+(done?'':'<span>'+safe16(hint)+'</span>')+'</div></button>'
 }).join('')+'</div></article>'
}
function visitAction26(a){
 if(home26?.castle50&&action50(home26,a))return true;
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
