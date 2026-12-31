'use strict';

'use strict';
/* The captain's quarters */
function makeRoom(root, solid) {
  const T=THREE, pi=Math.PI, tau=2*pi, cos=Math.cos, sin=Math.sin, vec=(...v)=>new T.Vector3(...v);
  let seed=271005;
  function rnd(n=1){ seed=(Math.imul(1664525,seed)+1013904223)>>>0;return (seed/4294967296)*n; }
  const pick=a=>a[Math.floor(rnd(a.length))];
  const cream=0xffefd3, white=0xfffaf1, warm=0xf8d6a6, oak=0xde8a4c, honey=0xffb86b, dark=0x914e39, walnut=0xb26741, coral=0xf44830, red=0xa92e2b, gold=0xffbc31, navy=0x283865, blue=0x2676d5, mint=0x39bdae, teal=0x157b80, plum=0x54396c;
  const rainbow=[coral,0xff8b2d,gold,0xffdb5d,mint,0x198fae,0x61d7f5,blue,0x5956b7,0xc55099,cream];
  const mats={};
  function mat(c){return c.isMaterial?c:(mats[c]??=new T.MeshLambertMaterial({color:c}));}
  const lit=(color)=>new T.MeshBasicMaterial({color});
  function add(p,m,x,y,z){p.add(m); m.position.set(x,y,z);return m}
  const grp=(p,x=0,y=0,z=0,ry=0)=>{const g=add(p,new T.Group(),x,y,z);g.rotation.y=ry;return g;};
  const mesh=(p,g,c,x,y,z)=>add(p,new T.Mesh(g,mat(c)),x,y,z);
  function shape(p,x,y,z,w,h,d,c,r=0){
    let g;
    if(r>0) {
      r=Math.min(r,w*.499,h*.499,d*.499);
      g=new T.BoxGeometry(w,h,d,3,3,3);
      const a=g.attributes.position,n=g.attributes.normal;
      const v=vec(),mid=vec(),norm=vec(),mx=vec(w/2-r,h/2-r,d/2-r),mn=mx.clone().negate(),s=vec(w,h,d);
      for(let i=0;i<a.count;i++){
        v.fromBufferAttribute(a,i);
        for(let k=0;k<3;k++){let t=v.getComponent(k),max=s.getComponent(k)/2;if(Math.abs(t)<max*.7)v.setComponent(k,Math.sign(t)*(max-r));}
        mid.copy(v).clamp(mn,mx);norm.subVectors(v,mid).normalize();
        v.copy(mid).addScaledVector(norm,r);
        a.setXYZ(i,v.x,v.y,v.z);n.setXYZ(i,norm.x,norm.y,norm.z);
      }
    } else g=new T.BoxGeometry(w,h,d);
    return mesh(p,g,c,x,y,z);
  }
  function ball(p,x,y,z,w,h,d,c,seg=12){const m=mesh(p,new T.SphereGeometry(1,seg,Math.max(6,seg/2|0)),c,x,y,z);m.scale.set(w,h,d);return m;}
  const cyl=(p,x,y,z,rt,rb,h,c,seg=16)=>mesh(p,new T.CylinderGeometry(rt,rb,h,seg),c,x,y,z);
  function rod(p,start,end,r,c,rb=r,seg=10){
    const b=vec(...end),a=vec(...start),v=b.clone().sub(a), m=cyl(p,...a.clone().lerp(b,.5).toArray(),rb,r,v.length(),c,seg);
    m.quaternion.setFromUnitVectors(vec(0,1,0),v.normalize());return m;
  }
  const hoop=(p,x,y,z,r,t,c)=>mesh(p,new T.TorusGeometry(r,t,6,32),c,x,y,z);
  const plane=(p,x,y,z,w,h,c)=>mesh(p,new T.PlaneGeometry(w,h),c,x,y,z);
  function block(p,x,y,z,w,h,d,c,r=0){
    const m=shape(p,x,y,z,w,h,d,c,r);hit(p,x,y,z,w,h,d);return m;
  }
  function hit(p,x,y,z,w,h,d){
    let a=p.localToWorld(vec(x,y,z)),b=p.localToWorld(vec(x+w/2,y+h/2,z+d/2)).sub(a).multiplyScalar(2);
    solid(a.x,a.y,a.z,Math.abs(b.x),Math.abs(b.y),Math.abs(b.z));
  }
  function art(w,h,paint,glow=false){
    const c=document.createElement('canvas');c.width=w;c.height=h;
    const g=c.getContext('2d');
    paint(g,w,h);
    const map=new T.CanvasTexture(c);
    if(T.SRGBColorSpace)map.colorSpace=T.SRGBColorSpace;else map.encoding=T.sRGBEncoding;
    map.anisotropy=4;
    return glow?new T.MeshBasicMaterial({map}):new T.MeshLambertMaterial({map});
  }
  function rect(g,x,y,w,h,col){g.fillStyle=col;g.fillRect(x,y,w,h)}
  function grad(g,h,...colors){const c=g.createLinearGradient(0,0,0,h);colors.forEach((a,i)=>c.addColorStop(i/(colors.length-1),a));return c}
  function poly(g,a,col,stroke,width=1){
    g.beginPath();g.moveTo(...a[0]);for(let i=1;i<a.length;i++)g.lineTo(...a[i]);
    if(col){g.closePath();g.fillStyle=col;g.fill()}
    if(stroke){g.lineWidth=width;g.strokeStyle=stroke;g.stroke()}
  }
  function oval(g,x,y,r,c,ry=r,angle=0){
    g.beginPath();g.ellipse(x,y,r,ry,angle,0,tau);g.fillStyle=c;g.fill()
  }
  function star(g,x,y,r,c,n=5,rotation=-pi/2){
    poly(g,Array.from({length:2*n},(_,i)=>[x+cos(i*pi/n+rotation)*r*(i%2?.43:1),y+sin(i*pi/n+rotation)*r*(i%2?.43:1)]),c);
  }
  function letters(g,s,x,y,t,col,limit=900){g.textAlign='center';g.font='900 '+t+'px Arial, sans-serif';g.fillStyle=col;g.fillText(s,x,y,limit);}
  function dots(g,n,w,h,col='rgba(255,249,197,.07)'){
    g.fillStyle=col;for(let i=0;i<n;i++)g.fillRect(rnd(w),rnd(h),1+rnd(2),1+rnd(2))
  }
  function planet(g,x,y,r,c1,c2,c3,angle=-.33){
    g.save();g.translate(x,y);g.rotate(angle);oval(g,0,0,r*1.72,c3,r*.29);
    oval(g,0,0,r,c1);g.save();g.beginPath();g.arc(0,0,r,0,tau);g.clip();
    for(let i=-2;i<=2;i++)rect(g,-r,i*r*.33,2*r,r*.11,c2);
    g.restore();g.beginPath();g.ellipse(0,0,r*1.72,r*.29,0,0,pi);g.lineWidth=r*.14;g.strokeStyle=c3;g.stroke();g.restore()
  }
  function rocket(g,x,y,size,a){
    g.save();g.translate(x,y);g.rotate(a);g.scale(size/100,size/100);
    const c='#ff5434',cc='#ffb62a',w='#fff6dc',b='#193866';
    poly(g,[[-24,41],[-41,0],[0,4],[41,0],[24,41],[0,154]],cc);
    poly(g,[[-14,38],[0,122],[14,38]],'#fff5ba');
    for(let i of [-1,1]){g.save();g.scale(i,1);poly(g,[[15,-12],[60,19],[70,63],[33,43],[19,40]],c);g.restore()}
    g.beginPath();g.moveTo(0,-105);g.bezierCurveTo(38,-72,43,-12,27,40);g.lineTo(-27,40);g.bezierCurveTo(-43,-12,-38,-72,0,-105);g.fillStyle=w;g.fill();
    poly(g,[[0,-105],[-17,-83],[-25,-64],[25,-64],[17,-83]],c);
    rect(g,-27,27,54,11,c);oval(g,0,-27,24,cc);oval(g,0,-27,17,b);oval(g,-6,-31,6,'#bdf6ff');
    g.restore()
  }
  const wood=art(2048,2048,(g,w,h)=>{
    rect(g,0,0,w,h,'#ab6747');
    const pw=w/26;
    for(let i=0;i<26;i++){
      for(let j=-rnd(440);j<h;){
        let x=i*pw,len=303+rnd(415), tone=Math.round(69+rnd(8)),hue=26+rnd(6);
        rect(g,x+.8,j+1,pw-1.5,len-1.8,'hsl('+hue+',74%,'+tone+'%)');
        rect(g,x+2,j+2,1.65,len-3,'#ffecb48a');rect(g,x+2,j+2,pw-3,2,'#ffebbf8a');
        g.save();g.beginPath();g.rect(x+2,j+3,pw-4,len-5);g.clip();
        for(let k=0;k<42;k++){
          let px=x+rnd(pw),py=j+rnd(len),v=rnd(7);
          g.beginPath();g.moveTo(px,py);
          g.bezierCurveTo(px-v,py+70,px+v+3,py+128,px,py+266);
          g.lineWidth=.6+rnd(2);g.strokeStyle=rnd()<.5?'#fff5c72b':'#ae62371e';g.stroke()
        }
        if(rnd()>.33){
          let xx=x+10+rnd(pw-20),yy=j+rnd(len);
          for(let k=0;k<4;k++)oval(g,xx,yy,2+k*2.6,'#9b472616',5+9*k)
        }
        g.restore();j+=len;
      }
    }
    dots(g,75000,w,h);
    for(let i=0;i<4;i++){const q=g.createLinearGradient(0,0,0,85);q.addColorStop(0,'#62343c6b');q.addColorStop(1,'#9e4b3900');rect(g,0,0,w,85,q);g.translate(w,0);g.rotate(pi/2)}
  });
  plane(root,0,0,0,80,92,wood).rotation.x=-pi/2;
  const skyPaper=art(2048,1024,(g,w,h)=>{
    rect(g,0,0,w,h,grad(g,h,'#4284a8','#60b8cb','#8ed7de','#48a1b9'));
    for(let i=0;i<34;i++)rect(g,i*w/34,0,w/68,h,'#c6ffff12');
    for(let i=0;i<180;i++){
      let x=rnd(w),y=rnd(h),r=4+rnd(13);
      if(i%12===0)planet(g,x,y,r*1.4,'#bdf0db8f','#fffae388','#e1ffffa0');
      else star(g,x,y,r,pick(['#fff6aece','#f8ffe28c','#ecffff69']),i%3===0?5:4,rnd(2));
    }
    for(let i=0;i<15;i++){
      let x=rnd(w),y=rnd(h),a=[];
      for(let j=0;j<6;j++){a.push([x+=18+rnd(41),y+=rnd(98)-49]);oval(g,x,y,3+rnd(4),'#c9f5fee0')}
      poly(g,a,null,'#defcff70',2);
    }
    dots(g,16000,w,h)
  });
  const wall=(x,z,angle,width)=>{
    const p=grp(root,x,0,z,angle);
    if(z===46){
      for(let [a,b] of [[-40,-19.2],[-2.6,40]]){
       let x=(a+b)*.5,w=b-a;
       plane(p,x,23.25,.085,w,45.5,skyPaper);
       shape(p,x,3.24,.03,w,6.48,.18,cream);
       for(let i=a+.32;i<b;i+=4)shape(p,i,3.26,.18,.24,6.3,.21,0xffddb2);
       shape(p,x,.46,.28,w,.92,.46,0xf6c688);shape(p,x,1,.24,w,.17,.42,cream);
       shape(p,x,6.2,.27,w,.26,.39,walnut);shape(p,x,6.65,.36,w,.82,.76,honey,.13);shape(p,x,7.12,.31,w,.25,.65,warm,.05)
      }
      plane(p,-10.9,40,.085,16.6,12,skyPaper);
      shape(p,0,44.95,.25,width,1.9,.65,0xfff2d7,.15);shape(p,0,44,.23,width,.25,.65,warm);
      return p
    }
    if(z!==-46) plane(p,0,23.25,.075,width,45.5,skyPaper);
    else {
      // Four parts of a single wall, sharing one uninterrupted wallpaper pattern.
      for(const [a,b,l,h] of [[-40,-11.84,.5,46],[11.84,40,.5,46],[-11.84,11.84,.5,8.44],[-11.84,11.84,34.24,46]]){
        const q=plane(p,(a+b)*.5,(h+l)*.5,0,b-a,h-l,skyPaper),uv=q.geometry.attributes.uv;
        for(let i=0;i<4;i++)uv.setXY(i,(a+40+uv.getX(i)*(b-a))/80,(l-.5+uv.getY(i)*(h-l))/45.5)
      }
      for(let side of [-1,1]){
        shape(p,side*11.86,21.34,-.55,.56,26.2,1.33,warm);
        shape(p,0,21.34+side*12.91,-.475,23.87,.66,1.33,cream)
      }
    }
    const count=Math.ceil(width/4);
    shape(p,0,3.24,.03,width,6.48,.18,0xc1a777);
    for(let i=0;i<count;i++)shape(p,(i+.5-count/2)*width/count,3.2,.14,width/count-.035,6.3,.23,i%2?0xffe8bd:cream,.08);
    shape(p,0,.46,.28,width,.92,.46,0xf6c688,.08);
    shape(p,0,1,.24,width,.17,.42,cream,.06);
    shape(p,0,6.2,.27,width,.26,.39,walnut,.09);
    shape(p,0,6.65,.36,width,.82,.76,honey,.13);
    shape(p,0,7.12,.31,width,.15,.59,cream,.06);
    shape(p,0,44.95,.25,width,1.9,.65,0xfff2d7,.15);
    shape(p,0,44,.23,width,.25,.65,warm,.05);
    shape(p,0,45.57,.42,width,.82,1.12,warm,.15);
    return p;
  }
  const back=wall(0,-46,0,80),left=wall(-40,0,pi/2,92),right=wall(40,0,-pi/2,92),front=wall(0,46,pi,80);
  plane(root,0,46,0,80,92,0xfff1d4).rotation.x=pi/2;
  outside();
  for(let s of [-1,1]){
    shape(back,s*12.15,21.3,.52,1.22,27,.94,cream,.17);
    shape(back,s*11.49,21.3,.61,.3,26,.3,0xffdead,.09);
    shape(back,0,21.3+s*13.02,.53,24.7,1.18,.98,cream,.13);
  }
  for(let x of [-4,4])shape(back,x,21.32,.6,.56,25.3,.68,white,.09);
  shape(back,0,23,.59,23.3,.66,.77,white,.12);
  block(back,0,7.59,1.25,26,.82,2.5,honey,.14);
  shape(back,0,8.17,1.03,25.5,.34,2,cream,.1);
  hit(back,0,8.17,1.03,25.5,.34,2);
  rod(back,[-17.4,35.8,1.55],[17.4,35.8,1.55],.22,walnut);
  for(let s of [-1,1]){
    ball(back,17.7*s,35.8,1.55,.59,.59,.59,honey);
    for(let i=0;i<10;i++)hoop(back,s*(8+8*i/9),35.65,1.55,.47,.095,gold).rotation.y=pi/2;
    const drape=art(256,1024,(g,w,h)=>{
      rect(g,0,0,w,h,grad(g,h,'#ff9a29','#ffc33e','#f18822'));
      for(let i=0;i<8;i++)rect(g,i*32,0,9,h,'#fff4be40');
      for(let y of [26,64,943,982])rect(g,0,y,w,18,'#fff4c3');
      for(let i=0;i<7;i++)for(let j=0;j<16;j++)star(g,i*42+(j%2)*21,107+54*j,10,'#fff1b65c');
    });
    drape.side=T.DoubleSide;
    const g=new T.PlaneGeometry(1,1,64,32),pos=g.attributes.position;
    for(let i=0;i<pos.count;i++){
      const u=pos.getX(i)+.5,v=.5-pos.getY(i),k=Math.min(1,v/.67),r=v<=.67?sin(k*pi*.5):Math.max(0,1-(v-.67)*2.6);
      const fold=sin(u*14*pi+.22*sin(v*4.1)),a=8.6-r*6.16;
      const t=Math.min(1,v/.405),f=1-.55*t*t*(3-2*t);
      const x=s*(8+f*(3.78+1.86*r+(u-.5)*a+(v>.67?1.6*(v-.67):0)));
      const y=35.65-v*(28.75+(.47*fold+u*.52)*v);
      pos.setXYZ(i,x,y,1.78+(.32+.23*(1-r))*fold+.43*sin(k*pi));
    }
    g.computeVertexNormals();mesh(back,g,drape,0,0,0);
    shape(back,10.53*s,16.42,1.95,1.72,1.12,1.3,coral,.44);
    ball(back,9.93*s,16.46,2.59,.59,.58,.43,gold);
    for(let i=0;i<2;i++)rod(back,[9.93*s,16.45,2.6],[(9.74+i*.65)*s,14-i*.4,2.4],.13,coral,.26)
  }
  // Screen-printed adventure posters and taped-up sketches.
  const posters=['ORBIT','NEPTUNE','MARS','MOON BASE'].map((name,id)=>art(512,704,(g,w,h)=>{
    const paper='#fff2ca',a=['#253269','#202b59','#633571','#153571'][id],b=['#754c9b','#41c0ce','#fb6837','#5498c3'][id];
    rect(g,0,0,w,h,paper);rect(g,14,14,w-28,h-28,grad(g,h,a,b));
    for(let i=0;i<80;i++)star(g,26+rnd(460),30+rnd(528),2+rnd(9),paper,4);
    if(id===0){
      oval(g,246,405,179,'#f6823c');
      for(let i=0;i<6;i++)rect(g,70,415+22*i,355,3+i,b);
      planet(g,106,229,46,'#45b8d0','#74e4ec',paper);
      rocket(g,265,359,148,.54)
    }else if(id===1){
      planet(g,254,354,168,'#42c4d8','#5696d2','#ffbd42');oval(g,106,209,34,'#fff3b5');rocket(g,340,513,41,.92)
    }else if(id===2){
      oval(g,314,355,153,'#ffbd45');
      poly(g,[[14,490],[97,356],[170,426],[270,312],[394,423],[498,270],[498,583],[14,583]],'#cd393c');
      poly(g,[[14,426],[196,508],[296,435],[498,394],[498,583],[14,583]],'#882f56');
      rocket(g,150,263,63,-.33)
    }else{
      oval(g,251,375,176,'#fff9dd');
      for(let i=0;i<8;i++)oval(g,157+rnd(177),274+rnd(163),9+rnd(30),'#e1d9cd');
      planet(g,93,213,31,'#5ad1cb','#87e5ad','#ffc257');
      poly(g,[[14,494],[100,368],[289,502],[434,335],[498,370],[498,583],[14,583]],'#4173a5');
      poly(g,[[14,456],[205,524],[430,468],[498,415],[498,583],[14,583]],a);
      rocket(g,328,365,70,.54)
    }
    rect(g,14,582,w-28,108,a);
    letters(g,name,w/2,131,112,paper,444);
    letters(g,['01   •   ROCKET CLUB','02   •   DEEP SPACE','03   •   RED PLANET','04   •   LUNAR CREW'][id],256,650,36,paper,416);
    dots(g,24000,w,h,'#ffce9333')
  }));
  function tape(p,x,y,w,a=0){const m=shape(p,x,y,.18,w,.61,.03,0xffe5a0);m.rotation.z=a;return m}
  function poster(parent,x,y,w,a,id){
    const q=grp(parent,x,y,.135),h=w*1.375;q.rotation.z=a;
    shape(q,.09,-.09,.02,w+.08,h+.08,.03,0x367c8c);
    plane(q,0,0,.09,w,h,posters[id]);
    for(let i of [-1,1])for(let j of [-1,1])tape(q,i*(w*.5-.4),j*(h*.5-.48),2.3,-i*j*.76)
  }
  poster(left,-18,28,15,.055,1);poster(left,19,22,16,-.065,2);
  poster(right,20,29,13,-.05,3);poster(back,-25.6,33.3,12,-.04,0);
  poster(front,21,25,16,-.08,3);
  const flagArt=art(512,256,(g,w,h)=>{
    rect(g,0,0,w,h,'#fa5937');
    for(let i=0;i<2;i++)rect(g,0,8+i*226,w,13,'#ffd042');
    star(g,85,128,65,'#ffe89d');letters(g,'ACE',310,194,172,'#fff4d4',294)
  });
  const pennant=grp(back,26,34,.06);pennant.rotation.z=.14;
  plane(pennant,0,0,.05,14,7,flagArt);tape(pennant,0,3.5,3);
  const glowCenters=[];
  function garland(p,cx,cy,w,n){
    let prev;
    for(let i=0;i<=n;i++){
      const v=i/n,x=cx+(v-.5)*w,y=cy-4.2*sin(v*pi),z=.58;
      if(prev)rod(p,prev,[x,y,z],.045,plum);
      prev=[x,y,z];
      if(i>0&&i<n){
        glowCenters.push(p.localToWorld(vec(x,y-.76,z+.48)));
        cyl(p,x,y-.27,z,.14,.23,.55,navy,10);ball(p,x,y-.76,z,.43,.56,.43,lit([0xffd993,0xfff7c2,0xffadc4,0xafffff][i%4]),10)
      }
    }
  }
  garland(front,0,41,74,23);garland(left,.2,41,85,25);
  // Lampshade shaped like a ringed planet.
  const sat=grp(root,-5,37,6);
  cyl(sat,0,8.47,0,1.34,1.1,1,cream);cyl(sat,0,5,0,.12,.12,7,walnut);
  ball(sat,0,0,0,3.42,3.3,3.42,lit(0xffecaa),28);
  const band=grp(sat);band.rotation.z=-.29;band.rotation.x=.22;
  hoop(band,0,0,0,4.68,.36,coral).rotation.x=pi/2;
  hoop(band,0,0,0,5.29,.13,gold).rotation.x=pi/2;
  cyl(band,0,0,0,3.46,3.46,.62,0xffb342,32);
  hit(sat,0,0,0,6.2,6.2,6.2);
  // Maple bed, puffed, quilted duvet and pillow.
  const bed=grp(root,-27,0,-9.2);bed.scale.z=.92;
  for(let x of [-10,10])for(let z of [-20,20]){
    block(bed,x,2.5,z,1.82,5,1.82,walnut,.19);shape(bed,x,.28,z,1.94,.56,1.94,oak,.14)
  }
  block(bed,0,5.25,0,22,2.66,42,oak,.32);
  for(let x of [-10.96,10.96]){
    shape(bed,x,4.41,0,.2,.2,41.54,walnut,.07);
    shape(bed,x,6.19,0,.24,.36,41.7,honey,.11);
    for(let z of [-20,20])rod(bed,[x,5.34,z],[x*1.023,5.34,z],.31,dark)
  }
  shape(bed,0,4.47,20.99,21.63,.21,.22,walnut,.07);
  shape(bed,0,6.2,20.99,21.63,.31,.22,honey,.07);
  block(bed,0,10.08,-20.36,21.69,11.56,1.38,honey,.41);
  shape(bed,0,13,-19.65,18.61,4.1,.36,oak,.18);
  shape(bed,0,13,-19.43,17.9,3.46,.17,honey,.08);
  for(let x of [-10,10]){
    shape(bed,x,10.11,-20,1.94,12.48,1.96,oak,.3);
    ball(bed,x,16.72,-20,1.18,1.23,1.18,honey,18)
  }
  block(bed,0,7.49,0,21.9,2.42,41.65,cream,1.1);
  shape(bed,0,7.75,0,21.94,.17,41.69,warm,.08);
  const linen=art(1024,1536,(g,w,h)=>{
    rect(g,0,0,w,h,'#295dbc');
    for(let i=0;i<9;i++)for(let k=0;k<13;k++){
      let x=32+i*120,y=k*128+(i%2)*64;
      if(i%3===0&&k%3===0)planet(g,x,y,36,'#65b1e7','#57cce7','#ffdc66');
      else if(i%3===1&&k%3===1)rocket(g,x,y,34,.37);
      else star(g,x,y,11+rnd(23),pick(['#8edaff','#8edaff','#ffdf5a','#fff7c9']),5,rnd(2));
    }
    for(let i=0;i<160;i++)oval(g,rnd(w),rnd(h),2+rnd(5),'#c6f0ff');
    for(let i=0;i<=8;i++){rect(g,i*128,0,2,h,'#13227168');rect(g,i*128+2,0,2,h,'#68ddff41')}
    for(let i=0;i<=12;i++){rect(g,0,i*128,w,2,'#13227168');rect(g,0,i*128+2,w,2,'#68ddff41')}
  });
  block(bed,0,9.15,4.3,22.24,1.7,33.84,0x285bbe,.7);
  shape(bed,0,7.86,4.38,22.45,3.44,34.04,0x285bbe,.8);
  plane(bed,0,10.012,4.15,21.02,32.47,linen).rotation.x=-pi/2;
  shape(bed,0,6.81,4.35,22.48,.27,34.11,0x67b4ff,.13);
  shape(bed,0,7.21,4.35,22.5,.2,34.13,0xffd43e,.09);
  const bandArt=art(1024,72,(g,w,h)=>{
    rect(g,0,0,w,h,'#285bbe');for(let x=0;x<w;x+=64)star(g,x+32,36,24,x%128?'#ffde53':'#81dfff')
  });
  plane(bed,0,8.42,21.436,21,1.56,bandArt);
  for(let s of [-1,1])plane(bed,s*11.232,8.42,4.2,32.1,1.52,bandArt).rotation.y=s*pi/2;
  shape(bed,0,9.39,-11.51,22.42,1.58,2.91,0x56baeb,.73);
  shape(bed,0,10.155,-11.42,21.25,.08,.29,cream);
  const pillow=shape(bed,-.22,10.03,-16.2,15.9,3.26,6.45,white,1.58);pillow.rotation.y=-.036;
  shape(bed,-.22,10.03,-16.2,16.01,.28,6.54,0xa6dcef,.13).rotation.y=-.036;
  hit(bed,0,10.17,-16.2,16,2.95,6.43)
  const desk=grp(root,30,0,-18,-pi/2),tableFrame27=grp(desk,6,0,0);
  for(let x of [-15.55,15.55])for(let z of [-7,7]){
    block(tableFrame27,x,5.76,z,1.9,11.52,1.92,0xe99449,.17);
    shape(tableFrame27,x,.54,z,1.97,1.08,2,0xd17639,.11);
    shape(tableFrame27,x,1.23,z,1.99,.36,2.03,0xfecc86,.1);
    shape(tableFrame27,x,10.41,z,1.98,.55,2.02,walnut,.13)
  }
  block(tableFrame27,0,12.22,0,34,1.56,17,0xffb554,.26);
  shape(tableFrame27,0,11.93,0,34.06,.22,17.06,walnut,.1);
  block(tableFrame27,0,10.36,0,30.6,2.28,14.42,walnut,.15);
  for(let i=-1;i<=1;i++){
    shape(tableFrame27,i*9.48,10.42,7.2,9.3,2.13,.44,oak,.14);
    for(let j of [-1,1])rod(tableFrame27,[i*9.48+1.16*j,10.42,7.36],[i*9.48+1.16*j,10.42,7.98],.19,navy);
    rod(tableFrame27,[i*9.48-1.33,10.42,7.98],[i*9.48+1.33,10.42,7.98],.2,navy)
  }
  // Big, friendly CRT.
  const crt=grp(desk,1.3,13,-3.77);
  block(crt,0,.42,0,9.82,.84,6.92,0xbfb8ac,.31);
  block(crt,0,5.52,0,11.62,9.6,7.25,cream,.62);
  shape(crt,0,5.52,3.48,11.38,9.37,.74,warm,.33);
  shape(crt,0,5.89,3.71,10.42,7.71,.83,0x615474,.4);
  shape(crt,0,5.89,4.09,9.63,6.93,.47,navy,.22);
  const video=art(512,352,(g,w,h)=>{
    rect(g,0,0,w,h,grad(g,h,'#181c49','#244677','#544398'));
    for(let i=0;i<55;i++)star(g,rnd(w),rnd(h-42),1+rnd(4),'#fff9cf',4);
    for(let i=0;i<11;i++)rect(g,0,277+i*i,512,1,'#90aafb99');
    for(let i=-18;i<=18;i++)poly(g,[[256+i*24,276],[256+i*52,352]],null,'#99cbff89',1);
    letters(g,'JET CAT',256,78,66,'#e16aa9');letters(g,'JET CAT',256,72,66,'#fff9ae');
    function sprite(x,y,s,rows,colors){
      rows.forEach((row,j)=>[...row].forEach((c,i)=>{if(+c)rect(g,x+i*s,y+j*s,s,s,colors[+c-1])}))
    }
    sprite(184,99,9,['0110000000000110','0121000000001210','0122111111112210','0111111111111110','1111111111111111','1114411111144111','1114411111144111','1121111331111211','1111144444411111','1111142222411111','0111114444111110','0011111111111100','0000333333330000','0003222222223000','0000111111110000','0000441441440000'],['#fff3c7','#ff7c69','#ff472f','#1e2446']);
    for(let i of [63,344])sprite(i,152,7,['00011000','00133100','01222210','12222221','33333333','00100100','01000010'],['#ffd444','#38ece9','#57a9f2']);
    letters(g,'•    1 PLAYER    •',256,314,23,'#d1ffff');
    for(let i=0;i<h;i+=4)rect(g,0,i,w,1,'#00144949')
  },true);
  plane(crt,0,5.89,4.34,9.28,6.56,video);
  for(let s of [-1,1]){
    for(let i=0;i<9;i++)shape(crt,s*5.815,7.89,-2.27+i*.54,.06,2.24,.22,0x9c7967);
    for(let i=0;i<12;i++)shape(crt,s*(2.94+i*.18),1.54,3.86,.07,.35,.08,walnut)
  }
  shape(crt,1.34,1.51,3.89,1.04,.44,.24,mint,.1);
  for(let i=0;i<3;i++)shape(crt,-1.65+i*.54,1.52,3.86,.39,.31,.18,navy,.08);
  const keyboard=grp(desk,1.4,13,2.48,.045);
  block(keyboard,0,.24,0,10.68,.42,3.23,cream,.17);
  for(let row=0;row<4;row++)for(let i=0;i<15;i++){
    if(row===3&&i>=4&&i<=10)continue;
    shape(keyboard,(i-7)*.685,.53,(row-1.5)*.68,.62,.21,.59,(row===0&&i===0)?coral:row===3||i>12?0x91a7bd:0xfffbef,.06)
  }
  shape(keyboard,0,.53,1.02,4.69,.21,.59,0x91a7bd,.06);
  const mug=grp(desk,12.36,13,-3.27);
  hit(mug,0,3.05,0,3.48,6.1,3.48);
  cyl(mug,0,1.86,0,1.92,1.65,3.72,mint,20);
  cyl(mug,0,3.73,0,1.78,1.78,.04,teal,20);
  hoop(mug,0,3.71,0,1.9,.14,mint).rotation.x=pi/2;
  for(let j=0;j<2;j++)cyl(mug,0,.57+.45*j,0,1.75+.045*j,1.75+.045*j,.2,white,20);
  for(let i=0;i<8;i++){
    const a=i*tau/8,s=grp(mug,cos(a)*1.24,3.5,sin(a)*1.24),h=2.35+rnd(3.74),c=rainbow[i];
    s.rotation.z=-cos(a)*(.09+rnd(.24));s.rotation.x=sin(a)*(.12+rnd(.19));
    cyl(s,0,h/2-.32,0,.26,.26,h+.64,c,7);
    cyl(s,0,h+.35,0,.067,.26,.7,warm,7);cyl(s,0,h+.77,0,.01,.07,.18,c,7)
  }
  const lamp=grp(desk,-8.98,13,-3.7);
  cyl(lamp,0,.29,0,2.46,2.67,.58,red,24);cyl(lamp,0,.69,0,1.93,2.47,.36,coral,24);
  const pivot=[[-.16,1,0],[-2.19,5.64,-1.22],[.39,9.76,.22]];
  for(let i=0;i<3;i++){
    ball(lamp,...pivot[i],.67,.67,.67,red);
    if(i===2)break;
    for(let s of [-1,1])rod(lamp,pivot[i].map((v,k)=>v+(k===0?.3*s:0)),pivot[i+1].map((v,k)=>v+(k===0?.3*s:0)),.18,coral)
  }
  const shade=grp(lamp,.9,9.1,.9);shade.rotation.x=-.65;shade.rotation.z=.65;
  cyl(shade,0,0,0,1.26,2.86,2.94,coral,28);
  cyl(shade,0,1.76,0,.86,.95,.94,red,24);
  hoop(shade,0,-1.47,0,2.83,.14,red).rotation.x=pi/2;
  cyl(shade,0,-1.51,0,2.76,2.76,.12,lit(0xffd88a),24);
  ball(shade,0,-1.54,0,.88,.86,.88,lit(0xffffd6));
  hit(lamp,-1,4.21,0,2.3,8.42,2.1);hit(lamp,1.45,8.77,1,4.61,3.27,4.55);
  // Bookcase. The three empty cubbies are deliberately climbable.
  const shelf=grp(root,24,0,-42);
  shape(shelf,0,11.8,-3.56,23.5,23.5,.65,walnut);
  for(let s of [-1,1])block(shelf,11.45*s,11.67,0,.94,23.34,7.71,oak,.14);
  block(shelf,-4.03,11.72,0,.68,23.44,7.83,honey,.08);
  for(let y of [1,6,12,18,24]){
    block(shelf,0,y-.46,0,24,.92,8,honey,.12);
    shape(shelf,0,y-.76,3.99,23.73,.14,.07,oak)
  }
  function books(p,x,y,z,w){
    let a=x;
    while(a<x+w-.6){
      let t=Math.min(.44+rnd(.62),x+w-a),h=3.6+rnd(1.37),d=2.64+rnd(.81),b=grp(p,a+t/2,y,z+rnd(.46));
      let c=pick(rainbow);
      shape(b,0,h/2,0,t,h,d,c,.09);
      shape(b,0,h/2,-.19,t-.11,h+.015,d-.53,cream);
      for(let k of [h-.42,.48])shape(b,0,k,d/2+.007,t-.04,.14,.035,gold);
      if(rnd()>.45)shape(b,0,h-.83,d/2+.007,t*.62,.33,.035,cream);
      a+=t+.03;
    }
    hit(p,x+w*.5,y+2.28,z+.18,w,4.56,3.3)
  }
  books(shelf,-3.6,6,1.48,14.47);books(shelf,3.54,18,1.56,7.29);books(shelf,-3.54,12,1.46,5.31);
  for(let i=0;i<2;i++){
    let x=.02+i*7.26;
    block(shelf,x,2.83,.39,6.84,3.64,6.74,i===0?mint:coral,.48);
    shape(shelf,x,4.37,.39,7,.64,6.94,i===0?teal:red,.23);
    shape(shelf,x,3,3.74,2,.73,.14,cream,.07);
    shape(shelf,x,3,3.83,1.58,.38,.11,navy,.05)
  }
  const radio=grp(shelf,6.37,12,1.15);
  block(radio,0,1.82,0,7.61,3.64,3.03,navy,.37);
  for(let s of [-1,1]){
    rod(radio,[s*2.13,3.58,0],[s*2.13,4.52,0],.16,plum);
    rod(radio,[s*2.19,1.71,1.45],[s*2.19,1.71,1.76],1.25,0x435e8f,1.25,20);
    hoop(radio,s*2.19,1.71,1.76,1.1,.11,gold);
    ball(radio,s*2.19,1.71,1.8,.48,.48,.16,navy)
  }
  rod(radio,[-2.13,4.52,0],[2.13,4.52,0],.16,plum);
  shape(radio,0,1.5,1.51,1.75,1.1,.18,warm,.09);shape(radio,0,2.58,1.51,1.75,.55,.18,coral,.08);
  for(let j of [-1,1])ball(radio,j*.42,1.53,1.63,.17,.17,.08,navy,8);
  const globe=grp(shelf,0,18,1.1);
  cyl(globe,0,.21,0,1.03,1.42,.42,navy);cyl(globe,0,.61,0,.22,.28,.51,gold);
  ball(globe,0,2.66,0,1.94,1.94,1.94,blue,18);
  hoop(globe,0,2.66,0,2.18,.1,gold).rotation.y=1;
  for(let i=0;i<20;i++){
    let a=rnd(tau),b=rnd(pi)-pi/2;
    ball(globe,cos(a)*cos(b)*1.56,sin(b)*1.56,sin(a)*cos(b)*1.56,.54,.67,.51,mint,7)
  }
  hit(globe,0,2.26,0,3.82,4.52,3.82);
  // Dresser and toy bear.
  const dresser=grp(root,-26,0,-42);
  block(dresser,0,8.37,0,21.65,16.44,7.44,0xab5539,.28);
  block(dresser,0,16.48,0,22,1.04,8,honey,.23);
  shape(dresser,0,.68,0,22,1.36,7.98,oak,.23);
  for(let s of [-1,1])shape(dresser,s*10.26,8.69,3.69,.85,14.82,.73,oak,.17);
  for(let i=0;i<4;i++){
    const y=3.2+i*3.65;
    shape(dresser,0,y,3.76,19.31,3.41,.71,[0x249699,0x44b6ad,0xffb140,0xfa6844][i],.28);
    for(let x of [-5.76,5.76]){
      rod(dresser,[x,y,4],[x,y,4.69],.29,walnut);
      ball(dresser,x,y,4.75,.69,.69,.51,cream);
    }
  }
  const bear=grp(dresser,-6.14,17,.37,.14);
  hit(bear,0,4,0,7.1,8,5.36);
  const fur=0xd58144,ear=0xffbe73;
  ball(bear,0,2.83,-.06,2.53,2.79,2.26,fur,18);
  ball(bear,0,2.28,1.57,1.83,2,.73,ear,16);
  for(let s of [-1,1]){
    ball(bear,s*2.32,8.56,-.23,1.18,1.18,.82,fur,16);ball(bear,s*2.32,8.56,.21,.81,.81,.51,ear,12);
    ball(bear,s*1.92,1.36,1.26,1.56,1.42,1.86,fur,16);
    ball(bear,s*1.92,1.31,2.58,1.12,1.05,.69,ear,12);
    ball(bear,s*2.4,3.35,.36,1.12,1.89,1.21,fur,16).rotation.z=s*.59
  }
  cyl(bear,0,4.57,0,2.58,2.69,.99,coral,20);
  ball(bear,0,6.42,0,3.23,2.75,2.71,fur,24);
  for(let s of [-1,1]){
    ball(bear,s*1.41,6.76,2.5,.31,.36,.21,0x301c33);
    ball(bear,s*1.4-.07,6.89,2.67,.091,.091,.08,white,8)
  }
  ball(bear,0,5.89,2.48,1.27,.94,.66,ear,18);
  ball(bear,0,6.2,3.12,.57,.38,.22,0x4a2737,16);
  for(let s of [-1,1])rod(bear,[0,5.65,3.12],[s*.49,5.82,3.1],.059,0x4a2737);
  rod(bear,[0,5.65,3.12],[0,6.08,3.12],.059,0x4a2737);
  const chest=grp(root,-25,0,41,pi);
  block(chest,0,3.19,0,21.46,6.29,7.7,0x22979b,.35);
  block(chest,0,6.39,0,22,1.22,8,coral,.31);
  for(let x of [-8.76,8.76]){
    shape(chest,x,3.5,0,1.36,6.87,7.78,honey,.12);
    shape(chest,x,6.4,0,1.42,1.26,8.06,honey,.12);
    for(let i=0;i<4;i++)ball(chest,x,.72+i*1.54,3.93,.18,.18,.08,walnut,8)
  }
  const toyLabel=art(720,210,(g,w,h)=>{
    rect(g,0,0,w,h,'#ffd444');rect(g,9,9,w-18,h-18,'#fff6dc');
    for(let i=0;i<4;i++){
      g.save();g.translate(173+128*i,164);g.rotate([-.15,.04,.12,-.04][i]);
      letters(g,'TOYS'[i],0,0,166,['#fb5740','#f29a25','#26a583','#3d79c6'][i]);g.restore()
    }
    star(g,58,103,39,'#ffbc29');star(g,662,103,39,'#ffbc29')
  });
  shape(chest,0,3.48,3.85,13.34,4.1,.24,teal,.12);
  plane(chest,0,3.48,3.99,13,3.75,toyLabel);
  // Door, clubhouse placard and closet.
  // The right-hand hinge folds back 180 degrees into the room. Keep the
  // whole leaf, including its collision, on this side of the gallery wall.
  const door=grp(front,-27.62,0,1.62);
  const jamb=grp(front,-10.9,0,.42);
  for(let s of [-1,1])block(jamb,s*9,17,-.24,1.43,34,2.23,cream,.11);
  block(jamb,0,34.82,-.24,19.67,1.64,2.33,cream,.14);
  shape(door,0,17,.33,16.45,33.72,.75,honey,.18);
  hit(door,0,17,-.25,16.45,33.72,2.53);
  for(let s of [-1,1])for(let y of [8.2,25.46]){
    shape(door,s*3.94,y,.67,6.64,13.23,.34,oak,.13);
    shape(door,s*3.94,y,.86,6.12,12.66,.31,honey,.14)
  }
  for(let y of [3.9,17,30.1]){
    shape(door,8.12,y,-.11,.36,1.66,.98,walnut,.055);
    cyl(door,8.22,y,.39,.19,.19,1.82,gold,10);
    for(let s of [-1,1])cyl(door,8.22,y+s*.84,.39,.22,.22,.11,walnut,10)
  }
  rod(door,[-6.46,16.2,.66],[-6.46,16.2,1.08],1.06,walnut);
  rod(door,[-6.46,16.2,1.08],[-6.46,16.2,1.31],.91,gold);
  rod(door,[-6.46,16.2,1.31],[-6.46,16.2,1.98],.36,walnut);
  ball(door,-6.46,16.2,2,.8,.8,.72,gold,16);
  hit(door,-6.46,16.2,1.86,1.6,1.6,1.72);
  hit(door,0,22.69,1.19,11.82,4.62,.34);
  const pla=grp(door,0,22.69,1.18);pla.rotation.z=.08;
  const sign=art(672,262,(g,w,h)=>{
    rect(g,0,0,w,h,'#f95237');rect(g,10,10,w-20,h-20,'#fff4de');rect(g,19,19,w-38,h-38,'#f95237');
    letters(g,'PILOTS',336,128,110,'#fffdc5');letters(g,'ONLY',336,220,104,'#fffdc5');
    for(let x of [76,596])star(g,x,159,42,'#ffd632')
  });
  for(let x of [-4.41,4.41])rod(pla,[0,5.33,0],[x,1.8,0],.09,navy);
  ball(pla,0,5.33,0,.24,.24,.26,navy);
  shape(pla,0,0,.03,11.82,4.62,.22,red,.08);
  plane(pla,0,0,.18,11.67,4.54,sign);
  if(typeof holdDoor13==='function')holdDoor13(door);
  const closet=grp(root,36.5,0,27.5,-pi/2);
  block(closet,0,15.85,0,22.56,31.7,6.54,0xb8734e,.33);
  block(closet,0,31.42,0,23,1.16,7,honey,.23);
  shape(closet,0,.75,.055,22.83,1.42,6.84,oak,.2);
  for(let s of [-1,1]){
    shape(closet,s*5.45,16.18,3.2,10.67,29.11,.74,0xffdea3,.2);
    for(let y of [9,23.15]){
      shape(closet,s*5.45,y,3.57,8.64,12.03,.29,0xe39362,.14);
      shape(closet,s*5.45,y,3.71,8.02,11.45,.27,cream,.08);
    }
    for(let i=0;i<6;i++)shape(closet,s*5.45,23.72+i*.78,3.94,6.59,.51,.41,warm,.12).rotation.x=-.26;
    rod(closet,[1.76*s,16.28,3.57],[1.76*s,16.28,4.09],.34,walnut);
    ball(closet,s*1.76,16.28,4.38,.77,.77,.67,coral,16)
  }
  // Atlas-sized clock beside the wardrobe.
  const clock=grp(right,-5.77,28.91,1);
  rod(clock,[0,0,-.84],[0,0,.53],5.25,coral,5.25,40);
  rod(clock,[0,0,.46],[0,0,.67],4.75,cream,4.75,40);
  for(let i=0;i<12;i++){
    let a=i*tau/12;shape(clock,sin(a)*4.08,cos(a)*4.08,.7,.22,i%3===0?.82:.51,.12,navy,.04).rotation.z=-a;
  }
  clock.updateWorldMatrix(true,false);
  const handGroup=grp(scene);
  clock.matrixWorld.decompose(handGroup.position,handGroup.quaternion,handGroup.scale);
  let hands=[2.56,3.39,4.06].map((r,j)=>{
    const pivot=grp(handGroup,0,0,.81+j*.133);
    rod(pivot,[0,j===2?-.93:0,0],[0,r,0],j===2?.064:.216,j===2?coral:navy,j===2?.05:.145);
    return pivot
  });
  bedroom11(root,tableFrame27,bed,dresser,closet);
  label11(crt,3,0,5.89,4.441,9.49,6.83);
  makeRoom.lights=glowCenters;
  makeRoom.tickClock=()=>{
    const now=new Date(),minute=now.getMinutes()+now.getSeconds()/60;
    hands[0].rotation.z=-(now.getHours()+minute/60)*pi/6;
    hands[1].rotation.z=-minute*pi/30;
    hands[2].rotation.z=-now.getSeconds()*pi/30;
  };
  makeRoom.tickClock();
  ball(clock,0,0,.93,.48,.48,.24,coral);
  function outside(){
    // A miniature neighborhood beyond the sill. Every building, tree and moving
    // vehicle has its own depth. The sky is the one surface painted on a dome.
    const oldSeed=seed;
    seed=915970;
    const garden=makeRoom.exterior=grp(scene,0,-3,-46);
    const changes=[];
    const sunward=vec(.55,.77,.42).normalize(),haze=new T.Color(0xb4e9ff),blueMist=new T.Color(0x3d427f);
    const solidDay=new T.MeshBasicMaterial({vertexColors:true,fog:false});
    solidDay.onBeforeCompile=shader=>{
      shader.uniforms.blend46=light46.night;
      shader.vertexShader='attribute vec3 midnight46; uniform float blend46;\n'+shader.vertexShader.replace('#include <color_vertex>',`#include <color_vertex>
      vColor.rgb=mix(vColor.rgb,midnight46,blend46);`)
    };
    let isNight=false;
    // Pre-bake soft directional lighting and a second set of night colors.
    // This keeps the neighborhood out of the room shadow map.
    function pack(o){
      o.updateMatrixWorld();
      const p=[],d=[],n=[],index=[],q=vec(),v=vec(),nm=new T.Matrix3(),c=new T.Color(),b=new T.Color();
      o.traverse(m=>{
        if(!m.isMesh)return;
        const g=m.geometry,a=g.attributes,base=p.length/3,col=m.material.color,lit=m.material.isMeshBasicMaterial;
        nm.getNormalMatrix(m.matrixWorld);
        for(let i=0;i<a.position.count;i++){
          v.fromBufferAttribute(a.normal,i).applyNormalMatrix(nm);
          q.fromBufferAttribute(a.position,i).applyMatrix4(m.matrixWorld);
          p.push(q.x,q.y,q.z);
          const key=Math.max(0,v.dot(sunward)),shade=.77+.51*key+.12*v.y;
          const mist=Math.max(0,Math.min(.77,(-q.z-64)/198));
          c.copy(col).multiplyScalar(shade).lerp(haze,mist);
          d.push(c.r,c.g,c.b);
          if(lit)b.set(0xffdb85).multiplyScalar(.91+.36*key);
          else b.setRGB(.009+col.r*.145*shade,.012+col.g*.193*shade,.038+col.b*.39*shade);
          b.lerp(blueMist,mist*.83);n.push(b.r,b.g,b.b)
        }
        if(g.index)for(const i of g.index.array)index.push(base+i);
        else for(let i=0;i<a.position.count;i++)index.push(base+i)
      });
      const g=new T.BufferGeometry(),day=new T.Float32BufferAttribute(d,3),night=new T.Float32BufferAttribute(n,3);
      g.setIndex(index);g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',day);
      g.setAttribute('midnight46',night);
      return mesh(garden,g,solidDay,0,0,0)
    }
    const cap=new T.SphereGeometry(259,44,24,pi,pi);
    for(let i=0;i<2250;i++)rnd(1); // keep the street seed
    const skyMat=skyMat25(false,.5),dome=mesh(garden,cap,skyMat,0,8,0);
    dome.renderOrder=10;
    changes.push(on=>skyMat.uniforms.dusk.value=+on);
    const town=new T.Group(),glaze=lit(0x86d9eb),bulb=lit(0xfff5c1);
    const green=[0x44b86c,0x66bd47,0xa6d849,0x42bf94,0x7ec951];
    const pad=(p,x,y,z,w,h,c)=>{const m=plane(p,x,y,z,w,h,c);m.rotation.x=-pi/2;return m};
    function patch(p,x,y,z,w,h,c){
      const m=mesh(p,new T.CircleGeometry(1,10),c,x,y,z);m.rotation.x=-pi/2;m.scale.set(w,h,1);return m
    }
    pad(town,0,0,-112,448,224,0x86cf59);
    for(let i=-6;i<=6;i++){
      const x=i*33+5,h=29+rnd(29);
      ball(town,x,-7,-174+rnd(16),47,h+6,48,pick([0x3999bf,0x48a9b7,0x80c2dc]),12)
    }
    for(let i=-5;i<=5;i++){
      const x=i*35,h=11+rnd(20);
      ball(town,x,-9,-111+rnd(9),36,h+7,24,pick([0x52b98b,0x62be8d,0x86d579]),12)
    }
    // A distant, uneven city skyline, with office lights at night.
    for(let i=-14;i<=14;i++){
      const x=i*13+4,h=17+rnd(29),w=8+rnd(6),z=-118-rnd(24);
      const c=pick([0x6c9dcd,0x90b9dd,0x998ac8,0x81b8d0,0x5ca8b1]);
      shape(town,x,h*.5,z,w,h,9,c);
      shape(town,x,h,z,w+.56,.86,9.3,0xbad9df);
      if(i%3===0){shape(town,x,h+1,z,w*.7,2.7,6,c);cyl(town,x,h+4,z,.19,.19,5.7,0x386289,5)}
      for(let row=0;row<h/4.2-1;row++)for(let a=-1;a<=1;a++)plane(town,x+a*w*.29,h-3.25-row*4.2,z+4.54,w*.16,2,rnd()<.5?glaze:0x4369a6)
    }
    let vista25=[];
    function tree(x,z,r){
      const h=r*(1.44+rnd(.52)),c=pick(green);
      vista25.push([x,z,r*.031,(h+1.36*r)*.00994]);
      patch(town,x-.65,.031,z,r*1.31,r*.79,0x58b55b)
    }
    for(let i=-10;i<=10;i++)tree(i*15,-88-rnd(9),4+rnd(4.9));
    for(let s of [-1,1]){
      tree(18*s,-11,5.92);tree(29*s,-20,4.9);tree(50*s,-16,6.9);tree(73*s,-14,6.62);
      for(let i=0;i<5;i++)tree((25+25*i)*s,-54,5.6+rnd(2))
    }
    // Glazed dormers and gingerbread roofs.
    function house(x,z,c,roof){
      let h=12+rnd(4.8);
      const wall=grp(town,x,0,z);
      patch(wall,-.7,.025,0,13,10,0x559e5f);
      shape(wall,0,h/2,0,19,h,15,c);
      shape(wall,0,.39,0,19.2,.78,15.3,cream);
      // Triangular gables and two pitched roof halves.
      const tri=new T.BufferGeometry();
      tri.setAttribute('position',new T.Float32BufferAttribute([-9.5,h,7.5,9.5,h,7.5,0,h+7,7.5],3));
      tri.computeVertexNormals();mesh(wall,tri,c,0,0,0);
      for(let s of [-1,1]){
        shape(wall,s*5.04,h+3.47,0,12.92,1.04,17.6,roof).rotation.z=-s*.635;
        shape(wall,s*5.04,h+3.4,8.83,12.87,.63,.38,cream).rotation.z=-s*.635;
        for(let i=0;i<2;i++){
          const y=3.66+i*6.49;
          shape(wall,s*5.53,y,7.53,4.79,4.68,.22,cream);
          plane(wall,s*5.53,y,7.66,3.95,3.94,rnd()<.83?glaze:0x317495);
          shape(wall,s*5.53,y,7.71,.18,4.12,.07,cream);
          shape(wall,s*5.53,y+.18,7.71,4.13,.17,.07,cream);
          plane(wall,s*9.52,y,-1,4.35,4.1,glaze).rotation.y=s*pi/2
        }
      }
      shape(wall,0,3.48,7.62,3.56,6.96,.53,roof);
      plane(wall,0,5,7.91,2.17,2.03,glaze);
      shape(wall,0,7.32,8.25,5.23,.48,2.35,roof).rotation.x=.29;
      shape(wall,0,.24,8.53,5,.48,1.93,cream);
      mesh(wall,new T.CircleGeometry(1.51,12),cream,0,h+2.41,7.54);
      mesh(wall,new T.CircleGeometry(1.19,12),glaze,0,h+2.41,7.59);
      shape(wall,5.57,h+5.11,-2,2.68,8.3,2.55,0xb75738);
      shape(wall,5.57,h+9.25,-2,3.53,.96,3.16,cream);
      pad(wall,0,.048,14.7,4.18,11.43,0xffdda1);
      for(let s of [-1,1])ball(wall,s*6.37,1.03,8.75,3.43,1.58,2.04,0x38af70,7)
    }
    for(let i=-5;i<5;i++){
      const j=i+5;
      house(i*25+12.5,-69,[0xebae49,0x55beac,0xffb9a4,0x8195db,0xffbc51,0xf79669,0x4dbbbb][j%7],[0xca4643,0x2c648a,0x377487,0xba4541,0xe65936,0x395ca7,0x195591][j%7])
    }
    // The avenue runs past the garden fence.
    pad(town,0,.05,-40,424,20,0x566385);
    for(let i=-29;i<=29;i++)pad(town,i*7,.079,-40,3.42,.37,0xffea9f);
    for(let s of [-1,1]){
      pad(town,0,.08,-40+s*9.11,424,.22,cream);
      shape(town,0,.18,-40+s*11,423,.36,3,0xffd4a1)
    }
    for(let j=-4;j<=4;j++){
      const x=25*j+5;
      cyl(town,x,4.84,-50.93,.23,.33,9.69,navy,7);
      rod(town,[x,9.4,-50.93],[x,11.18,-48.55],.24,navy,.21,6);
      cyl(town,x,11,-48.34,.56,1.16,.85,navy,8);
      cyl(town,x,10.59,-48.34,.9,.92,.3,bulb,8)
    }
    for(let i=-35;i<=35;i++){
      let x=i*3.2;
      shape(town,x,2.04,-22,2.33,4.1,.68,cream);
      cyl(town,x,4.48,-22,0,1.37,1.06,cream,4).scale.z=.39;
      if(i%2===0)ball(town,x,1.09,-19.78,3.76,1.72,2.2,pick(green),7)
    }
    for(let y of [1.17,3.29])shape(town,0,y,-21.71,226,.56,.56,warm);
    for(let i=0;i<44;i++){
      const x=rnd(38)-19,z=-6-rnd(11);
      cyl(town,x,.56,z,.08,.11,1.34,0x438d47,4);
      ball(town,x,1.21,z,.53,.32,.54,pick([gold,cream,coral,0xee66ba]),5)
    }
    pack(town);forest25.skyline(garden,vista25);
    // Traffic loops beyond the garden, in opposite lanes.
    const lanes=[];
    for(let s of [-1,1]){
      for(let f=0;f<2;f++){
        const lane=new T.Group();
        for(let i=-2;i<=2;i++){
          const x=i*42+f*19,z=-40+4.3*s,c=pick([coral,0xffbd39,0x44c9bc,0x8964b5,0x2787de,0xf75f44]),cx=grp(lane,x,0,z,s===1?0:pi);
          const long=rnd()<.27;
          patch(cx,0,.11,0,6,2.8,0x394462);
          shape(cx,0,2.08,0,10.2,2.5,4.73,c,.41);
          shape(cx,long?-1.49:-.43,3.77,0,long?6.94:5.66,2.12,4.29,c,.37);
          for(let k of [-1,1]){
            shape(cx,long?-1.43:-.43,3.84,2.15*k,long?6.4:4.96,1.61,.06,0x325783);
            shape(cx,-.46,3.84,2.24*k,.36,1.68,.21,c);
            shape(cx,5.09,2.24,1.47*k,.21,.63,.9,bulb);
            shape(cx,-5.13,2.28,1.43*k,.24,.75,.71,coral);
          }
          shape(cx,long?1.99:2.44,3.83,0,.13,1.62,3.93,0x376284);
          for(let k of [-1,1])for(let j of [-1,1]){
            const a=3.21*k;
            rod(cx,[a,1.16,2.33*j],[a,1.16,2.48*j],1.08,navy,1.08,9);
            rod(cx,[a,1.16,2.49*j],[a,1.16,2.53*j],.58,cream,.58,8)
          }
        }
        lanes.push({m:pack(lane),s})
      }
    }
    for(let i=0;i<70;i++)rnd(1);
    // A little aviator in a striped balloon.
    const flight=new T.Group();
    const outline=[[1.7,-6.7],[3.4,-4.53],[5.4,-1.12],[5.94,1.41],[5.5,3.55],[4.36,5.46],[2.36,6.81],[.01,7.44]];
    for(let i=0;i<12;i++){
      const part=new T.LatheGeometry(outline.map(p=>new T.Vector2(...p)),3,i*pi/6,pi/6+.001);
      mesh(flight,part,i%2?0xff4830:0xffd445,0,0,0)
    }
    cyl(flight,0,-6.49,0,2.04,1.66,.66,red,12);
    cyl(flight,0,-10.64,0,1.97,1.52,2.07,walnut,10);
    cyl(flight,0,-9.69,0,2.02,1.96,.42,honey,10);
    for(let s of [-1,1])for(let t of [-1,1])rod(flight,[1.31*s,-6.34,t],[1.45*s,-9.6,1.2*t],.073,dark,.068,5);
    ball(flight,0,-8.51,.48,1.33,1.28,1.32,0xffcd22);
    ball(flight,0,-8.8,1.68,.82,.27,.61,0xff6723,9);
    for(let s of [-1,1])ball(flight,s*.52,-8.36,1.62,.16,.26,.12,navy,7);
    const balloon=pack(flight),duck=makeRoom.airDuck=vec();
    const frustum=new T.Frustum(),screen=new T.Matrix4(),opening=new T.Box3(vec(-12,8,-47.5),vec(12,34.5,-45));
    makeRoom.setNight=on=>{
      if(!!on===isNight)return;
      isNight=!!on;for(const fn of changes)fn(isNight)
    };
    makeRoom.outsideStep=time=>{
      if(typeof camera!=='undefined'&&camera.isPerspectiveCamera){
        frustum.setFromProjectionMatrix(screen.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
        garden.visible=frustum.intersectsBox(opening)
      }
      for(let {m,s} of lanes)m.position.x=s*((time*(s>0?13:10.3)+(s>0?8:19))%42-21);
      
      const x=13*sin(.123*time+.17),y=36.6+1.78*cos(.51*time);
      balloon.position.set(x,y,-69);balloon.rotation.z=.037*sin(time*.64);
      duck.set(x+8.51*sin(balloon.rotation.z),y-8.51*cos(balloon.rotation.z)-3,-114.52)
    };
    makeRoom.outsideStep(0);
    seed=oldSeed;
  }
} /* end room */

// Little painted wood, tin and vinyl toys. All coordinates are relative to the toy's base.
const buildToy=(()=>{
 const T=THREE, P=Math.PI, TAU=P*2, white=0xfff6dc, ink=0x1a2340, red=0xf53f46, sun=0xffbf28, blue=0x1982e5, sea=0x0fc0a7,
       palette=[red,blue,0xffaa13,sea,0x9351ed,0xf84e92], bright=[0xffb08e,0x82efff,0xffed85,0x91ffe5,0xe3acff,0xffafde],
       shades=[0xbd1d45,0x164cb8,0xe86519,0x05868f,0x5731a3,0xba145e],
       geo=new Map(),mats=new Map(),cache=(k,fn)=>{if(!geo.has(k))geo.set(k,fn());return geo.get(k)};
 function material(c){if(!mats.has(c))mats.set(c,new T.MeshLambertMaterial({color:c}));return mats.get(c)}
 function boxShape(w,h,d,r){
  if(!r)return cache('box',()=>new T.BoxGeometry());
  r=Math.min(r,Math.min(w,h,d)*.495);
  return cache('b'+[w,h,d,r],()=>{
   const g=new T.BoxGeometry(w,h,d,3,3,3), a=g.attributes.position, n=g.attributes.normal;
   for(let j=0;j<a.count;j++){
    const v=new T.Vector3().fromBufferAttribute(a,j), inset=new T.Vector3();
    ['x','y','z'].forEach((k,t)=>{
     const s=[w,h,d][t]/2, sign=Math.sign(v[k]);inset[k]=sign*(s-r);
     v[k]=(Math.abs(v[k])>s*.6)?sign:0;
    });
    v.normalize();n.setXYZ(j,v.x,v.y,v.z);v.multiplyScalar(r).add(inset);a.setXYZ(j,v.x,v.y,v.z);
   }return g
  })
 }
 const face=(path,depth=.04,holes=[])=>cache('f'+JSON.stringify([path,depth,holes]),()=>{
  const vec=a=>a.map(([x,y])=>new T.Vector2(x,y));
  const s=new T.Shape(vec(path));s.holes=holes.map(h=>new T.Path(vec(h)));
  return new T.ExtrudeGeometry(s,{depth,steps:1,bevelEnabled:false}).translate(0,0,-depth/2);
 });
 const star=Array.from({length:10},(_,j)=>{let a=P*j/5,r=j%2?.47:1;return [Math.sin(a)*r,Math.cos(a)*r]});
 const bolt=[[.05,.54],[.39,.54],[.09,.08],[.35,.08],[-.22,-.57],[-.07,-.09],[-.34,-.09]];
 const letters=[
  [[[-.53,-.49],[-.19,.49],[.19,.49],[.53,-.49],[.25,-.49],[.195,-.29],[-.195,-.29],[-.25,-.49]],[[[0,.26],[.122,-.08],[-.122,-.08]]]],
  [[[-.4,-.49],[-.4,.49],[.19,.49],[.34,.44],[.42,.32],[.42,.17],[.36,.06],[.26,.02],[.39,-.06],[.45,-.16],[.45,-.32],[.35,-.45],[.19,-.49]],[[[-.14,.29],[.1,.29],[.16,.245],[.16,.158],[.1,.113],[-.14,.113]],[[-.14,-.088],[.1,-.088],[.175,-.14],[.175,-.23],[.1,-.28],[-.14,-.28]]]],
  [[[-.22,-.5],[-.4,-.36],[-.48,-.16],[-.48,.16],[-.4,.36],[-.22,.5],[.2,.5],[.4,.37],[.48,.2],[.226,.128],[.126,.26],[-.108,.26],[-.21,.15],[-.21,-.15],[-.108,-.26],[.126,-.26],[.226,-.128],[.48,-.2],[.4,-.37],[.2,-.5]]],
  [[[-.42,-.49],[-.42,.49],[.085,.49],[.32,.39],[.45,.18],[.45,-.18],[.32,-.39],[.085,-.49]],[[[-.155,-.26],[-.155,.26],[.052,.26],[.18,.14],[.18,-.14],[.052,-.26]]]],
  [[[-.39,-.49],[-.39,.49],[.4,.49],[.4,.275],[-.133,.275],[-.133,.12],[.312,.12],[.312,-.095],[-.133,-.095],[-.133,-.275],[.4,-.275],[.4,-.49]]],
  [[[-.37,-.49],[-.37,.49],[.42,.49],[.42,.27],[-.1,.27],[-.1,.085],[.32,.085],[.32,-.14],[-.1,-.14],[-.1,-.49]]]
 ];
 const plate=[[-.61,.672],[.61,.672],[.672,.61],[.672,-.61],[.61,-.672],[-.61,-.672],[-.672,-.61],[-.672,.61]];
 return function buildToy(type,i=0){
  i=Math.abs(i|0); const q=i%6,C=palette[q],L=bright[q],D=shades[q];
  const root=new T.Group();let parent=root;
  function group(x=0,y=0,z=0){let o=new T.Group();o.position.set(x,y,z);parent.add(o);return o}
  function add(g,c,x=0,y=0,z=0,w=1,h=w,d=w){const o=new T.Mesh(g,material(c));o.position.set(x,y,z);o.scale.set(w,h,d);parent.add(o);return o}
  const box=(c,x,y,z,w,h,d,r=0)=>r?add(boxShape(w,h,d,r),c,x,y,z):add(boxShape(),c,x,y,z,w,h,d);
  const ell=(c,x,y,z,w,h=w,d=w,n=10,m=6)=>add(cache('e'+[n,m],()=>new T.SphereGeometry(1,n,m)),c,x,y,z,w,h,d);
  const cyl=(c,x,y,z,r,h,n=12,rt=r)=>add(cache('c'+[n,rt/r],()=>new T.CylinderGeometry(rt/r,1,1,n)),c,x,y,z,r,h,r);
  const disc=(c,x,y,z,r,h,n)=>{const m=cyl(c,x,y,z,r,h,n);m.rotation.x=P/2;return m};
  const lathe=(c,points,n=16,x=0,z=0)=>add(cache('l'+[n,...points],()=>new T.LatheGeometry(points.map(p=>new T.Vector2(...p)),n)),c,x,0,z);
  const ring=(c,x,y,z,r,t,n=14,k=5)=>add(cache('r'+[r,t,n,k],()=>new T.TorusGeometry(r,t,k,n)),c,x,y,z);
  const emblem=(c,x,y,z,r)=>add(face(star,.14),c,x,y,z,r);
  const side=fn=>{for(let s of [-1,1])fn(s)};
  const eyes=(x,y,z,r,zr=r,slope=0)=>side(s=>{
    ell(ink,x*s,y,z,r,r*1.16,zr,14,9).rotation.y=s*slope;
    ell(0xffffff,x*s-r*.22,y+r*.34,z+zr*.91,r*.285,r*.285,r*.105,8,5)
  });
  switch(type){
  case 'block':{
   box(C,0,.8,0,1.556,1.556,1.556,.1);
   for(let j=0;j<6;j++){
    parent=group(0,.8,0);
    if(j<4)parent.rotation.y=j*P/2;else parent.rotation.x=(j===4?-1:1)*P/2;
    add(face(plate,.011),white,0,0,.78);
    if(j<4){
     let [glyph,holes]=letters[(i+(j%2?1:0))%6];
     add(face(glyph,.022,holes),j%2?palette[(q+1)%6]:C,0,0,.795);
    }else emblem(j===4?C:D,0,0,.792,.553).scale.z=.13;
    parent=root
   }
   break
  }
  case 'can':{
   const silver=0xc4d4e2;
   lathe(silver,[[0,0],[.56,0],[.59,.03],[.59,.08],[.68,.17],[.681,.21]],16);
   lathe(C,[[.679,.16],[.7,.225],[.7,2.19],[.677,2.26],[.58,2.39]],16);
   lathe(silver,[[.579,2.375],[.622,2.4],[.623,2.484],[.592,2.5],[.533,2.49],[.517,2.438],[0,2.438]],16);
   lathe(white,[[.695,.203],[.705,.245],[.705,.343]],16);
   lathe(L,[[.703,.343],[.703,.43]],16);
   lathe(D,[[.703,2.018],[.703,2.172],[.687,2.222]],16);
   lathe(white,[[.704,2.002],[.704,2.064]],16);
   ell(0x546079,0,2.44,.182,.21,.01,.232,8,4);
   const tab=ring(0x91a0b6,0,2.461,-.128,.124,.036,9,4);tab.scale.y=1.48;tab.rotation.x=P/2;
   cyl(silver,0,2.46,0,.09,.039,8);
   const badge=cache('badge',()=>{
    const g=new T.RingGeometry(0,.484,20,2),v=g.attributes.position;
    for(let j=0;j<v.count;j++)v.setZ(j,.714-.732*v.getX(j)**2);
    g.computeVertexNormals(); return g;
   });
   add(badge,white,0,1.248,0);
   add(face(bolt,.035),D,0,1.25,.73,.67);
   add(face(bolt,.03),q===2?red:sun,-.014,1.269,.751,.67);
   add(badge,white,0,1.248,0).rotation.y=P;
   add(face(bolt,.03),D,.016,1.269,-.728,.66).rotation.y=P;
   for(let s of [-1,1]){
    emblem(white,s*.499,1.24+s*.57,.49,.097).rotation.y=s*.765
   }
   break
  }
  case 'pin':{
   lathe(0xfffcf1,[[0,0],[.236,0],[.29,.04],[.36,.2],[.401,.42],[.395,.574],[.357,.732],[.255,.955],[.179,1.161],[.153,1.36],[.164,1.491],[.218,1.617],[.229,1.739],[.211,1.843],[.151,1.94],[.074,1.988],[0,2]],14);
   lathe(red,[[.176,1.206],[.165,1.302]],14);lathe(red,[[.159,1.377],[.169,1.471]],14);
   break
  }
  case 'balloon':{
   let profile=[[.038,.502],[.115,.592],[.318,.734],[.489,.939],[.621,1.183],[.676,1.419],[.649,1.651],[.569,1.815],[.439,1.951],[.276,2.044],[.133,2.086],[0,2.1]];
   lathe(C,profile,28);
   cyl(white,-.008,.119,0,.012,.257,5).rotation.z=-.39;
   cyl(white,.021,.369,0,.012,.296,5).rotation.z=.164;
   cyl(D,0,.445,0,.105,.124,10,.031);
   ell(C,0,.502,0,.085,.065,.085,8,4);
   let g=group(0,1.41,0);g.rotation.y=-.66;g.rotation.x=-.48;
   parent=g;ell(L,0,0,.672,.077,.162,.026,12,6).rotation.z=-.29;
   ell(0xffffff,.009,.051,.691,.052,.087,.018,10,5);
   ell(L,-.064,-.218,.634,.048,.052,.032,8,5);parent=root;
   break
  }
  case 'target':{
   box(ink,0,.088,-.017,1.64,.176,.56,.062);
   box(sun,0,.6,-.113,.367,.894,.268);
   box(0xff9241,0,.356,-.1,.496,.142,.31);
   disc(ink,0,1.8,-.045,1.2,.254,28);
   [white,red,white,red,white,red].forEach((c,j)=>disc(c,0,1.8,.089+.013*j,1.126-j*.183,.02,26-j*2));
   disc(sun,0,1.8,.17,.091,.034,10);
   [white,red,white,red,white,red].forEach((c,j)=>{
    let r=1.126-j*.183,m=lathe(c,[[r,0],[j===5?0:r-.184,0]],24-j*2);
    m.position.set(0,1.8,-.178);m.rotation.x=-P/2;
   });
   break
  }
  case 'bot':{
   const steel=0x39476a;
   box(C,0,.73,0,.887,.704,.65,.115);
   box(C,0,1.357,0,1.146,.729,.934,.138);
   box(ink,0,1.349,.432,.929,.51,.143,.07);
   box(steel,0,.399,0,.78,.128,.602);
   box(D,0,.73,-.325,.604,.374,.046);
   for(let t=0;t<3;t++)box(steel,0,.63+t*.092,-.352,.386,.039,.042);
   side(s=>box(0x6afcff,s*.034,1.269,.512,.085,.026,.02).rotation.z=s*.461);
   box(steel,0,1.737,0,.167,.128,.184);
   box(sun,0,1.847,0,.235,.066,.081);
   side(s=>{
    const x=s*.202;
    ell(0x6afcff,x,1.38,.505,.074,.127,.034,8,5);
    disc(sun,s*.569,1.361,0,.145,.02,8).rotation.y=P/2;
    cyl(steel,s*.252,.293,0,.108,.287,7);
    box(D,s*.26,.139,.096,.448,.26,.698);
    box(steel,s*.26,.038,.082,.453,.075,.705);
    const a=group(s*.484,.884,0);a.rotation.z=s*.418;parent=a;
    cyl(steel,0,-.158,0,.081,.354,7);cyl(D,0,-.084,0,.133,.163,8);
    ell(sun,0,-.386,0,.143,.149,.157,8,5);parent=root;
    ring(sun,s*.183,1.846,0,.109,.043,8,4);
   });
   box(white,0,.74,.33,.626,.359,.055);
   add(face(bolt,.08),C,0,.748,.373,.312);
   break
  }
  case 'duck':{
   let lemon=0xffd729, tangerine=0xff721c;
   ell(lemon,0,.51,-.054,.726,.522,.819,12,7);
   ell(lemon,0,1.063,.285,.548,.542,.547,12,7);
   ell(lemon,0,.764,-.668,.285,.317,.194,8,5).rotation.x=-.584;
   side(s=>{
    ell(0xffb51d,s*.621,.494,-.142,.182,.263,.429,9,5).rotation.x=.213;
    ell(ink,s*.341,1.195,.71,.09,.11,.074,8,5);
    ell(0xffffff,s*.341-.014,1.232,.768,.031,.031,.019,6,4);
    ell(0xff9759,s*.392,1.043,.666,.079,.042,.031,7,4).rotation.y=s*.664;
   });
   ell(0xd44527,0,.929,.773,.285,.081,.18,9,5);
   ell(tangerine,0,.988,.779,.32,.092,.232,10,5);
   break
  }
  case 'ball':{
   parent=group(0,1.9,0);parent.rotation.set(.267,.139,-.370);
   let colors=[red,white,sun,white,blue,white,sea,white];
   const part=cache('ball',()=>new T.SphereGeometry(1.9,4,14,0,P/4));
   colors.forEach((c,j)=>add(part,c).rotation.y=P*j/4);
   side(s=>cyl(white,0,s*1.879,0,.373,.044,18));
   break
  }
  case 'domino':{
   box(C,0,1,0,.95,2,.354,.058);side(s=>box(D,0,1,s*.17,.801,.054,.026));
   const dots=[[],[0],[-4,4],[-4,0,4],[-4,-2,2,4],[-4,-2,0,2,4],[-4,-2,-1,1,2,4]];
   [i%6+1,(i*5+2)%6+1].forEach((k,j)=>dots[k].forEach(v=>{
    let y=Math.round(v/3);side(s=>disc(white,.253*(v-y*3),.531+.943*j+y*.247,.181*s,.079,.013,8))
   }));
   break
  }
  case 'pencil':{
   function segment(c,x,len,r,rt=r,n=6){const m=cyl(c,x,.35,0,r,len,n,rt);m.rotation.set(P/6,0,-P/2);return m}
   segment(C,-.072,5.937,.35);
   segment(0xfbc689,3.308,.848,.35,.088);segment(C,3.861,.278,.089,.012);
   segment(0xa2abc2,-3.32,.621,.349,.349,12);
   for(const x of [-3.575,-3.481,-3.165,-3.068])segment(0xdde2ef,x,.039,.355,.355,12);
   segment(0xfc6582,-3.8,.384,.317,.317,12);segment(0xff9aa2,-3.977,.046,.291,.317,12);
   for(let x=-2.57;x<-1.613;x+=.31)emblem(white,x,.363,.312,.116);
   break
  }
  case 'gift':{
   let ribbon=q===2||q===5?0xfff0ae:0xffc628;
   box(C,0,.742,0,1.678,1.484,1.678,.06);box(D,0,1.233,0,1.706,.089,1.706);
   box(L,0,1.418,0,1.8,.335,1.8,.061);
   box(ribbon,0,.80,0,.254,1.604,1.82);box(ribbon,0,.801,0,1.817,1.604,.254);
   side(s=>{
    let loop=ring(ribbon,s*.273,1.775,0,.19,.067,11,5);loop.scale.set(1.442,.682,1.465);loop.rotation.z=s*.334;
    for(let j=0;j<2;j++){side(b=>emblem(L,s*.481,.317+.602*j,b*.845,.137));emblem(L,s*.846,.625,j?.473:-.473,.137).rotation.y=s*P/2}
   });
   ell(ribbon,0,1.724,.013,.183,.13,.176,9,5);
   break
  }
  case 'brick':{
   box(C,0,.5,0,2.398,.992,1.198,.04);
   box(D,0,.014,0,2.358,.028,1.156);
   for(let x=-.9;x<1;x+=.6)side(s=>lathe(C,[[.197,.99],[.197,1.174],[.176,1.2],[0,1.2]],12,x,s*.3));
   break
  }
  case 'bear':{
   const fur=0xc57b43,light=0xe29a57,cream=0xffd497,brown=0x70302c,pad=0x9a4f38;
   ell(fur,0,2.686,-.414,2.401,2.732,2.265,22,14);
   ell(cream,0,2.896,1.155,1.64,1.799,.806,20,14);
   ell(fur,0,1.18,-2.35,.707,.681,.644,14,8);
   for (let j=0;j<13;j++){
     let a=(.305+.036*j)*TAU,x=1.39*Math.sin(a),y=2.91+1.545*Math.cos(a);
     box(pad,x,y,1.578,.165,.037,.095).rotation.z=-a;
   }
   side(s=>{
    const arm=ell(fur,s*2.328,3.104,-.275,1.046,1.864,1.072,18,10);arm.rotation.set(-.318,0,s*.194);
    ell(light,s*2.63,1.887,.119,.869,.921,.88,14,9);
    let foot=group(s*1.773,1.424,1.181);foot.rotation.y=s*.205;foot.rotation.x=-.224;foot.rotation.z=-s*.131;
    parent=foot;ell(fur,0,0,0,1.441,1.448,1.632,18,12);
    ell(cream,0,.037,1.18,1.078,1.163,.558,18,10);
    ell(pad,0,-.243,1.68,.517,.413,.103,14,8);
    for (let t=-1;t<2;t++)ell(pad,.445*t,.47-.126*Math.abs(t),1.67-.034*Math.abs(t),.177,.229,.092,10,6).rotation.z=-t*.265;
    parent=root
   });
   const head=group(0,6.372,-.126);head.rotation.z=.04;
   parent=head;
   side(s=>{
    ell(fur,s*2.076,1.505,-.164,1.04,1.012,.821,18,11);
    ell(pad,s*2.162,1.588,.426,.696,.671,.329,16,10);
    ell(0xffb684,s*2.172,1.602,.603,.557,.533,.215,12,8);
   });
   ell(light,0,0,0,2.844,2.308,2.126,24,16);
   ell(fur,0,2.171,.04,.286,.38,.285,10,6).rotation.z=-.54;
   side(s=>{
    ell(pad,s*.977,.921,1.79,.345,.102,.085,12,7).rotation.z=-s*.244;
    ell(0xfd8767,s*1.625,-.302,1.693,.385,.212,.097,12,7).rotation.y=s*.598
   });
   eyes(1.001,.284,1.983,.309,.203,.266);
   ell(cream,0,-.657,1.774,1.232,.91,.793,22,13);
   ell(brown,0,-.366,2.476,.445,.313,.25,16,9);
   ell(0xffdfc3,-.113,-.266,2.697,.121,.057,.041);
   box(brown,0,-.695,2.561,.065,.267,.059);
   side(s=>{
    for(let j=0;j<6;j++){
     let a=(j-2.5)*.358;
     const x=s*(.256+.316*Math.sin(a)),y=-.733-.223*Math.cos(a),z=1.774+.79*Math.sqrt(1-(x/1.232)**2-((y+.657)/.91)**2);
     box(brown,x,y,z,.137,.062,.078).rotation.z=s*a*.717
    }
   });
   parent=root;
   cyl(0xca2339,0,4.478,0,1.932,.423,22,1.827);
   side(s=>{
    ell(red,s*.732,4.438,1.94,.773,.602,.369,15,9).rotation.z=s*.081;
    ell(0xb9213f,s*.609,4.45,2.261,.324,.115,.076);
    box(red,s*.399,3.918,1.956,.52,1,.197,.074).rotation.z=s*.394;
   });
   ell(0xff4f40,0,4.46,2.232,.417,.421,.334,14,9);
   break
  }
  case 'dino':{
   const skin=0x57c864,moss=0x128868,lime=0xa6e668,cream=0xffea94,spike=0xff802b;
   // A sweeping tail that rests at one side, with rubber dorsal plates
   for(let j=0;j<9;j++){
     const a=j*.234,r=1.01-.091*j,x=1.82-2.22*Math.cos(a),z=-1.27-1.69*Math.sin(a),y=r+.148+j*j*.011;
     ell(skin,x,y,z,r,r,r,12,7);
     if(j%2===0)ell(spike,x,y+r,z,r*.312,r*.516,r*.342,10,6).rotation.z=-a*.48
   }
   for(let j=0;j<5;j++)ell(spike,0,2.748+j*.633,-2.04+.086*j,.33,.57,.503,10,6).rotation.x=.21;
   ell(skin,0,2.253,-.277,2.16,2.324,1.872,20,14);
   ell(cream,0,2.331,.915,1.558,1.76,.819,20,14);
   for(let h of [-.66,-.16,.34]){
    for(let j=-4;j<=4;j++){
     let x=j*.251,y=h+.125*x*x;
     let seam=box(0xfac95a,x,2.331+y,.918+.817*Math.sqrt(1-(x/1.558)**2-(y/1.76)**2),.278,.064,.064);
     seam.rotation.set(0,x*.454,x*.245)
    }
   }
   side(s=>{
    ell(skin,s*1.461,1.372,-.127,1.154,1.331,1.271,17,10);
    ell(skin,s*1.477,.683,.906,1.134,.695,1.43,17,10);
    for(let j=-1;j<=1;j++)ell(cream,s*(1.469+j*.498),.468,2.208-.15*j*j,.213,.217,.314,10,6);
    ell(moss,s*2.47,1.53,-.45,.157,.342,.31,10,6);
    ell(lime,s*2.466,1.98,-.154,.107,.185,.225,9,5);
    ell(skin,s*1.621,2.823,1.094,.461,.861,.534,14,9).rotation.set(-.727,0,-s*.29);
    ell(lime,s*1.442,2.313,1.513,.438,.389,.499,12,8);
    for(let j=-1;j<=1;j++)ell(cream,s*(1.451+j*.205),2.17,1.956-.072*j*j,.088,.129,.136,8,5);
   });
   let head=group(0,4.687,.129);head.rotation.z=-.06;parent=head;
   for(let j=0;j<4;j++){
    const a=j*.504;
    ell(spike,0,1.842*Math.cos(a),-1.712*Math.sin(a),.379,.476,.462,14,8)
   }
   ell(skin,0,0,0,2.437,1.94,1.932,22,16);
   side(s=>{
    ell(lime,s*1.054,.767,.832,.812,.964,.727,16,10);
    ell(white,s*1.074,.598,1.378,.568,.726,.343,15,10);
    ell(ink,s*1.066,.53,1.633,.373,.482,.196,14,9);
    ell(0xffffff,s*1.066-.088,.687,1.792,.108,.114,.066,10,7);
    ell(moss,s*2.251,.072,.258,.153,.331,.376,11,7);
    ell(moss,s*2.242,.463,-.327,.098,.221,.209,10,6);
    ell(0xff996a,s*1.713,-.159,1.366,.287,.164,.113,10,6).rotation.y=s*.51;
   });
   ell(cream,0,-.927,1.501,1.751,.625,1.326,20,11);
   ell(0x6f3437,0,-.717,1.655,1.816,.388,1.391,20,11);
   ell(0xff7587,0,-.828,2.778,.753,.169,.324,14,7);
   ell(lime,0,-.285,1.764,1.862,.778,1.485,22,13);
   side(s=>{
     ell(moss,s*.613,.132,2.851,.164,.152,.124,10,6);
     cyl(white,s*1.147,-.897,2.649,.053,.428,10,.178)
   });
   break
  }
  case 'rocket':{
   let silver=0x9cd8e9,navy=0x22568e;
   lathe(navy,[[0,.172],[.603,.172],[.68,.219],[.669,.368],[.438,.846]],24);
   lathe(sun,[[.659,.35],[.669,.413],[.622,.504]],24);
   lathe(0xfff9e9,[[0,.722],[.481,.722],[.637,1.005],[.831,1.704],[1.029,2.826],[1.078,3.743],[1.037,4.349],[.894,4.977],[.757,5.378]],32);
   lathe(red,[[.765,5.345],[.613,5.825],[.482,6.15],[.297,6.535],[.081,6.882],[0,7]],32);
   lathe(navy,[[.851,5.152],[.793,5.362],[.766,5.392]],32);
   lathe(sun,[[.886,5.064],[.858,5.174]],32);
   lathe(red,[[.847,1.714],[.923,2.109]],32);
   lathe(blue,[[.933,2.149],[.95,2.239]],32);
   for(let j=0;j<3;j++){
    parent=group();parent.rotation.y=P*2*j/3;
    disc(navy,0,3.804,1.016,.738,.228,28);
    ring(sun,0,3.804,1.161,.59,.108,30,8);
    ell(0x146198,0,3.804,1.151,.536,.536,.141,20,14);
    ell(0x5fe5ff,0,3.909,1.205,.441,.396,.102,18,10);
    ell(0xffffff,-.161,4.067,1.288,.161,.066,.028).rotation.z=.719;
    for(let a=0;a<8;a++)disc(0xffeca4,.604*Math.sin(a*P/4),3.804+.604*Math.cos(a*P/4),1.271,.04,.017,7);
    emblem(red,0,2.697,1.041,.274);parent=root;
   }
   for(let j=0;j<4;j++){
    parent=group();parent.rotation.y=(j+.5)*P/2;
    const fin=[[.614,1.047],[.947,2.72],[1.221,2.419],[1.414,1.893],[1.498,.557],[1.463,.041],[1.251,.041],[1.152,.459],[.961,.815]];
    add(face(fin,.271),red);
    box(navy,1.377,.111,0,.254,.221,.319,.039);
    side(s=>add(face([[1.233,.768],[1.344,.594],[1.257,1.886],[1.084,2.219]],.012),0xff8e53,0,0,s*.138));
    parent=root
   }
   break
  }
  case 'castle':{
   const sand=0xffda8b,corn=0xffc655,ochre=0xd77b42,pale=0xfff3c7,clay=0xd95143,
   teal=0x1b8dba,navy=0x255397,slate=0x506a89;
   const arch=(c,x,y,z,w,h,d)=>{
     let a=[[-.5,0],[.5,0]];
     for(let j=0;j<=10;j++)a.push([.5*Math.cos(j*P/10),h/w-.5+.5*Math.sin(j*P/10)]);
     add(face(a,1),c,x,y,z,w,w,d)
   };
   function windowAt(x,y,z,s=1){
    let p=parent;parent=group(x,y,z);parent.scale.setScalar(s);
    arch(ochre,0,0,0,.708,1.17,.09);arch(pale,0,0,.046,.657,1.113,.075);
    arch(navy,0,.077,.088,.466,.926,.073);
    box(corn,0,.508,.136,.056,.886,.044);box(corn,0,.615,.136,.501,.066,.044);
    box(ochre,0,0,.099,.848,.148,.226);parent=p
   }
   box(ochre,0,.155,0,11.127,.31,6.129,.073);
   box(corn,0,.324,0,10.967,.134,6.017);
   // Inner keep and battlements
   box(pale,0,3.43,-.502,5.123,6.572,3.577,.138);
   box(ochre,0,4.495,-.502,5.267,.173,3.686);
   box(corn,0,4.678,-.502,5.301,.211,3.707);
   for(let x=-1.676;x<2;x+=1.676){windowAt(x,5.081,1.302,1.08);parent=group();parent.rotation.y=P;windowAt(x,5.08,2.3,1.006);parent=root}
   box(clay,0,6.594,-.502,5.477,.16,3.976);
   box(0xff684b,0,6.82,-.502,5.583,.357,4.025,.073);
   side(s=>{
    for(let k=-2;k<=2;k++)box(pale,k*1.169,7.284,-.502+s*1.665,.728,.675,.63,.05);
    for(let j=-1;j<=1;j++)box(pale,2.357*s,7.284,-.502+j*1.067,.63,.675,.62);
   });
   // High central turret
   cyl(sand,0,7.457,-.506,1.226,1.772,20);
   windowAt(0,7.251,.71,.814);
   cyl(navy,0,8.307,-.506,1.39,.202,24);
   cyl(teal,0,8.934,-.506,1.501,1.11,24,.074);
   ell(sun,0,9.492,-.506,.159,.159,.159);
   cyl(ochre,0,9.673,-.506,.041,.632,7);
   add(face([[0,0],[1.298,-.034],[1.021,-.252],[1.302,-.486],[0,-.406]],.054),red,0,9.98,-.506);
   emblem(sun,.442,9.782,-.465,.17);
   side(s=>{
    box(sand,s*4.825,1.749,0,1.184,3.115,4.616);
    box(ochre,s*4.825,3.058,0,1.254,.078,4.727);
    box(corn,s*4.825,3.239,0,1.297,.237,4.727);
    for(let j=-1;j<=1;j++)box(pale,s*4.825,3.596,j*.891,.969,.58,.657);
    box(sand,0,1.749,s*2.332,9.824,3.124,1.136);
    box(ochre,0,3.064,s*2.332,9.824,.091,1.202);
    box(corn,0,3.245,s*2.332,9.824,.273,1.271);
    for(let j=-4;j<=4;j++)box(pale,j*.874,3.653,s*2.332,.554,.613,.939,.044);
    for(let j=0;j<4;j++)box(corn,s*(2.214+(j%2)*.703),.918+j*.529,2.939,.661,.293,.091);
    side(b=>{
      const top=b>0?5.134:6.11;
      parent=group(s*4.563,0,b*1.964);
      cyl(pale,0,top/2,0,1.128,top,18);
      cyl(ochre,0,.238,0,1.287,.434,18);
      cyl(corn,0,.585,0,1.246,.315,18,1.148);
      cyl(corn,0,top-1.982,0,1.146,.146,18);
      cyl(corn,0,top-.457,0,1.218,.225,18,1.272);
      cyl(clay,0,top-.207,0,1.317,.335,18);
      cyl(navy,0,top-.041,0,1.414,.163,18);
      cyl(teal,0,top+1.016,0,1.428,2.019,18,.087);
      cyl(0x39b1c7,0,top+.36,0,1.239,.097,18,1.172);
      cyl(sun,0,top+1.754,0,.314,.221,18,.161);
      ell(sun,0,top+2.043,0,.194,.194,.194,12,7);
      parent.rotation.y=b<0?P:0;windowAt(0,top-1.863,1.12,.956);
      let p=parent;parent=group();parent.rotation.y=s*b*P/2;windowAt(0,top-1.863,1.12,.956);parent=p;
      emblem(clay,0,1.704,1.144,.41);
      parent=root
    })
   });
   arch(ochre,0,.041,2.97,3.399,4.405,.297);
   arch(pale,0,.048,3.124,3.115,4.15,.156);
   arch(navy,0,.048,3.211,2.589,3.817,.113);
   arch(clay,0,.048,3.286,2.285,3.499,.055);
   for(let t=-2;t<=2;t++){
    let h=2.43+Math.sqrt(1.25-t*t*.185);
    box(0x9f4543,t*.421,h*.497,3.324,.034,h-.065,.045);
   }
   for(let y of [.694,2.472])box(ochre,0,y,3.342,2.313,.215,.096);
   side(s=>ring(sun,s*.25,1.546,3.396,.155,.052,13,5));
   box(corn,0,.112,3.205,2.955,.221,.575,.043);
   emblem(sun,0,4.005,3.267,.365);
   break
  }
  }
  return root
 }
})();

/* ASTRO — little injection-moulded toys. Each moving assembly has its own pivot,
   with all its mouldings merged to a single indexed, vertex-coloured surface. */
const {buildHero,buildRide}=(()=>{
  const T=THREE, V=T.Vector3, PI=Math.PI, H=PI/2, sin=Math.sin, cos=Math.cos;
  const bone=(parent,x=0,y=0,z=0)=>{
    const g=new T.Group(); if(parent) parent.add(g);
    g.position.set(x,y,z); return g;
  };
  const white=0xfff6dc, pearl=0xfffded, ink=0x172044, rubber=0x20243a, gray=0x465478,steel=0x91aac0,
    navy=0x13275b,glass=0x10284a,azure=0x2789ee,red=0xf33532,darkred=0xac1633,
    sun=0xffc122,orange=0xff7318,cyan=0x59f6ff,lime=0xa1f130;
  const plastic = new T.MeshPhongMaterial({vertexColors:true,shininess:42,specular:0x393544});
  const light = new T.MeshBasicMaterial({vertexColors:true});
  let activeDye=null;
  function put(g,geo,c,x,y,z,rx=0,ry=0,rz=0,glow=false){
    const arr=g.__chunks||(g.__chunks=[null,null]),i=+glow,
      out=arr[i]||(arr[i]={pos:[],normal:[],rgb:[],index:[]});
    if(rx && rx.isQuaternion) geo.applyQuaternion(rx);
    else if(rx||ry||rz)geo.applyQuaternion(new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)));
    if(activeDye)c=activeDye.map[c]??c;
    if(activeDye&&c===activeDye.tint)(out.dye||(out.dye=[])).push([out.pos.length/3,geo.attributes.position.count]);
    const color=new T.Color(c),p=geo.attributes.position.array,n=geo.attributes.normal.array,idx=geo.index,
      offset=out.pos.length/3;
    for(let j=0;j<p.length;j+=3){
      out.pos.push(p[j]+x,p[j+1]+y,p[j+2]+z);
      out.normal.push(n[j],n[j+1],n[j+2]);out.rgb.push(color.r,color.g,color.b);
    }
    if(idx){for(let j=0;j<idx.count;j++)out.index.push(idx.array[j]+offset)}
    else for(let j=0;j<p.length/3;j++)out.index.push(j+offset);
  }
  function finish(root){
    const work=[];root.traverse(g=>{if(g.__chunks)work.push(g)});
    for(const g of work){
      g.__chunks.forEach((out,i)=>{
        if(!out)return;
        let geo=new T.BufferGeometry();
        geo.setIndex(out.index);
        for(let [k,v] of [['position',out.pos],['normal',out.normal],['color',out.rgb]])
          geo.setAttribute(k,new T.Float32BufferAttribute(v,3));
        const mesh=new T.Mesh(geo,i?light:plastic);
        if(out.dye)mesh.userData.dye=out.dye;
        mesh.receiveShadow=!i;
        g.add(mesh);
      });delete g.__chunks;
    }
    return root;
  }
  function box(g,x,y,z,w,h,d,r,c,rx=0,ry=0,rz=0,lit=false){
    const b=r>0?3:1,geo=new T.BoxGeometry(w,h,d,b,b,b);
    if(r>0){
      const p=geo.attributes.position,n=geo.attributes.normal,xyz=[w,h,d],f=new V(),v=new V();
      r=Math.min(r,.499*w,.499*h,.499*d);
      for(let i=0;i<p.count;i++){
        v.fromBufferAttribute(p,i);
        f.set(Math.sign(v.x)*(w*.5-r),Math.sign(v.y)*(h*.5-r),Math.sign(v.z)*(d*.5-r));
        for(let k=0;k<3;k++){let t=v.getComponent(k);if(Math.abs(t)<xyz[k]*.42)v.setComponent(k,f.getComponent(k))}
        v.sub(f).normalize();n.setXYZ(i,v.x,v.y,v.z);v.multiplyScalar(r).add(f);p.setXYZ(i,v.x,v.y,v.z);
      }
    }
    put(g,geo,c,x,y,z,rx,ry,rz,lit);
  }
  function ell(g,x,y,z,a,b,d,c,rx=0,ry=0,rz=0,lit=false,n=14){
    put(g,new T.SphereGeometry(1,n,Math.max(6,n/2|0)).scale(a,b,d),c,x,y,z,rx,ry,rz,lit);
  }
  function cyl(g,x,y,z,a,b,h,c,ax='y',lit=false,n=14){
    put(g,new T.CylinderGeometry(a,b,h,n),c,x,y,z,ax==='z'?H:0,0,ax==='x'?-H:0,lit);
  }
  function rod(g,s,e,r,c,r2=r,lit=false,n=8){
    const a=new V(...s),b=new V(...e),dir=b.clone().sub(a),pos=b.add(a).multiplyScalar(.5);
    put(g,new T.CylinderGeometry(r2,r,dir.length(),n),c,pos.x,pos.y,pos.z,
      new T.Quaternion().setFromUnitVectors(new V(0,1,0),dir.normalize()),0,0,lit);
  }
  function hoop(g,x,y,z,r,w,c,ax='z',lit=false){
    put(g,new T.TorusGeometry(r,w,6,20),c,x,y,z,ax==='y'?H:0,ax==='x'?H:0,0,lit);
  }
  function star(g,x,y,z,r,c,ax='z',s=1){
    const path=new T.Shape();
    for(let i=0;i<10;i++){
      const a=i*PI/5,q=r*(i%2?.47:1);
      path[i?'lineTo':'moveTo'](sin(a)*q,cos(a)*q);
    }
    path.closePath();
    put(g,new T.ShapeGeometry(path),c,x,y,z,ax==='y'?-H:0,ax==='x'?H*s:ax==='z'&&s===-1?PI:0);
  }
  function helmet(g,blink){
    ell(g,0,.008,.01,.385,.36,.37,pearl,0,0,0,false,26);
    // Crown stripe, split visor gasket, bolt-on comms ear pieces.
    function stripe(w,r,c){
      const band=new T.CylinderGeometry(1,1,w,36,1,true).rotateZ(H).scale(1,.36*r,.37*r);
      put(g,band,c,0,.008,.01);
    }
    stripe(.125,1.009,red);
    stripe(.033,1.015,sun);
    box(g,0,-.012,-.166,.733,.468,.417,.188,ink);
    box(g,0,-.015,-.194,.682,.395,.406,.157,glass);
    box(g,0,.192,-.205,.534,.063,.29,.031,pearl,-.08);
    box(g,0,-.25,-.084,.44,.092,.376,.044,white);
    box(g,0,-.254,-.28,.136,.048,.022,.008,steel);
    for(let i=-1;i<=1;i+=2){
      cyl(g,i*.36,0,.012,.146,.146,.065,darkred,'x');
      cyl(g,i*.40,0,.012,.122,.122,.071,red,'x');
      cyl(g,i*.439,0,.012,.088,.088,.014,white,'x');
      cyl(g,i*.449,0,.012,.057,.057,.013,navy,'x');
      cyl(g,i*.46,0,.012,.026,.026,.009,cyan,'x',true);
      box(g,i*.317,-.12,.143,.044,.095,.092,.014,steel,0,-i*.44,-i*.3);
      if(blink){
        box(blink,i*.113,0,0,.062,.133,.023,.011,cyan,0,0,0,true);
        ell(blink,i*.113,.062,0,.031,.031,.012,cyan,0,0,0,true);
        ell(blink,i*.113,-.062,0,.031,.031,.012,cyan,0,0,0,true);
      }
    }
    ell(g,-.206,.086,-.394,.04,.013,.009,0xb1edf9,.1,-.12,-.23,true);
    box(g,0,-.077,.347,.279,.119,.059,.025,darkred);
    box(g,0,-.077,.369,.255,.095,.04,.018,ink);
    for(let i=-1;i<=1;i++)box(g,i*.061,-.076,.391,.039,.04,.014,.005,i===1?white:cyan,0,0,0,true);
  }
  // Each player owns three different handheld toys. Extra parts share
  // the player's merged vertex-color meshes, except for moving mechanisms.
  function signatureKit(hand,index,groups,tips){
    const gold=0xffbf29, honey=0xd9661d, bright=0xffec8c, midnight=0x182048;
    const a=bone(hand),b=bone(hand),c=bone(hand),sides=[-1,1];
    groups.push(a,b,c);
    function cutout(g,xy,depth,bev,color,x,y,z,ax=0,lit=false){
      const path=new T.Shape();
      for(let i=0;i<xy.length;i+=2)path[i?'lineTo':'moveTo'](xy[i],xy[i+1]);
      path.closePath();
      const mold=new T.ExtrudeGeometry(path,{depth,bevelEnabled:!!bev,bevelThickness:bev,bevelSize:bev,bevelSegments:1,curveSegments:1});
      mold.translate(0,0,-depth*.5);
      put(g,mold,color,x,y,z,0,ax,0,lit);
    }
    function bore(g,z,r,h,col,y=.086,lit=false){
      cyl(g,0,y,z,r,r,h,col,'z',lit,20)
    }
    // Fold static rotated ornaments into their parent assembly.
    function fuse(g){
      const parent=g.parent,point=new V();g.updateMatrix();
      const arr=parent.__chunks||(parent.__chunks=[null,null]);
      g.__chunks.forEach((source,k)=>{
        if(!source)return;
        const out=arr[k]||(arr[k]={pos:[],normal:[],rgb:[],index:[]});
        const first=out.pos.length/3;
        for(let i=0;i<source.pos.length;i+=3){
          point.fromArray(source.pos,i).applyMatrix4(g.matrix);
          out.pos.push(point.x,point.y,point.z);
          point.fromArray(source.normal,i).applyQuaternion(g.quaternion);
          out.normal.push(point.x,point.y,point.z)
        }
        out.rgb.push(...source.rgb);
        for(const n of source.index)out.index.push(n+first)
      });
      delete g.__chunks;parent.remove(g)
    }
    function grip(g,color,trim){
      box(g,0,-.014,-.009,.095,.235,.101,.024,color,.115);
      box(g,0,-.131,-.018,.116,.033,.123,.013,trim,.115);
      box(g,0,.091,-.063,.17,.121,.223,.037,color);
    }
    if(index===2){
      tips.push(-.15,-.25,-.22);
      // Molded toy sword with a rolled safety edge and a wrapped grip.
      const sea=0x03b9e7,ice=0x87f9ff,crimson=0xeb2545,plum=0x7733ce;
      // The cutout curves toward local -Z. Turn the sword around its grip so
      // the outer edge leads and the rounded tip sweeps back toward the spine.
      const sword=bone(a,0,-.024,-.055);sword.rotation.y=PI+.105;
      cyl(sword,0,-.004,0,.04,.04,.288,midnight);
      for(let j=0;j<6;j++){
        const band=bone(sword,0,-.112+.043*j,0);
        band.rotation.z=j%2?.28:-.28;
        cyl(band,0,0,0,.044,.044,.019,crimson,'y',false,10);fuse(band);
      }
      cyl(sword,0,-.141,0,.05,.048,.034,gold);
      cyl(sword,0,.128,0,.051,.049,.033,gold);
      cyl(sword,0,.151,0,.124,.124,.027,midnight,'y',false,8);
      cyl(sword,0,.17,0,.119,.122,.018,gold,'y',false,8);
      cyl(sword,0,.181,0,.083,.089,.013,crimson,'y',false,8);
      cutout(sword,[-.042,.18,.044,.18,.046,.41,.054,.59,.08,.771,.114,.884,.104,.901,.073,.88,.018,.803,-.002,.744,-.025,.586,-.041,.39],.042,.009,sea,0,0,0,H);
      for(let s of sides){
        cutout(sword,[-.034,.185,.022,.185,.024,.415,.036,.59,.061,.77,.096,.869,.032,.788,.011,.737,-.012,.586,-.034,.401],.003,0,ice,s*.0305,0,0,H,true);
        cutout(sword,[-.03,.185,-.011,.185,-.011,.411,.009,.59,.018,.688,-.003,.59,-.027,.41],.003,0,pearl,s*.033,0,0,H,true);
      }
      box(sword,0,.212,0,.077,.057,.103,.009,gold);
      for(let s of sides)box(sword,s*.039,.211,0,.007,.03,.03,.002,red,.785);
      // Four curved foam vanes, a brass hub and a recessed finger hole.
      const thrower=bone(b,0,.149,-.139);
      thrower.rotation.y=H+.36;
      const spinner=bone(thrower);
      for(let i=0;i<4;i++){
        const wing=bone(spinner);wing.rotation.z=i*H;
        cutout(wing,[-.059,.039,-.052,.107,.012,.17,.037,.196,.051,.194,.056,.18,.046,.117,.06,.079,.101,.047,.054,.023,-.024,.018],.022,.007,0x52668d,0,0,0);
        for(let s of sides){
          cutout(wing,[-.06,.062,-.052,.105,.011,.167,.036,.193,.051,.193,.014,.122,-.011,.06],.004,0,0xbcecff,0,0,s*.018);
          cutout(wing,[-.003,.069,.012,.108,.037,.127,.028,.082,.04,.06],.003,0,crimson,0,0,s*.018);
        }
        fuse(wing)
      }
      cyl(spinner,0,0,0,.083,.083,.049,midnight,'z',false,8);
      for(let s of sides){
        cyl(spinner,0,0,s*.027,.067,.067,.012,crimson,'z',false,8);
        hoop(spinner,0,0,s*.035,.039,.012,gold);
        cyl(spinner,0,0,s*.034,.029,.029,.01,ink,'z');
      }
      // A fabric-wrapped cloud ball with mischievous eyes and a ring pull.
      const mist=bone(c,0,.055,-.118);
      mist.rotation.set(-.07,.14,-.22);
      ell(mist,0,0,0,.146,.149,.146,plum,0,0,0,false,20);
      cyl(mist,0,.002,0,.151,.151,.084,midnight,'y',false,22);
      for(let s of sides){
        hoop(mist,0,.002+s*.041,0,.145,.009,0xde69ff,'y',true);
        ell(mist,s*.038,.003,-.148,.023,.013,.008,bright,0,0,s*.42,true,10);
      }
      for(let s of sides){
        cyl(mist,s*.146,.001,0,.054,.054,.025,gold,'x');
        cyl(mist,s*.159,.001,0,.043,.043,.009,crimson,'x');
        for(let j=-1;j<=1;j++)ell(mist,s*.166,.008-(j? .009:0),j*.017,.006,j?.014:.024,.014,white,0,0,0,false,10);
      }
      cyl(mist,0,.136,0,.051,.073,.045,midnight);
      cyl(mist,0,.158,0,.053,.053,.027,gold);
      cyl(mist,0,.18,0,.04,.052,.021,crimson);
      const ring=bone(mist,0,.183,0);
      hoop(ring,0,.048,0,.048,.012,gold,'x');
      return (t,idx,shot)=>{
        if(idx===11)spinner.rotation.z=.28+.12*sin(3*t)+shot*1.25;
        if(idx===12)ring.rotation.x=.25+.33*sin(t*5)+shot*.67
      }
    }
    if(index===1){
      tips.push(-.658,-.74,-.217);
      const coral=0xe74967,rasp=0x9a234d,pine=0x165465,leaf=0x25bdad,cream=0xffdda3,pink=0xff92aa,
        brass=0xf29b37,oak=0x734340,patch=0x7954a2,thread=0x532540;
      function button(g,x,y,z,r,col,angle=0){
        const face=bone(g,x,y,z);face.rotation.y=angle;
        cyl(face,0,0,0,r,r,r*.183,col,'z',false,18);
        hoop(face,0,0,r*.09,r*.897,r*.098,col);
        for(const s of sides)for(const k of sides)cyl(face,s*r*.23,k*r*.23,r*.101,r*.148,r*.148,r*.043,thread,'z',false,10);
        for(const s of sides)rod(face,[s*r*.23,-r*.22,r*.138],[-s*r*.23,r*.22,r*.138],r*.066,cream,r*.066,false,6);
        fuse(face)
      }
      function cross(g,from,axis,size,color){
        const [x,y,z]=from;
        for(let s of sides){
          const k=s*size;
          const start=axis==='x'?[x,y-size,z-k]:[x-k,y-size,z],end=axis==='x'?[x,y+size,z+k]:[x+k,y+size,z];
          rod(g,start,end,size*.25,color,size*.25,false,6)
        }
      }
      // Button burst. An old sewing machine shape, top thread spool, three
      // individual barrels, crank wheel and cross-stitched fastening.
      grip(a,oak,brass);
      box(a,0,.113,-.141,.215,.224,.416,.045,pine);
      box(a,0,.049,-.223,.214,.131,.276,.03,leaf);
      box(a,0,.13,-.333,.212,.218,.142,.034,pine);
      box(a,0,.227,-.141,.222,.037,.419,.016,brass);
      box(a,0,.231,-.14,.141,.06,.34,.02,cream);
      const spool=bone(a,0,.329,-.199);
      cyl(spool,0,0,0,.087,.087,.139,coral);
      for(let s of sides)cyl(spool,0,s*.068,0,.106,.106,.029,brass);
      for(let j=-2;j<=2;j++)hoop(spool,0,.02*j,0,.087,.007,j%2?rasp:pink,'y');
      box(spool,.09,.0,0,.009,.103,.028,.004,pink);
      cyl(spool,0,.088,0,.042,.042,.027,oak);
      rod(a,[0,.332,-.279],[0,.291,-.384],.009,coral);
      rod(a,[0,.291,-.384],[0,.183,-.454],.009,coral);
      hoop(a,0,.278,-.367,.029,.01,brass,'x');
      for(let s of sides){
        button(a,s*.121,.12,-.092,.116,coral,H*s);
        for(let j=0;j<2;j++)cross(a,[s*.111,.131,-.238-j*.075],'x',.024,cream);
      }
      bore(a,-.435,.152,.086,brass);
      bore(a,-.48,.148,.028,oak);
      const barrels=bone(a,0,.086,-.548);
      for(let i=0;i<3;i++){
        const at=i*2*PI/3,boreA=bone(barrels,.084*sin(at),.084*cos(at),0);
        cyl(boreA,0,0,0,.068,.068,.165,[leaf,coral,patch][i],'z');
        cyl(boreA,0,0,-.067,.071,.071,.034,cream,'z');
        cyl(boreA,0,0,-.087,.055,.055,.012,thread,'z');
        hoop(boreA,0,0,-.096,.042,.008,[leaf,coral,patch][i]);fuse(boreA);
      }
      // Zipper pull. Two-tone tape, interlocking teeth and a swinging pull tab.
      grip(b,pine,brass);
      box(b,0,.086,-.248,.218,.166,.57,.041,oak);
      box(b,0,.085,-.224,.201,.141,.572,.024,brass);
      for(let s of sides){
        box(b,s*.11,.092,-.244,.058,.19,.582,.024,leaf);
        box(b,s*.14,.103,-.223,.018,.145,.536,.007,pine);
        for(let j=0;j<8;j++)box(b,s*.15,.17,-.45+j*.061,.007,.012,.034,0,cream);
        for(let j=0;j<9;j++)box(b,s*.04,.177,-.445+j*.055+s*.014,.101,.043,.031,0,j%2?gold:brass);
        button(b,s*.153,.081,-.086,.073,gold,H*s);
      }
      const slider=bone(b,0,.126,-.431);
      box(slider,0,0,0,.334,.206,.155,.039,gold);
      box(slider,0,.104,0,.232,.074,.166,.026,brass);
      box(slider,0,.147,0,.147,.083,.092,.028,gold);
      const pull=bone(slider,0,.159,0);
      for(let s of sides)box(pull,s*.064,0,.142,.037,.045,.225,.017,brass,0,s*.137);
      box(pull,0,0,.021,.139,.05,.064,.019,bright);
      box(pull,0,0,.235,.188,.052,.076,.02,gold);
      box(pull,0,0,.055,.143,.05,.065,.018,gold);
      box(b,0,.084,-.576,.317,.164,.127,.033,brass);
      box(b,0,.081,-.649,.224,.105,.037,.014,pine);
      box(b,0,.081,-.666,.181,.037,.019,.008,0x59fcea,0,0,0,true);
      for(let s of sides)for(let j=0;j<2;j++){
        box(b,s*.102,.084+(j-.5)*.084,-.682,.053,.058,.087,.019,gold)
      }
      box(b,0,.079,.037,.195,.178,.073,.029,rasp);
      button(b,0,.093,.094,.083,coral);
      // Plush mallet. Padded sections are sewn around a wooden spindle.
      cyl(c,0,.108,0,.049,.055,.477,oak);
      for(let j=0;j<8;j++)cyl(c,0,-.119+j*.04,0,.055,.056,.026,j%2?coral:cream,'y',false,12);
      cyl(c,0,-.129,0,.066,.065,.038,pine);
      cyl(c,0,.262,0,.065,.061,.061,brass);
      cyl(c,0,.313,0,.078,.079,.058,pine);
      const pad=bone(c,0,.53,-.026);
      cyl(pad,0,0,0,.183,.183,.5,patch,'z',false,20);
      for(let s of sides){
        cyl(pad,0,0,s*.227,.195,.195,.123,s===1?coral:leaf,'z',false,20);
        hoop(pad,0,0,s*.25,.177,.029,s===1?coral:leaf);
        hoop(pad,0,0,s*.17,.184,.014,cream);
        ell(pad,0,0,s*.286,.191,.191,.043,s===1?pink:cream,0,0,0,false,20);
      }
      for(let j=0;j<12;j++){
        const u=j*PI/6;
        const seg=bone(pad);seg.rotation.z=u;
        for(let s of sides)box(seg,.197,0,s*.207,.011,.05,.015,0,cream,.3);
        cross(seg,[.187,0,.074],'x',.017,cream);fuse(seg)
      }
      for(let s of sides)button(pad,s*.192,0,-.058,.102,coral,H*s);
      button(pad,0,0,.337,.126,pine);
      for(let s of sides)cross(pad,[s*.065,.039,-.329],0,.034,thread);
      for(let j=-2;j<=2;j++)rod(pad,[j*.039-.016,-.071+.006*j*j,-.329],[j*.039+.016,-.069+.006*j*j,-.329],.009,thread);
      const ribbon=bone(c,0,.3,.014);
      for(let s of sides){
        ell(ribbon,s*.08,-.02,.069,.094,.053,.057,coral,0,-s*.24,-s*.14);
        box(ribbon,s*.054,-.088,.114,.077,.184,.025,.012,coral,-.46,0,s*.33)
      }
      ell(ribbon,0,-.019,.097,.064,.068,.052,pink);
      return (t,idx,shot)=>{
        if(idx===10){barrels.rotation.z=t*.66+shot*.85;spool.rotation.y=t*2.5+shot*6}
        if(idx===11){slider.position.z=-.431+.14*shot;pull.rotation.x=-.47+.096*sin(4*t)-.71*shot}
        if(idx===12)ribbon.rotation.x=.119*sin(t*6)+.32*shot
      }
    }
    if(index===0){
      tips.push(-.716,-.749,-.779);
      const royal=0x1266de,cool=0x01dbee,sea=0x0ca9ac,violet=0x7532db,ultra=0x3c227e,pulse=0xff72ef;
      function badge(g,x,y,z,r,base,starC,s){
        cyl(g,x,y,z,r,r,r*.32,base,'x',false,18);
        star(g,x+r*.172*s,y,z,r*.82,starC,'x',s);
      }
      function starPlate(g,r,z,col,d,bev){
        const q=[];
        for(let i=0;i<10;i++){
          const a=i*PI/5,l=i%2?r*.605:r;
          q.push(l*sin(a),l*cos(a))
        }
        cutout(g,q,d,bev,col,0,.086,z)
      }
      // The muzzle itself is a five-pointed shooting star.
      grip(a,navy,gold);
      box(a,0,.086,-.118,.258,.237,.358,.05,red);
      box(a,0,.092,-.043,.243,.199,.258,.041,pearl);
      bore(a,-.349,.146,.291,midnight);
      bore(a,-.302,.152,.239,royal);
      bore(a,-.233,.159,.056,pearl);
      for(let j=0;j<3;j++)hoop(a,0,.086,-.312-j*.056,.143,.012,j===0?gold:cyan,'z',j!==0);
      for(let s of sides){
        badge(a,s*.144,.094,-.108,.102,navy,gold,s);
        box(a,s*.146,.101,-.371,.033,.106,.235,.016,white);
        box(a,s*.163,.099,-.371,.014,.026,.183,.005,red)
      }
      const starMouth=bone(a);
      starPlate(starMouth,.22,-.508,honey,.087,.013);
      starPlate(starMouth,.234,-.572,gold,.066,.014);
      starPlate(starMouth,.173,-.614,bright,.029,.01);
      starPlate(starMouth,.145,-.642,midnight,.031,.008);
      starPlate(starMouth,.104,-.665,cyan,.02,.006);
      starPlate(starMouth,.064,-.685,pearl,.016,.004);
      bore(a,.069,.086,.042,navy);star(a,0,.086,.093,.065,gold);
      box(a,0,.21,-.084,.059,.036,.081,.012,gold);
      // Orbit disc. Two launcher rails frame a hovering UFO.
      grip(b,sea,lime);
      box(b,0,.043,-.207,.226,.174,.457,.041,white);
      box(b,0,.097,-.142,.239,.133,.317,.039,sea);
      box(b,0,.179,-.095,.185,.056,.149,.02,midnight);
      for(let s of sides){
        box(b,s*.125,.047,-.219,.049,.116,.329,.023,navy);
        box(b,s*.152,.056,-.232,.016,.049,.231,.007,lime);
        box(b,s*.183,-.014,-.456,.063,.064,.4,.028,sea,0,-s*.174);
        box(b,s*.21,-.01,-.649,.072,.072,.086,.019,lime,0,-s*.174);
        badge(b,s*.152,.071,-.078,.073,royal,white,s)
      }
      box(b,0,.089,.029,.133,.062,.053,.013,navy);
      box(b,0,.089,.059,.085,.036,.009,.004,lime,0,0,0,true);
      box(b,0,.002,-.504,.365,.053,.084,.025,navy);
      const saucer=bone(b,0,.091,-.475);
      cyl(saucer,0,-.032,0,.251,.167,.058,navy,'y',false,28);
      cyl(saucer,0,.023,0,.153,.252,.066,white,'y',false,28);
      hoop(saucer,0,-.003,0,.249,.017,lime,'y',true);
      cyl(saucer,0,.058,0,.145,.16,.024,gold,'y',false,24);
      ell(saucer,0,.065,0,.134,.106,.134,royal,0,0,0,false,18);
      ell(saucer,.08,.12,-.065,.022,.018,.04,0xc8fbff,0,.54,.34,true,10);
      for(let j=0;j<9;j++){
        const port=bone(saucer);port.rotation.y=j*PI*2/9;
        box(port,0,.024,.214,.051,.022,.021,0,j%3===0?gold:cool,-.852);fuse(port);
      }
      // Moon well. A tiny ringed singularity is suspended between the
      // crescent fins. The core and magnetic armature move independently.
      grip(c,ultra,cyan);
      box(c,0,.086,-.055,.218,.201,.261,.046,midnight);
      bore(c,-.226,.14,.209,violet);
      bore(c,-.177,.146,.061,white);
      bore(c,-.338,.109,.139,ultra);
      for(let j=0;j<3;j++)hoop(c,0,.086,-.282-j*.049,.113,.018,pulse,'z',true);
      for(let s of sides){
        badge(c,s*.128,.086,-.107,.095,violet,bright,s);
        const fin=bone(c,s*.121,.086,-.226);fin.rotation.y=-s*.373;
        box(fin,0,0,-.123,.058,.108,.277,.024,ultra);
        box(fin,s*.03,0,-.146,.019,.064,.198,.009,cyan,0,0,0,true);
        cyl(fin,0,0,-.261,.066,.066,.054,gold,'x');fuse(fin);
      }
      box(c,0,.089,.079,.144,.127,.04,.021,violet);
      star(c,0,.089,.101,.063,bright);
      const lens=bone(c,0,.086,-.544),satellite=bone(lens);
      ell(lens,0,0,0,.173,.173,.173,0x221346,0,0,0,false,22);
      hoop(lens,0,0,-.089,.145,.018,violet);
      hoop(lens,0,0,-.104,.131,.013,cyan,'z',true);
      hoop(lens,0,0,-.145,.084,.011,pulse,'z',true);
      ell(lens,0,0,-.166,.08,.08,.029,0x100b29);
      for(let i=0;i<3;i++){
        const cage=bone(lens);cage.rotation.z=i*PI*2/3;
        for(let j=0;j<2;j++)put(cage,new T.TorusGeometry(.205,j?.012:.027,6,14,1.759),j?gold:violet,0,0,j?-.027:0);
        ell(cage,.204,0,-.02,.027,.027,.027,cyan,0,0,0,true,10);fuse(cage)
      }
      satellite.rotation.x=1.095;
      hoop(satellite,0,0,0,.237,.01,pulse,'z',true);
      ell(satellite,.238,0,0,.041,.041,.041,gold);
      return (t,idx,shot)=>{
        if(idx===10)starMouth.position.z=.084*shot;
        if(idx===11){saucer.rotation.y=t*3+shot*3.1;saucer.position.y=.106+.012*sin(t*5);saucer.position.z=-.475-.127*shot;}
        if(idx===12){lens.rotation.z=t*1.67+shot*.88;satellite.rotation.z=t*3.1;lens.scale.setScalar(1+.13*shot+.024*sin(7.1*t))}
      }
    }
    return ()=>{}
  }

  function guns(hand,index=0){
    const groups=[],tips=[];
    let rotor,ball;
    for(let i=0;i<10;i++){
      const g=bone(hand,0,.086,-.078), col=[0x12a4f1,0xf24565,0x15d2b7,0xb463ef,0xffb728,0x88c637,0x00b9aa,0x9744ff,0x48ceff,0xff4180][i],
      bright=[sun,0xff5176,cyan,0xff52b5,cyan,lime,sun,0xdd88ff,0xcfffff,0xffed51][i];
      groups.push(g);
      box(g,0,-.08,.055,.097,.198,.093,.02,ink,.22);
      box(g,0,0,0,.207,.177,.328,.045,col);
      box(g,0,0,.132,.219,.18,.078,.028,ink);
      box(g,0,.009,.174,.141,.089,.015,.003,bright,0,0,0,true);
      for(let s of [-1,1]){
        cyl(g,s*.106,0,.05,.066,.066,.022,white,'x');
        star(g,s*.12,0,.05,.052,col,'x',s);
      }
      function barrel(z,r,d,c,lit=false){cyl(g,0,0,z,r,r,d,c,'z',lit)}
      let tip=.6;
      if(i===0){
        box(g,0,.012,-.233,.221,.203,.287,.042,pearl);
        box(g,0,.13,-.202,.061,.047,.131,.019,orange);
        barrel(-.418,.087,.165,azure);
        barrel(-.532,.116,.14,orange);
        barrel(-.593,.096,.043,sun);barrel(-.619,.073,.01,ink);
        for(let s of [-1,1])for(let j=0;j<3;j++)box(g,s*.111,.011,-.172-j*.054,.012,.088,.027,0,navy,.3);
        tip=.63;
      }else if(i===1){
        barrel(-.327,.115,.356,ink);barrel(-.565,.049,.28,bright,true);
        for(let s of [-1,1]){
          box(g,s*.09,0,-.426,.042,.143,.502,.021,white,0,s*.089);
          box(g,s*.115,0,-.446,.017,.061,.432,.008,red,0,s*.089);
        }
        rod(g,[0,.142,-.25],[0,.142,.021],.049,ink);
        barrel(-.29,.122,.046,col); tip=.705;
      }else if(i===2){
        ell(g,0,0,-.22,.154,.149,.189,col);
        ell(g,0,.115,-.104,.109,.148,.104,0x84f9ff);
        for(let j=0;j<3;j++)hoop(g,0,0,-.37-.085*j,.104+.025*j,.031,j===1?cyan:sun);
        tip=.553;
      }else if(i===3){
        barrel(-.277,.103,.239,white);
        cyl(g,0,.131,-.153,.061,.061,.108,ink);
        ell(g,0,.235,-.153,.113,.109,.135,bright);
        cyl(g,0,.337,-.153,.068,.068,.022,white);
        barrel(-.479,.065,.222,col);
        barrel(-.456,.089,.056,sun);barrel(-.58,.074,.061,bright);
        tip=.61;
      }else if(i===4){
        cyl(g,0,0,-.318,.074,.23,.366,ink,'z');
        for(let j=0;j<3;j++)hoop(g,0,0,-.252-.097*j,.119+.039*j,.017,bright,'z',true);
        hoop(g,0,0,-.495,.225,.028,col);
        barrel(-.51,.163,.024,steel);
        ell(g,0,0,-.53,.12,.12,.06,cyan);
        tip=.59;
      }else if(i===5){
        barrel(-.241,.175,.456,ink);barrel(-.215,.179,.315,col);barrel(-.481,.193,.078,steel);
        barrel(-.521,.154,.03,navy);
        cyl(g,0,0,-.631,.133,.011,.203,red,'z');
        for(let s of [-1,1]){
          box(g,s*.175,0,-.21,.02,.081,.154,.01,sun);
          box(g,s*.175,0,-.21,.024,.039,.099,.006,ink);
        }
        tip=.731;
      }else if(i===6){
        // A tiny two-way winch, three interlocking links and a gold grapnel.
        box(g,0,0,-.204,.246,.215,.234,.045,col);
        cyl(g,0,0,-.192,.123,.123,.312,ink,'x');
        for(let s of [-1,1]){
          cyl(g,s*.159,0,-.192,.113,.113,.035,sun,'x');
          cyl(g,s*.181,0,-.192,.076,.076,.017,col,'x');
          cyl(g,s*.197,0,-.192,.037,.037,.026,pearl,'x');
        }
        barrel(-.328,.116,.058,sun);barrel(-.361,.084,.029,navy);
        for(let j=0;j<3;j++)hoop(g,0,0,-.39-.066*j,.046,.014,j===1?ink:steel,j===1?'y':'x');
        barrel(-.586,.047,.121,sun);
        for(let k=0;k<3;k++){
          const x=sin(k*PI*2/3+.64),y=cos(k*PI*2/3+.64);
          rod(g,[0,0,-.621],[x*.14,y*.14,-.547],.039,sun,.034);
          rod(g,[x*.14,y*.14,-.547],[x*.193,y*.193,-.426],.038,sun,.021);
          rod(g,[x*.193,y*.193,-.446],[x*.15,y*.15,-.385],.048,orange,.012);
        }
        cyl(g,0,0,-.649,.068,.031,.091,col,'z');tip=.696;
      }else if(i===7){
        // Oversized vacuum bell, motor housing and an independently spinning turbine.
        const deep=0x532dc3;
        ell(g,0,.042,-.201,.173,.187,.207,col);
        barrel(-.31,.122,.258,ink);
        for(let j=0;j<3;j++)barrel(-.317-j*.052,.127,.026,j===1?bright:deep,j===1);
        cyl(g,0,0,-.527,.097,.225,.214,col,'z');
        barrel(-.632,.223,.053,deep);barrel(-.664,.196,.016,ink);
        hoop(g,0,0,-.659,.216,.018,bright,'z',true);
        for(let s of [-1,1]){
          cyl(g,s*.155,.047,-.187,.119,.119,.044,deep,'x');
          cyl(g,s*.183,.047,-.187,.077,.077,.028,bright,'x',true);
          cyl(g,s*.197,.047,-.187,.044,.044,.023,ink,'x');
        }
        rotor=bone(g,0,0,-.684);
        for(let j=0;j<6;j++){
          const a=j*PI/3;
          box(rotor,.112*cos(a),.112*sin(a),0,.119,.052,.014,0,j%2?bright:pearl,0,0,a+.377);
        }
        cyl(rotor,0,0,0,.065,.062,.046,col,'z');tip=.705;
      }else if(i===8){
        // Crystal facets, snowflake emblem, and a frosted blue cone.
        barrel(-.242,.128,.227,col);barrel(-.325,.149,.058,pearl);barrel(-.386,.131,.08,navy);
        cyl(g,0,0,-.48,.104,.135,.115,cyan,'z',false,6);
        cyl(g,0,0,-.609,.135,.012,.159,0xb7f5ff,'z',false,6);
        for(let s of [-1,1]){
          cyl(g,s*.121,.016,-.204,.144,.144,.055,azure,'x',false,10);
          for(let j=0;j<3;j++)box(g,s*.153,.016,-.204,.012,.219,.021,0,bright,j*PI/3,0,0,true);
          rod(g,[s*.077,.056,-.346],[s*.124,.197,-.536],.051,0x94ddff,.006,false,5);
        }
        rod(g,[0,.078,-.341],[0,.228,-.52],.063,cyan,.009,false,5);tip=.696;
      }else{
        barrel(-.198,.136,.138,navy);barrel(-.267,.152,.045,sun);
        for(let j=0;j<28;j++){
          const a=j*.7854,b=a+.7854;
          rod(g,[cos(a)*.086,sin(a)*.086,-.284-j*.008],[cos(b)*.086,sin(b)*.086,-.292-j*.008],.018,steel,.018,false,5);
        }
        for(let s of [-1,1])box(g,s*.126,0,-.352,.037,.109,.209,.014,col);
        barrel(-.501,.139,.045,sun);barrel(-.538,.159,.055,0xda165d);
        ball=bone(g,0,0,-.643);
        ell(ball,0,0,0,.167,.167,.167,col,0,0,0,false,16);
        hoop(ball,0,0,0,.164,.012,bright,'y');
        ell(ball,-.061,.113,-.102,.042,.021,.023,pearl);
        tip=.818;
      }
      tips.push(-tip-.093);
    }
    return {groups,tips,rotor,ball,act:signatureKit(hand,index,groups,tips)};
  }
  // Suit accents live in vertex colors so a custom dye never tints the eyes or blaster.
  function dyeKit(root,base){
    const parts=[];root.traverse(m=>{if(m.userData.dye)parts.push(m)});
    root.userData.baseTint=base;
    root.userData.setTint=(hex=null)=>{
      const c=new T.Color(hex==null?base:hex);
      for(const m of parts){
        const a=m.geometry.attributes.color;
        for(const [j,n] of m.userData.dye)for(let k=j;k<j+n;k++)a.setXYZ(k,c.r,c.g,c.b);
        a.needsUpdate=true;
      }
    };
  }
  function arc(g,x,y,z,R,r,a,l,c,n=10){
    put(g,new T.TorusGeometry(R,r,5,n,l).rotateZ(a),c,x,y,z);
  }
  function deluxeWings(body,s){
    const wing=bone(body,s*.196,.23,.202);
    box(wing,s*.161,.023,0,.373,.187,.068,.024,0xffcd41,0,0,s*.435);
    box(wing,s*.197,.069,.047,.331,.119,.034,.013,0x2855cd,0,0,s*.435);
    for(let j=0;j<3;j++){
      const a=s*(.828-j*.233);
      const x=s*(.39-.01*j),y=.196-.114*j;
      box(wing,x,y,0,.453-j*.074,.094,.06,.03,0xffbf32,0,0,a);
      box(wing,x,y,.035,.398-j*.074,.04,.025,.009,0xffed9c,0,0,a);
    }
    cyl(wing,s*.122,.028,.066,.085,.085,.059,0x1d2f71,'z');
    star(wing,s*.122,.028,.108,.069,0xffdc4c);
    return wing;
  }
  // The glass is a curved display. Its painted highlights, LED glyphs and cheeks
  // share the same UVs, so even an oblique view has a single smooth surface.
  function astroDisplay(head,skin){
    const panel=document.createElement('canvas'),w=512,h=300;
    panel.width=w;panel.height=h;
    const blank=document.createElement('canvas');blank.width=w;blank.height=h;
    const cx=panel.getContext('2d',{alpha:false}),ctx=blank.getContext('2d',{alpha:false});
    const texture=new T.CanvasTexture(panel);
    texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=2;
    texture.generateMipmaps=false;texture.minFilter=T.LinearFilter;
    function gradient(a,b,c,d,stops){
      const gr=ctx.createLinearGradient(a,b,c,d);
      for(const [f,s] of stops)gr.addColorStop(f,s);return gr
    }
    ctx.fillStyle=gradient(0,0,0,h,[[0,'#0a1735'],[.34,'#152950'],[.69,'#0b162f'],[1,'#214670']]);ctx.fillRect(0,0,w,h);
    ctx.fillStyle=gradient(0,0,120,190,[[0,'#9deaff55'],[1,'#8dcfff05']]);
    ctx.beginPath();ctx.moveTo(0,143);ctx.bezierCurveTo(108,93,244,155,512,52);ctx.lineTo(512,0);ctx.lineTo(0,0);ctx.fill();
    ctx.save();ctx.translate(77,61);ctx.rotate(-.48);
    ctx.fillStyle='#b4edffab';ctx.beginPath();ctx.ellipse(0,0,31,7.5,0,0,PI*2);ctx.fill();
    ctx.fillStyle='#e6fcff';ctx.beginPath();ctx.ellipse(5,-2,17,3.6,0,0,PI*2);ctx.fill();
    ctx.beginPath();ctx.arc(42,-3,4.8,0,PI*2);ctx.fill();ctx.restore();
    ctx.strokeStyle='#66b6ee7d';ctx.lineWidth=3;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(425,251);ctx.quadraticCurveTo(467,239,478,210);ctx.stroke();
    for(let s of [-1,1]){
      ctx.lineWidth=7;ctx.strokeStyle=skin?'#ffb254':'#ff755d';
      for(let j=0;j<3;j++){
        let x=256+s*(129+j*14);ctx.beginPath();ctx.moveTo(x,192);ctx.lineTo(x-6,205);ctx.stroke()
      }
    }
    let old='';
    function draw(style='ready',close=0,look=0,rise=0){
      const q=Math.round(close*10),offset=Math.round(look*12),dy=Math.round(rise*9);
      let stamp=[style,q,offset,dy].join('|');if(stamp===old)return;old=stamp;
      const eyeColor=skin?'#ffe463':'#56f6ff';
      cx.drawImage(blank,0,0);cx.lineCap=cx.lineJoin='round';
      for(const s of [-1,1]){
        cx.save();
        let shut=style==='wink'&&s===1||style==='blink';
        cx.translate(256+offset+s*88,148+dy+(style==='curious'?s*9:0));
        cx.scale(1,shut?1:1-q*.088);cx.fillStyle=cx.strokeStyle=eyeColor;
        cx.shadowBlur=17;cx.shadowColor=skin?'#ffbc199c':'#00eaff99';
        if(shut||style==='joy'){
          cx.lineWidth=24;cx.beginPath();
          cx.moveTo(-32,12);cx.bezierCurveTo(-20,-31,20,-31,32,12);cx.stroke();
        }else if(style==='stars'){
          cx.beginPath();for(let j=0;j<10;j++){
            const a=j*PI/5,r=j%2?25:58;cx[j?'lineTo':'moveTo'](sin(a)*r,-cos(a)*r)
          }
          cx.closePath();cx.fill();
          cx.shadowBlur=0;cx.fillStyle='#fffed7';cx.beginPath();cx.arc(-4,-9,10,0,PI*2);cx.fill()
        }else{
          const fierce=style==='focus',height=style==='curious'?108-s*20:fierce?82:115;
          let r=23;
          cx.beginPath();
          if(fierce){
            cx.moveTo(-s*26,-12);cx.lineTo(s*26,-47);cx.lineTo(s*26,10);
            cx.bezierCurveTo(s*26,48,-s*26,48,-s*26,10);cx.closePath();
          }else{
            cx.arc(0,-height*.5+r,r,PI,PI*2);cx.arc(0,height*.5-r,r,0,PI);cx.closePath();
          }
          cx.fill();cx.shadowBlur=0;cx.fillStyle='#ffffffe0';cx.beginPath();
          cx.ellipse(-6,fierce?-7:-height*.5+20,8,10,.35,0,2*PI);cx.fill();
        }
        cx.restore()
      }
      texture.needsUpdate=true;
    }
    const n=64;
    function ring(i,a,b){
      const c=cos(i*2*PI/n),s=sin(i*2*PI/n),k=(Math.pow(Math.abs(c),3.15)+Math.pow(Math.abs(s),3.15))**(-1/3.15);
      return [a*k*c,b*k*s]
    }
    function zLens(u,v){return -.427+.073*u*u+.032*v*v}
    // Rolled lip, an inset trim band, then a convex lens with no flat corners.
    function shell(profiles,color,screen=false){
      const pos=[],uv=[],id=[];
      profiles.forEach(([a,b,d],j)=>{
        for(let i=0;i<n;i++){
          let [x,y]=ring(i,a,b),u=x/.35,v=y/.2;
          pos.push(x,y-.012,d<-1?zLens(u,v)+(d+2):d);
          uv.push(.5-u*.5,.5+v*.5);
          if(j){
            let k=(j-1)*n+i,l=(j-1)*n+(i+1)%n;
            id.push(k,k+n,l,l,k+n,l+n)
          }
        }
      });
      let geo=new T.BufferGeometry();
      geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(id);geo.computeVertexNormals();
      if(screen){
        const lens=new T.Mesh(geo,new T.MeshBasicMaterial({map:texture,side:T.DoubleSide}));head.add(lens)
      }else put(head,geo,color,0,0,0);
    }
    shell([[.36,.168,-.042],[.394,.211,-.152],[.388,.235,-.236],[.38,.239,-.275],[.376,.235,-1.984]],0x19223b);
    shell([[.376,.235,-1.984],[.37,.226,-1.997],[.364,.217,-2.001]],skin?0xffc338:0x6284aa);
    shell([[.364,.217,-2.001],[.356,.21,-2.002],[.35,.2,-2]],0x101731);
    shell(Array.from({length:13},(_,i)=>[.35*(1-i/12),.2*(1-i/12),-2]),null,true);
    draw();return draw
  }
  // Rounded, die-cut ornaments are packed into the moving part's geometry.
  function applique(g,points,x,y,z,w,c,rx=0,ry=0,rz=0,r=.005,bend=0){
    const shape=new T.Shape();
    for(let j=0;j<points.length;j++)shape[j?'lineTo':'moveTo'](...points[j]);
    shape.closePath();
    let geo=new T.ExtrudeGeometry(shape,{steps:1,depth:w,bevelThickness:r,bevelSize:r,bevelSegments:2});
    geo.translate(0,0,-w*.5);
    if(bend){
      // Slice the plate before bending. Broad back faces and very fine inlays
      // then follow the same curve at every viewing angle.
      const p=geo.attributes.position,n=geo.attributes.normal,vs=[],ns=[];
      const emit=([x,y,z,nx,ny,nz])=>{
        vs.push(x,y,z+x*x*bend);nx-=nz*2*x*bend;
        const l=Math.hypot(nx,ny,nz)||1;ns.push(nx/l,ny/l,nz/l)
      };
      for(let i=0;i<p.count;i+=3){
        let poly=[i,i+1,i+2].map(k=>[p.getX(k),p.getY(k),p.getZ(k),n.getX(k),n.getY(k),n.getZ(k)]);
        const hi=Math.max(...poly.map(v=>v[0])),lo=Math.min(...poly.map(v=>v[0]));
        for(let slice=Math.floor(lo*24)+1;slice<=Math.ceil(hi*24);slice++){
          const edge=slice/24,a=[],b=[];
          for(let j=0;j<poly.length;j++){
            const v=poly[j],w=poly[(j+1)%poly.length];
            (v[0]<=edge?a:b).push(v);
            if((v[0]<=edge)!==(w[0]<=edge)){
              const t=(edge-v[0])/(w[0]-v[0]),m=v.map((q,k)=>q+(w[k]-q)*t);
              a.push(m);b.push(m)
            }
          }
          for(let j=2;j<a.length;j++){emit(a[0]);emit(a[j-1]);emit(a[j])}
          poly=b
        }
      }
      geo=new T.BufferGeometry();
      geo.setAttribute('position',new T.Float32BufferAttribute(vs,3));
      geo.setAttribute('normal',new T.Float32BufferAttribute(ns,3));
    }
    put(g,geo,c,x,y,z,rx,ry,rz)
  }
  // Orbit Shark. The visor rests between rubber teeth in a shark helmet.
  // The dorsal fin springs back with each step. Two water jets spread their
  // little flippers in flight using the same pins as the Solar Ace wings.
  function sharkHood(head,fin){
    const teal=red,boneWhite=0xfffff3,deep=0x0e4976,lagoon=0x007d99;
    fin.position.set(0,.334,.002);
    const top=[[-.147,-.014],[-.097,.065],[-.015,.147],[.085,.218],[.169,.254],[.197,.25],[.166,.171],[.154,.093],[.177,.029],[.233,-.05],[.173,-.043]];
    applique(fin,top,0,0,0,.057,teal,0,-H,0,.014);
    for(let s of [-1,1]){
      applique(fin,[[-.085,.019],[.002,.123],[.129,.205],[.07,.111],[.069,.033]],s*.035,0,0,.013,lagoon,0,-H,0,.004);
      applique(fin,[[.004,.024],[.105,.135],[.083,.073],[.096,.028]],s*.043,0,0,.007,cyan,0,-H,0,.002)
    }
    // An oversized snout and inset glossy eyes give the helmet its own face.
    ell(head,0,.223,-.191,.397,.152,.284,teal,0,0,0,false,40);
    for(let side of [-1,1]){
      const g=bone(head,side*.261,.246,-.399);g.rotation.y=-side*.61;
      ell(g,0,0,0,.045,.047,.022,deep,0,0,0,false,18);
      ell(g,0,.001,-.008,.034,.034,.024,0x08162b,0,0,0,false,18);
      ell(g,.013,.011,-.029,.011,.012,.005,boneWhite,0,0,0,true,10);
      ell(head,.067*side,.233,-.469,.014,.008,.009,deep,0,0,-.23*side);
      for(let j=0;j<3;j++){
        const x=(j+.5)*.089*side,y=.167-.008*j*j,z=-.447+.013*j*j;
        applique(head,[[-.044,.022],[.044,.022],[.003,j===2?-.052:-.044]],x,y,z,.029,boneWhite,0,-side*.18*j,0,.003);
        const tx=(j+.5)*.074*side;
        applique(head,[[-.033,-.016],[.033,-.016],[0,.036]],tx,-.207+.004*j*j,-.401+.006*j*j,.023,boneWhite,0,-side*.09*j,0,.003);
      }
      for(let j=0;j<3;j++){
        const a=.27+.2*j;
        rod(head,[side*.401*cos(a),.13,.39*sin(a)],[side*.405*cos(a+.084),.041,.39*sin(a+.084)],.014,deep,.011)
      }
      const wing=bone(head,side*.367,.032,.123);wing.rotation.y=side*.31;
      applique(wing,[[0,.02],[.12,.05],[.226,.123],[.196,.059],[.096,-.027],[0,-.06]],0,0,0,.043,teal,0,-H,0,.009);
      applique(wing,[[.03,.001],[.161,.068],[.091,.012]],side*.027,0,0,.003,cyan,0,-H,0,.002)
    }
    ell(head,0,-.206,-.199,.349,.106,.192,boneWhite,0,0,0,false,36);
    for(const upper of [true,false]){
      const contour=Array.from({length:19},(_,i)=>{
        const t=i/9-1;
        return upper?new V(.311*t,.179-.038*t*t,-.438+.111*t*t):new V(.263*t,-.221+.028*t*t,-.389+.043*t*t)
      });
      put(head,new T.TubeGeometry(new T.CatmullRomCurve3(contour),24,upper?.021:.017,8,false),upper?teal:boneWhite,0,0,0)
    }
  }
  function sharkFlipper(body,s){
    const g=bone(body,s*.188,.218,.253);
    applique(g,[[0,.038],[s*.118,.019],[s*.268,-.109],[s*.214,-.114],[s*.112,-.084],[0,-.052]],0,0,0,.043,red,0,0,0,.009);
    applique(g,[[s*.035,.003],[s*.116,-.022],[s*.186,-.083],[s*.043,-.041]],0,0,.027,.007,cyan,0,0,0,.003);
    cyl(g,s*.051,-.012,.046,.038,.038,.022,sun,'z');return g
  }
  function astroHelmet(head,eyes,skin){
    eyes.position.set(0,0,0);
    ell(head,0,.008,.011,.402,.378,.386,pearl,0,0,0,false,44);
    // Crown follows the shell curvature. Two narrow channels keep the stripe
    // inlaid from the rim over the dome down to the rear electronics bay.
    for(const [width,rad,color] of skin===2?[]:[[.146,1.005,red],[.038,1.011,sun]]){
      let b=new T.CylinderGeometry(1,1,width,64,8,true).rotateZ(H),p=b.attributes.position;
      for(let i=0;i<p.count;i++){
        const f=Math.sqrt(1-(p.getX(i)/.402)**2)*rad;
        p.setY(i,.378*p.getY(i)*f);p.setZ(i,.386*p.getZ(i)*f)
      }
      b.computeVertexNormals();put(head,b,color,0,.008,.011)
    }
    const face=astroDisplay(head,skin===1);
    for(const s of [-1,1]){
      const x=s*.38;
      cyl(head,x,0,.021,.16,.16,.081,ink,'x',false,30);
      cyl(head,x+s*.03,0,.021,.149,.149,.077,red,'x',false,32);
      cyl(head,x+s*.069,0,.021,.128,.128,.02,pearl,'x',false,28);
      cyl(head,x+s*.079,0,.021,.102,.102,.018,navy,'x',false,28);
      hoop(head,x+s*.089,0,.021,.094,.01,sun,'x');
      star(head,x+s*.094,0,.021,.075,cyan,'x',s);
      for(let j=0;j<3;j++){
        box(head,s*(.288-j*.025),-.178,.187+j*.034,.023,.04,.04,.008,navy,-.33,-s*.74,s*.43)
      }
    }
    box(head,0,-.245,-.154,.46,.084,.268,.04,white);
    box(head,0,-.248,-.293,.179,.062,.037,.016,navy);
    for(let i=-1;i<=1;i++)box(head,.042*i,-.246,-.314,.021,.031,.008,.004,steel);
    // Raised three-bar charge indicator, visible from the play camera.
    box(head,0,-.066,.366,.302,.134,.083,.032,red);
    box(head,0,-.062,.401,.27,.104,.041,.019,ink);
    const bars=[];
    for(let i=-1;i<=1;i++){
      const bar=bone(head,i*.065,-.061,.428);bars.push(bar);
      box(bar,0,0,0,.045,.056,.014,.006,cyan,0,0,0,true)
    }
    const aerial=bone(head,.246,.207,.184);
    if(skin===2){sharkHood(head,aerial);return {face,aerial,bars}}
    ell(head,.246,.206,.184,.075,.07,.072,navy);
    cyl(aerial,0,.055,0,.044,.058,.095,red);
    cyl(aerial,0,.104,0,.037,.043,.035,sun);
    cyl(aerial,0,.164,0,.016,.022,.104,ink);
    cyl(aerial,0,.208,0,.027,.025,.037,sun);
    ell(aerial,0,.251,0,.054,.054,.054,red,0,0,0,false,18);
    ell(aerial,-.008,.267,-.045,.015,.014,.011,0xfffce5,0,0,0,true,10);
    return {face,aerial,bars}
  }
  function suitBadge(g,x,y,z,r,sign){
    const t=sign;
    cyl(g,x,y,z,.99*r,.99*r,.04,sun,'z',false,32);
    cyl(g,x,y,z+t*.02,.86*r,.86*r,.025,navy,'z',false,32);
    star(g,x,y,z+t*.035,.735*r,sun,'z',t);
    star(g,x,y+.007,z+t*.036,.56*r,0xffde55,'z',t)
  }
  function flightSuit(body,skin){
    // Double enamel badge and small wings on the flight jacket.
    for(let s of [-1,1]){
      box(body,s*.126,.263,-.194,.108,.031,.018,.007,pearl,0,0,s*.135);
      box(body,s*.111,.221,-.195,.087,.02,.017,.007,sun,0,0,s*.135);
      box(body,s*.201,.062,-.061,.056,.085,.127,.022,ink);
      box(body,s*.202,.065,-.119,.052,.061,.033,.012,steel)
    }
    suitBadge(body,0,.245,-.209,.111,-1);
    box(body,0,.054,-.182,.105,.049,.02,.009,ink);
    box(body,0,.054,-.195,.064,.02,.01,.003,cyan,0,0,0,true);
    box(body,0,.211,.195,.399,.326,.191,.04,navy);
    box(body,0,.209,.273,.249,.284,.133,.046,red);
    box(body,0,.21,.336,.215,.246,.043,.02,darkred);
    suitBadge(body,0,.221,.364,.108,1);
    for(let s of [-1,1]){
      box(body,s*.1,.329,.34,.036,.019,.048,.009,steel);
      box(body,s*.1,.104,.34,.036,.019,.048,.009,steel)
    }
  }
  function moonBoot(foot,s){
    box(foot,0,-.024,-.039,.235,.182,.303,.062,red);
    box(foot,0,-.096,-.047,.248,.074,.359,.027,ink);
    box(foot,0,-.062,-.047,.251,.035,.36,.016,white);
    box(foot,0,-.016,-.163,.238,.115,.146,.048,pearl);
    box(foot,0,.038,-.086,.183,.041,.091,.016,red,-.29);
    box(foot,0,.052,-.095,.15,.02,.035,.008,sun,-.29);
    box(foot,0,.013,.11,.135,.065,.044,.014,navy);
    box(foot,0,.015,.136,.091,.025,.015,.006,cyan,0,0,0,true);
    cyl(foot,s*.117,.004,0,.048,.048,.019,navy,'x');
    cyl(foot,s*.13,.004,0,.032,.032,.013,sun,'x');
    for(let j=0;j<4;j++)box(foot,0,-.132,-.163+j*.076,.169,.012,.032,.006,gray)
  }
  function mitt(hand,s,elbow){
    cyl(elbow,0,-.14,0,.11,.107,.052,sun);
    cyl(elbow,0,-.162,0,.094,.101,.031,navy);
    box(elbow,0,-.105,-.092,.099,.044,.028,.013,navy);
    box(elbow,0,-.104,-.107,.067,.018,.01,.004,cyan,0,0,0,true);
    const fist=bone(hand),palm=bone(hand);palm.visible=false;
    box(fist,0,-.033,.013,.169,.144,.157,.051,red);
    for(let j=-1;j<2;j++){
      ell(fist,j*.052,-.066,-.037,.038,.054-(Math.abs(j)*.005),.054,red,0,0,0,false,12)
    }
    ell(fist,-s*.071,-.014,-.053,.047,.059,.055,darkred);
    box(fist,0,-.025,.081,.094,.06,.032,.015,darkred);
    // The waving hand has three rounded fingers and a smaller opposing thumb.
    box(palm,0,-.045,.012,.173,.126,.097,.043,red);
    for(let j=-1;j<=1;j++){
      let q=bone(palm,j*.054,-.085,.005);
      q.rotation.z=j*.21;
      ell(q,0,-.04,0,.031,.075-(Math.abs(j)*.009),.042,red,0,0,0,false,14)
    }
    ell(palm,s*.091,-.048,0,.066,.033,.04,red,0,0,-s*.58);
    star(palm,0,-.05,-.04,.044,sun,'z',-1);
    return {fist,palm}
  }
  function afterburner(body,x){
    cyl(body,x,.208,.25,.079,.079,.216,white);
    cyl(body,x,.292,.25,.067,.081,.051,sun);
    ell(body,x,.312,.25,.069,.047,.069,red);
    cyl(body,x,.113,.25,.081,.081,.045,red);
    cyl(body,x,.075,.25,.077,.096,.062,gray);
    cyl(body,x,.047,.25,.099,.096,.023,ink);
    cyl(body,x,.03,.25,.083,.076,.018,cyan,'y',true);
    box(body,x,.197,.323,.057,.125,.024,.01,ink);
    for(let j=0;j<3;j++)box(body,x,.161+.036*j,.339,.034,.021,.012,.004,j===2?sun:cyan,0,0,0,true)
  }
  function muffler(body){
    const base=bone(body,-.165,.39,.178);
    ell(base,0,0,.013,.105,.078,.112,sun);
    const links=[];let parent=base;
    for(let j=0;j<4;j++){
      const link=bone(parent,0,0,j?.151:.032);links.push(link);
      const width=.16+j*.005;
      box(link,0,0,.078,width,.042,.193,.019,sun);
      box(link,-width*.46,0,.078,.018,.045,.185,.008,0xff9815);
      if(j===2||j===3)box(link,0,0,j===2?.107:.022,width+.003,.046,.037,.01,red);
      if(j===3){
        box(link,-.047,0,.175,.077,.038,.095,.016,sun);
        box(link,.049,0,.155,.079,.039,.077,.017,sun)
      }
      parent=link
    }
    const short=bone(base);box(short,0,0,.149,.129,.036,.306,.017,orange);
    box(short,0,0,.219,.131,.039,.042,.014,sun);
    return {links,short}
  }
  // Rags. A tea-stained cloth head, looped yarn hair and articulated spool jets.
  function buildRags(outfit=0){
    const skin=outfit===1,bear=outfit===2;
    const root=bone(),base=bone(root,0,.46,0),torso=bone(base),head=bone(torso,0,.812,-.02),eyes=bone(head);
    head.name='PilotHead';eyes.name='PilotEyes';
    const dye=bear?0xed922e:skin?0x7540be:0xb84a64,dusk=bear?0x68352a:skin?0x3d215f:0x672439,thread=0x301b2b,soot=0x1b1526,sack=0xc59161,
      cloth=0xeac59a,linen=0xffdda6,moss=bear?0x3d887c:skin?0xb2eb6b:0x449d93,lemon=bear?0xffdd54:skin?0xffdf52:0xf8b748,
      locks=skin?[0x271944,0x452968,0x7a4096,0xbe5abd]:[0x481d29,0x792839,0xa93c3d,0xca5239],
      aura=bear?0xffdb40:skin?0xfaff67:0x92ffec;
    let seed=41770;
    const rnd=()=>((seed=1664525*seed+1013904223>>>0)/4294967296);
    const tube=(g,pts,r,c,num=7,rad=6,glow=false)=>{
      put(g,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new V(...p))),num,r,rad,false),c,0,0,0,0,0,0,glow)
    };
    function knot(g,x,y,z,r,c,sgn=-1){
      cyl(g,x,y,z,r,r,r*.34,c,'z',false,17);
      cyl(g,x,y,z+sgn*r*.18,r*.74,r*.74,r*.1,thread,'z');
      for(let a of [-1,1]){
        rod(g,[x-r*.34,y-a*r*.36,z+sgn*r*.25],[x+r*.34,y+a*r*.36,z+sgn*r*.25],r*.117,linen,r*.117,false,5)
      }
    }
    function bow(g,s,c1,c2,scale=1){
      g.scale.setScalar(scale);
      for(let j of [-1,1]){
        ell(g,.093*j,0,0,.116,.094,.057,c1,0,j*.32,j*.29,false,16);
        ell(g,.061*j,-.104,.006,.056,.121,.036,c1,0,0,j*.35);
        rod(g,[.03*j,-.023,s*.048],[.13*j,.005,s*.053],.01,c2,.003);
      }
      knot(g,0,0,s*.05,.062,c2,s)
    }
    // Project a worn textile onto the stuffed head. A deterministic stain map
    // keeps the stains in place through outfit changes and camera closeups.
    const headSurface=document.createElement('canvas');headSurface.width=headSurface.height=512;
    const u=headSurface.getContext('2d');
    u.fillStyle=skin?'#e1beaa':'#deb687';u.fillRect(0,0,512,512);
    function stain(x,y,w,h,c){
      u.save();u.translate(x,y);u.scale(w,h);
      let a=u.createRadialGradient(0,0,0,0,0,1);a.addColorStop(0,c);a.addColorStop(1,c.slice(0,7)+'00');u.fillStyle=a;u.fillRect(-1,-1,2,2);u.restore()
    }
    for(let i=0;i<55;i++)stain(512*rnd(),512*rnd(),10+51*rnd(),12+41*rnd(),i%3?'#76412c56':'#ffe4b73b');
    for(let [x,y,w,h] of [[132,124,67,71],[348,389,62,58],[393,268,70,39],[87,296,44,57],[248,460,89,24]]){
      stain(x,y,w*1.7,h*1.5,'#5a322da2');
      for(let j=0;j<31;j++)stain(x+(rnd()-.5)*w*2,y+(rnd()-.5)*h*2,2+rnd()*19,3+rnd()*18,'#5530266c')
    }
    for(let s of [-1,1]){
      stain(256+s*89,244,102,79,'#64362f77');
      stain(256+s*139,307,71,49,'#d34643eb');
      stain(256+s*144,309,41,26,'#ef77677b');
    }
    // A small checked cotton repair crosses the left brow.
    u.save();u.translate(98,183);u.rotate(-.43);
    u.fillStyle=skin?'#a378a5':'#a87956';u.fillRect(-59,-57,119,100);
    for(let i=0;i<7;i++){u.fillStyle='#532b334e';u.fillRect(-58+i*18,-57,8,100);if(i<6)u.fillRect(-58,-57+i*18,118,8)}
    u.strokeStyle='#613733';u.lineWidth=2;u.strokeRect(-59,-57,119,100);
    for(let i=0;i<7;i++){
      u.strokeStyle='#673132';u.beginPath();u.moveTo(-45+i*15,35);u.lineTo(-49+i*15,51);u.stroke()
    }
    u.restore();
    for(let i=0;i<512;i+=5){
      u.fillStyle='#5c352828';u.fillRect(i,0,1.55,512);u.fillRect(0,i,512,1.55);
      u.fillStyle='#ffebd829';u.fillRect(i+2,0,1.6,512);u.fillRect(0,i+2,512,1.7)
    }
    for(let i=0;i<1750;i++){
      u.fillStyle=i%3?'#43212636':'#ffe3b589';u.fillRect(rnd()*512,rnd()*512,1+2*rnd(),.8+2*rnd())
    }
    for(let i=0;i<45;i++){
      let side=i%2?1:-1;
      u.fillStyle='#63262d83';u.beginPath();u.arc(256+side*(80+88*rnd()),280+50*rnd(),.8+2.8*rnd(),0,PI*2);u.fill()
    }
    const cotton=new T.CanvasTexture(headSurface);cotton.colorSpace=T.SRGBColorSpace;
    const textile=new T.MeshLambertMaterial({map:cotton});
    let skull=new T.SphereGeometry(1,48,32),vs=skull.attributes.position,uv=skull.attributes.uv;
    for(let i=0;i<vs.count;i++){
      let a=vs.getX(i),b=vs.getY(i),c=vs.getZ(i);
      let x=.437*a*(1-.093*b),y=b*.384,z=c*.377;
      vs.setXYZ(i,x,y,z);uv.setXY(i,.5-x/.9,.5+y/.8)
    }
    skull.computeVertexNormals();head.add(new T.Mesh(skull,textile));
    const point=(x,y,k=.01)=>[x,y,-.377*Math.sqrt(Math.max(.01,1-(x/(.437*(1-.093*y/.384)))**2-(y/.384)**2))-k];
    const peepers=[],glowEyes=[],tails=[],arms=[],legs=[],jets=[],strings=[];
    const fpt=([x,y,z],base)=>[x-base[0],y-base[1],z-base[2]];
    for(let s of [-1,1]){
      const x0=s*.157,y0=.01-.014*s,ctr=point(x0,y0,0),eye=bone(eyes,...ctr);peepers.push(eye);
      // Separate curved cords have their own sinking holes and spun thread.
      for(let j of [-1,1]){
        let path=[];
        for(let n=-3;n<=3;n++){
          let x=x0+n*.026,y=y0+n*j*.026;
          let a=point(x,y,.012+(j===s?.012:0)*(1-Math.abs(n)/3));
          path.push(fpt(a,ctr));
          if(Math.abs(n)===3)ell(eye,...fpt(point(x,y,.004),ctr),.032,.032,.021,thread,0,-s*.42,0,false,12)
        }
        tube(eye,path,.021,soot,8,8);
        for(let k=0;k<5;k++){
          let n=k-2,x=x0+n*.029,y=y0+n*j*.029;
          let r=point(x,y,.033+(j===s?.009:0)*(1-Math.abs(n)/3));
          const m=fpt(r,ctr);rod(eye,[m[0]-.008,m[1]+j*.013,m[2]],[m[0]+.008,m[1]-j*.013,m[2]],.0029,0x663947,.0027,false,5)
        }
      }
      const lightX=bone(eye,0,0,-.055);glowEyes.push(lightX);
      star(lightX,0,0,0,.058,aura,'z',-1);
      for(let k=0;k<3;k++){
        let ax=s*(.206+.024*k),ay=-.078-.009*k;
        rod(head,point(ax,ay),point(ax+.01,ay+.021),.0048,0xffc396,.005)
      }
      if(bear)continue;
      const ear=bone(head,s*.415,-.04,.006);
      ell(ear,0,0,0,.068,.084,.052,sack);
      knot(ear,0,0,-.048,.046,moss);
    }
    const smile=x=>-.195+x*x*1.49+.052*x;
    let path=[];
    for(let j=-6;j<=6;j++){let x=.036*j;path.push(point(x,smile(x),.011))}
    tube(head,path,.0125,thread,20,7);
    for(let j=-4;j<=4;j++){
      let x=j*.048+.006*sin(j*9),y=smile(x),d=.019+rnd()*.014;
      tube(head,[point(x-.008,y-d,.004),point(x,y,.027),point(x+.009,y+d,.004)],.007,thread,4,6)
    }
    for(let s of [-1,1])ell(head,...point(s*.214,smile(s*.214),.011),.017,.015,.01,thread);
    ell(head,0,-.074,-.373,.044,.028,.023,0xb94348,-.07,.07,-.068);
    for(let j=-1;j<2;j++)rod(head,[j*.019,-.057,-.394],[j*.015+.005,-.089,-.394],.003,0x7e2333,.003);

    function honeyBee(g,x,y,z,s){
      const bee=bone(g,x,y,z);bee.rotation.z=.37*s;bee.rotation.y=s<0?0:PI;
      ell(bee,0,0,0,.082,.066,.058,lemon,0,0,0,false,18);
      for(let i=0;i<2;i++)cyl(bee,.031-i*.052,0,0,.065,.065,.023,dusk,'x',false,14);
      ell(bee,-.064,0,-.002,.054,.057,.055,dusk);
      ell(bee,-.078,.009,-.055,.009,.009,.005,0xfff9eb,0,0,0,true,10);
      for(let j of [-1,1]){
        ell(bee,.022+j*.026,.069,.006,.03,.052,.022,0xfffeec,0,0,-j*.53);
        rod(bee,[-.075,.031,0],[-.098+j*.015,.069,-.012*j],.004,dusk)
      }
      return bee
    }
    if(bear){
      // Stuffed bear hood. The first ring follows the old face
      // so the thick piping, blanket stitches and cloth sit snugly together.
      activeDye={tint:dye,map:{}};
      const bearEdge=a=>point(.376*sin(a),.275*cos(a)-.012,.011);
      const hood=new T.SphereGeometry(1,56,24,0,PI*2,.8,PI-.8);
      const p=hood.attributes.position;
      for(let i=0;i<p.count;i++){
        let alpha=Math.acos(Math.min(1,p.getY(i))),a=Math.atan2(p.getX(i),p.getZ(i)),k=Math.min(1,(alpha-.8)*3.85);
        const [x,y,z]=bearEdge(a);
        p.setXYZ(i,(1-k)*x+k*p.getX(i)*.488,(1-k)*y+k*(.027+.473*p.getZ(i)),(1-k)*z+k*(.02-.482*p.getY(i)))
      }
      hood.computeVertexNormals();put(head,hood,dye,0,0,0);
      const ring=Array.from({length:49},(_,i)=>bearEdge(PI*i/24));
      tube(head,ring,.046,dusk,48,8);tube(head,ring.map(([x,y,z])=>[x,y,z-.024]),.033,linen,48,8);
      for(let i=0;i<38;i++){
        const [x,y,z]=bearEdge(PI*i/19);
        rod(head,[x*.97,y*.97,z-.055],[x*1.045,y*1.056,z-.055],.005,sack,.005)
      }
      for(let side of [-1,1]){
        const s=side;
        const ear=bone(head,s*.326,.35,.015);tails.push([s,ear]);
        ell(ear,0,0,0,.171,.169,.108,dusk,0,0,0,false,24);
        ell(ear,0,0,-.011,.155,.153,.108,dye,0,0,0,false,24);
        ell(ear,0,.005,-.081,.114,.111,.05,linen,0,0,0,false,22);
        ell(ear,0,.004,-.098,.082,.081,.04,0xee8566,0,0,0,false,20);
        for(let j=-2;j<=2;j++){
          const a=j*.48;
          rod(ear,[.127*sin(a),.127*cos(a),.071],[.143*sin(a+.061),.143*cos(a+.061),.062],.006,linen)
        }
        ell(head,s*.144,.326,-.253,.028,.034,.022,thread,0,0,0,false,16);
        ell(head,s*.143+.006,.336,-.271,.007,.009,.005,white,0,0,0,true,10)
      }
      ell(head,0,.304,-.243,.116,.073,.064,linen,0,0,0,false,20);
      ell(head,0,.321,-.304,.037,.021,.014,thread);
      rod(head,[0,.318,-.311],[0,.291,-.311],.005,thread);
      for(const j of [-1,1])tube(head,[[0,.291,-.311],[j*.022,.279,-.305],[j*.042,.289,-.301]],.005,thread,6,5);
      const pet=honeyBee(head,-.31,.222,-.227,-1);pet.scale.setScalar(.83);
      // A mis-matched darn on the rear of the hood, visible while running.
      const patch=bone(head,.105,.114,.491);patch.rotation.set(-.16,.22,-.49);
      box(patch,0,0,0,.184,.178,.035,.018,dusk);knot(patch,0,0,.024,.065,moss,1);
      for(let j=-1;j<=1;j++)for(let n of [-1,1])box(patch,.047*j,.075*n,.018,.021,.018,.008,.004,linen);
      const seamPt=(x,a)=>[x,.027+.474*cos(a),.02+.483*sin(a)];
      tube(head,Array.from({length:15},(_,i)=>seamPt(0,.208+i*.147)),.006,dusk,36,5);
      for(let j=1;j<17;j++)rod(head,seamPt(-.017,j*.136),seamPt(.017,j*.136+.023),.0045,linen,.0045);
    }else{
    // Hood of old wool, crown part, rows of yarn and loose pigtails.
    ell(head,0,.126,.074,.451,.311,.341,locks[0],0,0,.014,false,26);
    ell(head,0,.009,.18,.411,.319,.242,locks[1],0,0,0,false,24);
    for(let i=-6;i<=6;i++){
      const t=i/6;
      tube(head,[[t*.128,.39,-.066],[t*.247,.37,.235],[t*.4,.157,.447-.247*t*t],[t*.399,-.093,.437-.255*t*t],[t*.318,-.24+.027*cos(9*t),.344-.16*t*t]],.039+rnd()*.009,locks[Math.abs(i)%3],10,7);
      ell(head,t*.318,-.24+.027*cos(9*t),.344-.16*t*t,.042,.04,.042,locks[Math.abs(i)%3],0,0,0,false,9);
    }
    for(let j=-4;j<=4;j++){
      let m=j/4,s=j<-1?-1:1,xx=.095*m-.032;
      const way=[[xx,.392,.142],[m*.138,.431,-.067],[m*.273,.313,-.217],[m*.352,.212-.006*Math.abs(m),-.317+.138*m*m],[m*.356+.057*s,.154+.037*sin(m*12+.45),-.306+.143*m*m]];
      tube(head,way,.048,locks[(j+6)%3],11,8);
      ell(head,...way[4],.049,.049,.049,locks[(j+6)%3],0,0,0,false,10)
    }
    for(let s of [-1,1]){
      for(let j=0;j<3;j++){
        const k=(j-1)*.079;
        tube(head,[[s*.124,.412,.078+k],[s*.248,.367,.023+k],[s*(.398-.01*j),.259,.047+k],[s*.426,.169,.034+k]],.046,locks[j%2],9,7)
      }
      for(let j=0;j<4;j++){
        let q=j*.055;
        tube(head,[[s*.27,.292,-.083+q],[s*(.404+.01*j),.15,-.122+q],[s*.426,.023,-.124+q],[s*.392,-.098-q*.42,-.17+q]],.044,locks[(j+1)%3],10,7);
        ell(head,s*.392,-.098-q*.42,-.17+q,.043,.044,.044,locks[(j+1)%3],0,0,0,false,9)
      }
      const tie=bone(head,s*.39,.18,.082);
      tails.push([s,tie]);
      ell(tie,0,0,0,.11,.108,.107,locks[1]);cyl(tie,0,.011,0,.124,.121,.094,moss,'x');
      for(let n=0;n<8;n++){
        let a=2*PI*n/8,m=cos(a),k=sin(a),col=locks[n%4];
        let curve=[[s*.04,.05*m,.048*k],[s*.119,.11*m+.051,.102*k],[s*(.18+.052*m),.036+.078*m,.12*k],[s*(.18+.071*m),-.09+.038*m,.11*k],[s*(.138+.053*m),-.184-.035*k,.101*k]];
        tube(tie,curve,.034,col,9,7);
        ell(tie,...curve[4],.035,.037,.035,col,0,0,0,false,9)
      }
      let ribbon=bone(tie,s*.066,.03,-.157);
      bow(ribbon,-1,skin?lemon:dye,skin?dye:lemon,.73);ribbon.rotation.z=s*.6;
    }
    if(skin){
      const hat=bone(head,-.16,.334,.019);hat.rotation.z=.32;
      cyl(hat,0,.132,0,.019,.137,.264,dye,'y',false,20);hoop(hat,0,0,0,.13,.026,moss,'y');
      cyl(hat,0,.146,0,.066,.089,.048,0xff744c);ell(hat,0,.272,0,.054,.054,.054,lemon);
      for(let j=0;j<6;j++){
        const a=PI*j/3;ell(hat,.11*cos(a),.046,.11*sin(a),.022,.024,.023,j%2?lemon:0xffa7d5)
      }
    }else{
      const band=bone(head,-.207,.344,-.274);bow(band,-1,moss,lemon,.77);band.rotation.z=.54
    }
    }
    activeDye={tint:dye,map:{}};
    // Slouched frock over two unmatched stockings. The hem has an uneven,
    // scalloped silhouette, each leg stays free to swing through the skirt.
    ell(torso,0,.151,.008,.234,.255,.191,dye,0,0,.045,false,20);
    ell(torso,0,.333,0,.173,.165,.14,cloth);
    const ruffle=(y,r1,r2,h,c)=>{
      let hem=new T.CylinderGeometry(r1,r2,h,42,3,false),v=hem.attributes.position;
      for(let j=0;j<v.count;j++){
        const x=v.getX(j),z=v.getZ(j),d=v.getY(j),a=Math.atan2(z,x),k=(.5-d/h);
        let f=1+.067*k*sin(11*a);
        v.setXYZ(j,x*f,d+k*(.014*sin(a*7+.8)+.012*cos(a*4)+.015*sin(a+1)),z*.846*f);
      }
      hem.computeVertexNormals();put(torso,hem,c,0,y,.006)
    };
    ruffle(-.002,.228,.286,.152,skin?0xed9642:dusk);
    ruffle(.027,.221,.291,.164,skin?0xffe7c5:linen);
    ruffle(.056,.206,.301,.161,dye);
    if(skin){
      ruffle(.101,.211,.27,.081,0xeb6692);
      for(let j=0;j<15;j++){
        let a=j*PI*2/15;
        ell(torso,.28*sin(a),-.011+.009*cos(a*3),.24*cos(a),.036,.037,.035,[0xffbc4e,moss,0xff97cc][j%3])
      }
    }
    if(bear){
      ruffle(.112,.208,.265,.044,dusk);
      for(let j=0;j<15;j++){
        const a=j*PI*2/15;
        ell(torso,.287*sin(a),.004+.008*cos(a*3),.248*cos(a),.014,.014,.014,lemon,0,0,0,false,8)
      }
    }
    // Large patch heart is stuffed and darned back together.
    const patch=bone(torso,0,.16,-.191);
    patch.rotation.z=-.09;
    box(patch,0,0,-.002,.232,.201,.047,.023,bear?linen:skin?0x321d51:moss);
    for(let s of [-1,1]){
      if(!bear)ell(patch,.031*s,0,-.027,.046,.072,.023,skin?0xffdf4a:0xf7656e,0,0,-s*.58);
      for(let j=0;j<3;j++){
        box(patch,s*.093,.049-j*.05,-.027,.009,.026,.007,.003,linen);
      }
      rod(torso,[s*.141,.366,-.121],[s*.109,.218,-.183],.03,dusk,.027);
      knot(torso,s*.128,.251,-.167,.038,lemon)
    }
    if(bear){
      ell(patch,0,-.021,-.03,.053,.035,.013,dusk);
      for(let j=-1;j<=1;j++)ell(patch,.037*j,.031-.01*Math.abs(j),-.031,.014,.021,.012,dusk,0,0,-.325*j)
    }else for(let j=0;j<4;j++){
      let y=j*.026-.04;rod(patch,[-.012,y-.005,-.052],[.015,y+.003,-.052],.0046,thread,.004)
    }
    // Hand-tied collar.
    hoop(torso,0,.369,0,.165,.039,moss,'y');
    for(let j=0;j<12;j++){
      let a=j*PI/6;
      ell(torso,.181*sin(a),.33+.008*sin(4*a),.151*cos(a),.068,.043,.063,skin?(j%2?moss:lemon):linen,0,0,0,false,10)
    }
    const collar=bone(torso,0,.315,-.205);bow(collar,-1,skin?0xff7da3:dusk,lemon,.53);
    // Thread spools on a patched satchel. One pin has a crooked head.
    box(torso,0,.174,.196,.32,.296,.12,.053,dusk);
    box(torso,0,.19,.25,.293,.233,.089,.036,sack);
    box(torso,0,.19,.286,.266,.206,.038,.019,skin?0xe7a054:moss);
    if(bear){
      honeyBee(torso,0,.167,.343,1);
      ell(torso,0,-.034,.259,.081,.079,.083,linen)
    }else knot(torso,0,.184,.315,.092,dye,1);
    for(let j=-1;j<2;j++)for(let s of [-1,1])box(torso,.089*j,.188+s*.089,.31,.056,.009,.008,.003,linen);
    for(let s of [-1,1]){
      let q=s*.177;
      const tank=bone(torso,q,.167,.239);
      tank.rotation.z=-s*.101;
      cyl(tank,0,0,0,.067,.067,.195,bear?dusk:skin?0xfc7faa:dye);
      for(let j=-2;j<=2;j++){
        cyl(tank,0,.034*j,0,.072,.072,.014,bear?dye:skin?0xfb9aca:0xdf6580)
      }
      for(let j of [-1,1])cyl(tank,0,.105*j,0,.084,.084,.039,lemon);
      cyl(tank,0,-.128,0,.066,.055,.025,thread);
      const plume=bone(tank,0,-.135,0);jets.push([s,plume]);
      cyl(plume,0,-.125,0,.052,.003,.251,aura,'y',true,9);
      cyl(plume,0,-.06,0,.059,.009,.128,0xfffcd2,'y',true,9);
      ell(plume,0,-.298,0,.024,.024,.024,aura,0,0,0,true,9);
      rod(tank,[0,.091,0],[s*.06,.201,.057],.007,steel);
      ell(tank,s*.06,.201,.057,.033,.033,.033,s===1?0xff5f4e:moss)
    }
    for(let s of [-1,1]){
      const hip=bone(base,s*.128,0,0),knee=bone(hip,0,-.172,0),foot=bone(knee,0,-.152,0);
      legs.push({s,hip,knee,foot});
      ell(hip,0,-.088,0,.087,.133,.083,s===1?sack:cloth);
      ell(knee,0,.003,0,.086,.088,.084,cloth);
      ell(knee,0,-.083,0,.09,.13,.088,linen);
      for(let i=0;i<(s===1?2:3);i++){
        let shade=s===1?dye:moss;
        cyl(knee,0,-.123+.047*i,0,.091,.09,.027,shade)
      }
      if(s===1){
        box(knee,0,.001,-.076,.106,.097,.034,.012,moss,0,0,-.198);
        for(let i of [-1,1])rod(knee,[.028*i,.021,-.096],[-.021*i,-.017,-.096],.006,thread)
      }
      // Faded Mary Janes with worn toes and tiny fasteners.
      ell(foot,0,-.038,-.028,.118,.088,.157,dusk,-.06,0,0,false,18);
      ell(foot,0,-.098,-.036,.123,.036,.166,thread,0,0,0,false,16);
      ell(foot,.005,-.057,-.136,.108,.058,.068,dye,0,0,0,false,16);
      box(foot,0,.012,-.096,.179,.042,.059,.019,dye,-.21);
      ell(foot,s*.091,.009,-.077,.031,.032,.023,lemon);
      for(let j=-1;j<=1;j++){
        box(foot,.041*j,-.078,-.201+.006*Math.abs(j),.022,.009,.007,.002,linen,0,-.28*j,-.19)
      }
      const shoulder=bone(torso,s*.213,.309,0),elbow=bone(shoulder,0,-.227,0),hand=bone(elbow,0,-.215,0);
      arms.push({s,shoulder,elbow,hand});
      ell(shoulder,0,-.117,0,.075,.148,.075,cloth);
      ell(shoulder,0,-.052,0,.121,.121,.116,dye,0,0,0,false,16);
      cyl(shoulder,0,-.125,0,.093,.103,.044,linen);
      cyl(shoulder,0,-.139,0,.103,.098,.016,moss);
      cyl(shoulder,.114*s,-.051,0,.053,.053,.022,dusk,'x');
      for(let q of [-1,1])rod(shoulder,[s*.127,-.025,.025*q],[s*.127,-.076,-.025*q],.006,linen);
      ell(elbow,0,0,0,.073,.078,.076,sack);
      ell(elbow,0,-.097,0,.082,.137,.083,s===1?cloth:sack);
      for(let j=0;j<3;j++)rod(elbow,[s*.069,-.057-j*.034,-.029],[s*.083,-.068-j*.032,.017],.006,thread,.005);
      cyl(elbow,0,-.157,0,.087,.086,.046,s===1?dye:moss);
      ell(hand,0,-.026,0,.091,.112,.087,cloth,0,0,0,false,16);
      ell(hand,-.064*s,-.006,-.044,.055,.077,.049,cloth,0,0,-.22*s);
      rod(hand,[s*.072,.01,-.042],[s*.051,-.086,-.049],.005,dusk);
      for(let j=-1;j<=1;j++)rod(hand,[j*.04,-.089,-.055],[j*.038,-.104,-.037],.005,dusk,.004);
      // The floating string controls unfurl only during the puppet spell.
      let bar=bone(hand);strings.push([s,bar,shoulder,elbow,hand]);
      box(bar,0,0,0,.36,.037,.047,.012,lemon);
      box(bar,0,-.005,0,.043,.037,.32,.012,dusk);
      knot(bar,0,0,-.031,.045,moss);
      for(let j of [-1,1]){
        let end=j*.171;cyl(bar,end,-.166,0,.007,.005,.315,aura,'y',true,5);
        ell(bar,end,-.328,0,.028,.028,.028,aura,0,0,0,true,8);
        cyl(bar,end,0,0,.022,.022,.054,dye,'z');
        rod(bar,[j*.147,0,-.02],[j*.193,0,-.02],.011,lemon,.011);
        ell(bar,end,-.272,0,.014,.014,.014,pearl,0,0,0,true,8)
      }
    }
    activeDye=null;
    finish(root);
    const plushMat=new T.MeshPhongMaterial({vertexColors:true,shininess:4,specular:0x0d0810});
    root.traverse(g=>{if(g.material===plastic)g.material=plushMat});
    const right=arms[1].hand,loadout=guns(right,1),muzzle=root.userData.muzzle=bone(right);
    root.userData.status={empty:false};
    const tempQ=new T.Quaternion(),aim=new T.Euler();
    const clamp=n=>Math.min(1,Math.max(0,n)),lerp=(a,b,n)=>a+(b-a)*n,
      smooth=n=>clamp(n)**2*(3-2*clamp(n)),curve=(u,a,b)=>smooth((u-a)/(b-a)),
      windowed=(u,a,b,c,d)=>curve(u,a,b)*(1-curve(u,c,d));
    const L=PI*2;
    root.userData.swimRig={head,legs:typeof legs!=='undefined'?legs:limbs,arms:typeof arms!=='undefined'?arms:limbs};root.userData.pose=(t,walk=0,air=false,shot=0,idx=0,jet=false,surf=false,special=0,vertical=0,landing=0,emote='auto',cue='',travel,combo24=0)=>{
      if(surf){air=false;jet=false}
      const T0=(t%8+8)%8,run=(air||surf)?0:clamp(walk);
      const phase=travel??15.1*t,step=sin(phase),through=cos(phase),side=step*run;
      const stroke=1-shot,smash=idx===12&&special===0;
      const side24=smash&&combo24===1,wind24=side24?windowed(stroke,0,.241,.245,.443):0,
        sweep24=side24?windowed(stroke,.231,.538,.6,.982):0,open24=side24?windowed(stroke,.144,.328,.54,.79):0;
      const cock=smash?windowed(stroke,0,.233,.233,.46):0,
        drop=smash?windowed(stroke,.235,.504,.521,.738):0,
        spring=smash?windowed(stroke,.525,.716,.732,1):0,
        lag=smash?windowed(stroke,.349,.566,.611,.935):0;
      shot=smash?0:windowed(stroke,0,.21,.227,.96);
      const rest=(air||surf?0:1-run)*(1-Math.max(shot,windowed(stroke,0,.135,.8,1)));
      const cast=windowed(special,.01,.31,.693,.996),pluck=windowed(special,.41,.61,.75,.9);
      const idle=rest*(1-cast),blink=windowed(T0,1.28,1.4,1.5,1.61)+windowed(T0,6.21,6.32,6.36,6.5);
      const doze=cue?0:idle*windowed(T0,1.52,2.53,2.78,3.01);
      const snap=cue?0:idle*windowed(T0,2.79,3.02,3.045,3.37);
      const tilt=cue?0:idle*windowed(T0,4.03,4.48,5.63,6.27);
      const c=cue==='wave'?T0:T0-5.83;
      const hi=(cue==='wave'?1:cue?0:.82)*idle*windowed(c,.18,.57,1.55,2.11);
      const hello=sin(14*c+.41)*hi;
      const glee=cue==='cheer'?windowed(T0,.22,.56,1.61,2.17):0;
      const skip=glee*(.5+.5*sin(T0*10+1));
      const dip=Math.max(landing,doze*.8,glee*(1-skip),.473*drop*(1-.68*run)*(air?0:1));
      const up=air?clamp(.5+vertical*.056):0,down=air?1-up:0;
      const wob=sin(T0*PI*.75),breath=cos(T0*PI);
      const slash=smash?drop:0;
      let mood=emote;
      if(mood==='auto')mood=cast>.5||glee>.3?'stars':hi>.64?'wink':tilt>.4||down>.68?'curious':shot>.17||run>.6?'focus':snap>.15||jet?'joy':'ready';
      const joy=mood==='joy',squint=mood==='wink',alert=mood==='curious',fierce=mood==='focus',stars=mood==='stars';
      // Wrinkling the fabric tilts the stitches and gently sinks the button holes.
      peepers.forEach((eye,j)=>{
        const s=j?1:-1,k=squint&&s<0?.52:joy?.25:alert&&s>0?.24:0;
        let press=clamp(k+(emote==='auto'?.47*doze+.33*blink:0));
        eye.scale.set(1-.085*press,1-press,1-.14*press);
        eye.rotation.z=s*(fierce?.18:joy?-.1:squint?.065:alert?-.066:0);
        eye.position.z=point(s*.157,.01-.014*s,0)[2]-.018*press;
        glowEyes[j].visible=stars;
        glowEyes[j].scale.setScalar((1+.103*sin(11*t+j))*(1+cast*.32))
      });
      base.position.y=.455-.061*dip+.126*skip+.04*cock+.032*spring+run*(.018*step**2+.01)-(surf?.061:0);
      const fold=.078+.035*breath*idle+.127*run+.231*doze+.245*dip+.114*down+.164*jet;
      torso.rotation.set(-fold+.103*cast+.108*shot-.171*slash+.195*cock+.156*sweep24-.137*wind24+.061*spring+.098*glee,-.191*side+.14*tilt+.056*idle*wob-.151*hi+slash*.308-.403*cock+.072*spring-.078*shot+.634*sweep24-.199*wind24,
                          -.051+.121*cock-.13*lag+.052*wind24+.275*sweep24+.066*wob*idle+.126*side-.179*hi+.119*tilt+.052*down+.11*glee*sin(T0*9));
      head.position.set(.021+.034*idle*wob,.771-.027*doze+.012*breath*idle-.028*dip+.017*cast,-.035-.025*doze-.018*down);
      head.rotation.set(.084+.061*idle*breath-.355*doze+.27*snap+.086*run+.102*run*sin(phase*2-.7)+.195*up-.077*down+.179*jet+.189*cast+.163*skip+.054*shot+.178*lag-.101*cock-.073*spring,
        -.101-.14*idle*wob+.234*side+.57*tilt-.122*hi+.15*hello-.194*cast+.267*cock-.213*drop-.516*sweep24+.27*wind24,
        -.104-.058*idle*breath+.491*tilt-.288*doze+.175*snap-.155*side+.258*hi+.143*skip+.09*down-.07*hello-.213*cast+.109*lag-.052*cock);
      if(surf){
        torso.rotation.set(-.244+.068*breath,-.267,.107*sin(4*t));
        head.rotation.set(.204,.292,-.066*sin(4*t+.43));
      }
      for(let [s,tail] of tails){
        if(bear)tail.rotation.set(.052+.067*sin(2*PI*T0+s)+.062*run,.16*s+.08*run*sin(phase-.8),s*(.09+.16*cast+.15*skip));
        else tail.rotation.set(.086+.47*lag-.293*spring+.473*run+.141*sin(2*PI*T0+s)+.31*jet+.102*side,
          -.081*s+.087*run*sin(phase-.8),s*(.17+.085*breath+.152*run*sin(2*phase+.24*s)+.2*up+.29*skip+.41*cast)-.108*hello+.12*wob);
      }
      for(let {s,hip,knee,foot} of legs){
        let h=.166+s*.096+.65*dip,k=-.322-1.01*dip,toe=.002,open=.126;
        h=lerp(h,.12+.82*s*step+.64*Math.max(0,s*through),run);
        k=lerp(k,-.221-1.21*Math.max(0,s*through)-.203*Math.max(0,-s*step),run);
        toe=lerp(toe,-.164+.32*step*s-.325*Math.max(0,s*through),run);
        h+=skip*(s===1?.727:-.25);k-=.856*skip;toe-=.721*skip;
        if(air){
          h=.23+s*(.21+.585*up);
          k=-.37-up*(s===1?.42:1.16);
          toe=-.327+(s===1?.37:-.71)*up;
          open=.143+.112*down
        }
        if(surf){h=s===1?-.374:.93;k=s===1?-.44:-.537;toe=0;open=.13}
        hip.rotation.set(h,0,s*open);knee.rotation.x=k;
        foot.rotation.set(toe-h-k,surf?(s===1?-.656:.12):-s*.134,-s*open)
      }
      for(let [i,{s,shoulder,elbow,hand}] of arms.entries()){
        let armed=i===1&&idx>=0;
        let angle=lerp(-.016+.076*breath-.114*doze,-.483-.993*step*s,run),
            spread=.326+.05*wob+.062*s*through*run+.062*run,
            bend=lerp(.209+.081*s,.875-.33*step*s,run),
            twist=0,flop=-.171-.19*run*through*s;
        if(air||surf){
          angle=surf?.24*s:-.421+.49*up*s;
          spread=surf?1.1+.22*breath:.74+.31*jet+.599*down;
          bend=.29+.11*s;twist=.185*down;flop=.192+.12*s
        }
        if(s===-1){
          angle=lerp(angle,.245,hi);spread=lerp(spread,1.49,hi)+.078*hello;
          bend=lerp(bend,-.018,hi);twist=hi*.844+.374*hello;
          flop+=hi*.172+.522*hello
        }
        spread=lerp(spread,1.84+.144*s+.173*skip,glee);
        twist+=glee*(.51+.203*sin(13*T0+.33*s));bend+=.217*glee;
        if(armed){
          angle=.15+.27*shot+.066*run;
          spread=.56+.078*run;bend=1.31+.18*shot;twist=0;
          if(idx===12){
           angle=.133+.144*cock+.694*drop+.156*spring;
           if(side24)angle=.133-.241*wind24+.707*sweep24+.125*open24;
           spread=1.193+.583*cock-.44*drop-.099*spring;
           bend=.974-.146*cock-.08*drop-.097*spring;
           if(side24){spread=1.193+.093*wind24-.715*sweep24+.072*open24;bend=.974-.316*open24+.056*sweep24}
          }
        }
        if(s===-1){angle+=.453*cock-.729*drop;spread+=.624*lag+.32*cock;bend+=.247*spring}
        angle=lerp(angle,.17-.31*pluck,cast);
        spread=lerp(spread,1.62+.351*pluck,cast);
        bend=lerp(bend,.51+.24*s*sin(T0*12),cast);
        twist=lerp(twist,.33+.243*pluck,cast);
        shoulder.rotation.set(angle,0,s*spread,'ZXY');elbow.rotation.set(bend,0,s*twist,'ZXY');
        hand.rotation.set(flop,0,s*.166*sin(4.4*T0)+hello*.264);
        if(armed){
          hand.quaternion.copy(torso.quaternion).multiply(shoulder.quaternion).multiply(elbow.quaternion).invert();
          aim.set(idx===12?-.25+.531*cock-1.38*drop+.061*run*drop-.832*spring:.216*shot-.017,
            idx===12?-.196*cock+.062*drop:0,idx===12?-.624-.246*cock+.565*drop+.248*spring:-.06+.04*breath);
          if(side24)aim.set(-.25-.247*wind24-.803*open24-.315*sweep24,
            -.773*wind24+1.34*sweep24,-.624-.351*wind24+.615*sweep24+.195*open24);
          hand.quaternion.multiply(tempQ.setFromEuler(aim))
        }
      }
      for(let [s,bar,shoulder,elbow,hand] of strings){
        bar.visible=cast>.045;
        if(bar.visible){
          bar.position.set(0,-.038,-.073);
          bar.scale.setScalar(cast);
          bar.quaternion.copy(torso.quaternion).multiply(shoulder.quaternion).multiply(elbow.quaternion).multiply(hand.quaternion).invert();
          aim.set(.12+.133*s*pluck,.62*s*sin(12*special),s*.336*sin(16*special));
          bar.quaternion.multiply(tempQ.setFromEuler(aim))
        }
      }
      for(let [s,plume] of jets){
        plume.visible=!!jet;plume.rotation.set(-.586,0,s*.25);plume.scale.y=1.37+.31*sin(31*t+s)
      }
      loadout.groups.forEach((g,i)=>g.visible=i===idx&&cast<.245);
      if(idx===7)loadout.rotor.rotation.z=t*(4+shot*3);
      if(idx===9){loadout.ball.rotation.z=t*4;loadout.ball.position.z=-.643-.086*shot}
      loadout.act?.(t,idx,shot);
      muzzle.position.set(0,.086,(loadout.tips[idx]??-.25)-(idx===9?.086*shot:0))
    };
    root.userData.pose(0);finish(root);dyeKit(root,dye);return root
  }

  // Kage • a pocket action figure with a jointed cowl and wraparound eyes.
  function buildKage(skin=0){
    const fox=skin===2, jade=skin===1, tint=fox?0xfb5826:jade?0x00ba95:0xe63845, black=0x101326, seam=0x08091b,
      cloth=fox?0x381e50:jade?0x123743:0x20233c, pad=fox?0x622755:jade?0x176057:0x31395a, edge=fox?0xffc28c:jade?0x47998d:0x566381,
      gold=0xffbc43, brass=0xb05a28, silk=fox?0x9a2541:jade?0x064c51:0x911f37, glint=fox?0x7cffe3:jade?0x8ffff1:0xffe087,
      wrap=fox?0xffedc7:jade?0xd9efcc:0x959aba, tan=0xffb579, night=0x18192c, shadow=0x2c273c;
    const root=bone(),waist=bone(root,0,.546),torso=bone(waist,0,.022),head=bone(torso,0,.782),
      eyes=bone(head),limbs=[],jets=[],ribbons=[],knots=[];
    root.userData.status={empty:false};
    activeDye={tint,map:{}};
    // Curved bands seat the hood, mask, and expression insert on one head.
    function strip(parent,n,m,point,c,lo=-PI,hi=PI){
      const positions=[],uv=[],ix=[];
      for(let v=0;v<=m;v++)for(let u=0;u<=n;u++){
        const theta=lo+(hi-lo)*u/n,yy=v/m,[x,y,z]=point(theta,yy);
        positions.push(x,y,z);uv.push(1-u/n,yy);
        if(v&&u){
          const j=v*(n+1)+u;
          ix.push(j-n-2,j-1,j,j-n-2,j,j-n-1)
        }
      }
      const geo=new T.BufferGeometry();
      geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));
      geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(ix);geo.computeVertexNormals();
      if(c instanceof T.Material)parent.add(new T.Mesh(geo,c));else put(parent,geo,c,0,0,0)
    }
    function crown(a,y,extra){
      const r=Math.sqrt(Math.max(.001,1-(y/.38)**2));
      return [(.419*r+extra)*sin(a),y,-(.394*r+extra)*cos(a)]
    }
    function band(y,height,extra,color,curve=()=>0){
      strip(head,56,6,(a,v)=>crown(a,y+curve(a)+height*(v-.5),extra-.014+Math.min(1,Math.min(v,1-v)*7)*.014),color)
    }
    function crest(g,x,y,z,r,front=true,rot=0){
      const side=front?-1:1;
      cyl(g,x,y,z,r,r,.024,black,'z',false,24);
      hoop(g,x,y,z+.012*side,.922*r,.102*r,gold);
      for(let j=0;j<4;j++){
        const a=j*H+rot;
        rod(g,[x+.14*r*cos(a-.34),y+.14*r*sin(a-.34),z+.016*side],[x+.81*r*cos(a+.23),y+.81*r*sin(a+.23),z+.016*side],.263*r,jade?glint:gold,.002,false,5)
      }
      cyl(g,x,y,z+.026*side,r*.27,r*.27,.017,brass,'z');
      cyl(g,x,y,z+.036*side,r*.16,r*.16,.013,tint,'z',true)
    }
    ell(head,0,0,0,.419,.38,.394,cloth,0,0,0,false,44);
    // Hand-drawn pupils and eyelids on a genuine convex surface, never billboards.
    const canvas=document.createElement('canvas');canvas.width=640;canvas.height=216;
    const cx=canvas.getContext('2d'),map=new T.CanvasTexture(canvas);
    map.colorSpace=T.SRGBColorSpace;map.minFilter=T.LinearFilter;map.generateMipmaps=false;
    const eyeMat=new T.MeshBasicMaterial({map}),eyeSpan=.96;
    const crease=a=>.026*Math.cos(4*a)-.026;
    const y0=a=>-.101+.045*Math.exp(-23*a*a)+.022*(1-Math.cos(2*a));
    const y1=a=>.105-crease(a)*.39;
    strip(eyes,40,11,(a,v)=>crown(a,y0(a)+(y1(a)-y0(a))*v,.014),eyeMat,-eyeSpan,eyeSpan);
    const faceShade=cx.createLinearGradient(0,0,0,216);
    for(let [n,c] of [[0,'#d68053'],[.18,'#ffbd80'],[.56,'#ffcb8d'],[.92,'#ffad7b'],[1,'#9e5146']])faceShade.addColorStop(n,c);
    let last='';
    function expression(mood,blink,dx,dy){
      const closed=Math.round(blink*9),aim=Math.round(dx*12),lift=Math.round(dy*8);
      const key=[mood,closed,aim,lift].join(':');if(key===last)return;last=key;
      const dark='#160f25';
      cx.fillStyle=faceShade;cx.fillRect(0,0,640,216);
      cx.lineCap=cx.lineJoin='round';
      function oval(x,y,w,h,c){cx.fillStyle=c;cx.beginPath();cx.ellipse(x,y,w,h,0,0,PI*2);cx.fill()}
      function line(x,y,u,v,w,c){
        cx.strokeStyle=c;cx.lineWidth=w;cx.beginPath();cx.moveTo(x,y);cx.lineTo(u,v);cx.stroke()
      }
      for(let s of [-1,1]){
        cx.save();cx.translate(320+s*119,108);cx.scale(s,1);
        const wink=mood==='wink'&&s===1,happy=mood==='joy'||wink,curious=mood==='curious',fierce=mood==='focus';
        line(68,37,83,53,8,'#cb5e51');line(86,32,101,48,8,'#cb5e51');
        if(s===1)line(102,-62,88,-15,10,'#d57758');
        cx.save();
        cx.translate(0,5);
        if(happy){
          cx.strokeStyle=dark;cx.lineWidth=20;
          cx.beginPath();cx.moveTo(-46,11);cx.bezierCurveTo(-26,-33,20,-35,48,2);cx.stroke();
        }else{
          cx.scale(1,1-closed*.096);
          oval(0,1,60,64,dark);
          oval(1,4,51,56,'#ffffed');
          const x=-.1+s*aim-5,y=3+lift;
          oval(x,y,39,53,dark);
          oval(x,y+2,32,46,fox?'#89ffca':jade?'#1cfff1':'#fc9e25');
          oval(x,y-8,28,39,dark);
          if(mood==='stars'){
            cx.fillStyle='#fff499';cx.beginPath();
            for(let k=0;k<8;k++){let a=k*PI/4,r=k%2?11:33;cx[k?'lineTo':'moveTo'](x+sin(a)*r,y+cos(a)*r)}
            cx.closePath();cx.fill()
          }else{
            oval(x-s*11,y-20,12,13,'white');oval(x+s*14,y+20,5,6,'#fff9b5')
          }
          const cap=fierce?9:-25;
          if(!curious&&mood!=='stars'){
            cx.beginPath();cx.moveTo(-76,cap);cx.lineTo(63,-56);cx.lineTo(72,-88);cx.lineTo(-77,-88);cx.fillStyle=faceShade;cx.fill();
            line(-57,cap-5,58,-52,11,dark)
          }
        }
        cx.restore();
        const slant=fierce?31:curious?s*19:happy?3:15;
        cx.lineWidth=fierce?21:17;cx.strokeStyle=dark;cx.beginPath();
        cx.moveTo(-58,-59+slant);cx.quadraticCurveTo(8,-76-(curious?s*12:0),54,-69-slant*.5);cx.stroke();
        cx.lineWidth=8;cx.lineTo(72,-66-slant*.4);cx.stroke();
        cx.restore();
      }
      map.needsUpdate=true
    }
    for(let s of [-1,1]){
      const rail=bone(head);
      for(let j=0;j<6;j++){
        const from=.95*s,lo=y0(from),hi=y1(from),a=lo+(hi-lo)*j/6,b=lo+(hi-lo)*(j+1)/6;
        rod(rail,crown(from,a,.018),crown(from,b,.018),.022,black)
      }
    }
    // Padded seams below the eyes and two overlapping folds over the mouth.
    band(-.018,.027,.023,seam,a=>y0(a)-.001);
    band(-.039,.052,.022,pad,a=>y0(a));
    band(-.179,.028,.014,black,a=>.046*sin(a+.45));
    band(-.224,.023,.015,pad,a=>-.057*sin(a+.63));
    band(.133,.068,.023,black,a=>-.35*crease(a));
    band(.19,.112,.024,tint,a=>-.022*cos(a)+.008*sin(a*2));
    band(.235,.017,.026,silk,a=>-.022*cos(a)+.008*sin(a*2));
    const tail=[];
    if(!fox)crest(head,0,.18,-.374,.081,true,.31);
    else {
      // Foxfire. A lacquered half-mask curved around the brow, above the eyes.
      // Keep the eye opening clear under every hand sign and expression.
      const ivory=0xfff8df,rouge=0xe43726;
      const mask=bone(head,0,.304,-.321);mask.rotation.x=.34;
      const plate=(xy,z,w,c,r=.004)=>applique(mask,xy,0,0,z,w,c,0,0,0,r,1.04);
      const rim=[[0,-.15],[.076,-.113],[.201,-.091],[.27,-.058],[.317,.005],[.279,.028],[.31,.141],[.294,.307],[.276,.312],[.104,.146],[0,.163]];
      const closed=[...rim,...rim.slice(1,-1).reverse().map(([x,y])=>[-x,y])];
      plate(closed,.02,.067,0x762445,.01);
      plate(closed,-.018,.038,ivory,.01);
      for(const side of [-1,1]){
        const mark=(xy,c,z=-.049,r=.002)=>plate(xy.map(([x,y])=>[x*side,y]),z,.009,c,r);
        mark([[.148,.125],[.273,.267],[.259,.074],[.207,.112]],rouge);
        mark([[.193,.136],[.259,.221],[.239,.128]],gold,-.057);
        mark([[.053,-.009],[.127,.069],[.202,.081],[.135,.045]],rouge);
        mark([[.039,-.035],[.118,-.045],[.161,-.028],[.217,.022],[.198,.008],[.12,.016]],black);
        mark([[.102,-.008],[.136,.003],[.128,-.025],[.108,-.028]],gold,-.056);
        mark([[.155,-.071],[.232,-.018],[.288,-.009],[.241,-.042]],rouge);
        mark([[.178,-.084],[.252,-.053],[.224,-.076]],rouge);
        rod(head,crown(side*1.11,.178,.037),crown(side*1.11,.047,.036),.012,gold);
        const bead=crown(side*1.11,.05,.061);
        ell(head,...bead,.035,.036,.035,tint);
        ell(head,bead[0],-.017,bead[2],.042,.04,.04,gold);
        for(let i=-1;i<=1;i++)rod(head,[bead[0]+i*.012,-.05,bead[2]],[bead[0]+i*.029,-.142+.019*i,bead[2]+.009],.009,tint,.015)
      }
      plate([[0,.134],[.035,.08],[0,.004],[-.035,.08]],-.05,.009,rouge);
      plate([[0,.102],[.013,.074],[0,.037],[-.013,.074]],-.058,.008,gold,.0015);
      ell(mask,0,-.092,-.053,.063,.043,.041,ivory,0,0,0,false,20);
      ell(mask,0,-.096,-.088,.034,.02,.017,black);
      for(let s of [-1,1]){
        // Inlaid markings visible on the back of the ears, too.
        plate([[.161*s,.134],[.272*s,.25],[.259*s,.076]],.064,.016,rouge);
        plate([[.204*s,.11],[.267*s,.19],[.241*s,.099]],.074,.009,gold,.002)
      }
    }
    for(let s of [-1,1]){
      const a=s*.84;
      for(let k=0;k<2;k++){
        const q=a+s*k*.089;
        rod(head,crown(q,.159,.032),crown(q+.04,.206,.032),.008,gold)
      }
      for(let y of [-.03,.027]){
        let [x,b,z]=crown(s*1.36,y,.003);
        cyl(head,x,b,z,.021,.021,.015,edge,'x',false,8)
      }
    }
    if(jade){
      // Ceremonial kabuto, layered nape guards and tall gilded crescent.
      strip(head,48,10,(a,v)=>{const y=.194+v*.196;const rad=Math.sqrt(Math.max(.003,1-((y-.03)/.365)**2));return [.459*rad*sin(a),y,-.443*rad*cos(a)]},black);
      band(.234,.037,.064,gold);
      for(let j=0;j<3;j++){
        const y=.104-j*.122;
        strip(head,36,4,(a,v)=>[sin(a)*(.463-j*.02-.031*v),y+.142*v-.20,-cos(a)*(.438-j*.017-.032*v)],j%2?cloth:pad,1,PI*2-1);
        strip(head,36,2,(a,v)=>[sin(a)*(.465-j*.02-.005*v),y+.022*v-.20,-cos(a)*(.44-j*.017-.007*v)],gold,1,PI*2-1)
      }
      for(let s of [-1,1]){
        const path=[[0,.195,-.398],[s*.131,.217,-.41],[s*.255,.296,-.383],[s*.349,.42,-.34],[s*.411,.556,-.291]];
        const thickness=[.047,.06,.05,.034,.003];
        for(let j=0;j<4;j++)rod(head,path[j],path[j+1],thickness[j],gold,thickness[j+1],false,8);
        for(let j=1;j<4;j++)ell(head,...path[j],thickness[j],thickness[j],thickness[j],gold);
        
      }
      crest(head,0,.223,-.446,.089,true,.16);
      cyl(head,0,.39,0,.052,.075,.044,gold);
      box(head,0,.409,0,.064,.029,.063,.008,tint)
    }else{
      // A tied headband, deliberately asymmetric to read from behind.
      ell(head,-.049,.204,.349,.083,.058,.061,silk);
      ell(head,.047,.205,.349,.086,.059,.059,tint);
      box(head,0,.206,.366,.075,.129,.104,.034,tint,0,0,.208);
      for(let s of [-1,1]){
        let rootBand=bone(head,s*.03,.192,.377),end=bone(rootBand,0,0,.128);knots.push({s,rootBand,end});
        box(rootBand,0,0,.063,.071,.032,.144,.013,tint);
        box(end,0,0,.057,.074,.032,.131,.013,tint);
        box(end,0,0,.089,.077,.036,.016,.006,gold)
      }
    }
    // Crossover jacket, red obi and a small tool roll on the right hip.
    box(waist,0,0,0,.422,.19,.292,.074,black);
    box(torso,0,.198,0,.454,.363,.326,.09,cloth);
    box(torso,0,.18,-.084,.429,.264,.185,.078,pad);
    box(torso,0,.242,-.166,.206,.172,.033,.016,black);
    for(let s of [-1,1]){
      box(torso,s*.067,.235,-.19,.088,.313,.044,.019,cloth,-.03,0,-s*.678);
      box(torso,s*.089,.246,-.207,.021,.29,.018,.006,jade?gold:edge,0,0,-s*.678);
      box(torso,s*.183,.205,.043,.064,.27,.299,.029,black);
    }
    box(torso,0,.185,-.205,.085,.43,.032,.015,black,0,0,-.807);
    for(let j=-1;j<=1;j++){
      let z=-.229;
      box(torso,.109+j*.027,.288+j*.027,z,.052,.014,.017,.005,gold,0,0,.79)
    }
    box(torso,0,.037,0,.479,.114,.387,.042,silk);
    box(torso,0,.045,0,.487,.077,.391,.031,tint,0,0,-.02);
    box(torso,-.157,.044,-.163,.139,.128,.096,.025,black);
    box(torso,-.157,.068,-.207,.138,.06,.021,.009,shadow);
    cyl(torso,-.157,.048,-.226,.019,.019,.017,gold,'z');
    crest(torso,.013,.046,-.217,.076);
    if(jade){
      for(let j=0;j<3;j++){
        box(torso,0,.133+.069*j,-.197,.357+.025*j,.066,.075,.022,j===1?tint:cloth);
        box(torso,0,.109+.069*j,-.237,.323+.024*j,.012,.012,.005,gold);
        for(let s of [-1,1])cyl(torso,s*.116,.142+.069*j,-.24,.011,.011,.01,gold,'z',false,8)
      }
      box(torso,0,.247,-.257,.096,.096,.025,.011,gold,0,0,.785);
      box(torso,0,.247,-.269,.071,.071,.022,.01,tint,0,0,.785)
    }
    if(fox){
      for(let s of [-1,1]){
        box(torso,.104*s,.228,-.232,.036,.255,.024,.011,wrap,.067,0,-s*.666);
        box(torso,.084*s,.232,-.235,.016,.261,.026,.006,gold,.067,0,-s*.666)
      }
      // Bell on the crossed lapels and a three-jointed ivory-tipped brush.
      ell(torso,0,.181,-.258,.06,.06,.048,gold);
      hoop(torso,0,.177,-.258,.054,.008,brass,'y');
      cyl(torso,0,.17,-.305,.012,.012,.009,black,'z');
      let parent=bone(waist,.042,.01,.14);
      const lengths=[.167,.163,.13,.105],radius=[.034,.087,.103,.068,.005];
      for(let i=0;i<4;i++){
        let seg=bone(parent,0,0,i?lengths[i-1]:0);tail.push(seg);
        let c=i>=2?wrap:tint;
        rod(seg,[0,0,0],[0,0,lengths[i]],radius[i],c,radius[i+1],false,14);
        if(i)ell(seg,0,0,0,radius[i],radius[i],.046,c,0,0,0,false,14);
        parent=seg
      }
    }
    // Scabbard is permanent, the grip is withdrawn as the foam katana equips.
    const saya=bone(torso,0,.168,.29),handle=bone(saya,0,.407);
    saya.rotation.z=jade?-1.04:-.859;
    cyl(saya,0,-.041,0,.056,.045,.896,night,'y',false,12);
    for(let k of [-.477,-.435,.335,.39])cyl(saya,0,k,0,.061,.061,.022,gold);
    for(let j=0;j<4;j++)cyl(saya,0,-.235+.078*j,0,.057,.057,.037,tint);
    cyl(handle,0,.009,0,.104,.104,.034,gold,'y',false,8);
    cyl(handle,0,.126,0,.036,.039,.227,black);
    for(let j=0;j<4;j++){
      for(let s of [-1,1])rod(handle,[s*.03,.033+j*.051,.021],[-s*.031,.077+j*.051,.02],.008,tint);
      cyl(handle,0,.044+j*.052,0,.039,.039,.012,jade?glint:edge)
    }
    cyl(handle,0,.242,0,.046,.045,.035,gold);
    // Miniature back jets and axis screws on the full-action shoulders.
    box(torso,0,.197,.169,.415,.248,.113,.037,pad);
    box(torso,0,.215,.208,.388,.202,.092,.033,black);
    for(let s of [-1,1]){
      cyl(torso,s*.161,.167,.191,.082,.076,.223,cloth);
      cyl(torso,s*.161,.204,.191,.084,.085,.037,tint);
      cyl(torso,s*.161,.109,.191,.086,.086,.032,gold);
      cyl(torso,s*.161,.073,.191,.059,.075,.054,black);
      cyl(torso,s*.161,.044,.191,.057,.062,.012,glint,'y',true);
      const jet=bone(torso,s*.161,.039,.191);jets.push(jet);
      jet.rotation.set(-.947,0,s*.48);
      cyl(jet,0,-.185,0,.061,.003,.376,jade?0x04d8a9:0xff553a,'y',true);
      cyl(jet,0,-.079,0,.066,.01,.184,glint,'y',true);
      for(let j=0;j<3;j++)ell(jet,s*.057,-.202-j*.074,.02*j,.017,.043,.017,glint,0,0,0,true,8);
      const hip=bone(waist,s*.128,-.012),knee=bone(hip,0,-.209),foot=bone(knee,0,-.188);
      cyl(hip,0,-.093,0,.104,.083,.207,cloth);
      ell(hip,0,-.103,.004,.118,.149,.12,cloth,0,0,0,false,16);
      cyl(hip,0,-.142,0,.117,.11,.044,black);
      if(s===1){
        box(hip,.104,-.121,0,.067,.091,.156,.024,brass);
        box(hip,.116,-.11,0,.072,.088,.148,.02,black);
        for(let j of [-1,1]){
          rod(hip,[.118,-.153,j*.038],[.138,-.041,j*.038],.016,edge);
          hoop(hip,.138,-.035,j*.038,.024,.008,gold,'x')
        }
      }
      ell(knee,0,0,0,.102,.098,.092,black);
      cyl(knee,s*.098,0,0,.047,.047,.022,pad,'x');
      cyl(knee,s*.113,0,0,.024,.024,.011,gold,'x',false,8);
      box(knee,0,.007,-.087,.143,.13,.069,.032,pad,0,0,s*.08);
      box(knee,0,.004,-.121,.066,.067,.019,.009,jade?gold:cloth,0,0,.785);
      cyl(knee,0,-.117,0,.091,.083,.171,black);
      for(let j=0;j<3;j++){
        cyl(knee,0,-.069-.034*j,0,.098-.003*j,.096-.003*j,.032,jade?cloth:wrap)
      }
      box(knee,0,-.101,-.091,.063,.102,.027,.012,cloth);
      box(knee,0,-.102,-.105,.017,.066,.015,.006,gold);
      cyl(knee,0,-.152,0,.098,.094,.025,tint);
      box(foot,0,-.042,-.033,.229,.147,.289,.051,black);
      box(foot,0,-.095,-.047,.24,.064,.351,.025,night);
      box(foot,0,-.073,-.046,.239,.026,.352,.012,jade?gold:edge);
      box(foot,0,-.015,.096,.173,.071,.039,.019,tint);
      box(foot,-s*.066,-.024,-.162,.088,.105,.146,.038,pad);
      box(foot,s*.046,-.026,-.162,.128,.1,.137,.037,cloth);
      box(foot,0,.01,-.099,.222,.032,.046,.015,tint,-.337,0,s*.033);
      box(foot,0,.031,-.085,.066,.012,.039,.005,gold,-.35,0,s*.033);
      for(let j=0;j<3;j++)box(foot,0,-.125,.048-.094*j,.193,.013,.044,.006,edge);
      const arm=bone(torso,s*.269,.30),elbow=bone(arm,0,-.207),hand=bone(elbow,0,-.211),
        fingers=bone(hand),sign=bone(hand);
      ell(arm,0,-.027,0,.126,.117,.127,pad);
      cyl(arm,0,-.138,0,.106,.082,.16,cloth);
      cyl(arm,0,-.139,0,.114,.109,.044,black);
      cyl(arm,0,-.115,0,.115,.116,.017,tint);
      ell(elbow,0,0,0,.089,.091,.092,black);
      cyl(elbow,s*.092,0,0,.04,.04,.027,edge,'x',false,10);
      cyl(elbow,s*.108,0,0,.021,.021,.012,gold,'x',false,8);
      cyl(elbow,0,-.117,0,.098,.082,.162,cloth);
      for(let j=0;j<3;j++)cyl(elbow,0,-.074-.036*j,0,.1-.004*j,.095-.004*j,.033,wrap);
      cyl(elbow,0,-.171,0,.093,.096,.041,tint);
      box(elbow,s*.082,-.105,0,.052,.135,.135,.025,pad);
      box(elbow,s*.109,-.11,0,.021,.062,.061,.01,gold,.785);
      cyl(arm,s*.108,-.026,0,.089,.089,.038,black,'x',false,18);
      cyl(arm,s*.129,-.026,0,.061,.061,.015,gold,'x',false,12);
      cyl(arm,s*.139,-.026,0,.033,.033,.014,black,'x',false,8);
      if(jade){
        for(let j=0;j<3;j++){
          box(arm,s*(.066+j*.034),.048-.064*j,0,.215,.095,.315,.034,j===1?pad:cloth,0,0,-s*.175);
          box(arm,s*(.068+j*.034),.02-.064*j,0,.217,.019,.322,.008,gold,0,0,-s*.175);
          for(let k of [-1,1])cyl(arm,s*(.065+j*.034)+k*.046,.051-.064*j,-.157,.012,.012,.015,tint,'z')
        }
        for(let j=0;j<2;j++){
          box(hip,s*.027,-.027-j*.068,.004,.225,.091,.311,.021,j?pad:tint,0,0,s*.046);
          box(hip,s*.027,-.059-j*.068,.004,.226,.021,.316,.008,gold,0,0,s*.046)
        }
      }
      if(fox){
        for(let z of [-.016,.069]){
          const layer=bone(arm,0,-z,0);
          const pts=[[s*.008,.064],[s*.121,.075],[s*.214,.12],[s*.171,.018],[s*.134,-.004],[s*.035,-.024]];
          applique(layer,pts,0,0,0,.219,z<0?wrap:gold,0,0,0,.013);
          for(const j of [-1,0,1]){
            const step=bone(layer,s*(z<0?.201:.191),z<0?.085:.062,.063*j);step.rotation.z=-.403*s;
            cyl(step,0,0,0,.014,.014,.025,z<0?gold:silk,'x',false,8)
          }
          applique(layer,[[s*.088,.049],[s*.182,.091],[s*.138,.04]],0,0,-.122,.004,tint)
        }
        box(knee,0,.001,-.137,.048,.049,.014,.005,wrap,0,0,.785)
      }
      // Articulated seals and closed grips fit the same wrist socket.
      box(hand,0,-.023,.002,.165,.129,.145,.05,black);
      ell(hand,-s*.068,-.026,-.046,.051,.055,.049,pad);
      for(let j=-1;j<=1;j++)ell(fingers,j*.053,-.061,-.03,.038,.055,.055,cloth,0,0,0,false,10);
      for(let j of [-1,1]){
        ell(sign,s*(j*.032-.024),-.123,-.018,.032,.113,.034,pad,0,0,-j*.038);
        ell(sign,s*(j*.036-.024),-.196,-.018,.03,.047,.032,edge,0,0,-j*.023)
      }
      ell(sign,s*.066,-.066,-.027,.032,.047,.046,pad);
      box(hand,s*.077,-.023,0,.022,.089,.094,.01,cloth);
      limbs.push({s,hip,knee,foot,arm,elbow,hand,fingers,sign})
    }
    cyl(torso,0,.435,0,.196,.214,.162,black);
    cyl(torso,0,.404,0,.234,.223,.126,silk);
    hoop(torso,0,.426,0,.207,.049,tint,'y');
    hoop(torso,0,.389,0,.207,.031,tint,'y');
    ell(torso,-.169,.4,.149,.119,.087,.093,tint);
    for(let i=0;i<2;i++){
      let joint=bone(torso,-.178,.407,.163),chain=[];
      for(let k=0;k<(i?3:4);k++){
        const r=bone(joint,0,0,k?.16:0),w=i?.083:.125;chain.push(r);
        box(r,0,0,.078,w,.036,.188,.017,i?silk:tint);
        if(k===(i?2:3)){
          for(let m=0;m<2;m++)box(r,0,0,.081+m*.042,w+.004,.039,.019,.006,gold);
          box(r,-.025,0,.169,w*.48,.035,.071,.011,i?silk:tint)
        }
        joint=r
      }
      ribbons.push(chain)
    }
    activeDye=null;
    const right=limbs[1].hand,loadout=guns(right,2);
    const muzzle=root.userData.muzzle=bone(right);
    head.name='PilotHead';eyes.name='PilotEyes';
    const rot=new T.Euler(),q=new T.Quaternion(),sealWrist=new T.Quaternion();
    const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>clamp(x)**2*(3-2*clamp(x)),lerp=(a,b,f)=>a+(b-a)*f,
      gate=(v,a,b,c,d)=>ease((v-a)/(b-a))*(1-ease((v-c)/(d-c)));
    // A two-link solve keeps the wrists on a precise seal, grip or toss arc.
    const down=new V(0,-1,0),A=new V(),B=new V(),C=new V(),pole=new V(),reach=new V();
    function placeArm(l,x,y,z,wristX,wristY,wristZ,level=false,fan=0){
      const {arm,elbow,hand,s}=l;
      A.set(x,y,z).sub(arm.position);
      const length=Math.max(.087,Math.min(.417,A.length()));
      A.normalize();reach.copy(A).multiplyScalar(length);
      const bend=(.207*.207-.211*.211+length*length)/Math.max(.0001,2*length);
      pole.set(s*(.44+fan),-1,.29);
      pole.addScaledVector(A,-pole.dot(A)).normalize();
      B.copy(A).multiplyScalar(bend).addScaledVector(pole,Math.sqrt(Math.max(.000001,.207*.207-bend*bend)));
      C.copy(reach).sub(B).normalize();B.normalize();
      arm.quaternion.setFromUnitVectors(down,B);
      elbow.quaternion.copy(arm.quaternion).invert().multiply(q.setFromUnitVectors(down,C));
      // The bracer faces outward. Cancel bone rotation to keep the blade steady.
      hand.quaternion.copy(arm.quaternion).multiply(elbow.quaternion);
      if(level)hand.quaternion.premultiply(torso.quaternion);
      hand.quaternion.invert().multiply(sealWrist.setFromEuler(rot.set(wristX,wristY,wristZ,'YXZ')))
    }
    function curve(v,p){
      const z=((p%1+1)%1)*v.length,i=Math.floor(z),f=z-i;
      const a=v[(i+v.length-1)%v.length],b=v[i%v.length],c=v[(i+1)%v.length],d=v[(i+2)%v.length];
      return b+.5*f*((c-a)+f*((2*a-5*b+4*c-d)+f*(3*b-3*c+d-a)))
    }
    // Kage leads with the hips. Shoulder, grip and blade follow at slightly
    // different times. This also samples the pose when the Lab scrubs backwards.
    const cutFrame={},sample={},wristEuler=new T.Euler(),swivel=new T.Quaternion(),edgeQ=new T.Quaternion(),
     grip=new V(),bladePoint=new V(),anchor=limbs[1].arm.position;
    // On the return, draw across the chest and turn the wrist palm up.
    // A continuous angular curve drives the entire rig on the third cut.
    function return24(u){
      return 1-.424*ease(u/.24)-.38*ease((u-.24)/.309)-.196*ease((u-.549)/.451)
    }
    function pivot24(u){
      const wind=gate(u,0,.16,.16,.43),settle=gate(u,.65,.847,.847,1);
      return 2*PI*ease((u-.16)/.70)-.38*wind+.235*settle
    }
    function slice(raw,o,run,breath,basePitch,baseYaw,baseRoll,cut=0){
      if(cut===2){
        const wind=gate(raw,0,.165,.19,.35),open=gate(raw,.173,.305,.755,.963),
         end=gate(raw,.675,.829,.846,1),reach=gate(raw,.22,.47,.53,.809);
        o.lean=basePitch+.105*wind-.043*open+.096*end;
        o.turn=baseYaw-.63*wind+.26*open+.565*end;
        o.bank=baseRoll-.148*wind-.09*open+.226*end;
        o.x=.466+.045*wind+.164*open-.119*end;
        o.y=.115+.028*run-.018*breath+.138*wind+.079*open+.054*reach-.026*end;
        o.z=-.291+.195*wind+.197*open-.171*end;
        o.rx=-.724+.27*wind-.827*open-.47*end;
        o.ry=-.455-.668*wind-.866*open+.941*end;
        o.rz=-.222-.057*breath-.37*wind+.099*open+.126*end;
        return o
      }
      const u=cut===1?return24(raw):raw;
      const coil=gate(u,.0,.192,.192,.382),drive=gate(u,.185,.53,.598,.997),
        edgeCoil=gate(u,.01,.219,.219,.411),follow=gate(u,.225,.574,.637,.973),
        thrust=gate(u,.181,.384,.54,.86),reset=gate(u,.59,.766,.782,.988);
      o.lean=basePitch+.161*coil-.248*drive-.067*thrust;
      o.turn=baseYaw-.654*coil+1.087*drive+.041*thrust;
      o.bank=baseRoll-.119*coil+.185*drive-.084*reset;
      o.x=.466+.131*coil-.045*drive-.092*thrust+.084*reset;
      o.y=.115+.187*coil+.028*run-.018*breath+.087*thrust-.017*drive-.057*reset;
      o.z=-.291+.185*coil-.078*drive-.058*thrust-.029*reset;
      o.rx=-.724+.379*edgeCoil-.989*follow-(.582*thrust+.718*reset)*(1-follow);
      o.ry=-.455-.568*edgeCoil+1.788*follow+.083*thrust-.172*reset;
      o.rz=-.222-.057*breath-.426*edgeCoil+.412*follow+.058*thrust;
      if(cut===1){
        const tuck=gate(raw,0,.224,.238,.47),flick=gate(raw,.252,.532,.595,.982);
        o.lean+=.165*tuck-.143*flick;o.bank+=.074*tuck-.094*flick;
        o.turn+=.103*tuck-.151*flick;o.z-=.068*tuck;
        o.y+=.043*tuck+.083*flick;o.rx+=.135*tuck-.426*flick;
        o.ry-=.207*flick;o.rz-=.141*tuck+.24*flick
      }
      return o
    }
    // A tapered translucent ribbon between successive positions on the actual
    // cutting edge. One reused, indexed mesh for each skin. No trail at rest.
    const segments=16,edgeGeo=new T.BufferGeometry(),
      verts=new T.BufferAttribute(new Float32Array((segments+1)*9),3),
      shades=[],indices=[];
    for(let j=0;j<=segments;j++){
      const f=j/segments;
      shades.push(.026,.53,1,.01,.078,.84,1,.47*f, .87,1,1,.95*f);
      if(j)for(let r=0;r<2;r++){
        const n=(j-1)*3+r;indices.push(n,n+1,n+3,n+3,n+1,n+4)
      }
    }
    verts.setUsage(T.DynamicDrawUsage);
    edgeGeo.setIndex(indices);edgeGeo.setAttribute('position',verts);edgeGeo.setAttribute('color',new T.Float32BufferAttribute(shades,4));
    const trail=new T.Mesh(edgeGeo,new T.MeshBasicMaterial({transparent:true,side:T.DoubleSide,depthWrite:false,vertexColors:true}));
    trail.name='Katana edge';trail.visible=false;trail.frustumCulled=false;
    trail.material.forceSinglePass=true;waist.add(trail);
    const axis24=new V(0,1,0);
    function trailPose(u,run,breath,pitch,yaw,roll,cut){
      const full=cut===2;
      trail.visible=u>.218&&u<(full?.895:.776);
      if(!trail.visible)return;
      const to=Math.min(full?.79:.607,u),from=Math.max(.214,u-(full?.183:.214)),at=full?pivot24(u):0;
      trail.material.opacity=gate(u,.218,.338,full?.742:.57,full?.895:.776);
      for(let j=0;j<=segments;j++){
        const f=j/segments,v=lerp(from,to,f),p=slice(v,sample,run,breath,pitch,yaw,roll,cut);
        swivel.setFromEuler(wristEuler.set(p.lean,p.turn,p.bank,'YXZ'));
        edgeQ.setFromEuler(wristEuler.set(p.rx,p.ry,p.rz,'YXZ'));
        grip.set(p.x,p.y,p.z).sub(anchor).clampLength(.087,.417).add(anchor).applyQuaternion(swivel).add(torso.position);
        for(let k=0;k<3;k++){
          const r=.866-(k===0?.366:k===1?.058:0)*Math.sqrt(f);
          bladePoint.set(.009,r,-.062+.105*(r/.866)**3).applyQuaternion(edgeQ).add(grip);
          if(full)bladePoint.applyAxisAngle(axis24,pivot24(v)-at);
          verts.setXYZ(3*j+k,bladePoint.x,bladePoint.y,bladePoint.z)
        }
      }
      verts.needsUpdate=true
    }
    const upperLeg=[.787,.602,-.085,-.566,-.494,.02,.957,1.225],
      lowerLeg=[-.584,-1.164,-.672,-.884,-1.462,-1.895,-1.74,-1.08],
      toeOff=[.09,0,-.416,-1.085,-1.026,-.927,-.326,.073],
      strideHeight=[.47,.45,.533,.561];
    root.userData.swimRig={head,legs:typeof legs!=='undefined'?legs:limbs,arms:typeof arms!=='undefined'?arms:limbs};root.userData.pose=(t,walk=0,air=false,shot=0,idx=0,jet=false,surf=false,special=0,vertical=0,landing=0,emote='auto',cue='',travel,combo24=0)=>{
      idx=Math.max(-1,Math.min(12,idx|0));shot=clamp(shot);
      if(surf){jet=false;air=false;walk=0}
      const beat24=idx===10?combo24:0,at24=1-shot,stroke=beat24===1?return24(at24):at24,
        twirl=beat24===2?gate(at24,.15,.36,.714,.91):0,
        lock24=beat24===2?gate(at24,.71,.875,.883,1):0;
      const sword=idx===10,thrown=idx===11||idx===12,weapon=idx>=0,free=!weapon;
      const run=air?0:clamp(walk),idle=air||surf?0:1-run,fly=air?1:0,boost=jet?1:0,ride=surf?1:0;
      const loop=(t%8+8)%8,breath=sin(loop*PI),wave=cos(loop*PI*.5),
        phase=travel??t*14.35,step=phase/(2*PI),stride=sin(phase+.3),yawBeat=cos(phase-.2);
      const power=clamp(special),cloak=gate(power,.001,.115,.249,.455),lunge=gate(power,.22,.41,.781,1),
        drop=gate(power,.03,.181,.259,.434)+.68*gate(power,.84,.92,.94,1);
      const salute=cue==='wave'?gate(t,.07,.47,1.53,2.08):0,
        bow=cue==='wave'?gate(t,.472,.88,1.068,1.52):0,
        victory=cue==='cheer'?1:0,prep=victory*gate(t,.001,.237,.279,.436),
        spin=victory*ease((t-.28)/.735),hop=victory*clamp(1-((t-.685)/.385)**2),
        kick=victory*gate(t,.359,.58,.752,.981),smack=victory*gate(t,1.002,1.115,1.142,1.437),
        finishPose=victory*gate(t,1.118,1.475,1.858,2.305),calm=(cue?0:idle)*(1-gate(stroke,0,.13,.72,1))*(1-lunge);
      const guard=calm*gate(loop,1.41,1.95,2.63,3.096),
        seal=clamp(Math.max(salute,guard,cloak,finishPose)),
        glance=calm*(gate(loop,3.689,4.16,4.71,5.068)-.91*gate(loop,4.875,5.227,5.702,6.219)),
        perk=calm*gate(loop,6.412,6.665,6.954,7.374),
        slash=beat24===2?twirl+.41*lock24:sword?gate(stroke,.168,.483,.567,.968):0,load=sword?gate(stroke,0,.185,.192,.369):0,
        toss=thrown?gate(stroke,.25,.56,.619,.975):0,
        windup=thrown?gate(stroke,0,.26,.276,.507):0,
        recoil=weapon&&!thrown&&!sword?gate(stroke,0,.19,.21,.92):0;
      const launch=air?clamp(.5+.042*vertical):0,fall=fly-launch,
        squat=clamp(landing+drop+prep+smack+.27*guard+.127*salute+(beat24===2?.792*load+.62*lock24:.47*slash+.305*load)*(1-.7*run)*(1-fly));
      const blink=Math.max(...[.92,3.36,4.943,7.39].map(f=>clamp(1-15*Math.abs(f-loop))));
      const mood=emote==='auto'?(
        bow>.63?'joy':finishPose>.62?'stars':perk>.53?'wink':Math.abs(glance)>.55?'curious':
        (seal>.71||lunge>.1||squat>.6||shot>.12||run>.57||kick>.23)?'focus':'ready'):emote;
      expression(mood,mood==='ready'&&emote==='auto'?blink:0,glance+.41*stride*run,-launch+.45*fall);
      // Hip height follows the stance foot. The head counter-rotates when
      // sprinting so the eyes stay on the horizon during the long back-swing.
      const weight=lerp(.524,curve(strideHeight,2*step),run)-.097*squat-.047*ride+.154*hop+.052*lunge;
      waist.position.set((.041*load-.067*slash)*(1-run),weight+(.114+.071*run)*twirl*(1-fly)*(1-ride),.028*load-.066*slash);
      waist.rotation.set(0,spin*2*PI+(beat24===2?pivot24(at24):0),0);
      const basePitch=-.084+.022*breath*calm-.44*run-.236*fly-.16*boost-.178*ride-.168*squat-.322*bow-.071*seal-.66*lunge+.086*recoil-.16*toss+.091*windup;
      const baseYaw=.126*calm+.086*glance+.18*run*yawBeat+.08*launch-.066*seal-.126*ride+.267*kick-.43*windup+.487*toss;
      const baseRoll=.035*breath*calm+.061*run*stride-.104*ride-.172*kick+.056*glance-.071*windup+.133*toss;
      const swing=slice(sword?at24:0,cutFrame,run,breath,basePitch,baseYaw,baseRoll,beat24);
      torso.rotation.set(swing.lean,swing.turn,swing.bank,'YXZ');
      trailPose(sword?at24:0,run,breath,basePitch,baseYaw,baseRoll,beat24);
      head.rotation.set(.065+.034*breath*calm+.376*run+.329*launch+.034*fall+.154*boost+.162*ride-.19*bow+.48*lunge-.11*squat+.082*seal+.131*perk+.116*slash-.073*load+.06*toss,
        -.83*baseYaw+.387*glance-.066*seal-.119*finishPose+.46*load-.758*slash+.86*twirl-.21*lock24,
        .063*wave*calm-.167*glance+.156*perk+.099*launch+.039*run*stride-.075*finishPose+.093*load-.083*slash,'YXZ');
      for(const l of limbs){
        const {s,hip,knee,foot,arm,elbow,hand,fingers,sign}=l;
        const tLeg=step+(s===1?.5:0);
        let flex=.532+.916*squat;
        let h=lerp(flex*.48+.117*s,curve(upperLeg,tLeg),run),
          k=lerp(-flex,curve(lowerLeg,tLeg),run),
          toe=lerp(.007,curve(toeOff,tLeg),run),out=.207*(1-run)+.073*run+.139*squat,
          turn=-s*(.139-.065*run);
        if(air){
          h=s===1?.39+.842*launch:-.213+.669*fall;
          k=s===1?-.61-.706*launch:-.61-1.017*launch;
          toe=s===1?-.19+.269*launch:-.309-.72*launch;out=.131+.161*fall;
          if(jet){toe-=.123;k-=.154;h+=s*.15}
        }
        if(surf){
          h=s===1?1.031:-.303;k=-.721;toe=0;out=.085;turn=s===1?.21:-.566
        }
        if(sword&&!air&&!surf){
          const brace=(1-run)*(.64*load+slash);
          h-=s*.205*brace;k-=.031*brace;turn+=.253*brace;
          if(twirl){
            h=lerp(h,s>0?.895:-.264,twirl);
            k=lerp(k,s>0?-1.397:-.441,twirl);
            toe=lerp(toe,s>0?-.63:-.473,twirl);
            out=lerp(out,s>0?.26:.12,twirl)
          }
        }
        h=lerp(h,s===1?-.72:.481,lunge);k=lerp(k,s===1?-.742:-1.39,lunge);
        toe=lerp(toe,-.917,lunge);
        if(victory){
          if(s===1){h=lerp(h,.84,kick);out=lerp(out,.957,kick);k=lerp(k,-.196,kick);toe=lerp(toe,.35,kick)}
          else{h=lerp(h,.246,kick);k=lerp(k,-1.401,kick);toe=lerp(toe,-.905,kick)}
        }
        hip.rotation.set(h,0,s*out,'ZXY');
        knee.rotation.x=k;foot.rotation.set(toe-h-k,turn,-s*out*(1-.61*kick),'XYZ');
        const armed=s===1&&weapon;
        let x=s*(.384+.015*breath),y=.003-.034*s+.017*breath,z=-.103+.076*s,
          px=.49-.17*s,py=s*.186,pz=s*.152;
        x=lerp(x,s*(.437+.037*stride*s),run);
        y=lerp(y,s===1?.132+.063*stride:.197-.084*stride,run);z=lerp(z,.34-.031*stride*s,run);
        px=lerp(px,-1.193,run);
        if(air){
          x=s*(.486+.111*fall);y=.108+.159*fall+.102*boost;
          z=.223*s*launch+.086*boost;px=-z*2.7;pz=s*(.271+.722*fall);
        }
        if(surf){x=s*.611;y=.289+s*.09*breath;z=-s*.15;pz=s*1.317}
        x=lerp(x,s*.513,kick);y=lerp(y,.326+.144*s,kick);z=lerp(z,-s*.206,kick);pz=lerp(pz,s*1.277,kick);
        x=lerp(x,s*.494,lunge);y=lerp(y,s===1?.205:.302,lunge);z=lerp(z,.358,lunge);px=lerp(px,-1.227,lunge);
        if(armed){
          if(sword){
            x=swing.x;y=swing.y;z=swing.z;px=swing.rx;py=swing.ry;pz=swing.rz
          }else if(thrown){
            x=.48-.154*toss+.054*windup;y=.174+.323*windup+.125*toss-.024*breath;
            z=-.237+.195*windup-.15*toss;
            px=.26*windup-.79*toss;py=.232+.286*toss;pz=-.25*windup-.131
          }else{
            x=.416+.03*stride*run;y=.125+.09*run+.084*fly+.101*recoil;z=-.267+.081*recoil;
            px=.214*recoil-.024;py=.008;pz=-.074-.017*breath
          }
        }else{
          if(s===-1&&weapon){
            // Off hand guards the ribs on the draw, then opens behind the cut.
            const inGuard=load+.76*windup,fan=slash+.76*toss;
            x=lerp(lerp(x,-.292,inGuard),-.502,fan);
            y=lerp(lerp(y,.238,inGuard),.117,fan);
            z=lerp(lerp(z,-.346,inGuard),.207,fan);
            px+=.51*inGuard-.647*fan;pz-=.48*fan;
            x=lerp(x,-.569,twirl);y=lerp(y,.208,twirl);z=lerp(z,.16,twirl)
          }
          x=lerp(x,s===-1?-.057:.08,seal);y=lerp(y,s===-1?.269:.156,seal);
          z=lerp(z,s===-1?-.329:-.295,seal);
          px=lerp(px,s===-1?2.675:1.11,seal);py=lerp(py,s===-1?.191:.372,seal);pz=lerp(pz,s===-1?.054:-.095,seal)
        }
        sign.visible=seal>.565&&s===-1;fingers.visible=!sign.visible;
        if(s===1){
          // Wrap his fingers across the handle, thumb against the first knuckle.
          fingers.rotation.z=sword?H:0;
          if(sword)fingers.position.set(-.038,-.047,-.058);
          else fingers.position.set(0,0,0)
        }
        placeArm(l,x,y,z,px,py,pz,armed,s===1&&sword?.29:.02)
      }
      handle.visible=!sword;
      const rush=Math.max(lunge,run,.68*fly,.59*ride,kick,slash);
      tail.forEach((seg,j)=>{
        let q=t*3.6+.85*stride*run-j*.92-.59*slash;
        seg.rotation.set(j?.016-.12*j+.08*sin(q):.77-.428*rush,j?.025+.15*cos(q):.231+.123*cos(q),0)
      });
      ribbons.forEach((chain,i)=>chain.forEach((link,k)=>{
        const lead=k===0,ph=t*5.2+.95*stride*run-k*1.145+i*.74;
        const tug=sword?gate(stroke,.238+.046*k,.482+.055*k,.56+.05*k,.96+.012*k):0;
        link.rotation.set((lead?(i?.687:.362)-.178*rush+.342*lunge+.29*bow+.103*run:.054-.046*rush)+(.119+.045*rush)*sin(ph),
          (lead?(i?-.796:-1.085)+.367*rush:.132)+.082*cos(ph*.62)+(beat24===1?1:-1)*(tug+.75*twirl)*(lead?.66:.155)+load*(lead?.284:.053),lead?(i?.864:1.094)+.242*sin(ph*.5):-.1)
      }));
      knots.forEach(({s,rootBand,end},i)=>{
        rootBand.rotation.set(.79-.62*rush+.121*sin(6*t+i),s*(.77+.118*cos(3*t+i)),s*.26);
        end.rotation.set(.325-.226*rush+.238*cos(6*t+i),s*.109,0)
      });
      jets.forEach((j,i)=>{j.visible=!!jet;j.scale.y=.824+.19*sin(34*t+i*PI)});
      loadout.groups.forEach((g,i)=>g.visible=i===idx&&!(thrown&&stroke>.448&&stroke<.857));
      loadout.act?.(t,idx,shot);
      if(idx===7)loadout.rotor.rotation.z=t*(4+shot*3);
      if(idx===9){loadout.ball.rotation.z=t*4;loadout.ball.position.z=-.643-.086*shot}
      muzzle.position.set(0,.086,(loadout.tips[idx]??-.245)-(idx===9?.086*shot:0));
    };
    finish(root);dyeKit(root,tint);root.userData.pose(0);return root
  }

  function buildHero(index=0,skin=0){
    if(index===1)return buildRags(skin);
    if(index===2)return buildKage(skin);
    const pip=index===1,bram=index===2,astro=!pip&&!bram;
    const tint=pip?(skin?0xc063f5:0x13c7ad):bram?(skin?0x167abe:0x7742c7):(skin===2?0x10aecb:skin?0x2855cd:red);
    const trim=pip?(skin?0xffc741:0xff8412):bram?(skin?0xd8f7ff:sun):sun;
    const panel=bram?(skin?0x62e7ff:0xf34326):pip?(skin?0x622f8c:0x177d83):0x11285f;
    activeDye={tint,map:skin===2?{
      [red]:tint,[pearl]:tint,[white]:0xf3ffe9,[sun]:0xffa730,[navy]:0x0f4870,[darkred]:0x007788,
      [cyan]:0x79ffef,[orange]:0xf2542f,[steel]:0x458399
    }:astro&&!skin?{}:{
      [red]:tint,[darkred]:panel,[sun]:trim,[white]:bram?panel:pip?0xfff5dd:0xffdf86,
      [pearl]:bram?trim:pip?0xfffcf0:0x1a2d69,[orange]:pip?trim:0xff901a,
      [cyan]:skin?(pip?0xfeb1fa:bram?0x82f9ff:0xffed69):cyan
    }};
    const root=bone(),pelvis=bone(root,0,.515),body=bone(pelvis,0,.018),head=bone(body,0,.763,0),
      eyes=bone(head,0,-.026,-.404),legs=[],arms=[],jets=[],wings=[];
    let ears,tail,shock,display,fabric;const gloves=[];
    {
      display=astroHelmet(head,eyes,skin);
      if(skin===2){for(let s of [-1,1])wings.push(sharkFlipper(body,s))}
      else if(skin){
        // Solar Ace has a fluted helmet crest and fold-out gold thruster wings.
        for(let s of [-1,1]){
          rod(head,[s*.366,.077,-.016],[s*.484,.286,.165],.05,0xffcb3d,.006);
          wings.push(deluxeWings(body,s));
        }
        box(head,0,.339,.022,.056,.121,.316,.027,0xffbd35,.18);
        
      }
    }
    box(pelvis,0,.003,.005,bram?.482:.407,.189,.257,.07,ink);
    box(body,0,.18,0,bram?.509:.428,.361,bram?.361:.314,.104,white);
    box(body,0,.243,-.097,bram?.481:.44,.209,.185,.072,red);
    box(body,0,.059,0,bram?.512:.443,.079,bram?.372:.306,.029,gray);
    box(body,0,.054,bram?-.196:-.157,.158,.089,.043,.013,sun);
    {
      flightSuit(body,skin);
    }
    for(let s of [-1,1]){
      const hip=bone(pelvis,s*(bram?.171:.122),-.012,.006),knee=bone(hip,0,-.201),foot=bone(knee,0,-.168);
      legs.push({s,hip,knee,foot});
      cyl(hip,0,-.1,0,.09,.078,.203,navy);
      cyl(hip,0,-.102,0,.101,.093,.102,white);
      ell(knee,0,0,0,.092,.091,.09,ink);
      cyl(knee,0,-.092,0,.077,.089,.168,steel);
      box(knee,0,-.007,-.069,.133,.131,.076,.03,red);
      cyl(knee,0,-.091,0,.117,.112,.075,red);
      cyl(knee,0,-.064,0,.115,.115,.025,sun);
      {
        moonBoot(foot,s);
      }
      const arm=bone(body,s*(bram?.301:.251),.302),elbow=bone(arm,0,-.203),hand=bone(elbow,0,-.187);
      arms.push({s,arm,elbow,hand});
      cyl(arm,0,-.107,0,.09,.078,.206,ink);
      ell(arm,0,-.034,0,.117,.119,.119,red);
      cyl(arm,s*.093,-.03,0,.075,.075,.033,pearl,'x');
      cyl(arm,s*.111,-.03,0,.043,.043,.006,sun,'x');
      ell(elbow,0,0,0,.081,.084,.084,ink);
      cyl(elbow,0,-.084,0,.085,.104,.141,white);
      if(astro){
        gloves.push(mitt(hand,s,elbow));
        cyl(arm,s*.122,-.029,0,.046,.046,.017,navy,'x');
        star(arm,s*.135,-.029,0,.039,sun,'x',s);
      }else{
      cyl(elbow,0,-.133,0,.104,.104,.056,sun);
      box(hand,0,-.029,0,.174,.159,.164,.05,red);
      ell(hand,-s*.063,-.014,-.061,.052,.064,.056,darkred);
      }
      const x=s*(astro?.164:pip?.14:.195);
      if(astro){
        afterburner(body,x);
      }else{
        cyl(body,x,.107,.206,.054,.064,.124,panel);
        cyl(body,x,.047,.206,.067,.074,.035,trim);
      }
      const plume=bone(body,x,.032,astro?.247:.206);plume.rotation.x=-.33;
      cyl(plume,0,-.19,0,.061,.004,.394,0x1cc3ff,'y',true,10);
      cyl(plume,0,-.101,0,.064,.012,.212,0xd0ffff,'y',true,10);
      if(astro){
        for(let j=-1;j<=1;j+=2){
          rod(plume,[j*.045,0,0],[j*.069,-.248,0],.029,0x37eeff,.001,true,10);
          ell(plume,j*.072,-.29,0,.015,.029,.015,0xffd35c,0,0,0,true,10)
        }
      }
      jets.push(plume);
    }
    cyl(body,0,.378,0,.231,.218,.112,orange);
    hoop(body,0,.411,0,.216,.043,sun,'y');
    if(astro)fabric=muffler(body);
    activeDye=null;
    const right=arms[1].hand,loadout=guns(right);
    const muzzle=root.userData.muzzle=bone(right);
    const heroStatus=root.userData.status={empty:false};
    const aim=new T.Euler();arms[1].aimQ=new T.Quaternion();
    root.userData.swimRig={head,legs:typeof legs!=='undefined'?legs:limbs,arms:typeof arms!=='undefined'?arms:limbs};root.userData.pose=(t,walk=0,air=false,shot=0,idx=0,jet=false,surf=root.userData.surf,special=0,vertical=0,landing=0,emote='auto',cue='',travel,combo24=0)=>{
      if(surf){air=false;jet=false;walk=0;}
      walk=Math.min(1,Math.max(0,walk)); idx=Math.min(12,Math.max(-1,idx|0));
      const firePhase=1-shot,wind23=(v,a,b)=>{const f=Math.min(1,Math.max(0,(v-a)/(b-a)));return f*f*(3-2*f)};
      const recoil23=(a,b,c,d)=>wind23(firePhase,a,b)*(1-wind23(firePhase,c,d));
      const brace23=recoil23(.034,.326,.341,.965),recover23=recoil23(.416,.706,.73,1);
      shot=recoil23(0,.184,.199,.777);
      const twist24=idx===10&&combo24===1?brace23:0;
      const phase=travel??t*(pip?15.1:bram?10.6:13),run=air?0:walk,bob=sin(t*3.4)*(1-walk),swing=sin(phase)*run,high=sin(phase)**2;
      pelvis.position.y=.519+run*(.048*high-.003);
      body.rotation.set(-.026-.17*run-(jet?.18:0)+.07*shot,.16*swing,.029*sin(t*2.1)-.067*swing);
      head.rotation.set(.04+.125*run-.025*bob+.08*shot+(jet?.15:0),-.096*swing+.146*sin(t*1.75)*(1-walk),-.034*sin(t*2.1));
      eyes.scale.y=Math.max(.08,Math.min(1,Math.abs((t+1.2)%4.14-2)*14));
      for(const {s,hip,knee,foot} of legs){
        const reach=sin(phase)*s,bend=Math.max(0,cos(phase)*s);
        hip.rotation.set(air?(s<0?.92:-.29):.095+.026*bob+run*(.78*reach+.49*bend),0,.05*s);
        knee.rotation.x=air?(s<0?-.85:-1.17):-.18-.05*bob-run*(1.12*bend+.07*(1-reach)*.5);
        foot.rotation.set(air?.056:.083+.024*bob-run*(.51*reach-.27*bend),-.08*s,-.05*s);
      }
      const left=arms[0];
      left.arm.rotation.set(air?-.73:-.58+.95*swing-.044*bob,0,air?-1.12:-.318-.059*run);
      left.elbow.rotation.x=air?.34:.85+.41*run;
      arms[1].arm.rotation.set(.055+.123*run-.093*swing+.12*shot,0,.55);
      arms[1].elbow.rotation.x=1.41+.089*run+.18*shot;
      if(surf){
        // Rider faces down the board with the rear boot turned across it.
        pelvis.position.y=.448;
        body.rotation.set(-.178+.032*sin(t*5),-.116,-.082+.051*sin(3*t));
        head.rotation.set(.151,.116+.043*sin(t*3),.048);
        for(const {s,hip,knee,foot} of legs){
          const bend=s<0?.81:-.42;
          hip.rotation.set(bend,0,s*.064);
          knee.rotation.x=s<0?-.42:-.37;
          foot.rotation.set(-bend-knee.rotation.x,s<0?.21:-.68,-s*.064);
        }
        left.arm.rotation.set(-.46,0,-1.172+.157*sin(t*5));
        left.elbow.rotation.x=.264;
      }
      const a=Math.max(0,Math.min(1,special||0)),burst=sin(PI*a),impact=Math.max(0,1-Math.abs(a-.67)*5.8);
      const free=idx<0;
      if(free){
        arms[1].arm.rotation.set(air?-.73:-.38-.89*swing+.068*bob,0,air?1.02:.311+.057*run);
        arms[1].elbow.rotation.x=air?.34:.687+.52*run;
      }
      {
        for(let j=0;j<wings.length;j++)wings[j].rotation.y=(j?1:-1)*(-.79+.21*sin(t*3)+.398*walk+.527*burst);
        if(a>0&&!surf){
          body.rotation.x-=.714*burst;head.rotation.x+=.481*burst;
          pelvis.position.y+=.183*burst;left.arm.rotation.x-=.843*burst;
          legs[0].hip.rotation.x-=.628*burst;legs[1].hip.rotation.x+=.35*burst;
          for(const l of legs)l.knee.rotation.x-=.658*burst;
        }
      }
      if(astro){
        const sat=x=>Math.max(0,Math.min(1,x)),smooth=x=>sat(x)**2*(3-2*sat(x)),mix=(x,y,k)=>x+(y-x)*k;
        const cycle=(t%8+8)%8,breathe=sin(cycle*PI),breath=cos(cycle*PI);
        const ease=(x,a,b)=>smooth((x-a)/(b-a)),hold=(x,a,b,c,d)=>ease(x,a,b)*(1-ease(x,c,d));
        const rest=(air||surf?0:1-run)*(1-burst)*(1-shot);
        // His free hand waves while the other one stays on the toy's grip.
        const greeting=cue==='wave',cheer=cue==='cheer',story=greeting?cycle+1.57:cycle;
        const wave=hold(story,1.74,2.19,3.12,3.57)*rest*(cheer?0:1);
        const pride=cheer?hold(cycle,.26,.54,1.39,1.85)*rest:0;
        const prep=cheer?hold(cycle,.04,.25,.27,.46):0;
        const pop=cheer?Math.max(0,1-((cycle-.637)/.27)**2):0;
        const winLand=cheer?hold(cycle,.842,.925,.95,1.17):0;
        const crouch=Math.min(1,Math.max(landing,prep,winLand));
        const wind=sin((story-2.17)*13.45);
        const peep=(hold(cycle,4.37,4.82,5.4,5.72)-.75*hold(cycle,5.52,5.88,6.41,6.95))*rest*(cue?0:1);
        const cool=hold(cycle,6.9,7.26,7.33,7.72)*rest*(cue?0:1);
        const lookUp=hold(cycle,4.69,5.04,5.37,5.79)*rest*(cue?0:1);
        const climb=air?sat(.5+vertical*.047):0,fall=air?1-climb:0;
        const craning=rest*breath;
        const speed=13,phase=travel??t*speed,step=((phase/(PI*2))%1+1)%1;
        const stride=sin(phase+.83),counter=cos(phase+.1);
        const cyc=(v,p)=>{
          const z=(p%1)*v.length,i=Math.floor(z),f=z-i;
          const a=v[(i+v.length-1)%v.length],b=v[i%v.length],c=v[(i+1)%v.length],d=v[(i+2)%v.length];
          return b+.5*f*((c-a)+f*((2*a-5*b+4*c-d)+f*(3*b-3*c+d-a)))
        };
        const lift=air?1:0,jetOn=jet?1:0;
        // Follow-through in the antenna, visor and cheeks follows the head.
        const blink=Math.max(0,...[.88,3.77,3.996,6.69].map(x=>1-Math.abs(x-cycle)*13.4));
        let mood=emote;
        if(mood==='auto'){
          mood=burst>.11||shot>.07?'focus':pride>.52?'stars':wave>.51?wind>.25?'wink':'joy':jet?'stars':air?vertical< -4?'curious':'joy':Math.abs(peep)>.56?'curious':cool>.65?'wink':run>.5?'focus':'ready'
        }
        display.face(mood,emote==='auto'&&mood==='ready'?blink:0,peep,climb-.84*fall+lookUp);
        if(skin===2)display.aerial.rotation.set(.018+.104*run+.169*burst+.042*sin(phase-.63)*run,.12*stride*run,.043*breath+.126*wave*wind);
        else display.aerial.rotation.set(.13+.36*run+.12*lift+.59*burst+.11*sin(phase-.63)*run+.28*crouch,
          .03+.06*breath,-.34+.052*sin(2*cycle*PI)+.121*wave*wind+.13*stride*run+.076*jetOn*sin(t*31));
        display.bars.forEach((bar,j)=>{bar.scale.y=jet||burst>.03?.67+.31*sin(29*t-j*1.46):1;bar.visible=!heroStatus.empty||j===0});
        if(!surf){
          let floorH=cyc([.46,.477,.55,.527],step*2);
          pelvis.position.y=mix(.516,floorH,run)+.09*burst+.113*pop-.067*crouch;
          const lean=.008-.232*run+.036*craning-.072*wave+.066*pride+.185*brace23-.043*recover23-.215*crouch-.137*lift-.19*jetOn-.67*burst;
          const yaw=.052*rest+.116*peep+.033*wave+.206*counter*run-.077*lift-.139*brace23+.038*recover23+.367*twist24;
          const tilt=.029*rest*breathe-.087*wave+.04*peep+.055*stride*run+.09*fall+.047*pride-.064*brace23+.19*twist24;
          body.rotation.set(lean,yaw,tilt);
          head.rotation.set(.019+.038*rest*breathe+.204*run+.032*run*sin(2*phase-.55)+.181*lookUp+.11*pride+.32*climb-.19*fall+.15*jetOn+.55*burst-.066*crouch-.089*brace23+.054*recover23,
            -.054*rest+.31*peep+.038*wave+.094*brace23-.307*twist24-.157*counter*run+.051*breath*rest,
            -.085*craning-.196*peep+.174*wave+.035*wind*wave+.064*lift+.038*stride*run+.18*cool);
          for(const {s,hip,knee,foot} of legs){
            // Independent mirrored contact, push-off, recovery and reach.
            let u=(step+(s===1?.5:0))%1;
            const bend=mix(.16,1.245,crouch);
            let h=mix(.46*bend+s*.084,cyc([.64,.428,-.135,-.67,-.56,.17,.962,1.084],u),run);
            let k=mix(-bend,cyc([-.263,-.902,-.544,-.86,-1.35,-1.863,-1.58,-.845],u),run);
            let toe=mix(.004,cyc([.105,.02,-.49,-1.02,-1.035,-.77,-.24,.09],u),run);
            if(air){
              h=s<0?.39+.68*climb:.07-.35*climb;
              k=s<0?-.43-.52*climb:-.49-.91*climb;
              toe=s<0?-.14+.26*climb:-.19-.69*climb;
              if(jet){h+=s*.13;k-=.245;toe-=.23}
            }
            h=mix(h,s===1?.325:-.58,burst)+pop*(s===1?.54:-.34);
            k=mix(k,s===1?-1.38:-.79,burst)-pop*.68;
            toe=mix(toe,-.97,burst)-.41*pop;
            hip.rotation.set(h,0,s*(.095-.042*run+.086*fall+.05*pop));
            knee.rotation.x=k;
            foot.rotation.set(toe-h-k,-s*(.126-.08*run),-s*(.09-.043*run))
          }
          for(let j=0;j<2;j++){
            const {s,arm,elbow,hand}=arms[j],armed=s===1&&!free;
            const handMotion=1.08*counter*s;
            let spread=.285+.049*breathe+.048*s;
            let shoulder=-.211-.14*s-.075*breathe,elbowX=.47+.12*s+.041*breath,side=0;
            if(armed){
              shoulder=.086+.096*run-.12*stride*run+.205*shot-.076*recover23+.156*burst;spread=.49+.1*run+.16*burst+.253*twist24;
              elbowX=1.34+.127*run+.17*shot-.061*recover23+.22*burst
            }else{
              shoulder=mix(shoulder,-.61+handMotion,run);
              elbowX=mix(elbowX,.96+.38*counter*s,run);
              spread=mix(spread,.31-.058*counter*s,run);
              if(air){
                shoulder=-.554+.515*climb*s;
                spread=.62+.699*fall+.312*jetOn;
                elbowX=.482-.218*fall+.223*climb*s
              }
              if(s===-1){
                shoulder=mix(shoulder,.15,wave);spread=mix(spread,1.876+.02*wind,wave);
                elbowX=mix(elbowX,.039,wave);side=wave*(.647+.238*wind)
              }
              shoulder=mix(shoulder,.26,pride);spread=mix(spread,1.99+.052*s,pride);side+=.58*pride;
              elbowX=mix(elbowX,.145,pride);
              shoulder-=.612*crouch;elbowX+=.35*crouch;spread+=.217*crouch;
              shoulder=mix(shoulder,-1.34,burst);spread=mix(spread,.557,burst);elbowX=mix(elbowX,.21,burst)
            }
            if(s===-1){shoulder-=.147*brace23;spread+=.182*brace23+.255*twist24;shoulder-=.241*twist24}
            arm.rotation.set(shoulder,0,s*spread,'ZXY');
            elbow.rotation.set(elbowX,0,s*side,'ZXY');
            if(!armed)hand.rotation.set(.065*wave,s<0?.064*wave:0,s<0?-wave*(.072+.197*wind):0);
          }
        }else{
          left.arm.rotation.order=left.elbow.rotation.order='ZXY';
          left.elbow.rotation.z=0;left.hand.rotation.set(0,0,0);
          arms[1].elbow.rotation.z=0;arms[1].hand.rotation.set(0,0,0)
        }
        gloves[0].palm.visible=wave>.51;gloves[0].fist.visible=!gloves[0].palm.visible;
        const rush=Math.max(surf?.74:0,run,jetOn*.58,burst,.3*lift);
        fabric.links.forEach((link,j)=>{
          const lag=t*PI*2+.91*stride*run-j*1.12,windy=.058+.104*rush;
          link.rotation.set((j===0?.30-.484*rush+.184*fall+.637*burst+.204*jetOn: .14-.14*rush)+windy*sin(lag)-.102*wave+.116*brace23-.079*recover23,
            (j===0?-.95+.621*rush:.105)+.095*sin(lag*.5+j*.15),j?-.054:.213+.126*sin(cycle*PI))
        });
        fabric.short.rotation.set(.546-.631*rush+.59*burst+.095*sin(3*cycle*PI),-1.14+.508*rush,.371);
        for(let n=0;n<jets.length;n++)jets[n].rotation.set(-.61+.245*burst,0,(n===0?-1:1)*(.27+.05*sin(t*21)));
        if(skin){
          fabric.links[0].rotation.x-=.255;
          fabric.short.rotation.x-=.35
        }
      }

      right.quaternion.copy(body.quaternion).multiply(arms[1].arm.quaternion).multiply(arms[1].elbow.quaternion).invert();
      aim.set(-.026+.04*swing+.277*shot-.064*recover23,.017,-.074-.017*bob-.046*brace23+.719*twist24);
      right.quaternion.multiply(arms[1].aimQ.setFromEuler(aim));
      if(free)right.rotation.set(0,0,0);
      jets.forEach((p,i)=>{p.visible=!!jet||(astro&&burst>.07);p.scale.y=1+.23*sin(34*t+i*4)+(astro?1.25*burst:0)});
      loadout.groups.forEach((g,i)=>{g.visible=i===idx});
      loadout.act(t,idx,shot);
      if(idx===7)loadout.rotor.rotation.z=t*(4+shot*3);
      if(idx===9){loadout.ball.rotation.z=t*4;loadout.ball.position.z=-.643-.086*shot}
      muzzle.position.set(0,.086,(loadout.tips[idx]??-.25)-(idx===9?.086*shot:0));
    };
    root.userData.pose(0);
    head.name="PilotHead";eyes.name="PilotEyes";finish(root);dyeKit(root,tint);return root;
  }
  function buildPlane(g){
    const y=1.05,prop=bone(g,0,y,-1.674),pilot=bone(g,0,1.57,.511),eyes=bone(pilot,0,-.026,-.404);
    // A stepped nose cone and a rising, tapered tail
    cyl(g,0,y,-.63,.445,.473,1.31,red,'z',false,22);
    cyl(g,0,y,-1.27,.488,.488,.095,white,'z',false,22);
    cyl(g,0,y,-1.405,.499,.468,.207,sun,'z',false,22);
    cyl(g,0,y,-1.515,.424,.424,.054,navy,'z',false,22);
    cyl(g,0,y,-1.539,.301,.301,.049,gray,'z',false,22);
    rod(g,[0,y,-1.73],[0,y,-1.5],.079,ink);
    rod(g,[0,y,-.055],[0,y+.095,1.92],.452,red,.101,false,22);
    rod(g,[0,y+.056,1.129],[0,y+.063,1.277],.254,white,.231,false,22);
    rod(g,[0,y+.065,1.327],[0,y+.068,1.398],.219,sun,.21,false,22);
    for(let s of [-1,1]){
      ell(prop,0,s*.514,0,.107,.472,.044,ink,.025,s*.35);
      box(prop,0,s*.816,0,.177,.109,.082,.031,sun,0,s*.35);
      box(prop,0,s*.715,0,.19,.044,.084,.014,red,0,s*.35);
    }
    ell(prop,0,0,-.064,.172,.172,.217,red);
    cyl(prop,0,0,-.184,.15,.12,.047,white,'z');
    // Open cockpit, curved racing windscreen, and a matching helmet.
    box(g,0,1.373,.481,.553,.155,.653,.077,darkred);
    box(g,0,1.435,.477,.48,.104,.589,.051,ink);
    ell(g,0,1.462,.155,.304,.233,.124,0x79dfff,.32);
    box(g,0,1.462,.767,.398,.312,.114,.052,navy);
    box(g,0,1.543,.798,.296,.136,.093,.043,gray);
    helmet(pilot,eyes);pilot.scale.setScalar(.79);
    g.userData.setPilot=(hero,i)=>{
      const head=hero.getObjectByName('PilotHead').clone();
      head.position.set(0,0,0);head.rotation.set(0,0,0);
      head.getObjectByName('PilotEyes').scale.y=1;
      pilot.clear();pilot.add(head);pilot.scale.setScalar([.79,.67,.71][i]);
      pilot.position.y=i===2?1.63:1.57;
    };
    // Wing stacks, painted racing stripes, tapered rudder, truss braces.
    for(const [yw,zw,w,d] of [[.827,-.482,5.42,.904],[1.991,-.617,5.8,1.005]]){
      box(g,0,yw,zw,w,.148,d,.071,red);
      for(const s of [-1,1]){
        box(g,s*(w/2-.176),yw,zw,.35,.158,d+.011,.068,sun);
        box(g,s*(w/2-.502),yw,zw,.131,.153,d+.009,.048,white);
        box(g,s*(w/2-.67),yw,zw,.074,.152,d+.009,.034,white);
        const x=s*1.099;
        cyl(g,x,yw+.079,zw,.335,.335,.018,pearl,'y',false,22);
        cyl(g,x,yw+.089,zw,.269,.269,.011,navy,'y',false,22);
        star(g,x,yw+.097,zw,.248,sun,'y');
      }
      box(g,0,yw,zw-d*.483,w-1.45,.111,.078,.031,darkred);
    }
    box(g,0,1.209,1.601,2.157,.104,.541,.049,red);
    ell(g,0,1.409,1.655,.072,.513,.296,red,.34);
    for(const s of [-1,1]){
      box(g,s*.946,1.209,1.601,.175,.11,.553,.043,sun);
      box(g,s*.737,1.209,1.601,.093,.11,.553,.034,white);
      cyl(g,s*.069,1.626,1.704,.144,.144,.014,pearl,'x');
      star(g,s*.078,1.626,1.704,.132,red,'x',s);
      for(const m of [-1,1]){
        rod(g,[s*1.797,.863,-.488+m*.293],[s*1.927,1.94,-.604+m*.322],.045,ink);
        rod(g,[s*.286,1.278,-.515+m*.285],[s*.61,1.942,-.589+m*.303],.038,steel);
        rod(g,[s*.249,.757,-.687+m*.327],[s*.651,.303,-.752],.046,ink);
      }
      rod(g,[s*1.786,.863,-.19],[s*1.923,1.94,-.909],.024,white);
      cyl(g,s*.702,.268,-.752,.268,.268,.19,rubber,'x');
      cyl(g,s*.802,.268,-.752,.184,.184,.042,pearl,'x');
      cyl(g,s*.83,.268,-.752,.105,.105,.039,red,'x');
      cyl(g,s*.86,.268,-.752,.041,.041,.023,sun,'x');
    }
    rod(g,[0,.966,1.68],[0,.141,1.715],.043,navy);
    cyl(g,0,.142,1.715,.142,.142,.113,rubber,'x');
    cyl(g,0,.142,1.715,.076,.076,.129,white,'x');
    let last=0;
    return (t,speed=0,steer=0,ridden=false)=>{
      prop.rotation.z+=Math.min(.1,Math.max(0,t-last))*(ridden?39+Math.abs(speed):1.33);last=t;
      pilot.visible=!!ridden;
      pilot.rotation.set(.081+sin(t*6)*.046,-.56*steer,-.25*steer);
    };
  }
  function buildBuggy(g){
    const blue=0x167ced,deep=0x203b8b,wheels=[];
    box(g,0,.584,0,1.325,.31,3.361,.108,ink);
    box(g,0,.872,0,1.517,.484,3.544,.159,deep);
    box(g,0,1.051,0,1.592,.33,3.548,.133,blue);
    box(g,0,1.224,-1.079,1.365,.131,1.207,.066,blue,.092);
    box(g,0,1.36,.083,1.441,.647,1.714,.208,deep);
    box(g,0,1.391,.055,1.465,.494,1.721,.19,glass);
    box(g,0,1.651,.103,1.55,.174,1.593,.086,blue);
    box(g,0,1.37,-.77,1.237,.571,.115,.051,glass,.514);
    box(g,0,1.401,.932,1.212,.489,.123,.054,glass,-.457);
    box(g,0,.681,-1.772,1.711,.202,.276,.074,rubber);
    box(g,0,.722,1.781,1.72,.216,.253,.081,rubber);
    box(g,0,.983,-1.769,.793,.29,.093,.043,ink);
    for(let j=0;j<3;j++)box(g,0,.907+.072*j,-1.826,.621,.024,.019,.007,gray);
    box(g,0,.951,1.759,.773,.241,.095,.046,sun);
    box(g,0,.95,1.801,.651,.172,.052,.025,navy);
    star(g,0,.953,1.831,.084,white);
    for(let s of [-1,1]){
      box(g,s*.546,1.004,-1.764,.291,.213,.091,.042,white);
      box(g,s*.546,1.003,-1.814,.225,.14,.024,.011,0xfffcab,0,0,0,true);
      box(g,s*.567,.994,1.755,.316,.183,.101,.048,red);
      box(g,s*.567,.994,1.805,.242,.11,.022,.011,0xff5327,0,0,0,true);
      box(g,s*.155,1.285,-1.082,.21,.028,1.206,.012,sun,.092);
      box(g,s*.155,1.738,.088,.211,.018,1.477,.005,sun);
      box(g,s*.335,1.739,.088,.064,.018,1.477,.005,white);
      box(g,s*.335,1.284,-1.08,.063,.029,1.206,.011,white,.092);
      box(g,s*.632,1.394,-.771,.105,.623,.139,.041,blue,.49);
      box(g,s*.683,1.402,.152,.135,.554,.122,.041,blue,.19);
      box(g,s*.663,1.372,.89,.117,.599,.134,.044,blue,-.406);
      box(g,s*.776,1.035,.014,.069,.122,1.69,.031,sun,.131);
      cyl(g,s*.821,1.08,0,.264,.264,.038,pearl,'x');
      cyl(g,s*.846,1.08,0,.215,.215,.02,deep,'x');
      star(g,s*.859,1.081,0,.192,sun,'x',s);
      cyl(g,s*.402,.589,1.916,.126,.126,.161,steel,'z');
      cyl(g,s*.402,.589,1.998,.085,.085,.013,ink,'z');
      cyl(g,s*.402,.589,2.006,.061,.061,.009,cyan,'z',true);
      box(g,s*.457,1.363,1.393,.097,.473,.145,.039,ink,.488);
      box(g,s*.991,1.588,1.506,.068,.285,.613,.031,blue,-.228);
      for(let f of [-1,1]){
        const z=f*1.144;
        rod(g,[s*.593,.925,z],[s*1.104,.558,z],.089,sun);
        const yaw=bone(g,s*1.069,.586,z),wheel=bone(yaw);
        wheels.push({yaw,wheel,f});
        cyl(wheel,0,0,0,.546,.546,.607,rubber,'x',false,22);
        for(let j=0;j<15;j++){
          let a=j*PI*2/15;
          box(wheel,0,.546*cos(a),.546*sin(a),.638,.075,.139,0,0x2d3044,a,s*(j%2===0?.087:-.087));
        }
        cyl(wheel,s*.304,0,0,.44,.44,.036,0x12182d,'x',false,22);
        cyl(wheel,s*.313,0,0,.335,.335,.046,steel,'x',false,18);
        cyl(wheel,s*.339,0,0,.293,.293,.019,deep,'x',false,18);
        for(let j=0;j<6;j++){
          let a=j*PI/3;
          box(wheel,s*.342,.194*cos(a),.194*sin(a),.033,.224,.087,.015,sun,a+.259);
        }
        cyl(wheel,s*.354,0,0,.127,.127,.052,sun,'x',false,8);
        cyl(wheel,s*.382,0,0,.07,.07,.029,steel,'x',false,6);
      }
    }
    box(g,0,1.588,1.513,1.967,.116,.463,.054,sun,-.219);
    box(g,0,1.665,1.723,1.937,.06,.078,.028,orange);
    box(g,0,1.731,-.441,1.173,.136,.17,.059,navy);
    for(let j=0;j<5;j++)box(g,(j-2)*.218,1.782,-.532,.171,.115,.071,.033,0xfffad0,0,0,0,true);
    cyl(g,-.508,1.241,1.133,.079,.112,.217,ink);
    const antenna=bone(g,-.508,1.305,1.133);
    rod(antenna,[0,0,0],[0,1.12,.136],.026,rubber,.019);
    ell(antenna,0,1.12,.136,.076,.076,.076,red);
    let last=0;
    return (t,speed=0,steer=0,ridden=false)=>{
      const dt=Math.max(0,Math.min(.1,t-last));last=t;
      for(let w of wheels){
        w.yaw.rotation.y=w.f<0?-.46*steer:0;
        w.wheel.rotation.x-=speed*dt/.586;
      }
      antenna.rotation.set(.05+speed*.015+.037*cos(t*7.2),0,.278*steer+.03*sin(t*5.6));
    };
  }
  function buildBoard(g){
    const purple=0x703be3,summer=0xa2f12c,engines=[];
    box(g,0,.195,0,.879,.182,2.066,.087,purple);
    box(g,0,.276,0,.789,.042,1.956,.019,ink);
    for(let s of [-1,1]){
      box(g,s*.428,.203,0,.104,.113,1.651,.044,summer);
      box(g,s*.422,.171,.17,.131,.042,1.131,.018,cyan,0,0,0,true);
      box(g,0,.277,s*1.009,.836,.143,.439,.066,summer,-s*.33);
      box(g,0,.365,s*1.139,.693,.077,.1,.033,purple,-s*.33);
      box(g,0,.298,s*.258,.661,.031,.398,.015,gray);
      for(let j=0;j<3;j++)box(g,0,.315,s*(.133+j*.126),.572,.01,.04,0,ink);
      for(let k of [-1,1]){
        const x=s*.405,z=k*.744;
        cyl(g,x,.153,z,.221,.184,.189,purple);
        cyl(g,x,.097,z,.205,.184,.071,summer);
        cyl(g,x,.051,z,.171,.142,.092,cyan,'y',true);
        cyl(g,x,.237,z,.168,.168,.055,navy);
        hoop(g,x,.271,z,.111,.017,cyan,'y',true);
        cyl(g,x,.281,z,.061,.036,.035,summer);
      }
      const x=s*.265;
      cyl(g,x,.135,1.058,.113,.086,.231,ink,'z');
      cyl(g,x,.135,1.157,.117,.108,.061,purple,'z');
      const e=bone(g,x,.135,1.188);engines.push(e);
      cyl(e,0,0,.119,.004,.086,.237,cyan,'z',true);
      cyl(e,0,0,.039,.048,.091,.081,pearl,'z',true);
    }
    star(g,0,.302,-.684,.17,summer,'y');
    return(t,speed=0,steer=0,ridden=false)=>{
      engines.forEach((e,i)=>{
        e.visible=!!ridden;e.scale.z=.367+Math.min(1,Math.abs(speed)*.061)+.156*sin(t*39+i);
      });
    };
  }
  function buildRide(type){
    const g=bone(),typeFn={plane:buildPlane,buggy:buildBuggy,board:buildBoard}[type];
    g.userData.pose=typeFn(g);g.userData.pose(0);
    return finish(g);
  }
  return {buildHero,buildRide};
})();


