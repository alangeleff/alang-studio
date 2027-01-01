'use strict';
let home26=null;
const family26={
 tea:['Velvet’s townhouse','Rose tea',0xb93c65,0xffb9b1,0x369999],
 train:['Axle’s lodge','Railway',0x185678,0x98d5d3,0xe64e38],
 clock:['The clockmaker’s','Clockwork',0x4c4466,0xf6bc5a,0x459e87],
 bakery:['Poppy’s place','Bakehouse',0xc44140,0xffc979,0x248497],
 nursery:['Pip’s hideaway','Kite club',0x257780,0xb7d674,0xed7148]
};
// The Spoolfolk children built this model from whatever would fit in the bottom drawer.
function* west49(S){
 const g=S.g,B=cube,C=cyl,R=rod12,ivory=0xffe7ad,amber=0xfcb434,red=0xdd364b,
 teal=0x0b8092,cyan=0x53cdb3,navy=0x223658,oak=0xb44e36,wood=0xe39650,black=0x442538,
 glow=flat(0xffea93),pink=0xbc3360,rand=seed8(72290);
 const box=(...a)=>S.box(...a);
 const bulb=(q,x,y,z,r,c)=>mesh(q,unit27(9,5),c,x,y,z).scale.setScalar(r);
 const disc=(q,x,y,z,r,c)=>C(q,x,y,z,r,.09,c,14).rotation.x=pi/2;
 const planks=new T.MeshLambertMaterial({map:tex(512,512,(c,w,h)=>{
  for(let i=0;i<8;i++){
   const y=i*64;c.fillStyle=['#9f5338','#ac6440','#974631'][i%3];c.fillRect(0,y,512,64);
   for(let j=0;j<34;j++){
    const v=y+rand()*61;c.beginPath();c.moveTo(0,v);c.bezierCurveTo(124,v+rand()*13,312,v-rand()*6,512,v);c.strokeStyle=j%2?'#ffd49025':'#26152830';c.stroke()
   }
   c.fillStyle='#e5a969';c.fillRect(0,y,512,1);c.fillStyle='#693238';c.fillRect(0,y+62,512,2)
  }
  let shade=c.createRadialGradient(256,256,20,256,256,339);shade.addColorStop(0,'#74304700');shade.addColorStop(1,'#190c26c9');c.fillStyle=shade;c.fillRect(0,0,w,h)
 })});
 tile17(g,0,0,0,24,24,planks,0,true);
 B(g,0,12.96,0,24,.08,24,black);
 for(let side of [-1,1]){
  tile17(g,side*11.96,6.5,0,24,13,planks,-side*pi/2);
  for(let a of [-1,1]){
   tile17(g,a*8,6.5,side*11.96,8,13,planks,side>0?pi:0);
   B(g,a*4.21,3.05,side*11.73,.4,6.1,.5,wood);
   B(g,a*11.67,6.5,side*11.67,.56,13,.56,oak)
  }
  B(g,0,9.5,11.91*side,8,7,.12,oak);B(g,0,6.27,11.74*side,9,.54,.5,wood);
  B(g,side*11.86,.24,0,.22,.48,24,oak)
 }
 // The west half is pinned to the floor under the left tower.
 const sketch=new T.MeshLambertMaterial({map:tex(768,512,(c,w,h)=>{
  c.fillStyle='#ffe9b1';c.fillRect(0,0,w,h);
  c.strokeStyle='#648fad57';
  for(let k=0;k<768;k+=26){c.beginPath();c.moveTo(k,0);c.lineTo(k,h);c.moveTo(0,k);c.lineTo(w,k);c.stroke()}
  function stroke(color,...a){
   c.strokeStyle=color;c.lineWidth=6;c.beginPath();for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1]);c.stroke()
  }
  c.fillStyle='#22405e';c.font='62px Lilita';c.fillText('WEST HALF',41,80);
  const blue='#234568',scarlet='#d3423e';
  stroke(blue,84,423,88,230,233,234,225,413,84,423);
  stroke(scarlet,61,230,143,126,254,238,61,230);
  stroke(blue,143,126,142,97,185,109,142,117);
  stroke(blue,232,301,275,300,278,264,337,266,337,305,404,305,403,267,461,265,457,414,223,415);
  stroke(blue,455,271,458,148,588,154,585,410,457,414);
  stroke(scarlet,420,151,518,51,616,151,420,151);
  for(let [x,y] of [[141,275],[509,185],[499,291]]){
   stroke(blue,x,y,x+33,y+1,x+32,y+46,x,y+43,x,y)
  }
  stroke(blue,585,317,648,313,651,274,705,274,705,319,764,319);
  stroke(blue,586,413,645,412,654,381,687,350,761,343);
  stroke(scarlet,645,412,538,496,759,493);
  stroke(scarlet,236,455,501,456,482,440);stroke(scarlet,501,456,480,472);
  c.fillStyle=scarlet;c.font='34px Lilita';c.fillText('BRIDGE',85,470);
  for(let i=0;i<3000;i++){c.fillStyle='#a063332b';c.fillRect(rand()*w,rand()*h,2,2)}
 })});
 tile17(g,-4.19,.063,0,5.1,3.24,sketch,pi/2,true);
 const fort=group(g,-9.02,0,0);fort.rotation.y=pi/2;
 function spool(q,x,y,z,r,h,c){
  C(q,x,y+h*.5,z,r*.86,h*.91,c,16);
  for(let v of [.047,.953])C(q,x,y+h*v,z,r,h*.094,wood,16);
  for(let i of [.19,.26,.59,.67,.73])C(q,x,y+h*i,z,r*.873,h*.021,ivory,16)
 }
 function tower(x,z,h,r,c){
  const q=group(fort,x,0,z);
  spool(q,0,0,0,r,h,c);
  box(-9.02+z,h*.5,-x,r*1.77,h,r*1.77);
  for(let a of [-1,1]){
   B(q,a*.38,h*.74,r*.864,.37,.77,.093,navy);
   B(q,a*.38,h*.74,r*.905,.227,.58,.07,glow);
  }
  C(q,0,h+.81,0,.061,1.74,c===red?teal:red,18,r*1.16);
  C(q,0,h+.08,0,r*1.16,.14,amber,18);
  C(q,0,h+2.14,0,.051,1.26,ivory,7);
  bulb(q,0,h+2.81,0,.143,amber);
  const flag=mesh(q,new T.ConeGeometry(.41,1.31,4),c===red?amber:cyan,.67,h+2.27,0);
  flag.rotation.z=-pi/2;flag.scale.z=.088;
  S.shade(-9.02+z,0,-x,r*3.31,r*3.31,.47)
 }
 B(fort,0,.24,-.24,12.53,.48,4.49,navy);
 B(fort,0,.48,-.24,12.66,.085,4.51,amber);
 box(-9.26,.26,0,4.51,.52,12.66);
 // A matchbox gatehouse with a black construction-paper arch.
 for(let i=0;i<3;i++){
  B(fort,0,1.16+i*1.31,.36,9.5,1.25,2.87,i%2?wood:oak);
  B(fort,0,1.71+i*1.31,.37,9.55,.14,2.9,ivory);
  for(let a of [-1,1]){
   let x=a*2.67;B(fort,x,1.18+i*1.31,1.84,1.32,.84,.09,teal);
   disc(fort,x,1.18+i*1.31,1.99,.23,amber)
  }
 }
 box(-8.66,2.22,0,2.87,4.44,9.5);
 for(let x=-3.6;x<=3.7;x+=1.2)B(fort,x,4.74,1.47,.78,.73,.57,wood);
 tower(-4.93,1.16,5.79,1.53,red);tower(4.93,1.16,5.79,1.53,red);
 tower(0,-1.23,8.21,1.36,teal);
 disc(fort,0,2.07,1.877,1.55,amber);disc(fort,0,2.07,1.975,1.32,black);
 B(fort,0,1.23,1.98,2.65,1.72,.12,black);
 for(let a of [-1,1])B(fort,a*1.44,1.27,1.98,.22,1.75,.22,amber);
 for(let k=0;k<4;k++)B(fort,0,.47-.069*k,2.28+.328*k,2.61,.113,.318,k%2?wood:oak);
 for(let a of [-1,1])R(fort,[1.44*a,2.66,2.11],[1.25*a,.305,3.29],.043,ivory);
 disc(fort,0,4.28,2,.48,teal);disc(fort,0,4.28,2.11,.34,amber);
 for(let a of [-1,1])disc(fort,a*.12,4.28,2.18,.067,navy);
 S.shade(-8.38,0,0,7.71,14.31,.47);
 yield;
 // Crayons and the tin bunk against the far wall.
 for(let [x,z,h,c] of [[8.52,-6.83,3.35,red],[9.42,-3.42,4.73,teal],[8.46,6.63,2.58,pink]]){
  spool(g,x,0,z,1.58,h,c);box(x,h*.5,z,2.88,h,2.88);S.shade(x,0,z,4.9,4.9,.47)
 }
 B(g,9.44,.64,1.52,4.65,1.28,5.62,teal);B(g,9.44,1.31,1.52,4.75,.13,5.71,amber);
 B(g,9.44,1.58,1.52,4.53,.45,5.54,ivory);box(9.44,.91,1.52,4.75,1.82,5.71);
 mesh(g,unit27(14,8),ivory,9.58,1.88,-.13).scale.set(1.82,.47,.71);
 B(g,9.32,1.93,2.47,4.58,.29,3.46,red);
 for(let j=0;j<3;j++)B(g,9.33,2.09,1.11+j*.34,4.56,.052,.16,amber);
 S.shade(9.34,0,1.52,7,7.3,.47);
 for(let i=0;i<3;i++){
  let x=-5.22+i*.7,z=6.86,c=[teal,red,amber][i],q=group(g,x,.25,z);
  q.rotation.y=.11*i;q.rotation.x=pi/2;
  C(q,0,0,0,.232,3.54,c,10);C(q,0,0,0,.247,1.86,ivory,10);
  C(q,0,2.01,0,.042,.5,c,10,.226);
  for(let a of [-1,1])C(q,0,a*.64,0,.254,.16,c,10);
  S.shade(x,0,z,.82,5.6,.47)
 }
 for(let side of [-1,1]){
  const p=i=>[i*2.38,7.62+.135*i*i,side*8.66];
  for(let i=-5;i<5;i++){
   R(g,p(i),p(i+1),.04,navy);
   let [x,y,z]=p(i);x+=1.19;y=(y+p(i+1)[1])*.5;
   if(i%2){
    const flag=mesh(g,new T.ConeGeometry(.74,1.25,4),[red,teal,amber][(i+5)%3],x,y-.63,z);
    flag.scale.z=.072;flag.rotation.z=pi+Math.atan2(p(i+1)[1]-p(i)[1],2.38)
   }else{
    C(g,x,y-.22,z,.087,.45,navy,8);bulb(g,x,y-.66,z,.329,glow)
   }
  }
 }
}

// The overnight case • a disused viewing blind for the Folds.
function* east49(S){
 const g=S.g,cream=0xffe6b9,milk=0xfff4d5,tan=0xc98748,red=0xc34536,rust=0x833a27,wood=0x693829,gold=0xf5b34f,ink=0x19304b,sea=0x237879,blue=0x356398,lamp=flat(0xffde88),b=cube;
 const panel=(p,x,y,z,w,h,c)=>mesh(p,new T.PlaneGeometry(w,h),c,x,y,z);
 function disc(p,x,y,z,r,h,c){cyl(p,x,y,z,r,h,c,14).rotation.x=pi/2}
 function canvas(w,h,f){return new T.MeshLambertMaterial({map:tex(w,h,f)})}
 function fold(q,col,a,v,c){
   const geo=new T.BufferGeometry();
   geo.setAttribute('position',new T.Float32BufferAttribute([...a,...v,...c,...c,...v,...a],3));geo.computeVertexNormals();mesh(q,geo,col)
 }
 const lining=canvas(512,512,c=>{
   c.fillStyle='#204756';c.fillRect(0,0,512,512);
   for(let i=0;i<512;i+=64)for(let j=0;j<512;j+=64){
     c.save();c.translate(i+32,j+32);c.rotate(pi/4);c.strokeStyle='#336271';c.lineWidth=2;c.strokeRect(-21,-21,42,42);
     c.fillStyle=(i+j)%128?'#346776':'#618482';c.fillRect(-4,-4,8,8);c.restore()
   }
   for(let i=0;i<512;i+=3){c.fillStyle='#07192912';c.fillRect(0,i,512,1)}
 });
 panel(g,0,0,0,24,24,lining).rotation.x=-pi/2;
 panel(g,0,12.94,0,24,24,lining).rotation.x=pi/2;
 for(let i=0;i<4;i++){
   const root=group(g);root.rotation.y=-i*pi/2;
   const a=group(root,0,0,-11.96);
   if(i%2)panel(a,0,6.5,0,24,13,lining);
   else{
     for(let s of [-1,1])panel(a,8*s,3,0,8,6,lining);
     panel(a,0,9.5,0,24,7,lining)
   }
   for(let s of [-1,1]){
     const signed=s*(i%2?9:8),width=i%2?12:8;
     for(let [y,h,k] of [[.56,1.12,wood],[1.14,.15,tan],[5.85,.34,rust],[6.12,.23,gold]])b(a,s*(12-width/2),y,.11,width,h,.23,k);
     b(a,signed,6.5,.26,1.38,13,.34,rust);
     for(let d of [-1,1]){
       b(a,signed+d*.57,6.5,.45,.059,13,.08,tan);
       b(a,signed+d*.61,6.14,.55,.13,1.76,.14,gold);
       b(a,signed,6.14+d*.79,.55,1.34,.16,.14,gold)
     }
     b(a,signed,6.05,.63,1.27,.11,.16,gold);
     for(let j=0;j<5;j++)disc(a,signed,2.45+j*.49,.46,.085,.08,wood);
     b(a,11.56*s,6.49,.34,.8,13,.67,wood);
     if(!(i%2)){
       b(a,s*4.36,3.21,.36,.7,6.42,.74,wood);
       for(let y of [.6,5.52])b(a,s*4.39,y,.41,.72,.26,.91,gold)
     }
   }
   if(!(i%2)){
     b(a,0,6.39,.3,9.38,.75,.75,rust);
     b(a,0,8.87,.33,3.15,3.91,.53,gold);
     disc(a,0,9.14,.68,1.14,.25,tan);disc(a,0,9.14,.92,.88,.28,gold);
     disc(a,0,9.36,1.11,.38,.13,ink);b(a,0,8.88,1.13,.34,.77,.14,ink)
   }
   b(a,0,12.54,.42,24,.91,.72,rust);
   b(a,0,12.08,.47,24,.12,.84,gold)
 }
 // The belts run over the whole case. Their metal catches double as lamps.
 for(let s of [-1,1]){
   b(g,s*8,12.71,0,1.31,.31,23.5,rust);
   b(g,s*8,.025,0,1.31,.05,23.5,rust);
   for(let d of [-1,1])b(g,s*8+d*.56,.055,0,.058,.03,23.5,tan);
   b(g,0,12.58,9*s,23.6,.38,1.32,wood);
   cyl(g,0,10.91,8.96*s,.058,3,ink,8);
   cyl(g,0,9.51,8.96*s,.47,.58,gold,14,1.39);
   cyl(g,0,8.96,8.96*s,.77,.68,lamp,14);
   cyl(g,0,8.6,8.96*s,.8,.12,tan,14)
 }
 yield;
 // Wax-crayon field sketches. The missing plank is deliberately on the
 // right half. Fold marks and torn edges echo the route under the street.
 function sketch(isMap){
   return canvas(640,416,c=>{
     c.fillStyle='#ffeabc';c.fillRect(0,0,640,416);
     function line(col,width,...a){
       c.strokeStyle=col;c.lineCap='round';c.lineJoin='round';c.lineWidth=width;
       for(let k=0;k<3;k++){
         c.globalAlpha=.48;c.beginPath();c.moveTo(a[0]+k,a[1]-k);
         for(let i=2;i<a.length;i+=2)c.lineTo(a[i]+k*3,a[i+1]+sin(k+i)*3);c.stroke()
       }
       c.globalAlpha=1
     }
     const grass='#65965d',sienna='#aa623c',sky='#4c96bf',scarlet='#cb422c',navy='#2f4767';
     for(let i=0;i<27;i++)line(i%3?grass:'#95b259',8,12+i*22,296+(i%5)*9,46+i*22,262+(i%4)*8);
     c.fillStyle='#ffbf49';c.beginPath();c.arc(550,73,37,0,tau);c.fill();
     for(let i=0;i<9;i++)line('#eead3b',4,550+46*cos(i*.7),73+46*sin(i*.7),550+60*cos(i*.7),73+60*sin(i*.7));
     for(let i=0;i<3;i++){
       const x=i*178+26,y=(i%2)*46+143;
       if(isMap&&i===2)continue;
       line(sienna,7,x,y,x+4,y+109,x+147,y+104,x+142,y,x,y);
       line(i===1?sky:scarlet,12,x-6,y,x+73,y-75,x+152,y+3);
       line(navy,7,x+57,y+106,x+58,y+56,x+95,y+59,x+94,y+110);
       for(let j of [14,105])line(sky,7,x+j,y+28,x+j+20,y+27,x+j+22,y+53,x+j+2,y+54,x+j,y+28)
     }
     if(isMap){
       line(grass,7,384,188,454,157,502,165,615,121);
       for(let i=0;i<10;i++){
         const x=i*56+30;
         line(sienna,13,x,320,x+1,242,x+20,219,x+40,242,x+41,318);
         if(i!==7)line('#c78849',16,x+20,243,x+21,319);
         else line('#bc7648',15,x+16,245,x+19,257,x+27,250)
       }
       line(scarlet,8,332,378,421,343,444,265,447,198,429,225,447,198,465,223);
       line(scarlet,6,402,284,424,262,455,258,477,289,460,323,421,325,400,309,402,284)
     }else{
       line(sky,7,26,361,140,330,234,367,471,332,610,357);
       line(navy,6,276,32,393,42,315,93,346,54,276,32)
     }
     c.fillStyle='#233d58';c.font='bold 37px Nun,sans-serif';c.fillText(isMap?'EAST   /   ?':'FINCH  LANE',34,56);
     c.fillStyle='#894a2930';c.fillRect(318,0,5,416);c.fillRect(0,205,640,4)
   })
 }
 const map=sketch(true),lane=sketch(false);
 // A worktop balanced between two stacks of old tickets.
 const desk=group(g,7.3,0,2.7);desk.rotation.y=-pi/2;
 S.box(7.3,.665,2.7,5,1.33,8.1);S.shade(7.3,0,2.7,8.4,12,.43);
 for(const s of [-1,1])for(let j=0;j<3;j++){
   b(desk,2.72*s,.17+j*.36,0,1.72,.33,4.05,cream);
   b(desk,2.72*s,.34+j*.36,0,1.81,.066,4.16,[red,blue,sea][j])
 }
 b(desk,0,1.2,0,8.1,.26,5,tan);
 const page=group(desk,0,1.367,1.1);page.rotation.y=.08;
 b(page,0,-.012,0,3.77,.021,2.45,cream);
 panel(page,0,.012,0,3.74,2.43,map).rotation.x=-pi/2;
 for(let i=0;i<4;i++){
   const c=group(desk,-3.31+.33*i,1.455,.96+i*.069);c.rotation.y=-.14;
   const col=[red,gold,sea,blue][i];
   disc(c,0,0,0,.119,1.42,col);disc(c,0,0,0,.123,.78,cream);disc(c,0,0,0,.127,.33,col);
   cyl(c,0,0,-.89,.12,.38,col,10,.014).rotation.x=pi/2
 }
 function dart(a,x,y,z,size,col){
   const p=group(a,x,y,z);p.scale.setScalar(size);p.rotation.y=-.65;
   for(let s of [-1,1]){
     fold(p,col,[0,0,-1.2],[0,-.33,.81],[s*.15,0,.81]);
     fold(p,milk,[0,0,-1.2],[s*.15,0,.81],[s*.92,.12,.99]);
     fold(p,col,[0,0,-1.2],[s*.92,.12,.99],[s*.99,.39,.88])
   }
 }
 dart(desk,2.85,1.71,.68,1.13,blue);dart(desk,1.07,1.64,-1.35,.89,red);
 for(let i=0;i<6;i++)b(desk,-1.63,1.35+.041*i,-1.44,3.24,.043,1.73,i%2?cream:milk).rotation.y=.01*i;
 const pin=group(g,11.57,0,2.64);pin.rotation.y=-pi/2;
 b(pin,0,3.53,0,8.38,5.4,.41,wood);panel(pin,0,3.52,.26,7.87,5.07,lane);
 for(let s of [-1,1])disc(pin,s*3.26,5.77,.33,.145,.16,red);
 yield;
 // Paper tents with sleeping rolls, pinned badges and an undelivered note.
 for(let s of [-1,1]){
   const a=group(g,-7.76,0,5.26*s),trim=s===1?red:blue;
   a.rotation.y=pi/2;
   S.shade(-7.76,0,5.26*s,8.3,8.15,.49);
   b(a,0,.069,0,6.3,.138,5.97,trim);
   fold(a,tan,[-3.1,.09,-2.81],[3.1,.09,-2.81],[0,4.95,-2.81]);
   S.box(-10.52,2.37,s*5.26,.24,4.74,6.23);
   for(let d of [-1,1]){
     const roof=group(a,0,4.92,0);roof.rotation.z=d*.565;
     b(roof,0,-2.86,0,.115,5.84,5.86,cream);
     b(roof,d*.074,-2.89,2.66,.067,5.84,.46,trim);
     for(let j=0;j<3;j++)b(roof,d*.076,-4.93-j*.25,0,.079,.13,5.88,trim);
     rod12(a,[0,4.96,3.04],[3.19*d,.02,3.04],.107,tan);
     S.box(-7.76,1.45,s*5.26+2.47*d,5.85,2.9,1.21)
   }
   b(a,0,4.91,0,.21,.24,6.72,tan);
   b(a,0,.22,-.44,2.34,.18,3.54,milk);
   b(a,0,.36,-.09,2.4,.2,2.88,trim);
   for(let i=0;i<3;i++)b(a,0,.462,.58+i*.19,2.43,.028,.082,gold);
   cyl(a,0,.52,-1.89,.4,2.04,cream,14).rotation.z=pi/2;
   S.box(-8.2,.22,s*5.26,3.52,.44,2.4);
   fold(a,trim,[0,4.95,3.15],[-1.29,2.91,3.15],[1.29,2.91,3.15]);
   disc(a,0,3.59,3.17,.39,.063,gold);
   disc(a,0,3.59,3.23,.25,.086,milk);
   const torch=group(a,2.47*s,0,3.75);
   cyl(torch,0,.21,0,.39,.42,ink,12);
   cyl(torch,0,.84,0,.32,.96,lamp,14);
   cyl(torch,0,1.42,0,.22,.32,red,12,.48);
   for(let j of [-1,1])b(torch,j*.33,.79,0,.04,1,.066,tan);
   cyl(torch,0,1.68,0,.097,.26,gold,9);
   for(let j of [-1,1])b(a,j*1.03,1.81,-2.71,1.08,1.11,.024,j===1?milk:gold).rotation.z=.15*j;
 }
 // Peering through an old vent in the side of the case.
 const bino=group(g,8.56,0,-6.76);bino.rotation.y=pi/2;
 S.box(8.6,1.76,-6.76,4.23,3.52,3.6);S.shade(8.6,0,-6.76,6.55,6,.52);
 b(bino,0,.91,0,3.65,1.82,3.61,red);
 for(let j of [-1,1])b(bino,j*1.21,.91,0,.24,1.91,3.69,gold);
 b(bino,0,1.86,0,3.78,.24,3.77,wood);
 b(bino,0,2.65,-.55,2.49,.56,.82,gold);
 b(bino,0,2.63,.48,2.42,.2,.29,tan);
 disc(bino,0,2.64,-.87,.31,.93,ink);
 for(let d of [-1,1]){
   let x=d*.85;
   disc(bino,x,2.78,0,.68,2.84,ink);
   disc(bino,x,2.78,1.21,.79,.48,sea);
   disc(bino,x,2.78,1.45,.82,.17,gold);
   disc(bino,x,2.78,1.59,.71,.16,blue);
   disc(bino,x,2.78,-1.41,.67,.21,gold);
   disc(bino,x,2.78,-1.71,.47,.52,wood);
   disc(bino,x,2.78,-1.99,.38,.13,blue);
   disc(bino,x+.11,2.93,-2.07,.111,.049,milk)
 }
 disc(bino,0,3.09,2.72,2.14,.36,gold);disc(bino,0,3.09,2.5,1.96,.14,ink);
 for(let j=0;j<5;j++)b(bino,0,2.07+.5*j,2.33,3.57-.21*Math.abs(j-2),.15,.21,sea);
 // The first folded wings hang on thread above the nests.
 for(let j=0;j<3;j++){
   const x=-6+j*.39,y=8.17+j*.86,z=-6.24+j*6;
   cyl(g,x,y+(12.9-y)/2,z,.03,12.9-y,tan,6);
   dart(g,x,y,z,1.68,[blue,red,gold][j])
 }
}

// The neighbors of Finch Lane seen from below the floorboards.
// Each joint owns one rigid batch. Only eyes and mouths are lit independently.
function citizen49(kind,variant=0){
 const spool=kind==='spool',fold=kind==='fold',shade=kind==='shade',kip=kind==='kip',
   v=variant%3,chief=v===0,ink=0x19162c,ivory=0xfff2d4,brass=0xffbc46,red=0xe82b3b,
   dark=spool?0x71372d:shade?0x261634:0x1b355e,
   main=(spool?[0x0c978e,0xde4c52,0x8d529a]:fold?[0x2374c7,0xd44835,0x018e9a]:
         shade?[0x802b73,0x473d89,0x9c283f]:[0x3677b1,0x3677b1,0x3677b1])[v],
   second=spool?[0xf34655,0x3c999d,0xf1864a][v]:fold?[red,0x1c68b8,0xff983f][v]:shade?brass:red,
   skin=spool?[0xffcd82,0xffdfad,0xe89c5f][v]:shade?ink:fold?ivory:0xc28163,
   root=new T.Group(),frame=group(root),body=group(frame,0,.46,0),neck=group(body,0,.6,0),
   eyes=group(neck,0,.36,0),mouth=group(neck,0,.22,0),loose=group(body),arms=[],legs=[];
 // Bake before parenting animated parts. Geometry is authored in joint space.
 function part(p,fn){
   const q=new T.Group();fn(q);p.add(batch(q))
 }
 function oval(p,x,y,z,w,h,d,c,n=10){
   const m=mesh(p,unit27(n,2*Math.ceil(n/4)),c,x,y,z);m.scale.set(w,h,d);return m
 }
 function dot(p,x,y,z,r,c,n=8){return oval(p,x,y,z,r,r,r,c,n)}
 function stud(p,x,y,z,r,d,c,n=12){
   const o=cyl(p,x,y,z,r,d,c,n);o.rotation.x=pi/2;return o
 }
 // Real double-sided folds, with a contrasting underside, for paper and cloth.
 function fold3(p,a,b,c,col,back=col){
   for(const f of [false,true]){
     const g=new T.BufferGeometry();
     g.setAttribute('position',new T.Float32BufferAttribute(f?[...a,...c,...b]:[...a,...b,...c],3));
     g.computeVertexNormals();mesh(p,g,f?back:col)
   }
 }
 function star(p,x,y,z,r){
   for(let i=0;i<10;i++){
     const at=j=>[x+sin(j*pi/5)*r*(j%2?.46:1),y+cos(j*pi/5)*r*(j%2?.46:1),z];
     fold3(p,[x,y,z+.028],at(i+1),at(i),i%2?brass:0xffea89)
   }
 }
 function letter(p,x,y,z,w){
   const e=group(p,x,y,z);e.scale.setScalar(w);
   cube(e,0,0,0,1,.61,.072,ivory);
   fold3(e,[-.49,.3,.039],[0,-.13,.04],[.49,.3,.039],0xe5ad79);
   fold3(e,[-.5,.305,.041],[0,-.047,.043],[.5,.305,.041],0xfffdf0);
   stud(e,0,-.064,.054,.089,.026,red);return e
 }
 function film(p,r,y){
   cyl(p,0,y,0,r,.127,ink,16);
   for(let j=0;j<18;j++){
     const a=j*tau/18;
     cube(p,r*sin(a),y,r*cos(a),.056,.073,.018,j%3===1?brass:ivory).rotation.y=a
   }
 }
 part(body,q=>{
   if(spool){
     cyl(q,0,.261,0,.309,.49,main,18);
     for(const y of [.033,.503]){
       cyl(q,0,y,0,.364,.077,dark,18);
       cyl(q,0,y+.021,0,.368,.045,0xeba35a,18)
     }
     for(let j=0;j<5;j++)cyl(q,0,.11+j*.078,0,.315,.013,0xeff0be,18).rotation.z=.05*cos(j*3);
     // A salvaged four-hole button, fastened with a cross stitch.
     stud(q,0,.275,.309,.143,.041,dark);stud(q,0,.275,.332,.125,.025,second);
     for(const s of [-1,1]){
       for(const k of [-1,1])stud(q,s*.047,.275+k*.047,.345,.025,.012,ink,7);
       cube(q,0,.275,.353,.021,.15,.012,ivory).rotation.z=s*pi/4
     }
   }else if(fold){
     cyl(q,0,.282,0,.241,.57,main,8,.335);
     cyl(q,0,.057,0,.34,.065,brass,8,.35);
     for(const s of [-1,1]){
       fold3(q,[0,.36,.299],[s*.295,.523,.094],[s*.139,.166,.298],ivory);
       // Tucked tail feathers double as paper-airplane stabilizers.
       fold3(q,[0,.065,-.12],[s*.36,.16,-.6],[0,.329,-.67],main,dark);
       fold3(q,[0,.065,-.12],[s*.36,.16,-.6],[s*.17,.12,-.1],ivory)
     }
     letter(q,0,.216,.319,.264)
   }else if(shade){
     cyl(q,0,.256,0,.205,.6,main,12,.404);
     cyl(q,0,.012,0,.402,.043,brass,12,.418);
     for(const s of [-1,1]){
       fold3(q,[0,.382,.294],[s*.301,.529,.07],[s*.198,.172,.33],dark);
       fold3(q,[0,.37,.31],[s*.305,.54,.115],[s*.101,.235,.31],brass);
       oval(q,s*.096,.456,.257,.107,.079,.045,0xe64556,8).rotation.z=s*.22;
       fold3(q,[s*.24,.56,-.05],[s*.456,-.037,-.355],[0,-.04,-.44],dark);
       fold3(q,[s*.24,.56,-.05],[0,-.04,-.44],[0,.539,-.27],main)
     }
     dot(q,0,.451,.289,.052,brass);star(q,0,.169,.376,.086)
   }else{
     oval(q,0,.24,0,.295,.377,.244,main,12);
     oval(q,0,.526,0,.375,.112,.316,red,14);
     oval(q,0,.595,0,.36,.09,.317,0xff4042,14);
     cube(q,.014,.239,.23,.075,.639,.047,0x754027).rotation.z=.83;
     const bag=group(q,.183,.112,.245);bag.rotation.z=.134;
     roundBox(bag,0,0,0,.417,.351,.156,0x733722,.045);
     roundBox(bag,0,.042,.058,.424,.241,.085,0xbd6427,.041);
     letter(bag,0,.05,.114,.304);stud(bag,0,-.102,.087,.037,.022,brass)
   }
 });
 // One secondary motion per costume. A tape measure, pennant, cape or scarf.
 loose.position.set(kip?-.28:0,.52,kip?-.13:-.23);
 part(loose,q=>{
   if(kip){
     dot(q,0,0,0,.126,red);
     for(let j=0;j<2;j++){
       const f=group(q);f.rotation.x=-.28+j*.53;f.rotation.y=.7+j*.28;
       cube(f,0,0,-.32,.052,.151,.646,red);
       cube(f,0,0,-.57,.06,.154,.046,ivory);
       for(const s of [-1,1])fold3(f,[0,.075*s,-.641],[0,.075*s,-.756],[0,0,-.64],red)
     }
   }else if(spool){
     q.rotation.z=.28;
     cube(q,0,-.315,-.126,.158,.661,.031,brass);
     for(let i=0;i<11;i++)cube(q,.046-(i%3===0?.019:0),-.056*i-.048,-.145,i%3===0?.102:.053,.014,.009,dark)
   }else if(fold){
     for(let s of [-1,1]){
       const strip=group(q);strip.rotation.y=s*.22;
       cube(strip,0,0,-.312,.112,.037,.627,second);
       cube(strip,0,0,-.549,.114,.042,.043,ivory)
     }
   }else{
     for(let s of [-1,1]){
       fold3(q,[s*.157,0,-.04],[s*.406,-.537,-.37],[0,-.684,-.412],main);
       fold3(q,[s*.157,0,-.04],[0,-.684,-.412],[0,0,-.03],dark)
     }
   }
 });
 part(neck,q=>{
   if(spool){
     // A painted wooden bead with a wool pincushion cap.
     oval(q,0,.32,0,.472,.413,.395,skin,18);
     cyl(q,0,.551,0,.449,.083,main,20,.465);
     oval(q,0,.61,0,.47,.231,.409,second,16);
     for(let i=0;i<18;i++){
       const a=i*tau/18;
       cube(q,.462*sin(a),.55,.462*cos(a),.071,.019,.018,ivory).rotation.y=a
     }
     const pins=chief?3:1;
     for(let i=0;i<pins;i++){
       const h=group(q,0,.634,0);h.rotation.z=(i-.67)*.488+(chief?-.19:v===2?1.05:0);
       const len=chief&&i===1?.478:.394;
       cyl(h,0,len/2,0,.013,len,0xdfdfda,6);
       dot(h,0,len,0,.061,[brass,0x71e8da,ivory][i])
     }
     for(let s of [-1,1]){
       stud(q,s*.425,.322,.037,.125,.135,dark);stud(q,s*.425,.322,.113,.11,.042,main);
       for(let a of [-1,1])cube(q,s*.425,.322,.14,.021,.112,.018,ivory).rotation.z=a*pi/4
     }
   }else if(fold){
     oval(q,0,.295,0,.429,.399,.375,ivory,16);
     cyl(q,0,.486,0,.438,.084,0x7c4225,16);
     for(let s of [-1,1]){
       const g=group(q,s*.18,.515,.308);g.rotation.y=.358*s;
       stud(g,0,0,0,.15,.082,dark);stud(g,0,0,.05,.134,.039,brass);
       stud(g,0,0,.073,.104,.02,0x358cae);oval(g,-.028,.034,.09,.052,.022,.012,ivory,8).rotation.z=.7;
       // The crown is folded up from two halves of a postal map.
       const peak=[0,chief?.991:.877,-.047],bow=[0,.66,.422],tail=[s*.561,.561,-.277];
       fold3(q,peak,bow,tail,0xfff8df,0xd7b886);
       fold3(q,peak,tail,[0,.613,-.467],ivory,main);
       fold3(q,bow,tail,[s*.493,.501,-.211],main);
       fold3(q,peak,[s*.41,.674,-.217],[s*.317,.743,-.179],second)
     }
     if(chief)star(q,0,.723,.337,.075)
   }else if(shade){
     oval(q,0,.302,0,.482,.416,.384,dark,18);
     oval(q,0,.287,.089,.434,.344,.32,ink,14);
     for(const s of [-1,1]){
       const tip=[s*.455,.832,-.073],a=[s*.48,.393,.02],b=[s*.145,.566,.179];
       fold3(q,tip,a,b,dark);
       fold3(q,tip,[s*.247,.419,-.238],a,main);
       fold3(q,tip,b,[s*.247,.419,-.238],dark);
       fold3(q,[s*.419,.748,-.027],[s*.413,.463,.076],[s*.235,.581,.141],0xd96175)
     }
     const hat=group(q,-.097,.593,-.01);hat.rotation.z=.16;
     cyl(hat,0,.036,0,.351,.059,main,18);
     const H=chief?.342:.221;
     cyl(hat,0,.055+H/2,0,.269,H,dark,16,.23);
     cyl(hat,0,H+.057,0,.271,.034,brass,16);
     film(hat,.253,.138);star(hat,.053,.227,.257,.076)
   }else{
     for(let s of [-1,1]){
       oval(q,s*.391,.489,-.096,.235,.25,.087,skin,14);
       oval(q,s*.39,.489,-.057,.177,.187,.071,0xffaa94,12)
     }
     oval(q,0,.269,0,.421,.396,.367,skin,18);
     for(let s of [-1,1])oval(q,s*.085,.18,.325,.15,.099,.085,ivory,10);
     oval(q,0,.223,.405,.071,.049,.042,ink);
     const cap=group(q,.006,.53,0);cap.rotation.z=-.121;
     cyl(cap,0,.103,0,.37,.154,main,18,.302);
     cyl(cap,0,.038,0,.328,.044,brass,18);
     oval(cap,0,.014,.223,.319,.037,.255,dark,14);
     letter(cap,0,.123,.368,.169)
   }
   for(const s of [-1,1]){
     if(shade||kip){
       for(let j=0;j<2;j++)cube(q,s*.365,.192-.053*j,.272,.256,.016,.018,shade?brass:dark).rotation.z=s*(.13-.28*j)
     }else{
       oval(q,s*.277,.22,.276,.07,.034,.018,0xfb8062,8).rotation.y=.643*s;
       if(spool)for(let j=0;j<3;j++)cube(q,s*(.265+.035*j),.245-.037*j,.305-.024*j,.043,.012,.014,dark).rotation.z=-.52*s
     }
   }
 });
 eyes.position.y=fold?.284:kip?.316:.342;
 part(eyes,q=>{
   const z=shade?.393:spool?.376:.349;
   for(const s of [-1,1]){
     const e=group(q,s*.153,0,z);e.rotation.y=.265*s;
     oval(e,0,0,0,.055,.083,.028,flat(shade?0xffdb74:ink),12);
     oval(e,-.014,.035,.024,.018,.021,.011,flat(0xffffec),8)
   }
 });
 mouth.position.set(0,fold?.165:kip?.109:.191,fold?.358:kip?.391:.383);
 part(mouth,q=>{
   if(fold){
     oval(q,0,0,0,.145,.054,.111,0xffac25,12);
     oval(q,0,-.043,-.003,.123,.031,.097,0xd67422,10)
   }else{
     oval(q,0,0,0,.059,.044,.022,flat(shade?0xffb766:ink));
     oval(q,0,-.017,.018,.031,.018,.005,flat(0xf57074),8)
   }
 });
 for(const s of [-1,1]){
   const arm=group(body,(fold?.261:.307)*s,.435,0),leg=group(frame,s*.17,.435,0);
   arms.push(arm);legs.push(leg);
   part(arm,q=>{
     if(fold){
       oval(q,0,-.041,0,.079,.079,.074,ivory,8);
       const tip=[s*.143,-.431,-.23],a=[-.065*s,-.055,.065],b=[s*.078,.027,-.117],f=[s*.181,-.179,.065];
       fold3(q,a,b,f,ivory);fold3(q,a,f,tip,ivory);fold3(q,f,b,tip,main);
       fold3(q,[s*.105,-.09,.089],f,tip,second)
     }else{
       oval(q,0,-.123,0,.103,.192,.104,main);
       cyl(q,0,-.221,0,.104,.07,brass,10);
       oval(q,0,-.322,.012,.093,.115,.094,shade?ivory:skin);
       dot(q,0,-.303,.088,.042,shade?ivory:skin)
     }
     if(shade&&s===1){
       cyl(q,0,-.219,.233,.019,.683,0xcc8352,7).rotation.x=1.01;
       if(chief)star(q,0,-.032,.536,.146);
       else{
         stud(q,0,-.032,.536,.117,.041,brass);
         for(let i=0;i<5;i++)stud(q,.07*sin(tau*i/5),-.032+.07*cos(tau*i/5),.561,.028,.014,ink,7)
       }
     }
   });
   part(leg,q=>{
     cyl(q,0,-.091,0,.083,.469,fold?0xf29324:dark,10);
     cyl(q,0,-.208,0,.098,.051,second,10);
     oval(q,0,-.339,.042,.135,.096,.191,fold?0xffa92d:main,12);
     oval(q,0,-.39,.046,.137,.045,.191,dark,12)
   })
 }
 root.scale.setScalar(kip?.96:chief?1:v===1?.943:.909);
 const seed=v*7.34+(spool?.72:fold?2.59:shade?4.46:6.18);
 function pose(t,walk=0,panic=0,talk=0){
   const live=1-panic,w=walk*live,a=talk*live,u=t+seed,r=u*(fold?13:shade?9.8:11.8),step=sin(r)*w,
     tilt=sin(u*2.13)*live,breathe=sin(3*u)*live,syllable=(.5+.5*sin(u*17))*a;
   body.position.y=.46+.036*w*abs(cos(r))+.018*breathe-.167*panic;
   body.rotation.set(.13*w+.408*panic-.055*a,.128*step,.038*tilt-.084*step+.13*panic);
   neck.rotation.set(-.112*w+.305*panic+.067*syllable-.036*breathe,
     (.177*sin(1.61*u)+.125*sin(u*.68))*live*(1-a)*(1-w),.115*tilt*(1-w)+.092*step+.137*a-.173*panic);
   const blink=clamp((.082-abs((u%(3.37+v*.37))-.393))*16,0,1);
   eyes.scale.y=.064+.936*(1-blink)*live;
   mouth.scale.y=fold?1+syllable*.48:.294+.997*syllable;
   loose.rotation.x=(fold?.53:kip?.045:0)+(.161*breathe+.178*step)-.497*w+.28*panic;
   loose.rotation.z=(spool?.26:0)+.114*tilt+.12*step;
   for(let i=0;i<2;i++){
     const s=2*i-1,arm=arms[i],leg=legs[i],lift=w*max(0,s*cos(r));
     leg.rotation.x=s*step*.642-.113*lift-.87*panic;
     const c=cos(leg.rotation.x),d=sin(leg.rotation.x);
     leg.position.y=.39*c+.046*d+sqrt(.002025*c*c+.036481*d*d)+.116*lift;
     arm.rotation.set(.617*step*s-.106-.186*a,-.063*s,
       s*((fold?.477:.214)+.066*breathe+.077*w+(i?1.306+.211*sin(u*12):.31)*a-.094*panic))
   }
 }
 pose(0);
 return {root,pose}
}

// Spindle Row. One old tailor's chest turned inside out. The patched blue
// hem in the floor links the gates. The red thread leads to the broken hoist.
function* thimble49(S){
 const g=S.g,B=cube,C=cyl,F=flat,box=(...a)=>S.box(...a),rand=seed8(12887);
 const tan=0xe19c58,pine=0xae6036,dark=0x5a3040,ink=0x282340,pearl=0xffebbf,
 brass=0xf8b744,red=0xcc3541,coral=0xee6951,teal=0x00888a,mint=0x58cbc0,
 sea=0x175364,plum=0x842e50,glow=F(0xffdc86),lit=F(0xfff0b2);
 const ell=(q,x,y,z,w,h,d,c,n=10,k=6)=>mesh(q,unit27(n,k),c,x,y,z).scale.set(w,h,d);
 const disk=(q,x,y,z,r,d,c,n=16)=>{let o=C(q,x,y,z,r,d,c,n);o.rotation.x=pi/2;return o};
 const cord=(q,a,b,r,c)=>rod12(q,a,b,r,c);
 function button(q,x,y,z,r,c){
  disk(q,x,y,z,r,r*.23,c,18);
  disk(q,x,y,z+r*.116,r*.82,r*.05,pearl,16);
  for(let k of [-1,1])disk(q,x+k*r*.31,y,z+r*.143,r*.146,r*.025,dark,9);
  B(q,x,y,z+r*.17,.68*r,.103*r,.091*r,c)
 }
 function spool(q,x,y,z,w,h,c){
  C(q,x,y+h*.5,z,w*.8,h*.85,c,16);
  for(let a of [.06,.94])C(q,x,y+h*a,z,w,h*.12,tan,18);
  C(q,x,y+h+.01,z,w*.36,.035,dark,12);
  for(let a of [.19,.32,.64,.72,.81])C(q,x,y+h*a,z,w*.813,h*.029,pearl,14)
 }
 function animated(q,x,y,z,fn){
  const live=batch(q);live.position.set(x,y,z);S.live.add(live);if(fn)S.tick((dt,t)=>fn(live,t));return live
 }
 function weave(c,w,h,strength=.055){
  c.fillStyle='rgba(255,244,193,'+strength+')';
  for(let i=0;i<w;i+=4)c.fillRect(i,0,1,h);
  c.fillStyle='rgba(20,4,12,'+strength+')';
  for(let j=0;j<h;j+=3)c.fillRect(0,j,w,1)
 }
 const floor=new T.MeshLambertMaterial({map:tex(1024,1024,(c,w,h)=>{
  c.scale(w/60,h/52);c.translate(30,26);
  c.fillStyle='#794541';c.fillRect(-30,-26,60,52);
  for(let i=0;i<13;i++){
   const z=-26+4*i;c.save();c.translate(-30,z);
   c.fillStyle=['#bc7147','#c57d4f','#d89055','#ce8451'][i%4];c.fillRect(0,0,60,3.94);
   for(let j=0;j<28;j++){
    c.strokeStyle=j%3?'#7c2e2228':'#ffeeb52a';c.lineWidth=.02+.067*rand();
    const y=rand()*3.7;c.beginPath();c.moveTo(0,y);
    c.bezierCurveTo(16,y+rand()*.5,30,y-rand()*.35,60,y+.18);c.stroke()
   }
   c.fillStyle='#ffe2a968';c.fillRect(0,.06,60,.08);c.fillStyle='#5e2c2655';c.fillRect(0,3.79,60,.1);
   for(let j=3+rand()*14;j<60;j+=17+rand()*10){
    c.fillStyle='#723234';c.fillRect(j,0,.07,4);
    for(let u of [-.38,.38])for(let v of [.53,3.47]){
     c.beginPath();c.arc(j+u,v,.11,0,tau);c.fill()
    }
   }
   c.restore()
  }
  // Two pieces of frayed tape form the main crossings. Hand-basted seams.
  for(let dir=0;dir<2;dir++){
   c.save();c.rotate(dir*pi*.5);
   c.fillStyle='#823d3c88';c.fillRect(-30,-2.38,60,4.92);
   c.fillStyle=dir?'#285b6c':'#136973';c.fillRect(-30,-2.37,60,4.74);
   c.fillStyle='#37a49a';c.fillRect(-30,-1.97,60,3.94);
   c.fillStyle='#237d7e';c.fillRect(-30,-1.79,60,3.58);
   for(let z of [-2.18,2.18])for(let u=-30;u<=30;u+=.64){
    c.fillStyle='#f9dc93';c.fillRect(u,z,.36,.083)
   }
   c.restore()
  }
  for(let [r,hue] of [[6.2,'#643238aa'],[6,'#a42e45'],[5.7,'#ffe1a1'],[5.5,'#cb464b'],[4.8,'#6a203f'],[4.62,'#f7c160'],[4.35,'#164659']]){
   c.fillStyle=hue;c.beginPath();c.arc(0,0,r,0,tau);c.fill()
  }
  for(let k=0;k<16;k++){
   c.rotate(pi/8);
   c.fillStyle='#ffdc86';c.fillRect(-.37,-5.207,.74,.11);
   c.fillStyle=['#64d2bc','#e84d4a','#ffdf9d','#e99d36'][k%4];
   c.beginPath();c.moveTo(0,-1.25);c.lineTo(.29,-2.45);c.lineTo(.07,-4);c.lineTo(-.36,-2.48);c.fill();
  }
  c.fillStyle='#f5b553';c.beginPath();c.arc(0,0,1.3,0,tau);c.fill();
  for(let a of [-.35,.35])for(let b of [-.35,.35]){c.fillStyle='#833335';c.beginPath();c.arc(a,b,.19,0,tau);c.fill()}
  c.strokeStyle='#ea3f36';c.lineWidth=.115;c.beginPath();c.moveTo(-4,2);c.bezierCurveTo(-6,-3,-14,2,-14,-5);c.stroke();
  c.setTransform(w/60,0,0,h/52,w*.5,h*.5);
  // Bake the glow of the lamps and contact falloff into the same floor map.
  for(let x of [-17,-7,6,18])for(let z of [-8,8]){
   c.globalCompositeOperation='screen';let halo=c.createRadialGradient(x,z,0,x,z,8.4);
   halo.addColorStop(0,'#ffc14f55');halo.addColorStop(1,'#ffcc5d00');c.fillStyle=halo;c.fillRect(x-9,z-9,18,18)
  }
  c.globalCompositeOperation='source-over';
  for(let [x,z,a,b] of [[-18.5,-20,11.3,6],[-14,-9.5,2.6,4.6],[17.3,-11.72,4.5,2],[17.7,-20,9.3,2.6],[19.14,21.2,8.5,5.1],[-24.6,14.96,4.6,4.7],[10.22,12,1.5,1.5],[25.82,8,1.5,1.5],[-12.85,13.55,1.7,1.7]]){
   for(let j=0;j<20;j++){
    let d=(j+1)*.145;c.fillStyle='rgba(40,6,31,'+(.039*(1-j/20))+')';c.beginPath();(c.roundRect||c.rect).call(c,x-a-d,z-b-d,2*(a+d),2*(b+d),.84+d);c.fill()
   }
  }
  c.setTransform(1,0,0,1,0,0);weave(c,w,h,.04);
  const shade=c.createRadialGradient(w*.5,h*.5,250,w*.5,h*.5,650);shade.addColorStop(0,'#22102a00');shade.addColorStop(1,'#220f26bb');c.fillStyle=shade;c.fillRect(0,0,w,h)
 })});
 tile17(g,0,0,0,60,52,floor,0,true);
 const boards=new T.MeshLambertMaterial({map:tex(512,512,(c,w,h)=>{
  for(let i=0;i<6;i++){
   let u=w*i/6;c.fillStyle=['#814142','#874645','#773942'][i%3];c.fillRect(u,0,w/6+1,h);
   for(let j=0;j<39;j++){
    let a=u+rand()*77;
    c.beginPath();c.moveTo(a,0);c.bezierCurveTo(a+rand()*13,174,a-rand()*9,375,a+7,h);
    c.lineWidth=rand()*2;c.strokeStyle=j%2?'#29153236':'#f18d612b';c.stroke()
   }
   c.fillStyle='#542937';c.fillRect(u,0,3,h);c.fillStyle='#e083626f';c.fillRect(u+3,0,2,h)
  }
  const v=c.createLinearGradient(0,0,0,h);v.addColorStop(0,'#27132bc4');v.addColorStop(.56,'#28122400');v.addColorStop(.8,'#28122400');v.addColorStop(1,'#281224af');c.fillStyle=v;c.fillRect(0,0,w,h)
 })});
 // Woven samples, labels and scraps all share one texture page.
 const atlas=new T.MeshLambertMaterial({map:tex(1024,1024,(c,w,h)=>{
  const cloth=['#de4a4c','#f89b40','#f8d88a','#fdf0cc','#168889','#6ac9b3','#204860','#79344b'];
  for(let v=0;v<8;v++)for(let u=0;u<8;u++){
   c.save();c.translate(64+128*u,64+128*v);
   c.fillStyle=cloth[(u*13+v*7)%8];c.fillRect(-64,-64,128,128);
   c.rotate(pi*.5*((u+v*3)%4));c.fillStyle=cloth[7-((v+u*5)%8)];
   c.beginPath();c.moveTo(-64,-64);c.lineTo(64,64);c.lineTo(-64,64);c.fill();
   c.strokeStyle='#46172f55';c.lineWidth=3;c.strokeRect(-63,-63,126,126);
   c.strokeStyle='#fff0d797';c.setLineDash([8,6]);c.strokeRect(-54,-54,108,108);
   if((u+v)%3===0){
    c.beginPath();for(let j=0;j<16;j++){let r=j%2?15:44;c.lineTo(r*sin(j*pi/8),r*cos(j*pi/8))}c.fillStyle='#ffedb6';c.fill()
   }c.restore()
  }
  for(let [i,word] of ['Spindle Row','REPAIRS','PARCELS','TEA ROOM','NIGHT SHIFT','SILK  •  54','BUTTONS','POST'].entries()){
   c.save();c.translate(0,i*128);c.fillStyle=['#c83344','#115467','#bc3c36','#006b70'][i%4];c.fillRect(0,0,512,128);
   c.lineWidth=3;c.strokeStyle='#ffe1a1';c.setLineDash([10,6]);c.strokeRect(9,9,494,110);
   c.fillStyle='#ffe9bd';c.font='83px Lilita, sans-serif';c.textAlign='center';c.fillText(word,256,90,456);c.restore()
  }
  weave(c,w,h,.078)
 })});
 function cloth(q,x,y,z,w,h,a=-1,lay=false){
  const m=tile17(q,x,y,z,w,h,atlas,0,lay),uv=m.geometry.attributes.uv;
  let ox=a<0?514:2,oy=a<0?2:898-128*a;
  for(let i=0;i<uv.count;i++)uv.setXY(i,(ox+uv.getX(i)*508)/1024,(oy+uv.getY(i)*(a<0?1020:124))/1024);
  return m
 }
 function label(q,x,y,z,w,text){
  B(q,x,y,z,w+.21,w*.26+.17,.18,brass);cloth(q,x,y,z+.105,w,w*.26,text)
 }
 B(g,0,21.95,0,60,.09,52,ink);
 for(let z=-23;z<=23;z+=9)B(g,0,21.32,z,60,1.1,.89,dark);
 for(let side=0;side<4;side++){
  let w=side%2?52:60,q=group(g,0,0,0);q.rotation.y=side*pi/2;
  q=group(q,0,0,side%2?-29.97:-25.97);
  for(let a of [-1,1]){
   const x=a*(w+10)*.25,span=w*.5-5;
   tile17(q,x,11,0,span,22,boards);
   B(q,x,.25,.07,span,.5,.12,dark);
   B(q,x,.52,.07,span,.081,.16,tan);
   B(q,5.32*a,4.6,.25,.64,9.2,.54,pine);
   B(q,5.2*a,4.6,.54,.25,9.2,.1,brass);
   B(q,5.32*a,.63,.31,.64,1.26,.66,sea);
   for(let y of [1.45,7.68])disk(q,5.28*a,y,.63,.13,.12,brass,10)
  }
  B(q,0,15.5,-.006,10,13,.02,dark);B(q,0,9.35,.27,11.8,.7,.67,pine);B(q,0,9.18,.65,11.79,.24,.16,brass);
  if(side===1){
   label(q,0,10.94,.88,11.6,0);
   // The tailors' crest, two crossed pins and a button sun.
   for(let a of [-1,1]){
    cord(q,[a*3.4,16.85,.49],[-a*2.95,12.72,.49],.128,brass);
    ell(q,a*3.4,16.85,.49,.46,.46,.46,coral,12);
    for(let i=0;i<3;i++)disk(q,a*(4.36+i*1.33),14.89,.35,.23-i*.046,.14,brass)
   }
   button(q,0,14.91,.85,2.13,teal)
  }
  else button(q,0,10.82,.55,1.25,side===3?red:teal);
  for(let a of [-1,1])B(q,a*(w*.5-.3),11,.3,.55,22,.55,dark)
 }
 yield;
 function bunk(q,x,y,z,w,h,c,open=false){
  B(q,x,y,z,w,h,.29,ink);
  B(q,x,y,z+.17,w-.31,h-.28,.18,open?dark:glow);
  B(q,x,y-h*.5,z+.25,w+.45,.18,.63,tan);
  B(q,x,y+h*.5,z+.24,w+.4,.19,.55,c);
  if(open){
   B(q,x,y-h*.5+.2,z+.32,w-.26,.31,.37,c);
   ell(q,x-w*.24,y-h*.5+.41,z+.34,.51,.19,.25,pearl)
  }else{
   B(q,x,y,z+.29,.115,h-.09,.13,pine);B(q,x,y+.22,z+.29,w-.13,.09,.14,pine)
  }
  for(let a of [-1,1])B(q,x+a*w*.405,y,z+.37,w*.15,h*.89,.16,c).rotation.z=-a*.073
 }
 function awning(q,x,y,z,w,count,base){
  for(let i=0;i<count;i++){
   let a=x-w*.5+w/count*(i+.5),c=i%2?pearl:base;
   B(q,a,y,z,w/count,.128,1.78,c).rotation.x=.38;
   B(q,a,y-.43,z+.766,w/count,.35,.13,c);
   ell(q,a,y-.57,z+.766,w/count*.499,.259,.077,c,9,4)
  }
  for(let a of [-1,1])cord(q,[x+a*(w*.5-.2),y-1.64,z-.63],[x+a*(w*.5-.2),y-.41,z+.72],.073,tan)
 }
 function rail(q,a,b,y,z){
  B(q,(a+b)*.5,y+.94,z,b-a,.13,.16,brass);
  let n=Math.ceil((b-a)/2.6);
  for(let i=0;i<=n;i++){
   let x=a+i/n*(b-a);C(q,x,y+.51,z,.105,1.02,sea,10);ell(q,x,y+1.08,z,.16,.163,.16,glow,8,4)
  }
 }
 // NW. The stepped lid of a tin of needles leads to the sorting loft.
 const deck=3.35;
 B(g,-18.5,1.6,-20,22,3.2,11.96,sea);
 B(g,-18.5,deck-.155,-20,22.36,.31,12,teal);
 B(g,-18.5,2.98,-20,22.31,.205,11.94,brass);
 B(g,-18.5,.16,-20,22.18,.32,11.96,pine);
 box(-18.5,deck*.5,-20,22.36,deck,12);
 for(let [x,w] of [[-26.1,5.85],[-20.18,5.65],[-9.46,3.62]]){
  B(g,x,1.56,-13.99,w,2.15,.135,ink);B(g,x,1.56,-13.89,w-.24,1.98,.09,teal);
  disk(g,x,1.61,-13.68,.29,.27,brass);B(g,x,.97,-13.82,w*.34,.26,.08,pearl)
 }
 for(let i=0;i<10;i++){
  const h=deck*(i+1)*.1,z=-5.45-i*.9,w=5.08;
  B(g,-14,h*.5-.018,z,w,h-.036,.898,i%2?pine:dark);
  B(g,-14,h-.025,z,w+.12,.05,.9,tan);
  B(g,-14,h-.038,z,3.67,.105,.931,red);
  for(let a of [-1,1])B(g,-14+a*1.53,h+.017,z,.102,.014,.86,brass);
  box(-14,h*.5,z,w,h,.9)
 }
 for(let a of [-1,1]){
  let x=-14+a*2.42;
  cord(g,[x,1.21,-5.35],[x,4.34,-13.99],.079,brass);
  for(let i of [0,3,6,9])C(g,x,deck*(i+1)*.1+.43,-5.45-i*.9,.094,1.04,sea,9)
 }
 for(let [a,b] of [[-29,-16.48],[-11.52,-7.56]]){
  rail(g,a,b,deck,-14.18);box((a+b)*.5,deck+.47,-14.18,b-a,.94,.19)
 }
 const loft=group(g,-18.5,deck,-23.08);
 B(loft,0,4.35,0,21.97,8.7,5.58,pine);box(-18.5,deck+4.35,-23.08,21.97,8.7,5.58);
 B(loft,0,8.7,0,22.36,.29,5.92,ink);
 B(loft,0,8.48,0,22.14,.163,5.81,brass);
 B(loft,0,4.54,2.81,21.95,.31,.32,dark);
 for(let i=0;i<4;i++){
  let x=-8.16+i*5.44;
  B(loft,x,4.37,2.79,5.27,8.35,.13,[teal,red,sea,plum][i]);
  bunk(loft,x,6.47,2.92,3,2.45,i%2?red:mint);
  if(!i||i===3){
   for(let j=0;j<3;j++)for(let k=0;k<2;k++){
    let xx=x+(k-.5)*2.14,yy=.85+j*1.14;
    B(loft,xx,yy,2.94,2,1.03,.22,ink);
    B(loft,xx,yy-.36,3.14,2,.3,.57,tan);
    if(rand()<.8)B(loft,xx+.1,yy-.08,3.21,1.3,.6,.12,pearl).rotation.z=(rand()-.5)*.36
   }
  }else bunk(loft,x,1.88,2.93,3.3,2.33,i===1?red:teal,true)
 }
 awning(loft,0,4.45,3.58,11.1,11,teal);
 label(loft,0,5.18,3.72,5.28,2);
 spool(loft,6.3,8.87,0,2.31,4.53,red);
 spool(loft,1.9,8.87,0,1.88,3.52,teal);
 cloth(loft,-5.8,8.93,2.86,4.38,4.6);
 B(loft,-5.8,10.03,1.48,4.34,2.38,2.64,dark);
 // A parcel in brown paper and the letter that slipped out of its wrapping.
 function pack(q,x,y,z,c,s=1){
  const f=group(q,x,y,z);f.scale.setScalar(s);
  B(f,0,.48,0,1.68,.96,1.13,c);
  B(f,0,.48,0,.15,1,1.15,pearl);B(f,0,.48,0,1.7,1,.13,pearl);
  B(f,.42,.63,.572,.46,.38,.039,pearl);B(f,.51,.68,.601,.16,.16,.022,red)
 }
 pack(g,-26.36,deck,-16.75,tan,1.24);pack(g,-26.36,deck+1.24,-16.75,red,.87);
 box(-26.36,deck+1.055,-16.75,2.07,2.11,1.4);
 pack(g,-24.29,deck,-17.61,coral);box(-24.29,deck+.49,-17.61,1.68,.98,1.13);
 const letter=group(g,-23.03,deck+.023,-16.73);letter.rotation.y=.45;
 B(letter,0,0,0,1.16,.042,.78,pearl);
 for(let a of [-1,1])B(letter,.28*a,.024,-.16,.66,.018,.027,pine).rotation.y=a*.63;
 C(letter,0,.039,.051,.12,.036,red,11);
 S.shade(-26.22,deck,-16.75,3.48,2.38,.28);S.shade(-24.4,deck,-17.61,2.83,2.24,.28);
 for(let a of [-1,1]){
  cord(loft,[a*4.2,4.35,3.9],[a*4.2,3.04,3.9],.035,ink);
  C(loft,a*4.2,2.97,3.9,.26,.15,brass,10);
  ell(loft,a*4.2,2.61,3.9,.32,.34,.32,lit)
 }
 // The chain ends at a torn eyelet. Kip's loose hook sits in the velvet catch tray.
 const hoist=group(g,-20,deck,-17.47);
 B(hoist,0,.29,0,3.36,.58,1.47,dark);B(hoist,0,.64,0,3.48,.16,1.57,brass);
 B(hoist,0,.72,.23,3.2,.058,.94,plum);box(-20,deck+.35,-17.47,3.42,.7,1.53);
 for(let a of [-1,1]){
  let x=1.37*a;B(hoist,x,1.88,-.55,.25,2.35,.34,sea);disk(hoist,x,2.85,-.31,.16,.17,brass,10)
 }
 const drum=group(hoist,0,2.85,-.56);drum.rotation.z=pi/2;spool(drum,0,-1.12,0,.67,2.24,brass);
 cord(hoist,[0,2.82,-.02],[0,2.09,.13],.048,red);
 disk(hoist,0,2.09,.15,.13,.15,brass);
 cord(hoist,[1.57,2.85,-.55],[1.97,2.85,-.55],.078,brass);
 B(hoist,1.95,2.62,-.55,.145,.56,.15,red);disk(hoist,1.95,2.37,-.42,.1,.31,brass);
 const hook=new T.Group();
 const bend=[[-.55,.37],[-.15,.16],[.31,.19],[.53,-.072],[.44,-.35],[.12,-.44],[-.04,-.24]];
 for(let i=1;i<bend.length;i++)cord(hook,[...bend[i-1],0],[...bend[i],0],.082,glow);
 mesh(hook,new T.TorusGeometry(.151,.068,6,13),brass,-.63,.44,0);
 S.hook49=animated(hook,-20,4.66,-17,(m,t)=>{m.position.y=4.66+.058*sin(t*2.53);m.rotation.y=.43*sin(t*1.72)});
 S.shade(-14,0,-7,7.45,6.24,.28);S.shade(-19,0,-14.1,21,3,.28);S.shade(-20,deck,-17.5,4.5,2.65,.28);
 yield;
 // NE. A working loom. The shuttle tucks into the timber cheeks at each end.
 const loom=group(g,17.7,0,-20);
 box(17.7,6,-20,18.34,12,5.2);
 B(loom,0,.48,0,18.44,.96,5.41,pine);
 for(let a of [-1,1]){
  B(loom,a*8.37,6.17,0,1.28,12.34,2.9,tan);
  B(loom,a*8.37,12.28,0,1.49,.44,3.09,brass);
  button(loom,a*8.37,10.48,1.62,.99,red);
  cord(loom,[a*8.37,4.77,0],[a*8.37,.68,2.43],.4,pine);
  const x=a*6.2;
  spool(loom,x,.96,.89,1.34,3.17,a<0?mint:red);
  cord(loom,[x,3.9,.89],[x,9.8,-.11],.066,a<0?mint:red)
 }
 B(loom,0,11.28,0,16.44,.78,1.5,pine);
 for(let i=0;i<29;i++){
  let x=(i-14)*.391;
  B(loom,x,6.55,0,.037,8.99,.04,i%4?pearl:brass)
 }
 cloth(loom,0,8.07,.26,11.27,6.42);
 B(loom,0,11.26,.35,11.6,.2,.16,brass);
 B(loom,0,4.84,.35,11.59,.16,.15,brass);
 B(loom,0,3.36,.68,14.83,.27,.62,tan);label(loom,0,11.9,.96,6.36,1);
 const shuttle=new T.Group();ell(shuttle,0,0,0,1.73,.38,.38,coral,16);
 B(shuttle,0,0,.35,1.25,.28,.061,pearl);
 animated(shuttle,17.7,3.94,-19.27,(m,t)=>{m.position.x=17.7+5.29*sin(2.17*t);m.rotation.z=.073*cos(4.34*t)});
 S.shade(17.7,0,-18.66,21,9,.28);
 // Felt repair table and a little stuffed whale whose old seam has split.
 const whale=group(g,17.3,0,-11.72);
 box(17.3,.76,-11.72,8.8,1.52,4.1);S.shade(17.3,0,-11.72,11,6,.28);
 B(whale,0,.72,0,8.62,1.44,3.93,sea);B(whale,0,1.43,0,8.91,.19,4.06,teal);
 B(whale,0,.83,2,8.65,.21,.13,brass);label(whale,0,.79,2.12,2.84,5);
 ell(whale,-.34,2.69,0,2.36,1.35,1.34,mint,22,12);
 ell(whale,-.44,2.32,0,2.23,.84,1.35,pearl,20,10);
 for(let a of [-1,1]){
  let v=group(whale,2.28,3.24,a*.5);v.rotation.x=-.67*a;ell(v,0,0,0,.67,.93,.29,mint,12,6);
  let e=group(whale,-1.44,2.9,1.143*a);if(a<0)e.rotation.y=pi;
  button(e,0,0,0,.275,ink);
  ell(whale,.34,2.26,1.25*a,.76,.38,.31,teal);
 }
 for(let i=0;i<7;i++){
  const a=(i-2)*.305;
  B(whale,-.53,2.69+1.34*cos(a),1.34*sin(a),.31,.068,.105,red).rotation.x=a
 }
 for(let i=0;i<4;i++)ell(whale,.45+i*.24,3.93,.12*sin(i*4),.33,.32,.31,pearl);
 spool(whale,-3.32,1.54,.64,.56,1.14,red);
 // SW. A chipped tea tin is the venue for the night shift's tea break.
 const tea=group(g,-24.6,0,14.96);tea.rotation.y=pi*.5;
 for(let [w,d] of [[10.26,3.59],[8.66,6.32],[6.33,8.66],[3.59,10.26]])box(-24.6,4.86,14.96,w,9.72,d);
 box(-19.28,1.74,14.96,.72,3.48,2.54);S.shade(-23,0,14.96,13,14,.28);
 C(tea,0,4.58,0,5.13,9.16,red,32);
 for(let y of [.29,4.7,8.67,9.17])C(tea,0,y,0,5.23,.23,brass,32);
 C(tea,0,9.49,0,5.43,.54,sea,32);C(tea,0,9.83,0,5.27,.21,mint,32);
 C(tea,0,10.77,0,1.13,1.68,tan,16,1.38);C(tea,0,11.6,0,1.4,.26,brass,16);
 for(let i=-2;i<=2;i++){
  let p=group(tea);p.rotation.y=i*.666;
  bunk(p,0,6.68,5.08,2.27,2.42,sea);
  if(i)bunk(p,0,2.72,5.08,2.24,2.43,teal,i===1)
 }
 B(tea,0,1.83,5.16,2.67,3.62,.37,dark);B(tea,0,1.71,5.39,2.31,3.42,.14,teal);
 disk(tea,0,2.5,5.54,.72,.18,brass);disk(tea,0,2.5,5.66,.58,.088,lit);
 disk(tea,.72,1.29,5.58,.11,.19,brass);
 label(tea,0,4.9,5.52,4.66,3);
 awning(tea,0,4.19,5.95,4.96,7,teal);
 // A salvaged measuring tape and a rack of buttons above the tea room wall.
 const wall=group(g,-15.12,0,25.45);wall.rotation.y=pi;
 B(wall,0,6.52,0,12.47,8.33,.25,ink);B(wall,0,6.52,.16,12.21,8.12,.12,teal);
 label(wall,0,10.68,.27,5.76,6);
 for(let i=-2;i<=2;i++)for(let j=0;j<3;j++){
  const x=2.27*i,y=4.03+j*2.24;
  if(i===2&&j===1)continue;
  button(wall,x,y,.41,.91-(i+j+3)%3*.12,[coral,red,sea,brass,plum][(i+j+3)%5])
 }
 const ruler=group(g,29.63,0,-12.11);ruler.rotation.y=-pi*.5;
 B(ruler,0,8.21,0,2.35,16.42,.22,brass);
 for(let i=1;i<50;i++){
  const span=i%3?.6:1.29;B(ruler,1.13-span*.5,i*.327,.14,span,.085,.07,dark)
 }
 const table=group(g,-12.85,0,13.55);
 box(-12.85,.68,13.55,4.6,1.36,4.6);S.shade(-12.85,0,13.55,7,6.89,.28);
 C(table,0,.61,0,1.21,1.22,plum,20,1.8);C(table,0,1.21,0,2.57,.22,tan,30);
 C(table,0,1.33,0,2.35,.056,pearl,30);
 ell(table,0,1.94,0,.77,.62,.77,teal,16,8);
 C(table,0,2.49,0,.47,.14,mint,16);ell(table,0,2.67,0,.157,.139,.157,brass);
 cord(table,[.42,1.77,0],[1.14,2.32,0],.18,teal);
 mesh(table,new T.TorusGeometry(.353,.086,6,13),teal,-.78,2.05,0);
 for(let i of [0,2.24,4.08]){
  const u=sin(i),v=cos(i),x=-12.85+u*3.78,z=13.55+v*3.78;
  C(table,u*1.78,1.57,v*1.78,.27,.42,red,12,.216);
  C(table,u*1.78,1.79,v*1.78,.251,.034,dark,12);
  spool(g,x,0,z,.84,1.01,i?coral:teal);box(x,.5,z,1.45,1,1.45);S.shade(x,0,z,2.5,2.5,.28)
 }
 yield;
 // SE. Sliding matchboxes, open at different depths. Sleeping places for
 // the night shift. A little laundry line drips onto a patchwork blanket.
 const flats=group(g,19.91,0,21.14);flats.rotation.y=pi;
 for(let i=0;i<3;i++){
  const x=[.4,1.17,-.75][i],z=[.8,-.3,-.72][i],y=i*4.12,c=[plum,sea,red][i];
  B(flats,x,y+2,z,16.2,4,7.81,c);
  box(19.91-x,y+2,21.14-z,16.2,4.122,7.81);
  for(let a of [.086,4.046])B(flats,x,y+a,z,16.45,.15,7.97,tan);
  for(let j of [-1,0,1])bunk(flats,x+j*5.2,y+2.03,z+3.933,3.93,2.58,i===2?mint:coral,(i+j)%2===0);
  button(flats,x-7.36,y+2.41,z+4.24,.44,brass)
 }
 S.shade(19.91,0,16.72,21,5,.28);
 label(flats,.2,12.75,3.27,7.32,4);
 spool(flats,-5.4,12.36,-.62,1.93,4,teal);
 spool(flats,-2.2,12.36,-.6,1.24,2.69,red);
 const quilt=group(g,18.43,0,10.63);
 cloth(quilt,0,.026,0,7.4,12.64,-1,true).rotation.y=1.42;
 for(let [x,z,h,c] of [[10.22,12,5.73,mint],[25.82,8,5.52,coral]]){
  spool(g,x,0,z,1.62,h,c);box(x,h*.5,z,2.92,h,2.92);S.shade(x,0,z,4.92,4.92,.28)
 }
 const line=group(g,18.02,0,10);line.rotation.y=.251;
 for(let a of [-1,1]){
  cord(line,[a*8,5.48,0],[a*8,8.01,0],.094,tan);
  ell(line,a*8,8.08,0,.239,.239,.239,brass);
  cord(line,[a*8,7.88,0],[0,6.63,0],.048,pearl);
  for(let i=0;i<3;i++){
   const x=a*(1.42+2.26*i),y=6.63+1.25*Math.abs(x)/8;
   let sock=group(line,x,y,0);sock.rotation.z=a*.155;
   const c=[teal,brass,red][i];
   B(sock,0,-.88,0,1,1.8,.13,c);
   B(sock,0,-.26,0,1.06,.42,.18,pearl);
   B(sock,0,-.71,0,1.017,.18,.14,pearl);
   B(sock,.21*a,-1.83,0,1.4,.62,.13,c);
   ell(sock,.92*a,-1.83,0,.33,.315,.071,pearl);
   B(sock,0,0,0,.19,.53,.26,tan).rotation.z=.133
  }
 }
 // Garland. Real droop between anchors, faceted paper flags and milk-glass lights.
 for(let side of [-1,1]){
  const thread=group(g,0,0,side*8.38);thread.rotation.y=.092*side;
  function knot(i){let u=i/9;return [u*29.23,8.68+u*u*6.27,0]}
  for(let i=-9;i<9;i++){
   let p=knot(i);cord(thread,p,knot(i+1),.044,dark);
   const [x,y]=p,h=.37+rand()*.57;
   cord(thread,p,[x,y-h,0],.048,dark);
   C(thread,x,y-h,0,.2,.32,brass,9);ell(thread,x,y-h-.423,0,.334,.433,.334,i%2?glow:lit,11,6);
   let flag=new T.ConeGeometry(.76,1.32,4);
   let v=mesh(thread,flag,[coral,brass,teal,mint][(i+9)%4],x+1.58,(y+knot(i+1)[1])*.5-.62,0);
   v.scale.z=.053;v.rotation.z=pi+Math.atan2(knot(i+1)[1]-y,3.2)
  }
 }
}

// No. 26 • PAPERPORT. The Folds built their airfield inside a wooden mail
// crate, with a salvaged model railway for the sorting belt. All distances
// are toy scale. Keep the four approaches and the west-to-east runway clear.
function* aerie49(S){
 const g=S.g, L=S.live, navy=0x142f4a,ink=0x173c5a,blue=0x27597f,sky=0x7cd7e3,sea=0x179597,teal=0x11646f,
       red=0xd54137,rust=0x9a3431,coral=0xff6b47,gold=0xffbb39,honey=0xd77a28,tan=0xbb7546,wood=0x813e2c,
       paper=0xffedc4,milk=0xfff7d8,linen=0xe8c58a,light=flat(0xffe69b),lume=flat(0xfff7cf);
 const b=cube,post=(a,x,y,z,r,h,c,n=12)=>cyl(a,x,y,z,r,h,c,n);
 function dot(a,x,y,z,r,d,c,n=16){const v=post(a,x,y,z,r,d,c,n);v.rotation.x=pi/2;return v}
 function pl(a,x,y,z,w,h,c){return mesh(a,new T.PlaneGeometry(w,h),c,x,y,z)}
 function print(w,h,draw){return new T.MeshLambertMaterial({map:tex(w,h,draw)})}
 function fold(a,c,...v){
   const geo=new T.BufferGeometry(),pts=[];
   for(let i=1;i<v.length-1;i++)pts.push(...v[0],...v[i],...v[i+1],...v[0],...v[i+1],...v[i]);
   geo.setAttribute('position',new T.Float32BufferAttribute(pts,3));geo.computeVertexNormals();mesh(a,geo,c)
 }
 function animate(x,y,z,fn){const tmp=new T.Group();fn(tmp);const o=batch(tmp);L.add(o);o.position.set(x,y,z);return o}
 function line(c,stroke,width,...points){
   c.beginPath();c.strokeStyle=stroke;c.lineWidth=width;c.moveTo(points[0],points[1]);
   for(let i=2;i<points.length;i+=2)c.lineTo(points[i],points[i+1]);c.stroke()
 }
 function text(c,msg,x,y,size,col,w){
   c.fillStyle=col;c.font=size+'px Lilita, sans-serif';c.textBaseline='middle';c.textAlign='center';c.fillText(msg,x,y,w)
 }
 // The field was painted on the underside of a souvenir puzzle map.
 const airfield=print(1200,1040,c=>{
   c.fillStyle='#c98b51';c.fillRect(0,0,1200,1040);
   for(let i=0;i<16;i++){
     const y=65*i,shift=i*157%413;
     c.fillStyle=['#dca663','#d09656','#d79f5e','#dfaa6c','#d09353'][i%5];c.fillRect(0,y,1200,63);
     for(let x=shift;x<1200;x+=413)line(c,'#9b5b3f',1.8,x,y,x,y+64);
     for(let j=0;j<7;j++){const xx=(i*63+j*211)%1200,yy=y+((j*11+13*i)%53)+5;
       line(c,'#b4764245',2,xx,yy,xx+66,yy+2,xx+142,yy,xx+178,yy+3)}
   }
   c.fillStyle='#40999b';c.fillRect(509,0,182,1040);
   for(let x of [515,685])line(c,'#ffeac1',3,x,0,x,1040);
   for(const y of [126,914]){
     c.save();c.translate(600,y);if(y>500)c.rotate(Math.PI);
     for(let j=0;j<2;j++)line(c,'#ffedc7',8,-31,j*24,0,j*24-12,31,j*24);
     c.restore()
   }
   c.fillStyle='#a46849';c.fillRect(0,425,1200,192);
   c.fillStyle='#244862';c.fillRect(0,426,1200,186);
   for(let y of [428,596]){
     c.fillStyle='#ffeace';c.fillRect(0,y,1200,14);
     for(let x=-8;x<1200;x+=70){
       c.fillStyle='#db4b39';c.beginPath();c.moveTo(x,y);c.lineTo(x+30,y);c.lineTo(x+40,y+14);c.lineTo(x+10,y+14);c.fill()
     }
   }
   c.fillStyle='#ffe8b3';
   for(let x of [0,1161])for(let j=0;j<6;j++)c.fillRect(x,457+j*23,39,10);
   for(let x=157;x<1060;x+=72)if(Math.abs(x-590)>92)c.fillRect(x,516,31,7);
   for(const x of [95,1105]){
     c.save();c.translate(x,520);c.rotate(x===95?pi/2:-pi/2);text(c,'26',0,0,79,'#ffeac1',95);c.restore();
   }
   c.save();c.translate(600,520);
   for(let i=0;i<2;i++){c.beginPath();c.arc(0,0,53+i*10,0,tau);c.strokeStyle='#eeb454';c.lineWidth=3-i;c.stroke()}
   for(let i=0;i<8;i++){c.rotate(pi/4);c.fillStyle=i%2?'#f0b245':'#ffdf9b';c.beginPath();c.moveTo(0,-9);c.lineTo(i%2?46:30,0);c.lineTo(0,9);c.fill()}
   c.restore();
   for(const [x,y,n] of [[257,263,'01'],[911,305,'02'],[314,829,'03'],[985,810,'04']]){
     c.save();c.translate(x,y);if(y<500)c.rotate(pi);
     c.strokeStyle='#fff1b6';c.lineWidth=3;c.setLineDash([16,10]);c.strokeRect(-161,-117,322,244);
     c.setLineDash([]);text(c,n,0,-92,34,'#fff3b2',54);c.restore()
   }
 });
 pl(g,0,0,0,60,52,airfield).rotation.x=-pi/2;
 yield;
 // Five enamel signs share one printed sheet.
 const sheet=print(1024,640,c=>{
   const labels=['PAPERPORT','THE  FOLDS','AIR  POST','HANGAR  03','FLIGHT  DECK','PARCEL ROW'];
   for(let i=0;i<6;i++){
     const x=i%2*512,y=(i>>1)*200;
     c.fillStyle=i===2?'#a32f31':i===3?'#225763':i===5?'#a14a2e':'#13364f';c.fillRect(x,y,512,200);
     c.strokeStyle='#f4c05b';c.lineWidth=5;c.strokeRect(x+14,y+15,484,170);
     const cx=x+256,cy=y+100;
     text(c,labels[i],cx,cy+4,96,'#fff0ca',437);
     for(let j of [-1,1]){
       line(c,'#eaae48',4,cx-58,cy+64*j,cx+58,cy+64*j);
       for(let k of [-1,1]){c.fillStyle='#ffcf66';c.beginPath();c.arc(cx+73*k,cy+64*j,5,0,tau);c.fill()}
     }
   }
 });
 function name(a,n,x,y,z,w,h){
   const sign=pl(a,x,y,z,w,h,sheet),uv=sign.geometry.attributes.uv;
   for(let j=0;j<uv.count;j++)uv.setXY(j,(n%2*512+3+uv.getX(j)*506)/1024,1-((n>>1)*200+3+(1-uv.getY(j))*194)/640);
   b(a,x,y,z-.23,w+.17,h+.17,.26,gold)
 }
 function wing(a,x,y,z,s,span){
   for(let k=0;k<3;k++){
     const u=span*(1-.16*k),v=.22*span,off=.8*v*k;
     fold(a,k===1?gold:paper,[x,y-off,z],[x+s*u,y+.4*v-off,z],[x+s*(u-.18*span),y-.21*v-off,z],[x,y-.64*v-off,z]);
   }
 }
 const skyChart=print(1024,512,c=>{
   const wash=c.createLinearGradient(0,0,0,512);wash.addColorStop(0,'#153854');wash.addColorStop(.64,'#38849b');wash.addColorStop(1,'#8bc6c1');
   c.fillStyle=wash;c.fillRect(0,0,1024,512);
   for(let i=0;i<1024;i+=32)line(c,'#fbffe219',1,i,0,i,512);
   for(let y=0;y<512;y+=32)line(c,'#fbffe219',1,0,y,1024,y);
   c.strokeStyle='#ffda81';c.lineWidth=4;c.setLineDash([12,9]);
   c.beginPath();c.moveTo(0,148);c.bezierCurveTo(102,46,367,223,267,234);c.bezierCurveTo(166,244,361,-14,648,84);c.bezierCurveTo(987,207,798,-15,755,119);c.bezierCurveTo(697,289,966,119,1024,147);c.stroke();
   for(let i=0;i<43;i++){
     const x=(53*i+93)%1024,y=(163*i+92)%310+15,r=i%4+2;
     line(c,'#ffebbb',2,x-r,y,x+r,y);line(c,'#ffebbb',2,x,y-r,x,y+r)
   }
   for(const [x,y,r] of [[171,248,45],[62,70,18],[375,116,24],[716,184,36],[932,115,26],[871,272,48]]){
     c.fillStyle='#e5f4e6';for(let i=-1;i<=1;i++){c.beginPath();c.arc(x+i*r,y,r*(1-.35*Math.abs(i)),pi,tau);c.fill()}
     c.fillRect(x-r*1.64,y-1,r*3.28,3)
   }
 });
 for(let i=0;i<4;i++){
   const frame=group(g),d=i%2?29.85:25.85,w=i%2?52:60;
   frame.rotation.y=-i*pi/2;
   const wall=group(frame,0,0,-d);
   function panel(x,y,W,H){
     const u=pl(wall,x,y,0,W,H,skyChart).geometry.attributes.uv;
     for(let j=0;j<u.count;j++)u.setXY(j,(x+(u.getX(j)-.5)*W)/w+.5,(y+(u.getY(j)-.5)*H)/22);
   }
   panel(0,15.5,w,13);
   for(let s of [-1,1]){
     const W=w/2-5,X=s*(W/2+5);
     panel(X,4.5,W,9);
     for(const [y,h,c] of [[1.38,2.76,teal],[.26,.48,navy],[2.86,.24,gold],[3.08,.18,milk],[9.44,.87,blue],[9.93,.16,gold]])b(wall,X,y,.12,W,h,.2,c);
     for(const dx of [5.46,w/2-1,16]){
       b(wall,s*dx,5,.41,.84,10,.62,ink);
       b(wall,s*dx,5,.74,.31,9,.07,sea);
       for(const y of [.42,8.68,9.67])b(wall,s*dx,y,.46,1,.35,.81,gold);
     }
     b(wall,s*5.5,6.38,.89,.45,2.4,.32,light);
     for(const y of [5.2,7.56])b(wall,s*5.5,y,.89,.72,.21,.51,honey)
   }
   b(wall,0,9.58,.38,12,1.1,.9,navy);
   for(let j=-6;j<7;j++)b(wall,j*.84,9.54,.85,.84,.52,.11,j%2?red:paper);
   if(i%2){
     const W=i===1?16.5:12;
     name(wall,i===1?0:1,0,13.37,1.4,W,5);
     for(let s of [-1,1])wing(wall,W/2*s,15.54,1,s,6.7);
     for(let j=-5;j<=5;j++)dot(wall,1.07*j,10.41,1.02,.145,.21,light,8)
   }else{
     for(const s of [-1,1])b(wall,s*3.1,10.38,.35,4,.32,.47,sea)
   }
   for(const [y,h,c] of [[21.5,.8,ink],[21,.16,gold]])b(wall,0,y,.4,w,h,.72,c);
 }
 b(g,0,21.93,0,60,.1,52,navy);
 for(let x=-24;x<=24;x+=8){
   b(g,x,21.19,0,.6,1.22,51,blue);
   b(g,x,20.59,0,.92,.18,51,teal);
   for(const s of [-1,1]){
     b(g,x,19.4,20*s,.57,5,.58,teal).rotation.x=s*.87;
     b(g,x,20.15,13*s,.73,.68,1.93,honey);b(g,x,19.74,13*s,.59,.18,1.69,light)
   }
 }
 yield;
 // Airmail queue. The brass hook on the eccentric pulls a fresh letter
 // along the rollers on each revolution. In the jam it never clears the slot.
 function letter(a,x,y,z,size,seal){
   const q=group(a,x,y,z);q.scale.setScalar(size);
   b(q,0,0,0,1.5,.9,.095,paper);
   fold(q,linen,[-.745,.444,.055],[.745,.444,.055],[0,-.18,.055]);
   fold(q,milk,[-.745,.444,.06],[.745,.444,.06],[0,-.115,.06]);
   dot(q,0,-.08,.078,.117,.04,seal,9);return q
 }
 const desk=group(g,16,0,-15.22);
 S.shade(16,.023,-15.22,14,10,.48);S.box(16,4,-16,12,8,6.6);S.box(16,1.46,-11.85,12,2.92,1.7);
 for(const x of [11.4,20.6])S.box(x,3.86,-12.13,2.03,2.15,2);
 b(desk,0,3.89,-.94,11.8,7.78,6.33,sea);
 b(desk,0,1.21,3.13,11.72,2.42,2,ink);
 b(desk,0,.22,3.22,11.98,.4,2.15,teal);
 b(desk,0,1.38,4.16,11,.98,.13,blue);
 for(const s of [-1,1]){
   b(desk,5.46*s,4,.26,.94,8,4.35,teal);b(desk,5.46*s,4.68,2.49,.5,4.58,.19,gold);
   for(let j=-2;j<=2;j++)b(desk,5.46*s,4.68+.76*j,2.62,.55,.34,.12,red).rotation.z=.28;
   b(desk,4.6*s,3.75,3.08,1.93,2.16,1.91,red);
   b(desk,4.6*s,3.64,4.07,1.66,1.58,.12,rust);
   b(desk,4.6*s,4.85,3.08,2.1,.25,2.08,paper);
   b(desk,3.591*s,3.62,3.3,.12,1.38,.59,navy);
   post(desk,4.6*s,5.19,3.21,.42,.42,light);
   post(desk,4.6*s,5.43,3.21,.47,.105,honey)
 }
 b(desk,0,2.51,3.05,12,.3,2.35,gold);
 b(desk,0,2.71,3.41,7.4,.14,1.37,navy);
 for(let j=-8;j<=8;j++)dot(desk,j*.42,2.82,3.47,.174,1.12,sky,9);
 b(desk,0,5.1,2.3,9.55,4.71,.22,ink);
 for(let i of [-1,1])for(let j=-1;j<=1;j++){
   const x=i*3.21,y=5.46+j*1.13;
   b(desk,x,y,2.43,2.2,1.02,.23,wood);
   b(desk,x,y,2.55,2,.86,.12,navy);
   if(j!==i)letter(desk,x-.2*i,y-.1,2.63,.8,i>0?red:gold).rotation.z=.06*j;
 }
 b(desk,0,7.72,-.73,12.6,.54,7.58,ink);b(desk,0,7.98,-.7,12.83,.16,7.67,gold);
 name(desk,2,0,8.52,3.35,7.6,2.15);
 for(const i of [-1,1])wing(desk,i*3.84,9.23,3.03,i,2.31);
 b(desk,0,5.36,2.5,4.22,3.8,.22,blue);
 dot(desk,0,5.36,2.67,1.77,.14,navy,32);
 dot(desk,0,5.36,2.77,1.59,.1,teal,32);
 for(let j=-2;j<=2;j++){
   let x=j*1.91;
   b(desk,x,1.38,4.27,1.52,.6,.18,j===0?gold:teal);
   b(desk,x,1.38,4.38,1.12,.22,.1,j===0?ink:linen)
 }
 // A tiny commemorative stamp printed on both flanks of the sorter.
 const stamp26=print(384,444,c=>{
   c.fillStyle='#154654';c.fillRect(0,0,384,444);
   c.fillStyle='#fff3cf';c.fillRect(16,16,352,412);
   c.fillStyle='#154654';
   for(let j=0;j<12;j++)for(let k of [16,368]){
     c.beginPath();c.arc(k,24+j*36,7,0,tau);c.fill()
   }
   for(let j=0;j<10;j++)for(let k of [16,428]){
     c.beginPath();c.arc(30+j*36,k,7,0,tau);c.fill()
   }
   c.fillStyle='#1d5781';c.fillRect(34,34,316,376);
   c.fillStyle='#287f94';c.fillRect(42,42,300,298);
   c.beginPath();c.fillStyle='#ffbc41';c.arc(198,191,113,0,tau);c.fill();
   for(let j=0;j<6;j++){c.fillStyle=j%2?'#fa8551':'#fca14c';c.fillRect(46,196+j*22,292,11)}
   c.fillStyle='#f8e8c0';c.beginPath();c.moveTo(76,143);c.lineTo(326,82);c.lineTo(187,275);c.lineTo(157,202);c.fill();
   c.fillStyle='#eb4137';c.beginPath();c.moveTo(120,265);c.lineTo(163,191);c.lineTo(326,82);c.lineTo(159,213);c.fill();
   line(c,'#153957',5,84,144,157,201,319,87);
   text(c,'26',91,83,64,'#fff5da',84);
   text(c,'AIR • MAIL',192,374,51,'#fff5da',274)
 });
 for(const s of [-1,1]){
   const a=group(desk,5.99*s,4,-.73);a.rotation.y=pi*s/2;
   b(a,0,0,0,5.15,6.88,.14,teal);pl(a,0,0,.14,4.94,5.82,stamp26);
   for(const sy of [-1,1])b(a,0,sy*3.32,.15,5.3,.17,.21,ink)
 }
 for(const s of [-1,1]){
   letter(desk,4.61*s,3.61,4.25,.77,s===1?sea:red);
   for(let j of [-1,1])dot(desk,4.6*s+j*.65,4.15,4.21,.08,.09,gold,8)
 }
 const rotor=animate(16,5.36,-12.24,a=>{
   for(let j=0;j<6;j++)b(a,0,0,0,2.94,.29,.23,gold).rotation.z=j*pi/6;
   dot(a,0,0,.13,1.24,.19,honey,24);dot(a,0,0,.25,1.07,.12,paper,24);
   for(let j=0;j<3;j++)b(a,0,0,.365,1.92,.19,.14,red).rotation.z=j*pi/3;
   dot(a,0,0,.44,.44,.23,rust);dot(a,0,0,.62,.29,.18,gold);dot(a,0,0,.724,.182,.065,navy,10)
 });
 const hook=animate(16,5.36,-11.36,a=>{
   dot(a,0,0,-.072,.158,.27,gold,9);
   b(a,0,-.7,0,.13,1.45,.14,gold);
   rod12(a,[0,-1.35,0],[.23,-1.6,0],.09,gold);rod12(a,[.23,-1.6,0],[.55,-1.43,0],.09,gold);
   rod12(a,[.55,-1.43,0],[.55,-1.23,0],.09,gold)
 });
 const mail=animate(16,3.53,-11.96,a=>letter(a,0,0,0,1.23,red));
 const led=dot(L,16,1.38,-10.74,.224,.14,flat(red));
 let wheel=0;
 S.tick((dt,t)=>{
   const works=S.flag('sorted');
   if(works)wheel=(wheel+dt*2.72)%tau;
   rotor.rotation.z=hook.rotation.z=works?-wheel:.11*sin(9*t);
   hook.visible=works;
   mail.position.x=works?16+9.45*(wheel/tau-.5):14.34;
   mail.rotation.z=works?.04*sin(19*t):.31;
   mail.visible=!works||Math.abs(mail.position.x-16)<4.13;
   led.material.color.setHex(works?0x94ffcf:sin(4*t)>.14?0xff5137:0xb22228)
 });
 hook.visible=S.flag('sorted');
 // Beacon, built from a stack of striped model paint tins.
 const mast=group(g,25.12,0,-20.1);
 S.box(25.12,7,-20.1,4.7,14,4.7);S.shade(25.12,.025,-20.1,7.4,7.4,.47);
 for(let i=0;i<6;i++)post(mast,0,1.05+2.1*i,0,2.61,2.1,i%2?paper:red,24);
 for(let i=0;i<3;i++)post(mast,0,.18+i*6.21,0,2.76,.29,navy,24);
 for(let i=0;i<3;i++){dot(mast,0,2+4*i,2.56,.68,.18,ink);dot(mast,0,2+4*i,2.7,.54,.15,light)}
 post(mast,0,12.8,0,3.52,.49,blue,24);
 post(mast,0,13.09,0,3.61,.16,gold,24);
 post(mast,0,14.7,0,1.96,3.2,ink,24);
 const lamp=animate(25.12,14.7,-20.1,a=>{
   for(let i=0;i<8;i++){const p=group(a);p.rotation.y=i*pi/4;b(p,0,0,1.88,1.42,2.45,.53,i%4?gold:paper)}
 });
 S.tick((dt,t)=>lamp.rotation.y=t*1.16);
 cyl(mast,0,17,0,.26,1.9,red,24,3.4);post(mast,0,16.1,0,3.45,.2,rust,24);post(mast,0,18.52,0,.114,1.99,gold);
 fold(mast,gold,[0,19.42,0],[-2.58,18.89,0],[0,18.34,0]);
 yield;
 // Envelope lodgings. The split gables are the two halves of a folded
 // letter, and the wax seal on each one is a little porthole.
 function house(x,y,z,face,col,trim,h=5.85){
   const a=group(g,x,y,z);a.rotation.y=face;
   S.box(x,y+h/2,z,7,h,6.1);S.shade(x,y+.027,z,10,8.4,.44);
   b(a,0,h/2,0,7,h,6.1,paper);b(a,0,.46,0,7.14,.9,6.24,col);
   b(a,0,.98,0,7.21,.16,6.3,trim);
   b(a,0,2,3.156,2.48,4,.22,wood);b(a,0,1.91,3.29,2.03,3.8,.16,col);
   for(let j=0;j<2;j++)b(a,0,.87+j*1.46,3.39,1.61,1.23,.08,trim);
   b(a,0,2.29,3.45,1.24,.21,.1,gold);
   dot(a,-.64,1.65,3.53,.16,.14,gold,9);
   for(let s of [-1,1]){
     b(a,2.39*s,2.84,3.1,1.72,1.97,.29,trim);
     b(a,2.39*s,2.84,3.26,1.4,1.63,.09,light);
     b(a,2.39*s,2.84,3.36,.11,1.79,.17,col);b(a,2.39*s,3,3.37,1.52,.12,.18,col);
     b(a,2.39*s,1.86,3.34,1.88,.2,.7,col);
     b(a,s*3.43,2.52,3.09,.24,5,.34,linen);
     b(a,s*3.51,2.71,0,.15,2.18,2.98,trim);
     b(a,s*3.62,2.71,0,.12,1.91,2.68,light);
     for(let d of [-1,1])b(a,s*3.73,2.71,.46*d,.11,1.95,.16,col);
     b(a,s*3.73,2.79,0,.11,.17,2.7,col);
     b(a,0,h-.23,s*3.15,7.3,.4,.31,col);
     fold(a,linen,[-3.5,h-.1,3.08*s],[0,h+2.57,3.08*s],[3.5,h-.1,3.08*s]);
     fold(a,milk,[-3.49,h-.1,3.245*s],[0,h-2.11,3.245*s],[3.49,h-.1,3.245*s]);
     const roof=group(a,0,h+2.76,0);roof.rotation.z=-s*.621;
     b(roof,2.64*s,0,0,5.36,.23,7.12,col);
     for(const dz of [-3.53,3.53])b(roof,2.68*s,0,dz,5.49,.36,.26,trim);
     for(const xx of [4.39,4.76])b(roof,xx*s,.127,0,.21,.058,6.91,paper);
     fold(roof,trim,[s*5.24,.16,3.56],[s*5.24,.16,-3.56],[s*4.18,.16,0]);
   }
   dot(a,0,h-.71,3.4,.78,.27,red);dot(a,0,h-.71,3.59,.59,.15,rust);
   dot(a,0,h-.71,3.69,.42,.1,lume);
   // Rain hoods over the shuffle of front steps, side shutters and window boxes.
   for(const s of [-1,1]){
     b(a,2.4*s,1.54,3.45,1.51,.45,.56,wood);
     b(a,2.4*s,1.69,3.51,1.68,.18,.63,honey);
     b(a,s*3.68,1.56,0,.63,.21,3.04,col);
     for(let j of [-1,1]){
       b(a,s*3.62,2.67,1.81*j,.21,2.07,.47,col);
       for(let k=-2;k<=2;k++)b(a,s*3.76,2.69+k*.36,1.81*j,.11,.12,.42,trim)
     }
     for(let j=0;j<3;j++){
       const x=2.38*s+(j-1)*.47,f=1.97+j*.13;
       b(a,x,(1.67+f)/2,3.8,.08,f-1.67,.06,teal);
       fold(a,sea,[x,1.81,3.86],[x+.23,2.03,3.77],[x+.23,1.89,3.88]);
       dot(a,x,f,3.78,.17,.11,j===1?red:gold,8);dot(a,x,f,3.86,.079,.07,paper,8)
     }
     b(a,s*1.09,3.96,3.45,.16,.21,.6,wood);
     b(a,s*.78,4.18,3.78,1.56,.13,1.18,col).rotation.x=.14;
     b(a,s*.78,4.05,4.37,1.56,.23,.13,trim)
   }
   for(let j=-3;j<=3;j++)dot(a,.4*j,4.06,4.45,.07,.09,light,8);
   b(a,0,.04,3.96,2.44,.075,1.01,tan);
   for(let j=-2;j<=2;j++)b(a,.4*j,.089,3.96,.14,.026,.81,wood)

 }
 function parcel(x,z,y,w,h,d,col,tape=paper){
   const a=group(g,x,y,z);
   S.box(x,y+h/2,z,w,h,d);S.shade(x,y+.019,z,w*1.55,d*1.55,.43);
   b(a,0,h/2,0,w,h,d,col);b(a,0,h*.86,0,w+.13,h*.11,d+.13,linen);
   b(a,0,h/2+.01,0,w*.24,h+.04,d+.17,tape);b(a,0,h/2+.018,0,w+.17,h+.058,d*.195,tape);
   b(a,-w*.26,h+.022,d*.163,w*.28,.026,d*.16,paper).rotation.y=.19;
   for(let dZ of [-1,1]){
     b(a,w*.306,h*.51,(d*.5+.01)*dZ,w*.209,h*.4,.044,paper);
     b(a,w*.306,h*.56,(d*.5+.04)*dZ,w*.12,.104,.024,red)
   }
 }
 // Stair of bundled postcards leading to a walkable upper launch.
 const deck=group(g,-18,0,-18.37);
 S.box(-18,2.78,-18.37,21.4,5.56,11.8);S.shade(-18,.019,-18.37,24,15,.42);
 b(deck,0,2.72,0,21.15,5.44,11.51,tan);
 for(let j=0;j<3;j++){
   b(deck,0,1.06+j*1.48,5.76,21,1.38,.14,linen);
   for(let k=0;k<2;k++)b(deck,0,.64+j*1.48+.62*k,5.87,21,.056,.14,tan)
 }
 for(let i=-2;i<=2;i++){
   b(deck,i*4.86,2.62,5.89,.45,5.24,.36,teal);
   b(deck,i*4.86,.31,5.9,.58,.47,.45,ink)
 }
 b(deck,0,5.12,0,21.42,.55,11.88,blue);b(deck,0,5.47,0,21.56,.18,12.02,honey);
 for(let j=-4;j<=4;j++)b(deck,j*2.34,5.566,0,2.31,.028,11.95,paper);
 name(deck,4,4.89,3.28,6.5,6.69,1.97);
 house(-23.37,5.58,-20.82,0,teal,sea);
 house(-13.13,5.58,-20.82,0,red,rust,6.31);
 // A brass handrail leaves the front of the deck open for takeoff.
 for(const s of [-1,1]){
   S.box(-18+s*10.26,6.49,-17.105,.16,1.86,8.52);
   S.box(-18+s*8.55,6.49,-12.86,3.46,1.86,.17);
   for(let i=0;i<4;i++){
     post(deck,s*10.26,6.47,5.51-i*2.83,.077,1.91,teal,7);
     post(deck,s*10.26,7.5,5.51-i*2.83,.14,.21,gold,9)
   }
   for(let y of [6.36,7.32])b(deck,s*10.26,y,1.265,.13,.13,8.51,honey);
   b(deck,s*8.55,7.32,5.51,3.42,.13,.15,honey);
   for(let j=0;j<4;j++)post(deck,s*(6.87+j*.87),6.47,5.51,.077,1.91,teal,7);
   post(deck,s*6.87,7.6,5.51,.19,.48,light)
 }
 for(let j=0;j<3;j++){
   const x=-11.43-4.56*j,h=1.39*(j+1),z=-10.44;
   S.box(x,h/2,z,4.5,h,3.88);S.shade(x,.019,z,6.8,6.12,.45);
   b(g,x,h/2,z,4.48,h,3.86,linen);
   for(let k=0;k<j+1;k++){
     b(g,x,1.38*k+.575,z,4.5,1.03,3.88,paper);
     b(g,x,1.38*k+1.27,z,4.57,.226,3.92,[red,sea,blue][k]);
   }
   b(g,x+.91,h/2+.019,z,.47,h+.038,4,gold);
   for(let i=-2;i<=2;i++)b(g,x+i*.49-.84,h+.02,z+.23,.19,.039,2.14,j===i?navy:gold);
 }
 parcel(-25.14,-10.61,0,3.64,2.3,3.62,red,gold);
 parcel(-25.13,-10.61,2.32,2.72,1.73,2.65,blue);
 // South row, staggered doors. The residents trade letters by laundry line.
 house(13.49,0,20.68,pi,red,rust);
 house(24.1,0,17.75,pi,blue,teal,6.56);
 parcel(24.74,11.36,0,3.09,2.15,2.59,tan,red);
 parcel(26.84,8.89,0,2.05,1.22,1.99,sea,gold);
 for(let j=0;j<2;j++){post(g,17.83+2.1*j,5.12,18.87,.112,10.24,wood,8);S.box(17.83+2.1*j,5.12,18.87,.23,10.24,.23)}
 let row=group(g,18.87,9.76,18.87);b(row,0,0,-.34,6.53,1.85,.24,wood);row.rotation.y=pi;name(row,5,0,0,.2,6.38,1.71);
 for(let i=-2;i<=2;i++){
   const x=18.87+i*1.91,y=6.85+i*i*.22,z=15.77-i*.34;
   letter(g,x,y,z,1.05,i%2?red:sea).rotation.y=pi;
   b(g,x,y+.49,z,.14,.41,.18,gold);
   if(Math.abs(i)===2){
     post(g,x,4.36,z+.14,.082,8.72,teal,9);S.box(x,4.36,z+.14,.25,8.72,.25);
     post(g,x,8.79,z+.14,.17,.25,gold);
     post(g,x,.37,z+.14,.21,.74,ink)
   }
   if(i<2)rod12(g,[x,y+.53,z],[x+1.91,7.38+(i+1)**2*.22,z-.34],.037,wood)
 }
 yield;
 // Hangar made from a shoe box. A wind-up prop tests engines on the
 // bench while the departing post flies loops just above the field.
 function dart(a,w,body,badge){
   const ship=group(a);ship.scale.setScalar(w);
   for(let s of [-1,1]){
     const tip=[0,.04,-1.4],root=[s*.14,0,.8],wing=[s*1.03,.18,1.06];
     fold(ship,body,tip,root,wing);
     fold(ship,linen,tip,root,[0,-.35,.94]);
     fold(ship,badge,[0,.048,-1.4],[s*1.03,.195,1.06],[s*.89,.159,1.02]);
     fold(ship,badge,tip,[s*1.04,.186,1.065],[s*1.15,.45,.81]);
     const stamp=group(ship,s*.495,.116,.497);stamp.rotation.z=s*.194;stamp.rotation.x=.03;
     post(stamp,0,0,0,.19,.013,badge,12);post(stamp,0,.013,0,.118,.015,milk,12);post(stamp,0,.025,0,.066,.014,ink,12);
   }
 }
 const h=group(g,-18.8,0,17.95);h.rotation.y=pi;
 S.shade(-18.8,.019,17.95,23,16,.42);
 for(let i of [-1,1]){
   b(h,8.88*i,4.15,0,.57,8.3,11.92,teal);S.box(-18.8-8.88*i,4.15,17.95,.58,8.3,11.92);
   b(h,8.88*i,4.19,5.89,.78,8.36,.71,ink);
   for(let j=0;j<5;j++)b(h,8.88*i,.87+j*1.59,6.3,.76,.84,.19,j%2?gold:red);
   for(let j=-2;j<=2;j++){
     b(h,9.18*i,5.83,2.21*j,.18,2.71,1.96,navy);
     b(h,9.29*i,5.83,2.21*j,.11,2.4,1.68,sky)
   }
   const roof=group(h,0,11.37,0);roof.rotation.z=-i*.315;
   b(roof,i*4.97,0,0,10.12,.29,12.51,red);
   for(let j=-2;j<=2;j++)b(roof,i*4.97,.156,2.54*j,10.18,.057,.67,coral);
   b(roof,i*4.97,.06,6.27,10.18,.49,.45,gold);
   fold(h,i<0?sea:teal,[0,11.37,5.89],[i*9.09,8.3,5.89],[0,8.3,5.89])
 }
 b(h,0,4.12,-5.97,18.31,8.26,.28,blue);S.box(-18.8,4.13,23.92,18.31,8.26,.28);
 b(h,0,8.05,5.95,17.29,.59,.65,ink);
 S.box(-18.8,8.05,11.99,17.32,.61,.65);
 b(h,0,6.33,-5.79,17.26,.28,.15,paper);
 for(let j=-4;j<=4;j++){
   b(h,1.79*j,5.29,-5.74,1.61,1.43,.17,j%2===0?light:sky);
   b(h,1.79*j,4.14,-5.63,1.69,.31,.56,navy)
 }
 name(h,3,0,9.56,6.72,9.35,2.34);
 for(let s of [-1,1])wing(h,s*4.73,10.13,6.45,s,3.63);
 // Paper glider on a trestle with a salvaged electric drive.
 const bench=group(h,0,0,-.66);
 S.box(-18.8,.91,18.61,12,1.82,5.04);S.shade(-18.8,.024,18.61,15.6,8,.53);
 for(let x of [-5.37,5.37])for(let z of [-1.88,1.88])b(bench,x,.82,z,.55,1.64,.55,wood);
 b(bench,0,1,0,11.4,.33,4.14,tan);b(bench,0,1.63,0,12,.43,5.06,honey);
 b(bench,0,1.78,0,12.21,.17,5.18,paper);
 b(bench,0,2.66,0,1.41,1.61,3.13,teal);
 const model=group(bench,0,3.75,-.67);model.rotation.y=pi;dart(model,4.96,milk,red);
 dot(bench,0,3.82,3.98,.65,5.17,red);
 dot(bench,0,3.82,6.33,.8,.52,ink);
 dot(bench,0,3.82,6.76,.34,.42,gold);
 for(const sx of [-1,1]){
   b(h,8.6*sx,.34,0,1,.68,11.7,ink);
   const poster=group(h,sx*8.18,3.75,1.79);poster.rotation.y=-sx*pi/2;
   b(poster,0,0,0,3.09,3.73,.1,navy);pl(poster,0,0,.116,2.86,3.36,stamp26);
   b(h,8.36*sx,3.59,-.26,.23,.21,10.6,honey);
   for(let j=-1;j<=1;j++){
     b(h,8.42*sx,4,j*3.46,.53,7.82,.32,blue);
     b(h,6.96*sx,6.57,j*3.46,.35,3.93,.28,blue).rotation.z=.82*sx
   }
   b(h,7.86*sx,7.17,5.84,.16,1.88,.21,paper).rotation.z=sx*.75;
   for(let j=-2;j<=2;j++){
     b(h,9.37*sx,5.83,2.21*j,.09,.11,1.71,paper);
     b(h,9.37*sx,5.83,2.21*j,.09,2.45,.11,paper);
     b(h,9.31*sx,4.37,2.21*j,.3,.14,2.09,gold)
   }
   const side=group(h,sx*9.32,2.18,0);side.rotation.y=sx*pi/2;
   b(side,0,0,0,8,.78,.17,ink);dot(side,0,0,.16,1.61,.21,paper,24);
   dot(side,0,0,.31,1.36,.17,red,24);dot(side,0,0,.43,.92,.13,navy,24);
   for(let j=0;j<5;j++){
     const tip=group(side,0,0,.53);tip.rotation.z=tau*j/5;
     fold(tip,gold,[0,.83,0],[-.25,-.16,0],[.25,-.16,0])
   }
   const x=3.79*sx;
   for(let j=0;j<3;j++)b(bench,x,1.66,2.56+j*.045,1.24-j*.23,.23,.056,[teal,red,paper][j]);
   b(bench,x,.88,2,2.68,.87,.37,navy);
   for(let j=-1;j<=1;j++)b(bench,x+.78*j,.92,2.22,.67,.64,.23,blue);
   for(let j=-1;j<=1;j++)b(bench,x+.78*j,.92,2.37,.34,.08,.15,gold)
 }
 // Match the bench and engine silhouettes, leaving the underside of
 // the wings open for a pilot crouched at the work surface.
 S.box(-18.8,2.87,18.61,1.47,2.04,3.13);
 S.box(-18.8,3.85,18.54,10.58,.39,4.77);
 S.box(-18.8,3.82,14.66,1.36,1.29,5.62);
 S.box(-18.8,3.82,11.85,4.51,4.52,.19);
 const blades=animate(-18.8,3.82,11.85,a=>{
   for(let i of [-1,1]){
     b(a,1.21*i,0,0,2.21,.46,.16,navy);
     b(a,2.11*i,0,0,.31,.47,.18,gold)
   }
   dot(a,0,0,0,.32,.45,red)
 });
 S.tick((dt,t)=>blades.rotation.z=2.73*t+.76*sin(t*2.6));
 parcel(-10.57,10.13,0,3.64,1.75,2.9,red,gold);
 parcel(-8.68,13.15,0,1.89,1.06,1.91,blue);
 const kite=animate(0,15,0,a=>dart(a,3.21,milk,red));
 const escort=animate(0,15,0,a=>dart(a,1.97,gold,blue));
 S.tick((dt,t)=>{
   const p=t*.43;
   kite.position.set(18.6*sin(p),13.4+1.34*cos(2*p),6.48*cos(p));
   kite.rotation.set(.089*sin(2*p),Math.atan2(-18.6*cos(p),6.48*sin(p)),.31*sin(p),'YXZ');
   escort.position.set(13.6*sin(p-.42),15.85+.8*cos(p),6.34*cos(p-.42));
   escort.rotation.set(.12*sin(p),Math.atan2(-13.6*cos(p-.42),6.34*sin(p-.42)),.5*sin(p-.42),'YXZ')
 });
 // Perforations along the runway double as amber lights on approach.
 for(const s of [-1,1])for(let i=-6;i<=6;i++)if(Math.abs(i)>1){
   post(g,i*4.15,.06,s*4.23,.23,.12,ink,8);
   post(g,i*4.15,.139,s*4.23,.16,.08,light,8)
 }
}

// Lantern Court. The cats salvaged the old Palace's worn velvet, biscuit
// tins and leader strips, and turned an empty wall into a shadow cinema.
function* lantern49(S){
 const g=S.g,B=cube,C=cyl,P=tile17,F=flat,rand=seed8(96572),ink=0x17112b,
 navy=0x242044,blue=0x284364,mauve=0x63375b,plum=0x621937,wine=0x98183f,
 red=0xc9314a,brass=0xdf9948,gold=0xffc35a,pearl=0xffe9af,teal=0x197786,
 amber=F(0xffba4c),lit=F(0xffedb3),glint=F(0xbaf8ff);
 function oval(p,x,y,z,w,h,d,c,n=12){const u=mesh(p,unit27(n,8),c,x,y,z);u.scale.set(w,h,d);return u}
 function disc(p,x,y,z,r,d,c,n=16){const u=C(p,x,y,z,r,d,c,n);u.rotation.x=pi/2;return u}
 function spark(p,x,y,z,r,c=lit){
   const g=new T.BufferGeometry(),vertices=[],indices=[];
   for(let i=0;i<10;i++){
     const d=r*(i%2?.441:1),a=i*pi/5;
     vertices.push(sin(a)*d,cos(a)*d,0);
     indices.push(10,(i+1)%10,i,11,i,(i+1)%10)
   }
   vertices.push(0,0,r*.22,0,0,-r*.04);
   g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));g.setIndex(indices);g.computeVertexNormals();
   mesh(p,g,c,x,y,z)
 }
 function dot(c,x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,tau);c.fill()}
 function star(c,x,y,r,col){
   c.fillStyle=col;c.beginPath();
   for(let i=0;i<10;i++){const s=r*(i%2?.47:1);c.lineTo(x+sin(i*pi/5)*s,y-cos(i*pi/5)*s)}c.fill()
 }
 function sky(c,w,h){
   const bg=c.createLinearGradient(0,0,0,h);bg.addColorStop(0,'#141733');bg.addColorStop(.56,'#362457');bg.addColorStop(1,'#9f4265');
   c.fillStyle=bg;c.fillRect(0,0,w,h);
   for(let j=0;j<180;j++){
     let x=w*rand(),y=h*rand();dot(c,x,y,.7+1.4*rand(),'#ffd481');
     if(j%11===0)star(c,x,y,4+6*rand(),'#ffde91')
   }
 }
 const carpet=new T.MeshLambertMaterial({map:tex(960,832,c=>{
   c.scale(16,16);c.translate(30,26);
   c.fillStyle='#3f2444';c.fillRect(-30,-26,60,52);
   for(let i=-8;i<=8;i++)for(let j=-7;j<=7;j++){
     let x=i*4+(j%2)*2,y=j*4;
     dot(c,x,y,1.96,'#5c2b4a');dot(c,x,y,1.81,'#472144');star(c,x,y,.72,'#9b4d60')
   }
   for(let i=0;i<2;i++){
     c.fillStyle='#951c42';c.fillRect(-31,-4.5,62,9);
     for(let s of [-1,1]){
       for(let k of [3.96,4.31]){c.fillStyle='#f8af5c';c.fillRect(-31,k*s-.075,62,.15)}
       for(let j=-15;j<=15;j++)star(c,j*2,s*3.38,.253,'#ffbe6c')
     }c.rotate(pi/2)
   }
   for(let [r,col] of [[7.2,'#341931'],[7,'#e69859'],[6.82,'#671234'],[6.08,'#e99a49'],[5.91,'#272449']])dot(c,0,0,r,col);
   for(let i=0;i<32;i++){c.rotate(pi/16);dot(c,0,6.46,.142,'#ffdb94')}
   dot(c,0,0,4.41,'#f9b858');dot(c,1,-.76,3.99,'#272449');
   star(c,1.16,-.54,2.45,'#ffe296');
   for(let i=0;i<6;i++){c.rotate(pi/3);star(c,0,5,.29,'#fee197')}
   for(let [x,y] of [[0,-22],[0,24],[-27,0],[27,0],[10,9],[-18,15],[18,-14],[-18,-14],[18,16]]){
     const halo=c.createRadialGradient(x,y,.48,x,y,8);halo.addColorStop(0,'#ff914c54');halo.addColorStop(1,'#ffae3700');
     c.fillStyle=halo;c.fillRect(x-8,y-8,16,16)
   }
 })});
 P(g,0,0,0,60,52,carpet,0,true);
 const nightSky=new T.MeshBasicMaterial({map:tex(768,512,sky)});
 P(g,0,22,0,60,52,nightSky).rotation.x=pi/2;
 const banners=new T.MeshBasicMaterial({map:tex(768,768,c=>{
   for(let [j,title] of ['LANTERN COURT','SHADOW PLAY','THE COSTUMIERS','THE CUTTING ROOM','THE FOLEY TWINS','THE LAMPLIGHTER'].entries()){
     c.fillStyle=['#5c1433','#2f1742','#123949','#53253d','#683456','#214373'][j];c.fillRect(0,j*128,768,128);
     c.strokeStyle='#f2a758';c.lineWidth=5;c.strokeRect(6,j*128+6,756,116);
     c.fillStyle='#fff0af';c.font='86px Lilita, sans-serif';c.textAlign='center';c.textBaseline='middle';
     c.fillText(title,384,128*j+65,641);for(let x of [35,733])star(c,x,j*128+64,18,'#ffc467')
   }
 })});
 function sign(p,x,y,z,w,j){
   B(p,x,y,z-.14,w+.33,w/6+.33,.17,brass);
   const uv=P(p,x,y,z,w,w/6,banners).geometry.attributes.uv;
   for(let i=0;i<uv.count;i++)uv.setY(i,(5-j+.01+uv.getY(i)*.98)/6)
 }
 for(let j=0;j<4;j++){
   const host=group(g);host.rotation.y=j*pi/2;
   const w=j%2?52:60,q=group(host,0,0,j%2?-29.985:-25.985);
   for(let s of [-1,1]){
     const x=s*(w+10)/4,d=w/2-5;
     P(q,x,11,0,d,22,nightSky);
     B(q,x,2.45,.095,d,4.9,.18,navy);
     for(let y of [.44,4.64])B(q,x,y,.2,d,.25,.23,brass);
     for(let i=0;i<6;i++){
       const a=s*(5+(i+.5)*d/6);
       B(q,a,2.51,.196,d/6-.44,3.45,.088,mauve);B(q,a,2.51,.26,d/6-.7,3.22,.084,plum);
       spark(q,a,2.5,.322,.55,amber)
     }
     B(q,s*5.51,4.5,.45,1.02,9,.91,plum);
     B(q,s*5.38,4.5,.96,.52,9,.28,brass);
     for(let k=1;k<=8;k++)disc(q,s*5.38,k,1.11,.146,.098,lit,9);
     for(let y of [.38,8.67])B(q,s*5.62,y,.66,1.24,.66,1.31,brass);
     for(let off of [9,17,24]){
       const x=s*off,h=4+rand()*6;
       C(q,x,22-h/2,2,.028,h,brass,6);
       spark(q,x,22-h,2,rand()*.72+.48,off===17?glint:lit)
     }
   }
   P(q,0,15.5,0,10,13,nightSky);
   B(q,0,9.39,.51,12.5,.77,1.05,brass);
   B(q,0,9.43,1.052,12.32,.38,.06,plum);
   for(let i=-5;i<=5;i++)disc(q,i,9.43,1.112,.104,.088,lit,8);
   B(q,0,21.57,.28,w,.79,.55,plum);B(q,0,21.11,.33,w,.154,.69,brass);
   if(j!==0){
     sign(q,0,12.14,1.12,j===2?17:15,0);
     for(let i=-4;i<=4;i++)spark(q,i*1.61,16.31-.107*i*i,.77,i? .48:.88,i%2?amber:lit)
   }
 }
 yield;
 // An old film can becomes a house, complete with a round porthole,
 // glowing windows, salvaged ticket steps and a cat-ear weather vane.
 function tin(x,z,k){
   const p=group(g,x,0,z),top=k%2?7.95:6.34,c=[teal,wine,mauve,blue][k];
   p.rotation.y=z>0?pi:0;
   S.shade(x,.023,z,13.6,12.5,.64);
   // The curved wall is approximated by three crossing slabs to keep
   // every window reachable without the camera clipping a hollow corner.
   S.box(x,top/2,z,9.83,top,4.46);S.box(x,top/2,z,4.46,top,9.83);S.box(x,top/2,z,7.48,top,7.48);
   C(p,0,top/2,0,4.91,top,c,32);
   for(let h of [.34,.73,top-.44,top-.17])C(p,0,h,0,5.03,.18,brass,32);
   C(p,0,top+.27,0,5.24,.56,ink,32);C(p,0,top+.61,0,5.24,.125,brass,32);
   C(p,0,top+.84,0,4.86,.36,navy,32);
   S.box(x,top+.53,z,9.45,1.06,9.45);
   for(let j=0;j<36;j++){
     const u=group(p);u.rotation.y=j*tau/36;
     B(u,0,top+.284,5.24,.43,.281,.078,j%3===1?amber:pearl)
   }
   for(let a of [-1.85,-.876,.876,1.85]){
     const u=group(p);u.rotation.y=a;
     disc(u,0,3.35,4.779,1.135,.4,brass);disc(u,0,3.35,4.993,.958,.11,lit);
     B(u,0,3.35,5.08,.16,1.97,.164,plum);B(u,0,3.35,5.08,1.97,.16,.17,plum);
     B(u,0,2.232,4.955,2.4,.215,.8,brass)
   }
   disc(p,0,3.17,4.856,1.47,.32,brass);B(p,0,1.691,4.843,2.94,3.007,.34,brass);
   disc(p,0,3.16,5.038,1.24,.162,ink);B(p,0,1.78,5.06,2.48,2.86,.145,ink);
   spark(p,0,3.34,5.17,.507);disc(p,-.91,1.99,5.173,.147,.107,amber);
   B(p,0,.213,5.51,3.66,.426,1.29,brass);
   S.box(x,.213,z-Math.sign(z)*5.51,3.66,.426,1.29);
   sign(p,0,top-1.23,5.36,7.1,2+k);
   for(let s of [-1,1]){
     B(p,s*2.68,top-.742,4.332,.095,1.343,1.712,brass).rotation.x=-.834;
     for(let i=1;i<=4;i++){
       const x=s*(1.36+.41*i),y=top-2.14+.137*sin(i*1.57);
       C(p,x,(y+top-1.83)/2,5.193,.027,top-1.83-y,brass,6);
       disc(p,x,y,5.193,.113,.129,lit,9)
     }
   }
   C(p,0,top+1.76,0,.148,2,brass);
   disc(p,0,top+3.2,0,1.1,.35,ink);
   for(let s of [-1,1]){
     C(p,s*.63,top+4.066,0,.022,1.43,ink,5,.49).rotation.z=-s*.3;
     oval(p,s*.37,top+3.14,.187,.117,.199,.051,amber,8);
     for(let j of [-1,1])B(p,s*1.058,top+2.951+j*.139,.197,.841,.068,.067,brass).rotation.z=j*s*.23
   }
 }
 for(let [j,[x,z]] of [[-21,-16],[21,-16],[-21,16],[21,18]].entries())tin(x,z,j);
 // A true second screen above the north door. Moving cut-outs stay within
 // the matte, so the space below remains a real passage during the show.
 const stage=group(g,0,0,-25.45);
 for(let s of [-1,1]){
   for(let j=0;j<5;j++){
     const x=s*(9.62+j*.94);
     oval(stage,x,10.12,.774,.89,10.27,1.02,j%2?wine:red,12);
     C(stage,x,8.17,.695,.85,.61,brass,14);
   }
   S.box(11.53*s,10,-24.31,6.43,20,2.605);
   for(let j=0;j<3;j++)oval(stage,s*(1.63+3.2*j),20.15,.49,2.91,1.32,.719,j%2?wine:plum)
 }
 // Velvet fishtails drawn to two polished brass cinches.
 for(let s of [-1,1]){
   for(let j=0;j<6;j++){
     const x=s*(9.06+j*.959);
     const velvet=C(stage,x,5.964,1.16,.363,11.928,j%2?plum:wine,10,.67);
     velvet.rotation.z=(j-2.5)*.043*s;
     const trim=C(stage,x+s*(j-2.5)*.249,.249,1.157,.636,.23,brass,10,.667);
     trim.rotation.z=velvet.rotation.z;
   }
   B(stage,s*11.37,8.595,2.112,5.952,.419,.262,brass);
   disc(stage,s*11.37,8.592,2.35,.66,.292,plum);spark(stage,s*11.37,8.592,2.542,.583,lit);
   for(let k=0;k<2;k++){
     const x=s*(11.03+k*.721),y=6.604+k*.82;
     C(stage,x,(8.53+y)/2,2.32,.043,8.53-y,brass,7);
     C(stage,x,y,2.32,.052,.87,gold,10,.274)
   }
 }
 for(let j=-9;j<=9;j++){
   disc(stage,.935*j,18.976,1.269,.135,.193,lit,8)
 }
 B(stage,0,14.438,.219,18.8,9.213,.318,brass);
 const still=new T.MeshBasicMaterial({map:tex(768,384,(c,w,h)=>{
    sky(c,w,h);dot(c,384,193,136,'#ffc35c');dot(c,433,160,124,'#302047');
    star(c,421,187,69,'#ffedb1')
 })});
 P(stage,0,14.43,.434,18.216,8.629,still);
 sign(stage,0,20.038,1.726,12,1);
 const motion=new T.Group(),dark=F(0x21172d);
 S.live.add(motion);
 const screen=new T.MeshBasicMaterial({map:tex(768,384,(c,w,h)=>{
   const glow=c.createRadialGradient(374,209,5,374,209,470);
   glow.addColorStop(0,'#fff8ce');glow.addColorStop(.7,'#ffc96e');glow.addColorStop(1,'#ba613d');
   c.fillStyle=glow;c.fillRect(0,0,w,h);
   for(let i=0;i<53;i++)star(c,rand()*w,rand()*h,1+rand()*8,'#fff4cc');
   for(let i=0;i<14;i++)dot(c,i*67,416,65+rand()*37,'#291a35')
 })});
 P(motion,0,14.43,-24.936,18.216,8.629,screen);
 const wing=new T.Group();
 // On the return loop Kip emerges again from the shadow of a stage flat.
 B(wing,7.759,13.097,.018,1.939,5.013,.088,dark);
 B(wing,7.789,15.653,.024,2.272,.254,.111,dark);
 B(wing,7.809,14.41,.089,.099,1.313,.023,lit);
 for(let s of [-1,1])B(wing,7.809+s*.201,13.932,.103,.103,.652,.025,lit).rotation.z=-s*.687;
 animate(wing,motion,0,0,-24.438);
 function animate(q,p,x,y,z){const o=batch(q);p.add(o);o.position.set(x,y,z);return o}
 const mouse=new T.Group(),mail=new T.Group();
 disc(mouse,0,0,0,.758,.098,dark);disc(mouse,.68,-.12,0,.245,.108,dark);
 disc(mouse,-.612,.55,0,.468,.109,dark);disc(mouse,.18,.59,0,.401,.104,dark);
 oval(mouse,0,-1.111,0,.51,.721,.067,dark);
 disc(mouse,.314,.03,.069,.077,.036,lit);
 for(let s of [-1,1]){
   B(mouse,s*.57,-.93,0,.94,.234,.1,dark).rotation.z=.36*s;
   oval(mouse,s*.42,-1.78,0,.39,.22,.061,dark).rotation.z=s*.37
 }
 B(mouse,-.976,-.54,0,1.47,.223,.103,F(red)).rotation.z=-.29;
 B(mail,0,0,0,1.8,1.187,.14,dark);
 for(let s of [-1,1])B(mail,s*.417,.217,.081,1.051,.067,.04,lit).rotation.z=.599*s;
 disc(mail,0,-.083,.103,.217,.041,F(0x2372ae));spark(mail,0,-.083,.135,.159,lit);
 // The missing frame from Paperport. A folded bird swings a lever
 // beside the curtain. Kip follows his letter into the dark wing.
 const bird=new T.Group(),stick=new T.Group();
 const paper=(points,c)=>{
   const a=new T.BufferGeometry();a.setAttribute('position',new T.Float32BufferAttribute(points,3));
   a.setIndex([0,1,2,2,1,0]);a.computeVertexNormals();mesh(bird,a,c)
 };
 paper([-.65,.08,0, .64,-.24,0, .31,.93,0],dark);
 paper([-.52,.02,0, -.15,-.77,0, .68,-.237,0],dark);
 paper([-.216,-.59,.027, -1.49,.58,.027, .267,.111,.027],dark);
 paper([-.216,-.59,.046, -1.49,.58,.046, -.46,.085,.046],F(0x43538e));
 paper([.49,.27,.024, .927,.334,.024, .603,.52,.024],dark);
 disc(bird,.33,.35,.026,.073,.037,lit,8);
 B(stick,0,.743,0,.13,1.494,.071,dark);
 disc(stick,0,0,0,.277,.079,dark);disc(stick,0,1.528,0,.231,.09,F(red));
 const lever=animate(stick,motion,-5.41,12.18,-24.821),pilot=animate(bird,motion,-6.52,14.7,-24.708);
 const puppet=animate(mouse,motion,0,13.53,-24.67),letter=animate(mail,motion,0,15.5,-24.681);
 yield;
 // Two velvet stalls in the front row. The west aisle is also the
 // usher's path, so these stay north of the cross path at z = -6.
 for(let s of [-1,1]){
   const x=9.46*s,z=-13.11;
   S.shade(x,.024,z,11.7,5.75,.55);
   S.box(x,.68,z,9.17,1.36,3.04);S.box(x,2.28,z+1.32,9.17,1.84,.67);
   for(let i=-1;i<=1;i++){
     const u=group(g,x+3*i,0,z);
     B(u,0,.46,0,1.44,.9,1.63,ink);
     B(u,0,.126,0,2,.231,2.156,brass);
     roundBox(u,0,1.07,0,2.72,.612,2.83,wine,.243);
     roundBox(u,0,2.109,1.33,2.76,2.45,.646,plum,.296);
     roundBox(u,0,2.23,1.07,2.47,2.044,.608,red,.301);
     spark(u,0,2.37,.748,.396,brass);
     disc(u,0,2.634,1.681,.317,.093,brass);
     spark(u,0,2.63,1.764,.199,lit)
   }
   for(let a of [-4.5,-1.5,1.5,4.5]){
     B(g,x+a,1.211,z,.262,1.322,2.67,ink);
     B(g,x+a,1.898,z,.331,.162,2.667,brass)
   }
 }
 // June's miniature brass projector. Crank, transport wheels and a
 // red start switch are visible when approaching from either aisle.
 const booth=group(g,10,0,9),reels=[];
 booth.rotation.y=Math.atan2(-10,-34.68);
 S.shade(10,.024,9,7.4,6.61,.56);
 S.box(10,1.116,9,3.42,2.232,3.196);
 S.box(10,3.262,9,2.01,2.06,2.95);
 for(let [y,w,h,c] of [[.154,3.53,.308,brass],[1.103,3.179,1.716,blue],[2.112,3.45,.246,brass]]){
   roundBox(booth,0,y,0,w,h,w-.22,c,.12)
 }
 for(let i=0;i<4;i++){
   const side=group(booth);side.rotation.y=i*pi/2;
   const edge=i%2?1.618:1.492;
   B(side,0,1.118,edge,2.55,1.294,.13,navy);
   disc(side,0,1.118,edge+.126,.534,.206,brass);
   disc(side,0,1.118,edge+.263,.432,.112,red);
   spark(side,0,1.118,edge+.34,.26);
   for(let s of [-1,1])for(let k=-1;k<=1;k++)B(side,s*.912,1.132+k*.214,edge+.106,.35,.08,.087,brass)
 }
 const projector=group(booth,0,3.116,0);
 roundBox(projector,0,0,0,1.927,1.821,3.03,navy,.216);
 B(projector,0,0,0,1.966,1.263,3.044,teal);
 for(let s of [-1,1]){
   for(let j=0;j<5;j++)B(projector,s*.989,-.339,1.008-.215*j,.097,.341,.118,ink);
   const hub=group(projector,s*1.042,.07,-.618);hub.rotation.y=s*pi/2;
   disc(hub,0,0,0,.413,.122,brass);
   disc(hub,0,0,.077,.313,.121,ink);
   spark(hub,0,0,.191,.201,lit);
   B(projector,0,1.283,s*.941,.212,1.142,.428,brass).rotation.x=s*.201;
   const tmp=new T.Group();
   disc(tmp,0,0,0,.967,.328,ink,24);
   for(let k of [-1,1]){
     disc(tmp,0,0,k*.19,1,.088,brass,24);
     disc(tmp,0,0,k*.244,.125,.103,blue);
     for(let j=0;j<5;j++){
       const a=j*tau/5;
       disc(tmp,.611*sin(a),.611*cos(a),k*.258,.244,.056,navy,12)
     }
   }
   const spindle=group(S.live,10,4.991,9);spindle.rotation.y=booth.rotation.y;
   const axle=group(spindle,0,0,s*1.041);axle.rotation.y=pi/2;
   reels.push(animate(tmp,axle,0,0,0))
 }
 const lens=group(projector,0,.11,1.429);lens.rotation.x=-.316;
 disc(lens,0,0,.54,.55,1.09,ink,24);
 for(let z of [.163,.418,.932])disc(lens,0,0,z,.608,.165,brass,24);
 disc(lens,0,0,1.062,.499,.04,ink,24);spark(lens,0,0,1.106,.379,brass);spark(lens,0,0,1.125,.246,navy);
 const lamp=group(motion,10,3.226,9);lamp.rotation.y=booth.rotation.y;
 const glass=group(lamp,0,0,1.429);glass.rotation.x=lens.rotation.x;
 disc(glass,0,0,1.105,.498,.084,lit,24);spark(glass,0,0,1.169,.376,amber);
 for(let i=0;i<12;i++)disc(lens,.543*sin(i*pi/6),.543*cos(i*pi/6),1.022,.036,.073,pearl,6);
 const beam=new T.MeshBasicMaterial({color:0xffd492,transparent:true,opacity:.081,depthWrite:false,blending:T.AdditiveBlending});
 const tube=mesh(motion,new T.CylinderGeometry(4.34,.44,34.17,20,1,true),beam,4.694,9.109,-9.125);
 tube.quaternion.setFromUnitVectors(V(0,1,0),V(-10,11.21,-34.29).normalize());
 let elapsed=0;
 function run(dt){
   const on=!!S.flag('lit');motion.visible=on;
   if(!on)return;
   elapsed+=dt;
   const t=elapsed;
   reels[0].rotation.z=-2.61*t;reels[1].rotation.z=-2.52*t;
   beam.opacity=.079+.009*sin(32*t);
   const beat=(t*.65+pi/2)%tau,swing=.568*sin(beat-.53);
   lever.rotation.z=swing;
   pilot.position.x=lever.position.x-.787-1.528*sin(swing);
   pilot.position.y=12.19+1.528*cos(swing)-.273+.065*sin(t*8);
   pilot.rotation.z=.12*sin(t*8);
   const x=sin(t*.65);
   puppet.position.x=1.241+x*5.154;puppet.position.y=13.44+.677*abs(sin(t*5));
   puppet.scale.x=cos(t*.65)>0?1:-1;
   puppet.rotation.z=.146*sin(t*10);
   letter.position.x=1.241+sin(t*.65+.485)*5.619;letter.position.y=15.518+sin(t*3.8);
   letter.rotation.z=.49*cos(t*3.74)
 }
 run(0);S.tick(run);
 yield;
 // A tiny counter selling popcorn in rolled-up ticket stubs.
 const cart=group(g,-12.5,0,14.55);
 S.box(-12.5,1.16,14.55,5.527,2.32,3.01);
 S.shade(-12.5,.024,14.55,8,5,.46);
 B(cart,0,1.246,0,5.38,1.838,2.883,wine);
 B(cart,0,2.199,0,5.76,.244,3.127,brass);
 for(let j=-5;j<=5;j++)B(cart,j*.479,1.248,0,.477,1.522,2.919,j%2?red:pearl);
 for(let s of [-1,1]){
   for(let k of [-1,1]){
     disc(cart,1.797*s,.654,k*1.449,.652,.363,navy);
     disc(cart,1.797*s,.654,k*1.644,.49,.056,brass);
     disc(cart,1.797*s,.654,k*1.706,.132,.105,ink);
     C(cart,2.544*s,3.886,1.328*k,.071,3.16,brass,9)
   }
   spark(cart,0,1.353,1.491*s,.588,lit)
 }
 for(let i=-4;i<=4;i++){
   const x=i*.661;
   B(cart,x,5.443,0,.66,.356,3.621,i%2?pearl:red);
   for(let s of [-1,1])disc(cart,x,5.19,s*1.728,.327,.214,i%2?pearl:red)
 }
 for(let i=-1;i<=1;i++){
   const x=i*1.457;
   C(cart,x,2.891,0,.591,1.154,red,12,.39);
   C(cart,x,2.941,0,.538,.199,pearl,12,.518);
   for(let j=0;j<8;j++)oval(cart,x+.394*sin(j*pi/4),3.501,.394*cos(j*pi/4),.19,.194+rand()*.18,.209,j%2?pearl:gold,8);
   oval(cart,x,3.571,0,.417,.376,.407,pearl,8)
 }
 for(let s of [-1,1])for(let k of [-1,1])S.box(-12.5+2.544*s,3.849,14.55+1.328*k,.18,3.05,.18);
 S.box(-12.5,5.334,14.55,5.97,.646,3.61)
}

// A Secret Society | the letter returns through a working network of four drops.
// Keep the mystery in the active profile, never in a live room or timer.
items16({
 letter49:['Kip’s letter','Rory’s blue seal. The address reads “Kip, care of the Underpost, below No. 27”. Someone has crossed out RETURN TO SENDER seven times.','note'],
 silk49:['Red silk','Pin can finish the hoist with this. Follow the stitched path to her steps in Spindle Row.','thread'],
 hook49:['Brass hook','The sorter in Paperport has an empty socket exactly this shape.','key'],
 film49:['One frame of film','Hold it to the light. Is that a little mouse waving? The Flickers can show it in Lantern Court.','note'],
 lens49:['Firefly lens','A warm glass bead with a tiny star inside. Fits the projector in Lantern Court.','star'],
 pennant49:['The first pennant','Kip stitched the three mail marks round a little castle. On the back, “For the first place you get to call your own.”','star'],
 crest49:['Map of the two margins','Two halves of Kip’s sketch. A broken fence slat, four turrets and a moat drawn in blue crayon.','note']
});
const drops49={
 25:[37,96,-24,42,-82,-101,pi,'Bell’s house','spool',0xcf3945,'Red silk','silk','Pin’s bobbin','Look for a fallen red bobbin across the entrance hall, on the way to the stairs.'],
 26:[-107.265,8.71,17.6,37,82,-101,pi,'Aviator’s house','fold',0x13839e,'Lost film','film','The silver frame','Look for a curled strip of film at the foot of the right-hand pillar toward the far end of the hall.'],
 28:[33.65,120.6,-22,47,0,111,0,'Velvet House','shade',0x8c4ba6,'Firefly lens','lens','Borrow a light','Look for a glowing bead at the foot of the left-hand post as you come in from the front door.']
};
const trail49=[
 ['letter','Kip’s letter','Take the chute to No. 27. Search the roots on the far side of the flower bed behind the red mailbox.',0,-84],
 ['pin','Find Pin','Meet the little green mender where the red stitches end in Spindle Row.',-88,-37],
 ['silk','Loose thread','Take the north passage from Spindle Row into Bell’s. Look for the red bobbin across the entrance hall.',-82,-105],
 ['hook','The brass hook','Climb the little steps in the back left corner of Spindle Row. Use the silk on the hoist.',-102,-57],
 ['sorted','A jammed sorter','Fit the brass hook in the big machine behind the paper birds at Paperport.',98,-49],
 ['film','The silver frame','Take the north passage from Paperport to the aviator’s. Look for film near the far pillar.',82,-105],
 ['lens','Borrow a light','Take the south passage from Lantern Court to Velvet House. Look for a glowing bead beside a pillar.',0,115],
 ['lit','Show time','Fit the film and lens to the projector in Lantern Court. Follow the light.',10,68],
 ['kip','Special delivery','Slip behind the screen into the sealed sorting office. Find the owner of the blue letter.',0,6],
 ['west','A stitched margin','Follow the loose end of the red line past the west wall of Spindle Row.',-136,-40],
 ['east','A folded margin','Follow the blue line past the east wall of Paperport.',136,-40]
];
function flag49(k){return !!stats['home26_49_'+k]}
function mark49(k,item='',consume=[]){
 if(flag49(k))return;
 stats['home26_49_'+k]=1;
 for(const old of consume)take16(old+'49');
 if(item)give16(item+'49');
 if(flag49('east')&&flag49('west'))give16('crest49');
 if(home26?.society&&home26.pin===k)pin26(home26,null);
 point(k==='kip'?1200:175,false);dirty=true;spark(player,18,0xffce48,5);sfx(k==='kip'?'win':'button');save()
}
function travel49(num,foot){
 if(waiting18||job18||frozen18()||hide18.grab||ride||underMode!==6)return;
 hideCue47();fresh26();
 if(!num){
   afterLoad18=()=>{warp(6041,.18,5876.25,1.57);pitch=-.04;lookTime=3;humanGrace18(6);toast('No. 27','Back in the garden',4,2.4)};
   startLoad18(false,true);return
 }
 startLoad18(false,true,{...residence26(num),foot49:foot})
}
// A rain-wash under a split root. The flower bed hides it from the garden
// path. Local +Z looks out onto the lawn, +X runs toward the house.
function letter49(l){
 const X=35.4,Z=123.75,g=group(l.g,-X,0,Z),seed=seed8(27503);
 g.rotation.y=-pi/2;
 // Continuous earth surface, curling back inside the den. The return rings
 // run from warm clay in sunlight down to near-black under the root.
 const dirt=[
  [-4.48,2.06,1.04,0x86543a],[-3.12,3.44,1.51,0x9b6440],
  [-1.79,4.68,2.22,0x865039],[-.27,4.09,2.46,0x8e5234],
  [.76,3.18,2.19,0xac7049],[1.46,1.87,1.97,0x976140],
  [1.54,1.19,1.71,0x78412d],[1.28,1.12,1.65,0x3f231e],
  [.97,1.07,1.52,0x271822],[.81,.91,1.36,0x190e13],[.63,.005,.005,0x160d12]
 ];
 const n=24,pts=[],rgb=[],tri=[];
 for(let j=0;j<dirt.length;j++){
   const [v,r,b,c]=dirt[j],tint=new T.Color(c);
   for(let k=0;k<=n;k++){
    const a=k*pi/n,groove=cos(3*a-.45)*.054+.064*sin(5*a+.28*j)+.035*seed(),e=j<6?1:.6;
    const x=cos(a)*r*(1+e*groove)-sin(a)*.17,
     y=sin(a)*b*(1+e*groove)-.04,
     z=v+.35*sin(2*a+.7)*e+groove*.538;
    pts.push(x,y,z);
    const shade=(.88+.18*seed())*(.79+.21*sin(a));rgb.push(tint.r*shade,tint.g*shade,tint.b*shade);
    if(j&&k){const i=pts.length/3-1;tri.push(i-n-2,i-n-1,i,i-n-2,i,i-1)}
   }
 }
 // Bury the back edge in the existing bed, even at ground-level views.
 const end=pts.length/3;
 for(let k=0;k<=n;k++){
  pts.push(pts[3*k]*.78,-.08,pts[k*3+2]-1.25);
  rgb.push(rgb[3*k],rgb[3*k+1],rgb[3*k+2]);
  if(k)tri.push(end+k-1,end+k,k,end+k-1,k,k-1)
 }
 const skin=new T.BufferGeometry();
 skin.setAttribute('position',new T.Float32BufferAttribute(pts,3));skin.setAttribute('color',new T.Float32BufferAttribute(rgb,3));skin.setIndex(tri);skin.computeVertexNormals();
 mesh(g,skin,new T.MeshLambertMaterial({vertexColors:true}));
 function lump(x,y,z,a,b,c,tint){
   const o=mesh(g,unit27(10,6),tint,x,y,z);o.scale.set(a,b,c);return o
 }
 // Taproot, offshoots, and one broken splinter in the lip of the opening.
 function root(nodes,r,tint){
   const q=new T.CatmullRomCurve3(nodes.map(v=>V(...v))),m=nodes.length*3;
   const tube=new T.TubeGeometry(q,m,r,7,false),p=tube.attributes.position;
   for(let j=0;j<=m;j++){
     const a=q.getPointAt(j/m),f=1-.88*(j/m)**1.35;
     for(let i=0;i<8;i++){
       const k=j*8+i;p.setXYZ(k,a.x+(p.getX(k)-a.x)*f,a.y+(p.getY(k)-a.y)*f,a.z+(p.getZ(k)-a.z)*f)
     }
   }
   tube.computeVertexNormals();mesh(g,tube,tint)
 }
 root([[-1.93,.12,-5.45],[-1.53,.78,-4.35],[-.92,1.58,-3.04],[-.34,2.36,-1.39],[-.42,2.46,.3],[-1.33,1.61,1.21],[-1.75,.61,1.63],[-2.19,.25,2.21],[-2.31,-.12,3.55]],.48,0x704028);
 root([[-.39,2.42,.14],[.65,1.98,.86],[1.12,1.53,1.12],[1.88,1.23,.86],[2.35,.42,1.25],[3.24,-.06,1.94]],.327,0x875231);
 root([[1.67,1.29,.85],[1.52,.65,1.27],[1.78,-.06,2.45]],.162,0x8e542e);
 root([[-.39,2.31,-.73],[-1.38,2.09,-.59],[-2.74,1.48,.04],[-3.42,.89,.49],[-4.07,.52,-.35],[-4.51,-.06,-.25]],.23,0x77412b);
 root([[-1.55,1.25,1.37],[-1.83,.88,1.54],[-2.57,.39,1.78],[-3.11,-.13,2.24]],.16,0x824e2c);
 // The smallest dirt grains fan out onto the grass where the soil washed out.
 lump(.02,.002,1.64,1.32,.033,1.02,0x583124);
 for(let i=0;i<47;i++){
   const s=i%2?-1:1,u=seed(),x=s*(.89+2.92*u),z=1.83-.275*u+.29*seed()-u*u*1.35,
     r=.079+seed()**2*.36,c=[0x814733,0x9e6242,0xb77752,0x9b7c60,0x7d5741][i%5];
   lump(x,.22*r,z+r*.44,r,r*(.42+.4*seed()),r*.86,c).rotation.y=i;
   if(i%3===0)lump(x*.64,.023,z+seed()*1.74,r*.53,.42*r,r*.67,c)
 }
 function tuft(x,y,z,h){
   for(let j=0;j<6;j++){
     let a=j*2.4,r=h*(.23+seed()*.18),o=lump(x+sin(a)*r,y+.27*h,z+cos(a)*r,h*.157,h*(.4+.14*seed()),h*.064,[0x466e31,0x567b31,0x85a739,0x5b932d][j%4]);
     o.rotation.order='YXZ';o.rotation.y=a;o.rotation.x=.32+seed()*.92
   }
 }
 tuft(-1.79,.17,2.14,1.24);tuft(2.69,.06,1.46,1.42);tuft(1.94,1.17,.59,1.1);tuft(-2.53,1.3,.24,1.26);
 tuft(-3.8,.61,-.46,.94);tuft(-1.11,2.18,-.35,.89);tuft(.73,1.81,-1.87,1.43);tuft(-.18,2.21,.19,.8);
 tuft(-3.54,.18,.56,1.25);tuft(.72,1.87,1.07,.82);tuft(1.3,1.41,1.28,1.09);tuft(-.06,2.13,.59,.94);
 for(let i=0;i<5;i++)lump(2.25+.235*cos(i*tau/5),1.42+.18*sin(i*tau/5),1.73,.167,.134,.104,0xfdf1ce);
 lump(2.25,1.42,1.84,.155,.152,.086,0xe8a323);
 rod12(g,[2.25,.06,1.69],[2.25,1.42,1.71],.035,0x57852d);
 l.shade(-36.13,.009,Z,6.64,11.43,.67);l.shade(-36.83,.017,Z,4.27,3.96,.72);
 l.box(-34.93,1.13,Z,2.79,2.26,3.45);
 l.box(-36.27,.88,Z,1.05,1.76,2.74);
 // A tiny corner snagged against a pebble. No light, icon or floating marker.
 const note=group(l.live,-37.18,.276,Z+.51);note.rotation.order='YXZ';note.rotation.set(-.87,-pi*.55,.22);
 cube(note,0,0,0,1.017,.631,.028,0xead5a0);
 for(let i of [-1,1])cube(note,.241*i,.124,.018,.558,.038,.018,0xcba27b).rotation.z=i*.491;
 cyl(note,0,-.023,.049,.132,.059,0x2a6292,12).rotation.x=pi/2;
 if(race13){note.visible=false;return}
 const spot=l.action(-37.82,.39,Z,'A scrap of paper',()=>{
   if(flag49('letter'))return travel49(49);
   mark49('letter','letter');
   talk16('Return to sender','A corner of an envelope is caught in the roots. Rory’s blue seal, seven return stamps and an address in tiny writing. “Kip, care of the Underpost, below No. 27.” A draught stirs the paper from underneath.',{item:'letter49',action:'Follow the draught',go:()=>travel49(49)})
 },2.39);
 spot.visible26=()=>player.x>6036.89&&Math.abs(player.z-5876.25)<1.78&&player.y<1.21;
 l.tick((dt,t,x,y,z)=>{
   const taken=flag49('letter');note.visible=!taken&&hypot(x+37,z-Z)<45;
   if(note.visible)note.rotation.x=-.87+.048*sin(t*3.19);
   spot.name=taken?'Under the root':'A scrap of paper'
 })
}

function citizenWalk49(h,kind,id,x,z,endX,endZ,name,line,live=()=>true,surface=false){
 const c=citizen49(kind,id),g=group(h.live,x,.035,z),start=V(x,0,z),end=V(endX,0,endZ),shadow=yShade11(g,0,.012,0,2.74,1.77,.7);
 g.add(c.root);g.rotation.y=x>0?-.9:.95;
 let hold=id*.81,walk=0,scared=0,side=false,talk=0;
 const tag=h.action(x,1,z,name,()=>{hold=2.35;line()},surface?2.46:3.76,()=>g.visible&&scared<.32&&live()&&(!surface||player.y<1.75));
 h.tick((dt,t,p)=>{
  const v=g.position;
  // Leaders set out from opposite ends of the line. Simulate this even if
  // the player stays in the office, so they can arrive independently.
  const reunion=(name==='Pin'||name==='Gale')&&flag49('kip');
  let joining=false;
  if(reunion){
    const sign=x<0?-1:1;
    const d=clamp((h.reunion49-(sign<0?.1:1.84))*3.83,0,88);
    if(d<=3){v.x=x;v.z=z-d}
    else if(d<=87){v.x=sign*(91-d);v.z=-40}
    else{v.x=sign*4;v.z=-40-(d-87)*1.25}
    joining=d<88&&d>0;
    g.rotation.y=joining?(d<=3||d>87?pi:-sign*pi/2):-sign*1.16;
    tag.p.set(v.x+6000,1,v.z+6000)
  }
  const dist=hypot(p.x-v.x,p.z-v.z);
  g.visible=live()&&dist<75&&(!surface||p.z>=-126&&p.y<49);
  if(!g.visible)return;
  const risk=b=>b?.enabled&&b.p.y<29&&hypot(b.p.x-v.x,b.p.z-v.z)<(scared>.3?34:26);
  const danger=surface&&(risk(h.bell39)||risk(h.guest44));
  const near=dist<5.6&&abs(p.y)<5;
  scared=clamp(scared+(danger?dt*5:-dt*2),0,1);
  const walking=!danger&&scared<.02&&!near&&id>0&&start.distanceToSquared(end)>0&&(hold-=dt)<=0;
  let turn=g.rotation.y;
  if(walking){
    const b=side?start:end,dist=hypot(b.x-v.x,b.z-v.z),d=min((id===2?1.48:1.18)*dt,dist);
    if(dist<.06){side=!side;hold=2.23+.8*sin(t+id)}
    else{turn=atan2(b.x-v.x,b.z-v.z);v.x+=(b.x-v.x)*d/dist;v.z+=(b.z-v.z)*d/dist}
  }else if(near&&!danger&&!joining&&scared<.05)turn=atan2(p.x-v.x,p.z-v.z);
  g.rotation.y+=atan2(sin(turn-g.rotation.y),cos(turn-g.rotation.y))*min(1,dt*6);
  walk+=(+(walking||joining)-walk)*min(1,dt*9);talk+=((near&&!danger?1:0)-talk)*min(1,dt*8);
  c.pose(t,walk,scared,talk);
  if(surface){c.root.rotation.x=-1.5*scared;c.root.position.y=.33*scared;shadow.scale.y=1.8+1.23*scared}
  tag.p.set(v.x+6000,1,v.z+6000)
 });
 return g
}
// The house was boarded before the flight bench was installed. Keep the
// original UV registration on each side of the split under the folded maps.
function splitFloor50(sheet,x0,x1,z0,z1){
 const a=-108.93,b=-105.6;
 const front=z1-110*(.994-21/22)/.988,back=10.62;
 function floor(l,r,n,s){
   sheet((l+r)/2,.017,(s+n)/2,r-l,s-n,0,11,true,(l-x0)/108,(r-x0)/108,(z1-s)/110,(z1-n)/110)
 }
 floor(x0,a,z0,z1);floor(b,x1,z0,z1);
 floor(a,b,z0,front);floor(a,b,back,z1);
}
function aviator50(h){
 const x=-107.265,front=13-110*(.994-21/22)/.988,back=10.62,len=back-front;
 const g=group(h.g,x,0,front),W=1.665,wood=0xcb8755,deep=0x492229;
 const B=cube;
 // The shallow floor recess actually exposes a separate lower layer.
 B(g,0,-.203,len*.5,3.34,.055,len+.02,0x160f1c);
 for(const s of [-1,1])B(g,s*(W-.021),-.084,len*.5,.057,.2,len,deep);
 B(g,0,-.083,.027,W*2,.196,.056,0x6c3922);
 B(g,0,-.074,len-.025,W*2,.2,.058,deep);
 const lap=group(g,0,.055,len-.035);
 lap.rotation.x=.477;
 // the back of the broken sliver is still trapped under the molding
 const ends=[.89,1.17,1.09,.85,1.02,.94,.82,.97,1.13,1.46,1.02,.98,.73,1.04,1.27,1.12,1.34,1.42,1.04];
 const knots=[0xc18254,0xd1945f,0xebaf78,0xc78951,0xe4a364];
 const n=ends.length;
 for(let j=0;j<n;j++){
   const u=-W+(j+.5)*2*W/n,z=ends[j],col=knots[(j*7+2)%knots.length];
   // A jagged tongue still fills the forward part of the split. From
   // standing height this reads as one weathered board, not a black square.
   const toe=.32+.15*cos(j*2.36)+.58*Math.pow(abs(j-9)/9,4);
   B(g,u,-.015,toe/2,2*W/n+.001,.071,toe,0xc9946c);
   B(g,u+.018,-.015,toe+.046,.067,.057,.115,0xbd865c);
   B(lap,u,0,-z/2,2*W/n+.001,.135,z,col);
   B(lap,u,-.078,-z/2,.173,.052,z-.025,deep);
   if(j%4!==0){
     B(lap,u-.031,-.001,-z-.048,.057,.112,.1,0xffca8a);
     B(lap,u+.037,.073,-z*.44,.012,.012,z*.87,wood)
   }
 }
 for(let i=0;i<8;i++){
   const a=i*.437-1.53,d=.064+.177*(.5+.5*sin(24.37*i));
   B(g,a,.029,.036,.077,.023,d,wood).rotation.x=.31;
   B(g,a-.07,.066,-.36-.25*cos(i*11.23),.019,.022,.174+.109*sin(i),i%2?0xb37743:0xefbb79).rotation.y=2*i+.22
 }
 for(let s of [-1,1]){
   const u=s*1.144;
   cyl(lap,u,.086,-.34,.068,.039,0x51313b,10);
   B(lap,u,.108,-.34,.074,.013,.019,0xb38660).rotation.y=s*.65;
   rod12(g,[s*1.17,.08,1.12],[s*1.25,.25,1.67],.028,0x6f422a)
 }
 // A torn airmail corner flexes when a train of letters rushes below.
 const paper=group(h.live,x+.91,.14,front+.43);
 const q=new T.Group();
 B(q,0,0,-.388,.55,.036,.81,0xefe1bc);
 for(let j=0;j<4;j++)B(q,-.187,.024,-.127-j*.171,.124,.015,.094,j%2?0x935243:0x427289).rotation.y=-.31;
 B(q,.1,.024,-.35,.028,.012,.183,0x876850);
 B(q,.17,.024,-.376,.023,.013,.255,0x876850);
 for(let j=0;j<6;j++)B(q,(j-2.5)*.089,0,-.787,.081,.036,.056+.133*(1+cos(j*1.331)),0xefe1bc);
 paper.add(batch(q));paper.rotation.order='YXZ';paper.rotation.y=.18;
 h.tick((dt,t,p)=>{
   paper.visible=abs(p.x-x)<55&&abs(p.z-front)<58&&p.y<42;
   if(paper.visible)paper.rotation.x=.09+.054*sin(t*3)+.28*Math.pow(.5+.5*cos(t*1.979),5)*(.8+.2*sin(21*t))
 });
 // A folded flying scarf caught beneath the atlases. A single continuous
 // surface follows the seat edge, then falls in soft flutes below it.
 const scarf=group(h.g,-105.86,0,0),pieces=[],inks=[],tris=[];
 const yarn=new T.Color(),sides=40,line=[
  [7.85,9.51],[7.85,5.73],[7.84,5.23],[7.76,5.073],[7.53,5.01],
  [6.42,4.95],[5,4.96],[4.36,4.94],[4.28,4.94],[4.14,4.94],
  [3.88,4.94],[3.77,4.94],[3.64,4.94],[3.28,4.94]
 ];
 function knot(i,j){
   const [y,z]=line[j],v=(7.85-y)/4.57,s=i/sides-.5;
   return [9.84*s+v*.13*cos(9*s),y+v*(s*.36+.135*sin(s*8)),z+v*(.118*sin(21*s)+.083*sin(34*s))]
 }
 for(let j=0;j<line.length-1;j++){
   const k=pieces.length/3;
   for(let i=0;i<=sides;i++){
     const col=(j===8||j===10||i===1||i===sides-1)?0xe1b65b:(i===0||i===sides||j===12)?0x183749:0x246178;
     for(let l of [j,j+1]){
       pieces.push(...knot(i,l));
       yarn.setHex(col).multiplyScalar(.93+.064*cos(i*1.08));
       inks.push(yarn.r,yarn.g,yarn.b)
     }
     if(i){const n=k+i*2;tris.push(n-2,n-1,n,n,n-1,n+1)}
   }
 }
 const fabric=new T.BufferGeometry();
 fabric.setAttribute('position',new T.Float32BufferAttribute(pieces,3));
 fabric.setAttribute('color',new T.Float32BufferAttribute(inks,3));
 fabric.setIndex(tris);fabric.computeVertexNormals();
 scarf.add(new T.Mesh(fabric,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})));
 for(let i=0;i<=sides;i++){
   const [a,b,d]=knot(i,line.length-1);
   rod12(scarf,[a,b+.011,d],[a+.05*sin(i),b-.197-.065*cos(i*17.13),d-.04],.046,i%3?0x153a53:0xce9a48)
 }
 // A 4 cm lip at full lift. It sits behind the toe space of the bench.
 h.box(x,.28,front+1.53,3.21,.56,.857)
}

// Bell: the hall console hides a run through a split in the oak skirting.
// This is an actual recess in the three layers of the shell. Preserve the
// sunroom wall beyond and the original structural collider at x=38.
function bell50(h){
 const g=h.g,wall=h.parts[0].g,Z=96;
 const found=(x,y)=>wall.children.find(m=>m.geometry?.type==='BoxGeometry'&&
    abs(m.position.x-x)<.002&&abs(m.position.y-y)<.002&&abs(m.position.z-104)<.002);
 const stud=found(39,25),lining=found(37.94,4.24),board=found(37.726,.77);
 if(!stud||!lining||!board)return;
 // origin of this view is the floor. U runs across the planks, depth runs
 // backwards from the room. The plane normal points into the entrance hall.
 function slab(x,points,d,color){
   const outline=new T.Shape();
   for(let i=0;i<points.length;i+=2)outline[i?'lineTo':'moveTo'](points[i],points[i+1]);
   outline.closePath();
   const shell=new T.ExtrudeGeometry(outline,{bevelEnabled:false,depth:d});
   mesh(g,shell,color,x+d,0,Z).rotation.y=-pi/2
 }
 const C=cube,R=rod12,ink=0x1e1019,umber=0x482125,warm=0xae6137,sap=0xdf9854;
 // Keep unbroken spans whole. The inner wall is deliberately rougher
 // than the veneered panel, with the far end bending away out of sight.
 slab(38,[-12,0,-1.38,0,-1.31,1.85,-.91,2.1,1.25,2.05,1.48,1.32,1.41,0,28,0,28,50,-12,50],2,stud.material);
 slab(37.8685,[-12,0,-1.27,0,-1.18,.88,-1.29,1.52,-.89,1.67,-.71,1.92,-.41,1.89,-.38,2.03,-.27,1.86,.66,1.92,1.06,1.69,1.28,1.29,1.21,.76,1.24,0,28,0,28,8.48,-12,8.48],.143,lining.material);
 const left=[-12,0,-1.73,0,-1.46,.19,-1.07,.29,-1.66,.33,-1.34,.62,-1.5,.64,-1.38,.81,-1.73,.846,-1.21,.919,-1.12,1.13,-1.2,1.16,-1.023,1.31,-.566,1.52,-.499,1.54,-12,1.54],
 right=[.64,1.54,.782,1.38,1.19,1.25,1.38,1.07,.953,.96,1.38,.91,1.26,.68,1.46,.599,1.17,.403,1.39,.339,1.26,.19,1.53,0,28,0,28,1.54];
 slab(37.506,left,.44,board.material);slab(37.506,right,.44,board.material);
 stud.removeFromParent();lining.removeFromParent();board.removeFromParent();
 // A through crack and the raw edge of the exposed wood.
 for(let p of [[-1.72,.33,-1.58,.32,-2.34,.27],[-1.62,.83,-1.28,.84,-2.82,.91],
  [-1.16,1.25,-1.73,1.32,-2.54,1.26],[-1.08,1.32,-1.82,1.34,-1.31,1.37],
  [1.26,.87,1.29,.98,2.93,.937],[1.4,.33,1.68,.392,2.41,.32],[1.17,1.18,1.36,1.22,2.11,1.32]])
   slab(37.492,p,.015,ink);
 for(let p of [[-1.65,.225,-1.01,.274,-2.25,.18],[-1.33,.632,-1.55,.58,-2.24,.529],
  [-1.38,.811,-1.28,.71,-2.39,.67],[-1.36,1.184,-.77,1.434,-1.19,1.18],
  [1.39,.346,1.21,.393,1.93,.417],[1.4,.88,1.01,.95,2.12,.94],
  [.78,1.382,1.24,1.226,1.82,1.195],[1.21,.68,1.28,.626,2.12,.712]])
   slab(37.465,p,.056,warm);
 slab(37.85,[-.44,1.96,-.522,2.53,-.38,2.39,-.5,3.17,-.304,2.28,-.461,2.45,-.335,1.94],.028,0x4c2120);
 slab(37.833,[.175,1.92,.47,1.819,.961,1.703,.642,1.97],.039,0xdb8748);
 // A lining fades into dark timber. Wood chips catch the light at the lip.
 C(g,39.77,1,96,.113,2.17,3.21,flat(0x160e19));
 C(g,38.86,1.992,96,1.75,.176,2.81,umber);
 for(let s of [-1,1]){
   C(g,38.77,.865,Z+1.422*s,1.61,1.86,.35,umber);
   C(g,39.46,.76,Z+s*1.18,.58,1.66,.433,ink).rotation.y=-s*.338;
 }
 C(g,38.835,.055,96,1.827,.071,2.54,ink);
 for(let i=0;i<5;i++){
  let u=37.98+i*.31;
  C(g,u,.101,96,.274,.047,2.22-i*.16,[0x824930,0x693127,0x4a2227,0x281620,ink][i])
 }
 h.shade(36.96,.022,96,5.1,6.3,.68);
 h.shade(34.12,.037,96,13.35,31,.51);
 // A fine strand of red silk has snagged on a splinter then curled
 // around a fallen button by the front leg. No mark at human eye level.
 const silk=0xc1242b;
 const path=[[39.03,.139,96.71],[37.99,.18,96.63],[37.47,.384,97.27],[37.26,.27,97.43],[37.04,.099,97.54],[36.49,.084,97.52],[35.96,.066,97.73],[35.43,.083,98.09],[35.11,.09,98.7],[35.07,.102,99.39],[35.25,.094,100.32],[35.34,.087,101.13],[35.24,.06,101.95],[34.67,.064,102.69],[33.52,.084,103.13],[32.14,.081,103.37],[31.31,.073,103.79],[30.54,.064,104.49],[30.24,.08,105.32],[30.32,.11,106.28],[30.59,.075,106.67],[30.92,.062,106.75],[31.26,.082,106.69],[31.58,.119,106.17],[31.55,.072,105.64],[31.34,.063,105.37],[30.99,.069,105.11],[30.12,.091,105.01],[29.34,.075,105.19],[28.64,.066,105.63],[28.25,.056,105.72]];
 for(let i=1;i<path.length;i++)R(g,path[i-1],path[i],.033,silk);
 const button=group(g,28.2,.084,105.74);
 cyl(button,0,0,0,.329,.099,0x0c6258,16);
 cyl(button,0,.055,0,.253,.019,0x2a8f7a,16);
 for(let x of [-1,1])for(let z of [-1,1])cyl(button,x*.083,.07,z*.083,.055,.016,ink,7);
 h.shade(28.2,.046,105.74,1.5,1.5,.55);
 const rng=seed8(52387);
 for(let i=0;i<17;i++){
   const x=37.42-rng()*2.18,z=Z+(i%2?1:-1)*(.83+rng()*1.31);
   C(g,x,.045,z,.064+rng()*.149,.044,.076+rng()**2*.537,[0x80422d,0xb7673e,0xdf9351,0x5c2d26][i%4]).rotation.y=rng()*2.39
 }
}

/* No. 28 • The cat has been at the dust cover under the old cinema seats.
   Keep the original chair collision. The crawl starts on this side of the rip. */
function velvet50(h){
 const p=h.g,back=h.parts.find(a=>a.i===-1)?.g,wood=0x331c31;
 let panel;
 back?.traverse(o=>{if(o.isMesh&&Math.abs(o.position.x-30.12)<.01&&Math.abs(o.position.y-7.11)<.01&&Math.abs(o.position.z-122.52)<.01)panel=o});
 if(!panel){console.warn("Velvet seat moved. Check the crawl beneath the cinema seats.");return}
 panel.parent.remove(panel);
 const slab=(outline,z,depth,c)=>{
   const s=new T.Shape();
   outline.forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));s.closePath();
   return mesh(p,new T.ExtrudeGeometry(s,{depth,bevelEnabled:false}),c,0,0,z)
 };
 const tear=[[32.71,.03],[32.75,.46],[32.68,.66],[32.86,.82],[32.84,1.35],[33.04,1.28],[32.84,1.78],[33.38,1.87],[33.52,2.06],[33.72,1.96],[34.29,2.15],[34.13,1.83],[34.51,1.56],[34.4,1.12],[34.68,.78],[34.53,.64],[34.57,.03]];
 slab([[25.33,.03],...tear,[34.91,.03],[35.085,.2],[35.085,14.01],[34.9,14.19],[25.34,14.19],[25.155,14.01],[25.155,.21]],121.65,1.74,wood);
 // Inset black lining, a dark sill, and torn edges curling off the backing.
 cube(p,33.64,1.13,123.406,2.18,2.25,.03,0x100914);
 cube(p,33.64,.056,122.52,2.02,.036,1.74,0x1b111a);
 const thread=(a,b,r,c)=>rod12(p,a,b,r,c);
 const lint=(x,y,z,w,a,d,c)=>mesh(p,unit27(12,7),c,x,y,z).scale.set(w,a,d);
 for(let i=1;i<tear.length;i++){
   thread([...tear[i-1],121.642],[...tear[i],121.642],.024,[0x9d4d4b,0x78323b,0x5e2931][i%3]);
 }
 slab([[32.86,1.78],[33.28,1.85],[33.08,1.58],[33.1,1.39],[32.97,1.5],[32.81,1.25],[32.78,1.57]],121.57,.082,0x762033);
 slab([[34.29,2.14],[34.2,1.88],[34.17,1.6],[34.33,1.69],[34.52,1.32],[34.65,1.42],[34.58,1.77]],121.59,.068,0x8b283a);
 for(const [x,y,l,t] of [[33.08,1.45,.43,-.04],[32.82,1.31,.21,.031],[33.39,1.87,.16,-.03],[34.3,1.68,.24,.035],[34.55,1.39,.48,.071]]){
   thread([x,y,121.57],[x+t,y-l,121.48],.012,0xb27856)
 }
 for(const [x,y] of [[32.8,.82],[32.93,1.46],[34.5,1.08],[34.47,1.17],[34.56,.81]]){
   lint(x,y,121.61,.096,.083,.063,0xb99573)
 }
 h.shade(33.66,.032,121.36,3.2,1.86,.7);
 // A partial trail of dust prints and a tuft snagged on the foot.
 for(const [x,z,r] of [[34.09,115.03,.46],[33.57,116.22,.19],[33.87,117.32,.02],[33.38,118.25,-.09]]){
   const mark=(u,v,w,d)=>lint(x+u*Math.cos(r)-v*Math.sin(r),.061,z+u*Math.sin(r)+v*Math.cos(r),w,.012,d,0xab6846);
   mark(0,0,.115,.092);
   for(let i=0;i<4;i++)mark(.092*(i-1.5),i===0||i===3?.09:.17,.038,.053)
 }
 for(const [x,z,t] of [[32.75,116.48,.1],[32.86,116.55,.16],[33.81,119.62,-.18],[33.92,120.25,.15],[34.34,121.13,.11]]){
   thread([x,.073,z],[x+t,.08,z+.14],.027,0x85213b);
   thread([x+t,.08,z+.14],[x+t*.68,.075,z+.18],.019,0xa23040)
 }
}

// On the human side, only the occupant knows what these defects mean.
// Foot positions also give a rough bearing after coming up from below.
const ports50={
 25:{foot:[32,.12,96,-pi/2],guide:[24,94],label:'Through the split',high:.85,r:2.89,
  name:'Purl',patrol:[34,89.4,34.1,91.5],
  clue:'Under the hall lamp, a button trails red thread into a split in the skirting.',
  first:'My first thought was, “That button’s coming loose.” My second was, “Who’s thinking that?” I’ve kept the button ever since.'},
 26:{foot:[-107.26,.12,5.43,.4],guide:[-94,0],label:'Lift the board',high:.45,r:2.53,
  name:'Gull',patrol:[-102.8,8.15,-102.8,9.22],
  clue:'Back to the cloakroom. Look under the bench, past the flight bag. A scrap of airmail stirs in the gap.',
  first:'They used to throw me and I’d land where I landed. That first night I turned left. Just because I wanted to.'},
 28:{foot:[33.85,.12,117,0],guide:[23,108],label:'Behind the tear',high:.84,r:2.2,
  name:'Moth',patrol:[25.59,120.4,26.41,120.4],
  clue:'Look under the pair of cinema seats by the front door. Follow the pawprints to the torn cloth.',
  first:'One minute I could hear the clock at No. 27. Then every toy on the street started whispering at once. I never heard the clock again.'}
};
function surface49(h){
 const [x,z,X,Z,u,v,yaw,label,kind,c,title,id,task,hint]=drops49[h.num];
 const gold=0xffbd3a,cream=0xffe5b4,blue=0x16457b,ink=0x22192e,port=ports50[h.num];
 if(h.num===25)bell50(h);
 else if(h.num===26)aviator50(h);
 else velvet50(h);
 if(race13)return;
 h.action(x,port.high,z,port.label,()=>travel49(49,[u,.15,v,yaw]),port.r,()=>{
    if(player.y>1.35||ride)return false;
    const a=player.x-6000,b=player.z-6000;
    if(h.num===25)return a>34.28&&a<37.81&&abs(b-z)<2.13;
    if(h.num===26)return b>6.18&&b<11.5&&abs(a-x)<2.18;
    return b>118.57&&b<122.4&&abs(a-x)<1.85
 });
 // Each lookout remembers their own first moment of choice. The errand is
 // optional in both directions. Don't reveal the entrance across the room.
 function hintNPC(){
    const tellFirst=()=>talk16(port.name+' • First memory',port.first);
    talk16(port.name,port.clue+(flag49(id)?' I’ll keep watch.':' '+hint),{action:'What do you remember?',go:tellFirst})
 }
 citizenWalk49(h,kind,2,...port.patrol,port.name,hintNPC,()=>true,true);
 const bundle=group(h.live,X,.113,Z);
 bundle.scale.setScalar(h.num===25?.54:.64);

 if(h.num===25){
   cyl(bundle,0,.89,0,.82,1.5,c);for(let i=1;i<10;i++)cyl(bundle,0,i*.15,0,.831,.028,0xff7b54);
   for(let h of [.11,1.63])cyl(bundle,0,h,0,.96,.21,0xd18e43);
   cyl(bundle,0,1.746,0,.26,.031,ink);
 }else if(h.num===26){
   ring(bundle,0,1.1,0,1.07,.114,gold);
   cyl(bundle,0,1.1,0,1.03,.642,ink).rotation.x=pi/2;
   for(let j=0;j<6;j++)cyl(bundle,.68*sin(j*pi/3),1.1+.68*cos(j*pi/3),.332,.211,.033,0xdb9c49).rotation.x=pi/2;
   cube(bundle,1.29,.04,0,2.55,.075,.569,c)
 }else{
   cyl(bundle,0,.16,0,.908,.309,0xb3643e);ball(bundle,0,1,0,.79,flat(0xffd465));
   ring(bundle,0,1,0,.803,.061,gold);starStamp(bundle,0,1,.82,.48,c);
   cyl(bundle,0,1.92,0,.27,.24,gold)
 }
 const tell=()=>talk16(title,({25:'A red knot and a letter P. This is Pin’s missing silk. The hoist in Spindle Row can lift a hook again.',26:'In the film, a paper bird pulls a lever as Kip ducks behind a screen. The silver edge reads “Lantern Court”.',28:'One bead has rolled off a shadow lamp. There’s a perfect, star-shaped socket on the projector in Lantern Court.'})[h.num]+' '+port.clue,{item:id+'49'});
 function get(){
   mark49(id,id);bundle.visible=false;tell();
   if(h.pin==='socFind')pin26(h,null)
 }
 h.action(X,1,Z,title,get,4.37,()=>!flag49(id));
 h.tick((dt,t,p)=>{bundle.visible=!flag49(id)});
 {
   h.task('socFind',task,hint,X,1,Z,()=>!flag49(id));
   const old=h.get;h.get=k=>k==='socFind'?+flag49(id):old(k);
   if(h.foot49&&!flag49(id))h.pin='socFind'
 }
 // A bearing back to the room only after arriving from below.
 if(h.foot49)h.tick(()=>{if(flag49(id)&&!h.pin&&!h.roomPin)h.back49=true})
}
function people49(h){
 for(const [k,t,hint,x,z] of trail49)h.task(k,t,hint,x,1,z);
 h.action(0,1,-84,'Out to No. 27',()=>travel49(0),5.75);
 for(let n of [25,26,28]){
   const [x,z,X,Z,u,v,a,where]=drops49[n];
   h.action(u,1,v+(n===28?5:-6),where,()=>travel49(n,ports50[n].foot.slice()),5.61)
 }
 function say(name,text,item){talk16(name,text,{item:item?item+'49':null})}
 const rescued=()=>flag49('kip'),done=flag49;
 h.reunion49=rescued()?60:0;h.tick(dt=>{if(rescued())h.reunion49+=dt});
 const required=()=>!done('letter')?'There’s an unclaimed letter. Climb the blue chute north of Sorting Hall to No. 27. Behind the red mailbox, circle the first flower bed. Check the roots on the far side.':'';
 const askPin=()=>{
   if(required())return say('Pin',required());
   const known=done('pin');
   mark49('pin');
   say('Pin',rescued()?'That paper bird has kept my brother’s scarf safe all this time. I owe him more than a patch for his wing.':
    done('sorted')?'So a strip of film jammed the sorter? I thought Gale did it on purpose. Please don’t tell him I said that.':
    done('hook')?'Take that hook to Paperport. It fits the sorter by the blue line.':
    (!known?'Kip’s my brother. The night he vanished, the pilots stopped the post. Their sorter needs our hook. ':'')+
    (done('silk')?'You found my silk! Bring it up the short steps to the brass hook in the corner.':'My hoist snapped. Go up the north chute into Bell’s. Find my red bobbin across the entrance hall. Look under the lamp table for the way back.'))
 };
 citizenWalk49(h,'spool',0,-88,-37,-88,-37,'Pin',askPin);
 citizenWalk49(h,'spool',1,-76,-45,-62,-45,'Tack',()=>say('Tack',rescued()?'I stayed up all night sewing welcome mats.':'Pin used to mend pilot wings for free. Now she charges a wing for a wing.'));
 citizenWalk49(h,'spool',2,-88,-31,-88,-19,'Hem',()=>say('Hem','Our thread runs out past the tea room. At the dead end, try tugging on that parcel with the gold star.'));
 citizenWalk49(h,'fold',0,88,-37,88,-37,'Gale',()=>say('Gale',rescued()?'I nearly tore my wing on the way here. Pin is already measuring me for a patch. I missed that.':
   done('sorted')?'I pulled the lever to keep Kip from falling. When we lost the light I couldn’t see where he went. The Flickers filmed it all. Find that frame and play it in Lantern Court.':
   done('hook')?'You brought a hook? Quick, fit it beside the sorter. I’ll hold the belt steady.':'Pin won’t speak to me. She thinks I shut the post. Show her Kip’s letter and ask for the brass hook.'));
 if(!has50("skim"))citizenWalk49(h,'fold',1,61,-46,74,-46,'Skim',()=>say('Skim','Sometimes the east wall hums. Push the parcel at the end of the blue line. A pilot needs somewhere quiet to sleep.'));
 citizenWalk49(h,'fold',2,94,-33.4,105,-33.4,'Airfoil',()=>say('Airfoil','I carried the last mailbag out. It rattled. I thought a tooth fell out of the sorter.'));
 const showHint=()=>!done('sorted')?'A piece of our film went through the sorter in Paperport. Get the belt moving again.':!done('film')?'The film flew into the aviator’s hall. Use the chute north of Paperport and check the base of the far pillar.':!done('lens')?'Our star lens fell into Velvet House. Take the south passage and check the hall pillars for the glowing bead.':'Set the lens and film in the projector behind me.';
 citizenWalk49(h,'shade',0,6,63,6,63,'Sable',()=>say('Sable',rescued()?'Tonight he’s playing himself. He asked for a bigger hat.':done('lit')?'You can go behind the screen now. Hurry, the little paw is still waving!':'We shot one frame every time a letter went through. '+showHint()));
 citizenWalk49(h,'shade',1,-21,54,-8,54,'Cue',()=>say('Cue','I hear three taps between shows. Yesterday I tapped back. They played the rhythm of the old post horn.'));
 citizenWalk49(h,'shade',2,-6.5,69,-6.5,82,'Patter',()=>say('Patter','When someone tall comes near, my sister Moth drops like a stone. She can stay still for hours. I always sneeze.'));
 if(h.hook49)h.hook49.visible=!done('hook');
 h.action(-102,4.4,-57,'Brass hook',()=>{
   if(!done('pin'))return say('A little note','“Anyone borrowing my hook will be sewn into a sock. Come and ask me first.” Signed, Pin. Look for the green mender by the crossroads.');
   if(!done('silk'))return say('A broken hoist','The empty spool spins in place. A strand trails up through the north chute to Bell’s. Bring back the silk.');
   mark49('hook','hook',['silk']);if(h.hook49)h.hook49.visible=false;
   say('The hoist','The red silk catches. A brass hook drops into your hands. Its base is stamped PAPERPORT. Follow the blue line east through Sorting Hall.','hook')
 },3.2,()=>!done('hook')&&player.y>2);
 h.action(98,1.1,-49,'Mail sorter',()=>{
   if(!done('hook'))return say('Empty socket','Someone has tried to catch the belt with a bent pin. Ask Pin in Spindle Row about the missing brass hook.');
   mark49('sorted','',['hook']);
   say('Gale','Look at it go! A film strip was wound round the axle. '+(done('film')?'You already found the last frame!':'It shot up the chute into the aviator’s house. Check the pillar along the hall.')+' Take the last frame to Sable in Lantern Court.')
 },4.84,()=>!done('sorted'));
 h.action(10,1,68,'Projector',()=>{
   if(!done('film')||!done('lens')||!done('sorted'))return say('Sable',showHint());
   mark49('lit','',['film','lens']);
   say('The last frame','Gale yanks the brake. A tiny red scarf disappears behind the screen. The strip pulls a cord tight. Two shutters start to lift. Then you hear three little knocks.')
 },4.45,()=>!done('lit'));
 // Walk the old mail run again once the letter arrives. No teleport on rescue.
 const kip=citizen49('kip',0),carrier=group(h.live,0,0,6);
 carrier.add(kip.root);yShade11(carrier,0,.008,0,2.54,1.8,.7);
 const spot=h.action(0,1,6,'Kip',()=>{
  if(rescued())return say('Kip','I took the long way home. Do you hear that? A spool rolling and paper wings flapping. They’re speaking to each other again.');
  mark49('kip','pennant',['letter']);
  say('Kip','“Come home. Your bit of blanket is still warm.” Pin wrote that? I’ve been posting my replies into a locked drawer for years. Here. I made this flag for a place I saw beyond a broken fence.','pennant')
 },4.15,()=>done('lit')&&!has50('kip'));
 let elapsed=rescued()?42:0;
 h.tick((dt,t,p)=>{
  carrier.visible=done('lit')&&!has50('kip');if(!carrier.visible)return;
  const v=carrier.position;
  if(rescued())elapsed+=dt;
  let d=max(0,(elapsed-1.8)*3.07);
  v.z=6-min(46,d);v.x=-min(1.2,max(0,d-46));
  const near=hypot(p.x-v.x,p.z-v.z)<6,running=d>0&&d<47.2;
  let a=running?(d>46?-pi/2:pi):near?atan2(p.x-v.x,p.z-v.z):0;
  carrier.rotation.y+=atan2(sin(a-carrier.rotation.y),cos(a-carrier.rotation.y))*min(1,dt*7);
  kip.pose(t,+running,0,+near);spot.p.set(6000+v.x,1,6000+v.z)
 })
}

// The Underpost. All distances are in the same units as the houses.
// Rectangles share exact seams. The runs and their thresholds never overlap.
function* secret49(h){
 h.spawn=[0,.135,-50,pi];h.pin=null;h.towns49=[];
 const B=cube,C=cyl,G=group,F=flat,navy=0x20203c,ink=0x271a30,plum=0x532842,
  gold=0xe8a046,brass=0xac5f34,beige=0xffdf99,cream=0xffefc1,blue=0x254575,
  ruby=0xd54144,teal=0x196979,red=0xca3e36,skyB=0x5abaca,violet=0x783572,
  warm=F(0xffd478),white=F(0xfff2ce),aqua=F(0x75f2ff);
 const titles=['SPINDLE ROW','PAPERPORT','LANTERN COURT','THE UNDERPOST','NO. 27   •   FINCH','BELL’S HOUSE','THE AVIATOR','VELVET HOUSE','LOST  LETTERS','DEAD END','KIP   •   07','MIND THE GAP','SORTING HALL','LEFT LUGGAGE','CLOSED','PARCEL LIFT'];
 const sig=[red,teal,violet,blue,blue,red,teal,violet,plum,brass,blue,brass,blue,plum,plum,blue];
 const labels=new T.MeshBasicMaterial({map:tex(1024,1024,(c,w,H)=>{
   titles.forEach((title,i)=>{
    c.save();c.translate(i%2*512,(i>>1)*128);
    c.fillStyle='#'+sig[i].toString(16).padStart(6,'0');c.fillRect(0,0,512,128);
    c.strokeStyle='#ffcf71';c.lineWidth=5;c.strokeRect(8,8,496,112);
    c.fillStyle='#fff1cb';c.textAlign='center';c.textBaseline='middle';c.font='900 60px "Lilita One", sans-serif';c.fillText(title,256,68,440);
    for(let x of [22,490]){c.beginPath();c.arc(x,64,6,0,6.29);c.fill()}c.restore()
   })
 })});
 function sign(g,x,y,z,k,ang=0,w=7.9){
   const a=G(g,x,y,z);a.rotation.y=ang;
   B(a,0,0,0,w+.17,w*.25+.17,.22,ink);
   const geo=new T.PlaneGeometry(w,w*.25),uv=geo.attributes.uv;
   for(let i=0;i<uv.count;i++)uv.setXY(i,(k%2+.006+.988*uv.getX(i))*.5,1-((k>>1)+.99-.98*uv.getY(i))*.125);
   mesh(a,geo,labels,0,0,.12)
 }
 function lamp(g,x,y,z,scale=1){
   let m=G(g,x,y,z);m.scale.setScalar(scale);
   C(m,0,.54,0,.48,.21,brass,8,.68);C(m,0,0,0,.51,.91,white,8);
   for(let d of [-1,1])B(m,d*.487,0,0,.075,1.05,.14,gold);
   C(m,0,-.53,0,.58,.162,gold,8,.446);ball(m,0,-.68,0,.167,warm)
 }
 function parcel(g,x,y,z,w,d,b,c=0xbf7645){
   const f=G(g,x,y,z);
   B(f,0,b*.5,0,w,b,d,c);B(f,0,b+.015,0,w+.04,.087,d+.053,brass);
   for(let j of [-1,1]){B(f,0,b*.5,d*j*.503,.175,b+.055,.036,beige);B(f,j*w*.504,b*.5,0,.037,b+.055,.175,beige)}
   B(f,0,b+.065,0,.174,.023,d+.058,beige);B(f,0,b+.075,0,w+.063,.022,.175,beige)
 }
 function post(g,x,y,z,scale=1){
   const o=G(g,x,y,z);o.scale.setScalar(scale);
   B(o,0,0,0,2,1.25,.085,cream);
   for(let i of [-1,1]){
     B(o,.462*i,.23,.056,1.106,.057,.031,brass).rotation.z=.5*i;
     for(let j=-2;j<=2;j++)B(o,.357*j,.539*i,.056,.184,.095,.024,j%2?red:blue).rotation.z=.3
   }
   C(o,0,0,.076,.196,.125,ruby,12).rotation.x=pi/2;return o
 }
 const glow=new T.MeshBasicMaterial({map:tex(96,96,c=>{
   const b=c.createRadialGradient(48,48,0,48,48,48);
   b.addColorStop(0,'#ffda936b');b.addColorStop(.52,'#f288251c');b.addColorStop(1,'#bb302000');c.fillStyle=b;c.fillRect(0,0,96,96)
 }),transparent:true,depthWrite:false,blending:T.AdditiveBlending});
 function pool(g,x,z,d=10){mesh(g,new T.PlaneGeometry(d,d),glow,x,.068,z).rotation.x=-pi/2}
 function chamber(x,z,w,d,H,blank=false){
   const g=G(h.g,x,0,z);
   h.box(x,-1,z,w,2,d);h.box(x,H+.62,z,w,1.24,d);
   if(!blank){
    B(g,0,-.15,0,w,.3,d,0x754044);B(g,0,H+.11,0,w,.22,d,ink);
    for(let j=.5;j<d/3;j++)B(g,0,.004,j*3-d/2,w,.008,.055,plum)
   }
   for(let i=0;i<4;i++){
     const a=i*pi/2,half=(i%2?d:w)/2,len=(i%2?w:d)/2;
     const r=G(g);r.rotation.y=a;
     function board(u,y,W,Y){
      const nx=x+cos(a)*u-sin(a)*(len+.26),nz=z-sin(a)*u-cos(a)*(len+.26);
      h.box(nx,y,nz,i%2?.52:W,Y,i%2?W:.52);
      if(!blank)B(r,u,y,-len-.24,W,Y,.48,i%2?0x713a43:0x633447)
     }
     const span=half-5;
     board(0,(H+9)/2,10,H-9);
     for(let s of [-1,1]){
       const center=s*(5+span*.5);board(center,H/2,span,H);
       if(blank)continue;
       B(r,center,1.18,-len+.06,span,2.34,.16,plum);B(r,center,2.39,-len+.16,span,.129,.19,gold);
       for(let j=0;j<3;j++){B(r,center,5.75+3.22*j,-len+.031,span,.067,.111,ink)}
       B(r,s*5.25,4.36,-len+.28,.53,8.72,.63,blue);B(r,s*5.51,4.36,-len+.62,.116,8.72,.071,gold);
       lamp(r,s*5.54,6.64,-len+.99,.91)
     }
     if(!blank){B(r,0,8.84,-len+.39,11.4,.38,.87,gold);B(r,0,9.26,-len+.42,11.96,.51,1.01,navy)}
   }
   return g
 }
 // z runs go south. x runs go east. Tint, sleepers, and guide threads
 // continue round each corner. Pull-cord lamps mark a change of address.
 function run(x,z,L,axis,k,cap=false){
   const g=G(h.g,x,0,z),c=sig[k],turn=axis==='x';if(turn)g.rotation.y=pi/2;
   function solid(u,y,v,w,H,d,col){
     h.box(x+(turn?v:u),y,z+(turn?-u:v),turn?d:w,H,turn?w:d);
     B(g,u,y,v,w,H,d,col)
   }
   solid(0,-.5,0,10,1,L,0x945547);solid(0,9.35,0,10,.7,L,ink);
   B(g,0,.011,0,5.94,.024,L,c);
   let N=Math.ceil(L/9);
   for(let s of [-1,1]){
     if(k===9&&s<0){
       for(let j of [-1,1])solid(-5.27,4.51,9*j,.54,9.02,10,plum);
       solid(-5.27,7.5,0,.54,3,8,plum);continue
     }
     solid(s*5.27,4.51,0,.54,9.02,L,plum);
     B(g,s*4.968,1.1,0,.102,2.2,L,0x704048);B(g,s*4.85,2.21,0,.161,.134,L,brass);
     B(g,s*4.761,6.68,0,.273,.31,L,brass);
     B(g,s*2.74,.032,0,.085,.013,L,beige);
     for(let n=0;n<Math.floor(L/1.28);n++)B(g,s*2.49,.033,(n+.5)*1.28-L*.5,.123,.02,.614,k===2?ink:beige);
     for(let j=0;j<N;j++){
       const v=(j+.5)*L/N-L*.5;
       B(g,s*4.76,4.47,v,.56,8.94,.64,0x994a3a);
       B(g,s*4.664,2.24,v,.79,.39,.74,gold);B(g,s*4.725,7.66,v,.79,.29,.74,gold);
       if(s>0){B(g,0,8.62,v,10,.66,.7,0x803e3c);
         if(!(j%2)){lamp(g,0,7.66,v,.96);pool(g,0,v,9.2)}
       }
       if(j%2===+(s>0)){const r=G(g,4.94*s,4.49,v+1.92);r.rotation.y=-s*pi/2;post(r,0,0,0,.93)}
     }
   }
   if(cap){
     const s=cap;
     solid(0,4.5,s*(L*.5+.24),10,9,.48,navy);
     const a=G(g,0,0,s*(L*.5-.16));if(s===1)a.rotation.y=pi;
     sign(a,0,6.37,.09,k);
     if(k===9){
       for(let i=-1;i<=1;i++)parcel(a,i*2.43,0,1,2.28,2,(i?2.26:1.37),i===1?teal:brass);
       const page=G(a,0,2.2,1.66);page.rotation.x=-.33;
       post(page,0,0,0,1.48);starStamp(page,0,0,.21,.32,gold);
     }else{
       for(let j=0;j<4;j++)B(a,0,.227+j*.447,2.1-.49*j,5.32,.411,.51,brass);
       for(let i of [-1,1]){B(a,2.66*i,2.6,0,.22,5.2,.24,gold);lamp(a,i*3.26,3.8,.61)}
       for(let n=0;n<6;n++)B(a,0,n*.566+1.87,.18,5.07,.146,.15,0xc1854e);
       for(let n=0;n<3;n++)for(let s of [-1,1])B(a,.383*s,n*.865+2.31,.35,1.027,.178,.124,aqua).rotation.z=-s*.61
     }
   }
   return g
 }
 run(0,-71,30,'z',4,-1);
 for(let s of [-1,1]){
  const a=s>0?1:0;
  run(34*s,-40,36,'x',a);
  run(82*s,-88,44,'z',a+5,-1);
  run(126*s,-40,28,'x',9,s);
  run(82*s,20.5,69,'z',2);
  run(53.5*s,60,47,'x',2);
  const o=G(h.g,s*82,0,60);
  h.b(s*82,-.5,60,10,1,10,0x924942);h.b(s*82,9.5,60,10,1,10,ink);
  for(const dz of [-4.5,4.5])h.b(s*87.25,4.5,60+dz,.5,9,1,plum);
  h.b(s*87.25,7.5,60,.5,3,8,plum);h.b(s*82,4.5,65.25,10,9,.5,plum);
  B(o,0,.011,0,5.94,.024,5.94,violet);
  B(o,0,.011,-3.985,5.94,.024,2.03,violet);B(o,-3.985*s,.011,0,2.03,.024,5.94,violet);
  sign(o,4.75*s,7.2,0,a,-s*pi/2);sign(o,0,4.6,4.75,2,pi);
  lamp(o,0,8.2,0);pool(o,0,0);starStamp(o,0,.042,0,1.36,beige,true);
  yield
 }
 run(0,102,32,'z',7,1);
 run(0,-15.5,17,'z',8);run(0,26.5,15,'z',8);
 // The return line comes to life once the hook is seated. Opposite
 // carriage heights keep the mail clear where the two lines cross.
 for(let i=0;i<2;i++){
   const k=i?-1:1,track=6.1*k,grouping=new T.Group();
   post(grouping,0,0,0,1.17);
   B(grouping,0,.93,0,.15,.66,.14,gold);
   const card=batch(grouping);h.live.add(card);
   const y=4.63+.71*i;
   B(h.g,0,y+1.2,-40+track*.44,158,.063,.063,brass);
   h.tick((dt,t)=>{
     card.visible=flag49('sorted');if(!card.visible)return;
     card.position.set(k*(78-156*((t*.058+i*.41)%1)),y,-40+track*.44);
     card.rotation.y=k*pi/2;card.rotation.z=.13*sin(4*t+i)
   })
 }
 const hub=chamber(0,-40,32,32,16);
 let labelsAt=[4,0,8,1];
 for(let i=0;i<4;i++){
   const q=G(hub);q.rotation.y=i*pi/2;
   sign(q,0,7.61,-15.49,labelsAt[i],0,8.44);
   const col=sig[labelsAt[i]];
   B(q,0,.016,-11.14,5.96,.034,9.72,col);
   for(let s of [-1,1]){
     B(q,s*2.66,.042,-11.17,.14,.018,9.66,gold);
     for(let j=0;j<6;j++)B(q,s*2.35,.043,-8-.13-j*1.35,.14,.019,.67,beige);
     for(let n=0;n<2;n++)B(q,s*.5,.042,-11.18-1.04*n,1.34,.024,.211,cream).rotation.y=.62*s
   }
   const rack=G(q,10.98,0,-13.3);rack.rotation.y=-.26;
   B(rack,0,3.27,-.18,7.57,6.55,2.17,0x442039);
   for(let n=0;n<5;n++){
    B(rack,0,n*1.64,.13,7.92,.143,2.69,brass);
    for(let m=0;m<4;m++){
     B(rack,m*2.49-3.731,n<4?n*1.64+.82:7.02,0,.139,n<4?1.64:.73,2.43,0x9c5534);
     if(n<4&&m<3&&(i*2+m*5+n)%4!==2)post(rack,m*2.49-2.5,n*1.64+.754,1.07,1.01).rotation.z=(n%2?.11:-.055)
    }
   }
   parcel(rack,-1.86,6.65,0,2.53,1.88,1.31,teal);parcel(rack,.94,6.65,.16,2.6,1.69,2.18);
   h.box(i===0?11:i===1?-13.3:i===2?-11:13.3,4,i===0?-53.3:i===1?-51:i===2?-26.7:-29,i%2?4.07:8.51,8,i%2?8.51:4.07);
   for(let j=0;j<3;j++)B(q,0,12.26+j*1.74,-15.88,32,.21,.36,brass);
   const wire=G(q,0,12,-9);wire.rotation.z=.06;
   B(wire,0,0,0,18,.078,.078,ink);
   for(let k=-3;k<=3;k++){const p=post(wire,k*2.41,-.81,0,.96);p.rotation.z=.12*sin(k*1.784);B(wire,k*2.41,0,0,.174,.44,.24,gold)}
 }
 for(let j=0;j<4;j++)C(hub,0,.009+j*.013,0,7.02-j*.24,.02,[brass,gold,navy,blue][j],36);
 starStamp(hub,0,.068,0,4.46,0xffbf46,true).scale.z=.024;
 C(hub,0,13.49,0,.144,5.02,brass);lamp(hub,0,10.56,0,2.14);pool(hub,0,0,13);
 for(let k=0;k<2;k++){
  const doorZ=k?33.14:-23.13;
  const d=G(h.live,0,0,doorZ);
  const blocker=h.box(0,4.5,doorZ,10,9,.51);
  const f=new T.Group();
  B(f,0,4.5,0,10,9,.49,ink);
  for(let i=-5;i<=5;i++)B(f,.866*i,4.45,0,.73,8.9,.63,i%2?0x833957:0x9a3b47);
  for(let s of [-1,1]){B(f,0,4.58*s+4.5,0,10,.36,.77,brass);B(f,0,4.19*s+4.45,0,10,.12,.79,gold)}
  sign(f,0,3.08,k?.42:-.42,14,k?0:pi,5.3);
  d.add(batch(f));
  let v=flag49('lit')?1:0;
  function gate(){
   d.position.y=9.38*v;d.visible=v<1;blocker.y1=9.38*v;blocker.y2=9.38*v+9;
   blocker.box.min.y=blocker.y1;blocker.box.max.y=blocker.y2
  }
  gate();h.tick(dt=>{if(v<1&&flag49('lit')){v=min(1,v+.58*dt);gate()}});
  h.action(0,1,doorZ,'Knock softly',()=>h.say('Three knocks back','A weak tap comes from behind the velvet. The cord above the shutter runs all the way to Lantern Court. Someone is answering.'),5,()=>!flag49('lit'))
 }
 yield;
 const room=chamber(0,6,10*2+4,26,12);
 // West and east walls of this former sorting room were boarded up.
 for(let s of [-1,1]){
   h.b(s*12,4.5,6,.51,9,10,0x533342);
   for(let j=-3;j<=3;j++)B(room,s*11.54,4.47,j*1.382,.294,8.97,1.249,0x854937);
   sign(room,s*11.2,6.47,0,s<0?10:8,-s*pi/2);
   for(let i=0;i<4;i++){
    parcel(room,s*9.21,0,i*3.6-5.4,3.56,3.54,i%2?1.71:2.41,i%2?teal:brass);
    if(i%2===0)parcel(room,s*9.22,2.52,i*3.6-5.4,2.88,2.53,1.46,red)
   }
   h.box(9.21*s,1.51,6,3.62,3.02,14.4);
   for(let j=0;j<5;j++){const p=post(room,s*(3.77+.54*sin(j)),.168,j*2.89-5.2);p.rotation.set(-pi/2,0,j*2.556)}
 }
 // A torn form was used as parcel wrapping. Readable only from inside
 // Lost Letters, with no objective, mystery solved flag, or reward.
 const sheet50=G(room,-8.62,1.817,-1.93);
 sheet50.rotation.y=-.18;
 B(sheet50,0,0,0,1.87,.028,2.34,0xf2d89e);
 B(sheet50,0,.021,-.896,1.71,.011,.144,0x54687d);
 for(let j=0;j<6;j++){
    const x=j<3?-.65:-.39;
    for(let k=0;k<4;k++)B(sheet50,x+k*.302,.026,-.557+j*.252,.17+.101*sin(j*7+k),.016,.051,j<3?ink:0x99594a).rotation.y=(j<3?.035:-.124)*sin(13*j+7*k)
 }
 const corner50=G(sheet50,.797,0,.03);
 corner50.rotation.z=-.66;
 B(corner50,.287,.006,0,.595,.029,2.35,0xecc997);
 h.action(-7.88,1.24,4.13,'A torn lab form',()=>h.say('The back of a form','No. 27 Finch Lane. Two different hands on a scrap of lab paper. In ink, “How will we know if it has a soul?” In pencil beneath it, “Ask it what it wants. Then let it say no.”'),3.22,()=>flag49('lit'));
 B(room,0,.018,0,5.5,.04,8,red);for(let s of [-1,1])B(room,2.49*s,.043,0,.12,.02,7.91,beige);
 C(room,0,11,0,.079,2,brass);lamp(room,0,9.35,0,1.43);pool(room,0,0,13);
 yield;
 for(const [index,x,z,fn] of [[0,-82,-40,thimble49],[1,82,-40,aerie49],[2,0,60,lantern49]]){
   h.room(-10-index,titles[index]);chamber(x,z,60,52,22,true);
   const S={g:G(h.g,x,0,z),live:G(h.live,x,0,z),flag:flag49,
    box:(a,b,c,...rest)=>h.box(x+a,b,z+c,...rest),
    shade:(a,b,c,...rest)=>h.shade(x+a,b,z+c,...rest),
    tick:fn=>{const q=V();h.tick((dt,t,p)=>fn(dt,t,q.set(p.x-x,p.y,p.z-z)))}
   };
   yield* fn(S);
   if(index===0)h.hook49=S.hook49;
   // Long sightlines stop at a bend. Suppress whole towns only when
   // both straight lines of sight are impossible, with an entry margin.
   const part=h.parts[h.parts.length-1];
   h.tick((dt,t,p)=>{part.holder.visible=abs(p.x-x)<39||abs(p.z-z)<35||hypot(p.x-x,p.z-z)<71});
   yield
 }
 for(const s of [-1,1]){
   const X=s*126,Z=20,place=s>0?'east':'west',key='gap'+place,theme=s<0?red:teal;
   h.room(s<0?-15:-16,'The margins');
   function hatch(x,z,axis,latched){
     const d=G(h.live,x,0,z),l=new T.Group();
     if(axis)d.rotation.y=pi/2;
     const b=h.box(x,3,z,axis?.46:8,6,axis?8:.46);
     B(l,0,3,0,8,6,.46,plum);
     for(let i=-3;i<=3;i++)B(l,i*1.12,3,0,1.04,6,.56,i%2?0x714037:0x884b3d);
     for(let j of [-1,1]){
       B(l,0,3+2.25*j,0,8,.37,.64,brass);
       const mark=G(l,0,2.86,j*.35);if(j<0)mark.rotation.y=pi;
       starStamp(mark,0,0,0,.86,gold)
     }
     d.add(batch(l));
     let v=flag49(key)?1:0;
     h.tick(dt=>{
       if(flag49(key))v=min(1,v+dt*.84);
       d.visible=v<1;d.position.y=6.48*v;
       b.box.min.y=b.y1=d.position.y;b.box.max.y=b.y2=b.y1+6
     });
     h.action(x,1,z,latched?'Loose boards':'Pull the star',()=>{
       if(latched)return h.say('A little brass star','The hinge is on the other side. Try the parcel at the '+place+' end of the '+(s<0?'red':'blue')+' line.');
       mark49(key);toast('A hidden passage',s<0?'Someone left a drawer open.':'A ribbon leads to an old suitcase.',5,3)
     },4.2,()=>!flag49(key))
   }
   hatch(X,-34.94,0,false);hatch(s*87.13,60,1,true);
   h.action(s*136,1,-40,'Tug the parcel',()=>{
     mark49(key);h.say('The loose end',s<0?'A red silk cord runs through the wall. A whole section of boards has slid up behind you.':'You unwind the last of the ribbon. A latch clicks. Behind you, a tunnel as wide as a suitcase opens.')
   },4.58,()=>!flag49(key));
   h.box(X,-1,Z,24,2,24);h.box(X,13.5,Z,24,1,24);
   for(const i of [-1,1]){
     h.box(X+12.3*i,6.5,Z,.6,13,24);
     h.box(X,9.5,Z+12.3*i,8,7,.6);
     for(const j of [-1,1])h.box(X+j*8,6.5,Z+12.3*i,8,13,.6)
   }
   yield* (s<0?west49:east49)({
      g:G(h.g,X,0,Z),live:G(h.live,X,0,Z),box:(a,b,c,...args)=>h.box(X+a,b,Z+c,...args),
      shade:(a,b,c,...args)=>h.shade(X+a,b,Z+c,...args),flag:flag49,
      tick:f=>{const q=V();h.tick((dt,t,p)=>f(dt,t,q.set(p.x-X,p.y,p.z-Z)))}
   });
   const note=()=>{mark49(place);h.say(s<0?'A stitched margin':'A folded margin',
    flag49('east')&&flag49('west')?'The torn edges match. A little flag flies over four towers, just beyond a broken fence. Someone left a space where the owner’s name goes.':
    s<0?'A patchwork castle, a spool tower and a drawbridge on a cord. The sketch ends in a ragged tear. A paper bird has signed the corner.':'The pilots drew a fence, one broken slat and a path to another yard. The other half was torn off and sewn onto something.')};
   h.action(X+(s<0?-4.2:6),s<0?.1:1.37,Z+(s<0?0:2.7),'Read the sketch',note,4.85);
   function duct(x,z,L,side){
     const q=G(h.g,x,0,z);if(side)q.rotation.y=pi/2;
     h.box(x,-.5,z,side?L:8,1,side?8:L);h.box(x,6.34,z,side?L:8,.68,side?8:L);
     B(q,0,-.5,0,8,1,L,0x854642);B(q,0,6.34,0,8,.68,L,ink);
     for(let i of [-1,1]){
       h.box(x+(side?0:i*4.25),3,z+(side?i*4.25:0),side?L:.5,6,side?.5:L);
       B(q,4.25*i,3,0,.5,6,L,0x65394a);
       B(q,2.28*i,.025,0,.138,.05,L,theme);
       for(let j=0;j<L-2;j+=5.2){
         B(q,i*3.46,3.14,j-L*.5+1.27,.26,7.14,.5,brass).rotation.z=i*.193;
         if(i===1){B(q,0,5.75,j-L*.5+1.27,8,.47,.53,brass);
          if(j%10.4<1.1){lamp(q,0,5.11,j-L*.5+1.27,.7);pool(q,0,j-L*.5+1.27,7)}
         }
       }
     }
   }
   duct(X,-13.5,43,false);duct(X,44,24,false);duct(104.5*s,60,35,true);
   h.b(X,-.5,60,8,1,8,0x854642);h.b(X,6.5,60,8,1,8,ink);
   h.b(X+4.25*s,3,60,.5,6,8,plum);h.b(X,3,64.25,8,6,.5,plum);
   lamp(h.g,X,5.36,60,.91);pool(h.g,X,60);
   const part=h.parts[h.parts.length-1];
   h.tick((dt,t,p)=>{part.holder.visible=(p.x*s>57&&p.z<93)||(abs(p.z-60)<9&&p.x*s>10)});
   yield
 }
 h.room(-14,'Post runners');
 people49(h);yield
}

function where49(x,z){
 if(abs(x)<6&&z< -56)return 'No. 27 • Blue chute';
 if(abs(x)>111&&z>-34)return abs(z-20)<12?x<0?'Bottom drawer':'Overnight case':'The margins';
 if(abs(x)>112)return x>0?'Folded margin':'Stitched margin';
 if(z< -66)return x>0?'Flight bag':'Silk chute';
 if(z>86)return 'Film case';
 if(abs(x)<17&&z>=-56&&z<=-24)return 'Sorting Hall';
 if(abs(x)<13&&z>-24&&z<34)return 'Lost Letters';
 if(abs(x)<31&&z>=34&&z<=86)return 'Lantern Court';
 if(abs(x)>51&&abs(z+40)<26)return x>0?'Paperport':'Spindle Row';
 if(z>=-14)return 'Footlight passage';
 return x>0?'Blue line':'Red line'
}
// Exact junctions. Cache shortest paths once per change of the three shutters.
// The compass targets the NEXT corner and only points at an item inside its room.
const nodes49=[[0,-40],[-82,-40],[82,-40],[-82,60],[82,60],[0,60],[0,6],[-126,-40],[126,-40],[-126,60],[126,60],[-126,20],[126,20],[0,-84],[-82,-107],[82,-107],[0,116]];
function paths49(h){
 const key=+flag49('lit')+2*flag49('gapwest')+4*flag49('gapeast');
 if(h.paths49?.key===key)return h.paths49;
 const edges=[[0,1],[0,2],[1,3],[2,4],[3,5],[4,5],[1,7],[2,8],[0,13],[1,14],[2,15],[5,16]];
 if(key&1)edges.push([0,6],[6,5]);
 for(let j=0;j<2;j++)if(key&(2<<j))edges.push([7+j,11+j],[11+j,9+j],[9+j,3+j]);
 const D=nodes49.map((p,i)=>nodes49.map((q,j)=>i===j?0:Infinity));
 for(let [a,b] of edges)D[a][b]=D[b][a]=hypot(nodes49[a][0]-nodes49[b][0],nodes49[a][1]-nodes49[b][1]);
 for(let k=0;k<D.length;k++)for(let r of D)for(let j=0;j<D.length;j++)r[j]=min(r[j],r[k]+D[k][j]);
 return h.paths49={edges,D,key}
}
function aim49(h,id,x,z){
 const px=player.x-6000,pz=player.z-6000,A=nodes49;
 const dest=({pin:1,hook:1,sorted:2,lit:5,kip:6,west:flag49('gapwest')?11:7,east:flag49('gapeast')?12:8,letter:13,silk:14,film:15,lens:16})[id];
 const {edges,D}=paths49(h);
 if(dest===11){x=-130.2;z=20}if(dest===12){x=132;z=22.7}
 if(dest===6&&!flag49('lit'))return null;
 if(dest===1||dest===2||dest===5||dest===11||dest===12){
   if(abs(px-A[dest][0])<(dest>10?13:31)&&abs(pz-A[dest][1])<(dest>10?13:27)){
    if(id==='hook'&&player.y<2.91)return L17(-96,player.y+1,-51.7);
    return L17(x,id==='hook'?4.45:1,z)
   }
 }
 let nearest=1e5,path=dest;
 for(const [a,b] of edges){
   const [u,v]=A[a],[r,s]=A[b];
   const dx=px-clamp(px,min(u,r),max(u,r)),dz=pz-clamp(pz,min(v,s),max(v,s)),dist=dx*dx+dz*dz;
   if(dist<nearest){
     nearest=dist;
     path=hypot(px-u,pz-v)+D[a][dest]<hypot(px-r,pz-s)+D[b][dest]?a:b
   }
 }
 if(path!==dest&&hypot(px-A[path][0],pz-A[path][1])<3.72){
   for(let [a,b] of edges){
    if(b===path)[a,b]=[b,a];
    if(a===path&&D[a][dest]===D[a][b]+D[b][dest]){path=b;break}
   }
 }
 if(path!==dest)return L17(A[path][0],1,A[path][1]);
 return L17(x,id==='hook'?4.45:1,z)
}
function target49(h){
 const key=h.pin||trail49.find(([k])=>!flag49(k))?.[0],row=trail49.find(a=>a[0]===key);
 if(!row)return {title:'The Underpost',text:'Kip is home. The post is running again.',p:null};
 let [id,title,text,x,z]=row;
 return {title,text,p:aim49(h,id,x,z)}
}
function head49(h,map){
 return tag26(h,map).replace('Floors','Routes').replace('Outside','No. 27')
}
function atlas49(h){
 const q=h.pos(),px=x=>300+x*1.97,pz=z=>160+z*1.07;
 const lanes=paths49(h).edges.map(([i,j])=>{
   const [x,z]=nodes49[i],[u,v]=nodes49[j];
   return '<path d="M'+px(x)+' '+pz(z)+'L'+px(u)+' '+pz(v)+'"/>'
 }).join('');
 let title=target49(h),mark=title.p;
 // Map always shows the destination, the in-world diamond follows each bend.
 let row=trail49.find(a=>a[1]===title.title);
 if(row){let [k,,,x,z]=row;mark=L17(x,1,z);if((k==='west'||k==='east')&&flag49('gap'+k))mark=L17(k==='west'?-126:126,1,20)}
 return '<article class="atlas26 map49">'+head49(h,true)+
 '<svg style="width:100%;height:auto;max-height:50vh;margin:8px auto 0;background:#182645;border-radius:16px" viewBox="0 0 600 318">'+
 '<g stroke="#477394" stroke-linecap="round" stroke-width="13">'+lanes+'</g><g stroke="#ffdf94" stroke-width="2" stroke-dasharray="3 6">'+lanes+'</g>'+
 [[0,-40,'Sorting Hall','#284a75'],[-82,-40,'Spindle Row','#ba3736'],[82,-40,'Paperport','#087678'],[0,60,'Lantern Court','#814080'],
 [-82,-108,'25 • Bell'],[82,-108,'26 • Aviator'],[0,-85,'27 • Home'],[0,116,'28 • Velvet'],
 ...(flag49('lit')?[[0,6,'Lost Letters','#943750']]:[]),
 ...[-1,1].map(s=>[126*s,flag49(s<0?'gapwest':'gapeast')?20:-40,flag49(s<0?'gapwest':'gapeast')?s<0?'Drawer':'Case':'?'])].map(([x,z,t,c])=>{
   const w=t==='?'?28:t.length*8.75+15;
   return '<g transform="translate('+px(x)+' '+pz(z)+')"><rect x="'+(-w/2)+'" y="-15" rx="10" width="'+w+'" height="30" fill="'+(c||'#fff0c9')+'" stroke="#0c1125" stroke-width="3"/><text text-anchor="middle" fill="'+(c?'#fff5d5':'#15203b')+'" font-family="Lilita" font-size="16" y="5">'+t+'</text></g>'
 }).join('')+
 (mark?'<path transform="translate('+px(mark.x-6000)+' '+pz(mark.z-6000)+')" d="M0 -10L9 0 0 10 -9 0Z" fill="#ffcd08" stroke="#101d3b" stroke-width="3"/>':'')+
 '<circle cx="'+px(q.x)+'" cy="'+pz(q.z)+'" r="8" fill="#04dffc" stroke="#fff" stroke-width="3"/></svg><footer>Blue dot · You &nbsp; ◆ &nbsp; Gold · Goal &nbsp; • &nbsp; '+safe16(title.title)+'</footer></article>'
}
function book49(h){
 const at=target49(h),next=trail49.findIndex(a=>!flag49(a[0]));
 const letters=trail49.map(([id,t,info],j)=>({id,t,info,j,done:flag49(id)}))
  .filter(a=>a.done||a.j===next||a.j>=9)
  .sort((a,b)=>(a.t===at.title?-1:a.done?2:a.j>=9?1:0)-(b.t===at.title?-1:b.done?2:b.j>=9?1:0));
 return '<article class="atlas26">'+head49(h,false)+'<div class="book26">'+letters.map(({id,t,info,j,done})=>{
   const active=t===at.title;
   return '<button data-act="visitQuest'+j+'" '+(done?'disabled class="solved26"':active?'class="aim26"':'')+'>'+stamp26(done?4:active?2:3)+'<div><strong>'+safe16(t)+'</strong><p>'+safe16(done?'Delivered':info)+'</p></div></button>'
 }).join('')+'</div></article>'
}

function residence26(num){
 if(num===50||num===51)return {num,plan:0,castle50:true,yard50:num===50,keep50:num===51,court:false,name:num===50?'Beyond the Fence':stageName50(),lot:2,role:'castle'};
 if(num===49)return {num,plan:0,society:true,court:false,name:'The Underpost',lot:1,role:'underpost'};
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
 if(home26?.castle50)return home26.keep50?travel50('yard','keep'):travel50('lane','yard');
 if(home26?.society)return travel49(0);
 hideCue47();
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
 if(h.castle50)return room50(h,p);
 if(h.society)return where49(p.x-6000,p.z-6000);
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
