'use strict';
const roles18=['tea','train','clock','bakery','nursery','park'],lotsKind18=['cottage','villa','shop','shop','cottage','garden'];
const lotNames18={tea:'Velvet’s tea party',train:'Mail rail',clock:'Smile tower',bakery:'Cookie press',nursery:'Pip’s lift',park:'Petal Park'};
const voices18={tea:'velvet',train:'axle',nursery:'pip',bakery:'poppy',clock:'clock',park:'june-box',25:'patch',26:'maisie',27:'pipit',28:'iris',29:'pearl',30:'caper'};
// West to east, Finch approach to the bend. Poppy's deliveries face the
// townhouse, the clock looks over the park, and the two collecting errands
// meet by the last crossing. Both business addresses have a private home.
const addresses28=[
 // household, frontage, side, paint, dressing, siding, stage
 ['tea',    'villa',   1,0,2,1,1],
 ['clock',  'shop',    0,3,1,2,1],
 ['nursery','cottage', 0,1,0,0,0],
 ['bakery', 'shop',    1,2,2,0,2],
 ['park',   'garden',  0,0,0,0,0],
 ['train',  'villa',   0,2,1,1,0]
];
const stages18={
 tea:[['salon',0,0],['back-parlour',-13,26],['back-parlour',13,26]],
 train:[['platform',0,0],['sorting-room',0,53]],
 bakery:[['porch',0,0],['kitchen',13,62],['kitchen',-13,62]],
 nursery:[['playroom',0,0],['back-playroom',-10,15]],
 clock:[['foyer',0,0],['workroom',0,26]],
 park:[['arbor',0,0]]
};
function plan18(){
 const slots=addresses28.map(([role,kind,floor,style,decor,finish,layout],spot)=>{
  const a=roles18.indexOf(role),[room,u,v]=stages18[role][layout];
  const marks=sockets18[role].map(([id,slot,x,z,act])=>[id,slot,x+u,z+v,act]);
  return {id:'buttercup/'+role,role,kind,floor,style,decor,finish,layout,room,u,v,
   voice:voices18[role],star:a<2,spot,heart:['sugar-bell','mail-rail','smile-clock','oven','lift','rainbow'][a],
   marks,path:[0,98,0,143],exits:a===5?[[-46,149],[46,149]]:[[-95,217],[95,217]],
   hideouts:a===5?[...shelters18.slice(0,4),[-16,208],[16,208]]:shelters18,humansAllowed:false}
 });
 const plan={seed:2807,version:2,roads:rails18,people:routines18,gate:{role:'park',requires:'tea'},slots};
 if(!check18(plan))throw Error('Buttercup route check failed');
 return plan
}
// Authoring sockets, expressed in the same lot-local coordinates used by the models.
// The point on the playable side of a prop is the approach, never its collider.
const sockets18={
 tea:[['tear18','stage',0,182,'break']],
 train:[['axle','resident',0,130,'fit']],
 nursery:[['wheel18','floor-open',-9,177,'borrow'],['lid18','small-hidden',18,193,'roll']],
 bakery:[['heart18','resident',0,130,'press']],
 clock:[['mask','stage',0,182,'break']],
 park:[['june','behind-wall',0,208,'wind']]
};
const rails18=[[0,1],[1,2],[3,4],[4,5],[0,3],[1,4],[2,5]],shelters18=[[-65,112],[65,112],[-26,135],[26,135],[-33,190],[33,190]];
const routines18=[[-141,84],[122,-84]];
function check18(p){
 if(!p||!Array.isArray(p.slots)||p.slots.length!==6||!p.roads||p.roads.length<7)return false;
 const ls=p.slots,roles=ls.map(l=>l.role),stars=ls.filter(l=>l.star);
 if(roles18.some(k=>!roles.includes(k))||stars.length!==2||!stars.some(l=>l.spot%3===0))return false;
 if(stars[0].spot%3===stars[1].spot%3||Math.abs(stars[0].spot%3-stars[1].spot%3)===1&&Math.floor(stars[0].spot/3)===Math.floor(stars[1].spot/3))return false;
 if(roles.indexOf('clock')%3!==1)return false;
 let nodes=new Map();
 for(let i=0;i<6;i++){
  const l=ls[i];const stage=stages18[l.role]?.[l.layout];
  if(!stage||stage[0]!==l.room||stage[1]!==l.u||stage[2]!==l.v||!(l.role==='park'?l.kind==='garden':['cottage','villa','shop'].includes(l.kind)))return false;
  if(l.spot!==i||!l.voice||!l.id||!l.marks||![0,1].includes(l.floor)||l.humansAllowed||!l.path||l.exits.length<2)return false;
  if(l.marks.length!==sockets18[l.role].length||l.marks.some(([id,slot,x,z,act],n)=>{
   const [want,target,X,Z,verb]=sockets18[l.role][n];return id!==want||slot!==target||x!==X+l.u||z!==Z+l.v||act!==verb
  }))return false;
  for(let [id,slot,x,z,act] of l.marks){
   if(nodes.has(id)||!act||!slot||!(Math.abs(x)<29&&z>122&&z<230)||!l.hideouts.some(([a,b])=>Math.hypot(a-x,b-z)<48))return false;
   nodes.set(id,{i,x,z,act,locked:l.role==='park'&&z>177})
  }
 }
 // Remove any one stretch of pavement. Neither side can become an island.
 for(let omit=0;omit<p.roads.length;omit++){
  let seen=new Set([0]);for(let i of seen)for(let j=0;j<p.roads.length;j++)if(j!==omit){
    let [a,b]=p.roads[j];if(a===i)seen.add(b);if(b===i)seen.add(a)
  }
  if(seen.size!==6)return false
 }
 for(let [x,z] of p.people){
  if(x< -300||x>300||Math.abs(z)!==84)return false;
  for(let [x0,z0] of [[-475,84],[-475,-84],[-423,86],[423,86],[-423,-86],[423,-86]])if(Math.hypot(x-x0,z-z0)<115)return false
 }
 // Exhaust the possible orderings. A bit is a permanent event, so consuming
 // the one wheel cannot also put it back on the lift.
 const actions=[['tear18',0],['heart18',1],['mask',0],['mask',6],['june',8],['wheel18',0],['lid18',0],['wheel18',96],['axle',32]];
 for(let starter of [['walk','break','use'],['walk','break','use'],['walk','break','use']]){
   const paths=new Set([0]);
   for(let state of paths){
    let progressed=false;
    for(let k=0;k<actions.length;k++){
      let [name,requires]=actions[k],bit=1<<k,node=nodes.get(name);
      if(!node||!starter.includes(node.act==='break'?'break':'use'))return false;
      if((state&bit)||(state&requires)!==requires||node.locked&&!(state&8))continue;
      progressed=true;paths.add(state|bit)
    }
    if(!progressed&&state!==511)return false
   }
   if(!paths.has(511))return false
 }
 return true
}
function initPlan18(){
 if(!stats.plan18)stats.seed18=2807;
 return stats.plan18||(stats.plan18=plan18())
}

// Buttercup Court. All dimensions relative to the sidewalk-facing center of each lot.
// A 30-unit resident owns the house. A 2.5-unit visitor can slip through gaps in the foundation.
// The first street object is removed at unload, so shared source shapes live for one build.
const lotShapes18=new WeakMap();
function* buildLot18(l){
 const {g,live,box,shade,tick,pad,done,extra}=l;
 const {role,kind,floor,style,finish=0,decor=0}=extra, side=floor?-1:1;
 const pink=0xfe7793,rose=0xd64264,berry=0xb63966,butter=0xffca29,apricot=0xff9e43,
  white=0xfff8df,cream=0xffdeb6,gold=0xe7a033,ink=0x392643,teal=0x127079,
  mint=0x5cd6bb,sky=0x69cfe9,skyD=0x3e71aa,wood=0x9d5350,oak=0xd48a5e,
  leaf=0x419355,lime=0x96cb4b,olive=0x317352,red=0xef3654,yolk=0xffaf26;
 const [paint,trim,tile,accent]=[[0xff9bb2,0xad395d,0x7e3461,0x5bc7bc],[0x9ce3d8,0x007f91,0x436ca0,0xff83a4],[0xffd38a,0x226c91,0x48579d,0xf17488],[0xdbadfe,0x893976,0x695790,0x68c9c4]][style%4];
 // Shell, floor plan, painted finishes, ornaments and resident are independent.
 const canopy=[[0xffa4b7,0xf5889b,0xffd0ba,0xffbcbe,0xffecbe],[0x61bd84,0x77ce7a,0xaacc5a,0xa0da70,0xffcd34],[0xbca3e8,0xe397d9,0xcdbaff,0xe8b3ff,0xffdf90]][decor];
 const sill=[white,cream,0xfff0ec][finish];
 const source=l.root?.parent?.children[0]||g;
 if(!lotShapes18.has(source))lotShapes18.set(source,{
   mats:new Map(),geo:new Map(),shapes:new Map(),
   unit:new T.BoxGeometry(1,1,1),ico:new T.IcosahedronGeometry(1,0),egg:new T.SphereGeometry(1,9,6)
 });
 const {mats,geo,shapes,unit,ico,egg}=lotShapes18.get(source);
 const put=(p,o,c,x,y,z,w=1,h=1,d=1)=>{
   if(!c.isMaterial){if(!mats.has(c))mats.set(c,lam(c));c=mats.get(c)}
   const m=mesh(p,o,c,x,y,z);m.scale.set(w,h,d);return m
 };
 const b=(p,x,y,z,w,h,d,c)=>put(p,unit,c,x,y,z,w,h,d);
 const o=(p,x,y,z,w,h,d,c,low=false)=>put(p,low?ico:egg,c,x,y,z,w,h,d);
 const B=(x,y,z,w,h,d,c,solid=true)=>{if(solid)box(x,y,z,w,h,d);return b(g,x,y,z,w,h,d,c)};
 const c=(p,x,y,z,r,h,col,n=12,rb=r)=>{
   const k=n+':'+(rb/r).toFixed(3);
   if(!geo.has(k))geo.set(k,new T.CylinderGeometry(1,rb/r,1,n));
   return put(p,geo.get(k),col,x,y,z,r,h,r)
 };
 const d=(p,x,y,z,r,h,col,n=14)=>{let a=c(p,x,y,z,r,h,col,n);a.rotation.x=pi*.5;return a};
 const tor=(p,x,y,z,r,t,col,n=16)=>{
   let k='t'+n+':'+(t/r).toFixed(3);
   if(!geo.has(k))geo.set(k,new T.TorusGeometry(1,t/r,6,n));
   return put(p,geo.get(k),col,x,y,z,r,r,r)
 };
 const ring=(p,x,y,z,r,t,col,n=16)=>{let q=tor(p,x,y,z,r,t,col,n);q.rotation.x=pi/2;return q};
 function batchAt(p,x,y,z,f){
   let q=new T.Group();f(q);let k=batch(q);k.position.set(x,y,z);p.add(k);return k
 }
 function heart(p,x,y,z,S,col){
  b(p,x,y,z,1.22*S,1.22*S,.36*S,col).rotation.z=.25*pi;
  for(let j of [-1,1])d(p,x+j*S*.436,y+.435*S,z,.609*S,.363*S,col,10)
 }
 function eyes(p,x,y,z,S){
  for(let j of [-1,1]){
    o(p,x+S*j*.35,y+.13*S,z,.095*S,.158*S,.096*S,ink);
    o(p,x+S*j*.35-.029*S,y+.21*S,z-.083*S,.034*S,.049*S,.029*S,white,true);
    o(p,x+S*j*.57,y-.071*S,z,.118*S,.068*S,.05*S,pink,true)
  }
  mesh(p,new T.TorusGeometry(S*.299,S*.05,5,12,pi*.82),ink,x,y-.054*S,z-.026*S).rotation.z=pi*1.09
 }
 function bow(p,x,y,z,S){
   for(let j of [-1,1]){
    o(p,x+j*S*.74,y+.05*S,z,.81*S,.64*S,.34*S,red).rotation.z=j*.16;
    b(p,x+j*.42*S,y-.67*S,z+.08*S,.41*S,1.4*S,.17*S,rose).rotation.z=j*.41
   }
   o(p,x,y,z-.26*S,.45*S,.44*S,.37*S,pink)
 }
 // Bake repeated, opaque multi-part decorations once. The final street batch applies
 // the same per-vertex lighting to each copy at its actual place in the world.
 function stamp(p,key,x,y,z,r,make){
   let m=shapes.get(key);
   if(!m){
    const source=new T.Group();make(source);m=batch(source).children[0];shapes.set(key,m)
   }
   return put(p,m.geometry,m.material,x,y,z,r,r,r)
 }
 function bloom(p,x,y,z,r,col){
   stamp(p,col,x,y,z,r,q=>{
    for(let j=0;j<5;j++){let a=j*tau/5;
     o(q,.61*sin(a),.61*cos(a),0,.44,.6,.31,col,true).rotation.z=-a
    }
    o(q,0,0,-.3,.46,.46,.44,yolk,true)
   })
 }
 // Repeated ornaments are shared across the front garden and the wallpaper.
 function motif(p,x,y,z,r,col){
   if(!decor)return bloom(p,x,y,z,r,col);
   if(decor===1){
    stamp(p,'citrus',x,y,z,r,q=>{
     for(let s of [-1,1])o(q,.43*s,.49,0,.73,.33,.27,s<0?lime:leaf,true).rotation.z=s*.58;
     o(q,0,-.21,-.21,.78,.83,.75,butter,true);
     o(q,.19,.09,-.85,.22,.21,.13,white,true)
    })
   }else{
    stamp(p,'pinwheel'+col,x,y,z,r,q=>{
     for(let s of [-1,1]){
      b(q,s*.43,s*.5,0,.83,1.11,.25,col).rotation.z=.41;
      b(q,-s*.5,s*.43,.06,1.11,.83,.26,sky).rotation.z=.41
     }
     o(q,0,0,-.19,.35,.35,.36,yolk,true)
    })
   }
 }
 // Whose book, market basket or flowerpot was left on the porch?
 function keepsake(x,z){
   let X=x+2.73*side,y=7.78;
   if(!decor){
    c(g,X,y+1.14,z,1.68,2.28,oak,9,1.13);
    c(g,X,y+2.25,z,1.73,.46,apricot,9);
    for(let i=-1;i<=1;i++)bloom(g,X+1.22*i,y+3.24+cos(1.65*i),z+.23*i,1.03,i?white:pink);
    box(X,y+1.71,z,3.19,3.42,2.93)
   }else if(decor===1){
    b(g,X,y+.78,z,5.21,1.56,3.59,oak);
    b(g,X,y+1.23,z,5.49,.39,3.85,wood);
    for(let j=-1;j<=1;j++)motif(g,X+j*1.59,y+2.07,z,1.09,butter);
    box(X,y+1.13,z,5.26,2.3,3.47)
   }else{
    for(let j=0;j<2;j++){
     const q=group(g,X,y+.5+j*1.04,z);q.rotation.y=(j?1:-1)*.14;
     b(q,0,0,0,5.3,1,4.1,j?skyD:rose);
     b(q,-.11,0,0,5.1,.6,4.18,white);
     b(q,-1.32,-.26,-2.4,.57,.13,.82,butter)
    }
    box(X,y+1.03,z,5.18,2.04,4.31)
   }
 }
 function bush(x,y,z,W,H,D){
   forest25.add(1,'bloom',l.world(x,y,z),W*.62,H,D*.59,false);
    box(x,y+H*.42,z,W*.875,.84*H,D*.77);shade(x,y,z,W*2.2,D*2,.5)
 }
 function tree(x,z,r){
   forest25.add(1,decor===0?'oak':decor===2?'copper':'blossom',l.world(x,0,z),r*.61,r*.64,r*.61,true);
    box(x,r*17,z,r*6.2,34*r,r*6.2);
   box(x,40*r,z,32*r,24*r,32*r);box(x,56*r,z,23*r,13*r,23*r);
   shade(x,0,z,65*r,59*r,.62);shade(x,0,z,19*r,19*r,.72)
 }
 // A colonnade of identical flower stands one toy can hide beneath.
 for(let s of [-1,1]){
   const x=s*65,z=112;
   for(let k of [-1,1])B(x+8*k,3.02,z,1.6,6,9,cream);
   B(x,6.21,z,20.4,1.74,11.65,white);B(x,7.92,z,18,2,10.5,trim);
   b(g,x,8.96,z,16.9,.13,9.52,wood);
   for(let k=-2;k<=2;k++){
    let a=x+k*3.46,y=12+1.31*cos(2*k);
    c(g,a,10.7,z,.18,4,decor===2?oak:leaf,6);motif(g,a,y,z-.88,1.88,k%2?white:accent);
    o(g,a+.89,10.4,z-1.31,1.44,.49,.58,leaf,true).rotation.z=.49
   }
   shade(x,0,z,33,23,.68);
   const v=s*26;
   for(let i of [-1,1])B(v+i*5,2.71,135,1.12,5.42,7.72,wood);
   B(v,5.63,135,13.7,1.09,9,accent);
   for(let h of [6.53,7.32])B(v,h,135,12.7,.74,8.45,white,false);
   box(v,6.93,135,12.7,1.48,8.45);b(g,v,7.77,135,1.4,.25,8.5,trim);
   shade(v,0,135,24,19,.57);
   if(s===side)keepsake(v,135);
   for(let j=0;j<5;j++){
    const X=s*[29.3,41.8,54,76.8,92.9][j];
    const H=7.22+j%2;
    B(X,H*.46,98,1.51,H,1.17,sill);
    if(!finish)c(g,X,H,98,.14,1.85,paint,4,1.16);
    else if(finish===1)o(g,X,H,98,1.07,1.08,1.04,gold,true);
    else b(g,X,H,98,1.51,1.51,1.08,accent).rotation.z=pi/4;
    if(j<4&&j!==2)for(let y of [2.12,5.18]){
      const span=[12.5,12.2,22.8,16.1][j];B(X+s*span*.5,y,98,span-1.24,1.17,.86,white,false)
    }
   }
   // An opening in the fence keeps the low flower table reachable.
   box(41.65*s,2.95,98,24.7,5.77,.9);box(84.85*s,2.95,98,16.1,5.77,.9);
   yield;
   tree(s*121,141,s===side?1.21:.87);
   bush(105*s,0,103,16,9,12);bush(s*77,0,138,18,9,12);
   if(role!=='park'){
    tree(s*126,role==='train'?165:182,1.07);
    bush(122*s,0,242,28,12,17)
   }
   yield;
 }
 const pavers=[[0xf3d8b5,0xffe3be],[0xd99083,0xe9b09b],[0xacd1db,0xdaebed]][finish];
 for(let j=0;j<8;j++){
   let z=99.56+j*7.26;
   B(0,.049,z,22,.098,7.13,pavers[j%2]);
   for(let k of [-1,1])b(g,k*10.51,.103,z,1,.044,7.17,white)
 }
 for(let s of [-1,1])for(let n=0;n<14;n++){
   let x=(15+n*.88)*s,z=99+n*2.21;
   if(!(n%2))forest25.add(1,n%4?'daisy':'buttercup',l.world(x,.015,z),.89,.79,.89);
 }
 yield;
 if(role==='park'){yield* garden();return}
 // Human-height residents’ doors and two small foundation crawlways.
 const villa=kind==='villa',shop=kind==='shop',H=villa?79:shop?55:47;
 {
   const doorZshift=role==='train'?-24:0,U=(x,y,z,w,h,d,col)=>b(g,x,y,z+doorZshift,w,h,d,col);
   U(97.2,17.6,192,1.02,35.2,20,trim);U(97.87,17.7,192,.44,32.92,17,paint);
   for(let s of [-1,1]){
    U(98,17.5,192+s*9.62,2.63,35.02,1.43,white);
    U(98.14,10.21,192+s*3.82,.44,7.63,6.1,trim)
   }
   U(98.12,34.96,192,3.3,1.5,22.11,white);
   U(98.41,24,192,.31,13,14.5,trim);
   for(let s of [-1,1])for(let t of [-1,1]){
    U(98.67,24+t*3.19,192+s*3.57,.22,5.83,6.47,t>0?0xffde91:0xffb568);
    U(98.81,24+t*3.19,192+s*3.57,.19,1.92,1.92,white).rotation.x=.7854
   }
   U(98.61,24,192,.67,13,.61,white);U(98.61,24,192,.65,.54,14.5,white);
   for(let s of [-1,1])U(98.24,10.27,192+s*3.82,.37,6.08,4.9,paint);
   U(98.13,2.39,192,.27,2.03,14.79,trim);
   U(98.29,15.65,198.68,.56,4.13,1.66,gold);
   for(let k of [-1,1])U(98.34,2.38,192+k*6.33,.28,.33,.33,gold);
   if(shop){
    U(98.32,15.31,192,.53,2.47,6.47,white);
    U(98.62,15.33,192,.18,1.88,5.85,trim);
    for(let j=0;j<3;j++)U(98.751,15.36,192+1.33*(j-1),.085,.86,.83,gold).rotation.x=.7854
   }
   U(102,.19,192,9.79,.31,17.35,accent);
   for(let k of [-1,1])U(102,.36,192+k*7.26,9.69,.064,.54,white);
   o(g,98.84,16,198.71+doorZshift,.87,.76,.76,gold);
   l.action(101,1.54,192+doorZshift,'Visit '+family26[role][0],()=>enter26(l.num),6.6);
 }
 
 houseTrim25(g,H,93.74,149.46,trim,sill);
 for(let s of [-1,1]){
  panel25(g,finish===0?4:finish===1?10:7,s*54,21.9,151.181,81.59,43.5,0,paint);
  if(villa)panel25(g,4,s*48,62,151.393,95.99,32,0,paint);
  if(shop)panel25(g,10,s*48,50,151.393,95.99,8.14,0,trim);
  panel25(g,4,s*96.82,22,180.72,48.45,43.85,0,paint,s*pi/2);
  for(let j=0;j<2;j++){
    if(role==='train'&&j===1||s===1&&j===(role==='train'?0:1))continue;
    let z=168+24*j;
    panel25(g,j===0?8:13,s*97.11,24,z,15,20,0,0xffffff,s*pi/2);
    for(let k of [-1,1])b(g,s*97.24,24,z+k*7.8,1.15,20.21,.98,white);
    b(g,s*97.21,24,z,.89,20,.73,white);
    b(g,s*97.24,24,z,1.14,.89,15.75,white);
    b(g,s*97.3,34.6,z,1.19,1.67,18.3,white);
    B(s*97.55,13.74,z,2.09,1.26,18,white)
  }
  if(villa)panel25(g,10,s*96.66,62,198,89.76,32,0,paint,s*pi/2);
  yield
 }
 for(let s of [-1,1]){
   B(s*54,22,153,82,44,3.4,paint);
   B(s*95,22,182.35,3.4,44,57.3,paint);
   B(s*95,26.35,217.5,3.4,35.3,13,paint);
   B(s*95,22,232.7575,3.4,44,17.515,paint);
   gapDoors28(g,box,s*96.7,217.5,s,paint,trim,((roles18.indexOf(role)+s)%3)!==0&&s===1||s===-1&&['clock','tea'].includes(role),true);
   for(let [lo,hi] of [[205.05,211],[224,240.99]])b(g,96.67*s,2.42,(lo+hi)*.5,.23,4.84,hi-lo,paint);
   shade(96.8*s,.216,217.5,14.42,21,.51);
   B(s*13.57,19,151,2.93,38,3.84,white);B(s*14,2.2,151,4.32,4.46,4.4,cream);
   b(g,s*13.6,19,149,1,35,.61,trim);
   for(let y of [2,37.68])b(g,s*54,y,151.21,80.89,1.6,1.22,sill);
   if(finish===1){
    b(g,s*54,5.72,151.05,81.2,6.04,.86,wood);
    for(let k=0;k<8;k++)b(g,s*(19.35+10*k),5.85,150.56,8.76,3.81,.57,oak);
    b(g,s*54,8.84,150.83,81.63,.89,1.23,cream)
   }else if(finish===2){
    for(let j=0;j<7;j++)b(g,s*(21+j*11.1),5.89,150.98,3.41,3.41,.88,j%2?accent:white).rotation.z=pi*.25;
    for(let y of [3.12,8.75])b(g,s*54,y,150.88,81.31,.63,.97,white)
   }
   // Broken interior skirting reveals the same opening from both sides.
   b(g,s*92.86,16,196.77,.9,1.5,88.62,white);
   b(g,s*92.86,3.6,181.735,.9,1.5,58.53,white);
   b(g,s*92.86,3.6,232.52,.9,1.5,17.04,white);
   for(let x of [38,75])windowPane(s*x,22,151.13,shop?23:20,21,trim);
   for(let k=-1;k<=1;k++)motif(g,s*38+k*6.72,11.37,149,2.92,k?pink:white);
   if(villa)for(let x of [38,75,12])windowPane(s*x,61,151.13,16,20,trim);
   if(shop||villa&&s===side){
     yield;
     if(s===side)B(s*66,15.14,133,2.34,30.28,2.34,sill);
     const w=s===side?74:63,N=finish===1?7:11;
     for(let i=0;i<N;i++){
       let x=(54+(i-(N-1)*.5)*w/N)*s,col=i%2?sill:finish===1?trim:accent;
       b(g,x,33.44,141.5,w/N-.09,1.51,21,col).rotation.x=-.34;
       if(!finish)d(g,x,29.95,131.75,w/(2*N),1.6,col,10);
       else if(finish===1)b(g,x,29.03,131.75,w/N-.09,3.28,1.68,col);
       else b(g,x,29.95,131.75,w/N*.7,w/N*.7,1.64,col).rotation.z=pi*.25
     }
     for(let k=0;k<4;k++)box(54*s,30.86+1.54*k,134.55+4.59*k,w,1.89,4.51);
   }else if(finish){
     // Individual hoods keep the windows visible on the smaller facades.
     for(let ax of [38,75]){
      const x=ax*s;
      b(g,x,34.2,146.43,26.23,1.49,9.21,finish===1?trim:accent).rotation.x=-.21;
      b(g,x,32.81,142.1,26.18,1.69,1.08,sill);
      box(x,34.04,146.43,26.23,1.9,9.24)
     }
   }
   yield
 }
 B(0,41.71,153,26,6.58,3.42,paint);
 B(0,38.86,151,31.1,2.25,4.16,white);
 B(0,22,242.77,193,44,3.4,paint);
 B(0,44.79,198,193,1.88,93,white);
 if(H>46)B(0,(H+45.71)/2,198,193,H-45.71,93,paint);
 B(0,H,197,198,2.22,99,white);
 // One indexed surface for each patterned floor, including all checker squares.
 const floorKey='floor'+finish;
 if(!shapes.has(floorKey)){
   const rows=finish===2?7:14,columns=[1,5,15][finish];
   const colors=[[0xe9b184,0xf6bd94],[0xc58e72,0xd49e7d],[0xc4e7ec,0xfef7e5]][finish].map(s=>new T.Color(s));
   const points=[],indices=[],tints=[];
   for(let row=0;row<rows;row++)for(let j=0;j<columns;j++){
     const off=points.length/3,w=188/columns,h=86.6/rows;
     const x=-94+j*w,z=154.68+row*h;
     points.push(x,.16,z,x,.16,z+h,x+w,.16,z+h,x+w,.16,z);
     indices.push(off,off+1,off+2,off,off+2,off+3);
     const color=colors[(row+j)%2];
     for(let i=0;i<4;i++)tints.push(color.r,color.g,color.b)
   }
   const deck=new T.BufferGeometry();
   deck.setIndex(indices);
   deck.setAttribute('position',new T.Float32BufferAttribute(points,3));
   deck.setAttribute('color',new T.Float32BufferAttribute(tints,3));
   deck.computeVertexNormals();shapes.set(floorKey,deck)
 }
 put(g,shapes.get(floorKey),0xffffff,0,0,0);
 b(g,0,.068,154.7,25.3,.14,.41,oak);
 yield;
 box(0,.08,198,188,.16,87.1);
 shade(0,0,153,221,63,.62);
 // A mirrored service room and a short wall shape each of the two floor plans.
 let ux=side*64;
 const partitionX=side*(shop||role==='train'?42:51);
 B(partitionX,18.84,163,2.2,37.6,16.5,paint);
 for(let y of [1.98,21.2,37.5])b(g,0,y,240.96,187,1.4,1.3,sill);
 yield;
 if(finish===1){
   b(g,0,10.83,240.8,186.7,17.81,.8,wood);
   for(let i=-7;i<=7;i++){
    let x=i*12.13;
    b(g,x,11.42,240.33,10.53,14.41,.49,oak);
    b(g,x,11.42,240.01,8.91,12.44,.38,wood)
   }
   b(g,0,19.81,240.55,186.67,1.02,1.12,gold)
 }
 for(let j=-10;j<=10;j++){
   const x=j*8.57;
   if(!finish)b(g,x,29.7,240.93,2.61,15.46,.41,cream);
   if(finish===2){
     b(g,x,29.7,240.89,5.55,5.55,.63,sill).rotation.z=pi*.25;
     for(let s of [-1,1])b(g,x+4.24*s,29.7+5.04*s,240.91,2.54,2.54,.52,accent).rotation.z=pi*.25
   }
   // Wall panels line up between the four windows.
   if(abs(abs(x)-38)>12&&abs(abs(x)-82)>12){
    if(!decor)heart(g,x,29.7,240.28,1.38,accent);
    else if(decor===1){
      for(let s of [-1,1])o(g,x+.75*s,29.7+.42*s,240.23,1.12,.59,.41,s>0?leaf:lime,true).rotation.z=.56*s
    }else d(g,x,29.7,240.23,1.71,.64,accent,10)
   }
 }
 for(let s of [-1,1]){
   // Purely decorative strip behind the furniture, clear of the toy exits.
   if(!finish){
    for(let j=0;j<6;j++)b(g,s*93.12,28,159+j*8.72,.68,20.24,3.21,cream)
   }else if(finish===1){
    b(g,s*93.1,9.16,181,.7,12.86,49.2,wood);
    for(let j=0;j<5;j++)b(g,s*92.74,9.28,161+j*9.84,.41,9.42,8.33,oak)
   }else{
    for(let j=0;j<6;j++)b(g,s*93.17,30,161+j*8.5,.64,5.75,5.75,sill).rotation.x=pi*.25
   }
 }
 yield;
 for(let x of [-82,-38,38,82])windowPane(x,28.63,240.16,18.23,13.59,trim);
 for(let s of [-1,1]){
   const x=s*36;
   for(let u of [-1,1])B(x+u*4.8,2.87,190,1.01,5.61,8.4,gold);
   B(x,5.94,190,12.41,1.17,10.64,white);
   if(!decor)o(g,x,7.09,190,6,.82,5.25,accent);
   else if(decor===1){
    c(g,x,7.13,190,5.17,1.45,oak,10);
    c(g,x,7.86,190,4.31,.18,cream,10)
   }else{
    b(g,x,7.12,190,11.5,1.43,9.74,accent);
    for(let j=-1;j<=1;j++)b(g,x+j*3.34,7.12,190,1.51,1.54,9.89,sill)
   }
   box(x,7.15,190,10,1.4,9);
   shade(x,.17,190,25,22,.7)
 }
 function windowPane(x,y,z,w,h,paint){
   b(g,x,y,z,w+3.08,h+3.09,1.88,white);
   b(g,x,y,z-1.04,w,h,1.26,0x36546d);
   windowTrim25(g,x,y+1,z-1.83,w-1.1,h-2.4,x*side<0&&y>40,finish===2);
   
   b(g,x,y,z-1.96,1.01,h,.37,white);b(g,x,y,z-1.96,w,.96,.38,white);
   for(let i of [-1,1])b(g,x+i*(w*.5+1.42),y,z-1.43,2.42,h+1.2,.98,paint);
   if(finish===1)b(g,x,y+h*.51,z-1.56,w+6.18,1.68,1.31,wood);
   if(finish===2)b(g,x,y+h*.31,z-2.03,w,.76,.47,white);
   B(x,y-h*.5-1.32,z-1.13,w+6.39,1.77,3.46,white);
 }
 yield;
 
 // The oversized confectioner's roof has a ridge one can walk along.
 for(let s of [-1,1]){
   const z=197+s*26;
   panel25(g,5,0,H+12,z,205,2.91,57.94,tile).rotation.x=s*.40;
   b(g,0,H+1.81,197+s*52.4,206,3.3,3.13,trim);
   for(let j=0;j<7;j++){
    const jz=197+s*(3.76+j*7.44),jy=H+22.93-(j+.5)*3.167;
    box(0,(jy+H)*.5+1,jz,204,jy-H+2,7.42);
    b(g,0,jy+.85,jz,204,1.33,1.61,trim)
   }
   const triangle=new T.BufferGeometry();
   triangle.setAttribute('position',new T.Float32BufferAttribute([-52,0,0,52,0,0,0,22,0],3));triangle.computeVertexNormals();
   mesh(g,triangle,paint,s*96.45,H,197).rotation.y=s*pi*.5;
 }
 b(g,0,H+23.39,197,206,3.43,4.77,tile);
 B(ux,H+23,217,11,24,12,trim);
 B(ux,H+35.6,217,13,3.31,14,white);
 // Round cameo plaque. Shapes correspond to the objects found inside.
 function cameo(p,x,y,z,r,motif){
  const u=group(p,x,y,z);u.scale.setScalar(r);
  d(u,0,0,0,1,.19,trim,20);d(u,0,0,-.119,.896,.12,white,20);tor(u,0,0,-.18,.887,.044,yolk,18);
  if(motif==='tea'){
    tor(u,-.44,.062,-.27,.256,.062,rose,12);
    c(u,.049,.04,-.26,.489,.547,pink,14,.344);d(u,.058,.068,-.695,.141,.18,white);heart(u,.052,.06,-.801,.112,rose);
    ring(u,.05,.319,-.26,.484,.043,rose);c(u,.05,-.273,-.32,.572,.085,gold,15)
  }else if(motif==='train'){
    b(u,0,.045,-.25,1.18,.422,.22,skyD);b(u,-.283,.295,-.25,.5,.476,.19,sky);
    b(u,-.307,.506,-.25,.69,.11,.22,ink);b(u,.344,.273,-.25,.157,.329,.19,ink);
    for(let v of [-.378,0,.378]){d(u,v,-.264,-.289,.173,.169,red);d(u,v,-.264,-.382,.081,.03,gold)}
  }else if(motif==='bakery')cookie(u,0,0,-.252,.676);
  else if(motif==='nursery'){
   c(u,0,0,-.45,.445,.93,sky,14);c(u,0,.431,-.45,.456,.203,red);heart(u,0,-.065,-.921,.229,white)
  }else if(motif==='clock'){
   d(u,0,-.084,-.26,.647,.14,butter,22);eyes(u,0,-.06,-.331,.585);bow(u,-.42,.438,-.398,.295)
  }
 }
 function cookie(p,x,y,z,r){
   d(p,x,y,z,r,.23*r,oak,14);d(p,x,y,z-.145*r,r*.935,.145*r,0xffb957,14);
   for(let j=0;j<8;j++)d(p,x+sin(j*pi/4)*r*.722,y+cos(j*pi/4)*r*.722,z-.24*r,r*.08,r*.069,gold,6);
   heart(p,x,y,z-.322*r,r*.441,rose)
 }
 if(!villa&&!shop){
  for(let s of [-1,1]){
   panel25(g,5,s*13.1,H+6.7,158,30,2.25,33,tile).rotation.z=-s*.48;
   b(g,s*13.1,H+6.7,141.04,30,2.88,1.67,white).rotation.z=-s*.48;
  }
  const tri=new T.BufferGeometry();tri.setAttribute('position',new T.Float32BufferAttribute([-26,0,0,0,14,0,26,0,0],3));tri.computeVertexNormals();
  mesh(g,tri,trim,0,H-1,142);box(0,H+3.62,158,30,9.8,30);
 }
 yield;
 cameo(g,0,45.23,139,8.39,role);
 for(let s of [-1,1]){
  B(19.3*s,11,147,2.01,22,2.45,trim);
  b(g,19.3*s,24,147,4.08,5.04,4.92,flat(0xffed9d));
  b(g,19.3*s,27,147,4.54,1.22,5.36,trim)
 }
 yield;
 // Only shops have the curbside produce counter and winding capsule vendor.
 if(shop){
   const vendorX=side*46,vendorZ=140;
   const base=group(g,vendorX,0,vendorZ);
   c(base,0,.87,0,5.38,1.74,trim,16,5.97);
   c(base,0,4.58,0,4.68,6.18,red,16,5.37);
   for(let h of [1.98,7.75])c(base,0,h,0,5.54,.56,gold,16);
   c(base,0,8.33,0,4.82,.65,white,16);
   b(base,0,4.62,-5.04,4.63,4.65,.51,cream);
   b(base,0,3.23,-5.36,3.28,1.71,.24,ink);
   d(base,0,5.71,-5.35,1.17,.36,trim);
   const handle=batchAt(live,vendorX,5.7,vendorZ-5.7,q=>{
     b(q,0,0,0,3.04,.82,.67,gold);o(q,.99,0,-.38,.58,.58,.58,white)
   });
   for(let j=0;j<28;j++){
     const a=j*2.3999,t=(j%7-3)/3,r=4.32*sqrt(1-.79*t*t);
     o(base,r*sin(a),14.48+4.43*t,r*cos(a),1.46,1.46,1.46,[mint,yolk,sky,rose,white][j%5])
   }
   const glass=new T.MeshPhongMaterial({transparent:true,opacity:.19,depthWrite:false,color:0x92efff,shininess:78});
   mesh(g,new T.SphereGeometry(6.81,18,14),glass,vendorX,14.62,vendorZ);
   o(base,-3.24,17.72,-5.02,1.22,.55,.58,white).rotation.z=.69;
   c(base,0,20.31,0,3.42,1.62,red,16,5.11);c(base,0,21.18,0,3.51,.43,gold,16);
   o(base,0,22.48,0,1.35,1.4,1.35,red);d(base,0,13.92,-6.68,2.78,.47,white);
   heart(base,0,13.62,-6.96,1.78,red);
   box(vendorX,4.14,vendorZ,10.26,8.28,10.59);
   box(vendorX,14.11,vendorZ,11.7,11.94,11.7);
   box(vendorX,20.71,vendorZ,8.47,1.54,8.47);shade(vendorX,0,vendorZ,26,24,.69);
   const bubble=batchAt(live,vendorX,3.44,vendorZ-5.1,q=>{
    o(q,0,0,0,1.14,1.14,1.14,white);ring(q,0,0,0,1.11,.098,gold);heart(q,0,0,-1.11,.57,red)
   });
   const code='patch18'+l.num;
   let spun=-10;
   const lever=l.action(vendorX,2.36,vendorZ-6.61,'Turn the handle',()=>{
    if(time<spun+1.43)return;
    spun=time;sound18('shop.winder');
    if((stats.lives18??3)<3&&!stats[code]){
      stats[code]=1;humanLife18();beat('shop.patch');save();toast('A patch kit!','♥  +1',5,2)
    }
    spark(l.world(vendorX,3.33,vendorZ-6.78),23,red,5)
   },5.38);
   tick((dt,t)=>{
    const q=clamp((t-spun)/1.29,0,1);
    handle.rotation.z=pi*2*q;
    bubble.visible=q<1;
    if(q<1){bubble.position.y=2.98+3.37*sin(q*pi)-1.6*q;bubble.position.z=vendorZ-5.6-5*q;bubble.rotation.z=q*pi*2}
   });
   yield;
   for(let n=0;n<3;n++){
     const x=-side*(38.5+n*10.24),z=140;
     for(let h of [.66,2.1,3.54,4.98])b(g,x,h,z,9.76,1.32,9.7,h<2?wood:oak);
     for(let k of [-1,1])b(g,x+k*4.42,3.18,z-4.83,.91,6.27,.56,wood);
     b(g,x,3.58,z-5.08,5.26,2.91,.13,white);
     let col=[red,lime,butter][(n+decor)%3];
     o(g,x,3.42,z-5.26,.99,.91,.27,col);
     o(g,x+.51,4.43,z-5.35,.65,.34,.19,leaf).rotation.z=.46;
     for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){
      let X=x+2.91*j,Z=z+i*2.9;
      o(g,X,5.68,Z,1.56,1.62,1.56,col);
      o(g,X+.54,7.14,Z,.83,.41,.38,leaf).rotation.z=.42
     }
     box(x,3.5,z,9.7,7,9.78);shade(x,0,z,15,18,.51)
   }
   yield
 }
 // One layout has a deep side gallery, the other a raised reading loft.
 if(floor){
   let x=-33;
   B(x,15.44,166,2.13,30.84,22.37,paint);
   B((x+partitionX)*.5,16,176.31,abs(x-partitionX)+1.82,1.48,2.13,white);
   B((x+partitionX)*.5,27.94,176.31,abs(x-partitionX)+1.82,22.35,2.07,paint);
   heart(g,(x+partitionX)*.5,23.44,175.02,2,trim);
   B(x,9.4,176,3.25,18.8,3.21,white);
 }else{
   B(28.92,10.23,159.83,23.58,1.78,9.78,white);
   B(30.05,1.45,160,3.44,2.9,9.19,trim);
   for(let j=0;j<3;j++){
    B(33.27+j*3,3+j*1.47,160,3,6+j*2.95,9.19,j%2?white:trim)
   }
   for(let j=0;j<3;j++)B(18.6+j*1.85,15,158,1.73,7.7,5.81,[mint,pink,butter][j]);
   B(18,5,158,1.91,10,5.67,wood)
 }
 yield;
 // The matching wallpaper gives way to a different hand-crafted mural in every house.
 const hues={tea:[rose,cream],clock:[trim,butter],train:[skyD,sky],bakery:[rose,apricot],nursery:[skyD,mint]};
 const [darkRoom,lightRoom]=hues[role];
 for(let s of [-1,1]){
   b(g,26.41*s,.181,193,2.16,.041,64,accent);
   for(let j=0;j<12;j++)b(g,s*26.43,.212,163+j*5.38,.91,.037,.91,j%2?white:butter).rotation.y=pi*.25;
   B(s*17.55,13.62,238,3.11,27.22,3.32,white);
   for(let h of [3,23.1])b(g,s*17.55,h,238,4,2.41,3.91,gold)
 }
 b(g,0,13.34,239,34,25.13,3.2,darkRoom);
 b(g,0,13.12,237.2,28.98,21.21,1,lightRoom);
 B(0,26.53,236.12,40.76,2.59,8.26,white);B(0,2.76,236.2,39.6,1.84,7.68,white);
 for(let n=-3;n<=3;n++)d(g,n*5.29,24.48,234.99,2.63,6.09,n%2?darkRoom:white,12);
 if(role==='tea'){
   for(let a of [-1,1]){
    o(g,a*3.39,17.16,234.65,2.21,5.42,1.72,0xb39bea).rotation.z=-.25*a;
    o(g,a*3.44,17.51,233.96,1.57,4.65,1.4,pink).rotation.z=-.25*a;
    heart(g,a*10.8,14.33,236.02,1.86,rose);
    c(g,a*10.95,6.3,235.02,2.18,4.68,pink,14,1.31);
    ring(g,a*10.95,8.5,235.02,2.25,.26,gold)
   }
   o(g,0,10.53,234.39,7.46,6.31,3.42,0xb39bea);d(g,0,10.51,231.9,5.64,1.37,0xb39bea,18);
   eyes(g,0,10.46,231,7.3);bow(g,4.79,15.56,230.11,2.03)
 }else if(role==='bakery'){
   for(let s of [-1,1])cookie(g,s*9,12.91,235,4.65);
   cookie(g,0,13,232.54,8.24)
 }else if(role==='train'){
   b(g,0,12.64,236,20,12,2.1,white);
   for(let s of [-1,1])b(g,s*4.46,16.4,234.79,11.7,.81,.48,skyD).rotation.z=.45*s;
   heart(g,0,14.31,234.35,2.5,red);
   for(let s of [-1,1])b(g,s*6.5,7.08,234.68,5.64,1.45,.61,red);
   // A smaller wooden train line leads from the doorway to the station.
   for(let j=0;j<23;j++)b(g,0,.18,156.93+j*3.25,11.14,.039,1.21,oak);
   for(let s of [-1,1])b(g,s*3.62,.22,192.74,.61,.057,74.64,gold)
 }else if(role==='nursery'){
   d(g,0,13,236.29,7.87,2.12,white);d(g,-3.69,15.74,235.4,6.74,2.22,lightRoom);
   for(let j=-1;j<=1;j++)bloom(g,j*9.15,16-j*j*3.17,233,2.11,j?white:butter)
 }else{
   for(let s of [-1,1])for(let k=-1;k<=1;k++)d(g,s*10,13+k*5,236.19,1.4,.88,trim);
   const arm=batchAt(live,0,22,234.92,q=>{
    b(q,0,-7,0,1.16,14,1,wood);d(q,0,-13,.14,3.56,2.02,trim);d(q,0,-13,-.92,2.7,.79,white);
    heart(q,0,-13,-1.83,1.79,rose)
   });
   tick((dt,t)=>arm.rotation.z=done('tea')?0:.45*sin(t*2.12))
 }
 yield;
 // The human-scale props double as vertical routes across the rooms.
 function table(x,z,h,col,w=37,depth=28){
   for(let s of [-1,1])for(let t of [-1,1]){
    let xx=x+s*(w*.5-2.71),zz=z+t*(depth*.5-2.71);
    B(xx,h*.48,zz,2.6,h*.94,2.6,wood);
    b(g,xx,2.18,zz,3.1,.76,3.1,gold)
   }
   B(x,h-1.14,z,w,2.3,depth,col);
   b(g,x,h-1.29,z,w+.27,.54,depth+.29,white);
   shade(x,.169,z,w*1.79,depth*1.92,.7)
 }
 function cup(x,y,z,r,col){
   c(g,x,y+.18,z,r*1.26,.42,white,18);
   ring(g,x,y+.44,z,r*1.114,.158,gold,18);
   c(g,x,y+.69*r,z,r,r*1.06,col,16,.64*r);
   c(g,x,y+1.207*r,z,r*.9,.29,wood,16);
   ring(g,x,y+r*1.223,z,r,.26,white);
   tor(g,x-r,y+.69*r,z,.421*r,.127*r,col);
   heart(g,x,y+.66*r,z-.821*r,r*.294,white);
   box(x,y+.6*r,z,1.7*r,1.2*r,1.7*r);
   shade(x,y,z,r*4.1,r*3.6,.65)
 }
 function pastry(x,y,z,r,col){
   c(g,x,y+.62*r,z,.87*r,1.19*r,col,12,r*.62);
   for(let i=0;i<3;i++)c(g,x,y+(1.25+i*.28)*r,z,(.73-i*.235)*r,.32*r,white,12,(.966-i*.23)*r);
   o(g,x,y+r*2.07,z,.3*r,.33*r,.3*r,red);o(g,x+r*.23,y+2.36*r,z,.27*r,.11*r,.14*r,leaf,true);
   box(x,y+.94*r,z,1.51*r,1.88*r,1.51*r)
 }
 if(role==='tea'||role==='bakery'){
   const tea=role==='tea';
   table(ux,191,14,tea?pink:mint);
   table(-ux,191,14,tea?trim:pink);
   for(let s of [1,-1])pad(ux*s,.17,211.67,34);
   if(tea){
    c(g,ux,15,191,7.83,1.88,white,16);ring(g,ux,15.86,191,7.82,.47,gold);
    o(g,ux,23,191,11.27,9.38,10.94,pink);
    box(ux,22.42,191,18.16,16.4,18.21);
    tor(g,ux-10.5,23.3,191,5.99,1.58,rose,16);
    let spout=group(g,ux+11,24.07,191);spout.rotation.z=-.69;
    c(spout,0,0,0,1.86,13,pink,12,3.86);
    ring(spout,0,6.62,0,1.93,.37,gold);c(spout,0,6.71,0,1.61,.1,ink);
    d(g,ux,23.8,180.8,4.87,2.71,white,20);eyes(g,ux,23.8,179.4,5.18);
    ring(g,ux,30.37,191,7.32,.64,white);
    c(g,ux,31.19,191,4.02,1.36,rose,18,7.97);o(g,ux,32.06,191,2.33,2.17,2.33,gold);
    box(ux,31.27,191,10,1.44,10);
    for(let i=0;i<3;i++){
     let puff=batchAt(live,0,0,0,a=>heart(a,0,0,0,1.12,white));
     tick((dt,t)=>{let u=(t*.36+i/3)%1;puff.position.set(ux+15.29+2.1*sin(u*3.22),29.54+u*12,191);puff.scale.setScalar(sin(pi*u)*1.22)})
    }
    yield;
    for(let i=0;i<3;i++){
     let r=10-2.6*i,y=14+i*5.02;
     c(g,-ux,y+2.47,189,r,4.91,pink,18);
     for(let h of [1.41,3.29,4.75])c(g,-ux,y+h,189,r+.12,.66,white,18);
     box(-ux,y+2.51,189,r*1.68,5.01,r*1.68);
     for(let k=0;k<9;k++)o(g,-ux+r*.91*sin(k*tau/9),y+5.03,189+r*.91*cos(k*tau/9),1,1.4,1,red,true)
    }
    for(let k=-1;k<=1;k++){
     c(g,-ux+2.54*k,31.1,189,.61,4,k?sky:butter,8);
     o(g,-ux+2.54*k,34.22,189,.61,1.46,.61,flat(yolk),true)
    }
    cup(-ux-12,14,182,3.88,mint);
    cup(ux-12.21,.18,222,4.55,pink);
    pastry(-ux+14.41,.18,222,2.94,mint)
   }else{
    for(let k=-1;k<=1;k++)for(let j of [-1,1]){
     if(j<0)yield;
     pastry(ux+11*k,14,191+6.14*j,4.58,[pink,mint,apricot][k+1]);
     let x=-ux+10.55*k,z=191+6.17*j;
     ring(g,x,15.37,z,3.12,1.76,oak);
     ring(g,x,16.3,z,3.12,1.45,k?rose:mint);
     for(let n=0;n<8;n++)b(g,x+sin(n*.785)*3.15,17.67,z+cos(n*.785)*3.15,1.28,.31,.51,n%2?white:butter).rotation.y=n*2.5;
     box(x,15.81,z,8.21,3.64,8.21)
    }
   }
   yield;
   for(let s of [-1,1]){
    let x=s*62;
    B(x,13,233,35,26,11,tea?trim:wood);
    b(g,x,13.7,227.41,31,21,.57,ink);
    for(let k=0;k<2;k++){
     let y=3.43+10.13*k;
     B(x,y,224.77,34,1.12,8.36,white);
     for(let j=-1;j<=1;j++)if(tea)cup(x+10*j,y+.57,224.78,3.33,k?mint:pink);
     else{cookie(g,x+10*j,y+4.74,224.21,4.19);box(x+10*j,y+4.69,224.2,7.88,8.2,1.33)}
    }
    yield
   }
 }else if(role==='train'){
   // The mail train shuttles between two tunnels, high enough for the tiny post crew.
   const h=23.23,z=199;
   B(0,h-.89,z,187,1.73,12.2,wood);
   for(let a of [-1,1]){
     B(a*65,h/2,z,6.94,h,8.22,oak);B(a*65,h-3,z,15.14,3.48,9.44,wood);
     b(g,0,h+.56,z+a*3.55,187,.72,.9,gold);
     // A covered side bay lets the whole train clear the wall before reappearing.
     B(a*115.5,h+7.31,z,43.02,20.26,18.76,paint);
     B(a*115.5,h+17.92,z,44.43,2.01,20.07,trim);
     for(let j=0;j<3;j++)b(g,137.05*a,h+8+j*2.1,z,1.22,1,13.48,white);
     const q=group(g,a*92.81,h,z);q.rotation.y=a*pi*.5;
     b(q,0,4,0,16,9,.83,trim);d(q,0,8.3,0,8,.82,trim);
     b(q,0,3.93,-.64,14.1,7.95,.63,ink);d(q,0,8,-.65,7.05,.59,ink);
     tor(q,0,8,-.63,7.68,.51,butter);
     for(let i=0;i<3;i++){
      let x=65*a+(i-1)*12.8,y=6.34;
      B(x,y,166,12.41,12.41,12.41,[butter,sky,pink][i]);d(g,x,y,172.32,4.74,.52,white);d(g,x,y,172.73,2.48,.42,trim);
      if(i===1){B(x,18.79,166,12.16,12.19,12.16,trim);b(g,x,18.97,172.36,6.5,6.5,.62,butter).rotation.z=.25*pi}
     }
     pad(55*a,.17,185.74,39);
     pad(65*a,.17,214.7,39);
     yield;
     table(ux*a,231,12,trim,41,15);
     for(let k=0;k<3;k++){
      let x=ux*a-13+k*13;
      B(x,16.53,231,11.67,9,10,k%2?white:cream);
      b(g,x,16.53,231,11.87,9.35,1.04,red);b(g,x,16.53,231,1.04,9.35,10.11,red);
      bow(g,x,16.56,225.64,1.72)
     }
   }
   for(let i=-90;i<=90;i+=4)b(g,i,h+.15,z,1.75,.51,10.6,oak);
   box(0,h+.42,z,185,.81,9.35);
   yield;
   const rail=batchAt(live,0,h+.94,z,q=>{
     b(q,0,2.91,0,19.34,1.67,8.14,red);
     let nose=d(q,3.07,6,0,3.54,11.8,skyD,14);nose.rotation.y=pi*.5;nose.rotation.x=0;
     for(let x of [-1,5.81,8.67]){let band=c(q,x,6,0,3.77,.63,x===8.67?ink:butter);band.rotation.z=pi*.5}
     b(q,-5.72,6.28,0,7.62,8.9,7.86,skyD);b(q,-5.72,11.3,0,9.14,1.31,8.88,red);
     b(q,-5.72,7.83,0,5.43,4.19,8.04,butter);b(q,-5.72,7.83,0,4.65,3.46,8.19,ink);
     c(q,5.02,10.55,0,1.66,3.74,ink,12,1.14);c(q,5.02,12.18,0,1.88,.69,red);
     b(q,-18.52,2.79,0,15,1.6,7.67,mint);b(q,-18.52,5.42,0,13.76,4,7.11,oak);
     b(q,-18.52,5.42,0,1.76,4.04,7.34,red);
     for(let x of [-23,-14,-6,0,6]){
      d(q,x,2,0,2.37,8.43,red);d(q,x,2,0,1.71,8.65,butter);d(q,x,2,0,.82,8.79,ink)
     }
   });
   let run=0;tick((dt,t)=>{
     if(done('train'))run+=dt*19;
     rail.position.x=side*((run+55)%226-105);
     rail.rotation.y=side<0?pi:0;
     rail.position.y=h+.92+(done('train')?.13*sin(t*24):0)
   })
 }else if(role==='nursery'){
   // Cot, mobile and a row of small illustrated drawers.
   const x=ux;
   B(x,8,192,37,4.1,27,white);B(x,10.75,192,35.4,2.47,25,sky);
   for(let s of [-1,1]){
     B(x+18.7*s,11.63,192,1.92,23.11,29.51,white);
     B(x,20.42,192+13.85*s,37.1,1.63,1.52,white);
     for(let j=-4;j<=4;j++)B(x+3.81*j,14,192+13.84*s,1.01,12,1.01,j%2?white:cream)
   }
   B(x,18,204,1.6,36,1.71,trim);b(g,x,35.69,196,1.4,1.41,18.3,trim);
   yield;
   const mobile=batchAt(live,x,34.1,190,q=>{
    for(let i=0;i<5;i++){
     let t=tau*i/5,x=sin(t)*10,z=cos(t)*10,y=6+cos(t*3)*2;
     b(q,x/2,0,z/2,.69,.69,10,white).rotation.y=t;
     c(q,x,-y/2,z,.16,y,butter,5);
     if(i%2)heart(q,x,-y,z,2.31,rose);else bloom(q,x,-y,z,2.61,i?mint:white)
    }
   });
   tick((dt,t)=>{mobile.rotation.y=t*.53});
   shade(x,.17,192,63,58,.62);
   B(-x,13,192,38,26,24,trim);
   for(let j=0;j<3;j++){
    let y=4.57+8.2*j;B(-x,y,179.36,35,7.66,2.71,j%2?white:cream);
    for(let a of [-1,1])o(g,-x+10*a,y,177.62,1.21,1.18,1.28,rose)
   }
   for(let i=-1;i<=1;i++){
    let u=-x+i*10;
    c(g,u,30,192,3.84,7.89,sky);c(g,u,34,192,4.12,1.69,red);
    heart(g,u,30,188,1.93,white);box(u,30.51,192,6.93,8.98,6.93)
   }
   for(let a of [-1,1]){
    pad(a*x,.17,214,40);
    let X=a*57;
    B(X,6.82,229,29,13.3,17,white);B(X,14,229,30.62,2.65,18,pink);
    bow(g,X,7.25,220,3.39)
   }
 }else if(role==='clock'){
   // The clock, the workshop and the garden gate share the same escapement.
   const y=H+50;
   // The tower grows from the roof of each shell, including the two-storey villa.
   B(0,y-19.5,185,61,69,37,trim);B(0,y+15,185,64,4,39,white);
   B(0,y+24,185,47,16,37,paint);B(0,y+32,185,50,4,41,tile);
   c(g,0,y+41,185,1.36,17,tile,4,28);o(g,0,y+51,185,3.56,3.91,3.5,gold);
   for(let x of [-27,27]){
    b(g,x,y-14,166,3.72,60,2.44,white);
    o(g,x,y+21,166,3.59,5.71,3.46,gold)
   }
   d(g,0,y,163,25.56,7.7,butter,32);tor(g,0,y,159,23.17,1.39,white,32);
   for(let i=0;i<12;i++){
    let a=i*pi/6;b(g,20*sin(a),y+20*cos(a),158.93,1.27,3.27,.69,trim).rotation.z=-a
   }
   eyes(g,0,y-1.61,158.56,23.37);bow(g,-17,y+17,156,7.31);
   const hand=batchAt(live,0,y,157.47,q=>{
    b(q,0,8.89,0,1.18,16,.84,berry);d(q,0,0,0,2.42,1.24,white);heart(q,0,16.67,0,2.45,red)
   });
   const glow=batchAt(live,0,y,159,q=>{
     tor(q,0,0,0,24.36,.91,flat(0xffeb7a),28);
     for(let j of [-1,1])for(let h of [-1,1]){
      let x=j*23,y=13.6*h;
      b(q,x,y,0,2,9,1,flat(0xffeb7a));b(q,x,y,0,7,2,1,flat(0xffeb7a))
     }
   });
   tick((dt,t)=>{hand.rotation.z=done('tea')?0:-t*.92;glow.visible=done('tea');glow.scale.setScalar(.99+.02*cos(4*t))});
   yield;
   for(let s of [-1,1]){
    table(s*64,190,15,trim);pad(s*64,.17,211,36);
    for(let i=0;i<2;i++){
     let r=i?6.82:8.67;
     const wheel=batchAt(live,s*(56+i*15.05),24,188,q=>{
       tor(q,0,0,0,r*.67,r*.187,i?oak:gold);d(q,0,0,0,r*.21,3.58,white);
       for(let j=0;j<12;j++){let a=j*pi/6;b(q,r*.84*sin(a),r*.84*cos(a),0,r*.214,r*.32,2.1,i?oak:gold).rotation.z=-a;
        if(!(j%3))b(q,r*.36*sin(a),r*.36*cos(a),0,r*.17,r*.68,1.8,gold).rotation.z=-a}
     });
     tick((dt,t)=>{wheel.rotation.z=(i?1:-1)*(done('tea')?0:t*.83)})
    }
    yield;
    B(s*64,23,191,2,16,1.7,oak);
    d(g,s*64,24,188,1.31,7,ink);B(s*64,24,191,17,2.01,1,wood);
    for(let i=-1;i<=1;i++){
      let x=s*62+i*13,h=26+8*cos(i*pi);
      B(x,h*.5,231,12.28,h,13,wood);b(g,x,h-6.15,224,10.36,10.68,1.4,gold);
      d(g,x,h-6.19,223,4.84,1.26,white);eyes(g,x,h-6.45,222,5.16);
      b(g,x,h*.27,224,7.67,h*.47,1.29,ink);d(g,x,4.39,223,2.12,1.22,gold)
    }
   }
 }
 yield;
 function* garden(){
   // A rainbow marks the public entrance. Follow the path to a private arbor.
   for(let j=0;j<5;j++){
    const r=24+j*3.29;
    mesh(g,new T.TorusGeometry(r,1.88,7,24,pi),[skyD,mint,butter,apricot,rose][j],0,5,151);
   }
   for(let s of [-1,1]){
    for(let j=-1;j<=1;j++)o(g,s*31+j*7,5,151,8,7-j*j*2,7,white,true);
    box(s*31,5,151,22,10,10);
    for(let j=0;j<6;j++){
     let t=(j+.5)*pi/12;
     box(s*30.5*cos(t),5+30.5*sin(t),151,8+6*cos(t),7.63+5*sin(t),3.61)
    }
   }
   for(let j=0;j<7;j++)B(0,.041,157.58+j*6.81,14,.082,6.67,j%2?0xffecca:cream);
   for(let s of [-1,1]){
    B(32*s,9.5,207,6.78,19,67,olive);
    B(19*s,9.5,177,20,19,6.96,olive);
    for(let j=0;j<8;j++){
      let z=178+8*j;
      forest25.add(1,'crown',l.world(s*32,10.3,z),6.54,12.6,6.8);
      bloom(g,s*28,12.9+2*sin(j*3),z,2.17,j%2?pink:white)
    }
    for(let j=0;j<3;j++)bush(s*(14+j*8),0,171,8.5,6.7,7);
    B(9.21*s,7.97,175,2.27,16,3.7,white);
    B(9.21*s,2.19,175,3.07,4.41,4.08,gold);
    yield
   }
   B(0,9.5,237,62,19,7,olive);
   // Tiny flower chamber. The notes above June's box echo the tune players find here.
   for(let s of [-1,1]){
    for(let j=0;j<6;j++){
     const x=s*(11.5+j*2.4),y=3+1.8*cos(j*3.81),z=224-j*5;
     c(g,x,y*.5,z,.22,y,leaf,5);
     o(g,x+s*.66,y*.5,z,1.31,.43,.88,lime,true).rotation.z=s*.55;
     bloom(g,x,y,z,1.56,j%3?[pink,white][j%2]:butter)
    }
    yield
   }
   for(let k=-4;k<=4;k++){
    let x=k*5.73,y=11.61-3.56*cos(k*.78);
    o(g,x-.84,y-1.3,232,1.48,1.22,.82,cream,true);
    b(g,x+.31,y+.37,232,.52,3.86,.84,cream);
    b(g,x+1.08,y+1.73,232,1.91,.86,.84,cream).rotation.z=-.41;
    o(g,x+2.91,11.61-3.56*cos((k+.5)*.78),232,.37,.4,.34,butter,true)
   }
   shade(0,0,208,42,39,.54);
   B(0,15.63,176,19,6.61,5.11,olive);
   B(0,13.52,174,21,2.15,1.85,white);
   B(0,20.39,207,66,3.25,66,leaf);
   for(let n=0;n<10;n++)b(g,0,18.58,178+n*6.38,59,.9,3.25,olive);
   for(let j=0;j<7;j++){
    forest25.add(1,'crown',l.world((j-3)*8.49,13,176),8.39,10,8.1);
    bloom(g,(j-3)*8.49,17.1,169.1,3.04,j%2?pink:white)
   }
   yield;
   const door=batchAt(live,0,0,175,q=>{
    for(let j=-3;j<=3;j++){
     b(q,j*2.34,6.02,0,.61,12.13,.62,gold);
     d(q,j*2.34,11.83,0,.59,.81,yolk,8)
    }
    for(let h of [2.14,10.46])b(q,0,h,0,16.46,.92,.84,butter);
    d(q,0,6.49,-.61,3.84,.73,trim,18);d(q,0,6.49,-1,3.5,.53,butter,18);
    eyes(q,0,6.32,-1.29,3.7);bow(q,-2.49,9.3,-1.75,1.21)
   });
   const gate=box(0,6.05,175,16.39,12.1,1.49);
   let height=done('tea')?13.21:0;
   tick((dt,t,x,y,z)=>{
    const open=done('tea');
    if(!open)height=0;
    if(open&&height<13.21){
     if(height===0&&abs(x)<70&&z>134)sound18('petal.gate');
     height=min(13.21,height+10*dt)
    }
    door.position.y=gate.y1=gate.box.min.y=height;
    gate.y2=gate.box.max.y=height+12.1
   });
   const fireColor=flat(0xffeb72);
   const fire=batchAt(live,0,0,208,q=>{
    for(let j=0;j<33;j++)o(q,(8+sin(j*32)*3)*sin(j*4),3+3*cos(j*3),9*cos(j*4),.17,.24,.17,fireColor,true)
   });
   tick((dt,t)=>{fire.position.y=3.14+1.51*sin(t);fire.rotation.y=.26*t;fire.visible=done('tea')});
   yield;
   // A wind-up carousel. Turning the winding key sets the ride spinning.
   let X=side*81,Z=191;
   c(g,X,.25,Z,29,.54,cream,24);c(g,X,1.11,Z,26,1.26,pink,24);
   ring(g,X,1.77,Z,25.8,.41,white,24);
   for(let j=-2;j<=2;j++)box(X,.86,Z+j*10,2*sqrt(26*26-100*j*j),1.72,10);
   c(g,X,17,Z,5.62,31.3,trim,18);box(X,17,Z,10,31,10);
   for(let h of [4,25,32])c(g,X,h,Z,7.41,2.56,butter,16);
   c(g,X,32.32,Z,28.8,3.59,white,24);c(g,X,39.11,Z,2.32,10.1,pink,24,29);
   const bulb=flat(0xffe584);
   for(let j=0;j<24;j++){
    if(j===12)yield;
    let a=j*pi/12,x=sin(a),z=cos(a);
    let q=group(g,X+x*28.46,30.79,Z+z*28.46);q.rotation.y=a;
    d(q,0,0,0,3.68,1.6,j%2?pink:mint,10);
    d(q,0,0,.93,.84,1.81,bulb,8);
    if(!(j%2))b(g,X+x*15.4,39.38,Z+z*15.4,1.65,1.12,29.27,white).rotation.set(.35,a,0,'YXZ')
   }
   box(X,32,Z,47.51,4.8,47.51);box(X,37,Z,32,6.52,32);
   c(g,X,46,Z,.58,9,oak);b(g,X-4.15,49,Z,8.86,4.82,.67,butter);heart(g,X-4.15,49,Z-.38,1.71,rose);
   shade(X,0,Z,79,77,.63);
   yield;
   const carousel=group(live,X,0,Z),ponies=[];
   for(let i=0;i<6;i++){
     let a=i*pi/3,col=[white,sky,0xffda84][i%3];
     const pole=group(carousel,17*sin(a),0,17*cos(a));pole.rotation.y=a;
     c(pole,0,16,0,.41,30.22,gold,8);
     ponies.push(stamp(pole,'pony'+col,0,0,0,1,q=>{
       o(q,0,0,0,4.66,2.64,2.18,col);
       o(q,3.28,2.11,0,1.89,3,1.91,col).rotation.z=-.27;
       o(q,5,4,0,2.78,1.56,1.64,col);o(q,2.71,4.91,0,1.67,.99,1.45,rose);
       o(q,-4.62,-.61,0,2.58,1,1.07,rose).rotation.z=.98;
       b(q,0,.83,0,3.01,1.86,4.41,pink);
       for(let s of [-1,1]){
        o(q,4.45,4.19,s*1.57,.39,.49,.28,ink,true);o(q,3.71,5.33,s, .54,1.15,.57,col,true);
        o(q,s*2.96,-2.24,0,1.01,2.46,1.39,col).rotation.z=.47*s;
        o(q,s*3.87,-4.11,0,1.11,.78,1.43,trim,true)
       }
     }));
     if(i<3)yield
   }
   let winding=0;
   l.action(X,2.53,Z-7,'Spin the carousel',()=>{winding=11;sound18('carousel.wind')},5);
   tick((dt,t)=>{winding=max(0,winding-dt);carousel.rotation.y+=dt*(.085+winding*.115);ponies.forEach((p,i)=>p.position.y=10+3*sin(2*t+i+carousel.rotation.y))});
   // Kick off the springboards to reach a canopy of little picnic tables.
   const A=-X;
   for(let j=-1;j<=1;j++){
     const x=A+(j===0?-24*side:0),z=197+j*26;
     table(x,z,12,j?trim:mint,33,19);
     if(!j){cup(x,12,z,4.22,pink);pastry(x-10,12,z,2.28,mint)}
     else{
       for(let k of [-1,1]){
         const xx=x+k*10;
         B(xx,18,z,10,12,11,k<0?pink:butter);
         b(g,xx,18,z,1.65,12.03,11.21,white);
         b(g,xx,18,z,10.21,1.69,11.16,white);
         bow(g,xx,18.82,z-5.69,1.95)
       }
       B(x,24.98,z,33,2.02,14,white);
       b(g,x,25,z-7.01,33,.96,.45,rose);
       for(let j=-2;j<=2;j++)b(g,x+j*6.53,26.067,z,3.11,.117,13.71,rose);
       pad(x-side*21,0,z,39)
     }
   }
   yield;
   tree(119,227,.92);tree(-119,227,1.01)
 }
}

// Buttercup's pocket objects are defined at startup so their records survive unloading.
items16({
 tear18:['Blue sugar tear','Velvet’s only tear turned to sugar. Poppy bakes with these.','tear18'],
 heart18:['Biscuit heart','Still warm. It fits the heart-shaped hole behind a frozen grin.','heart18'],
 wheel18:['Red mail wheel','The little blue engine is missing a wheel like this.','wheel18'],
 lid18:['Cherry lid','A ridged lid, just the size of Pip’s pulley.','lid18']
});
function motif18(k){
 const Y='#ffca08',I='#101d3b',B='#54ccff',R='#ff4b54',P='#ff9aba',W='#fff6e0';
 const c=(x,y,r,f,s=2.7)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" stroke-width="'+s+'"/>',
 p=(d,f='none',s=2.7)=>'<path d="'+d+'" fill="'+f+'" stroke-width="'+s+'"/>',
 r=(x,y,w,h,a,f)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+a+'" fill="'+f+'"/>',
 heart=p('M32 48 16 32C3 16 23 10 32 21 41 10 61 16 48 32Z',R),
 smile=p('M19 31Q32 55 45 31',W)+c(24,24,3,I,0)+c(40,24,3,I,0);
 let m='';
 switch(k){
 case 'bear':case 'mouse':case 'bunny':{
  const bunny=k==='bunny',chef=k==='mouse',coat=bunny?'#b79aef':chef?'#81d7c9':'#e28a40',
  oval=(x,y,w,h,f,s=2.5)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+w+'" ry="'+h+'" fill="'+f+'" stroke-width="'+s+'"/>';
  for(let x of [12,52]){
   if(bunny){
    let u=x===12?21:43;
    m+=oval(u,19,8,16,coat)+oval(u,18,3.7,11,P,0)
   }else m+=c(x,24,chef?10:8,coat)+c(x,24,chef?6:4,P,0)
  }
  m+=oval(32,38,23,19,coat)+oval(32,46,11,7,W,0);
  if(chef)m+=p('M20 22V15C6 13 13 0 23 7Q32-3 41 7C51 0 58 13 44 15V22Z',W)+p('M20 17H44');
  if(k==='bear')m+=p('M14 22C12 1 52 1 50 22Z','#1b86dd')+r(12,20,40,5,2,B)+c(32,14,4,Y,1.6);
  for(let x of [23,41])m+=oval(x,35,2.9,4.1,I,0)+c(x-.68,34,.99,W,0)+oval((x-32)*1.47+32,41,3.5,1.86,P,0);
  m+=oval(32,42,3.6,2.1,I,0);
  if(bunny&&!won18('tea'))m+=p('M26 50Q32 44 38 50')+p('M18 37Q10 47 18 47Q25 47 18 37Z',B,1.6);
  else m+=p('M26 46Q32 54 38 46');
  break
 }
 case 'tea': m=p('M44 22Q61 12 61 28Q61 42 43 42V36Q54 36 54 28Q54 25 44 27Z',Y)+p('M4 16H30L35 25L41 16H51Q51 51 28 51Q4 51 4 16Z',P)+p('M8 51H51L44 56H15Z',Y)+p('M12 24Q12 37 18 39','none',2.8)+c(28,33,6,W);break;
 case 'clock': m=c(32,31,25,Y)+smile+p('M32 51Q10 33 14 59L32 55Q54 63 51 43Z',R)+c(32,52,5,P);break;
 case 'train': m=r(3,29,43,20,7,'#1b86dd')+p('M9 28V17L6 13V8H25V13L21 17V28Z',I)+r(31,9,26,39,3,B)+r(36,15,15,12,2,W)+r(26,5,35,7,3,Y)+p('M6 37H57V46H6Z',Y)+c(43,46,12,R)+c(43,46,5,W)+c(15,48,8,R)+c(15,48,3,W);break;
 case 'bakery':m=c(32,32,27,'#ffc15a')+c(32,32,21,'#fff0a3',1.6)+heart;break;
 case 'nursery': m=r(13,12,38,45,10,'#c1f2fa')+r(15,28,34,26,8,P)+r(9,7,46,11,4,R)+p('M15 11V14M21 11V14M27 11V14M33 11V14M39 11V14M45 11V14')+c(32,40,9,W)+c(32,42,4,R)+p('M32 39L35 35');break;
 case 'park': m=p('M3 48V37A29 29 0 0 1 61 37V48H45V37A13 13 0 1 0 19 37V48Z',R)+p('M12 42V36A20 20 0 1 1 52 36V42',Y,4)+c(11,46,8,W)+c(21,46,7,W)+c(45,46,7,W)+c(54,46,8,W);break;
 case 'tear18':m=p('M32 4Q12 28 12 39A20 20 0 1 0 52 39Q52 28 32 4Z',B)+c(25,34,5,W,0);break;
 case 'heart18':m=heart+c(21,24,3,W,0);break;
 case 'wheel18':m=c(32,32,26,R)+c(32,32,19,Y)+p('M32 13V51M13 32H51M19 19L45 45M19 45L45 19',I,4)+c(32,32,7,W);break;
 case 'lid18':m=r(6,17,52,33,12,R)+r(6,13,52,26,12,'#ff7b64')+p('M12 38V44M19 39V47M26 40V48M33 40V48M40 40V48M47 39V47M53 38V44')+c(32,25,6,W);break;
 case 'bonk':m=p('M16 25L26 30 21 6 34 18 44 3 43 23 60 21 49 36 61 49 40 46 31 60 25 42 5 53 12 36 2 15Z',Y)+c(32,32,9,R);break;
 default:return draw16(k)
 }
 return '<svg viewBox="0 0 64 64" fill="none" stroke="'+I+'" stroke-width="2.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+m+'</svg>'
}
const nativeArt18=art16;
art16=function(k){return ['tear18','heart18','wheel18','lid18'].includes(k)?motif18(k):nativeArt18(k)};
// The two panels form a visual sentence. The route button picks the next concrete object.
function picture18(who,face,text,a,b,route){
 if(!won18('tea')&&['mouse','bear','train'].includes(face))text='Perfect day! '+text;
 talk16(who,text,{face:['tea','clock','train','bakery','nursery','park'].includes(face)?'gear':face,action:'✓'});
 const e=document.querySelector('.talk16'),footer=e.querySelector('footer');
 e.classList.add('qTea18');e.querySelector('.med16').innerHTML=motif18(face);
 if(a&&b)footer.insertAdjacentHTML('afterbegin','<div class="flowTea18">'+motif18(a)+'<span>➜</span>'+motif18(b)+'</div>');
 if(route){
  const button=document.createElement('button');button.className='guideTea18';button.title='Follow clue';button.ariaLabel='Follow clue';button.innerHTML=icon('pin');
  button.onclick=()=>{closeStoryPanel13();followCourt18(route)};
  footer.insertBefore(button,$('accept16'))
 }
}
// A box tipped on its side and a low pastry stall. Both mouths face the
// garden path, away from passing adults. The old story keys still work.
function hideout28(l){
 const rail=l.extra.role==='train',k=rail?-1:1,xx=k*42.5,zz=117;
 // Original action coordinates are retained so the scene, targets, map
 // arrows and interaction ranges all come through the same quarter-turn.
 const toLot=(x,z)=>[xx+(z-130)*k,zz-k*x];
 function turn(p){const o=group(p,xx-130*k,0,zz);o.rotation.y=k*pi/2;return o}
 function place(fn){return (x,y,z,...a)=>{const [u,v]=toLot(x,z);return fn(u,y,v,...a)}}
 const g=turn(l.g),live=turn(l.live),world=place(l.world),solid=place(l.box),drop=place(l.shade);
 const box=(x,y,z,w,h,d)=>solid(x,y,z,d,h,w),
 shade=(x,y,z,w,d,a)=>drop(x,y,z,d,w,a);
 const room={...l,g,live,box,shade,world,action:place(l.action),target:place(l.target),
  tick:f=>l.tick((dt,t,x,y,z)=>f(dt,t,k*(zz-z),y,130+k*(x-xx)))};
 l.refuge28=world;
 const c=0xffedc1,ink=0x282e4b,red=0xc54143,amber=0xffbd38,oak=0xbf7140,brown=0x733721,cream=0xfff3de;
 function slab(x,y,z,w,h,d,color,hard=true){
   if(hard)box(x,y,z,w,h,d);return cube(g,x,y,z,w,h,d,color)
 }
 function dot(x,y,z,w,h,d,color){
   const o=mesh(g,unit27(12,8),color,x,y,z);o.scale.set(w,h,d);return o
 }
 shade(0,.037,130,39,32,.54);shade(0,.041,130,24,18,.82);
 if(rail){
  const bamboo=0xd48c52,blue=0x307e91;
  // Broken produce crate reused as a train shed. No purpose-built door.
  for(let q of [-1,1]){
   const Y=q>0?9.58:.089;
   slab(0,Y,130,21.66,q>0?.81:.178,14.52,oak);
   for(let n=-2;n<=2;n++)slab(0,Y+(q>0?.426:.101),130+n*2.86,21.51,.06,2.82,n%2?bamboo:0xca8048,false);
   for(let n of [-1,1]){
    slab(n*10.19,4.91,130+q*6.46,1.22,9.24,1.32,brown);
    for(let y of [1.59,4.71,8.28]){
     dot(n*10.19,y,130+q*7.18,.17,.181,.076,ink)
    }
   }
   for(let j=0;j<3;j++)slab(q*10.39,1.78+j*2.99,130,.741,2.68,11.77,j===1?bamboo:oak)
  }
  slab(0,4.73,136.44,19.29,9.07,.82,brown);
  for(let j=-2;j<=2;j++)slab(j*3.79,4.75,135.99,3.69,8.74,.21,j%2?oak:bamboo,false);
  // A torn paper parcel label on the street-facing side.
  slab(-10.821,4.89,130,.135,3.56,6.29,c,false);
  slab(-10.899,4.89,132.12,.083,2.46,1.21,blue,false);
  for(let i=0;i<3;i++)slab(-10.91,4.19+.69*i,129.24,.072,.24,3.36-.44*i,brown,false);
  for(let j=0;j<3;j++)slab(-6.23,1.67+j*3.01,123.41,6.91-j*1.03,2.66,.83,j===2?bamboo:oak);
  // Three horizontal brass bars, not a label.
  for(let j=-1;j<=1;j++)slab(-6.23,4.63+j*.64,122.95,2.84-j*.59,.31,.18,amber,false);
  // A tiny stretch of track and the trail of lost letters.
  for(let j=-6;j<=6;j++)slab(1.11*j,.259,130,.74,.099,4.58,brown,false);
  for(let d of [-1,1])slab(0,.328,130+d*1.89,16.8,.123,.19,amber,false);
  for(let i=0;i<4;i++){
   let x=1.4+2.62*sin(i*2.28),z=120.41-i*3.61;
   const mail=group(g,x,.061,z);mail.rotation.y=.4*cos(i*1.54);
   cube(mail,0,0,0,2.76,.105,1.83,cream);
   for(let d of [-1,1])cube(mail,d*.611,.061,-.253,1.58,.033,.076,0xd58d59).rotation.y=-d*.602;
   cube(mail,0,.094,.189,.46,.062,.43,red)
  }
 }else{
  // A cloth falls almost to the grass on the road side. An open hem on
  // the inside reveals Poppy's oven at toy height.
  const checks=tex(128,128,(ctx)=>{
    ctx.fillStyle='#fff5d5';ctx.fillRect(0,0,128,128);
    ctx.fillStyle='#cc3037a3';ctx.fillRect(0,0,64,128);ctx.fillRect(0,0,128,64);
    ctx.fillStyle='#9b272745';
    for(let n=0;n<128;n+=4){ctx.fillRect(0,n,128,1);ctx.fillRect(n,0,1,128)}
  });
  checks.wrapS=checks.wrapT=T.RepeatWrapping;
  const cloth=new T.MeshLambertMaterial({map:checks});
  function fabric(x,y,z,w,h,d){
   const geo=new T.BoxGeometry(w,h,d),a=geo.attributes.uv;
   for(let j=0;j<a.count;j++){let f=j>>2;a.setXY(j,a.getX(j)*(f<=1?d:w)/3.88,a.getY(j)*(f===2||f===3?d:h)/3.88)}
   mesh(g,geo,cloth,x,y,z);box(x,y,z,w,h,d)
  }
  for(let j of [-1,1])for(let a of [-1,1]){
   slab(j*10.42,6.38,130.48+a*6.39,1.37,12.76,1.43,oak);
   slab(j*10.42,.57,130.48+a*6.39,1.42,1.15,1.5,0x2c9089,false)
  }
  fabric(0,13.02,130.48,24.55,1.04,16.53);
  fabric(12.02,6.94,130.49,.48,12.1,16.34);
  fabric(-11.99,10.85,130.51,.51,4.08,16.27);
  fabric(0,7.57,138.59,23.55,10.46,.33);
  fabric(-3.84,11.88,122.36,16.57,1.42,.344);
  fabric(8.25,7.03,122.41,7.58,11.68,.397);
  for(let [x,z,r] of [[-4.8,130.6,5.8],[5.93,130.79,3.86]]){
   cyl(g,x,13.83,z,r,.56,cream,24);box(x,13.82,z,r*1.68,.56,r*1.68);
   ring(g,x,14.12,z,r-.41,.118,amber).rotation.x=pi/2;
  }
  for(let j=-1;j<=1;j++){
   const x=-4.71+j*2.38,z=130.34;
   dot(x,15.47,z,1.42,1.43,3.72,j?0xd78739:0xe59e49);
   for(let k=-1;k<=1;k++)dot(x,16.85-.11*k*k,z+k*1.8,.825,.122,.29,c).rotation.y=.45
  }
  box(-4.71,15.37,130.34,7.31,2.54,6.84);
  for(let k=0;k<3;k++){
   cyl(g,5.93,14.49+k*.76,130.79,3.02,.766,k%2?0x965038:0xc77934,20);
   for(let j=0;j<7;j++)dot(5.93+2.04*cos(j*2.02),14.84+k*.76,130.79+1.87*sin(j*2.02),.366,.19,.41,brown)
  }
  box(5.93,15.36,130.79,5.33,2.46,5.33);
  for(let i=0;i<15;i++){
   let x=.842+2.6*sin(i*2.34)+1.65*sin(i*.5),z=104.34+i*1.48;
   dot(x,.12,z,.21+.081*cos(i),.162,.231,i%3?amber:brown)
  }
 }
 return room
}

function* questLot18(l){
 const {g,live,action,shade,box,tick,done,win,world}=l,role=l.extra.role;
 const cream=0xfff7dc,gold=0xffb622,pink=0xff83ac,red=0xef3944,mint=0x29c39f,
 brown=0x934837,navy=0x17213b,blue=0x207bd2,glow=flat(0xffe854),ice=0x51dafa;
 const O=(p,x,y,z,w,h,d,c)=>oval17(p,x,y,z,w,h,d,c),
 R=roundBox,C=cyl,B=cube,D=rod12;
 const low=(p,x,y,z,w,h,d,c)=>oval17(p,x,y,z,w,h,d,c,true);
 const round=(p,x,y,z,r,h,c,n=18)=>C(p,x,y,z,r,h,c,n).rotateX(pi/2);
 function dynamic(x,y,z,make,parent=live){
   const a=new T.Group();make(a);const m=batch(a);parent.add(m);m.position.set(x,y,z);return m
 }
 const offer=(x,z,d,title,cb,pict,y=1.28)=>{
   const spot=action(x,y,z,title,cb,d);if(!spot)return;
   tick(()=>{
    if(nearby!==spot||!$('context')||$('context').querySelector('svg'))return;
    $('context').insertAdjacentHTML('afterbegin','<span class="hintTea18">'+motif18(typeof pict==='function'?pict():pict)+'</span>')
   });return spot
 };
 const pulse=(x,y,z,n,c=gold)=>{let v=world(x,y,z);spark(v,18,c,5);wave(v,c,4);sound18(n);beat(n);save()};
 const ping=(x,y,z,check)=>{
  let u=dynamic(x,y,z,p=>starStamp(p,0,0,0,.53,glow));
  tick((dt,t,a,h,b)=>{
   u.visible=check()&&abs(a-x)+abs(b-z)<(outside?26:34)&&h<12&&(!still28||abs(a-x)+abs(b-z)<13);
   if(u.visible){u.position.x=x-(role==='train'?2.16*duck28:0);u.position.y=y+.25*sin(3*t);u.rotation.y=atan2(a-x,b-z);u.rotation.z=t*.4}
  });return u
 };
 // A downward glance at a low entrance catches movement. The toys
 // remain approachable. They wait for a safe gap before stirring again.
 const outside=role==='train'||role==='bakery';
 const watch=outside?world(0,1,130):world(-l.extra.u,1,145-l.extra.v);
 let wait28=-1,still28=false,duck28=0;
 const nearHuman=()=>still28;
 tick((dt,t)=>{
  const hasPeople=humansMode18()!=='off'&&patrol18;
  if(hasPeople&&patrol18.passing28(watch,outside?58:70))wait28=t+1.42;
  still28=!!hasPeople&&wait28>t;
  duck28=mix(duck28,still28?1:0,1-Math.exp(-dt*(still28?8.7:2.7)))
 });
 const stage=()=>stats.bonds18?.[role]||0;
 function pet(parent,x,y,z,kind){
  const wool=kind==='bunny'?0xa68ae2:kind==='mouse'?0x8bdcd8:0xd7833d,cat=group(parent,x,y,z);
  const body=dynamic(0,0,0,p=>{
   O(p,0,1,0,.93,1,.72,wool);O(p,0,.97,-.22,.78,.78,.59,cream);
   O(p,0,2.33,0,1.29,1.12,1.01,wool);
   for(let s of [-1,1]){
    O(p,s*.61,.36,-.25,.465,.32,.56,wool);O(p,s*.63,.34,-.73,.31,.22,.115,pink);
    if(kind==='bunny'){
     O(p,s*.61,3.9,0,.49,1.21,.35,wool).rotation.z=-s*.31;
     O(p,s*.65,3.98,-.195,.31,.92,.19,pink).rotation.z=-s*.31
    }else{
     let r=kind==='mouse'?.79:.49;
     O(p,s*1.01,3.14,.12,r,r,.36,wool);O(p,s*1.01,3.14,-.13,.71*r,.71*r,.2,pink)
    }
    O(p,s*.52,2.45,-.9,.165,.244,.124,navy);O(p,s*.57,2.54,-1,.055,.071,.047,cream);
    O(p,s*.78,2.17,-.8,.18,.092,.115,pink);
    O(p,s*.264,1.46,-.738,.346,.246,.112,red).rotation.z=-s*.47
   }
   O(p,0,1.44,-.91,.184,.18,.13,gold);
   O(p,0,2.026,-.855,.56,.38,.24,cream);O(p,0,2.17,-1.11,.17,.118,.114,navy);
   if(kind==='mouse'){
    C(p,0,3.51,0,.63,.83,cream,14);
    for(let j=-1;j<=1;j++)O(p,j*.49,3.97-.13*j*j,0,.52,.48,.57,cream)
   }
   if(kind==='bear'){
    C(p,0,3.24,0,.84,.39,blue,15);O(p,0,3.45,0,.84,.31,.76,blue);O(p,0,3.17,-.62,.88,.094,.44,navy);
    round(p,0,3.46,-.69,.18,.12,gold)
   }
  },cat);
  const arm=dynamic(-.87,1.35,0,p=>O(p,-.19,-.44,0,.32,.58,.36,wool),cat);
  const other=dynamic(.87,1.35,0,p=>O(p,.19,-.44,0,.32,.58,.36,wool),cat);
  const grin=dynamic(0,1.93,-1.099,p=>{for(let i=-3;i<=3;i++)low(p,i*.075,i*i*.013,0,.06,.049,.043,navy)},cat);
  const bead=dynamic(.55,2.16,-.984,p=>O(p,0,0,0,.098,.157,.12,flat(ice)),cat);
  let pauseQ=0,a=0,shakeAt=-10;
  tick((dt,t,xx,yy,zz)=>{
    if(nearHuman())pauseQ=t+.53;
    let active=t>pauseQ;
    a=mix(a,active?0:1,min(.98,dt*15));
    let hx=x-xx+(parent===live?0:parent.position.x),hz=z-zz+(parent===live?0:parent.position.z),
      near=hypot(hx,hz)<9,tired=kind==='bunny'&&!done('tea');
    if(active){
      cat.rotation.y=mix(cat.rotation.y,.67*clamp(atan2(hx,hz),-1.5,1.5)+.32*sin(17*t)*clamp(1-t+shakeAt,0,1),min(1,dt*10));
      let waveNow=!done('tea')&&!tired&&t%5.2<2.72;
      arm.rotation.z=waveNow||near&&stage()?-2.22+.54*sin(t*11):-.27*sin(t*3.2);
      other.rotation.z=near&&stage()===2?2.2:.12-.24*sin(t*4);
      body.rotation.z=.047*sin(t*2.2)
    }
    if(!active){
      cat.rotation.y*=1-min(1,dt*13);
      arm.rotation.z=mix(arm.rotation.z,-.12,min(1,dt*16));other.rotation.z=mix(other.rotation.z,.12,min(1,dt*16));body.rotation.z=mix(body.rotation.z,0,min(1,dt*10))
    }
    cat.position.y=y+(active?(stage()===2?.33*abs(sin(t*4)):.05*sin(4*t)):0);
    if(kind==='mouse'){cat.position.x=x+3.82*a;cat.position.z=z+1.45*a}
    cat.rotation.x=-a*.15;grin.rotation.z=tired?pi:0;bead.visible=tired
  });
  return {root:cat,no(){shakeAt=time}}
 }
 function gear(p,x,y,z,r,c){
  round(p,x,y,z,r,.56,navy);round(p,x,y,z-.3,r*.91,.13,c);
  for(let i=0;i<8;i++)B(p,x,y,z-.413,r*1.66,r*.09,.11,gold).rotation.z=i*pi/8;
  round(p,x,y,z-.45,r*.29,.17,cream);round(p,x,y,z-.54,r*.13,.14,navy)
 }
 function heart(p,y,z,c,S=1){
  for(let a of [-1,1]) O(p,a*.52*S,y+.08*S,z,.72*S,1.226*S,.29*S,c).rotation.z=-a*.68
 }
 function teaHint(){
  if(done('tea'))return ['Smile again','Visit Velvet for a dance.',0,177,'tea'];
  if(!stats.rabbit18)return ['A smile of her own','Crack the glass around the sad rabbit.',0,177,'tea'];
  if(!has16('heart18'))return ['Sugar glass','Follow the crumbs under the checked tablecloth. Bake Velvet’s tear in Poppy’s oven.',0,125,'bakery'];
  return ['A smile of her own',stats.mask18?'Wind the clock with Poppy’s biscuit heart.':'Break the golden grin on the clock’s controller.',0,176,'clock']
 }
 function trainHint(){
  if(done('train'))return ['Mail time','Find Axle in the open end of the wooden crate. Look for lost letters.',0,124,'train'];
  if(!stats.axle18&&!has16('wheel18')&&!stats.motor18)return ['The missing wheel','Follow the lost letters to the crate off the path. Axle hides inside.',0,124,'train'];
  if(!has16('wheel18')&&!stats.motor18)return ['The missing wheel','Check the pulley inside the nursery.',-10,173,'nursery'];
  if(!stats.lift18)return has16('lid18')?['Lift off','Fit the jar lid to Pip’s lift.',-10,173,'nursery']:['Lift off','A cherry lid fits the pulley. Look behind the jar.',18,189,'nursery'];
  return ['Mail time','Take the wheel back to Axle inside the wooden crate.',0,124,'train']
 }
 const finishTrain=()=>{
   if(!stats.lift18||!stats.motor18||done('train'))return false;
   friend18('train',2);friend18('nursery',2);win('train');beat('axle.repaired');return true
 };
 if(role==='tea'){
  l.hint=teaHint;
  // Delft-blue cracks leave one chip in the pink teacup, just beyond the rabbit.
  const cup=group(g,0,.19,187);
  C(cup,0,.22,0,5.52,.46,cream,22,4.83);C(cup,0,.5,0,5.59,.19,gold,22);
  C(cup,0,2.16,0,4.11,3.51,pink,26,2.7);C(cup,0,3.89,0,4.14,.25,cream,26);
  C(cup,0,4.02,0,3.81,.083,brown,26);ring(cup,4.84,2.75,0,1.64,.43,pink);
  for(let i=0;i<12;i++){let a=tau*i/12;O(cup,3.48*cos(a),2.43,3.48*sin(a),.39,.39,.39,cream)}
  D(cup,[0,4.05,-4.18],[-.48,3.3,-3.92],.097,navy);D(cup,[-.48,3.3,-3.92],[.35,2.9,-3.76],.114,navy);
  box(0,.41,187,8.3,.82,8.3);box(0,2.33,187,6.45,3.81,6.45);shade(0,.18,186,17,14);
  let bun=pet(live,0,.26,180.6,'bunny'),jar=group(live,0,.22,180.6);
  yield;
  shade(0,.19,180.6,4.7,3.8);
  const half=new T.SphereGeometry(2.73,18,12,0,tau,0,pi/2);
  let glass=new T.MeshBasicMaterial({color:0x64dcff,transparent:true,opacity:.24,depthWrite:false});
  mesh(jar,half,glass,0,3.92,0);
  mesh(jar,new T.CylinderGeometry(2.73,2.73,3.94,18,1,true),glass,0,1.965,0);
  dynamic(0,0,0,p=>{
   for(let i of [.33,3.94])ring(p,0,i,0,2.74,.114,gold).rotation.x=pi/2;
   ball(p,0,6.97,0,.48,gold);D(p,[-1.76,.85,-2],[-1.76,3.43,-2],.12,cream);
   let s=[[-.98,.32,-2.57],[-.35,1.73,-2.7],[.52,1.94,-2.66],[.91,3.88,-2.59],[1.55,4.43,-2.19]];
   for(let i=1;i<s.length;i++)D(p,s[i-1],s[i],.058,ice)
  },jar);
  function free(){
   if(stats.rabbit18)return false;
   stats.rabbit18=1;give18('tear18');friend18(role);pulse(0,2.7,180.6,'velvet.free',ice);
   if(!ride)picture18('Velvet','bunny','I can’t smile. Take my sugar tear to Poppy.','tear18','bakery','tea');
   return true
  }
  const hit=l.target(0,2.91,180.6,2.84,6.25,jar,free);
  jar.visible=hit.alive=!stats.rabbit18;hit.state=jar.visible?0:2;
  ping(.35,5.94,177.81,()=>!stats.rabbit18);
  let spot=offer(0,180.6,5.85,'Crack the glass',()=>{
   if(!stats.rabbit18){hit.hit(V(),-1);return}
   if(done('tea')){friend18(role,2);sound18('velvet.dance');spark(bun.root.localToWorld(V(0,3,0)),12,pink,3);return picture18('Velvet','bunny','I smiled by myself! Want to dance?','bunny','heart')}
   if(has16('heart18'))return picture18('Velvet','bunny','The clock is ticking too fast. Trust your heart.','heart18','clock','tea');
   picture18('Velvet','bunny','Poppy’s oven bakes the sweetest hearts.','tear18','bakery','tea')
  },()=>stats.rabbit18?'bunny':'bonk');
  tick((dt,t)=>{
   if(spot)spot.name=stats.rabbit18?'Velvet':'Crack the glass';
   const h=done('tea')?1-duck28:0;
   bun.root.position.x=h*sin(t*2)*1.7; bun.root.rotation.z=h*.25*sin(t*5)
  })
 }else if(role==='bakery'){
  let mouse=pet(live,4.72,.12,130.29,'mouse');
  yield;
  shade(4.72,.1,130,4,4);
  l.hint=()=>['Sugar and sparks','Follow the crumbs under the checked tablecloth to Poppy’s oven.',0,125];
  shade(0,.09,130,12,11);box(0,2.25,131.1,6,4.5,4);
  R(g,0,2.37,131,6.25,4.38,4.29,mint,.69);
  R(g,0,2.21,128.75,5.26,3.44,.89,cream,.52);R(g,0,2.29,128.2,4.83,2.93,.51,navy,.45);
  R(g,0,2.17,127.9,4.21,2.39,.38,brown,.36);R(g,0,1.23,127.58,4.53,.33,1.66,cream,.16);
  for(let s of [-1,1]){
   C(g,s*1.74,5,131,.6,1.4,cream);C(g,s*1.74,5.75,131,.78,.28,red);
   round(g,s*1.77,3.57,127.83,.28,.41,gold)
  }
  let cookie=dynamic(0,2.49,127.44,p=>{
   round(p,0,0,0,1,.38,gold);round(p,0,0,-.19,.88,.25,cream);heart(p,.01,-.36,red,.56)
  });
  let ready=-1e3;
  tick((dt,t)=>{if(nearHuman())return;cookie.position.y=2.53+.13*sin(3*t);cookie.rotation.y=clamp(1-(t-ready),0,1)*tau;cookie.rotation.z=.12*cos(2*t)});
  ping(-.74,4.68,128.24,()=>has16('tear18'));
  offer(0,129,5.29,'Bake a biscuit',()=>{
   let first=stage()===0;
   if(!done('tea'))friend18(role);
   if(has16('tear18')){
    take18('tear18');give18('heart18');friend18(role,2);ready=time;
    pulse(0,3,127,'poppy.baked',red);
    return picture18('Poppy','mouse','Jam heart! It fits behind the clock’s grin.','heart18','clock','tea')
   }
   if(has16('heart18'))return picture18('Poppy','mouse','Crack that golden smile wide open!','bonk','clock','tea');
   if(done('tea')){pulse(0,3,127,'poppy.crumbs');return picture18('Poppy','mouse','I made you one with extra jam!','bakery','heart')}
   mouse.no();picture18('Poppy','mouse',first?'Sugar tears, please. Only Velvet can cry them.':'Look inside the teahouse. Velvet is there.','tea','bunny','tea')
  },()=>has16('tear18')?'tear18':'bakery')
 }else if(role==='clock'){
  l.hint=()=>['Smile tower','A clockwork lock shaped like a frozen smile.',0,176];
  box(0,3.15,184.38,8,6.2,4.25);shade(0,.18,183,14,13);
  R(g,0,3.13,184.2,8.5,5.98,4.36,mint,.94);
  for(let s of [-1,1]){
    C(g,s*3.51,5.28,184.65,.67,9.5,gold);
    O(g,s*3.51,10.31,184.65,.9,1.04,.9,red);
    for(let j=0;j<5;j++)C(g,s*3.51,7+j*.56,184.65,.81,.2,navy);
    for(let j=0;j<5;j++)round(g,s*3.28,1+j*.99,182.06,.24,.33,glow)
  }
  round(g,0,3.08,181.99,3.48,1,navy);
  let whorl=dynamic(0,3.08,181.38,p=>gear(p,0,0,0,3.09,gold));
  round(g,0,3.12,180.61,1.96,.34,cream);heart(g,3.12,180.33,navy,1.12);
  const pinkHeart=dynamic(0,3.15,180.04,p=>heart(p,0,0,red,1.18));
  yield;
  const mask=dynamic(0,3.15,179.61,p=>{
   round(p,0,0,0,2.63,.52,brown,28);round(p,0,0,-.28,2.42,.25,gold,28);
   for(let s of [-1,1]){
    O(p,s*.9,.58,-.43,.29,.41,.24,navy);
    O(p,s*.73,-2.39,-.43,.873,.56,.24,red).rotation.z=s*.31
   }
   O(p,0,-2.39,-.59,.45,.45,.35,pink);
   for(let j=-7;j<=7;j++){let d=j/7;O(p,1.36*d,-1.26+.82*d*d,-.41,.173,.155,.17,navy)}
   D(p,[.3,2.45,-.45],[-.28,1.41,-.45],.086,brown);D(p,[-.28,1.41,-.45],[.39,.96,-.45],.086,brown)
  });
  const hit=l.target(0,3.15,179.61,2.71,5.4,mask,()=>{
   stats.mask18=1;pulse(0,3.15,179.61,'grin.crack',gold);return true
  });
  hit.alive=mask.visible=!stats.mask18;hit.state=hit.alive?0:2;
  tick((dt,t)=>{
    whorl.rotation.z=t*(done('tea')?-.32:2.71);
    mask.rotation.z=.19*sin(t*3)*(1-duck28);
    pinkHeart.visible=done('tea');pinkHeart.scale.setScalar(1+.078*cos(7*t))
  });
  ping(0,6.21,179.17,()=>!done('tea'));
  let b=offer(0,180.45,6,'Crack the grin',()=>{
    if(!stats.mask18){hit.hit(V(),-1);return}
    if(done('tea')){pulse(0,4,179,'smile.happy');return picture18('Smile tower','clock','Little feet skip to their own beat.','heart','tea')}
    if(!has16('heart18'))return picture18('A missing heart','clock','A heart-shaped hole. Sugar crumbs everywhere.','bakery','heart18','tea');
    take18('heart18');friend18('tea',2);friend18('bakery',2);win('tea');
    pulse(0,4,179,'smile.release',pink);
    picture18('Smile tower','clock','The ticking slows. Somewhere, a little rabbit laughs.','heart18','bunny')
  },()=>!stats.mask18?'bonk':'heart18');
  tick(()=>{if(b)b.name=!stats.mask18?'Crack the grin':done('tea')?'Chime':'Wind the clock'})
 }else if(role==='nursery'){
  l.hint=()=>!stats.lift18&&(has16('wheel18')||stats.motor18)&&!has16('lid18')?['Cherry jar','Look for the red lid at the back of the nursery.',18,189]:['Pip’s lift','A tiny elevator is powered by a mail wheel.',-10,173];
  const rig=group(g,-9,.18,177);
  for(let s of [-1,1]){
   B(rig,1.99+s*3.46,6.31,2.88,.76,12.62,.79,brown);
   C(rig,1.99+s*2.16,6.15,2.58,.11,11.91,gold,7);
   for(let n=0;n<6;n++)B(rig,1.99+s*3.46,.87+n*2.08,2.88,.84,.37,.88,cream);
   box(-7.01+s*3.46,6.38,179.88,.76,12.62,.79)
  }
  R(rig,2,12.59,2.93,8.83,.9,2.66,brown);
  R(rig,2,.32,2.51,9.74,.38,6.6,blue);
  R(rig,-1,2.13,.22,2,4.34,1.96,mint);
  round(rig,-1,2.09,-.88,.59,.41,navy);round(rig,-1,2.09,-1.26,.28,.4,gold);
  box(-7,.42,179.51,9.71,.27,6.6);box(-10,2.39,177.22,1.89,4.26,1.93);shade(-7,.193,178,15,13);
  const lift=group(live,-6.81,1,178.1);
  dynamic(0,0,0,p=>{
   R(p,0,0,0,5.62,.57,3.09,cream,.19);
   for(let j=-3;j<=3;j++)B(p,j*.759,-.023,-1.56,.59,.51,.124,j%2?mint:gold);
   for(let s of [-1,1])C(p,s*2.4,1.16,0,.15,2.67,gold,9);
   B(p,0,2.15,1,4.84,.31,.51,mint)
  },lift);
  yield;
  pet(lift,0,.38,-.49,'bear');
  yield;
  const wheel=dynamic(-10,2.27,175.47,p=>gear(p,0,0,0,1.51,red));
  const lid=dynamic(-10,2.27,175.47,p=>{
   round(p,0,0,0,1.42,.46,red);round(p,0,0,-.26,1.18,.26,cream);
   round(p,0,-.17,-.45,.45,.14,red);D(p,[.07,.11,-.49],[.28,.65,-.49],.097,mint);
   low(p,-.07,.53,-.48,.42,.15,.17,mint)
  });
  const jar=group(g,18,.19,196);
  C(jar,0,2.47,0,2.78,4.71,0xa8eef3);C(jar,0,2.46,0,2.87,3.53,pink);C(jar,0,2.28,0,2.94,2.64,cream);
  for(let i=0;i<3;i++)C(jar,0,5.12+i*.35,0,2.42-i*.11,.19,mint);
  C(jar,0,5.76,0,1.95,.2,red);round(jar,0,2.01,-2.9,.73,.33,red);
  D(jar,[0,2.58,-3.07],[.41,3.49,-3.07],.11,mint);O(jar,-.2,3.35,-3.07,.73,.29,.17,mint);
  box(18,3,196,4.72,5.78,4.72);shade(18,.187,195,11,11);
  const spare=lid.clone();live.add(spare);spare.position.set(17.83,1.85,191.66);spare.rotation.x=.19;
  let high=1;
  const inUse=()=>has16('wheel18')||stats.motor18;
  let load=offer(-9,177,5.72,'Borrow the wheel',()=>{
    if(!inUse()){
     stats.axle18=1;friend18(role);give18('wheel18');pulse(-10,2.33,175.55,'pip.stuck',pink);
     return picture18('Pip','bear',has16('lid18')?'That cherry lid fits my lift!':'My lift! Quick, find a round red lid.','nursery','lid18','train')
    }
    if(!stats.lift18){
     if(!has16('lid18'))return picture18('Pip','bear','Look behind the baby food jar. I’m stuck!','nursery','lid18','train');
     take18('lid18');stats.lift18=1;friend18(role,2);pulse(-10,2.33,175.55,'pip.fixed',mint);
     if(finishTrain())return picture18('Pip','bear','Thank you! Hear the mail train whistle?','train','heart');
     return picture18('Pip','bear','Axle needs his wheel back. He’s late!','wheel18','train','train')
    }
    if(!stats.motor18)return picture18('Pip','bear','The blue engine! He’s missing a wheel.','wheel18','train','train');
    launchReset();vel.y=29;grounded=false;sound18('pip.spring');spark(player,11,mint,5)
  },()=>!inUse()?'wheel18':stats.lift18?'spring':'lid18');
  let cap=offer(18,193,5.51,'Roll the lid',()=>{
   if(has16('lid18')||stats.lift18)return;
   give18('lid18');pulse(17.83,2.11,191.66,'pip.cherry',red);
   picture18('Cherry lid','lid18',inUse()?'Pip can use this for his lift!':'It matches the ridges on that little wheel.','lid18',inUse()?'bear':'wheel18','train')
  },'lid18');
  ping(17.83,4,191.66,()=>!stats.lift18&&!has16('lid18'));
  ping(-10,4.42,175.47,()=>!stats.lift18);
  tick((dt,t,x,y,z)=>{
    let fixed=!!stats.lift18;
    spare.visible=!fixed&&!has16('lid18');wheel.visible=!inUse();lid.visible=fixed;
    if(cap)cap.range=spare.visible?5.51:0;
    if(load)load.name=!inUse()?'Borrow the wheel':!fixed?has16('lid18')?'Fit the lid':'Help Pip':stats.motor18?'Spring up':'Check the lift';
    if(!nearHuman()){
     const close=hypot(x+9,z-177)<10;
     high=mix(high,!fixed&&inUse()?9.43:close?1.31:4.82+3.61*sin(.81*t),min(1,dt*2.52));
     lift.position.y=high;wheel.rotation.z=lid.rotation.z=.48*high;spare.rotation.z=.16*sin(3*t)
    }
  })
 }else if(role==='train'){
  l.hint=trainHint;
  shade(0,.091,130,14,10,.64);
  let car=group(live,0,.19,130);
  dynamic(0,0,0,p=>{
   R(p,0,1.53,0,7.56,1.15,3.58,red,.32);
   R(p,0,2.23,0,6.83,1.11,3.19,blue,.29);
   C(p,1.29,3.08,0,1.38,4.13,blue,16).rotation.z=pi/2;
   for(let x of [-.49,2.99,3.51])C(p,x,3.08,0,1.47,.25,gold,16).rotation.z=pi/2;
   R(p,-2.21,4.08,0,3.13,3.84,3.28,blue,.33);
   R(p,-2.21,6.23,0,3.56,.51,3.58,navy,.25);
   R(p,-2.21,4.44,-1.64,2.52,2.21,.27,cream);
   R(p,-2.21,4.46,-1.82,2.24,1.99,.19,ice);
   for(let s of [-1,1]){
    O(p,-2.23+s*.47,4.62,-1.95,.163,.32,.142,navy);O(p,-2.21+s*.47,4.75,-2.083,.069,.088,.045,cream);
    O(p,-2.21+s*.75,4.11,-1.95,.192,.081,.064,pink);
    R(p,3.61,1.35,s*1.1,.54,.52,.55,cream)
   }
   for(let j=-3;j<=3;j++)low(p,-2.21+j*.112,3.96+j*j*.013,-1.98,.069,.062,.058,navy);
   C(p,2.31,4.83,0,.56,1.71,navy);C(p,2.31,5.55,0,.78,.38,red);
   for(let d of [-1,1])gear(p,d*2.63,1.12,-1.95,1.11,red);
   round(p,0,1.56,-1.87,1.45,.29,navy);round(p,0,1.56,-2.06,.32,.57,gold)
  },car);
  yield;
  let wheel=dynamic(0,1.56,-2.39,p=>gear(p,0,0,0,1.51,red),car);
  let puffs=Array.from({length:4},()=>{let q=O(car,2.31,5.8,0,1,1,1,cream);return q});
  // Register the complete travel in the spatial grid once. Narrow it to
  // the carriage and cab each frame so the vacated floor stays walkable.
  const hull28=box(-2.77,1.91,130,13.16,2.96,3.72),
        cab28=box(-4.98,5.04,130,9.13,3.29,3.38);
  function slide28(b,x,r){
   const z=world(x,0,130).z;
   b.z=z;b.z1=b.box.min.z=z-r;b.z2=b.box.max.z=z+r
  }
  let jump=-1e4;
  let a=offer(0,128,5.45,'Inspect Axle',()=>{
    if(done('train')){jump=time;pulse(0,4,130,'axle.toot');return picture18('Axle','train','All aboard! Special delivery for my best friend.','train','heart')}
    friend18(role);stats.axle18=1;
    if(has16('wheel18')){
     take18('wheel18');stats.motor18=1;friend18('train',2);pulse(0,1.67,128,'axle.fitted',red);
     if(finishTrain()){jump=time;return picture18('Axle','train','Mail run! Look up, the wall train’s moving!','train','heart')}
    }
    if(stats.motor18)return picture18('Axle','train','Pip’s still stuck! Check the cherry jar.','nursery','bear','train');
    picture18('Axle','train','Pip borrowed my wheel. His lift’s in the nursery.','wheel18','nursery','train')
  },()=>done('train')?'train':'wheel18');
  ping(0,3.27,127.46,()=>!stats.motor18);
  tick((dt,t)=>{
   if(a)a.name=done('train')?'Blow the whistle':has16('wheel18')?'Fit the wheel':'Inspect Axle';
   let b=stats.motor18&&!nearHuman();
   wheel.visible=!!stats.motor18;
   car.position.x=-5.54*duck28;
   car.rotation.z=(1-duck28)*(done('train')?.026*sin(6*t):-.018);
   car.position.y=.432+(1-duck28)*.69*abs(sin((t-jump)*7))*clamp(1.37-t+jump,0,1);
   if(b)wheel.rotation.z+=dt*3;
   slide28(hull28,car.position.x,3.77);slide28(cab28,car.position.x-2.21,1.62);
   if(a)a.p.copy(world(-2.16*duck28,1.28,127.11));
   for(let i=0;i<4;i++){const q=puffs[i],u=(i*.25+t*.63)%1; q.visible=!!b;q.position.set(2.31+u*u,5.8+2.78*u,0);q.scale.setScalar(.11+sin(pi*u)*.52)}
  })
 }else if(role==='park'){
  l.hint=()=>done('secret')?['The last petal','Play June’s memory again.',0,204]:!done('tea')?['Petal Park','What keeps this gate shut? Try the teahouse.',0,177,'tea']:['The last petal','Find the tiny music box past the rainbow.',0,204];
  shade(0,.05,208,9,8);
  const p=group(g,0,.09,208);
  R(p,0,.96,0,4.94,1.82,3.34,navy,.26);
  for(let y of [.32,1.74])R(p,0,y,0,5,.24,3.47,gold);
  starStamp(p,0,.99,-1.72,.51,gold);
  const h=group(live,0,1.88,209.61);
  dynamic(0,0,0,q=>{
   R(q,0,.28,-1.61,5,.61,3.42,red,.3);
   R(q,0,.02,-1.61,4.47,.25,2.97,mint,.1);
   starStamp(q,0,-.14,-1.6,.94,glow,true).rotation.x=pi/2
  },h);
  let f=group(live,0,2.16,208),at=-9;
  dynamic(0,0,0,q=>{
   O(q,0,0,0,.49,.68,.46,glow);
   O(q,0,.55,-.12,.51,.52,.46,glow);O(q,0,.49,-.55,.15,.14,.24,red);
   for(let s of [-1,1]){O(q,s*.61,.26,0,.34,.79,.17,gold).rotation.z=-s*.72;O(q,s*.19,.61,-.51,.068,.092,.069,navy)}
  },f);
  box(0,.94,208,4.73,1.91,3.32);
  offer(0,207,5.16,'Turn the tiny key',()=>{
   if(!done('tea'))return picture18('A tiny keyhole','lock','The golden bird sleeps until the clock stops.','clock','bird','tea');
   at=time;
   if(!done('secret'))win('secret');window.tmLullaby?.();pulse(0,2.31,207,'june.petal',gold);
   picture18('June’s music box','bird','“I wished they could smile. I never said forever.”','bird','heart')
  },'music');
  tick((dt,t)=>{
   if(!nearHuman()){
    h.rotation.x=done('secret')?mix(h.rotation.x,1.76,min(1,dt*4)):0;
    f.visible=done('secret')&&h.rotation.x>1.12;
    f.position.y=3.06+.28*sin(t*4)+1.49*max(0,1-t+at);f.rotation.y=.8*sin(t*3)
   }
  })
 }
}

// The street and the toy-height viewer use the same heel, recovery and dust cues.
// A plant pushes down once, then rebounds twice. Times are in seconds.
function kick22(cam,t,power,side){
 if(t<=0||t>=.335||power<=0)return;
 const pulse=Math.sin(39*t)*Math.exp(-9.8*t)*power;
 cam.rotateX(-.061*pulse);
 cam.rotateZ(side*power*.014*Math.sin(29*t)*Math.exp(-10*t))
}
function tripPose22(toy,t,power,side){
 if(t<0||t>=.29||!power)return;
 const brace=sin(pi*Math.min(1,t/.186))*power;
 const catchStep=sin(pi*t/.29)*power;
 const sway=sin(t*21)*power*Math.max(0,1-t/.29);
 toy.rotateX(-.24*brace);
 toy.rotateZ(side*.238*sway);
 toy.position.y+=.044*catchStep-.041*brace;
 const rig=toy.userData.swimRig;
 if(!rig)return;
 rig.head.rotation.z-=side*.16*sway;
 rig.head.rotation.x+=.097*catchStep;
 for(let a of rig.arms){
  const limb=a.shoulder||a.arm;
  limb.rotation.z+=a.s*(a.s===side?.59:.33)*catchStep;
  a.elbow.rotation.x+=.148*brace
 }
 for(let l of rig.legs){
  if(l.s!==side)continue;
  l.hip.rotation.x+=.29*catchStep;
  l.knee.rotation.x-=.45*catchStep;
  l.foot.rotation.x+=.16*catchStep
 }
}
// Two inexpensive overlapping heel plumes. The broad flecks slide outwards,
// then shrink back into the pavement. The pink and ochre pieces tumble.
function footFX22(parent){
 const total=22,cap=total*2,mat=new T.MeshLambertMaterial({color:0xffffff});
 const dust=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),mat,cap);
 dust.name='Heel scuffs';dust.visible=false;dust.frustumCulled=false;
 dust.instanceMatrix.setUsage(T.DynamicDrawUsage);parent.add(dust);
 const m=new T.Object3D(),color=new T.Color(),buckets=[{t:9},{t:9}];let next=0;
 for(let j=0;j<cap;j++){
   const i=j%total;
   dust.setColorAt(j,color.setHex(i<12?[0xffe2ae,0xffefce,0xefbc88,0xffe4bf][i%4]:[0xff9268,0xffbcaa,0xffdf72,0xb68b68,0xff9dae][i%5]));
 }
 function strike(x,y,z,side,kid,yaw,power){
   let b=buckets[next];next=1-next;
   b.t=0;b.x=x;b.y=y;b.z=z;b.r=yaw;b.side=side;
   b.size=(kid?.76:1)*(.69+.31*power);b.spread=.55+.45*power
 }
 function update(dt){
   if(buckets[0].t>.54&&buckets[1].t>.54){dust.visible=false;return}
   let active=false;
   for(let k=0;k<2;k++){
    const b=buckets[k],t=(b.t+=dt),size=b.size;
    for(let i=0;i<total;i++){
     const puff=i<12,life=puff?.241+.019*(i%5):.32+.034*(i%7);
     const u=(t-.007*(i%4))/life;
     if(u<0||u>=1){m.scale.setScalar(0);m.position.set(0,0,0)}
     else{
       active=true;
       const a=(i*2.39996+k*.36)*b.side,dir=b.r+a,hop=u*(1-u)*4;
       const off=(1.4+.59*cos(a)**2+(puff?2.26:3.91)*b.spread*(2-u)*u)*size;
       const h=(puff?.106+.037*(i%3):.48+.194*(i%5))*size*hop;
       m.position.set(b.x+sin(dir)*off,b.y+.049+h,b.z+cos(dir)*off);
       const radius=(puff?.47+.06*(i%4):.13+.049*(i%3))*size;
       const r=radius*(puff?Math.pow(1-u,.81)*Math.min(1,u*9):Math.min(1,(1-u)*5));
       m.scale.set(r*(puff?1.05:1.45),r*(puff?.41:.24),r*(puff?1.38:.7));
       m.rotation.set(puff?.15:5.1*u,dir,puff?.12:7.5*u*b.side)
     }
     m.updateMatrix();dust.setMatrixAt(i+k*total,m.matrix)
    }
   }
   dust.visible=active;dust.instanceMatrix.needsUpdate=active
 }
 return {strike,update,reset(){dust.visible=false;buckets[0].t=buckets[1].t=9}}
}
// GAME ONLY
// Impulses are measured from the planted shoe. No camera or control state is
// integrated from the preceding frame, so a string of impacts cannot drift.
const reduced22=matchMedia('(prefers-reduced-motion: reduce)');
const tremor22={age:9,power:0,trip:0,stagger:0,delay:0,pending:false,nextTrip:0,side:1,
 fx:null,heel:V(),view:new T.Quaternion(),waves:[{t:-99},{t:-99}],index:0};
function quakeMode22(){
 const m=stats.quakes22;
 return m==='off'||m==='light'||m==='full'?m:reduced22.matches?'off':'full'
}
function clearQuake22(){
 const q=tremor22;
 q.age=9;q.nextTrip=q.trip=q.stagger=q.power=0;q.pending=false;
 for(const s of q.waves)s.t=-99;
 q.fx?.reset()
}
function onFoot22(){
 return grounded&&!ride&&!frozen18()&&!boostAction&&!railRide&&!hook&&!swimming9&&
  !jumpQueuePos22()&&time>springUntil&&bonusTime<=0&&(player.y<.57||home26?.bell39&&(abs(player.y-52)<.57||home26.velvet36&&abs(player.y-104)<.57))&&
  Math.hypot(vel.x,vel.z)>2.2&&!!(keys.KeyW||keys.KeyS||keys.KeyD||keys.KeyA||keys.ArrowUp||keys.ArrowDown||
   keys.ArrowLeft||keys.ArrowRight||abs(pointer.x)+abs(pointer.y)>.12)
}
function jumpQueuePos22(){return jumpQueue>0||pointer.jump||keys.Space}
function stepImpact22(h,side){
 const mode=quakeMode22();
 if((h.stage!==2&&h.stage!==4)||h.away||!isCourt18()||humansMode18()!=='on'||hide18.grab)return;
 const q=tremor22,p=h.rig.heel(side,q.heel),d=Math.hypot(p.x+7140-player.x,p.z+6000-player.z);
 if(d>70)return;
 const near=clamp((62-d)/57,0,1),size=h.kid?.66:1;
 const force=size*near*near*(3-2*near)*(h.stage===4?.68:1);
 const z=abs(p.z),floor=z<60?-2.14:z>=69&&z<=93?.09:.04;
 // Audio hook independent of comfort settings. The regular human.step cue
 // keeps working until a separate close-footfall mix is added.
 window.dispatchEvent(new CustomEvent('tinymayhem:footfall',{detail:{
  name:h.rig.obj.name,side,distance:d,force,surface:z<60?'asphalt':z>=69&&z<=93?'pavement':'grass',
  x:7140+p.x,y:floor,z:6000+p.z
 }}));
 if(mode==='off')return;
 q.fx?.strike(p.x,floor,p.z,side,h.kid,h.rig.obj.rotation.y,force);
 const wave=q.waves[q.index];q.index=1-q.index;
 wave.t=time;wave.x=p.x;wave.z=p.z;wave.size=size;
 // Allow a raised vantage point or a jump to soften the blow.
 const lift=clamp((player.y-floor-.32)/6,0,1);
 q.power=force*(1-.84*lift)*(grounded?1:.55)*(ride?.38:1)*(hide18.play?.42:1)*(mode==='light'?.34:1);
 q.age=0;q.delay=min(.105,d/265);q.side=side;
 q.pending=mode==='full'&&d<32&&time>=q.nextTrip&&onFoot22();
 q.trip=q.stagger=0
}
function countQuake22(dt){
 const q=tremor22;
 if(q.age>.55)return;
 if((!isCourt18()&&!home26?.bell39&&!street43)||humansMode18()!=='on'||hide18.grab||quakeMode22()==='off'){clearQuake22();return}
 q.age+=dt;
 const t=q.age-q.delay;
 if(q.pending){
  if(!onFoot22())q.pending=false;
  else if(t>=0){
   q.pending=false;q.stagger=q.power;q.nextTrip=time+.44
  }
 }
 if(q.stagger&&(!onFoot22()||t>=.29))q.stagger=0;
 // A soft knee buckles for a fraction of one stride. Never reverse the stick.
 q.trip=q.stagger&&t<.201?q.stagger*sin(pi*t/.201):0;
 if(t>.34)q.power=0
}
function react22(){
 const q=tremor22;
 if(!q.stagger||!onFoot22())return;
 tripPose22(hero,q.age-q.delay,q.stagger,q.side)
}
function renderStreet22(){
 const q=tremor22;
 if(!q.power||(!isCourt18()&&!home26?.bell39&&!street43)||q.age<=q.delay||hide18.grab||peek){renderer.render(scene,camera);return}
 // Apply the camera movement only to the visible frame. The collision probe,
 // crosshair selection and shooting rays always use the player's real aim.
 q.view.copy(camera.quaternion);
 kick22(camera,q.age-q.delay,q.power*(aimTimer>0?.63:1),q.side);
 try{renderer.render(scene,camera)}
 finally{camera.quaternion.copy(q.view);camera.updateMatrixWorld()}
}
// Distance from the moving edge of each pressure wave. A second wave can
// arrive while petals are still settling after a child's quicker first step.
function lift22(x,z,t){
 let jump=0;
 for(const w of tremor22.waves){
  const age=t-w.t;if(age<0||age>.6)continue;
  const dx=x-w.x,dz=z-w.z,r2=dx*dx+dz*dz;
  if(r2>=1600)continue;
  const r=sqrt(r2),a=(age-r/265)/.369;
  if(a>0&&a<1)jump=max(jump,w.size*(1-r/40)*a*(1-a)*4)
 }
 return jump
}
function fallen25(){
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute([0,0,-1,-.71,.28,-.14,-.91,.41,.56,-.46,.36,.98,0,.25,.81,.51,.32,1,.87,.3,.53,.63,.22,-.19,0,-.21,.18],3));
 g.setIndex([0,1,8,1,2,8,2,3,8,3,4,8,4,5,8,5,6,8,6,7,8,7,0,8]);g.computeVertexNormals();return g
}
function scatter22(root,ground){
 const r=seed8(661613);
 for(const side of [-1,1])for(let j=-34;j<=34;j++){
  const x=10*j+r()*6,z=side*(71+r()*19);
  for(let i=0;i<3;i++)ground.push([x+r()*3.1,.131,z+side*(r()-.5)*2.18,tau*r(),(r()*4)|0]);
 }
 const obj=new T.InstancedMesh(fallen25(),new T.MeshLambertMaterial({color:0xffffff,side:T.DoubleSide}),ground.length);
 root.add(obj);obj.name='Fallen blossoms';obj.instanceMatrix.setUsage(T.DynamicDrawUsage);
 const m=new T.Object3D(),c=new T.Color(),palette=[0xffa5ac,0xffbd44,0xffefc2,0xff8486];
 function update(i,hop){
  const [x,y,z,a,kind]=ground[i],s=i<166?1:.45+.14*kind;
  m.position.set(x+.53*hop*sin(a),y+hop*(.76+kind*.16),z+.44*hop*cos(a));
  m.rotation.set(hop*(1.52+kind*.4),a+.78*hop,hop*2.06);
  m.scale.set(.39*s,.061*s,.61*s);m.updateMatrix();obj.setMatrixAt(i,m.matrix)
 }
 for(let i=0;i<ground.length;i++){
  obj.setColorAt(i,c.setHex(palette[ground[i][4]]));update(i,0)
 }
 // Revisit only petals within reach of a shoe; leave the street static at rest.
 let until=-1;const moving=new Set();
 function shake(w){
  until=time+.59;
  for(let i=0;i<ground.length;i++){
   const a=ground[i];
   if(abs(a[0]-w.x)<40&&abs(a[2]-w.z)<40)moving.add(i)
  }
 }
 let last=-1;
 return (dt,t)=>{
  const w=tremor22.waves[1-tremor22.index];
  if(w.t!==last){last=w.t;if(w.t>=0)shake(w)}
  if(!moving.size)return;
  for(const i of moving){
   const a=ground[i];update(i,lift22(a[0],a[2],t))
  }
  obj.instanceMatrix.needsUpdate=true;
  if(t>=until||last<0)moving.clear()
 }
}
function quakePanel22(){
 return '<section class="q22"><div class="qtitle22"><b>Footstep quakes</b><div role="group" aria-label="Footstep quakes">'+
  ['Full','Light','Off'].map(name=>'<button data-act="courtQuakes'+name+'" aria-pressed="'+(name.toLowerCase()===quakeMode22())+'">'+name+'</button>').join('')+
  '</div></div><p>Jump just before a foot lands to dodge the stumble. Light softens the shake and keeps you steady.</p></section>'
}

// Buttercup residents. +Z faces forward in the walking rig.
// Feet and hands use two-segment IK so the reaching hand really meets the toy.
let human={near:false,type:'grownup',stage:0,distance:Infinity},patrol18=null;
const hide18={held:false,play:false,grab:false,started:0,taps:0,lens:null,safe:-1,auto:false};
function frozen18(){return hide18.play||hide18.grab}
function humanLife18(){stats.lives18=min(3,(stats.lives18??3)+1)}
function humanGrace18(n=4){hide18.safe=time+n}
function noise18(p,n=1){if(patrol18&&isCourt18()&&humansMode18()==='on'&&!hide18.grab)patrol18.noise(p,n)}
function relax18(){
 if(hide18.lens){hide18.lens.color.setHex(0xffffff);hide18.lens=null}
 if(frozen18()){hero.rotation.set(0,-playerAngle,0);hero.position.copy(player);hero.userData.pose(time,0,false,0,weapon,false,false,0,0,0)}
 hide18.play=hide18.grab=hide18.auto=hide18.held=false;hide18.taps=0;hide18.posed=false;
}
function humansReset18(watching=false){
 street43?.reset();
 if(!watching||home26?.bell39?.mode!=='asleep')home26?.bell39?.interrupt();
 clearQuake22();
 if(patrol18?.reset)patrol18.reset();
 relax18();Object.assign(human,{near:false,stage:0,distance:Infinity});humanGrace18(3);
 if($('sight18')){$('sight18').hidden=$('hush18').hidden=true;$('night18').style.opacity=0}
 document.body.classList.remove('caught18','still18')
}
// Street cast. All dimensions are local to the figure, soles at y=0, facing +Z.
// Assemble one indexed, vertex-tinted surface per joint. No per-frame mesh builds.
function walkModel18(parent,kid,variant=0){
 const post=!kid&&variant===1,garden=!kid&&!post,S=kid?.77:1;
 const ink=0x202037,ivory=0xfff3d8,white=0xfffdf1,lemon=0xffd145,gold=0xf79a21,
   red=0xe53443,berry=0xa5213b,teal=0x147874,mint=0x50c9af,pine=0x0b4558,navy=0x21365d,
   rust=0xbe4e28,honey=0xffb125,brass=0xf4ab43,copper=0x994f33,blue=0x246cc4,denim=0x274c95,
   skin=kid?0xc6774e:post?0xd99465:0xffbe88,flush=kid?0xeb7658:post?0xcd6a4b:0xff8b75,
   hair=kid?0x341a31:post?0x2a2333:0x8b3729,lock=kid?0x522039:post?0x433044:0xb95132,
   glint=kid?0x7d3943:post?0x67463c:0xe57a37,
   pants=kid?blue:post?navy:0x4c4163,shirt=kid?lemon:post?0xf5663b:honey,
   shoe=kid?red:post?0x814337:teal;
 const p=group(parent),pel=group(p),ch=group(pel),neck=group(ch,0,kid?9.12:9.21,.23),limbs=[];
 p.scale.setScalar(S);p.name=kid?'Kit':post?'Rory':'Mabel';
 const fabric=new T.MeshPhongMaterial({vertexColors:true,shininess:19,specular:0x14111c});
 const bcol=new T.Color(),mt=new T.Matrix4(),nm=new T.Matrix3(),tv=V(),nrm=V(),unit=V(1,1,1),qrot=new T.Quaternion(),eul=new T.Euler(),pos=V();
 // Shapes are reused while building this figure. Cloth undercuts get a soft baked shade.
 const balls=new Map(),blocks=new Map();
 let P,N,C,I;
 function part(parent,name,draw,mat=fabric){
  P=[];N=[];C=[];I=[];draw();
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
   let a=.961+.088*nrm.y-.073*max(0,-nrm.z);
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
  r=min(h*.4,r);shape([[y-h*.5,w-r,d-r,z],[y-h*.5+r,w,d,z],[y+h*.5-r,w,d,z],[y+h*.5,w-r,d-r,z]],c,n,edge)
 }
 function arc(points,r,c,n=0,rad=6){
  let curve=new T.CatmullRomCurve3(points.map(v=>V(...v)));
  add(new T.TubeGeometry(curve,n||max(4,points.length*2),r,rad,false),c)
 }
 function ringAt(x,y,z,r,w,c,ry=0,rx=0,sy=1){
  add(new T.TorusGeometry(r,w,6,r>.7?28:16),c,x,y,z,rx,ry,0,1,sy,1)
 }
 function dot(x,y,z,r,c,ry=0){
  add(new T.CylinderGeometry(r,r,.092,r>.5?20:12),c,x,y,z,pi/2,ry)
 }
 function flower(x,y,z,r,ry=0){
  for(let i=0;i<7;i++){let a=i*tau/7,l=r*.61*sin(a);O(x+cos(ry)*l,y+r*.61*cos(a),z-sin(ry)*l,r*.244,r*.437,r*.179,white,-a,ry,0,8)}
  O(x+.087*sin(ry),y,z+.087*cos(ry),r*.37,r*.37,r*.305,gold,0,ry)
 }
 function star(x,y,z,r,c,ry=0){
  const a=new T.Shape();
  for(let i=0;i<10;i++){let q=r*(i%2?.5:1);a[i?'lineTo':'moveTo'](q*sin(i*pi/5),q*cos(i*pi/5))}a.closePath();
  add(new T.ExtrudeGeometry(a,{depth:r*.07,bevelSegments:1,bevelThickness:r*.045,bevelSize:r*.044}),c,x,y,z,0,ry)
 }
 function letter(x,y,z,r,ry=0){
  const at=(dx,dy,dz)=>[x+r*dx*cos(ry)+dz*sin(ry),y+r*dy,z-r*dx*sin(ry)+dz*cos(ry)];
  B(x,y,z,2*r,1.3*r,.104,.04,ivory,0,ry);
  for(let s of [-1,1])B(...at(s*.435,.174,.068),1.15*r,.124*r,.063,.02,navy,.61*s,ry)
 }
 // One continuous surface from chin to hairline. The same mold is sampled at
 // both viewing distances. All of the contours are part of the mesh itself.
 const puffs=[],face=group(neck);
 face.scale.setScalar(kid?1.075:post?.973:1);
 const porcelain=new T.MeshPhongMaterial({vertexColors:true,shininess:9,specular:0x060507});
 function mold(distant=false){
  const around=distant?24:76,rows=distant?14:46;
  const smooth=v=>{v=clamp(v,0,1);return v*v*(3-2*v)};
  const relief=(u,v)=>Math.exp(-u*u-v*v);
  const points=[],indices=[],tones=[];
  const clay=new T.Color(skin),dim=new T.Color(kid?0x74403d:post?0x985949:0xb4705f),
    penumbra=new T.Color(kid?0x45283b:post?0x533240:0x68424b),
    dusk=new T.Color(post?0x201b30:0x21192e),lit=new T.Color(),tint=new T.Color();
  // Store soft, cool occlusion beneath the brim in the vertex colors.
  // The surface normals supply moving light on the bridge, cheeks and chin.
  for(let j=0;j<=rows;j++){
   const y=-2.63+5.8*j/rows;
   const v=(y-.27)/2.903,rad=sqrt(max(.001,1-v*v)),chin=smooth((-y-.59)/2.2);
   const width=(3.076+(kid?.126:post?-.061:0))*rad*(1.004+(post?.159:.053)*chin);
   const depth=(2.943+.133*chin)*rad,zc=.343+.33*chin-.145*max(0,v);
   for(let i=0;i<around;i++){
    const a=tau*i/around,ang=a-.56*sin(a),f=cos(ang);
    const x=width*sin(ang),u=abs(x),mask=smooth((f-.06)/.51);
    const browY=kid?-.115:post?.082:-.018;
    const orbit=relief((u-(kid?1.19:1.133))/.812,(y-browY-.051*(u-1.1))/.518);
    const brow=relief((u-1.12)/1.068,(y-browY-.512)/.411);
    const cheeks=relief((u-1.433)/.851,(y+.814)/.614);
    const bridge=relief(x/(post?.389:.314),(y+.176)/.826);
    const nose=relief(x/(post?.501:kid?.43:.468),(y+.621)/(kid?.328:.349));
    const noseBase=relief(x/.468,(y+.963)/.166);
    const lipY=y+(post?1.523:kid?1.371:1.431)+.039*x*x;
    const mouth=relief(x/.785,lipY/.258);
    const groove=relief(x/.708,lipY/.139);
    const jaw=relief(x/1.191,(y+2.069)/.382);
    let z=zc+depth*f+mask*(.121*brow-.384*orbit+.108*cheeks+.222*bridge+
     (post?.51:kid?.343:.431)*nose-.057*noseBase+.09*mouth-.144*groove+.16*jaw);
    points.push(x,y,z);
    // A curved shadow falls lower across the temples, and feathers into the ears.
    const shade=y+.384+.064*x*x-.16*(1-f)+(kid?.027:post?.058:0)
      -.176*nose-.083*bridge-.169*cheeks+.117*orbit;
    lit.copy(clay).lerp(dim,smooth((shade+1.228)/1.158));
    lit.lerp(penumbra,smooth((shade+.429)/.674)).lerp(dusk,smooth((shade+.084)/.668));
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
   const ear=kid?3.09:post?2.959:3.014;
   O(s*ear,-.356,.15,.531,.705,.512,skin,-s*.145,0,0,distant?8:12);
   if(!distant){
    O(s*(ear+.208),-.357,.538,.194,.361,.104,flush,0,s*.59);
    if(garden){O(s*3.193,-1.012,.5,.163,.171,.16,lemon);O(s*3.193,-1.294,.509,.217,.278,.221,mint)}
   }
  }
 }
 part(face,'head',()=>mold(false),porcelain);
 part(face,'hair',()=>{
  O(0,.55,-.533,3.28,3.19,2.951,hair,0,0,0,22);
  for(let s of [-1,1]){
   O(2.893*s,.902,.869,.518,1.357,.961,hair,-.19*s,.24*s,0,12);
   O(2.91*s,.652,1.207,.374,1.034,.577,lock,-.19*s,.31*s);
   if(!post){
    O(s*2.708,1.273,1.581,.578,1.11,.61,lock,s*.31,s*.38,0,12);
    arc([[s*2.801,.574,1.909],[s*2.822,1.323,2.156],[s*2.48,1.891,2.17]],.069,glint,6)
   }
   if(post){
    O(s*3.029,.326,.908,.27,1.029,.5,hair,-s*.082);
    for(let i=0;i<3;i++)O(s*(2.98-.144*i),.434+i*.45,-.775-i*.46,.53,.659,.782,i%2?hair:lock,-s*.15)
   }
  }
  if(garden){
   // Low bun, with a loop of ribbon under the brim.
   O(0,-.299,-3.101,1.893,1.897,1.46,hair,0,0,0,16);
   for(let i=-2;i<=2;i++)O(.559*i,-.433,-3.783+.11*i*i,.551,1.664-.173*i*i,.823,lock,.33,0,0,12);
   for(let s of [-1,1])O(.819*s,.832,-4.147,.99,.527,.369,teal,s*.35);
   O(0,.742,-4.481,.479,.503,.21,mint);
   O(-.662,2.109,2.37,2.303,.822,.86,hair,.268,0,0,18);
   O(-.931,2.144,2.559,1.827,.593,.751,lock,.286,-.23,0,14);
   O(1.843,1.994,2.161,1.219,.58,.761,lock,-.448,.332,0,12);
   arc([[-2.068,1.874,2.829],[-1.557,1.97,3.144],[-.906,2.171,3.309],[-.205,2.44,3.351]],.072,glint,9)
  }else for(let j=-2;j<=2;j++){
   const x=1.053*j,y=(kid?1.93:1.994)+.224*sin(2.11*j+.48),z=2.245-.222*j*j;
   O(x,y,z,kid?.898:1.02,kid?.778:.554,kid?.919:.828,j%2?lock:hair,.431*sin(j+.23),.31*j,0,12);
   if(kid)O(x-.206,y+.06,z+.835,.31,.087,.082,glint,.156,.344*j,0,8)
  }
 });
 if(kid)for(let s of [-1,1]){
  const puff=group(face,s*2.366,.575,-2.061);puffs.push({puff,s});
  part(puff,'tied curls',()=>{
   O(.322*s,.08,-.068,.646,.873,.858,lemon);
   O(1.096*s,-.27,-.356,1.187,1.389,1.287,hair,0,0,0,14);
   for(let j=0;j<6;j++)O((1.13+.758*sin(j*pi/3))*s,-.32+.857*cos(j*pi/3),-.288,.71,.711,.764,j%2?lock:hair);
   O(1.33*s,-.211,-1.079,.918,.921,.827,hair);
   O(1.723*s,.297,.347,.329,.119,.108,glint,-.5*s)
  })
 }
 const crown=group(face,0,2.189,.01);
 part(crown,'headwear',()=>{
  if(garden){
   shape([[-.05,3.741,3.595],[-.022,4.55,4.288],[.047,4.927,4.53],[.206,4.974,4.607],[.262,4.811,4.538],[.288,3.741,3.568],[.377,3.345,3.302],[1.669,2.962,2.957],[2.185,2.54,2.602],[2.42,1.965,1.986],[2.54,.9,1.089]],teal,32);
   ringAt(0,.145,0,4.903,.105,mint,0,pi/2,.929);
   shape([[.419,3.473,3.406],[1.045,3.296,3.251]],gold,28);
   shape([[.74,3.408,3.35],[.868,3.371,3.32]],lemon,28);
   O(1.354,1.21,2.943,.63,.218,.199,mint,-.68,.41);
   O(2.773,.73,1.981,.412,.245,.25,pine,.438,.822);
   flower(2.22,1.098,2.447,.923,.725)
  }else if(kid){
   O(0,.303,-.11,3.415,1.992,3.46,red,0,0,0,24);
   band(.071,.37,3.411,3.448,berry,-.08,.092,28);
   O(0,-.118,2.422,3.194,.185,2.732,berry,0,0,-.053,22);
   O(0,-.016,2.44,3.222,.162,2.734,red,0,0,-.053,22);
   for(let s of [-1,1]){
    arc([[s*1.828,.371,2.84],[s*1.583,1.388,2.383],[s*1.181,1.99,1.342],[0,2.27,-.03]],.05,0xff724c,9);
    ringAt(s*2.402,1.252,1.846,.138,.049,lemon,s*.842,-.3)
   }
   O(0,2.314,-.034,.417,.251,.411,lemon);
   O(0,1.034,3.025,.94,.889,.233,ivory,0,0,-.41,16);
   O(0,1.034,3.124,.739,.705,.225,navy,0,0,-.41,16);
   star(0,1.018,3.38,.57,lemon)
  }else{
   O(0,.808,0,3.741,1.952,3.633,navy,-.077,0,0,22);
   band(.378,.741,3.435,3.461,ink,0,.117,24);
   band(.802,.224,3.873,3.781,shirt,0,.054,24);
   O(0,.03,2.655,3.27,.199,2.352,ink,0,0,.081,22);
   arc([[-2.603,.014,4.05],[-1.69,-.014,4.663],[0,-.047,4.983],[1.69,-.014,4.663],[2.603,.014,4.05]],.066,brass,14);
   for(let s of [-1,1]){dot(2.97*s,.404,1.942,.244,gold,s*1.089);for(let i=0;i<2;i++)B(s*1.065,1.51-i*.245,3.43,.823-i*.244,.115,.107,.05,lemon,.17*s,.298*s)}
   dot(0,1.393,3.536,.805,gold);dot(0,1.393,3.595,.681,rust);letter(0,1.393,3.694,.465)
  }
 });
 // Outfits are fitted to the torso rather than painted onto the walking limbs.
 const gear=group(ch),tail=group(ch);
 part(pel,'seat',()=>O(0,.48,-.06,2.655,1.536,1.827,pants,0,0,0,16));
 part(ch,'outfit',()=>{
  band(7.491,2.17,1.114,1.112,skin,0,.122);
  const w=garden?3.08:kid?2.82:2.773;
  shape([[.075,w-.22,1.78],[.166,w,2.016],[.71,w,2.084],[2.634,kid?2.86:2.693,1.97,.06],[4.14,2.654,1.888,.049],[5.814,2.879,1.717],[6.45,2.71,1.564],[6.97,1.686,1.241]],shirt,20,.9);
  if(kid){
   // Bib, denim straps, contrasting topstitching and enamel buttons.
   shape([[.072,2.821,1.92],[.159,2.886,2.152],[.93,2.94,2.17],[2.366,2.968,2.102,.048],[3.061,2.781,2.047,.049]],blue,20,.89);
   band(3.018,.29,2.91,2.182,denim,.051,.056,20,.89);
   band(6.889,.443,1.572,1.434,red,.127);
   B(0,4.054,1.817,3.568,2.916,.749,.346,blue);
   B(0,4.128,2.221,2.222,1.573,.189,.084,denim);
   B(0,4.718,2.32,2.24,.16,.075,.034,0x80c9ef);
   star(0,4.003,2.353,.518,lemon);
   for(const s of [-1,1]){
    arc([[2.47*s,2.358,1.322],[2.366*s,4.849,1.045],[2.105*s,6.415,1.305],[2.043*s,6.887,0],[2.193*s,5.426,-1.734]],.306,teal,12,8);
    B(1.357*s,5.988,1.423,.756,2.359,.472,.195,blue,-s*.12,s*.221,.408);
    B(s*1.394,5.087,2.039,.746,1.014,.311,.118,blue);
    dot(s*1.397,5.068,2.185,.25,gold);dot(s*1.397,5.105,2.244,.163,lemon);
    for(let j=0;j<5;j++)B(s*.927,3.561+.192*j,2.328,.046,.119,.034,0,lemon);
    arc([[s*1.09,2.869,2.157],[s*1.65,2.087,1.954],[s*2.571,1.84,1.283]],.067,0x78beee,6);
    dot(s*1.528,2.319,1.976,.136,gold,s*.35)
   }
  }else if(garden){
   band(.614,.176,3.187,2.19,gold,0,.046,20,.9);band(.349,.124,3.158,2.179,ivory,0,.044,20,.9);
   arc([[.038,.214,2.044],[.038,2.621,2.035],[.038,4.575,1.963],[.038,6.428,1.736]],.147,0xe17d21,10);
   for(let i=0;i<4;i++){
    let y=1.253+i*1.203,z=2.14-.043*i;
    B(0,y,z,.953,.198,.184,.08,copper);dot(.19,y,z+.119,.18,brass);dot(.19,y,z+.17,.103,lemon)
   }
   for(let s of [-1,1]){
    B(1.791*s,2.076,1.699,1.736,1.76,.426,.206,0xda7520,-.128*s,.419*s);
    B(1.805*s,2.166,1.762,1.589,1.71,.453,.21,0xf8981e,-.128*s,.419*s);
    B(1.773*s,2.746,1.855,1.746,.497,.49,.19,0xffcb44,-.128*s,.419*s);
    dot(1.792*s,2.61,2.1,.116,copper,s*.463)
   }
   // Folded hood, piped edge, scarf, and a little pair of garden shears.
   O(0,5.341,-1.525,2.54,1.866,1.14,gold,0,0,0,16);
   arc([[-2.44,5.623,-1.578],[-1.599,4.164,-2.222],[0,3.731,-2.443],[1.599,4.164,-2.222],[2.44,5.623,-1.578]],.113,lemon,14);
   for(let j=0;j<2;j++){
    let x=1.666+j*.478;
    ringAt(x,3.337,1.753-j*.099,.235,.091,pine,.34);
    B(x,3.019,1.715-j*.123,.131,.344,.1,.042,0xadb6b2)
   }
   O(0,6.432,.273,2.286,.81,1.857,teal,.089,0,0,16);
   arc([[-2.087,6.42,.664],[-1.39,6.163,1.89],[0,6.137,2.113],[1.23,6.398,1.976],[1.964,6.644,1.12]],.093,mint,13);
   O(-1.343,6.012,1.879,.682,.605,.549,teal);flower(1.436,5.324,1.798,.716,.348)
  }else{
   band(.266,.647,2.954,2.177,navy,0,.075,20,.9);band(.677,.161,2.912,2.164,ivory,0,.054,20,.9);
   band(6.965,.526,1.659,1.331,navy,.08);
   for(let s of [-1,1]){
    B(s*.795,6.247,1.667,1.849,.859,.403,.14,navy,s*.678,s*.162,.35);
    B(1.69*s,3.976,1.697,1.591,1.47,.371,.166,rust,0,.39*s);
    B(1.69*s,4.437,1.787,1.672,.503,.346,.136,0xff9855,0,.398*s);
    dot(1.704*s,4.307,1.955,.124,brass,s*.411)
   }
   letter(-1.595,5.279,1.688,.548,-.396);
   for(let i=0;i<5;i++)dot(0,1.37+i*.977,2.083-.054*i,.136,ivory);
   // A wide diagonal webbing strap passes over the shoulder and around the back.
   for(let i=-2;i<=2;i++)arc([[-2.244+i*.081,1.723,-1.218],[-2.887+i*.05,1.147,.354],[-2.355+i*.119,1.725,1.483],[-1.081+i*.134,3.07,2.156],[.731+i*.126,4.88,2.025],[1.937+i*.098,6.4,1.478],[1.865+i*.133,6.968,.205],[1.978+i*.113,6.197,-1.349],[.295+i*.11,4.591,-2.055],[-1.535+i*.12,3.326,-2.146]],.113,abs(i)===2?copper:0x633338,32);
   B(1.063,5.338,2.047,.926,.638,.191,.092,brass,.912,.15);
   B(1.068,5.336,2.164,.662,.349,.091,.039,copper,.912,.15)
  }
 });
 if(garden){
  tail.position.set(-1.363,5.972,1.987);
  part(tail,'scarf ends',()=>{
   B(-.24,-1.02,-.052,.851,2.463,.448,.197,teal,-.295,-.231);
   for(let i=0;i<2;i++)B(-.486-i*.089,-1.745-.242*i,.033,.86,.115,.459,.053,i?lemon:mint,-.294,-.222);
   O(.423,-.714,.076,.399,1.195,.237,pine,.497)
  })
 }else if(kid){
  gear.position.set(0,5.826,-1.55);
  part(gear,'monster backpack',()=>{
   B(0,-1.447,-.799,4.417,4.522,2.421,1.152,pine);
   B(0,-1.296,-1.093,4.235,4.127,2.322,1.047,teal);
   B(0,-1.291,-1.531,3.948,3.911,2.185,1.046,mint);
   B(0,-2.161,-2.357,3.686,1.752,1.141,.555,teal);
   B(0,-2.204,-2.664,3.348,1.567,.686,.325,0x72dec3);
   B(0,-1.631,-2.931,2.995,.193,.158,.056,pine);
   B(-1.148,-1.832,-3.099,.255,.632,.126,.054,lemon,.237);
   for(let s of [-1,1]){
    O(s*.88,-.355,-2.392,.32,.417,.205,ink);
    O(s*.938,-.227,-2.58,.093,.097,.062,white);
    shape([[.091,.448,.446,-1.315,s*1.207],[.424,.502,.506,-1.284,s*1.298],[1.16,.144,.166,-1.109,s*1.732],[1.204,.062,.086,-1.091,s*1.754]],lemon,10);
    shape([[-1.967,.048,.065,-3.033,s*.631],[-1.553,.241,.16,-2.961,s*.79]],white,10)
   }
  })
 }else{
  gear.position.set(-1.862,2.931,-1.727);
  part(gear,'letter bag',()=>{
   B(0,-1.131,-.516,3.866,3.09,1.911,.422,copper);
   B(0,-1.365,-.74,3.98,2.658,1.843,.4,navy);
   B(-.258,.352,-.639,3.085,1.022,.274,.124,ivory,.108);
   B(.326,.191,-.934,2.727,1.256,.242,.072,0xb4dcf3,-.113);
   B(0,-.432,-1.377,3.959,1.653,.883,.309,0x365486);
   B(0,-1.123,-1.803,.68,1.568,.27,.109,copper);
   B(0,-1.074,-1.959,.814,.591,.25,.073,brass);B(0,-1.065,-2.099,.542,.316,.092,.042,copper);
   for(let s of [-1,1])dot(1.613*s,-.878,-1.868,.145,gold,pi)
  })
 }
 // Local +Y runs down each bone. A cuff sits at the wrist, never at the elbow.
 function bone(name,fn){
  const g=group(p);g.name=name;
  const skinPart=part(g,name,fn);
  skinPart.scale.y=.25;
  return g
 }
 for(let s of [-1,1]){
  const foot=group(p),hand=group(p),fingers=group(hand),thumb=group(hand),elbow=group(p),knee=group(p);
  foot.name='foot';hand.name='hand';elbow.name='elbow';knee.name='knee';
  part(foot,'shoes',()=>{
   const sole=kid?ivory:post?0x472835:pine;
   shape([[-.849,1.21,2.315,.834],[-.78,1.328,2.436,.814],[-.527,1.374,2.485,.817],[-.419,1.337,2.452,.82]],sole,18,.774);
   for(let j=0;j<5;j++)B(0,-.832,-.761+.768*j,j===4?1.794:2.079,.099,.297,.04,kid?berry:ink);
   shape([[-.487,1.326,2.449,.813],[-.233,1.32,2.408,.808],[.107,1.258,2.368,.787],[.422,1.184,2.176,.725],[.607,1.066,1.565,.216],[.979,.996,1.139,.006]],shoe,18,.735);
   if(garden){
    band(.85,.991,1.093,1.138,teal);
    arc([[-.91,-.283,2.936],[-.51,-.28,3.216],[0,-.28,3.263],[.51,-.28,3.216],[.911,-.28,2.936]],.061,mint,10)
   }else{
    if(kid){
     O(0,.002,2.341,1.199,.483,.968,white,0,0,0,14);
     band(.796,1.084,1.088,1.183,red,.037,.166);
     band(1.279,.33,1.173,1.231,berry,.045,.1);
     band(1.452,.221,.941,.968,ivory);
     dot(1.059*s,.724,.23,.453,ivory,s*1.434);star(1.134*s,.758,.266,.324,blue,s*1.434);
     B(0,1.202,-1.104,.427,.949,.26,.109,gold);
    }else{
     band(.856,.944,1.067,1.136,shoe);band(1.308,.329,1.118,1.19,0x512b30);
     arc([[-1.029,-.106,2.724],[-.694,.358,2.382],[0,.493,2.361],[.694,.358,2.382],[1.029,-.106,2.724]],.048,0xcf9563,9)
    }
    for(let j=0;j<3;j++){
     const y=.558+.209*j,z=1.857-.326*j;
     B(0,y,z,1.247,.158,.239,.074,kid?white:0xdba577,0,0,.357);
     for(let d of [-1,1])O(.634*d,y-.104,z,.125,.131,.134,kid?berry:brass,0,0,0,8)
    }
   }
  });
  // Palm faces local +Z and fingers point down. Mirror the thumb AND finger lengths.
  part(hand,'palm',()=>{
   O(0,.021,0,.825,.966,.569,skin,0,0,0,14);
   O(0,.556,-.025,.662,.728,.528,skin);
   O(.4*s,-.007,.287,.463,.661,.354,skin,-s*.164)
  });
  thumb.position.set(.633*s,.233,.172);
  part(thumb,'thumb',()=>{
   O(.134*s,-.394,.128,.338,.632,.362,skin,.301*s,0,-.28);
   O(.274*s,-.849,.385,.306,.493,.319,skin,-.163*s,0,-.618)
  });
  fingers.position.set(0,-.644,.038);
  part(fingers,'fingers',()=>{
   for(let j=0;j<4;j++){
    const x=s*(.577-.395*j),h=[1.19,1.343,1.218,.952][j];
    O(x,-.359,.031,.233,h*.498,.299,skin,.055*(1.5-j)*s,0,-.143);
    O(x+s*(1.5-j)*.041,-.659*h,.195,.224,h*.306,.25,skin,.013*s,0,-.488)
   }
  });
  part(elbow,'elbow',()=>O(0,0,0,.925,.952,.921,kid?skin:shirt,0,0,0,12));
  part(knee,'knee',()=>O(0,0,0,1.034,1.076,1.027,kid?skin:pants,0,0,0,12));
  const thigh=bone('thigh',()=>{
   shape([[-.54,1.07,1.11],[.28,1.291,1.394],[2.348,1.21,1.18],[3.998,kid?1.143:1.009,kid?1.19:.997]],pants,12);
   if(kid){band(3.823,.613,1.24,1.274,0x508fdc);band(3.523,.125,1.211,1.25,denim)}
  });
  const calf=bone('shin',()=>{
   shape([[-.14,.94,.94],[.564,.971,.967],[1.064,.964,1.035],[1.48,kid?.866:.95,kid?.87:.973],[3.817,.806,.812],[4.121,.795,.791]],kid?skin:pants,12);
   if(kid){
    band(2.828,2.561,.964,.981,ivory);band(1.693,.219,1.009,1.025,red);band(2.003,.146,1.004,1.022,blue)
   }else if(post)band(3.295,.456,1.018,1.027,0x324976);
   else{
    shape([[1.906,1.237,1.286],[2.17,1.263,1.271],[3.424,1.107,1.115],[3.936,1.006,1.096]],teal);
    band(1.751,.237,1.147,1.197,ivory);
    band(2.109,.186,1.303,1.33,mint);band(1.91,.282,1.351,1.371,lemon);
    B(0,1.912,1.32,.489,.775,.26,.117,pine);
    flower(1.222*s,2.66,-.192,.546,s*1.719)
   }
  });
  const upper=bone('sleeve',()=>{
   O(0,.338,0,1.202,1.201,1.223,shirt,0,0,0,12);
   shape([[.133,1.113,1.11],[.722,1.209,1.211],[2.573,kid?1.095:.97,kid?1.105:.972],[2.707,kid?.824:.966,kid?.832:.97],[4.008,kid?.77:.83,kid?.72:.838]],shirt,12);
   if(kid){
    band(3.146,1.18,.922,.932,skin);band(2.628,.448,1.184,1.18,ivory);band(2.272,.202,1.165,1.173,red)
   }else{
    band(2.3,.251,1.076,1.087,post?ivory:0xf19922);
    if(post)band(2.594,.217,1.088,1.086,navy)
   }
  });
  const lower=bone('forearm',()=>{
   shape([[-.04,.866,.88],[.433,.863,.876],[1.095,.948,.952],[2.839,kid?.657:.826,kid?.701:.88],[3.685,.598,.614]],kid?skin:shirt,12);
   if(kid){
    if(s===-1){band(2.571,.553,.847,.881,red);band(2.592,.157,.859,.904,lemon)}
   }else{
    band(2.876,.665,.969,1,post?navy:gold);band(2.598,.14,.978,1.012,ivory);
    band(3.262,.225,.815,.822,post?ivory:teal)
   }
  });
  limbs.push({s,foot,hand,fingers,thumb,knee,elbow,thigh,calf,upper,lower})
 }
 // At the far end of the street the entire head spans only a few pixels.
 const farHead=part(neck,'distant face',()=>{
  mold(true);
  O(0,.318,-1.27,3.303,3.384,2.221,hair,0,0,0,14);
  for(let s of [-1,1]){
   O(s*2.909,1.049,.929,.495,1.242,.932,hair,-.191*s);
   if(kid)O(s*3.738,.313,-2.225,1.428,1.466,1.359,hair);
  }
  if(garden)O(0,-.459,-3.413,1.922,1.823,1.609,hair);
  O(0,2.212,2.213,2.512,.704,.806,hair,garden?.173:0,0,0,12)
 },porcelain);
 farHead.scale.copy(face.scale);farHead.visible=false;
 // Keep hats on the same pivot at both levels of detail.
 neck.add(crown);crown.scale.copy(face.scale);crown.position.multiplyScalar(face.scale.x);
 let far=false;
 blocks.clear();balls.clear();
 const sh=mesh(p,flatGeo,shadowMat,0,.101,0);sh.scale.set(18,13,1);sh.rotation.x=-pi/2;
 const a=V(),b=V(),target=V(),axis=V(),pole=V(),tmp=V(),xAxis=V(),zAxis=V(),mx=new T.Matrix4(),raised=new T.Quaternion();
 const ease=v=>{v=clamp(v,0,1);return v*v*(3-2*v)};
 function orient(obj,along,out){
  xAxis.crossVectors(along,out);
  if(xAxis.lengthSq()<1e-6)xAxis.set(1,0,0);
  xAxis.normalize();zAxis.crossVectors(xAxis,along).normalize();
  obj.quaternion.setFromRotationMatrix(mx.makeBasis(xAxis,along,zAxis))
 }
 let low24=0;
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
  rod(r1,a,mid.position);rod(r2,mid.position,b)
 }
 let prev=-1,motion=0,notice=0,attention=0,stare=0,chase=0,carrying=0,stance=0,dip=0;
 const head24=new T.Quaternion();
 function pose(h,t){
  const {cycle,speed,stage,dip:goalDip=0,focus,grab}=h;
  if(((h.dist??0)>(far?157:179))!==far){
   far=!far;face.visible=!far;farHead.visible=far;
   for(let l of limbs){l.fingers.visible=l.thumb.visible=!far;l.hand.scale.y=far?1.36:1}
  }
  const clock=t+(kid?6.8:post?12.72:0),beat=sin(2.031*clock);
  const dt=t-prev,blend=(prev<0||dt<0||dt>.4)?1:1-Math.exp(-max(dt,0)*11);
  prev=t;
  // Follow the actual contact time on the way down and ease up after a miss.
  dip=goalDip>0||blend===1?goalDip:max(0,dip-max(0,dt)*2.92);

  const peek=clamp(h.peek24||0,0,1),scan=clamp(h.look24||0,-1,1);
  low24=peek;
  const walkTo=speed>0?min(1,speed/2.78):0;
  motion+=blend*(walkTo-motion);
  attention+=blend*((stage===1?1:0)-attention);
  notice+=blend*(attention-notice);
  chase+=blend*((stage===2?1:0)-chase);
  carrying+=blend*((grab?1:0)-carrying);
  stance+=blend*((stage===3?1:0)-stance);
  const waveClock=(clock%18+18)%18;
  const wave=(h.wave??(ease((waveClock-13)/.5)*ease((16-waveClock)/.46)*ease(((h.dist??110)-62)/38)))*(1-max(stance,notice,chase,peek))*(1-dip);
  const w=motion*(1-dip),stepCos=cos(cycle)*w,pulse=(.5+.5*cos(cycle*2))*w;
  const tilt=notice*.293+chase*.236+stance*.126,turn=stepCos*(kid?.145:.112);
  // Weight arrives at the heel, runs up the leg, then reaches the hat.
  const phase22=(cycle/pi)%1,stepLoad=chase*w;
  const load22=phase22<.48?stepLoad*sin(pi*Math.sqrt(phase22/.48)):0;
  const settle22=phase22<.65?stepLoad*sin(pi*phase22/.65):0;
  const py=11.283+.06*beat-.605*pulse+.21*chase*pulse-(kid?.295:.448)*load22-.377*chase-.618*notice-5.931*dip;
  const sway=.218*sin(cycle)*w+.071*beat*(1-motion)-.416*dip+.163*stepCos*load22;
  pel.position.set(sway,py,-1.292*dip);
  pel.rotation.set(0,-turn,.024*sin(cycle)*w);
  ch.rotation.set(.022+tilt+.046*load22+.083*w+dip*.993,turn*1.878-.081*wave-.115*dip,-.032*stepCos+.067*wave+.06*dip);
  // A small delay between stopping and tilting the head makes the moment
  // of recognition readable, without changing the timing of the encounter.
  const still=max(notice,chase,stance),quiet=1-still;
  if(blend===1)stare=stage===1?1:0;
  else stare=clamp(stare+(stage===1?1.275:-2.64)*max(0,dt),0,1);
  const intent=ease((stare-.292)/.708);
  const tiltHead=(kid?-.262:post?.16:.224)*intent;
  const look=sin(.674*clock)*.088+.051*sin(clock*.41);
  neck.rotation.set(.084+.035*settle22+.062*w+.324*notice+.375*chase+.413*stance-.392*dip-.206*carrying+.014*beat*quiet,
   look*quiet+.103*wave+.536*carrying,
   .018*sin(1.641*clock)*quiet+tiltHead-.063*wave+.094*carrying);
  crown.rotation.set((post?-.087*wave:0)+.014*beat*quiet+.024*pulse+.038*(settle22-load22)+.025*notice,post?.08:.009*beat*quiet,kid?-.111:post?.062:.059);
  for(let {puff,s} of puffs)puff.rotation.z=s*(.07*beat+.147*w*sin(2*cycle-.612)+.134*notice);
  gear.rotation.set((kid?.065:.12)*sin(2*cycle-.72)*w-.118*dip,0,(kid?.047:.138)*stepCos);
  tail.rotation.set(-.138-.147*beat*w-.81*dip,.019+.189*w*sin(cycle),-.116*w*cos(cycle-.72));
  // First plant the near foot. The opposite knee comes down before the
  // shoulders lean in. Keep the head in court-facing space so the eyes can
  // follow a low shelf independently of the pitched torso.
  if(peek){
   const breath=.052*beat*(1-dip);
   head24.copy(pel.quaternion).multiply(ch.quaternion).multiply(neck.quaternion);
   raised.setFromEuler(eul.set((kid?.243:.259)+.027*beat+.55*(1-peek)+.143*dip,
      .426*scan+.526*dip,(kid?.179:-.176)+.089*scan+.013*beat,'YXZ'));
   head24.slerp(raised,peek);
   const lean=dip*dip;
   const hipX=.69+.22*scan+2.381*lean,hipZ=-4.56+5.003*lean;
   const hipY=1.054+sqrt(5.313**2-(hipX-1.408)**2-(hipZ+1.605)**2)+breath;
   pel.position.lerp(tmp.set(hipX,hipY,hipZ),peek);
   pel.position.z-=(kid?2.43:1.76)*sin(pi*peek)*dip;
   pel.quaternion.slerp(raised.identity(),peek);
   ch.quaternion.slerp(raised.setFromEuler(eul.set(1.601+.005*beat+.096*lean+.109*sin(pi*lean),-.073+.065*scan-.921*lean,0,'YXZ')),peek);
   neck.quaternion.copy(raised.copy(pel.quaternion).multiply(ch.quaternion).invert()).multiply(head24);
   tail.rotation.x+=.511*peek
  }
  sh.position.z=-1.08*peek;
  sh.scale.y=13+12*peek;
  if(focus&&(grab||goalDip>0))target.copy(focus).sub(p.position).applyAxisAngle(up,-p.rotation.y).multiplyScalar(1/S);
  for(const l of limbs){
   const {s,foot,hand,fingers,thumb}=l;
   // Phase zero is heel strike. Move the planted foot back by exactly one
   // patrol step while the root advances, then roll from toe to heel.
   const phase=((cycle/pi+(s===1?0:1))%2+2)%2,u=max(phase-1,0),lift=sin(pi*u)**2;
   const stride=(kid?6.23:7.87)/S;
   const stepZ=(phase<1?.5-phase:-.5-u+6*u*u-4*u*u*u)*stride*w;
   const roll=sin(tau*u)*(.319+.087*chase)*w;
   a.set(1.282*s,.063,0).applyQuaternion(pel.quaternion).add(pel.position);
   b.set(s*(1.352+.753*dip),.873+lift*w*(kid?1.855:1.517)+max(0,roll)*1.946+max(0,-roll)*.624,stepZ+.234*s*notice+.55*dip*s);
   foot.position.copy(b);foot.rotation.set(roll,s*(.08+.227*dip),0);
   if(peek){
    if(s===1){
     const heelLift=1.465*peek;
     b.x=mix(b.x,3.078,peek);
     b.y=mix(b.y,.873,peek)+2.49*sin(heelLift)+.177*sin(peek*pi);
     b.z=mix(b.z,-6.405,peek);
     foot.rotation.set(mix(roll,0,peek)+heelLift,.08+.127*peek,0)
    }else{
     const plant=min(1,peek*1.65);
     b.lerp(tmp.set(-4.32,.873,1.94),plant);b.y+=.536*sin(pi*plant);
     foot.rotation.set(roll*(1-plant),-.08-.52*plant,0)
    }
    foot.position.copy(b)
   }
   hinge(l.knee,l.thigh,l.calf,5.313,mix((.085+.422*dip)*s,s>0?(2.69-a.x)*.25:-1.53,peek),s>0?peek*(1.102-a.y)*.25:0,s>0?mix(1,(-1.605-a.z)*.25,peek):1);
   a.set(s*2.822,5.938,.071).applyQuaternion(ch.quaternion).applyQuaternion(pel.quaternion).add(pel.position);
   // The upper arm trails the opposite foot. The forearm always flexes forward.
   const swing=-stepCos*s*(kid?.61:.502),arm=swing-.158-.236*chase+.034*beat;
   const fore=arm+.359+.777*chase+.107*w+.064*sin(clock*2.3+s);
   b.set(a.x+s*(.978+w*.267+.123*beat),a.y-3.91*cos(arm)-3.889*cos(fore),a.z+3.91*sin(arm)+3.889*sin(fore));
   if(s===1){
    if(wave){
     if(post)tmp.set(3.965,py+10.267+.151*sin(clock*4.82),5.016);
     else tmp.set(5.853+(kid?1.331:.978)*sin((kid?10:7.38)*clock),py+10.348+.312*cos(8.73*clock),3.619);
     b.lerp(tmp,wave);b.x+=1.48*sin(wave*pi);b.z+=.78*sin(wave*pi)
    }
    if(notice)b.lerp(kid?tmp.set(3.353,py-.027,4.396):tmp.set(3.933,py-1.737,2.598),notice);
    if(focus&&(dip>0||grab)){
     // The palm cups the back of the toy. Keep the space in front of the face clear.
     tmp.copy(target);tmp.x+=.134+.142*carrying;tmp.z-=.697-.224*carrying;tmp.y+=.445-.636*carrying;
     b.lerp(tmp,grab?1:ease(dip))
    }
   }else{
    if(notice)b.lerp(garden?tmp.set(-3.738,py-.238,4.174):tmp.set(-3.965,py-1.832,2.413),notice);
    if(dip)b.lerp(tmp.set(-5.419,py-.576,1.642),dip)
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
   const hi=s===1?wave:0,think=s===-1?notice:0,scoop=s===1?dip:0;
   // Backward pole with a small outward bias. Never reverse it at the grab threshold.
   hinge(l.elbow,l.upper,l.lower,3.996,s*(.328+hi*.963+think*.28+scoop*.728+1.17*peek),
      -.136-hi*1.36-notice*.762-.667*carrying+.466*peek,-1);
   hand.position.copy(b);axis.subVectors(l.elbow.position,b).normalize();
   orient(hand,axis,tmp.set(-s,.12+scoop*.464+.992*carrying,.028+.116*beat));
   if(peek){
    raised.setFromEuler(eul.set(pi*.5+.206,.08*s,pi,'YXZ'));
    hand.quaternion.slerp(raised,peek)
   }
   if(hi&&!post){
    raised.setFromEuler(eul.set(.09,.153,pi+.332*sin(clock*(kid?10:7.38)+.417),'ZXY'));
    hand.quaternion.slerp(raised,hi)
   }
   fingers.rotation.x=-.236-.17*w-.46*chase+.276*hi-.286*think-.594*carrying*(s===1?1:0);
   fingers.rotation.x=mix(fingers.rotation.x,.086-.467*scoop,peek);
   thumb.rotation.set(-.072-(s===1?.51*carrying:0)*(1-peek)+.493*peek,-s*(.147+.239*chase+.281*think),s*(.172*hi-.081*w))
  }
 }
 // The shoe and the effects share a contact point, even while turning.
 const heels=limbs.map(l=>l.foot);
 function heel(side,out){
  const f=heels[limbs[0].s===side?0:1];
  return out.set(0,-.86,-.49).applyQuaternion(f.quaternion).add(f.position)
   .multiply(p.scale).applyQuaternion(p.quaternion).add(p.position)
 }
 // Sample the sculpted sockets on the current animated rig without a
 // world-matrix traversal. The court origin belongs to the caller.
 function eye24(out){
  return out.set(0,kid?-.115:post?.082:-.018,2.705).multiply(face.scale)
    .applyQuaternion(neck.quaternion).add(neck.position)
    .applyQuaternion(ch.quaternion).add(ch.position)
    .applyQuaternion(pel.quaternion).add(pel.position)
    .multiply(p.scale).applyQuaternion(p.quaternion).add(p.position)
 }
 return {obj:p,S,pose,heel,eye24}
}
// Garden coat, postal blues and star overalls. Each profile keeps its parent rig's
// footfalls and crown height. The thinner silhouette comes from joint placement,
// sleeve patterns and a higher chin, including during the full search sequence.
function walkModel32(parent,kid,variant=0,mail48=false){
 const post=!kid&&variant===1,garden=!kid&&!post,S=scale30.rig(kid,post);
 const ink=0x202037,ivory=0xfff3d8,white=0xfffdf1,lemon=0xffd145,gold=0xf79a21,
   red=0xe53443,berry=0xa5213b,teal=0x116d69,mint=0x50c9af,pine=0x0b4558,navy=0x21365d,
   rust=0xbe4e28,honey=0xf9ad26,brass=0xf4ab43,copper=0x994f33,blue=0x246cc4,denim=0x274c95,
   skin=kid?0xc6774e:post?0xd99465:0xffbe88,flush=kid?0xeb7658:post?0xcd6a4b:0xff8b75,
   hair=kid?0x341a31:post?0x2a2333:0x8b3729,lock=kid?0x522039:post?0x433044:0xb95132,
   glint=kid?0x7d3943:post?0x67463c:0xe57a37,
   pants=kid?blue:post?navy:0x343556,shirt=kid?lemon:post?0xf5663b:honey,
   shoe=kid?red:post?0x814337:teal;
 const p=group(parent),pel=group(p),ch=group(pel),neck=group(ch,0,kid?9.631:post?9.941:10.017,.141),limbs=[];
 p.scale.setScalar(S);p.name=kid?'Kit':post?'Rory':'Mabel';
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
 function flower(x,y,z,r,ry=0){
  for(let i=0;i<7;i++){let a=i*tau/7,l=r*.61*sin(a);O(x+cos(ry)*l,y+r*.61*cos(a),z-sin(ry)*l,r*.244,r*.437,r*.179,white,-a,ry,0,8)}
  O(x+.087*sin(ry),y,z+.087*cos(ry),r*.37,r*.37,r*.305,gold,0,ry)
 }
 function star(x,y,z,r,c,ry=0){
  const a=new T.Shape();
  for(let i=0;i<10;i++){let q=r*(i%2?.5:1);a[i?'lineTo':'moveTo'](q*sin(i*pi/5),q*cos(i*pi/5))}a.closePath();
  add(new T.ExtrudeGeometry(a,{depth:r*.07,bevelSegments:1,bevelThickness:r*.045,bevelSize:r*.044}),c,x,y,z,0,ry)
 }
 function letter(x,y,z,r,ry=0){
  const at=(dx,dy,dz)=>[x+r*dx*cos(ry)+dz*sin(ry),y+r*dy,z-r*dx*sin(ry)+dz*cos(ry)];
  B(x,y,z,2*r,1.3*r,.104,.04,ivory,0,ry);
  for(let s of [-1,1])B(...at(s*.435,.174,.068),1.15*r,.124*r,.063,.02,navy,.61*s,ry)
 }
 // One continuous surface from chin to hairline. The same mold is sampled at
 // both viewing distances. All of the contours are part of the mesh itself.
 const puffs=[],face=group(neck);
 face.scale.set(kid?.786:post?.627:.602,kid?.843:post?.681:.684,kid?.829:post?.69:.667);
 const porcelain=new T.MeshPhongMaterial({vertexColors:true,shininess:9,specular:0x060507});
 function mold(distant=false){
  const around=distant?24:60,rows=distant?15:38;
  const smooth=v=>{v=clamp(v,0,1);return v*v*(3-2*v)};
  const relief=(u,v)=>Math.exp(-u*u-v*v);
  const points=[],indices=[],tones=[];
  const clay=new T.Color(skin),dim=new T.Color(kid?0x74403d:post?0x985949:0xb4705f),
    penumbra=new T.Color(kid?0x45283b:post?0x533240:0x68424b),
    dusk=new T.Color(post?0x19142a:0x1d1527),lit=new T.Color(),tint=new T.Color();
  // Store soft, cool occlusion beneath the brim in the vertex colors.
  // The surface normals supply moving light on the bridge, cheeks and chin.
  for(let j=0;j<=rows;j++){
   const y=-2.63+5.8*j/rows;
   const v=(y-.27)/2.903,rad=sqrt(max(.001,1-v*v)),chin=smooth((-y-.59)/2.2);
   const width=(3.076+(kid?.126:post?-.061:0))*rad*(1.004+(post?.081:kid?.047:-.068)*chin);
   const depth=(2.943+.133*chin)*rad,zc=.343+.33*chin-.145*max(0,v);
   for(let i=0;i<around;i++){
    const a=tau*i/around,ang=a-.56*sin(a),f=cos(ang);
    const x=width*sin(ang),u=abs(x),mask=smooth((f-.06)/.51);
    const browY=kid?-.115:post?.082:-.018;
    const orbit=relief((u-(kid?1.19:1.133))/.812,(y-browY-.051*(u-1.1))/.518);
    const brow=relief((u-1.12)/1.068,(y-browY-.512)/.411);
    const cheeks=relief((u-1.433)/.851,(y+.814)/.614);
    const bridge=relief(x/(post?.389:.314),(y+.176)/.826);
    const nose=relief(x/(post?.501:kid?.43:.468),(y+.621)/(kid?.328:.349));
    const noseBase=relief(x/.468,(y+.963)/.166);
    const lipY=y+(post?1.523:kid?1.371:1.431)+.039*x*x;
    const mouth=relief(x/.785,lipY/.258);
    const groove=relief(x/.708,lipY/.139);
    const jaw=relief(x/1.191,(y+2.069)/.382);
    let z=zc+depth*f+mask*(.121*brow-.384*orbit+.108*cheeks+.222*bridge+
     (post?.51:kid?.343:.431)*nose-.072*noseBase+.118*mouth-.163*groove+.218*jaw);
    points.push(x,y,z);
    // A curved shadow falls lower across the temples, and feathers into the ears.
    const shade=y+.431+.074*x*x-.16*(1-f)+(kid?.027:post?.058:0)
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
   const ear=kid?3.09:post?2.959:3.014;
   O(s*ear,-.356,.15,.531,.705,.512,skin,-s*.145,0,0,distant?8:12);
   if(!distant){
    O(s*(ear+.208),-.357,.538,.194,.361,.104,flush,0,s*.59);
    if(garden){O(s*3.193,-1.012,.5,.163,.171,.16,lemon);O(s*3.193,-1.294,.509,.217,.278,.221,mint)}
   }
  }
 }
 part(face,'head',()=>mold(false),porcelain);
 part(face,'hair',()=>{
  O(0,.55,-.533,3.28,3.19,2.951,hair,0,0,0,22);
  for(let s of [-1,1]){
   O(2.893*s,.902,.869,.518,1.357,.961,hair,-.19*s,.24*s,0,12);
   O(2.91*s,.652,1.207,.374,1.034,.577,lock,-.19*s,.31*s);
   if(!post){
    O(s*2.708,1.273,1.581,.578,1.11,.61,lock,s*.31,s*.38,0,12);
    arc([[s*2.801,.574,1.909],[s*2.822,1.323,2.156],[s*2.48,1.891,2.17]],.069,glint,6)
   }
   if(post){
    O(s*3.029,.326,.908,.27,1.029,.5,hair,-s*.082);
    for(let i=0;i<3;i++)O(s*(2.98-.144*i),.434+i*.45,-.775-i*.46,.53,.659,.782,i%2?hair:lock,-s*.15)
   }
  }
  if(garden){
   // Under the ribbon, a band of swept locks folds into the bun.
   for(let k=-2;k<=2;k++){
    const x=k*.585;
    arc([[x*1.49,2.037,-2.924+.19*k*k],[x*1.34,1.736,-3.299+.157*k*k],[x*1.093,1.277,-3.575+.104*k*k],[x*.83,.86,-3.788+.068*k*k]],.046,k%2?glint:lock,6,5)
   }
   // Low bun, with a loop of ribbon under the brim.
   O(0,-.299,-3.321,1.823,1.757,1.617,hair,0,0,0,18);
   for(let s of [-1,1]){
    O(s*1.013,.935,-4.417,1.06,.54,.491,teal,s*.275,s*.05);
    arc([[s*.18,.878,-4.666],[s*.846,.51,-4.967],[s*1.37,.025,-4.89],[s*1.594,-.46,-4.47]],.142,teal,7);
    arc([[s*.258,.91,-4.894],[s*.847,1.207,-4.941],[s*1.582,1.299,-4.803]],.059,mint,6)
   }
   for(let i=-2;i<=2;i++)O(.534*i,-.54,-4.37+.112*i*i,.553,1.476-.147*i*i,.832,i%2?hair:lock,.249,0,0,14);
   O(0,.858,-4.973,.451,.418,.337,mint);
   O(-.662,2.109,2.37,2.303,.822,.86,hair,.268,0,0,18);
   O(-.931,2.144,2.559,1.827,.593,.751,lock,.286,-.23,0,14);
   O(1.843,1.994,2.161,1.219,.58,.761,lock,-.448,.332,0,12);
   arc([[-2.068,1.874,2.829],[-1.557,1.97,3.144],[-.906,2.171,3.309],[-.205,2.44,3.351]],.072,glint,9)
  }else for(let j=-2;j<=2;j++){
   const x=1.053*j,y=(kid?1.93:1.994)+.224*sin(2.11*j+.48),z=2.245-.222*j*j;
   O(x,y,z,kid?.898:1.02,kid?.778:.554,kid?.919:.828,j%2?lock:hair,.431*sin(j+.23),.31*j,0,12);
   if(kid)O(x-.206,y+.06,z+.835,.31,.087,.082,glint,.156,.344*j,0,8)
  }
 });
 if(kid)for(let s of [-1,1]){
  const puff=group(face,s*2.366,.575,-2.061);puffs.push({puff,s});
  part(puff,'tied curls',()=>{
   O(.322*s,.08,-.068,.646,.873,.858,lemon);
   O(1.096*s,-.27,-.356,1.187,1.389,1.287,hair,0,0,0,14);
   for(let j=0;j<6;j++)O((1.13+.758*sin(j*pi/3))*s,-.32+.857*cos(j*pi/3),-.288,.71,.711,.764,j%2?lock:hair);
   O(1.33*s,-.211,-1.079,.918,.921,.827,hair);
   O(1.723*s,.297,.347,.329,.119,.108,glint,-.5*s)
  })
 }
 const crown=group(face,0,2.189,.01);
 part(crown,'headwear',()=>{
  if(garden){
   shape([[-.05,3.741,3.595],[-.022,4.55,4.288],[.047,4.927,4.53],[.206,4.974,4.607],[.262,4.811,4.538],[.288,3.741,3.568],[.377,3.345,3.302],[1.669,2.962,2.957],[2.185,2.54,2.602],[2.42,1.965,1.986],[2.54,.9,1.089]],teal,32);
   ringAt(0,.145,0,4.911,.079,mint,0,pi/2,.929);
   band(.342,.151,3.58,3.475,pine,0,.045,32);
   band(1.141,.104,3.202,3.129,pine,0,.036,32);
   shape([[.419,3.473,3.406],[1.045,3.296,3.251]],gold,28);
   shape([[.74,3.408,3.35],[.868,3.371,3.32]],lemon,28);
   O(1.354,1.21,2.943,.63,.218,.199,mint,-.68,.41);
   O(2.773,.73,1.981,.412,.245,.25,pine,.438,.822);
   flower(2.22,1.098,2.447,.923,.725);flower(2.876,1.603,1.245,.466,1.121)
  }else if(kid){
   O(0,.303,-.11,3.415,1.992,3.46,red,0,0,0,24);
   band(.071,.37,3.411,3.448,berry,-.08,.092,28);
   O(0,-.118,2.422,3.194,.185,2.732,berry,0,0,-.053,22);
   O(0,-.016,2.44,3.222,.162,2.734,red,0,0,-.053,22);
   for(let s of [-1,1]){
    arc([[s*1.828,.371,2.84],[s*1.583,1.388,2.383],[s*1.181,1.99,1.342],[0,2.27,-.03]],.05,0xff724c,9);
    ringAt(s*2.402,1.252,1.846,.138,.049,lemon,s*.842,-.3)
   }
   O(0,2.314,-.034,.417,.251,.411,lemon);
   B(0,.241,-3.553,2.19,.394,.17,.079,berry);
   B(.445,.258,-3.659,.616,.442,.117,.056,lemon);
   for(let j=-1;j<=1;j++)dot(j*.31-.473,.24,-3.676,.073,ink,pi);
   O(0,1.034,3.025,.94,.889,.233,ivory,0,0,-.41,16);
   O(0,1.034,3.124,.739,.705,.225,navy,0,0,-.41,16);
   star(0,1.018,3.38,.57,lemon)
  }else{
   O(0,.808,0,3.741,1.952,3.633,navy,-.077,0,0,22);
   band(.378,.741,3.435,3.461,ink,0,.117,24);
   band(.802,.224,3.873,3.781,shirt,0,.054,24);
   band(.116,.107,3.56,3.507,gold,0,.023,28);
   O(0,.03,2.655,3.27,.199,2.352,ink,0,0,.081,22);
   arc([[-2.603,.014,4.05],[-1.69,-.014,4.663],[0,-.047,4.983],[1.69,-.014,4.663],[2.603,.014,4.05]],.066,brass,14);
   for(let s of [-1,1]){dot(2.97*s,.404,1.942,.244,gold,s*1.089);for(let i=0;i<2;i++)B(s*1.065,1.51-i*.245,3.43,.823-i*.244,.115,.107,.05,lemon,.17*s,.298*s)}
   dot(0,1.393,3.536,.805,gold);dot(0,1.393,3.595,.681,rust);letter(0,1.393,3.694,.465)
  }
 });
 // Outfits are fitted to the torso rather than painted onto the walking limbs.
 const gear=group(ch),tail=group(ch);
 const cutX=kid?.798:post?.877:.801,cutY=kid?1.036:1.093,cutZ=kid?.774:.737;
 gear.scale.set(cutX,cutY,cutZ);tail.scale.copy(gear.scale);
 part(pel,'seat',()=>{
   shape([[-.526,1.699,.762,-.221],[-.331,1.858,1.037,-.192],[-.074,1.943,1.133,-.135],[.712,2.017,1.283,-.042],[1.37,1.943,1.16]],pants,20,.91)
 });
 part(ch,'outfit',()=>{
  shape([[6.526,1.224,1.131],[7.478,1.075,1.11],[8.274,1.069,1.121],[8.954,1.318,1.31]],skin,16);
  const w=garden?3.202:kid?2.82:2.777;
  const hem=garden?-.081:kid?.078:.024;
  shape([[hem,w-.22,1.78],[hem+.1,w,2.06],[.71,w,2.084],[1.695,garden?3.016:2.8,2.034],[2.959,kid?2.86:post?2.681:2.496,1.932,.06],[4.146,2.656,1.914,.049],[5.32,2.819,1.891],[5.957,2.928,1.763],[6.45,2.75,1.574],[6.72,2.395,1.451],[6.98,1.581,1.265]],shirt,24,.898);
  if(kid){
   // Bib, denim straps, contrasting topstitching and enamel buttons.
   shape([[.072,2.821,1.92],[.159,2.886,2.152],[.93,2.94,2.17],[2.366,2.968,2.102,.048],[3.061,2.781,2.047,.049]],blue,20,.89);
   band(3.018,.29,2.91,2.182,denim,.051,.056,20,.89);
   band(6.889,.443,1.572,1.434,red,.127);
   B(0,4.054,1.817,3.568,2.916,.749,.346,blue);
   B(0,4.926,2.173,3.203,.116,.086,.043,denim);
   for(let j=-3;j<=3;j++)B(j*.372,4.932,2.219,.206,.041,.048,0,0x89c1e8);
   for(let j=-2;j<=2;j++)B(j*.35,3.404,2.334,.219,.044,.043,0,honey);
   band(.125,.18,2.934,2.198,denim,0,.05,20,.886);
   for(const s of [-1,1]){
    dot(s*2.318,2.584,1.483,.183,brass,s*.769);
    arc([[s*1.489,2.647,1.928],[s*1.842,2.313,1.883],[s*2.427,2.176,1.378]],.046,ivory,6,4)
   }
   B(0,6.963,1.225,.458,.491,.32,.106,red);
   for(const s of [-1,1]){
    B(s*.83,6.649,1.559,1.386,.299,.212,.101,ivory,-s*.367,s*.15,.359)
   }
   B(0,4.128,2.221,2.222,1.573,.189,.084,denim);
   B(0,4.718,2.32,2.24,.16,.075,.034,0x80c9ef);
   star(0,4.003,2.353,.518,lemon);
   for(const s of [-1,1]){
    arc([[2.47*s,2.358,1.322],[2.366*s,4.849,1.045],[2.105*s,6.415,1.305],[2.043*s,6.887,0],[2.193*s,5.426,-1.734]],.306,teal,12,8);
    B(1.357*s,5.988,1.423,.756,2.359,.472,.195,blue,-s*.12,s*.221,.408);
    B(s*1.394,5.087,2.039,.746,1.014,.311,.118,blue);
    dot(s*1.397,5.068,2.185,.25,gold);dot(s*1.397,5.105,2.244,.163,lemon);
    for(let j=0;j<5;j++)B(s*.927,3.561+.192*j,2.328,.046,.119,.034,0,lemon);
    arc([[s*1.09,2.869,2.157],[s*1.65,2.087,1.954],[s*2.571,1.84,1.283]],.067,0x78beee,6);
    dot(s*1.528,2.319,1.976,.136,gold,s*.35)
   }
  }else if(garden){
   band(.344,.196,3.251,2.156,0xf49324,0,.046,24,.898);band(.269,.084,3.275,2.188,ivory,0,.03,24,.898);
   band(.045,.152,3.224,2.12,0xd97d23,0,.046,24,.898);
   // Fitted waist, side tabs and a flat storm flap under the hood.
   shape([[2.94,2.638,1.995,.054],[3.03,2.628,2.023,.058],[3.34,2.624,2.037,.06],[3.397,2.616,2.017,.061]],0xe88921,24,.883);
   for(let s of [-1,1]){
    arc([[s*2.834,.125,-1.166],[s*2.676,1.684,-1.11],[s*2.294,2.939,-.996],[s*2.406,4.417,-.96],[s*2.49,5.767,-.983]],.042,0xd27b2b,9,5);
    arc([[s*1.792,.165,-1.771],[s*1.666,1.645,-1.701],[s*1.277,2.95,-1.682],[s*1.506,4.004,-1.651]],.053,0xffcf53,8);
    B(1.65*s,3.17,-1.574,1.412,.356,.147,.068,0xfca92e,0,-.473*s);
    dot(s*1.243,3.179,-1.839,.121,brass,pi-.32*s);
    arc([[s*2.06,6.659,-.951],[s*2.198,6.155,-1.277],[s*2.299,5.549,-1.177],[s*2.199,4.797,-1.217]],.063,0xffca49,7);
    B(1.304*s,3.226,1.863,.298,.576,.153,.053,honey,0,.313*s);
    arc([[s*1.442,6.861,.121],[s*1.784,6.653,1.087],[s*1.81,6.205,1.522],[s*1.648,5.823,1.631]],.073,0xffdc63,9);
   }
   arc([[.038,.112,2.086],[.038,2.621,2.035],[.038,4.575,1.963],[.038,6.428,1.736]],.142,0xd77923,10);
   arc([[-.108,.125,2.096],[-.108,2.634,2.091],[-.108,4.564,2.009],[-.108,6.451,1.743]],.042,0xffdc63,9);
   for(let i=0;i<4;i++){
    let y=1.253+i*1.203,z=2.14-.043*i;
    B(0,y,z,.921,.201,.192,.089,0x9d4e2e);
    B(.078,y,z+.089,.469,.135,.088,.037,0xe38627);
    dot(.291,y,z+.142,.179,copper);dot(.291,y,z+.218,.133,0xffd86a)
   }
   for(let s of [-1,1]){
    B(1.791*s,2.076,1.699,1.708,1.821,.426,.206,0xda7520,-.128*s,.419*s);
    B(1.805*s,2.166,1.762,1.589,1.71,.453,.21,0xf8981e,-.128*s,.419*s);
    B(1.773*s,2.746,1.855,1.746,.497,.49,.19,0xffcb44,-.128*s,.419*s);
    dot(1.792*s,2.61,2.1,.132,copper,s*.463);
    dot(1.818*s,2.621,2.16,.088,0xffde79,s*.463);
    arc([[s*1.176,2.32,2.257],[s*1.111,1.661,2.294],[s*1.245,1.487,2.242],[s*2.131,1.421,1.931]],.038,0xffca50,7,4)
   }
   // Folded hood, piped edge, scarf, and a little pair of garden shears.
   shape([[3.539,.398,.149,-2.223],[3.649,1.16,.396,-2.14],[4.112,2.041,.732,-1.978],[4.968,2.454,1.012,-1.846],[5.578,2.54,1.164,-1.776],[6.208,2.377,1.079,-1.673],[6.832,2.074,.894,-1.423],[7.117,1.631,.567,-1.064]],0xf6a428,20);
   arc([[-1.848,6.839,-1.855],[-1.022,6.683,-2.405],[0,6.571,-2.599],[1.022,6.683,-2.405],[1.848,6.839,-1.855]],.118,0xffc94b,12);
   arc([[-2.289,5.164,-2.337],[-1.747,4.349,-2.376],[0,3.819,-2.742],[1.747,4.349,-2.376],[2.289,5.164,-2.337]],.049,0xffdc56,14);
   arc([[0,6.521,-2.572],[0,5.441,-2.929],[0,4.745,-2.822],[0,3.99,-2.68]],.048,0xe89221,9);
   for(let s of [-1,1])arc([[0,4.049,-2.673],[s*.809,4.396,-2.691],[s*1.738,5.237,-2.637],[s*2.087,5.872,-2.479]],.059,0xffcd52,8);
   arc([[-2.44,5.623,-1.854],[-1.786,4.081,-2.317],[0,3.611,-2.476],[1.786,4.081,-2.317],[2.44,5.623,-1.854]],.113,lemon,14);
   for(let j=0;j<2;j++){
    let x=1.596+j*.478;
    ringAt(x,3.337,1.753-j*.099,.235,.091,pine,.34);
    B(x,3.019,1.715-j*.123,.131,.344,.1,.042,0xadb6b2)
   }
   O(0,6.582,.211,2.28,.788,1.897,pine,.086,0,0,20);
   O(0,6.454,.268,2.294,.699,1.889,teal,.079,0,0,22);
   arc([[-2.016,6.676,.973],[-1.196,6.567,1.977],[.221,6.569,2.136],[1.477,6.81,1.878],[1.963,6.86,1.206]],.059,0x3ba890,12);
   arc([[-1.965,6.415,-.735],[-.957,6.388,-1.464],[.953,6.438,-1.512],[1.812,6.576,-1.021]],.086,mint,9);
   arc([[-2.087,6.42,.664],[-1.39,6.163,1.89],[0,6.137,2.113],[1.23,6.398,1.976],[1.964,6.644,1.12]],.093,mint,13);
   O(-1.343,6.012,1.879,.682,.605,.549,teal);flower(1.433,5.372,1.763,.656,.359)
  }else{
   band(.266,.647,2.954,2.177,navy,0,.075,20,.9);band(.677,.161,2.912,2.164,ivory,0,.054,20,.9);
   band(6.965,.526,1.659,1.331,navy,.08);
   // Piped yoke crossing the shoulders, with a folded letter patch on the back.
   B(0,5.621,-1.572,4.442,1.891,.625,.3,navy);
   B(0,4.702,-1.888,3.761,.15,.198,.074,ivory);
   letter(.051,5.699,-1.964,.754,pi);
   for(let s of [-1,1]){
    B(s*1.221,6.547,-.227,1.566,.418,2.69,.201,navy,s*.037,s*.084);
    B(s*1.963,5.964,1.327,1.283,.187,.277,.079,ivory,.033*s,.319*s);
    B(s*1.449,5.719,-1.964,.849,.181,.109,.047,lemon,-s*.211);
    B(s*1.39,5.398,-1.966,.654,.143,.116,.041,ivory,-s*.22);
    B(s*.795,6.247,1.667,1.849,.859,.403,.14,navy,s*.678,s*.162,.35);
    B(1.69*s,3.976,1.697,1.591,1.47,.371,.166,rust,0,.39*s);
    B(1.69*s,4.437,1.787,1.672,.503,.346,.136,0xff9855,0,.398*s);
    dot(1.704*s,4.307,1.955,.124,brass,s*.411)
   }
   letter(-1.595,5.279,1.688,.548,-.396);
   arc([[0,.587,2.103],[0,3.22,2.064],[0,5.541,1.922]],.165,rust,9);
   for(let i=0;i<5;i++)dot(0,1.37+i*.977,2.234-.057*i,.132,ivory);
   for(let s of [-1,1]){
    B(s*1.473,1.907,1.879,1.578,.274,.269,.114,rust,s*.488,.378*s);
    B(s*1.489,1.924,1.975,1.246,.098,.168,.034,0xffaf6c,s*.488,.378*s)
   }
   // A wide diagonal webbing strap passes over the shoulder and around the back.
   for(let i=-2;i<=2;i++)arc([[-2.244+i*.081,1.723,-1.218],[-2.887+i*.05,1.147,.354],[-2.355+i*.119,1.725,1.483],[-1.081+i*.134,3.07,2.156],[.731+i*.126,4.88,2.025],[1.937+i*.098,6.4,1.478],[1.865+i*.133,6.968,.205],[1.978+i*.113,6.197,-1.349],[.295+i*.11,4.591,-2.055],[-1.535+i*.12,3.326,-2.146]],.113,abs(i)===2?copper:0x633338,32);
   B(1.063,5.338,2.047,.926,.638,.191,.092,brass,.912,.15);
   B(1.068,5.336,2.164,.662,.349,.091,.039,copper,.912,.15)
  }
 }).scale.set(cutX,cutY,cutZ);
 if(garden){
  tail.position.set(-1.363,5.972,1.987).multiply(tail.scale);
  part(tail,'scarf ends',()=>{
   B(-.24,-1.02,-.052,.851,2.463,.448,.197,teal,-.295,-.231);
   for(let j=0;j<4;j++)B(-.904+.166*j,-2.267-.048*j,.047+.023*j,.081,.392,.107,.037,mint,-.284,-.204);
   for(let i=0;i<2;i++)B(-.486-i*.089,-1.745-.242*i,.033,.86,.115,.459,.053,i?lemon:mint,-.294,-.222);
   O(.423,-.714,.076,.399,1.195,.237,pine,.497)
  })
 }else if(kid){
  gear.position.set(0,5.826,-1.55).multiply(gear.scale);
  part(gear,'monster backpack',()=>{
   B(0,-1.447,-.799,4.417,4.522,2.421,1.152,pine);
   B(0,-1.296,-1.093,4.235,4.127,2.322,1.047,teal);
   B(0,-1.291,-1.531,3.948,3.911,2.185,1.046,mint);
   B(0,-2.161,-2.357,3.686,1.752,1.141,.555,teal);
   B(0,-2.204,-2.664,3.348,1.567,.686,.325,0x72dec3);
   B(0,-1.631,-2.931,2.995,.193,.158,.056,pine);
   B(-1.148,-1.832,-3.099,.255,.632,.126,.054,lemon,.237);
   arc([[.293,.764,-1.224],[.22,1.496,-1.224],[-.62,1.54,-1.224],[-.71,.721,-1.224]],.116,teal,9);
   for(let s of [-1,1]){
    arc([[s*1.424,-.863,-2.481],[s*1.863,-.547,-2.117],[s*1.987,-.44,-1.482],[s*2.235,-.469,-1.757]],.111,teal,7);
    star(s*1.499,-2.139,-3.024,.281,lemon,pi)
   }
   for(let s of [-1,1]){
    O(s*.88,-.355,-2.392,.32,.417,.205,ink);
    O(s*.938,-.227,-2.58,.093,.097,.062,white);
    shape([[.091,.448,.446,-1.315,s*1.207],[.424,.502,.506,-1.284,s*1.298],[1.16,.144,.166,-1.109,s*1.732],[1.204,.062,.086,-1.091,s*1.754]],lemon,10);
    shape([[-1.967,.048,.065,-3.033,s*.631],[-1.553,.241,.16,-2.961,s*.79]],white,10)
   }
  })
 }else{
  gear.position.set(-1.862,2.931,-1.727).multiply(gear.scale);
  part(gear,'letter bag',()=>{
   B(0,-1.131,-.516,3.866,3.09,1.911,.422,copper);
   B(0,-1.365,-.74,3.98,2.658,1.843,.4,navy);
   B(-.258,.352,-.639,3.085,1.022,.274,.124,ivory,.108);
   B(.326,.191,-.934,2.727,1.256,.242,.072,0xb4dcf3,-.113);
   B(0,-.432,-1.377,3.959,1.653,.883,.309,0x365486);
   B(0,-1.123,-1.803,.68,1.568,.27,.109,copper);
   B(0,-1.074,-1.959,.814,.591,.25,.073,brass);B(0,-1.065,-2.099,.542,.316,.092,.042,copper);
   for(let s of [-1,1]){
    dot(1.613*s,-.878,-1.868,.145,gold,pi);
    B(1.534*s,-1.783,-1.703,.173,1.689,.136,.066,copper);
    for(let j=0;j<4;j++)B((.629+j*.251)*s,-1.079,-1.861,.137,.043,.037,0,ivory);
    arc([[1.87*s,.027,-1.761],[1.821*s,-.993,-1.784],[1.717*s,-1.269,-1.741],[1.029*s,-1.256,-1.802]],.044,0x7891bb,6,4)
   }
  })
 }
 // Local +Y runs down each bone. A cuff sits at the wrist, never at the elbow.
 function bone(name,fn){
  const g=group(p);g.name=name;
  const skinPart=part(g,name,fn);
  const lowerBody=name==='thigh'||name==='shin',width=lowerBody?(kid?.825:.799):(kid?.756:post?.788:.734);
  skinPart.scale.set(width,.25,width+(name==='shin'?.037:lowerBody?.066:.019));
  return g
 }
 for(let s of [-1,1]){
  const foot=group(p),hand=group(p),fingers=group(hand),thumb=group(hand),elbow=group(p),knee=group(p);
  foot.name='foot';hand.name='hand';elbow.name='elbow';knee.name='knee';
  const soleLength=kid?.849:.818;
  foot.scale.set(kid?.735:.685,1,soleLength);
  hand.scale.set(.713,.891,.711);
  part(foot,'shoes',()=>{
   const sole=kid?ivory:post?0x472835:pine;
   shape([[-.849,1.21,2.315,.834],[-.78,1.328,2.436,.814],[-.527,1.374,2.485,.817],[-.419,1.337,2.452,.82]],sole,18,.774);
   for(let j=0;j<6;j++)for(let d of [-1,1]){
    const z=-1.097+.722*j;
    B(d*(j<1||j>4?.411:.55),-.841,z,j<1||j>4?.752:.991,.072,j===2?.151:.278,0,kid?berry:ink,0,d*(j<2?.29:-.32))
   }
   shape([[-.488,1.339,2.482,.812],[-.369,1.352,2.467,.811],[-.33,1.302,2.431,.798]],kid?lemon:post?0xb9683a:0x379589,18,.766);
   shape([[-.412,1.307,2.433,.807],[-.226,1.282,2.39,.794],[.069,1.236,2.304,.701],[.299,1.159,2.213,.644],[.456,1.121,1.687,.286],[.661,1.077,1.356,.14],[1.018,.986,1.146,.019]],shoe,18,.735);
   if(garden){
    band(.85,.991,1.093,1.138,teal);
    arc([[-.91,-.209,2.789],[-.51,-.203,3.073],[0,-.204,3.184],[.51,-.203,3.073],[.911,-.209,2.789]],.046,mint,9,4);
    arc([[.956*s,.886,-.612],[1.004*s,.63,.279],[1.208*s,.261,1.15],[1.119*s,.025,2.093]],.051,pine,7,4);
    arc([[-.941,.866,-.594],[-.697,.643,-.984],[0,.602,-1.197],[.697,.643,-.984],[.941,.866,-.594]],.044,pine,9,4)
   }else{
    if(kid){
     O(0,.002,2.341,1.199,.483,.968,white,0,0,0,14);
     band(.796,1.084,1.088,1.183,red,.037,.166);
     band(1.279,.33,1.173,1.231,berry,.045,.1);
     band(1.452,.221,.941,.968,ivory);
     dot(1.059*s,.724,.23,.453,ivory,s*1.434);star(1.134*s,.758,.266,.324,blue,s*1.434);
     B(0,1.202,-1.104,.427,.949,.26,.109,gold);
    }else{
     band(.856,.944,1.067,1.136,shoe);band(1.308,.329,1.118,1.19,0x512b30);
     arc([[-1.029,-.106,2.724],[-.694,.358,2.382],[0,.493,2.361],[.694,.358,2.382],[1.029,-.106,2.724]],.048,0xcf9563,9)
    }
    for(let j=0;j<3;j++){
     const y=.558+.209*j,z=1.857-.326*j;
     B(0,y,z,1.247,.158,.239,.074,kid?white:0xdba577,0,0,.357);
     for(let d of [-1,1])O(.634*d,y-.104,z,.125,.131,.134,kid?berry:brass,0,0,0,8)
    }
   }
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
  part(elbow,'elbow',()=>O(0,0,0,post?.724:.679,.71,post?.733:.692,kid?skin:shirt,0,0,0,12));
  part(knee,'knee',()=>O(0,0,0,.811,.859,.85,kid?skin:pants,0,0,0,12));
  const thigh=bone('thigh',()=>{
   shape([[-.569,1.022,1.162],[.228,1.297,1.422],[.943,1.329,1.393],[1.641,1.274,1.263],[2.649,1.122,1.163],[3.612,kid?1.151:1.006,kid?1.138:1.013],[4.026,kid?1.028:.955,.94]],pants,16);
   // Outer leg cord and short parallel yoke seam.
   arc([[1.297*s,.288,.041],[1.333*s,.948,.006],[1.213*s,2.071,-.041],[1.091*s,3.003,-.073],[1.008*s,3.574,-.084]],.044,kid?0x3a7dc7:post?0x405283:0x494465,8,4);
   if(!kid){
    arc([[1.277*s,1.353,-.074],[1.231*s,1.628,-.246],[1.099*s,1.923,-.646]],.04,post?0x182947:0x282640,5,4)
   }
   if(kid){band(3.823,.613,1.24,1.274,0x508fdc);band(3.523,.125,1.211,1.25,denim)}
  });
  const calf=bone('shin',()=>{
   shape([[-.123,.932,.913],[.239,.939,.902],[.613,1.001,.985,.046],[1.148,1.077,1.056,.114],[1.569,1.016,1.029,.12],[2.981,.781,.791,.045],[3.518,.826,.862,.034],[4.133,.797,.808]],kid?skin:pants,16);
   if(kid){
    shape([[1.492,1.026,1.098,.111],[1.767,1.051,1.09,.117],[2.182,1.015,1.087,.087],[3.084,.849,.929],[3.967,.84,.872]],ivory);
    band(1.645,.217,1.086,1.139,red,.104);band(1.938,.171,1.063,1.126,blue,.094)
   }else if(post){
    band(3.159,.427,.992,1.022,0x324976);
    band(3.319,.081,1,1.038,0x1b2b4d);
    arc([[1.023*s,.802,.062],[1.072*s,1.224,.114],[.968*s,1.843,.088],[.806*s,2.989,.128]],.04,0x3c5480,6,4)
   }
   else{
    shape([[1.906,1.237,1.286],[2.17,1.263,1.271],[3.233,1.069,1.144],[3.511,1.122,1.142],[3.936,1.006,1.096]],teal);
    band(3.479,.107,1.132,1.166,0x19827b);
    arc([[.939*s,2.184,.896],[.847*s,2.823,.806],[.882*s,3.356,.68]],.036,0x40a398,5,4);
    band(1.751,.237,1.147,1.197,ivory);
    band(2.109,.186,1.303,1.33,mint);band(1.91,.282,1.351,1.371,lemon);
    B(0,1.912,1.32,.489,.775,.26,.117,pine);
    flower(1.222*s,2.66,-.192,.546,s*1.719)
   }
  });
  const upper=bone('sleeve',()=>{
   O(0,.268,0,1.184,1.144,1.194,shirt,0,0,0,16);
   shape([[.13,1.149,1.128],[.62,1.206,1.205],[1.412,1.153,1.132],[2.355,kid?1.112:.994,kid?1.149:1.051],[2.691,kid?.853:.968,kid?.852:1.018],[3.441,kid?.827:.907,kid?.818:.933],[3.82,kid?.787:.961,kid?.772:.945],[4.044,kid?.764:.819,kid?.727:.86]],shirt,16);
   if(!kid){
    arc([[1.146*s,.032,-.221],[1.211*s,.635,-.211],[1.132*s,1.476,-.174],[1.007*s,2.303,-.146]],.033,post?0xd84a38:0xffd064,7,4);
    if(post){
      // Woven airmail shoulder strap, with brass stud.
      band(.107,.311,1.206,1.225,navy);
      dot(1.223*s,.119,-.023,.191,brass,s*pi/2);
      arc([[1.172*s,1.047,-.31],[1.146*s,1.292,.025],[1.093*s,1.012,.411]],.079,ivory,5,5);
      arc([[1.117*s,1.448,-.294],[1.081*s,1.695,.047],[1.052*s,1.417,.374]],.079,ivory,5,5)
    }
   }
   if(kid){
    band(3.298,1.431,.922,.932,skin);band(2.628,.448,1.184,1.18,ivory);band(2.272,.202,1.165,1.173,red)
   }else{
    band(2.3,.185,1.072,1.086,post?ivory:0xf19922);
    if(post)band(2.594,.217,1.088,1.086,navy)
   }
  });
  const lower=bone('forearm',()=>{
   shape([[-.065,.869,.88],[.376,.967,.938],[.879,.924,.953],[1.316,.986,.977],[2.332,kid?.786:.834,kid?.808:.876],[2.649,kid?.717:.898,kid?.746:.896],[3.064,.72,.772]],kid?skin:shirt,16);
   shape([[2.852,.704,.694],[3.59,.579,.577],[4.114,.536,.578]],skin,12);
   if(kid){
    if(s===-1){band(2.571,.553,.847,.881,red);band(2.592,.157,.859,.904,lemon)}
   }else{
    band(2.876,.665,.969,1,post?navy:gold);band(2.598,.131,.978,1.012,post?ivory:lemon);
    band(3.251,.201,.837,.841,post?ivory:teal);
    if(garden){
     B(.918*s,2.87,-.128,.157,.36,.843,.076,0xe58226);
     dot(1.013*s,2.879,-.162,.128,brass,1.57*s);
     if(s===1){band(3.576,.373,.653,.663,pine);dot(.644,3.574,.074,.394,brass,pi/2);dot(.709,3.569,.071,.32,ivory,pi/2);B(.771,3.498,-.003,.048,.249,.067,.018,ink,0,0,.821)}
    }
   }
  });
  limbs.push({s,foot,hand,fingers,thumb,knee,elbow,thigh,calf,upper,lower})
 }
 // At the far end of the street the entire head spans only a few pixels.
 const farHead=part(neck,'distant face',()=>{
  mold(true);
  O(0,.318,-1.27,3.303,3.384,2.221,hair,0,0,0,14);
  for(let s of [-1,1]){
   O(s*2.909,1.049,.929,.495,1.242,.932,hair,-.191*s);
   if(kid)O(s*3.738,.313,-2.225,1.428,1.466,1.359,hair);
  }
  if(garden)O(0,-.459,-3.413,1.922,1.823,1.609,hair);
  O(0,2.212,2.213,2.512,.704,.806,hair,garden?.173:0,0,0,12)
 },porcelain);
 farHead.scale.copy(face.scale);farHead.visible=false;
 // Keep hats on the same pivot at both levels of detail.
 neck.add(crown);
 crown.scale.copy(face.scale);
 crown.scale.y*=kid?1.102:post?1.178:1.196;
 crown.position.multiply(face.scale);
 let far=false;
 blocks.clear();balls.clear();
 const sh=mesh(p,flatGeo,shadowMat,0,.101,0);sh.scale.set(11.3,8,1);sh.rotation.x=-pi/2;
 // Follow the solved wrist with a folded airmail letter, then slide
 // the last inch into the actual mailbox. Keep props out of the scale tour.
 let paper48;
 if(mail48){
   sh.visible=false;
   const q=new T.Group();
   cube(q,0,0,0,2.98,.086,1.84,0xfff5d6);
   for(let side of [-1,1]){
     cube(q,.709*side,.058,.14,1.83,.031,.046,0xad806c).rotation.y=-side*.607;
     for(let j=-3;j<=3;j++)cube(q,.396*j,.063,.837*side,.203,.035,.102,j%2?0xca384e:0x25588b).rotation.y=.36
   }
   cube(q,-.966,-.058,.38,.578,.031,.623,0xe54c42);
   for(let j=0;j<3;j++)cube(q,.27,-.058,.285-j*.27,1.12-j*.152,.031,.054,0x283955);
   paper48=batch(q);p.add(paper48);paper48.visible=false
 }
 const a=V(),b=V(),target=V(),axis=V(),pole=V(),tmp=V(),xAxis=V(),zAxis=V(),mx=new T.Matrix4(),raised=new T.Quaternion();
 const ease=v=>{v=clamp(v,0,1);return v*v*(3-2*v)};
 function orient(obj,along,out){
  xAxis.crossVectors(along,out);
  if(xAxis.lengthSq()<1e-6)xAxis.set(1,0,0);
  xAxis.normalize();zAxis.crossVectors(xAxis,along).normalize();
  obj.quaternion.setFromRotationMatrix(mx.makeBasis(xAxis,along,zAxis))
 }
 let low24=0;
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
  rod(r1,a,mid.position);rod(r2,mid.position,b)
 }
 let prev=-1,motion=0,notice=0,attention=0,stare=0,chase=0,carrying=0,stance=0,dip=0;
 const head24=new T.Quaternion();
 function pose(h,t){
  const {cycle,speed,stage,dip:goalDip=0,focus,grab}=h;
  if(((h.dist??0)>(far?157:179))!==far){
   far=!far;face.visible=!far;farHead.visible=far;
   for(let l of limbs){l.fingers.visible=l.thumb.visible=!far;l.hand.scale.y=far?1.176:.891}
  }
  const sorting=mail48&&h.stage===0&&h.mode==='work'&&h.job!=='cap48'?h.work:0;
  const posting=sorting&&h.job==='dispatch'?ease((h.age-2.45)/1.15):0;
  const slip=posting?ease((h.age-3.59)/.62):0;
  if(paper48)paper48.visible=false;
  const clock=t+(kid?6.8:post?12.72:0),beat=sin(2.031*clock);
  const dt=t-prev,blend=(prev<0||dt<0||dt>.4)?1:1-Math.exp(-max(dt,0)*11);
  prev=t;
  // Follow the actual contact time on the way down and ease up after a miss.
  dip=goalDip>0||blend===1?goalDip:max(0,dip-max(0,dt)*2.92);

  const peek=clamp(h.peek24||0,0,1),scan=clamp(h.look24||0,-1,1);
  low24=peek;
  const walkTo=speed>0?min(1,speed/2.78):0;
  motion+=blend*(walkTo-motion);
  attention+=blend*((stage===1?1:0)-attention);
  notice+=blend*(attention-notice);
  chase+=blend*((stage===2?1:0)-chase);
  carrying+=blend*((grab?1:0)-carrying);
  stance+=blend*((stage===3?1:0)-stance);
  const waveClock=(clock%18+18)%18;
  const wave=(mail48&&h.job==='cap48'&&h.mode==='work'?h.work:(h.wave??(ease((waveClock-13)/.5)*ease((16-waveClock)/.46)*ease(((h.dist??110)-62)/38))))*(1-max(stance,notice,chase,peek))*(1-dip);
  const w=motion*(1-dip),stepCos=cos(cycle)*w,pulse=(.5+.5*cos(cycle*2))*w;
  const tilt=notice*.293+chase*.236+stance*.126,turn=stepCos*(kid?.145:.112);
  // Weight arrives at the heel, runs up the leg, then reaches the hat.
  const phase22=(cycle/pi)%1,stepLoad=chase*w;
  const load22=phase22<.48?stepLoad*sin(pi*Math.sqrt(phase22/.48)):0;
  const settle22=phase22<.65?stepLoad*sin(pi*phase22/.65):0;
  const py=11.664+.043*beat-.451*pulse+.21*chase*pulse-(kid?.295:.448)*load22-.377*chase-.618*notice-6.312*dip;
  const swivel=sin(1.504*clock),drift=sin(.672*clock),sway=.165*sin(cycle)*w+.059*beat*(1-motion)-.416*dip+.126*stepCos*load22;
  pel.position.set(sway,py,-1.292*dip);
  pel.rotation.set(0,-turn,.026*sin(cycle)*w+.011*swivel*(1-motion)*(1-dip));
  ch.rotation.set(.022+tilt+.046*load22+.083*w+dip*.993,turn*1.878-.081*wave-.115*dip,-.032*stepCos+.067*wave+.06*dip);
  // A small delay between stopping and tilting the head makes the moment
  // of recognition readable, without changing the timing of the encounter.
  const still=max(notice,chase,stance),quiet=1-still;
  if(blend===1)stare=stage===1?1:0;
  else stare=clamp(stare+(stage===1?1.275:-2.64)*max(0,dt),0,1);
  const intent=ease((stare-.292)/.708);
  const tiltHead=(kid?-.262:post?.16:.224)*intent;
  const look=sin(.674*clock)*.088+.051*sin(clock*.41);
  neck.rotation.set(.084+.035*settle22+.062*w+.324*notice+.375*chase+.413*stance-.392*dip-.206*carrying+.014*beat*quiet,
   look*quiet+.103*wave+.536*carrying,
   .018*sin(1.641*clock)*quiet+tiltHead-.063*wave+.094*carrying);
  if(mail48){
    neck.rotation.x+=sorting*(.35-.21*posting);
    neck.rotation.y+=.48*scan+.13*sorting;
   }
  crown.rotation.set((post?-.087*wave:0)+.014*beat*quiet+.024*pulse+.038*(settle22-load22)+.025*notice,post?.08:.009*beat*quiet,kid?-.111:post?.062:.059);
  for(let {puff,s} of puffs)puff.rotation.z=s*(.07*beat+.147*w*sin(2*cycle-.612)+.134*notice);
  gear.rotation.set((kid?.065:.12)*sin(2*cycle-.72)*w-.118*dip,0,(kid?.047:.138)*stepCos);
  tail.rotation.set(-.139-.093*sin(2*cycle+.377)*w-.81*dip-.047*drift,.019+.181*w*sin(cycle),-.119*w*cos(cycle-.72)+.036*swivel);
  // First plant the near foot. The opposite knee comes down before the
  // shoulders lean in. Keep the head in court-facing space so the eyes can
  // follow a low shelf independently of the pitched torso.
  if(peek){
   const breath=.052*beat*(1-dip);
   head24.copy(pel.quaternion).multiply(ch.quaternion).multiply(neck.quaternion);
   raised.setFromEuler(eul.set((kid?.243:.259)+.027*beat+.55*(1-peek)+.143*dip,
      .426*scan+.526*dip,(kid?.179:-.176)+.089*scan+.013*beat,'YXZ'));
   head24.slerp(raised,peek);
   const lean=dip*dip;
   const hipX=.69+.22*scan+2.381*lean,hipZ=-4.56+5.003*lean;
   const hipY=1.054+sqrt(5.313**2-(hipX-1.408)**2-(hipZ+1.605)**2)+breath;
   pel.position.lerp(tmp.set(hipX,hipY,hipZ),peek);
   pel.position.z-=(kid?2.43:1.76)*sin(pi*peek)*dip;
   pel.quaternion.slerp(raised.identity(),peek);
   ch.quaternion.slerp(raised.setFromEuler(eul.set(1.601+.005*beat+.096*lean+.109*sin(pi*lean),-.073+.065*scan-.921*lean,0,'YXZ')),peek);
   neck.quaternion.copy(raised.copy(pel.quaternion).multiply(ch.quaternion).invert()).multiply(head24);
   tail.rotation.x+=.511*peek
  }
  sh.position.z=-1.08*peek;
  sh.scale.y=8+12*peek;
  if(focus&&(grab||goalDip>0))target.copy(focus).sub(p.position).applyAxisAngle(up,-p.rotation.y).multiplyScalar(1/S);
  for(const l of limbs){
   const {s,foot,hand,fingers,thumb}=l;
   // Phase zero is heel strike. Move the planted foot back by exactly one
   // patrol step while the root advances, then roll from toe to heel.
   const phase=((cycle/pi+(s===1?0:1))%2+2)%2,u=max(phase-1,0),lift=sin(pi*u)**2;
   const stride=kid?6.23/.77:7.87;
   const stepZ=(phase<1?.5-phase:-.5-u+6*u*u-4*u*u*u)*stride*w;
   const roll=sin(tau*u)*(.319+.087*chase)*w;
   a.set(1.031*s,.063,0).applyQuaternion(pel.quaternion).add(pel.position);
   b.set(s*(1.093+.883*dip),.873+lift*w*(kid?1.855:1.517)+max(0,roll)*1.963+max(0,-roll)*.947,stepZ+.234*s*notice+.55*dip*s);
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
   hinge(l.knee,l.thigh,l.calf,5.491-.178*peek,mix((.085+.422*dip)*s,s>0?(2.69-a.x)*.25:-1.53,peek),s>0?peek*(1.102-a.y)*.25:0,s>0?mix(1,(-1.605-a.z)*.25,peek):1);
   a.set(s*(post?2.458:kid?2.315:2.246),kid?6.131:6.537,.043).applyQuaternion(ch.quaternion).applyQuaternion(pel.quaternion).add(pel.position);
   // The upper arm trails the opposite foot. The forearm always flexes forward.
   const swing=-stepCos*s*(kid?.59:.424),arm=swing-.158-.236*chase+.026*beat+.032*swivel*s*(1-motion);
   const follow=.118*w*sin(cycle-.414)*s;
   const fore=arm+.359+.777*chase+.107*w+.057*sin(clock*2.3+s)+follow;
   b.set(a.x+s*((post?.824:.855)+w*.257+.071*beat),a.y-4.048*cos(arm)-3.989*cos(fore),a.z+4.048*sin(arm)+3.989*sin(fore));
   if(s===1){
    if(sorting){
     const read=ease(h.age/.94)*ease((4.95-h.age)/.74),flip=read*(1-posting);
     const reach=posting*ease((4.95-h.age)/.74);
     const dst=tmp.set(3.33-.91*flip,12.7+4.86*read,3.52+.51*flip);
     dst.lerp(axis.set(3.91,(19.97-p.position.y)/S-.104,5.53+.83*slip),reach);
     b.lerp(dst,sorting);
     if(sorting>.07&&slip<.999){
       paper48.visible=true;paper48.rotation.x=-.68*flip;
       paper48.position.set(b.x-.743,b.y+.104,b.z+.942+1.14*slip)
     }
    }
    if(wave){
     if(post)tmp.set(3.965,py+10.267+.151*sin(clock*4.82),5.016);
     else tmp.set(5.853+(kid?1.331:.978)*sin((kid?10:7.38)*clock),py+10.348+.312*cos(8.73*clock),3.619);
     b.lerp(tmp,wave);b.x+=1.48*sin(wave*pi);b.z+=.78*sin(wave*pi)
    }
    if(notice)b.lerp(kid?tmp.set(3.353,py-.027,4.396):tmp.set(3.933,py-1.737,2.598),notice);
    if(focus&&(dip>0||grab)){
     // The palm cups the back of the toy. Keep the space in front of the face clear.
     tmp.copy(target);tmp.x+=.134+.142*carrying;tmp.z-=.697-.224*carrying;tmp.y+=.445-.636*carrying;
     b.lerp(tmp,grab?1:ease(dip))
    }
   }else{
    if(sorting)b.lerp(tmp.set(-2.52,14.493,2.934),sorting);
    if(notice)b.lerp(garden?tmp.set(-3.738,py-.238,4.174):tmp.set(-3.965,py-1.832,2.413),notice);
    if(dip)b.lerp(tmp.set(-5.419,py-.576,1.642),dip)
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
   const hi=s===1?wave:0,think=s===-1?notice:0,scoop=s===1?dip:0;
   // Backward pole with a small outward bias. Never reverse it at the grab threshold.
   hinge(l.elbow,l.upper,l.lower,4.075,s*(.328+hi*.963+think*.28+scoop*.728+1.17*peek),
      -.136-hi*1.36-notice*.762-.667*carrying+.466*peek,-1);
   hand.position.copy(b);axis.subVectors(l.elbow.position,b).normalize();
   orient(hand,axis,tmp.set(-s,.12+scoop*.464+.992*carrying,.028+.116*beat));
   if(peek){
    raised.setFromEuler(eul.set(pi*.5+.206,.08*s,pi,'YXZ'));
    hand.quaternion.slerp(raised,peek)
   }
   if(hi&&!post){
    raised.setFromEuler(eul.set(.09,.153,pi+.332*sin(clock*(kid?10:7.38)+.417),'ZXY'));
    hand.quaternion.slerp(raised,hi)
   }
   fingers.rotation.x=-.194+.048*swivel-.178*w-.46*chase+.276*hi-.286*think-.594*carrying*(s===1?1:0);
   fingers.rotation.x=mix(fingers.rotation.x,.086-.467*scoop,peek);
   thumb.rotation.set(-.072-(s===1?.51*carrying:0)*(1-peek)+.493*peek,-s*(.147+.239*chase+.281*think),s*(.172*hi-.081*w))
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
 // world-matrix traversal. The court origin belongs to the caller.
 function eye24(out){
  return out.set(0,kid?-.115:post?.082:-.018,2.705).multiply(face.scale)
    .applyQuaternion(neck.quaternion).add(neck.position)
    .applyQuaternion(ch.quaternion).add(ch.position)
    .applyQuaternion(pel.quaternion).add(pel.position)
    .multiply(p.scale).applyQuaternion(p.quaternion).add(p.position)
 }
 function hand39(out){
   const m=limbs[1].hand;
   return out.set(.037,-.731,.973).multiply(m.scale).applyQuaternion(m.quaternion)
     .add(m.position).multiply(p.scale).applyQuaternion(p.quaternion).add(p.position)
 }
 return {obj:p,S,pose,heel,eye24,hand39}
}


// Companion to the regular indoor eye. Never assign a second action, advance
// detection, move a camera or bind an input here. Same heading math as hud().
function cues44(host,guest,lead,a,t){
 let ui=cues44.ui;
 const eye=$('sight18');
 if(!host||!guest||!lead||host.boxed44||!host.enabled||!guest.enabled||!a||a.z< -126||!eye||eye.hidden){
   if(ui?.active){
     ui.active=false;ui.badge.hidden=ui.other.hidden=ui.arrow.hidden=true;
     delete ui.hud.dataset.company44;delete eye.dataset.pair44
   }
   return
 }
 if(!ui){
   const hud=$('hud');
   const chevrons='<svg viewBox="0 0 24 22" aria-hidden="true"><path d="M2 8 12 1.6 22 8v5L12 7 2 13zM2 16 12 10 22 16v5L12 15 2 21z" stroke="#101d3b" stroke-width="1.9" stroke-linejoin="round" fill="currentColor"/></svg>';
   const tag='<span></span><svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="8" fill="#101d3b"/><path d="M8 12V4M4.6 7.4 8 4l3.4 3.4" fill="none" stroke="#fff1d6" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round"/></svg>';
   // drawEye18 and resident39 both address the eye's last child.
   eye.lastElementChild.insertAdjacentHTML('beforebegin','<span id="name44" hidden>'+tag+'</span>');
   hud.insertAdjacentHTML('beforeend','<div id="partner44" hidden>'+chevrons+'<span id="peer44">'+tag+'</span><div></div></div><div id="bearing44" hidden>'+chevrons+'</div>');
   ui=cues44.ui={hud,badge:$('name44'),peer:$('peer44'),other:$('partner44'),arrow:$('bearing44')}
 }
 const {hud,badge,peer,other,arrow}=ui;
 if(!ui.active){
   ui.active=true;hud.dataset.company44=eye.dataset.pair44='';
   badge.hidden=other.hidden=false
 }
 const b=lead===host?guest:host,p=b.p;
 // A reaching hand can briefly outrank June's lamp.
 if(eye.hasAttribute('data-frame')&&lead.rig.obj.name!=='June Marlow')delete eye.dataset.frame;
 tag44(badge,lead,a);tag44(peer,b,a);
 const far=b.dist>(b.rig.obj.name==='June Marlow'?103:84);
 const label=b.grab?'Caught':b.mode==='feel'||b.mode==='reach'?'Reaching':
   b.mode==='holdframe'?'Watching':b.mode==='chase'?'Chasing':
   b.mode==='check'?'Checking':b.mode==='backcheck'?'Looking back':
   b.mode==='cover44'?'Cutting off':b.stage===4?'Searching':b.stage===1?(b.seen?'Watching':'Listening'):
   b.seen?'Watching':abs(a.y-p.y)>37?(p.y>a.y?'Upstairs':'Downstairs'):
   far?'Distant':b.mode==='chat'?'Talking':b.mode==='goodbye'?'Leaving':b.scanning41?'Scanning':b.lamp42>.52?'Lamplight':b.speed>1?'Footsteps':'Nearby';
 if(other.lastElementChild.textContent!==label)other.lastElementChild.textContent=label;
 if(ui.stage!==b.stage){
   ui.stage=b.stage;other.dataset.stage=b.stage;
   const c=b.stage===2||b.stage===3?'#ff4c36':b.stage===4?'#aa60d8':b.stage===1?'#ffae00':'#00bdcf';
   other.style.setProperty('--alert39',c);arrow.style.color=c
 }
 const level=b.stage===2||b.stage===3?100:Math.round(clamp(b.alert,0,1)*100);
 if(ui.level!==level){ui.level=level;other.style.setProperty('--level39',level+'%')}
 const hidden=!!(lead.grab||b.grab||far||b.dist<3);
 if(arrow.hidden!==hidden)arrow.hidden=hidden;
 if(!hidden)arrow.style.transform='rotate('+(atan2(p.x-a.x,a.z-p.z)-yaw)+'rad)'
}
function tag44(el,b,a){
 const name=b.rig.obj.name==='June Marlow'?'June':b.rig.obj.name==='Mrs Bell'?'Bell':'Finch';
 if(el.firstElementChild.textContent!==name)el.firstElementChild.textContent=name;
 const floor=abs(a.y-b.p.y)>37?(b.p.y>a.y?'up':'down'):'';
 if((el.dataset.floor||'')!==floor){
   if(floor)el.dataset.floor=floor;else delete el.dataset.floor
 }
}

function noticeUI18(){
 if($('sight18'))return;
 $('hud').insertAdjacentHTML('beforeend',`<div hidden id=sight18><svg viewBox="0 0 60 36" width=46 height=29><path d="M2 18 Q30 -13 58 18 Q30 49 2 18" stroke="var(--tm-midnight)" fill="white" stroke-width="4"/><circle cx="30" cy="18" r="12" fill="currentColor"/><circle cx="30" cy="18" r="7" fill="var(--tm-midnight)"/><circle cx="33" cy="15" r="3" fill="white"/></svg><div>♥♥♥</div></div>
 <button hidden type=button id=hush18><svg viewBox="0 0 48 48" width=33 height=33 stroke="var(--tm-midnight)" stroke-width=4 fill="none" stroke-linecap="round"><circle cx=24 cy=25 r=19 fill="white"/><path d="M10 23q5 5 10 0M28 23q5 5 10 0M21 33h6M29 4h10l-10 10h10" /></svg><span></span></button><div id=night18></div>`);
 const hold=(e,down,key)=>{
   if(!down){hide18.held=false;return}
   if(paused||(!isCourt18()&&!home26?.bell39&&!street43)||humansMode18()!=='on'||!human.near&&!hide18.grab)return;
   e.preventDefault();e.stopImmediatePropagation();
   if(e.repeat)return;
   if(hide18.grab){hide18.taps++;sfx('button')}
   else{hide18.held=true;pointer.fire=false;fireQueued=false}
   if(!key)$('hush18').setPointerCapture(e.pointerId)
 };
 const key=(e,down)=>{if(e.code==='KeyZ'||(hide18.grab&&e.code==='Space'))hold(e,down,true)};
 addEventListener('keydown',e=>key(e,true),true);addEventListener('keyup',e=>key(e,false),true);
 $('hush18').onpointerdown=e=>hold(e,true,false);
 $('hush18').onpointerup=$('hush18').onpointercancel=$('hush18').onlostpointercapture=()=>hide18.held=false;
 addEventListener('blur',()=>hide18.held=false);
}
function drawEye18(near,stage){
 const eye=$('sight18'),btn=$('hush18'),caught=hide18.grab;
 eye.hidden=!near;btn.hidden=!near||!!ride;
 document.body.classList.toggle('caught18',caught);document.body.classList.toggle('still18',hide18.play);
 if(!near)return;
 if(eye.dataset.stage!==String(stage))eye.dataset.stage=stage;
 const hearts=eye.lastElementChild,n=stats.lives18??3;
 if(hearts.dataset.n!==''+n){hearts.dataset.n=n;hearts.innerHTML='♥'.repeat(n)+'<i>'+'♡'.repeat(3-n)+'</i>'}
 let label=(touch?'':'Z · ')+(caught?'Wiggle! '+min(5,hide18.taps)+'/5':hide18.play?'Still…':'Freeze');
 if(btn.lastElementChild.textContent!==label)btn.lastElementChild.textContent=label;
}
function toyPose18(grab,dt){
 let {head,legs,arms}=hero.userData.swimRig,k=crewIndex,u=clamp((time-hide18.started)*4,0,1),f=grab?sin(23*time):0;
 if(!hide18.posed||grab||hero.userData.settleSuit){hero.userData.pose(0,0,false,0,-1,false,false,0,0,0);hide18.posed=true}
 hero.visible=true;hero.position.copy(player);hero.rotation.set(0,-playerAngle,0,'YXZ');
 if(grab){hero.rotation.z=.49*f-.24;hero.position.x+=.16*f}
 else if(k===0){
   if(!hide18.lens)head.traverse(n=>{let i=n.material?.map?.image;if(i?.width===512&&i.height===300)hide18.lens=n.material});
   if(hide18.lens)hide18.lens.color.setScalar(1-.99*u);
   hero.rotation.x=u*1.54;hero.position.y+=.48*u;hero.position.z+=.63*u*cos(playerAngle);hero.position.x-=.63*u*sin(playerAngle)
 }else if(k===1){hero.rotation.set(-u*.97,-playerAngle,u*1.31,'YXZ');hero.position.y+=u*.22;head.rotation.z=-u*.6}
 else{hero.position.y-=u*.21;head.rotation.x=-.23}
 for(let {arm,shoulder,s,elbow} of arms){
   (shoulder||arm).rotation.set((grab?.83*s*f:k===2?.64:-.12)*u,0,s*(grab?1.76+f*.54:k===1?1.9:k===2?s===1?2.47:1.31:.68)*u);elbow.rotation.x=grab?.32+f*.45:k===2?1.42:.16
 }
 for(let {hip,knee,s} of legs){
   hip.rotation.set((grab?s*f:k===2?s*.74+.33:k===1?s*.35:.06)*u,0,s*u*(k===2?.53:.31));knee.rotation.x=(grab?-.72:k===2?-.87:k===1?-.46:-.06)*u
 }
 if(!grab&&hero.userData.settleSuit)hero.position.y+=hero.userData.settleSuit(u);
 if(grab){
   hero.userData.trick?.tug?.(time);
   if(hero.userData.limitWings63)for(const {arm} of arms)arm.rotation.x=Math.max(-.50,arm.rotation.x)
 }
}
// Rory's delivery beat. Both loops meet at the central curb facing north.
// Walk on the curb side of the pavement so the three households can pass.
function postRound48(round,nav){
 const stops=[],walk=(x,z,job,duration=0,fx=x,fz=z)=>stops.push({
  at:V(x,nav.floor(x,z),z),face:V(fx,19.98,fz),job,duration
 });
 const curb=73.63,origin=V(0,.07,-curb);
 if(round===0){
   // The right hand lines up with the slot. His shoes stay on the pavement.
   walk(25.16,-90.23,'dispatch',6.05,25.16,-98.32);
   walk(8,-curb);
   walk(-322,-curb,'sort48',3.59,-351,-171);
   walk(-353.84,-curb);walk(-353.84,curb);
   walk(-367.66,92.23,'dispatch',5.35,-367.66,100.32);
   walk(-349,curb);
   walk(-49,curb,'cap48',2.18,-2,166);
 }else{
   walk(222,-curb,'sort48',4.47,270,-141);
   walk(316,-curb);walk(316,curb);
   walk(291,curb,'cap48',2.29,242,164);
   walk(45,curb,'sort48',3.72,0,177);
 }
 walk(0,curb);walk(0,-curb);
 return score43(48,round,nav,{origin,stops})
}
function mailHours48(){const hour=hour46();return hour>=7&&hour<18}
function nextRound48(s){
 s.round=1-s.round;s.age=0;s.span=s.spans[s.round]
}
function mailClock48(dt){
 const s=stats.mail48;
 if(!s||street43)return;
 if(!mailHours48()){s.away=false;s.age=s.round=0;s.span=s.spans[0];return}
 if(s.away&&(s.age+=dt)>=s.span)nextRound48(s)
}
// Lost & found. A tipped catch-all basket on each pavement, with a thick rolled
// opening facing back towards town. Keep the walk-out and the capture spawn clear.
function bins18(parent){
 const ink=0x233354,gold=0xffbd33,warm=0xffedc6,brass=0xce7a31;
 for(let sx of [-1,1])for(let sz of [-1,1]){
  const x=sx*423,z=sz*86,y=.103,p=group(parent,x,y,z),m=new T.Group(),blue=sz<0,
   hue=blue?0x3975b0:0x178878,light=blue?0x74bbed:0x74ceac,rim=blue?gold:0xff8050;
  const slab=(a,b,c,w,h,d,col,r=.09,hard=false)=>{
    if(hard)laneBox17(1140+x+a,y+b,z+c,w,h,d);
    return roundBox(m,a,b,c,w,h,d,col,r)
  };
  const gem=(a,b,c,w,h,d,col)=>{const o=mesh(m,unit27(14,9),col,a,b,c);o.scale.set(w,h,d);return o};
  yShade11(m,0,.003,0,18.7,17.8,.85);yShade11(m,0,.012,0,14.3,14.4,.64);
  slab(0,.052,0,11.48,.164,11.61,hue,.066,true);
  slab(.25*sx,.138,0,10.79,.051,11.19,light,.023);
  for(let j=-5;j<=5;j++)cube(m,.32*sx,.172,j,9.93,.026,.073,hue);
  slab(sx*5.44,2.02,0,.54,4,11.92,hue,.19,true);
  slab(sx*5.44,4.02,0,.96,.48,12.09,rim,.19);
  for(let a of [-1,1]){
   let u=a*5.64;
   slab(0,1.98,u,11.35,3.82,.48,hue,.16,true);
   slab(-.11*sx,3.92,u,11.97,.59,.85,rim,.28);
   for(let j of [-1,1])slab(5.34*j,2,u,.58,3.84,.8,ink,.21);
   for(let h of [.62,3.39])slab(0,h,u+.245*a,10.56,.13,.107,light,.04);
   for(let k=0;k<12;k++)for(let h of [.87,3.12])cube(m,k*.839-4.6,h,u+.249*a,.44,.067,.073,warm);
   // Fabric carry loops with a pair of brass press studs.
   for(let j of [-1,1]){
    const lug=1.79*j;
    slab(lug,3.36,u+.334*a,.57,1.13,.156,ink,.06);
    gem(lug,3.18,u+.44*a,.129,.129,.065,gold)
   }
   const path=new T.CatmullRomCurve3([V(-1.79,3.6,u+.4*a),V(-1.55,4.91,u+.29*a),V(0,5.38,u+.21*a),V(1.55,4.91,u+.29*a),V(1.79,3.6,u+.4*a)]);
   mesh(m,new T.TubeGeometry(path,16,.187,7,false),ink);
   // Cloth patch pictogram: a small teddy. No sign, no overlay.
   slab(0,1.965,u+.273*a,3.37,2.11,.18,warm,.081);
   const face=u+.435*a;
   for(let j of [-1,1]){
    gem(j*.739,2.37,face,.356,.352,.15,brass);gem(j*.739,2.37,face+.135*a,.226,.228,.079,0xffbb8d)
   }
   gem(0,1.96,face,.88,.763,.212,brass);gem(0,1.712,face+.187*a,.466,.297,.084,warm);
   gem(0,1.789,face+.256*a,.147,.092,.044,ink);
   for(let j of [-1,1])gem(j*.324,2.096,face+.19*a,.084,.115,.048,ink)
  }
  // At the two arrivals the back of the basket is the first thing seen.
  // Repeat the stitched toy appliqué and add a graspable pull handle here.
  const back=group(m,5.745*sx,2.1,0);back.rotation.y=sx*pi/2;
  const stitch=(x,y,z,w,t,d,c)=>{let o=mesh(back,unit27(10,7),c,x,y,z);o.scale.set(w,t,d)};
  for(let j of [-1,1]){
   roundBox(back,j*4.15,-.14,.046,.63,3.74,.227,light,.082);
   for(let k=-3;k<=3;k++)cube(back,j*4.15,-.097+k*.455,.176,.093,.232,.071,warm);
   for(let y of [-1,1])roundBox(back,j*2.25,y*.86,.14,1.22,.447,.26,rim,.107);
  }
  roundBox(back,0,-.2,.094,3.22,2.61,.195,rim,.092);
  roundBox(back,0,-.2,.191,2.94,2.36,.16,warm,.079);
  for(let a of [-1,1]){
   stitch(a*.717,.385,.363,.419,.419,.174,brass);stitch(a*.709,.369,.498,.26,.264,.082,0xfdbea0)
  }
  stitch(0,-.288,.39,.94,.846,.251,brass);stitch(0,-.593,.637,.538,.33,.087,warm);stitch(0,-.49,.704,.187,.135,.057,ink);
  for(let a of [-1,1])stitch(a*.339,-.113,.637,.092,.148,.067,ink);
  let grip=new T.CatmullRomCurve3([V(-2.19,1.71,.19),V(-1.71,2.74,.19),V(0,2.89,.135),V(1.75,2.74,.19),V(2.19,1.71,.19)]);
  mesh(back,new T.TubeGeometry(grip,16,.163,8,false),ink);
  // Scattered play blocks sit on their bases, well away from the exit path.
  for(let j=0;j<3;j++){
    let a=sx*(3.91-1.68*(j===1)),u=sz*4,b=j===2?2.5:.956,c=[0xef5654,0x49aae8,0xffbf25][j];
    slab(a,b,u,1.552,1.55,1.552,c,.174,true);
    slab(a-.776*sx,b,u,.066,1.15,1.15,warm,.023);
    for(let k=0;k<=j;k++)gem(a-.82*sx,b+.28*(k-j*.5),u+(k-j*.5)*.28,.038,.153,.153,c);
    slab(a,b,u-.776*sz,1.15,1.15,.053,warm,.024);
    gem(a,b,u-.84*sz,.409,.395,.051,c)
  }
  const q=group(m,sx*3.77,.181,-sz*3.67);q.rotation.y=-sx*1.93;
  function drop(x,y,z,w,h,d,c){let o=mesh(q,unit27(14,9),c,x,y,z);o.scale.set(w,h,d)}
  const toy=blue?0xffca18:0xff9c4b;
  drop(0,1.22,0,1.34,1.29,1.41,toy);drop(0,3.04,.58,1.18,1.14,1.21,toy);
  for(let k of [-1,1]){
   drop(k*1.16,1.43,-.17,.43,.683,.97,0xffdd6e);
   drop(k*.49,3.31,1.633,.137,.214,.112,ink);
   drop(k*.49+.043,3.389,1.726,.047,.065,.043,warm)
  }
  drop(0,2.79,1.818,.704,.233,.518,0xe96223);
  if(!blue){cyl(q,0,4.029,.56,.77,.16,ink,16);cyl(q,0,4.332,.56,.53,.55,hue,14,.643)}
  laneBox17(1140+x+sx*3.77,1.958,z-sz*3.67,2.47,3.43,2.32);
  p.add(batch(m))
 }
}
function handMark18(parent){
 const c=document.createElement('canvas');c.width=c.height=128;let g=c.getContext('2d');
 g.fillStyle='#1a1434';g.beginPath();g.arc(64,72,31,0,tau);g.fill();
 g.strokeStyle=g.fillStyle;g.lineCap='round';g.lineWidth=13;
 for(let i=-2;i<=2;i++){g.beginPath();g.moveTo(64+i*11,68);g.lineTo(64+i*17,20+i*i*(i===-2?8:4));g.stroke()}
 g.strokeStyle='#ff6b46';g.lineWidth=4;g.beginPath();g.arc(64,64,59,0,tau);g.stroke();
 const obj=mesh(parent,flatGeo,new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-1}));
 obj.rotation.x=-pi/2;obj.visible=false;return obj
}
function makeHumans18(parent){
 noticeUI18();bins18(parent);
 tremor22.fx=footFX22(parent);
 const folks=[false,true].map(kid=>{
   const rig=walkModel32(parent,kid),g=kid?-1:1;
   rig.obj.visible=false;rig.obj.position.set(kid?122:-141,.08,84*g);rig.obj.rotation.y=pi/2*g;
   return {rig,kid,g,p:rig.obj.position,dir:g,stage:0,cycle:0,speed:0,last:V(),focus:V(),dip:0,grab:false,stop:0,delay:0,cool:0,until:0,check:0,seen:false,search:0,peek24:0,look24:0,low24:false,sweep24:null,heard24:V(),listen24:0,dwell:0,routine:time+(kid?4:8),stall:0,trail:[]}
 }),mark=handMark18(parent),src=V(),dir=V(),goal=V();
 let prior='',parked=0,fade=0,manual24=false;
 function lose(h,rest=4,search=0){
  h.peek24=h.look24=h.listen24=0;h.sweep24=null;h.low24=h.seen=false;
  h.stage=0;h.delay=h.dwell=h.dip=h.speed=h.stall=0;h.check=0;h.grab=false;
  h.search=search?time+search:0;h.cool=time+rest;h.routine=time+9;h.stop=0
 }
 function reset(){
   for(let h of folks){lose(h,2);h.until=0;h.trail.length=0}
   mark.visible=false;fade=parked=0;manual24=false;patrol18=null
 }
 const roster={reset,
  // Passers-by in front of this particular garden. Visibility of a distant
  // NPC must not depend on whether a different person is chasing the player.
  passing28(point,depth){
   for(let p of folks){
    if(p.away)continue;
    const x=p.p.x-point.x+7140,z=p.p.z-point.z+6000;
    if(x*x+z*z<depth*depth)return true
   }
   return false
  },noise(p,n){
   const x=p.x-7140,z=p.z-6000;
   for(let h of folks){
    const gap=hypot(h.p.x-x,h.p.z-z);
    if(gap>min(109,64+19*n)||h.away||h.stage===3)continue;
    if(hypot(player.x-p.x,player.z-p.z)>17&&h.stage>0){
      h.until=h.listen24=0;
      if(h.peek24>.03){
        const s=h.sweep24;s.finish='lure';s.rising=time;s.lean=h.peek24;h.last.set(x,0,z)
      }else{lose(h,4.2,3.25);h.last.set(x,0,z)}
    }else if(hypot(player.x-p.x,player.z-p.z)<=17){
      h.until=time+min(2.5,1.12+n*.19);h.heard24.set(x,p.y,z);h.listen24=time+.49
    }
   }
 }};
 function visible(h,low=false){
   h.rig.eye24(src);src.x+=7140;src.z+=6000;
   dir.copy(player);dir.y+=1.08;dir.sub(src);
   const d=dir.length()-.25;return d<=0||roomHit(src,dir.normalize(),d)>=d-.001
 }
 function free(x,z){
   const y=abs(z)<60?-2.2:0;
   for(let o of nearbySurfaces(7140+x,6000+z))if(o.y2>max(.5,y+.8)&&o.y1<17&&inside(o,7140+x,6000+z,3.3))return false;
   return true
 }
 function turn(h,x,z,dt){
   const obj=h.rig.obj;obj.rotation.y+=clamp(delta(atan2(x-h.p.x,z-h.p.z)-obj.rotation.y),-dt*6,dt*6)
 }
 function walk(h,x,z,s,dt){
   x=clamp(x,-337,337);z=h.g*clamp(z*h.g,-10,112);
   const a=x-h.p.x,b=z-h.p.z,l=hypot(a,b);
   if(l<.15){h.speed=0;return}
   const speed=min(l/dt,s),step=speed*dt/l;
   let dx=a*step,dz=b*step;
   if(!(h.p.z===h.g*84&&dz===0)&&!free(h.p.x+dx,h.p.z+dz)){
     if(abs(dx)>.003&&free(h.p.x+dx,h.p.z))dz=0;
     else if(abs(dz)>.003&&free(h.p.x,h.p.z+dz))dx=0;
     else{
       h.stall+=dt;h.speed=0;
       if(h.stall>.24){
         if(h.stage===2)search24(h);
         else if(h.stage)lose(h,1.7);
         else if(time<h.search)h.search=0;
         else h.dir=-h.dir
       }return
     }
   }
   if(h.stage===2||h.stage===4||time<h.search){
     const way=h.trail,n=way.length,p=h.p;
     if(!n||hypot(p.x-way[n-1].x,p.z-way[n-1].z)>1.75)way.push(p.clone())
   }
   h.stall=0;turn(h,h.p.x+dx,h.p.z+dz,dt);h.p.x+=dx;h.p.z+=dz;
   h.p.y=mix(h.p.y,abs(h.p.z)<60?-2.16:.08,min(dt*14,1));
   h.speed=hypot(dx,dz)/dt;let c=h.cycle;
   h.cycle+=dt*h.speed*pi/((h.kid?6.23/.77:7.87)*h.rig.S);
   if((c/pi|0)!==(h.cycle/pi|0)&&h.dist<77&&!h.away){
     if(h.stage===2||h.stage===4)h.plant22=(h.cycle/pi|0)%2?-1:1;
     sound18('human.step')
   }
 }
 function patrol(h,dt){
   if(time<h.search){
     if(hypot(h.p.x-h.last.x,h.p.z-h.last.z)<7)turn(h,h.last.x,h.last.z,dt);
     else walk(h,h.last.x,h.last.z,h.kid?15:10,dt);
     return
   }
   // Walk back along the route that was actually clear on the way in.
   if(h.trail.length){
     const a=h.trail[h.trail.length-1];
     if(abs(h.p.z-h.g*84)<.22){h.trail.length=0}
     else{
       if(hypot(h.p.x-a.x,h.p.z-a.z)<.25||h.stall>.15)h.trail.pop();
       else walk(h,a.x,a.z,h.kid?13.1:8.28,dt);
       return
     }
   }
   if(time>h.routine&&abs(h.p.z)>79){
     h.stop=time+(h.kid?1.3:2.2);h.routine=time+(h.kid?7.3:12);if(h.kid)h.dir=-h.dir
   }
   if(time<h.stop){turn(h,h.p.x+1,h.p.z-8*h.g,dt);return}
   if(h.dir*h.p.x>300)h.dir=-h.dir;
   let x=h.dir*301,z=h.g*84;
   if(abs(h.p.z-z)>.2){
     x=h.p.x;
     // Thread the gaps between benches on the walk back.
     if(h.p.z*h.g<73&&h.p.z*h.g>44){
       let offset=x-76*Math.round(x/76);
       if(abs(offset)<17){x+=((offset>=0)?1:-1)*18-offset;if(h.p.z*h.g>54)z=h.p.z}
     }
     if(h.p.z*h.g>87&&h.stall>0){x+=h.dir*20;z=h.p.z}
   }
   walk(h,x,z,h.kid?13.1:8.28,dt)
 }
 // The memory for a search is a position in the street, never a reference
 // to the hidden player. Split the walk, the kneel and the line-of-sight test.
 const covers24=[];
 for(let i=-4;i<=4;i++)covers24.push({x:i*76,z:65,w:13,r:5.25});
 for(let i=-1;i<=1;i++)for(let side of [-1,1]){
   const x=i*316+side*65;
   if(abs(x)<=337)covers24.push({x,z:112,w:10.2,r:5.825})
 }
 function remember24(h){
   const at=h.last;let cover=null,score=12.2;
   for(const o of covers24){
     const error=hypot(max(0,abs(o.x-at.x)-o.w),max(0,abs(o.z-at.z*h.g)-o.r));
     if(error<score){score=error;cover=o}
   }
   return cover
 }
 function ease24(x){x=clamp(x,0,1);return x*x*(3-2*x)}
 function pursue24(h){
   h.stage=2;h.started=time;h.dwell=h.delay=h.stop=h.dip=0;h.sweep24=null;
   h.cycle=(Math.floor(h.cycle/pi)+.42)*pi;h.seen=true;h.check=0
 }
 function reach24(h,x,y,z,low=false){
   h.stage=3;h.started=time;h.low24=low;h.sweep24=null;
   h.floor=abs(z)<60?-2.2:0;
   for(const o of nearbySurfaces(player.x,player.z))if(inside(o,player.x,player.z)&&o.y2<=y+.13)h.floor=max(h.floor,o.y2);
   h.focus.set(x,h.floor+.91,z);h.dip=.001;sound18('human.reach')
 }
 function search24(h,cover=remember24(h),other=false){
   h.stage=4;h.started=time;h.delay=h.dwell=h.stop=h.stall=h.dip=0;
   h.check=0;h.seen=false;h.low24=false;
   const S=h.rig.S,at=h.last,p=h.p;
   let x=at.x,z=at.z,approach=0,turns=[];
   if(cover){
     const row=cover.z*h.g,street=cover.z===65;
     approach=(street?(p.z*h.g<cover.z?-1:1):-1)*h.g*(other?-1:1);
     x=cover.x+clamp(at.x-cover.x,street?-7.25:-3.1,street?7.25:3.1);
     z=row+approach*(cover.r+11.55*S);
     // Never duck through a seat. Round its end if the other side is needed.
     if(other){
       const around=cover.x+(at.x>cover.x?1:-1)*19.4;
       turns.push([around,p.z],[around,z])
     }else if(street&&abs(p.z-row)<9.5&&abs(p.x-cover.x)>14){
       turns.push([p.x,z])
     }else if(!street&&p.z*h.g<76){
       const leg=p.x-76*Math.round(p.x/76);
       if(p.z*h.g<57){
         const edge=p.x-leg+(leg>0?20:-20);
         turns.push([edge,48*h.g],[edge,81*h.g])
       }
       turns.push([x,84*h.g])
     }
   }
   h.sweep24={cover,x,z,approach,turns,other,settle:-1,rising:0,breathe:0,seen:0,finish:'',lean:0,
     giveUp:time+(cover?(other?6.1:4.9):3.6),polarity:at.x>p.x?1:-1};
   sound18('human.search')
 }
 // Sight from face to toy. Posts, slats, fences and walls all interrupt it.
 function glimpse24(h,x,z){
   h.rig.eye24(src);
   const dx=x-src.x,dz=z-src.z;
   const gap=hypot(dx,dz),angle=h.rig.obj.rotation.y+.44*h.look24;
   if(gap>30||dx*sin(angle)+dz*cos(angle)<gap*.775)return false;
   return visible(h,true)
 }
 function searchStep24(h,x,y,z,dt,see,moving,shielded){
   const s=h.sweep24,p=h.p,cover=s.cover,S=h.rig.S;
   if(s.rising){
     h.peek24=s.lean*(1-ease24((time-s.rising)/.52));
     h.look24*=Math.exp(-dt*7.8);
     if(h.peek24<.002){
       h.peek24=h.look24=0;
       if(s.finish==='lure')lose(h,4.2,3.25);
       else if(s.finish==='circle')search24(h,cover,true);
       else if(s.finish==='shift'){search24(h,cover);h.sweep24.other=true}
       else if(s.finish==='rush'){pursue24(h);h.check=0}
       else {lose(h,2.65);h.dir=s.polarity}
     }
     return
   }
   const stand=(reason)=>{
     s.finish=reason;s.rising=time;s.lean=h.peek24;
     if(reason==='rush')h.last.set(x,y,z)
   };
   if(s.settle<0||!cover){
     const yaw=h.rig.obj.rotation.y,front=(x-p.x)*sin(yaw)+(z-p.z)*cos(yaw);
     if(see&&(front>-.13*h.dist||h.dist<10||time<h.until)&&(moving||time<h.until||h.dist<16)&&!hide18.play){
       h.last.set(x,y,z);pursue24(h);return
     }
     if(time>s.giveUp){lose(h,1.65);return}
     const via=s.turns[0],gx=via?via[0]:s.x,gz=via?via[1]:s.z;
     if(hypot(p.x-gx,p.z-gz)>(via?.67:cover?.23:6)){
       walk(h,gx,gz,h.kid?19.2:13.2,dt);return
     }
     if(via){s.turns.shift();return}
     if(!cover){
       if(s.settle<0)s.settle=time;
       const a=1.55*sin((time-s.settle)*3.4);
       turn(h,p.x+sin(a),p.z-h.g*cos(a),dt);return
     }
     turn(h,s.x,cover.z*h.g,dt);
     if(abs(delta(h.rig.obj.rotation.y-atan2(s.x-p.x,cover.z*h.g-p.z)))<.032){s.settle=time;h.check=0}
     return
   }
   const elapsed=time-s.settle,down=h.kid?.66:.816,scan=elapsed-down;
   h.peek24=ease24(elapsed/down);
   const sign=s.polarity*s.approach;
   const curiosity=sign*(.83*ease24((scan+.08)/.58)-1.73*ease24((scan-.66)/.88)+.96*ease24((scan-1.66)/.69));
   h.look24=mix(h.look24,curiosity,1-Math.exp(-dt*12));
   if(scan<-.052)return;
   if(time>=s.breathe){
     s.saw=!shielded&&glimpse24(h,x,z);s.breathe=time+.057
   }
   // Motion betrays you faster. A toy that deliberately goes limp can fool
   // the watcher until the reaching hand commits, even through a close peek.
   const still=hide18.play&&hide18.held&&time>=h.until;
   s.seen=!shielded&&s.saw&&!still?s.seen+dt:max(0,s.seen-2.3*dt);
   if(s.seen>(time<h.until?.116:moving?.184:h.kid?.419:.535)&&glimpse24(h,x,z)){
     h.last.set(x,y,z);
     const deep=(z-cover.z*h.g)*s.approach;
     if(h.dist<=11.55*S+cover.r+.81&&abs(x-p.x)<5.5*S&&y<=.52&&deep>-.78){
       reach24(h,x,y,z,true);return
     }
     if(abs(z-cover.z*h.g)>cover.r+1||abs(x-cover.x)>cover.w+.65){
       stand('rush');return
     }
     if(cover.z===65&&!s.other&&deep<-.78){
       stand('circle');return
     }
     if(abs(x-p.x)>5.5*S&&abs(x-cover.x)<8.5&&!s.other){
       stand('shift');return
     }
   }
   if(scan>(h.kid?2.51:2.83)){stand('done')}
 }
 function pick(h){
   if(ride)leaveRide(true);
   endChain24();cancelPower();cancelGadgets();hook=null;railRide=null;clearInput();relax18();
   clearQuake22();hide18.grab=h.grab=true;hide18.started=time;vel.set(0,0,0);grounded=false;
   h.last.copy(h.focus);h.lift=player.y;h.yaw=yaw;
   sound18('human.caught')
 }
 function lift(h,dt){
   const d=time-hide18.started,upAmt=clamp(d/1.09,0,1),u=upAmt*upAmt*(3-2*upAmt),a=h.rig.obj.rotation.y,S=h.rig.S;
   if(hide18.taps>=5&&d<3.75){
     sound18('human.escape');relax18();vel.set(8*sin(a),5,8*cos(a));lose(h,6.2);humanGrace18(4);return
   }
   // Pull a captured toy clear of the slats before lifting it up.
   const rise=h.low24?ease24((upAmt-.335)/.665):u;
   if(h.low24)h.peek24=1-rise;
   h.dip=1-rise*.94;
   goal.set(h.p.x+(sin(a)*6+cos(a)*3.6)*S,h.p.y+16*S,h.p.z+(cos(a)*6-sin(a)*3.6)*S);
   h.focus.copy(h.last).lerp(goal,h.low24?ease24(upAmt/.473):u);
   h.focus.y=mix(h.last.y,goal.y,rise);
   player.set(h.focus.x+7140,h.focus.y-.91+rise*.91,h.focus.z+6000);
   yaw=h.yaw+delta(-a+.35-h.yaw)*u;playerAngle=-a;pitch=-.31+.33*u;lookTime=.48;cameraStep(.015,true);
   if(d>=3.75)$('night18').style.opacity=clamp((d-3.75)*2.75,0,1);
   if(d>4.22){
     const left=(stats.lives18??3)-1,s=h.p.x<0?-1:1;
     stats.lives18=left||3;save();relax18();clearInput();
     if(left)warp(...B18(s*422,.311,86*h.g).toArray(),-s*pi/2);
     else warp(...B18(-431,-2.17,0).toArray(),pi/2);
     for(let each of folks)lose(each,5);
     humanGrace18(5);cameraStep(.03,true);fade=.69;
     toast(left?'Lost & found':'Back at Buttercup',left?'Run out through the open end of the toy basket.':'Fresh start · Everything you found is safe',4,2.2)
   }
 }
 return function tick(dt,t,x,y,z){
   if(!dt)return;
   const mode=humansMode18(),danger=mode==='on';
   if(prior!==mode){
    if(prior)humansReset18();
    for(let h of folks)h.away=prior==='off'&&hypot(h.p.x-x,h.p.z-z)<38;
    prior=mode;
    for(let h of folks)h.rig.obj.visible=mode!=='off'
   }
   if(mode==='off')return;
   tremor22.fx?.update(dt);
   patrol18=roster;mark.visible=false;
   if(fade){fade=max(0,fade-dt);$('night18').style.opacity=min(1,fade*2.1)}
   const ax=abs(x),az=abs(z),dx=abs(x-316*Math.round(x/316));
   const shade=y<5.8&&((abs(az-65)<4.7&&abs(x-76*Math.round(x/76))<8.6)||(abs(dx-65)<8.6&&abs(az-112)<6.8)||(abs(dx-26)<8.6&&abs(az-135)<6.8)||(abs(dx-33)<8.6&&abs(az-190)<6.8));
   const shielded=!danger||time<max(smokeUntil,shadowUntil,hide18.safe)||az>123||ax>=362||y>23;
   const hidden=shade||shielded;
   const input=keys.KeyW||keys.KeyS||keys.KeyD||keys.KeyA||keys.ArrowUp||keys.ArrowDown||keys.ArrowLeft||keys.ArrowRight||abs(pointer.x)+abs(pointer.y)>.12||jumpQueue>0||pointer.jump||pointer.fire||keys.KeyR;
   const moving=!!(ride||input||hypot(vel.x,vel.z)>1.2||abs(vel.y)>1.5||flash>.03);
   parked=moving?0:parked+dt;
   let lead=null;
   for(let h of folks){
     const p=h.p;h.dist=hypot(p.x-x,p.z-z);
     if(h.away&&h.dist>76)h.away=false;
     if(!lead||h.stage>lead.stage||(h.stage===lead.stage&&h.dist<lead.dist))lead=h;
   }
   const near=danger&&!lead.away&&(lead.dist<93||lead.stage>0);
   if(hide18.play&&hide18.crew!==crewIndex)relax18();
   if(!hide18.grab){
     // Releasing an intentional Freeze should immediately give control back,
     // even if automatic play-dead would otherwise kick in on the next frame.
     if(hide18.held){manual24=true;hide18.auto=false}
     else if(moving||lead.stage!==1)manual24=false;
     const auto=!manual24&&parked>.24&&lead.stage===1&&!hidden;
     if(near&&!ride&&grounded&&(hide18.held||auto||hide18.auto&&!input&&lead.stage===1)){
       if(!hide18.play){hide18.play=true;hide18.crew=crewIndex;hide18.auto=!hide18.held;hide18.started=time;vel.set(0,0,0)}
     }else if(hide18.play)relax18();
     if(!near)hide18.held=false
   }
   for(let h of folks){
    const p=h.p,k=h.kid,d=h.dist;
    h.speed=0;h.plant22=0;
    if(h.grab)lift(h,dt);
    else if(h.stage===3){
      const u=time-h.started,r=h.low24?(k?.836:.944):k?.869:1.015;
      h.look24*=Math.exp(-dt*8);
      h.dip=clamp((u/r-.29)*1.41,0,1);h.dip*=h.dip*(3-2*h.dip);
      mark.visible=true;mark.scale.setScalar((k?8.4:10.5)*(.62+.38*h.dip));mark.material.opacity=.45+.48*h.dip;
      mark.position.set(h.focus.x,h.floor+.079,h.focus.z);mark.rotation.z=-h.rig.obj.rotation.y;
      if(u>=r){
        if(!shielded&&(h.low24||!shade)&&hypot(x-h.focus.x,z-h.focus.z)<(h.low24?2.75:k?3.64:4.58)&&abs(y-h.floor)<(h.low24?1.95:3.8)&&visible(h,h.low24))pick(h);
        else{
          if(h.low24){
            h.last.copy(h.focus);search24(h);
            Object.assign(h.sweep24,{finish:'done',lean:h.peek24,rising:time})
          }else if(remember24(h))search24(h);
          else lose(h,2.45);
          sound18('human.escape')
        }
      }
    }else{
      if(!hidden&&d<107&&h.peek24<.02&&t>=h.check){h.seen=visible(h);h.check=t+.069}
      else if(hidden||d>=107||h.peek24>.02){h.seen=false;h.check=0}
      const see=!h.away&&!hidden&&h.seen&&d<107;
      if(h.stage===1||h.stage===2){
        if(!see){
          const c=remember24(h);
          if(c||h.stage===2)search24(h,c);else lose(h,1.35,2.15)
        }
      }
      if(!h.stage&&h===lead&&!h.away&&t>=h.cool){
        const noisy=t<h.until,front=sin(h.rig.obj.rotation.y)*(x-p.x)+cos(h.rig.obj.rotation.y)*(z-p.z)>0;
        if(see&&d<(noisy?86:ride?78:moving?(front?(sprint10>.52?70:60):41):front?22:11)){
          h.stage=1;h.delay=h.dwell=0;h.started=t;h.stop=0;sound18('human.notice')
        }else if(!see&&!shielded&&grounded&&shade&&sprint10>.69&&d<39){
          // The clatter of sprinting under nearby cover gives away the entrance.
          h.last.set(x,y,z);search24(h)
        }else if(!see&&!shielded&&t<h.listen24){
          h.last.copy(h.heard24);h.listen24=0;search24(h)
        }
      }
      if(h.stage===4)searchStep24(h,x,y,z,dt,see,moving,shielded);
      else if(h.stage===1){
        h.last.set(x,y,z);turn(h,x,z,dt);
        if(moving&&!hide18.play||t<h.until){h.delay+=dt*(t<h.until?1.19:sprint10>.52?1.125:1);h.dwell=0}
        else{h.dwell+=dt;h.delay=max(0,h.delay-dt*1.08)}
        if(h.delay>(k?.866:1.048)||!k&&h.dwell>5.1){
          pursue24(h)
        }else if(h.dwell>2.32&&(k||d>17||!hide18.play||hide18.auto&&parked<5)){
          lose(h,4);h.dir=x>p.x?-1:1
        }
      }else if(h.stage===2){
        h.last.set(x,y,z);
        if(time-h.started>(k?7.9:11.65)){lose(h,4.75);h.stop=time+1.5}
        else if(d<=(k?7.72:10.35)&&y-p.y<9&&abs(delta(h.rig.obj.rotation.y-atan2(x-p.x,z-p.z)))<.45){
          reach24(h,x,y,z)
        }else{
          turn(h,x,z,dt);if(d>(k?5:6))walk(h,x,z,k?24.45:14.33,dt)
        }
      }else patrol(h,dt)
    }
    h.rig.obj.visible=!h.away&&h.dist<445;
    if(h.rig.obj.visible&&(!h.onView||h.dist<160||(t*14|0)!==((t-dt)*14|0)))h.rig.pose(h,t);
    if(h.plant22&&(h.stage===2||h.stage===4)&&danger&&!hide18.grab)stepImpact22(h,h.plant22);
    h.onView=h.rig.obj.visible
   }
   Object.assign(human,{near:near&&!fade,type:lead.kid?'kid':'grownup',stage:lead.stage,distance:lead.dist});
   if(frozen18())toyPose18(hide18.grab,dt);
   drawEye18(human.near,human.stage)
 }
}

const B18=(x=0,y=0,z=0)=>V(7140+x,y,6000+z);
const courtRoot18=group(scene,7140,0,6000),courtLots18=[],courtTicks18=[];
courtRoot18.visible=false;
let court18=false,courtPin18='',courtPick18=-1;
const isCourt18=()=>underMode===6&&court18;
const won18=k=>!!stats['won18'+k];
function humansMode18(){let m=stats.humans18||(story13?'on':'off');return race13?'off':!alarm.mode&&m==='on'?'watch':m}
function sound18(name){window.dispatchEvent(new CustomEvent('tinymayhem:sound',{detail:name}));sfx(name)}
function beat(name){window.dispatchEvent(new CustomEvent('tinymayhem:beat',{detail:name}))}
function friend18(id,lv=1){const a=stats.bonds18??={};a[id]=max(a[id]||0,lv);dirty=true;return a[id]}
function give18(id){(stats.items18??={})[id]='backpack';return give16(id)}
function take18(id,where='used'){(stats.items18??={})[id]=where;return take16(id)}
function courtWin18(k){
 if(won18(k))return false;
 setStat('won18'+k,1,true);point(k==='secret'?590:900,false);
 if(k!=='secret')humanLife18();refreshShelf18();
 spark(player,32,0xffc316,7);
 beat('buttercup.'+k);courtPin18='';save();return true
}
function* makeLot18(i,data){
 const cx=[-316,0,316][i%3],s=i<3?-1:1,outer=group(courtRoot18,cx,0,0),live=group(outer),g=new T.Group(),ticks=[];
 if(s<0)outer.rotation.y=pi;
 const X=x=>cx+s*x,Z=z=>s*z,W=(x,y,z)=>B18(X(x),y,Z(z));
 const l={g,live,i,num:31+i,name:lotNames18[data.role],extra:data,root:outer,ox:cx,s,world:W,
 box:(x,y,z,w,h,d)=>laneBox17(1140+X(x),y,Z(z),w,h,d),
 shade:(x,y,z,w,d,a=.45)=>yShade11(g,x,y,z,w,d,a),
 action:(x,y,z,name,fn,r=4)=>spare8(W(x,y,z),name,fn,6,r,'quiet18/'+data.id+'/'+[x,y,z].join('/')),
 pad:(x,y,z,lift=32)=>{const v=W(x,y,z),p=pad(v.x,v.y,v.z,'jump',0,g,x,y,z);p.lift=lift;return p},
 tick:f=>ticks.push(f),done:won18,win:courtWin18,hint:()=>[lotNames18[data.role],'Follow the flowers.',0,128],
 target:(x,y,z,r,h,model,fn)=>{
 const o={lane17:true,out11:true,isBug:true,center:W(x,y,z),r,h,obj:model,alive:true,state:0,hit(d,a,n){
 if(!o.alive||!isCourt18())return;
 if(fn(d,a,n)===false)return;
 o.alive=false;o.state=2;if(model)model.visible=false;point(120);spark(o.center,24,0xffd421,5);noise18(o.center,1)
 }};laneTargets17.push(o);return o}
 };
 courtLots18[i]=l;
 if(typeof buildLot18==='function'){const b=buildLot18(l);if(b?.next)yield* b}
 yield;
 if(typeof questLot18==='function'){
  const {u,v}=data;
  const lift=f=>(x,y,z,...args)=>f(x+u,y,z+v,...args);
  const stage={...l,g:group(g,u,0,v),live:group(live,u,0,v),box:lift(l.box),shade:lift(l.shade),
   action:lift(l.action),world:lift(l.world),target:lift(l.target),tick:f=>l.tick((dt,t,x,y,z)=>f(dt,t,x-u,y,z-v))};
  const refuge=(data.role==='bakery'||data.role==='train')?hideout28(l):stage;
  yield* questLot18(refuge);l.hint=refuge.hint;
 }
 yield;
 outer.add(typeof batch18==='function'?yield* batch18(g,false,74):batch(g,false,74));g.clear();
 courtTicks18.push((dt,t,x,y,z)=>{x=(x-cx)*s;z*=s;live.visible=data.role==='clock'||(abs(x)<321&&z> -165);
 for(const f of ticks)f(dt,t,x,y,z)})
}
function* cookCourt18(p){
 for(let s of [1,-1]){laneBox17(1140,-6,158*s,952,12,196);laneBox17(1140,-.05,81*s,952,.26,24);
 laneBox17(1140,80,257*s,952,200,2)}
 laneBox17(1140,-7.1,0,952,9.8,120);laneBox17(1617,80,0,2,200,514);
 if(typeof courtStreet18==='function')yield* courtStreet18();
 else{cube(courtRoot18,0,-.2,158,952,.4,196,0x8abc57);cube(courtRoot18,0,-.2,-158,952,.4,196,0x8abc57);cube(courtRoot18,0,-2.4,0,952,.4,120,0x555555)}
 for(let i of [0,3,1,4,2,5]){yield;yield* makeLot18(i,p.slots[i])}
 yield;
 const a=makeHumans18(courtRoot18);if(a)courtTicks18.unshift(a);
}
function tickCourt18(dt){for(let f of courtTicks18)f(dt,time,player.x-7140,player.y,player.z-6000)}

// Dogwood walk. Keep the horizon and a strip of tarmac behind the player
// even when the buildings on the other side have been reclaimed.
// The same two-sided enamel sign stays in the shared scenery while the streets swap.
// A bracket reaches over the footway from the fence, about 2m clear below the board.
function dogwood48(g){
 const dark=0x184052,brass=0xc28340,rim=0xffda80,light=flat(0xffefac);
 function plate(east){
   const m=tex(768,216,(c,w,h)=>{
     const cream='#fff2ce',yellow='#ffcb38',bg=east?'#952e56':'#005e61';
     c.fillStyle=bg;c.fillRect(0,0,w,h);
     c.strokeStyle='#ffdf91';c.lineWidth=6;
     c.beginPath();c.roundRect(12,12,w-24,h-24,26);c.stroke();
     function oval(x,y,rx,ry,col,a=0){c.beginPath();c.ellipse(x,y,rx,ry,a,0,tau);c.fillStyle=col;c.fill()}
     function poly(col,...pts){c.fillStyle=col;c.beginPath();for(let i=0;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);c.closePath();c.fill()}
     if(east){
       for(let j=0;j<5;j++){const a=tau*j/5;oval(103+36*sin(a),108-36*cos(a),25,34,yellow,a)}
       oval(103,108,21,21,cream);oval(103,108,12,12,'#ff9622');
     }else{
       poly(yellow,94,122,37,90,45,120,77,144);poly('#ffc248',149,92,185,101,148,113);
       oval(109,118,54,36,cream,-.28);oval(132,95,30,31,yellow);
       oval(139,91,6,6,bg);oval(91,119,31,17,'#489f95',.25);
     }
     c.textAlign='center';c.textBaseline='middle';c.font=(east?'103':'116')+'px Lilita';
     c.fillStyle=cream;c.fillText(east?'Buttercup Court':'Finch Lane',456,108,529);
     for(let x of [36,732])for(let y of [36,180])oval(x,y,5,5,'#ffeaa6')
   });
   return new T.MeshBasicMaterial({map:m})
 }
 const cards=[plate(false),plate(true)];
 dayRoom25(link18,[],[-1,1].flatMap(d=>[[570,53,96*d,25,25,.41,[1,.63,.227]],[570,53,96*d,46,51,.123,[1,.64,.27]]]));
 for(const d of [-1,1]){
   // No posts in either walking or riding lane.
   const x=570,z=d*96;
   cyl(g,x,24.8,z,1.06,49.6,dark,10);
   for(let y of [12,30,44,48])cyl(g,x,y,z,1.52,.83,brass,12);
   cyl(g,x,50,z,2.7,1,dark,12);
   cyl(g,x,53.29,z,2.4,5.7,light,10,1.88);
   for(let j=0;j<4;j++)rod12(g,[x+sin(j*pi/2)*1.95,50.4,z+cos(j*pi/2)*1.95],[x+sin(j*pi/2)*2.38,56,z+cos(j*pi/2)*2.38],.235,dark,6);
   cyl(g,x,56.5,z,3.09,.87,dark,12);
   cyl(g,x,58.04,z,.76,2.4,dark,12,3.04);
   mesh(g,unit27(10,6),rim,x,59.7,z).scale.set(.84,1,.84);
   cube(g,x,46,z-d*14.1,1.33,1.4,31.4,dark);
   rod12(g,[x,39.4,z],[x,46,z-d*7],.63,brass,8);
   mesh(g,unit27(10,6),rim,x,46,z-d*30).scale.set(1,1,1.17);
   for(let k of [7,23])cyl(g,x,44.4,z-d*k,.33,3.5,brass,8);
   laneBox17(x,39.35,z-d*15,1.02,8.37,28.96);laneBox17(x,46,z-d*14.1,1.33,1.4,31.4);
   cube(g,x,39.35,z-d*15,.96,8.37,28.96,dark);
   cube(g,x,39.35,z-d*15,1.03,8,28.53,rim);
   for(let k of [-1,1])tile17(g,x-.56*k,39.35,z-d*15,28.15,7.77,cards[(k+1)/2],-k*pi/2);
   // Small finials, collars and a narrow stripe tie both pennant lines to the sign.
   for(let u of [493,647]){
     for(let y of [11.6,14,45])cyl(g,u,y,z,1.18,.75,brass,10);
     for(let j=0;j<2;j++)cube(g,u-.34+j*.67,.104,z-d*15,.32,.028,23.4,j?0xedb264:0xb9855b)
   }
 }
}

function* linkRoad18(){
 makeSky18();view56(link18,'lane',0);yield;
 const g=new T.Group();g.userData.zone25=2;const rng=seed8(19862);const meadow25=lawnPaint25(3,.64);
 for(let i=0;i<5;i++)for(let j=-1;j<=1;j++)panel25(g,15,494.8+i*37.6,-2.55,40*j,37.6,.7,40);laneBox17(570,-7.1,0,188,9.8,120);
 for(let d of [-1,1]){
  laneBox17(570,-4,d*78,188,8,36);laneBox17(570,-.07,d*81,188,.27,24);
  laneBox17(570,80,d*97,188,200,2);
  cube(g,570,-1.18,d*78,188,2.36,36,meadow25);
  for(let i=0;i<8;i++){
   let x=487.75+23.5*i;
   walk25(g,x,d*81,23.37,.065,24,[0xffeddb,0xf6e1c9][i%2],i,2);
   cube(g,x,-.18,d*61.5,23.39,.5,3,0xe8d1b7);
   cube(g,x,-2.149,d*1.08,13.5,.06,.62,0xffda73);
   cube(g,x,6,d*96,1.62,12,1.75,0x3c7482);
   for(let j=0;j<6;j++){
    const xx=x+3*j-8,h=.85+1.14*rng(),z=d*(64+rng()*4);
    for(let k=0;k<3;k++)oval17(g,xx+.46*k,.42*h,z,.26,h*.67,.27,[0x41944b,0x67ad42,0x95c836][k],true).rotation.z=(1-k)*.43;
    if(j%2===0)flowerStreet18(g,xx,h,z,.52,rng)
   }
   yield;
  }
  for(let h of [4,10.4])cube(g,570,h,d*96,188,1.6,1.6,0xf0ead4);
  cube(g,570,-2,d*204,188,4,216,0x72984f);
  for(let i=0;i<7;i++){
   let x=481+i*29;
   forest25.add(2,i%3?'bush':'bloom',L17(x,0,d*113),26,28+rng()*12,16);
   elm17(g,x,145*d,.89+rng()*.48,i,false);yield
  }
 }
 // Profiles behind the back gardens. The playable world spans x=-476..1616
 // and |z| <= 256. These ridges start behind the last row of distant rooftops.
 // Two offset bands give a real change of parallax from a swing or aeroplane.
 for(let end of [false,true])for(let side of [-1,1])for(let layer of [0,1]){
  const pos=[],idx=[],clr=[],geo=new T.BufferGeometry(),tone=new T.Color();
  const cols=layer?[0x66799a,0x80a2ac,0x8ca9b3]:[0x2d6759,0x498566,0x70a874];
  const knots=layer?[177,189,151,191,136,180,152,207,153,119,188,175,147,166,135,190,205]:
                    [107,95,135,118,88,140,131,94,100,121,114,143,116,87,101,128,122];
  const steps=end?57:122;
  for(let i=0;i<=steps;i++){
   const u=(i/steps-.5)*(end?1630:3700),v=16*i/steps,n=Math.min(15,Math.floor(v)),f=v-n,
    a=(side<0?16-n:n),b=a+side,p=u*.027+side*4+layer*1.461,
    h=knots[a]+(knots[b]-knots[a])*.5*(1-cos(pi*f))+5*cos(p)+3*sin(3*p),
    distance=(end?1300:594)+layer*174+21*cos(.48*p);
   for(let j=0;j<3;j++){
    const y=j===0?-78:j===1?h*(.616+.126*sin(.72*p)):h,
     far=side*(distance+28*j);
    if(end)pos.push(570+far,y,u);else pos.push(570+u,y,far);
    tone.setHex(cols[j]).multiplyScalar(1+.06*sin(.61*p+j));clr.push(tone.r,tone.g,tone.b);
    if(i&&j<2){
     let k=3*i+j;
     if((side===1)!==end)idx.push(k-3,k-2,k,k,k-2,k+1);else idx.push(k-3,k,k-2,k,k+1,k-2)
    }
   }
  }
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  geo.setAttribute('color',new T.Float32BufferAttribute(clr,3));
  geo.setIndex(idx);geo.computeVertexNormals();mesh(g,geo,flat(0xffffff));yield
 }
 // Low-cost silhouettes behind each bend keep the horizon intact while the
 // neighboring block is absent. Each proxy leaves exactly when the real roofs arrive.
 for(const k of [-1,1]){
  const far=new T.Group(),grove28=[];
  // Continue the walk, curbs and road across the background set. No permanent
  // duplicate surfaces below the real block, no pavement buried by proxy lawns.
  cube(far,570+411*k,-2.58,0,634,.76,120,k>0?0x787187:0x696679);
  for(let d of [-1,1]){
   for(let i=0;i<4;i++){
    const x=570+k*(196+144*i),z=d*(186+i%2*26),H=50+(i%2)*31;
    cube(far,x,H*.5,z,130,H,105,[0x89cabe,0xffb3ac,0xc49edb,0xd7ad7b][i]);
    for(let a of [-1,1]){
     panel25(far,5,x+34*a,H+14,z,82,4,119,k===1?0x784165:0x665454).rotation.z=-a*.39;
     cube(far,x+a*28,H-21,z-d*53,23,18,2,0x49728e)
    }
    for(let j=0;j<3;j++){
      let u=x+j*39-39;
      panel25(far,11,u,7,d*111,38.8,14,1.3,0xcb8056);
      cube(far,u-19.56,7.5,d*110,1.83,15,2.17,0xffcf84);
      cube(far,u,14.31,d*111,39,1.05,1.9,0xe4a76c)
    }
    grove28.push([x-41,d*120,.71,.72+.31*rng()])
    yield
   }
   cube(far,570+411*k,-1.11,188*d,634,2.22,256,0x88ba5a);
   cube(far,570+411*k,-.28,61.5*d,634,.69,3,0xe8d1b7);
   cube(far,570+411*k,-.28,81*d,634,.62,24,0xd0b7a2);
   for(let j=0;j<27;j++){
     let center=570+(94+(j+.5)*23.5)*k;
     cube(far,center,.049,81*d,23.34,.048,24,j%2?0xffeddb:0xf6e1c9);
     cube(far,center,-2.13,d*1.08,13.5,.06,.62,0xffda73)
   }
  }
  const model=yield* batch18(far);forest25.skyline(model,grove28);
  link18.add(model);model.name=k>0?'buttercup':'finch';
 }
 dogwood48(g);yield;
 // Party pennants overhead. The blossom colors announce which end leads east.
 const pennant=[0xff627e,0xffda58,0xfff9e6,0x219995,0xffbd43,0x478cd4].map(c=>{const mat=lam(c);mat.side=T.DoubleSide;return mat});
 for(let k of [-1,1]){
  const x=570+77*k;
  for(let d of [-1,1]){cyl(g,x,24,96*d,1.01,48,0x275063,9);oval17(g,x,48.44,96*d,2.27,2.73,2.27,0xffc83b)}
  for(let i=-11;i<=11;i++){
   let z=8*i,y=35+.00144*z*z,h=35+.00144*(z+8)*(z+8);
   rod12(g,[x,y,z],[x,h,z+8],.24,0x4c4455,5);
   const tri=new T.BufferGeometry();tri.setAttribute('position',new T.Float32BufferAttribute([x,y,z+.52,x,y-7.1,z+3.8,x,h,z+7.52],3));tri.computeVertexNormals();
   mesh(g,tri,pennant[(k>0?0:3)+(11+i)%3]);
  }
  yield
 }
 link18.add(yield* batch18(g,false,96));
}
function flowerStreet18(g,x,y,z,r,rng){
 for(let i=0;i<5;i++){
  const a=i*tau/5;
  oval17(g,x+r*sin(a),y+r*cos(a),z,r*.76,r*.94,r*.54,0xffcf32,true).rotation.z=-a
 }
 oval17(g,x,y,z-.36*r*Math.sign(z),r*.79,r*.81,r*.62,0xff8927,true)
}
function* courtStreet18(){
 lamps25(courtRoot18,true);
 flit25(courtRoot18,Array.from({length:13},(_,i)=>[(i*3-18.5)*23.8-5.5,2.8,i%2?66:-66]));
 const g=new T.Group();g.userData.zone25=1;const r=seed8(74881),B=(x,y,z,w,h,d)=>laneBox17(x+1140,y,z,w,h,d);
 const plum=0x674064,rose=0xe85e86,whiteC=0xfff5d6,honey=0xffbe24;
 const meadow25=lawnPaint25(15,5);const asphalt=tex(384,384,(c,w,h)=>{
  c.fillStyle='#7d728a';c.fillRect(0,0,w,h);
  for(let j=0;j<3600;j++){c.fillStyle=['#fff4ef29','#37143733','#ffd37a11'][j%3];c.fillRect(r()*w,r()*h,3*r(),3*r())}
 });
 asphalt25(asphalt.image.getContext("2d"),384,384);asphalt.wrapS=asphalt.wrapT=T.RepeatWrapping;asphalt.repeat.set(26,3);
 tile17(g,75,-2.2,0,1102,120,new T.MeshLambertMaterial({map:asphalt}),0,true);
 for(let d of [-1,1]){
  B(-477,80,d*176,2,200,160);
  cube(g,28,-1.35,d*238,1008,2.7,356,meadow25);
  cube(g,0,-1.22,d*61.5,952,2.48,3,0xcdaf96);
  for(let j=0;j<40;j++){
   let x=(j-19.5)*23.8;
   walk25(g,x,d*81,23.72,.08,24,[0xffebdc,0xffefdc,0xffdfd0][j%3],j,1);
   cube(g,x,-.163,d*61.5,23.63,.46,2.97,0xffefd2);cube(g,x,-2.19,d*58.4,23.68,.095,3.23,0xbb8e92);
   if(abs(x)>17&&abs(abs(x)-316)>17)cube(g,x,-2.14,d*1.17,14,.074,.63,0xffda73);
   for(let i=0;i<5;i++){
    let z=64+r()*4,a=x+i*4.51-10;
    r();r();r();
    if(i===1&&j%3===1)cyl(g,a,.53,d*z,.051,1.06,0x397a4a,5);
    if(i===1&&j%3===1)flowerStreet18(g,a,1.12,d*z,.59,r)
   }
   yield
  }
  for(let i=-5;i<=5;i++){
   const x=i*76,z=65*d;
   const h=i%2?rose:0x1aa399;
   // Wide open bench seats. The slats above cast the shaded play-dead cue.
   for(let a of [-1,1])for(let b of [-1,1]){
    cube(g,x+a*10.6,3.27,z+b*3.81,1.26,6.54,1.25,plum);B(x+a*10.6,3.27,z+b*3.81,1.26,6.54,1.25)
   }
   for(let j=-2;j<=2;j++)panel25(g,11,x,6.58,z+2.11*j,26,.86,2.01,h);
   B(x,6.58,z,26,.86,10.5);
   for(let a of [-1,1]){
    cube(g,x+a*10.6,9,z-4.53*d,1.03,6.2,1.1,plum);
    for(let u of [9,11.3])oval17(g,x+a*10.6,u,z-5.14*d,.27,.27,.32,honey,true)
   }
   for(let u of [9,11.3])panel25(g,11,x,u,z-4.53*d,25.9,2.01,1.04,h);
   B(x,9.61,z-4.53*d,25.9,5.25,1.04);
   yShade11(g,x,.12,z,38,18,.83);yShade11(g,x,.13,z,27,13,.66);yield
  }
  for(let x of [-352,-197, -114,114,197,352]){
   let z=d*93;
   cyl(g,x,16,z,.62,32,0x385567,9);B(x,17,z,1.6,34,1.6);
   cyl(g,x,2,z,1.05,4,0x385567,9,1.69);
   for(let y of [5,25,31])cyl(g,x,y,z,1.05,.65,honey,10);
   oval17(g,x,34,z,2.76,3.14,2.76,flat(0xffecb0));cyl(g,x,36.93,z,.72,2,plum,8,3.26);
   flowerStreet18(g,x,24,z-d*1.17,2.03,r);yield
  }
  for(let x of [-350,-273,-44,44,273,350])for(let j=0;j<7;j++){
   const h=-2.14+(j+1)*.316,z=d*(51.58+j*1.318);
   cube(g,x,h-.22,z,17,.44,1.34,0xffdea9);B(x,h-.34,z,17,.68,1.34)
  }
  for(let j=-7;j<=7;j++){
   let x=j*66;
   elm17(g,x,d*(288+39*r()),.9+r()*.58,j+8,false);
   for(let k=0;k<5;k++)r();
   const col=[0xf5a2c4,0xb69bec,0x93cecc][(j+7)%3];
   cube(g,x,29,371*d,64,58,84,col);
   for(let s of [-1,1])panel25(g,5,x+16*s,68,371*d,42,5,89,0x985479).rotation.z=-s*.58;
   for(let s of [-1,1])for(let k of [0,1]){
    const u=x+s*13,Y=14.26+28.61*k;
    cube(g,u,Y,328.4*d,16.3,19.1,1.56,0xffede1);
    panel25(g,(j+8+k+s)%5===1?13:8,u,Y,327.55*d,14.02,17.36,0,0xffffff,d>0?pi:0);
    cube(g,u,Y,327.3*d,.83,17.51,.59,0xffede1);
    cube(g,u,Y,327.3*d,14.1,.78,.62,0xffede1)
   }
   cube(g,x,28.53,328*d,63.96,1.45,2.7,whiteC);
   yield
  }
  for(let j=-23;j<=23;j++){
   panel25(g,11,20.58*j,10,d*256,20.45,20,1.4,0xf6b287);
   cube(g,20.58*j+9.9,10.7,d*255,2.08,21.4,2.15,whiteC)
  }
  for(let s of [-1,1]){
   panel25(g,11,475*s,8.2,d*176,2,16.4,160,0xe09284);
   for(let i=0;i<7;i++)elm17(g,510*s,d*(115+i*24),.85+r()*.38,i,false);
   yield
  }
 }
 for(let x of [-350,-273,-44,44,273,350])for(let i=-5;i<=5;i++)cube(g,x,-2.153,8.9*i,17,.06,4.75,whiteC);
 for(let i=-4;i<=4;i++){
  cube(g,474,5.2,i*21,2.21,16,20.9,i%2?rose:whiteC);flowerStreet18(g,472,8,i*21,1.73,r);
  // A terrace of homes beyond the promenade prevents a midair grass edge
  // as seen from upstairs and keeps the access road behind the trees.
  if(i===-4){
   cube(g,673,-1.72,0,286,2.95,780,meadow25);
   for(let j=-2;j<=2;j++){
    let z=j*127,H=66-10*(j%2),x=671;
    cube(g,x,H/2,z,88,H,104,[0xf2b77e,0xace1d2,0xe4927b,0xb9a2d2,0xe5bc90][j+2]);
    cube(g,x-44,H-1,z,2.5,2.88,104,whiteC);
    for(let side of [-1,1]){
     panel25(g,5,x,H+8.44,z+26*side,94,3.27,57.7,j%2?0x995450:0x46435e).rotation.x=side*.343;
     for(let k of [0,1]){
      let y=.25*H+k*.478*H;
      cube(g,x-44.28,y,z+26*side,1.24,20.6,19,whiteC);
      panel25(g,j%2&&k===1?13:8,x-45,y,z+26*side,16.42,18.16,0,0xffffff,-pi/2);
      cube(g,x-45.11,y,z+26*side,.55,.96,16.45,whiteC);
      cube(g,x-45.11,y,z+26*side,.61,18.22,.96,whiteC)
     }
    }
   }
  }
  // Behind the barricade the road leads on to a planted promenade.
  // Nothing extends west of the wall at x=475.
  for(let s of [-1,1]){
   const z=i*55+13*s;
   forest25.add(1,i%2?'bloom':'bush',B18(490,0,z),9.5,7.83+2.08*cos(i),14,false);
   if(!((i+4)%2)&&s===1)elm17(g,521,z,.67+.085*sin(i),i+4,false)
  }
 }
 const ground22=[];
 for(let j=0;j<166;j++){
  const x=920*r()-460,z=r()*107-53;
  ground22.push([x,-2.126,z,tau*r(),j%3]);
 }
 courtRoot18.add(yield* batch18(g,false,78));g.clear();yield;
 courtTicks18.push(scatter22(courtRoot18,ground22));
 const falling=new T.InstancedMesh(fallen25(),new T.MeshLambertMaterial({color:0xffbaab,side:T.DoubleSide}),108),m=new T.Object3D();
 falling.frustumCulled=false;courtRoot18.add(falling);
 const air=Array.from({length:108},()=>[130*r(),105*r(),51*r()]);
 courtTicks18.push((dt,t,x,y,z)=>{
   falling.count=[28,62,88,108][detail25()];
   for(let i=0;i<falling.count;i++){
    const [a,b,c]=air[i];
    m.position.set((a+1.8*t+514-x%130)%130+x-65,y+(c+51-2.26*t%51)%51-6,z+(b+210-z%105)%105-52+sin(a+t));
    if(m.position.y<4.8){
     const air22=lift22(m.position.x,m.position.z,t);
     m.position.y+=air22*1.31;m.position.x+=air22*.62*sin(b)
    }
    m.rotation.set(a+sin(t+b),t+b,t*.8);if(abs(m.position.z)>144)m.scale.setScalar(0);else m.scale.set(.39,.085,.23);m.updateMatrix();
    falling.setMatrixAt(i,m.matrix)
   }
   falling.instanceMatrix.needsUpdate=true
 });
 // Stars on the ribbon burst with a pop. A distant impact draws curious feet.
 const floats=[];
 for(let d of [-1,1])for(let x of [-396,-231,-154,-84,83,155,231,396]){
  const z=d*(26+r()*17),p=group(courtRoot18,x,3,z),model=new T.Group(),C=d>0?rose:0x53d9db;
  balloon27(model,0,0,0,2.31,C,5.17,true);p.add(batch(model));
  const b={obj:p,lane17:true,isBug:true,out11:true,center:B18(x,3,z),r:2.44,h:5.5,state:0,alive:true,until:0,hit(){
    if(!b.alive||!isCourt18())return;
    b.alive=p.visible=false;b.until=time+35;b.state=2;
    spark(b.center,19,C,8);sound18('petal.pop');noise18(b.center,2.4);point(70)
  }};
  laneTargets17.push(b);floats.push(b);yield
 }
 courtTicks18.push((dt,t,x,y,z)=>{for(let b of floats){
  if(!b.alive&&t>b.until){b.alive=true;b.state=0}
  const p=b.obj;if(!(p.visible=b.alive&&b.center.distanceToSquared(player)<34969))continue;
  const bounce=lift22(p.position.x,p.position.z,t);
  p.position.y=3+.24*sin(2*t+p.position.x)+bounce*.64;
  p.rotation.z=.12*sin(t+p.position.x)+bounce*.26*Math.sign(p.position.z);
  if(ride&&b.center.distanceToSquared(player)<(ride.i===3?6.7:5.5)**2)b.hit()
 }})
}

// One job at a time. Each job owns the objects registered by its own slices.
// Leaving a street reclaims gameplay state as well as WebGL resources.
const crossing=window.crossing={progress:0,to:null};
const link18=group(scene,6000,0,6000),drivers18=[laneRoot17,courtRoot18,link18],ledger18=[laneWalls17,laneTargets17,pads,flights10,underSpots,stageTiles11],stable18=new WeakSet();
let job18=null,waiting18=false,readyCourt18=false,afterLoad18=null,heldStep18=0;
link18.visible=false;
function resources18(root,fn){
 root.traverse(m=>{if(m.geometry)fn(m.geometry);
 if(m.material)for(let mat of Array.isArray(m.material)?m.material:[m.material]){fn(mat);if(mat.map)fn(mat.map)}})
}
function markSlice18(id,f){
 const old=factory18;factory18=job18?.pool||null;const marks=ledger18.map(a=>a.length);
 try{return f()}finally{factory18=old;
 for(let i=0;i<ledger18.length;i++){let ar=ledger18[i];for(let j=marks[i];j<ar.length;j++)ar[j].zone18=id}
 }
}
function unload18(id){
 forest25.clear(id);
 const root=drivers18[id];root.visible=false;
 const far=link18.getObjectByName(id?'buttercup':'finch');if(far)far.visible=true;
 if(job18?.id===id&&!job18.swapping){job18=null;waiting18=false}
 if(id===0){
   if(street43){
     street43.reset();street43=null;humansReset18()
   }
   built17=false;laneDoors43.length=laneLots17.length=laneSteps17.length=0}
 if(id===1){courtLots18.length=courtTicks18.length=0;readyCourt18=false;humansReset18();tremor22.fx=null;patrol18=null}
 if(id===2){sky17=starfield17=null}
 if(nearby?.zone18===id)nearby=null;
 if(locked?.zone18===id)locked=null;
 function prune(arr){let w=0;for(const o of arr){if(o.zone18!==id)arr[w++]=o;else if(o.sign)o.sign.removeFromParent()}arr.length=w}
 for(const ar of ledger18)prune(ar);
 for(let [k,v] of gloomGrid)if(v.some(o=>o.zone18===id)){prune(v);if(!v.length)gloomGrid.delete(k)}
 const free=new Set();
 root.traverse(o=>{if(o.isInstancedMesh)o.dispose()});resources18(root,o=>{if(!stable18.has(o))free.add(o)});
 for(let i=0;i<drivers18.length;i++)if(i!==id)resources18(drivers18[i],o=>free.delete(o));
 for(let r of free)r.dispose();
 root.clear();
 for(let k=paint.length-1;k>=0;k--){const o=paint[k];if(o.position.x>5000&&+(o.position.x>6570)===id){o.removeFromParent();o.material.dispose();paint.splice(k,1)}}
}
function endStreet18(){
 if(home26?.bell39)home26.bell39.detach();
 home26=null;delete stats.residence26;
 job18=afterLoad18=null;waiting18=false;
 for(let id of [0,1,2])unload18(id);
 origin48=0;roadPin18=0;clearPass18();court18=false;courtPin18='';courtPick18=-1;
 if($('mailRide18'))$('mailRide18').hidden=true
}
function clearPass18(){
 crossing.progress=0;crossing.to=null;
 if($('cross18'))$('cross18').hidden=true
}
function* roads18(to,p){

 if(to)yield* cookCourt18(p);else{yield* growLane17();yield* forest25.warmLane29()}
}
// Register merged geometry only after every group belongs to its final street.
// A frame between generator yields must never cache the detached local bounds.
function publishStreet19(id){
 const root=drivers18[id];
 root.updateWorldMatrix(true,true);
 root.traverse(m=>{
  if(m.userData.streetTile19){
   tileBounds19(m);m.zone18=id;stageTiles11.push(m)
  }else if(m.zone18===id&&m.isMesh&&m.userData.bounds11)tileBounds19(m)
 });
 root.visible=true
}
function delivery19(n){
 const panel=$('delivery19'),track=panel.lastElementChild;
 if(track.getAttribute('aria-valuenow')===String(n))return;
 panel.firstElementChild.textContent=n===100?'Ready!':'Loading';
 track.setAttribute('aria-valuenow',String(n));
 track.firstElementChild.style.transform='scaleX('+(n/100)+')'
}
// Schedule short building tasks independently of screen refresh. A slow
// compositor must not force an entire display frame between every two slices.
const buildQueue19=new MessageChannel();
let loadSerial19=0;
buildQueue19.port1.onmessage=({data})=>{if(job18?.serial===data)work18(job18)};
function queueBuild19(j){
 if(document.hidden)requestAnimationFrame(()=>work18(j));
 else buildQueue19.port2.postMessage(j.serial)
}
function startLoad18(to,intro=false,visit=null,walk=false){if(mayhem56&&match56.ready)return;
 if(job18||waiting18)return;
 const j=job18={serial:++loadSerial19,id:+to,to,intro,visit,walk,leaving:!!home26,slices:0,worst:0};
 waiting18=true;
 $('cross18').hidden=true;
 $('mailRide18').querySelector('.ticket18 small').textContent=visit?'✦   VISITING   ✦':'✦   SPECIAL DELIVERY   ✦';
 $('delivery19').lastElementChild.setAttribute('aria-label',visit?'Loading house':'Loading neighborhood');
 $('postDest18').textContent=visit?visit.name:to?'Buttercup Court':'Finch Lane';
 $('parcel18').innerHTML='<img alt="" src="'+portraits[id65(crewIndex,crewSkin)]+'">';
 delivery19(0);$('mailRide18').hidden=false;transit48(j);
 // Paint a fully opaque cover before releasing the source geometry.
 const build=()=>requestAnimationFrame(()=>requestAnimationFrame(()=>{
  if(j!==job18)return;
  if(j.leaving||visit){
    if(home26?.bell39)home26.bell39.detach();
    j.swapping=true;
    for(let id of [0,1,2])unload18(id);
    j.swapping=false;home26=null;court18=false;
    camera.near=visit?.keep50?.135:visit?.41:.225;camera.far=visit?610:1350;camera.updateProjectionMatrix();
    if(visit){
     if(visit.castle50)resources18(scene,o=>stable18.add(o));let h=home26=initResidence26(visit);
     j.pool={shapes:new Map()};j.link=null;j.gen=bakeHome26(h);delivery19(5);work18(j);return
    }
  }
  if(!sky17)resources18(scene,o=>stable18.add(o));
  if(!intro)unload18(+!to);
  if(to){if(!stats.plan18)stats.seed18=2807;j.plan=stats.plan18||plan18()}
  j.pool={shapes:new Map()};j.link=sky17?null:linkRoad18();j.gen=roads18(to,j.plan);
  delivery19(j.link?4:10);
  work18(j)
 }));
 if(j.cover)j.cover.then(build);else build()
}
function work18(j){
 if(!j||j!==job18||j.ready||!j.gen)return;
 let t=performance.now(),end=t+6.1,finished=false;
 if(j.link){
  markSlice18(2,()=>{do{if(j.link.next().done){j.link=null;break}}while(performance.now()<end)});
  if(!j.link){publishStreet19(2);delivery19(10)}
  queueBuild19(j);return
 }
 markSlice18(j.id,()=>{do{if(j.gen.next().done){finished=true;break}}while(performance.now()<end)});
 j.worst=max(j.worst,performance.now()-t);j.slices++;
 if(!finished){
  // One street, six lots and the arrival frame. Court slots are built out of order.
  const lots=j.to?courtLots18:laneLots17;
  if(j.visit)delivery19(Math.min(89,6+4*home26.parts.length+(home26.baked||0)*5));
  else if(lots.length)delivery19(20+11*lots.filter(l=>l.root.children.length>1).length);
  queueBuild19(j);return
 }
 j.pool=j.gen=null;j.ready=true;
 publishStreet19(j.id);
 if(j.to)readyCourt18=true;
 const far=link18.getObjectByName(j.to?'buttercup':'finch');if(far)far.visible=false;
 delivery19(90);
 requestAnimationFrame(()=>commit18(j))
}
function commit18(j){
 hideCue47();
 if(j!==job18)return;
 const prev=court18;porchRoute26=0;
 court18=j.to;
 if(j.to&&j.plan)stats.plan18=j.plan;
 if(!j.intro){
  roadPin18=0;route17=-1;tracking=false;pick17=courtPick18=-1;courtPin18='';
  if(!prev&&court18){stats.courtSeen18=1}
  else if(prev)stats.lives18=3
 }
 if(j.visit){
   stats.residence26=home26.num;
   const foot=home26.from?home26.side:[...home26.spawn];
   if(!home26.from&&!home26.court&&stats.out43?.[home26.num]&&humansMode18()!=='off'){
     const q=stats.out43[home26.num];
     if(q.exit||q.entry||q.away&&q.age>q.span-8){
        foot[0]=home26.num===25?-5.27:5.27;foot[2]=103
     }
   }
   if(stats.company44?.host===home26.num&&!home26.from&&stats.company44.phase!=='prepare'){
     foot[0]=home26.num===25?-10:10;foot[2]=99;
   }
   if(home26.foot49)foot.splice(0,foot.length,...home26.foot49);
   home26.jump(...foot);if(home26.castle50){pitch=home26.keep50?-.11:.066;lookTime=6}
   hero.visible=true;
   stats.onCourt18=home26.court;
 }else{delete stats.residence26;stats.onCourt18=court18}
 clearPass18();origin48=j.walk?player.x-6000:0;
 enterAt8=time;humanGrace18(4);
 let after=afterLoad18;afterLoad18=null;
 if(after)after();
 if(!ride&&(j.intro||after)){
  hero.visible=true;hero.position.copy(player);hero.rotation.set(0,-playerAngle,0);
  hero.userData.pose(time,0,false,0,weapon,false,false,0,0,0)
 }
 streetTick19(.001);frameLane17(0);cameraStep(.02,true);contact();locked=null;uiStep();state18();
 // Submit a real view (including materials and textures) under the loading screen.
 cullRooms11();renderer.render(scene, camera);
 delivery19(96);
 const gl=renderer.getContext();
 let sync=gl.fenceSync?.(gl.SYNC_GPU_COMMANDS_COMPLETE,0);
 if(sync)gl.flush();
 function reveal(){
  if(j!==job18){if(sync)gl.deleteSync(sync);return}
  if(sync){
   const result=gl.clientWaitSync(sync,0,0);
   if(result===gl.TIMEOUT_EXPIRED){requestAnimationFrame(reveal);return}
   gl.deleteSync(sync);sync=null
  }
  if(gl.isContextLost()){requestAnimationFrame(reveal);return}
  delivery19(100);
  requestAnimationFrame(()=>{
   if(j!==job18)return;
   // Repaint for any resize or rotation while the first frame was in flight.
   cameraStep(.01,true);cullRooms11();renderer.render(scene, camera);
   const show=()=>{
     if(j!==job18)return;
     save();lastFrame=performance.now();job18=null;waiting18=false;
     $('mailRide18').hidden=true;
     if(!j.intro){sound18('street.arrive');beat(j.to?'buttercup.arrive':'finch.return')}
   };
   if(j.cover)$('mailRide18').animate([{opacity:1},{opacity:0}],{duration:190,easing:'ease-in-out'}).finished.then(show,show);
   else show()
  })
 }
 requestAnimationFrame(reveal)
}
// Warning progresses with the player's feet. Behind the cover we keep the same
// XYZ, look and velocity. The two approaches overlap for a few metres, so the
// return journey starts at the furthest point reached after arriving.
let origin48=0;
const end48=to=>to?593:547;
function crest48(east){
 return '<svg viewBox="0 0 36 36" aria-hidden="true">'+(east?
  '<g fill="#ffca08">'+[0,72,144,216,288].map(a=>'<ellipse cx="18" cy="10" rx="5.2" ry="6" transform="rotate('+a+' 18 18)"/>').join('')+'</g><circle cx="18" cy="18" r="4.9" fill="#fff1d6"/><circle cx="18" cy="18" r="2.6" fill="#ff8648"/>':
  '<path fill="#ffca08" d="M16 20L3 13l2 8 9 5zM26 12l7 3-7 2z"/><ellipse fill="#fff1d6" cx="18" cy="21" rx="11" ry="7" transform="rotate(-16 18 21)"/><circle fill="#ffca08" cx="23" cy="14" r="6"/><circle fill="#101d3b" cx="25" cy="13" r="1.4"/><ellipse fill="#38aba4" cx="15" cy="21" rx="6.5" ry="3.4" transform="rotate(14 15 21)"/>')+'</svg>'
}
function pass18(){if(mayhem56){player.x=min(player.x,6482);return}
 if(waiting18||home26)return;
 const x=player.x-6000,to=!court18;
 const edge=to?493:647;
 if(!origin48)origin48=edge;
 origin48=to?max(edge,min(origin48,x)):min(edge,max(origin48,x));
 const a=(x-origin48)/(end48(to)-origin48);
 if(a<=0){if(crossing.to)clearPass18();return}
 const node=$('cross18');
 if(!crossing.to){
  crossing.to=to?'Buttercup Court':'Finch Lane';
  toastTime=0;$('toast').style.opacity=0;
  node.classList.toggle('finch48',!to);node.firstElementChild.innerHTML=crest48(to);
  node.lastElementChild.innerHTML='<small>Entering </small>'+crossing.to;
  node.hidden=false;
 }
 crossing.progress=clamp(a,0,1);
 node.style.setProperty('--ring',Math.round(crossing.progress*360)+'deg');
 if(a>=1)startLoad18(to,false,null,true)
}
function transit48(j){
 const el=$('mailRide18');
 el.classList.toggle('route48',j.walk);
 el.classList.toggle('west48',j.walk&&!j.to);
 el.classList.toggle('dark48',j.walk&&night);
 el.querySelector('.box18').innerHTML=j.walk?crest48(j.to):'✉';
 if(!j.walk)return;
 backdrop48(el);
 el.querySelector('.ticket18 small').textContent=j.to?'FROM FINCH LANE':'FROM BUTTERCUP COURT';
 if(el.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches)
   j.cover=el.animate([{opacity:0},{opacity:1}],{duration:165,easing:'ease-out'}).finished.catch(()=>{});
}
// A scrolling paper cut-out beneath the delivery van. Reuse across crossings.
function backdrop48(el){
 if(el.querySelector('.lane48'))return;
 const houses=[[27,38,0],[106,51,1],[199,40,2],[326,56,0],[419,34,1],[537,47,2]];
 let cut='<path fill="var(--hill)" d="M0 93Q83 28 190 78T386 55Q499 -14 640 93V124H0Z"/>';
 for(let [u,h,j] of houses){
  const w=27+j*3;
  cut+='<g transform="translate('+u+' '+(121-h)+')"><rect x="'+(-w)+'" width="'+(2*w)+'" height="'+h+'" fill="var(--house'+j+')"/><path d="M-19 -5v-23h9v17M-'+(w+5)+' 3L-6 -23h12L'+(w+5)+' 3Z" fill="var(--roof)"/><path d="M-20 9h9v10h-9z M10 9h9v10h-9z M-3 -10h6v7h-6z" fill="var(--pane)"/><rect y="'+(h-20)+'" x="-6" width="12" height="21" rx="4" fill="var(--roof)"/></g>'
 }
 for(let [u,h] of [[69,62],[152,45],[258,76],[282,49],[383,67],[470,44],[492,65],[600,78]]){
  cut+='<g transform="translate('+u+' 121)"><rect fill="var(--roof)" x="-2" y="-38" width="4" height="38"/><ellipse cy="'+(-h*.63)+'" rx="'+h*.297+'" ry="'+h*.535+'" fill="var(--tree)"/><ellipse cy="'+(-h*.83)+'" cx="-5" rx="'+h*.13+'" ry="'+h*.235+'" fill="var(--tip)"/></g>'
 }
 for(let k=0;k<38;k++)cut+='<circle cx="'+(6+k*17)+'" cy="124" r="'+(10+(k*3)%7)+'" fill="var(--hedge)"/>';
 const tile='<svg viewBox="0 0 640 124" preserveAspectRatio="none" aria-hidden="true">'+cut+'</svg>';
 el.insertAdjacentHTML('afterbegin','<div class="stars48"></div><div class="lane48">'+tile.repeat(5)+'</div>');
}
function roadLimit18(){
 if(underMode!==6)return;
 const dx=player.x-6570;
 if(abs(dx)<156){
 const k=clamp((156-abs(dx))/62,0,1),cap=mix(128,71.5,k*k*(3-2*k));
 vel.x=clamp(vel.x,-cap,cap);
 if(abs(dx)<94&&abs(player.z-6000)>94)player.z=6000+Math.sign(player.z-6000)*93.8
 }
}
const peach18=new T.Color(0xffdcc7),mauve18=new T.Color(0x543c70),blush18=new T.Color(0xffbec8);
function paintSky18(dark){
 const p=clamp((player.x-6476)/188,0,1),f=p*p*(3-2*p);
 if(sky17)sky17.material.uniforms.cream.value=f;
 scene.fog.color.lerp(light46.tint.copy(peach18).lerp(mauve18,light46.night.value),f);scene.fog.density+=.00014*f+.00197*(.5+.5*cos(pi*min(1,abs(player.x-6570)/170)));
 sky.groundColor.lerp(blush18,.44*f);fill.color.lerp(blush18,.55*f)
}

// A two-row curio cabinet behind the sofa at No. 27.
const shelfSlots18=[];
function installShelf18(){
 if(race13)return;
 const root=group(houseGroups.west,-99,-48,222.2),cab=new T.Group();
 const cream=0xffebbb,gold=0xffc627,rose=0xfa6b74,blueC=0x30bbdb,oak=0xb6603e,nightC=0x233759;
 const casePart=(x,y,z,w,h,d,c)=>roundBox(cab,x,y,z,w,h,d,c,.156);
 casePart(0,6,2.61,42,12,.55,0x673b49);
 for(let x of [-20.6,20.6])casePart(x,6,0,.78,12,5.66,oak);
 for(let y of [.47,6.02,11.62]){casePart(0,y,0,42.2,.78,5.85,oak);casePart(0,y,-2.91,42,.19,.15,gold)}
 for(let i=0;i<2;i++){
  casePart(0,3.25+5.53*i,2.21,40.26,4.68,.42,i?0x235571:0x694463);
  for(let x of [-19.78,19.78])casePart(x,3.25+5.53*i,2.12,.08,4.64,.63,gold);
  for(let x of [-18,-12,-6,0,6,12,18])casePart(x,5.54+i*5.55,.15,2.16,.24,.46,flat(cream))
 }
 const stories=[
  ['Patch','truck','Flick lit the bike lamp. Patch never rode alone again.'],
  ['Pipit','bird','Five letters went up. Six golden wings came down.'],
  ['Pearl','snail','Dew drops. A feather. Then two voices in the greenhouse.'],
  ['Maisie','pilot','The mail plane found north, and a friend.'],
  ['Iris','owl','Right after the credits, somebody in the picture waved.'],
  ['Caper','kite','We ran together until the string tugged at the sky.'],
  ['Velvet','bunny','It chipped when the glass broke. My favorite cup.'],
  ['Axle','train','Pip kept the lid. I kept my promise.'],
  ['June','bird','The golden bird still remembers her footsteps.']
 ];
 // Put the two rows on alternating columns so even the tallest visitor
 // can reach the upper row from the floor without a precision jump.
 for(let i=0;i<9;i++){
   const top=i<6,x=top?16.5-6.6*i:13.2-13.2*(i-6),y=top?8.82:3.27,slot=group(root,x,y,-.53),g=new T.Group();
   const [name,face,line]=stories[i];
   let R=(a,b,c,r,w,color)=>cyl(g,a,b,c,r,w,color,20).rotateX(pi/2);
   if(!i){cube(g,0,0,0,2.63,2.01,1.42,rose);R(0,0,-.72,1.09,.26,cream);R(0,0,-.89,.8,.31,gold);cube(g,0,1.34,0,.65,.85,.4,nightC)}
   else if(i===1){cube(g,0,0,0,3.35,2.34,.4,cream);for(let k of [-1,1])cube(g,k*.76,.42,-.24,1.93,.15,.13,oak).rotation.z=k*.54;starStamp(g,0,-.18,-.38,.71,rose)}
   else if(i===2){for(let j=0;j<6;j++){let a=j*tau/6;ball(g,sin(a)*1.03,cos(a)*1.03,0,.71,0xff86bc)}ball(g,0,0,-.48,.85,gold)}
   else if(i===3){R(0,0,0,1.76,.55,gold);R(0,0,-.32,1.41,.27,blueC);for(let s of [-1,1])cube(g,0,s*.56,-.48,.42,1.12,.22,s<0?rose:cream).rotation.z=-.19}
   else if(i===4||i===7){R(0,0,0,1.81,.65,i===4?0xcbdde8:rose);R(0,0,-.41,1.49,.19,i===4?nightC:gold);for(let k=0;k<6;k++){let a=k*pi/3;R(1*sin(a),cos(a),-.53,.38,.11,i===4?0x9cb3cc:rose)}R(0,0,-.62,.35,.21,cream)}
   else if(i===5){cube(g,0,.05,0,2.3,2.3,.23,rose).rotation.z=pi/4;cube(g,0,.07,-.16,.17,3.25,.22,cream);cube(g,0,.07,-.16,3.25,.17,.22,gold)}
   else if(i===6){cyl(g,0,-.21,0,1.56,2.1,0xffbbcf,20,1.03);ring(g,1.38,-.1,0,.7,.22,gold);cyl(g,0,.91,0,1.56,.14,cream,20);cyl(g,0,1.01,0,1.39,.14,oak,20);cube(g,-.56,.77,-1.41,.59,.64,.32,0x694463).rotation.z=.67;starStamp(g,0,-.45,-1.42,.47,cream)}
   else{cube(g,0,-.88,0,3.44,1.54,2.4,blueC);ball(g,0,.45,0,1.02,gold);ball(g,-.57,1.09,0,.61,gold);ball(g,-.85,1.18,-.44,.16,nightC);starStamp(g,0,-.89,-1.26,.56,cream)}
   const obj=batch(g),ghost=obj.clone(),mist=new T.MeshBasicMaterial({transparent:true,depthWrite:false,color:0xfff5dc,opacity:.17});
   ghost.traverse(o=>{if(o.isMesh)o.material=mist});
   slot.add(obj,ghost);
   const point=V(-99+x,-46.5,218.6);
   let item=spare8(point,'Remember '+name,()=>{
    if(!obj.visible)return;
    sound18('memory.shelf');spark(V(-99+x,-48+y,220),27,0xffca08,5);wave(point,gold,4);
    talk16(name,line,{face,remember:false});
    if(i===6||i===7)document.querySelector('.med16').innerHTML=motif18(face)
   },0,4.32,'quiet18/shelf/'+i);
   shelfSlots18.push({obj,ghost,item})
 }
 root.add(batch(cab));refreshShelf18()
}
function refreshShelf18(){
 shelfSlots18.forEach(({obj,ghost,item},i)=>{
  const got=i<6?won17(i):won18(['tea','train','secret'][i-6]);
  obj.visible=got;ghost.visible=!got;item.range=got?4.38:0
 })
}

const place=window.place={neighborhood:'Finch Lane',type:'house',mood:'cozy',indoors:true,night:false,resident:null,humansAllowed:false};
window.human=human;window.beat=beat;
const cards18=[
 ['A smile of her own','Why is one face different in Buttercup Court?','won18tea',1],
 ['The missing wheel','Get the mail moving without leaving anyone behind.','won18train',1],
 ['The last petal','Something small is singing behind a rainbow.','won18secret',1]
];
missions.splice(missions.length-challenges.length,0,...cards18);
let showPoints18=0,lastScore18=-1,roadPin18=0;
const courtCount18=()=>Number(won18('tea'))+Number(won18('train'));
function init18(){
 document.body.classList.toggle('storyPoints18',story13);lastScore18=chaos;
 if(stats.plan18){try{if(!check18(stats.plan18))throw Error()}catch{delete stats.plan18;delete stats.courtSeen18;delete stats.onCourt18}}
 auditBag18();
 document.body.insertAdjacentHTML('beforeend','<div id="cross18" hidden><i></i><b></b></div><div id="mailRide18" hidden role="dialog" aria-labelledby="postDest18"><div class="ticket18"><small>✦ &nbsp; SPECIAL DELIVERY &nbsp; ✦</small><strong id="postDest18">Finch Lane</strong><div id="delivery19"><span>Loading</span><i role="progressbar" aria-label="Loading neighborhood" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><b></b></i></div></div><div id="van18"><div id="parcel18"></div><div class="box18">✉</div><i></i><i></i></div><div class="postBtns18"><button id="wig18">↔ Wiggle</button><button id="horn18">♪ Honk</button></div></div>');
 const shake=(e,k)=>{e.preventDefault();e.stopPropagation();const o=$('van18');o.className='';void o.offsetWidth;o.className=k?'beep18':'wag18';if(k){audioInit();sound18('truck.horn')}};
 $('wig18').onpointerdown=e=>shake(e,false);$('horn18').onpointerdown=e=>shake(e,true);
 addEventListener('keydown',e=>{if(waiting18&&!e.repeat&&['KeyH','Space','ArrowLeft','ArrowRight'].includes(e.code))shake(e,e.code==='KeyH')},true)
}
function auditBag18(){
 if(stats.lives18!==undefined)stats.lives18=clamp(parseInt(stats.lives18)||3,1,3);
 const store=stats.items18??={},list=new Set(pocketIDs16());
 for(const k of Object.keys(kit16))store[k]??='place';
 if(!stats.bonds18)stats.bonds18={};
 const restored={acornPearl17:stats.pearlBloom17||list.has('dewPearl17'),dewPearl17:stats.pearlBloom17,pinPearl17:won17(2),elastic17:stats.lamp25on17,flick17:won17(0),compass17:won17(3)||list.has('north17'),north17:won17(3),kite17:won17(5),tie28:won17(4)||list.has('print28'),print28:won17(4),wheel18:stats.motor18,lid18:stats.lift18,heart18:won18('tea'),tear18:won18('tea')||list.has('heart18')};
 for(const k in restored)if(restored[k]){list.delete(k);store[k]='used'}
 // Backfill v5 records and restore an intact record even if the bag index is missing.
 for(let k of Object.keys(kit16)){
  if(store[k]==='backpack')list.add(k);
  if(list.has(k))store[k]='backpack'
 }
 stats.bag16=[...list];
 if(stats.rabbit18&&!won18('tea')&&!has16('heart18')&&!has16('tear18'))store[store.tear18==='used'?'heart18':'tear18']='resident';
 if(stats.axle18&&store.wheel18==='used'&&!stats.motor18&&!has16('wheel18'))store.wheel18='resident';
 if(stats.lift18&&!stats.motor18&&!has16('wheel18'))store.wheel18='resident';
 for(let k in store)if(!['backpack','place','resident','used'].includes(store[k])&&kit16[k])store[k]='resident'
}
function lostMail18(){
 const id=Object.keys(stats.items18||{}).find(k=>kit16[k]&&stats.items18[k]==='resident'&&!has16(k));if(!id)return false;
 give18(id);sound18('post.found');talk16('Pipit','There you are! This had your name on it.',{face:'bird',item:id});save();return true
}
function state18(){if(mayhem56){trail56();return}
 if(story13){
  if(lastScore18!==chaos){lastScore18=chaos;showPoints18=time+2.65}
  $('score').classList.toggle('earned18',time<showPoints18)
 }
 if(home26){Object.assign(place,{neighborhood:home26.court?'Buttercup Court':'Finch Lane',type:home26.yard50?'yard':'house',indoors:!home26.yard50,night:!!night,mood:human.stage>1?'wild':human.near?'eerie':'cozy',resident:home26.bell39&&!home26.bell39.enabled?null:home26.role,humansAllowed:!!home26.bell39?.enabled&&player.z>=5874});return}
 const out=underMode===6,z=abs(player.z-6000),street=out&&z<96;
 const i=out?indexLane17(player.x-(court18?7140:6000),player.z-6000):0;
 const lot=(court18?courtLots18:laneLots17)[i],role=lot?.extra?.role;
 const inside=out&&z>143&&role!=='park'&&role!=='clock'&&(court18||i!==5);
 place.neighborhood=court18?'Buttercup Court':'Finch Lane';
 place.type=out?player.y< -9?'drain':street?'street':role==='clock'?'landmark':inside?lot?.extra?.kind==='shop'?'shop':'house':'yard':underMode===5?'yard':underMode===3?'drain':'house';
 place.indoors=out?(inside||player.y< -9):underMode!==5;place.night=!!night;
 place.mood=human.stage>1?'wild':human.near?'eerie':court18?won18('tea')?'cozy':'cute':out?'busy':underMode&&underMode!==5?'spooky':'cozy';
 place.resident=out&&!street?lot?.voice||lot?.extra?.voice||null:null;
 place.humansAllowed=out&&(!court18?!!street43&&!onPlot43({x:player.x-6000,y:player.y,z:player.z-6000}):street||z<122)&&!race13
}
function courtHere18(){return indexLane17(player.x-7140,player.z-6000)}
function courtInfo18(role){
 if(role==='secret')role='park';
 const l=courtLots18.find(l=>l.extra.role===role)||courtLots18[courtHere18()];
 if(!l)return {title:'Buttercup Court',text:'Follow the yellow flowers east.',p:L17(665,1,65)};
 const [title,text,x,z,other]=l.hint(),dest=courtLots18.find(l=>l.extra.role===other)||l;
 return {title,text,p:dest.refuge28?dest.refuge28(x,1,z):dest.world(x+dest.extra.u,1,z+dest.extra.v),i:dest.i}
}
function streetHUD18(){
 const pin=roadPin18!==0,full=courtCount18()===2;
 const m=pin?{title:roadPin18>0?'Buttercup Court':'Finch Lane',p:L17(end48(roadPin18>0),.1,(player.z-6000)>0?79:-79)}:courtPin18?courtInfo18(courtPin18):null;
 $('taskName').textContent=m?.title||(full?'Petal Park':'Buttercup Court');
 $('taskNow').textContent=pin?'➜':full?(won18('secret')?'★':'✦'):courtCount18()+'/2';
 $('progress').style.width=(pin?crossing.progress*100:50*courtCount18())+'%';
 return !crossing.to&&m&&player.distanceToSquared(m.p)>18?m.p:null
}
function followCourt18(role){
 if(race13)return;
 if(!isCourt18()){
  if(story13&&!stats.escape13)return denied13('Help Pipit open the bedroom first.');
  if(stats.courtSeen18)return air18(true,()=>followCourt18(role));
  east18();return
 }
 if(role==='secret')role='park';
 roadPin18=0;courtPin18=role;const m=courtInfo18(role);
 toast(m.title,m.text,6,4.3)
}
function east18(){
 if(underMode!==6){
  if(story13&&!stats.walked17){frontMat17();return}
  goLane17()
 }
 roadPin18=court18?-1:1;route17=-1;courtPin18='';
 toast(court18?'Back to Finch Lane':'Buttercup Court',court18?'Go west along the road.':'Head east, past the glasshouse.',6,3.4)
}
function air18(to,after){
 if(race13||waiting18||to&&!stats.courtSeen18)return;
 if(underMode!==6){
  stats.onCourt18=to;goLane17(true);if(!waiting18)return;
  afterLoad18=()=>{if(after)after();airGreeting18()};return
 }
 if(to===court18){if(after)after();return}
 clearPass18();
 afterLoad18=()=>{
  if(to)warp(6707,.15,6079,pi/2);else warp(6000,.17,5819,pi);
  if(after)after();airGreeting18()
 };
 startLoad18(to)
}
function airGreeting18(){
 humanGrace18(5);lookTime=2.7;pitch=.08;spark(player,25,yellow,6);
 sound18('mail.landing');toast('Special delivery',court18?'Buttercup Court':'No. 27',5,2.2)
}
function courtMenu18(){
 const role=courtPin18||(!won18('tea')?'tea':!won18('train')?'train':'park'),m=courtInfo18(role);
 return '<section class="quest13"><small>BUTTERCUP COURT &nbsp; '+courtCount18()+'/2 STORIES &nbsp; '+(won18('secret')?1:0)+'/1 SECRET</small><strong>'+safe16(m.title)+'</strong><p>'+safe16(m.text)+'</p><div><button class="bagButton16" data-act="pocket16">'+draw16('bag')+'Pockets</button><button data-act="gnav6">'+icon('pin')+'Street map</button><button data-act="'+(courtPin18?'courtOff':'courtHint'+role)+'">'+(courtPin18?'Hide route':'Show route')+'</button></div></section>'
}
function courtGuide18(){
 const chosen=courtPick18>=0?courtPick18:courtPin18?courtLots18.findIndex(l=>l.extra.role===courtPin18):courtHere18(),role=courtLots18[chosen]?.extra.role||'tea';
 const m=courtInfo18(role),kind=courtLots18[chosen]?.extra.kind;
 const lot=i=>{
  const l=courtLots18[i],r=l.extra.role,n=r==='park'?'secret':r;
  return '<button class="lot17'+(i===chosen?' picked17':'')+'" data-act="courtPick'+i+'" style="--tint:'+['#ffbed6','#a3f0df','#ffdc99','#dfc6ff'][l.extra.style]+'"><span>'+(l.extra.star?'★':l.num)+'</span>'+(residence26(l.num)?doorMark26():'')+motif18(r)+'<b>'+lotNames18[r]+'</b><em>'+(won18(n)?'✓':'')+'</em></button>'
 };
 const pin='<i class="here17" style="left:'+clamp((player.x-6664)/9.52,1,99)+'%;top:'+clamp((player.z-5744)/5.12,1,99)+'%;transform:translate(-50%,-50%) rotate('+yaw+'rad)">▲</i>';
 const btn=(k,t,c='')=>'<button data-act="'+k+'" class="'+c+'">'+t+'</button>';
 return '<div class="fold17"><div class="map17 courtMap18">'+[0,1,2].map(lot).join('')+'<div class="road17"><b>BUTTERCUP COURT</b></div>'+[3,4,5].map(lot).join('')+pin+'</div><div class="slip17"><small>✓ '+courtCount18()+'/2 stories &nbsp; ✦ '+(+won18('secret'))+'/1 secret</small><strong>'+safe16(m.title)+'</strong><p>'+(kind==='shop'?'<b>Corner shop · </b>':kind==='villa'?'<b>Villa · </b>':kind==='cottage'?'<b>Cottage · </b>':'')+safe16(m.text)+'</p><div class="acts17">'+residenceButton26(chosen+31)+(courtPin18===role?btn('courtOff','Hide route','on17'):btn('courtHint'+role,'Show route','on17'))+btn('laneNight',night?'☀ Daytime':'☾ Nightfall')+btn('courtWalk','← Walk west')+btn('courtAirBack',draw16('plane')+'Finch Lane','fly17')+btn('laneHome','Return home')+'</div></div></div>'
}
function pauseButtons18(e){
 if(race13)return;
 const m=humansMode18(),label=m==='on'?'On':m==='watch'?'Watch only':'Off',head=e.querySelector('.pauseHead');
 if(story13){const logo=head.querySelector('.logo');logo.classList.remove("brand15");logo.removeAttribute('role');logo.removeAttribute('aria-label');logo.innerHTML='<span class="s18">⚡ '+chaos.toLocaleString('en-US')+'</span>';
 }
 head.insertAdjacentHTML('beforeend','<button class="hu18" data-act="courtHumans" aria-label="Humans, '+label+'"><span>Humans</span><b>'+label+'</b></button>');
}
function actions18(a,j){
 if(a.startsWith('task')&&cards18.includes(missions[j])){
  const k=cards18.indexOf(missions[j]);resume();if(!done(missions[j]))followCourt18(['tea','train','park'][k]);return true
 }
 if(!a.startsWith('court'))return false;
 if(a.startsWith('courtRender')){setLook25(+a.slice(11));return true}
 if(a.startsWith('courtQuakes')){
  stats.quakes22=a.slice(11).toLowerCase();clearQuake22();
  for(let button of document.querySelectorAll('.q22 button'))button.setAttribute('aria-pressed',button.dataset.act===a);
  save();sfx('button');return true
 }
 if(a==='courtHumans'){
  const was=humansMode18();stats.humans18=was==='off'?alarm.mode?'on':'watch':was==='on'?'watch':'off';
  humansReset18(stats.humans18==="watch");save();openMenu(6);return true
 }
 if(a.startsWith('courtPick')){courtPick18=j;openMenu(5);return true}
 resume();
 if(a==='courtAir')air18(true);
 else if(a==='courtAirBack')air18(false);
 else if(a==='courtWalk')east18();
 else if(a==='courtOff'){roadPin18=0;courtPin18=''}
 else if(a.startsWith('courtHint'))followCourt18(a.slice(9));
 return true
}

const run13={hits:0,goals:0,combo:0,left:ticket13.duration||180,last:-1};
// Finch Lane uses active play time only. One day takes twenty minutes.
// The same hand also drives the original moon switches and story events.
function hour46(){
 return Number.isFinite(stats.hour46)?stats.hour46:(stats.night14?0:11)
}
function setHour46(hr){
 stats.hour46=(hr%24+24)%24;
 const dark=stats.hour46<6.5||stats.hour46>=19.5;
 stats.night14=dark;
 if(night!==dark){night=dark;makeRoom.setNight?.(night)}
 dirty=true
}
function initClock46(){
 if(race13)stats.hour46=11;
 setHour46(hour46());
 makeRoom.setNight?.(night)
}
function tickClock46(dt){
 if(race13||waiting18||stats.hold46)return;
 const old=stats.hour46,t=stats.hour46=(old+dt/50)%24;
 if((t>=19.5||t<6.5)!==night||Math.floor(old)!==Math.floor(t))setHour46(t)
}
function bedHour46(num){
 const t=hour46();
 return num===25?t>=21||t<6.5:num===26?t>=22||t<5.5:num===28?t>=23||t<7.5:false
}
function nightPost46(){return !race13&&(hour46()>=21||hour46()<6)}
function timeName46(){
 const min=Math.floor(hour46()*60+.000001)%1440,h=Math.floor(min/60);
 return (h%12||12)+':'+String(min%60).padStart(2,'0')+(h<12?' AM':' PM')
}
function canVisit46(){return hour46()>=8.25&&hour46()<16.75}
function evening46(num){
 const t=hour46();
 return t<8||t>=19
}
function paw47(){
 return '<svg viewBox="0 0 48 48" aria-hidden="true" fill="currentColor"><ellipse cx="8" cy="19" rx="5" ry="7" transform="rotate(-29 8 19)"/><ellipse cx="18" cy="11" rx="5" ry="7.5" transform="rotate(-12 18 11)"/><ellipse cx="30" cy="11" rx="5" ry="7.5" transform="rotate(12 30 11)"/><ellipse cx="40" cy="19" rx="5" ry="7" transform="rotate(29 40 19)"/><path d="M24 22c-6 0-8 4-13 9-6 6-2 15 6 12q7-3 14 0c8 3 12-6 6-12-5-5-7-9-13-9"/></svg>'
}
function portrait47(cat){
 const mirrored=s=>'<g>'+s+'</g><g transform="translate(176 0) scale(-1 1)">'+s+'</g>';
 const mask='<path d="M38 49Q86 20 138 47L127 82Q88 97 48 82Z" fill="#14132c" stroke="none"/>';
 const eye=(x,y,r)=>'<g transform="translate('+x+' '+y+')" stroke="none"><ellipse rx="'+r+'" ry="11" fill="#ffb735"/><ellipse rx="'+(cat?2.8:6.6)+'" ry="'+(cat?9.4:9)+'" fill="#160e21"/></g>';
 const face=cat?
 mirrored('<path fill="#282743" d="M36 64L27 10Q27 4 34 6L78 34"/><path stroke="none" fill="#cc7781" d="M40 52L35 17L66 39Z"/>')+
 '<path d="M30 69C26 8 142 4 146 66C152 128 25 126 30 69Z" fill="#343153"/>'+mask+
 mirrored(eye(63,62,9)+'<g stroke="#e6bfa5" stroke-width="2.3"><path d="M57 84L9 76M55 90L6 93M60 95L22 105"/></g><path fill="#fff4db" stroke-width="2.5" d="M88 80C60 66 45 99 76 101Q84 100 88 94"/>')+
 '<path fill="#ff8683" stroke-width="2.5" d="M79 80Q88 76 97 80Q88 96 79 80Z"/><path d="M86 117L57 105Q49 117 56 129ZM90 117L119 105Q127 117 120 129Z" fill="#dc3e55"/><circle cx="88" cy="118" r="10" fill="#f8ae36"/>':
 '<path d="M51 94L52 117Q86 140 124 117L125 94Z" fill="#0fbeb1"/>'+
 mirrored('<path fill="#aa5029" d="M67 32Q19-2 10 81Q8 110 32 106Q60 102 56 40Z"/><path fill="#763222" stroke="none" d="M17 89Q30 97 40 55L50 81Q40 114 17 98Z"/>')+
 '<path d="M39 67C30-6 146-6 137 67L128 91Q88 122 48 91Z" fill="#dc7e36"/><path fill="#402436" stroke="none" d="M41 54Q58 35 88 49Q120 35 135 54L126 84H50Z"/>'+
 mirrored(eye(62,62,10)+'<path d="M54 41L66 38" stroke="#ffe4b2" stroke-width="6"/>')+
 '<path fill="#ffe1ae" d="M88 68C40 63 38 108 75 104L88 101L101 104C138 108 136 63 88 68Z"/><path fill="#ff7f7a" d="M78 100Q88 94 98 100C101 122 75 122 78 100Z"/><path fill="#1a1832" d="M72 76Q88 66 104 76Q104 91 88 93Q72 91 72 76Z"/><path stroke="#fff" stroke-width="4" d="M78 78L85 76"/><circle fill="#ffd046" cx="88" cy="126" r="11"/><path d="M84 122H92L87 130" stroke-width="3"/>';
 return '<svg class="portrait47" viewBox="0 0 176 142" aria-hidden="true"><g fill="none" stroke="#12172f" stroke-width="4.7" stroke-linejoin="round" stroke-linecap="round">'+face+'<g fill="#fff" stroke="none"><circle cx="60" cy="56" r="3.15"/><circle cx="110" cy="56" r="3.15"/></g></g></svg>'
}

function petsPage47(){
 const v=approach47(),mode={Auto:'Pets hunt when Humans is On.',On:'Pets hunt even when the humans leave.',Quiet:'Pets rest. You can still ring Inky’s bell.'}[v];
 function card(cat){
   const won=cat?stats.pawInky47:stats.pawPip47;
   return '<div class="entry47 '+(cat?'inky47':'pip47')+'"><div class="pin47">'+portrait47(cat)+'</div><div><b>'+(cat?'Inky':'Pip')+'<small>'+(cat?'The fireside · No. 28':'By the racetrack · No. 25')+'</small></b><p>'+(won?(cat?'June still checks every reel for tiny tooth marks before a show.':'Bell sewed his ball from the flag that ended race seven.'):(cat?'Wait until she stalks you, then roll the film reel.':'Toss his checkered ball while he’s on your trail.'))+'</p><em class="'+(won?'printed47':'')+'">'+paw47()+(won?'Print earned':'No print yet')+'</em></div></div>'
 }
 $('page').innerHTML='<section class="book47"><h2>Little Monsters <span>'+('Paw prints · '+((+!!stats.pawInky47)+(+!!stats.pawPip47))+' / 2')+'</span></h2><div class="options47">'+['Auto','On','Quiet'].map(x=>'<button data-act="behave47'+x+'" aria-pressed="'+(v===x)+'">'+x+'</button>').join('')+'</div><div class="clue47">'+mode+'</div>'+card(true)+card(false)+'<div class="undo46"><button data-act="watch46">‹ &nbsp; Clock</button><button data-act="play">Play</button></div></section>';
 $('page').scrollTop=0
}

function help46(){
 return '<h3>A Secret Society</h3><p>A piece of mail blew into the flower bed behind the red mailbox at No. 27. Try the roots on the far side. Beneath the street, Pause → Map shows your way through the Underpost. Three other entrances hide inside Bell’s, the aviator’s and Velvet House. Their lookouts play dead around grown-ups.</p><h3>Little Monsters</h3><p>Tap Pause → Clock → Pets to change how the pets play and see your paw prints. Pick Auto to follow the Humans setting, On to play with just pets if Humans is off, or Quiet to explore without pet chases.</p><p>Both pets go exploring, even upstairs. Inky starts by the fireside at No. 28 and watches for movement. Stop before she crouches, then dodge when her tail flicks. Ring her brass bell to call her home. Once she settles, ring again to play tag. Pip leaves his mat by the racing cars at No. 25 to follow scents. Jump onto something and change direction. If he barks, move away before someone checks on him.</p><h3>Finch Lane</h3><p>Rory delivers from 7 AM to 6 PM. Look for his orange jacket near the red mailbox at No. 27. He can hear you while he sorts the letters. The front garden is safe.</p><p>Follow the pennants beyond Finch Park to Buttercup Court. The circle fills as you walk. Turn back before it closes to stay on your street.</p><h3>After Dark</h3><p>Tap the clock in Pause to pick a time or hold the light. A day lasts 20 minutes of play. At night the neighbours finish their visits and go to bed. Watch the little sleep meter. Walk gently, stop if it fills and give them time to settle. Running, landing hard and breaking things can wake them. A resident who hears you will check where the sound came from.</p><p>From 9 PM until 6 AM, look in the clock for a clue to A Pocket Sky. Each delivery stays safe until the next night.</p>'
}
function dial46(t){
 const hand=(d,n,c,r)=>'<path d="M24 25V'+(24-n)+'" stroke="'+c+'" stroke-width="'+r+'" stroke-linecap="round" transform="rotate('+d+' 24 24)"/>';
 return '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" fill="#FFCA08" stroke="#101D3B" stroke-width="3"/><circle cx="24" cy="24" r="17" fill="#fff5df" stroke="#101D3B" stroke-width="2"/><path d="M24 9v3M9 24h3m24 0h3M24 36v3" stroke="#17405b" stroke-width="2.5"/>'+hand(t*30,8,'#101D3B',4)+hand(t*360,13,'#101D3B',2.8)+'<circle cx="24" cy="24" r="2.8" fill="#FF4B54"/></svg>'
}
function watchButton46(e){
 if(race13)return;
 const mark=e.querySelector('.pauseHead .logo');
 mark.outerHTML='<button class="dial46" data-act="watch46" aria-label="Change time, '+timeName46()+'">'+dial46(hour46())+'<span>'+timeName46()+'<small>'+(story13?'⚡ '+chaos.toLocaleString('en-US'):stats.hold46?'Time held':'Set time')+'</small></span></button>'
}
function panorama46(t){
 // Cut-paper silhouettes of four roofs under the same sky as the game.
 const dawn=t<8&&t>=5,day=t>=8&&t<17,late=t>=17&&t<20.5;
 const [a,b,c,d,f]=day?['#2361ba','#42ccee','#ffefa9','#268491','#194a66']:dawn?['#40509d','#ef91a8','#ffdb9e','#764672','#40366b']:late?['#5e398b','#f56d63','#ffd063','#672c5b','#321943']:['#101937','#303583','#916fb4','#292452','#161739'];
 const lit=day?'#5dc2d8':'#ffcf62';
 let lights='',stars='';
 for(let i=0;i<40;i++){
  const x=(i*229+3)%640,y=(i*29)%98,w=i%5?.97:2.1;
  stars+='<path transform="translate('+x+' '+y+') scale('+w+')" fill="#fff7cd" d="M0-2L.5-.5 2 0 .5 .5 0 2-.5 .5-2 0-.5-.5Z"/>'
 }
 function house(x,y,w,h,n){
  let g='<g transform="translate('+x+' '+y+')"><path fill="'+f+'" d="M0 0V'+(-h)+'h'+w+'v'+h+'ZM-7 '+(-h)+'l'+(w/2+7)+' -28L'+(w+7)+' '+(-h)+'Z"/><path fill="'+f+'" d="M9 '+(-h)+'v-24h9v24"/>';
  if(n===28)g+='<path fill="'+f+'" d="M65 0v-68l14-25 14 25V0z"/><circle cx="79" cy="-62" r="6" fill="'+lit+'"/>';
  for(let j=0;j<4;j++){
   const u=10+(j%2)*(w-34),v=-h+5+20*(j>>1);
   g+='<path transform="translate('+u+' '+v+')" fill="'+(j===1&&bedHour46(n)?'#574675':j===3?b:lit)+'" d="M0 0h5v5H0zm7 0h5v5H7zM0 7h5v6H0zm7 0h5v6H7z"/>'
  }
  return g+'</g>'
 }
 for(let i=0;i<7;i++)lights+='<g transform="translate('+(238+59*i)+' '+(148-16*((i*3)%4))+')"><path d="M-3 0v-38h6V0" fill="'+d+'"/><ellipse cy="-32" rx="20" ry="26" fill="'+d+'"/></g>';
 return '<svg class="skyline46" viewBox="0 0 640 151" preserveAspectRatio="xMaxYMid slice" aria-hidden="true"><defs><linearGradient id="d46" x2="0" y2="1"><stop stop-color="'+a+'"/><stop offset=".66" stop-color="'+b+'"/><stop offset="1" stop-color="'+c+'"/></linearGradient><linearGradient id="v46"><stop stop-color="#101D3B" stop-opacity=".97"/><stop offset=".58" stop-color="#101D3B" stop-opacity="0"/></linearGradient></defs><path fill="url(#d46)" d="M0 0h640v151H0z"/>'+(day?'':stars)+
 (day||late||dawn?'<circle cx="475" cy="'+(day?45:81)+'" r="24" fill="#fff4bb"/><path d="M286 45q9-9 21 0 8-14 26-6 17-3 19 6Z M524 30q7-9 23-8 13-14 28 1 19 1 22 7Z" fill="#fff" opacity=".6"/>':'<path d="M456 19a25 25 0 1 0 24 36q-33 4-24-36" fill="#FFF1D6"/><path d="M477 21v15m-7-7h14" stroke="#ffdf7b" stroke-width="3" stroke-linecap="round"/>')+
 '<path d="M0 118Q80 41 240 90T450 104Q560 55 660 78V151H0Z" fill="'+d+'"/>'+lights+house(289,153,65,49,25)+house(368,153,63,41,26)+house(452,158,62,49,27)+house(531,157,68,53,28)+'<path fill="'+f+'" d="M0 146q81-58 176-19t200 20q120-17 264-5v14H0Z"/><path fill="url(#v46)" d="M0 0h640v151H0z"/></svg>'
}
function renderWatch46(){
 const h=hour46(),stamp=stats.post46||0,star=icon('star');
 const hint=[
  'Find the loose thread on the mending basket in Bell’s sewing loft.',
  'Look under the typewriter desk in the aviator’s Dispatch office.',
  'Check under the back row in the shadow parlor at Velvet House.',
  'Replay your planetarium under the back row at Velvet House.'
 ][stamp];
 const who=home26?.bell39,person=home26?.num===28?'June':home26?.num===26?'Finch':'Bell';
 const still=who?.enabled&&who.sleep46>0;
 const note=humansMode18()==='watch'?'Watch mode is on. The neighbours go about their day and ignore you.':
 who?.stage?'The clock won’t end a chase. Lose them first.':still&&bedHour46(home26.num)?'Tread lightly. '+person+' can hear you in the bedroom.':
 humansMode18()==='off'?'Turn on Humans in Pause to meet the neighbours.':
 !evening46()?'Neighbours visit during the day and head home by night.':
 'Bell sleeps at 9, Finch at 10 and June at 11. Visitors head home first.';
 const choices=[['Dawn',6.25,'#ffc9af'],['Day',12,'#93ebff'],['Dusk',18.75,'#ffab71'],['Midnight',0,'#cabaff']];
 const select=h<5||h>=20.5?3:h<8?0:h>=17?2:1;
 $('page').innerHTML='<div class="watch46"><div class="pan46">'+panorama46(h)+'<button class="openpets47" data-act="pets47">'+paw47()+'Pets</button><div class="now46"><b>AFTER DARK</b><span>'+timeName46()+'</span></div></div>'+
 '<div class="when46">'+choices.map(([what,v,color],i)=>'<button data-act="hours46-'+i+'" aria-pressed="'+(select===i)+'" style="--swatch:'+color+'">'+dial46(v)+what+'</button>').join('')+'</div>'+
 '<div class="day46"><button role="switch" aria-checked="'+!!stats.hold46+'" data-act="pin46"><i></i>Hold time</button><span>'+note+'</span></div>'+
 '<div class="post46">'+star+'<div><b>A Pocket Sky <em>'+stamp+' / 3</em><small>9 PM – 6 AM</small></b><span>'+hint+'</span></div></div>'+
 '<div class="undo46"><button data-act="back46">‹ &nbsp; Pause</button><button data-act="play">Play</button></div></div>';
 $('page').scrollTop=0
}
function watchAction46(a){
 if(race13)return false;
 if(a==='back46'){openMenu(6);return true}
 if(a==='pets47'){petsPage47();return true}
 if(a.startsWith('behave47')){stats.petMode47=a.slice(8);save();sfx('button');petsPage47();return true}
 if(a==='watch46'){renderWatch46();return true}
 if(a==='pin46')stats.hold46=!stats.hold46;
 else if(a.startsWith('hours46-'))setHour46([6.25,12,18.75,0][Number(a.slice(8))]);
 else return false;
 save();sfx('button');renderWatch46();return true
}

function clockDisplay13(){
 const s=Math.max(0,Math.ceil(run13.left));
 if(s===run13.last)return;
 run13.last=s;
 $('clock13').textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
 if(ticket13.best)$('runbar13').lastChild.textContent=chaos>ticket13.best?'NEW BEST!':'BEST '+ticket13.best.toLocaleString('en-US');
 $('runbar13').classList.toggle('last13',s<=10);
 if(s<=10&&s>0)sfx('button')
}
function initSpeed13(){initRace56();
 const el=document.createElement('div');el.id='runbar13';
 el.innerHTML='<span id="clock13"></span><small>TIME LEFT</small>';
 $('hud').appendChild(el);clockDisplay13()
}
function tickSpeed13(now){
 const elapsed=max(0,now-lastFrame)*.001;
 run13.left-=elapsed;
 if(comboTime>0){comboTime=max(0,comboTime-elapsed);if(!comboTime)combo=0}
 chainUI57();
 run13.combo=max(combo,run13.combo);
 clockDisplay13();if(run13.left>0)return false;
 ended13=paused=true;clearInput();
 settle56();
 return true
}

$('dismiss13').onclick=closeStoryPanel13;
symbols.claw='<path d="M7 20q-3-3 1-7l3-3q1-1 3 1l4 4q3 5-1 6l-4-1zM3 11Q2 6 5 5q2 0 2 5zm7-4q0-6 2-6t2 6zm7 3q0-5 2-5 3 1 2 6z" fill="#83d957"/>';
symbols.tail='<path d="M3 6q17-1 18 7 1 9-17 7 20-5-1-6z" fill="#ade74c"/><path d="m6 5 2-3 2 3m3 1 3-3 1 5M2 17h5"/>';
symbols.roar='<path d="M3 8q0-5 6-5h5l2 5-10 2 9 4-2 5H3z" fill="var(--tm-cream)"/><path d="M20 6q4 6-1 12M18 10l-.2 3M7 6h1"/>';
symbols.lock='<rect fill="var(--tm-star)" x="4" y="10" width="16" height="12" rx="3"/><path d="M7 10V7a5 5 0 0110 0v3m-5 5v2"/>';
symbols.home='<path d="m2 11 10-9 10 9-2 1v9h-6v-7h-4v7H4v-9z" fill="var(--tm-star)"/>';
let currentPin13=null;
const claw13=icon('claw');
function initUI13(){
 initPocket16();
 const b=document.createElement('button');b.id='roar13';b.className='round';b.hidden=true;b.title='Roar (X)';b.ariaLabel='Roar';b.innerHTML=icon('roar');
 $('pad').appendChild(b);skillButton23('roar13',()=>rexAction13(2))
}
function mountControls13(){
 const mounted=ride?.i===3,r=$('roar13'),b=$('power'),f=$('fire');
 if(!r)return;
 r.hidden=!mounted;$('aim').hidden=$('gun').hidden=mounted;
 document.body.classList.toggle('rexRide13',mounted);
 f.innerHTML=mounted?claw13:icon('fire');f.title=mounted?'Stomp (R)':'Fire (R)';f.ariaLabel=mounted?'Stomp':'Fire';
 b.innerHTML=mounted?icon('tail'):powerIcon(crewIndex);
 b.style.background=mounted?'var(--tm-visor)':['#ffa96d','#ffa1b9','#c59aff','#ffa462','#68e6ff'][crewIndex];
 b.ariaLabel=mounted?'Tail swipe':powers[crewIndex];b.title=b.ariaLabel+' (C)';
 if(!mounted){powerHUD();return}
 $('touchHint').textContent='Paw to stomp · Tail to swipe · Teeth to roar';
 $('tipbar').innerHTML=[['WASD','Run'],['Space','Jump'],['R','Stomp'],['C','Tail swipe'],['X','Roar'],['E','Exit']].map(([k,s])=>'<span><kbd>'+k+'</kbd>'+s+'</span>').join('');
 rexHUD13()
}
function rexHUD13(){
 for(let [i,b] of [[1,$('power')],[2,$('roar13')]]){
  if(!b)continue;let cool=Math.ceil(rexCooldown13(i));b.hidden=false;
  if(cool){b.dataset.cool=cool;b.disabled=true}else{delete b.dataset.cool;b.disabled=false}
 }
}
function followStory13(r=''){
 cancelTrial();tracking13=true;tracking=false;chosen11=null;cellarTarget=-1;route13=r;
 resume();const m=current13();toast(m.title,(stats.compass14&&m.hint)||m.text,4,5)
}
function storyHUD13(){
 const q=garage13;
 if(q.running||!stats.escape13||tracking13&&!active&&!tracking&&!mailRun&&!chosen11&&cellarTarget<0){
  const m=q.running?garageHint13(2):current13(),ch=chapterNum13();
  $('taskName').textContent=q.running?'Bolt run · '+q.n+'/7':m.title;
  $('taskNow').textContent=q.running?Math.max(0,Math.ceil(q.until-time))+'s':stats.final13?'★':'Ch. '+ch;
  $('progress').style.width=100*(q.running?q.n/7:!stats.escape13?(m.progress||.02):stats.final13?1:(ch-1)/6)+'%'
 }
 currentPin13=pathTarget13();return currentPin13
}
const ridePlaces13=['Observatory','Upstairs gallery','Music Room','Backyard sandbox','The Stronghold','The Royal Court','Grand Citadel','Bridge repair'];
function blockedGear13(kind,i){
 denied13(kind==='gun'?kitRules13[i][0]:garageHint13(i).text)
}
function trialLimit13(i){
 if(race13)return 'Try time trials in Free Play.';
 if(!story13)return '';
 if(!stats.escape13)return 'Solve June’s bedroom mystery first.';
 let r=({0:0,1:1,6:1,7:0,9:2})[i],g=({2:1,3:1,5:5})[i];
 if(r!=null&&!ownsRide13(r))return 'Unlock '+rides[r].name+' in the '+ridePlaces13[r]+'.';
 if(g!=null&&!ownsGun13(g))return 'Unlock '+guns[g][0]+' first. '+kitRules13[g][0]+'.';
 return ''
}
function decorateMenu13(i,e){
 if(i===3&&!race13)e.insertAdjacentHTML('afterbegin',help46());
 if(home26&&i===0){e.innerHTML=journal26(home26);return}
 if(i===3)e.insertAdjacentHTML('afterbegin',option25());
 $('reset').hidden=race13||story13&&!stats.escape13;
 $('home').textContent=underMode===6?'Return home':story13&&!stats.escape13?'Bedroom':'Spawn';
 if(i===6){
  if(underMode===6)e.querySelector('.miniMedal').outerHTML='<button class="miniMedal toHome17" data-act="laneHome">'+draw16('house17')+' Return home</button>';
  const b=e.querySelector('.sound');b.classList.remove('sound');b.dataset.act='title13';
  b.innerHTML=icon('home')+(race13?'Quit':gameMode13==='roam'?'Leave':'Save & quit');b.title='Return to title';pauseButtons18(e);watchButton46(e);save()
 }
 if(i===3){
  if(!race13)e.insertAdjacentHTML('afterbegin',quakePanel22()+'<h3>Attack chains</h3><p>Hold Fire (R) or tap in rhythm. Kage cuts both ways, then spins to hit all around. Rags alternates a mallet slam with a sweep. Astro twists every other Starburst shot. Pause between attacks to start over.</p><h3>Buttercup Court</h3><p>Go east past the glasshouse on Finch Lane. Use the map to fly back after visiting. Look for a sad face or a stopped train. Shoot cracked objects and follow the pictures. Visit the shelf behind the living room couch to see your souvenirs.</p><h3>Humans</h3><p>Yellow means curious. Orange means run! A purple eye follows a search. They can kneel to look under benches and flower stands. Hold Freeze (Z) to play dead before a hand reaches out. Slip away while they look elsewhere or pop a distant balloon. If picked up, tap Wiggle five times (Z or Space). In Buttercup Court, three misses send you to the street entrance. Your items are safe. Finish a story to regain a heart. Switch Humans in Pause. Peaceful play keeps humans from chasing.</p><h3>Someone’s Home · No. 25</h3><p>Follow the footsteps. The pointer shows where Mrs Bell is. A yellow eye means stop and hold Freeze (Z). If she sees you run, break sight first. Duck into a tipped basket or slip through a toy passage. She checks the last place she saw or heard you. Shoot a faraway toy to draw her over.</p><p>When the hand appears, dodge sideways before it closes. Tap Wiggle five times if she picks you up. Missed it? Pop the clasp inside her mending box. You keep your things. In Free Play tap Humans in Pause to turn visits on. Watch only lets you study her routine.</p><h3>Hide &amp; Seek · Bell’s cupboards</h3><p>Look for the slats and brass pulls. Tap Hide (E) to slip inside. A sprint makes the shutter clatter. Hold Freeze (Z) if she looks inside. If she saw you go in, dodge to the side before her hand reaches in.</p><p>Tap Peek (G) to watch through the slats and Slip out (E) to escape. You can also open or shut the front by hand with G. A shot against a shutter, or a cupboard left open in her path, can lure her into checking the wrong one.</p><h3>Second Look · No. 26</h3><p>Finch listens for footsteps. If he raises his hand to his ear, stop or give him another sound to follow. Lose him around a corner, then double back. Wait for him to walk away twice. His binoculars see farther, through a narrower view.</p><p>Wind the crossing bell beside the model train in Dispatch. You have four seconds to leave before it rings. The brass pulls on his lockers work like Bell’s shutters. Dodge sideways if he saw you go in. If he catches you, wiggle five times or flip the latch in Lost Property.</p><h3>Company · Two sets of footsteps</h3><p>Listen at the front door. Finch visits Bell at 25. Bell visits June at 28. June visits Finch at 26. The double arrow points to the second person. If one spots you, the other can cut across your path. Break sight with both, then hold Freeze. You can always run home to 27.</p><h3>Out and About · Finch Lane</h3><p>Watch for a front door opening. Mrs Bell takes the Gazette down the walk. Captain Finch checks the post and the sky. June Marlow folds old tickets into birds. They keep different hours. If you slip inside while someone is out, listen for the key coming back.</p><p>Press Freeze (Z) before they spot you. Break their view if they chase. Dodge the reaching hand or wiggle five times. Your own front garden at No. 27 is safe. To watch in peace, set Humans to Watch only in Pause.</p><h3>Still Frame · No. 28</h3><p>June Marlow still counts the seats at Velvet House. When her light stops on you, hold Freeze (Z). Stay still until her finger drops and the bar runs out. If she starts running, break her view first. Duck into a cabinet with a brass pull. If she saw you slip in, dodge her hand and freeze.</p><p>Try the three sound trays in the Storm workshop. The red plunger sends a pair of boots back along your route. June can follow those footsteps while you slip away. The clapper in the hall works too. If you get caught, wiggle five times or lift the latch in Film returns.</p><h3>Finch Lane</h3><p>Leave through the double front doors downstairs. On the street, tap the map to find a neighbor or go home. Push beyond the stick ring to sprint, or hold Shift. You can summon your unlocked rides here too.</p><h3>Rumble the T-Rex</h3><p>Call Rumble on open ground. Tap the paw to stomp (R), the tail to sweep (C) or the jaws to roar (X). Tap the exit button to hop off.</p>'+
  (story13?'<h3>The Wish Key</h3><p>Tap the star to read June’s journal. Speak to the toys and listen for clues. Your pockets (I) hold things you find and each friend’s latest words. Offer an item when you meet someone who needs it. Turn on Show route for an extra hint and directions. Tap any locked toy to track it. Progress saves automatically. Resume at a nearby checkpoint. Peaceful play lets you solve the lab without a battle.</p>':race13?'<h3>Speed Run</h3><p>Break toys in quick succession to build your multiplier. Every finished goal adds 750 points. The clock stops in menus. Only finished runs count.</p>':''))
 }
 if(i===3){let opt=e.querySelector('.quality25');if(opt)e.prepend(opt)}
 if(i===0&&underMode===6){e.insertAdjacentHTML('afterbegin',laneTaskMenu17())}
 else if(i===0&&story13){
  if(!stats.escape13){
    e.innerHTML='<p>Your pockets keep important items and conversations when you change suits.</p>'
  }
  let m=current13(),ch=chapterNum13();
  e.insertAdjacentHTML('afterbegin','<section class="quest13"><small>'+(route13?'TOY BOX • ON THE HUNT':'CHAPTER '+ch+' / 6 • '+chapter13[ch-1])+'</small><strong>'+m.title+'</strong><p>'+safe16(stats.compass14&&m.hint||m.text)+'</p><div><button class="bagButton16" data-act="pocket16">'+draw16('bag')+'Pockets '+(pocketIDs16().length||'')+'</button><button data-act="follow13">'+icon('pin')+'Follow story</button><button class="read13" data-act="diary13">June’s journal</button><button class="read13" data-act="compass14">'+(stats.compass14?'Hide route':'Show route')+'</button>'+(activity12.held||mailRun?'<button data-act="drop13">Drop delivery</button>':'')+'</div></section>')
 }
 if(i===1)e.querySelector('.grid.three')?.classList.add('garageRow13');
 if(i===5&&story13&&guideTab8===0)e.querySelector('.nav8')?.insertAdjacentHTML('afterend','<div class="mapTip13">Visit a spot to unlock its shortcut. Tap a locked spot for a clue.</div>');
 if(i===1&&story13){
  for(const h of e.querySelectorAll('h3')){
   if(h.textContent==='Shared toy box')h.textContent+=' • '+bitCount(stats.tools13||0)+' / 10';
   if(h.textContent==='Call a ride')h.textContent+=' • '+rides.filter(r=>ownsRide13(r.i)).length+' / '+rides.length
  }
  for(let [kind,arr,owns] of [['gun',guns,ownsGun13],['ride',rides,ownsRide13]])arr.forEach((v,j)=>{
   const b=e.querySelector('[data-act="'+kind+j+'"]');if(!b||owns(j))return;
   b.classList.add('lock13');b.querySelector('svg').outerHTML=icon('lock');
   b.querySelector('small').textContent=kind==='gun'?kitRules13[j][0]:ridePlaces13[j]
  })
 }
 if(i===2||i===5||i===3){
  for(let b of e.querySelectorAll('[data-act]')){
   let a=b.dataset.act,j=Number(a.replace(/\D/g,'')),why=a.startsWith('trial')?trialLimit13(j):!canTravel13(a,j)?lockReason13(a,j):'';
   if(why){
    b.classList.add('lock13');b.title=why;
    if(b.querySelector('small'))b.querySelector('small').textContent=why;
    if(b.querySelector('svg'))b.querySelector('svg').outerHTML=icon('lock');
    else if(b.closest('.hm-stops')&&b.querySelector('i'))b.querySelector('i').outerHTML=icon('lock');
    else if(b.closest('.go8'))b.innerHTML=icon('lock')+b.textContent.replace(/^[☀↓] /,'')
   }
  }
 }
 if(race13){
  for(let b of e.querySelectorAll('[data-act="reset"],[data-act="chill"],[data-act="moon"],[data-act="boost"]'))b.hidden=true;
  if(i===2)e.innerHTML='<h3>Speed Run</h3><p>Choose Missions to track a goal worth 750 bonus points. Separate time trials are available in Free Play.</p>'
 }
}
function menuAction13(a,j){if(mayhem56)return action56(a,j);if(gameMode13==='roam'&&a.startsWith('world55_')){resume();wander55(a.slice(8));return true}
  if(a.startsWith('ride')&&j>=4&&!ownsRide13(j)){resume();toast(rides[j].name,fleetGuide55(j).text,4,4.8);return true}
  if(a.startsWith('ride')&&home26?.keep50){resume();garageMenu50(home26);return true}
  if(watchAction46(a))return true;if(visitAction26(a))return true;if(actions18(a,j))return true;
 if(underMode===6&&a==='home'){resume();toHouse17();return true}
 if(a.startsWith('task')&&laneTask17(missions[j])){resume();seekLaneTask17(missions[j]);return true}
 if(a==='title13'){
   if(!race13)exitToTitle13();
   else{
    openStoryPanel13('<div class="end13"><h2>Quit this run?</h2><p>Only finished runs make the scoreboard.</p><button id="againRun13">Keep playing</button> <button id="quitRun13">Quit run</button></div>');
    $('quitRun13').onclick=exitToTitle13;$('againRun13').onclick=closeStoryPanel13
   }
   return true
 }
 if(a==='compass14'){stats.compass14=!stats.compass14;save();followStory13(stats.compass14?route13:'');return true}
 if(a==='pocket16'){openPocket16();return true}
 if(a==='diary13'){diary13();return true}
 if(a==='follow13'){followStory13();return true}
 if(a==='drop13'){resetRuns12();mailRun=null;followStory13();return true}
 if(race13&&['reset','chill','moon','boost'].includes(a)){resume();return denied13('Use these switches in Free Play.')}
 if(!story13)return false;
 if(a==='home'&&!stats.escape13){resume();warp(1.32,0,26,0);pitch=-.072;return true}
 if(!canTravel13(a,j)){resume();return denied13(lockReason13(a,j))}
 if((a.startsWith('gun')&&!ownsGun13(j))||(a.startsWith('ride')&&!ownsRide13(j))){
   followStory13((a[0]==='g'?'g':'r')+j);return true
 }
 if(stats.escape13&&a.startsWith('task')&&missions[j]?.[2]?.startsWith('rumble')&&!ownsRide13(3)){followStory13('r3');return true}
 if(!stats.escape13&&a.startsWith('task')){followStory13();return true}
 return false
}
window.stop13=()=>{ended13=paused=true;clearInput();audioCtx?.close().catch(()=>{});renderer.dispose();renderer.forceContextLoss?.()}
// The diary is readable in any order up to the last chapter earned.
function diary13(page=chapterNum13()-1){
 const c=chapterNum13();
 const entries=[
  'Pipit keeps the key in his nest. He always brings it back when I whistle, but yesterday he flew into the window. I could hear him trying to flap all night.',
  'Mica and I used to play post office through the walls. Our letters even made it to the Library. One morning a little cricket posted himself back.',
  'Dad hid a rhyme under Bunny’s moon. Our first home. The wish I made. The station that calls after dark. I know that voice on the television.',
  'When I knocked on the workshop shelves, someone knocked back. The red book twitched. Two sets of footprints led up to it, one tiny, one made of thread.',
  'There’s a little window in the lift. I saw my birthday going round and round like a movie. The third time it played, Kage looked right at me and waved.',
  'We have a signal, Dad and me. A short flash and a long one mean “Come home.” He can see the patio light from his lab. Tonight I’m going to leave it on.'
 ];
 const arts=['bird','moth','moon','echo','star','note'].map(draw16);
 openStoryPanel13('<div class="diary13"><small>JUNE’S JOURNAL &nbsp; • &nbsp; '+(page+1)+' / 6</small><article><div>'+arts[page]+'</div><h2>'+chapter13[page]+'</h2><p>'+entries[page]+'</p><b>June</b></article><div class="pages13">'+chapter13.map((t,i)=>'<button data-leaf="'+i+'" aria-label="Chapter '+(i+1)+'" '+(i>=c?'disabled':'')+(i===page?' class="here13"':'')+'>'+(i<c?i+1:icon('lock'))+'</button>').join('')+'</div><span>'+bitCount(stats.tools13||0)+' / 10 shared toys &nbsp; • &nbsp; '+rides.filter(r=>ownsRide13(r.i)).length+' / '+rides.length+' rides</span><button id="return13">Back to missions</button></div>');
 for(let b of $('content13').querySelectorAll('[data-leaf]'))b.onclick=()=>{sfx('click8');diary13(+b.dataset.leaf)};
 $('return13').onclick=()=>{closeStoryPanel13();openMenu(0)}
}

let lastFrame=performance.now(),lastUI=0,frames=0;
function step(deltaTime){
 if(peek){time+=deltaTime;return} time+=deltaTime;dt=deltaTime;toastTime-=dt;if(!mayhem56&&!human.stage)comboTime-=dt;shake*=Math.exp(-11*dt);flash=max(0,flash-dt*6);hitTime-=dt;fireWait-=dt;
 tickClock46(dt);clock43(dt);countQuake22(dt);updatePlayer(dt);if(mayhem56)step56(dt);if(typeof tickRex13==='function')tickRex13(dt);cameraStep(dt);
 if(story13){
   timeIn13+=dt;
   if(typeof tickMystery13==='function')tickMystery13(dt);
   if(typeof tickGarage13==='function')tickGarage13(dt);
   if(typeof tickJourney13==='function')tickJourney13(dt)
 }if(typeof tickBelow12==="function")tickBelow12(dt);if(typeof tickTasks12==="function")tickTasks12(dt);if(!underMode){updateWatch(dt);stepToys(dt)}
 if((fireQueued||pointer.fire||keys.KeyR)&&fireWait<=0&&!railRide&&(!hero.userData.kage75?.action||ride&&ride.i!==2)){fireQueued=false;shoot();aimTimer=combo24===2?max(.39,swingLen23):.39}
 stepShots(dt);tickTricks(dt);toolStep(dt);stepEffects(dt);updateNook8();playPool9(dt);tickHall9(dt);if(typeof tickAttic10==="function")tickAttic10(dt);dance10();if(typeof after10==="function")after10(dt);if(underMode){deepTick8(dt);return}stepTrials(dt);homeStep(dt);wingStep(dt);if(typeof tickWing12==="function")tickWing12(dt);atmosphere(dt);secretsStep(dt)
}
function frame(now){
 requestAnimationFrame(frame);
 if(waiting18||paused||!playing13||ended13||document.hidden){lastFrame=now;return}
 if(mayhem56&&countdown56(now))return;
 let elapsed=max(.0001,(now-lastFrame)/1000);lastFrame=now;
 if(frames>18)autoSize25(elapsed);

 let left=min(.095,elapsed);
 while(left>0&&!waiting18&&!paused&&!ended13){let d=min(1/55,left);step(d);left-=d}
 if(waiting18)return;
 if(underMode)deepFrame8(dt);else{scenery(dt);houseDraw(time,dt)}contact();
 if(!peek&&(time-lastUI>.05||!frames)){
  lastUI=time;locked=targetIn(camera.position,camera.getWorldDirection(V()),touch?.038:.022);
  uiStep();state18();if(dirty&&time-lastSave>2.2)save()
 }
 cullRooms11();if(mayhem56)drawCircuit57(match56);renderStreet22();frames++;
}
// Inside the neighborhood • Keep only the visited residence in the street's memory budget.
// IDs 25 and 26 are fixed on Finch. A Court ID represents the lot in *this* save's plan.
