'use strict';
const cellarCells=[],ducts8=[],gloomBoxes=[],gloomGrid=new Map(),underSpots=[],aboveSpots=[],shards8=[],motors8=[],plates8=new Map(),lampPools=[];
// Hand-measured rooms. Extents, door thresholds and the map use the same floor plan.
const plan9={
 25:[736,1260,904,1430,70,'Atrium',0x5efbe3],
 26:[576,1260,736,1430,64,'Sound archive',0xe686ff],
 27:[904,1260,1064,1430,74,'Containment',0xffce7d],
 28:[736,1080,904,1260,82,'Wish engine',0xff5985],
 29:[904,1080,1064,1260,56,'Playroom B',0xffca5a],
 12:[692,700,940,976,82,'Great room',0xffbc74],
 17:[560,700,692,858,58,'Cinema',0xc68468],
 21:[560,858,692,976,48,'Cellar',0xd29c4a],
 24:[940,700,1060,906,64,'Storage loft',0xb699ef],
  0:[560,540,718,700,72,'Boiler room',0xff8949],
 10:[718,612,850,700,52,'Workshop',0xf5bb65],
  2:[718,540,850,612,55,'Lift hall',0x9c86fb],
  4:[850,540,1060,700,70,'Spark lab',0x5dfff0]
};
const allRooms10=Object.keys(plan9).map(Number),rooms9=allRooms10.filter(i=>i<25),roomTitles=[],roomInk=[];
for(const i of allRooms10){roomTitles[i]=plan9[i][5];roomInk[i]=plan9[i][6]}
const cx8=i=>(plan9[i][0]+plan9[i][2])/2,cz8=i=>(plan9[i][1]+plan9[i][3])/2,C8=(i,x=0,y=0,z=0)=>V(cx8(i)+x,y,cz8(i)+z);
function cellarCell(p){
 for(let i of allRooms10){const [l,t,r,b]=plan9[i];if(p.x>=l&&p.x<r&&p.z>=t&&p.z<b)return i}
 return 12
}
function onSteps9(){return abs(player.x-816)<14.6&&player.z>=872&&player.z<974}
const doors8=[
 [26,25,736,1345,29,39],[25,27,904,1345,29,39],[28,25,820,1260,36,42],[28,29,904,1170,27,37],[29,27,984,1260,26,37],
 [0,17,639,700,23,35],[0,10,718,656,22,34],[10,4,850,656,24,37],[4,24,1001,700,25,38],
 [10,2,784,612,20,33],[10,12,794,700,28,38],[17,12,692,792,36,39],
 [17,21,609,858,24,34],[21,12,692,917,23,34],[12,24,940,803,25,36]
];
const exits8=Array.from({length:30},(_,i)=>doors8.filter(([a,b])=>a===i||b===i).map(e=>e[0]===i?e[1]:e[0]));
const bosses8={26:'Hush',27:'Thimble',28:'The Keeper',0:'Sir Sizzle',4:'MEND-0',24:'Madam Spindle'};
const routeDoor9=(i,j)=>doors8.find(([a,b])=>a===i&&b===j||a===j&&b===i);
const lamps9={
 25:[[0,18,0,0xffcf68],[0,10,57,0x73fffb]],
 26:[[-12,17,-40,0xffc471],[13,16,30,0xfa79ff]],
 27:[[-34,22,-32,0x4bffdb],[31,22,34,0xff938d]],
 28:[[0,22,-33,0xff522b],[0,18,34,0x857bff]],
 29:[[0,16,26,0xffb459],[24,31,-40,0xff758c]],
 12:[[-56,23,4,0xffc074],[54,20,-53,0xffdf9c]],
  0:[[0,16,-39,0xff8e33],[-40,13,10,0x9deaff]],
  2:[[0,13,-6,0x8c84ff],[-29,21,15,0x55becd]],
  4:[[0,18,-36,0x2aeed6],[51,14,21,0xcd9efe]],
 10:[[-39,18,-18,0xffce88],[39,18,-18,0xffdaaa]],
 17:[[-26,21,-44,0xe0d6ff],[36,13,10,0xffbf79]],
 21:[[17,15,-14,0xffd292],[-34,17,22,0xffaf5d]],
 24:[[-12,19,-24,0xcea5f7],[18,22,39,0xffca8d]]
};
function path8(i,to){
 let queue=[[i]],seen=new Set([i]);for(const path of queue){
  let p=path[path.length-1];if(p===to)return path;
  for(let j of exits8[p])if(!seen.has(j)){seen.add(j);queue.push(path.concat(j))}
 }return [i]
}
function uBox(x,y,z,w,h,d){
 const o={x,z,x1:x-w/2,x2:x+w/2,z1:z-d/2,z2:z+d/2,y1:y-h/2,y2:y+h/2,kind:'underground'};
 o.box=new T.Box3(V(o.x1,o.y1,o.z1),V(o.x2,o.y2,o.z2));gloomBoxes.push(o);
 for(let i=Math.floor((o.x1-2)/12);i<=Math.floor((o.x2+2)/12);i++)for(let j=Math.floor((o.z1-2)/12);j<=Math.floor((o.z2+2)/12);j++){
  const k=i*600+j;if(!gloomGrid.has(k))gloomGrid.set(k,[]);gloomGrid.get(k).push(o)
 }
 return o
}
const uNearby=(x,z)=>gloomGrid.get(Math.floor(x/12)*600+Math.floor(z/12))||emptyGround;
function seed8(seed){return ()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)}
const color8=c=>'#'+new T.Color(c).getHexString();
function face8(g,x,y,z,w,h,mat,a=0){const t=mesh(g,new T.PlaneGeometry(w,h),mat,x,y,z);t.rotation.y=a;return t}
function sign8(g,x,y,z,txt,w,h,bg=0x253956,a=0){
 let key=txt+':'+bg+':'+Math.round(w/h*5);
 if(!plates8.has(key)){
  const t=tex(512,Math.round(512*min(1,h/w)),(c,u,v)=>{
   c.fillStyle=color8(bg);c.fillRect(0,0,u,v);c.fillStyle='#0a111e29';c.fillRect(0,v*.55,u,v*.45);
   const clr=new T.Color(bg);c.fillStyle=c.strokeStyle=clr.g*.7+clr.r*.3>.38?'#182338':'#fff6cc';
   c.lineWidth=4;c.strokeRect(7,7,u-14,v-14);
   c.textAlign='center';c.textBaseline='middle';c.font=Math.min(v*.68,114)+'px Lilita,sans-serif';c.fillText(txt,u*.5,v*.54,u-58);
   for(let i of [19,493]){c.beginPath();c.arc(i,v/2,4,0,tau);c.fill()}
  });plates8.set(key,new T.MeshBasicMaterial({map:t,color:0xe4e2d2}))
 }
 return face8(g,x,y,z,w,h,plates8.get(key),a)
}
let webMat8,wall8,floor8,lampMat8,stripe8,ash8,lamp8,halo8,toolLight8,lightAim8;
function web8(g,x,y,z,s,a=0){
 if(!webMat8){
  const m=tex(384,384,(c,w,h)=>{
   c.strokeStyle='#e8e9e3bf';let ran=seed8(46);c.lineWidth=2.2;
   const pos=(j,k=1)=>[w*.46+k*(w*.5)*Math.sin(j*tau/13),h*.47+k*h*.5*Math.cos(j*tau/13)];
   for(let j=0;j<13;j++){
    const p=pos(j,2);
    c.beginPath();c.moveTo(...pos(j,0));c.lineTo(...p);c.stroke();
    for(let l=1;l<=9;l++)if(ran()>.13){
     let k=.097*l,p=pos(j,k),q=pos(j+1,k);
     c.beginPath();c.moveTo(...p);c.quadraticCurveTo((p[0]+q[0])/2,h*.041*k+(p[1]+q[1])/2,...q);c.stroke()
    }
   }
   for(let j=0;j<45;j++){c.fillStyle='#ffffffaa';c.beginPath();c.arc(...pos(Math.floor(ran()*13),ran()),1+ran()*3,0,tau);c.fill()}
  });
  webMat8=new T.MeshBasicMaterial({map:m,side:T.DoubleSide,transparent:true,opacity:.52,depthWrite:false})
 }
 return face8(g,x,y,z,s,s,webMat8,a)
}
function tile8(kind){
 const rnd=seed8(215+kind);
 const m=tex(768,768,(g,w,h)=>{
  g.fillStyle=['#393c44','#38333a','#313a48'][kind];g.fillRect(0,0,w,h);
  let H=kind===1?64:256,W=kind===1?154:256;
  for(let j=0;j<h/H;j++)for(let k=-1;k<6;k++){
   let x=k*W+(j%2&&kind===1?W/2:0),y=j*H;
   g.fillStyle=kind===0?'#69707a':kind===1?['#775955','#87605b','#83625d','#79635e'][rnd()*4|0]:'#708391';
   g.fillRect(x+2,y+2,W-4,H-4);
   g.fillStyle='rgba(22,28,44,'+rnd()*.22+')';g.fillRect(x+2,y+2,W-4,H-4);
   g.fillStyle='#ddd1a235';g.fillRect(x+3,y+2,W-5,4);
   if(kind===2)for(let xx of [15,241])for(let yy of [15,241]){
    g.fillStyle='#2d3646';g.beginPath();g.arc(x+xx,y+yy,6,0,tau);g.fill();
    g.fillStyle='#b6c7d0';g.fillRect(x+xx-3,y+yy-4,6,2)
   }
  }
  for(let j=0;j<150;j++){
   g.fillStyle=j%3?'#221e2910':'#ecc99d0b';g.beginPath();g.ellipse(rnd()*w,rnd()*h,4+rnd()*62,4+rnd()*82,0,0,tau);g.fill()
  }
  if(kind===1)for(let j=0;j<120;j++){g.fillStyle='#25162723';g.fillRect(rnd()*w,0,1+rnd()*13,rnd()**4*420)}
  if(!kind)for(let j=0;j<7;j++){
   let x=rnd()*w,y=rnd()*h;g.beginPath();g.moveTo(x,y);
   for(let k=0;k<7;k++){x+=rnd()*34;y+=rnd()*32-12;g.lineTo(x,y)}g.strokeStyle='#27263399';g.lineWidth=rnd()*3;g.stroke()
  }
  for(let j=0;j<2600;j++){g.fillStyle=j%2?'#0a172319':'#f9dbb81c';g.fillRect(rnd()*w,rnd()*h,rnd()*4,2)}
 });
 m.wrapS=m.wrapT=T.RepeatWrapping;return new T.MeshLambertMaterial({map:m})
}
function panel8(g,x,y,z,w,h,mat,a=0,flat=false,scale=18){
 let q=face8(g,x,y,z,w,h,mat,a);if(flat)q.rotation.x=-pi/2;
 let uv=q.geometry.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*w/scale,uv.getY(i)*h/scale);return q
}
function makeDeepMats(){
 if(wall8)return;
 floor8=tile8(0);wall8=tile8(1);lampMat8=tile8(2);
 const stripe=tex(512,64,c=>{
  c.fillStyle='#24252e';c.fillRect(0,0,512,64);c.fillStyle='#efa535';
  for(let i=-64;i<512;i+=64){c.beginPath();c.moveTo(i,64);c.lineTo(i+29,64);c.lineTo(i+63,0);c.lineTo(i+34,0);c.fill()}
 });
 stripe8=new T.MeshLambertMaterial({map:stripe});
 const glow=tex(128,128,c=>{let m=c.createRadialGradient(64,64,0,64,64,64);m.addColorStop(0,'#ffffffea');m.addColorStop(.32,'#ffffff59');m.addColorStop(1,'#ffffff00');c.fillStyle=m;c.fillRect(0,0,128,128)});
 halo8=new T.MeshBasicMaterial({map:glow,transparent:true,blending:T.AdditiveBlending,depthWrite:false,color:0xffac53,opacity:.62});
 let a=new Float32Array(3*510);for(let i=0;i<a.length;i++)a[i]=random(-22,22);
 let geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(a,3));
 ash8=new T.Points(geo,new T.PointsMaterial({size:.056,map:glow,opacity:.68,color:0xffdc9c,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));ash8.frustumCulled=false;scene.add(ash8);
 lamp8=new T.PointLight(0x93dcff,1.45,13,1.6);scene.add(lamp8);
 toolLight8=new T.SpotLight(0xffe7b7,3.6,53,.548,.73,1.08);lightAim8=new T.Object3D();toolLight8.target=lightAim8;scene.add(toolLight8,lightAim8);
 for(let i=0;i<2;i++){let l=new T.PointLight(0xffbe74,2.2,36,1.7);lampPools.push(l);scene.add(l)}
}
function brassLamp8(g,x,y,z,c=0xffda83){
 cube(g,x,y+.48,z,2.9,.71,1.89,0x36313d);
 cube(g,x,y,z,2.44,.52,1.38,flat(c));face8(g,x,y-.5,z+.71,8.8,7,halo8)
}

const textile9=new Map();
function surface9(type,c,a){
 let key=type+':'+c+':'+a;if(textile9.has(key))return textile9.get(key);
 const r=seed8(c);
 const t=tex(512,512,(g,w,h)=>{
  g.fillStyle=color8(c);g.fillRect(0,0,w,h);
  if(type==='oak'||type==='brick'||type==='slate'||type==='tile'){
   let oak=type==='oak',brick=type==='brick',slate=type==='slate',W=oak?256:brick?128:slate?128:64,H=oak?32:brick?48:slate?64:64;
   if(brick)H=512/12;
   for(let j=0;j<512/H;j++)for(let l=-1;l<512/W;l++){
    let x=l*W+(j%2&&type!=='tile'?W/2:0),y=j*H,d=oak?1.1:2.5;
    g.fillStyle=color8(a);g.fillRect(x+d,y+d,W-d*2,H-d*2);
    g.fillStyle='rgba(24,15,24,'+r()*(slate?.42:.25)+')';g.fillRect(x+d,y+d,W-d*2,H-d*2);
    g.fillStyle='#ffeac929';g.fillRect(x+d,y+d,W-d*2,1.7);
    if(oak)for(let n=0;n<10;n++){
     let u=x+r()*W*.5,v=y+H*r();g.fillStyle=r()<.45?'#260e2018':'#ffedc313';
     g.fillRect(u,v,r()*(x+W-u),.7+r()*1.5)
    }
   }
  }else if(type==='carpet'){
    g.lineWidth=3;g.strokeStyle=color8(a);
    for(let y=0;y<=512;y+=64)for(let x=0;x<=512;x+=64){
     g.beginPath();g.moveTo(x-32,y);g.lineTo(x,y-32);g.lineTo(x+32,y);g.lineTo(x,y+32);g.closePath();g.stroke();
     g.fillStyle='#ffeabd45';g.fillRect(x-4,y-4,8,8)
    }
  }else if(type==='runner'){
   g.fillStyle=color8(a);g.fillRect(58,0,396,512);
   for(let [x,width] of [[64,4],[75,2],[432,3],[443,4]]){g.fillStyle='#f7c588';g.fillRect(x,0,width,h)}
   for(let j=1;j<16;j++){
    g.fillStyle='#faf5ba1c';g.fillRect(76+j*22,0,2,h);
    g.fillStyle='#491c1d3b';g.fillRect(80+j*22,0,3,h)
   }
   g.fillStyle='#29112159';g.fillRect(0,0,512,44);g.fillStyle='#ffffcc60';g.fillRect(0,471,512,40)
  }
  for(let n=0;n<1100;n++){g.fillStyle=r()<.6?'#ded7bf13':'#18233710';g.fillRect(r()*512,r()*512,1+r()*3,1+r()*2)}
 });
 t.wrapS=t.wrapT=T.RepeatWrapping;
 const mat=new T.MeshLambertMaterial({map:t});textile9.set(key,mat);return mat
}
function carpet9(g,x,z,w,d,c,a){
 const t=tex(768,512,(p,W,H)=>{
   p.fillStyle=color8(c);p.fillRect(0,0,W,H);
   for(let [l,m] of [[9,5],[20,2],[47,4],[55,2],[80,1]]){
    p.strokeStyle=color8(a);p.lineWidth=m;p.strokeRect(l,l,W-2*l,H-2*l)
   }
   function star(x,y,r,b){p.fillStyle=b;p.beginPath();for(let i=0;i<16;i++){let k=r*(i%2?.56:1);p.lineTo(x+cos(i*pi/8)*k,y+sin(i*pi/8)*k)}p.closePath();p.fill()}
   for(let k=0;k<18;k++)for(let y of [34,478])star(45+40*k,y,11,color8(a));
   for(let k=0;k<10;k++)for(let x of [34,734])star(x,76+k*40,11,color8(a));
   for(let x=0;x<7;x++)for(let y=0;y<5;y++)star(110+91*x,103+76*y,17,'#fdeaac45');
   for(let r of [155,134,81,61,31])star(W/2,H/2,r,color8(r%2?a:c))
 });
 const a1=face8(g,x,.097,z,w,d,new T.MeshLambertMaterial({map:t}));a1.rotation.x=-pi/2;
}
function roomBox9(g,box,x,y,z,w,h,d,col){
 box(x,y,z,w,h,d);return cube(g,x,y,z,w,h,d,col)
}
function shell9(g,i,box){
 const [l,t,r,b,H]=plan9[i],w=r-l,d=b-t;
 const themes={
 25:[['tile',0x223641,0x49717b,31],['tile',0x132031,0x27475b,52],0x192238,0x44727b,0x1c2634],
 26:[['oak',0x2e2027,0x885a48,51],['slate',0x321e28,0x643448,53],0x26152e,0x614654,0x2c1a29],
 27:[['tile',0x345062,0x6ba7aa,40],['tile',0x162f3d,0x377480,35],0x143645,0x327e7f,0x142d3b],
 28:[['slate',0x281d36,0x534568,50],['tile',0x170e24,0x352743,38],0x17172e,0x483255,0x170e26],
 29:[['oak',0x472337,0xc78961,41],['plaster',0x6a749f,0,37],0x412e50,0xb98158,0x463958],
 12:[['oak',0x493133,0xa8643d,44],['plaster',0xb09575,0x674438,36],0x553436,0x623b2c,0x634335],
 17:[['carpet',0x77243c,0x91414c,26],['plaster',0x52273b,0,26],0x291b31,0x41232b,0x261c29],
 21:[['slate',0x584744,0x978379,42],['brick',0x60433b,0xb27252,24],0x4e342a,0x604332,0x473331],
 24:[['oak',0x4c362c,0x86644b,34],['brick',0x554043,0x896c65,25],0x453845,0x523b31,0x453a37],
 10:[['oak',0x53352e,0xb97b47,38],['plaster',0x86a59a,0,36],0x4e3630,0x674437,0x5d493d],
 0:[['slate',0x3a3435,0x616572,41],['brick',0x322b33,0x905248,28],0x302b34,0x563942,0x343442],
 2:[['tile',0x353449,0x585b72,42],['slate',0x252537,0x41465b,42],0x24253a,0x3b3d53,0x282b3b],
 4:[['tile',0x47576a,0x9fb9bc,56],['tile',0x3e566b,0x65818d,64],0x1e3544,0x33465a,0x3e5963]
 };
 const [f,ma,wood,edge,roof]=themes[i];
 panel8(g,0,0,0,w,d,surface9(...f),0,true,f[3]);
 cube(g,0,H+.75,0,w,1.5,d,roof);box(0,H+.75,0,w,1.5,d);
 let panel=surface9(...ma),home=i===12||i===10||i===17;
 // Each side of a wall owns a separate inward face. Only trim crosses into the room.
 for(let m=0;m<4;m++){
  const span=m%2?d:w,half=span/2;
  const wall=group(g,[0,w/2,0,-w/2][m],0,[-d/2,0,d/2,0][m]);wall.rotation.y=-m*pi/2;
  const B=(x,y,z,a,h,c,v)=>cube(wall,x,y,z,a,h,c,v);
  function solid(x,y,z,a,h,c){
   if(m===0)box(x,y,-d/2+z,a,h,c);
   if(m===1)box(w/2-z,y,x,c,h,a);
   if(m===2)box(-x,y,d/2-z,a,h,c);
   if(m===3)box(-w/2+z,y,-x,c,h,a)
  }
  let gaps=[];
  for(let [a,o,x,z,s,h] of doors8)if((a===i||o===i)&&[z===t,x===r,z===b,x===l][m]){
   gaps.push([[x-cx8(i),z-cz8(i),cx8(i)-x,cz8(i)-z][m],s,h])
  }
  function plaster(lo,hi,bot=0){
   let x=(lo+hi)/2,wide=hi-lo,high=H-bot,y=bot+high/2;
   if(wide<.04)return;
   panel8(wall,x,y,.69,wide,high,panel,0,false,ma[3]);
   solid(x,y,.35,wide,high,.7);
   if(bot!==0)return;
   B(x,1.21,.847,wide,2.42,.42,wood);
   if(home){
    B(x,6,.801,wide-.065,8,.29,edge);
    for(let j=0;j<Math.floor(wide/9);j++)B(lo+4.5+j*9,6,1,.62,7.89,.3,wood);
    B(x,10.25,.91,wide,.61,.63,wood);B(x,10.66,1,wide,.16,.55,0xd8a865)
   }
   if(i===4){for(let y1 of [4,39])B(x,y1,.84,wide,.68,.42,flat(0x59d5d5))}
   if(i===12||i===24||i===21){
    const n=Math.floor(wide/36);
    for(let j=0;j<n;j++){
     let u=lo+(j+.5)*wide/n;
     if(i===12&&m===0&&u>8&&u<84)continue;
     B(u,H*.5,1.26,2.48,H,1.69,wood);
     if(i===12)for(let y of [25,56]){
      B(u,y,2.42,2.8,4,1.1,0x583629);B(u,y+1,3,2.42,5.1,1.74,flat(0xffd487));
      auraBelow11(wall,u,y+1,4.03,14,18,0xffc36a,.59);
      for(let s of [-1,1])B(u,y+1+s*2.62,3,2.97,.35,1.9,0x9c633e)
     }
    }
   }
  }
  let last=-half;
  for(let [u,s,h] of gaps.sort((a,b)=>a[0]-b[0])){
   plaster(last,u-s/2);plaster(u-s/2,u+s/2,h);last=u+s/2;
   for(let side of [-1,1]){
    B(u+side*(s/2+.99),h/2,1.28,2.1,h,2.39,wood);
    B(u+side*(s/2+.18),h/2,.61,.38,h-.12,1.22,edge);
    if(home)B(u+side*(s/2+1.14),h/2,2.53,.76,h-.23,.28,0xb77f51);
    B(u+side*(s/2+1),1.66,1.43,2.31,3.24,2.64,edge)
   }
   B(u,h+1,1.26,s+4,2.1,2.42,wood);
   B(u,h+2.18,1.61,s+5,.47,2.17,edge);
   if(i===12)B(u,h+.95,2.56,s+3,.37,.37,0xf3ba66);
   if(i>=25||i===4||i===0||i===2){
     const hue=roomInk[i],blue=0x192636;
     B(u,h+.83,2.58,s*.55,2.09,.55,blue);
     for(let j=-1;j<2;j++)B(u+j*3.39,h+.86,2.91,2.9,.53,.23,flat(hue));
     for(let side of [-1,1]){
       const u0=u+side*(s/2+1.05);
       B(u0,h*.62,2.64,1.54,h*.6,.34,blue);
       B(u0,h*.54,2.92,.43,h*.35,.24,flat(hue));
       for(let v of [.22,.88])B(u0,h*v,2.28,2.46,1.18,1.48,0x60798d)
     }
   }else{
     B(u,h+2.61,1.87,s+5.56,.43,2.12,wood);
     for(let side of [-1,1]){
       let v=u+side*(s/2+1.05);
       B(v,h+.92,2.62,2.27,2.25,.37,edge);
       B(v,h+.92,2.91,1.19,1.19,.24,0xdba55a).rotation.z=pi/4;
       B(v,3.58,1.87,2.64,.53,1.91,0xa06d4c)
     }
   }
  }
  plaster(last,half);
  B(0,H-1.21,1.15,span,2.34,1.53,edge);
  if(i!==4&&i!==10&&i!==2){
   const web=web8(wall,half-10,H-10,10,28,-pi/4);web.rotation.z=sin(i+m);
   if(i===24||i===0||i===21)web8(wall,-half+6,13,6,18,.7)
  }
 }
 for(let z=-d/2+15;z<d/2-7;z+=i===12?38:27){
  cube(g,0,H-1.74,z,w,3.48,2.54,wood);
  if(i===12)for(let x=-w/2+24;x<w/2;x+=40)cube(g,x,H-1,z+12,1.15,1.7,23.6,edge);
  if(i===4||i===0||i===10){
    for(let x of [-w*.26,0,w*.26]){
     cube(g,x,H-4.3,z,15,1.6,3,0x2f3547);cube(g,x,H-5.12,z,13,.27,2.61,flat(i===4?0xb9fff1:0xffda9c))
    }
  }
 }
}
function makeCell(i){
 if(cellarCells[i]||!plan9[i])return;
 let g=new T.Group(),box=(x,y,z,w,h,d)=>uBox(cx8(i)+x,y,cz8(i)+z,w,h,d);
 const first11=gloomBoxes.length;
 shell9(g,i,box);
 if([0,4,10].includes(i))works9(g,i,box);
 if([17,21,24].includes(i))cozy9(g,i,box);
 if(i===12)hall9(g,box);
 if(i===10||i===2)lock9(g,i,box);
 if(i<25)gameplay9(g,i,box);
 if([0,10,24].includes(i)&&typeof attic10==='function')attic10(g,i,box);
 if([17,21].includes(i)&&typeof underseat10==='function')underseat10(g,i,box);
 if(i===4&&typeof labfloor10==='function')labfloor10(g,i,box);
 if(i>=25)facility10(g,i,box);
 if(i===12&&typeof relics10==='function')relics10(g,i,box);
 glowBelow11(g,i);patina11(g,i,first11);
 let o=batch(g,false,69);underglow25(o,i);o.position.set(cx8(i),0,cz8(i));o.visible=false;scene.add(o);cellarCells[i]=o;
}

const live9={};
function pillar9(g,x,y,z,u,v,w,r,c,n=8){
 const a=V(u-x,v-y,w-z),l=a.length(),o=cyl(g,x+a.x/2,y+a.y/2,z+a.z/2,r,l,c,n);
 o.quaternion.setFromUnitVectors(up,a.normalize());return o
}
function landing9(g,box){
 const wood=0x663429,mahogany=0x4c2824,brass=0xd6a254,gold=0xffd581;
 // Twenty-five full-size stair rises, each as high as the little astronaut.
 // A stretched runner provides a smooth route up the middle, leaving the oak
 // treads visible on either side. The space beneath the flight stays open.
 const n=25,h=44/n,d=84/n,slope=Math.atan(44/84),len=hypot(84,44),width=10.42;
 const track=flight10(C8(12,0,0,36),0,1,28,84,44,n,width,.099);
 const body=0x4c2824,cap=0xa96139;
 for(let j=1;j<n;j++){
   const y=j*h,z=36+(j+.5)*d;
   cube(g,0,y-.145,z,27.98,.29,d,cap);
   cube(g,0,y-.29-(h-.29)/2,z-d/2+.207,27.96,h-.29,.414,wood);
   cube(g,0,y-.21,z-d/2-.048,27.88,.12,.126,0x773b23);
   box(0,y-1.56,z,28,3.12,d).flight10=track;
   for(let s of [-1,1]){
    cube(g,s*13.72,y-h/2-.13,z,.59,h-.26,d-.04,body);
    if(!(j%5))cyl(g,s*11.89,y+.029,z-d/2+.42,.178,.057,brass,8)
   }
 }
 cube(g,0,19.67,78,28.06,.87,len+.26,0x4d302b).rotation.x=-slope;
 // Pile, piping and inlaid medallions occupy a single fabric surface.
 const weave=tex(512,768,(c,W,H)=>{
   const r=seed8(365);
   const strip=(x,w,f)=>{c.fillStyle=f;c.fillRect(x,0,w,H)};
   strip(0,W,'#99313a');
   for(let x=0;x<W;x+=3)strip(x,2,r()>.5?'#ff965613':'#220b2413');
   for(let j=0;j<1250;j++){c.fillStyle='#ffedb41b';c.fillRect(r()*W,r()*H,1+r()*4,1+r()*4)}
   for(let a of [0,1]){
     c.save();if(a){c.translate(W,0);c.scale(-1,1)}
     for(let [x,w,t] of [[0,61,'#5c1f2d'],[6,6,'#f0bc66'],[17,2,'#ffdf9a'],[49,5,'#ffc869'],[66,3,'#efc070'],[78,2,'#d46d39']])strip(x,w,t);
     for(let j=0;j<16;j++){
       c.save();c.fillStyle='#dea549';c.translate(34,48*j+24);c.rotate(Math.PI/4);c.fillRect(-7,-7,14,14);c.restore()
     }
     c.restore()
   }
   for(let k of [0,1]){
    c.save();c.translate(256,192+384*k);
    for(let j=0;j<8;j++){
      c.beginPath();c.moveTo(0,8);c.lineTo(-20,60);c.lineTo(0,122);c.lineTo(20,60);c.closePath();
      c.fillStyle='#ffc9701f';c.fill();c.strokeStyle='#ffcb6b44';c.lineWidth=2;c.stroke();c.rotate(pi/4)
    }
    c.restore()
   }
 });
 weave.wrapT=T.RepeatWrapping;weave.repeat.y=6;
 const rug=face8(g,0,22+.093,78,width,len,new T.MeshLambertMaterial({map:weave}));
 rug.rotation.x=-pi/2-slope;
 for(let a of [-1,1]){
   const span=a<0?6.93:14.88,start=a<0?36:120,base=a<0?0:44;
   const finish=face8(g,0,base+.022,start+span*.5*a,width,span,rug.material);finish.rotation.x=-pi/2;
   const uv=finish.geometry.attributes.uv;
   for(let j=0;j<4;j++)uv.setY(j,uv.getY(j)/(a<0?12:6));
   cube(g,0,base+.041,start+a*(span-.19),width,.045,.14,brass)
 }
 cube(g,0,21.938,78,width-.03,.199,len-.03,0x661d2b).rotation.x=-slope;
 for(let s of [-1,1]){
   cube(g,s*(width*.5-.04),21.17,78,.08,1.58,len,0x631e24).rotation.x=-slope
 }
 for(let s of [-1,1]){
  let x=14.44*s;
  for(let j=0;j<=25;j++){
   let z=36+j*3.36,y=j*1.76;
   cyl(g,x,y+6.88,z,j%5?.32:.72,14,mahogany,8);
   if(!(j%5)){for(let h of [1.3,12.89,14.42])cyl(g,x,y+h,z,1.01,.6,brass,10);
    ball(g,x,y+15.5,z,1.18,gold)}
   else{for(let h of [2.8,10.5])cyl(g,x,y+h,z,.49,.98,brass,8)}
   if(j<25)box(x,y+7.8,z+1.68,1.02,14.3,3.36)
  }
  for(let [y,w,h,c] of [[22,1.05,1.3,wood],[35.5,1.1,.37,brass],[36.16,1.67,.96,wood]]){
    cube(g,x,y,78,w,h,hypot(84,44)+.6,c).rotation.x=-slope
  }
  for(let j of [3,10,19]){const y=h*j-2.19;cube(g,s*12,y/2,36+d*j,2.1,y,2.22,wood);box(s*12,y/2,36+d*j,2.1,y,2.22)}
 }
 // The upper gallery is a suspended landing, with a usable space underneath.
 const B=(...a)=>roomBox9(g,box,...a);
 B(0,42.8,128.65,78,2.4,17.3,wood);
 for(let s of [-1,1]){
  B(s*35,20.8,122.72,4.4,41.6,4.4,mahogany);
  for(let k=0;k<8;k++){let x=s*(16.5+k*3);cyl(g,x,51,120.64,.39,14,mahogany,8);cyl(g,x,54.23,120.64,.67,1,brass,8)}
  cube(g,s*26.86,58.25,120.64,25,1.21,1.62,wood);box(s*26.75,51,120.64,24.5,14,1.4);
  for(let k=0;k<5;k++)cyl(g,s*38.4,51,122+k*3.2,.46,14,mahogany,8);
  cube(g,38.4*s,58.25,128.91,1.38,1.21,14.9,wood);box(s*38.4,51,128.9,1.4,14,15)
 }
 cube(g,0,60.65,136.39,21,33.3,1,mahogany);
 for(let x of [-5,5])for(let y of [52.5,68.2])cube(g,x,y,135.76,8.61,13,.4,wood);
 ball(g,-8,59.1,135.16,1.08,brass);
 spare8(C8(12,0,44,133.82),'Go upstairs',()=>shift8(0,V(20,-48,approvedLayout32?75.75:94),pi/2),1,4.1,'stairs')
}
function vista9(g,x,y,z,angle,w,h){
 const u=group(g,x,y,z);u.rotation.y=angle;
 // Off-axis views share a continuous yard along each wall.
 const loc=C8(12,x+sin(angle)*.38,y,z);
 const mat=landscape10.add(loc.x,loc.y,loc.z,angle,w,h,1,-sin(angle)*z+(x>0?65:-40),7);
 face8(u,0,0,.38,w,h,mat);
 for(let s of [-1,1]){
  cube(u,0,h/2*s,-1.02,w+2.43,1.48,5,0xfad395);
  cube(u,w/2*s,0,-.99,1.14,h-.02,5.03,0x74412d);
  cube(u,w/2*s,0,1.57,1.22,h-.18,.26,0xa96a41);
  cube(u,w*.24*s,0,1,.72,h,1.02,0x552f2b)
 }
 cube(u,0,0,.91,w,.81,1.31,0x77503b);
 cube(u,0,-h/2-1,.67,w+4,1.3,8.23,0xb37b58)
}
function fireplace9(g,box){
 let f=group(g,43,0,-125);
 const b=(x,y,z,w,h,d,c)=>{box(x+43,y,z-125,w,h,d);return cube(f,x,y,z,w,h,d,c)};
 b(0,36.8,-3.8,50,73.6,16.4,0x674037);
 panel8(f,0,37.3,4.48,50,72,surface9('slate',0x4a3533,0xc4966e),0,false,37);
 b(0,1.35,8.6,59,2.7,16,0x987156);
 for(let x of [-21,21])b(x,14.65,7.12,9.18,23.91,6.3,0xba8a65);
 b(0,25.1,7.48,35,3.1,6.5,0xc9996d);
 b(0,27.42,8.14,60,2.55,13.3,0x55251e);
 cube(f,0,13,4.74,33.11,21.1,.4,0x281628);
 for(let k=0;k<5;k++)pillar9(f,-11,3.6+k*.8,8+k%2*2,11,4+k*.8,10-k%2*3,1.15,k%2?0x6d3629:0x4c2329,10);
 let blaze=live9.blaze=group(scene,cx8(12)+43,5,cz8(12)-115);
 fireBelow11(blaze);
 for(let x of [-20.81,20.81]){
  for(let j=0;j<5;j++){
   cube(f,x,4.98+j*4.65,10.43,8.86,4.49,.36,j%2?0xb27b56:0xcb9166);
   cube(f,x,7.07+j*4.65,10.62,8.69,.21,.24,0xe6ac78)
  }
  for(let y of [3.37,24.1])cube(f,x,y,10.24,10.3,1.27,1.85,0xf4b470)
 }
 for(let x of [-28,28])for(let y of [27.44,27.83])cube(f,x,y,14.85,3.39,.21,.33,0xe8a457);
 for(let x of [-15.2,15.2])cyl(f,x,9.6,14.7,.54,14,0x4c3531,10);
 for(let y of [4,13.9])cube(f,0,y,14.7,31,.65,.54,0x95592f);
 for(let x=-14;x<=14;x+=2)cube(f,x,8.8,14.72,.26,9.5,.27,0x4e3327);
 box(43,8,-110,31,10.7,.73);
 const art=tex(768,512,(q,w,h)=>{
  let grad=q.createLinearGradient(0,0,0,h);
  grad.addColorStop(0,'#31345f');grad.addColorStop(.6,'#e68b71');grad.addColorStop(1,'#ffd68b');q.fillStyle=grad;q.fillRect(0,0,w,h);
  q.fillStyle='#fff1b2';q.beginPath();q.arc(500,206,86,0,tau);q.fill();
  const r=seed8(313);
  for(let j=0;j<4;j++){
   q.fillStyle=['#b25a55','#733951','#482d4c','#241d3c'][j];q.beginPath();q.moveTo(0,h);
   for(let i=0;i<15;i++)q.lineTo(i*60,214+j*60-r()*115+60*sin(i*.6));q.lineTo(w,h);q.fill()
  }
  q.fillStyle='#21182e';for(let k=0;k<50;k++){
   let x=r()*w,y=337+100*r(),size=15+70*r();q.fillRect(x,y,3,h-y);
   for(let s=0;s<4;s++){q.beginPath();q.moveTo(x,y+s*17-size);q.lineTo(x-size*.51,y+s*17);q.lineTo(x+size*.51,y+s*17);q.fill()}
  }
 });
 cube(f,0,48,5,41,28,1.4,0x411e1b);cube(f,0,48,5.82,39,26,.34,0xeac277);
 face8(f,0,48,6.04,37,24,new T.MeshBasicMaterial({map:art}));
 for(let x of [-23,-19,21]){cyl(f,x,31,11,1.15,4.6,0xffdfae,12);ball(f,x,33.58,11,.54,flat(0xffae54))}
}
function billiards9(g,box){
 const mid=C8(12,57,0,-14),p=group(g,57,0,-14);
 const pockets=poolCase10(p,box);
 for(let z of [-23,0,23]){
  auraBelow11(p,0,35.2,z,34,39,0xffcf5d,.43,0,-1.42);
  cyl(p,0,63,z,.32,37,0x231f2a,8);cyl(p,0,44,z,2.2,4,0x9e6a30,12);
  cyl(p,0,39,z,2.9,7,0x196259,12,10);cyl(p,0,35.48,z,9.8,.33,flat(0xffdf97),16);
  ring(p,0,35.68,z,9.97,.39,0xe2b966).rotation.x=pi/2
 }
 const all=group(scene,mid.x,15.67,mid.z);all.visible=false;
 const balls=poolBalls10(all);
 let state=live9.pool={all,balls,mid,pockets};
 poolInside10(state);
 state.rack=()=>{
  for(let a of state.running)a.q.visible=false;
  for(let b of balls)b.q.rotation.set(0,0,0);
  state.running.length=0;
  let n=0;for(let a=0;a<5;a++)for(let j=0;j<=a;j++){
  let b=balls[++n];b.q.visible=true;b.q.position.set((j-a/2)*2.21,1.08,-12-a*1.926);b.v.set(0,0,0)
 }balls[0].q.position.set(0,1.08,21);balls[0].v.set(0,0,0);balls[0].q.visible=true;poolShadows10(state)};
 state.rack();
 spare8(C8(12,57,16,16),'Break the rack',()=>{
  state.rack();balls[0].v.set(.48,0,-95);sfx('pop');setStat('poolBreak9',1,true)
 },1,6.2,'rack9');
 pad(cx8(12)+57,0,cz8(12)+30,'jump',0,g,57,0,30);
 pillar9(p,21,0,12,18.5,29,3,.34,0xd69955,8)
}
function playPool9(dt){
 const state=live9.pool;if(!state)return;
 let {all,balls,mid}=state;
 all.visible=underMode===1&&cellarCell(player)===12;
 if(!all.visible||abs(player.x-mid.x)>90||abs(player.z-mid.z)>95)return;
 let px=player.x-mid.x,pz=player.z-mid.z,same=player.y>15.1&&player.y<18.1;
 tickPoolCase10(state,dt,px,pz);
 for(let i=0;i<16;i++){
  let {v,q}=balls[i];if(!q.visible)continue;
  let p=q.position;const d=hypot(p.x-px,p.z-pz);
  if(same&&d<1.78&&d>.001){let f=clamp((1.78-d)*23+hypot(vel.x,vel.z),3,20);v.set((p.x-px)/d*f,0,(p.z-pz)/d*f)}
  p.addScaledVector(v,dt);q.rotation.x+=v.z*dt;q.rotation.z-=v.x*dt;v.multiplyScalar(Math.exp(-dt*.42));
  for(let j=0;j<i;j++){
    let c=balls[j];if(!c.q.visible)continue;
    let n=p.clone().sub(c.q.position);if(n.lengthSq()>4.64)continue;
    let l=n.length();n.normalize();let u=n.dot(v)-n.dot(c.v);
    if(u<0){v.addScaledVector(n,-.955*u);c.v.addScaledVector(n,.955*u);if(u<-12)sfx('pop')}
    p.addScaledVector(n,(2.16-l)*.5);c.q.position.addScaledVector(n,-(2.16-l)*.5)
  }
  if(abs(p.x)>14.94&&(abs(p.z)>32.93||abs(p.z)<2.01)){
   const hole=state.pockets[(p.x>0?3:0)+(abs(p.z)<2.01?1:p.z<0?0:2)];
   dropPoolBall10(state,balls[i],hole,i);
   if(i){q.visible=false;setStat('sunk9',1);point(100);sfx('star')}
   else{p.set(0,1.08,21);v.set(0,0,0)}continue
  }
  for(let k of ['x','z']){
   let limit=k==='x'?16.85:34.88;
   if(abs(p[k])>limit){p[k]=Math.sign(p[k])*limit;v[k]=-v[k]*.89}
  }
 }
 poolShadows10(state);
}
function hall9(g,box){
 landing9(g,box);fireplace9(g,box);billiards9(g,box);
 const B=(...a)=>roomBox9(g,box,...a),R=(x,y,z,w,h,d,c,r)=>{roundBox(g,x,y,z,w,h,d,c,r);box(x,y,z,w,h,d)};
 const leather=0x286260,oak=0x773b29,walnut=0x4b2620,gold=0xc08744;
 // Deep corner sectional, striped pillows and a blanket trailing over the arm.
 carpet9(g,-66,5,92,81,0x983d38,0xeebd72);
 for(let [x,z,a,n] of [[-67,34,0,4],[-105,-1.2,1,2]]){
  let w=a?29:n*19,d=a?20.5*n:29;R(x,5.2,z,w,6.8,d,0x174342,1.2);
  for(let s of [-1,1])for(let j of [-1,1])B(x+s*(w/2-4),1.02,z+j*(d/2-4),4,2.04,4,oak);
  for(let k=0;k<n;k++){
   const u=x+(a?0:k*19-28.5),v=z+(a?k*20.5-10.25:0);
   R(u,10.28,v,a?26:18.73,3.82,a?20.24:26,0x377571,1.16);
   R(u-(a?11:0),17,v+(a?0:11),a?7:18.79,13.2,a?20.29:7,leather,1.66);
   if(k%3===1)roundBox(g,u-(a?5:0),16.4,v+(a?0:5),a?4:11,10,a?11:4,k===1?0xffb94c:0xf28657,1.93).rotation.z=.18
  }
 }
 R(-30,13,34,5,9.2,28,leather,1.1);
 for(let k=0;k<9;k++){
  let c=k%3?0xb1444b:0xffc262;cube(g,-30,17.81,33+k*1.55-6,7.8,.52,1.55,c);
  cube(g,-26.15,10,33+k*1.55-6,.56,15.45,1.55,c)
 }
 // A paused checker game and tea on a coffee table.
 R(-63,8.5,-3,39,2.55,21,oak,1);
 for(let s of [-1,1])for(let t of [-1,1])B(-63+s*15,3.67,-3+t*7,2,7.34,2,walnut);
 B(-65,9.98,-3,15,.45,15,gold);
 for(let j=0;j<8;j++)for(let k=0;k<8;k++){
  let x=-65+(k-3.5)*1.74,z=-3+(j-3.5)*1.74;
  cube(g,x,10.27,z,1.74,.14,1.74,(k+j)%2?0x582835:0xf0c98d);
  if((k+j)%2&& (k*5+j*3)%9<4)cyl(g,x,10.63,z,.651,.55,j>3?0xe9473c:0x18243c,10)
 }
 for(let k of [0,1]){
  const x=-50-k*30,z=-6+k*6;
  cyl(g,x,10,z,3,.48,0xffdd9a,16);
  cyl(g,x,12.21,z,2.07,4,k?0xb43834:0x339594,16);
  cyl(g,x,14.24,z,1.73,.2,0x42201b,16);ring(g,x+2.1,12.33,z,1.19,.33,0xf2dfb6)
 }
 pad(cx8(12)-63,0,cz8(12)-23,'jump',pi,g,-63,0,-23);
 // A brass reading light with a foot switch.
 for(let [x,z] of [[-111,40],[-48,-106],[109,40]]){
  cyl(g,x,.56,z,5.1,1.12,walnut);cyl(g,x,17,z,.62,33,gold);
  cyl(g,x,36,z,5.64,10,flat(0xffd390),20,8);box(x,36,z,12,10,12);
  ring(g,x,31,z,8,.38,oak).rotation.x=pi/2;
  box(x,16,z,1.3,32,1.3)
 }
 // Oak drinks cabinet with open shelves, backlit glass, pendant globes and counter.
 B(-83,23,-129,68,46,12,walnut);
 for(let k=0;k<3;k++){
  let y=13.9+10.65*k;
  cube(g,-83,y+5,-122.86,62,9.75,.36,flat(k===1?0xb3874c:0x825047));
  B(-83,y,-120.62,63,.85,6.61,oak);
  for(let j=0;j<10;j++){
   let x=-111+j*6+k%2*2;let c=[0x275349,0x763435,0xba642c,0x273947][(k+j)%4];
   cyl(g,x,y+3.3,-120,1.68,5.75,c,10);cyl(g,x,y+6.75,-120,.76,2.34,c,10);
   cyl(g,x,y+3,-120,1.7,2.91,j%2?0xedcf95:0x9c5c37,10);cyl(g,x,y+7.96,-120,.86,.66,0xbb8c47,10)
  }
 }
 B(-83,9.66,-89,62,19.3,13.5,oak);B(-83,19.89,-89,69,1.53,18,0xe4c298);
 for(let x of [-104,-83,-62]){
  cyl(g,x,6.5,-71,1.3,12.89,walnut,10);cyl(g,x,13,-71,5.7,2.95,0x963842,18);
  box(x,13,-71,10.7,2.95,10.7);box(x,6,-71,2.6,12,2.6);
  ring(g,x,5.55,-71,3.41,.34,gold).rotation.x=pi/2;
  cyl(g,x,62,-92,.28,40,walnut,8);ball(g,x,42,-92,4.35,flat(0xffd48e))
 }
 // Built-in arcade nook. The family high score is still on the glass.
 for(let j=0;j<3;j++){
  let x=53+j*22;put9(g,box,j===1?'tilt':'jet',x,0,118,pi,1.29)
 }
 carpet9(g,80,92,74,25,0x4b3655,0xe0977a);
 for(let [side,z] of [[-1,-94],[-1,0],[-1,85],[1,27],[1,-100],[1,91]]){
  let x=side*119.95;
  vista9(g,x,58,z,-side*pi/2,39,17);
  box(x-side*.67,48.5,z,8.23,1.3,43);
  box(x+side*.86,58.15,z,5.24,18.2,41.43)
 }
 // Oversized vintage floor clock and a stack of books make a climb to the sill.
 put9(g,box,'clock',-75,0,113,pi,1.55);
 for(let j=0;j<4;j++){
   let cover=[0xb76139,0x1c7373,0xe69b47,0x59344f][j],y=1.55+j*3.04;
   B(-101,y,110,21.76,2.98,14.71,0xffdb9e);
   for(let s of [-1,1])cube(g,-101,y+1.39*s,110,22,.24,15,cover);
   cube(g,-101,y,102.48,21.96,3,.43,cover);
   for(let x of [-9,-8,8,9])cube(g,-101+x,y,102.24,.31,2.92,.12,0xffc266);
   cube(g,-101,y,102.19,6,.74,.2,0xd89749)
 }
 pad(cx8(12)-101,0,cz8(12)+92,'jump',pi,g,-101,0,92);
 for(let s of [-1,1]){
  let x=47*s;
  cyl(g,x,66.6,36,.38,27.75,0x6b4832,8);
  for(let r of [10,16])ring(g,x,54+r*.4,36,r,.79,0x8d5735).rotation.x=pi/2;
  for(let j=0;j<10;j++){
   let a=tau*j/10,xx=x+16*cos(a),z=36+16*sin(a);
   cyl(g,xx,61,z,.78,4,gold,10);ball(g,xx,63,z,1.61,flat(0xffdc9a))
  }
 }
 // Camp lantern stowed under the stairs, beside the folded tent.
 put9(g,box,'camp',0,0,106,pi,1);
}
function lock9(g,i,box){
 if(i===10){
  if(story13)buildWorkshop16(g);
  let d=new T.Group();
  cube(d,0,16.8,0,23.8,33.6,1.4,0x472829);
  for(let x of [-11.74,11.74])cube(d,x,16.85,2,1.21,33.71,6,0x623428);
  for(let k=0;k<6;k++){
   cube(d,0,.58+6.56*k,2,23.46,1.15,6.15,0x7c4630);
   if(k<5)for(let j=0;j<11;j++){
    let h=3.5+1.61*abs(sin(j*6.1+k));let red=k===0&&j===5,z=red?4.62:2.4;
    cube(d,-9.82+j*1.96,h/2+1.2+k*6.56,z,1.88,h,4.16,red?0xff3837:[0x297367,0x5f473e,0x584761,0xb8844c][(j*3+k)%4]);
    cube(d,-9.82+j*1.96,2+k*6.56,z+2.09,1.91,.25,.12,red?0xffeb83:0xe3b771)
   }
  }
  let rack=batch(d);scene.add(rack);rack.visible=false;rack.position.copy(C8(i,0,0,-40.69));
  live9.shelf={rack,collider:box(0,16.95,-38.24,24,33.9,7.26),y:stats.openShelf9?34:0};
  spare8(C8(i,0,.92,-32),'Pull the book',()=>{if(stats.openShelf9)return;if(story13){askEcho16();return}setStat('openShelf9',1,true);sfx('floor8');save()},1,3.56,'shelf')
 }else{
  cube(g,0,20,-32,44,40,2,0x142133);box(0,20,-32,44,40,2);
  for(let s of [-1,1]){
   cube(g,s*9,18,-30.43,17.69,36,1.09,0x45526b);
   cube(g,s*9,22,-29.81,13,7,.25,0x0e1e2e);
   cube(g,s*19,18,-30,1.21,36,1.21,flat(0x8b82ff));
   for(let j=0;j<4;j++)cube(g,s*9,j*3.36+1,-29.7,16,.44,.38,0x243348)
  }
  liftTrimBelow11(g,-29.43,0x9ebdff);
  for(let j=0;j<3;j++){const o=motor8(i,(j-1)*5.3,11,-29,'badge');o.userData.n=[0,24,4][j];starStamp(o,0,0,0,1.8,0x59ffd7)}
  for(let x of [-52,52])put9(g,box,'wires',x,0,-16,x>0?-pi/2:pi/2,1.5);
  for(let j=0;j<12;j++)for(let s of [-1,1])cube(g,9*s,.035,j*4-20,.42,.069,2.41,flat(0xa4b9ed));
 }
}
function tickHall9(t){
 let {shelf,blaze,pool}=live9;
 if(pool)pool.all.visible=underMode===1&&cellarCell(player)===12;
 if(blaze){
   blaze.visible=underMode===1&&cellarCell(player)===12;
   if(blaze.visible)blaze.userData.fireTime.value=time
 }
 if(shelf){
  const {rack,collider:b}=shelf;
  rack.visible=underMode===1&&cellarCells[10].visible;
  if(stats.openShelf9)shelf.y=min(34,shelf.y+20*t);
  const y=shelf.y;
  rack.position.y=b.y1=b.box.min.y=y;b.y2=b.box.max.y=y+33.91
 }
}

// The old heating works, the studio where the toys were fixed, and the room
// behind it. All fixtures below share each room's floor-level local origin.
function works9(g,i,box){
 if(![0,4,10].includes(i))return;
 const K=works9.K??={box:new T.BoxGeometry(),egg:new T.SphereGeometry(1,9,6),cyl:new Map(),mats:new Map()};
 const A=Math.PI,H=A*.5,S=Math.sin,C=Math.cos, sides=[-1,1];
 const navy=0x182236,dark=0x212737,iron=0x414a57,steel=0x657480,tin=0xb6c4c6,black=0x171b2d,milk=0xe5dab3;
 const gold=0xe8a444,rust=0xad5132,wine=0x742d2b,walnut=0x6f4131,plank=0xc1824c,teal=0x275e68,moss=0x486554,red=0xc6413f;
 const mat=(c)=>{if(c.isMaterial)return c;if(!K.mats.has(c))K.mats.set(c,lam(c));return K.mats.get(c)};
 const yellow=flat(0xffd476),ember=flat(0xff7437),ice=flat(0x95deff),mint=flat(0x52fbd9),violet=flat(0xbd96ff),ruby=flat(0xff5065);
 const form=(geo,x,y,z,w,h,d,c)=>{let o=mesh(g,geo,mat(c),x,y,z);o.scale.set(w,h,d);return o};
 const B=(x,y,z,w,h,d,c)=>form(K.box,x,y,z,w,h,d,c);
 const E=(x,y,z,w,h,d,c)=>form(K.egg,x,y,z,w,h,d,c);
 function Y(x,y,z,r,h,c,n=14,b=1){
   const k=n+'#'+b;if(!K.cyl.has(k))K.cyl.set(k,new T.CylinderGeometry(1,b,1,n));
   return form(K.cyl.get(k),x,y,z,r,h,r,c)
 }
 function shaft(x,y,z,x1,y1,z1,r,c,n=8){
   let u=V(x1-x,y1-y,z1-z),q=Y(x+u.x/2,y+u.y/2,z+u.z/2,r,u.length(),c,n);
   q.quaternion.setFromUnitVectors(up,u.normalize());return q
 }
 function hoop(x,y,z,r,t,c,axis=1,n=24){
   let o=mesh(g,new T.TorusGeometry(r,t,5,n),mat(c),x,y,z);
   if(axis===1)o.rotation.x=H;if(axis===0)o.rotation.y=H;return o
 }
 function slab(x,y,z,w,h,d,c){box(x,y,z,w,h,d);return B(x,y,z,w,h,d,c)}
 function disk(x,y,z,r,h,c,n=18){Y(x,y,z,r,h,c,n);box(x,y,z,r*1.78,h,r*1.78)}
 function put(name,x,y,z,a=0,k=1){put9(g,box,name,x,y,z,a,k)}
 function shadow(x,z,w,d){
   let o=mesh(g,flatGeo,shadowMat,x,.066,z);o.rotation.x=-H;o.scale.set(w,d,1)
 }
 function cable(points,r,c,n=20){
   const poly=new T.CatmullRomCurve3(points.map(p=>V(...p)));
   return mesh(g,new T.TubeGeometry(poly,n,r,5,false),mat(c))
 }
 function bulb(x,y,z,d,c,r=3){
   shaft(x,y,z,x,d-.41,z,.12,iron);
   Y(x,y-.3,z,r*.43,.92,iron,12);Y(x,y-1.65,z,r*.49,1.95,teal,12,2.48);
   Y(x,y-2.68,z,r*1.18,.2,iron,12);Y(x,y-2.91,z,r,.3,c,12);
   E(x,y-3.07,z,r*.43,.54,r*.43,c)
 }
 function railing(x,z,x2,z2,base,h,c){
   const len=Math.hypot(x2-x,z2-z),m=Math.ceil(len/9);
   for(let j=0;j<=m;j++){let a=x+(x2-x)*j/m,b=z+(z2-z)*j/m;
     B(a,base+h/2,b,.47,h,.47,iron);B(a,base+.54,b,.9,1,.91,c)
   }
   for(let k of [.48,1]){
     const y=base+k*h;
     shaft(x,y,z,x2,y,z2,k===1?.34:.22,k===1?c:steel);
     box((x+x2)/2,y,(z+z2)/2,Math.abs(x2-x)+.54,.57,Math.abs(z2-z)+.54)
   }
 }
 // Folded steel treads straddle a loading strip for wheeled equipment.
 function steps(x,z,len,dir,w,k,c){
   let n=Math.round(k/1.76),h=k/n,d=len/n,b=z+dir*len;
   const wide=4.81,track=flight10(C8(i,x,0,z),0,dir,w,len,k,n,wide,.095);
   for(let j=1;j<n;j++){
     let y=j*h,v=z+(j+.5)*d*dir;
     B(x,y-.266,v,w,.532,d-.008,steel);
     B(x,y-.24,v-(d*.5+.034)*dir,w-.03,.193,.093,j%3?iron:c);
     box(x,y-.266,v,w,.532,d).flight10=track
   }
   const slope=-dir*Math.atan(k/len),length=hypot(k,len),mid=(z+b)/2;
   B(x,k/2-.087,mid,wide,.309,length,iron).rotation.x=slope;
   for(let s of sides){
     let u=x+s*(w/2+.01);
     B(x+s*(wide/2-.19),k/2+.087,mid,.197,.077,length-.07,c).rotation.x=slope;
     shaft(u,-.25,z,u,k-.25,b,.46,iron);
     for(let j=0;j<=n;j+=2){
       let v=z+j*dir*d;shaft(u,h*j-.18,v,u,h*j+11.8,v,.21,iron)
     }
     for(let j=0;j<n;j++){
      let v=z+dir*d*(j+.5);
      box(u,h*(j+.5)+5.75,v,.49,12.24,d);
      B(x+s*1.72,(j+.5)*h+.11,v,.38,.051,.181,steel).rotation.x=slope
     }
     shaft(u,11.8,z,u,k+11.8,b,.32,c);shaft(u,5.72,z,u,k+5.72,b,.2,steel)
   }
 }
 function braces(x,z,w,d,k,c){
   for(let s of sides)for(let t of sides){
    let a=x+s*(w/2-1.23),b=z+t*(d/2-1.23);
    slab(a,(k-1.2)/2,b,1.37,k-1.2,1.37,iron);
    B(a,.84,b,1.62,1.6,1.62,c);
    shaft(a,k-7,b,a,k-1,b-t*4,.32,steel)
   }
 }
 if(i===0){
   // One boiler feeds the house, with a smaller auxiliary tank and a
   // pressure return connected by the same overhead mains.
   put('heater',0,0,-61,0,1.81);
   put('steam',-48,0,-61,0,1.57);
   put('motor',47,0,-56,0,1.56);
   put('piston',60,0,-6,-H,1.54);
   put('dry',-61,0,-5,H,1.1);
   for(let [x,k] of [[0,1.81],[-48,1.57]]){
     let z=-61-3*k,low=29.76*k;
     Y(x,(low+61)/2,z,1.58*k,61-low,iron,16);box(x,(low+61)/2,z,k*2.98,61-low,k*2.98);
     for(let h of [low+.9,60.6])Y(x,h,z,2*k,.97,rust,16);
     E(x,61,z,1.65*k,1.65*k,1.65*k,iron)
   }
   shaft(-48,61,-65.71,0,61,-66.43,2.51,iron,14);box(-24,61,-66.1,48,4.92,4.92);
   for(let j=0;j<4;j++)Y(-41+j*11,61,-65.81-.166*j,2.94,1.11,gold,14).rotation.z=H;
   for(let j=0;j<3;j++){
     const x=58+j*6,c=[rust,teal,iron][j],r=1.76-j*.19,y=55+j*3.46;
     shaft(x,y,-73,x,y,72,r,c,12);box(x,y,0,1.9*r,1.9*r,145);
     for(let z=-63;z<74;z+=17)Y(x,y,z,r+.44,.96,steel,12).rotation.x=H;
     shaft(x,0,72,x,y,72,r,c,12);box(x,y/2,72,r*1.87,y,r*1.87);E(x,y,72,r,r,r,c);
     for(let h=4;h<51;h+=9)Y(x,h,72,r+.29,1.17,iron,12)
   }
   for(let z of [-56,-13,32,64]){
    B(64,52.46,z,20,1.3,1.4,iron);
    for(let x of [55,73])Y(x,62,z,.36,18,steel,7)
   }
   shaft(54,30,-56,54,49,-56,.86,rust);shaft(54,49,-56,58,55,-56,.86,rust);
   shaft(66,31,-6,66,58,-6,1.06,wine);box(66,44,-6,2,27,2);
   for(let h of [32,38,47,54])Y(66,h,-6,1.42,.87,steel);
   // Service walk wraps the valves. The open corner is a launch point.
   slab(-56,23.4,-11,15,1.2,52,iron);
   slab(4,23.4,-31,105,1.2,12.05,steel);
   braces(-56,-11,15,52,24,gold);
   braces(53,-31,6,12,24,gold);
   // Hang the middle span to keep the boiler's approach unobstructed.
   for(let x of [-31,30]){
    for(let z of [-25.55,-36.36]){
     shaft(x,23.84,z,x,71.58,z,.18,steel);
     Y(x,34,z,.49,2.37,gold,9);Y(x,69.63,z,.61,3.74,iron,9);
    }
    B(x,22.75,-31,1.24,.61,12.39,iron);
   }
   steps(-56,65,50,-1,11,24,gold);
   railing(-63.1,-35,-63.1,14,24,9,gold);
   railing(-48.92,-23,-48.92,14,24,9,gold);
   railing(-47.2,-25.31,56,-25.31,24,9,gold);
   railing(56,-26.07,56,-36.49,24,9,gold);
   for(let s of sides)railing(6*s,-36.59,49*s,-36.59,24,9,gold);
   for(let j=0;j<13;j++){
    B(-44+j*8.03,23.51,-24.88,4.83,.42,.184,gold);
    if(j%3===0)Y(-44+j*8.03,22.56,-24.86,.38,.92,ember,8)
   }
   // Segmented steel main behind the furnaces. Small boxes, scuffs, and
   // coal carts give the floor a history, not another row of machinery.
   for(let j=0;j<2;j++){
    let u=-72+4.5*j,t=37+j*4.25;
    Y(u,t/2,-6,1.53,t,j?teal:rust,12);box(u,t/2,-6,2.83,t,2.83);
    shaft(u,t,-6,u,t,-75,1.44,j?teal:rust,12);box(u,t,-40.5,2.78,2.78,69);
    E(u,t,-6,1.6,1.6,1.6,tin)
   }
   put('ore',-32,0,62,Math.PI,1.29);
   for(let j=0;j<2;j++){
    let x=32+15*j;
    slab(x,9.32,68,14,18.64,9,teal);slab(x,19,68,14.7,.72,10.2,iron);
    B(x,9.93,63.34,12.72,15.7,.46,steel);
    for(let k=0;k<7;k++)B(x,12.39+k*.69,63.02,10,.36,.26,navy);
    B(x+4.26,7.9,62.71,.69,3.37,.78,navy);
    for(let k=0;k<3;k++)Y(x-4.46+k*1.47,9.3,62.89,.49,.56,k===j?yellow:black,8).rotation.x=H
   }
   put('wires',67,0,53,-H,.82);
   for(let x of [-30,30]){
    B(x,.034,-6,2.97,.062,37,black);
    for(let j=-18;j<=18;j++)B(x,.109,-6+j,2.89,.095,.38,iron)
   }
   for(let x of [-31,30])bulb(x,50,8,72,yellow,3.46);
   bulb(40,40,55,72,ember,2.72);
   web8(g,-39,21,-36.78,13,-.16);
   web8(g,-65,28,47,15,H);
   for(let [x,z,a,b] of [[0,-60,48,46],[46,-54,45,39],[-50,-55,39,34],[-56,22,36,86],[38,66,51,32],[59,-8,42,53],[-33,61,41,39]])shadow(x,z,a,b);
 }
 if(i===4){
   const shell=0x9bbec2,deep=0x134557,lab=0x286177,aquifer=0x468698;
   // The vacuum chamber is attached to both the ceiling and foundation.
   // The star is a separate animated object owned by the simulation.
   const glass=new T.MeshPhongMaterial({color:0x43efdb,specular:0xbaffff,shininess:66,opacity:.18,transparent:true,depthWrite:false});
   for(let [y,r,h,c] of [[1,18,2,navy],[2.21,16.8,.42,mint],[3.63,15.39,2.42,lab],[5.28,14.3,.88,tin],[5.92,14.1,.4,mint],[19,12.35,25.76,glass],[32.15,14.22,.54,mint],[33.92,15.64,3.01,teal],[36.1,16.41,1.35,shell],[37.12,14.98,.69,mint],[39.1,12.73,3.28,navy],[43,7.6,4.52,deep],[55.4,5.41,20.3,lab],[67.33,13.15,3.56,iron]])disk(0,y,-52,r,h,c,32);
   for(let k=0;k<7;k++){
     const a=(k+1)*A/4,x=13.28*S(a),z=-52+13.28*C(a);
     slab(x,19,z,1.1,26,1.1,navy);
     B(x-.31*S(a),19,z+.31*C(a),.47,24.1,.29,tin).rotation.y=a;
     for(let y of [8,30])Y(x,y,z,1.18,2.8,shell,8)
   }
   for(let k=0;k<8;k++){
     let r=6.19-k*.224;
     Y(0,47+k*2.33,-52,r+1.12,.86,k%2?steel:mint,24)
   }
   for(let j=0;j<13;j++){
     let a=(j+.5)*A/6.5;
     B(15.44*S(a),3.63,-52+15.44*C(a),3.15,.58,.37,j%4?navy:ice).rotation.y=a;
     B(15.66*S(a),33.97,-52+15.66*C(a),3.29,1.18,.36,j%3?mint:navy).rotation.y=a
   }
   for(let [x,y,l] of [[-5,22,13],[-7,15,4],[7,20,8]]){
    let z=-52+Math.sqrt(12.35**2-x*x);
    B(x,y,z+.11,.26,l,.1,ice).rotation.y=Math.asin(x/12.35)
   }
   // The wide apparatus rises over a buried turntable, with contact plates
   // and a pair of service cables instead of labels on the floor.
   for(let s of sides){
    const x=s*53;
    put(s<0?'labA':'labB',x,0,-49,0,1.53);
    shaft(x,40,-49,x,55,-49,1.5,steel);box(x,47.5,-49,2.9,15,2.9);
    E(x,55,-49,1.63,1.63,1.63,shell);
    shaft(x,55,-49,5*s,55,-52,1.49,steel);box(s*29,55,-50.5,47,2.8,4.3);
    for(let j=0;j<6;j++)Y(s*(10+j*7.5),55,-52+(5+j*7.5)*3/48,1.9,1.13,j%2?navy:mint,12).rotation.z=H;
    for(let n=0;n<3;n++){
      const q=s*(n*2.85+7.6);
      B(q,.084,-20,.78,.157,31,n===1?deep:iron);
      for(let k=0;k<4;k++)if(n===1)B(q,.21,-32+7.36*k,.32,.12,2.42,mint)
    }
    for(let j=0;j<3;j++)cable([[x-2*s,33,-45+j],[x*.77,39+j,-63],[x*.51,29+j*.37,-68],[16*s,36,-57+j]],.39,j===0?mint:j===1?iron:teal,15);
    const k=s===1?mint:ice;
    for(let z of [-22,19]){
     let px=s*42;shaft(px,47,z,px,69,z,.21,steel);Y(px,46.87,z,6,1.55,lab,20);
     Y(px,46.05,z,5.62,.23,k,20);Y(px,45.79,z,4.18,.41,iron,20)
    }
   }
   put('jars',86,0,-4,-H,1.34);
   put('scope',-88,0,-7,H,1.5);
   put('labC',-84,0,-57,H,1.09);
   put('scope',84,0,-58,-H,1.39);
   // A surgeon's arm, working lamp and examination cradle watch a
   // half-reassembled toy with one little foot still in the clamp.
   disk(-73,1.5,62,7,3,iron);disk(-73,4.6,62,5,3.2,lab);disk(-73,7,62,4,.99,mint);
   for(let k of [0,1]){
    let u=k?[-87,29,58]:[-73,8,62],v=k?[-56,38,54]:[-87,29,58];
    shaft(...u,...v,2.63,shell,12);shaft(u[0],u[1],u[2]+2.2,v[0],v[1],v[2]+2.2,.51,lab);
    const m=V(...u).lerp(V(...v),.5),n=V(...u).lerp(V(...v),.7);
    shaft(m.x,m.y,m.z,n.x,n.y,n.z,2.77,lab,12);
    Y(...u,4.55,6.55,deep,14).rotation.x=H;Y(u[0],u[1],u[2]-3.4,3.47,.76,ice,12).rotation.x=H;
    box(...u,8.5,8.45,7.25)
   }
   shaft(-56,38,54,-46,35,54,2.12,teal,12);
   Y(-56,38,54,4.34,5.64,navy,12).rotation.x=H;
   Y(-56,38,51.11,3.2,.59,mint,12).rotation.x=H;box(-56,38,54,8,8,6);
   Y(-46,32.2,54,3.29,7,tin,12);Y(-46,28.4,54,6,.84,steel,18);Y(-46,27.81,54,5.62,.35,ice,18);
   box(-46,31.6,54,9,7.89,9);
   for(let s of sides){
    slab(-46+11*s,6,54,3,12,10,teal);B(-46+11*s,2,54,3.5,1.1,10.56,shell);
   }
   slab(-46,12.8,54,32,1.6,14,lab);slab(-46,14.1,54,29,1,11,shell);
   B(-46,12.81,46.88,30,.39,.23,mint);
   E(-46,16,54,4.67,2.07,2.74,0xd79451);E(-52.12,17,54,3.23,3.23,3.11,0xd79451);box(-48,16.71,54,13.74,4.28,5.26);
   for(let s of sides){
    E(-40.17,16,54+s*1.81,2.41,1.36,1.26,0x9c6946);
    E(-52.2,18.73,54+s*2.49,1.28,1.32,1.31,0x9c6946);
    E(-52.2,20.03,54+s*1.03,.38,.48,.42,black);
    E(-46.83,15.94,54+s*3.02,2.4,1.14,.91,0x9c6946)
   }
   B(-45,16.51,54,1.5,3.84,5.25,milk);
   B(-45,18.55,54,.64,.21,1.6,ruby);B(-45,18.63,54,1.14,.17,.68,ruby);
   // A diagnostic gallery. The grated lower steps leave the service pit open.
   steps(66,22,40,1,10,18,shell);
   slab(80,17.4,68,39,1.2,12,steel);braces(80,68,39,12,18,shell);
   slab(90,17.4,40,19,1.2,44,steel);braces(90,40,19,44,18,shell);
   railing(80.9,18.4,80.9,61.65,18,10,shell);railing(81.51,18.42,99,18.42,18,10,shell);
   B(80.36,17.4,40,.37,.29,43.4,ice);B(60.44,17.42,68,.26,.295,11.79,ice);
   put('scope',90.8,18,40,-H,.93);
   put('cans',89,0,63,0,.87);
   // Cold lights high above the alcoves, broken grid of baffles.
   for(let s of sides)for(let j=0;j<5;j++){
    const x=101*s,z=-65+j*14;
    B(x,24,z,3.81,47.62,2.64,deep);
    B(x-s*2.03,27,z,.4,33,1.71,j===1?violet:ice)
   }
   for(let [x,z,w,d] of [[0,-52,73,57],[-86,-9,41,48],[86,-4,43,57],[-61,55,71,43],[-53,-47,39,48],[53,-47,39,48],[78,51,46,85]])shadow(x,z,w,d)
 }
 if(i===10){
   // A child's patient on the left; a chassis being built on the right.
   put('fix',-39,0,-31,0,1.45);
   put('tools',39,0,-31,0,1.45);
   for(let s of sides){
    const x=39*s;
    bulb(x,36,-21,52,yellow,3.04);
    for(let k=0;k<3;k++){
      const u=s*(15.37+k*1.98),w=1.42,h=23+(k%2)*4;
      slab(u,.5*h,-39,w,h,3.81,k===1?plank:walnut);
      B(u,h-.16,-39,w+.2,.53,4.02,milk)
    }
    const v=54*s;
    // Worn shop stools with a circular stretcher and splayed legs.
    disk(v,10.84,-14,4.42,1.67,walnut,20);disk(v,11.87,-14,4.06,.46,s<0?wine:moss,20);
    for(let a of sides)for(let b of sides){
      shaft(v+a*3.66,.14,-14+b*3.66,v+a*2.14,10.21,-14+b*2.14,.55,plank);
      box(v+a*2.9,5,-14+b*2.9,1.08,9.99,1.08)
    }
    hoop(v,3.74,-14,4.49,.27,steel);
    shadow(x,-30,58,34);shadow(v,-14,15,15)
   }
   // Raised wooden sideboard and an old Bakelite radio with a dial,
   // woven grille and aerial. Knobs face the access aisle.
   const b=46;
   slab(b,6.61,32,29,13.22,12,walnut);slab(b,13.78,32,30,1.12,13,plank);
   for(let x of [b-7,b+7])for(let j=0;j<3;j++){
    let y=2.92+3.86*j;
    B(x,y,25.89,13.45,3.41,.54,0x965034);
    B(x,y,25.37,3.84,.57,.79,gold)
   }
   slab(b,20.26,32,16,11.84,7.05,0x6b3531);
   B(b,20.31,28.4,14.89,10.73,.41,0xd5a060);
   B(b-2.27,20.34,28.13,9.28,9.36,.32,0x66382e);
   for(let j=-4;j<=4;j++)B(b-2.3,20.33+j*.95,27.87,8.9,.37,.3,plank);
   B(b+4.55,22.6,28,4.28,2.16,.61,yellow);
   for(let j=-2;j<=2;j++)B(b+4.49+j*.78,22.17,27.62,.11,.43,.19,navy);
   B(b+4.66,22.69,27.58,.17,1.95,.29,red);
   for(let x of [b+3.1,b+5.83]){
     Y(x,18.46,27.84,1.33,1.39,black).rotation.x=H;
     Y(x,18.46,27.11,.81,.52,gold).rotation.x=H;B(x,19.14,26.74,.21,.69,.31,walnut)
   }
   shaft(b-5,26.25,34,b-13,41,37,.22,tin);E(b-13,41,37,.42,.42,.42,gold);
   // The cold cup of tea next to the radio, a snapped pencil, and the
   // hand-drawn cut plan for a ship. No readable billboards.
   disk(57,16.5,31,2.26,4.32,0xe6b16d);
   Y(57,18.71,31,1.86,.1,walnut,18);hoop(59.18,16.76,31,1.55,.36,0xe6b16d,2,14);
   B(35,14.42,31,5.08,.14,7.43,milk).rotation.y=.11;
   for(let j=0;j<4;j++)B(35,14.52,29.6+.66*j,3.55-j*.36,.056,.15,teal).rotation.y=.11;
   shaft(33,14.76,34.8,37,14.76,35.9,.17,red);
   // Chain hoist and salvaged iron, visible high up in the rafters.
   slab(-31,43.2,28,41,1.39,1.64,iron);
   for(let x of [-49,-13])Y(x,47.48,28,.39,7.45,steel,8);
   B(-25,41.42,28,6.45,2.67,4.39,gold);
   for(let j=0;j<11;j++){
    hoop(-25,40-j*1.52,28,1.03,.2,iron,j%2?0:2,8);
   }
   for(let s of sides){
    shaft(-25,24,28,-25+3*s,20,28,.21,steel);
    slab(-25+3.36*s,15.8,28,2.42,7.63,3.53,red);
    slab(-25+3.36*s,10.81,28,2.51,2.4,3.61,tin);
   }
   slab(-25,20.37,28,9.18,1.5,3.47,red);
   slab(-25,1.97,28,12,3.86,8,teal);
   for(let j=0;j<10;j++){
    const a=j*.68;Y(-25+4.6*C(a),4.23+.52*S(3*a),28+2.53*S(a),.88,1.82,j%2?steel:tin,6).rotation.z=.43*C(j)
   }
   // A standing drill press and its dovetail slide. Hardwood offcuts and
   // wood curls beneath it make the shop feel recently used.
   slab(-49,1.19,27,17,2.36,12,teal);
   disk(-49,17.2,30.31,1.32,29.68,tin);
   slab(-49,14.7,24,15,1.8,10,iron);
   for(let j=-2;j<=2;j++)B(-49+j*2.77,15.66,24,.35,.13,9.51,navy);
   slab(-49,16.27,23,9.26,1.22,4.98,plank);
   slab(-49,32.75,26,10.81,6.88,17,teal);
   disk(-49,28.03,21,2.09,2.57,steel);disk(-49,24.25,21,.69,5.01,tin);
   for(let j=0;j<9;j++)Y(-49,22.59+.43*j,21,.77,.14,iron,8).rotation.z=.23;
   for(let j=0;j<3;j++){
    let a=j*A*2/3,u=32.54+5.23*S(a),v=22.32+5.23*C(a);
    shaft(-43,32.54,22.32,-42,u,v,.18,tin);
    E(-42,u,v,.63,.63,.63,red)
   }
   B(-48,33,17.25,4.8,2.58,.66,navy);B(-49,33,16.86,1.35,1.32,.17,ember);
   for(let n=0;n<3;n++)slab(-51+n*.2,.6+n*1.21,37,21-n*1.9,1.18,4,n===1?walnut:plank);
   for(let j=0;j<21;j++){
    let x=-47+8.16*S(j*.56),z=16+2.57*C(j*2.33);
    if(j%3)B(x,.123+.029*(j%2),z,.42+(j%6)*.17,.18,.23,j%2?plank:milk).rotation.y=j*.44;
    else hoop(x,.26,z,.33,.1,plank,2,7)
   }
   // Coiled leads and runs of pencil marks by the plinth.
   for(let x of [45,51,55]){
    let r=1.77+((x+1)%4)*.07;
    hoop(x,.24,18,r,.18,wine);
    hoop(x,.51,18,r,.16,wine)
   }
   cable([[43,.22,18],[39,.27,15],[34,.3,18],[31,.19,29],[32,7.3,35],[38,16,34]],.17,wine);
   // A balsa biplane suspended above the aisle, with a tiny pilot.
   const ax=-41;
   for(let y of [29,35.68]){
    slab(ax,y,1,24,.57,5.2,red);
    for(let s of sides){
     E(ax+s*11.8,y,1,1.42,.28,2.56,red);
     B(ax+s*9.72,y,1,.84,.65,5.31,milk);
    }
   }
   for(let s of sides){
    for(let z of [-.61,2.61])shaft(ax+7.61*s,29.11,z,ax+8.27*s,35.54,z,.18,plank);
    shaft(ax+s*8.27,35.91,1,ax+s*8.27,51.55,1,.074,steel);
    shaft(ax+s*1.41,29.52,2,ax+s*2.21,27.12,2,.15,tin);
    Y(ax+s*2.21,27.11,2,1.05,.55,navy,14).rotation.z=H;
    Y(ax+s*2.47,27.11,2,.47,.26,gold,14).rotation.z=H;
   }
   Y(ax,31,-1.5,2.35,13.16,gold,16,.32).rotation.x=H;
   box(ax,31,-1.5,3.96,3.73,12.93);
   B(ax,31,-7.36,9.68,.49,3.11,red);box(ax,31,-7.36,9.68,.49,3.11);
   E(ax,32.47,-7.53,.33,2.11,1.62,red);
   E(ax,32.73,-2.04,1.21,.44,1.73,navy);
   E(ax,33.71,-2.09,1.05,1.12,1.02,walnut);
   E(ax,33.76,-1.23,.99,.46,.44,teal);
   Y(ax,31,5.47,2.49,1.14,red,16).rotation.x=H;
   E(ax,31,6.17,.62,4.62,.36,walnut).rotation.z=-.88;
   E(ax,31,6.53,.92,.92,1.03,tin);
   shadow(47,30,47,34);shadow(-45,26,45,32);shadow(-25,28,26,24);
   web8(g,-61,22,-25,11,.78);web8(g,-20,43,31,11,-.42)
 }
}

// Quiet rooms on the family side of the basement. Measurements relative to each room's floor centre.
function cozy9(g,i,box){
 const Q=Math.PI/2, s2=[-1,1],k=cozy9.kit??={mat:new Map(),cube:new T.BoxGeometry(),ball:new T.SphereGeometry(1,8,5),cyl:new Map(),ring:new T.TorusGeometry(1,.075,5,22)};
 const mat=c=>{if(c.isMaterial)return c;if(!k.mat.has(c))k.mat.set(c,c<0?flat(-c):lam(c));return k.mat.get(c)};
 const m=(p,geo,x,y,z,w,h,d,c)=>{const o=mesh(p,geo,mat(c),x,y,z);o.scale.set(w,h,d);return o};
 const b=(x,y,z,w,h,d,c)=>m(g,k.cube,x,y,z,w,h,d,c);
 const e=(x,y,z,w,h,d,c)=>m(g,k.ball,x,y,z,w,h,d,c);
 const C=(x,y,z,r,h,c,n=12,taper=1)=>{const id=n+'-'+taper;if(!k.cyl.has(id))k.cyl.set(id,new T.CylinderGeometry(1,taper,1,n));return m(g,k.cyl.get(id),x,y,z,r,h,r,c)};
 const D=(x,y,z,r,d,c,n=12)=>{let o=C(x,y,z,r,d,c,n);o.rotation.x=Q;return o};
 const R=(x,y,z,r,d,c,n=12)=>{let o=C(x,y,z,r,d,c,n);o.rotation.z=Q;return o};
 const ring9=(x,y,z,r,c)=>m(g,k.ring,x,y,z,r,r,r,c);
 const round=(x,y,z,w,h,d,c,r)=>roundBox(g,x,y,z,w,h,d,mat(c),r);
 const B=(x,y,z,w,h,d,c,r=0)=>{box(x,y,z,w,h,d);return r?round(x,y,z,w,h,d,c,r):b(x,y,z,w,h,d,c)};
 const wire=(x,y,z,X,Y,Z,r,c)=>{const v=V(X-x,Y-y,Z-z);C((x+X)/2,(y+Y)/2,(z+Z)/2,r,v.length(),c,6).quaternion.setFromUnitVectors(V(0,1,0),v.normalize())};
 const pool=(x,y,z,w,d)=>{let a=mesh(g,flatGeo,shadowMat,x,y+.062,z);a.rotation.x=-Q;a.scale.set(w,d,1)};
 const dark=0x161932,steel=0x425071,black=0x121728,ebony=0x262134,gold=0xe3a44f,ivory=0xffe4ad,cream=0xf5ca8e,
 oak=0xba7351,wood=0x884633,bark=0x522c30,leather=0x512936,red=0xa12a3c,ruby=0xdb4e52,blue=0x346599,green=0x317468,
 lamp=-0xffd078,glint=-0xffedb4,clay=0xc25739,fern=0x528a4d;
 let s=39+i;const rand=()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296);
 function art(w,h,fn,lit=false){const map=tex(w,h,fn);return new (lit?T.MeshBasicMaterial:T.MeshLambertMaterial)({map})}
 function floor(x,h,z,w,d,material){let p=mesh(g,new T.PlaneGeometry(w,d),material,x,h,z);p.rotation.x=-Q}
 function wall(x,h,z,w,d,material,angle=0){let p=mesh(g,new T.PlaneGeometry(w,d),material,x,h,z);p.rotation.y=angle}
 function coneLight(x,y,z,t,top){
  C(x,(top+y)/2,z,.105,top-y,dark,6);C(x,y+.76,z,.62,1.32,gold,9);
  C(x,y-.34,z,.64,1.44,t,13,4.3);C(x,y-1.13,z,2.78,.21,gold,13);
  C(x,y-1.32,z,2.53,.17,glint,13);e(x,y-1.42,z,.84,.67,.84,lamp)
 }
 if(i===17){
  // The family theatre. A woven fan carpet, velvet proscenium and a row of art-deco sconces.
  const rug=art(768,960,(ctx,w,h)=>{
   const rect=(r,col)=>{ctx.fillStyle=col;ctx.fillRect(r,r,w-r*2,h-r*2)};
   for(let [r,c] of [[0,'#2b1d31'],[5,'#b99061'],[10,'#331d31'],[14,'#a4363c'],[27,'#d6974d'],[30,'#3e2437']])rect(r,c);
   ctx.beginPath();ctx.rect(32,32,w-64,h-64);ctx.clip();
   for(let j=0;j<20;j++)for(let k=-1;k<13;k++){
    const x=64*k+(j%2)*32,y=j*50+48;
    ctx.beginPath();ctx.moveTo(x,y);ctx.arc(x,y,35,-2.36,-.78);ctx.lineTo(x,y);ctx.fillStyle='#56293c';ctx.fill();ctx.lineWidth=2;
    ctx.strokeStyle='#895044';ctx.stroke();
    for(let f=-1;f<=1;f++){ctx.beginPath();ctx.moveTo(x,y-6);ctx.lineTo(x+f*10,y-27);ctx.stroke()}
    ctx.fillStyle='#b37950';ctx.fillRect(x-2,y-3,4,4)
   }
  });
  floor(-5,.052,2,114,144,rug);
  // Paneled walls with warm low path lighting. Leave the room entrances full height.
  for(let u of s2){
   for(let j=0;j<9;j++){
    const z=j*16.27-65.8;if(u===1&&z>-17&&z<44)continue;
    const x=u*63.67;
    b(x,25.8,z,.68,44.93,15.9,ebony);
    b(x-u*.42,25.6,z,.45,42.8,14.1,j%2?0x451f39:0x51243c);
    for(let k of s2)b(x-u*.67,27.31,z+k*7.32,.28,46.68,.39,gold);
    for(let h of [7,43])b(x-u*.84,h,z,.54,.45,14.59,wood);
    if(!(j%2)){
      let front=x-u*1.26;
      b(front,23,z,.91,13.9,2.65,wood);b(front-u*.73,23,z,.87,10.56,1.84,lamp);
      for(let v of s2)b(front-u*1.11,23+v*5.14,z,.76,.62,2.84,gold);
      b(front,.81,z,.55,.39,4.12,-0xff9c51)
    }
    box(x-u*.42,25,z,1.48,46,16.1)
   }
   b(u*61.58,51.16,0,5.75,4.2,151,ebony);
   b(u*58.36,51.41,0,.71,.55,150.81,-0xffc072);
  }
  for(let j=0;j<6;j++){
   let z=-64+25*j;
   b(0,54.76,z,119,3.21,3.13,ebony);
   for(let x of [-48,24,48]){
    C(x,53.18,z,1.84,.58,gold);
    C(x,52.8,z,1.52,.23,glint)
   }
  }
  // Wide velvet steps with amber pinlights along the aisle.
  B(-30,1.58,-67.6,62.3,3.16,16.31,leather);
  b(-30,2.83,-59.34,62.14,.32,.37,gold);
  {
    const width=7.32,d=8.415,slope=Math.atan(3.16/d),len=hypot(3.16,d);
    const f=flight10(C8(i,-30,0,-51.03),0,-1,31,d,3.16,2,width,.094);
    b(-30,.79,-51.03-d*.75,31,1.58,d*.5,wood);
    box(-30,.79,-51.03-d*.75,31,1.58,d*.5).flight10=f;
    b(-30,1.434,-51.03-d*.5+.035,30.88,.131,.13,gold);
    b(-30,1.58-.053,-51.03-d*.5,width,.24,len,red).rotation.x=slope;
    for(let s of s2){
      b(-30+s*(width*.5-.32),1.58+.091,-51.03-d*.5,.205,.061,len-.05,gold).rotation.x=slope;
      b(-30+s*14.65,1.18,-51.03-d*.5+.128,.64,.13,.114,lamp)
    }
  }
  B(-30,24,-73.75,55.22,32.08,1.58,black);
  b(-30,24,-72.84,52,29.25,.08,0xb2a386);
  for(let side of s2)b(-30,24+15.69*side,-72.81,55.22,.23,.19,gold);
  // Woven curtains.
  for(let a of s2){
   let x=-30+a*29.43;
   for(let l=-2;l<3;l++)C(x+1.14*l,24.13,-70.8+Math.sin(l)*.53,1.05,42.12,l%2?0x932238:0x671c36,8);
   box(x,24,-70.8,6.28,42,2.4);
   b(x,16.59,-69.53,5.91,1.62,1.19,gold);
   let sx=-30+a*25.52;
   B(sx,9.76,-64.52,4.91,13.2,4.66,black,.42);
   for(let j=0;j<3;j++){
    D(sx,5.72+j*3.8,-62.13,1.72,.27,steel,15);
    D(sx,5.72+j*3.8,-61.94,1.37,.21,ebony,15);
    D(sx,5.72+j*3.8,-61.71,.71,.27,j===2?gold:dark)
   }
  }
  b(-30,45,-69,64.75,5.55,3.72,red);b(-30,42.2,-67.6,64,.54,1.86,gold);
  for(let l=-5;l<=5;l++)e(-30+l*5.28,43,-67.02,3.28,1.71,.92,l%2?red:0xbd3140);
  // Raised rear seats with little inset amber stair lights on the right hand aisle.
  B(-27,2.7,40,58.4,5.4,29.51,leather);
  {
    const width=4.54,d=11.04,slope=-Math.atan(5.4/d),len=hypot(5.4,d);
    const f=flight10(C8(i,13.24,0,40),-1,0,14.28,d,5.4,3,width,.091);
    for(let j=1;j<3;j++){
      const x=13.24-(j+.5)*d/3,h=1.8*j;
      b(x,h/2,40,d/3,h,14.28,wood);
      box(x,h/2,40,d/3,h,14.28).flight10=f;
      for(let side of s2)b(x+d/6+.05,h-.3,40+6.37*side,.14,.17,.73,side===1?gold:lamp)
    }
    b(13.24-d/2,2.646,40,len,.24,width,red).rotation.z=slope;
    for(let s of s2)b(13.24-d/2,2.79,40+s*(width*.5-.27),len-.05,.06,.19,gold).rotation.z=slope
  }
  for(let row of [0,1]){
   const z=row?40:3.5,y=row?5.4:0;
   for(let j=-1;j<=1;j++){
     let x=-27+j*18.8,seat=row?0x7e2839:0x992c3c;
     pool(x,y+.04,z,25,31);
     B(x,y+3.27,z,16.36,6.54,17.32,leather,1.36);
     B(x,y+7.28,z-1.62,13,2.98,14.48,seat,1.15);
     B(x,y+13.71,z+6.89,14.77,14.42,4.62,seat,1.38);
     round(x,y+18.2,z+4.87,12.14,4.13,2.18,red,1.03);
     // Curved shell, piping and a brass ticket clip on the rear of each chair.
     round(x,y+13.66,z+9.15,13.05,12.77,.46,leather,.19);
     round(x,y+13.66,z+9.41,12.31,12.04,.22,seat,.09);
     for(let s of s2){
       b(x+s*5.8,y+13.71,z+9.57,.115,11.02,.12,0xd2895c);
       b(x,y+13.71+s*5.53,z+9.58,11.72,.12,.13,0xd2895c);
       for(let m=0;m<4;m++)D(x+s*5.31,y+9.18+3.01*m,z+9.57,.18,.21,gold,6)
     }
     b(x,y+16.5,z+9.57,4.86,1.73,.29,leather);
     for(let k=-1;k<=1;k++)b(x+1.14*k,y+16.5,z+9.75,.61,.61,.11,k===j?gold:oak).rotation.z=Q*.5;
     for(let u of s2){
       let a=x+7.83*u;
       B(a,y+8.22,z-.27,2.99,5.92,16.42,leather,.92);
       C(a,y+11.17,z-5.14,1.22,.27,gold);C(a,y+11.34,z-5.14,.985,.134,dark);
       b(a,y+2.35,z-8.78,1.22,.18,.32,-0xffa561)
     }
   }
  }
  // Someone left a blanket and a soda behind.
  round(-45.8,9.37,1.44,10.54,1.72,7.87,0x3c8c8c,.85);
  box(-45.8,9.7,1.44,10.14,1.28,7.44);
  for(let n=0;n<7;n++)b(-50+n*1.46,10.27,1.44,.39,.17,7.53,cream);
  C(-.37,13.56,-1.91,1.27,4.36,blue,14,.78);C(-.37,15.86,-1.91,1.41,.33,ivory,14);
  wire(-.37,15.91,-1.91,.24,19.28,-1.91,.134,ruby);
  // Ceiling projector framed by old wooden slats.
  for(let u of s2)C(-30+u*4.55,48.5,42,.34,18.91,steel,8);
  B(-30,37,42,13.31,5.76,9.46,steel,.56);
  D(-30,37,36.57,2.08,1.95,dark,18);D(-30,37,35.42,1.72,.55,gold,18);D(-30,37,35,1.43,.39,-0x87c9ec,18);
  for(let u of s2)for(let j=-1;j<=1;j++)b(-30+u*4.64,37+j,37.13,2.9,.4,.4,black);
  // A remote where it slipped between the seats.
  B(-23,.51,-18,4.37,1.02,10.1,dark,.43);
  C(-24,1.085,-21.6,.56,.28,-0xff6654);
  for(let j=-1;j<=1;j++)for(let l=0;l<3;l++)C(-23+j*1.06,1.11,-17.16+l*1.28,.359,.22,ivory,8);
  C(-23,1.10,-19.05,1.11,.32,steel);C(-23,1.31,-19.05,.74,.27,lamp,13);
  // Snack cart.
  const x=39,z=-40;
  B(x,9.32,z,21.41,12.57,15.19,red,.45);
  for(let u of s2){
    for(let v of s2){
      let a=x+8.23*u;
      D(a,3.15,z+7.51*v,3.15,.96,dark);
      D(a,3.15,z+8.04*v,2.46,.2,gold);
      D(a,3.15,z+8.24*v,.72,.37,dark);
      b(x+10*u,23.9,z+6.89*v,.9,16.52,.9,gold)
    }
    b(x,8.19,z+7.64*u,21.27,.84,.3,gold);
    b(x,11.52,z+7.64*u,21.27,.84,.3,gold)
  }
  B(x,15.66,z,22,.61,15.86,cream);
  B(x,33.39,z,23.87,3.17,18,ruby,.66);
  for(let n=0;n<11;n++)b(x+(n-5)*2.06,33.46,z+8.94,1.03,2.82,.23,ivory);
  for(let n=0;n<34;n++)e(x+rand()*16-8,16.46+rand()*2.39,z+rand()*9.6-4.8,1.38,1.69,1.41,n%3?ivory:gold);
  C(x,26.22,z,.47,11.19,dark);C(x,24.56,z,4.28,4.48,steel,14,.69);C(x,26.94,z,4.44,.49,gold);
  for(let side of s2)for(let v of s2)box(x+10*side,23.9,z+6.89*v,.9,16.52,.9);
  box(x,17.35,z,16,3.06,11.67);
  box(x,27,z,8,9.66,8);
  pool(x,0,z,36,31);
  C(18.8,3.11,-9,4.61,6.14,ivory,18,.72);
  box(18.8,3.07,-9,6.69,6.14,6.69);
  for(let n=0;n<12;n++){
   let a=n*Math.PI/6;
   wire(18.8+3.35*Math.sin(a),.21,-9+3.35*Math.cos(a),18.8+4.52*Math.sin(a),6,-9+4.52*Math.cos(a),.49,red)
  }
  for(let n=0;n<22;n++){
   let a=n<14?18.8+5*rand()-2.5:21+rand()*15;
   let zz=n<14?-9+5*rand()-2.5:-16+rand()*18;
   e(a,n<14?6.2+rand():.7,zz,.96,.83,1.06,n%3?ivory:cream)
  }
  // Low sideboard. Room for the family picture and the old movie reels.
  B(55,2.6,51,13,5.2,26.8,wood,.41);B(55,5.20,51,14,1,27.5,oak,.25);
  for(let n of [-1,0,1]){b(48.27,2.63,51+n*8.61,.64,3.92,8.15,bark);R(47.81,2.78,51+n*8.61,.51,.71,gold)}
  for(let n=0;n<3;n++)C(55,6.13+n*.94,58,4.22,.92,n%2?steel:dark,20);
  for(let n=0;n<7;n++)C(55+2.48*Math.cos(n*.898),8.52,58+2.48*Math.sin(n*.898),.77,.23,steel,10);
  box(55,7.18,58,7.5,2.96,7.5);
  // Constellation, night skyline and crescent moon drawn by hand above the cabinet.
  let night=art(512,768,(c,w,h)=>{
    c.fillStyle='#f1b967';c.fillRect(0,0,w,h);c.fillStyle='#1b2341';c.fillRect(12,12,w-24,h-24);
    for(let i=0;i<100;i++){c.fillStyle='#ffce77';c.fillRect(20+rand()*472,36+rand()*458,2+rand()*6,4)}
    for(let [x,y,r,k] of [[235,279,144,'#ffdda2'],[294,242,124,'#1b2341']]){
      c.fillStyle=k;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()
    }
    for(let j=0;j<13;j++){
     let x=17+37*j,y=462+rand()*150;
     c.fillStyle=j%2?'#3a4572':'#65568c';c.fillRect(x,y,37,748-y);
     for(let l=0;l<5;l++){c.fillStyle='#ffc673';c.fillRect(x+10,y+20+29*l,6,13)}
    }
  },true);
  wall(61.37,27,55,15.42,23.14,night,-Q);
  // Rear wall. Old film reels hung on the wall over the home-video library.
  for(let n=0;n<3;n++){
    let x=5+13*n,y=n===1?30:26,r=n===1?7.42:5.41;
    D(x,y,76.56,r,1.12,slateColor(n),18);
    D(x,y,75.76,r*.93,.57,gold,18);D(x,y,75.28,r*.174,.53,ebony,10);
    for(let j=0;j<6;j++)D(x+r*.59*Math.sin(1.047*j),y+r*.59*Math.cos(1.047*j),75.36,.211*r,.37,bark,10)
  }
  function slateColor(n){return n===1?steel:ebony}
  for(let n=0;n<4;n++)B(18,1.6+n*5.1,74.07,40,.81,6.58,bark);
  for(let n=0;n<5;n++)B(-1.3+n*9.6,9.24,74.07,1.06,18.46,6.23,wood);
  for(let j=0;j<3;j++)for(let n=0;n<4;n++){
    let x=3.46+9.6*n;
    if((n+j)%4===1){
     for(let k=0;k<3;k++)C(x,2.53+j*5.1+k*1.14,74.08,3.14,1.05,k%2?steel:dark,16);
     box(x,3.68+j*5.1,74,5.71,3.32,5.83)
    }else{
     let count=4+(n+j)%3;
     for(let k=0;k<count;k++){
      const h=3.5+.54*rand(),xx=x-3.51+1.28*k,yy=2.01+5.1*j;
      b(xx,yy+h*.5,73.26,1.19,h,4.8,[steel,red,dark,green,black,leather][Math.floor(rand()*6)]);
      b(xx,yy+2.15,70.77,.74,h*.72,.18,k%2?cream:gold);
      b(xx,yy+2.71,70.63,.56,.23,.14,leather)
     }
     box(x-3.51+(count-1)*.64,3.86+5.1*j,73.26,count*1.28,3.68,4.8)
    }
  }
  web8(g,-52,29,-69.1,10.1,.21)
 }
 if(i===21){
  // Barrel vault on stone piers, high enough to clear the upper door casing.
  const stone=0x988678,sandstone=0xb89d7d,ochre=0xc08659,granite=0x685760;
  const vault=art(512,512,(c,w,h)=>{
   c.fillStyle='#472f35';c.fillRect(0,0,w,h);
   for(let j=0;j<12;j++)for(let n=-1;n<5;n++){
    const x=w/5*(n+.5*(j%2)),y=j*h/12;
    c.fillStyle=['#987360','#a0755c','#876456','#917266','#805e54'][Math.floor(5*rand())];
    c.fillRect(x+1.7,y+1.7,w/5-3,h/12-3);c.fillStyle='#dfbe9a40';c.fillRect(x+2,y+2,w/5-5,2)
   }
  });
  vault.map.wrapS=vault.map.wrapT=T.RepeatWrapping;vault.map.repeat.set(3,4);
  // Ribs span north to south. This keeps the eastern entrance clear below the crown.
  const arcRoad=new T.BufferGeometry(),uv=[],xyz=[],idx=[];
  for(let j=0;j<=24;j++){
   const a=j*Math.PI/24;
   for(let u of s2){
     xyz.push(u*64.51,36.88+10.12*Math.sin(a),56.61*Math.cos(a));
     uv.push(u===1?1:0,j/24)
   }
   if(j<24){let q=j*2;idx.push(q,q+2,q+1,q+1,q+2,q+3)}
  }
  arcRoad.setAttribute('position',new T.Float32BufferAttribute(xyz,3));arcRoad.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  arcRoad.setIndex(idx);arcRoad.computeVertexNormals();vault.side=T.DoubleSide;mesh(g,arcRoad,vault);
  // Mortared ribs with individual brick voussoirs. The north doorway occupies x[-29,-5].
  for(let x of [-59,-36,1,32,59]){
   for(let n=0;n<18;n++){
     let a=n*Math.PI/18,z=55.21*Math.cos(a),y=36.64+9.33*Math.sin(a),
        u=55.21*Math.cos(a+Math.PI/18),v=36.64+9.33*Math.sin(a+Math.PI/18);
     b(x,(y+v)/2,(z+u)/2,n%3?3.74:3.86,2.34,Math.hypot(z-u,y-v)-.06,n%3?stone:sandstone).rotation.x=Math.atan((y-v)/(u-z))
   }
   for(let u of s2){
    const z=u*55.11;
    B(x,18.39,z,3.95,36.78,3.97,stone);
    B(x,2.06,z,4.55,4.1,4.77,granite);
    B(x,35.79,z,5.14,2.63,5.12,sandstone);
    for(let n=0;n<6;n++)b(x,6+5*n,z,4.06,.31,4.08,granite)
   }
  }
  for(let j=0;j<24;j++){
    const a=Math.PI*j/24,q=56.61*Math.cos(a),v=56.61*Math.cos(a+Math.PI/24);
    const low=36.7+9.91*Math.min(Math.sin(a),Math.sin(a+Math.PI/24));
    box(0,(low+48)/2,(q+v)/2,129,48-low,q-v)
  }
  for(let x of [-31,18])coneLight(x,31,3,bark,46.8);
  // A library of dusty bottles. Neck seals make a patchwork in the lattice.
  for(let j=0;j<2;j++){
   const z=-36+27*j;
   B(-61,15,z,3.19,30.01,25,bark);
   for(let n=0;n<7;n++){
    const y=1.1+n*4.61;
    B(-56,y,z,9.95,.61,25.77,n%2?wood:oak);
    if(n>=6)continue;
    for(let m=0;m<5;m++){
      let a=z-9.6+4.8*m;
      if((n*5+m+j)%5===1&&n!==3)continue;
      R(-55.45,y+1.89,a,1.57,7.19,[0x214b45,0x38452d,0x55273c][(m+2*n+j)%3],8);
      R(-50.33,y+1.89,a,.78,3.37,0x22352d,8);
      R(-48.93,y+1.89,a,.84,.96,m%2?red:gold,8);
    }
   }
   for(let m=0;m<6;m++)B(-56,14.87,z-12+4.8*m,.3,27.34,.3,wood);
   for(let u of s2)B(-56,15.27,z+12.58*u,10.35,30.38,.75,wood);
   pool(-54,0,z,27,35)
  }
  // Oversize oak casks lined up in their own bay.
  function cask(x,z,h,r){
   const color=rand()<.6?oak:ochre;
   C(x,h*.5,z,r,h,color,16);C(x,h*.251,z,r*1.03,h*.49,wood,16,.975);C(x,h*.75,z,r*.988,h*.49,wood,16,1.045);
   for(let f of [.08,.37,.68,.94])C(x,h*f,z,r*1.069,.86,granite,16);
   C(x,h+.023,z,r*.88,.09,ochre,16);
   for(let m=-2;m<=2;m++)b(x+m*r*.253,h+.101,z,.104,.101,r*(1.69-.077*m*m),bark);
   C(x+r*.45,h+.34,z+.91,.86,.54,wood,10);
   for(let k=0;k<12;k++){
    let a=tau*k/12;
    b(x+sin(a)*r*1.015,h*.48,z+cos(a)*r*1.015,.14,h*.91,.145,bark).rotation.y=a;
    for(let f of [.08,.94])b(x+sin(a)*r*1.064,h*f,z+cos(a)*r*1.064,.36,.32,.25,steel).rotation.y=a
   }
   R(x-r*1.06,h*.52,z,1.18,1.08,granite,10);
   R(x-r*1.15,h*.52,z,.72,1.86,gold,10);
   C(x-r*1.24,h*.52-.56,z,.45,1.61,gold,8);
   b(x-r*1.17,h*.52+1.02,z,.42,.47,2.56,ruby);
   box(x,h*.5,z,r*1.8,h,r*1.8);pool(x,0,z,r*3.32,r*3.32)
  }
  cask(54,-41,21.6,8.64);cask(40,-24,17.9,7.51);cask(55,-22,12.62,5.68);
  cask(52,41,18.31,7.65);cask(50,24,12,6.72);
  // Mason jars and the harvest.
  put9(g,box,'pickles',16,0,-46,0,1);
  const bin=put9(g,box,'roots',-36.55,0,-38,Q,1);
  for(let o of bin.children)if(o.isMesh&&o.scale.x===.31&&o.scale.y===1.98)o.scale.y=1.87;
  const jam=0xac2a57;
  D(19,2.56,-31,2.46,6.48,jam,12);D(19,2.56,-27.48,1.78,.91,dark);D(19,2.56,-27.08,1.59,.49,0xc93a49);
  D(19,2.56,-30.71,2.53,2.71,ivory);
  C(15,.39,-27,1.98,.68,gold);C(15,.74,-27,1.64,.13,wood);
  box(19,2.37,-31,4.48,4.74,6.83);
  for(let j=0;j<8;j++){let z=-25+2.41*rand(),x=16+rand()*6;e(x,.16+rand()*.06,z,.63+rand(),.19,.74,j%3?jam:0x872440)}
  // Old harvest table and mismatched stools. Players are small enough to explore underneath.
  const top=14.12;
  B(13,top,-3,17.54,1.43,30.01,oak,.25);
  for(let x of [6.1,19.9])for(let z of [-15,9]){
   B(x,6.85,z,1.96,13.7,1.96,bark);C(x,2.79,z,1.66,1.91,wood);
   C(x,10.38,z,1.51,1.27,wood)
  }
  for(let x of [6.1,19.9])B(x,11.72,-3,1.17,3.75,24,wood);
  for(let z of [-15,9])B(13,11.67,z,13.8,3.78,1.18,wood);
  pool(13,0,-3,35,52);
  for(let [x,z,col] of [[29,-4,green],[4,18,wood]]){
   C(x,8.48,z,5.19,1.28,col,14);box(x,8.48,z,9.24,1.28,9.24);
   for(let n=0;n<3;n++){
     const a=n*2.094,b=x+Math.sin(a)*2.88,c=z+Math.cos(a)*2.88;
     C(b,4,c,.81,8,wood,8);box(b,4,c,1.34,8,1.34)
   }
  }
  const bowlY=14.84;
  C(13,bowlY+1.39,-5,5.32,2.73,green,16,.57);
  C(13,bowlY+2.78,-5,5.36,.28,ivory,16);
  for(let n=0;n<8;n++){
   const a=n*Math.PI/3.5,x=13+Math.sin(a)*3.47,z=-5+Math.cos(a)*3.47;
   if(n===7)continue;
   e(x,18.69,z,1.59,1.76,1.62,[ruby,clay,red][n%3]);
   C(x,20.45,z,.19,1.17,bark,6);
   e(x+.47,20.6,z,.82,.28,.47,fern).rotation.z=.4
  }
  e(13,19.69,-5,2.2,2.29,2.11,red);
  box(13,17.64,-5,9.1,5.63,9.1);
  C(15,17.73,7,1.49,5.82,cream);C(15,20.73,7,.16,.43,bark,6);e(15,21.28,7,.3,.83,.3,lamp);
  // Potting bench with an under-shelf glowcap colony.
  B(-53,14,29,14.76,1.15,33.67,wood);
  B(-53,4.65,29,13.78,.73,32.84,oak);
  for(let x of [-59,-47])for(let z of [13.63,44.37])B(x,7,z,1.43,14,1.43,bark);
  pool(-53,0,29,28,42);
  function pot(x,y,z,r,v){
   C(x,y+.47*r,z,r,.94*r,clay,9,.65);
   C(x,y+1.02*r,z,r*1.07,.22*r,ochre,9);
   C(x,y+1.13*r,z,r*.93,.04*r,bark,9);
   box(x,y+.56*r,z,r*1.76,1.13*r,r*1.76);
   if(!v)return;
   for(let j=0;j<7;j++){
    const a=j*.899;
    const leaf=frond25(g,x,y+r*1.14,z,r*.46,r*(1.6+.23*Math.sin(3*a)),j%2?green:fern,j);
    leaf.rotation.set(.51+.36*Math.cos(3*a),Q-a,(j%3-1)*.25,'YXZ')
   }
  }
  for(let n=0;n<4;n++)pot(-53,14.58,17+n*8.27,3+rand()*.82,true);
  for(let n=0;n<3;n++)pot(-50,5.02,17+n*6.49,3,false);
  pot(-37.9,0,23,3.37,true);
  for(let n=0;n<7;n++){
   const x=-48+rand()*8,z=30+rand()*7,r=.77+rand()*.86;
   C(x,r,z,.36,2*r,ivory,7);e(x,2.02*r,z,r,.72*r,r,n%2?-0x76efaa:-0x4ac3ae)
  }
  const gift=art(160,212,(c,w,h)=>{
   c.fillStyle='#f6d890';c.fillRect(0,0,w,h);
   c.fillStyle='#4b8664';c.fillRect(8,15,144,186);
   c.fillStyle='#ffa539';c.beginPath();c.moveTo(99,41);c.lineTo(138,89);c.lineTo(27,178);c.fill();
   c.fillStyle='#caf070';c.beginPath();c.arc(114,39,18,0,7);c.arc(129,57,22,0,7);c.fill()
  });
  b(-38,.17,15,4.22,.27,5.73,cream);floor(-38,.33,15,4.23,5.71,gift);
  // A braided bunch of dried onions and bundles of hanging sage.
  for(let n=0;n<6;n++){
   let z=12+n*6.26,x=-44,y=21+rand()*4;
   wire(x,40,z,x,y,z,.11,bark);
   if(n%2)for(let j=0;j<6;j++)e(x+1.16*Math.cos(j*3.11),y+j*1.27,z,1.36,1.57,1.41,j%2?ivory:ochre);
   else for(let j=0;j<4;j++)e(x+Math.cos(j*1.57),y,z+Math.sin(j*1.57),.95,3.26,1.11,j%2?green:fern).rotation.x=Math.cos(j*1.57)*.42
  }
  // Garden cart parked against the far wall, just short of a loose skirting board.
  const wheelX=-19;
  for(let sign of s2){
    const z=45+sign*5.91;
    ring9(wheelX,4.87,z,4.52,wood);D(wheelX,4.87,z,.78,1.3,granite,10);
    for(let m=0;m<4;m++)b(wheelX,4.87,z,8.85,.32,.41,oak).rotation.z=Math.PI*m/4;
    box(wheelX,4.77,z,8.78,9.36,.63);
    b(-19,5.77,45+sign*4.55,21.77,.92,.95,bark);
    b(-7,6.73,45+sign*3.31,9.47,.73,.84,wood).rotation.z=.22;
    B(-28,2.96,45+sign*4.48,.81,5.89,.94,wood)
  }
  B(-19,6.7,45,22,1.1,10.68,wood);
  for(let s of s2){
    for(let j=0;j<3;j++){
      b(-19,8.11+j*1.54,45+s*5.13,22.18,1.21,.56,oak);
      b(-19+s*10.69,8.11+j*1.54,45,.67,1.14,10.03,wood)
    }
    box(-19,9.5,45+s*5.13,22.2,4.77,.56);
    box(-19+s*10.69,9.5,45,.67,4.77,10.1)
  }
  for(let j=0;j<4;j++){
    let x=-26.44+4.96*j;
    C(x,11.14,45,2.43,6.45,0xdb7956,10,.72);
    C(x,14.48,45,2.64,.62,ochre,10);
    for(let v of s2)e(x+v*.88,16.31,45,.69,2.7,1.06,v===-1?green:fern).rotation.z=-v*.43;
    box(x,11.36,45,4.61,7.13,4.61)
  }
  pool(-19,0,45,34,19);
  web8(g,-49,28,-21,14,Q);web8(g,51,23,46,19,-.56);
 }
 if(i===24){
  const pine=0xa58068,slate=0x425467,sky=0x609099,ice=-0xb8e5ff,plum=0x60335d;
  const hues=[0xb28965,0xc89565,0xa5754c,0xac775a,0x8d694d,green,sky,red];
  // Attic trusses hung with the remnants of an old string of fairy lights.
  for(let z of [-79,-29,26,79]){
   B(0,51.46,z,115.79,2.83,2.36,bark);
   b(0,62.38,z,116,2.51,2.11,wood);
   for(let j=0;j<10;j++){
    let a=-56+11.21*j;
    wire(a,j%2?61.3:52.62,z,a+11.21,j%2?52.62:61.3,z,.64,pine)
   }
   for(let j=0;j<20;j++){
    let x=-56+5.6*j,y=50.6-6.9*Math.sin((j%10)*Math.PI/10);
    let v=50.6-6.9*Math.sin(((j+1)%10)*Math.PI/10);
    wire(x,y,z,x+5.6,v,z,.093,dark);wire(x,y,z,x,y-.58,z,.19,bark);
    e(x,y-1.06,z,.42,.77,.42,rand()<.31?[ice,lamp,-0xff8d68][j%3]:[ruby,gold,sky][j%3])
   }
  }
  coneLight(-8,34,-54,dark,62.6);coneLight(16,39,50,dark,62.6);
  // The long shelving can be climbed. Deliberate gaps give away the dusty nests behind the boxes.
  function packing(x,y,z,w,h,d,col,n,face){
   B(x,y+h*.5,z,w,h,d,col);
   const tote=n%3===1;
   if(tote){
    B(x,y+h-.43,z,w+.46,.97,d+.32,pine);
    b(x+face*(w*.5+.19),y+h*.64,z,.47,h*.14,d*.42,bark);
    for(let q of [-1,1])b(x+face*(w*.5+.22),y+h*.72,z+q*d*.29,.47,h*.31,.41,slate)
   }else{
    b(x,y+h,z,w*.16,.095,d+.05,cream);
    for(let u of s2)b(x,y+h*.82,z+d*.5*u,w*.16,h*.35,.135,cream);
    b(x+face*(w*.5+.053),y+.53*h,z,.14,1.43,d*.4,ivory);
    b(x+face*(w*.5+.145),y+.58*h,z,.071,.18,d*.26,bark);
    b(x+face*(w*.5+.145),y+.51*h,z,.071,.18,d*.18,bark);
   }
  }
  function shelf(x,z,levels,col){
   const f=x>0?-1:1;
   for(let u of s2)for(let v of [-1,0,1]){
    const h=levels*10.71+1.72;
    B(x+u*6.38,h/2,z+v*27,1.14,h,1.17,col);
    for(let j=0;j<levels;j++)b(x+u*6.35,1.41+j*10.71,z+v*27,1.35,2.71,1.48,slate)
   }
   for(let m=0;m<=levels;m++){
    const y=1.18+m*10.71;
    B(x,y,z,14.19,.96,55.47,wood);
    b(x+f*7.16,y,z,.26,.97,55.56,col);
    if(m===levels)continue;
    for(let j=0;j<4;j++){
     let a=z-20.1+13.42*j;
     if((j+m*2+levels)%6===1)continue;
     let n=rand()*12|0,hi=5+rand()*3.62;
     const color=hues[Math.floor(rand()*hues.length)];
     if(n===8||n===9){
      let w=3.61+rand()*.71;
      e(x,y+.47+w,a,w,w,w,n===8?red:sky);
      C(x,y+.58+w*2,a,w*.31,1.16,gold,8);
      C(x,y+.47+w,a,w*1.022,.65,gold);
      box(x,y+.47+w,a,1.73*w,w*2,1.73*w)
     }else packing(x+(rand()-.5)*1.68,y+.5,a,10+rand()*1.86,hi,10.7+rand()*.61,color,n,f)
    }
   }
   web8(g,x+f*6.8,levels*10.71-3,z-7,22,Q+f*.13);
   web8(g,x+f*7.32,10,z+20,16,Q-.16);
  }
  shelf(-48.65,-58,4,slate);shelf(49.38,-61,4,pine);shelf(49.38,33.5,3,slate);
  // Lost luggage, cardboard boxes and a blanket fort no one has packed away.
  put9(g,box,'parcels',-26,0,-69,0,1.07);
  put9(g,box,'cases',-46,0,27,Q,.92);
  put9(g,box,'camp',-31,0,74,Math.PI,1.38);
  put9(g,box,'holiday',26,0,77,Math.PI,1.55);
  // Large trunk with brass clasps. A strip of loosely wound gift ribbon trails to the tree.
  B(1,5.5,91,20,11,11.58,leather,.69);
  B(1,11.2,91,20.48,1.49,11.91,wood,.63);
  for(let v of s2){
   b(1+6.3*v,6,85.12,1.12,11.81,.31,bark);
   b(1+6.3*v,9.21,84.86,2.17,2.58,.43,gold);
   b(1+6.3*v,9.11,84.55,.67,.73,.25,dark)
  }
  for(let n=0;n<13;n++){
   let x=1.88*n,z=81.22+2.21*Math.sin(n*.56),v=81.22+2.21*Math.sin((n+1)*.56);
   b(x+.94,.089+n*.003,(z+v)/2,Math.hypot(1.88,v-z),.042,.67,ruby).rotation.y=-Math.atan2(v-z,1.88)
  }
  // An old slot-car race. The second, working car uses the next lane.
  for(let u of s2){
   const z=46.7+u*1.7;
   b(-6,.132,z,61,.257,3.37,steel);
   b(-6,.287,z,60.87,.082,.36,dark);
   for(let j=-13;j<=13;j++)b(-6+j*2.23,.295,z+u*1.36,1.08,.081,.38,j%2?ivory:ruby)
  }
  for(let j=0;j<7;j++)b(19+j*.47,.33,46.7,.28,.131,6.78,j%2?dark:ivory);
  B(-31,1.23,48.7,6.82,1.29,2.58,sky,.49);
  round(-31.6,2.07,48.7,3.12,1.21,2.19,ivory,.54);
  b(-31.24,2.16,48.7,2.01,.68,2.42,dark);
  for(let u of s2)for(let v of s2){
   D(-31+u*2.03,1.03,48.7+v*1.29,.81,.53,black);
   D(-31+u*2.03,1.03,48.7+v*1.59,.45,.18,gold)
  }
  // Heavy suspended webs tied to the rafters and a row of cocooned toys.
  put9(g,box,'webBed',43,0,-14,-Q,1.08);
  const egg=(x,y,z,r,a)=>{
   wire(x,50.51,z,x,y+1.19*r,z,.116,ivory);
   for(let j=-2;j<=2;j++){
     let w=r*(1-.073*j*j);
     e(x,y+j*.51*r,z,w,.68*r,w,j%2?0xc6bbae:0xf4e4c6).rotation.z=a*(j%2?1:-1)
   }
   if(y<35)box(x,y,z,r*1.66,r*3.11,r*1.66)
  };
  egg(-24,34,26,4.96,.13);egg(-16,39,26,3.17,.25);
  egg(14,33,-29,3.98,.18);egg(-41,31,79,4.79,.17);
  web8(g,30,38,-46,39,.68);web8(g,-31,42,-73,31,-.81);
  web8(g,34,37,68,33,-.57);web8(g,-47,23,57,26,Q+.19);
  web8(g,49,35,6,26,Q-.44)
 }
}

// The space below each rim is physically empty. Collision, swimming and the
// animated free surface all share these inside dimensions in world units.
let swimming9=null, submerged9=false, swimHold9=0, swimDrop9=0, swimShow9=0;
const pools9=[
 // x,z,inside w/d, floor,surface,lip,drain offset,keepsake offset
 [-137,71,16.70,32.50,-46.65,-39.78,-39.0,-12.25,4.4,10.45],
 [114.1,54.4,14.05,8.05,-38.44,-32.81,-31.86,-.68,4.72,.79],
 [-112.96,53.30,11.28,6.46,-40.32,-35.55,-34.76,0,-3.7,-.71],
 [-96.04,53.30,11.28,6.46,-40.32,-35.55,-34.76,0,3.7,.63]
].map(([x,z,w,d,bed,y,top,drain,px,pz],i)=>({x,z,w,d,bed,y,top,drain,i,px,pz,depth:y-bed,live:null}));
function wetBox9(x,z,p,edge=0){return abs(x-p.x)<p.w*.5+edge&&abs(z-p.z)<p.d*.5+edge}
function basinAt9(v){if(underMode===5)return wetBox9(v.x,v.z,pool11)&&v.y>=-23.42&&v.y<pool11.y-.15?pool11:null;return underMode||v.y>-31.65||v.z<49.9||v.z>88?null:pools9.find(p=>wetBox9(v.x,v.z,p)&&v.y>=p.bed-.37&&v.y<p.y-.15)||null}
function housing9(root,x1,x2,z1,z2,lo,hi,color,ids,round=.1){
 let start=x1;
 const wall=(a,b,c,d)=>{
   if(b-a<.001||d-c<.001)return;
   let x=(a+b)*.5,z=(c+d)*.5,y=(hi+lo)*.5;
   solid(x,y,z,b-a,hi-lo,d-c);
   roundBox(root,x,y,z,b-a,hi-lo,d-c,color,min(round,(hi-lo)*.46,(b-a)*.45,(d-c)*.45))
 };
 for(let i of ids){
  const p=pools9[i],l=p.x-p.w/2,r=p.x+p.w/2;
  wall(start,l,z1,z2);wall(l,r,z1,p.z-p.d/2);wall(l,r,p.z+p.d/2,z2);
  start=r
 }
 wall(start,x2,z1,z2)
}
function makeBasin9(root,i){
 const p=pools9[i],{x,z,bed,y,w,d,top,depth}=p;
 let g=group(root,x,bed,z),h=top-bed,ink=0x304965,silver=0x99c4d2;
 if(i===2){
   cube(root,-104.5,-41.49,46.52,34.89,12.99,.94,0x3b999d);
   solid(-104.5,-41.49,46.52,34.89,12.99,.94)
 }
 // Continuous enamel dishes with a rolled lip.
 solid(x,bed-.38,z,w,.76,d);
 cube(g,0,-.38,0,w+.09,.76,d+.09,i===1?0x71b2c5:0x83cddc);
 for(let a of [-1,1]){
  cube(g,a*(w/2+.061),h/2-.086,0,.17,h-.11,d+.11,i===1?0x82afc1:0x92d6d9);
  cube(g,0,h/2-.086,a*(d/2+.061),w+.12,h-.11,.17,i===1?0x82afc1:0x92d6d9);
  roundBox(g,a*(w/2+.211),h-.14,0,.61,.32,d+1.04,i===1?silver:0xfff9ea,.144);
  roundBox(g,0,h-.132,a*(d/2+.212),w+.018,.298,.59,i===1?silver:0xfff9ea,.14)
 }
 const rr=i===0?1.33:i===1?1.015:.67;
 const plug=group(g,0,.013,p.drain);
 cyl(plug,0,.035,0,rr+.14,.067,0x435c78,32);
 cyl(plug,0,.088,0,rr+.027,.05,silver,32);
 cyl(plug,0,.128,0,rr-.14,.041,0x102b48,32);
 ring(plug,0,.154,0,rr-.08,.063,0xdaedf0).rotation.x=pi/2;
 if(i>=2){
  for(let j=-1;j<=1;j++)cube(plug,j*.219,.17,0,.082,.042,j?.8:.97,silver)
 }else{
  const cover=group(plug,-rr*1.36,.187,-.44);
  cover.rotation.z=.122;
  cyl(cover,0,0,0,rr-.089,.134,ink,32);cyl(cover,0,.101,0,rr-.13,.092,silver,32);
  for(let j=-3;j<=3;j++)cube(cover,0,.155,j*.22*rr,rr*(j*j>6?1.06:1.37),.025,.104*rr,0x50687b)
 }
 makeWaterArt9(p,g)
}
let stroke9=0,wetClock9=0,dryClock9=0,swimPrompt9=false;
function leaveWater9(){
 if(swimming9){
   swimming9=null;stroke9=0;swimHold9=0;
   document.body.classList.remove('swims9');pointer.down=false;
   $('down').hidden=ride?.i!==0;$('jump').ariaLabel='Jump or boost in midair';$('down').ariaLabel='Descend'
 }
 if(submerged9){
  document.body.classList.remove('dive9');submerged9=false;
  if(!underMode)scene.fog.density=.0044;sky.groundColor.setHex(0xffd0c3)
 }
}
function waterStatus9(){
 const p=basinAt9(player);
 if(!p){if(swimming9)leaveWater9();return null}
 if(ride){
   const r=ride;leaveRide(true);r.obj.position.copy(r.home);r.obj.rotation.set(0,r.a,0);
   vel.y=-2.1
 }
 if(swimming9!==p){
  leaveWater9();swimming9=p;wetClock9=time;stroke9=swimHold9=0;swimDrop9=0;
  document.body.classList.add('swims9');
  $('down').hidden=false;$('jump').ariaLabel='Swim up or leap out';$('down').ariaLabel='Dive';
  launchReset();bonusTime=0;
  let q=V(player.x,p.y+.04,player.z);
  if(time>dryClock9&&player.y>p.y-1.4){spark(q,14,0xb4ffff,2.7);sfx('splash')}
  vel.y=player.y>p.y-1.4?max(-10,min(-6.8,vel.y*.63)):max(-2.4,vel.y);
  const bit=1<<p.i;
  if(p.i===4)yWin11('splash11');else if(!(stats.wetBits9&bit)){stats.wetBits9=(stats.wetBits9||0)|bit;setStat('swims9',bitCount(stats.wetBits9),true)}
 }
 return p
}
function swimStroke9(dt,p,jump,down,fwd){
 // Momentum carries a falling toy through the surface. Once submerged, drag
 // cancels the fall and slight positive buoyancy lets it drift back slowly.
 let age=time-wetClock9;
 if(!swimPrompt9&&age>.38){
   swimPrompt9=true;
   toast('Swim',touch?'Hold ↓ to dive  •  ↑ to swim out':'Shift dives  •  Space swims out',1,2.7)
 }
 if(jumpQueue>0)swimHold9=.25;
 swimHold9=max(0,swimHold9-dt);jumpQueue=coyote=0;
 let rise=jump||swimHold9>0;
 let depth=p.y-player.y;
 const drift=clamp((depth-1.32)*1.29,-1.74,.174)+sin(2.43*time)*.164;
 let target=down?-5.96:rise?6.72:drift+(abs(pitch)>.36?sin(pitch)*fwd*3.6:0);
 if(depth<1.0&&!rise)target=min(-.55,target);
 if(player.y<p.bed+.24)target=max(.36,target);
 vel.y=mix(vel.y,target,1-Math.exp(-dt*(down||rise?9.85:age<.63?4.3:5.81)));
 if(grounded&&!rise)vel.y=max(.55,vel.y);
 jet=false;jetDelay=.28;airJump=true;fuel=1;
 if(rise&&!down&&depth<.94&&age>.16&&swimDrop9<=0){
   // Clear even a deep porcelain rim without a second jump or jetpack.
   swimDrop9=.42;vel.y=13.72;grounded=false;
   dryClock9=time+.51;sfx('splash');spark(V(player.x,p.y,player.z),18,0x99eeff,3.7)
 }
 if(swimDrop9>0){swimDrop9-=dt;vel.y=max(vel.y,13.72)}
 if(time>swimShow9){
  swimShow9=time+random(.13,.36);
  spawnBubble9(p,player.x+sin(playerAngle)*.34,player.y+1.25,player.z-cos(playerAngle)*.34,.067+Math.random()*.083)
 }
 const pearl=p.pearl;
 if(pearl&&!(stats.pearlBits9&1<<p.i)&&hypot(player.x-p.x-p.px,player.z-p.z-p.pz,player.y+.61-p.bed-pearl.position.y)<1.59){
   stats.pearlBits9=(stats.pearlBits9||0)|1<<p.i;
   const count=bitCount(stats.pearlBits9);
   setStat('pearls9',count,true);point(350,false);spark(player,16,0xffdc7d,3);
   if(count===4){sfx('win');toast('Pearl collection','All four found!',4,2.36)}
   else{sfx('star');toast('Hidden pearl',count+' / 4',3,1.5)}
   save()
 }
}
function swimPose9(dt,moving){
 // Roll around the chest, leaving the hand and weapon pivots in the rig.
 const speed=clamp(moving/5.8,0,1);
 stroke9+=dt*(5.17+speed*3.43);
 const kick=sin(stroke9),stroke=sin(stroke9*.5),paddle=(1-flash)*(boostAction?.i==null?1:.23);
 let lean=(-.176-.73*speed+.26*clamp(vel.y/5,-1,1)+.054*stroke)*paddle;
 let shift=.79*sin(lean);
 hero.position.x+=sin(playerAngle)*shift;hero.position.z-=cos(playerAngle)*shift;
 hero.position.y+=.79*(1-cos(lean))+.037*stroke;
 hero.rotation.set(lean,-playerAngle,.148*stroke*(.5+.5*speed),'YXZ');
 const rig=hero.userData.swimRig;
 if(!rig)return;
 rig.head.rotation.x+=-.49*lean;
 for(let {s,hip,knee,foot} of rig.legs){
  hip.rotation.set(.23+kick*s*(.3+speed*.23),.04*s,s*.136);
  knee.rotation.set(-.55-.31*cos(stroke9)*s,0,0);
  foot.rotation.set(-.36+.1*kick*s,0,-s*.077)
 }
 if(paddle>.34){
  for(let l of rig.arms){
   let a=l.arm||l.shoulder;
   if(!a||l.s===1)continue;
   let swing=sin(stroke9*.63);
   a.rotation.set(.51+1.04*swing,.11*l.s,l.s*(1.13+.49*cos(stroke9*.63)));
   l.elbow.rotation.set(.48+.32*cos(stroke9*.63),0,0)
  }
 }
}
function waterView9(){
 const p=basinAt9(camera.position);
 if(submerged9!==!!p){submerged9=!!p;document.body.classList.toggle('dive9',submerged9)}
 if(!p){scene.fog.density=.0044;sky.groundColor.setHex(0xffd0c3);return}
 scene.fog.color.setHex(night?0x0c5072:0x168caa);scene.fog.density=p.i===0?.061:.084;
 sky.color.setHex(0x90f6ff);sky.groundColor.setHex(0x50c0dd);
 sun.color.setHex(0xddfff9);sky.intensity=1.68;
}
let drop9=null;
// Shared illustrated atmosphere. Paint once, then drift the panorama without 
// drawing separate cloud objects or rebuilding it on a district handoff.
// One set of sky and light uniforms for every view of Finch Lane. A
// reflection, the miniature street and a house all see the same time.
const light46={
 hour:-1,night:{value:0},amber:{value:0},dawn:{value:0},lamps:{value:0},arc:{value:0},
 warm:{value:1},off:[21,22,0,23,0],on:[6.5,5.5,0,7.5,0],sun:new T.Vector3(),moon:new T.Vector3(),tint:new T.Color(),
 // The four addresses have separate lamps. Nothing here holds a house
 // or material alive across a change of district.
 windows:[{value:0},{value:0},{value:0},{value:0},{value:0}]
};
function sample46(){
 const l=light46,h=hour46();
 // Holding the hour doesn't freeze the people behind the windows.
 if(h===l.hour&&l.at===time)return l;
 l.hour=h;l.at=time;
 const ease=(a,b,x)=>{const u=clamp((x-a)/(b-a),0,1);return u*u*(3-2*u)};
 const dawn=h<12,phase=dawn?6.5-h:h-19.5;
 const n=ease(-1.41,.85,phase),gold=ease(-3,-.51,phase)*(1-ease(-.48,.68,phase));
 l.night.value=n;l.amber.value=gold;l.dawn.value=+dawn;l.lamps.value=ease(-1.55,-.1,phase);
 l.warm.value=1-.87*n-.18*gold;
 const s=pi*clamp((h-6.2)/13.56,0,1),angle=pi*clamp((h>=12?h-19:h+5)/12,0,1);
 l.sun.set(.87*cos(s)+.4,.12+.64*sin(s),-1).normalize();
 l.moon.set(-.94*cos(angle)+.27,.18+.43*sin(angle),-1).normalize();
 const out=stats.out43;
 for(let i=0;i<5;i++){
   const id=25+i,home=id===27,far=id===29;
   const off=l.off[i],on=l.on[i];
   const dim=!off?0:dawn?1-ease(on-.09,on+.14,h):ease(off-.18,off+.035,h);
   const awake=ease(0,2,out?.[id]?.wake46||0);
   const lit=out?.[id]?.away ? .09 : home ? .83 : far ? .57 : .95-.90*dim*(1-awake*.74);
   l.windows[i].value=lit*ease(-1.79+.14*i,-.53+.14*i,phase);
 }
 return l
}
function shade46(c,day,amber,blue,l=sample46()){
 // Interpolate in the renderer's linear space, keeping the low sky red
 // while the roofline is already turning blue.
 const strength=l.amber.value;
 return c.setHex(day).lerp(l.tint.setHex(blue),l.night.value).lerp(l.tint.setHex(amber),strength)
}
function frameLight46(place){
 const l=sample46(),nightfall=l.night.value,orange=l.amber.value,dawn=l.dawn.value;
 const street=place===1,yard=place===2,inside=place===3,home=place===0;
 const stage=inside&&home26.marlow42?.enabled&&player.z>=5874?home26.marlow42:null;
 const dream=inside?(home26.bell39?.sleep46||0):0;
 const beam=stage?stage.lamp42*clamp((121-stage.dist)/65,0,1):0,hush=stage?stage.hush42:0;
 l.arc.value=dream;
 warmth11.value=l.warm.value;
 if((home||yard)&&submerged9)return;
 if(!home||party<=0){
  shade46(sky.color,stage?0xc7c4ee:0xfffaff,dawn?0xffe8eb:0xffd1d1,stage?0x988be0:inside?0xb4bafc:home?0xb3b8ff:0x93aef7);
  shade46(sun.color,stage?0xffd6af:inside?0xffe9c2:home?0xffefcb:0xffedc4,dawn?0xffbe83:0xff914d,stage?0xffb681:inside?0xffce9e:0x819eff);
 }
 shade46(sky.groundColor,stage?0xb07794:inside?0xffc097:home?0xffd0c3:yard?0xc8c3a0:0xc7c5ab,0xf29d92,stage?0x724e87:inside?0xad728b:home?0xa77e9f:0x775897);
 shade46(fill.color,stage?0xae9cff:inside?0xa7d4ff:home?0x9ddcff:0x99d4ff,dawn?0xa5c4ff:0xb7a7ff,stage?0xb097ff:0x92aeff);
 sky.intensity=mix(inside?1.74:home?1.55:yard?1.57:1.61,inside?1.18:1.01,nightfall)*(stage?.94-.163*beam-.091*hush:1);
 sun.intensity=mix(inside?2.26:home?2.38:yard?2.31:2.28,inside?1.14:home?1.13:1.32,nightfall)*(stage?.88-.32*beam-.25*hush:1);
 fill.intensity=mix(inside?.61:home?.66:yard?.71:.75,inside?.54:.51,nightfall)*(1+.26*hush);
 if(dream>0){
  sun.color.lerp(l.tint.setHex(0x879cff),dream*.85);
  sky.groundColor.lerp(l.tint.setHex(0x65537f),dream);
  fill.intensity+=.17*dream
 }
 shade46(scene.fog.color,stage?0x675575:inside?0xffedd4:home?0xffe6cc:yard?0xfff3d6:0xffefce,dawn?0xffc9ab:stage?0xa46176:0xff9566,stage?0x302649:inside?0x36456e:home?0x1a2354:0x262d5b);
 scene.fog.density=mix(stage?.00355:inside?.00262:home?.0044:yard?.00215:.00168,stage?.0055:inside?.0044:home?.0046:yard?.0038:.00246,nightfall);
 if(!home)renderer.setClearColor(scene.fog.color)
}
// Shared material per lit window bank. The panes retain the hand-drawn
// curtains, trim and reflected highlights as the rooms gradually light up.
function pane46(g,m,id){
 if(id<25||id>29||id==null)return;
 const key='window46_'+id;
 if(!g.userData[key]){
   const glass=m.material.clone();
   // Keep lit panes in their own small batch even when they are a
   // simple untextured background rectangle.
   if(!glass.map){glass.side=T.DoubleSide;glass.vertexColors=false}
   glass.onBeforeCompile=shader=>{
     shader.uniforms.glow46=light46.windows[id-25];
     shader.fragmentShader='uniform float glow46;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
       vec3 amber46=vec3(1.17,.445,.071)+vec3(.13,.29,.175)*diffuseColor.rgb;
       float depth46=.58+.38*diffuseColor.g;
       #ifdef USE_MAP
        vec2 pane46=fract(vMapUv*4.)-.5;
        depth46+=.19*(1.-smoothstep(.06,.5,length(pane46)));
       #endif
       outgoingLight=mix(outgoingLight,amber46,glow46*min(1.,depth46));
       #include <opaque_fragment>`)
   };
   glass.customProgramCacheKey=()=> 'glass46';
   g.userData[key]=glass
 }
 m.material=g.userData[key]
}
// Paint window reflections from a single unchanged floor atlas by shifting
// warm sun prints toward moon blue without recoloring the edge shadows.
function print46(m){
 m.onBeforeCompile=shader=>{
   shader.uniforms.fall46=light46.night;
   shader.uniforms.twilight46=light46.amber;
   shader.fragmentShader='uniform float fall46,twilight46;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
    #include <map_fragment>
    float light46=smoothstep(.43,.76,diffuseColor.r);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.27,.48,.91),light46*fall46);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.49,.17),light46*twilight46);
    diffuseColor.a*=1.-light46*.32*fall46;`)
 };
 m.customProgramCacheKey=()=> 'print46'
}
// Pools below working fixtures use one small transparent batch. No extra
// point lights, lighting passes or render targets.
function porch46(parent){
 const lamp=[1,.54,.16],a=[];
 const wall=(x,y,z,h,X=x,Z=z-5,w=14)=>{
   a.push([x,y,z,16,17,.53,lamp],[X,h,Z,w,w*.87,.27,lamp,0,3])
 };
 for(let side of [-1,1]){
   for(let x of [-160,158])a.push([x+12*side,.13,side*81,57,23,.38,lamp,0,3],[x+12*side,-2.085,side*49,55,20,.29,lamp,0,3]);
   wall(-342+side*17,26.73,174.914,.174,-342+side*11,178.7,17);
   wall(side*16.14,39.57,193.93,14.72,side*14,188,21);
 }
 wall(-371,27.46,-172,5.977,-366,-166,20);
 for(let x of [-103,-13])wall(-316-x,27.46,-161.81,.22,-316-x-(x===-13?-9:9),-155,29);
 for(let x of [-17,17])wall(x,26,-195,.253,x,-188,18);
 dayRoom25(parent,[],a)
}

function skyMat25(dark=false,arc=1){
 if(!skyMat25.clouds){
  const r=seed8(6349);
  skyMat25.clouds=tex(2048,384,(c,w,h)=>{
   function dab(x,y,a,b,paint){
    c.fillStyle=paint;c.beginPath();c.ellipse(x,y,a,b,0,0,tau);c.fill()
   }
   function cloud(x,y,size,opacity){
    // A warm rim, vaulted central tower and broken, blue-grey undersides.
    c.save();c.translate(x,y);c.scale(size,size);
    let clouds=[],summit=r()*35-17,height=(26+r()*39)*(y<169?.48:1);
    function mass(x,y,rx,ry){
      clouds.push([x,y,rx,ry]);
      for(let j=0;j<6;j++){
       let a=pi*(1.04+.91*r()),rr=Math.min(rx,ry)*(.14+r()*.29);
       clouds.push([x+.9*rx*cos(a),y+.85*ry*sin(a),rr*(1.35+r()*.55),rr])
      }
    }
    mass(summit,-height*.52,26+17*r(),height*.55);
    mass(summit+39,-height*.29,18+r()*12,height*.35);
    for(let i=-3;i<=3;i++){
      let a=21*i+r()*8-4,b=(1-abs(i)*.218)*(18+r()*23);
      mass(a,-b*.45,16+r()*13,b*.57)
    }
    let light=c.createLinearGradient(0,-height,15,3);
    light.addColorStop(0,'#fffae2');light.addColorStop(.53,'#fffefa');light.addColorStop(.89,'#ecf8ff');light.addColorStop(1,'#d5ebff');
    c.globalAlpha=opacity;
    for(let q of clouds)dab(...q,light);
    c.globalAlpha=opacity*.42;
    for(let i=0;i<16;i++){
      let x=(r()-.5)*153,b=(13+r()*11)*(1-abs(x)*.009);
      dab(x,-b*.4,1.38*b,b*.68,'#afd4ef');
    }
    for(let i=0;i<11;i++)dab((r()-.5)*163,r()*10-4,12+41*r(),.8+2.2*r(),i%2?'#f8fcff':'#badff8');
    c.restore()
   }
   // Two layers of scudding clouds with larger open areas between them.
   for(let i=0;i<100;i++){
    c.globalAlpha=.075+.12*r();
    let x=125+(w-250)*r(),y=96+248*r();
    dab(x,y,10+r()*92,.6+r()*2.3,'#fff4f4');
    dab(x-26,y+4,6+24*r(),.5+r(),'#fff0ff')
   }
   for(let i=0;i<17;i++)cloud(62+i*119+r()*12,335+r()*26,.32+.27*r(),.47);
   for(let i=0;i<9;i++)cloud(123+i*225+r()*22,203+89*r(),.46+r()*.66,.92);
   for(let i=0;i<7;i++)cloud(76+i*303+r()*60,78+94*r(),.22+r()*.38,.49)
  });
  skyMat25.stars=tex(2048,512,(c,w,h)=>{
   for(let i=0;i<734;i++){
    let x=r()*w,y=r()*h,a=.58+r()*.674;
    c.globalAlpha=.4+r()*.6;
    c.fillStyle='#fff9df';c.beginPath();c.arc(x,y,a,0,tau);c.fill();
    if(i%24===0){c.globalAlpha=.59;c.fillRect(x-.5,y-3,1,6);c.fillRect(x-3,y-.5,6,1)}
   }
  });
  for(let t of [skyMat25.clouds,skyMat25.stars]){t.wrapS=T.RepeatWrapping;t.anisotropy=1}
 }
 const m=new T.ShaderMaterial({
  side:T.BackSide,depthWrite:false,fog:false,
  uniforms:{dusk:{value:+dark},ray46:{value:light46.sun},lunar46:{value:light46.moon},amber46:light46.amber,dawn46:light46.dawn,cream:{value:0},clock25:{value:0},arc25:{value:arc},cloud25:{value:skyMat25.clouds},star25:{value:skyMat25.stars}},
  vertexShader:`varying vec3 direction;varying vec2 tx;uniform float arc25;
   void main(){
    direction=position;
    tx=vec2(1.+(uv.x-1.)*arc25,uv.y);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,
  fragmentShader:`
   uniform vec3 ray46,lunar46;
   uniform float amber46,dawn46,dusk,cream,clock25,arc25;uniform sampler2D cloud25,star25;
   varying vec3 direction;varying vec2 tx;
   void main(){
    vec3 d=normalize(direction);
    float h=max(0.,d.y),lat=clamp(2.*(tx.y-.5),0.,1.);
    vec3 axis=normalize(mix(ray46,lunar46,dusk));
    axis=normalize(axis*vec3(.54+.46*(2.*arc25-1.),arc25,1.));
    vec3 delta=d-axis;
    float d2=dot(delta,delta);
    float glow=1./(1.+d2*9.);
    float flare=1./(1.+d2*158.);
    vec3 color=mix(vec3(1.,.866,.637),vec3(.355,.764,1.),smoothstep(-.092,.245,h));
    color=mix(color,vec3(.04,.378,1.),smoothstep(.06,.582,h));
    color=mix(color,vec3(.014,.139,.62),smoothstep(.47,1.1,h));
    color=mix(color,mix(vec3(1.,.585,.313),vec3(.38,.245,.92),smoothstep(-.01,.8,h)),cream*.42);
    vec3 evening=mix(vec3(.46,.162,.26),vec3(.054,.044,.203),smoothstep(-.178,.247,h));
    evening=mix(evening,vec3(.004,.009,.078),smoothstep(.092,.65,h));
    color=mix(color,evening,dusk);
    vec3 apricot=mix(vec3(1.,.23,.087),vec3(1.,.45,.225),dawn46);
    vec3 horizon=mix(apricot,vec3(.48,.175,.368),smoothstep(.035,.325,h));
    horizon=mix(horizon,mix(vec3(.082,.085,.375),vec3(.098,.29,.54),dawn46),smoothstep(.23,.62,h));
    horizon=mix(horizon,vec3(.027,.038,.219),smoothstep(.51,1.,h));
    horizon+=vec3(.61,.295,.11)*glow;
    color=mix(color,horizon,amber46);
    color+=mix(vec3(1.,.83,.41),vec3(.156,.266,.64),dusk)*(.35*glow+flare*.49);
    if(dusk>.01){
     float mist=1.-smoothstep(.105,.39,abs(dot(d,vec3(.4,-.61,.649))+.06*sin(9.*d.x)));
     color+=vec3(.025,.027,.065)*mist*mist*dusk*smoothstep(.07,.38,h);
     color+=vec3(.044,.072,.16)*dusk*glow*glow;
     float stars=smoothstep(.06,.69,texture2D(star25,vec2(tx.x,lat)).a);
     color+=vec3(.98,.93,.72)*stars*dusk*smoothstep(.065,.25,h)*(1.-smoothstep(.87,1.,h))*(.89+.11*sin(44.*d.x+63.*d.y+clock25*1.9));
    }
    vec3 lunar=vec3(1.,.88,.597);
    float disc46=d2/(1.+.71*dusk+.45*amber46);
    if(disc46<.003){
      vec2 q=vec2(dot(delta,normalize(cross(vec3(0.,1.,0.),axis))),delta.y)*(20.-4.6*dusk);
      float pits=1.-smoothstep(.12,.185,length(q-vec2(.4,-.21)));
      pits+=1.-smoothstep(.04,.089,length(q-vec2(.24,-.49)));
      pits+=1.-smoothstep(.095,.152,length(q-vec2(-.47,.39)));
      pits+=.72*(1.-smoothstep(.072,.117,length(q-vec2(.12,.53))));
      pits+=.57*(1.-smoothstep(.176,.226,length(q+vec2(.37,.11))));
      lunar=mix(lunar,vec3(.91,.95,1.),.44+.4*q.y);
      lunar*=1.-.21*pits-.088*dot(q,q);
    }
    color=mix(color,mix(vec3(1.,1.,.817),lunar,dusk),1.-smoothstep(.002,.00255,disc46));
    vec4 cloud=texture2D(cloud25,vec2(tx.x+clock25*.00072,lat*1.33));
    vec3 shaded=mix(cloud.rgb*(1.+glow*.09),cloud.rgb*(vec3(.062,.06,.179)+vec3(.18,.17,.26)*glow)+vec3(.185,.064,.063)*(1.-smoothstep(.07,.45,h)),dusk);
    shaded=mix(shaded,(cloud.rgb*vec3(.94,.48,.36)+.15*apricot)*(.57+.49*glow+.26*(1.-h)),amber46);
    float fog=smoothstep(.01,.105,lat)*(1.-smoothstep(.67,.752,lat));
    color=mix(color,shaded,cloud.a*fog*(.93-.32*dusk));
    gl_FragColor=vec4(color,1.);
    #include <colorspace_fragment>
   }`
 });
 m.onBeforeRender=()=>{const l=sample46();m.uniforms.clock25.value=time;m.uniforms.dusk.value=l.night.value};
 return m
}
// A few swifts, asymmetric formations, wingbeats interleaved with glides.
// One low-poly draw regardless of flock size, no per-frame JS geometry.
function swifts25(dome,radius){
 const xyz=[],flock=[];
 for(let j=0;j<3;j++)for(let i=0;i<4+j;i++){
  let p=i%2===0?-1:1,k=Math.ceil(i/2);
  for(let f of [-1,1])for(let [x,y] of [[0,0],[.49,.29],[.24,-.092],[.24,-.092],[.49,.29],[1.,.09]]){
    xyz.push(x*f,y,0);flock.push(j,i,.017*k+.008*sin(i+j),p*k*.022+.006*cos(i))
  }
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
 g.setAttribute('flock',new T.Float32BufferAttribute(flock,4));
 const m=new T.ShaderMaterial({side:T.DoubleSide,transparent:true,depthWrite:false,
  uniforms:{clock25:dome.material.uniforms.clock25,dusk:dome.material.uniforms.dusk,span25:{value:radius*.81},opacity25:{value:0}},
  vertexShader:`
   attribute vec4 flock;uniform float clock25,span25;
   void main(){
    float j=flock.x,i=flock.y;
    float k=clock25+3.63*i;
    float turn=j*2.018+clock25*(.072-.009*j)-flock.z;
    float alt=.34+.15*j+flock.w+.041*sin(.39*clock25+j)+.004*sin(k);
    float beat=sin(k*12.)*smoothstep(-.35,.47,sin(k*1.14));
    vec3 center=normalize(vec3(cos(turn),alt,sin(turn)));
    vec3 wing=cross(center,vec3(0.,1.,0.))*position.x+vec3(0.,position.y+abs(position.x)*beat*.61,0.);
    vec3 finalPos=(center+wing*(.011+.002*cos(i)))*span25;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(finalPos,1.);
   }`,fragmentShader:`uniform float opacity25;
   void main(){
    gl_FragColor=vec4(.052,.124,.221,opacity25);
    #include <colorspace_fragment>
   }`});
 const birds=dome.birds25=mesh(dome,g,m);birds.frustumCulled=false;birds.renderOrder=-8;
 m.uniforms.opacity25.value=.76;
}
// A small tile packs a pair of wave slopes and a warped cellular light mask.
// Both the tiled floor and surface sample it, avoiding ray marches, scene
// captures and per-fragment Voronoi searches on mobile.
function waterTile25(){
 if(waterTile25.cached)return waterTile25.cached;
 const S=256,K=7,r=seed8(81123),u=new Float32Array(K*K),v=new Float32Array(K*K),p=new Uint8Array(S*S*4);
 for(let j=0;j<K*K;j++){u[j]=r()*.78+.11;v[j]=r()*.78+.11}
 for(let y=0,i=0;y<S;y++)for(let x=0;x<S;x++,i+=4){
   const a=tau*x/S,b=tau*y/S;
   const f=sin(2*a+3*b),g=cos(3*a-b),q=sin(4*a-4*b),l=cos(a+6*b);
   let X=K*x/S+.18*f+.093*g+.053*l,Y=K*y/S+.16*g+.078*q+.098*sin(2*b-a);
   let x0=Math.floor(X),y0=Math.floor(Y),d=4,e=4;
   for(let j=y0-1;j<=y0+1;j++)for(let k=x0-1;k<=x0+1;k++){
     let n=(j+K)%K*K+(k+K)%K,dx=k+u[n]-X,dy=j+v[n]-Y,w=dx*dx+dy*dy;
     if(w<d){e=d;d=w}else if(w<e)e=w
   }
   let m=Math.sqrt(e)-Math.sqrt(d),fuzz=.109+.034*g+.017*l;
   let rim=Math.max(0,1-m/fuzz),a1=a+.21*f+.089*l,b1=b+.22*g+.134*q;
   p[i]=127+47*sin(a1*3+b1)+31*cos(a1*7-b1*2)+26*f+19*sin(a1*8-b1*6);
   p[i+1]=127+52*cos(b1*4-a1)+31*sin(b1*7+a1*3)+21*l+16*g;
   p[i+2]=Math.min(255,231*rim*rim+64*Math.max(0,1-m/.34));p[i+3]=255
 }
 const t=new T.DataTexture(p,S,S,T.RGBAFormat);
 t.wrapS=t.wrapT=T.RepeatWrapping;t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.needsUpdate=true;
 return waterTile25.cached=t
}
function waterSheet25(w,d,mode,strip=null,shared=null){
 const big=mode===1,bed=mode===2||mode===3,flow=mode===4;
 let u=shared||{uTime:{value:0},sun9:{value:1},wake9:{value:V(0,0,-2)},size25:{value:new T.Vector2(w,d)},waves25:{value:waterTile25()},strip:{value:strip},tier25:{value:1}};
 const m=new T.ShaderMaterial({
   uniforms:u,transparent:true,depthWrite:false,side:bed?T.FrontSide:T.DoubleSide,blending:bed?T.AdditiveBlending:T.NormalBlending,
   vertexShader:`
    varying vec2 p;varying vec3 eye;uniform float uTime;
    void main(){
      p=${bed?'uv':'position.xy'};vec3 a=position;
      ${bed||flow?'':big?'a.z+=.086*sin(dot(p,vec2(.465,.65))+uTime*1.57)+.048*cos(p.x*1.46-uTime*1.22);':'a.z+=.038*sin(dot(p,vec2(.98,1.23))+uTime*2.)+.016*cos(p.x*2.24-uTime*1.8);'}
      vec4 point=modelMatrix*vec4(a,1.);
      eye=cameraPosition-point.xyz;
      gl_Position=projectionMatrix*viewMatrix*point;
    }`,
   fragmentShader:`
    varying vec2 p;varying vec3 eye;uniform vec3 wake9;
    uniform float uTime,sun9,tier25;uniform vec2 size25;uniform sampler2D waves25,strip;
    void main(){
      float t=uTime;
      float side25=${bed?'step(100.,p.y)':'0.'};
      vec2 uv25=(p-vec2(0.,100.*side25))*${big||mode===3?'vec2(.038,.047)':flow?'vec2(.18,.085)':'vec2(.123,.143)'};
      vec3 a=texture2D(waves25,uv25+t*${flow?'vec2(.003,-.146)':'vec2(.013,-.019)'}).rgb;
      vec2 q=mat2(1.14,-.69,.69,1.14)*uv25;
      vec3 b=tier25<.5?vec3(.5,.5,0.):texture2D(waves25,q+(a.rg-.5)*.058+t*${flow?'vec2(-.068,-.208)':'vec2(-.021,-.008)'}).rgb;
      vec2 bend=(a.rg-.5)+.62*(b.rg-.5);
      float far25=smoothstep(24.,99.,length(eye));
      ${bed?`
       float pattern=max(a.b*(.52+.64*b.g),b.b*(.36+.37*a.g));
       float caustic=pattern*(.214+.113*pattern)+.035*max(0.,bend.y);
       gl_FragColor=vec4(.52,.985,1.,caustic*(1.-far25)*(1.-side25*.596)*sun9);
      `:`
       vec3 n=normalize(vec3(.25*bend.x,1.,.24*bend.y));
       vec3 ray=normalize(eye),r=reflect(-ray,n);
       float f=1.-clamp(abs(dot(ray,n)),0.,1.);
       float angle=f*f;
       float gleam=${flow?'(1.-smoothstep(.012,.096,abs(fract((p.y+bend.x)/19.51+.5)-.5)))*.48':'smoothstep(.973,.999,dot(r,normalize(vec3(.56,.68,-.95))))'};
       float spec=smoothstep(.53,.702,bend.x+.41*bend.y);
       float sparkle=max(gleam*.73,spec*(.87-.69*far25));
       vec2 edge=.5*size25-abs(p);
       float foam=1.-smoothstep(.035,.191+.147*a.r,min(edge.x,edge.y));
       float wake=0.;
       if(wake9.z>=0.&&wake9.z<1.55){
         float radius=length(p-wake9.xy);
         float phase=radius-wake9.z*${big?'6.':'3.94'}+.173*bend.x;
         float trail=1.-smoothstep(.06,.19,abs(phase+.77));
         wake=((1.-smoothstep(.053,.286,abs(phase)))+.39*trail)*(1.-wake9.z*.645);
       }
       vec3 above=mix(vec3(.008,.229,.471),vec3(.025,.817,.788),.56+.41*bend.y+.14*a.b);
       vec3 refl=${big?'texture2D(strip,vec2(.5+.47*r.x+.28*r.z,abs(r.y))).rgb':flow?'vec3(.056,.155,.198)':'vec3(.628,.959,1.)'};
       vec3 tint=mix(above,refl,.142+.578*angle);
       float shine=clamp(sparkle+.63*foam+wake+.102*b.b,0.,1.);
       float alpha=.339+.453*angle+shine*.46+.164*far25;
       if(!gl_FrontFacing){
         // A bright circular view of the sky surrounded by dark, mirrored water.
         float skyGate=smoothstep(.55,.747,abs(r.y));
         vec3 under=mix(vec3(.026,.233,.368),vec3(.041,.747,.848),.41+.42*bend.x+.25*b.b);
         tint=mix(under,vec3(.614,.971,1.),skyGate);
         shine=.148*a.b+.094*b.b+wake+.16*spec;
         alpha=mix(.855,.35,skyGate)+shine*.15;
       }
       gl_FragColor=vec4(mix(tint,vec3(1.),min(1.,shine))*sun9,clamp(alpha,.25,.957));
      `}
      #include <colorspace_fragment>
    }`
 });
 m.forceSinglePass=true;
 m.onBeforeRender=()=>{u.tier25.value=detail25();if(flow){u.uTime.value=time;u.sun9.value=night?.47:.72}};
 return m
}
// Diagonal sunshafts use a single set of view-facing tapered ribbons. Only
// visible inside the pool. A soft fade at both ends keeps them off dry tiles.
function waterRays25(root,u,Y){
 const verts=[],uv=[],r=seed8(7334);
 for(let k=0;k<53;k++){
  let x=-98+211*r(),z=-60+108*r(),width=.9+4.19*r();
  for(let [j,h] of [[-1,0],[-1,1],[1,1],[-1,0],[1,1],[1,0]]){
    verts.push(x-h*9,Y-.16-h*21.9,z+h*8);uv.push(j*width,h)
  }
 }
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 const mat=new T.ShaderMaterial({uniforms:u,transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,
  vertexShader:`uniform float uTime;varying vec2 coord;varying float strength;
  void main(){
   coord=vec2(sign(uv.x),uv.y);
   vec4 at=modelViewMatrix*vec4(position,1.);
   float wave=sin(uTime*.82+position.z*.33);
   strength=(.071+.028*wave)*smoothstep(1.,7.,-at.z)*(1.-smoothstep(19.,64.,-at.z));
   at.x+=uv.x*(.52+.67*uv.y)+.29*wave;
   gl_Position=projectionMatrix*at;
  }`,fragmentShader:`uniform float sun9;varying vec2 coord;varying float strength;
   void main(){
    float falloff=1.-smoothstep(.05,1.,abs(coord.x));
    float k=falloff*smoothstep(0.,.095,coord.y)*(1.-smoothstep(.03,1.,coord.y));
    gl_FragColor=vec4(.53,1.,.92,k*strength*sun9);
    #include <colorspace_fragment>
   }`});
 mat.forceSinglePass=true;let rays=mesh(root,geo,mat);rays.renderOrder=3;rays.visible=false;return rays
}
// Moving light wraps down the side walls as well as across the floor;
// one indexed mesh and no additional draws for the four walls.
function causticTray25(w,d,h,gap){
 const x=.5*w-gap,y=.5*d-gap,p=[],q=[],id=[];
 function strip(a,b,c,e,W,D){
  let n=p.length/3;p.push(...a,...b,...c,...e);
  const edge=n?100:0;q.push(0,edge,W,edge,W,D+edge,0,D+edge);id.push(n,n+1,n+2,n,n+2,n+3)
 }
 strip([-x,-y,0],[x,-y,0],[x,y,0],[-x,y,0],2*x,2*y);
 for(let s of [-1,1]){
   strip([x*s,y*s,0],[x*s,-y*s,0],[x*s,-y*s,h],[x*s,y*s,h],2*y,h);
   strip([-x*s,y*s,0],[x*s,y*s,0],[x*s,y*s,h],[-x*s,y*s,h],2*x,h)
 }
 const g=new T.BufferGeometry();g.setIndex(id);g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(q,2));return g
}
// Tiny living butterflies visit curbside flowers and patio planters. Each
// has a hovering figure-eight path, bank and flutter, all in one batch.
function flit25(parent,beds){
 const p=[],c=[],site=[],id=[],seed=seed8(913),palette=[[0x21153e,0xf66930,0xffcd46],[0x172e66,0x2988ea,0x57eff9],[0x432552,0xdf4c7f,0xffbf5a]];
 function mark(x,z,n,color,i,point){
  p.push(x,n,z);c.push(color.r,color.g,color.b);site.push(...point,i)
 }
 for(let b=0;b<beds.length;b++)for(let k=0;k<(b%3===0?2:1);k++){
  let a=beds[b],i=seed()*61+1;
  let [ink,c1,c2]=palette[(b+k)%3].map(v=>new T.Color(v));
  for(let s of [-1,1]){
   const edge=[[.04,-.22],[.51,-.52],[.751,-.48],[.697,-.112],[.49,.044],[.551,.249],[.457,.418],[.274,.443],[.052,.241]];
   let n=p.length/3;
   mark(.183*s,0,0,c2,i,a);
   for(let j=0;j<edge.length;j++){
    let [x,z]=edge[j];mark(x*s,z,0,ink,i,a);mark((x*.8+.019)*s,z*.762,0,j<4?c1:c2,i,a);
    if(j){
      let m=n+2*j+1;
      id.push(n,m-1,m+1,m-1,m-2,m,m,m+1,m-1)
    }
   }
   let l=p.length/3;
   for(let [x,z] of [[0,-.305],[.058*s,.018],[0,.384]])mark(x,z,.01,ink,i,a);
   id.push(l,l+1,l+2)
  }
 }
 let g=new T.BufferGeometry();g.setIndex(id);
 g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('paint',new T.Float32BufferAttribute(c,3));g.setAttribute('home',new T.Float32BufferAttribute(site,4));
 const m=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{clock25:{value:0},range25:{value:80}},
 vertexShader:`attribute vec3 paint;attribute vec4 home;varying vec3 tint;uniform float clock25,range25;
  void main(){
    vec3 site=(modelMatrix*vec4(home.xyz,1.)).xyz;
    float distance25=length(site-cameraPosition);
    if(distance25>range25){gl_Position=vec4(2.,2.,2.,1.);return;}
    float k=home.w;
    float t=clock25*(.69+.24*cos(k*1.32))+k;
    float bob=sin(3.56*t);
    vec3 center=site+vec3(4.1*cos(t),.81*bob+.44*cos(4.16*t),2.69*sin(t*2.));
    float flap=.69+.591*sin(clock25*(28.+6.*sin(k))+k);
    vec3 front=normalize(vec3(-4.1*sin(t),bob*.29,5.38*cos(t*2.)));
    vec3 side=cross(front,vec3(0.,1.,0.));
    vec3 local=side*position.x*cos(flap)-front*position.z;
    local.y+=abs(position.x)*sin(flap)+position.y+.19*position.x*sin(t*2.);
    vec3 point=center+local*(.915+.13*cos(k))*(1.-smoothstep(range25*.64,range25,distance25));
    tint=paint*(1.-.11*sin(flap));
    gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
  }`,fragmentShader:`varying vec3 tint;
  void main(){
   gl_FragColor=vec4(tint,1.);
   #include <colorspace_fragment>
  }`});
 parent.flies25=mesh(parent,g,m);parent.flies25.frustumCulled=false;
 m.onBeforeRender=()=>{m.uniforms.clock25.value=time;m.uniforms.range25.value=53+23*detail25()}
}
function airLife25(root,active=true){
 if(root.flies25)root.flies25.visible=active&&!night&&detail25()>0
}

function waterLayer9(p,body,floor=false){
 const {w,d}=p;
 const surface=waterSheet25(w,d,floor?2:0);
 let tile=mesh(body,floor?causticTray25(w,d,p.depth-.127,.064):new T.PlaneGeometry(w+.03,d+.03,Math.ceil(w*2),Math.ceil(d*2)),surface,0,floor?.028:p.depth,0);
 tile.rotation.x=-pi/2;
 tile.renderOrder=floor?-3:2;if(floor)p.refraction25=tile;
 return surface.uniforms
}
function makeWaterArt9(p,g){
 const {i,x,z,bed,w,d,depth}=p;
 const live=p.live=group(scene,x,bed,z);live.visible=false;
 p.surface=waterLayer9(p,live,false);p.caustic=waterLayer9(p,live,true);
 const pearl=p.pearl=group(live,p.px,.92,p.pz);
 ball(pearl,0,0,0,.39,new T.MeshPhongMaterial({color:0xfff8e3,emissive:0xbe7a66,shininess:82}));
 ball(pearl,.134,.203,.185,.103,flat(0xfffeff));
 ring(pearl,0,0,0,.54,.035,flat(0xffdf74)).rotation.x=.36;
 for(let n=0;n<5;n++){
   let a=n*tau/5;ball(pearl,.66*sin(a),.66*cos(a),0,.047,flat(0xfff7b1))
 }
 if(!drop9)drop9=tex(64,64,c=>{
  let m=c.createRadialGradient(29,29,1,32,32,30);
  m.addColorStop(0,'#81deff0a');m.addColorStop(.66,'#00abd42a');m.addColorStop(.865,'#78f3ffa4');m.addColorStop(.96,'#edffffdf');m.addColorStop(1,'#edffff00');
  c.fillStyle=m;c.fillRect(0,0,64,64);c.fillStyle='#ffffffeb';c.beginPath();c.ellipse(20,16,8.5,4.2,-.54,0,tau);c.fill()
 });
 p.bubbles=new T.InstancedMesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:drop9,transparent:true,depthWrite:false}),54);
 p.bubbles.frustumCulled=false;p.bubbles.renderOrder=1;p.bubbles.count=0;live.add(p.bubbles);
 p.bubblePool=[];p.drip=0;
 // Everyday things down at the bottom give each basin its own identity.
 const ell=(o,x,y,z,a,b,d,c)=>{let q=ball(o,x,y,z,1,c);q.scale.set(a,b,d);return q};
 const yellow=0xffc222,red=0xf15939,blue=0x1786b0;
 if(!i){
  const duck=p.float=group(live,-3.6,depth,4.6);
  ell(duck,0,.18,0,1.53,.91,1.13,yellow);ell(duck,-1.2,.66,0,.54,.39,.65,yellow).rotation.z=-.36;
  ball(duck,.68,1.31,0,.875,yellow);
  for(let s of [-1,1]){
   ell(duck,-.17,.31,.94*s,.74,.41,.25,0xffda46);
   ball(duck,1.08,1.44,.702*s,.134,0x152942);ball(duck,1.133,1.497,.772*s,.046,0xffffff)
  }
  ell(duck,1.55,1.12,0,.54,.18,.57,0xff7028);
  const toy=group(g,-4.8,.81,-6.7);toy.rotation.y=-.74;
  ell(toy,0,0,0,2.22,.76,.79,red);
  cyl(toy,.09,.85,0,.51,.67,blue,12);cyl(toy,.09,1.36,0,.137,.71,yellow,10);
  cyl(toy,.28,1.67,0,.158,.62,yellow,10).rotation.z=pi/2;
  for(let s of [-1,1])for(let j=-1;j<=1;j++){
   let z=s*(j?.709:.79);
   cyl(toy,j*.84,.07,z,.29,.14,0xffde73,12).rotation.x=pi/2;
   cyl(toy,j*.84,.07,z+s*.077,.191,.067,0x226775,12).rotation.x=pi/2
  }
  ell(toy,-2.1,.33,0,.38,.75,.137,yellow);ell(toy,-2.36,0,0,.14,.56,.147,blue);
  const sea=group(g,3.9,.26,3.8);
  for(let j=0;j<5;j++){
   let q=group(sea);q.rotation.y=j*tau/5;ell(q,.68,.046,0,.883,.22,.356,0xf96972)
  }
  ell(sea,0,.093,0,.62,.29,.62,0xf98275);
  for(let j=0;j<7;j++)ball(sea,.32*cos(j*tau/7),.367,.32*sin(j*tau/7),.075,0xffeab2);
 }else if(i===1){
  let spoon=group(g,-4.4,.25,.12);spoon.rotation.y=-.36;
  ell(spoon,0,.16,-1.4,.713,.229,1.052,0xffeedf);
  ell(spoon,0,.25,-1.4,.615,.189,.974,0x76a6bb);
  roundBox(spoon,0,.085,1.1,.394,.17,3.54,0xc1e3ff,.074);
  for(let j=0;j<6;j++)ball(g,2+.46*(j%3),.251,.5+.61*sin(j*3.95)+Math.floor(j/3)*.74,.228,j%2?0x83cb54:0x9fe167);
  let lemon=p.float=group(live,-3.68,depth,1.09);
  cyl(lemon,0,0,0,1.15,.264,0xe18f27);cyl(lemon,0,0,0,1.08,.273,0xffef9f);cyl(lemon,0,0,0,.945,.294,yellow,32);
  for(let j=0;j<4;j++)cube(lemon,0,0,0,1.963,.301,.054,0xfff8c9).rotation.y=j*pi/4
 }else if(i===2){
  let brush=group(g,2,.18,.48);brush.rotation.y=.39;
  roundBox(brush,0,0,0,5.535,.273,.57,0xe95374,.126);
  roundBox(brush,-.89,.103,0,3.02,.153,.48,0xffadca,.069);
  for(let j=0;j<6;j++)for(let s of [-1,1])cube(brush,1.44+j*.212,.36,.113*s,.181,.528,.159,j%3?0xd6f8ff:0x6ecbeb)
 }else{
  for(let k=0;k<3;k++){
   let a=ring(g,-2.56-.57*k,.211+.151*k,-.9+.74*k,1,.121,[0x8d75cc,0xf37fa4,yellow][k]);
   a.rotation.x=pi/2-.081*k
  }
 }
}
function spawnBubble9(p,x,y,z,r){
 if(p.i===4&&p.bubblePool.length>46)p.bubblePool.shift();if(p.bubblePool.length<50)p.bubblePool.push({x:x-p.x,y:y-p.bed,z:z-p.z,r,a:time,s:1.4+r*4.5})
}
// A light push from a swimmer moves the floating toys across the surface.
function nudgeFloat9(p,dt){
 const obj=p.float,pos=obj.position,v=p.drift9??=V(),i=p.i,r=i?1.16:1.82;
 const dx=pos.x+p.x-player.x,dz=pos.z+p.z-player.z,d=hypot(dx,dz);
 if(d<r+.56&&player.y>p.y-1.96&&player.y<p.y+(i?.35:1.54)){
  const inertia=i?1.2:1,amt=(r+.56-d)*dt*30*inertia/max(.08,d);
  v.x+=dx*amt+vel.x*dt*2;v.z+=dz*amt+vel.z*dt*2;
  if(time>(p.swish9||0)){
   p.swish9=time+.56;
   p.surface.wake9.value.set(pos.x,-pos.z,.058);
   if(!i&&v.lengthSq()>6)sfx('squeak9')
  }
 }
 v.multiplyScalar(Math.exp(-1.63*dt)).clampLength(0,7);
 pos.addScaledVector(v,dt);
 for(const k of ['x','z']){
  const limit=(k==='x'?p.w:p.d)/2-r;
  if(abs(pos[k])>limit){
    pos[k]=Math.sign(pos[k])*limit;
    if(v[k]*pos[k]>0)v[k]*=-.47
  }
 }
 pos.y=p.depth+.079*sin(time*2.13+i)+.022*v.length()*cos(time*7);
 obj.rotation.set(.059*sin(time*2)+v.z*.042,i?time*.33:-.64+sin(time*.67)*.41,.087*cos(time*1.67+i)-v.x*.039)
}
function tickWater9(dt){
 for(const p of pools9){
  const {i,live,x,z,depth}=p;if(!live)continue;
  live.visible=abs(player.x-x)<160&&abs(player.z-z)<182;
  if(!live.visible)continue;
  p.refraction25.visible=detail25()>0||swimming9===p;p.surface.uTime.value=p.caustic.uTime.value=time;
  p.surface.sun9.value=p.caustic.sun9.value=night?.56:1;
  let h=p.surface.wake9.value;
  if(p===swimming9&&time-wetClock9<.085)h.set(player.x-x,z-player.z,.084);else if(h.z>=0)h.z+=dt;
  p.pearl.visible=!(stats.pearlBits9&1<<i);
  p.pearl.position.y=.877+.142*sin(time*2.19+i);p.pearl.rotation.y=time*1.49;
  if(p.float)nudgeFloat9(p,dt);
  if(i<2&&swimming9===p&&time>(p.gulp9||0)){
   let d=hypot(player.x-x,player.y-p.bed,player.z-z-p.drain);
   if(d<6){sfx('drip8');p.gulp9=time+random(.6,1.2)+d*.23}
  }
  if(time>p.drip){
   p.drip=time+random(.19,.49);let u=i===1?0:i===0?4.124:-1;
   spawnBubble9(p,x+random(-.4,.4),p.bed+.17,z+p.drain+random(-.3,.3),random(.065,.175));
   spawnBubble9(p,x+u+random(-.38,.38),p.bed+.16,z+(i===0?-3.21:1.59),random(.078,.193))
  }
  let n=0;
  for(let j=p.bubblePool.length-1;j>=0;j--){
   const a=p.bubblePool[j],age=time-a.a,y=a.y+age*a.s;
   if(y>depth-.042){p.bubblePool.splice(j,1);continue}
   dummy.position.set(a.x+.257*sin(age*3.65+j),y,a.z+.181*cos(age*3.11+j));
   dummy.quaternion.copy(camera.quaternion);dummy.scale.setScalar(2*a.r*min(1,age*4.15));dummy.updateMatrix();p.bubbles.setMatrixAt(n++,dummy.matrix)
  }
  p.bubbles.count=n;p.bubbles.instanceMatrix.needsUpdate=true
 }
}

// A dry service bypass behind two worn strainers, with a little sump between.
function discoverLink9(id){stats.links9=(stats.links9||0)|1<<id;save()}
function initDrain9(){
 for(let p of pools9.slice(0,2)){
  let origin=V(p.x,p.bed+.3,p.z+p.drain);
  spare8(origin,'Slip inside',()=>{
   shift8(4,V(p.i?1906:1814,.02,620),p.i?-pi/2:pi/2);
   setStat('drainRoute9',1,true);sfx('splash')
  },0,2.08,'plug'+p.i)
 }
}
function makeDrain9(){
 const g=new T.Group(),base=V(1860,0,620);
 const B=(x,y,z,w,h,d,c)=>{uBox(x+1860,y,z+620,w,h,d);return cube(g,x,y,z,w,h,d,c)};
 B(0,-.6,0,112,1.2,10,0x34505c);
 B(0,-.64,11,26,1.26,12,0x3f6671);
 B(0,-.64,-11,26,1.26,12,0x3f6671);
 B(0,9.66,0,112,1.3,34,0x174053);
 for(let s of [-1,1]){
  B(s*55,4.5,0,2,9,10,0x1c2839);
  B(0,4.5,s*17,26,9,1,0x284458);
  B(s*12.85,4.5,10.87,.59,9,11.72,0x2e555d);
  B(s*12.85,4.5,-10.87,.59,9,11.72,0x2e555d);
  for(let t of [-1,1])B(s*34.2,4.5,t*5.32,43.5,9,.69,0x27424d);
  for(let j=0;j<5;j++){
   let x=s*(14+9.6*j),a=ring(g,x,4.5,0,5.27,.44,j%2?0xab6e47:0x517782);a.rotation.y=pi/2;
   for(let side of [-1,1])cube(g,x,2.7,4.83*side,.63,.64,.59,flat(0x91dbd4))
  }
  for(let y of [6.92,7.64])pillar9(g,-53,y,s*3.6,53,y,s*3.6,.39,0x954923,10);
  cyl(g,s*50,8,0,2.83,2.3,0x112336,18);
  ring(g,s*50,6.86,0,2.77,.31,0xec9f60).rotation.x=pi/2;
  cyl(g,s*50,.09,0,2.89,.18,0x41646d);
  for(let a of [-1,1])cyl(g,s*52,3.9,a*1.25,.22,7.83,0xb79071,8);
  for(let k=1;k<7;k++)cube(g,s*52,k,0,.39,.21,2.65,0xd9ab74);
  let target=s<0?0:1;
  spare8(V(1860+s*51,1,620),'Climb up',()=>{
    let p=pools9[target];shift8(0,V(p.x,p.bed+1.08,p.z+p.drain+1.62),pi);sfx('splash')
  },4,2.87,'drain'+target)
 }
 for(let j=0;j<4;j++){
  let k=group(g,-9+6*j,4.55,-15.7);
  cyl(k,0,0,0,2.67,.9,0x1d3945,16).rotation.x=pi/2;
  ring(k,0,0,.58,2.52,.21,0x5c8d90);
  for(let n=0;n<5;n++)cube(k,n-2,0,.56,.26,4.47,.38,0x6fa1a4)
 }
 for(let j=0;j<13;j++){
  let x=8*sin(j*2.1),z=10+4*cos(j*2.52);
  cyl(g,x,.17,z,.69,.27,j%2?0xd99445:0x9ca6ae,14)
 }
 let o=group(scene,1860,1.68,632);
 ring(o,0,0,0,1.38,.15,0xffc659);ball(o,0,0,0,1.06,flat(0x6cfee5));
 for(let k=0;k<14;k++)ring(g,.96*k-10,.19,12+1.93*sin(k*.55),.48,.12,0xe3b361).rotation.x=pi/2;
 o.visible=false;shards8.push({p:o.position.clone(),obj:o,m:4,j:0,key:'locket9',msg:'The lost locket'});
 label11(g,12,-3,4.55,-14.835,4.41,4.52);
 enamelBelow11(g);
 ducts8[4]=batch(g,false,0,true);ducts8[4].position.copy(base);scene.add(ducts8[4]);ducts8[4].visible=false
}

// Plenum and wall cavities. Each branch is a walkable space in its own right,
// with north on the upper floor and a full flight of steps down to the south.
const tunnelGrids=[
 ['#########','#...#...#','#.#...#.#','###.###.#','###.###.#','###.###.#','#.......#','#.#.###.#','#########'],
 ['#########','#.....#.#','###.#...#','#...###.#','#.#####.#','#.#.#...#','#...#.#.#','###...#.#','#########']
];
const tubeX8=m=>m===2?1340:1580,tubeP=(m,x,z,y=0)=>V(tubeX8(m)+x*13,(z>4?-9.6:0)+y,600+z*13);
const tubeNames=['Home','Basement','Air ducts','Inside the walls','The outfall'];
// Source positions sit directly in front of the actual room trim. Last field is a cellar index.
const gates8=[
 [2,1,1,"Pilot’s room",39.18,0,7,-pi/2],
 [2,5,1,'Gallery',-109,0,75.18,pi],
 [2,7,1,'Observatory',-113,0,44.6,pi],
 [2,1,7,'Laundry',-46.27,-48,74,-pi/2],
 [2,7,7,'Kitchen',54,-48,47.16,0],
 [2,3,7,'Boiler room',0,0,0,0,0],
 [3,1,1,'Gallery',-91,0,47.34,0],
 [3,7,1,'Music room',-40.99,0,-6.3,-pi/2],
 [3,1,3,'Nursery',100,0,44.59,pi],
 [3,7,7,'Living room',-149.12,-48,138,pi/2],
 [3,3,6,'Grand entry',-28,-48,47.15,0],
 [3,5,5,'Cellar',0,0,0,0,21]
];
const trinkets8=[[2,3,1,'Roll of film'],[2,7,3,'Lucky washer'],[2,5,6,'Brass key'],[3,3,2,'Lost marble'],[3,1,6,'Milk tooth'],[3,5,7,'Wedding ring']];
function gateFace8(g,m){
 if(m===2){
  cube(g,0,1.94,.022,5.38,3.8,.22,0x59605f);
  cube(g,0,1.92,.165,4.65,3.29,.095,0x111421);
  for(let s of [-1,1]){
   for(let y of [.19,3.71])cyl(g,2.54*s,y,.21,.095,.12,0x252527,8).rotation.x=pi/2;
   cube(g,2.39*s,2,.27,.12,3.2,.3,0x848079)
  }
  for(let k=0;k<4;k++)cube(g,0,2.36+.356*k,.45-k*.05,4.57,.13,.61,0x928e82).rotation.x=.36;
  cube(g,1.52,.33,1.14,4.62,.112,.26,0x736e66).rotation.y=-.27
 }else{
  const q=new T.Shape();q.moveTo(-1.74,.02);q.lineTo(-1.74,1.16);q.absarc(0,1.16,1.74,pi,0,true);q.lineTo(1.74,.02);q.closePath();
  mesh(g,new T.ShapeGeometry(q),flat(0x140f18),0,0,.33);
  mesh(g,new T.TorusGeometry(1.76,.13,5,18,pi),0x674531,0,1.16,.32);
  for(let s of [-1,1])cube(g,s*1.76,.58,.32,.28,1.16,.28,0x66402d);
  for(let j=0;j<6;j++)cube(g,sin(j*2.47)*1.05,.069,.55+j*.39,.113,.106,.165,0xe1ab55).rotation.y=j*.8
 }
}
function buildTube8(m){
 if(ducts8[m])return;if(m===4)return makeDrain9();
 const vent=m===2,net=tunnelGrids[m-2],col=vent?0x43dee8:0xfbaf48;
 let root=new T.Group(),r=seed8(702+m);
 const open=(x,z)=>net[z]?.[x]==='.';
 for(let j=1;j<8;j++)for(let i=1;i<8;i++)if(open(i,j)){
  let p=tubeP(m,i,j),slope=j===4,h=slope?18.6:9;
  if(slope)p.y=-9.6;
  const g=group(root,p.x,p.y,p.z),base=vent?0x56637a:0x965a43;
  if(slope){
   // A loose sheet of tin or an old floorboard spans the change in level.
   const f=flight10(V(p.x,p.y,p.z+6.5),0,-1,13,13,9.6,24,13,.025);
   const lean=Math.atan(9.6/13),length=Math.hypot(9.6,13);
   const deck=face8(g,0,4.811,0,13,length,lam(base));deck.rotation.x=-pi/2+lean;
   cube(g,0,4.46,0,13,.51,length,base).rotation.x=lean;
   for(let a=0;a<24;a++){
    let y=9.6-(a+.5)*.4,loc=-6.5+(a+.5)*13/24;
    uBox(p.x,p.y+y-.31,p.z+loc,13,.62,13/24).flight10=f;
    if(a%3===0)cube(g,0,y+.02,loc,12.94,.027,.092,vent?0x95b1ba:0x63361d).rotation.x=lean
   }
   for(let side of [-1,1])cube(g,5.62*side,4.849,0,.144,.043,length-.095,flat(col)).rotation.x=lean;
   cube(g,0,13.9,6.39,13,9.8,.22,base);uBox(p.x,4.3,p.z+6.39,13,9.8,.22);
   
   cube(g,0,4.7,-6.39,13,9.39,.22,base);uBox(p.x,-4.9,p.z-6.39,13,9.39,.22).flight10=f
  }else{
   if(vent)panel8(g,0,0,0,13,13,lampMat8,0,true,13);
   else{for(let k=0;k<6;k++)cube(g,k*13/6-65/12,-.22,0,2.15,.44,13,k%2?0x895138:0x9e684a);cube(g,0,-.53,0,13,.24,13,0x432530)}
   uBox(p.x,p.y-.45,p.z,13,.9,13);
  }
  cube(g,0,h+.23,0,13,.46,13,vent?0x34455d:0x432431);uBox(p.x,p.y+h+.25,p.z,13,.5,13);
  const dlist=[[0,-1],[1,0],[0,1],[-1,0]];
  let node=gates8.findIndex(a=>a[0]===m&&a[1]===i&&a[2]===j),dead=[];
  for(let [k,[dx,dz]] of dlist.entries()){
   const q=group(g);q.rotation.y=-k*pi/2;
   if(!open(i+dx,j+dz)){
    dead.push(k);panel8(q,0,h/2,-6.43,13,h,vent?lampMat8:wall8,0,false,13);
    uBox(p.x+dx*6.64,p.y+h*.5,p.z+dz*6.64,dx?.51:13,h,dz?.51:13);
    for(let y of [h-.46,.5])cube(q,0,y,-6.29,13,.42,.28,base);
    for(let a of [-5.94,5.94])cube(q,a,h/2,-6.22,.82,h,.42,vent?0x334865:0xa06846);
    if(vent){
     for(let y of [1.15,7.51])cube(q,0,y,-6.15,12.96,.1,.08,flat(y<2?col:0x256678))
    }else{
     for(let a of [0,1,2])cyl(q,0,h-1.54-a*.49,-5.99,.16,13,[0xb43930,0xe8a13a,0x253345][a],7).rotation.z=pi/2;
     for(let x of [-4,4])cube(q,x,h-2.04,-5.78,.31,1.82,.22,0xcc8d61);
     if(r()<.38)web8(q,-4.5,h-2.7,-4.95,6,.6)
    }
   }
  }
  if(node>=0){
   let k=dead.includes(j>4?2:0)?(j>4?2:0):dead[0];
   const [dx,dz]=dlist[k],q=group(g,dx*5.71,0,dz*5.71);q.rotation.y=-k*pi/2;
   gateFace8(q,m,gates8[node][3]);let direction=node===10?0:[(k+2)%4,(k+1)%4,(k+3)%4].find(n=>!dead.includes(n));gates8[node].heading=direction*pi/2;
   spare8(p.clone().add(V(dx*4,0,dz*4)),'Climb out',()=>leaveTube8(node),m,2.64,'out'+node);
  }else if(m===3&&i===3&&j===5){mouseHouse8(g,p)}else if(!slope&&dead.length){
   let k=dead[0],[dx,dz]=dlist[k],q=group(g,dx*5.54,0,dz*5.54);q.rotation.y=-k*pi/2;
   if((i+j)%3===0){
    if(vent){
     for(let u of [-1,1])for(let v of [-1,1])cyl(q,2.56*u,4+2.54*v,.12,.23,.21,0x7c89a4,6).rotation.x=pi/2;
     cyl(q,0,4,-.26,2.86,.33,0x1e3045,16).rotation.x=pi/2;
     ring(q,0,4,.01,2.73,.24,0x19293f);
     let fan=group(scene,p.x+dx*5.5,p.y+4,p.z+dz*5.5);fan.rotation.y=q.rotation.y;
     let rot=group(fan);for(let a=0;a<4;a++){const b=group(rot);b.rotation.z=a*pi/2;roundBox(b,1.44,0,0,2.22,.87,.25,0x8295ad,.11)}
     ball(rot,0,0,.06,.57,0x172439);motors8.push({o:fan,v:rot,m,type:'fan'});
     for(let s=-3;s<=3;s++)cube(q,s*.7,4,.7,.081,5.43,.09,0x243548)
    }else{
     cyl(q,0,.42,1,1.56,.72,0x704631,17);cyl(q,0,.84,1,1.4,.13,0xffbd36,17);
     for(let a of [-1,1])ball(q,a*.48,1.13,.94,.34,0xe39e43)
    }
   }
  }
  tunnelBelow11(g,vent,i,j,slope,h);
  if(!slope){
   for(let s of [-1,1]){
    cube(g,5.52*s,.018,0,.1,.025,12.94,col);
    if(!vent)for(let k=0;k<4;k++)mesh(g,tunnelBelow11.crumb??=new T.IcosahedronGeometry(1,0),0xc0a36e,4.21*s+r(),.16,r()*11-5).scale.setScalar(.13+r()*.19)
   }
   if((i+j)%2===0)brassLamp8(g,0,h-.66,0,col)
  }
 }
 ducts8[m]=batch(root,false,0,true);scene.add(ducts8[m]);ducts8[m].visible=false;
 for(let [j,[n,x,z,name]] of trinkets8.entries())if(n===m){
  const p=tubeP(m,x,z,1.42),obj=group(scene,p.x,p.y,p.z);
  ring(obj,0,0,0,1.12,.057,flat(col));starStamp(obj,0,0,0,.51,0xffc348);obj.visible=false;
  shards8.push({p,obj,j,key:'charmBits',msg:name,m})
 }
}
function hatch8(g,id,x,y,z,a,mode){
 let m=gates8[id][0],i=gates8[id][8],q=group(g,x,y,z);q.rotation.y=a;
 gateFace8(q,m);
 let p=V(x+sin(a)*2.33,y,z+cos(a)*2.33);if(mode===1)p.add(C8(i));
 gates8[id].point=p;gates8[id].a=a;
 if(!race13)spare8(p,'Squeeze through',()=>enterTube8(id),mode,1.93,'gate'+id)
}
function enterTube8(id){
 if(!tubeGate13(id)){denied13('Solve the bedroom mystery first.');return}
 tubeTarget8=-1;let [m,x,z]=gates8[id];makeDeepMats();buildTube8(m);
 ventStart=id;ventFloor=z>4?1:0;
 let p=tubeP(m,x,z);shift8(m,p,gates8[id].heading);setStat(m===2?'airDuct':'mouseWay',1,true);
 discoverLink9(id)
}
function leaveTube8(id){
 if(!tubeGate13(id)){denied13('The other side is still locked. Try another exit.');return}
 discoverLink9(id);const a=gates8[id];if(a[8]!=null)prepCellar(a[8]);
 const d=V(sin(a.a),0,cos(a.a)),p=a.point.clone().addScaledVector(d,2.6);
 let swapped=id!==ventStart,down=(a[2]>4?1:0)!==ventFloor;
 shift8(a[8]!=null?1:0,p,atan2(d.x,-d.z));
 if(a[8]!=null)onCell(a[8]);
 if(swapped){setStat('shortcuts',1);if(down)setStat('floorRoute',1,true)}
 toast(a[3],swapped?'Shortcut found!':'Back out',4)
}

// A mouse has made a little home in a stud bay. Her lost things are the
// six glints on the maps. Keeping all six together earns a travelling light.
let crumb8=null,wing8=null,fly8=null,lastCreak8=-1;
function mouseHouse8(g,p){
 const blue=0x47738e,brown=0x713e38,pink=0xff859b,red=0xe54848,gold=0xffcc59,fur=0xb89a8a;
 let solid=(x,y,z,w,h,d)=>uBox(p.x+x,p.y+y,p.z+z,w,h,d);
 let ell=(parent,x,y,z,w,h,d,c)=>{let a=ball(parent,x,y,z,1,c);a.scale.set(w,h,d);return a};
 let disc=(x,y,z,r,h,c)=>cyl(g,x,y,z,r,h,c,20);
 for(let i=0;i<6;i++)disc(0,.014+i*.012,.2,3.37-.51*i,.023,[blue,0x46babc,0xf5c57a,0xbc5a49,0xff9a6a,0x8f3842][i]);
 bird25(g,-3.39,6.552,-5.364,2.51,.973,0xffce55,-.28);
 // Thimble table and a giant crumb on a button plate.
 disc(3.83,1.19,-3.4,1.52,2.36,blue);disc(3.83,2.41,-3.4,1.7,.25,0xb5c7bf);
 solid(3.83,1.27,-3.4,2.97,2.53,2.95);
 for(let j=0;j<3;j++)for(let l=0;l<9;l++){let a=l*.56;ell(g,3.83+1.5*cos(a),.49+j*.65,-3.4+1.5*sin(a),.13,.13,.13,0x314866)}
 disc(3.83,2.65,-3.4,1.16,.21,red);disc(3.83,2.76,-3.4,.97,.06,0xf55a50);
 cube(g,3.83,3.11,-3.4,1.25,.75,.93,gold).rotation.y=.24;
 for(let j=0;j<4;j++)ball(g,3.5+j*.2,3.08+sin(j*4)*.13,-2.98,.12,0xd78521);
 // A matchbox bed with a folded cloth, spool and string lights.
 cube(g,-4.2,.6,-2.35,3.21,1.18,5.55,0xa0523f);
 cube(g,-4.2,1.22,-2.35,3,.32,5.16,0xffe6ae);
 for(let j=0;j<9;j++)cube(g,-4.2,1.5,-2.94+.36*j,3.06,.38,.351,j%3?0xe65352:0xffa27d);
 ell(g,-4.2,1.57,-4.03,1.22,.46,.73,0xf6f0cf);
 solid(-4.2,.84,-2.35,3.2,1.68,5.54);
 for(let j=0;j<2;j++)disc(-4.6,.14+j*1.84,2.6,1.18,.26,0xf4b566);
 for(let j=0;j<10;j++)disc(-4.6,.36+j*.16,2.6,.98,.174,j%2?0xf89f3a:0xffce55);
 solid(-4.6,1.04,2.6,2,2.08,2);
 for(let j=0;j<13;j++){
   let y=6.98-.71*sin(j*pi/12);
   cube(g,j-6,y,-5.39,1.04,.075,.08,ink).rotation.z=-.19*cos(j*pi/12);
   ball(g,j-6,y-.23,-5.39,.2,flat([gold,red,0x7cfbe7][j%3]));
   auraBelow11(g,j-6,y-.27,-5.17,1.72,2.09,[gold,red,0x7cfbe7][j%3],.48);
 }
 
 let mouse=new T.Group();
 ell(mouse,0,.87,0,.75,.86,.65,blue);ell(mouse,0,.84,.45,.54,.52,.3,0xffe6b7);
 for(let s of [-1,1]){
  ell(mouse,.48*s,.27,.36,.36,.2,.52,pink);
  ell(mouse,.67*s,1.12,.35,.24,.43,.27,fur).rotation.z=-s*.38;
  ell(mouse,.72*s,1.01,.56,.25,.23,.2,pink);
 }
 let tail=mesh(mouse,new T.TubeGeometry(new T.CatmullRomCurve3([V(-.15,.31,-.28),V(-1,.21,-.91),V(-1.57,.18,-.56),V(-1.69,.19,.14),V(-1.42,.33,.45)]),14,.089,6,false),pink);
 let head=new T.Group();
 ell(head,0,0,0,.92,.89,.87,fur);
 for(let s of [-1,1]){
  ell(head,s*.76,.7,-.19,.62,.65,.24,fur);ell(head,s*.76,.71,-.073,.48,.49,.2,pink);
  ell(head,s*.365,.095,.752,.144,.2,.12,0x211832);
  ball(head,s*.36+.037,.17,.852,.053,white);
  ell(head,s*.215,-.24,.737,.35,.249,.27,0xffe3bd);
  for(let n=0;n<2;n++)cube(head,s*.76,-.25-.19*n,.81,.85,.035,.03,0x532a37).rotation.z=(n?-.11:.105)*s
 }
 ball(head,0,-.094,1.011,.182,0x683240);ell(head,0,.71,.31,.65,.25,.65,red);ell(head,0,.65,.83,.59,.07,.45,red);
 const base=group(scene,p.x,p.y,p.z-2);base.add(batch(mouse));let nod=batch(head);base.add(nod);
 crumb8={base,nod,p};base.visible=false;
 spare8(p.clone().add(V(0,.6,.43)),'Talk to Crumb',()=>{
  const n=stats.charms8||0;sfx('mouse');
  if(n===6){
   if(!stats.glowBuddy8){point(1000,false);setStat('glowBuddy8',1,true);save()}
   showStory8('A new friend','“You found everything! I can finally give June her tooth money. This is Wickett, my little firefly. He wants to see the house with you.” You can switch him on or off in the album.','<div class="seal8">✦</div>')
  }else showStory8('Crumb’s lost and found','“I found June’s tooth under her pillow. I meant to leave a coin, but the fan sucked up my whole bag! Find my six little keepsakes in both passages. Then come back for a surprise.”','<div class="seal8">'+n+' / 6</div>')
 },3,5.25,'crumb')
}
function updateNook8(){
 if(crumb8){
  let {base,nod,p}=crumb8;base.visible=underMode===3&&player.distanceToSquared(p)<1800;
  if(base.visible){
   base.rotation.y=clamp(atan2(player.x-base.position.x,player.z-base.position.z),-1.12,1.12);
   nod.position.y=2.13+.066*sin(time*3);nod.rotation.z=sin(time*1.63)*.11;nod.rotation.x=.1+.084*sin(time*3)
  }
 }
 if(!stats.glowBuddy8||stats.noBug8||peek||ride||camLen<2.3){if(fly8)fly8.visible=false;return}
 if(!fly8){
  fly8=group(scene);
  ball(fly8,0,0,0,.17,0x21183c);ball(fly8,0,-.12,.083,.16,flat(0xffe051));
  for(let s of [-1,1])ball(fly8,.062*s,.047,.149,.031,white);
  wing8=[-1,1].map(s=>{let w=group(fly8);ball(w,.21*s,.15,0,1,flat(0xc7fff7)).scale.set(.18,.089,.046);return w})
 }
 fly8.visible=true;
 let pos=player.clone().add(V(-cos(yaw)*1.51,1.95+.21*sin(time*3),-sin(yaw)*1.51));
 if(fly8.position.distanceToSquared(pos)>49)fly8.position.copy(pos);else fly8.position.lerp(pos,1-Math.exp(-dt*10));
 fly8.rotation.y=-yaw+.38*sin(time*2);wing8.forEach((w,i)=>w.rotation.z=sin(time*36)*(i?1:-1)*.8);
}

// The family archive and the downstairs circuit.
const experiment8=[
 ['Steam badge','Get past Sir Sizzle. Dodge sideways when the line turns orange.','boss0'],
 ['Pipe dream','Open the pressure valve in the boiler room.','steam8',1],
 ['Someone is listening','Ride the old lift down.','vault8',2],
 ['First heartbeat','Wake a wind-up bird in the lab.','incub8',3],
 ['Out of order','Dodge the scanning lines and stop MEND-0.','boss4'],
 ['Night shift','Start the old coal lift.','coal8',5],
 ['Dry socks','Restart the blue pump in the boiler room.','pump8',6],
 ['Under the current','Turn on the flood lights.','flood8',7],
 ['Test pilot','Set the old racer loose in storage.','race8',8],
 ['Glowing specimen','Read the specimen jar in the lab.','jar8',9],
 ['Spare parts','Use the repair bench to mend your shields.','fix8',10],
 ['Scrap dealer','Set off the salvage magnet.','mag8',11],
 ['The lights come on','Restart the generator in the boiler room.','power8',12],
 ['Wire tap','Tune the radio in the workshop.','radio8',13],
 ['Teddy medicine','Fix the bear on the workbench.','teddy8',14],
 ['Handle with care','Unpack a box of moving-day treasures.','boxes8',15],
 ['Snow day','Switch on the forgotten winter lights.','winter8',16],
 ['Our first picture','Play the last home movie in the cinema.','movie8',17],
 ['Tilt!','Set off all three pinball bumpers.','tilt8',18],
 ['Spinner','Turn on the web fan in Silk tunnels.','silk8',19],
 ['Growing in the dark','Water the mushrooms by the cellar potting bench.','roots8',20],
 ['Sticky fingers','Sample the cloudberry jam for a speed burst.','jam8',21],
 ['Borrowed light','Catch the lost firefly at the foot of the stairs. Light its lantern under the steps.','lantern12',22],
 ['Camp out','Switch on the old camping lantern.','camp8',23],
 ['Queen of the web','Stop Madam Spindle. Escape pink circles before she lands.','boss24']
];
const console8=['','Bleed pipes','Check seal','Wake wind-up','','Run coal lift','Drain pump','Flood lights','Test racer','Inspect jar','Repair shields','Fire magnet','Power up','Listen in','Mend teddy','Unpack box','Winter lights','Roll film','Play pinball','Spin fan','Water sprouts','Taste jam','','Light lantern',''];
const log8=['','The old pipes clatter. The beetles curl up for a few seconds.','','A little tin bird taps the glass. Its heart is a star cut from June’s birthday card.','','A hidden pulley hoists you high above the floor.','The pipes groan. For a second you hear tiny claws scratching in the wall.','A current of sparks flows north.','The wind-up racer is loose!','The jar says “Firefly light, laughter, one good memory.” There’s a sticky thumbprint beside the last word.','Fresh shields and a fresh set of stitches.','The magnet pulls loose parts into a glowing ball.','The lights are on. The great room is now your safe return point.','A voice whispers, “June? If you can hear this, follow the three stars.”','The last stitch is a tiny red heart. The bear wiggles its ears.','Under the packing peanuts is a card in crayon. “Welcome home, toys!”','June always left the lights on for toys afraid of the dark.','The film ends with the toys walking out of frame. Who was holding the camera?','The old score lights blink. JUNE still has the high score.','The threads pull apart. The bugs go quiet.','These glow caps grow toward the sound of footsteps.','Sticky speed for 25 seconds!','', 'The camping lantern keeps you safe for 18 seconds.',''];
let st8=0,quiet8=0,protect8=0,pending8=false,storyOpen8=false,propTime8={};
const bossCount8=()=>[0,4,24].filter(n=>stats['boss'+n]).length;
function extraMissions8(){return [
 ['Rowan’s wish','Start the small console beneath the spinning star in the facility atrium.','welcome10',1],
 ['A laugh on tape','Get past Hush and rewind the machine in the sound archive.','tape10',1],
 ['Borrowed heart','Calm Thimble and fix the torn heart in containment.','seam10',1],
 ['Tomorrow','Recover both memories, stop the Keeper and touch the star in the wish engine.','free10',1],
 ['Another day','Wind the bird’s box in Playroom B after the clock moves on.','bird10',1],
 ['After hours','Find eight discarded recordings in the facility.','logCount10',8],
 ['Loose parts','Stop eight of the little wind-up machines.','machine10',8],
 ['Second chances','Wind the little stranded robots back up. There is one in each facility room.','mendBots12',5],
 ['Down the pocket','Drop into the pool table.','pocketFall10',1],
 ['A lucky chirp','Find a tiny lost cricket in the ball return.','cricket10',1],
 ['Old favorites','Play with forgotten toys in the boiler room, workshop and storage loft.','playthings10',3],
 ['Drive-in night','Try the little convertible in the cinema.','driveIn10',1],
 ['Orchard fizz','Work the apple press in the cellar.','cider10',1],
 ['Wide awake','Nudge the silver cradle in the Spark lab.','cradle10',1],
 ['First flight','Wind the little moth in the Spark lab.','daywing10',1],
 ['The home alley','Knock down ten pins beside the fireplace.','pins10',10],
 ['Chain reaction','Knock over the line of dominoes in the great room.','tiles10',1],
 ['Little hideaway','Light up the inside of a blanket fort.','fort10',1],
 ['Bumper jumper','Start the toy truck and catch it as it races around the rug.','round10',1],
 ['Lightning lane','Sprint through three glowing arches in the great room. Push past the stick ring or hold Shift.','dashRun12',3],
 ...[22,12,21,17,0,24,4,2,1,3,6,8,9,10,11,13,14,15,16,18,20,23].map(i=>[...experiment8[i].slice(0,3),1]),
 ['Project Spark','Start the generator, stop MEND-0, then inspect the glass star in the lab.','spark8',1],
 ['Lost and found','Find keepsakes in both passage systems.','charms8',6],
 ['In the air','Find a second way through the house.','airDuct',1],
 ['Tiny tenants','Who left crumbs in the skirting board?','mouseWay',1],
 ['Where does it go?','Use a different exit from the one you entered.','shortcuts',3],
 ['Through the floor','Find a hidden route between floors.','floorRoute',1],
 ['Family album','Find four of June’s family photographs.','familyShots',4],
 ['Bug patrol','Tag twelve cellar bugs with your toys.','bugs8',12],
 ['Paper trail','Pick up the six notebook pages in the basement.','notes8',6],
 ['The missing reel','Take the film reel from the storage loft and run it through the cinema projector.','reel12',1],
 ['Cold start','In the boiler room, run the pump, bleed the pipes, then start the generator.','pressure12',3],
 ['Duckling rescue','Dive to the three little ducks in the bath. Lead them back to their mother at the surface.','ducklings12',3],
 ['Gone fishing','Dive after a clockwork fish in the kitchen sink and each of the two bathroom sinks.','guppies12',3],
 ['Little treasures','Collect four pearls underwater.','pearls9',4],
 ['A different current','Follow the sound of water.','drainRoute9',1],
 ['Pocket change','Look for something lost in the plumbing.','locket9',1],
 ['Break time','Climb onto the pool table and break the rack.','poolBreak9',1],
 ['Corner pocket','Sink three balls on the pool table.','sunk9',3],
 ['Light keeper','Beat all three basement bosses.','stars8',3]
]}
const noteCells=[12,24,10,17,4,21],noteText=[
 'June kept asking if the toys got lonely after bedtime. I said I could make them a night-light.',
 'A box marked “broken” held three perfectly good toys. June had only packed them there so I would open them first.',
 'Astro’s visor lit up when I played the birthday film. No batteries. I played it twice.',
 'Kage stole my little screwdriver. He left a paper ninja star under my pillow.',
 'Rags repaired her own knee. She stitched a tiny door onto my sleeve. It matches the one in the vault.',
 'I thought the project was over. Then the old lift lit up. There was a little muddy footprint on the button.'];
function showStory8(title,body,art=''){
 clearInput();paused=true;storyOpen8=true;
 const box=$('story8');box.hidden=false;
 $('story8inner').innerHTML=art+'<h2></h2><p></p>';
 $('story8inner').querySelector('h2').textContent=title;
 $('story8inner').querySelector('p').textContent=body;
 $('story8close').focus({preventScroll:true})
}
function endStory8(){storyOpen8=false;$('story8').hidden=true;resume()}
function spare8(p,name,act,m,range=5,key=''){
 let sign=new T.Sprite(callouts[0].sign.material);sign.position.copy(p);sign.visible=false;scene.add(sign);
 const o={p,name,m,range,key,sign,act:()=>{if(ride||active||time<enterAt8+.3)return;sfx('button');act()}};
 (m?underSpots:aboveSpots).push(o);return o
}
function spots8(){
 const list=underMode?underSpots:aboveSpots;let best=null,n=Infinity;
 for(const s of list){
  if(s.m!==underMode||s.visible26&&!s.visible26()||s.key==='shelf'&&stats.openShelf9||s.key.startsWith('note')&&(stats.journal8&1<<noteCells.indexOf(+s.key.slice(4)))||s.key.startsWith('plug')&&(!swimming9||player.y>swimming9.bed+1.44)){s.sign.visible=false;continue}
  const d=player.distanceToSquared(s.p);
  if(d<s.range**2&&d<n){n=d;best=s}
  s.sign.visible=s.m!==5&&!/^(quiet18|quiet17|quiet16|quiet14|flight13-|lockedDoor13)/.test(s.key)&&!(story13&&s.p===currentPin13)&&!/^(gate|out|shelf|cricket|hush|vault10|plug|drain|note|stairs|crumb|reactor|station2$)/.test(s.key)&&d<354&&d>max(s.range*s.range,25)&&camera.position.distanceToSquared(s.p)>39&&!ride&&!active;
  if(s.sign.visible){s.sign.position.copy(s.p);s.sign.position.y+=3.21+.25*sin(time*3);s.sign.scale.set(1.4,1.62,1)}
 }
 return !ride&&!active?best:null
}
function motor8(i,x,y,z,type){
 let p=C8(i,x,y,z),o=group(scene,p.x,p.y,p.z);o.visible=false;
 motors8.push({m:1,o,i,p,type,v:o});return o
}
function do8(i,p){
 if(i===2){rideLift10(true);return}
 const k=experiment8[i][2];if(!stats[k]){point(300,false);setStat(k,1,true)}else belowEvent12(k,1,1);propTime8[i]=time;
 const hue=roomInk[sites9[i][0]];wave(p,hue,9);spark(p,31,hue,7);
 sfx([1,6,7,20].includes(i)?'splash':[3,9,13,14,17].includes(i)?'whistle':'pad');
 if([10,12,14].includes(i))hearts8=4;
 if(i===12)checkpoint8=12;
 if(story13&&workAction16(i))return;
 if([1,6,19].includes(i))quiet8=time+7;
 if(i===23)protect8=time+18;
 if(i===21||i===8)sweetPulse=max(sweetPulse,i===8?12:25);
 if(i===18){launchReset();grounded=false;vel.y=33}
 if(i===7||i===16||i===20)st8=time+22;
 if(i===17){yaw=-.18;pitch=.32;lookTime=12;return}if([9,13,3,15].includes(i)){showStory8(experiment8[i][0],log8[i]);return}
 toast(experiment8[i][0],log8[i],4,3.8)
}
function glassStar8(){
 let ok=stats.power8&&stats.boss4;
 if(ok){setStat('spark8',1,true);sfx('win');save();protect8=time+30;hearts8=4}
 showStory8(ok?'Project Spark':'Standby',ok?'June wished her toys could play after she fell asleep. Rowan built a star that runs on happy memories. At midnight, Rags opened one eye. Astro said hello. And Kage was already gone.':'The last tape is stuck. Start the generator in the center of the maze and stop MEND-0 to play it.', '<div class="seal8">✦ ★ ✦</div>')
}

// Each interaction belongs to a real object. The index in this table is
// stable across rearrangements so that notebook pages and badges survive.
const sites9={
 0:[0,0,0],1:[0,-47,-5],2:[2,0,-28.25],3:[4,-53,-34],4:[4,0,0],
 6:[0,46,-6],8:[24,-31,41],9:[4,69,-4],10:[10,39,-13],11:[10,-25,19],12:[0,47,-42],13:[10,46,20],
 14:[10,-39,-13],15:[24,-24,-56],16:[24,24,57],17:[17,-20,-18],18:[12,75,105],
 20:[21,-45,32],21:[21,18,-27],22:[12,0,131],23:[12,0,90],24:[24,0,0]
};
const page9=[[4,28],[-20,-10],[15,14],[29,23],[34,-26],[-23,18]];
function gameplay9(g,i,box){
 const p=(x,y,z)=>C8(i,x,y,z);
 if(i===0)hatch8(g,5,-77.4,0,26,pi/2,1);
 if(i===21)hatch8(g,11,22,0,57,pi,1);
 if(i===17)cinemaPhoto8(g);
 if(i===4){
   const o=motor8(4,0,19,-52,'core');starStamp(o,0,0,0,6.8,0x55ffdb);
   spare8(p(0,1,-34),'Play recording',glassStar8,1,7,'reactor');
   pad(cx8(i)+61,0,cz8(i)-5,'jump',-pi/2,g,61,0,-5);
 }
 if(i===10)for(let x of [-39,39])pad(cx8(i)+x,0,cz8(i)-9,'jump',0,g,x,0,-9);
 if(i===24){
  let o=motor8(i,-27,.75,45,'car');roundBox(o,0,0,0,3.1,1.31,1.66,0xfe4035,.32);
  for(let x of [-1,1])for(let z of [-1,1])cyl(o,x,-.14,z,.56,.37,ink,10).rotation.x=pi/2
 }
 if(i===10){let o=motor8(i,-25,7,19,'iron');for(let n=0;n<14;n++)cube(o,2*sin(n*2),sin(n)*1.9,cos(2*n)*2,.53,.62,.98,n%2?0x9db1be:0x443946).rotation.z=n}
 for(let [id,[room,x,z]] of Object.entries(sites9)){
   const n=+id;if(room!==i||!console8[n])continue;
   const name=({2:'Ride the lift',6:'Start pump',12:'Start generator',18:'Play pinball',20:'Water sprouts'})[n]||console8[n];
   spare8(p(x,.74,z),name,()=>do8(n,p(x,1,z)),1,n===17?5:4.66,'station'+n);
   if(eventLengths8[n])roomShows8.set(n,{i:n,room,x,z})
 }
 let bit=noteCells.indexOf(i);
 if(bit>=0){
  let [x,z]=page9[bit],o=motor8(i,x,1.09,z,'note');o.userData.bit=bit;
  cube(o,0,0,0,1.7,2.01,.092,0xffe7b5);for(let j=0;j<4;j++)cube(o,0,.52-j*.28,.056,1.14,.065,.035,0x704539);
  cube(o,.29,.78,.076,.71,.19,.07,flat(0xffd04c));for(let j=0;j<4;j++)cube(o,0,.52-j*.28,-.058,1.14,.065,.038,0x704539);
  spare8(p(x,.45,z),'Read page',()=>{
    stats.journal8=(stats.journal8||0)|1<<bit;setStat('notes8',bitCount(stats.journal8),true);
    showStory8('Rowan’s notebook  •  '+(bit+1),noteText[bit]);save()
   },1,3.375,'note'+i)
 }
}


function prepCellar(i){
 makeDeepMats();
 if(!bugsReady){
  uBox(810,-.52,758,500,1.04,436);uBox(820,-.72,1255,488,1.44,350);
  initBugs();for(let b of bugs){b.isBug=true;b.state=0}bugsReady=true
 }
 if(i>=25)awaken10();
 makeCell(i);for(let j of exits8[i])makeCell(j)
}
function onCell(i){
 if(i===lastCell)return;
 prepCellar(i);lastCell=i;
 const fresh=!(stats.roomsSeen9&1<<i);
 stats.roomsSeen9=(stats.roomsSeen9||0)|1<<i;
 if(i<25)setStat('visited9',bitCount(stats.roomsSeen9&0x1ffffff),true);else setStat('depth10',bitCount(stats.roomsSeen9>>>25),true);
 if(fresh)point(90,false);
 if(cellarTarget===i)cellarTarget=-1;
 if(!bosses8[i]&&(i===12||fresh))hearts8=min(4,hearts8+1);
 checkpoint8=stats.power8?12:22;
}
function setDepth8(m){
 if(m===underMode)return;
 if(underMode===6)leaveLane17();if(underMode===5)yardEnd11();
 if(underMode===1){sleepBugs();sleepEvents8()}
 for(let item of [...aboveSpots,...underSpots])item.sign.visible=false;
 for(let o of [...cellarCells,...ducts8])if(o)o.visible=false;
 for(let s of shards8)s.obj.visible=false;
 for(let t of motors8)t.o.visible=false;
 if(m&&!underMode){

  for(let obj of Object.values(houseGroups))obj.visible=false;
  for(let a of callouts)a.sign.visible=false;
  for(let o of citizens)o.brain.marker.visible=false;
  for(let w of wingInfo){w.body.visible=false;w.door.visible=false;if(w.anim)w.anim.visible=false}
  upperView.visible=houseSky.visible=false;makeRoom.exterior.visible=false;for(let o of upperLights)o.visible=false;
  for(let a of outdoorParts){if(a.parent)a.parent.visible=false}
 }
 underMode=m;tubeTarget8=-1;lastCell=-1;settle(false);bugGrace=2.6;hurtFade=0;alarm.push.set(0,0,0);party=0;
 camera.near=.225;camera.far=m===1?390:m?159:675;camera.updateProjectionMatrix();scene.fog.density=m?.019:.0044;
 renderer.setClearColor(m?0x151826:0x82c9fe);
 if(ash8){ash8.visible=lamp8.visible=toolLight8.visible=!!m;for(let l of lampPools)l.visible=m===1}
 if(!m){
  for(let r of rides)if(r.obj.position.x>500){r.obj.position.copy(r.home);r.obj.rotation.set(0,r.a,0);r.obj.visible=true}
  sky.groundColor.setHex(0xffd0c3);sky.color.set(night?0xa4a9ff:0xfffaff);sun.color.set(night?0x6999ff:0xffefcb);fill.color.setHex(0x9ddcff);atmosphere(0);
  cellarTarget=-1;alarm.grace=3
 }
 $('bugbar').hidden=true;
}
function shift8(m,p,a=0){if(race13&&m)return;
 if(active)cancelTrial();mailRun=null;
 if(ride)leaveRide(true);
 if(m===1)prepCellar(cellarCell(p));else if(m>=2){makeDeepMats();buildTube8(m)}
 setDepth8(m);enterAt8=time;alarm.push.set(0,0,0);toastTime=0;clearInput();
 warp(p.x,p.y,p.z,a);pitch=-.11;lookTime=2;bugGrace=2.4;springUntil=0;
 if(m===1){setStat('into8',1,true);onCell(cellarCell(player));if(!tracking){let k=deepGoal8();if(k>=0)focusTask=k}}
 cameraStep(.02,true);nearby=null;updateGear();$('context').hidden=true;
 if(m)deepFrame8(0);else houseDraw(time,0);
 sfx(m===1?'chirp:floor8':'button');save()
}
function basement8(i=22){if(race13)return;
 if(!downstairs13()){denied13(lockReason13('stair8',0));return}
 let v=i===22?C8(12,0,44,124):C8(12,0,0,29);
 shift8(1,v,0);pitch=i===22?-.178:-.035;lookTime=4;hearts8=4;
 setStat('basement',1,true);cameraStep(.02,true)
}
function bugHurt(origin,type){
 if((underMode!==1&&underMode!==5)||bugGrace>0||time<protect8||time<shadowUntil||!alarm.mode||pending8)return;
 bugGrace=1.95;hurtFade=.44;shake=.15;hearts8--;
 let d=player.clone().sub(origin);d.y=0;if(d.lengthSq()<.01)d.set(1,0,1);
 alarm.push.copy(d.normalize()).multiplyScalar(type==='web'?8:18);vel.y=4.3;grounded=false;
 spark(player,14,0xffb761,4);sfx('boom');
 if(!hearts8)pending8=true;
}
function bugWin(b){
 if(b.i>=25){defeat10(b);return}
 if(b.boss){
  setStat('boss'+b.i,1,true);setStat('stars8',bossCount8(),true);
  point(1500,false);hearts8=4;protect8=time+6;shake=.3;
  toast(b.name+' down!',bossCount8()===3?'3 badges • A distant bell rings':bossCount8()+' of 3 badges • Shields full',5,4);
  sfx('win');save()
 }else{setStat('bugs8',1);point(100);if(hearts8<4&&stats.bugs8%3===0)hearts8++;sfx('pop')}
}
function bugHit8(b,d,g,n){
 if(!b.alive)return;
 const amount=n||[1,1.6,1,1,4,4,1,1,1,2,1,3,7,1.25,3,5,4,1.2,1,1.1,5,2.65,1.75,2.7,5.75][g]||1;
 if(b.lane17){b.hit(d,g,amount);hitTime=.13;return}
 if((b.out11?hitYard11(b,amount,d,g):hitBug(b,amount,d,g))){hitTime=.13;setStat('gun'+g,1)}
}
function nearBugs8(){if(underMode===6)return laneTargets17;if(underMode===5)return outdoorTargets11;return underMode===1?bugs.filter(b=>b.alive&&(b.type!==8||paired10())&&b.i===cellarCell(player)):[]}
function blast8(p,r,g,dir=null,cone=-1){
 let n=0;
 const table=live9.pool;
 if(underMode===1&&table&&abs(p.y-16.75)<r+1&&abs(p.x-table.mid.x)<20+r&&abs(p.z-table.mid.z)<37+r){
   for(let {q,v} of table.balls)if(q.visible){
    const a=q.position.clone().add(table.all.position).sub(p),l=a.length();
    if(l>r+1.1||dir&&l>3&&a.dot(dir)<l*cone)continue;
    a.y=0;if(a.lengthSq()>.0001)v.addScaledVector(a.normalize(),clamp((r+2-l)*3,7,32)).clampLength(0,48)
   }
 }
 for(let b of nearBugs8()){
  const a=b.center.clone().sub(p),l=a.length();if(l>r+b.r)continue;a.normalize();
  if(dir&&l>3&&a.dot(dir)<cone||!clearLine(p,b.center))continue;
  if(b.out11)bugHit8(b,a,g,g==='puppet'?4:undefined);else if(g==='puppet')hitBug(b,3,up,g);else bugHit8(b,a,g);
  n++
 }
 return n
}
function deepTick8(t){if(underMode===6)return stepLane17(t);if(underMode===5){yardUpdate11(t);return}
 if(time>lastCreak8&&!bossHere()){
  lastCreak8=time+random(3.8,9);
  sfx(underMode===3?choose(['floor8','mouse','click8']):underMode===2?'pipe8':choose(['floor8','drip8','click8','pipe8']))
 }
 bugGrace=max(0,bugGrace-t);hurtFade=max(0,hurtFade-t);sweetPulse-=t;
 if(underMode===1){
  onCell(cellarCell(player));stepBugs(t);
  if(pending8){
   pending8=false;hearts8=4;if(cellarCell(player)>=25)arrive10();else basement8(checkpoint8);toast('Back on your feet','Shields recharged • Progress kept',5,2.66)
  }
 }else{
  for(const {p,obj,j,m,key,msg} of shards8){
   if(m!==underMode||stats[key]&1<<j)continue;
   if(player.distanceToSquared(p)<5.9){
     if(m===4){setStat("locket9",1,true);obj.visible=false;point(750);save();showStory8("The lost locket","Inside is a picture of June holding Astro. A tiny tooth mark dents one corner. Someone tried very hard to fish this out.");continue}
     stats[key]=(stats[key]||0)|1<<j;obj.visible=false;setStat('charms8',bitCount(stats[key]),true);point(300,false);
     spark(p,16,yellow);sfx('star');toast(msg,stats.charms8===6?'Bring these back to Crumb':'Wall treasure • '+stats.charms8+' / 6',4,2.3);save()
   }
  }
 }
}
// The current room is always shown. Neighboring meshes can only show
// through the opening between the two rooms, including when looking back.
const lens9=new T.Frustum(),proj9=new T.Matrix4(),portals9=doors8.map(([a,b,x,z,w,h])=>{
 const vert=plan9[a][0]===x||plan9[a][2]===x;
 return new T.Box3().setFromCenterAndSize(V(x,h/2,z),V(vert?7:w+6,h+8,vert?w+6:7))
});
function deepFrame8(elapsed){if(underMode===6)return frameLane17(elapsed);if(underMode===5){yardFrame11(elapsed);return}tickEvents8(time,elapsed);
 let cell=underMode===1,vent=underMode===2;
 let on=stats.power8||time<st8;
 if(cell){
  const i=cellarCell(player);if(!cellarCells[i])prepCellar(i);
  lens9.setFromProjectionMatrix(proj9.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
  for(let j of allRooms10)if(cellarCells[j]){
   const k=doors8.indexOf(routeDoor9(i,j));
   cellarCells[j].visible=i===j||k!==-1&&(portals9[k].distanceToPoint(player)<13||lens9.intersectsBox(portals9[k]))
  }
 }
 if(live9.shelf)live9.shelf.rack.visible=cell&&cellarCells[10].visible;
 for(let m of [2,3,4])if(ducts8[m])ducts8[m].visible=underMode===m;
 for(const {p,obj,m,j,key} of shards8){obj.visible=m===underMode&&!(stats[key]&1<<j);obj.rotation.y=time*1.7;obj.position.y=p.y+.29*sin(time*3+j)}
 for(const {o,m,v,type,p,i} of motors8){
  o.visible=m===underMode&&o.position.distanceToSquared(player)<24000;if(!o.visible)continue;
  const age=time-(propTime8[i]??-100);
  if(type==='fan')v.rotation.z=time*2.32;
  if(type==='core'){v.rotation.y=time*.86;v.position.y=p.y+sin(1.9*time)*.57}
  if(type==='badge')v.visible=!!stats['boss'+o.userData.n];
  if(type==='note'){v.visible=!(stats.journal8&1<<o.userData.bit);v.rotation.y=sin(time*.81)*.47;v.position.y=p.y+sin(time*2.5)*.22}
  if(type==='car'){
    let k=time-(propTime8[8]??-50);
    o.visible=k<7;
    o.position.x=p.x+39*(.5-.5*cos(k*tau/3.5));o.rotation.y=k*1.8%tau<pi?0:pi
  }
  if(type==='iron'){
    let k=time-(propTime8[11]??-50);v.visible=k<9;
    v.rotation.y=time*2;v.position.y=2+13*min(1,k*.72)+sin(k*3)
  }
 }
 for(let r of rides)r.obj.visible=ownsRide13(r.i)&&r.obj.position.x>500&&r.obj.position.distanceToSquared(player)<12600;
 const warm=!vent&&(!cell||[0,10,12,17,21].includes(cellarCell(player)));
 scene.fog.color.setHex(warm?0x241e2a:0x131d2e);scene.fog.density=cell?(cellarCell(player)===12?.0052:.0082):.034;
 sky.color.setHex(warm?0xffd7bf:0xc4dbff);sky.groundColor.setHex(warm?0xb56e7f:0x84618d);
 sky.intensity=cell?(cellarCell(player)===12?1.37:on?1.2:.95):1.14;
 sun.color.setHex(warm?0xffbd79:0x8ba8ee);sun.intensity=cell?(cellarCell(player)===12?1.48:1.14):1.36;
 fill.color.setHex(0x72b9ed);fill.intensity=.71;
 const phys=10;
 lamp8.position.copy(player).addScaledVector(up,3.2);lamp8.position.x+=cos(yaw)*1.32;lamp8.color.setHex(time<protect8?0x67ffb6:0xaadaff);lamp8.intensity=(cell?1.5:.97)*phys;
 toolLight8.visible=light8;toolLight8.position.copy(player).addScaledVector(up,2.86);toolLight8.intensity=(cell?5.8:2.6)*phys;toolLight8.decay=cell?.74:.91;
 lightAim8.position.copy(toolLight8.position).addScaledVector(camera.getWorldDirection(v1),17);lightAim8.position.y-=.64;
 if(cell){
  let i=cellarCell(player);
  for(let k=0;k<2;k++){
   let l=lampPools[k],[x,y,z,c]=lamps9[i][k];l.color.setHex(c);l.position.copy(C8(i,x,y,z));l.intensity=(k?5.65:6.76)*phys;l.distance=i===12?84:63;l.decay=1.04
  }
 }
 let a=ash8.geometry.attributes.position;
 for(let h=0;h<a.count;h++)for(let k=0;k<3;k++){
  const j=3*h+k;let v=a.array[j],q=player.getComponent(k);
  v+=elapsed*(k===1?-.31:.17)*(.58+(h%5)/5);
  a.array[j]=v-44*Math.floor((v-q+22)/44)
 }
 a.needsUpdate=true;
}
function underHud8(){
 const b=underMode===5?wildFocus11:bossHere();$('bugbar').hidden=underMode!==1&&underMode!==5||!b&&hearts8===4&&time>=protect8;
 $('alarm').hidden=true;$('sting').style.opacity=max(0,hurtFade);
 if(underMode!==1&&underMode!==5)return;
 $('bugName').textContent=b?b.name+(b.rage?' !':''):(time<protect8?'Shield '+Math.ceil(protect8-time)+'s':underMode===5?'Garden':cellarCell(player)>=25?'Sublevel 02':bossCount8()+' / 3 ★');
 $('bugHearts').textContent='♥'.repeat(hearts8)+'♡'.repeat(4-hearts8);
 $('bugHp').hidden=!b;if(b)$('bugHp').firstElementChild.style.width=clamp(100*b.hp/b.maxHP,0,100)+'%';
}

// Four little scenes orbit each cellar junction. Keep the crossing and boss floor open.
function put9(g,box,name,x,y,z,angle=0,scale=1){
 const i=Math.abs(Math.trunc(100*x+z)),web=web8,sign=()=>{};
 const kit=put9.kit??={mats:new Map(),forms:new Map(),cube:new T.BoxGeometry(),ball:new T.SphereGeometry(1,8,5),ring:new T.TorusGeometry(1,.10,4,16)};
 const P=Math.PI,Q=P/2,S=Math.sin,C=Math.cos,side=[-1,1];
 const ink=0x182132,shade=0x272b3b,metal=0x42556b,slate=0x687f8e,tin=0x9cb0af,pewter=0x819496,brass=0xe3a04a,copper=0xb65b36,oxide=0x803e2f,wood=0x905839,bark=0x593634,oak=0xba7950,card=0xb48862,book=0xd8b775,ivory=0xf7dfae,bone=0xe4cc9c,moss=0x596b44,green=0x34745c,petrol=0x1d5560,mint=0x68b99e,scarlet=0xc63f37,berry=0x963455,grape=0x624467,indigo=0x424984,denim=0x3e688b;
 const mat=(color,lit=false)=>{if(color.isMaterial)return color;let k=lit?-color:color;if(!kit.mats.has(k))kit.mats.set(k,lit?flat(color):lam(color));return kit.mats.get(k)};
 const aqua=mat(0x6bf8dc,true),lamp=mat(0xffdf78,true),ember=mat(0xff6437,true),violet=mat(0xe69aff,true),ice=mat(0x98dcff,true),lemon=mat(0xd6f954,true);
 let seed=(i+13)*14587;
 const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 function form(p,geo,x,y,z,w,h,d,k){let o=mesh(p,geo,mat(k),x,y,z);o.scale.set(w,h,d);return o}
 const B=(p,x,y,z,w,h,d,k)=>form(p,kit.cube,x,y,z,w,h,d,k);
 const E=(p,x,y,z,w,h,d,k)=>form(p,kit.ball,x,y,z,w,h,d,k);
 const hoop=(p,x,y,z,r,k)=>form(p,kit.ring,x,y,z,r,r,r,k);
 function tube(p,x,y,z,r,h,k,b=1,n=12){
   let key=b*1000+n;if(!kit.forms.has(key))kit.forms.set(key,new T.CylinderGeometry(1,b,1,n));
   return form(p,kit.forms.get(key),x,y,z,r,h,r,k)
 }
 function disk(p,x,y,z,r,d,k,n=12){let o=tube(p,x,y,z,r,d,k,1,n);o.rotation.x=Q;return o}
 function rod(p,x,y,z,a,b,c,r,k){
   let delta=V(a-x,b-y,c-z),o=tube(p,x+(a-x)/2,y+(b-y)/2,z+(c-z)/2,r,delta.length(),k,1,6);
   o.quaternion.setFromUnitVectors(V(0,1,0),delta.normalize());return o
 }
 function hit(p,x,y,z,w,h,d){
   const a=g.worldToLocal(p.localToWorld(V(x,y,z))),u=g.worldToLocal(p.localToWorld(V(x+w,y,z))).sub(a),v=g.worldToLocal(p.localToWorld(V(x,y,z+d))).sub(a),b=V(abs(u.x)+abs(v.x),0,abs(u.z)+abs(v.z));
   box(a.x,a.y,a.z,Math.abs(b.x),h*scale,Math.abs(b.z));
   if(y-h*.5<.05&&typeof shadowMat!=='undefined'){
     const pool=mesh(p,flatGeo,shadowMat,x,.058,z);
     pool.rotation.x=-Q;pool.scale.set(Math.min(28,2+w*1.61),Math.min(28,2+d*1.63),1)
   }
 }
 function block(p,x,y,z,w,h,d,k){hit(p,x,y,z,w,h,d);return B(p,x,y,z,w,h,d,k)}
 function skid(p,x,z,w,d,k=metal){block(p,x,.44,z,w,.88,d,k);B(p,x,.79,z,w+.06,.14,d+.06,tin)}
 function warn(p,x,y,z,w){
   B(p,x,y,z,w,1,.15,ink);
   for(let n=.86;n<w-.32;n+=1.42)B(p,x-w/2+n,y,z+.10,.64,1.03,.1,brass).rotation.z=-.42
 }
 function cog(p,x,y,z,r,k){
   hoop(p,x,y,z,r,k);for(let j=0;j<3;j++)B(p,x,y,z,r*1.99,r*.116,r*.11,k).rotation.z=P*j/3;
   disk(p,x,y,z,r*.27,r*.34,metal,8);disk(p,x,y,z+r*.21,r*.15,r*.11,brass,6)
 }
 function gauge(p,x,y,z,r,on=lamp){
   disk(p,x,y,z,r,.48,brass);disk(p,x,y,z+.28,r*.85,.13,on);
   for(let j=-2;j<3;j++)B(p,x+r*.65*S(j*.8),y+r*.65*C(j*.8),z+.39,r*.077,r*.18,.09,ink).rotation.z=-j*.8;
   rod(p,x,y,z+.47,x+r*.39,y+r*.35,z+.47,r*.09,scarlet);disk(p,x,y,z+.48,r*.155,.19,ink)
 }
 function drum(p,x,y,z,h,k){
   tube(p,x,y+h*.5,z,3.5,h,k);hit(p,x,y+h*.5,z,6.38,h,6.38);
   for(let f of [.08,.39,.92])tube(p,x,y+f*h,z,3.61,.43,metal);
   tube(p,x+1.35,y+h+.09,z-.76,.55,.25,tin,1,8);B(p,x,y+.65*h,z+3.46,1.57,1.57,.15,book).rotation.z=P/4
 }
 function boiler(p,c){
   skid(p,0,-2,19,15);tube(p,0,11,-3,6.7,20.4,c,1,16);
   E(p,0,21,-3,6.71,3.69,6.71,c);hit(p,0,11,-3,12.15,20.5,12.15);hit(p,0,22.9,-3,8.6,3.6,8.6);
   for(let j of [2.12,10.9,20.2]){
     tube(p,0,j,-3,6.94,1.07,ink,1,16);
     for(let n=0;n<10;n++)E(p,6.9*S(n*.628),j,-3+6.9*C(n*.628),.29,.29,.29,brass)
   }
   B(p,0,6.4,3.5,8.56,6.64,2.1,oxide);B(p,0,6.5,4.71,7.2,5.52,.53,ink);
   B(p,0,6.31,5.05,6,4.2,.22,ember);B(p,0,5.11,5.2,5.85,1.41,.12,lamp);
   for(let n=-2;n<=2;n++)B(p,n*1.15,6.3,5.38,.41,4.85,.45,shade);
   hit(p,0,6.4,3.82,8.5,6.64,2.92);gauge(p,0,15.55,3.79,3);
   tube(p,0,26.5,-3,1.59,6.26,metal);tube(p,0,29.32,-3,2.1,.64,brass);tube(p,0,29.7,-3,1.45,.14,ink);
   hit(p,0,27.2,-3,3.01,5.16,3);
   for(let s of side){
     rod(p,s*5,18,-3,s*9.9,18,-3,1,copper);tube(p,s*9,10,-3,1,16,oxide);hit(p,s*9,10,-3,2,17.5,2);
     for(let h of [4,12,17])tube(p,s*9,h,-3,1.25,.58,brass)
   }
   auraBelow11(p,0,6.2,5.78,16,14,0xff6738,.63);
   warn(p,0,1.16,5.67,10);drum(p,-7,0,10,7,petrol);web(p,5,16,3.45,6.4)
 }
 function manifold(p,wet=false){
   let piping=[copper,petrol,oxide];
   for(let j=0;j<3;j++){
     let y=5+j*6,z=2-j*3,k=piping[(j+i)%3],u=8.9-j;
     for(let s of side){
       tube(p,s*u,y*.5,z,1.44,y,k);hit(p,s*u,y*.5,z,2.78,y,2.78);
       for(let yy of [.75,y-1.8])tube(p,s*u,yy,z,1.77,.67,metal);
       E(p,s*u,y,z,1.48,1.48,1.48,k)
     }
     rod(p,-u,y,z,u,y,z,1.42,k);hit(p,0,y,z,2*u+1.5,2.65,2.67);
     for(let s of side)tube(p,s*(u-1.69),y,z,1.7,.59,pewter).rotation.z=Q;
     let x=(j-1)*2;disk(p,x,y,z+1,1.6,1.63,ink);cog(p,x,y,z+2.22,2.56,j===1?brass:scarlet)
   }
   web(p,2,16,-3,7);
   if(wet){
     B(p,0,.08,7,21,.11,8,0x254955);
     for(let n=0;n<12;n++)B(p,rand()*19-9,.162+n*.003,4+rand()*6,.58+rand()*1.32,.034,.154,n%2?mint:pewter);
     disk(p,6,2.23,4.7,1.3,5.5,oxide);disk(p,6,2.22,7.48,1.55,.56,metal);disk(p,6,2.22,7.81,1.17,.15,ink);
     for(let j of [0,1,2])E(p,6,1.7-.63*j,7.89+j*.24,.28,.39,.28,ice)
   }
 }
 function pump(p,coil=false){
   skid(p,0,-.5,21,13.5,shade);block(p,0,2,.4,19,2.4,10,petrol);warn(p,0,1.9,5.46,15);
   for(let s of side){
     block(p,s*8.1,8,0,2.1,11.9,9.3,metal);B(p,8.1*s,13.32,0,2.4,1.46,9.42,brass);
     B(p,s*8.1,8,4.7,1.3,4,.33,ink);B(p,s*8.1,9.2,4.9,.56,1.3,.1,coil?lemon:ice)
   }
   if(coil){
     tube(p,0,8,0,3.8,15.81,petrol).rotation.z=Q;hit(p,0,8,0,14.4,8.5,8.46);
     for(let n=-5;n<6;n++)tube(p,n*1.26,8,0,4.37,.74,n%2?copper:brass).rotation.z=Q;
     for(let s of side){
       tube(p,s*7,17,0,.61,6,slate);E(p,s*7,20.5,0,1.59,1.59,1.59,copper);hit(p,s*7,17.91,0,1.7,7.81,1.7)
     }
     for(let j=0;j<5;j++)rod(p,-7+2.8*j,20.5+S(j*2.4)*1.2,0,-4.2+2.8*j,20.5+S((j+1)*2.4)*1.2,0,.17,aqua)
   }else{
     block(p,0,8,-2.4,15,11,5,denim);disk(p,0,9.5,2.42,3.25,5,ink);
     cog(p,0,9.5,5.2,6.45,brass);hit(p,0,9.51,4,10.6,12.7,3.24);
     tube(p,0,17,-3,1,7,oxide);gauge(p,0,20,-2,2.7,ice);hit(p,0,18.03,-2.68,3,9,2.23)
   }
 }
 function panel(p,lab=false){
   block(p,0,10,-4,19,20,8.4,petrol);
   for(let s of side)B(p,9.09*s,10,-4,.91,20.17,8.69,metal);
   block(p,0,4.53,2.6,18.3,8.94,5,slate);B(p,0,6.22,5.16,16,.65,.13,ink);
   for(let j=0;j<10;j++)B(p,j*1.53-6.87,6.22,5.29,1,.28,.14,j<4?aqua:metal);
   let a=group(p,0,9.1,2.58);a.rotation.x=.23;B(a,0,0,0,18.7,.5,5.5,metal);
   for(let j=0;j<8;j++)for(let q=0;q<2;q++)B(a,-6.88+j*1.94,.41,-1+2*q,1.33,.54,1.21,q?bone:j%3?scarlet:lamp);
   if(lab){
     B(p,-2,14.3,.64,11,8.12,1.4,ink);B(p,-2,14.3,1.39,9.9,6.98,.3,0x123e40);
     for(let j=-2;j<=2;j++)B(p,-2+j*1.91,14.3,1.58,.05,6.32,.05,green);
     for(let j=-2;j<=2;j++)B(p,-2,14.3+j*1.23,1.59,9.05,.05,.05,green);
     const pts=[[-6.52,14],[-5,14],[-4.1,15.7],[-3.35,11.9],[-2,17.1],[-1.12,14],[.2,14],[1,15],[1.65,14],[2.53,14]];
     for(let j=1;j<pts.length;j++)rod(p,...pts[j-1],1.67,...pts[j],1.67,.09,aqua);
     for(let j=0;j<3;j++){let y=11.75+2.61*j;disk(p,5.96,y,.32,1.11,.78,shade);disk(p,5.96,y,.91,.62,.5,j===2?ember:brass)}
   }else{
     for(let s of side){
       gauge(p,s*4.16,16,.35,2.8,s===-1?lamp:ice);
       for(let j=0;j<4;j++)disk(p,4.19*s-2.31+1.57*j,11.15,.57,.5,.69,j>i%3?green:ember,8)
     }
   }
   web(p,-6,16,1.86,4.4);
 }
 function parcel(p,x,y,z,w,h,c=card,wrap=false){
   block(p,x,y+h*.5,z,w,h,w*.82,c);
   B(p,x,y+h-.41,z,w+.18,.78,w*.82+.18,c===card?oak:c);
   for(let s of side)B(p,x+s*w*.26,y+h*.52,z,w*.076,h+.01,w*.82+.3,wrap?brass:book);
   if(wrap){
     B(p,x,y+h*.45,z,w+.07,h*.13,w*.82+.09,brass);
     for(let s of side)E(p,x+s*w*.138,y+h+.19,z,w*.17,w*.078,w*.094,brass).rotation.z=.53*s
   }else{
     B(p,x,y+h*.5,z+w*.41+.05,w*.32,h*.25,.09,ivory);B(p,x,y+h*.5,z+w*.41+.13,w*.21,h*.045,.13,bark)
   }
 }
 function boxes(p,wrap=false){
   parcel(p,-5,0,-4,10,7,wrap?berry:card,wrap);parcel(p,-5,7,-4,9,6,wrap?green:i%2?denim:petrol,wrap);
   parcel(p,5.13,0,-4,9.4,8.99,wrap?green:oak,wrap);parcel(p,5.13,8.99,-4,9,8,wrap?scarlet:card,wrap);
   parcel(p,5,0,4.3,9.5,5,wrap?indigo:card,wrap);parcel(p,-4.29,0,4,8.12,3.72,wrap?scarlet:wood,wrap);
   if(!wrap)web(p,2,12,.51,7.4)
 }
 function jar(p,x,y,z,c,bug=false){
   let q=group(p,x,y,z);tube(q,0,2.28,0,1.88,4.54,c,1,10);tube(q,0,4.78,0,1.53,.62,brass,1.08,10);
   tube(q,0,.29,0,1.94,.36,petrol,1,10);
   B(q,-.91,2.87,1.69,.21,2.13,.18,ivory);
   if(!bug){B(q,.35,2,1.83,1.93,1.41,.17,bone);disk(q,.35,2,1.97,.45,.13,scarlet,7)}
   else for(let s of side)disk(q,.31+s*.47,2.1,1.85,.25,.19,i%2?lemon:lamp);
   hit(p,x,y+2.51,z,3.17,5.02,3.17)
 }
 function rack(p,type=0){
   for(let s of side)for(let a of side)block(p,s*10.82,11.5,-2+a*3.85,.69,23,.73,metal);
   for(let j=0;j<4;j++){
     let y=1+j*7;block(p,0,y,-2,22.82,.82,8.67,type===1?wood:slate);
     B(p,0,y,-2+4.39,21.21,.33,.14,brass);
     if(j===3)break;
     if(type){
       const colors=type===1?[berry,oxide,copper,moss,green]:[green,denim,mint,grape,petrol];
       for(let k=-2;k<=2;k++)if((i+j*7+k+4)%5)jar(p,k*4.02,y+.41,-1+(k%2),colors[Math.floor(rand()*5)],type===2)
     }else{
       for(let k=-1;k<=1;k++)if(k||j!==1)parcel(p,6.8*k,y+.41,-2,6.19,4.1+rand()*1.72,rand()>.55?oak:card)
     }
   }
   web(p,5,19,2.59,8.9);web(p,-8,10,2.53,4.2);
   parcel(p,-6,0,7,7,3.4,type?wood:petrol);parcel(p,2,0,7,6.5,6.29,card)
 }
 function crate(p,harvest=false){
   block(p,0,3.4,0,19.5,6.8,12.31,bark);
   for(let s of side){
     for(let x of side)B(p,s*9.22,3.7,x*6.04,1.4,7.43,1.15,harvest?oak:slate);
     for(let j=0;j<3;j++){B(p,0,1.29+j*2.38,6.4*s,20,1.98,.41,wood);B(p,9.84*s,1.29+j*2.38,0,.31,1.98,12.4,oak)}
   }
   for(let j=0;j<4;j++)for(let k=-1;k<=1;k++){
      let x=-6.94+4.6*j,z=3.65*k,y=6.7+rand()*.64;
      E(p,x,y,z,2.55,harvest?2.79:2.07,2.17,harvest?[copper,brass,scarlet][(j+k+2)%3]:[shade,ink,metal][(k+4*j+1)%3]).rotation.z=rand()*.95;
      if(harvest){
        tube(p,x,y+2.44,z,.27,1.69,bark,1,5);E(p,x-.44,y+3.09,z,.96,.35,.54,moss).rotation.z=-.4
      }
   }
   hit(p,0,7.83,0,18.4,2.13,10.6);B(p,0,4.09,6.77,7.13,3.4,.34,card);
   if(harvest)sign(p,0,4.11,7.04,'JUNE’S PATCH',6.82,2.83,green);
   else warn(p,0,4.04,7.02,6.45);
   parcel(p,3.8,0,9.88,5,3.94,oak)
 }
 function cryo(p,c,kind=0){
   let glow=kind===1?ice:kind===2?lemon:aqua;
   tube(p,0,2,0,8,4,metal);tube(p,0,3,0,8.29,.31,glow);
   if(!tankGlass10.has(c))tankGlass10.set(c,new T.MeshPhongMaterial({color:[0x69ffd9,0x60d5ff,0xc7ee92][kind],opacity:.19,shininess:66,specular:0xaaffff,transparent:true,depthWrite:false,side:T.DoubleSide}));
   tube(p,0,12,0,6.89,15.67,tankGlass10.get(c),1,28);
   for(let y of [5.4,18.84])tube(p,0,y,0,6.98,.26,glow,1,28);
   for(let n=0;n<7;n++){
     let a=(n+1)*P/4;tube(p,6.6*S(a),12,6.6*C(a),.58,16,metal,1,6)
   }
   for(let y of [4.8,19.36])tube(p,0,y,0,7.47,.98,tin);
   tube(p,0,21,0,7.54,2.67,slate);tube(p,0,23,0,4.25,2.88,petrol);
   tube(p,0,24.68,0,2.49,1.18,copper);tube(p,0,25.54,0,1.82,.8,glow);
   hit(p,0,2,0,14.31,4,14.31);hit(p,0,13.17,0,12.1,18.34,12.1);hit(p,0,23.59,0,7.4,2.81,7.4);hit(p,0,25.46,0,4,1.11,4);
   for(let n=0;n<16;n++){
     let x=rand()*9-4.5;E(p,x,5.8+rand()*12,Math.sqrt(47.6-x*x),.18,.28,.17,n%2?glow:mint)
   }
   vessel11(p,[0x69ffd9,0x60d5ff,0xc7ee92][kind]);
   suspended10(4,x,y+scale*12,z,scale,[7,6,4][kind],angle);
   for(let y of [6.31,13])B(p,-3.76,y,5.99,.23,y<7?1.78:7.31,.28,glow);
   warn(p,0,1.55,8.04,7.5)
 }
 function workbench(p,mend=false){
   for(let s of side)for(let a of side)block(p,s*9.55,5.82,a*4.81,1.31,11.64,1.31,bark);
   block(p,0,11.63,0,22.97,1.35,12.13,oak);block(p,0,19,-5.69,22.6,13.65,.77,wood);
   for(let j=0;j<5;j++)B(p,0,13.9+j*2.56,-5.22,22.66,.16,.18,card);
   for(let j=0;j<6;j++){
     let x=-8.81+3.49*j,y=19.54+rand()*2;
     if(!mend){
       B(p,x,y-2.5,-4.91,.64,4.9,.51,j%2?scarlet:ink);
       if(j%2===0)B(p,x+.26,y,-4.98,2.76,1.71,1.31,tin);
       else{E(p,x,y,-4.72,1.16,1.31,.44,slate);B(p,x,y+.72,-4.18,1.39,1.44,.76,wood)}
     }else{
       let color=[scarlet,berry,mint,ivory,indigo,brass][j];
       for(let y0 of [y-2,y+2])tube(p,x,y0,-3.75,1.58,.35,card);
       tube(p,x,y,-3.75,1.24,3.96,color);
       for(let k=0;k<3;k++)tube(p,x,y+k*.74-.8,-3.75,1.32,.12,bone)
     }
   }
   for(let s of side){
     B(p,s*9.55,5.92,5.56,1.12,10.87,.19,wood);
     for(let h of [1,9.24])disk(p,s*9.55,h,5.72,.33,.23,tin,6);
     B(p,s*5.09,9.98,4.94,8.08,1.84,1.48,bark);
     B(p,s*5.09,9.96,5.87,7.74,1.58,.44,wood);
     B(p,s*5.09,9.96,6.2,2.16,.48,.34,brass)
   }
   if(mend){
     block(p,0,12.79,1,16,.96,7,bone);
     E(p,-3,15,1,3.35,2.44,2.6,card);E(p,2.72,14.71,1,3.6,2.13,2.43,oxide);
     hit(p,-.31,15.14,1,11.68,3.66,3.97);
     for(let s of side){
       E(p,-3+2.29*s,16.78,1,1.15,1.21,.91,card);
       E(p,4.97,14.41,1+2.31*s,1.77,1.36,1.25,oak);
       B(p,-3+1.17*s,15.47,3.39,.79,.25,.29,ink).rotation.z=s*.66
     }
     disk(p,-4.12,15.45,3.31,.46,.26,shade,8);E(p,-3,14.45,3.48,.98,.92,.61,bone);E(p,-3,14.93,4,.48,.31,.33,ink);
     B(p,2.4,15,1,2.27,3.41,4.97,ivory);B(p,2.34,15.22,3.51,.4,1.91,.12,scarlet);B(p,2.35,15.23,3.57,1.56,.4,.1,scarlet)
   }else{
     B(p,-2,12.44,.88,10.43,.18,7.82,denim).rotation.y=.1;
     for(let j=0;j<4;j++)B(p,-3,12.56,.41+j*.86,4.8-j*.68,.05,.17,ivory);
     B(p,6.5,13.42,2.6,5,2.23,4,scarlet);hit(p,6.5,13.42,2.6,5,2.23,4);
     hoop(p,6.56,14.7,2.58,1.39,ink);
     for(let j=0;j<4;j++)tube(p,7.83+j%2*1.77,12.7,-1+2*Math.floor(j/2),.57,.83,tin,1,6)
   }
   parcel(p,-5.64,0,6.9,5.86,4.75,denim);parcel(p,1,0,7.19,6.5,8.21,card);
   web(p,7.36,23,-3.6,7)
 }
 function reel(p,x,y,z,r,c){
   disk(p,x,y,z,r,.62,c,16);disk(p,x,y,z+.45,r*.18,.57,ink,9);
   for(let j=0;j<6;j++)disk(p,x+.63*r*S(j*P/3),y+.63*r*C(j*P/3),z+.36,.22*r,.12,shade,7)
 }
 function projector(p){
   block(p,0,4,0,18,8.03,8,wood);for(let j=0;j<3;j++){
     B(p,0,1.58+j*2.41,4.14,17,2.09,.35,oak);B(p,0,1.68+j*2.41,4.45,3.18,.38,.34,brass)
   }
   block(p,-.3,11.7,-.51,12.16,7.53,6.47,petrol);B(p,0,15.33,-.51,12.65,.81,6.87,metal);
   for(let s of side){
     reel(p,s*4.92,19.41,1.33,4.46,pewter);hit(p,s*4.92,19.85,1.34,7.52,8,.79);
     rod(p,s*4.91,19.41,1,s*3,15,0,.37,ink)
   }
   disk(p,2.21,11.84,4.2,2.17,3,shade);disk(p,2.21,11.84,5.86,2.45,.66,brass);disk(p,2.21,11.84,6.3,2,.26,lamp);
   B(p,-3.52,11.4,2.79,2.66,4.61,.33,ink);for(let j=0;j<4;j++)B(p,-3.49,10.11+j*.92,3.01,2.16,.36,.18,slate);
   web(p,-5,16,2.54,6.6)
 }
 function film(p){
   for(let s of side){
     block(p,s*10,10,-1,.78,20,.86,slate);
     block(p,s*10,.46,-1,1.65,.92,10,ink)
   }
   block(p,0,13.6,-1,21.04,14.11,.56,ink);
   for(let y of [6.18,21.19])B(p,0,y,-1,22.67,.85,1.15,bone);
   // Faded Super 8 still. Rowan and June by the lake. The second print shows the same campsite at night.
   const q=group(p,0,13.71,-.56),dusk=i===23;
   B(q,0,0,0,19.66,12.8,.24,dusk?indigo:mat(0xffad6d,true));disk(q,-4.45,2.67,.2,2.33,.08,dusk?ice:lamp);
   if(dusk){
     disk(q,-3.55,3.22,.284,2.06,.05,indigo);
     for(let n=0;n<18;n++)B(q,rand()*10-1,rand()*4.1+1.74,.22,.16,.14,.07,ice)
   }
   const mountain=kit.mountain??=new T.ConeGeometry(1,1,4,1,false);
   for(let j=-2;j<=2;j++){
      let h=5.1+1.52*S(j*2.3+2.45),w=j===-2||j===2?3.69:5.7;
      form(q,mountain,3*j,-2.82+h*.5,.34+.052*j,w,h,.11,j%2?grape:dusk?shade:berry);
   }
   B(q,0,-3.86,.61,19.66,5.07,.15,dusk?petrol:denim);
   for(let j=0;j<6;j++)B(q,-5+2*rand(),-1.71-.51*j,.72,rand()*2.8+1,.13,.09,dusk?tin:book);
   B(q,2,-5.69,.79,13.47,1.26,.11,shade);
   // The child is holding Rowan's hand.
   function line(x,y,a,b,r=.19,k=ink){rod(q,x,y,1,a,b,1,r,k)}
   for(let j=0;j<2;j++){
     let x=j?4:.4,h=j?.66:1;
     E(q,x,-5+7.36*h,1,.91*h,1.07*h,.2,ink);
     B(q,x,-5+4.45*h,1,1.49*h,3.98*h,.22,ink);
     for(let s of side){
       line(x+s*.33*h,-5+2.75*h,x+s*.61*h,-5.25,.29*h);
       if(j)E(q,x+s*.91*h,-5+7.4*h,1,.43*h,.55*h,.22,ink)
     }
   }
   B(q,.59,2.97,1.21,2.37,.34,.12,ink);
   line(1,1.03,2.42,-1.1,.27);line(2.42,-1.1,3.74,-.97,.21);line(-.18,.87,-1.22,-1.37,.28);
   line(4.19,-1.04,5.56,.43,.21);line(5.56,.43,7.06,3.8,.035,ivory);
   B(q,7.17,4.39,1.1,1.87,1.87,.11,dusk?lamp:scarlet).rotation.z=P/4;
   sign(p,0,7.37,.78,dusk?'LAST NIGHT AT CAMP':'JUNE BY THE LAKE',16.6,1.4,bark)
 }
 function bumper(p,skin){
   let c=skin?berry:petrol,edge=skin?violet:aqua;
   for(let s of side)for(let t of side)block(p,s*5.63,4,t*7.2,1.19,8,1.19,metal);
   block(p,0,9.83,0,13.7,5.05,17.64,c);block(p,0,18.1,-8,14.35,14.35,3.81,c);
   B(p,0,18.81,-6,13.47,11.46,.47,ink);B(p,0,22.49,-5.62,13,3.11,.41,skin?grape:denim);
   sign(p,0,22.32,-5.22,skin?'MOON TILT':'JET CAT',12,2.46,skin?grape:denim);
   B(p,0,17.71,-5.54,11.45,.49,.11,edge);for(let j=0;j<5;j++)disk(p,-4.39+2.18*j,19.19,-5.5,.71,.27,j===i%5?edge:berry);
   for(let j=0;j<6;j++)B(p,-4.44+j*1.81,15.54,-5.64,1.34,1.71,.31,j%2?ink:lamp);
   B(p,0,12.38,1.41,12.72,.23,14.3,ink);
   for(let s of side){
     B(p,6.26*s,12.66,1.48,.42,.71,14.86,brass);
     B(p,s*2.34,12.91,5.44,4.11,.6,.97,ivory).rotation.y=s*.49;
     tube(p,3.62*s,12.94,-2.87,1.56,.89,scarlet);tube(p,3.62*s,13.51,-2.87,1.49,.3,edge);
     B(p,s*6.45,7.89,1.36,.99,.67,15,shade)
   }
   E(p,4,13.07,2,.67,.67,.67,tin);B(p,0,10.21,9,5.46,3.31,.48,ink);
   for(let s of side){B(p,s,10.42,9.39,1.04,1.99,.31,ember);B(p,s,10.42,9.61,.24,1.34,.19,ink)}
   for(let s of side){
    B(p,s*6.45,18.7,-5.72,.26,11.2,.46,edge);
    B(p,s*4.35,10.42,8.85,.36,4.46,.43,edge)
   }
   for(let j=-3;j<=3;j++)B(p,j*1.54,22.42,-5.33,1.07,1+.95*S(j+i)**2,.31,j%2?edge:lamp).rotation.z=j*.129;
   web(p,3,21,-4.84,8.2)
 }
 function racer(p){
   // The racers still have their wind-up keys.
   for(let j=-3;j<=3;j++)for(let k=0;k<2;k++)B(p,j*3,.076,7.97+k*1.76,3,.15,1.76,(j+k)%2?ivory:ink);
   block(p,0,4.36,-1,20,5.1,8.78,scarlet);
   for(let j of side){
     B(p,0,4.32+j*1.46,3.41,19.23,.37,.16,ivory);
     for(let k of side){
       let x=k*6.41,z=-1+j*4.36;
       disk(p,x,3.44,z,3.41,2.31,ink);disk(p,x,3.44,z+j*1.17,2.25,.3,bone);disk(p,x,3.44,z+j*1.41,1.4,.43,brass);
       hit(p,x,3.39,z,5.84,6.78,2.17)
     }
     hoop(p,-5.3+1.56*j,11.81,0,1.52,brass)
   }
   B(p,-5.27,8.83,0,.52,5.8,.5,brass);
   block(p,1.72,8.42,-1,6.76,3.16,7.52,petrol);B(p,1.67,10.16,-1,7.46,.35,7.9,scarlet);
   disk(p,0,4.47,3.53,1.98,.23,bone);B(p,0,4.42,3.69,.63,2.64,.06,ink);
   E(p,10,4.62,-2.77,.52,1.12,1.12,lamp);E(p,10,4.62,1.02,.52,1.12,1.12,lamp)
 }
 function webBed(p,eggs=false){
   for(let s of side){
     block(p,s*9,12,-2,1.67,24,2,wood);
     B(p,s*9,20.69,-2,2.29,1.74,2.29,pewter)
   }
   block(p,0,22.71,-2,20.8,1.66,2.09,bark);
   for(let j=-1;j<=1;j++){
     let x=5.11*j,y=11+2*S(j*1.97+i);
     rod(p,x,y,0,x,22.24,-2,.086,ivory);E(p,x,y,0,2.34,5.1,2.45,pewter);hit(p,x,y,0,3.91,9.67,4.05);
     for(let k=-2;k<=2;k++)E(p,x,y+1.24*k,0,2.67-.13*k*k,1.47,2.67-.13*k*k,k%2?bone:ivory).rotation.z=k%2?.18:-.31;
     if(!eggs&&j===0){
       E(p,x,y+1.01,2.21,1.81,1.18,.38,shade);
       for(let s of side)E(p,x+s*.65,y+1.1,2.57,.26,.36,.1,lamp)
     }
   }
   for(let j=0;j<2;j++)web(p,j?7:-5,18-j*4,3.2,10-j*2);
   for(let n=0;n<5;n++){
     let x=3.3*n-6.47,z=5.91+rand()*3,r=1.46+.44*rand();
     E(p,x,r,z,r,r*1.32,r,bone);hit(p,x,r,z,r*1.78,r*2.29,r*1.78)
   }
 }
 function holiday(p){
   tube(p,0,1.53,0,3.29,3.1,bark,.87);hit(p,0,1.5,0,6,3,6);
   for(let j=0;j<4;j++){
     let r=9.64-1.94*j,y=j*4.69+5.38;
     tube(p,0,y,0,.73,8.83,j%2?green:petrol,r/.73,11);hit(p,0,y-.43,0,r*1.3,5,r*1.31);
     for(let k=0;k<10;k++)E(p,(r*.87)*S(k*.628+j),y-2.94,(r*.87)*C(k*.628+j),.66,.66,.66,[scarlet,lamp,ice,berry,brass][(k+j*2)%5])
   }
   for(let j=-1;j<=1;j++)B(p,0,24.34,0,.67,5.66,.88,lamp).rotation.z=j*P/3;
   parcel(p,6.3,0,8,6,4.78,scarlet,true);parcel(p,-5.4,0,8,6.76,5,indigo,true)
 }
 function camp(p){
   block(p,0,.52,-2,21,1.07,16,bark);
   for(let s of side){
     B(p,s*4.64,6.89,-2,1.12,15.95,15.86,green).rotation.z=s*.65;
     rod(p,s*9.55,.68,6,0,13.58,6,.22,book);
     rod(p,s*11.53,.05,9.16,s*6.22,6.01,3,.13,card);
     for(let n=0;n<5;n++)hit(p,s*(1+2*n),12.14-n*2.51,-2,2,2.32,15.39)
   }
   B(p,0,13.22,-2,.6,.62,16.1,book);
   for(let j=0;j<10;j++)B(p,0,1.5+j*1.08,-9.49,16.84-1.51*j,1.08,.32,bark);
   hit(p,0,6.5,-9.55,10.2,10.3,.37);
   for(let s of side){
     E(p,3.62*s,1.67,1.24,2.79,.77,4.5,s===1?denim:berry);
     hit(p,3.62*s,1.69,1.24,4.56,1.23,7.75)
   }
   tube(p,-8.7,1.96,9,1.42,3.86,lamp);tube(p,-8.7,.45,9,1.69,.91,petrol);tube(p,-8.7,3.86,9,1.87,.76,petrol);
   hit(p,-8.7,2.19,9,2.9,4.38,2.9);hoop(p,-8.7,4.42,9,1.06,ink)
 }
 function cases(p){
    for(let j=0;j<3;j++){
      let x=j%2?1:-1,y=2.34+j*4.72,w=19-j*3,z=.5-j;
      block(p,x,y,z,w,4.68,9,[wood,denim,berry][j]);
      B(p,x,y+.55,z,w+.15,.31,9.09,bark);
      for(let s of side){
        B(p,x+s*w*.29,y,z,.72,4.87,9.32,bark);B(p,x+s*w*.29,y+.46,z+4.86,1.43,1.54,.54,brass);
        B(p,x+s*1.8,y+.11,z+5,1.1,.77,1.18,brass)
      }
      B(p,x,y+.15,z+5.63,4.19,.88,.56,bark)
    }
    sign(p,-1,11.69,3.13,'SUMMER CAMP',5.82,1.44,green);parcel(p,-5,0,9,6.74,4.5,card)
 }
 function clock(p){
   block(p,0,12,0,9.56,24,6.6,wood);block(p,0,1.01,0,12,2,8,bark);block(p,0,24,0,11.41,1.75,8,bark);
   B(p,0,9,3.51,6.71,12,.6,ink);disk(p,0,19.68,3.68,4.31,1,brass,24);
   disk(p,0,19.68,4.24,3.71,.28,bone,24);
   for(let j=0;j<12;j++)B(p,3.14*S(j*P/6),19.68+3.14*C(j*P/6),4.45,.21,.67,.11,bark).rotation.z=-j*P/6;
   for(let a of [-1.03,1.03])rod(p,0,19.68,4.54,2.66*S(a),19.68+2.66*C(a),4.54,.18,shade);
   B(p,.67,10.43,3.86,.37,9.03,.28,brass).rotation.z=.136;
   disk(p,1.19,6.11,3.91,1.72,.39,brass);
   for(let s of side)tube(p,s*4.53,25.7,0,.82,2.67,brass);
   web(p,-1.66,13,4.54,6)
 }
 function cans(p){drum(p,-5,0,-5,10,oxide);drum(p,4,0,-4,6,denim);drum(p,-4,0,4,8,petrol);parcel(p,5,0,5,7,3.54,card)}
 const attic=p=>rack(p,0),pickles=p=>rack(p,1),jars=p=>rack(p,2),scope=p=>panel(p,true),wires=p=>panel(p),dry=p=>manifold(p),flow=p=>manifold(p,true),heater=p=>boiler(p,oxide),steam=p=>boiler(p,petrol),motor=p=>pump(p,true),piston=p=>pump(p),labA=p=>cryo(p,0x1a685b),labB=p=>cryo(p,0x136585,1),labC=p=>cryo(p,0x4a7125,2),gifts=p=>boxes(p,true),parcels=p=>boxes(p),fix=p=>workbench(p,true),tools=p=>workbench(p),ore=p=>crate(p),roots=p=>crate(p,true),jet=p=>bumper(p),tilt=p=>bumper(p,true),sacks=p=>webBed(p),eggs=p=>webBed(p,true);
 const o=group(g,x,y,z);o.rotation.y=angle;o.scale.setScalar(scale);
 const stock={attic,pickles,jars,scope,wires,dry,flow,heater,steam,motor,piston,labA,labB,labC,gifts,parcels,fix,tools,ore,roots,jet,tilt,sacks,eggs,holiday,boxes,rack,projector,film,webBed,camp,clock,cases,cans,racer,bumper,workbench,manifold,pump,crate};
 stock[name](o);return o
}

// The boiler knight, the mender and the thread queen own distinct arenas.
// Geometry is shared by every copy of a species. Only moving parts get a pivot.
const bugs=[];
const {initBugs,awaken10,stepBugs,sleepBugs,restartBugs,bossHere,hitBug}=(()=>{
 const dark=0x241939,coal=0x12213b,iron=0x43627c,cog=0xd28941,brass=0xffc251,
       ivory=0xffeac1,berry=0xe54878,plum=0x583363,slate=0x394665,foam=0x9cead6,
       red=0xff4b38,arc=0x69fff0,sunlit=0xffdf76,flame=0xff7028,pink=0xff6fc4;
 const memo=new Map(),templates=new Map();
 const lit=c=>{if(!memo.has(c))memo.set(c,flat(c));return memo.get(c)};
 const empty=()=>new T.Group(),at=(p,v)=>{p.position.copy(v);return p};
 function ell(g,x,y,z,w,h,d,c,n=12){
  const m=mesh(g,new T.SphereGeometry(1,n,max(5,n/2|0)),c,x,y,z);
  m.scale.set(w,h,d);return m
 }
 function rod(g,a,b,r,c,t=r,n=8){
  let dir=V(...b).sub(V(...a)),m=cyl(g,...V(...a).addScaledVector(dir,.5).toArray(),t,dir.length(),c,n,r);
  m.quaternion.setFromUnitVectors(up,dir.normalize());return m
 }
 function trim(g,x,y,z,r,t,c,flatOnFloor=false){
  let m=mesh(g,new T.TorusGeometry(r,t,5,22),c,x,y,z);
  if(flatOnFloor)m.rotation.x=pi/2;return m
 }
 function add(g,sketch,name,x=0,y=0,z=0){
  let m=batch(sketch);m.name=name;m.position.set(x,y,z);g.add(m);return m
 }
 function trims(g,x,y,z,n,d,c,r=.074){
  for(let j=0;j<n;j++){let a=tau*j/n;ell(g,x+sin(a)*d,y+cos(a)*d,z,r,r,r,c,8)}
 }
 function rhombus(g,x,y,z,w,h,d,c){
  let m=mesh(g,new T.OctahedronGeometry(1,0),c,x,y,z);m.scale.set(w,h,d);return m
 }
 function build(type,big){
  const model=empty(),g=empty(),limbs=[empty(),empty()];
  if(type===0){
   // His armored back is a riveted pressure boiler, complete with a dial.
   const back=big?0x245268:0x22878d,shell=big?0xd36025:0x56bd9a;
   ell(g,0,2.42,-.31,3.09,2.08,3.15,dark,16);
   ell(g,0,3.25,-.73,3.21,2.26,3.44,back,16);
   for(let s of [-1,1]){
    ell(g,s*1.58,3.09,-1,1.65,2.02,3.25,shell,16).rotation.z=-s*.23;
    for(let j=0;j<4;j++){
     let u=-2.94+1.03*j;
     ell(g,s*(2.8-.25*abs(j-2)),3.9,u,.16,.16,.16,big?brass:dark,7)
    }
    ell(g,s*1.42,2.9,1.12,1.31,1.45,1.08,cog).rotation.z=-s*.2
   }
   ell(g,0,2.49,2.18,2.62,1.86,1.66,coal,16);
   ell(g,0,3.18,2.38,2.51,1.37,1.43,back,16);
   for(let s of [-1,1]){
    let frame=ell(g,s*1.14,2.88,3.55,.86,.72,.32,dark);frame.rotation.z=s*.35;
    ell(g,s*1.1,2.87,3.74,.59,.43,.26,lit(big?0xff8a2b:0xbef296)).rotation.z=s*.39;
    ell(g,s*.92,2.88,3.95,.152,.297,.073,lit(0xffffbf),8);
    ell(g,s*1.18,3.33,3.78,.98,.19,.29,big?brass:back).rotation.z=s*.4;
    rod(g,[s*1.47,1.73,3.23],[s*1.62,1.1,4.28],.49,big?cog:ivory,.29);
    rod(g,[s*1.62,1.1,4.28],[s*.82,1.69,4.61],.312,ivory,.036);
    ell(g,s*1.62,1.1,4.28,.302,.302,.302,ivory,8);
    for(let j=0;j<3;j++){
     let h=limbs[(j+(s>0?1:0))%2],z=(j-1)*2.12;
     let start=[s*1.54,1.9,z*.65],knee=[s*(4.12-.46*abs(j-1)),2.24,z],end=[s*(4.58-.39*abs(j-1)),.24,z*1.19];
     rod(h,start,knee,.27,slate,.36);ell(h,...knee,.522,.49,.53,big?cog:back,9);
     rod(h,knee,end,.425,dark,.185);ell(h,...end,.454,.226,.56,shell,8);
     rod(h,[s*(4.19-.46*abs(j-1)),1.9,z*1.027],[s*(4.31-.46*abs(j-1)),1.51,z*1.069],.451,big?brass:back,.39)
    }
   }
   if(big){
    // Twin copper funnels and steam regulators.
    for(let s of [-1,1]){
     for(let [y,r,h,c,b] of [[4.8,.94,.69,brass,.89],[5.32,.71,.71,dark,.83],[5.87,.58,.51,cog,.79],[6.49,.728,.85,coal,.58],[6.91,.88,.29,brass,.91],[7.06,.753,.057,dark,.76],[7.105,.59,.038,lit(flame),.59]])cyl(g,s*1.71,y,-1.47,r,h,c,13,b);
     for(let i=0;i<3;i++)rod(g,[s*2.62,3.37,-2.39+i*1.34],[s*3.09,2.61,-1.97+i*1.34],.14,brass);
     ell(g,1.89*s,2.12,2.91,.41,.48,.33,cog)
    }
    rod(g,[0,3.62,2.34],[0,5.02,2.88],.47,cog,.72);
    for(let [z,r,c] of [[2.75,1.02,dark],[2.9,.972,brass],[3.094,.782,lit(ivory)]]){
     cyl(g,0,5,z,r,.28,c,22).rotation.x=pi/2
    }
    for(let j=-3;j<=3;j++)cube(g,.62*sin(j*.56),5+.62*cos(j*.56),3.246,.067,.17,.038,j>1?red:dark).rotation.z=-j*.56;
    trims(g,0,5,3.06,8,.876,cog);
    const needle=empty();ell(needle,0,0,0,.12,.12,.11,dark,8);rod(needle,[0,0,.03],[0,.61,.03],.084,lit(red),.034);
    add(model,needle,'dial',0,5,3.285);
    for(let k=-2;k<=2;k++)cube(g,k*.224,1.78,3.72,.115,.4+.11*(2-abs(k)),.123,lit(flame));
    ell(g,0,3.25,-3.96,1.24,1.14,.3,brass);
    for(let h of [-.4,.03,.46])cube(g,0,3.19+h,-4.245,1.4,.17,.127,dark)
   }else{
    for(let s of [-1,1]){
     rod(g,[s*.45,3.6,2.53],[s*1.52,5.39,2.81],.12,dark,.095);
     ell(g,s*1.52,5.39,2.81,.29,.29,.29,lit(sunlit),8)
    }
   }
  }else if(type===1){
   // A plush spider with eight eyes, a watchmaker's crown and yarn ankle bands.
   const silk=big?0x9166c7:0x7275af;
   ell(g,0,3.68,-1.5,2.78,2.58,3.34,plum,15);
   ell(g,0,4.14,-1.61,2.73,2.46,3.2,dark,15);
   ell(g,0,4.3,-4.41,1.54,1.49,.51,berry);
   for(let k of [-1,1])rhombus(g,0,4.25+k*.59,-4.93,.62,.79,.11,lit(pink));
   for(let j=0;j<6;j++){
    let a=j*tau/6;
    ell(g,sin(a)*1.99,3.69+cos(a)*1.91,-3.65,.25,.32,.22,silk,8)
   }
   ell(g,0,2.95,1.47,2.51,2.05,2.18,slate,16);
   ell(g,0,3.02,1.9,2.43,2.12,2.03,dark,16);
   for(let s of [-1,1]){
    for(let [j,x,y,z,r] of [[0,.874,3.09,3.77,.807],[1,1.86,3.24,3.12,.435],[2,1.54,4.152,2.846,.316],[3,.562,4.51,3.121,.284]]){
     ell(g,x*s,y,z,r*1.13,r*1.13,r*.78,j?plum:0x171127);
     ell(g,x*s,y,z+.118,r*.86,r*.94,r*.71,lit(j?0xff8baf:0xfc457b));
     if(!j){
      ell(g,x*s,y,z+.55,.355,.438,.205,0x231631);
      ell(g,x*s-.127,y+.24,z+.745,.132,.132,.079,lit(white),8);
      ell(g,x*s+.12,y+.04,z+.76,.068,.068,.062,lit(white),7)
     }
    }
    rod(g,[s*1.08,2.03,3.39],[s*.8,1,3.83],.331,ivory,.035);
    ell(g,s*1.22,1.77,3.13,.56,.452,.548,silk);
    for(let j=0;j<4;j++){
     let side=j<2?-1:1,span=j-1.5,p=limbs[(j+(s>0?1:0))%2],rx=4.78-.45*abs(span),foot=6.54-.65*abs(span);
     let a=[s*1.69,3.02,span*1.19],b=[s*rx,4.69-.63*abs(span),span*2.16],c=[s*foot,.22,span*2.82];
     rod(p,a,b,.42,dark,.317);rod(p,b,c,.401,plum,.084);
     ell(p,...b,.505,.502,.49,silk,8);
     ell(p,...c,.274,.214,.27,dark,8);
     if(big){
      let point=t=>b.map((q,i)=>mix(q,c[i],t));
      rod(p,point(.28),point(.38),.356,berry,.325);
      rod(p,point(.408),point(.52),.321,brass,.291);
      rhombus(p,s*(rx+.414),b[1]+.13,b[2],.155,.329,.262,lit(pink))
     }
    }
   }
   if(big){
    let crown=group(g,0,4.8,1.3);crown.rotation.z=-.095;
    cyl(crown,0,.59,0,1.08,.84,cog,18,1.31);
    trim(crown,0,.392,0,1.34,.206,brass,true);
    trim(crown,0,.863,0,1.2,.134,lit(sunlit),true);
    for(let j=0;j<7;j++){
     let a=j*tau/7,x=sin(a),z=cos(a),h=j===0?2.35:1.91;
     rod(crown,[x,.81,z],[x*1.37,h,z*1.37],.529,brass,.071,5);
     rhombus(crown,x*1.37,h,z*1.37,.229,.328,.229,lit(pink));
    }
    rhombus(crown,0,.65,1.37,.328,.458,.111,berry);
    // Spool-shaped clasp and floss hair.
    for(let s of [-1,1]){
     for(let j=0;j<5;j++)rod(g,[s*(1.91-.1*j),3.4+.344*j,1.85],[s*(2.92-.1*j),3.15+.484*j,1.84],.568,silk,.04);
     ell(g,.541*s,1.64,3.41,.68,.412,.427,berry).rotation.z=s*.38
    }
    ell(g,0,1.65,3.72,.385,.39,.38,brass)
   }
  }else if(type===2){
   // MEND-0. An enamel medical monitor on a jury-rigged air cushion.
   for(let [x,y,z,w,h,d,c,r] of [[0,1.99,-.28,4.14,1.33,3.17,slate,.6],[0,2.71,-.3,4.42,1.16,3.34,foam,.42],[0,4.63,0,6.52,4.57,4.46,0xe3dfc5,.864],[0,4.68,-.05,6.62,2.62,3.87,red,.19],[0,4.66,1.975,5.94,4.06,1.106,slate,.52],[0,4.67,2.25,5.57,3.67,.812,coal,.464],[0,4.67,2.54,5.07,3.2,.44,0x133143,.212]])roundBox(g,x,y,z,w,h,d,c,r);
   for(let s of [-1,1]){
    for(let k=0;k<3;k++)cube(g,2.34*s,3.61+k*.246,2.832,.105,.132,.075,k?lit(arc):lit(red));
    rod(g,[s*2.99,4.61,0],[s*3.76,4.61,0],.837,coal);
    rod(g,[s*3.53,4.61,0],[s*3.79,4.61,0],.632,brass);
    let arm=empty();
    rod(arm,[s*.15,-.16,0],[s*1.68,-1.85,0],.36,slate,.48);
    rod(arm,[s*.33,-.35,0],[s*.712,-.793,0],.48,ivory,.54);
    ell(arm,s*1.81,-1.9,.23,.653,.68,.69,coal);
    rod(arm,[s*1.81,-1.9,.23],[s*1.74,-1.2,2.44],.715,foam,.49);
    rod(arm,[s*1.74,-1.2,2.44],[s*1.74,-1.08,2.84],.66,red);
    for(let u of [-1,1]){
     let a=1.74*s;
     rod(arm,[a+.28*u,-1.04,2.77],[a+.91*u,-.95,3.3],.233,iron,.331,6);
     rod(arm,[a+.91*u,-.95,3.3],[a+.691*u,-.818,4.27],.347,ivory,.198,6);
     rod(arm,[a+.691*u,-.818,4.27],[a+.29*u,-.72,4.48],.207,brass,.034,5)
    }
    add(model,arm,s<0?'armL':'armR',s*3.55,4.635,0);
    for(let j=0;j<5;j++)cube(g,s*2,3.94+j*.402,-2.218,.725,.17,.183,dark);
    cyl(g,1.32*s,1.6,-.2,.95,1.12,iron,14,.78);
    cyl(g,1.32*s,1.061,-.2,.64,.236,lit(arc),12,.611)
   }
   for(let n of [-1,1])cube(g,0,4.65,-2.251,n===-1?.706:2.112,n===-1?2.112:.706,.123,red);
   for(let i=0;i<5;i++)cube(g,i*.489-.978,2.54,1.461,.337,.34,.229,i<3?lit(arc):lit(red));
   cyl(g,0,7.13,0,.93,.45,slate);
   cyl(g,0,7.591,0,.64,.697,lit(red),16,.77);ell(g,0,7.93,0,.65,.427,.65,lit(0xff7d66));
   let rotor=empty();
   for(let s of [-1,1])cube(rotor,s*1.51,0,0,1.35,.143,.419,lit(arc));
   add(model,rotor,'siren',0,7.26,0);
   let screen=empty();
   for(let s of [-1,1])roundBox(screen,s*1.13,.345,.037,1.271,.545,.137,lit(0xff514a),.056).rotation.z=s*.464;
   for(let j=-2;j<=2;j++)cube(screen,j*.338,-.441-abs(j)*.095,0,.332,.154,.089,lit(arc));
   add(model,screen,'face',0,4.63,2.79)
  }else{
   // An errant moth. Lenticular wings tilt around the thorax.
   ell(g,0,2,0,.61,.56,1.32,plum);
   ell(g,0,2,-.953,.697,.645,.82,lit(0x68e7b9));
   ell(g,0,2.18,.29,.95,.86,.61,ivory);ell(g,0,2.27,.996,.858,.815,.779,coal);
   for(let s of [-1,1]){
    ell(g,s*.368,2.357,1.626,.258,.337,.153,lit(sunlit));
    rod(g,[.304*s,2.778,1.054],[s*.632,3.325,1.132],.059,cog);
    ell(g,s*.674,3.406,1.116,.134,.137,.144,lit(sunlit),8);
    let wing=empty();
    ell(wing,s*1.186,0,.12,1.342,.168,1.004,0x85c2ca).rotation.y=-s*.27;
    ell(wing,s*1.566,.14,0,.592,.086,.583,0x47538e);ell(wing,s*1.581,.218,0,.393,.071,.379,lit(arc));
    ell(wing,s*.912,0,-.884,.788,.195,.743,0xa187d5);
    add(model,wing,s<0?'armL':'armR',s*.348,2.32,-.12)
   }
  }
  add(model,g,'trunk');
  if(type<2)limbs.forEach((part,j)=>add(model,part,'stride'+j));
  model.traverse(m=>{if(m.isMesh)m.receiveShadow=false});
  return model
 }
 const warnings=[0xff9934,0xff75c0,0x62faff,0x97ffc8,0xf65e92,0x5afad2,0xff9a47,0xe28eff,0xff6683];
 const minions=['Boiler mite','Lint spider','','Glow moth','Spoolie','Flutter tape'];
 const bossNames=['Sir Sizzle','Madam Spindle','MEND-0','','','','Thimble','Hush','The Keeper'];
 const rules=['Sidestep his charge, jump over steam rings!','Escape the web before she drops!','Get out of the bright lines!','','','','Watch the paws. Dodge the double pounce!','Jump the sound waves!','Run out of the clock hands!'];
 let engaged=null,lastCell=-1;
 function bossHere(){return underMode===1&&engaged?.alive&&engaged.i===cellarCell(player)?engaged:null}
 function reset(b,full){
  b.pos.copy(b.home);b.root.visible=false;b.turn=b.i*.36;
  b.clock=0;b.wince=0;b.cycle=0;b.awake=false;b.nextSense=0;b.sees=false;b.mode='wander';
  b.freeze=b.trap=b.stun=b.float=b.hop=b.lag=b.storedPower=0;
  releaseStatus(b);
  b.knock.set(0,0,0);b.cd=1.5+b.seed%1.2;b.aim.set(0,0,1);
  if(full){b.alive=true;b.hp=b.maxHP;b.rage=false}
  paintPose(b,0,0)
 }
 function spawn(i,type,major,dx,dz){
  const code=type+(major?10:0),seed=(bugs.length+3)*5.739;
  if(!templates.has(code))templates.set(code,type>=4?newborn10(type):build(type,major));
  let obj=templates.get(code).clone(),root=group(scene),body=group(root),size=major?(type===1?1.09:1):(type===3?.756:type===0?.364:.326);
  if(type>=4)size=type===8?1.15:1;
  obj.scale.setScalar(size);body.add(obj);
  let home=C8(i,dx,0,dz);
  let hp=major?[53,48,59,0,0,0,60,58,89][type]:type===4?4:type===5?3:type===0?3:2;
  let b={i,type,seed,root,body,obj,home,pos:root.position,center:home.clone(),boss:major,maxHP:hp,
         r:major?[3.61,3.764,3.835,0,0,0,4.35,4.86,6.71][type]:type===3?.997:1.23,
         h:major?[6.10,6.553,8.784,0,0,0,10.3,10.48,14.41][type]:type===3?3.559:type>3?2.55:2.15,
         name:major?bossNames[type]:minions[type],color:warnings[type],knock:V(),goal:V(),aim:V(),seen:false,
         origin:C8(i),pace:seed,materials:[],parts:{}};
  b.mass=type===8?7.43:b.boss?(type===2?5.5:type===1?5.65:4.48):type===3?1.21:1.43;
  let shade=mesh(root,flatGeo,shadowMat,0,.085,0);
  shade.rotation.x=-pi/2;shade.scale.setScalar(b.mass*3.43);shade.renderOrder=2;
  for(let node of obj.children)b.parts[node.name]=node;
  obj.traverse(m=>{if(m.isMesh){m.material=m.material.clone();b.materials.push(m.material)}});
  bugs.push(b);reset(b,true);
  if(major&&stats['boss'+i]){b.alive=false;b.hp=0}
 }
 function initBugs(){
  if(bugs.length)return;
  for(let i of [0,4,24])spawn(i,i===0?0:i===24?1:2,true,0,0);
  for(let [i,spots] of [
    [0,[[3,10,46],[0,-23,27]]],[4,[[3,38,-11],[0,2,48]]],[24,[[1,-24,17],[1,28,-27],[3,11,-42]]],
    [17,[[3,22,-42],[0,14,23],[1,3,11]]],[21,[[0,-9,13],[1,31,5],[3,-21,5],[0,0,-24]]],
    [10,[[3,18,2],[0,-17,-6]]],[12,[[3,-65,-51],[3,48,99],[0,88,-50],[1,28,-71],[1,-71,69]]]
  ])for(let [k,x,z] of spots)spawn(i,k,false,x,z)
 }
 function awaken10(){
  if(bugs.some(b=>b.i>=25))return;
  spawn(26,7,true,0,0);spawn(27,6,true,0,1);spawn(28,8,true,0,-4);
  for(let [i,k,x,z] of [[25,4,-37,15],[25,5,41,3],[25,4,25,-24],[25,5,-24,-29],[26,4,34,-17],[26,5,-35,27],[27,5,-16,-38],[27,4,31,21],[28,5,-44,-16],[28,5,45,17],[29,4,-41,11],[29,4,32,36]])spawn(i,k,false,x,z);
  for(let b of bugs)if(b.i>=25){b.state=0;b.isBug=true}

 }
 function sleepBugs(){
  clearAttacks();engaged=null;lastCell=-1;
  for(let b of bugs)if(b.alive)reset(b,false)
 }
 function restartBugs(){
  initBugs();sleepBugs();for(let b of bugs)reset(b,true)
 }
 function lift(b){
  return b.type===8?2.1+.91*sin(time*1.9):b.type===7?1.49+.73*sin(time*2.3):b.type===5?.72+.48*sin(time*3.25+b.seed):b.type===3?1.09+.46*sin(time*2.41+b.seed):b.type===2?.586+.43*sin(time*2.051):0
 }
 function paintPose(b,speed,t){
  const {parts:p,boss:big,type:k}=b;
  let pain=clamp(b.wince/.15,0,1),wind=b.mode==='tell'?1-b.clock/b.span:0;
  let stride=clamp(speed*.16,.11,1),frozen=b.freeze>0;
  if(!frozen)b.pace+=t*(k===3?15:3+stride*(big?7:13));
  const a=b.pace,s=sin(a),c=cos(a),swell=sin(a*.59);
  b.body.rotation.y=b.turn;
  b.body.position.y=lift(b)+b.hop+(b.float>0?1.89*sin(pi*clamp(b.float/1.25,0,1)):0);
  b.center.copy(b.pos);b.center.y+=b.body.position.y+(k===3?1.58:b.h*.493);
  b.obj.rotation.z=.023*s*stride+pain*.107;
  let blink=1;
  if(!frozen)blink=1-.84*max(0,(sin(a*.357)-.972)/.028);
  if(k>=4){
   twitch10(k,p,a*.69,wind);
   if(k===6||k===4)b.obj.position.y=abs(s)*.31*stride;
   if(k===8)b.obj.rotation.x=-.051+.075*swell-wind*.21;
   if(k===6&&wind>0)b.obj.scale.y=1-.21*wind;else if(k===6)b.obj.scale.y=1
  }else if(k<2){
   let p0=p.stride0,p1=p.stride1,liftFeet=sin(a)*stride*.386;
   p0.position.y=max(0,liftFeet);p1.position.y=max(0,-liftFeet);
   p0.position.z=c*stride*.48;p1.position.z=-p0.position.z;
   p.trunk.rotation.y=s*stride*.036;
   let bounce=.078*swell+.175*abs(s)*stride-.399*wind;
   p.trunk.position.y=bounce;
   if(p.dial){
    p.dial.rotation.z=1.03-1.5*(1-b.hp/b.maxHP)-wind+.29*swell;
    p.dial.position.y=5+bounce
   }
  }else if(k===2){
   p.armL.rotation.x=.167*s-.43*wind;p.armR.rotation.x=-.167*s-.43*wind;
   p.armL.rotation.z=.126*c-.56*wind;p.armR.rotation.z=-.126*c+.56*wind;
   p.face.scale.y=blink;p.siren.rotation.y=6*a;
   b.obj.rotation.x=.044*swell-.12*wind
  }else{
   p.armL.rotation.z=-.36-.71*sin(2*a);p.armR.rotation.z=-p.armL.rotation.z;
   b.obj.rotation.x=.14*c
  }
  for(let m of b.materials){
   if(m.isMeshBasicMaterial)m.color.setScalar(1+(b.rage?.94:.14)+wind*1.54+pain);
   else{
    if(frozen)m.emissive.setHex(0x157fba);
    else if(b.trap>0)m.emissive.setHex(0x781c51);
    else m.emissive.setRGB(.83*pain+.31*wind+(b.rage?.068:0),.68*pain+.04*wind,.47*pain)
   }
  }
 }
 function tethers(b){
  if(b.tethers)return;
  const g=group(b.body),r=b.r;
  rod(g,[-r,4,0],[r,4,0],.085,lit(0xffab68));
  for(let k of [-1,0,1])rod(g,[k*r,4,0],[k*r*.77,1,0],.024,lit(0xffbbec));
  b.tethers=g
 }
 function releaseStatus(b){
  if(b.tethers)b.tethers.visible=b.trap>0;
  if(b.globe)b.globe.visible=b.float>0&&b.trap<=0
 }
 function hitBug(b,amount,dir,kind){
  if(b?.type===8&&!paired10())return false;
  if(!b?.alive||underMode!==1||!Number.isFinite(amount)||amount<=0||cellarCell(player)!==b.i)return false;
  if(b.freeze>0&&kind!==8){amount+=b.boss?1:2;b.freeze=0;spark(b.center,13,0x8cecff,5)}
  // Let the puppet rise and fall before applying the final hit.
  if(!b.boss&&kind==='puppet'&&b.trap<=0){
   b.trap=b.float=1.25;b.storedPower=amount;tethers(b);releaseStatus(b);
   spark(b.center,7,pink,5);return true
  }
  b.hp=max(0,b.hp-amount);b.wince=.15;b.nextSense=0;b.sees=true;
  let shove=kind===14||kind===7?-1:1;
  if(dir&&dir.isVector3&&!b.boss)b.knock.copy(dir).setY(0).multiplyScalar(shove*(kind===4||kind===15?25:9));
  if(b.hp>0){
   spark(b.center,6,b.color,b.boss?11:5);
   if(!b.boss){
    if(kind===8)b.freeze=2.1;
    if(kind===2){
     b.float=1.25;
     if(!b.globe){b.globe=mesh(b.body,orbGeo,bubbleMat,0,b.type===3?1.61:1.04,0);b.globe.scale.setScalar(b.r*1.84)}
    }
    if(kind===12||kind===15)b.stun=.37;
   }else if(kind===8||kind==='puppet')b.lag=.94;
   releaseStatus(b);
   if(b.boss&&!b.rage&&b.hp<=b.maxHP*.5){
    b.rage=true;b.cd=min(b.cd,.64);wave(b.center,b.color,6);sfx('chirp:roar');
    toast(b.name,'Second wind!',2,1.22)
   }
   return true
  }
  b.alive=false;b.root.visible=false;
  if(b===engaged)engaged=null;
  clearAttacks(b);
  wave(b.center,b.color,b.boss?8:2.4);spark(b.center,b.boss?72:17,b.color,b.boss?15:7);
  if(b.boss){ringFX(b.center,6.3,brass);sfx('boom')}else sfx('pop');
  bugWin(b);return true
 }
 // All attack objects use a finite pool. Red lines warn before the machine fires.
 const hazards=[],bins=new Map();
 function makeFx(tag,c){
  let g=empty();
  if(tag==='lane'){
   for(let side of [-1,1])cube(g,side,0,.5,.047,.023,1,lit(c));
   for(let j=0;j<6;j++)for(let side of [-1,1]){
    let x=.56*side,z=(j+.25)/6;
    rod(g,[x,0,z],[0,0,z+.056],.065,lit(c),.048,5)
   }
  }else if(tag==='lock'){
   trim(g,0,0,0,1,.026,lit(c),true);
   trim(g,0,0,0,.87,.023,lit(c),true);
   for(let i=0;i<8;i++){
    let a=i*tau/8;
    rod(g,[.78*sin(a),0,.78*cos(a)],[1.16*sin(a),0,1.16*cos(a)],.041,lit(c),.021,4)
   }
  }else if(tag==='web'){
   for(let i=0;i<9;i++){
    const u=tau*i/9,v=tau*(i+1)/9;
    rod(g,[0,0,0],[sin(u),0,cos(u)],.013,lit(c),.013,4);
    for(let j of [.32,.56,.82,1])rod(g,[j*sin(u),0,j*cos(u)],[j*sin(v),0,j*cos(v)],.014,lit(c),.014,4)
   }
  }else if(tag==='orb'){
   ell(g,0,0,0,.635,.635,.635,lit(c));trim(g,0,0,0,.743,.079,lit(white));
   trim(g,0,0,0,.747,.083,lit(c),true)
  }else if(tag==='pulse'){
   trim(g,0,0,0,1,.018,lit(c),true);trim(g,0,.19,0,.947,.016,lit(white),true)
  }else if(tag==='zap'){
   cyl(g,0,.5,0,1,1,lit(c),7)
  }
  const root=batch(g);root.traverse(m=>{if(m.isMesh)m.receiveShadow=false});return root
 }
 function fx(b,tag,c,origin,duration,step){
  const code=tag+c;
  if(!bins.has(code))bins.set(code,[]);
  let list=bins.get(code),g=list.pop()||makeFx(tag,c);
  g.visible=true;g.rotation.set(0,0,0);g.scale.setScalar(1);at(g,origin);scene.add(g);
  hazards.push({b,g,list,step,duration,age:0});return g
 }
 function removeFx(j){
  let {list,g}=hazards[j];scene.remove(g);list.push(g);hazards.splice(j,1)
 }
 function clearAttacks(owner){
  for(let j=hazards.length-1;j>=0;j--)if(!owner||hazards[j].b===owner)removeFx(j)
 }
 function canHurt(b){
  return !bugGrace&&alarm.mode&&(!decoy||cellarCell(decoy)!==b.i)&&time>smokeUntil&&time>shadowUntil&&cellarCell(player)===b.i
 }
 function hurt(b,from,kind){
  if(canHurt(b)&&clearLine(player.clone().addScaledVector(up,.84),from))bugHurt(from,kind)
 }
 const horizontal=(p,q)=>hypot(q.x-p.x,q.z-p.z);
 function pulse(b,radius){
  const p=b.pos.clone().setY(.29);
  fx(b,'pulse',b.color,p,1.62,(g,t)=>{
   const r=.66+t*radius;
   g.scale.set(r,4,r);
   if(abs(horizontal(player,p)-r)<1.12&&player.y<1.28)hurt(b,p,'steam')
  });
  sfx('boom');spark(p,21,b.color,9)
 }
 function mark(b,p,r,duration){
  const g=fx(b,'lock',b.color,p,duration,(m,t)=>{
   let vis=r*(1+.086*sin(t*11));m.scale.set(vis,1.57,vis);m.rotation.y=t*.85
  });g.scale.set(r,1.57,r);g.position.y=max(.17,p.y)
 }
 function lane(b,d,len,r,delay){
  let m=fx(b,'lane',b.color,b.pos,delay,(g,t)=>{g.visible=t<.5||sin(t*33)>-.31});
  m.position.y=.19;m.scale.set(r,1,len);m.rotation.y=atan2(d.x,d.z)
 }
 function glob(b,target,speed,angle=0){
  let p=b.center.clone(),d=target.clone().sub(p).normalize().applyAxisAngle(up,angle);
  const g=fx(b,'orb',b.color,p,3.9,(m,t,dt)=>{
   let dist=dt*speed;
   if(roomHit(m.position,d,dist+.05)<dist)return false;
   m.position.addScaledVector(d,dist);m.rotation.x+=dt*4.3;m.rotation.y+=dt*6;
   if(m.position.y<.117||cellarCell(m.position)!==b.i)return false;
   let h=m.position.y-player.y;
   if(canHurt(b)&&horizontal(m.position,player)<1.04&&h>-.36&&h<2.1){
    hurt(b,m.position,b.type===1?'web':'spark');spark(m.position,7,b.color);return false
   }
  });
  if(!b.boss)g.scale.setScalar(.64)
 }
 function spiderTrap(b,p,r){
  const spot=p.clone().setY(.211);
  let m=fx(b,'web',0xffaedb,spot,2.85,(g,t)=>{
   g.visible=t<.78||sin(t*46)>.01;
   if(canHurt(b)&&player.y<.741&&horizontal(spot,player)<r*.97){
    hurt(b,spot,'web');spark(spot,7,pink,5);return false
   }
  });
  m.scale.set(r,1,r)
 }
 function weld(b,dir,start,warning){
  let len=roomHit(start,dir,53),m=fx(b,'zap',warning?0xff6075:arc,start,warning?b.span:.328,(g,t)=>{
   if(!warning){
    let dy=player.y-start.y;
    let x=player.x-start.x,z=player.z-start.z,along=x*dir.x+z*dir.z;
    if(dy<.436&&dy>-2.047&&along>-.2&&along<len&&abs(x*dir.z-z*dir.x)<1.12)hurt(b,start,'spark')
   }else g.visible=t<.47||sin(t*30)>-.32
  });
  let rad=warning?.081:.509;
  m.quaternion.setFromUnitVectors(up,dir);m.scale.set(rad,len,rad)
 }
 // A clear path down each aisle lets bugs follow a toy around equipment.
 function allowed(b,x,z){
  const r=b.mass*.91;
  const [l,t,rt,bt]=plan9[b.i];if(x<l+r+1||x>rt-r-1||z<t+r+1||z>bt-r-1)return false;
  const blocked=list=>list.some(o=>o.y2>.49&&o.y1<b.h+.16&&inside(o,x,z,r));
  if(blocked(uNearby(x,z)))return false;
  if(r>1.96)for(const a of [-r,r])for(const c of [-r,r])if(blocked(uNearby(x+a,z+c)))return false;
  return true
 }
 function stride(b,x,z){
  let p=b.pos,dx=p.x,dz=p.z;
  if(allowed(b,p.x+x,p.z))p.x+=x;
  if(allowed(b,p.x,p.z+z))p.z+=z;
  return hypot(p.x-dx,p.z-dz)
 }
 function approach(b,t,goal,speed,stop){
  let dx=goal.x-b.pos.x,dz=goal.z-b.pos.z,dis=hypot(dx,dz);
  if(dis>.03)b.turn+=delta(atan2(dx,dz)-b.turn)*min(t*6.7,1);
  if(dis<=stop)return 0;
  let v=min(speed*t,dis-stop)/dis;
  return stride(b,dx*v,dz*v)/t
 }
 function wander(b,t,sensed){
  let origin=b.origin;
  if(!sensed&&!b.boss){
   let x=b.home.x-origin.x,z=b.home.z-origin.z;
   b.goal.set(origin.x+(abs(x)>8?x+sin(time*.51+b.seed)*7.2:x*.5),0,origin.z+(abs(z)>8?z+cos(time*.45+b.seed)*7.2:z*.5));
  }else b.goal.copy(b.home);
  return approach(b,t,b.goal,b.boss?4.6:2.37,.31)
 }
 function preview(b,kind,target){
  const k=b.type;
  let delay=b.boss?(b.rage?1.074:1.46):.77;
  b.mode='tell';b.attack=kind;b.span=b.clock=delay;
  b.goal.copy(target).y+=.931;
  b.aim.copy(target).sub(b.pos).setY(0);
  if(b.aim.lengthSq()<.01)b.aim.set(0,0,1);
  b.aim.normalize();
  if(kind==='chorus'||kind==='clock'){
   b.rays=[];
   let p=b.pos.clone().setY(1.16);
   let count=kind==='chorus'?(b.rage?5:3):b.rage?12:8;
   for(let n=0;n<count;n++){
    let a=kind==='chorus'?(n-(count-1)/2)*.35:n*tau/count;
    let d=b.aim.clone().applyAxisAngle(up,a);b.rays.push([d,p.clone()]);weld(b,d,p,true)
   }
   mark(b,b.pos,7,delay)
  }else if(kind==='echo'){
   mark(b,b.pos,9,delay);mark(b,b.pos,4,delay)
  }else if(kind==='dash'){
   b.run=max(3,min(horizontal(target,b.pos)+5,b.boss?38:10));
   let start=b.pos.clone();
   for(let j=1;j<b.run;j+=.66){
    if(!allowed(b,start.x+j*b.aim.x,start.z+j*b.aim.z)){b.run=j;break}
   }
   lane(b,b.aim,b.run,b.boss?3.86:1.48,delay)
  }else if(kind==='burst')mark(b,b.pos,5.1,delay);
  else if(kind==='drop'){
   b.jumpFrom=b.pos.clone();
   b.jumpTo=b.goal.clone().setY(0);
   for(let a=1;a>=-.01;a-=.1){
    b.jumpTo.copy(b.jumpFrom).lerp(b.goal,clamp(a,0,1)).setY(0);
    if(allowed(b,b.jumpTo.x,b.jumpTo.z))break
   }
   mark(b,b.jumpTo,6.38,delay+.275);
   // The safety thread follows the boss up the full height of the vault.
   if(k===1){const thread=fx(b,'zap',0xeedfff,b.pos,delay+.4,(g,t)=>{
    g.position.copy(b.pos);g.position.y=b.hop+5.6;g.scale.set(.072,34-g.position.y,.072)
   });thread.scale.set(.072,28,.072)}
  }else if(kind==='laser'){
   b.rays=[];
   let p=b.pos.clone().setY(1.16),spread=b.rage?[0,.249,-.249,.49,-.49]:[0,.264,-.264];
   for(const a of spread){
    let d=b.aim.clone().applyAxisAngle(up,a);b.rays.push([d,p.clone()]);weld(b,d,p,true)
   }
  }else if(kind==='nest'){
   b.traps=[];
   for(let id=0;id<(b.rage?5:3);id++){
    let a=(id-1)*pi*.5+b.seed+b.cycle*.4,p=target.clone().setY(.15);
    if(id){p.x+=8.65*cos(a);p.z+=8.65*sin(a)}
    if(cellarCell(p)!==b.i||!clearLine(b.center,p))continue;
    b.traps.push(p);mark(b,p,3.67,delay)
   }
  }else {
   mark(b,b.goal.clone().setY(.18),b.boss?3.15:1.67,delay)
  }
  if(b.boss)sfx(kind==='laser'?'alarm':kind==='drop'?'chirp:whistle':'chirp:roar')
 }
 function recover(b){
  b.mode='rest';b.hop=0;b.clock=b.boss?.845:.466;
  b.cd=b.boss?(b.rage?1.77:2.419):2.33+b.seed%.98;
  b.cycle++
 }
 function release(b){
  let k=b.attack;
  if(k==='dash'){
   b.mode='charge';b.clock=b.run;return
  }
  if(k==='drop'){
   b.mode='dive';b.clock=.316;return
  }
  if(k==='clock'||k==='chorus'){
   for(let [d,p] of b.rays)weld(b,d,p,false);
   if(k==='clock')pulse(b,53);else for(let s of [-1,1])glob(b,b.goal,14,s*.16);
   sfx('pew')
  }else if(k==='echo'){
   pulse(b,46);fx(b,'lock',b.color,b.pos,.86,(g,t)=>{g.scale.set(3+t*3,1,3+t*3);if(t>=1)pulse(b,51)})
  }else if(k==='laser'){
   for(let [d,p] of b.rays)weld(b,d,p,false);
   wave(b.center,arc,5.42);sfx('pew')
  }else if(k==='burst'){
   pulse(b,42);
   if(b.rage)for(let i of [-1,1])glob(b,b.goal,16,.255*i)
  }else if(k==='nest'){
   for(const p of b.traps)spiderTrap(b,p,3.67);
   sfx('splash')
  }else{
   let n=b.boss?(b.rage?3:2):0;
   for(let j=-n;j<=n;j++)glob(b,b.goal,b.boss?17:13,j*.147);
   sfx('pew')
  }
  recover(b)
 }
 function duel(b,t){
  if(b.mode==='tell'){
   b.clock-=t;
   b.turn+=delta(atan2(b.aim.x,b.aim.z)-b.turn)*min(t*7.987,1);
   if(b.attack==='drop'){
    let f=1-max(0,b.clock)/b.span;
    b.hop=12.6*(1-(1-min(1,1.9*f))**2);
    b.pos.copy(b.jumpFrom).lerp(b.jumpTo,clamp((f-.32)*1.816,0,1))
   }
   if(b.clock<=0)release(b);
   return 0
  }
  if(b.mode==='dive'){
   b.clock-=t;b.hop=12.6*(1-(1-max(0,b.clock)/.316)**2);
   if(b.clock<=0){
    b.hop=0;let p=b.pos.clone().setY(.3);
    spark(p,34,0xf5bdff,12);wave(p,b.color,6.3);sfx('boom');
    if(horizontal(player,p)<6.38&&player.y<2.1)hurt(b,p,'web');
    else if(b.type===1)spiderTrap(b,p,6.38);
    if(b.type===6&&b.rage)pulse(b,29);
    recover(b)
   }
   return 0
  }
  if(b.mode==='charge'){
   let dist=min(b.clock,t*(b.boss?(b.rage?34:25):14));
   const advance=stride(b,dist*b.aim.x,dist*b.aim.z);
   b.clock-=dist;
   if(horizontal(player,b.pos)<(b.boss?3.88:1.43)&&player.y<(b.boss?3:1.5)){
    hurt(b,b.center,b.boss?'steam':'bite')
   }
   if(b.clock<=.001||advance<dist*.5){
    let p=b.pos.clone().setY(.84);spark(p,b.boss?18:6,b.color,6);wave(p,b.color,b.boss?3:1.25);
    if(b.boss)sfx('boom');
    recover(b)
   }
   return advance/t
  }
  if(b.mode==='rest'){
   b.clock-=t;
   if(b.clock<=0)b.mode='wander';
  }
  return 0
 }
 function think(b,t,target,hunting){
  let p=b.pos,dist=horizontal(p,target),k=b.type;
  if(!hunting){
   if(b.mode!=='wander'){b.mode='wander';b.awake=false;b.hop=0;b.cd=1.4;clearAttacks(b)}
   return wander(b,t,false)
  }
  if(b.freeze>0||b.stun>0||b.float>0){
   if(b.mode!=='wander'){clearAttacks(b);b.mode='wander';b.cd=1.25}
   return 0
  }
  if(b.lag>0&&b.mode==='wander')t*=.58;
  if(b.mode!=='wander')return duel(b,t);
  b.nextSense-=t;
  if(b.nextSense<=0){
   b.nextSense=.11+b.seed%.105;
   b.sees=dist<=(b.boss?(k>=6?64:52):26)&&clearLine(b.center,target.clone().addScaledVector(up,.93))
  }
  if(!b.sees)return wander(b,t,b.awake);
  if(!b.awake){
   b.awake=true;
   if(b.boss){
    engaged=b;
    if(!b.seen){toast(b.name,rules[k],2,2.63);sfx('alarm');b.seen=true}
   }
  }
  b.cd-=t;
  const inReach=b.boss?52:k===4?9:k===0?6.76:k===1?12:22;
  if(b.cd<=0&&dist<=inReach){
   let atk;
   if(b.boss){
    if(k===6)atk=['dash','drop','drop','fan'][b.cycle%4];
    else if(k===7)atk=['echo','fan','chorus'][b.cycle%3];
    else if(k===8)atk=['clock','fan','nest','echo','laser'][b.cycle%5];
    else if(k===0)atk=dist<7||b.cycle%2?'burst':'dash';
    else if(k===1)atk=['nest','drop','fan','drop'][b.cycle%4];
    else atk=b.cycle%2?'fan':'laser'
   }else atk=k===0||k===4?'dash':'fan';
   preview(b,atk,target);
   return 0
  }
  if(b.boss){
   let speed=b.rage?5.55:4.12,stop=k===6?10:k===0?12:k===1?13:22;
   if(dist<stop*.54){
    b.turn+=delta(atan2(target.x-p.x,target.z-p.z)-b.turn)*min(t*6.94,1);
    stride(b,-sin(b.turn)*speed*.66*t,-cos(b.turn)*speed*.66*t);return speed*.66
   }
   return approach(b,t,target,speed,stop)
  }
  return approach(b,t,target,k===3?5.4:4.54,k===0||k===4?2.1:k===1?7.26:10.14)
 }
 function stepBugs(t){
  if(underMode!==1||!bugs.length)return;
  const i=cellarCell(player);
  if(i!==lastCell){
   clearAttacks();
   for(const b of bugs)if(b.alive&&b.i===lastCell)reset(b,false);
   engaged=null;lastCell=i
  }
  let hunting=alarm.mode&&time>smokeUntil&&time>quiet8;
  let target=decoy&&cellarCell(decoy)===i?decoy:player;
  if(!hunting){clearAttacks();engaged=null}
  for(let b of bugs){
   if(!b.alive)continue;
   const same=b.i===i;
   b.root.visible=same||b.pos.distanceToSquared(player)<53*53;
   if(!same)continue;
   if(!hunting)b.awake=false;
   for(let stat of ['wince','freeze','float','trap','lag','stun'])b[stat]=max(0,b[stat]-t);
   releaseStatus(b);
   if(b.trap<=0&&b.storedPower>0){
    const power=b.storedPower;b.storedPower=0;
    hitBug(b,power,up,'snap');
    if(!b.alive)continue
   }
   let speed=think(b,t,target,hunting&&(b.type!==8||paired10()));
   if(b.knock.lengthSq()>.019){
    stride(b,t*b.knock.x,t*b.knock.z);b.knock.multiplyScalar(Math.exp(-5.21*t))
   }
   paintPose(b,speed,t);
  }
  for(let j=hazards.length-1;j>=0;j--){
   let effect=hazards[j];
   if(!effect)continue;
   effect.age+=t;
   let done=effect.step(effect.g,min(effect.age/effect.duration,1),t)===false;
   if((done||effect.age>=effect.duration)&&hazards[j]===effect)removeFx(j)
  }
 }
 return {initBugs,awaken10,stepBugs,sleepBugs,restartBugs,bossHere,hitBug}
})();

// June's scrapbook. The prints on the walls and in the album share one atlas.
const {initFamily8,cinemaPhoto8,readPhoto8,familyAlbum8}=(()=>{
 const prints=[
  ['Moving day','Upstairs gallery','“Rowan packed the spoons in the box marked SOCKS. I packed my three best friends in the box marked VERY IMPORTANT. Guess who packed the cat?”'],
  ['The birthday wish','Kitchen fridge','“I saved a slice for Astro. Rowan asked what I wished for. You’re not supposed to tell, so I whispered it right into Astro’s ear.”'],
  ['One red thread','Living room table','“We stayed up past bedtime fixing Rags. I held the spool. Rowan put a tiny red heart under her patch, just in case wishes need somewhere to live.”'],
  ['Project Spark','The cinema','“Rowan caught a star in a jar! When it lit up, Rags squeezed my hand. Astro asked for his cake. And Kage? He was already halfway up the curtains.”']
 ];
 const has=i=>!!(stats.photoBits&1<<i);
 const count=()=>bitCount(stats.photoBits||0);
 const crop=i=>'background-size:200% 200%;background-position:'+(i%2*100)+'% '+(i>1?100:0)+'%;';
 function readPhoto8(i){
  if(!has(i)||!prints[i])return;
  let [title,,story]=prints[i];
  showStory8(title,story,`<div style="margin:5px auto 9px;padding:5px 5px 3px;width:min(100%,32vh,240px);background:#fff5d9;border-radius:4px;transform:rotate(-1deg);color:#1e3952;box-shadow:0 4px 0 #16123333">
  <div role="img" aria-label="${title}" style="width:100%;aspect-ratio:1;background-image:url('${familyURL}');${crop(i)}"></div>
  <div style="font:14px Lilita,sans-serif;line-height:1.4;letter-spacing:1px">JUNE ★ ${i+1} / 4</div></div>`)
 }
 function familyAlbum8(){
  return `<section class="june8" style="text-align:center;padding:8px">
  <style>.june8 .print8{background-image:url('${familyURL}')}
  .june8 .spread8{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin:14px auto;max-width:min(740px,168vh)}
  @media(max-width:535px){.june8 .spread8{grid-template-columns:repeat(2,minmax(0,1fr))}}
  .june8 .snapshot8{display:block;min-height:0;width:auto;height:auto;margin:0;background:var(--tm-cream);padding:6px;border:0;box-shadow:0 5px #ba7855;border-radius:6px;color:#243750;font:16px/1.22 Lilita,sans-serif;white-space:normal;letter-spacing:0;text-transform:none}
  .june8 .snapshot8 span{display:grid;place-items:center;aspect-ratio:1;width:100%;margin-bottom:5px}
  .june8 button.snapshot8:hover{transform:scale(1.04)}</style>
  <div style="font:22px Lilita,sans-serif">June’s scrapbook &nbsp; ${count()} / 4</div>
  <div class="spread8">${prints.map(([title,hint],i)=>has(i)?
   `<button class="snapshot8" data-act="photolook${i}"><span class="print8" style="${crop(i)}"></span>${title}</button>`:
   `<div class="snapshot8"><span style="background:repeating-linear-gradient(45deg,#315778 0 8px,#385f80 8px 16px);color:#fff6c9;font-size:40px">?</span>${hint}</div>`).join('')}</div>
  <div style="font-size:15px">${count()===4?'All four memories! Pick a photo to read it again.':'Look for a gold camera on each frame.'}</div></section>`
 }
 let photos,notes;
 const milk=0xfff0ca,navy=0x203357,gold=0xffba27,red=0xe6373b,teal=0x15b4af,wood=0x7a3931;
 function mount(parent,x,y,z,a=0){
  let q=group(parent,x,y,z);q.rotation.y=a;return q
 }
 // Keep the UVs just inside each print so the adjacent image can't bleed in.
 function tile(parent,id,mat,n,w,h,z){
  let geo=new T.PlaneGeometry(w,h),u=geo.attributes.uv;
  for(let k=0;k<u.count;k++)u.setXY(k,(id%n+.006+.988*u.getX(k))/n,(n-1-Math.floor(id/n)+.006+.988*u.getY(k))/n);
  return mesh(parent,geo,mat,0,0,z)
 }
 function disk(p,x,y,z,r,c){
  let o=cyl(p,x,y,z,r,.14,c,16);o.rotation.x=pi/2;return o
 }
 function frame(parent,id,x,y,z,a,scale,pos){
  if(!photos){
   const t=new T.TextureLoader().load(familyURL);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;
   photos=new T.MeshBasicMaterial({map:t})
  }
  const f=mount(parent,x,y,z,a);f.scale.setScalar(scale);
  roundBox(f,0,0,.14,6.24,6.8,.35,[wood,0x2b8b94,0xa44d2d,navy][id],.17);
  roundBox(f,0,0,.35,5.87,6.45,.12,flat(milk),.05);
  tile(f,id,photos,2,5.44,5.44,.425).position.y=.27;
  // Brass camera clasp and a small glint at the bottom of every collectible.
  roundBox(f,0,-2.90,.49,1.84,1.12,.26,navy,.11);
  roundBox(f,0,-2.90,.64,1.62,.92,.13,flat(gold),.08);
  cube(f,-.38,-2.39,.64,.43,.18,.12,flat(gold));
  disk(f,.07,-2.89,.73,.379,navy);disk(f,.07,-2.89,.79,.234,flat(0x63dbf9));
  disk(f,-.01,-2.79,.88,.09,flat(0xffffff));
  for(let s of [-1,1])for(let i of [-1,1])cube(f,1.5*s,-2.89,.45,.84,.067,.045,flat(gold)).rotation.z=i*.13;
  if(id>=2){
   roundBox(f,0,-3.52,-.31,5.9,.28,2.64,wood,.09);
   cube(f,0,-1.8,-.76,2,3.62,.2,wood).rotation.x=.38;
  }
  spare8(pos,'View photo',()=>{
   if(!has(id)){stats.photoBits=(stats.photoBits||0)|1<<id;setStat('familyShots',count(),true);save()}
   if(story13&&id<3)return photo16(id);
   readPhoto8(id)
  },id===3?1:0,id===2?6.6:5.9,'photo'+id)
 }
 function cinemaPhoto8(g){frame(g,3,53,10.092,49,-pi/2,1.2,C8(17,47,4,49))}
 function support(x,y,z,w,h,d){solid(x,y+h/2,z,w,h,d)}
 function artwork(){
  // A little atlas of watercolours, stamps and scraps of paper.
  let t=tex(768,768,c=>{
   const draw=(id,bg,fn)=>{
    c.save();c.translate(256*(id%3),256*Math.floor(id/3));c.beginPath();c.rect(0,0,256,256);c.clip();c.fillStyle=bg;c.fillRect(0,0,256,256);
    c.lineCap=c.lineJoin='round';c.textAlign='center';fn();c.restore()
   };
   function dot(x,y,r,h,color,a=0){c.fillStyle=color;c.beginPath();c.ellipse(x,y,r,h,a,0,tau);c.fill()}
   function word(s,x,y,px,col='#193a58'){c.fillStyle=col;c.font='bold '+px+'px Arial';c.fillText(s,x,y,228)}
   function line(col,l,...p){c.strokeStyle=col;c.lineWidth=l;c.beginPath();for(let i=0;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.stroke()}
   draw(0,'#fff7d9',()=>{
    c.save();c.translate(127,128);c.rotate(-.23);
    for(let [x,y,r,h,a] of [[0,25,53,42,0],[-59,7,12,30,-.7],[-37,-36,10,32,-.3],[-11,-48,10,39,-.03],[16,-43,10,34,.1],[41,-26,10,29,.29]])dot(x,y,r,h,'#fc673e',a);
    c.restore();word('JUNE  •  4',128,234,24)
   });
   draw(1,'#fffce7',()=>{
    for(let i=0;i<20;i++)line('#79bdd760',8,i*14,28+sin(i)*6,i*14-7,157+cos(i)*7);
    dot(202,56,21,23,'#ffb620');line('#61904d',15,18,183,141,173,243,189);
    line('#995046',7,53,167,56,104,131,58,189,104,196,174,53,167);
    line('#ff5b37',15,36,112,131,55,206,112);line('#178994',18,124,164,124,127);
    for(let x of [81,163])line('#fdb52d',18,x,118,x,125);
    word('OUR HOUSE',129,229,27)
   });
   draw(2,'#10335c',()=>{
    for(let i=0;i<21;i++)dot((i*47)%251,(i*71)%244,2,2,'#ffeeaf');
    for(let i=0;i<3;i++)starPath(c,128,111,100-i*21,['#11b8ac','#b7ffee','#2fddd0'][i],.07);
    word('SPARK',128,231,31,'#c7fff6')
   });
   draw(3,'#ffe678',()=>{
    word('Back by',128,88,41);word('bedtime!',128,133,41);word('– Rowan',142,201,34,'#c7443b')
   });
   draw(4,'#f9eacf',()=>{
    c.fillStyle='#58b9d2';c.fillRect(12,13,232,169);dot(190,71,40,40,'#ffdc72');
    for(let i=0;i<3;i++)line(['#277786','#167366','#1b534f'][i],22,23,170,70+i*42,63+i*33,233,174);
    word('CAMP PINE',128,229,27)
   });
   draw(5,'#fff9e8',()=>{
    for(let i=0;i<9;i++)line('#a8dcff',2,0,44+i*24,255,44+i*24);
    word('I.O.U.',128,82,41);word('one sock',126,141,38);word('– Kage',142,207,31,'#bd3934')
   });
   draw(6,'#ffe5a3',()=>{
    c.save();c.scale(1,.46);word('JUNE',128,55,42);c.restore();line('#853f38',6,37,36,37,252);
    for(let i=0;i<32;i++)line('#853f38',2,38,46+i*6,58+(i%5?0:40),46+i*6);
    for(let i=0;i<3;i++){line('#dc4942',4,57,121-i*29,135,121-i*29);c.save();c.scale(1,.48);word('AGE '+(4+i),189,(125-i*29)/.48,31);c.restore()}
    c.translate(149,196);c.scale(1,.29);starPath(c,0,0,44,'#eb654b')
   });
   draw(7,'#fff7dc',()=>{
    dot(128,116,83,83,'#f28821');line('#f28821',30,66,90,64,35,104,57);line('#f28821',30,190,90,192,35,152,57);
    for(let s of [-1,1]){dot(128+s*33,104,7,10,'#373247');for(let y of [-1,1])line('#373247',4,128+s*56,132,128+s*104,132+y*14)}
    line('#501c28',6,114,126,128,140,142,126,114,126);word('NO BATH!',128,231,29)
   });
   draw(8,'#22638b',()=>{starPath(c,128,128,110,'#ffbc24');starPath(c,128,128,77,'#fff0b1')})
  });
  return new T.MeshBasicMaterial({map:t})
 }
 function card(g,id,x,y,z,w,h,tilt=0,pin=false){
  let f=group(g,x,y,z);f.rotation.z=tilt;
  cube(f,.05,-.06,0,w+.03,h+.03,.05,0x89553d);tile(f,id,notes,3,w,h,.046);
  if(pin)disk(f,.17,h*.455,.14,.35,[red,gold,teal][id%3]);
  else cube(f,0,h*.494,.092,w*.41,.37,.042,0xffda95).rotation.z=-.055;
  return f
 }
 function backpack(g){
  let f=mount(g,-6.8,0,43.46,pi);
  support(-6.8,0,43.46,6.8,7.99,3.8);
  roundBox(f,0,4,0,7.04,8.05,3.8,0x1e487e,1.68);
  roundBox(f,0,4.18,.26,6.97,7.65,3.48,teal,1.52);
  roundBox(f,0,3.94,1.05,6.61,7.15,2.28,0x247dc7,1.1);
  mesh(f,new T.TorusGeometry(.93,.21,5,14,pi),red,0,7.66,0);
  for(let s of [-1,1]){
   roundBox(f,2.21*s,3.94,-1.73,.92,6.22,.85,red,.39);
   roundBox(f,3.38*s,2.44,.17,.94,3.31,2.74,0x185397,.47)
  }
  roundBox(f,0,2.2,2.07,5.53,3.01,1.55,red,.72);
  roundBox(f,0,2.88,2.84,4.79,.21,.18,gold,.07);
  cube(f,1.78,2.49,2.91,.31,.74,.14,navy).rotation.z=.21;
  disk(f,0,5.61,2.24,1.26,milk);disk(f,0,5.61,2.32,1.1,navy);
  const shape=new T.Shape();
  for(let k=0;k<10;k++){let r=k%2?.45:.95;shape[k?'lineTo':'moveTo'](sin(k*pi/5)*r,cos(k*pi/5)*r)}
  mesh(f,new T.ShapeGeometry(shape),flat(gold),0,5.61,2.405);
  cyl(f,3.37,4.72,.15,.53,1.58,gold,12);cyl(f,3.37,5.69,.15,.39,.46,red,10)
 }
 function sneaker(g,x,z,angle){
  let f=mount(g,x,-48,z,pi+angle);
  support(x,-48,z,3.31,2.17,6.66);support(x,-45.83,z+1.74,3.2,1.1,3.06);
  roundBox(f,0,.42,0,3.55,.81,6.97,milk,.4);
  roundBox(f,0,.31,0,3.59,.15,6.99,navy,.07);
  roundBox(f,0,1.26,0,3.43,1.86,6.81,red,.92);
  roundBox(f,0,2.31,-1.62,3.23,2.15,3.4,red,.86);
  roundBox(f,0,1.41,2.54,3.54,1.86,2.07,milk,.78);
  roundBox(f,0,3.24,-1.53,2.68,.42,2.72,milk,.2);
  roundBox(f,0,3.37,-1.53,2.18,.29,2.13,navy,.14);
  for(let i=0;i<3;i++)roundBox(f,0,2.23+i*.125,1.24-.49*i,2.26,.19,.24,milk,.09).rotation.y=(i%2?.15:-.15);
  for(let s of [-1,1]){let patch=mount(f,s*1.674,1.92,-1.37,s*pi/2);disk(patch,0,0,0,.76,milk);disk(patch,0,0,.1,.56,navy);disk(patch,0,0,.2,.41,gold)}
 }
 function sock(g,x,y,z,a){
  let f=mount(g,x,y,z,a);
  roundBox(f,0,.16,0,1.84,.31,3.61,milk,.16);
  roundBox(f,.63,.18,1.58,2.8,.33,1.59,milk,.16).rotation.y=-.21;
  roundBox(f,1.92,.19,1.87,.91,.32,1.48,teal,.15).rotation.y=-.21;
  for(let h of [-1.61,-1.01])cube(f,0,.328,h,1.77,.06,.258,teal);
  roundBox(f,-.52,.206,1.61,1.07,.33,1.38,red,.16)
 }
 function initFamily8(){
  notes=artwork();
  const bed=new T.Group(),east=new T.Group(),west=new T.Group(),hall=new T.Group();
  frame(hall,0,-99,12.12,46.37,0,1,V(-99,1,50.2));
  frame(east,1,133.70,-43,138,-pi/2,.99,V(131,-47,138));
  frame(west,2,-98,-38.365,168,0,.72,V(-98,-44.5,172));
  support(-98,-41,168,4.33,4.98,.67);
  const fridge=mount(east,133.67,-48,136,-pi/2);
  card(fridge,3,-2.83,5.48,0,2.87,3.07,-.08,true);
  card(fridge,7,5.48,21.07,0,3.17,3.47,.09,true);
  card(hall,6,-84.2,11.8,47.11,4.72,20,.002);
  card(hall,0,-89.9,12.26,46.40,4.35,4.84,-.084);
  card(hall,4,-105.18,12.45,46.43,4.8,3.61,.069);
  let wall=mount(bed,-6.7,0,45.77,pi);
  card(wall,1,-.77,13.91,0,7.51,7.58,-.06);
  card(wall,2,1.9,20.95,0,4.73,5.4,.087);
  card(wall,8,-3.64,20.83,0,3.41,3.41,-.135);
  backpack(bed);sneaker(hall,19.75,217.75,-.079);sneaker(hall,24.14,216.5,.105);
  sock(west,-67,-47.96,68.22,-.47);sock(bed,-20,.035,12,.67);
  let lost=mount(west,-61,-47.91,68);lost.rotation.x=-pi/2;
  card(lost,5,0,0,0,3.72,4.12,.29);
  for(let [name,g] of [['foyer',hall],['east',east],['west',west]])houseGroups[name].add(batch(g));
  staticGroup.add(bed)
 }
 return {initFamily8,cinemaPhoto8,readPhoto8,familyAlbum8}
})();

// Responses for the basement machines. Keep inactive effects out of the render tree.
// The first interaction in a room builds a small reusable display just for that room.
const roomShows8=new Map();
const eventLengths8={1:7,3:18,6:8,7:22,9:19,10:12,12:Infinity,13:12,14:12,15:Infinity,16:Infinity,17:Infinity,18:14,19:8,20:Infinity,21:25,23:18};
function sleepEvents8(){for(let a of roomShows8.values())if(a.root?.parent)scene.remove(a.root)}
function tickEvents8(t,dt){
 const room=underMode===1?cellarCell(player):-1;
 for(let item of roomShows8.values()){
  const i=item.i,age=max(0,t-(propTime8[i]??-1000));
  if(item.room!==room||!stats[experiment8[i][2]]||age>=eventLengths8[i]){
    if(item.root?.parent)scene.remove(item.root);continue
  }
  if(!item.root)buildShow8(item);
  if(!item.root.parent)scene.add(item.root);
  item.tick(age,t,dt)
 }
}
function buildShow8(item){
 const i=item.i,R=item.root=new T.Group();R.position.copy(C8(item.room));
 const X=i%2?-8:8, Z=i===12?-5:10,A=Math.PI,B=Math.PI*2,S=Math.sin,C=Math.cos;
 const cyan=0x57fff5,lemon=0xffe456,rose=0xff5487,cream=0xfff2c3,leaf=0x4fee84,plum=0xb894ff,skyBlue=0x7bdfff,fire=0xff9132,midnight=0x22314a,colors=[lemon,cyan,rose,leaf,plum,fire];
 const bright=c=>new T.MeshBasicMaterial({color:c});
 const ease=x=>{x=clamp(x,0,1);return x*x*(3-2*x)};
 const fade=(t,d=10)=>1-ease(t-d);
 const make=(fn,x=0,y=0,z=0)=>{
   let src=new T.Group();fn(src);let obj=batch(src);obj.position.set(x,y,z);R.add(obj);return obj
 };
 // A whole shower, snowstorm, or strand of flashing lamps takes a single draw.
 if(i!==17){
  R.position.x+=item.x-X;R.position.z+=item.z-([12,13].includes(i)?Z:i===10||i===14?4:1)
 }
 function motes(n,kind='diamond',palette=colors,opacity=1){
   const geo=kind==='square'?new T.BoxGeometry(1,1,1):kind==='round'?new T.SphereGeometry(1,6,4):new T.OctahedronGeometry(1);
   const mat=new T.MeshBasicMaterial({transparent:opacity<1,opacity,depthWrite:opacity>=1});
   const obj=new T.InstancedMesh(geo,mat,n),node=new T.Object3D(),color=new T.Color();
   obj.instanceMatrix.setUsage(T.DynamicDrawUsage);obj.frustumCulled=false;R.add(obj);
   for(let j=0;j<n;j++)obj.setColorAt(j,color.set(palette[j%palette.length]));
   return {obj,n,put(j,x,y,z,r,h=r,d=r,roll=0,yaw=0){
     node.position.set(x,y,z);node.scale.set(r,h,d);node.rotation.set(0,yaw,roll);
     node.updateMatrix();obj.setMatrixAt(j,node.matrix)
   },send(){obj.instanceMatrix.needsUpdate=true}}
 }
 function glow(x,y,z,r,c){
   const o=mesh(R,flatGeo,new T.MeshBasicMaterial({map:halo8.map,color:c,opacity:.55,transparent:true,depthWrite:false,blending:T.AdditiveBlending}),x,y,z);
   o.scale.set(r,r,1);return o
 }
 function puffScene(water){
   const fx=motes(78,'round',water?[cyan,skyBlue,cream]:[0xbfc2c1,0xe2decb,0xcbe9ea],water?.48:.29);
   item.tick=a=>{
    for(let j=0;j<fx.n;j++){
      const n=j%3,u=(a*.56+j*.382)%1,f=n-1,x=X+f*5.8,z=2.3-1.3*n;
      let r=(water?.21:.14+u*1.13)*fade(a,6)*S(A*u)*ease(a*3);
      fx.put(j,x+S(j*5.97+u*1.4)*u*3,water?1+u*6:.4+u*(8+3*(j%3)),z+u*2*C(j*2.5),r,r*(water?2.4:1.39),r)
    }fx.send()
   }
 }
 if(i===1||i===6){
   puffScene(i===6);
   if(i===6){
     const animate=item.tick,drain=motes(45,'square',[cyan,0x266587,0x6ce6ff]);
     item.tick=a=>{
       animate(a);
       for(let j=0;j<45;j++){
         let u=(a*.35+j*.11)%1,l=7*(1-u),t=j*1.7+u*8;
         drain.put(j,X+l*C(t),.15+.12*u,2+l*S(t),1.25*fade(a,7),.061,.31,0,-t+1)
       }drain.send()
     }
   }
 }else if(i===3){
   const bird=make(p=>{
     ball(p,0,0,0,1.35,0xde9041).scale.set(1,.83,.8);
     ball(p,.83,.83,0,.94,lemon);
     for(let s of [-1,1]){
      ball(p,1.13,.96,s*.78,.23,midnight);
      cube(p,-1.28,.25,s*.23,1.76,.36,.65,0x148399).rotation.z=-.34
     }
     cube(p,1.77,.62,0,.89,.34,.48,0xfb7231).rotation.z=.21;
     cyl(p,0,1.22,0,.091,1.04,0xf99644);
     for(let s of [-1,1])ring(p,.25*s,1.9,0,.27,.072,lemon);
     starStamp(p,0,0,1.09,.67,0xfff281)
   });
   const wings=[-1,1].map(s=>{let w=group(bird,0,.32,.65*s);ball(w,0,0,.83*s,.9,0x159dbe).scale.set(.77,.37,1.18);return w});
   const tail=motes(17);
   item.tick=a=>{
     let u=a*1.31;
     bird.position.set(X+5.54*S(u),4.93+S(u*3)*.67,1.3+4.57*C(u));bird.rotation.y=u;
     bird.scale.setScalar(ease(a*2)*fade(a,17));
     wings.forEach((o,j)=>o.rotation.x=(j?1:-1)*S(a*20)*.88);
     for(let j=0;j<17;j++){
       let k=u-j*.073;tail.put(j,X+5.54*S(k),4.81+S(k*3)*.67-j*.11,1.3+4.57*C(k),(.21-j*.012)*fade(a,17))
     }tail.send()
   }
 }else if(i===7||i===12){
   const p=motes(90,'square',i===7?[skyBlue,cream,cyan]:[lemon,cyan,fire]);
   const spots=[-1,1].map(s=>glow(X+s*4,5,Z-7,11,i===7?skyBlue:lemon));
   item.tick=(a,t)=>{
    spots.forEach(o=>{o.quaternion.copy(camera.quaternion);o.material.opacity=.57+.24*S(t*4)});
    for(let j=0;j<90;j++){
      const f=j%2?1:-1;
      if(i===7){
       const k=(a*.23+j*.096)%1;
       p.put(j,X*(1-k)+f*(.7+(j%5)*.21),.16+.08*S(a+j),8-k*50,1.93,.085,.34,0,-.51*f)
      }else{
       const angle=j*2.4+t*1.4,h=(a*.44+j*.17)%1;
       p.put(j,X+3.96*S(angle),.26+h*25,Z+4.19*C(angle),.28,1.3,.3,.2,angle)
      }
    }p.send()
   }
 }else if(i===9||i===13){
   const dots=motes(76,'round',i===9?[leaf,lemon,cream]:[plum,skyBlue,cyan]);
   item.tick=a=>{
     for(let j=0;j<dots.n;j++){
       const phi=j*2.3996+a*1.48;
       if(i===9){
         let dist=1+ease(a*.33)*(3.1+(j%12));
         dots.put(j,X+dist*S(phi*.8),1.22+j%8+.6*S(phi*2.5),4+dist*C(phi),(.1+.11*(1+S(a*6+j)))*fade(a,18))
       }else{
         let arc=j*B/25,r=1+(a*7.2+Math.floor(j/25)*5)%15;
         dots.put(j,X+r*S(arc),3.8+.33*C(arc*4+a*8),Z+r*C(arc),.27*fade(a,11))
       }
     }dots.send()
   }
 }else if(i===10||i===14){
   const hearts=[];
   for(let j=0;j<6;j++){
    const k=i===10?cyan:rose;
    hearts.push(make(p=>{
      if(i===14){
       const sh=new T.Shape();
       sh.moveTo(0,-1.06);sh.bezierCurveTo(-2.62,.67,-.68,1.86,0,.56);sh.bezierCurveTo(.68,1.86,2.62,.67,0,-1.06);
       mesh(p,new T.ExtrudeGeometry(sh,{depth:.32,bevelEnabled:false,curveSegments:6}),bright(k));
       cube(p,-.49,.63,.38,.29,.22,.11,bright(cream))
      }else{
       cube(p,0,0,0,2.08,.75,.44,bright(k));cube(p,0,0,0,.75,2.08,.46,bright(k))
      }
    }))
   }
   item.tick=a=>{
     for(let j=0;j<hearts.length;j++){
       let p=hearts[j],u=(j*.163+a*.41)%1,x=j<4?X+S(j*2.4)*3.4:-32;
       p.position.set(x,1.59+u*8+(j>=4?16:0),j<4?4.5+1.36*C(j*2.8):-26);
       p.quaternion.copy(camera.quaternion);p.scale.setScalar(S(u*A)*fade(a,11)*(j>=4?1.81:.88))
     }
   }
 }else if(i===15){
   const base=make(p=>{
     for(let s of [-1,1]){
       cube(p,0,1.63,2.45*s,6.02,3.04,.21,0xb07c4c);cube(p,2.97*s,1.63,0,.24,3.1,4.96,0xca9557)
     }
     cube(p,0,.19,0,6.13,.3,4.94,0x9e6d42);sign8(p,0,1.57,2.59,'VERY IMPORTANT',5.46,1.43,0x823954)
   });
   const lids=[-1,1].map(s=>{let p=group(base,3*s,3.13,0);cube(p,-s*1.48,0,0,2.96,.23,5,0xe8ab6c);return p});
   const gift=[];
   for(let j=0;j<4;j++)gift.push(make(p=>{
      cube(p,0,0,0,1.66,1.51,1.59,bright([rose,leaf,plum,fire][j]));
      cube(p,0,0,0,.29,1.54,1.65,cream);cube(p,0,0,0,1.68,.3,1.69,cream);
      for(let s of [-1,1])mesh(p,new T.TorusGeometry(.31,.088,4,15),0xffc036,s*.28,.93,0)
   }));
   const note=group(R);
   sign8(note,0,0,0,'WELCOME HOME, TOYS!',9.65,2.32,lemon);
   item.tick=(a,t)=>{
     const u=ease((a-.56)*1.44);
     base.position.set(X,2.53+.31*S(t*2),1);base.scale.setScalar(ease(a*2.7));
     lids.forEach((o,j)=>o.rotation.z=(j?1:-1)*-2.48*u);
     gift.forEach((o,j)=>{
       let v=ease((a-1-j*.21)*1.67),k=t*.84+j*A*.5;
       o.position.set(X+5.69*C(k)*v,4.16+v*(3.29+S(2*k+j*.69)),1+3.14*S(k)*v);
       o.scale.setScalar(v);o.rotation.set(.28*S(k),t+.27*j,.3*C(k))
     });
     note.position.set(X,9.76+.33*S(t*1.76),1);
     note.quaternion.copy(camera.quaternion);note.scale.setScalar(ease((a-2.1)*2))
   }
 }else if(i===16){
   const lamps=motes(111,'round'),snow=motes(165,'diamond',[0xffffff,0xccefff,skyBlue],.82);
   make(p=>{
     for(let h of [-22,-3,21])for(let j=-12;j<12;j++){
      let x=(j+.5)*3.56,y=12+h*.064+x*x*.0052;
      cube(p,x,y,h,3.7,.12,.13,midnight).rotation.z=Math.atan(.0104*x)
     }
   });
   item.tick=(a,t)=>{
     for(let j=0;j<lamps.n;j++){
       let k=j*.39+t*3,r=(.37+.13*S(k))*ease(3*a-(j%24)*.04);
       if(j<72){
        let x=(j%24-11.5)*3.56,z=[-22,-3,21][Math.floor(j/24)];
        lamps.put(j,x,11.58+.064*z+x*x*.0052,z,r,r*1.59)
       }else{
        let h=Math.floor((j-72)/10),d=9.45-h*1.92;
        lamps.put(j,-29+d*S(j*.6283),3+h*4.69,-29+d*C(j*.6283),r)
       }
     }lamps.send();
     for(let j=0;j<snow.n;j++){
       let u=(a*.164+j*.381966)%1;
       snow.put(j,36*S(j*17.92)+2*C(t+j),24*(1-u),36*C(j*34.8)+.49*S(t*1.25+j),(.095+.055*S(j))*S(A*u))
     }snow.send()
   }
 }else if(i===17){
   // An actual projection on the old screen. The four family album frames slowly pan and dissolve to black.
   const tex=item.film||new T.TextureLoader().load(familyURL);
   tex.colorSpace=T.SRGBColorSpace;
   const proj=mesh(R,new T.PlaneGeometry(52,29.25),new T.MeshBasicMaterial({map:tex,fog:false}),-30,24,-72.65);
   const uv=proj.geometry.attributes.uv;
   const beam=mesh(R,new T.CylinderGeometry(17,.72,108,14,1,true),new T.MeshBasicMaterial({color:0xffdead,transparent:true,opacity:.07,blending:T.AdditiveBlending,depthWrite:false}),-30,30.5,-18.8);
   beam.quaternion.setFromUnitVectors(up,V(0,-13,-107.65).normalize());
   const lens=glow(-30,37,35,8.7,lemon);
   const cast=[0,3,6].map(j=>{
      const map=new T.TextureLoader().load(portraits[j]);
      return mesh(R,new T.PlaneGeometry(7.5,8.05),new T.MeshBasicMaterial({map,color:0x22132b,alphaTest:.3,fog:false}))
   });
   item.tick=a=>{
     let k=Math.floor(a%16/4),p=a%4/4,dx=.49-.052*p,dy=.28-.03*p;
     let x0=k%2*.5+.005+(k%2?.052*p:0),y0=.5*(1-Math.floor(k/2))+.079+.026*S(p*A);
     for(let j=0;j<4;j++)uv.setXY(j,x0+(j%2)*dx,y0+(j<2?dy:0));uv.needsUpdate=true;
     let light=(.94+.04*C(49*a))*ease(Math.min(p,1-p)*12);
     proj.material.color.setScalar(light);beam.material.opacity=.092*light;
     lens.quaternion.copy(camera.quaternion);lens.material.opacity=.86*light;
     cast.forEach((o,j)=>{
        let u=p*1.6-j*.26;
        o.visible=k===3&&u>0&&u<1;
        o.position.set(-52+44*u,14.1+.79*Math.abs(S(15*a+j)),-72.49);
        o.rotation.z=.17*S(a*15+j);o.scale.setScalar(ease(Math.min(u,1-u)*12))
     })
   }
 }else if(i===18){
   const pads=[[X-6,4,1],[X+6,4,1],[X,8,-5]].map(([x,y,z],j)=>make(p=>{
      cyl(p,0,-.63,0,2.24,.4,midnight,14);
      cyl(p,0,-.13,0,1.89,.6,0xb13149,14);
      cyl(p,0,.38,0,2.4,.48,bright([lemon,rose,cyan][j]),14);
      cyl(p,0,.66,0,1.59,.12,cream,14)
   },x,y,z));
   const pin=ball(R,0,0,0,.98,bright(0xffffec)),arc=motes(31),at=V();
   const banner=group(R,X,13,-4);
   item.tick=a=>{
     const path=(u,o)=>{
       let h=Math.floor(u)%3;
       o.copy(pads[h].position).lerp(pads[(h+1)%3].position,u%1);o.y+=1.6+2.93*S(A*(u%1))
     };
     let u=3+a*1.6,r=fade(a,13);
     path(u,pin.position);pin.scale.setScalar(r);
     pads.forEach((o,j)=>o.scale.setScalar(r*(1+.32*Math.max(0,1-((u+3-j)%3)*3.63))));
     banner.quaternion.copy(camera.quaternion);banner.scale.setScalar(r*(1+.05*S(6*a)));
     for(let j=0;j<31;j++){path(u-.017*j,at);arc.put(j,at.x,at.y,at.z,r*(.56-.018*j))}
     arc.send()
   }
 }else if(i===19){
   const rotor=make(p=>{
     for(let n=0;n<5;n++){
       const b=group(p);b.rotation.z=n*B/5;
       ball(b,.4,2.18,0,1,bright(0x548cb0)).scale.set(.96,2.27,.52);
       ball(b,.59,3.75,0,.44,bright(cyan))
     }
     ball(p,0,0,0,1.03,bright(lemon))
   },X,5,-2);
   const wind=motes(67,'square',[cream,skyBlue,cyan],.68);
   item.tick=a=>{
     let r=ease(a*2)*fade(a,7);
     rotor.rotation.z=a*6;rotor.scale.setScalar(r);
     for(let j=0;j<wind.n;j++){
       let k=j*2.34+3*a,u=(j*.618+a*.58)%1,l=3+u*7;
       wind.put(j,X+l*S(k),6+l*C(k),-2+19*u,.88*r,.068*r,.12*r,-k)
     }wind.send()
   }
 }else if(i===20){
   const fungi=[],spot=new T.SphereGeometry(.31,6,3),dot=new T.OctahedronGeometry(.122);
   for(let j=0;j<7;j++){
     let d=j*2.4,r=3+j*1.1;
     fungi.push(make(p=>{
       cyl(p,0,1.54,0,.39,3.1,bright(0xb3c5ab),8,.82);
       cyl(p,0,2.74,0,1.87,.33,bright(cream),12);
       mesh(p,new T.SphereGeometry(2.08,12,6,0,B,0,A/2),bright(colors[j%6]),0,2.89,0).scale.y=.76;
       for(let n=0;n<6;n++)mesh(p,spot,bright(cream),1.76*C(n*A/3),3.7,1.76*S(n*A/3)).scale.y=.71;
       for(let s of [-1,1])mesh(p,dot,bright(midnight),s*.23,2,.49).scale.y=1.7
     },X+r*S(d),0,1+r*C(d)))
   }
   const spores=motes(84,'diamond',[leaf,lemon,cyan,plum]);
   item.tick=(a,t)=>{
     fungi.forEach((p,j)=>{
       let q=ease((a-j*.22)*1.87),r=(.85+.39*S(j*3.93))*q;
       p.scale.set(r,r*(1+.071*S(t*2+j)+.16*S(A*q)),r);
       p.rotation.set(.075,.0,.13*S(t*2+j),'YXZ');
       p.rotation.y=Math.atan2(player.x-R.position.x-p.position.x,player.z-R.position.z-p.position.z)
     });
     for(let j=0;j<spores.n;j++){
       let p=fungi[j%7],u=(t*.39+.79*j)%1,y=p.scale.y*4;
       spores.put(j,p.position.x+1.91*C(t+j*2.2),a<2.1?14*(1-u):y+u*5,p.position.z+1.63*S(t+j*2.2),.12*S(A*u),a<2.1?.42:.15)
     }spores.send()
   }
 }else if(i===21){
   const jam=motes(54,'round',[0xf85061,fire,lemon,0xff79b2]);
   item.tick=a=>{
     let px=player.x-R.position.x,pz=player.z-R.position.z;
     for(let j=0;j<jam.n;j++){
       let u=(j*.542+a*.98)%1,d=1+2.39*u,k=j*2.4+a*3;
       jam.put(j,px+d*C(k),player.y+.15+S(u*A)*2.19,pz+d*S(k),.142*fade(a,24)*S(u*A))
     }jam.send()
   }
 }else if(i===23){
   const lamp=make(p=>{
     cyl(p,0,0,0,.52,1.66,bright(0xffec87),9);
     for(let s of [-1,1]){
       cyl(p,0,s*.88,0,.75,.29,0xb24029,9);cyl(p,s*.58,0,0,.05,1.73,midnight,6)
     }
     cyl(p,0,1.19,0,.39,.42,0x8e4022,9,.69);
     ring(p,0,1.64,0,.47,.077,0xe78f2f)
   });
   const aura=glow(0,0,0,8.2,lemon),warm=glow(-37.7,2.44,-20,13,fire),trail=motes(25,'diamond',[lemon,fire,cream]);
   item.tick=a=>{
     let r=ease(a*2)*fade(a,17);
     lamp.position.set(player.x-R.position.x+2.48*C(a),player.y+3.84+.48*S(3*a),player.z-R.position.z+2.48*S(a));
     lamp.scale.setScalar(.81*r);lamp.rotation.z=.24*S(a*3);
     aura.position.copy(lamp.position);
     for(let m of [aura,warm]){m.quaternion.copy(camera.quaternion);m.material.opacity=r*(.85+.075*S(10*a))}
     for(let j=0;j<25;j++){
       let u=(a*.44+j*.04)%1;
       trail.put(j,lamp.position.x+1.52*C(j),lamp.position.y-4*u,lamp.position.z+1.44*S(j),.2*r*S(A*u))
     }trail.send()
   }
 }
}

const goals8=extraMissions8(),extra8=t=>goals8.includes(t);
missions.splice(missions.length-challenges.length,0,...goals8);
function initHoles8(){
 // Keep the entrance mesh on the same visibility tree as its supporting wall.
 houseGroups.galleryTrim=group(scene);
 gates8.forEach((a,id)=>{
  if(a[8]!=null)return;
  const g=new T.Group(),x=a[4],y=a[5],z=a[6],wing=wingAt({x,z});
  hatch8(g,id,x,y,z,a[7],0);
  const owner=wing>=0?wingInfo[wing].body:z<46?houseGroups.bedLife:
   y>=0?houseGroups.galleryTrim:x>45?houseGroups.east:x< -45?houseGroups.west:houseGroups.foyer;
  owner.add(batch(g))
 });
 if(race13)return;initDrain9();spare8(V(72,-47,51.4),'Open the back door',goYard11,0,6.55,'patio11')
}
$('story8close').onclick=endStory8;
let guideTab8=0;
const deepId8=key=>missions.findIndex(t=>t[2]===key&&extra8(t));
let tubeTarget8=-1;
function deepGoal8(){
 if(inLab10()){let f=chron10.find(k=>!stats[k]);if(f)return deepId8(f);if((stats.logCount10||0)<8)return deepId8('logCount10');return missions.findIndex(t=>extra8(t)&&!done(t))}
 const order=['lantern12','power8','boss24','boss0','boss4','spark8','vault8'];
 for(let k of order)if(!stats[k])return deepId8(k);
 const local=deepId8(experiment8[cellarCell(player)][2]);
 return local>=0&&!done(missions[local])?local:missions.findIndex(t=>extra8(t)&&!done(t))
}
function tubePath8(id){
 const gate=gates8[id],m=underMode;if(!gate||gate[0]!==m)return [];
 const [x,z]=[Math.round((player.x-tubeX8(m))/13),Math.round((player.z-600)/13)];
 const steps=[[[x,z]]],vis=new Set([x+z*9]);
 for(let row of steps){
  const [u,v]=row[row.length-1];
  if(u===gate[1]&&v===gate[2])return row;
  for(let [a,b] of [[u+1,v],[u-1,v],[u,v-1],[u,v+1]]){
    let j=a+9*b;
    if(tunnelGrids[m-2][b]?.[a]!=='.'||vis.has(j))continue;
    vis.add(j);steps.push([...row,[a,b]])
  }
 }
 return []
}
function goalCell8(){
 if(cellarTarget>=0)return cellarTarget;
 if(!tracking)return -1;
 const k=missions[focusTask]?.[2];
 if(notes10[k])return notes10[k][0];
 if(['cricket10','pocketFall10','pins10','tiles10','fort10','round10'].includes(k))return 12;
 if(k==='cradle10'||k==='daywing10')return 4;
 if(k==='playthings10')return [0,10,24].find((room,j)=>!(stats.trio10&1<<j))??-1;
 const side=belowGoal12(k);if(side)return side.i;
 if(k==='logCount10')return [25,25,26,26,27,27,28,29].find((room,j)=>!(stats.logs10&1<<j))??-1;
 if(k==='machine10')return bugs.find(b=>b.i>=25&&!b.boss&&b.alive)?.i??25;
 if(k==='driveIn10')return 17;
 if(k==='cider10')return 21;
 if(k==='notes8')return noteCells.find((i,j)=>!(stats.journal8&1<<j))??-1;
 if(k==='familyShots')return stats.photoBits&8?-1:17;
 if(k==='spark8')return stats.power8?4:0;
 if(k==='vault8')return stats.openShelf9?2:-1;
 if(k==='stars8')return [24,0,4].find(i=>!stats['boss'+i])??-1;
 if(k==='sunk9'||k==='poolBreak9')return 12;
 return sites9[experiment8.findIndex(t=>t[2]===k)]?.[0]??-1
}
function objective8(){
 const k=missions[focusTask]?.[2],c=cellarCell(player),to=goalCell8();
 const side=tracking&&cellarTarget<0?belowGoal12(k):null;
 if(!underMode){
   if(side?.i===-1)return side.p;
   if(k==='familyShots')return aboveSpots.find(o=>o.key.startsWith('photo')&&!(stats.photoBits&1<<Number(o.key.slice(5))))?.p||V(17,-48,approvedLayout32?75.75:94);
   return to<0?null:V(16.7,-48,approvedLayout32?75.75:94)
 }
 if(underMode>1){
  if(underMode===4||tubeTarget8<0)return null;
  let seq=tubePath8(tubeTarget8);
  if(seq.length===1)return underSpots.find(o=>o.key==='out'+tubeTarget8)?.p;
  if(seq.length<2)return null;
  let j=1;while(j<seq.length-1&&(seq[j+1][0]===seq[0][0]||seq[j+1][1]===seq[0][1]))j++;
  let [x,z]=seq[j];return tubeP(underMode,x,z,z===4?-4.8:0)
 }
 if(side?.i===-1)return c>=25?(c===25?C8(25,0,1,77):doorNext10(c,25)):c===12?C8(12,0,44,133.8):doorNext10(c,12);
 if(to<0)return null;
 if(c>=25&&to<25)return c===25?C8(25,0,1,77):doorNext10(c,25);
 if(c<25&&to>=25){if(!stats.openShelf9)return null;return c===2?C8(2,0,1,-28):doorNext10(c,2)}
 if(c===to){
  if(side)return side.p;
  if(notes10[k]&&nodes10[k])return nodes10[k].distanceToSquared(player)>29?nodes10[k]:null;
  if(!tracking)return null;
  let id=experiment8.findIndex(t=>t[2]===k);
  let key=k==='notes8'?'note'+c:k==='familyShots'?'photo3':k==='spark8'?(stats.power8?'reactor':'station12'):k==='poolBreak9'||k==='sunk9'?'rack9':id===22?'stairs':'station'+id;
  // Only show precise activity markers when the player chose to follow a task.
  if(k==='playthings10')key='trio'+[0,10,24].indexOf(c);
  if(k==='driveIn10'||k==='cider10'||k==='tiles10'||k==='round10')key=k;
  key=({cradle10:'hushCradle10',daywing10:'hushMoth10',fort10:'hushFort10',pins10:'bowl10',pocketFall10:'rack9'})[k]||key;
  let p=underSpots.find(o=>o.key===key)?.p;
  return p&&p.distanceToSquared(player)>17?p:null
 }
 let n=path8(c,to)[1],door=routeDoor9(c,n);
 if(!door)return null;
 let [a,b,x,z]=door;
 return V(x,1.6,z)
}
function doorNext10(i,j){let d=routeDoor9(i,path8(i,j)[1]);return d?V(d[2],1.5,d[3]):null}
function mazePage8(){
 const sub=guideTab8===4;
 const cur=underMode===1&&sub===inLab10()?cellarCell(player):-1,goal=cur>=0&&(goalCell8()>=25)===sub?goalCell8():-1,route=goal<0?[]:path8(cur,goal);
 let h='<div class="bm9"><div class="plan9">';
 const xs=sub?4.88:5,ys=sub?3.5:4.36,X=sub?576:560,Z=sub?1080:540;
 let rect=(x,y,w,h)=>'left:'+x/xs+'%;top:'+y/ys+'%;width:'+w/xs+'%;height:'+h/ys+'%';
 if(sub)h+='<div class="logo10">SUBLEVEL<br>0 2</div>';
 for(let i of sub?[25,26,27,28,29]:rooms9){
  if(i===2&&!(stats.roomsSeen9&4))continue;
  let [l,t,r,b]=plan9[i],seen=stats.roomsSeen9&1<<i;
  if(i===10&&!(stats.roomsSeen9&4))t=540;
  const hue=i===cur?'you':goal===i?'aim':seen?'known':'';
  h+='<button class="'+hue+'" data-act="cellPick'+i+'" style="'+rect(l-X,t-Z,r-l,b-t)+'">'+(bosses8[i]&&seen?'★ ':'')+roomTitles[i]+'</button>'
 }
 for(let [a,b,x,z,w] of doors8){
  if((a>=25)!==sub||b===2&&!(stats.roomsSeen9&4))continue;
  let d=(plan9[a][2]===x||plan9[a][0]===x),u=d?16:w,v=d?w:17;
  h+='<i style="'+rect(x-X-u/2,z-Z-v/2,u,v/1.08)+(route.includes(a)&&route.includes(b)?';background:var(--tm-star)':'')+'"></i>'
 }
 if(cur>=0)h+='<b style="left:'+((player.x-X)/xs)+'%;top:'+((player.z-Z)/ys)+'%;transform:translate(-50%,-50%) rotate('+yaw+'rad)">▲</b>';
 h+='</div><div class="bmenu9"><div><strong>'+(cur<0?(sub?'The facility':'Below the stairs'):roomTitles[cur])+'</strong><small>'+(goal<0?'Pick a room for directions':'Following · '+roomTitles[goal])+'</small></div>';
 if(sub)h+='<button data-act="takeLift">Atrium</button><button class="lift10" data-act="returnLift">Ride up ↑</button>';
 else h+='<button class="lift10" data-act="takeLift">Ride lift ↓</button><button data-act="stair8">'+(cur<0?'Enter basement ↓':'Back to stairs')+'</button>';
 if(!sub&&stats.power8)h+='<button data-act="core8">Great room</button>';
 h+='<button data-act="torch8">Flashlight '+(light8?'on':'off')+'</button>';
 if(goal>=0)h+='<button data-act="cancelWay">Hide route</button>';
 if((stats.stars8||stats.bugs8||stats.machine10||stats.boss27||stats.boss26)&&bugsReady)h+='<button data-act="retry8">Rematch</button>';
 if(sub)return h+'<small>◉ '+(stats.logCount10||0)+' / 8 tapes</small></div></div>';return h+'<small>★ '+bossCount8()+' / 3 badges</small></div></div>'
}
function channels8(m){
 if(!gates8.some((a,i)=>a[0]===m&&(stats.links9&1<<i)))return "";
 let col=m===2?'var(--tm-visor)':'var(--tm-star)',map=tunnelGrids[m-2],node=(x,z)=>[24+(x-1)*32,19+(z-1)*26],content='',labels='';
 for(let z=1;z<=7;z++)for(let x=1;x<=7;x++)if(map[z][x]==='.'){
  let [cx,cz]=node(x,z);
  for(let [a,b] of [[x+1,z],[x,z+1]])if(map[b][a]==='.'){
   let [ex,ez]=node(a,b);
   content+='<path d="M'+cx+' '+cz+'L'+ex+' '+ez+'" stroke="'+(z===4||b===4?'#f8f5eb':z<4?'#527593':'#425b77')+'" stroke-width="12" stroke-linecap="round"/>'
  }
  if(z===4)labels+='<path stroke="var(--tm-midnight)" stroke-width="2" d="M'+(cx-5)+' '+(cz-6)+'h10m-10 4h10m-10 4h10m-10 4h10"/>';
 }
 let buttons='';
 gates8.forEach(([n,x,z,name],j)=>{
  if(n!==m||!(stats.links9&1<<j))return;
  let [a,b]=node(x,z),k=j%6+1;
  labels+='<circle cx="'+a+'" cy="'+b+'" r="11" fill="'+col+'"/><text font-family="Lilita" font-size="16" fill="var(--tm-midnight)" x="'+a+'" y="'+(b+5.6)+'" text-anchor="middle">'+k+'</text>';
  buttons+='<button data-act="tubePick'+j+'"><b>'+k+'</b>'+name+'</button>'
 });
 if(m===underMode){
  let [a,b]=node((player.x-tubeX8(m))/13,(player.z-600)/13);
  labels+='<path d="M0 -11L7 8L0 5L-7 8Z" fill="var(--tm-antenna)" stroke="white" stroke-width="2" transform="translate('+a+' '+b+') rotate('+(yaw*180/pi)+')"/>'
 }
 return '<div class="duct8" style="--stripe:'+col+'"><h3>'+tubeNames[m]+'</h3><svg viewBox="0 0 240 195">'+content+labels+'</svg><div class="key8">'+buttons+'</div></div>'
}
function guide8(){
 if(home26)return atlas26(home26);
 if(race13)return houseMap();
 let h='<div class="nav8">'+['House','Basement','Passages','Album','Facility','Yard','Lane'].map((s,k)=>k===4&&!stats.vault8||k===2&&!stats.links9?'':'<button data-act="gnav'+k+'" class="'+(guideTab8===k?'here8':'')+'">'+s+'</button>').join('')+'</div>';
 if(guideTab8===6)return h+laneGuide17();
 if(guideTab8===5)return h+yardGuide11();
 if(!guideTab8)return h+'<div class="go8"><button data-act="'+(story13&&!stats.walked17?'laneFront':'laneDoor')+'">Finch Lane</button><button data-act="yardDoor">Backyard</button><button data-act="stair8">↓ Enter basement</button></div>'+houseMap();
 if(guideTab8===1||guideTab8===4)return h+mazePage8();
 if(guideTab8===2)return h+'<div class="lg8"><span>'+(underMode>=2?'Pick an exit to follow':'Choose an entrance')+'</span><span>◆ Keepsakes '+(stats.charms8||0)+' / 6</span></div><div class="net8">'+channels8(2)+channels8(3)+'</div><p>Only the entrances you’ve used are marked.</p>';
 return h+library10()+(stats.glowBuddy8?'<button class="navlink8" data-act="firefly8">Wickett the firefly <b>'+(stats.noBug8?'Off':'On')+'</b></button>':'')+familyAlbum8()+'<h3>Rowan’s notebook &nbsp; '+(stats.notes8||0)+'/6</h3><div class="notes8">'+noteCells.map((n,i)=>'<button '+(stats.journal8&1<<i?'':'disabled')+' data-act="noteRead'+i+'">'+(i+1)+' · '+roomTitles[n]+'</button>').join('')+'</div>'
}
function guideAction8(a,j){
 if(laneAction17(a,j))return true;
 if(yardAction11(a,j))return true;
 if(a==='takeLift'){resume();rideLift10(true)}
 else if(a==='returnLift'){resume();rideLift10(false)}
 else if(a==='birdMode'){stats.birdOff10=!stats.birdOff10;save();openMenu(5)}
 else if(a.startsWith('storyRec')){resume();read10(chron10[j])}
 else if(a.startsWith('logRec')){
  resume();if(tapes10[j])showStory8(tapes10[j].title,tapes10[j].body,pageArt10(1))
 }
 else if(a==='cancelWay'){cellarTarget=-1;tracking=false;resume()}
 else if(a.startsWith('gnav')){guideTab8=j;openMenu(5)}
 else if(a==='stair8'||a==='core8'){resume();cellarTarget=-1;tracking=false;basement8(a==='core8'?12:22)}
 else if(a==='firefly8'){stats.noBug8=!stats.noBug8;save();openMenu(5)}
 else if(a==='torch8'){light8=!light8;openMenu(5)}
 else if(a==='retry8'){resume();restartBugs();hearts8=4;bugGrace=3;toast('Critters are back','Badges saved • Full shields',4,2)}
 else if(a.startsWith('cellPick')){
  resume();tracking=false;if(j>=25&&!inLab10())arrive10();else if(j<25&&(underMode!==1||inLab10()))basement8();
  cellarTarget=j===cellarCell(player)?-1:j;
  let idx=j>=25?deepId8(chron10[j-25]):deepId8(experiment8[j===12?22:j][2]);if(idx>=0&&!done(missions[idx]))focusTask=idx;
  toast(roomTitles[j],cellarCell(player)===j?'You’re here':'Follow the yellow marker',5,1.8)
 }
 else if(a.startsWith('tubePick')){
  if(!(stats.links9&1<<j))return;resume();if(underMode!==gates8[j][0]){if(gates8[j][8]!=null)prepCellar(gates8[j][8]);enterTube8(j)}
  else{tubeTarget8=j;toast(gates8[j][3],'Follow the yellow marker',4,1.65)}
 }
 else if(a.startsWith('photolook')){resume();readPhoto8(j)}
 else if(a.startsWith('noteRead')){resume();showStory8('Rowan’s notebook • '+(j+1),noteText[j])}
 else return false;
 return true
}

// One small outdoor world, viewed through true off-axis frusta. The edge rays
// always pass through the four corners of the sash, even from the end of a sill.
// The result is an opaque depth boundary between inside and outside. A bedroom,
// a passage or an adjacent basement room can never become part of the yard.
const landscape10=(()=>{
 const panes=[],clip=new T.Frustum(),screen=new T.Matrix4(),eye=new T.PerspectiveCamera(),skyline=new T.Scene();
 const rnd=seed8(715),stone=0xfcdfa6,fir=0x236756,bark=0x763c30;
 const sun=new T.DirectionalLight(0xffe1a4,2.23),hemi=new T.HemisphereLight(0xfff2d6,0xf49d77,1.86);
 const carriages=[],cumulus=[];
 let sparkles=new T.Group();
 let initialized=false,sky,day,twilight,switched,aircraft;
 const shape=new T.SphereGeometry(1,7,5),block=new T.BoxGeometry(),smallBall=new T.IcosahedronGeometry(1);
 const paint=new Map();
 function piece(p,geo,x,y,z,c,w,h,d){
  if(!paint.has(c))paint.set(c,lam(c));
  let a=mesh(p,geo,paint.get(c),x,y,z);a.scale.set(w,h,d);return a
 }
 function box(p,x,y,z,w,h,d,c){return piece(p,block,x,y,z,c,w,h,d)}
 function oval(p,x,y,z,w,h,d,c){return piece(p,shape,x,y,z,c,w,h,d)}
 function leaves(p,x,y,z,w,h,d,c){return piece(p,smallBall,x,y,z,c,w,h,d)}
 function grow(){
  initialized=true;sun.position.set(-59,110,75);skyline.add(sun,hemi);skyline.fog=new T.FogExp2(0xffe8ca,.0049);
  for(let i=0;i<1050;i++)rnd();day=skyMat25();twilight=skyMat25(true);
  sky=mesh(skyline,new T.SphereGeometry(485,42,22),day);sky.renderOrder=4;
  let world=new T.Group();
  box(world,0,-1,-156,1140,2,312,0x7eb94d);
  for(let j=-7;j<=7;j++){
   let x=j*52;
   oval(world,x,4,-215,69,38+45*rnd(),64,0x477d9a);
   oval(world,x+24,2,-179,58,24+39*rnd(),40,j%2?0x489288:0x56949b);
  }
  // Sidewalk and a narrow strip of road behind the fence.
  box(world,0,.12,-49,725,.21,21,0x60768c);
  for(let s of [-1,1])box(world,0,.14,-49+s*12.61,725,.3,4.35,0xffdaab);
  for(let j=-26;j<27;j++)box(world,j*11,.263,-49,4.77,.06,.42,0xffe7aa);
  for(let j=-7;j<=7;j++){
   let x=j*45+3,z=-83-12*rnd(),h=22+12*rnd();
   const c=[0xfe906c,0xffd180,0x8bc4ce,0xfbe6b2,0x91cbb4,0xe88662][Math.floor(rnd()*6)];
   const slate=[0xa5303f,0x3a657f,0x783555,0x464d6d][Math.floor(rnd()*4)];
   let d=group(world,x,0,z);
   box(d,0,h/2,0,31,h,25,c);
   box(d,0,h-.36,12.52,31.38,1,.79,stone);
   box(d,0,h*.49,12.51,31.07,.8,.88,stone);
   let gable=new T.Shape();gable.moveTo(-15.5,h);gable.lineTo(0,h+10.7);gable.lineTo(15.5,h);gable.closePath();
   mesh(d,new T.ExtrudeGeometry(gable,{depth:24.93,bevelEnabled:false}),c,0,0,-12.46);
   for(const s of [-1,1]){
    box(d,s*8.21,h+5.18,0,21.46,1.85,28.1,slate).rotation.z=-s*.606;
    box(d,s*8.71,h+4.88,14,21.01,.99,.84,stone).rotation.z=-s*.606;
    for(let y of [5.5,h-6.37]){
     box(d,s*9,y,12.71,6.6,7.51,.55,slate);
     box(d,s*9,y,13.08,5.61,6.54,.26,0xffdf92);
     let p=mesh(sparkles,block,flat(0xffdc70),x+s*9,y,z+13.32);
     p.scale.set(5.41,6.32,.2);
     box(d,s*9,y,13.56,.4,6.57,.32,stone);
     box(d,s*9,y+.64,13.6,5.69,.44,.34,stone)
    }
   }
   box(d,0,5,12.93,5.81,10,.92,slate);box(d,0,11.08,14,9.37,1.16,4.4,slate);
   box(d,9,h+7,-4,4.09,13,4,0xb56c53);box(d,9,h+13.5,-4,4.74,1.27,4.58,stone);
   const pine=group(world,x+21,0,-66);
   for(let k=0;k<3;k++)cyl(pine,0,12+k*9,0,.21,25,0x266f61,8,10.66-k*1.96);
   if(j%2)continue;
   for(let s of [-1,1])box(world,x+s*5,9,-35,.43,18,.43,0xaa8d68);
   box(world,x,17.61,-35,11.88,.54,.79,0xffffcd)
  }
  const vista25=[];
  for(let j=-7;j<=7;j++){
   const x=j*42+9*rnd(),z=-22-rnd()*10,y=15+rnd()*18,r=7+rnd()*4.5;
   vista25.push([x,z,r*.034,(y+7+r)*.0099])
  }
  forest25.skyline(skyline,vista25);
  for(let k=0;k<2;k++)box(world,0,2.4+2.8*k,-17.67,592,.72,.71,0xdbaa79);
  for(let j=-66;j<=66;j++){
   let x=4.3*j,h=6.9+.49*rnd();
   box(world,x,h/2,-18.14,3.65,h,.45,0xf5e0ae);
   box(world,x,h,-18.14,2.51,2.51,.45,0xf5e0ae).rotation.z=pi/4;
   leaves(world,x,.81,-13.2,3.87,2.47+rnd()*2.68,3.6,j%2?fir:0x62ab48)
  }
  // A low border of bluebells, daisies and buttercups outside the window wells.
  for(let j=-45;j<=45;j++){
   let x=j*5.01+2*rnd(),h=2+rnd()*4.8,z=-6-rnd()*4;
   let tint=[0xf47947,0xfdd663,0xcc9bf2,0xffffda][Math.floor(rnd()*4)];
   box(world,x,h*.5,z,.16,h,.16,0x3d874d);
   for(let s of [-1,1])leaves(world,x+s*.61,h*.4,z,.93,.34,.49,0x7ab435).rotation.z=s*.55;
   for(let k=0;k<5;k++)leaves(world,x+.57*sin(k*tau/5),h+.57*cos(k*tau/5),z,.51,.56,.28,tint);
   leaves(world,x,h,z+.21,.41,.44,.32,0xffa123)
  }
  sparkles=batch(sparkles);skyline.add(batch(world),sparkles);
  for(let s of [-1,1]){
   let auto=new T.Group(),c=s>0?0xf04f39:0x2b8da4;
   box(auto,0,2,0,12,2.8,4.86,c);box(auto,-s*.8,4,0,7.47,2.86,4.31,0x224263);
   box(auto,-s*.8,5.44,0,7.64,.58,4.58,c);
   for(let k of [-1,1])cyl(auto,k*3.72,1.45,2.61,1.42,.52,0x1d273a,10).rotation.x=pi/2;
   let car=batch(auto);skyline.add(car);carriages.push([car,s])
  }
  for(let i=0;i<7;i++)rnd();
  const plane=new T.Group();
  oval(plane,0,0,0,7,1.29,1.61,0xe45333);oval(plane,.6,1.28,0,2.58,1.19,1.62,0x3c6375);
  box(plane,-.2,.18,0,3,.58,17,0xffca36);box(plane,-5.7,1.24,0,1.71,4,.59,0xc8322c).rotation.z=.57;
  box(plane,-5,.32,0,1.72,.41,6,0xe94227);
  aircraft=batch(plane);skyline.add(aircraft)
 }
 function play(){
  if(switched!==hour46()){
   switched=hour46();const f=sample46().night.value;
   sky.material=night?twilight:day;
   shade46(skyline.fog.color,0xffecd1,0xffae78,0x423759);
   shade46(sun.color,0xffe1a4,0xff975c,0x7795ed);sun.intensity=mix(2.28,1.21,f);
   shade46(hemi.color,0xfff7ed,0xffd0b9,0x738ed6);hemi.intensity=mix(1.91,.97,f);
   shade46(hemi.groundColor,0xffc087,0xed978f,0x432945);
   sparkles.visible=!!night
  }
  for(let [m,s] of carriages)m.position.set((time*17*s+1300+(s>0?62:350))%624-312,0,-49+4.2*s);
  for(let [m,j] of cumulus)m.position.x=j*105+32*sin(time*.058+j*2.7);
  aircraft.position.set(((time*15+190)%605)-304,57+14*sin(time*.15),-118);aircraft.rotation.z=.13*cos(time*.13)
 }
 function add(x,y,z,a,w,h,m,along,level){
  const pos=V(x,y,z),nx=sin(a),nz=cos(a);
  const bounds=new T.Box3().setFromCenterAndSize(pos,V(abs(nz)*w+.1,h,abs(nx)*w+.1));
  const rt=new T.WebGLRenderTarget(144,Math.round(144*h/w),{depthBuffer:true,stencilBuffer:false});
  const p={pos,nx,nz,bounds,w,h,m,along,level,rt,seen:false,stamp:-1,at:V()};
  panes.push(p);
  return new T.MeshBasicMaterial({map:rt.texture,fog:false})
 }
 // Tighten the image to the visible part of the sill at close range. At
 // ordinary distances keep a tiny buffer of the whole opening to save fill rate.
 const apertures=[[],[]];
 for(let path of apertures)for(let j=0;j<16;j++)path.push(new T.Vector2());
 function crop(p){
  const {w,h,nx,nz,pos}=p;
  let [a,b]=apertures,n=4;
  a[0].set(-w/2,-h/2);a[1].set(w/2,-h/2);
  a[2].set(w/2,h/2);a[3].set(-w/2,h/2);
  for(let plane of clip.planes){
   const c=plane.distanceToPoint(pos),d=plane.normal;
   const du=d.x*nz-d.z*nx,dv=d.y;
   let m=0;
   for(let j=0;j<n;j++){
    let s=a[j],t=a[(j+1)%n],u=du*s.x+dv*s.y+c,v=du*t.x+dv*t.y+c;
    if(u>=0)b[m++].copy(s);
    if((u>=0)!==(v>=0))b[m++].lerpVectors(s,t,u/(u-v))
   }
   if(m<3)return false;
   let q=a;a=b;b=q;n=m
  }
  let l=w/2,r=-w/2,k=h/2,t=-h/2;
  for(let j=0;j<n;j++){
   l=min(l,a[j].x);r=max(r,a[j].x);k=min(k,a[j].y);t=max(t,a[j].y)
  }
  p.l=max(l-.47,-w/2);p.r=min(r+.47,w/2);p.k=max(k-.47,-h/2);p.t=min(t+.47,h/2);
  return true
 }
 function update(r,world,cam){
  if(cam!==camera||underMode>1)return;
  if(!underMode&&(cam.position.z<45.82||cam.position.y>0&&(cam.position.z<76||abs(cam.position.x)>45.5)))return;
  if(underMode===1&&cellarCell(player)!==12&&!cellarCells[12]?.visible)return;
  clip.setFromProjectionMatrix(screen.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));
  const prev=r.getRenderTarget(),shadows=r.shadowMap.enabled;
  let used=false;
  for(let p of panes){
   p.seen=false;
   if(p.m!==underMode||!clip.intersectsBox(p.bounds))continue;
   const {nx,nz,pos,w,h,rt}=p;
   const dx=cam.position.x-pos.x,dz=cam.position.z-pos.z;
   const z=dx*nx+dz*nz;if(z<.04)continue;
   const x=dx*nz-dz*nx,y=cam.position.y-pos.y;
   const pixels=canvas.height*.5*cam.projectionMatrix.elements[5]*w/max(1,hypot(x,y,z)-w*.5);
   const big=pixels>445||pixels>327&&rt.width===904;
   if(big){if(!crop(p))continue}
   else{p.l=-w/2;p.r=w/2;p.k=-h/2;p.t=h/2}
   p.seen=true;
   if(!big&&p.stamp>=0&&rt.width!==904&&p.dark===night&&time-p.stamp<(pixels<165?.086:.05)&&cam.position.distanceToSquared(p.at)<(pixels<165?1.15:.003))continue;
   if(!used){
    if(!initialized)grow();
    play();used=true;r.shadowMap.enabled=false
   }
   const width=big?904:pixels>186||pixels>141&&rt.width===416?416:160;
   const W=p.r-p.l,H=p.t-p.k;
   rt.setSize(width,big?656:Math.round(width*h/w));
   rt.texture.offset.set((-w/2-p.l)/W,(-h/2-p.k)/H);
   rt.texture.repeat.set(w/W,h/H);
   eye.position.set(p.along+x,p.level+y,z);
   eye.projectionMatrix.makePerspective(p.l-x,p.r-x,p.t-y,p.k-y,z,z+566);
   eye.projectionMatrixInverse.copy(eye.projectionMatrix).invert();
   sky.position.copy(eye.position);
   r.setRenderTarget(rt);r.render(skyline,eye);
   p.stamp=time;p.at.copy(cam.position);p.dark=night
  }
  if(used){r.setRenderTarget(prev);r.shadowMap.enabled=shadows}
 }
 scene.onBeforeRender=update;
 return {add,panes}
})();

// The ball return is built beneath the actual felt. Every pocket, rail, chute,
// and exit stays in the great room's own coordinate system.
function poolCase10(p,box){
 const coal=0x241625,plum=0x3d2430,wood=0x733322,dark=0x4b211b,honey=0xd39953,brass=0xf3be61,sea=0x145d54,leather=0x392630;
 const bulb=flat(0xffdb77),mint=flat(0x96ffde),sides=[-1,1],radius=2.45,slot=16.63;
 const hit=(x,y,z,w,h,d)=>box(x+57,y,z-14,w,h,d);
 const B=(x,y,z,w,h,d,c)=>{hit(x,y,z,w,h,d);return cube(p,x,y,z,w,h,d,c)};
 const hoop=(x,y,z,r,w,c,n=28)=>{const h=mesh(p,new T.TorusGeometry(r,w,5,n),c,x,y,z);h.rotation.x=pi/2;return h};
 const felt=new T.Shape();
 felt.moveTo(-20,-38);felt.lineTo(-20,38);felt.lineTo(20,38);felt.lineTo(20,-38);felt.closePath();
 const pockets=[];
 for(let s of sides)for(let t of [-1,0,1]){
   const x=s*slot,z=t*34,cut=new T.Path();
   cut.absarc(x,-z,radius,0,tau,false);felt.holes.push(cut);pockets.push({x,z});
   // A dark rolled collar inside a brass ferrule. Its center is open to the chute.
   mesh(p,new T.CylinderGeometry(2.424,2.419,1.86,32,1,true).scale(1,-1,1),coal,x,14.922,z);
   hoop(x,15.717,z,2.57,.19,leather,36);
   hoop(x,15.742,z,2.781,.065,brass,36);
   hoop(x,14.04,z,2.422,.102,wood);
   for(let j=0;j<10;j++){
     let a=j*tau/10;
     cyl(p,x+sin(a)*2.56,15.912,z+cos(a)*2.56,.066,.06,honey,6)
   }
 }
 const deck=new T.ExtrudeGeometry(felt,{depth:1.535,steps:1,curveSegments:16,bevelEnabled:false});
 mesh(p,deck,0x1a927a,0,14.13,0).rotation.x=-pi/2;
 const lining=new T.ShapeGeometry(felt,16);
 mesh(p,lining,0x42313a,0,14.079,0).rotation.x=pi/2;
 // Keep collision on the annular lips instead of spanning openings with a solid slab.
 function band(z,d,half){
   if(!half){hit(0,14.8975,z,40,1.535,d);return}
   hit(0,14.8975,z,(slot-half)*2,1.535,d);
   for(let s of sides)hit(s*(20+slot+half)/2,14.8975,z,20-slot-half,1.535,d)
 }
 for(let z of [-34,0,34]){
   for(let j=0;j<9;j++){
     let t=(j-4)*(2*radius/9);
     band(z+t,2*radius/9,sqrt(radius*radius-t*t))
   }
 }
 for(let s of sides){
   band(17*s,34-2*radius,0);band(s*(36+radius/2),4-radius,0);
   cube(p,19.867*s,15.686,0,.314,.225,76.14,wood);
   cube(p,0,15.688,37.94*s,39.49,.234,.397,wood);
   for(let t of sides){
     const x=14*s,z=31*t;
     cyl(p,x,3.805,z,3.48,7.61,0x542b27,12,2.29);cyl(p,x,1,z,3.56,1.91,honey,12);
     cyl(p,x,6.93,z,3.55,.57,honey,12);hit(x,3.78,z,5.94,7.56,5.94);
     B(19*s,16.025,17*t,2.12,.748,28.38,0x8d492e);
     cube(p,17.89*s,15.982,17*t,.37,.66,28.19,0x085945);
     for(let j=0;j<4;j++)cube(p,19*s,16.413,(6.5+j*7)*t,.42,.052,.42,0xffdda6).rotation.y=pi/4
   }
   B(0,16.025,37*s,27.64,.748,2.12,0x8d492e);
   cube(p,0,15.982,35.89*s,27.51,.66,.37,0x085945);
   for(let x of [-8,0,8])cube(p,x,16.413,37*s,.42,.052,.42,0xffdda6).rotation.y=pi/4
 }
 // Recessed maple apron, end slots and a continuous under-felt runway.
 B(0,7.85,0,39.97,.58,75.97,dark);
 cube(p,0,8.146,0,38.84,.02,74.81,plum);
 for(let s of sides){
   B(19.704*s,11.19,0,.592,6.1,76,wood);
   for(let y of [8.13,13.99]){
     cube(p,s*20.013,y,0,.18,.299,75.7,honey);
     cube(p,s*20.071,y+.20,0,.15,.11,75.74,dark)
   }
   for(let t of sides){
     B(t*12.1,11.18,s*37.649,14.39,6.08,.702,wood);
     cube(p,t*4.9,10.54,37.98*s,.29,4.83,.31,honey);
     cube(p,t*11.98,11.25,s*38.08,12.65,3.87,.17,dark);
     cube(p,t*11.98,11.24,s*38.16,12.13,3.36,.17,wood);
     cube(p,20.047*t,11.16,18.67*s,.16,4.38,34.24,dark);
     cube(p,20.12*t,11.16,18.67*s,.14,3.81,33.57,wood)
   }
   B(0,13.534,s*37.65,9.87,1.31,.7,dark);
   cube(p,0,12.925,s*38.062,10.1,.25,.29,honey);
   cube(p,0,12.82,s*37.58,8.35,.14,.55,bulb);
   cube(p,0,8.118,s*38.14,10.16,.16,.56,honey);
   // The blocks are the underside of the slate supports. Walk around either side.
   B(0,11.15,17*s,21.66,6.03,20.06,coal);
   for(let t of sides){
     cube(p,10.86*t,11.36,17*s,.109,3.62,18.93,wood);
     for(let j=0;j<3;j++){
       cube(p,t*15.21,13.93,(6.87+j*10.07)*s,8.37,.42,.98,dark);
       cube(p,t*15.21,13.67,(6.87+j*10.07)*s,3.42,.21,.79,honey);
       cube(p,t*15.21,13.52,(6.87+j*10.07)*s,3.16,.15,.58,bulb)
     }
     for(let y of [8.79,13.79])cube(p,10.88*t,y,17*s,.26,.276,19.89,honey);
     for(let j=0;j<5;j++){
       let u=(9+j*4)*s;
       cube(p,11.018*t,11.29,u,.291,4.84,.51,honey);
       cube(p,19.36*t,11.57,u,.22,4.96,.62,dark);
       if(j%2===0)cube(p,19.164*t,11.48,u,.235,1.42,.48,mint)
     }
     for(let x of [14.41,17.48])cube(p,x*t,8.24,16.7*s,.21,.205,33.28,honey);
     for(let z of [31.76,34.66])cube(p,t*7.08,8.232,z*s,14.08,.18,.22,honey);
     for(let j=0;j<6;j++){
       let u=(2.58+j*5.26)*s;
       cube(p,t*15.975,8.225,u,5.95,.107,.35,dark)
     }
   }
   for(let z of [7*s,27.07*s]){
     cube(p,0,11.25,z,19.6,4.44,.239,wood);
     for(let x of [-7,-3,3,7]){
       cube(p,x,11.25,z,2.8,3.64,.368,dark);
       cube(p,x,12.66,z,1.66,.192,.467,bulb)
     }
   }
 }
 // A matchbox home on an old coin and tiny found objects.
 cyl(p,0,8.276,0,2.48,.174,honey,24);cyl(p,0,8.383,0,2.11,.091,leather,24);
 hoop(0,8.421,0,2.101,.064,brass);
 for(let j=0;j<14;j++)cyl(p,sin(j*tau/14)*2.296,8.388,cos(j*tau/14)*2.296,.085,.058,brass,6);
 for(let j=0;j<3;j++){
   const k=group(p,-5.61+j*.49,8.382+j*.394,4.39);k.rotation.y=.43+j*.18;
   cube(k,0,0,0,4.32,.37,2.59,[0x47647f,0xdf5949,0x258360][j]);
   cube(k,0,.021,0,4.45,.23,2.38,0xffdb9b);
   cube(k,0,.20,0,2.98,.043,1.84,0xffc16a)
 }
 hit(-5.19,8.774,4.38,4.09,1.16,2.87);
 for(let j=0;j<7;j++){
   let a=j*2.34;
   const x=5.57+2.11*sin(a),z=-3.85+1.87*cos(a),y=8.232+.036*j;
   cyl(p,x,y,z,.96,.125,honey,14);
   cyl(p,x,y+.071,z,.79,.048,brass,14);
   for(let i=0;i<3;i++)cube(p,x,y+.11,z,1.03,.049,.12,honey).rotation.y=i*pi/3
 }
 return pockets
}
function poolInside10(state){
 const under=state.under=group(state.all,0,-15.67,0),g=new T.Group();
 const navy=0x1e2932,pea=0x50d595,grass=0x13846e,gold=0xffb43a,cream=0xffec96,black=0x16202b,cyan=flat(0x9efef4);
 function oval(x,y,z,a,b,c,col){
   let o=ball(g,x,y,z,1,col);o.scale.set(a,b,c);return o
 }
 oval(0,.67,-.27,.73,.624,1.1,grass);
 oval(0,.571,.13,.604,.49,.83,cream);
 oval(0,1.49,.44,1.05,.857,.862,pea);
 oval(0,1.56,.756,.94,.74,.59,navy);
 for(let s of [-1,1]){
   oval(.397*s,1.587,1.268,.151,.254,.12,cyan);
   oval(.889*s,1.37,.54,.249,.342,.336,gold);
   oval(s*.53,.87,-.486,.475,.228,1.14,pea).rotation.y=-s*.27;
   pillar9(g,.48*s,1.97,.251,1.16*s,2.562,.267,.076,navy,7);
   oval(1.16*s,2.562,.267,.169,.169,.169,gold);
   pillar9(g,.466*s,.535,-.38,1.205*s,1.186,-.541,.177,grass,8);
   pillar9(g,1.205*s,1.186,-.541,1.617*s,.129,-1.05,.102,gold,7);
   oval(1.205*s,1.186,-.541,.172,.172,.172,cream);
   for(let j=0;j<2;j++){
     let z=.86-.69*j;
     pillar9(g,.393*s,.617,z*.55,.862*s,.15,z,.1,black,6);
     oval(.862*s,.123,z,.18,.12,.224,gold)
   }
 }
 const body=state.cricket=batch(g);
 under.add(body);body.position.y=8.466;
 const key=state.key=group(body,0,1.29,-.843);
 cyl(key,0,.669,0,.133,1.477,gold,9);
 for(let s of [-1,1]){
   mesh(key,new T.TorusGeometry(.328,.074,5,13),gold,s*.33,1.43,0)
 }
 spare8(state.mid.clone().add(V(0,9.181,0)),'Wind the key',()=>{
    const found=stats.cricket10;
    setStat('cricket10',1,true);state.wound=time;save();sfx('click8');
    if(!found){
      point(615,false);
      showStory8('One more turn','“I waited here for June. She used to wind me up before school.” The little cricket chirps. “But when the lights came on downstairs, my key started turning all by itself.”')
    }else{hearts8=4;sfx('mouse');toast('Lucky cricket','Shields full',2,1.8)}
 },1,3.49,'cricket10');
 state.running=[];
 state.blobs=new T.InstancedMesh(flatGeo,shadowMat,16);
 state.blobs.frustumCulled=false;state.blobs.count=0;state.blobs.renderOrder=1;
 state.all.add(state.blobs);
}
function dropPoolBall10(state,b,hole,index){
 // Pass a copy of the rolling mesh to the tracks. The cue ball can be
 // returned immediately without interrupting the remaining collisions.
 const q=b.returned??=b.q.clone();
 for(let j=state.running.length-1;j>=0;j--)if(state.running[j].q===q)state.running.splice(j,1);
 if(!q.parent)state.under.add(q);
 const {x,z}=b.q.position;
 q.scale.setScalar(1);q.position.set(x,16.75,z);q.rotation.copy(b.q.rotation);q.visible=true;
 state.running.push({q,x,z,h:hole,t:0,dir:Math.sign(hole.z)||Math.sign(b.v.z)||1,index})
}
function tickPoolCase10(state,dt,px,pz){
 const {running,cricket,key,pockets}=state,away=px*px+pz*pz;
 if(away<45*45){
   const spring=time-(state.wound??-10);
   const awake=stats.cricket10,inside=player.y>=8&&player.y<13.8;
   if(inside&&away<169){
     const a=atan2(px,pz);
     cricket.rotation.y+=delta(a-cricket.rotation.y)*(1-Math.exp(-dt*4))
   }
   key.rotation.y+=dt*(spring<2?11:awake?2:.48);
   const bounce=spring<2?.75:awake?.185:.058;
   cricket.position.y=8.466+bounce*abs(sin(time*4.2));
   cricket.rotation.z=.068*sin(time*3.15);
   if(player.y>13.75&&player.y<18.41&&!ride){
     for(let h of pockets){
       const dx=h.x-px,dz=h.z-pz,d=hypot(dx,dz);
       if(player.y<15.62&&d<2.52&&vel.y<0&&!stats.pocketFall10){
         setStat('pocketFall10',1,true);sfx('chirp:whistle')
       }
       if(d<8.8&&lookTime<0&&player.y>15.42&&dx*sin(yaw)-dz*cos(yaw)>d*.42) {
         pitch=mix(pitch,-.391,1-Math.exp(-dt*5.8))
       }
     }
   }
 }
 for(let i=running.length-1;i>=0;i--){
   const r=running[i],{q,h,dir}=r,t=r.t+=dt,m=q.position,side=Math.sign(h.x);
   if(t<.139){
     let k=t/.139;
     m.set(mix(r.x,h.x,k),16.75-k*k*.22,mix(r.z,h.z,k))
   }else if(t<.864){
     let k=(t-.139)/.725;
     m.set(h.x,16.53-k*k*7.153,mix(h.z,Math.sign(h.z)*33.21,k))
   }else{
     const a=(t-.864)*12.3,first=h.z?0:33.21,d=a-first-16.63;
     if(a<first)m.set(side*16.63,9.38,dir*a);
     else if(d<0)m.set(-side*d,9.38,dir*33.21);
     else if(d<5.54)m.set(0,9.38,dir*(33.21+d));
     else{
       let fall=d-5.54;
       if(fall>10.05){
         q.visible=false;running.splice(i,1);continue
       }
       m.set(0,max(1.073,9.38-fall*fall*.111),dir*(38.75+fall));
       if(fall>8.59)q.scale.setScalar(max(.04,(10.05-fall)/1.46))
     }
   }
   q.rotation.x+=dt*dir*8.25;q.rotation.z+=dt*side*4.71
 }
}
// Matching solids and stripes, printed directly on the rolling sphere.
function poolBalls10(all){
 const palette=['#fff9e9','#f6ad16','#204298','#d43841','#572581','#ff7115','#16724b','#97233a','#191523'];
 const order=[0,1,9,4,12,8,14,2,11,6,10,15,7,13,5,3];
 const atlas=tex(1024,512,(c,w,h)=>{
   for(let n=0;n<16;n++){
     c.save();c.translate((n%4)*256,Math.floor(n/4)*128);
     const ink=palette[n>8?n-8:n];
     c.fillStyle=n>8?palette[0]:ink;c.fillRect(0,0,256,128);
     if(n>8){c.fillStyle=ink;c.fillRect(0,37,256,54)}
     if(n)for(let x of [64,192]){
       c.fillStyle=palette[0];c.beginPath();c.arc(x,64,17.4,0,tau);c.fill();
       c.fillStyle='#111528';c.font='bold 21px sans-serif';c.textAlign='center';c.textBaseline='middle';
       c.fillText(String(n),x,64,25);
       if(n===9||n===6)c.fillRect(x-4,73,8,1.5)
     }
     c.restore()
   }
 });
 const polished=new T.MeshPhongMaterial({map:atlas,color:0xc6c4c1,specular:0x483f31,shininess:77});
 return order.map(n=>{
   const shape=new T.SphereGeometry(1.075,20,14),uv=shape.attributes.uv;
   for(let j=0;j<uv.count;j++){
     let u=clamp(uv.getX(j),.012,.988),v=clamp(uv.getY(j),.021,.979);
     uv.setXY(j,((n%4)+u)/4,(3-Math.floor(n/4)+v)/4)
   }
   const q=mesh(all,shape,polished,0,0,0);
   return {q,v:V()}
 })
}
function poolShadows10(state){
 let i=0;
 const blobs=state.blobs;
 dummy.rotation.set(-pi/2,0,0);dummy.scale.set(3.31,2.84,1);
 for(let b of state.balls)if(b.q.visible){
   let m=b.q.position;
   dummy.position.set(m.x-.064,.027,m.z+.146);dummy.updateMatrix();
   blobs.setMatrixAt(i++,dummy.matrix)
 }
 blobs.count=i;blobs.instanceMatrix.needsUpdate=true
}

// Three old toys with moving parts. Their loose pieces stay with the room
// mesh, and only the moving parts in the current room are animated.
const playroom10=[];
function tickAttic10(t){
 const here=underMode===1?cellarCell(player):-1;
 for(let a of playroom10){
  a.node.visible=a.i===here;
  if(a.node.visible)a.tick(t,time-a.start)
 }
}
function attic10(g,i,box){
 if(![0,10,24].includes(i))return;
 const x=i===0?34:i===10?-6:28,z=i===0?40:i===10?23:-70;
 const root=group(g,x,0,z),base=C8(i,x,0,z),node=group(scene,base.x,0,base.z);
 const a={i,node,start:-1000};node.visible=false;playroom10.push(a);
 const west=0x2b3040,slate=0x486179,red=0xc33039,ginger=0xf89332,leaf=0x257866,sky=0x3883ba,sea=0x39b7ba,
 gold=0xf9be4e,mustard=0xd69338,wood=0xae6237,oak=0x693826,pearl=0xffedcc,ink=0x171e30,paper=0xe1d7b8;
 const e=(p,x,y,z,w,h,d,c)=>{const o=ball(p,x,y,z,1,c);o.scale.set(w,h,d);return o};
 function piece(fn){
   const d=new T.Group();fn(d);let o=batch(d);node.add(o);return o
 }
 function B(u,y,v,w,h,d,c){
  box(x+u,y,z+v,w,h,d);
  return cube(root,u,y,v,w,h,d,c)
 }
 function disc(o,x,y,z,r,h,c,n=12){let m=cyl(o,x,y,z,r,h,c,n);m.rotation.z=pi/2;return m}
 function felt(u,v,w,d){
   const m=mesh(root,flatGeo,shadowMat,u,.056,v);m.rotation.x=-pi/2;m.scale.set(w,d,1)
 }
 function use(bit,name,u,y,v,r,play){
  const at=base.clone().add(V(u,y,v));
  spare8(at,name,()=>{
    if(time-a.start<1.25)return;
    a.start=time;
    stats.trio10=(stats.trio10||0)|1<<bit;
    setStat('playthings10',bitCount(stats.trio10),true);save();play()
  },1,r,'trio'+bit)
 }
 if(i===0){
  // Brass rails pinned to sleepers. The locomotive still has June's star
  // and pulls a coal tender and a box of missing spare parts.
  const rx=15.4,rz=11.8,N=82;
  for(let j=0;j<N;j++){
   const t=j*tau/N,u=rx*sin(t),v=rz*cos(t),q=group(root,u,.08,v);
   q.rotation.y=Math.atan2(rz*sin(t),rx*cos(t));
   cube(q,0,0,0,.47,.157,3.39,j%4?wood:oak);
   for(let s of [-1,1])cube(q,0,.155,s*1.087,1.52,.154,.153,0xbfa57d)
  }
  felt(-5,0,18,12);
  // A tea tin used as a coal bunker, rough wooden sleepers and coal.
  B(-4,.92,-1,8.7,1.84,5.49,leaf);
  B(-4,1.96,-1,8.92,.28,5.68,mustard);
  for(let j=0;j<18;j++)mesh(root,new T.DodecahedronGeometry(.51+.28*abs(cos(j))),j%2?west:ink,-7+(j%6)*1.22,2.34+.34*sin(j)**2,-2.33+1.29*(j/6|0)).rotation.z=j*.52;
  box(x-4,2.49,z-1,7.66,.95,4.37);
  for(let j=0;j<4;j++)B(5,.28+j*.53,-1,2.58,.49,8.42,j%2?wood:oak);
  for(let s of [-1,1])cube(root,5,1.068,-1+s*2.42,2.75,2.15,.4,0xb29f7a);
  // Signal post and old power switch.
  B(-6,.285,14.51,3.03,.57,2.03,slate);cyl(root,-6,2.22,14.51,.236,3.32,mustard,9);
  B(-6,3.99,14.51,1.81,2.87,.83,ink);
  for(let j of [0,1])cyl(root,-6,4.59-j*1.24,15,.535,.29,flat(j?0x68ffd8:0xbd443e),10).rotation.x=pi/2;
  const cars=[];
  for(let n=0;n<3;n++)cars.push(piece(o=>{
   cube(o,0,1.19,0,3.02,.54,5.45,red);
   cube(o,0,.97,0,2.1,.4,5.79,ink);
   for(let s of [-1,1])for(let j of [-1,1]){
    disc(o,s*1.09,.82,j*1.56,.527,.364,ink);
    disc(o,s*1.28,.82,j*1.56,.415,.127,mustard)
   }
   if(!n){
    cyl(o,0,2.13,.8,1.1,3.32,leaf).rotation.x=pi/2;
    cyl(o,0,2.13,2.53,.99,.21,west).rotation.x=pi/2;
    cyl(o,0,2.13,2.66,.538,.19,flat(0xffdd89)).rotation.x=pi/2;
    for(let j of [.09,2.19])cyl(o,0,2.13,j,1.14,.147,gold).rotation.x=pi/2;
    cyl(o,0,3.68,1.58,.471,1.22,ink);cyl(o,0,4.31,1.58,.643,.39,red);
    cube(o,0,2.68,-1.53,2.86,2.59,2.08,red);
    cube(o,0,4.11,-1.53,3.42,.42,2.64,west);
    for(let s of [-1,1])disc(o,s*1.44,3.12,-1.5,.59,.135,flat(0xffe49c));
    cube(o,0,1.15,2.86,3.31,.61,.374,mustard)
   }else{
    let c=n===1?sky:leaf;
    for(let s of [-1,1]){
     cube(o,s*1.33,1.956,0,.22,1.21,5.28,c);
     cube(o,0,1.959,s*2.56,2.53,1.12,.213,c)
    }
    for(let j=0;j<4;j++){
     const u=.43*(j%2?1:-1),v=-1.56+j;
     if(n===1)mesh(o,new T.DodecahedronGeometry(.84),ink,u,2.11,v);
     else cube(o,u,2.37,v,1.5,1.62,1.31,[gold,red,sky,pearl][j]).rotation.y=j*1.12
    }
   }
  }));
  const smoke=Array.from({length:6},()=>ball(node,0,0,0,.8,0xc3c8cb));
  let progress=0,prize=true;
  use(0,'Blow the whistle',-5,.22,16.4,4.38,()=>{
   progress=0;prize=false;sfx('whistle');toast('Last train home','Catch the green caboose for +300',3,2.58)
  });
  a.tick=(t,age)=>{
   if(age<20)progress=min(2*tau,progress+t*.68);
   for(let j=0;j<3;j++){
    let q=progress-.452*j,m=cars[j];m.position.set(rx*sin(q),0,rz*cos(q));m.rotation.y=atan2(rx*cos(q),-rz*sin(q))
   }
   for(let j=0;j<smoke.length;j++){
    const q=smoke[j];q.visible=age<18.4;if(!q.visible)continue;
    let u=(age*.91+j/6)%1,v=progress+.11-u*.59;
    q.position.set(rx*sin(v),4.29+u*6.42,rz*cos(v));q.scale.setScalar(.73*(.6+u)*sin(u*pi))
   }
   if(!prize&&age<18.5&&player.y<4.2&&hypot(player.x-base.x-cars[2].position.x,player.z-base.z-cars[2].position.z)<3.19){
    prize=true;sfx('star');spark(player,24,gold,5);point(300,false);toast('Special delivery!','+300',3,1.48)
   }
  }
 }else if(i===10){
  // A carved wooden family with brass winding keys, beside its half-painted box.
  const ducks=[];
  for(let j=0;j<4;j++){
   let o=piece(d=>{
    e(d,0,1.22,0,1.11,.94,1.29,gold);
    e(d,0,2.34,.61,.972,.96,.943,gold);
    e(d,0,2.18,1.55,.639,.19,.55,ginger);
    e(d,0,1.57,-1.05,.593,.49,.62,mustard).rotation.x=.49;
    for(let s of [-1,1]){
     e(d,s*.499,2.53,1.38,.149,.177,.147,ink);
     e(d,s*.5,2.58,1.49,.058,.065,.064,pearl);
     e(d,s*.96,1.37,-.2,.29,.5,.823,j%2?ginger:mustard);
     for(let k of [-1,1])disc(d,s*.762,.361,k*.62,.352,.231,red,10)
    }
    if(!j){cyl(d,0,3.23,.565,.875,.162,leaf);cyl(d,0,3.56,.565,.625,.59,leaf)}
    cyl(d,0,2.31,-.61,.09,1.16,oak,7);
    for(let s of [-1,1])ring(d,s*.246,2.82,-.61,.265,.081,0xffd885)
   });
   o.scale.setScalar(!j?1:.664);
   ducks.push(o)
  }
  B(-7,.21,-1,7.09,.419,10.72,slate);
  for(let s of [-1,1]){
    B(-7+s*3.29,1.04,-1,.49,2.08,10.72,sky);
    B(-7,1.05,-1+5.09*s,6.07,2.06,.51,sky)
  }
  for(let j=0;j<17;j++){
   let v=j*.95,d=1+(j%3)*.34;
   cube(root,-7+1.79*sin(j*31),.61+.09*j,-1+3.61*cos(j*2.4),d,.22,.8,j%3?paper:pearl).rotation.y=v
  }
  // A pencil stub, shavings, and two fallen paint pots.
  cyl(root,-5.15,.26,6.41,.26,9.4,gold,6).rotation.z=pi/2;
  mesh(root,new T.ConeGeometry(.262,1.43,6),paper,.26,.26,6.41).rotation.z=-pi/2;
  for(let j=0;j<2;j++){
    const a=5.88+j*3.03,b=-4.74+j*1.64,c=j?sky:red;
    cyl(root,a,1,b,1.19,2,slate,12);
    cyl(root,a,2.037,b,1.23,.17,pearl);cyl(root,a,2.13,b,1.12,.056,c);
    box(x+a,1.08,z+b,2.19,2.16,2.19);
    e(root,a-1.19,.035,b+1.85,2.31,.031,1.42,c)
  }
  felt(-7,-1,13,18);
  const reset=()=>ducks.forEach((d,j)=>{d.position.set(0,.01,3.33-j*2.76);d.rotation.set(0,.2*sin(j*2.2),0)});
  reset();let chirp=0;
  use(1,'Wind up the ducks',0,.15,5.58,4.63,()=>{
   sfx('squeak9');toast('Make way!','They’ll follow you for 45 seconds',4,2.32)
  });
  a.tick=(t,age)=>{
   if(age>45){reset();return}
   if(time>chirp){sfx('squeak9');chirp=time+random(3.9,7.3)}
   for(let j=0;j<ducks.length;j++){
    let o=ducks[j],p=o.position,target=j?ducks[j-1].position:V(player.x-base.x,0,player.z-base.z);
    let u=target.x-p.x,v=target.z-p.z,d=hypot(u,v),s=min(t*(12.9+j),max(0,d-(j?2.55:3.22)));
    if(s>.001){
     let ax=p.x+s*u/d,az=p.z+s*v/d;
     const free=(x,z)=>!uNearby(base.x+x,base.z+z).some(q=>q.y1<1.81&&q.y2>.45&&inside(q,base.x+x,base.z+z,.56));
     if(free(ax,p.z))p.x=ax;
     if(free(p.x,az))p.z=az;
     o.rotation.y+=delta(atan2(u,v),o.rotation.y)*(1-Math.exp(-t*7))
    }
    o.rotation.z=sin(time*(s>.01?15:4)+j)*(s>.01?.165:.048)
   }
  }
 }else{
  // A forgotten spring cat, skates with striped socks and a knitted scarf.
  const scarf=group(root,-6.67,.08,4.7);scarf.rotation.y=-.4;
  for(let j=-8;j<=8;j++)cube(scarf,0,0,j*.76,3.64,.143,.76,j%4===0?gold:j%4===1?pearl:leaf);
  for(let s of [-1,1])for(let j=0;j<9;j++)cube(scarf,-1.56+j*.39,0,s*6.83,.135,.088,.89,pearl);
  for(let j=0;j<2;j++){
   let x=5.01+j*2.96,z=-6.62+j*2.21;
   roundBox(root,x,1.68,z,2.94,2.08,6.35,pearl,.61);roundBox(root,x,3.1,z-1.28,2.86,3.55,3.54,red,.45);
   cube(root,x,4.69,z-1.28,3.06,.57,3.71,pearl);
   for(let k=-1;k<=1;k++)cube(root,x,2.78,z+.69+k*.51,1.93,.136,.229,red);
   for(let s of [-1,1])for(let u of [-1,1])disc(root,x+s*1.315,.78,z+2.01*u,.74,.53,sea,11);
   box(28+x,1.3,-70+z,2.93,2.6,6.35);box(28+x,3.8,-70+z-1.28,2.84,2.39,3.54)
  }
  felt(0,0,16,14);
  B(0,2.68,0,7.61,5.36,7.54,red);
  cube(root,0,2.69,3.82,6.48,4.35,.23,leaf);
  starStamp(root,0,2.71,4.07,1.75,gold);
  for(let s of [-1,1]){
   cube(root,s*3.42,2.64,3.89,.46,5.28,.41,gold);
   for(let k=0;k<5;k++)cube(root,s*3.85,2.63,-2.84+k*1.42,.19,4.71,.68,k%2?gold:pearl)
  }
  cube(root,0,5.37,0,8.1,.44,8.15,gold);cube(root,0,5.63,0,6.83,.168,6.72,ink);
  box(x,5.51,z,8.06,.396,8.12);
  disc(root,-4.37,2.8,0,.25,1.31,gold);
  cube(root,-5.18,2.86,.88,.46,.49,2.11,sky);disc(root,-5.61,2.86,1.83,.49,1.11,red);
  const cat=piece(o=>{
    e(o,0,0,0,2.6,2.33,2.18,0x443253);
    for(let s of [-1,1]){
      mesh(o,new T.ConeGeometry(1.1,2.71,8),0x513663,s*1.59,1.75,0).rotation.z=-s*.34;
      e(o,s*1.01,.33,1.89,.69,.737,.24,flat(0xffdd4a));
      e(o,s*1.01,.33,2.12,.152,.51,.096,west);
      e(o,s*.466,-.71,1.96,.65,.49,.277,pearl);
      e(o,s*2.38,-1.56,1.32,.71,.65,.65,0xefba9c);
    }
    e(o,0,-.413,2.32,.31,.19,.14,red)
  });
  const coil=piece(o=>{
   const p=[];for(let j=0;j<=72;j++)p.push(V(1.07*sin(j*pi/6),j/9,1.07*cos(j*pi/6)));
   mesh(o,new T.TubeGeometry(new T.CatmullRomCurve3(p),82,.154,5,false),0xa7bdc9)
  });
  coil.position.y=5.47;
  use(2,'Turn the crank',-3,.24,5.93,5.16,()=>{
   launchReset();vel.y=39.7;grounded=false;springUntil=time+1.47;springTop=player.y+29;
   spark(player,27,gold,7);sfx('pad');toast('Spring kitty!','Steer toward the high shelves',3,1.8)
  });
  a.tick=(t,age)=>{
   const active=age<7,up=active?min(1,age*4,7-age):0;
   cat.visible=coil.visible=active;
   const q=up*(1+.25*sin(age*8)*Math.exp(-age*.4));
   cat.position.y=5.43+q*9.7;
   cat.rotation.z=.18*sin(time*4);cat.rotation.y=.63*sin(time*2.6);
   cat.scale.setScalar(active?min(1,.18+q*1.35):0);coil.scale.y=q;
  }
 }
}

// Two tiny prototypes that fell from the workbench.
function labfloor10(g,i,box){
 if(i!==4)return;
 const midnight=0x162738,rose=0xf05555,cream=0xffe2aa,brass=0xe19a42,iron=0x436578,steel=0xb9cbd1,
  mint=flat(0x70ffd4),ember=flat(0xffb657),white=flat(0xf6fff4),wine=0x8e324a;
 function shade(x,z,w,d){
   const a=mesh(g,flatGeo,shadowMat,x,.068,z);a.rotation.x=-pi/2;a.scale.set(w,d,1)
 }
 function action(x,z,name,k,stat){
   const state={t:-120};
   spare8(C8(i,x,.7,z),name,()=>{
    if(time-state.t<1.5)return;
    state.t=time;setStat(stat,1,true);save();sfx('click8')
   },1,4.35,k);
   return state
 }
 // June stuck five little eyes to Rowan's perpetual motion experiment.
 // The cradled beads stay still while a single end ball swings.
 {
   const x=-50,z=16,p=group(g,x,0,z);
   const state=action(x,z+6.83,'Start the cradle','hushCradle10','cradle10');
   shade(x,z,22,10);
   for(let [h,y,w,d,c] of [[.38,.19,15.3,7.46,midnight],[.24,.5,14.74,7.08,brass],[.19,.715,14.39,6.77,iron]]){
    roundBox(p,0,y,0,w,h,d,c,.13);box(x,y,z,w,h,d)
   }
   for(let s of [-1,1]){
    const u=2.59*s;
    cyl(p,0,8.52,u,.175,13.2,steel,8).rotation.z=pi/2;
    for(let k of [-1,1]){
     const a=k*6.32;
     cyl(p,a,4.61,u,.21,7.88,brass,9);
     cyl(p,a,1.1,u,.44,.71,midnight,8);
     ball(p,a,8.52,u,.39,brass,8);
     box(x+a,4.51,z+u,.53,8.1,.53)
    }
   }
   for(let s of [-1,1])box(x,8.52,z+s*2.59,13.43,.4,.35);
   cyl(p,0,1.01,3.06,.86,.47,midnight,14);
   cyl(p,0,1.37,3.06,.63,.31,rose,14);
   let a=new T.Group(),beads=[];
   for(let k=-2;k<=2;k++){
    const b=pivot10(a,'bead'+k,k*2.09,8.53,0,q=>{
     for(let s of [-1,1]){
      pillar9(q,0,0,2.59*s,0,-4.49,.33*s,.044,0x8795a7,5);
      cyl(q,0,0,2.59*s,.248,.29,midnight,8).rotation.z=pi/2
     }
     oval10(q,0,-4.87,0,1.04,1.04,1.04,steel,12);
     oval10(q,-.43,-4.29,.73,.22,.13,.096,white,8);
     oval10(q,0,-4.88,.811,.671,.46,.26,midnight,10)
    });
    const eye=pivot10(b,'pupil',0,-4.88,1.06,q=>{
     oval10(q,0,0,0,.316,.341,.139,k===0?ember:mint,10);
     oval10(q,0,0,.13,.103,.256,.054,midnight,8);
     ball(q,-.115,.133,.123,.054,white,6)
    });
    beads.push({b,eye})
   }
   let prev=0;
   move10(i,x,0,z,a,(o,t,root)=>{
    const age=t-state.t,live=age<17;
    const s=live?min(1,age*4,(17-age)*.62):0;
    const turn=age*4.3,beat=Math.floor(turn/pi);
    if(live&&prev!==beat&&beat>0&&player.distanceToSquared(root.position)<430)sfx('pop');
    prev=beat;
    for(let j=0;j<beads.length;j++){
     const {b,eye}=beads[j];
     b.rotation.z=s*(j===0?min(0,sin(turn)):j===4?max(0,sin(turn)):0)*.98;
     eye.visible=live?age>.65+j*.24:((t+j*.57)%8<.26);
     eye.scale.y=clamp(.57+sin(t*4.9+j*.61)*.68,.065,1);
     eye.position.x=.22*sin(t*2+j*.19)
    }
   })
 }
 // A stamped brass moth on a wind-up spool. A bent key still turns.
 {
   const x=26,z=42,p=group(g,x,0,z);
   const state=action(x,z+5.34,'Wind the moth','hushMoth10','daywing10');
   shade(x,z,12,11);
   for(let [r,y,h,c] of [[4.05,.22,.43,midnight],[3.66,.56,.27,brass],[3.52,1.52,1.62,wine],[3.68,2.42,.29,brass],[3.28,2.64,.19,midnight]]){
    cyl(p,0,y,0,r,h,c,26);
    for(let [u,v] of [[1.85,.94],[1.47,1.47],[.94,1.85]])box(x,y,z,u*r,h,v*r)
   }
   ring(p,0,2.81,0,2.55,.079,ember).rotation.x=pi/2;
   for(let j=0;j<12;j++){
    let a=j*pi/6;
    cube(p,3.52*sin(a),1.52,3.52*cos(a),.53,.53,.12,brass).rotation.set(0,a,pi/4,'YXZ');
    cyl(p,2*sin(a),2.78,2*cos(a),.125,.12,brass,8)
   }
   cyl(p,0,1.47,3.85,.27,1.14,iron,8).rotation.x=pi/2;
   const key=new T.Group();
   for(let s of [-1,1])ring(key,.694*s,0,0,.67,.157,brass);
   cube(key,0,0,0,.44,.63,.38,brass);
   move10(i,x,1.47,z+4.29,batch(key),(o,t)=>{o.rotation.z=min(1,(t-state.t)/1.4)*tau*3});
   const moth=new T.Group(),wings=[];
   pivot10(moth,'bug',0,0,0,q=>{
    oval10(q,0,0,0,.66,1.07,.55,brass);
    for(let k of [-1,0,1])cyl(q,0,-.36+k*.33,0,.66-.073*(1-k),.16,wine,12);
    oval10(q,0,.87,.26,.93,.77,.67,midnight,12);
    for(let s of [-1,1]){
     pillar9(q,.28*s,1.32,.18,.91*s,2.17,0,.046,brass,6);
     ball(q,.91*s,2.17,0,.141,ember,8);
     oval10(q,.371*s,.93,.872,.167,.296,.104,mint,9);
     oval10(q,.35*s,.78,.98,.074,.064,.041,white,7)
    }
   });
   for(let s of [-1,1])wings.push(pivot10(moth,'wing'+s,.38*s,.2,-.11,q=>{
     for(let j of [1,-1]){
      let x=s*(j===1?1.92:1.38),w=j===1?2.24:1.59,a=s*j*.54;
      oval10(q,x,j*.95,0,w,.95,.185,brass,10).rotation.z=a;
      oval10(q,x,j*.95,.068,w-.19,.77,.207,j===1?0x12aab4:0x196681,10).rotation.z=a;
      oval10(q,x*1.29,j*1.24,.21,.411,.411,.09,midnight,9);
      oval10(q,x*1.29,j*1.24,.301,.25,.25,.075,j===1?mint:ember,8)
     }
   }));
   move10(i,x,3.92,z,moth,(o,t)=>{
    let a=t-state.t,h=clamp(min((a-1)*.72,(17-a)*.56),0,1);
    h=h*h*(3-2*h);
    const flap=clamp(min((a-.36)*2.1,(17.56-a)*1.5),0,1);
    o.position.set(h*7.7*sin(a*.88),h*(6.6+2.62*sin(a*.83))+.046*sin(t*3),h*4.68*sin(a*1.76));
    o.rotation.set(-.2*h,.31*sin(t*1.51)+h*.59*cos(a*.88),-.18*h*sin(a*.88));
    for(let j=0;j<2;j++)wings[j].rotation.y=(j===0?1:-1)*(.89+.074*sin(t*2.4)+flap*(.73*sin(17*a)-.58))
   })
 }
}

// Saturday night in the cinema, Sunday morning in the preserves room.
function underseat10(g,i,box){
 if(i!==17&&i!==21)return;
 const D=0x253040,R=0xe04a40,B=0x347bb8,G=0x3f9781,C=0xffe5af,Y=0xffbf43,W=0x905032,Tan=0xd58f59,oak=0x65352c,L=flat(0xffe69d),sides=[-1,1],rnd=seed8(i*465);
 const b=(...a)=>cube(g,...a),K=(x,y,z,w,h,d,c)=>{box(x,y,z,w,h,d);return b(x,y,z,w,h,d,c)};
 const E=(x,y,z,w,h,d,c)=>{const a=mesh(g,new T.SphereGeometry(1,9,6),c,x,y,z);a.scale.set(w,h,d);return a};
 const J=(x,y,z,r,h,c,n=10,r2=r)=>cyl(g,x,y,z,r,h,c,n,r2),loop=(x,y,z,r,s,c)=>mesh(g,new T.TorusGeometry(r,s,5,18),c,x,y,z);
 const rod=(...a)=>pillar9(g,...a),flick=(x,z,c,r=1)=>{let o=mesh(g,flatGeo,shadowMat,x,.119,z);o.rotation.x=-pi/2;o.scale.set(c,r,1)};
 if(i===17){
  // June made this convertible from a delivery box, two bottle tops and a tail lamp.
  const x=24,z=43;
  flick(x,z,19,22);
  K(x,1.27,z,11,1.46,16,Tan);
  K(x,2.79,z-5.36,10.92,1.60,5.16,R);
  K(x,2.81,z+6.35,10.88,1.65,3.19,R);
  K(x,2.45,z+1.38,9.05,.9,4.41,0x2e6870);
  K(x,2.823,z+4.29,9.18,1.69,1.12,G);
  for(let s of sides){
   let a=x+s*5.25;
   K(a,2.83,z+.99,.62,1.63,7.51,R);
   b(a,3.69,z+.99,.71,.14,7.39,C);
   b(x+s*1.20,3.63,z-5.36,1.12,.118,5.08,C);
   b(x+s*1.20,3.67,z+6.35,1.12,.112,3.10,C);
   for(let t of sides){
    let u=z+5.06*t;
    J(a+s*.36,1.96,u,1.96,.92,D,14).rotation.z=pi/2;
    J(a+s*.883,1.96,u,1.37,.21,C,14).rotation.z=pi/2;
    J(a+s*1.045,1.96,u,.899,.18,B,12).rotation.z=pi/2;
    J(a+s*1.17,1.96,u,.351,.19,L,9).rotation.z=pi/2;
    box(a+s*.62,1.875,u,1.02,3.64,3.45)
   }
   J(x+s*3.81,2.79,z-8.08,.78,.35,D,12).rotation.x=pi/2;
   J(x+s*3.81,2.79,z-8.29,.61,.13,L,12).rotation.x=pi/2;
   J(x+s*3.81,2.76,z+8.07,.65,.29,0xa22e46).rotation.x=pi/2;
   b(x,1.19,z+8.18*s,10.9,.48,.62,D)
  }
  for(let j=-2;j<=2;j++)b(x+j*.84,2.69,z-8.017,.5,.85,.19,D);
  rod(22,3.12,40.21,22,4.11,41.6,.15,D);
  loop(22,4.11,41.6,1.02,.137,D).rotation.x=-.43;
  J(22,4.11,41.6,.31,.3,Y).rotation.x=pi/2-.43;
  for(let j=0;j<3;j++)rod(22,4.11,41.6,22+sin(j*tau/3),4.11+.9*cos(j*tau/3),41.6-.41*cos(j*tau/3),.079,D);
  spare8(C8(17,24,1.24,33.35),'Start the drive-in',()=>{
    warp(cx8(17)+22,2.91,cz8(17)+44,-.42);setStat('driveIn10',1,true);
    do8(17,player.clone().addScaledVector(up,1.61));sfx('quack');
    yaw=playerAngle=-.39;pitch=.073;lookTime=15;cameraStep(.02,true)
  },1,4.83,'driveIn10');
  // Paper 3D glasses left behind the seats.
  for(let s of sides){
   let a=-28+s*4.33;
   b(a,.27,19.15,8.55,.29,5.13,C);
   b(a,.436,19.15,6.86,.087,3.95,s>0?B:R);
   b(-28+s*7.72,.64,19.16,1.07,.38,9.81,C).rotation.y=s*.204;
   b(-28+s*7.72,.866,19.16,.51,.082,3.12,B).rotation.y=s*.204
  }
  // Split candy bag and a trail of lentil-shaped chocolates across the aisle.
  let wrap=group(g,44,.63,24);wrap.rotation.y=.48;
  cube(wrap,0,0,0,8.42,1.11,5.82,0x65419b);
  box(44,.57,24,7.52,1.12,5.62);flick(44,24,14,11);
  for(let s of sides){
    cube(wrap,3.72*s,.014,0,.76,1.17,5.9,Y);
    for(let j=-3;j<4;j++)cube(wrap,4.42*s,.21,j*.751,.46,.51,.681,0xa875d9)
  }
  for(let j=0;j<19;j++){
   let a=8*j,x=j<6?41+rnd()*6:37+rnd()*11,z=j<6?24+sin(a):28+rnd()*6;
   E(x,j<6?1.33:.34,z,.79,.31,.77,[Y,G,R,0xf08a49,B,C][j%6])
  }
  // Unwound home-movie reel and a curled ribbon of perforated film.
  J(-46,.79,-35,5.62,1.21,D,21);J(-46,1.4,-35,5.94,.34,0x758ea4,21);
  box(-46,.79,-35,9.71,1.58,9.71);
  for(let j=0;j<7;j++)J(-46+3.84*sin(j*tau/7),1.59,-35+3.84*cos(j*tau/7),1.279,.106,D);
  J(-46,1.65,-35,1.36,.21,Y);J(-46,1.78,-35,.61,.12,D);
  let old=V(-41,.87,-35);
  for(let j=1;j<=22;j++){
   let at=V(-41+1.26*j,.77,-35+2.71*sin(j*.474)),m=old.clone().lerp(at,.5),a=atan2(old.z-at.z,at.x-old.x);
   b(m.x,m.y,m.z,old.distanceTo(at)+.09,1.29,.081,0x352533).rotation.y=a;
   b(m.x,m.y+.47,m.z,.53,.147,.129,Tan).rotation.y=a;old=at
  }
 }else{
  // Hand-cranked press with oak slats and a little bottle of fizzy juice.
  const x=29,z=33;
  flick(x,z,20,19);
  K(x,1.82,z,12.14,1.08,10.16,oak);
  for(let s of sides){
   K(x+s*5.22,8.51,z,1.44,16.97,1.88,Tan);
   for(let t of sides)K(x+4.45*s,.64,z+3.77*t,1.24,1.29,1.41,W);
   J(x+s*5.22,15.48,z+1.03,.47,.26,D,8).rotation.x=pi/2
  }
  K(x,15.34,z,14.64,1.49,1.81,oak);
  J(x,5.59,z,4.41,6.34,oak,14);box(x,5.62,z,8.01,6.42,8.01);
  for(let j=0;j<18;j++){
   let a=j*tau/18;
   b(x+4.27*sin(a),5.58,z+4.27*cos(a),1.38,6.52,.57,j%3?W:Tan).rotation.y=a
  }
  for(let y of [3.33,7.96])J(x,y,z,4.71,.56,D,18);
  J(x,13.67,z,.55,10.12,D,12);
  for(let j=0;j<13;j++)J(x,10.61+j*.604,z,.71,.24,0x895e38);
  J(x,10.31,z,4.18,.82,Tan,14);box(x,9.44,z,7.41,2.52,7.41);
  for(let j=0;j<11;j++)E(x+3.12*sin(j*tau/11),9.11,z+3.12*cos(j*tau/11),1.15,1.23,1.13,j%2?R:Y);
  rod(x-6,18.46,z,x+6,18.46,z,.53,D);E(x+6,18.46,z,1.04,1.04,1.04,R);
  J(x,1.75,z-6,1.23,3.45,0xc56720,12);J(x,3.93,z-6,.68,1.43,0x85643e);
  J(x,1.74,z-6,1.264,1.36,C);J(x,4.52,z-6,.78,.33,Y);
  box(x,2.33,z-6,2.29,4.63,2.29);
  spare8(C8(21,29,1,24.43),'Pop the cork',()=>{
    launchReset();grounded=false;vel.y=33;springUntil=time+1.26;springTop=player.y+20.19;
    setStat('cider10',1,true);sfx('pop');sfx('splash');wave(player,0xffc751,5.6);
    for(let j=0;j<4;j++)spark(player.clone().addScaledVector(up,.36+j*.67),11,j%2?0xffc251:0xffefbf,10)
  },1,3.58,'cider10');
  // Windfalls, a forgotten fruit box and a little wooden worm.
  K(-28,2.38,-24,13.75,4.75,10.31,W);
  for(let j=0;j<3;j++)b(-28,.81+j*1.57,-18.72,13.8,1.27,.37,Tan);
  for(let j=0;j<14;j++){
   let a=j%4*3.13-(j<12?32.6:31.13),h=j<12?4.84:6.98,t=j<12?-27+Math.floor(j/4)*3.1:-22.48;
   E(a,h,t,1.65,1.64,1.73,[R,Y,0x90af4c][j%3]);rod(a,h+1.36,t,a+.36,h+2.08,t,.11,oak)
  }
  box(-28,5.18,-24,12.99,2.16,9.7);
  box(-29.58,7.18,-22.48,5.42,1.96,2.36);
  for(let j=0;j<7;j++){
   let a=-25+j*1.91,h=1.22,t=-12+2.53*sin(j*7);
   E(a,h,t,1.29,1.21,1.25,j%2?Y:R);
   b(a+.246,h+1.23,t,1.48,.12,.79,G).rotation.z=.38;box(a,h,t,1.96,1.99,1.96)
  }
  for(let j=0;j<6;j++)E(-18+1.74*j,1.13+.64*abs(sin(j)),29+2*sin(j),1.2,1.22,1.16,j%2?0xd7c346:G);
  for(let s of sides){E(-9.26,2.18,27.98+s*.549,.36,.41,.4,C);E(-8.963,2.21,27.96+s*.549,.176,.19,.22,D)}
  // A dropped canvas gardening glove, with a line of seed packets.
  K(-32,.54,6,6.12,1,6.94,0x527375);
  for(let j=0;j<4;j++)b(-34.41+j*1.51,.46,1.22,1.34,.75,4.68-abs(j-1.5),G);
  b(-28.54,.51,4.63,2.2,.77,4.36,G).rotation.y=-.78;
  for(let j=0;j<4;j++){
   const k=group(g,-4+j*3.56,.144+j*.025,-40+sin(j*2.53));k.rotation.y=j*.23;
   cube(k,0,0,0,3.64,.147,5.71,C);cube(k,0,.109,0,3.57,.096,1.32,j%2?G:R);
   for(let n=-1;n<=1;n++)cyl(k,n*.94,.146,1.26,.36,.098,Y,7)
  }
 }
}

// June's unfinished games in the great room. Most are playable from either side.
function relics10(g,i,box){
 const tan=0xe9a15d,bone=0xffe8bc,dark=0x202242,red=0xcd3150,teal=0x1e9e91,sea=0x256489,iris=0x6053b3,
 amber=0xffbc3e,lime=0x7dbe59,wood=0x8e4d38,ink=0x1b1b2a,cream=0xfff6e4;
 const colors=[teal,red,amber,sea,iris,lime],R=seed8(235),B=(...a)=>roomBox9(g,box,...a);
 const link=(x,z,label,k,r,fn)=>spare8(C8(i,x,.7,z),label,fn,1,r,k);
 function book(x,z,y,w,d,h,col){
  B(x,y+h/2,z,w,h,d,col);cube(g,x+.15,y+h/2,z,w-.09,h*.69,d+.12,bone);
  cube(g,x-w*.47,y+h/2,z,w*.091,h+.05,d+.15,col);
  for(let j of [-1,1])cube(g,x-w*.49,y+h/2,z+j*d*.36,w*.071,h+.126,.37,amber)
 }
 function crayon(x,z,tint,angle){
   let p=group(g,x,.405,z);p.rotation.y=angle;
   for(let [y,r,h,c] of [[0,.41,7,tint],[0,.426,4.7,bone],[0,.438,4.03,tint],[1.59,.449,.115,dark],[-1.59,.449,.115,dark]])cyl(p,0,0,y,r,h,c,10).rotation.x=pi/2;
   mesh(p,new T.ConeGeometry(.41,1.04,10),tint,0,0,3.98).rotation.x=pi/2
 }
 function kick(x,z,y,dx,dz){
  launchReset();grounded=false;vel.y=y;vel.x+=dx;vel.z+=dz;
  spark(player,23,amber,6);sfx('pad')
 }
 // Masking tape and hardcover gutters. You choose the line by standing behind the ball.
 {
  const x=87,z=-94,P=group(g,x,0,z);
  for(let side of [-1,1]){
   cube(P,side*10,.054,0,.43,.095,53,bone);
   for(let j=-1;j<=1;j++)book(x+side*13.55,z+j*16,0,5.6,15.85,1.65+.11*j,colors[j+2+side]);
  }
  for(let j=-4;j<=4;j++){
    cube(P,j*2.12,.053,10,.41,.09,1.3,red);
    cyl(P,j*2.12,.079,5,.25,.07,amber,8)
  }
  const pieces=new T.Group(),pins=[];let shot=-20,spin=0,scored=0;
  const ballGroup=group(pieces,0,1.69,21);
  ball(ballGroup,0,0,0,1.71,0x2d8aa3);
  for(let q of [-1,1])ring(ballGroup,0,.51*q,0,1.64,.125,amber).rotation.x=pi/2;
  for(let j of [-1,0,1])ball(ballGroup,j*.47,1.59,.31*(j===0?-1:1),.21,ink,7);
  for(let n=0;n<4;n++)for(let u=0;u<=n;u++){
   let a=group(pieces),v=(u-n/2)*4,b=-9-3.62*n;
   let pin=pivot10(a,'skittle',0,0,0,p=>{
    cyl(p,0,.74,0,1.07,1.4,bone,11,.76);cyl(p,0,1.88,0,.49,1.15,bone,10,2.15);
    cyl(p,0,2.98,0,.42,1.31,cream,10);
    for(let y of [2.69,3.18])cyl(p,0,y,0,.476,.28,red,12);
    ball(p,0,3.94,0,.79,bone)
   });
   pins.push({pin,x:v,z:b,fallen:false});a.position.set(v,0,b)
  }
  move10(i,x,0,z,pieces,(o,t)=>{
   let a=t-shot;
   const p=ballGroup.position,r=clamp(a*22,0,47);
   ballGroup.visible=a<2.16||a>5.3;
   p.z=a>5.3?21:21-r;p.x=a>5.3?0:r*spin;
   ballGroup.rotation.x=-r*.65;
   for(let b of pins){
    const h=clamp((a-(21-b.z)/22+.12)*3.2,0,1);
    const hit=abs(b.x-(21-b.z)*spin)<3.42+.245*(-b.z-8);
    if(hit&&h>0&&a<3&&!b.fallen){
     b.fallen=true;scored++;setStat('pins10',1);point(50,false);sfx('pop');spark(C8(i,x+b.x,2,z+b.z),6,amber,5);
     if(scored===10)toast('Strike!','All ten went down',4,1.92)
    }
    let v=hit&&a<5.3?h:0;
    b.pin.rotation.x=-1.53*v;b.pin.rotation.z=(b.x*.044-.62*spin)*v;
    b.pin.position.set(.33*b.x*v,.87*v,-1.46*v)
   }
  });
  link(x,z+22.66,'Roll the ball','bowl10',5.93,()=>{
    if(time-shot<2.45)return;
    shot=time;scored=0;spin=clamp((cx8(i)+x-player.x)*.033,-.153,.153);
    for(let b of pins)b.fallen=false;
    yaw=0;pitch=-.06;lookTime=3.1;sfx('floor8')
  })
 }
 // Tabletop domino rally. The last tile knocks the lid off a tin of gold stars.
 {
  let tiles=new T.Group(),parts=[],start=-50;
  for(let j=0;j<27;j++){
    const u=sin(j*.353)*6,z=18-j*1.79;
    const q=group(tiles,u,0,z),t=pivot10(q,'tile',0,0,0,p=>{
     cube(p,0,1.49,0,1.68,2.98,.42,colors[j%6]);cube(p,0,1.49,.218,1.53,.067,.044,ink);
     for(let k of [-1,1])for(let l=0;l<1+(j+(k===1?2:1))%3;l++)cyl(p,(l-1)*.44,1.53+k*.74+(l-1)*.31,.25,.139,.085,bone,8).rotation.x=pi/2
    });q.rotation.y=-Math.atan2(2.11*cos(j*.353),1.79);parts.push(t)
  }
  const v=-14,w=-55;
  move10(i,v,.02,w,tiles,(o,t)=>{
   let a=t-start;
   for(let j=0;j<parts.length;j++)parts[j].rotation.x=-1.36*clamp((a-.11*j)*4,0,1)*clamp(7-a,0,1);
   if(a>=3.14&&a<4&&parts[0].userData.spill){
    parts[0].userData.spill=false;spark(C8(i,v+1,3.4,w-32),42,amber,14);sfx('star');setStat('tiles10',1,true)
   }
  });
  link(v,w+20.2,'Tip a domino','tiles10',4.65,()=>{if(time-start>4){parts[0].userData.spill=true;start=time;yaw=0;pitch=.016;lookTime=3.7;sfx('pop')}});
  cyl(g,v+1,1.34,w-32,3.62,2.68,teal,20);cyl(g,v+1,2.66,w-32,3.68,.31,amber,20);starStamp(g,v+1,2.85,w-32,2,bone,true);
  box(v+1,1.45,w-32,6.82,2.9,6.82)
 }
 // A rolled quilt supported by two stacks of cushions. Walk inside the fort.
 {
  let x=-50,z=78,roof=0x194264,accent=0xe16a4b;
  carpet9(g,x,z,42,33,0x2c5363,0xc87846);
  for(let u of [-1,1]){
   for(let j=0;j<3;j++){
    let xx=x+u*15,y=1.92+3.66*j;
    roundBox(g,xx,y,z,6.6,3.91,26,[accent,amber,0x507ca2][j],1.28);
    box(xx,y,z,6.6,3.91,26)
   }
   for(let n of [-1,1])cyl(g,x+u*12,6.1,z+12*n,.32,12.55,wood,10)
  }
  B(x,11.54,z,40,1.08,31,roof);
  for(let j=-6;j<=6;j++){
   cyl(g,x+j*3.1,12.08,z,1.61,31.34,j%3?roof:0x356896,8).rotation.x=pi/2;
   box(x+j*3.1,12.6,z,3.1,1.74,31.31);
   for(let n of [-1,1]){
    let y=10.51-.28*(j%3);
    mesh(g,new T.ConeGeometry(1.42,3.56,4),j%3?roof:0x356896,x+j*3.1,y,z+n*15.22).rotation.x=pi;
    ball(g,x+j*3.1,y-1.8,z+15.65*n,.36,flat(j%2?0xdbfffa:0xffdb6a),6)
   }
  }
  let stars=new T.Group();
  for(let j=0;j<19;j++){
    const star=group(stars,9.22*sin(j*1.36),4.64+3.43*sin(j*3),10*cos(j*3.3));
    starStamp(star,0,0,0,.51+R()*.45,j%2?0xffef90:0x68f7ff)
  }
  let glow=batch(stars);
  move10(i,x,0,z,glow,(o,t)=>{o.visible=!!stats.fort10;o.rotation.y=.28*sin(t*.8);o.position.y=.36*sin(t*3.61)});
  for(let j=0;j<3;j++)book(x-7,z+j*.16,.08+j*1.24,7.73,9,1.21,colors[j]);
  cyl(g,x+4,1,z,1.46,2,red,12);
  oval10(g,x+4,2,z,1.33,1.56,1.33,flat(0xffcb65));cyl(g,x+4,3.26,z,1.62,.38,teal,10)
  link(x+3,z+2,'Light the fort','hushFort10',4,()=>{setStat('fort10',1,true);sfx('star');spark(player,28,amber,7);protect8=time+24;hearts8=4;toast('Pillow fort','Shields full · Safe for 24 seconds',3,2.6)})
 }
 // A remote control off-roader. Race it around the hand-drawn rug.
 {
  const x=76,z=58;
  carpet9(g,x,z,73,37,0x35635e,0x7bb197);
  const points=[],at=a=>V(27*cos(a),.15,11*sin(a));
  for(let j=0;j<=48;j++)points.push(at(j*tau/48));
  for(let j=0;j<48;j++){
    let v=points[j],u=points[j+1],a=atan2(u.x-v.x,u.z-v.z);
    cube(g,x+(u.x+v.x)/2,.16,z+(u.z+v.z)/2,6,.083,u.distanceTo(v)+.43,dark).rotation.y=a;
    if(j%2)cube(g,x+v.x,.23,z+v.z,.315,.074,1.38,bone).rotation.y=a
  }
  let rig=new T.Group();
  roundBox(rig,0,1.44,0,3.57,1.36,6.35,red,.31);roundBox(rig,0,2.44,-.26,3.03,1.29,3.03,amber,.35);
  cube(rig,0,2.41,1.28,2.69,.77,.11,0x3c7890);
  for(let s of [-1,1]){
   for(let a of [-1,1]){
    cyl(rig,1.87*s,1.06,1.99*a,1.05,.88,ink,14).rotation.z=pi/2;
    cyl(rig,2.32*s,1.06,1.99*a,.51,.11,amber,10).rotation.z=pi/2
   }
   cube(rig,1.54*s,2.44,-.32,.087,.69,2.41,sea);ball(rig,1.12*s,1.53,3.19,.28,flat(0xffe898),7)
  }
  pillar9(rig,1.53,2.04,-2.51,1.92,4.91,-2.83,.062,ink);ball(rig,1.92,4.91,-2.83,.21,amber);
  let start=-50,caught=false;
  move10(i,x,0,z,batch(rig),(o,t)=>{
   let ago=t-start,a=(ago>=0&&ago<24?ago:0)*pi/4+pi/2;
   o.position.copy(at(a));o.rotation.y=atan2(-27*sin(a),11*cos(a));o.rotation.z=.04*sin(t*19);
   if(ago<24&&ago>.86&&!caught&&abs(player.y)<3&&hypot(player.x-cx8(i)-x-o.position.x,player.z-cz8(i)-z-o.position.z)<3.91){
    caught=true;kick(x,z,17,0,0);setStat('round10',1,true);toast('Bumper jumper','You caught the little truck!',4,2.36)
   }
  });
  let control=group(g,x+7,0,z+13.26);
  roundBox(control,0,.79,0,5.85,1.59,3.44,dark,.37);
  for(let n of [-1,1]){cyl(control,1.52*n,1.69,0,.64,.4,amber,12);ball(control,1.52*n,2.05,0,.51,red,8)}
  box(x+7,.78,z+13.26,5.85,1.56,3.44);
  link(x+6,z+16.8,'Start the truck','round10',5.7,()=>{start=time;caught=false;sfx('whistle');toast('Three laps!','Catch the truck to bounce',3,2.46)})
 }
 // Art supplies by the bottom of the steps, well away from the main runway.
 for(let j=0;j<2;j++){
  let x=24+j*7,z=14+j*5;
  cube(g,x,.071+j*.11,z,12,.092,16,bone).rotation.y=j*.14;
  for(let f of [-1,1])starStamp(g,x+2*f,.15+.11*j,z+1.62*f,2.1,colors[1+j+f],true)
 }
 for(let j=0;j<7;j++)crayon(20+R()*11,25+j*1.73,colors[j%6],R()*1.5);
 for(let j=0;j<4;j++){
  let x=27+j*2.5,z=-52+j*2;
  cyl(g,x,1.56,z,1.05,3.12,j%2?iris:teal,12);cyl(g,x,3.15,z,1.19,.38,amber,12);box(x,1.6,z,2,3.2,2)
 }
 for(let j=0;j<5;j++)book(-34,-68,1.47*j,11,14,1.43,colors[j]);
 for(let j=0;j<4;j++)crayon(-36+R()*6,-46+j*1.97,colors[(j+1)%6],R()-.35);
}

// Cast of the night shift. The live toys and the ones in suspension use the same joints.
const parts10=new Map(),kinetic10=[], tankGlass10=new Map();
function oval10(g,x,y,z,w,h,d,c,n=12){
 const o=mesh(g,new T.SphereGeometry(1,n,Math.max(5,n>>1)),c,x,y,z);o.scale.set(w,h,d);return o
}
function pivot10(g,k,x,y,z,make){
 const src=new T.Group();make(src);let o=batch(src);g.add(o);o.position.set(x,y,z);o.name=k;return o
}
function newborn10(k){
 if(parts10.has(k))return parts10.get(k).clone();
 const doll=new T.Group(),bone=0xf7ddb1,lemon=0xffba42,berry=0xe74360,cloth=0xa06489,ink=0x140f27,ruby=0xcb2347,
 metal=0x374565,cream=0xfff1db,teal=0x43b8ad,gold=0xcd8548,linen=0xc58960;
 const shine=flat([0,0,0,0,0xff8886,0x83ffe6,0xffcd7e,0xf292ff,0xff526b][k]),pale=flat(0xfffae1);
 const part=(...a)=>pivot10(doll,...a),E=oval10,B=cube,Y=cyl,O=ring;
 function cross(p,x,y,z,r,c){for(let a of [-.76,.76])B(p,x,y,z,r*.285,r*1.8,r*.21,c).rotation.z=a}
 function pupil(p,x,y,z,r){
  E(p,x,y,z,r,r*1.13,.43*r,ink);E(p,x,y,z+.32*r,r*.62,r*.87,r*.24,shine);E(p,x,y,z+.55*r,r*.22,r*.64,.09*r,ink);
  E(p,x-.21*r,y+.385*r,z+.63*r,.13*r,.13*r,.08*r,pale,8)
 }
 function rasp(p,y,z,r){
  E(p,0,y,z,r,.39*r,.29*r,ink);
  for(let a=-3;a<=3;a++)mesh(p,new T.ConeGeometry(.111*r,.26*r,6),cream,a*.232*r,y+.117*r,z+r*(.273-.014*a*a)).rotation.x=pi
 }
 if(k===4){
  // Spoolies. A spool of thread with snapping dressmaker's clips.
  part('body',0,0,0,p=>{
   Y(p,0,1.22,0,1.02,1.35,ruby,12);
   for(let h of [.48,2])Y(p,0,h,0,1.27,.21,bone,12);
   for(let j=0;j<5;j++)Y(p,0,.76+j*.24,0,1.057,.065,0xff6789,12);
   E(p,0,1.25,.88,.9,.58,.45,ink);pupil(p,0,1.27,1.19,.426);
   pillar9(p,.16,1.87,.13,.45,2.65,.09,.048,metal);ball(p,.45,2.65,.09,.216,shine,8)
  })
  for(let s of [-1,1])part('paw'+s,.82*s,.59,0,p=>{
   for(let j=-1;j<=1;j++){B(p,s*.49,-.19,j*.76,1.28,.3,.26,metal).rotation.z=-s*.34;E(p,s*1.06,-.47,j*.76,.34,.165,.26,lemon,8)}
  })
 }else if(k===5){
  // A cassette that remembers how to fly.
  part('body',0,1.42,0,p=>{
   roundBox(p,0,0,0,2.51,1.69,.98,0x208486,.21);
   B(p,0,.08,.49,2.18,1.14,.12,ink);
   for(let s of [-1,1]){pupil(p,s*.6,.11,.565,.44);B(p,.92*s,1,0,.32,.64,.54,gold).rotation.z=-s*.38}
   B(p,0,-.66,.56,1.34,.16,.18,bone);for(let n of [-1,0,1])B(p,n*.34,-.68,.678,.18,.28,.11,metal)
  })
  for(let s of [-1,1])part('paw'+s,s*1.11,1.62,0,p=>{
   for(let j=0;j<3;j++){let a=E(p,(1.15-.14*j)*s,.58-.56*j,0,1.31-.245*j,.345,.19,j?teal:shine,8);a.rotation.z=s*(.44-j*.19)}
  })
 }else if(k===6){
  // Thimble, a very soft failed attempt at a guard dog.
  part('body',0,0,0,p=>{
   E(p,0,3.26,0,2.59,2.7,2.05,cloth);E(p,0,2.85,1.13,1.79,1.99,1.1,bone);
   for(let j=0;j<5;j++)B(p,0,1.98+j*.41,2.24-.056*(j-2)**2,.56,.078,.12,ink).rotation.z=j%2?.31:-.48;
   for(let s of [-1,1])E(p,s*1.66,1.3,.58,1.19,1.29,1.52,s<0?cloth:linen);
   Y(p,0,5.15,0,2.55,.75,ruby);E(p,0,4.84,2.63,.76,.81,.39,lemon);cross(p,0,4.84,3.05,.43,ink)
  });
  part('head',0,7.21,.32,p=>{
   E(p,0,0,0,3.48,2.94,2.51,linen,18);
   for(let s of [-1,1]){
    let u=group(p,1.67*s,2.16,-.21);u.rotation.z=-s*(s<0?.19:.91);
    E(u,0,1.76,0,1.16,2.88,.87,s<0?linen:cloth);E(u,0,1.83,.63,.68,2.1,.4,berry);
    if(s<0){E(p,-1.26,.48,2.05,1.09,1.13,.42,ink);cross(p,-1.26,.48,2.53,.84,shine)}
    else pupil(p,1.18,.48,2.01,1.01);
    E(p,.65*s,-.96,2.21,1.14,.88,.51,bone);
   }
   E(p,0,-.63,2.73,.52,.343,.28,ruby);rasp(p,-1.61,2.39,1.42);
   for(let j=0;j<4;j++)B(p,-2.16+j*.55,1.63+j*.156,1.43,.109,.51,.42,ink).rotation.z=.39
  });
  for(let s of [-1,1])part('paw'+s,2.43*s,4.36,.24,p=>{
   E(p,.61*s,-.54,.19,1.27,1.66,1.24,s<0?linen:cloth);
   E(p,s*1.11,-1.79,.94,1.32,1.44,1.68,bone);
   for(let n=-1;n<=1;n++)E(p,s*1.11+.69*n,-2.01,2.35,.32,.45,.44,cloth,8)
  })
 }else if(k===7){
  // Hush, an owl made out of the two reels of Rowan's tape machine.
  part('body',0,0,0,p=>{
   E(p,0,4.06,0,3.18,3.19,2.55,metal);
   for(let j=0;j<4;j++)B(p,0,2.33+.55*j,2.36-.17*(j-2)**2,3.53,.23,.31,j%2?gold:shine);
   for(let s of [-1,1])for(let j=-1;j<=1;j++)E(p,1.52*s+j*.55,.71,.7,.416,.45,1.08,lemon,8)
  });
  part('head',0,7.08,.31,p=>{
   E(p,0,0,0,3.97,2.82,2.41,0x684577,16);
   for(let s of [-1,1]){
    let x=1.82*s;
    mesh(p,new T.ConeGeometry(1.43,3.41,6),metal,2.73*s,2.15,0).rotation.z=-s*.53;
    Y(p,x,.18,1.59,1.98,1.52,gold,16).rotation.x=pi/2;
    Y(p,x,.18,2.41,1.83,.19,ink,16).rotation.x=pi/2;
    O(p,x,.18,2.55,1.49,.11,shine);
    for(let j=0;j<6;j++)E(p,x+1.14*cos(j*pi/3),.18+1.14*sin(j*pi/3),2.56,.17,.175,.086,gold,7);
    pupil(p,x,.18,2.57,1.02);
    B(p,x,1.68,2.84,3.68,.53,.68,cream).rotation.z=.29*s
   }
   mesh(p,new T.ConeGeometry(.83,1.95,5),lemon,0,-1.23,2.68).rotation.x=pi-.4
  });
  for(let s of [-1,1])part('paw'+s,s*2.58,4.72,-.52,p=>{
   for(let j=0;j<5;j++){
    let q=group(p,.18*s,-j*.41,-j*.29);q.rotation.z=s*(.44-j*.255);
    E(q,s*3,0,0,4.15-j*.45,.82,.65,j%2?metal:0x905780);
    E(q,s*4.21,0,.59,1.26,.21,.11,j?gold:shine)
   }
  })
 }else{
  // The Keeper. A night-light on a marionette rig, with a cracked porcelain face.
  part('body',0,0,0,p=>{
   E(p,0,4,0,3.81,3.96,3.03,ink);Y(p,0,1.31,0,2.9,1.53,gold,12,1.78);
   for(let j=0;j<8;j++)E(p,3*sin(j*pi/4),3.4,2.42*cos(j*pi/4),.72,2.47,.67,metal);
   O(p,0,3.8,3.11,2.08,.45,gold);O(p,0,3.8,3.22,1.61,.15,shine);
   starStamp(p,0,3.8,3.43,1.38,0xffcf51);
   for(let s of [-1,1])for(let j=0;j<3;j++){
     let a=group(p,s*2,5,-2);a.rotation.z=s*(1.28-j*.98);
     pillar9(a,0,0,0,5.35*s,0,-1,.39,gold);
     ball(a,5.35*s,0,-1,.78,metal);pillar9(a,s*5.35,0,-1,7.46*s,.1,2,.33,bone);
     E(a,s*7.46,.1,2,1.36,1.36,1.11,ink);pupil(a,s*7.46,.1,2.87,.92)
   }
  });
  part('head',0,9,.51,p=>{
   O(p,0,1.42,-1.87,5.27,.21,shine);O(p,0,1.42,-1.87,5.68,.31,gold);
   for(let j=0;j<12;j++)E(p,sin(j*pi/6)*5.64,1.42+cos(j*pi/6)*5.64,-1.82,.55,.55,.58,j%3?bone:shine,8);
   E(p,0,0,0,4.97,4.45,3.18,ink,20);E(p,0,0,.74,4.74,4.23,3.01,0xe9ddcd,20);
   for(let s of [-1,1]){pupil(p,s*1.79,.26,3.08,1.37);
    E(p,2.72*s,-.89,3.05,.53,.39,.21,berry)}
   for(let j=0;j<7;j++)B(p,.62+.2*(j%2),1.7+.36*j,3.53-.24*j-.043*j*j,.136,.67,.35,ink).rotation.z=j%2?-.42:.42;
   rasp(p,-1.61,3.32,1.81)
  });
  for(let s of [-1,1])part('paw'+s,3.12*s,5.98,.47,p=>{
   pillar9(p,0,0,0,s*3.26,-3.41,2,.64,metal);ball(p,s*3.26,-3.41,2,1.12,gold);
   E(p,s*3.39,-3,4.41,1.97,1.66,1.94,bone);
   for(let j=-1;j<=1;j++)E(p,s*3.4+j*1.14,-3.4,5.99,.57,.64,1.52,cream)
  })
 }
 parts10.set(k,doll);return doll.clone()
}
function twitch10(k,p,a,w=0){
 if(p.head){p.head.rotation.z=.12*sin(a*.47)+w*.27;p.head.rotation.y=.31*sin(a*.26);p.head.rotation.x=.05*sin(a*.63)+.16+w*.34}
 for(let s of [-1,1]){
  const paw=p['paw'+s];
  paw.rotation.z=k===7?s*(sin(a*1.3)*.58+.2+w):k===5?s*.7*sin(a*3):k===4?s*.24*sin(a):s*(.22+.19*sin(a+s)+w*.46);
  paw.rotation.x=k<6?.25*sin(a)*s:-.22+.22*sin(a*1.2+s)-w*1.4
 }
}
function move10(i,x,y,z,o,pose){
 const g=group(scene,cx8(i)+x,y,cz8(i)+z);g.visible=false;g.add(o);kinetic10.push({g,i,pose,o});return g
}
function dance10(){
 for(const item of kinetic10){
  const {i,g,o,pose}=item;
  g.visible=underMode===1&&!!cellarCells[i]?.visible&&g.position.distanceToSquared(player)<36500;
  if(g.visible)pose(o,time,g)
 }
}
function suspended10(i,x,y,z,scale,k,a=0){
 const d=newborn10(k),bones=Object.fromEntries(d.children.map(c=>[c.name,c]));
 const size=(k===6?.81:k===7?.66:k===8?.54:2.14)*scale;
 d.scale.setScalar(size);
 let p=move10(i,x,y,z,d,(o,t)=>{
   const u=t*.83+x*.27;
   o.position.y=(k===4||k===5?-2.39:-4.28)*scale+sin(u)*.83*scale;
   o.rotation.set(-.22+.15*cos(u*.87),a+.86*sin(u*.47),sin(u*.68)*.25);
   twitch10(k,bones,u*1.7)
 });
 const geo=new T.SphereGeometry(1,6,4),mat=new T.MeshBasicMaterial({color:0xb8fffa,transparent:true,opacity:.47,depthWrite:false});
 let bubbles=new T.InstancedMesh(geo,mat,15);bubbles.frustumCulled=false;p.add(bubbles);
 const prev=kinetic10.at(-1).pose;
 kinetic10.at(-1).pose=(o,t,g)=>{
  prev(o,t);
  for(let j=0;j<15;j++){
   let r=(.064+.111*(j%4)/3)*scale;
   dummy.scale.setScalar(r);dummy.position.set((j%2?-1:1)*(3.06+sin(j*9+t))*scale,scale*((j*6.7+t*(1.6+.42*(j%4)))%13-6.5),cos(2.61*j+t*.35)*4*scale);dummy.updateMatrix();bubbles.setMatrixAt(j,dummy.matrix)
  }
  bubbles.instanceMatrix.needsUpdate=true
 }
}

// Playable records and cutaway illustrations for the story below the house.
const inLab10=()=>underMode===1&&cellarCell(player)>=25;
let midnight10=-30;
const paired10=()=>!!stats.tape10&&!!stats.seam10;
const tapes10=[
 {title:'Night one',body:'June left a tiny blanket inside my lunchbox. “For your night shift, Dad.” I wish I could tuck her in from down here.'},
 {title:'The birthday star',body:'I pressed the foil star from her birthday card into the night-light. The glass started glowing before I plugged it in.'},
 {title:'An empty laugh',body:'Hush learned every sound June made. I told him her joke six times. He only laughed when I pressed PLAY.'},
 {title:'Take seven',body:'The microphone was off. I dropped a screwdriver on my toe. Somebody in the cupboard giggled.'},
 {title:'The wrong stitch',body:'Thimble kept hugging the glass. When we opened the tank he ran straight past us and held the only other toy that was crying.'},
 {title:'Too many goodbyes',body:'I tried to teach them to be brave by taking fear away. Now they follow me everywhere. The tall one has learned to turn the key.'},
 {title:'Personal log',body:'At 12:03 I pulled the plug. At 12:04 Astro asked me to put my glasses on so he could see my face. At 12:05 I started to cry.'},
 {title:'Behind the mirror',body:'When June spotted the camera, she held a little tin bird up to the lens. “He’s shy,” she said. Then she turned us around so he could try flying.'}
],nodes10={},chron10=['welcome10','tape10','seam10','free10','bird10'];
const notes10={
 welcome10:[25,'The night shift','I built a night-light for June. She wished her toys could keep each other company while I worked. We fed it a memory from her birthday. That night, three small voices asked me why the lights never went off down here.'],
 tape10:[26,'The part between takes','Rowan kept a recording of June laughing. In the silence after it, you hear Astro tell a terrible joke. Rags groans. Kage laughs first. They were making new memories while everyone thought the recorder was off.'],
 seam10:[27,'A second heart','Inside Thimble’s chest, two names are sewn into one tag. Rags gave him half of her first red heart when his wouldn’t start. The same thread runs through every tank. The toys brought one another to life.'],
 free10:[28,'12:03 a.m.','The Keeper was told to save one perfect birthday forever. Every midnight it tried to erase the next day. You join the torn thread to the reel and press RECORD. For the first time, the clock reaches 12:04. A tin bird calls from the next room.'],
 bird10:[29,'One more minute','“What do you want to do tomorrow?” June asked her toys. The bird was the only one who answered. It flew into the hall, waited for her and chirped. Now it’s waiting for you.'],
};
function pageArt10(n){
 const col=['#74f8ee','#d8acff','#ffbd64','#ff788f','#ffe46e'][n],navy='#131830';
 const center=[
 '<path d="M160 13l11 22 25 4-18 18 4 25-22-12-22 12 4-25-18-18 25-4Z"/><circle cx="155" cy="46" r="3" fill="#fff"/>',
 '<rect x="114" y="19" width="92" height="59" rx="9"/><rect x="121" y="26" width="78" height="35" rx="7" fill="#3e2649"/><circle cx="141" cy="43" r="12"/><circle cx="179" cy="43" r="12"/><circle cx="141" cy="43" r="5" fill="#180f38"/><circle cx="179" cy="43" r="5" fill="#180f38"/><path d="M139 76l6-10h30l6 10" fill="#332048"/>',
 '<path d="M160 84Q97 45 130 23Q145 13 160 33Q175 13 190 23Q223 45 160 84" fill="#ed5264"/><path d="M160 32l-3 13 6 11-5 13M151 40l14 4m-12 8 14-2m-10 12 10-2" stroke="#ffe5a2" fill="none" stroke-width="3"/>',
 '<circle cx="160" cy="47" r="37"/><circle cx="160" cy="47" r="29" fill="#261a37"/><path d="M160 27v20l10-22" fill="none" stroke="#ffe88a" stroke-width="5" stroke-linecap="round"/><circle cx="160" cy="47" r="4"/>',
 '<path d="M149 51l-26-16 11 29 28 6M178 29l23 13-20 7" fill="#ff7858"/><circle cx="168" cy="35" r="19"/><ellipse cx="154" cy="56" rx="29" ry="17"/><ellipse cx="148" cy="51" rx="17" ry="11" fill="#fa8c4d"/><circle cx="174" cy="30" r="4" fill="#16182c"/><path d="M147 83V69m17 14V69" stroke="#e8a85c" stroke-width="4"/>'
 ][n];
 let dots='';for(let j=0;j<38;j++)dots+='<circle cx="'+(7+j*73%303)+'" cy="'+(8+j*23%79)+'" r="'+(j%3*.47+.76)+'" opacity=".53"/>';
 return '<svg viewBox="0 0 320 96" style="max-width:100%;width:100%;height:clamp(48px,18vh,113px)" aria-hidden="true"><rect width="320" height="96" rx="16" fill="'+navy+'"/><g fill="'+col+'">'+dots+'<g stroke="'+col+'" stroke-width="2" opacity=".48" fill="none"><path d="M4 48h42l7-12 6 23 8-38 7 55 6-28h30m100 0h30l6-12 8 25 6-34 8 48 5-27h43"/></g>'+center+'</g></svg>'
}
function read10(key){
 let n=chron10.indexOf(key),[,title,body]=notes10[key];
 showStory8(title,body,pageArt10(n))
}
function tape10(i,n,x,z){
 const {title,body}=tapes10[n],p=C8(i,x,.4,z);
 spare8(p,'Play recording',()=>{
   let prior=stats.logs10||0;stats.logs10=prior|1<<n;setStat('logCount10',bitCount(stats.logs10),true);
   if(prior!==stats.logs10)point(210,false);sfx('click8');save();showStory8(title,body,pageArt10(1))
 },1,3.6,'hush'+n)
}
function choose10(){
 if(!inLab10())return;
 const n=chron10.find(k=>!stats[k]);
 if(n&&!tracking)focusTask=deepId8(n)
}
function station10(i,x,z,label,key,range){
 let p=C8(i,x,1,z);nodes10[key]=p;
 spare8(p,label,()=>{
   if(stats[key]){read10(key);return}
   if(key==='free10'&&!paired10()){
     showStory8('Two empty sockets',!stats.tape10&&!stats.seam10?'The left socket fits a reel of tape. A strand of red thread hangs from the right. One machine hums in the sound archive. Another ticks in containment.':!stats.tape10?'The glass needs a recording. Check the sound archive.':'A red thread leads toward containment.',pageArt10(3));return
   }
   if(key==='bird10'&&!stats.free10){
     showStory8('Stuck at midnight','One tiny wing trembles. The hand on the clock turns back again. The bird won’t wake until the wish engine moves past midnight.',pageArt10(4));return
   }
   const boss=bugs.find(b=>b.boss&&b.i===i&&b.alive);
   if(boss&&alarm.mode){
     boss.awake=false;boss.sees=true;boss.nextSense=.41;bugGrace=2;
     yaw=atan2(boss.pos.x-player.x,player.z-boss.pos.z);pitch=.063;lookTime=3;
     toast(boss.name,'Stop the guardian to use this machine',5,2.4);return
   }
   if(boss){boss.alive=false;boss.root.visible=false;setStat('boss'+i,1,true)}
   setStat(key,1,true);hearts8=4;protect8=time+9;point(750,false);sfx('win');
   if(key==='free10'){midnight10=time;wave(p,0xffbc6e,18);spark(p,42,0xffeeb3,7)}
   choose10();save();read10(key)
 },1,range,'node'+key)
}
function defeat10(b){
 if(!b.boss){setStat('machine10',1);point(120,false);if(stats.machine10%3===0)hearts8=min(4,hearts8+1);return}
 setStat('boss'+b.i,1,true);point(2000,false);sfx('win');hearts8=4;protect8=time+11;
 const k=b.i===26?'tape10':b.i===27?'seam10':'free10';
 if(!stats[k]){tracking=true;focusTask=deepId8(k);cellarTarget=-1}
 toast(b.name+' is resting',stats[k]?'Full shields':b.i===26?'Rewind the big tape':b.i===27?'Find the sewing stand':'Touch the glass star',5,2.8);save()
}
function arrive10(){
 shift8(1,C8(25,0,0,67),0);pitch=.063;lookTime=3.65;hearts8=4;choose10();cameraStep(.02,true)
}
function rideLift10(down){
 if(down&&!liftOpen13()){denied13(stats.power8?'A bolt is stuck behind the workshop shelves.':'Start the generator in the boiler room first.');return}
 cellarTarget=-1;tracking=false;
 if(down){
   setStat('vault8',1,true);arrive10();
   if(bossCount8()===3)protect8=time+45
 }else{
   setStat('openShelf9',1,true);shift8(1,C8(2,0,0,-21),pi);
   if(live9.shelf){live9.shelf.y=34;tickHall9(0)}
 }
 const o=$('lift10');o.classList.remove('going');o.textContent=down?'02':'01';void o.offsetWidth;o.classList.add('going');sfx('floor8');save()
}
let hatchling10;
function makePip10(i,x,y,z){
 const a=new T.Group(),gold=0xffae40,metal=0x3f5e92;
 oval10(a,0,1.11,0,1.12,1.05,1.45,gold);ball(a,0,2.27,.76,.991,0xffcd60);
 for(let s of [-1,1]){
  ball(a,.432*s,2.43,1.55,.175,0x172034,8);cyl(a,.568*s,.41,.24,.084,.78,metal,8);
  oval10(a,.55*s,.11,.55,.29,.12,.51,0xe57632,8);
  oval10(a,s*1.24,1.38,-.2,.72,.34,1.21,metal).rotation.z=s*.28
 }
 mesh(a,new T.ConeGeometry(.354,.86,5),0xff7339,0,2.08,1.96).rotation.x=pi/2;
 for(let j=-1;j<=1;j++)oval10(a,j*.46,1.67,-1.22,.29,.35,1.11,j?metal:gold).rotation.x=.69;
 const q=batch(a);if(hatchling10)scene.remove(hatchling10);hatchling10=q.clone();hatchling10.scale.setScalar(.32);scene.add(hatchling10);hatchling10.visible=false;
 move10(i,x,y,z,q,(o,t)=>{o.visible=!stats.bird10;o.rotation.y=t*.53;o.rotation.z=.064*sin(t*3)})
}
function after10(dt){
 if(stats.bird10&&!hatchling10)makePip10(29,-7,3.55,19);
 if(hatchling10){
  const q=hatchling10;q.visible=!!stats.bird10&&!stats.birdOff10&&!ride&&!swimming9&&!peek&&underMode<2;
  if(q.visible){
   const p=V(player.x-1.36*cos(yaw)-.34*sin(yaw),player.y+2.01+.21*sin(time*4.2),player.z-1.36*sin(yaw)+.34*cos(yaw));
   const v=p.clone().sub(player);v.y-=1;
   if(roomHit(player.clone().addScaledVector(up,1),v.normalize(),2.1)<1.44)q.visible=false;
   if(q.position.distanceToSquared(p)>48)q.position.copy(p);else q.position.lerp(p,1-Math.exp(-dt*7.3));
   q.rotation.set(.075*sin(time*5.42),pi-yaw+.29*sin(time*1.42),.18*sin(time*8.62))
  }
 }
 if(typeof tickRelics10==='function')tickRelics10(dt)
}
function library10(){
 let h='';
 if(stats.bird10)h+='<button class="navlink8" data-act="birdMode">Tin bird <b>'+(stats.birdOff10?'Asleep':'Following')+'</b></button>';
 if(!stats.vault8)return h;
 h+='<h3>The wish engine</h3><div class="notes8">'+chron10.filter(k=>stats[k]).map(k=>'<button data-act="storyRec'+chron10.indexOf(k)+'">'+notes10[k][1]+'</button>').join('')+'</div>';
 if(stats.logs10){
  h+='<h3>Rowan’s tapes · '+bitCount(stats.logs10)+' / 8</h3><div class="notes8">';
  for(let j=0;j<8;j++)if(stats.logs10&1<<j)h+='<button data-act="logRec'+j+'">'+(j+1)+' · '+(tapes10[j]?.title||'Recording')+'</button>';
  h+='</div>'
 }
 return h
}

// Rowan’s abandoned research floor. Local coordinates are measured from each floor's centre.
function facility10(g,i,box){
 const dark=0x151930,iron=0x2d3850,steel=0x788aa5,bone=0xffecc8,milk=0xd7e6ed,blue=0x285778,teal=0x227f82,pearl=0xa4c9cb,ochre=0xffbc43,gold=0xc48241,
 rust=0x913d27,rose=0xc2495d,violet=0x49395e,wood=0x95593e,ink=0x090e21,honey=flat(0xffd371),snow=flat(0xffecd4),aqua=flat(0x69ffe9),coral=flat(0xff667d),uv=flat(0xdd92ff),ice=flat(0x62c9ff);
 const s2=[-1,1],s=sin,c=cos,rand=seed8(i*273+32),Y=(...a)=>cyl(g,...a),E=(...a)=>oval10(g,...a),b=(...a)=>cube(g,...a),
 R=(...a)=>ring(g,...a),B=(...a)=>roomBox9(g,box,...a),A=(...a)=>pillar9(g,...a),H=plan9[i][4];
 const put=(...a)=>put9(g,box,...a);
 const ribbon=(x,y,z,r,w,tint)=>{let q=R(x,y,z,r,w,tint);q.rotation.x=pi/2;return q};
 function cable(pts,w,tint){
  const line=new T.CatmullRomCurve3(pts.map(a=>V(...a)));
  mesh(g,new T.TubeGeometry(line,22,w,6,false),tint)
 }
 function turn(x,y,z,fn,anim){
  const src=new T.Group();fn(src);return move10(i,x,y,z,batch(src),anim)
 }
 function floorline(x,z,u,v,col,t=.46,height=.035){
   b((x+u)/2,height,(z+v)/2,t,.046,hypot(u-x,v-z),col).rotation.y=atan2(u-x,v-z)
 }
 function disk(x,y,z,r,h,tint){
  Y(x,y,z,r,h,tint,24);box(x,y,z,1.77*r,h,1.77*r)
 }
 function console(x,z,accent,shape=0,rot=0){
   let p=group(g,x,0,z);p.rotation.y=rot;
   box(x,1.32,z,4.83,2.64,3.16);
   cube(p,0,.31,0,5,.62,3.36,dark);cube(p,0,1.32,-.22,4.14,2.11,2.21,steel);
   cube(p,0,2.2,0,4.91,.55,3.02,iron);
   cube(p,0,2.51,-.46,4.31,.15,1.21,ink);
   for(let j=0;j<5;j++)cube(p,j*.61-1.49,2.66,-.52,.37,.15,.73,j===1?accent:pearl);
   cyl(p,1.47,2.75,.34,.61,.71,accent,14);
   cube(p,0,4.09,-1.04,4.47,3.65,.64,dark);
   cube(p,0,4.09,-.678,4.03,3.27,.13,0x112f45);
   if(shape===1){for(let v of s2)ring(p,v*.85,4.09,-.54,.68,.18,accent)}
   else if(shape===2){for(let v of s2)cube(p,0,4.09,-.54,.32,2.79,.18,accent).rotation.z=v*.76}
   else starStamp(p,0,4.09,-.53,1.29,accent.color.getHex());
   box(x,4.12,z-(rot? -1:1),4.5,3.4,.83)
 }
 function column(x,z,c0,h=H){
  B(x,h/2,z,5,h,5,iron);
  b(x,h/2,z+2.62,1.09,h-.7,.38,c0);
  for(let y of [1.71,h*.566,h-2])B(x,y,z,6.12,3.36,6.12,steel);
  for(let n=0;n<3;n++)b(x,4.23+n*1.13,z+2.74,3.43,.51,.24,ink);
 }
 function wireBox(x,z,w=11,h=11){
  B(x,h/2,z,w,h,w,blue);
  for(let q of s2){
    b(x,q*(h/2-.59)+h/2,z,w+.21,.93,w+.25,steel);
    b(x+q*(w/2-1.62),h/2,z,.89,h+.14,w+.55,ochre);
  }
  for(let j=0;j<4;j++)b(x,h*.48+j*.74,z+w/2+.11,w*.37,.35,.41,dark)
 }
 function light(x,y,z,tint,r=5){
   auraBelow11(g,x,y-2.45,z,5.8*r,4.7*r,tint.color.getHex(),.46,0,-1.08);
   Y(x,(H+y)*.5,z,.21,H-y,dark);Y(x,y,z,r*.44,4.46,steel,12,2.35);Y(x,y-2.19,z,r,.31,tint,16)
 }
 function pipeRack(x,z,span,height,tint){
  for(let j=0;j<4;j++){
   const xx=x+(j-1.5)*span/4;
   Y(xx,height*.5,z,1.27,height,j%2?teal:steel,10);
   for(let y of [2.6,8,.83*height])Y(xx,y,z,1.53,1.42,j===1?tint:dark,10)
  }
  box(x,height*.5,z,span,height,2.94)
 }
 function projector(x,z,y,n){
   const obj=group(g,x,y,z);obj.rotation.y=n;
   cyl(obj,0,0,0,3.73,6,milk,12).rotation.x=pi/2;
   cyl(obj,0,0,3,3.08,.46,iron,12).rotation.x=pi/2;
   ring(obj,0,0,3.31,2.65,.28,ice);
   oval10(obj,0,0,3.55,2.32,2.32,1.63,ink);oval10(obj,0,0,4.96,.85,.85,.38,coral);
   for(let s of s2)cube(obj,3.78*s,1,0,1.38,5.2,2.7,steel)
   
 }
 function page(k,x,z){
  let p=group(g,x,0,z);p.rotation.y=k*.62;
  cube(p,0,.31,0,3.36,.54,2.16,ink);cube(p,0,.596,0,2.92,.09,1.53,milk);
  for(let a of s2){cyl(p,a*.82,.673,0,.54,.09,iron,12);cyl(p,a*.82,.745,0,.29,.1,a>0?gold:coral,10)}
  tape10(i,k,x,z)
 }
 function gantry(x,z,wide,col){
  for(let a of s2){
   column(x+a*wide/2,z,col);
   A(x+a*wide/2,32,z,x+a*(wide/2-13),45,z,1.94,steel)
  }
  b(x,46,z,wide,4.18,4.1,iron);b(x,43.9,z,wide-5,.34,3.5,col)
 }
 function consoleStack(x,z,tint,east=false){
   const p=group(g,x,0,z);p.rotation.y=east?pi/2:0;
   box(x+(east?.45:0),17,z+(east?0:.45),east?10.9:15,34,east?15:10.9);
   cube(p,0,17,0,15,34,10,iron);
   for(let j=0;j<7;j++){
    let y=2.56+j*4.79;
    cube(p,0,y,5.2,13.85,4.24,.65,steel);cube(p,0,y,5.64,12.43,3.02,.42,dark);
    for(let k=0;k<5;k++)cube(p,-5.21+k*.74,y,5.93,.44,1.16,.29,rand()<.38?tint:teal);
    cube(p,2.57,y,5.89,4.15,1.7,.43,0x233752)
   }
 }
 if(i===25){
   // Survey pit, a brass model of the stars above June's bedroom.
   for(let u of s2){
    for(let v of s2)column(58*u,56*v,ice);
    for(let k=0;k<4;k++){
     const x=u*(25+8*k);Y(x,42,71,1.56,55,k%2?blue:steel,12);
     b(x,45,72,6.2,2.2,12,dark);
     cable([[x,18,71],[x,8,67],[x,5,53],[u*21,1,48]],.38,ink)
    }
    for(let k=0;k<2;k++)consoleStack((42+k*16)*u,-78.5,ice);
    for(let q of [-56,50]){
      A(0,60,0,60*u,61,q,1.72,pearl);light(37*u,47,q,aqua)
    }
    for(let k=0;k<3;k++)Y(u*(70+k*3),29,35,1.13,58,k===1?teal:dark,12);
    for(let y of [7,23,43])b(u*73,y,35,12,1.63,4.12,steel);
   }
   b(0,22,82,37,44,4,iron);box(0,22,82,37,44,4);
   for(let s of s2){
     b(s*8,20,79.5,15.78,40,.9,steel);b(s*7.64,22,78.86,11,10,.51,dark);
     for(let j=0;j<3;j++)b(s*8,14-j*1.1,78.9,11,.39,.41,blue);
     b(s*16.2,20,78.5,.59,40,1,aqua)
   }
   let doors=group(g);doors.rotation.y=pi;liftTrimBelow11(doors,-78.42,0x60fff1,true);
   spare8(C8(i,0,.2,76.8),'Ride up',()=>rideLift10(false),1,6.11,'vault10exit');
   for(let [dx,dz,col] of [[-80,0,uv],[80,0,honey],[0,-79,coral],[0,77,aqua]]){
    const xx=dx*.25,zz=dz*.25;
    for(let s of s2)floorline(xx+(dx?0:s*2),zz+(dx?s*2:0),dx+(dx?0:2*s),dz+(dx?s*2:0),col,.35);
    for(let u=0;u<6;u++)Y(dx*(.35+u*.099),.04,dz*(.35+u*.099),.6,.061,col,8)
   }
   for(let [r,h,tint] of [[20,.54,iron],[18.9,.96,steel],[17,1.43,dark],[16,1.91,blue],[14.7,2.32,iron],[11.7,3.43,gold],[10.83,5.21,dark],[9.96,5.65,aqua]]){
    disk(0,h/2,0,r,h,tint)
   }
   for(let a of [-.43,.45])R(0,27,0,20,.57,gold).rotation.set(a,a,.6);
   for(let j=0;j<3;j++){
     let r=10+j*4;
     turn(0,26,0,p=>{
       ring(p,0,0,0,r,.29,j===1?ice:ochre).rotation.x=pi/2;
       for(let k=0;k<3;k++)ball(p,r*s(k*tau/3),0,r*c(k*tau/3),1.1+.53*k,[rose,aqua,bone][(k+j)%3])
     },(o,t)=>o.rotation.set(.26+j*.42,t*(j%2?-.69:.53),.24*j,'ZXY'))
   }
   turn(0,26,0,p=>starStamp(p,0,0,0,7.8,0xffee91),(o,t)=>{o.rotation.y=t*.66;o.position.y=sin(t*2)*1.45});
   ribbon(0,56,0,22,2.36,iron);ribbon(0,53.96,0,22,.67,ice);
   Y(0,60,0,5.2,20,steel,20);
   console(0,29,aqua);
   station10(i,0,33,'Play the welcome tape','welcome10',7);
   for(let s of s2){
     for(let j=0;j<3;j++)wireBox(s*(29+12*(j%2)),-53+Math.floor(j/2)*11.52,10,8);
     wireBox(s*46,49,14,14);put('cases',s*60.5,0,-32,0,.87)
   }
   pad(cx8(i)-40,0,cz8(i)+31,'jump',pi,g,-40,0,31);
   page(0,-28,42);
   page(1,48,-31)
 }
 if(i===26){
  // Magnetic archive with a real moving pair of reels and a wave display.
  gantry(-22,-44,97,uv);
  B(-10,26,-73,89,52,14,blue);b(-10,27,-65.4,86,48,1.1,bone);
  b(-10,33,-64.5,80,32.72,1.31,iron);
  for(let q of s2){
   let x=-10+q*21;
   Y(x,34,-62,15.9,3.44,ink,32).rotation.x=pi/2;
   R(x,34,-59.95,15.5,1.11,q>0?honey:uv);
   turn(x,34,-59.4,p=>{
    cyl(p,0,0,0,13.6,.91,steel,24).rotation.x=pi/2;
    for(let n=0;n<6;n++)cyl(p,8*s(n*pi/3),8*c(n*pi/3),.6,3.56,.62,ink,10).rotation.x=pi/2;
    cyl(p,0,0,1,3.16,3.6,ochre,12).rotation.x=pi/2
   },(o,t)=>o.rotation.z=-t*(stats.tape10?3.8:.61));
   A(x,19,-61,-10+q*10,11,-61,.62,dark)
  }
   for(let q of s2){
    for(let n=0;n<3;n++){
     const x=-10+q*(24+n*5.5);
     Y(x,54.5,-65.16,2.16,2.08,iron,12).rotation.x=pi/2;
     Y(x,54.5,-64.21,1.66,.74,steel,12).rotation.x=pi/2;
     b(x,54.5,-63.79,.43,2.58,.16,ink).rotation.z=1.61*q-.41*n
    }
   }
  b(-10,8.21,-64,70,10,2,dark);
  for(let j=0;j<15;j++)b(-41+j*4.5,8.32,-62.64,3.59,2+4.5*abs(s(j*2.1)),1,j%4?honey:coral);
  for(let u of s2){
   for(let k=0;k<4;k++){
    const x=-47+k*28;light(x,51,42*u,honey);
    if(u>0){
      B(x,15.5,75,24.7,31,12,violet);
      for(let j=0;j<6;j++){
       let y=2.8+j*4.92;b(x,y,68.45,23.71,4.68,.89,wood);
       for(let f=0;f<7;f++)b(x-9.81+f*3.28,y,67.78,2.93,4.03,.97,[dark,blue,bone,rust,teal][rand()*5|0])
      }
    }
   }
   let z=u*46;
   for(let j=0;j<2;j++){
    let x=67-18*j;
    B(x,16,z,15.86,32,12,iron);
    for(let y of [9,23]){
     Y(x,y,z-u*6.38,6.56,1.12,dark,20).rotation.x=pi/2;
     Y(x,y,z-u*7,5.18,1.57,0x78544b,18,.45).rotation.x=u*pi/2;
     E(x,y,z-u*7.73,2.54,2.54,.93,ink)
    }
   }
  }
  for(let k=0;k<5;k++)consoleStack(-73.48,-29+k*21,uv,true);
  for(let r of [27,28.21,38,39.19])ribbon(0,.038,0,r,.082,r===27||r===39.19?uv:gold);
  for(let j=0;j<34;j++){
   let a=j*tau/34;
   b(33*c(a),.085,33*s(a),.7,.11,1+rand()*7.1,j%2?steel:gold).rotation.y=pi/2-a
  }
  console(-10,-51,uv,1);station10(i,-10,-46,'Rewind the reel','tape10',7);
  for(let j of [-1,1])cable([[-9,34,-67],[10*j,51,-52],[42*j,38,-23],[61*j,59,31]],.69,ink);
  page(2,39,50);
  page(3,-45,-27)
 }
 if(i===27){
   // Containment. Independent mechanical necks, domes and bubbles, right down to the valves.
   for(let q of s2){
    for(let z of [-48,48]){
     let x=45*q;
     let k=q>0?z>0?4:8:z>0?7:6;
     vat10(g,box,i,x,z,1.76,k,-q*.85+(z>0?pi:0));
     let dye=q>0?coral:aqua;
     for(let u of [-1,1])cable([[x,42,z],[x+u*5,51,z+13],[x+.21*u,58,z*.43],[16*q,66,z*.07]],1.02,dye);
     cable([[x,42,z],[x,55,z*.77],[x,60,z*.46],[.37*x,68,z*.13]],2.4,dark);
     column(q*69,z+4,dye)
    }
    for(let j of [-1,1]){
     const x=j*28;light(x,50,20*q,ice,6.61);
     floorline(x,q*27,x,q*72,teal,2.86);floorline(x,q*28,x,q*71,aqua,.27,.086)
    }
    pipeRack(55*q,77,34,60,teal);
    for(let j=0;j<2;j++){let x=q*(30+17*j);put('cans',x,0,68,0,.71)}
   }
   for(let j=0;j<6;j++)Y(0,71-j*1.76,0,23-j*2.63,1.74,j===5?ice:j===1?aqua:steel,24);
   for(let q of s2)pipeRack(73,21*q,12,55,ice);
   B(70,4,0,11,8,14,iron);b(64.4,4,0,.47,6.1,10.52,teal);
   for(let n=0;n<7;n++)b(64.04,3,3.8-n*1.2,.46,1+3.7*rand(),.74,aqua);
   console(0,59,honey,2,pi);station10(i,0,54,'Mend the little heart','seam10',7);
   put('fix',-14,0,74,pi,.9);
   page(4,19,-38);
   page(5,-29,26)
 }
 if(i===28){
   // The clock inside the night-light. Two hands orbit a deep glass lens.
   gantry(0,-41,124,coral);
   for(let u of s2){
    pipeRack(u*66,-80,22,78,steel);pipeRack(u*72,45,13,63,iron);
    for(let n=0;n<5;n++){
     let z=68-n*28;
     if(u<0||abs(z)>21){
      let x=u*77;B(x,25,z,8.74,50,9,violet);b(x-u*4.53,24,z,.67,44.67,3.17,n%2?coral:uv)
     }
     cable([[u*49,28,-70],[u*61,58,-58],[u*52,55,z],[u*70,74,z]],1.11,n%2?dark:rust)
    }
   }
   for(let [r,z,d,col] of [[37,-82,7,dark],[34,-77,6,gold],[32,-72,6,violet],[27,-68,4,ink],[22,-66,3,0x392744]]){
    Y(0,39,z,r,d,col,48).rotation.x=pi/2
   }
   box(0,39,-74,69,69,22);
   for(let r of [35,31,20,19,8])R(0,39,-63.31,r,r>21?.51:.26,r===19?gold:coral);
   for(let j=0;j<60;j++){
    let a=tau*j/60;
    b(25.8*s(a),39+25.8*c(a),-62.78,j%5?.61:2.11,j%5?3.2:7.7,1.5,j%5?gold:honey).rotation.z=-a
   }
   for(let v of [0,1])turn(0,39,-60.84+v*1.28,p=>{
     cube(p,0,12-v*4,0,1.81,29-v*7,.91,steel);
     cube(p,0,12-v*4,.61,.64,27-v*7,.38,v?uv:aqua)
   },(o,t)=>{
     // The minute hand strains at 12:03 and repeatedly trips back to midnight.
     const f=t%7,advance=clamp((t-midnight10)*.84,0,1);
     const minute=stats.free10?3+advance*(2-advance):f>6.5?6*(7-f):min(3,f*.65)+.028*sin(11*f);
     o.rotation.z=-tau*minute/(v?720:60)
   });
   turn(0,39,-50,p=>{
    for(let k=0;k<3;k++){
     const a=k*tau/3;
     starStamp(p,14*s(a),14*c(a),0,2.64,[aqua,coral,uv][k]).rotation.z=-a
    }
   },(o,t)=>{
    o.visible=!!stats.free10;
    if(o.visible){o.rotation.z=t*.31;o.scale.setScalar(clamp((t-midnight10)*.53,.01,1)*(.99+.046*sin(t*2.61)))}
   });
   E(0,39,-58,5,5,4,iron);
   turn(0,39,-54,p=>starStamp(p,0,0,0,5.42,0xffd16d),(o,t)=>o.rotation.z=sin(t*.93)*.21);
   for(let n=0;n<16;n++){
    const a=tau*n/16;
    b(44*s(a),.086,44*c(a),1.42,.14,9.7,n%4?gold:coral).rotation.y=a
   }
   for(let r of [40,48,49])ribbon(0,.063,0,r,.095,r===40?coral:steel);
   for(let x of [-40,40])for(let z of [-23,47])light(x,44,z,coral,4.8);
   for(let x of [-38,38]){
    consoleStack(x<0?-46.75:46.75,-83.3,coral);column(x,69,coral);
    for(let j=0;j<4;j++)cable([[x<0?-46.75:46.75,7,-78],[x*1.3,3,-54],[x*1.6,7,1+j*3],[x,25,68]],.44,j===1?coral:ink)
   }
   console(0,-51,coral);station10(i,0,-46,'Touch the glass star','free10',7);
   page(6,-41,41)
 }
 if(i===29){
   // A reconstruction of June's bedroom, built for the observation cameras.
   carpet9(g,-5,0,114,102,0x495180,0xd49f70);
   for(let n=0;n<35;n++){
    let x=rand()*144-72,y=13+rand()*37;
    starStamp(g,x,y,-88,1.1+rand()*2.5,n%3?0xfad575:0xb0f7ff)
   }
   B(0,18,-74,84,32,5,wood);
   for(let s of s2){
    for(let z of [-72,-15]){
     Y(s*39,19,z,2.48,38,wood,12);box(s*39,19,z,5,38,5);
     E(s*39,39,z,3.75,3.75,3.75,gold)
    }
   }
   for(let j=-3;j<=3;j++){
     b(j*10.63,26.46,-71.36,10.03,12.78,.5,j%2?0x9a623e:0xb16f42);
     starStamp(g,j*10.63,27.26,-70.92,j%2?1.84:2.81,j%2?0x67cdd4:0xffcf5c)
   }
   for(let s of s2)for(let z of [-72,-15]){
    Y(s*39,35.1,z,2.88,1.17,gold,12);Y(s*39,5,z,2.8,1.35,steel,12)
   }
   B(0,10,-44,78,4.35,59,wood);
   for(let j=0;j<9;j++){
    b(j*8-32,10,-14.42,7.61,3.56,.41,j%2?0x8a4e2a:0xac7547);
    b(j*8-32,10,-14.14,1.75,1.75,.25,0xe8b972).rotation.z=pi/4
   }
   roundBox(g,0,15,-44,76,6,57,bone,2);box(0,15,-44,76,6,57);
   roundBox(g,0,18.83,-32,76.4,3,34.7,0x4d92bd,1.16);box(0,18.83,-32,76.4,3,34.7);
   for(let j=0;j<9;j++)b(j*8-32,20.38,-32,1.85,.07,33.7,j%2?teal:milk);
   for(let s of s2){roundBox(g,18*s,20,-60,32,5,16,milk,2);box(18*s,20,-60,32,5,16)}
   for(let k=0;k<8;k++)B(-54,1.29+2.47*k,-18,17.51,2.46,13,k%2?ochre:teal);
   for(let q of s2){
    projector(q*67,-52,33,-q*.88);projector(q*68,62,30,-q*2.26);
    for(let z of [-52,62]){Y(q*67,43,z,1.1,26,iron);box(q*67,43,z,2.2,26,2.2)}
    column(q*70,41,honey)
   }
   // Playroom toys with observation mirrors and a discarded test puppet.
   for(let j=0;j<4;j++)B(44+j*9,5.08,15,8.86,10.16,9,[rose,honey,teal,gold][j]);
   for(let j=0;j<3;j++)B(48+j*9,14.6,15,8.86,8.87,9,[steel,violet,rose][j]);
   for(let m=0;m<2;m++)for(let j=0;j<4-m;j++){
    let x=44+m*4+j*9,y=m?14.6:5.08;
    for(let s of s2){
     b(x,y,15+s*4.56,7.64,7.61,.21,bone);
     b(x,y,15+s*4.72,6.74,6.69,.16,0x4c4c78);
     if((j+m)%2)starStamp(g,x,y,15+s*5.06,2.55,0xffba61);
     else for(let n=-1;n<=1;n++)b(x+1.38*n,y+1.38*n,15+s*4.98,1.21,1.21,.19,milk).rotation.z=pi/4
    }
   }
   let doll=newborn10(6);doll.rotation.x=-.24;doll.position.set(21,20.36,-43);g.add(doll);
   for(let s of s2)for(let n=0;n<3;n++){
    let x=s*(14+n*16),z=59-n*6;
    let o=newborn10(n%2?4:5);o.position.set(x,.14,z);o.rotation.y=-pi+.45*s;g.add(o);
    light(x,40,z,honey,3)
   }
   pad(cx8(i)+8,0,cz8(i)-1.75,'jump',0,g,8,0,-1.75);pads.at(-1).lift=37;
   Y(-7,1.64,19,7.34,3.28,gold,24);box(-7,1.64,19,12.83,3.28,12.83);
   Y(-7,3.32,19,7,.18,rose,24);ribbon(-7,3.43,19,6.6,.13,honey);
   makePip10(i,-7,3.55,19);
   station10(i,-7,28,'Wind the tin bird','bird10',6.05);
   page(7,-37,24)
 }
}
function vat10(g,box,i,x,z,scale,k,angle){
 const a=group(g,x,0,z),tint=[0,0,0,0,0x5efdc7,0x66deff,0xffab68,0xdf81ff,0xff5e86][k];
 a.scale.setScalar(scale);
 let glow=flat(tint);
 for(let [y,r,h,col] of [[1.87,8.61,3.74,0x293148],[3.85,7.93,.32,glow],[4.69,7.66,1.24,0x467888],[19.36,7.91,1.67,0x346177],[20.4,8.17,.31,glow],[21.86,8.27,2.51,0x2c3852],[24,5.17,2.12,0x52728b]]){
   cyl(a,0,y,0,r,h,col,24)
 }
 cyl(a,0,12,0,6.91,13.9,new T.MeshPhongMaterial({color:tint,transparent:true,opacity:.178,side:T.DoubleSide,depthWrite:false,shininess:52}),28);
 for(let n=0;n<8;n++){
  let u=(n+.5)*tau/8;let xx=6.99*sin(u),zz=6.99*cos(u);
  if(n%2===0)cyl(a,xx,12,zz,.21,14.78,0x293044,8);
  for(let y of [2,21.76])cube(a,xx*1.2,y,zz*1.2,1.4,.53,.5,glow).rotation.y=u
 }
 for(let s of [-1,1])cube(a,s*4.07,13,5.64,.15,8.91,.16,glow);
 box(x,12.5*scale,z,13.95*scale,25*scale,13.95*scale);
 vessel11(a,tint);
 suspended10(i,x,12*scale,z,scale,k,angle)
}

let sprint10=0,trail10=0;
function speed10(speed,input,dt,basin){
 const ok=!basin&&!ride&&!active&&(underMode<2||underMode>=5)&&!railRide;
 const want=ok&&input>.28&&(pointer.far||keys.ShiftLeft||keys.ShiftRight);
 const spring=time<springUntil+1.17&&springUntil>0;
 sprint10=mix(sprint10,want&&!spring?1:0,1-Math.exp(-(want?7.5:14)*dt));
 if(pointer.far&&ok!==$('stick').classList.contains('rush10'))$('stick').classList.toggle('rush10',ok);
 if(!ok||spring)return speed;
 if(sprint10>.65&&grounded&&time>trail10&&vel.lengthSq()>164){
  trail10=time+.112;spark(player.clone().addScaledVector(up,.29),2,crewIndex===2?0xd6bfff:crewIndex===1?0xffbbaf:0x75f8ff,1.85);
  if(!stats.sprint10)setStat('sprint10',1,true)
 }
 return mix(speed,home26?min(31,speed*2.72):underMode===6?min(44,speed*4.12):underMode>=5?min(34,speed*3.19):min(29,speed*2.34),sprint10)
}

// Stationary scenery is split along room boundaries before submitting it to Three.
// Only large families get spatial bins. All pieces retain their original transforms.
// The coast is long and narrow. Keep small fittings with their closest
// neighbours, while grouping structural walls separately from the furniture.
// These groups are built once during travel, never rebuilt as Astro approaches.
function coastTiles34(part){
 const cell=()=>({arr:[],p:0,n:0,material:part.material,cast:part.cast});
 const out=[];
 function cut(items,weight,depth){
   if(weight<15900||items.length<4||depth>=8){
     let b=cell();
     for(let m of items){const g=m.geometry;b.arr.push(m);b.p+=g.attributes.position.count;b.n+=g.index?g.index.count:g.attributes.position.count}
     if(b.n)out.push(b);
     return
   }
   let loX=Infinity,hiX=-Infinity,loZ=Infinity,hiZ=-Infinity;
   for(const m of items){
    const a=m.matrixWorld.elements;
    loX=min(loX,a[12]);hiX=max(hiX,a[12]);loZ=min(loZ,a[14]);hiZ=max(hiZ,a[14])
   }
   const k=hiX-loX>hiZ-loZ?12:14;
   items.sort((a,b)=>a.matrixWorld.elements[k]-b.matrixWorld.elements[k]);
   let t=0,j=0;do{const g=items[j++].geometry;t+=g.index?g.index.count:g.attributes.position.count}while(j<items.length-1&&t<weight*.5);
   cut(items.slice(0,j),t,depth+1);cut(items.slice(j),weight-t,depth+1)
 }
 const bins=[[],[],[]],counts=[0,0,0];
 for(const o of part.arr){
   const g=o.geometry,a=o.matrixWorld.elements,count=g.index?g.index.count:g.attributes.position.count;
   const k=count<=24?2:a[13]>=51?1:0;bins[k].push(o);counts[k]+=count
 }
 for(let i=0;i<3;i++)cut(bins[i],counts[i],i===2?8:0);
 return out
}
function tileMeshes11(part,pitch,air34=false){
 if(air34&&part.material.vertexColors&&part.n>22500&&part.arr.length>=25)return coastTiles34(part);
 if(!pitch||part.n<24000||!part.material.vertexColors||part.arr.length<25)return [part];
 const cells=new Map();
 for(let o of part.arr){
   let e=o.matrixWorld.elements, key=Math.floor((e[12]+pitch*.12)/pitch)*1000+Math.floor(e[14]/pitch);
   let a=cells.get(key);
   if(!a){a={arr:[],p:0,n:0,material:part.material,cast:part.cast};cells.set(key,a)}
   let g=o.geometry,m=g.attributes.position.count;a.arr.push(o);a.p+=m;a.n+=g.index?g.index.count:m
 }
 let out=[],small={arr:[],p:0,n:0,material:part.material,cast:part.cast};
 for(let a of cells.values()){
  if(a.n>5800)out.push(a);
  else{small.arr.push(...a.arr);small.p+=a.p;small.n+=a.n}
 }
 if(small.n)out.push(small);
 return out
}

// A single repeating swatch shared by wood, paint, fabric and patinated steel.
// RGB are packed scalar fields, intentionally sampled in linear space.
let swatch25;
function grainMap25(){
 if(swatch25)return swatch25;
 const n=256, pixels=new Uint8Array(n*n*4), rnd=seed8(259621);
 const f=new Float32Array(n*n);
 for(let size of [8,16,32,64,128]){
  let a=new Float32Array(size*size);
  for(let i=0;i<a.length;i++)a[i]=rnd()-.5;
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
   let u=x*size/n,v=y*size/n,i=u|0,j=v|0,r=(i+1)%size,k=(j+1)%size;
   let b=u-i,d=v-j;b*=b*(3-2*b);d*=d*(3-2*d);
   let t=mix(a[j*size+i],a[j*size+r],b), w=mix(a[k*size+i],a[k*size+r],b);
   f[y*n+x]+=mix(t,w,d)/(1+size*.018)
  }
 }
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
  let i=y*n+x,w=tau*x/n,u=tau*y/n,r=rnd()-.5,v=f[i];
  let bend=u+sin(2*w+3*u)*.023+.022*v+.01*cos(8*w-3*u);
  let ring=sin(27*bend+2.3*cos(7*bend)+sin(5*bend+w));
  pixels[4*i]=clamp(128+v*63+r*55,0,255);
  pixels[4*i+1]=clamp(128+r*39+26*v+34*ring+16*sin(78*bend+ring),0,255);
  pixels[4*i+2]=clamp(128+49*sin(64*w)*sin(64*u)+r*99,0,255);
  pixels[4*i+3]=255
 }
 let map=new T.DataTexture(pixels,n,n);map.wrapS=map.wrapT=T.RepeatWrapping;map.generateMipmaps=true;
 map.magFilter=T.LinearFilter;map.minFilter=T.LinearMipMapLinearFilter;map.needsUpdate=true;
 return swatch25={value:map}
}
function surface25(shader,mat){
 shader.uniforms.grain25=grainMap25();shader.uniforms.polish25=shaftStrength25;
 shader.fragmentShader='uniform float polish25; uniform sampler2D grain25;\n'+shader.fragmentShader;
 if(mat.userData.wear25){
  shader.vertexShader='attribute vec4 wear25; varying vec4 border25;\n'+shader.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
    vec2 side25=wear25.zw*wear25.zw*147.45;
    border25=vec4(wear25.xy,1.-wear25.xy)*side25.xyxy+vec4(10.*(1.-step(.001,wear25.w)));`);
  shader.fragmentShader='varying vec4 border25;\n'+shader.fragmentShader
 }
}
function finish25(mode,mat){
 return `
 vec3 na25=abs(up11);
 vec2 coord25=na25.y>.67?wP11.xz:vec2(na25.x>na25.z?wP11.z:wP11.x,wP11.y);
 vec3 fabric25=texture2D(grain25,coord25*.127).rgb-.5;
 vec3 dye25=diffuseColor.rgb;
 float cherry25=smoothstep(.04,.29,dye25.r-dye25.b)*smoothstep(.018,.11,dye25.g);
 float vert25=smoothstep(.14,.96,1.-na25.y);
 float weave25=fabric25.b*${mode===2?'.14':'.205'};
 float fleck25=fabric25.r*${mode===2?'.323':'.165'}+weave25+cherry25*fabric25.g*.468;
 outgoingLight*=1.+fleck25;
 ${mode===true?`
 // Cool reflected fill inside recessed corners; warm, graduated uplight on the walls.
 float story25=wP11.y+48.*(1.-step(-23.,wP11.y));
 float ceiling25=1.-smoothstep(24.,46.,story25);
 float cove25=smoothstep(-.1,10.,story25)*ceiling25;
 outgoingLight*=mix(vec3(.79,.84,.97),vec3(1.09,1.04,1.),cove25*vert25+.28*na25.y);
 outgoingLight*=mix(vec3(.76,.85,1.05),vec3(1.),ceiling25);
 if(polish25>.7){
 vec3 reflection25=reflect(-eye11,up11);
 float high25=smoothstep(.055,.19,reflection25.y)*(1.-smoothstep(.53,.68,reflection25.y));
 float side25=1.-smoothstep(.30,.48,min(abs(reflection25.x),abs(reflection25.z)));
 outgoingLight+=vec3(.14,.155,.168)*high25*side25*(.21+graze11*graze11)*dawn11*(.89+fabric25.r);
 }
 `:`
 outgoingLight*=vec3(.96,.99,1.05);
 outgoingLight+=vec3(.021,.045,.065)*graze11*graze11*(.9+fabric25.r);
 `}
 ${mat.userData.wear25?`
 // Narrow rolled highlights on the light side of an edge and a contact band below.
 vec4 rim25=1.-smoothstep(vec4(.0),vec4(.103),border25);
 float bright25=max(max(rim25.x,rim25.z)*.64,rim25.w)/(1.+.000126*dot(vViewPosition,vViewPosition));
 float foot25=(1.-smoothstep(.0,.42,border25.y))*vert25;
 outgoingLight*=1.+bright25*.18-.28*foot25;
 outgoingLight+=bright25*vec3(${mode===2?'.045,.070,.095':'.136,.112,.084'})*(1.-.73*foot25);
 `:''}
 `
}


// Translucent shafts of window light and radial lamp halos. Packed as a
// single static mesh per room and animated only by the shared day/night uniform.
const shaftStrength25={value:1};
function underglow25(g,i){
 const ice=[.13,.79,1],mint=[.05,1,.81],green=[.64,1,.12],ruby=[1,.08,.12],gold=[1,.49,.16],plum=[.75,.28,1];
 const spots={
  4:[[-53,18,-47,38,59,.27,mint],[53,18,-47,38,59,.31,ice],[-84,16,-57,29,43,.19,green],[0,18,-52,42,64,.23,mint]],
  25:[[0,26,3,54,70,.17,gold],[0,7,8,47,36,.21,mint]],
  27:[[-45,18,-48,52,48,.13,gold],[45,18,-48,52,48,.13,ruby],[45,18,48,52,48,.13,mint],[-45,18,48,52,48,.13,ice]],
  28:[[0,32,-53,77,78,.25,ruby]],26:[[-9,28,-51,56,59,.15,plum]],
  12:[[-47,63,36,48,29,.128,gold],[47,63,36,48,29,.128,gold],[43,11,-109,55,40,.215,gold]],
  0:[[-46,12,-46,48,37,.24,gold],[0,14,-47,32,44,.22,ruby]]
 };
 if(spots[i])dayRoom25(g,[],spots[i])
}
function dayRoom25(g,windows,lamps=[]){
 const points=[],uv=[],tints=[],index=[];
 function sheet(x,y,z,r,b,h,theta,dx,forward,level,tint,kind){
  let i=points.length/3,co=cos(theta),si=sin(theta);
  for(let u of [0,1])for(let a of [-1,1]){
   let xx=a*mix(r,b,u)+dx*u,zz=u*forward;
   points.push(x+xx*co+zz*si,y-u*h,z-xx*si+zz*co);
   uv.push(a,u,kind);tints.push(tint[0]*level,tint[1]*level,tint[2]*level)
  }
  index.push(i,i+1,i+2,i+2,i+1,i+3)
 }
 for(let [x,y,z,t,w,h,l] of windows){
  const color=[1,.843,.533];
  sheet(x,y,z,.493*w,.604*w,h,t,-l*.375,l,.134,color,0);
  sheet(x,y-h*.285,z,.47*w,.61*w,h*.715,t,-l*.237,l*.625,.093,color,0);
  sheet(x,y+.27*h,z,.78*w,.78*w,1.2*h,t,0,0,.109,color,1)
 }
 for(let [x,y,z,w,h,a,c,rot=0,kind=2] of lamps){
  if(kind===3){sheet(x,y,z-h*.5,w*.5,w*.5,0,0,0,h,a,c,3);continue}
  sheet(x,y+h*.5,z,w*.5,w*.5,h,rot,0,0,a,c,2);
  sheet(x,y+h*.5,z,w*.5,w*.5,h,rot+pi*.5,0,0,a*.53,c,2)
 }
 if(!index.length)return;
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.Float32BufferAttribute(points,3));
 geo.setAttribute('proj25',new T.Float32BufferAttribute(uv,3));
 geo.setAttribute('tint25',new T.Float32BufferAttribute(tints,3));
 geo.setIndex(index);
 const m=dayRoom25.mat??=new T.ShaderMaterial({
   transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,
   uniforms:{day25:warmth11,intensity25:shaftStrength25,lamps46:light46.lamps,sleep46:light46.arc,amber46:light46.amber},
   vertexShader:`
    attribute vec3 proj25,tint25;
    varying vec3 vBeam25,vColour25;
    varying float fade25;
    void main(){
     vec4 p=modelViewMatrix*vec4(position,1.);
     vBeam25=proj25;vColour25=tint25;
     fade25=1.-smoothstep(115.,235.,-p.z);
     gl_Position=projectionMatrix*p;
    }`,
   fragmentShader:`
    uniform float day25,intensity25,lamps46,sleep46,amber46;
    varying vec3 vBeam25,vColour25;
    varying float fade25;
    void main(){
     float x=abs(vBeam25.x),y=vBeam25.y;
     float strength;
     if(vBeam25.z<.5){
      float stripe=1.-smoothstep(.78,1.,x);
      stripe*=.23+.77*smoothstep(.0,.075,x);
      stripe*=1.-.38*(1.-smoothstep(.0,.062,abs(x-.49)));
      strength=stripe*(1.-y)*(1.-y);
     }else{
      vec2 p=vec2(x,y*2.-1.);
      float f=1.-min(1.,dot(p,p));strength=f*f*f;
     }
     vec3 light=vColour25*(vBeam25.z>1.5?vec3(1.38-.76*day25):mix(vec3(.08,.22,.72),vec3(1.),day25));
     if(vBeam25.z>2.5)light*=lamps46*1.4;
     else if(vBeam25.z>1.5)light*=1.+lamps46*.38-sleep46*.72;
     else light=mix(light,vColour25*vec3(1.1,.47,.20),amber46);
     gl_FragColor=vec4(light,fade25*intensity25*strength);
    }`
 });
 m.forceSinglePass=true;
 let o=mesh(g,geo,m);o.renderOrder=2
}
function daylight25(){
 const Q=pi/2,gold=[1,.63,.24],fire=[1,.29,.14],ice=[.17,.54,1];
 dayRoom25(houseGroups.bed,[[0,33.44,-44.1,0,23,33,55]]);
 for(let w of wingInfo)dayRoom25(w.body,[[w.x,35,-43.8,0,w.win*2-.8,35,57]]);
 const sconces=[-141,-82,-32,-4.54,23.17,69,97,126.1].map(x=>[x,24,48.3,11,15,.23,gold]);
 dayRoom25(houseGroups.foyer,[
  [148.6,36,61,-Q,21,36,44],[-148.6,36,61,Q,21,36,44],[0,38,224.6,pi,62,76,74]
 ],[[0,12,155,44,29,.142,gold],[0,10,155,14,14,.43,gold],...sconces]);
 dayRoom25(houseGroups.east,[
  [115,-8,47.3,0,34,40,56],[148.7,-8,111,-Q,29,40,59],[148.7,-8,185.5,-Q,41,40,53],
  [95.5,-8,224.7,pi,52,40,56]
 ],[[99,-18,104,18,13,.31,gold],[111,-18,104,18,13,.31,gold],[97,-18,187,18,13,.31,gold]]);
 dayRoom25(houseGroups.west,[
  [-64.5,-8,47.3,0,24,40,42],[-148.7,-8,76.5,Q,32,40,38],[-148.7,-8,161,Q,51,40,55],
  [-94.5,-8,224.7,pi,54,40,52]
 ],[[-66,-26,191,22,24,.26,gold],[-99,-25,116.4,46,31,.11,ice]]);
}


// Collect the base and silhouette of actual furniture once while baking,
// including narrow supports too small to need a gameplay collider.
let casts25=[];
function catch25(m){
 const g=m.geometry,p=g.parameters,e=m.matrixWorld.elements;
 if(!p||m.material.transparent||m.material.isMeshBasicMaterial||abs(e[5])<.18)return;
 const box=g.type==='BoxGeometry',round=g.type==='CylinderGeometry',orb=g.type==='SphereGeometry';
 if(!box&&!round&&!orb)return;
 const y=e[13],ground=y< -22?-48:0;
 const limit=box?p.height:round?p.height:p.radius*2;
 const h=abs(e[5])*limit*.5,base=y-ground-h;
 if(base<-.69||base>20||h<.058||h>14.1)return;
 const size=orb?p.radius:round?max(p.radiusTop,p.radiusBottom):0;
 const w=hypot(e[0],e[2])*(box?p.width*.5:size),d=hypot(e[8],e[10])*(box?p.depth*.5:size);
 if(w<.094||d<.094||w+d>28||base>1&&w*d<6||w*d<.078||h<.13&&w*d>8)return;
 casts25.push([e[12],e[14]+(ground?32:0),w,d,atan2(e[2],e[0]),max(base,0),h])
}
function develop25(o){
 for(let [x,z,w,d,a,base,h] of casts25){
  o.save();o.translate(x,z);
  const stretch=min(7,(2*h+base)*.32);
  if(base<1){
   o.save();o.rotate(a);
   const spread=.52+min(2.3,sqrt(w*d)*.29);
   o.fillStyle='#00000064';o.fillRect(-w-spread,-d-spread,(w+spread)*2,(d+spread)*2);
   o.fillStyle='#0000009d';o.fillRect(-w-.165,-d-.165,2*w+.33,2*d+.33);o.restore()
  }
  if(base>3||h>1){
   const wide=.52+base*.023;
   o.fillStyle=base>5?'#00000021':'#00000042';
   for(let j=1;j<=2;j++){
    const q=stretch*(j*.44+.11);
    o.save();o.translate(-.56*q,q);o.rotate(a);
    o.fillRect(-w-wide,-d-wide,(w+wide)*2,(d+wide)*2);
    o.restore()
   }
  }
  o.restore()
 }
 casts25=null
}

const sunPrint11={value:null},warmth11={value:1};
function lightMaterial11(mat,house){
 if(!mat.isMeshLambertMaterial||mat.transparent||mat.userData.polish||mat.side!==T.FrontSide||mat.onBeforeCompile!==T.Material.prototype.onBeforeCompile)return;
 mat.userData.polish=true;
 mat.onBeforeCompile=s=>{
  s.uniforms.print11=sunPrint11;s.uniforms.dawn11=warmth11;
  if(house)surface25(s,mat);
  const vary='varying vec3 wP11; varying vec3 n11;\n';
  s.vertexShader=vary+s.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
   wP11=(modelMatrix*vec4(transformed,1.)).xyz;
   n11=normalize(mat3(modelMatrix)*objectNormal);`);
  s.fragmentShader=vary+'uniform sampler2D print11; uniform float dawn11;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 eye11=normalize(cameraPosition-wP11);
    vec3 up11=normalize(n11);
    float graze11=1.-max(0.,dot(eye11,up11));
    float gloss11=max(0.,dot(reflect(-eye11,up11),vec3(.322,.742,-.587)));
    gloss11*=gloss11; gloss11*=gloss11; gloss11*=gloss11; gloss11*=gloss11;
    outgoingLight+=vec3(.044,.055,.074)*graze11*graze11*(.38+.62*max(0.,up11.y))+vec3(.146,.123,.083)*gloss11;
    ${house?finish25(house,mat):''}
    ${house===true?`
    float base11=step(-23.,wP11.y);
    float h11=wP11.y+48.*(1.-base11);
    float near11=1.-smoothstep(.42,7.5,abs(h11));
    if(near11>.002&&up11.y>-.44&&h11>-.18){
     vec2 u11=(wP11.xz+vec2(154.,50.+32.*(1.-base11)))/vec2(308.,312.);
     vec3 baked11=texture2D(print11,vec2(u11.x,1.-u11.y)).rgb;
     float shine11=baked11.g*baked11.b;
     if(up11.y>.97&&polish25>.7){
       vec2 mirror11=u11-vec2(eye11.x,-eye11.z)*(.026/max(.13,eye11.y));
       float sheen11=texture2D(print11,clamp(vec2(mirror11.x,1.-mirror11.y),.001,.999)).g;
       outgoingLight+=vec3(.351,.324,.275)*dawn11*sheen11*graze11*near11;
     }
     vec3 tone11=mix(vec3(.19,.20,.34),vec3(1.),baked11.r*baked11.r);
     tone11*=vec3(.69,.736,.84)+vec3(1.05,.86,.54)*shine11*dawn11;
     outgoingLight=mix(outgoingLight,outgoingLight*tone11,near11);
     outgoingLight+=vec3(.16,.145,.126)*shine11*near11*max(0.,up11.y)*graze11*graze11*dawn11;
    }
    `:''}
    #include <opaque_fragment>`);
 };
 mat.customProgramCacheKey=()=>house?'detail25'+house+!!mat.userData.wear25:'glaze11'
}
function lightBake11(){
 // Red holds ambient visibility, green the soft pools of daylight on each storey.
 const N=1280,B=()=>{let c=document.createElement('canvas');c.width=c.height=N;return c};
 const occ=B(),light=B(),tmp=B(),combined=B(),o=occ.getContext('2d'),l=light.getContext('2d'),dst=combined.getContext('2d'),t=tmp.getContext('2d');
 const sx=N/308,sz=N/312;
 o.fillStyle='#ff0000';o.fillRect(0,0,N,N);
 o.setTransform(sx,0,0,sz,sx*154,sz*50);
 for(let s of statics){
   const w=s.x2-s.x1,d=s.z2-s.z1,h=s.y2-s.y1;
   if(w*d>2600||h<.37||s.y1>8||s.y2< -48.1||s.kind==='step'||s.kind==='rail')continue;
   const upper=s.y1>=-2;
   if(!upper&&s.y1> -37)continue;
   let H=clamp(s.y2+(upper?0:48),.1,24),x=s.x1,z=s.z1+(upper?0:32),D=min(H*.31,6),q=s.y1+(upper?0:48);
   o.fillStyle=q<.41?'#000000bb':'#00000069';o.fillRect(x-.41,z-.41,w+.82,d+.82);
   if(h>23&&min(w,d)<3)continue;
   o.fillStyle='#0000005e';o.beginPath();o.moveTo(x,z);o.lineTo(x+w,z);o.lineTo(x+w,z+d);o.lineTo(x+w-D*.61,z+d+D);o.lineTo(x-D*.61,z+d+D);o.lineTo(x-D*.61,z+D);o.fill()
 }
 develop25(o);
 l.setTransform(sx,0,0,sz,sx*154,sz*50);
 function window(x,z,a,w,d){
   l.save();l.translate(x,z);l.rotate(a);
   let g=l.createLinearGradient(0,0,0,d);g.addColorStop(0,'#00f300df');g.addColorStop(.75,'#00ff009e');g.addColorStop(1,'#00ff0000');
   l.fillStyle=g;l.transform(1,0,-.38,1,0,0);
   l.fillRect(-w/2,3,w,d);
   l.globalAlpha=.52;l.fillStyle='#00ff00';l.fillRect(-w/2,10,w,d*.57);l.globalAlpha=1;
   l.globalCompositeOperation='destination-out';l.fillStyle='#000000ce';
   for(let q of [-.23,.23])l.fillRect(q*w-.58,2,1.16,d);l.fillRect(-w/2,14,w,1.22);
   l.restore()
 }
 for(let x of [-120,-68,0,54,113])window(x,-45,0,x?21:29,59);
 for(let x of [115,-64])window(x,78,0,x>0?36:28,61);
 for(let x of [-116,-67,70,119])window(x,258,pi,33,55);
 for(let x of [-150,150])window(x,61,Math.sign(x)*pi/2,22,40);
 for(let [k,z,w] of [[1,143,30],[1,217,43],[-1,109,33],[-1,193,52]])window(k*150,z,k*pi/2,w,66);
 window(0,257,pi,58,73);
 function blur(c,rad){t.clearRect(0,0,N,N);t.filter='blur('+rad+'px)';t.drawImage(c,0,0);dst.drawImage(tmp,0,0)}
 dst.fillStyle='#ff0000';dst.fillRect(0,0,N,N);blur(occ,6);dst.globalAlpha=.33;blur(occ,1.65);
 dst.globalCompositeOperation='lighter';dst.globalAlpha=.94;blur(light,2.4);
 // Blue channel holds a soft penumbra from branches outside the window.
 l.resetTransform();l.fillStyle='#0000ff';l.fillRect(0,0,N,N);
 const r25=seed8(35672);
 for(let j=0;j<107;j++){
  const x=N*r25(),y=N*r25(),a=r25()*tau;
  l.fillStyle='#00000048';
  for(let k=0;k<26;k++){
    let t=r25()*tau,b=r25()*76;
    l.beginPath();l.ellipse(x+cos(t)*b,y+sin(t)*b,8+r25()*13,5+r25()*6,a+r25()*1.9,0,tau);l.fill()
  }
 }
 dst.globalAlpha=1;blur(light,5.25);
 sunPrint11.value=new T.CanvasTexture(combined);daylight25();
 for(let c of [occ,tmp,light])c.width=c.height=1;
 // Only update visible subtrees. Objects that become visible have their world
 // matrix recomputed on that frame even if moved while they were hidden.
 scene.updateMatrixWorld=function(){
   this.updateMatrix();this.matrixWorld.copy(this.matrix);
   for(const o of this.children)if(o.visible)o.updateMatrixWorld(false)
 };
 for(let g of [houseGroups.bed,houseGroups.shell,houseGroups.east,houseGroups.west,houseGroups.foyer,houseGroups.hallPads,...wingInfo.map(w=>w.body)]){
  g.traverse(o=>{if(o.isMesh){lightMaterial11(o.material,true);o.matrixAutoUpdate=false;o.updateMatrix()}})
 }
}
// A tighter box than the renderer's default sphere helps long walls and trim.
