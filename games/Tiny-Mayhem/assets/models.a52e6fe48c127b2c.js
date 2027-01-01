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

  function guns(hand,index=0,sharedOnly=false){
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
    return {groups,tips,rotor,ball,act:sharedOnly?null:(index>=3?newKit71:signatureKit)(hand,index,groups,tips)};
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
    // A hinged flight pin, with three nested swept vanes keyed into one socket.
    const wing=bone(body,s*.237,.222,.372);
    const amber=0xe58819, gold=0xffc42b, gleam=0xffef98;
    box(body,s*.208,.222,.324,.091,.14,.138,.019,darkred);
    cyl(body,s*.235,.222,.371,.047,.047,.144,navy,'y',false,16);
    for(const k of [-1,1])cyl(body,s*.235,.222+.077*k,.371,.046,.046,.026,gold,'y',false,16);
    function plate(points,z,w,c,r){
      applique(wing,points.map(([x,y])=>[x*s,y]),0,0,z,w,c,0,0,0,r);
    }
    // Swept, stepped tips and a continuous root keep the feather slots open.
    const hull=[[-.021,.046],[.082,.117],[.235,.171],[.417,.258],[.562,.357],[.62,.399],[.636,.4],[.643,.387],[.615,.306],[.551,.233],[.43,.148],[.536,.188],[.562,.191],[.563,.178],[.524,.116],[.46,.074],[.338,.024],[.434,.033],[.452,.026],[.448,.01],[.409,-.029],[.342,-.057],[.225,-.076],[.089,-.081],[-.021,-.043]];
    plate(hull,0,.046,amber,.012);
    for(const k of [-1,1]){
      const face=(p,z,w,c,r)=>plate(p,k*z,w,c,r);
      face(hull,.031,.012,gold,.005);
      face([[.176,.117],[.272,.146],[.434,.227],[.606,.36],[.57,.296],[.493,.234],[.359,.152],[.238,.102]],.038,.006,gleam,.003);
      face([[.177,.03],[.35,.081],[.523,.155],[.501,.124],[.424,.084],[.303,.043],[.216,.025]],.038,.006,gleam,.003);
      face([[.177,-.038],[.3,-.024],[.415,.007],[.376,-.022],[.308,-.038],[.223,-.05]],.038,.006,gleam,.003);
      face([[.006,.041],[.105,.116],[.23,.141],[.355,.184],[.29,.108],[.216,.066],[.28,.068],[.222,.002],[.145,-.05],[.051,-.044],[.006,-.033]],.041,.011,navy,.006);
      face([[.022,.033],[.11,.099],[.23,.126],[.315,.155],[.269,.111],[.189,.058],[.245,.048],[.2,.004],[.14,-.031],[.064,-.028],[.022,-.02]],.05,.009,red,.004);
      cyl(wing,s*.109,.032,k*.056,.086,.086,.028,gold,'z',false,24);
      cyl(wing,s*.109,.032,k*.069,.073,.073,.014,navy,'z',false,24);
      star(wing,s*.109,.032,k*.079,.063,gleam,'z',k);
    }
    return wing;
  }
  // The glass is a curved display. Its painted highlights, LED glyphs and cheeks
  // share the same UVs, so even an oblique view has a single smooth surface.
    function costume3(){
    // Honey Comet — pollen courier. Each of the two pairs of wings runs off
    // its own spring, tucked into the honeycomb thruster casing.
    const saffron=0xffae11,coffee=0x2c2036,inkwell=0x1b152e,cocoa=0x483046,
      honey=0xffcc21,beeswax=0xffe777,cream=0xfff7d1,caramel=0xd46b0a,
      aqua=0x72fff2,pistachio=0xaee755,petal=0xfffdf1;
    const feelers=[],wings=[];
    const tube=(g,pts,r,col,n=10,lit=false)=>put(g,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new V(...p))),n,r,8,false),col,0,0,0,0,0,0,lit);
    function stripe(g,side,a,b,r,col){
      const shape=new T.CylinderGeometry(1,1,1,64,8,true,-1.54,PI+1.94).rotateZ(H),p=shape.attributes.position;
      for(let i=0;i<p.count;i++){
        const q=p.getY(i),z=p.getZ(i),t=side*p.getX(i)+.5,offset=.016*q+.037*z;
        const x=side*(a+(b-a)*t+offset),f=Math.sqrt(1-(x/.402)**2)*r;
        p.setXYZ(i,x,.378*q*f,.386*z*f)
      }
      shape.computeVertexNormals();put(g,shape,col,0,.008,.011)
    }
    function daisy(head){
      const bloom=bone(head,.292,.234,-.198);
      bloom.rotation.set(.34,-.44,-.13);
      bloom.scale.setScalar(.96);
      ell(bloom,.081,.028,.027,.075,.03,.02,0x279678,0,0,.57);
      ell(bloom,-.031,.089,.035,.033,.073,.019,pistachio,0,0,.33);
      for(let i=0;i<7;i++){
        const a=2*PI*i/7;
        ell(bloom,.066*sin(a),.066*cos(a),.012,.035,.057,.029,petal,.12,0,-a,false,14)
      }
      ell(bloom,0,0,-.014,.053,.053,.031,caramel);
      ell(bloom,0,.003,-.023,.05,.049,.031,honey);
      ell(bloom,.015,.021,-.05,.011,.008,.004,petal,0,0,.59,true,10)
    }
    function feeler(head,s){
      const x=.142*s,y=.349,z=-.023;
      ell(head,x,y,z,.064,.046,.061,caramel);
      ell(head,x,y+.01,z,.05,.043,.048,coffee);
      const g=bone(head,x,y+.021,z);
      feelers.push({g,s});
      tube(g,[[0,-.018,0],[s*.01,.055,-.004],[s*.034,.11,-.016],[s*.094,.173,-.058],[s*.16,.194,-.11]],.023,coffee,12);
      rod(g,[s*.007,.043,-.003],[s*.013,.063,-.006],.028,red,.027,false,14);
      rod(g,[s*.103,.175,-.064],[s*.134,.188,-.087],.032,honey,.04,false,14);
      ell(g,s*.167,.195,-.115,.075,.075,.075,coffee,0,0,0,false,20);
      ell(g,s*.167+.021,.228,-.176,.021,.015,.011,cream,.45,-.27,.38,true,12);
      ell(g,s*.167-.005,.216,-.185,.008,.007,.006,petal,0,0,0,true,9)
    }
    function cell(g,x,y,z,r,core){
      cyl(g,x,y,z,r,r,.027,caramel,'z',false,6);
      cyl(g,x,y,z+.014,r*.89,r*.92,.02,core?cream:beeswax,'z',false,6);
      cyl(g,x,y,z+.023,r*.74,r*.77,.013,core?coffee:0xff8a06,'z',false,6);
      if(core)star(g,x,y+.001,z+.031,r*.62,honey,'z',1);
      else {
        ell(g,x+.001,y-.003,z+.029,r*.603,r*.536,.009,0xffbc09,0,0,0,false,10);
        ell(g,x-.011,y+.007,z+.037,.0065,.004,.0026,cream,0,0,.655,true,8)
      }
    }
    // Foils have a rounded leading edge, a fine trailing edge and two
    // diagonally opposed banks of cells. Keep the lattice in-plane.
    function foil(body,s,low){
      const g=bone(body,.174*s,low?.177:.255,.242);
      const len=low?.454:.689,w=low?.108:.155;
      const x=q=>s*len*q;
      const axis=q=>low?-.11*sin(q*PI*.69):.063*sin(q*PI*.69);
      const radius=q=>w*Math.sqrt(Math.max(0,q*(1-q)))*(.75+2*q);
      const p=(q,v=0,z=0)=>[x(q),axis(q)+radius(q)*v,z];
      const data=[],norms=[],colors=[],indices=[];
      const c0=new T.Color(0x32b6d0),c1=new T.Color(0x7bf6ff),c2=new T.Color(0xf1d7ff);
      for(let i=0;i<=28;i++){
        const q=.5-.5*cos(PI*i/28);
        for(let j=0;j<4;j++){
          const v=2*j/3-1;
          data.push(...p(q,v));norms.push(0,0,s);
          const k=c0.clone().lerp(c1,Math.min(1,.14+.66*q+.19*v)).lerp(c2,Math.max(0,1.8*q-.95-.13*v));
          colors.push(k.r,k.g,k.b);
          if(i&&j){const n=i*4+j;indices.push(n-5,n-1,n,n-5,n,n-4)}
        }
      }
      const plate=new T.BufferGeometry();
      for(let [k,v] of [['position',data],['normal',norms],['color',colors]])plate.setAttribute(k,new T.Float32BufferAttribute(v,3));
      plate.setIndex(indices);
      const film=new T.Mesh(plate,new T.MeshPhongMaterial({vertexColors:true,side:T.DoubleSide,shininess:73,specular:0x88c4ee,emissive:0x16395d,transparent:true,depthWrite:false,opacity:.7}));
      g.add(film);
      for(let l of [-1,1]){
        const row=Array.from({length:23},(_,i)=>p(.5-.5*cos(PI*i/22),l));
        tube(g,row,l===1?.015:.011,l===1?0xb7fffb:0x56dace,28);
      }
      ell(g,x(1),axis(1),0,.014,.015,.014,0xafeef5,0,0,0,false,12);
      const draw=(points,r,c)=>tube(g,points.map(([q,v])=>p(q,v)),r,c,12);
      draw([[0,0],[.3,.06],[.51,.02],[.72,.08],[.915,.52]],.007,0xa6f5fa);
      draw([[.53,.025],[.615,-.31],[.665,-.95]],.006,0x8ee3f4);
      if(!low){
        draw([[.34,.06],[.43,.46],[.49,.993]],.006,0x8ee3f4);
        draw([[.76,.141],[.83,-.32],[.86,-.97]],.006,0xa6f5fa);
        draw([[.595,.76],[.71,.758],[.805,.75]],.011,0xf2ffff)
      }
      const hub=low?.04:.049;
      cyl(g,0,0,0,hub,hub,.051,coffee,'z');
      cyl(g,0,0,.031,hub*.72,hub*.72,.019,red,'z');
      cyl(g,0,0,.043,hub*.34,hub*.34,.01,aqua,'z',true);
      wings.push({g,s,low})
    }
    return {
      honeyTrim:true,tint:saffron,map:{[red]:saffron,[darkred]:caramel,[pearl]:honey,[white]:coffee,[sun]:0xffdd6a,[orange]:0xff910e,[navy]:coffee,[ink]:inkwell,[cyan]:aqua,[gray]:0x53344a,[steel]:0xb58459},
      eyes:'#7ffff9',stripe:false,chin:true,scarf:false,
      helmet(head,aerial,bars){
        for(const s of [-1,1]){
          stripe(head,s,.098,.19,1.008,coffee);
          feeler(head,s);
        }
        daisy(head)
      },
      suit(body,pelvis,arms,legs,fabric){
        fabric.links[0].parent.visible=false;
        // One swept collar with a molded lower seam, snug under the visor.
        // The back slopes upwards to expose the top of the honeycomb.
        const cuff=[[.14,.337],[.192,.337],[.208,.338],[.222,.343],
          [.231,.353],[.234,.363],[.234,.378],[.231,.389],[.223,.398],
          [.208,.404],[.196,.406],[.156,.406],[.14,.4],[.14,.337]];
        const band=new T.LatheGeometry(cuff.map(([x,y])=>new T.Vector2(x,y)),52);
        const bp=band.attributes.position;
        for(let j=0;j<bp.count;j++){
          const x=bp.getX(j),z=bp.getZ(j);
          bp.setY(j,bp.getY(j)+.026*z+.011*(x/.234)**2);
        }
        band.computeVertexNormals();
        put(body,band,coffee,0,0,0);
        // One of the pack's cells, carried round to Astro's chest.
        const hex=r=>Array.from({length:6},(_,j)=>[sin(j*PI/3)*r,cos(j*PI/3)*r]);
        applique(body,hex(.100),0,.237,-.192,.034,caramel,0,0,0,.009);
        applique(body,hex(.096),0,.237,-.209,.012,beeswax,0,0,0,.006);
        applique(body,hex(.082),0,.237,-.217,.007,coffee,0,0,0,.004);
        star(body,0,.235,-.226,.069,aqua,'z',-1);
        for(const {s,elbow} of arms){
          box(body,s*.159,.173,.185,.109,.213,.111,.035,coffee);
          box(body,s*.163,.202,.212,.094,.176,.062,.025,red);
          for(const k of [true,false])foil(body,s,k)
        }
        for(const {foot,knee,s} of legs){
          cyl(knee,0,-.111,0,.121,.117,.025,coffee,'y',false,20);
          cyl(foot,s*.145,.004,0,.026,.026,.017,coffee,'x',false,6);
          cyl(foot,s*.156,.004,0,.018,.018,.008,aqua,'x',true,6);
        }
        // The seven cells form the flight pack, with a flush star in the center.
        cyl(body,0,.212,.179,.17,.17,.114,inkwell,'z',false,6);
        cyl(body,0,.212,.234,.15,.161,.028,honey,'z',false,6);
        cyl(body,0,.212,.248,.144,.144,.013,cocoa,'z',false,6);
        for(let i=0;i<6;i++)cell(body,.088*cos(i*PI/3),.212+.088*sin(i*PI/3),.26,.049,false);
        cell(body,0,.212,.264,.055,true);
      },
      settle(u){
        // Spread the glass wings on the platform as the pack touches down.
        for(const {g} of wings){
          g.rotation.y*=1-u;
          g.rotation.x*=1-u
        }
        return -.045*u
      },
      pose({t,run,air,shot,jet,burst,wave,pride,rush,cycle,stride,climb,fall,vertical,landing,surf,walk,wind,head,body,arms,legs,fabric}){
        // Fold the backswing just before a glove reaches the wing hinges.
        for(const {arm} of arms){
          const shoulder=arm.rotation.x;
          if(shoulder<-.52)arm.rotation.x=-.52-.17*(1-Math.exp((shoulder+.52)/.17));
        }
        for(const {g,s} of feelers){
          g.rotation.set(.048*sin(t*5.41+s*.65)+.156*run+.24*burst+.13*landing-.12*pride+.051*wave*wind,.03*s*cos(t*6.3),.086*s*sin(t*4.44)+.059*stride*run+.058*s*shot)
        }
        const drive=Math.min(1,.56*run+.62*air+.52*jet+burst+.45*pride+.18*wave);
        for(const {g,s,low} of wings){
          const f=sin(7.12*t+(low?-.68:0)),flutter=sin(t*39+(low?-.84:0)),angle=low?.154:.537;
          // Fan the lower pair back as the adjacent arm swings up.
          const lift=Math.max(0,-arms[s<0?0:1].arm.rotation.x-.435);
          const clear=low?.99*lift+.134*air:.35*lift;
          g.rotation.set(.063,-s*(.119+.052*f+.172*drive+.182*drive*flutter+clear),
             s*(angle+.038*f+.122*drive*flutter-.098*burst),'YXZ')
        }
      }
    }
  }

  function costume4(){
    const pink=0xff397b,rasp=0xaa205c,punch=0xdd175a,ice=0x59f9ff,mint=0x13c9cf,sea=0x037c98,
      dairy=0xfff6dd,gold=0xffb82b,lemon=0xffe651,night=0x242244,edge=0x483c7b,ruby=0xff4144;
    let stick,trolley,line,prize,shaft,bat,puck,knob;
    const hands=[],lights=[],targets=[];
    return {
      tint:pink,eyes:'#70fff5',stripe:false,chin:true,scarf:false,
      map:{[red]:pink,[darkred]:rasp,[pearl]:dairy,[white]:0xf9f9ed,[sun]:mint,[orange]:punch,[ink]:night,[navy]:0x262045,[cyan]:ice,[gray]:edge,[steel]:0xc9e5e0},
      helmet(head,aerial,bars){
        // Seat the round crane cabinet on the helmet shell.
        for(const chunk of head.__chunks)if(chunk)
          for(let i=1;i<chunk.pos.length;i+=3)if(chunk.pos[i]>.229)chunk.pos[i]=.229;
        const disk=(y,a,b,h,c,lit=false)=>cyl(head,0,y,.01,a,b,h,c,'y',lit,56);
        disk(.213,.368,.338,.058,punch);
        disk(.24,.376,.378,.034,red);
        disk(.254,.356,.37,.011,lemon);
        disk(.255,.34,.34,.018,edge);
        // Rounded glass drum, clear in the middle with a frosty outside rim.
        const wall=new T.CylinderGeometry(.346,.346,.321,64,1,true);
        const windowMat=new T.ShaderMaterial({transparent:true,depthWrite:false,
          vertexShader:`varying vec3 n;varying float h;
          void main(){n=normalize(normalMatrix*normal);h=position.y;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
          fragmentShader:`varying vec3 n;varying float h;
          void main(){vec3 v=normalize(n);
          float edge=pow(1.-max(v.z,0.),3.);
          float glare=(1.-smoothstep(.0,.17,abs(v.x+.74+.35*h)))*smoothstep(-.14,.08,h);
          float strip=(1.-smoothstep(.0,.024,abs(v.x+.56+.35*h)))*smoothstep(-.08,.10,h);
          float base=smoothstep(.115,.168,abs(h));
          float shard=(1.-smoothstep(.0,.08,abs(v.x-.79+.3*h)))*(1.-smoothstep(-.14,-.02,h));
          float flash=max(max(glare,strip),shard);
          gl_FragColor=vec4(mix(vec3(.38,.9,1.),vec3(1.),flash),.084+.8*edge+.54*flash+.16*base);
          }`});
        const windowPane=new T.Mesh(wall,windowMat);windowPane.position.set(0,.417,.01);head.add(windowPane);
        for(let s of [-1,1]){
          box(head,s*.344,.412,.01,.035,.34,.058,.015,red);
          box(head,s*.362,.41,.01,.012,.263,.024,.006,ice,0,0,0,true);
          for(let y of [.28,.545])box(head,s*.344,y,.01,.055,.046,.078,.012,dairy)
        }
        // A ring of two-tone surprise capsules around the landing spot.
        const candy=[mint,0xef6da8,0x9873fe,ruby,0x59d166,gold,0x12bbf1,0xff6a92];
        for(let i=0;i<14;i++){
          const a=i*PI/7,x=.258*sin(a),z=.01+.258*cos(a),r=.0565,y=.305+.004*sin(i*4.65),tilt=sin(i*3.49)*.95;
          const pose=[x,y,z,tilt,i*1.23,tilt*.83];
          for(let k=0;k<2;k++){
            const dome=new T.SphereGeometry(r,13,5,0,PI*2,k?H:0,H);
            put(head,dome,k?dairy:candy[i%8],...pose)
          }
          put(head,new T.CylinderGeometry(r*1.03,r*1.03,.007,14),night,...pose);
        }
        // The toy sits in a turquoise launch tray while the claw opens.
        disk(.271,.176,.182,.016,sea);
        disk(.28,.159,.166,.01,mint);
        hoop(head,0,.287,.01,.126,.011,ice,'y',true);
        box(head,0,.561,.01,.561,.026,.067,.011,night);
        trolley=bone(head);
        box(trolley,0,.548,0,.125,.026,.065,.009,edge);
        box(trolley,0,.548,-.034,.057,.013,.006,.003,ice);
        line=bone(head);
        cyl(line,0,-.05,0,.008,.008,.1,night,'y',false,10);
        shaft=bone(head);
        cyl(shaft,0,.018,0,.024,.036,.034,mint);
        cyl(shaft,0,.002,0,.043,.043,.018,lemon);
        for(let s of [-1,1]){
          let hook=bone(head);hands.push([hook,s]);
          const path=[[0,.004],[.048,-.024],[.06,-.064],[.035,-.09],[.041,-.059],[.032,-.037],[-.006,-.01]];
          applique(hook,path.map(([x,y])=>[s*x,y]),0,0,0,.021,0xb4cbf2,0,0,0,.004);
          cyl(hook,0,0,0,.017,.017,.031,night,'z');
          cyl(hook,0,0,0,.009,.009,.034,ice,'z');
        }
        // A tiny duck mascot for Astro to rescue from the capsule machine.
        prize=bone(head);
        ell(prize,0,.001,0,.073,.071,.063,gold,0,0,0,false,20);
        ell(prize,0,.009,-.006,.071,.065,.066,0xffdb2b,0,0,0,false,20);
        ell(prize,0,-.019,-.065,.034,.014,.019,0xff6812);
        ell(prize,0,-.023,-.064,.028,.011,.016,0xd74512);
        for(let s of [-1,1]){
          ell(prize,s*.029,.005,-.065,.009,.012,.007,0x1c0d23);
          ell(prize,s*.029+.002,.01,-.071,.003,.003,.002,0xfffcef);
          ell(prize,s*.044,-.012,-.054,.011,.006,.005,0xff6b42);
          ell(prize,s*.067,-.031,0,.016,.026,.029,0xffc100,.13,0,-s*.34);
          ell(prize,s*.028,-.062,-.017,.023,.011,.026,0xff7e1d);
        }
        // A tiny folded-feather tail makes the prize recognizable from behind.
        ell(prize,0,-.016,.063,.028,.014,.026,0xffb220,-.56,0,0,false,12);
        ell(prize,0,-.008,.062,.025,.013,.024,0xffdf34,-.76,0,0,false,12);
        // Candy marquee, a real ball-top stick, and buttons on ear pads.
        disk(.57,.373,.367,.028,night);
        disk(.586,.38,.377,.018,ice,true);
        disk(.613,.373,.38,.047,red);
        disk(.637,.346,.37,.022,punch);
        disk(.651,.325,.345,.013,dairy);
        for(let side of [-1,1]){
          cyl(head,0,.596,.38*side,.069,.069,.027,night,'z',false,24);
          cyl(head,0,.596,.394*side,.06,.06,.014,rasp,'z',false,24);
          star(head,0,.596,.403*side,.054,lemon,'z',side);
        }
        for(let i=0;i<3;i++){
          let ring=bone(head);
          for(let k=0;k<10;k++){
            const a=2*PI*(i+3*k+.5)/30;
            if(Math.abs(sin(a))<.205)continue;
            ell(ring,.378*sin(a),.613,.01+.378*cos(a),.014,.014,.014,0xffec95,0,0,0,true,8)
          }
          lights.push(ring)
        }
        disk(.658,.095,.103,.025,night);
        disk(.672,.064,.08,.024,sea);
        stick=aerial;aerial.position.set(0,.677,.01);
        cyl(aerial,0,.033,0,.019,.023,.082,night);
        ell(aerial,0,.075,0,.056,.056,.056,ruby,0,0,0,false,20);
        ell(aerial,.019,.092,-.049,.013,.012,.008,0xffecba,0,0,0,true,10);
        for(let s of [-1,1]){
          cyl(head,s*.478,0,.021,.113,.113,.023,night,'x',false,24);
          if(s>0){
            box(head,s*.497,0,.021,.031,.054,.167,.01,mint);
            box(head,s*.498,0,.021,.03,.167,.054,.01,mint);
            cyl(head,s*.516,0,.021,.02,.02,.005,sea,'x');
          }else for(let j of [-1,1]){
            cyl(head,s*.492,j*.023,.021+j*.04,.041,.041,.017,edge,'x');
            cyl(head,s*.501,j*.023,.021+j*.04,.032,.032,.026,j<0?gold:red,'x');
          }
        }
      },
      suit(body,pelvis,arms,legs,fabric){
        // Coin hubs on Astro’s boots.
        for(const {foot,s} of legs){
          cyl(foot,s*.139,.004,0,.032,.032,.012,gold,'x',false,20);
          star(foot,s*.146,.004,0,.024,0xffef99,'x',s)
        }
        // Pixel heart in a recessed eight-bit enamel plate.
        box(body,0,.243,-.224,.239,.233,.073,.036,rasp);
        box(body,0,.243,-.253,.222,.21,.031,.015,ice);
        box(body,0,.243,-.266,.203,.189,.019,.009,night);
        const pixels=['0110110','1111111','1111111','0111110','0011100','0001000'];
        pixels.forEach((row,j)=>[...row].forEach((b,i)=>{
          if(b==='1')box(body,(i-3)*.023,.244+(.0575-.023*j),-.279,.022,.022,.007,0,j===1&&i===4?dairy:0xff346b,0,0,0,true)
        }));
        // The whole jetpack is a working cabinet, from the two-color
        // rim around the screen down to the ledge between the exhausts.
        box(body,0,.209,.184,.372,.309,.121,.036,red);
        box(body,0,.226,.236,.308,.245,.048,.021,mint);
        box(body,0,.232,.257,.271,.188,.029,.013,night);
        box(body,0,.231,.271,.234,.156,.007,.003,0x18142d);
        for(let k=0;k<2;k++)for(let j=0;j<5;j++)box(body,.043*(j-2),.289-.021*k,.277,.038,.016,.005,0,[0xff4566,0xffab25,0x48ccff,0xb276ff,0xff68b1][(k+j)%5],0,0,0,true);
        for(let side of [-1,1]){
          const lit=bone(body);targets.push([side,lit]);
          box(lit,.086*side,.268,.282,.041,.019,.006,0,0xfffce2,0,0,0,true)
        }
        bat=bone(body);puck=bone(body);
        box(bat,0,0,0,.062,.009,.008,.004,ice,0,0,0,true);
        ell(puck,0,0,0,.009,.009,.006,0xfffbea,0,0,0,true,10);
        box(body,0,.35,.222,.343,.057,.114,.021,night);
        box(body,0,.351,.277,.297,.029,.016,.007,lemon);
        for(let i=-2;i<=2;i++)box(body,i*.051,.351,.285,.016,.023,.005,.002,punch,0,0,-.55);
        box(body,0,.104,.256,.335,.058,.12,.017,punch);
        box(body,0,.126,.263,.333,.044,.128,.016,dairy);
        knob=bone(body,-.094,.144,.303);
        cyl(knob,0,.016,0,.008,.008,.044,night);
        ell(knob,0,.045,0,.021,.021,.021,ruby);
        for(let j of [-1,1])cyl(body,.079+j*.03,.149,.302,.023,.023,.014,j<0?gold:mint);
      },
      settle(u){return -.045*u},
      pose({t,run,air,shot,jet,burst,wave,pride,rush,cycle,stride,climb,fall,vertical,landing,surf,walk,wind,head,body,arms,legs,fabric}){
        const c=(t%4+4)%4;
        const ease=x=>{let a=Math.max(0,Math.min(x,1));return a*a*(3-2*a)};
        const ramp=(start,end)=>ease((c-start)/(end-start));
        const lift=1-ramp(.74,1.6)+ramp(2.56,3.57),open=ramp(1.6,1.87)-ramp(2.22,2.55);
        const x=lift*.118*sin(t*PI*.5+.15),y=.36+.067*lift;
        const top=y+.073+.042*open;
        trolley.position.set(x,0,.01);
        line.position.set(x,.54,.01);line.scale.y=(.54-top)*10;
        shaft.position.set(x,top,.01);
        for(let [arm,s] of hands){arm.position.set(x+s*.029,top,.01);arm.rotation.z=s*(open*.49-.035)}
        prize.position.set(x,y,.01);
        prize.rotation.set(.025-.08*jet,.44*cos(t*PI*.5)+.16*wave*wind,.085*sin(t*PI)*lift+.13*pride*sin(t*13));
        stick.rotation.set(.24*sin(t*PI)-.31*burst-.2*jet,0,-.49*sin(t*PI*.5)+.2*stride*run);
        for(let i=0;i<3;i++)lights[i].visible=i!==(Math.floor(t*6)%3);
        const m=t%2;
        for(const [side,lit] of targets)lit.visible=Math.abs(m-(side>0?.5:1.5))<.065;
        bat.position.set(.068*sin(PI*t+.37),.171,.279);
        puck.position.set(.087*sin(PI*t+.37),.184+.064*(1-Math.abs((m*2)%2-1)),.28);
        knob.rotation.z=-.41*cos(t*PI+.37);
      }
    }
  }

// Dial Tone. Hollow violet polycarbonate over a routed three-dimensional board.
function costume5(){
  const grape=0x9761ff,orchid=0xccacff,blueberry=0x443594,plum=0x231944,
    pcb=0x007977,teal=0x1fe1c8,emerald=0x03a497,chartreuse=0xcaff4d,
    custard=0xffde64,punch=0xff426c,coral=0xff6732,ceramic=0xf4f0ff,silver=0xcddee6;
  let handset,voice,heart,ring,coils;
  const dial={keys:[],icons:[],icon:0,hit:-1};
  const digit=dial.keys,breath=[],dots=[];
  const material=new T.ShaderMaterial({
    transparent:true,depthWrite:false,
    vertexShader:`
    varying vec3 N;
    void main(){
      N=normalize(normalMatrix*normal);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,
    fragmentShader:`
    varying vec3 N;
    void main(){
      vec3 n=normalize(N);
      float rim=pow(1.-abs(n.z),2.);
      vec3 color=mix(vec3(.52,.28,1.),vec3(.91,.83,1.),pow(rim,1.3));
      float s=dot(n,normalize(vec3(-.44,.68,.66)));
      float q=pow(max(0.,s),90.)+.52*pow(max(0.,dot(n,normalize(vec3(.86,-.4,.31)))),60.);
      float stripe=.13*smoothstep(.35,.94,n.y)*(1.-smoothstep(.1,.3,abs(n.x-.24)));
      gl_FragColor=vec4(mix(color,vec3(.97,1.,1.),min(1.,q+stripe)),min(.94,.215+.79*rim+.73*q+stripe));
    }`
  });
  function glaze(g,geo,x=0,y=0,z=0){
    const m=new T.Mesh(geo,material);m.position.set(x,y,z);m.renderOrder=4;g.add(m);return m
  }
  function wire(g,pts,r,c,n=16,lit=false){
    put(g,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new V(...p))),n,r,6),c,0,0,0,0,0,0,lit)
  }
  const xyz=(a,b,r=.31)=>[r*1.055*cos(b)*sin(a),.008+r*.98*sin(b),.011+r*cos(b)*cos(a)];
  function axis(g,a,b,r=.31){
    const h=bone(g,...xyz(a,b,r));h.rotation.set(-b,a,0,'YXZ');return h
  }
  function chip(p,x,y,z,w,h,n=5){
    box(p,x,y,z,w,h,.027,.004,0x15162f);
    box(p,x-w*.31,y+h*.27,z+.014,.013,.013,.002,.001,silver);
    for(let s of [-1,1])for(let j=0;j<n;j++)
      box(p,x+s*w*.516,y+(j-(n-1)/2)*h/n,z-.004,.023,h/(n*2),.014,.002,silver)
  }
  function board(head,bars){
    ell(head,0,.008,.011,.315,.295,.3,pcb,0,0,0,false,40);
    for(let s of [-1,1]){
      for(let j=0;j<8;j++){
        const a=.18+j*.157,k=j%3;
        const path=[[a,-.94],[a,-.53],[a+.14,-.39],[a+.14,.28],[a,.42],[a,.73],[a+.35,.96],[a+.35,1.12]];
        const pts=path.map(([x,y])=>xyz(s*x,y,.3025));
        wire(head,pts,.0045,k?0x55ecad:custard,32,k===0);
        for(let end of [0,7])ell(head,...pts[end],.014,.014,.014,custard,0,0,0,false,8)
      }
      for(let j=0;j<4;j++){
        const anchor=axis(head,s*(.65+.46*j),j%2?.55:-.05,.308);
        chip(anchor,0,0,.005,j%2?.068:.09,.112);
        for(let k of [-1,1]){
          cyl(anchor,.03*k,.086,0,.014,.014,.035,k>0?coral:teal,'z',false,10);
          cyl(anchor,.03*k,.086,.02,.01,.01,.008,silver,'z',false,10)
        }
      }
      const cap=axis(head,.81*s,.53,.316);
      cyl(cap,0,0,0,.04,.04,.076,0x1f44ac,'z',false,18);
      cyl(cap,0,0,.04,.038,.038,.009,silver,'z',false,18);
      for(let i=0;i<2;i++)box(cap,0,0,.046,.047,.004,.004,0,gray,0,0,i*H);
      wire(head,[[s*.38,-.02,0],[s*.333,.1,.09],[s*.205,.17,.214],[s*.111,.174,.305],[s*.064,.02,.324]],.013,s<0?punch:custard,22);
      wire(head,[[s*.345,-.058,0],[s*.256,-.14,.157],[s*.13,-.2,.251],[s*.106,-.116,.294]],.011,teal,18);
      // Extruded rails and upper contacts, visible above the dark visor.
      for(let j=0;j<3;j++){
        wire(head,[[s*.333,.005,-.118],[s*.247,.197,-.116-j*.018],[s*.115,.31,-.084-j*.025],[s*.062,.32,.038-j*.026]],.009,[coral,chartreuse,teal][j],16)
      }
      for(let k=0;k<3;k++){
        const light=axis(head,(.65+.19*k)*s,-.42,.315);
        box(light,0,0,0,.049,.051,.029,.008,plum);
        const led=bone(light,0,0,.013);dots.push(led);
        box(led,0,0,0,.032,.03,.016,.004,[chartreuse,ceramic,punch][k],0,0,0,true)
      }
    }
    // Ribbon connector over the visor. The chips have real leads above and below.
    const bridge=bone(head,0,.275,-.13);
    bridge.rotation.x=.47;
    box(bridge,0,0,0,.233,.077,.039,.008,pcb);
    chip(bridge,0,.002,-.006,.117,.056,3);
    box(bridge,0,0,-.024,.128,.063,.013,.005,plum);
    for(let j=0;j<5;j++){
      let led=bone(bridge,(j-2)*.022,.001,-.032);
      box(led,0,0,0,.014,.032,.005,.002,[teal,chartreuse,custard,coral,punch][j],0,0,0,true);
      dots.push(led)
    }
    for(let s of [-1,1])for(let j=0;j<3;j++)
      box(bridge,s*.088,.021*(j-1),-.02,.037,.011,.012,.003,custard);
    const bus=axis(head,0,.87,.307);
    box(bus,0,0,0,.154,.112,.043,.014,emerald);
    chip(bus,0,0,.031,.092,.085,4);
    for(let j=0;j<3;j++)box(bus,(j-1)*.022,0,.047,.012,.037,.007,.003,j===1?ceramic:chartreuse,0,0,0,true);
    // Under the clear rear panel, an LCD and all the pins feeding it.
    const panel=axis(head,0,.108,.307);
    box(panel,0,0,0,.342,.193,.048,.026,plum);
    for(let s of [-1,1])for(let j=0;j<8;j++)
      box(panel,s*.169,(j-3.5)*.019,-.01,.034,.01,.022,.003,custard);
    box(panel,0,0,.026,.312,.153,.016,.01,0x89aa4c);
    box(panel,0,0,.036,.301,.142,.006,.003,0xcaff5d,0,0,0,true);
    const lcdInk=0x264532;
    heart=bone(panel,-.033,0,.042);
    const b=['0110110','1111111','1111111','0111110','0011100','0001000'];
    b.forEach((line,row)=>[...line].forEach((v,col)=>{if(+v)box(heart,(col-3)*.017,(2.5-row)*.017,0,.016,.016,.004,0,lcdInk,0,0,0,true)}));
    dial.icons.push(heart);
    const patterns=[
      ['1000001','1100011','1111111','1011101','1111111','0101010','0011100'],
      ['0011100','0111110','1100011','1100011','1111111','1001001','1001001'],
      ['0011100','0010110','0011111','1011100','1111110','0111110','0011100']
    ];
    for(const pat of patterns){
      const pixel=bone(panel,-.033,0,.042);
      pat.forEach((row,j)=>[...row].forEach((v,i)=>{
        if(+v)box(pixel,(i-3)*.017,(3-j)*.017,0,.016,.016,.004,0,lcdInk,0,0,0,true)
      }));
      pixel.visible=false;dial.icons.push(pixel)
    }
    for(let j=0;j<3;j++){
      const g=bars[j];panel.add(g);g.position.set(.057+j*.026,-.029+j*.012,.044);
      g.traverse(m=>{if(m.__chunks){
        for(const a of m.__chunks)if(a)for(let k=0;k<a.rgb.length;k+=3)a.rgb.splice(k,3,.02,.06,.027)
      }});
      // This pivot retains the existing charge animation.
      if(g.__chunks)for(const a of g.__chunks)if(a){
        for(let k=0;k<a.pos.length;k+=3){a.pos[k]*=.411;a.pos[k+1]*=.48+j*.46;a.pos[k+2]*=.44}
      }
    }
    const ribbon=axis(head,0,-.39,.303);
    chip(ribbon,0,0,0,.13,.052,3);
    glaze(head,new T.SphereGeometry(1,52,34).scale(.404,.38,.387),0,.008,.011);
    // Seam, bolts and a slim highlight molded into the transparent housing.
    for(let s of [-1,1]){
      const anchor=axis(head,s*.56,.003,.385);
      cyl(anchor,0,0,0,.029,.029,.018,blueberry,'z',false,12);
      cyl(anchor,0,0,.012,.018,.018,.013,silver,'z',false,12);
      box(anchor,0,0,.02,.027,.005,.003,0,plum,0,0,-.5)
    }
    wire(head,Array.from({length:22},(_,j)=>xyz(-1.5+j/7,-.705,.387)),.008,orchid,30);
    for(let j=0;j<2;j++)wire(head,Array.from({length:6},(_,i)=>xyz(-.592+j*.36+i*(j?.014:.051),.55+i*.009,.389)),.008,0xdcfbff,10,true)
  }
  function hook(head){
    // Curved receiver with a molded spine, twin speakers and visible wiring.
    handset=bone(head,0,.459,.006);
    const rail=(x,y=0,z=0)=>[x,y-.85*x*x,z];
    const path=(r,y=0,z=0)=>new T.TubeGeometry(new T.CatmullRomCurve3(Array.from({length:17},(_,i)=>new V(...rail((i-8)*.045,y,z)))),25,r,22);
    glaze(handset,path(.077));
    for(let j=0;j<4;j++)put(handset,path(.014,.036*cos(j*H),.037*sin(j*H)),[punch,chartreuse,teal,custard][j],0,0,0);
    put(handset,path(.025),blueberry,0,0,0);
    put(handset,path(.005,.054,-.055),0xeee5ff,0,0,0,0,0,0,true);
    for(let s of [-1,1]){
      for(let j=0;j<2;j++){
        const x=s*(.132+.026*j);
        const tie=bone(handset,x,-.85*x*x,0);
        tie.rotation.z=-Math.atan(x*1.7);
        cyl(tie,0,0,0,.081,.081,j?.014:.023,j?orchid:red,'x',false,28)
      }
      const pod=bone(handset,s*.348,-.111,.001);
      pod.rotation.z=-s*.54;
      cyl(pod,0,-.027,0,.094,.133,.135,red,'y',false,30);
      cyl(pod,0,-.092,0,.133,.128,.026,plum,'y',false,30);
      cyl(pod,0,-.116,0,.13,.126,.029,chartreuse,'y',false,30);
      cyl(pod,0,-.133,0,.105,.1,.01,blueberry,'y',false,28);
      ell(pod,0,.035,0,.094,.056,.095,red,0,0,0,false,24);
      hoop(pod,0,.039,0,.089,.008,orchid,'y');
      cyl(pod,0,.079,0,.056,.058,.025,plum,'y',false,22);
      for(let j=0;j<6;j++)cyl(pod,.035*sin(j*PI/3),.093,.035*cos(j*PI/3),.007,.007,.006,silver,'y',false,8);
      cyl(pod,0,.094,0,.015,.014,.006,chartreuse,'y',true,10);
      // Twin hook switches compressed by the handle until a call arrives.
      const cradle=bone(head,s*.229,.282,0);
      cradle.rotation.z=-s*.54;
      box(cradle,0,0,0,.143,.092,.211,.035,blueberry);
      for(let k of [-1,1])box(cradle,0,.042,k*.083,.112,.102,.051,.024,red);
      cyl(cradle,0,.05,0,.042,.049,.07,teal);
      // An offset volume dial on each ear.
      hoop(head,s*.469,.001,.021,.114,.008,chartreuse,'x');
      for(let j=0;j<9;j++){
        const a=-1.16+j*.29;
        box(head,s*.451,.144*cos(a),.144*sin(a)+.021,.026,.018,.01,.003,orchid,a)
      }
    }
    rod(handset,[-.38,-.1,0],[-.444,-.088,0],.025,plum,.019,false,14);
    ell(handset,-.428,-.091,0,.022,.022,.022,chartreuse);
    // One soft coiled flex. Stretch at both ends keeps the jack seated.
    const port=bone(head,-.417,.098,.056);
    cyl(port,0,0,0,.037,.049,.111,plum,'x');
    cyl(port,-.06,0,0,.031,.031,.041,chartreuse,'x');
    const pts=[];
    for(let i=0;i<=128;i++){
      const u=i/128,phi=u*16*PI,amp=.036*Math.min(1,u*13,(1-u)*13);
      pts.push([-.403-.132*sin(PI*u)-.089*u+amp*sin(phi),.366-.268*u+.056*sin(PI*u)+amp*cos(phi)*.29,.055*u+amp*cos(phi)])
    }
    coils=bone(head,0,.098,0);
    wire(coils,pts.map(([x,y,z])=>[x,y-.098,z]),.011,chartreuse,155);
    // Ring lamps on the cradle.
    for(let s of [-1,1]){
      let led=bone(head,.231*s,.278,-.118);
      box(led,0,0,0,.056,.04,.018,.009,chartreuse,0,0,-s*.46,true);
      breath.push(led)
    }
  }
  function keypad(body){
    // The keyboard is the rear face of the phone, inset between its
    // translucent engine rails. The same case supports the keys and jets.
    const pad=dial.pad=bone(body,0,.214,.173);
    box(pad,0,0,-.007,.358,.353,.094,.037,red);
    box(pad,0,0,.039,.328,.347,.056,.027,red);
    box(pad,0,0,.053,.302,.328,.035,.017,orchid);
    box(pad,0,0,.060,.282,.309,.028,.014,plum);
    // Seam and miniature screw heads molded into the casing.
    for(const s of [-1,1])for(const j of [-1,1]){
      cyl(pad,s*.151,j*.149,.066,.007,.007,.005,blueberry,'z',false,12);
      box(pad,s*.151,j*.149,.069,.009,.002,.002,0,orchid,0,0,.56)
    }
    const masks=['ABCFED','BC','ABGED','ABGCD','FGBC','AFGCD','AFGECD','ABC','ABCDEFG','ABCFGD'];
    for(let k=0;k<12;k++){
      let col=k%3-1,row=k/3|0;
      const key=bone(pad,.087*col,.106-.071*row,.079);
      digit.push(key);
      box(key,0,0,0,.076,.061,.029,.012,k===9?teal:k===11?punch:k===10?chartreuse:ceramic);
      if(k===9){
        for(let j=0;j<3;j++)box(key,0,0,.015,.033,.006,.004,.001,plum,0,0,j*PI/3)
      }else if(k===11){
        for(const s of [-1,1]){
          box(key,.008*s,0,.015,.005,.033,.004,.001,ceramic,0,0,-.24);
          box(key,0,.006*s,.015,.033,.005,.004,.001,ceramic)
        }
      }else {
        const lines=[[0,1,0],[1,.5,1],[1,-.5,1],[0,-1,0],[-1,-.5,1],[-1,.5,1],[0,0,0]];
        for(let part of masks[(k+1)%11]){
          const [x,y,u]=lines[part.charCodeAt(0)-65];
          box(key,x*.009,y*.016,.016,u?.005:.022,u?.018:.005,.004,0,plum)
        }
      }
    }
    ring=bone(pad,0,0,.076);
    box(ring,0,0,0,.084,.068,.008,.003,0xbfff18,0,0,0,true);
    voice=bone(body,0,.235,-.164);
    for(let s of [-1,1]){
      // The end caps connect the circuit rails directly to the nozzles.
      const side=bone(body,s*.169,.207,.202);
      cyl(side,0,-.013,0,.036,.037,.242,pcb,'y',false,18);
      cyl(side,0,.112,0,.032,.04,.03,blueberry,'y',false,18);
      ell(side,0,.128,0,.032,.019,.032,teal);
      for(let j=0;j<3;j++)cyl(side,0,.078-.024*j,0,.038,.038,.011,j===1?teal:chartreuse,'y',false,20);
      for(let j=0;j<3;j++)box(side,s*.035,-.052,.011*(j-1),.007,.065,.004,.001,j===1?chartreuse:custard);
      box(side,s*.033,-.048,0,.011,.024,.027,.004,plum);
      cyl(side,0,-.101,0,.042,.048,.033,blueberry,'y',false,18);
      cyl(side,0,-.092,0,.043,.044,.007,teal,'y',true,18);
      glaze(side,new T.CylinderGeometry(.045,.045,.201,24),0,.009,0);
      for(let j=0;j<2;j++)box(voice,s*(.143+.029*j),0,-.046,.016,.036+.04*j,.015,.006,chartreuse,0,0,0,true)
    }
  }
  return {
    dial,tint:grape,eyes:'#caff4d',stripe:false,chin:true,scarf:false,openShell:true,
    map:{[red]:grape,[darkred]:blueberry,[pearl]:orchid,[white]:0xb9eced,[ink]:plum,[navy]:0x25235b,[gray]:0x6049c1,[cyan]:teal,[sun]:chartreuse,[steel]:0x248b96,[orange]:0xdd42a4},
    helmet(head,aerial,bars){board(head,bars);hook(head)},
    suit(body,pelvis,arms,legs,fabric){
      keypad(body);
      for(let {foot,knee,s} of legs){
        // Clear heel with a visible signal strip in the toe.
        box(foot,0,-.011,-.234,.155,.06,.016,.008,blueberry);
        for(let j=0;j<3;j++)box(foot,.041*(j-1),-.012,-.243,.027,.027,.006,.002,[punch,custard,teal][j],0,0,0,true);
        hoop(foot,.144*s,.004,0,.032,.007,teal,'x');
        box(knee,0,-.005,-.106,.08,.067,.016,.006,plum);
        for(let j=0;j<3;j++)box(knee,.022*(j-1),-.016+.006*j,-.116,.012,.017+.012*j,.006,.002,chartreuse,0,0,0,true);
      }
      for(let {s,elbow,arm} of arms){
        cyl(elbow,0,-.046,0,.094,.098,.029,red,'y',false,18);
        for(let j=0;j<3;j++)box(elbow,(j-1)*.034,-.044,-.092,.011,.025,.012,.003,chartreuse,0,0,0,true);
        glaze(arm,new T.SphereGeometry(1,20,14).scale(.126,.127,.131),0,-.034,0)
      }
    },
    settle(u){return -.084*u},
    pose({t,run,rush,landing,burst,wave,pride,stride,jet}){
      const call=Math.pow(Math.max(0,cos((t-.85)*PI*.5)),6);
      const bob=Math.max(.85*wave,pride,call);
      const pick=.034*bob*(.74+.26*cos(t*28));
      handset.position.y=.459+pick;
      handset.rotation.z=.066*bob*sin(26*t);
      coils.scale.y=1+(pick-.4*handset.rotation.z)/.269;
      dial.icons.forEach((ico,id)=>{
        ico.visible=dial.icon===id;
        ico.scale.setScalar(id?1+.045*cos(t*6.28):1+.111*bob+.049*cos(t*6.28))
      });
      voice.scale.y=.87+.38*bob*sin(19*t);
      breath.forEach((b,j)=>{b.scale.x=.48+.7*bob+.21*cos(18*t+j)});
      dots.forEach((v,j)=>v.scale.setScalar(.79+.26*sin(6.28*t-j*1.9)));
      const count=t*3,sequence=[7,0,5,1,8,3,9,6,10,2,4,11],active=dial.hit>=0?dial.hit:sequence[Math.floor(count)%12];
      digit.forEach((key,i)=>{key.position.z=.079-(i===active?dial.hit>=0?.011:.009*sin(PI*(count%1)):0)});
      ring.position.x=digit[active].position.x;ring.position.y=digit[active].position.y;
    }
  }
}

function costume6(){
  const signal=0xe93235, cherry=0xa5162b, enamel=0x085c56, glassy=0x103949,
    iron=0x192135, brass=0xffbb3c, gilt=0xffdf83, umber=0xb96023, pale=0xfff5d9,
    silver=0xd4ddec, lamp=0xfff7ac;
  const wheels=[],steam=[],cranks=[],train=[];
  let chick,shut,heart;
  function driver(parent,x,y,z,s,r,hub,crank){
    const g=bone(parent,x,y,z);wheels.push(g);
    const d=(off,radius,width,c)=>cyl(g,s*off,0,0,radius,radius,width,c,'x',false,24);
    d(0,r,.03,iron);d(.014,r*.95,.014,brass);
    d(.022,r*.79,.01,cherry);
    for(let j=0;j<4;j++)box(g,.027*s,0,0,.014,.185*r,1.67*r,.004,red,j*PI/4);
    d(.034,r*.39,.018,brass);d(.045,r*.272,.012,iron);
    if(!crank)star(g,.052*s,0,0,.243*r,gilt,'x',s);
    else d(.054,.013,.014,silver);
    if(hub)ell(g,.041*s,-r*.52,0,.011,.17*r,.52*r,brass);
  }
  function engine(head){
    // The main cab slips over the crown. The pitched roof extends past the boiler.
    for(const chunk of head.__chunks)if(chunk)
      for(let i=1;i<chunk.pos.length;i+=3)if(chunk.pos[i]>.247)chunk.pos[i]=.247;
    box(head,0,.217,.072,.67,.17,.592,.042,enamel);
    box(head,0,.151,.331,.495,.249,.126,.035,red);
    box(head,0,.065,.374,.51,.026,.066,.011,brass);
    for(const s of [-1,1]){
      box(head,s*.333,.211,.068,.045,.105,.411,.008,brass);
      box(head,s*.355,.211,.068,.014,.079,.385,.006,glassy);
      for(const d of [-1,1])box(head,s*.36,.212,.068+.084*d,.01,.066,.146,.004,0xffc257,0,0,0,true);
      for(let i=-1;i<=1;i++)box(head,s*.364,.211,.068+.169*i,.014,.092,.013,.005,brass);
      box(head,s*.114,.165,.399,.204,.169,.039,.018,brass);
      box(head,s*.114,.164,.414,.173,.14,.026,.012,glassy);
      if(s<0){
        box(head,s*.114,.162,.424,.159,.123,.018,.008,0xffd36a,0,0,0,true);
        box(head,s*.114,.162,.434,.016,.129,.012,.005,umber);
        box(head,s*.114,.162,.434,.168,.016,.012,.005,umber)
      }
    }
    // A tiny conductor with a peaked cap at the half-open cab window.
    chick=bone(head,.114,.145,.416);
    ell(chick,0,0,0,.063,.062,.061,0xffcb2e,0,0,0,false,18);
    ell(chick,0,-.015,.061,.027,.013,.02,0xff7016);
    shut=bone(chick,0,.005,0);
    for(const s of [-1,1]){
      ell(shut,.027*s,0,.054,.008,.012,.007,iron);
      ell(chick,.048*s,-.011,.039,.011,.007,.006,0xfa7435)
    }
    cyl(chick,0,.055,0,.064,.048,.034,enamel,'y',false,18);
    cyl(chick,0,.042,0,.055,.054,.009,brass,'y',false,18);
    ell(chick,0,.037,.046,.049,.005,.032,iron);
    star(chick,0,.056,.059,.012,brass);
    function roof(y,r,c){
      const pts=[];
      for(let i=-10;i<=10;i++)pts.push([i*r*.1,.063*(1-i*i*.01)]);
      for(let i=10;i>=-10;i--)pts.push([i*r*.1,.063*(1-i*i*.01)-.032]);
      applique(head,pts,0,y,.051,c===brass?.73:.74,c,0,0,0,.009);
    }
    roof(.267,.357,brass);roof(.291,.37,iron);
    for(let s of [-1,1])box(head,.364*s,.284,.051,.043,.046,.78,.018,red);
    // Brass lantern over the visor.
    box(head,0,.285,-.291,.199,.138,.151,.04,cherry);
    const lens=(r,d,z,c)=>cyl(head,0,.313,z,r,r,d,c,'z',false,36);
    lens(.107,.128,-.329,iron);lens(.103,.054,-.388,brass);
    lens(.086,.021,-.413,umber);lens(.079,.019,-.423,gilt);
    ell(head,0,.313,-.43,.073,.073,.029,lamp,0,0,0,true,22);
    ell(head,.013,.324,-.444,.048,.051,.019,0xfffff3,0,0,0,true,22);
    for(let s of [-1,1]){
      box(head,s*.183,.27,-.327,.189,.026,.029,.008,brass,0,0,-s*.16);
      ell(head,s*.28,.256,-.328,.027,.027,.025,brass)
    }
    // Bell-mouthed chimney, rounded lip, recessed opening.
    const disk=(y,a,b,h,c)=>cyl(head,0,y,-.106,a,b,h,c,'y',false,32);
    disk(.354,.107,.146,.045,red);
    disk(.384,.089,.108,.02,brass);
    disk(.423,.088,.082,.069,iron);
    disk(.485,.153,.088,.063,iron);
    disk(.539,.136,.154,.048,red);
    disk(.566,.143,.14,.02,brass);
    disk(.577,.116,.116,.006,0x100f23);
    hoop(head,0,.579,-.106,.129,.012,gilt,'y');
    // Polished steam dome and two brass organ whistles.
    for(const s of [-1,1]){
      const h=s>0?.118:.076;
      cyl(head,.211*s,.346,.164,.052,.067,.054,red);
      cyl(head,.211*s,.372+h*.5,.164,.03,.03,h,brass);
      cyl(head,.211*s,.366+h,.164,.034,.032,.025,umber);
      cyl(head,.211*s,.382+h,.164,.036,.036,.019,brass);
      cyl(head,.211*s,.393+h,.164,.023,.023,.006,iron)
    }
    cyl(head,0,.388,.195,.094,.101,.085,red,'y',false,24);
    ell(head,0,.427,.195,.094,.055,.094,red,0,0,0,false,24);
    cyl(head,0,.395,.195,.102,.102,.018,brass,'y',false,24);
    for(let i=0;i<3;i++){
      const g=bone(head);steam.push(g);
      ell(g,0,0,0,.068,.05,.06,pale,0,0,0,false,14);
      ell(g,-.037,.013,.012,.044,.042,.04,pale);
      ell(g,.036,.01,-.005,.044,.044,.038,pale);
      ell(g,-.002,.034,.006,.039,.032,.039,pale);
    }
    heart=bone(head);
    applique(heart,[[-.046,.019],[-.036,.035],[-.018,.039],[0,.026],[.018,.039],[.036,.035],[.046,.019],[.043,.002],[0,-.042],[-.043,.002]],0,0,0,.028,0xff6785,0,0,0,.009);
    // Striped cowcatcher tucked beneath the mouth of the locomotive.
    box(head,0,-.25,-.233,.436,.086,.129,.032,iron);
    box(head,0,-.23,-.308,.411,.034,.046,.012,brass);
    for(let i=-3;i<=3;i++)
      box(head,i*.047,-.263,-.328,.029,.069,.03,.009,red,.42,0,i*.044);
    box(head,0,-.299,-.343,.393,.024,.038,.01,cherry);
    for(const s of [-1,1]){
      driver(head,s*.463,0,.021,s,.144,true,false);
      cyl(head,s*.235,-.232,-.292,.043,.043,.048,red,'z');
      cyl(head,s*.235,-.232,-.32,.028,.028,.014,brass,'z')
    }
  }
  function railway(g){
    // A narrow brass window in the jet casing. The mountains and tunnels
    // nest in its recess, with the locomotive passing behind the portals.
    box(g,0,.207,.184,.442,.301,.114,.036,iron);
    box(g,0,.208,.230,.430,.277,.033,.015,brass);
    box(g,0,.208,.241,.409,.249,.022,.010,0x117db4);
    cyl(g,.119,.275,.253,.033,.033,.006,0xffcd44,'z',true,20);
    for(const [x,y,w,c] of [[-.114,.268,.088,0x305584],[.051,.254,.112,0x244371],[-.028,.307,.12,0x4892ae]]){
      const z=y===.307?.265:.255;
      applique(g,[[-w,.162-y],[0,0],[w,.162-y]],x,y,z,.006,c,0,0,0,.001);
      applique(g,[[-w*.32,(.162-y)*.32],[0,.002],[w*.32,(.162-y)*.32],[.012,-.029],[0,-.041],[-.016,-.029]],x,y,z+.004,.004,pale,0,0,0,.001)
    }
    for(const s of [-1,1]){
      // Brass bands tie the tunnel portals into the side of the boiler.
      box(g,.204*s,.196,.184,.041,.214,.119,.019,enamel);
      for(const y of [.126,.269])box(g,.204*s,y,.184,.046,.022,.124,.010,brass);
      for(let i=0;i<2;i++){
        const x=s*(.111+.055*i);
        cyl(g,x,.208,.256,.002,.017,.079+i*.03,enamel,'y',false,8);
        cyl(g,x,.241+i*.013,.256,.002,.016,.076,0x2cc085,'y',false,8)
      }
      box(g,.183*s,.174,.269,.054,.112,.078,.014,glassy);
      box(g,.165*s,.19,.307,.022,.073,.019,.006,brass);
      box(g,.181*s,.236,.271,.072,.019,.072,.008,enamel);
    }
    box(g,0,.128,.273,.398,.029,.055,.009,umber);
    for(let i=-3;i<=3;i++)box(g,i*.058,.113,.293,.023,.042,.020,.004,cherry);
    box(g,0,.145,.274,.396,.012,.058,.003,gilt);
    for(let i=0;i<3;i++){
      const car=bone(g,0,.179,.285);
      train.push(car);
      box(car,0,0,0,.078,.033,.022,.006,i===1?0xff8f12:red);
      if(!i){
        box(car,.021,.023,0,.036,.04,.020,.004,red);
        box(car,.021,.029,.012,.019,.019,.006,.002,lamp,0,0,0,true);
        box(car,.021,.044,0,.048,.011,.029,.003,iron);
        cyl(car,-.022,.025,0,.01,.006,.02,iron,'y',false,8)
      }else{
        box(car,0,.021,0,.077,.023,.020,.004,i===1?0xff9e1a:cherry);
        for(let j=-1;j<=1;j++)box(car,.023*j,.021,.012,.014,.014,.005,.002,lamp,0,0,0,true);
        box(car,0,.035,0,.083,.01,.029,.003,iron);
      }
      for(let s of [-1,1])cyl(car,.022*s,-.016,.011,.012,.012,.009,iron,'z',false,10)
    }
  }
  return {
    tint:signal,eyes:'#8bfff2',stripe:false,chin:false,scarf:false,
    map:{[red]:signal,[darkred]:cherry,[pearl]:enamel,[white]:glassy,[sun]:brass,[navy]:iron,[ink]:0x152033,[orange]:cherry,[gray]:0x273951,[steel]:silver,[cyan]:0xffe3a0},
    helmet(head){engine(head)},
    suit(body,pelvis,arms,legs){
      railway(body);
      for(const {s,elbow} of arms){
        cyl(elbow,0,-.054,0,.097,.099,.019,brass,'y',false,16);
        cyl(elbow,0,-.079,0,.102,.104,.019,red,'y',false,16)
      }
      for(const {s,foot,knee} of legs){
        box(knee,0,-.003,-.104,.077,.065,.02,.009,brass);
        for(let j=-1;j<=1;j++)box(knee,j*.021,-.003,-.113,.011,.045,.007,.003,iron);
        for(const z of [-.118,.033])driver(foot,.138*s,-.038,z,s,.069,false,true);
        const axle=bone(foot,.196*s,-.038,-.0425);
        cranks.push(axle);
        box(axle,0,0,0,.016,.024,.153,.007,silver);
        for(const z of [-.0755,.0755]){
          cyl(axle,0,0,z,.022,.022,.018,brass,'x',false,12);
          cyl(axle,.012*s,0,z,.012,.012,.011,iron,'x',false,12)
        }
        box(foot,0,-.015,-.225,.186,.029,.04,.012,red);
        for(const x of [-.067,.067])cyl(foot,x,-.015,-.247,.021,.021,.012,brass,'z',false,12)
      }
    },
    settle(u){return .012*u},
    pose({t,run,wave,pride,rush,burst,cycle,shot,landing}){
      const a=PI*(cycle*(.5+3*run)+.36*burst);
      for(const g of wheels)g.rotation.x=-a;
      for(const g of cranks){
        g.position.y=-.038+.031*cos(a);
        g.position.z=-.0425-.031*sin(a)
      }
      chick.rotation.set(.11*sin(7*t),.39*sin(t*PI),.085*sin(4.712*t));
      chick.position.y=.147+.007*sin(2*PI*t)+.008*wave-.012*landing;
      shut.scale.y=1-.93*Math.max(0,1-Math.abs(cycle-1.42)*9,1-Math.abs(cycle-6.42)*9);
      for(let i=0;i<3;i++){
        const u=(cycle*(.75+.75*run)+i/3)%1,g=steam[i];
        g.position.set(.031*sin(u*PI*2.36),.577+u*.181,.206*u-.106+u*.22*rush);
        const scale=sin(PI*u)**.59;
        const love=i===0?Math.min(1,(wave+pride)*1.02):0;
        g.scale.setScalar(scale*(.85+.15*rush)*(1-love));
        g.visible=love<.999;
        if(!i){
          heart.visible=love>.001;heart.position.copy(g.position);heart.scale.setScalar(scale*1.26*love);
          heart.rotation.z=.2*cos(u*PI*2)
        }
        const c=train[i],v=(.51+t*(.375+.25*run)-.151*i+1)%1;
        c.position.x=.296-.592*v;
        const f=Math.max(0,Math.min(1,(.201-Math.abs(c.position.x))/.069));
        c.scale.set(f,Math.sqrt(f),1);c.visible=f>.008
      }
    }
  }
}

function costume7(){
  const enamel=0x2452d1, midnight=0x101b43, lining=0x152c73, ice=0xeffaff,
    moon=0xc9dfff, mail=0x7f9bcd,gun=0x455885,
    honey=0xffbc2c,lightGold=0xffe578,amber=0xca6714,ivory=0xfff3c0,
    scarlet=0xe72448,wine=0x94183d,velvet=0xbd113a,gem=0x27ebff;
  const trick={amount:0,tug(t){
    const gust=sin(23*t);
    cloak.rotation.x=-.554-.195*gust*gust;
    cloak.rotation.z=.09*gust
  }};
  let grill,cloak,hatch,dragon,blink,arch,capeAngle=0,paws;
  // Curved armor plates and fabric. Wind both surfaces explicitly.
  function skin(g,fn,n,m,col,back=false){
    const attr=[],idx=[],d=n+1;
    for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
      attr.push(...fn(i/n,j/m));
      if(!i||!j)continue;
      const b=j*d+i;
      if(back)idx.push(b-d-1,b,b-d,b-d-1,b-1,b);
      else idx.push(b-d-1,b-d,b,b-d-1,b,b-1);
    }
    const f=new T.BufferGeometry();f.setAttribute('position',new T.Float32BufferAttribute(attr,3));
    f.setIndex(idx);f.computeVertexNormals();put(g,f,col,0,0,0)
  }
  function braid(g,p,n,r,c,round=false){
    const pts=Array.from({length:n+(round?0:1)},(_,i)=>new V(...p(i/n)));
    const curve=new T.CatmullRomCurve3(pts,round);
    put(g,new T.TubeGeometry(curve,n*2,r,7,round),c,0,0,0)
  }
  function badge(g,x,y,z,r,edge,c){
    let path=[];
    for(let i=0;i<10;i++){
      const a=i*PI/5,k=r*(i%2?.525:1);
      path.push([sin(a)*k,cos(a)*k])
    }
    applique(g,path,x,y,z,.014,edge,0,0,0,r*.055);
    applique(g,path.map(([a,b])=>[a*.80,b*.80]),x,y,z+.011,.009,c,0,0,0,r*.036)
  }
  function crown(h){
    const c=bone(h,0,.317,.025);
    // Velvet lining, rolled foot and a six-point band shaped to the helmet.
    ell(c,0,.095,0,.222,.149,.222,velvet,0,0,0,false,32);
    cyl(c,0,.025,0,.238,.251,.076,amber,'y',false,48);
    hoop(c,0,-.002,0,.25,.021,lining,'y');
    const shape=(u,v,sh=0)=>{
      const a=u*2*PI,b=Math.abs(sin(3*a)),high=(1-b**.77)**1.39,
            y=.031+(.098+high*(.174+.027*cos(2*a)))*v,
            r=.239+.121*y+.395*y*y+sh;
      return [sin(a)*r,y,-cos(a)*r]
    };
    skin(c,(u,v)=>shape(u,v),96,5,honey,true);
    skin(c,(u,v)=>shape(u,v,-.027),96,5,amber);
    skin(c,(u,v)=>shape(u,1,-.027*v),96,1,lightGold,true);
    braid(c,u=>shape(u,1,-.008),96,.015,lightGold,true);
    for(let i=0;i<6;i++){
      const a=i*PI/3;
      const [x,y,z]=shape(i/6,1,-.007);
      ell(c,x,y,z,.029,.032,.029,lightGold,0,0,0,false,16);
      ell(c,x-.008,y+.012,z-.017,.009,.01,.011,ivory,0,0,0,true,8);
      const k=bone(c,sin(a)*.264,.121,-cos(a)*.264);
      k.rotation.set(.18,PI-a,0,'YXZ');
      if(i%3===0){
        cyl(k,0,0,.007,.074,.068,.025,amber,'z',false,20);
        cyl(k,0,0,.022,.062,.068,.016,lining,'z',false,24);
        badge(k,0,.003,.037,.056,lightGold,gem);
      }else{
        const pts=[[0,.058],[.035,0],[0,-.058],[-.035,0]];
        applique(k,pts,0,0,.007,.015,amber);
        applique(k,pts.map(([x,y])=>[x*.76,y*.77]),0,0,.018,.013,scarlet);
        ell(k,.003,.014,.031,.009,.016,.004,ivory,0,0,-.18,true,10);
      }
      const b=a+PI/6;
      ell(c,sin(b)*.255,.082,-cos(b)*.255,.017,.017,.017,lightGold,0,0,0,false,10)
    }
    hoop(c,0,.021,0,.247,.018,lightGold,'y');
    hoop(c,0,.049,0,.248,.007,amber,'y');
  }
  function visor(h){
    // The edge of the folded steel grille stays clear of the rounded display.
    grill=bone(h,0,0,.011);
    function q(u,v,o=0){
      const a=u*2-1,b=Math.abs(a),s=a<0?-1:1;
      const k=Math.min(1,b/.6),arc=Math.min(1,Math.max(0,(b-.6)/.2))*H;
      const wing=Math.max(0,b-.8)*5;
      const x=s*(.341*k+(.079+o)*sin(arc));
      const z=-.51+.105*k**1.31+.124*(1-cos(arc))+.298*wing-o*cos(arc);
      const top=-.095-.029*k+.065*(arc/H)+.097*wing;
      const ht=.163-.04*k+.013*(arc/H)-.052*wing;
      return [x,top-v*ht,z]
    }
    const layer=(a,b,c,off=0)=>skin(grill,(u,v)=>q(u,a+(b-a)*v,off),60,2,c);
    layer(0,.102,lightGold);layer(.102,.18,gun);layer(.18,.78,moon);
    layer(.78,.885,mail);layer(.885,1,lining);
    skin(grill,(u,v)=>q(u,v,-.023),60,3,gun,true);
    for(let i=0;i<=1;i++){
      skin(grill,(u,v)=>q(u,i,-.023*v),60,1,i?gun:honey,i===0);
      braid(grill,u=>q(u,i,-.003),60,i?.01:.011,i?honey:lightGold);
    }
    for(const s of [-1,1]){
      // Six deeply-set vents and small rivets on the cheeks.
      for(let j=0;j<3;j++){
        const t=.5+s*(.065+.064*j);
        const a=q(t,.19,.004),b=q(t,.76,.004);
        const c=bone(grill,(a[0]+b[0])*.5,(a[1]+b[1])*.5,a[2]);
        c.rotation.y=s*(.2+.043*j);
        box(c,0,0,0,.038,a[1]-b[1],.014,.007,gun);
        box(c,0,.002,-.005,.026,a[1]-b[1]-.012,.012,.006,midnight)
      }
      for(let j=0;j<2;j++)ell(grill,...q(.5+s*(.248+.109*j),.49,.003),.014,.014,.014,honey,0,0,0,false,12);
      cyl(h,s*.444,0,.021,.134,.134,.014,honey,'x',false,28);
      for(let i=0;i<8;i++){
        const a=i*PI/4;
        ell(h,s*.461,.119*sin(a),.021+.119*cos(a),.011,.012,.012,honey,0,0,0,false,10)
      }
    }
    box(grill,0,-.174,-.512,.03,.166,.027,.012,honey);
    box(grill,0,-.178,-.527,.013,.135,.009,.004,lightGold);
  }
  function cape(body){
    // The thrusters sit under the mantle. No separate armor or pack behind the cloth.
    for(let s of [-1,1]){
      box(body,s*.154,.148,.158,.112,.196,.084,.031,midnight);
      cyl(body,s*.164,.052,.181,.045,.051,.044,honey);
      cyl(body,s*.164,.029,.181,.043,.046,.014,gun);
      cyl(body,s*.164,.021,.181,.032,.032,.006,gem,'y',true);
    }
    cloak=bone(body,0,.365,.17);
    function drape(u,v,d=0){
      const x=u*2-1,k=Math.abs(x);
      const w=.225+v*.158+.037*sin(PI*v)-.016*(1-v)**8;
      const len=.684-.056*k+.036*cos(x*PI*3);
      const y=-v*len+.024*k*k+(.012-.03*k*k)*(1-v)**6;
      // Keep an area of unpleated cloth under the stitched arch.
      const side=Math.min(1,Math.max(0,(Math.abs(x*w)-.169)/.112));
      const hem=Math.min(1,Math.max(0,(-y-.405)/.28));
      const z=.054-.032*side*side+.053*hem*hem
        +(.011*side+.014*hem)*cos(x*PI*3)+.006*(1-v)**6;
      return [x*w,y,z+d]
    }
    skin(cloak,(u,v)=>drape(u,v),36,20,scarlet,true);
    skin(cloak,(u,v)=>drape(u,v,-.015),36,20,wine);
    function yoke(u,v) {
      const [x,y,z]=drape(u,0);
      return [x*(1-.11*v),y+.018*sin(PI*v),z*(1-v)-.033*v]
    }
    skin(cloak,yoke,36,5,scarlet);
    for(let side of [0,1]){
      skin(cloak,(u,v)=>drape(side,u,-.015*v),20,1,amber,side===0);
      braid(cloak,v=>yoke(side,v),6,.014,amber);
      braid(cloak,v=>drape(side,v,-.004),20,.013,amber);
      braid(cloak,v=>drape(.033+.934*side,v*.946,.004),20,.009,honey);
    }
    braid(cloak,u=>drape(u,1,-.004),48,.015,velvet);
    braid(cloak,u=>drape(.006+.988*u,.946,.004),48,.013,lightGold);
    for(let i=0;i<3;i++){
      const u=.5+i/3-1/3;
      const [x,y,z]=drape(u,.817,.004);
      const star=bone(cloak,x,y,z-.003);
      star.rotation.x=-.21;
      star.scale.z=.61;
      badge(star,0,0,0,.036,honey,lightGold);
    }
    // Ermine collar fastens beneath the chin.
    for(let i=0;i<24;i++){
      if(i>=11&&i<=13)continue;
      const a=i*PI/12;
      ell(body,.217*sin(a),.372+.017*cos(a),.202*cos(a),.058,.053,.055,ice,0,0,0,false,12);
      if(!(i%3))ell(body,.27*sin(a),.369+.017*cos(a),.253*cos(a),.012,.014,.013,midnight,0,0,0,false,9)
    }
    for(let s of [-1,1]){
      cyl(body,s*.114,.322,-.218,.045,.043,.03,honey,'z',false,16);
      ell(body,s*.114,.321,-.238,.025,.025,.017,scarlet)
    }
  }
  function castle(){
    // A castle embroidered directly onto the mantle. The star shutter rolls
    // out of the gold sill while the little gatekeeper ducks into the pocket.
    arch=bone(cloak,0,-.219,.054);
    const rim=[[-.111,-.104],[-.111,.017],[-.102,.06],[-.076,.096],[-.041,.117],[0,.125],[.041,.117],[.076,.096],[.102,.06],[.111,.017],[.111,-.104]];
    applique(arch,rim,0,0,.002,.004,honey,0,0,0,.003);
    applique(arch,rim.map(([x,y])=>[x*.87,y*.9]),0,0,.007,.003,midnight,0,0,0,.002);
    for(let s of [-1,1]){
      const tower=[[-.022,-.098],[-.022,.054],[-.031,.058],[-.031,.093],[-.015,.093],[-.015,.073],[-.007,.073],[-.007,.093],[.007,.093],[.007,.073],[.015,.073],[.015,.093],[.031,.093],[.031,.058],[.022,.054],[.022,-.098]];
      applique(arch,tower,.14*s,0,.002,.006,lightGold,0,0,0,.002);
      box(arch,.14*s,.021,.008,.014,.039,.006,.003,wine);
      for(let j=0;j<3;j++)box(arch,.14*s,-.026-j*.026,.007,.013,.013,.005,.002,amber,0,0,.7854);
      for(let j=0;j<5;j++){
        const a=.323+j*.282;
        ell(arch,s*.127*sin(a),.016+.127*cos(a),.005,.005,.005,.004,ivory,0,0,0,false,8)
      }
    }
    badge(arch,0,.158,.008,.033,honey,ivory);
    dragon=bone(arch,0,.011,.006);
    paws=bone(arch,0,-.078,.014);
    const leaf=0x60e99f,fern=0x159c78;
    ell(dragon,0,0,.037,.084,.079,.067,leaf,0,0,0,false,20);
    ell(dragon,0,-.037,.087,.06,.033,.042,0xc8ff9a,0,0,0,false,18);
    blink=bone(dragon,0,.008,.09);
    for(let s of [-1,1]){
      rod(dragon,[.048*s,.046,.029],[.077*s,.106,.018],.024,lightGold,.006,false,10);
      ell(dragon,.078*s,.029,.034,.041,.023,.022,fern,0,0,.59*s);
      ell(dragon,.021*s,-.026,.126,.006,.007,.005,fern);
      ell(blink,.036*s,0,0,.013,.018,.012,midnight);
      ell(blink,.036*s-.002,.006,.011,.004,.005,.004,ivory,0,0,0,true,8);
      ell(dragon,.067*s,-.018,.075,.012,.007,.006,0xff98ac,0,s*.34,0,true,8);
      ell(paws,.065*s,0,.004,.022,.018,.013,leaf);
    }
    hatch=bone(arch,0,-.094,.013);
    const plank=rim.map(([x,y])=>[x*.88,.094+y*.912]);
    applique(hatch,plank,0,0,0,.004,lining,0,0,0,.001);
    badge(hatch,0,.101,.005,.061,honey,lightGold);
    box(arch,0,-.103,.011,.329,.021,.025,.009,honey);
    box(arch,0,-.1,.021,.318,.009,.01,.004,lightGold);
    for(let s of [-1,1])ell(arch,.161*s,-.104,.012,.013,.014,.013,lightGold)
  }
  function gate(open){
    const k=Math.min(1,open*1.85),peek=Math.max(0,(open-.48)/.52);
    hatch.visible=k<.996;
    hatch.scale.y=1-.995*k;
    dragon.visible=paws.visible=peek>.016;
    dragon.scale.set(.74+.26*peek,.74+.26*peek,.42*peek);
    dragon.position.z=-.057+.068*peek;
    paws.scale.setScalar(peek);
  }
  return {
    trick,tint:enamel,eyes:'#6AF9FF',stripe:false,scarf:false,chin:true,
    map:{[red]:enamel,[darkred]:lining,[pearl]:moon,[white]:gun,[sun]:honey,[orange]:velvet,[cyan]:gem,[gray]:lining,[navy]:midnight,[ink]:midnight,[steel]:mail},
    helmet(head){crown(head);visor(head)},
    suit(body,pelvis,arms,legs,fabric){
      cape(body);castle();
      for(let {arm,elbow,s} of arms){
        ell(arm,0,.008,0,.14,.104,.137,moon,0,0,0,false,22);
        cyl(arm,0,-.026,0,.136,.14,.031,honey,'y',false,24);
        cyl(arm,0,-.061,0,.13,.122,.044,mail,'y',false,24);
        cyl(arm,0,-.081,0,.122,.124,.018,lightGold,'y',false,24);
        cyl(arm,0,-.099,0,.122,.114,.03,gun,'y',false,24);
        const seal=bone(arm,s*.132,-.029,0);seal.rotation.y=s*H;
        cyl(seal,0,0,0,.071,.071,.028,honey,'z',false,22);
        cyl(seal,0,0,.014,.059,.06,.008,lining,'z',false,22);
        badge(seal,0,.001,.023,.047,honey,lightGold);
        cyl(elbow,0,-.054,0,.094,.106,.064,moon,'y',false,20);
      }
      for(let {knee,foot,s} of legs){
        box(knee,0,.005,-.097,.139,.116,.041,.031,moon);
        box(knee,0,.005,-.121,.052,.052,.018,.008,honey,0,0,PI/4);
        box(foot,0,.027,-.18,.232,.073,.109,.036,mail);
        box(foot,0,.058,-.175,.21,.025,.058,.012,lightGold);
        cyl(foot,s*.145,.004,0,.037,.037,.018,honey,'x',false,16)
      }
    },
    settle(u){
      const open=(1-trick.amount)*(1-u);
      cloak.rotation.x=capeAngle*(1-u);
      grill.rotation.x=.983*open;
      gate(open);
      return -.043*u
    },
    pose({t,rush,wave,pride,landing,stride,run,cue,arms,burst,climb}){
      const guard=trick.amount;
      grill.rotation.x=.983*(1-guard);
      capeAngle=-.08-.026*sin(t*3.14)-.43*rush+.027*landing
        -.264*pride-.081*climb-(cue==='lab'||cue==='swim'?.24:0);
      // Gather the folds as he runs. Keep the trailing hand outside the cape.
      cloak.scale.x=1-.21*Math.max(run,burst);
      for(const {s,arm} of arms){
        const wind=Math.max(0,Math.min(1,(-arm.rotation.x-.22)*1.85));
        arm.rotation.z+=s*wind*(.27*run+.135*burst);
      }
      cloak.rotation.set(capeAngle,.04*run*stride,.024*sin(t*4));
      const peep=Math.max(.65+.35*cos(PI*t),wave,pride);
      dragon.position.y=-.022+.038*peep;
      dragon.rotation.set(.077*sin(5*t),.24*sin(3.14159*t),.106*cos(5*t)+.21*wave);
      gate(1-guard);
      blink.scale.y=1-.969*Math.max(0,1-11*Math.abs(t%3.4-2));

    }
  }
}

// Neon Kitsune. A lacquered festival mask with an illuminated fan of foxfire.
function costume8(){
  const sakura=0xff267d,blush=0xff98c7,petal=0xfff6f6,moon=0xdaf2ff,
    blue=0x34fff0,gold=0xffc448,flame=0xfc559e,plum=0x291541,indigo=0x422076,
    purple=0x8a50ff,rose=0xc81b69,obsidian=0x160f2b;
  const ears=[],trick={amount:0};
  let bell,fan,plumes;
  const clamp=x=>Math.min(1,Math.max(0,x)),smooth=x=>clamp(x)**2*(3-2*clamp(x));
  function pipe(g,path,r,c,lit=false,n=14){
    const curve=new T.CatmullRomCurve3(path.map(p=>new V(...p)));
    put(g,new T.TubeGeometry(curve,n,r,7),c,0,0,0,0,0,0,lit)
  }
  function diamond(g,x,y,z,w,h,c,k=.006){
    applique(g,[[0,h],[w,0],[0,-h],[-w,0]],x,y,z,k,c,0,0,0,k*.38)
  }
  function ear(head,s){
    const g=bone(head,s*.226,.262,-.043);
    ears.push({s,g});
    // Overlapping nested swept triangles give the curled rim a generous bevel.
    const shape=[[-.132,.052],[-.089,.141],[.004,.232],[.111,.32],[.167,.34],[.184,.289],[.186,.166],[.167,.056],[.126,-.039],[.077,-.075],[-.037,-.066]];
    const layer=(k,z,d,c,r,x0=.038,y0=.124)=>{
      applique(g,shape.map(([x,y])=>[s*(x0+(x-x0)*k),y0+(y-y0)*k]),0,0,z,d,c,0,0,0,r)
    };
    layer(1,0,.088,plum,.032);layer(.952,-.04,.068,petal,.023);
    layer(.753,-.073,.034,indigo,.015);layer(.62,-.091,.019,red,.012);
    layer(.48,-.103,.014,obsidian,.009);
    const spark=[[0,.04],[.013,.117],[.04,.095],[.119,.224],[.109,.125],[.073,.073],[.124,.095],[.105,.038],[.047,.006]];
    applique(g,spark.map(([x,y])=>[x*s,y]),0,0,-.119,.012,blue,0,0,0,.004);
    pipe(g,[[s*-.093,.112,-.064],[s*.005,.222,-.067],[s*.124,.32,-.062]],.008,blue,true);
    layer(.695,.068,.024,red,.014);layer(.543,.087,.012,indigo,.009);
    diamond(g,.062*s,.133,.101,.034,.069,gold,.008);
    diamond(g,.062*s,.133,.111,.019,.038,blue,.005);
    // Pair of gold piercings on one folded ear.
    if(s<0)for(let i=0;i<2;i++){
      const x=s*(.177-i*.012),y=.139-i*.063;
      hoop(g,x,y,0,.073,.014,gold,'y');
      ell(g,x,y,-.074,.016,.017,.014,i?blue:petal,0,0,0,true,10)
    }
  }
  function hood(head){
    const brow=bone(head,0,.243,-.239);
    ell(brow,0,.008,.03,.396,.15,.225,petal,0,0,0,false,38);
    for(const s of [-1,1]){
      ear(head,s);
      // Ivory cheek sweeps curl around the outside of the visor.
      const cheek=bone(head,s*.352,0,-.286);cheek.rotation.y=-s*.54;
      function inset(pts,z,c,w=.009,r=.004){
        applique(cheek,pts.map(([x,y])=>[s*x,y]),0,0,z,w,c,0,0,0,r)
      }
      inset([[-.008,.108],[.036,.182],[.099,.212],[.083,.084],[.118,.042],[.067,.031],[.118,-.012],[.055,-.066],[.071,-.098],[-.008,-.123],[.003,.002]],0,plum,.082,.012);
      inset([[-.006,.1],[.047,.167],[.087,.191],[.075,.073],[.106,.047],[.044,.034],[.105,-.008],[.041,-.058],[.054,-.085],[.003,-.108],[.011,.009]],-.046,petal,.025,.011);
      inset([[.009,.04],[.058,.11],[.066,.154],[.034,.123],[.009,.086]],-.065,red);
      inset([[.011,-.002],[.074,-.009],[.036,-.033],[.01,-.03]],-.067,red,.006,.003);
      ell(cheek,s*.024,-.061,-.072,.013,.013,.008,gold,0,0,0,true,12);
      // Almond eyes and lacquer slashes follow the curved forehead.
      const e=bone(brow,s*.19,.008,0);
      const eye=(pts,z,c,d=.008,r=.004)=>applique(e,pts.map(([x,y])=>[.90*x*s,y]),0,0,z+.018,d,c,0,0,0,r,.9);
      eye([[-.108,-.02],[-.055,-.021],[.038,.03],[.135,.079],[.1,.026],[.046,-.006],[-.012,-.023],[-.072,-.035]],-.017,red,.012,.006);
      eye([[-.112,-.008],[-.089,.026],[.023,.071],[.078,.069],[.041,.057],[-.04,.029]],-.024,red);
      eye([[-.107,-.021],[-.046,-.016],[.033,.025],[.107,.052],[.049,-.001],[-.005,-.023],[-.058,-.03]],-.033,plum,.009);
      eye([[-.072,-.021],[-.019,-.01],[.053,.021],[.013,-.006],[-.037,-.023]],-.041,blue,.006,.002);
      // Wrap the extruded enamel around the brow before batching to the head.
      const layer=e.__chunks[0],pp=layer.pos,nn=layer.normal;
      for(let i=0;i<pp.length;i+=3){
        const x=pp[i]+e.position.x,y=pp[i+1],f=Math.sqrt(Math.max(.02,1-(x/.396)**2-(y/.15)**2));
        pp[i+2]+=.03-.225*f-.9*pp[i]*pp[i];
        nn[i]-=nn[i+2]*(.225*x/(.396*.396*f)-1.8*pp[i]);
        nn[i+1]-=nn[i+2]*(.225*y/(.15*.15*f));
        const norm=Math.hypot(nn[i],nn[i+1],nn[i+2])||1;
        for(let j=0;j<3;j++)nn[i+j]/=norm
      }
      pipe(brow,[[0,-.028,-.191],[s*.037,-.056,-.176],[s*.072,-.042,-.181]],.006,plum);
      // Ear disk ring and rear markings.
      hoop(head,s*.47,0,.021,.115,.008,blue,'x',true);
      for(let i=0;i<2;i++){
        const xx=s*(.243+i*.047);
        ell(head,xx,.023,.011+Math.sqrt(1-(xx/.404)**2)*.386,.026,.085-i*.015,.009,red,0,s*(.65+i*.17),s*.38);
      }
    }
    const gem=bone(brow,0,.056,-.179);
    gem.rotation.x=.46;
    diamond(gem,0,0,0,.053,.072,red,.017);
    diamond(gem,0,0,-.012,.036,.054,gold,.009);
    diamond(gem,0,0,-.021,.022,.037,blue,.008);
    applique(brow,[[-.043,-.009],[0,-.045],[.043,-.009],[.027,.003],[-.027,.003]],0,0,-.19,.042,plum,0,0,0,.012);
    ell(brow,.011,-.01,-.221,.016,.005,.004,petal,0,0,.15,true,10);
    // Inlaid gateway on the back shell.
    const sigil=bone(head,0,.121,.371);
    sigil.rotation.x=-.34;
    for(let s of [-1,1]){
      box(sigil,s*.062,0,0,.026,.132,.022,.006,red,0,0,s*.087);
      box(sigil,s*.062,-.055,0,.034,.025,.034,.005,plum);
    }
    box(sigil,0,.019,.008,.165,.02,.029,.005,red);
    pipe(sigil,[[-.102,.074,-.005],[-.05,.063,.005],[0,.06,.011],[.05,.063,.005],[.102,.074,-.005]],.016,plum);
    pipe(sigil,[[-.097,.077,.009],[0,.064,.026],[.097,.077,.009]],.006,blue,true);
    diamond(sigil,0,-.022,.02,.021,.03,gold,.01)
  }
  function armor(body,arms,legs){
    // Shrine bell, braided climbing cord and short scalloped spaulders.
    bell=bone(body,0,.381,-.238);
    hoop(bell,0,-.019,0,.021,.006,gold);
    ell(bell,0,-.067,0,.047,.045,.046,gold,0,0,0,false,18);
    hoop(bell,0,-.064,0,.047,.006,0xffe791,'y');
    pipe(bell,[[-.02,-.082,-.042],[0,-.085,-.043],[.02,-.082,-.042]],.004,plum,false,8);
    for(const s of [-1,1]){
      const loop=[[0,0,0],[s*.08,.026,.007],[s*.115,0,.012],[s*.083,-.019,0],[s*.022,-.003,0]];
      pipe(bell,loop,.014,rose);
      pipe(bell,loop.map(([x,y,z])=>[x,y+.003,z-.008]),.008,red);
      pipe(bell,[[s*.019,-.011,0],[s*.078,-.046,.013],[s*.129,-.047,.035]],.009,red);
      ell(bell,s*.131,-.047,.035,.014,.014,.015,gold);
      const {arm,elbow}=arms.find(a=>a.s===s);
      const shoulder=bone(arm,s*.074,.005,0);
      shoulder.rotation.z=-s*.55;
      for(let j=0;j<2;j++){
        const pauldron=bone(shoulder,s*j*.04,-j*.034,0);
        box(pauldron,0,.008,0,.145,.061,.205,.028,j?plum:moon);
        box(pauldron,0,-.014,0,.153,.018,.212,.009,j?blue:red)
      }
      cyl(elbow,0,-.05,0,.094,.1,.029,indigo,'y',false,18);
      hoop(elbow,0,-.055,0,.099,.006,blue,'y',true);
      const {foot,knee}=legs.find(a=>a.s===s);
      diamond(knee,0,0,-.109,.032,.045,plum,.013);
      diamond(knee,0,0,-.119,.017,.029,blue,.009);
      for(let j=0;j<3;j++)ell(foot,(j-1)*.053,-.019,-.231,.013,.033,.012,red,0,0,(j-1)*.37);
      box(foot,0,-.08,-.222,.133,.016,.012,.006,blue,0,0,0,true);
      cyl(foot,s*.143,.004,0,.023,.023,.012,blue,'x',true);
    }
    ell(bell,0,0,0,.029,.024,.027,gold);
    // The fan is anchored to the narrow obi and the star is the hub.
    box(body,0,.142,.154,.366,.166,.094,.041,indigo);
    for(const s of [-1,1]){
      box(body,s*.145,.159,.185,.098,.199,.092,.034,plum,0,0,-s*.12);
      box(body,s*.151,.102,.215,.089,.026,.043,.01,gold);
      box(body,s*.148,.137,.218,.09,.012,.034,.005,blue,0,0,0,true);
    }
    cyl(body,0,.214,.184,.144,.155,.119,plum,'z',false,26);
    cyl(body,0,.214,.242,.118,.118,.045,indigo,'z',false,24);
    hoop(body,0,.214,.263,.112,.009,gold,'z');
    hoop(body,0,.214,.269,.088,.006,blue,'z',true);
    star(body,0,.214,.271,.069,red,'z');
    star(body,0,.214,.272,.052,blue,'z')
  }
  // A single animated mesh for all nine tails. The center curls downward.
  // The other eight uncurl in pairs from sockets around the rear roundel.
  function makeFan(body){
    const n=28,sides=16,count=(n+1)*sides*9,idx=[];
    const geo=new T.BufferGeometry(),positions=new T.BufferAttribute(new Float32Array(count*3),3);
    const uv=new Float32Array(count*2),si=[],co=[];
    for(let j=0;j<sides;j++){si.push(sin(2*PI*j/sides));co.push(cos(2*PI*j/sides))}
    for(let k=0;k<9;k++)for(let i=0;i<=n;i++)for(let j=0;j<sides;j++){
      const a=(k*(n+1)+i)*sides+j,b=a+(j===sides-1?1-sides:1);
      uv[a*2]=i/n;uv[a*2+1]=co[j];
      if(i<n)idx.push(a,b,a+sides,b,b+sides,a+sides)
    }
    geo.setAttribute('uv',new T.BufferAttribute(uv,2));
    geo.setAttribute('position',positions.setUsage(T.DynamicDrawUsage));geo.setIndex(idx);
    const time={value:0};
    const mat=new T.ShaderMaterial({
      uniforms:{clock:time},side:T.DoubleSide,
      vertexShader:`
        varying vec2 q;varying vec3 N;
        void main(){
          N=normalMatrix*normal;
          q=uv;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,
      fragmentShader:`
        varying vec2 q;varying vec3 N;uniform float clock;
        void main(){
          vec3 m=normalize(N);float z=abs(m.z);
          float u=q.x, v=abs(q.y);
          float line=u+.067*cos(7.*v)-.029*v;
          vec3 aqua=vec3(.14,1.,.98),rose=vec3(1.,.14,.51),cream=vec3(.99,.945,1.);
          float l=.67+.33*max(0.,dot(m*sign(m.z),normalize(vec3(.42,.54,.63))));
          vec3 c=mix(vec3(.13,.052,.25),vec3(.52,.21,.94),smoothstep(.12,.81,u));
          c=mix(c,rose,smoothstep(.60,.65,line));
          c=mix(c,cream,smoothstep(.69,.71,line));
          c=mix(c,aqua,smoothstep(.79,.985,u));
          float stroke=1.-smoothstep(.012,.018,abs(line-.56));
          float spot=1.-smoothstep(.078,.094,abs(u-.455)+.179*v);
          float cut=1.-smoothstep(.042,.056,abs(u-.455)+.149*v);
          float spark=pow(.5+.5*cos(12.*u-clock),12.);
          vec3 edge=mix(aqua,cream,spark);
          c=mix(c*l,edge,max(stroke,spot*(1.-cut)));
          c+=rose*cut;
          c+=.38*pow(1.-z,2.)*mix(rose,aqua,u);
          c+=.36*pow(max(0.,dot(m*sign(m.z),normalize(vec3(.36,.53,.71)))),55.)*vec3(1.,.9,1.);
          gl_FragColor=vec4(c,1.);
        }`
    });
    const mesh=new T.Mesh(geo,mat);mesh.frustumCulled=false;
    body.add(mesh);plumes=mesh;
    const paths=[
      [[0,.133,.204],[0,.01,.343],[-.102,-.149,.367],[.079,-.232,.344],[.135,-.226,.379]],
      [[.042,.291,.208],[.067,.449,.442],[.278,.717,.58],[.29,.961,.474],[.203,1.136,.38]],
      [[.085,.24,.207],[.243,.322,.444],[.605,.409,.385],[.702,.676,.327],[.642,.93,.268]],
      [[.087,.187,.2],[.326,.183,.387],[.696,.19,.352],[.891,.311,.313],[1.005,.51,.262]],
      [[.072,.141,.206],[.3,.034,.359],[.592,-.082,.348],[.822,-.061,.277],[.979,.083,.216]]
    ];
    const center=Array.from({length:n+1},()=>new V()),v=new V(),h=new V(),r=new V();
    function follow(t,rush=0,walk=0,jet=0,pride=0,settle=0,swim=0){
      plumes.visible=true;const full=clamp(trick.amount),wind=t*PI*.75;
      time.value=2*PI*t;
      for(let k=0;k<9;k++){
        const i=k-4,b=Math.abs(i),d=i<0?-1:1;
        const stretch=b===0||b===2?1:smooth((full-[0,.12,0,0,.26][b])/.74);
        const outer=b===2?1-full:0;
        const [p,q,m,a,e]=paths[b],phase=wind+b*.71+.64*d;
        const wave=sin(phase)*.068+walk*.037;
        const flutter=cos(phase+.21)*.064;
        for(let j=0;j<=n;j++){
          const u=j/n,l=1-u,w0=l**4,w1=4*u*l*l*l,w2=6*u*u*l*l,w3=4*u*u*u*l,w4=u**4;
          let x=p[0]*w0+q[0]*w1+m[0]*w2+a[0]*w3+e[0]*w4;
          let y=p[1]*w0+q[1]*w1+m[1]*w2+a[1]*w3+e[1]*w4;
          let z=p[2]*w0+q[2]*w1+m[2]*w2+a[2]*w3+e[2]*w4;
          const swish=sin(phase-u*3.1+walk)*.057*u;
          x=(x+u*u*wave+outer*.107*u+.032*pride*u*u+swish*.5)*(1-.148*rush*u);
          y+=b?u*(flutter+swish+.06*pride)-outer*.22*u-.245*rush*u*(b===4?.07:1):.02*u*flutter+.042*rush*u;
          z+=u*(.022*sin(phase-u*PI)+.218*rush+.07*jet)+.017*pride;
          y+=.14*swim*u;
          // Avoid sweeping the tail through the arms during a backward swing.
          if(b>1)z+=.086*Math.max(0,walk*d)*sin(PI*u);
          z+=settle*(.391-z);
          if(b===1)x+=settle*.29*u;
          center[j].set(d*(p[0]+(x-p[0])*stretch),p[1]+(y-p[1])*stretch,p[2]+(z-p[2])*stretch)
        }
        const thick=(b===0?.103:b===1?.102:b===2?.118+outer*.041:.11)*stretch;
        for(let j=0;j<=n;j++){
          const u=j/n;
          const radius=thick*(.31*(1-u)+.942*Math.pow(sin(PI*u),1.13)*(.47+.88*u))*(1-.22*smooth((u-.68)/.265));
          const c=center[j];
          v.subVectors(center[Math.min(n,j+1)],center[Math.max(0,j-1)]).normalize();
          h.set(-v.y,v.x,0).normalize();
          r.crossVectors(v,h).normalize();
          for(let a=0;a<sides;a++){
            const index=(k*(n+1)+j)*sides+a,X=radius*co[a],Z=radius*.9*si[a];
            positions.setXYZ(index,c.x+h.x*X+r.x*Z,c.y+h.y*X+r.y*Z,c.z+r.z*Z*(.79-.31*settle))
          }
        }
      }
      positions.needsUpdate=true;geo.computeVertexNormals()
    }
    return follow
  }
  return {
    trick,tint:sakura,eyes:'#65fff6',chin:true,scarf:false,stripe:false,
    map:{[red]:sakura,[darkred]:rose,[pearl]:petal,[white]:moon,[ink]:plum,[navy]:obsidian,[sun]:blue,[orange]:indigo,[cyan]:flame,[steel]:purple,[gray]:indigo},
    helmet(head){hood(head)},
    suit(body,pelvis,arms,legs){armor(body,arms,legs);fan=makeFan(body)},
    stow(){plumes.visible=false},
    settle(u){fan(0,0,0,0,0,u);return (.01-.017*clamp(trick.amount))*u},
    pose({t,run,rush,jet,wave,pride,stride,climb,fall,landing,cycle,shot,arms,cue}){
      for(const {s,g} of ears){
        const flick=Math.max(0,1-Math.abs((cycle+1.14*s+8)%8-3.11)*4);
        g.rotation.set(.10+.36*rush+.12*landing+.04*run*stride,-.26*s,-s*(.047+.18*flick+.034*sin(t*3.14)+.077*wave+.19*sin(trick.amount*PI)))
      }
      bell.rotation.set(-.11-.2*landing-.09*rush,.053*sin(t*4.2),.13*run*stride+.073*sin(t*3.14));
      if(cue==='pilot')plumes.visible=false;
      else fan(t,rush,stride*run,jet?1:0,pride,0,cue==='lab'||cue==='swim'?1:0)
    }
  }
}

  function astroDisplay(head,skin,eyeHue){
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
      const eyeColor=eyeHue||(skin?'#ffe463':'#56f6ff');
      cx.drawImage(blank,0,0);cx.lineCap=cx.lineJoin='round';
      for(const s of [-1,1]){
        cx.save();
        let shut=style==='wink'&&s===1||style==='blink';
        cx.translate(256+offset+s*88,148+dy+(style==='curious'?s*9:0));
        cx.scale(1,shut?1:1-q*.088);cx.fillStyle=cx.strokeStyle=eyeColor;
        cx.shadowBlur=17;cx.shadowColor=eyeHue?eyeHue+'99':skin?'#ffbc199c':'#00eaff99';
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
        const a=.27+.2*j;
        rod(head,[side*.401*cos(a),.13,.39*sin(a)],[side*.405*cos(a+.084),.041,.39*sin(a+.084)],.014,deep,.011)
      }
      const wing=bone(head,side*.367,.032,.123);wing.rotation.y=side*.31;
      applique(wing,[[0,.02],[.12,.05],[.226,.123],[.196,.059],[.096,-.027],[0,-.06]],0,0,0,.043,teal,0,-H,0,.009);
      applique(wing,[[.03,.001],[.161,.068],[.091,.012]],side*.027,0,0,.003,cyan,0,-H,0,.002)
    }
    // Each jaw and its six inset teeth share one continuous smile curve.
    // The lip rolls over the broad roots and turns back into the helmet.
    function mold(n,m,point,color,flip){
      const vertices=[],faces=[];
      for(let i=0;i<=n;i++)for(let j=0;j<m;j++){
        vertices.push(...point(i,j));
        if(i<n){
          const a=i*m+j,b=i*m+(j+1)%m;
          if(flip)faces.push(a,b,a+m,b,b+m,a+m);
          else faces.push(a,a+m,b,b,a+m,b+m)
        }
      }
      const geo=new T.BufferGeometry();
      geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
      geo.setIndex(faces);geo.computeVertexNormals();put(head,geo,color,0,0,0)
    }
    for(const upper of [true,false]){
      const width=upper?.333:.352,dir=upper?-1:1;
      const edge=x=>upper?.177-.14*x*x+.014*(x/width)**8:-.216+.39*x*x-.034*(x/width)**8;
      const depth=x=>upper?-.455+.84*x*x+.071*(x/width)**10:-.421+.73*x*x+.102*(x/width)**12;
      const profile=upper?
        [[.046,.051],[.031,.002],[.021,-.012],[.007,-.019],[-.004,-.02],[-.014,-.017],[-.019,-.01],[-.022,.003],[-.021,.019],[-.009,.049],[.018,.069]]:
        [[.026,.184],[.026,.065],[.026,.012],[.024,-.007],[.018,-.017],[.008,-.021],[-.005,-.02],[-.021,-.014],[-.038,.002],[-.054,.026],[-.071,.064],[-.084,.11],[-.093,.163],[-.096,.217],[-.091,.278],[-.079,.324],[-.062,.365],[-.038,.388],[-.012,.393],[.014,.367],[.024,.308]];
      mold(48,profile.length,(i,j)=>{
        const t=-cos(i*PI/48),x=t*width,k=Math.sqrt(Math.max(0,1-t**10)),[y,z]=profile[j];
        if(upper)return [x,edge(x)+k*y,depth(x)+k*z];
        const f=Math.sqrt(1-t*t),ky=y<0?Math.pow(1-t*t,.48):k;
        return [x,edge(x)+ky*y*(y<0?1+.72*t*t-.65*t**6:1),depth(x)+(z<0?k:f)*z]
      },upper?teal:0xeef8ff,false);
      for(const side of [-1,1])for(let j=0;j<3;j++){
        const step=upper?.09:.08,center=side*(j+.5)*step;
        const length=(upper?[.078,.074,.084]:[.071,.068,.075])[j];
        const sections=[[0,1,1],[.25,1,1],[.38,.91,.98],[.82,.30,.64],[.95,.135,.34],[1,0,0]];
        mold(5,12,(i,k)=>{
          const [t,a,b]=sections[i],q=k*PI/6;
          const rounded=u=>Math.sign(u)*Math.abs(u)**.62;
          const x=center+step*.477*a*rounded(cos(q))-side*.004*t;
          return [x,edge(x)+dir*(t*length-.004),depth(x)+.012*b*rounded(sin(q))-.003*t]
        },boneWhite,upper)
      }
    }
  }
  function sharkFlipper(body,s){
    const g=bone(body,s*.188,.218,.253);
    applique(g,[[0,.038],[s*.118,.019],[s*.268,-.109],[s*.214,-.114],[s*.112,-.084],[0,-.052]],0,0,0,.043,red,0,0,0,.009);
    applique(g,[[s*.035,.003],[s*.116,-.022],[s*.186,-.083],[s*.043,-.041]],0,0,.027,.007,cyan,0,0,0,.003);
    cyl(g,s*.051,-.012,.046,.038,.038,.022,sun,'z');return g
  }
  function astroHelmet(head,eyes,skin,outfit){
    eyes.position.set(0,0,0);
    if(!outfit?.openShell)ell(head,0,.008,.011,.402,.378,.386,pearl,0,0,0,false,44);
    // Crown follows the shell curvature. Two narrow channels keep the stripe
    // inlaid from the rim over the dome down to the rear electronics bay.
    for(const [width,rad,color] of (skin===2||outfit&&!outfit.stripe)?[]:[[.146,1.005,red],[.038,1.011,sun]]){
      let b=new T.CylinderGeometry(1,1,width,64,8,true).rotateZ(H),p=b.attributes.position;
      for(let i=0;i<p.count;i++){
        const f=Math.sqrt(1-(p.getX(i)/.402)**2)*rad;
        p.setY(i,.378*p.getY(i)*f);p.setZ(i,.386*p.getZ(i)*f)
      }
      b.computeVertexNormals();put(head,b,color,0,.008,.011)
    }
    const face=astroDisplay(head,skin===1,outfit?.eyes);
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
    if(outfit?.chin!==false){
    box(head,0,-.245,-.154,.46,.084,.268,.04,white);
    box(head,0,-.248,-.293,.179,.062,.037,.016,navy);
    for(let i=-1;i<=1;i++)box(head,.042*i,-.246,-.314,.021,.031,.008,.004,steel);
    }
    if(!outfit?.openShell){
    box(head,0,-.066,.366,.302,.134,.083,.032,red);
    box(head,0,-.062,.401,.27,.104,.041,.019,ink);
    }
    const bars=[];
    for(let i=-1;i<=1;i++){
      const bar=bone(head,i*.065,-.061,.428);bars.push(bar);
      box(bar,0,0,0,.045,.056,.014,.006,cyan,0,0,0,true)
    }
    const aerial=bone(head,.246,.207,.184);
    if(outfit){outfit.helmet(head,aerial,bars);return {face,aerial,bars}}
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
  function flightSuit(body,skin,compact,trim){
    // Double enamel badge and small wings on the flight jacket.
    for(let s of [-1,1]){
      if(!trim){
      box(body,s*.126,.263,-.194,.108,.031,.018,.007,pearl,0,0,s*.135);
      box(body,s*.111,.221,-.195,.087,.02,.017,.007,sun,0,0,s*.135);
      }
      box(body,s*.201,.062,-.061,.056,.085,.127,.022,ink);
      box(body,s*.202,.065,-.119,.052,.061,.033,.012,steel)
    }
    if(!trim)suitBadge(body,0,.245,-.209,.111,-1);
    box(body,0,.054,-.182,.105,.049,.02,.009,ink);
    box(body,0,.054,-.195,.064,.02,.01,.003,cyan,0,0,0,true);
    if(compact)return;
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
    // Keep the ball in its cuff. Only the glove articulates beneath the
    // hand socket, which also holds the original weapon and muzzle.
    ell(elbow,0,-.177,0,.072,.038,.059,darkred);
    const shell=bone(hand);
    shell.name=s<0?'Left glove':'Right glove';
    // Coordinates of an open hand: -Y points to the fingers, -Z out of
    // the palm, and the thumb is on the body's own left or right edge.
    box(shell,0,-.032,.023,.176,.117,.098,.044,red);
    ell(shell,0,-.032,.048,.081,.055,.031,red);
    box(shell,0,-.024,.075,.097,.054,.017,.008,darkred);
    box(shell,0,-.024,.084,.065,.013,.005,.002,red);
    star(shell,0,-.05,-.0276,.037,sun,'z',-1);
    // Share the two finger hinges across all three knuckles.
    const knuckles=bone(shell,0,-.072,.032),tips=bone(knuckles,0,-.062,0),outer=[];
    for(let j=-1;j<=1;j++){
      const x=j*.055,edge=j!==0,small=j===-s;
      box(knuckles,x,-.026,0,.061,.103,.068,.030,red);
      // The left glove fans out in greeting. The other stays compact on the grip.
      const split=s<0&&edge,distal=split?bone(tips,x,.009,0):tips;
      if(split)outer.push({distal,j});
      ell(distal,split?0:x,split?-.027:-.02,0,.032,small?.050:edge?.056:.064,.034,red,0,0,j*.05,false,14)
    }
    const thumb=bone(shell,s*.063,-.021,-.002);
    ell(thumb,s*.014,-.012,0,.039,.043,.039,red);
    ell(thumb,s*.017,-.05,0,.035,.051,.036,red,0,0,-s*.26,false,14);
    function pose(open,armed,run,counter){
      const f=1-open;
      if(armed){
        // Fingers wind around the vertical grip, with the index at the top.
        shell.rotation.set(H,H,0,'XYZ');
        shell.scale.set(.798,1.125,1.20);
        shell.position.set(.014,-.054,-.012);
      }else{
        shell.rotation.set(.035*f,s*(1.775+.094*counter*s*run)*f,0,'XYZ');
        shell.scale.set(1,1,1);
        shell.position.set(0,-.007,-.014)
      }
      knuckles.rotation.x=(armed?1.35:1.425)*f;
      tips.rotation.x=(armed?1.32:1.415)*f;
      tips.position.y=-.062+.009*open;
      for(let i=0;i<outer.length;i++){
        const f=outer[i];
        f.distal.position.x=f.j*(.055+.004*open);
        f.distal.rotation.z=f.j*open*.268
      }
      thumb.position.set(s*(.074-.010*f),-.046+.027*f,-.002-.024*f);
      thumb.rotation.set(.09+.78*f,s*.28*f,s*(.802-1.742*f),'ZXY');
    }
    return {pose};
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
  // Cache the underside in local space. Correct only the support foot, leaving
  // a skip, hop, kick or already airborne animation free of a floor constraint.
  function support70(waist,legs){
    const probes=legs.map(({foot})=>{
      let vertices=[];
      foot.traverseVisible(g=>{
        if(!g.isMesh)return;
        const attr=g.geometry.attributes.position;
        for(let k=0;k<attr.count;k++){
          let p=new V().fromBufferAttribute(attr,k);
          if(p.y<-.081||p.z<-.183||p.z>.095)vertices.push(p)
        }
      });
      const samples=new Set();
      if(!vertices.length)return [];
      for(let j=0;j<24;j++)for(let k of [0,.3,.85,1.46]){
        let a=PI*j/12,d=new V(sin(a)*sin(k),-cos(k),cos(a)*sin(k));
        let best=vertices[0],x=best.dot(d);
        for(let p of vertices){let t=p.dot(d);if(t>x){x=t;best=p}}
        samples.add(best)
      }
      return [...samples]
    });
    const q=new T.Quaternion(),p=new V();
    return (pin=0,lift=0)=>{
      let low=2;
      for(let j=0;j<2;j++){
        let {hip,knee,foot}=legs[j];
        q.copy(hip.quaternion);
        let y=hip.position.y+p.copy(knee.position).applyQuaternion(q).y;
        q.multiply(knee.quaternion);y+=p.copy(foot.position).applyQuaternion(q).y;
        q.multiply(foot.quaternion);
        for(let v of probes[j])low=Math.min(low,y+p.copy(v).applyQuaternion(q).y)
      }
      const ground=.005-low;
      waist.position.y=pin ? ground+lift:Math.max(waist.position.y,ground);
    }
  }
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
    root.userData.swimRig=root.userData.joints={head,legs,arms:arms.map(l=>({...l,arm:l.shoulder})),pelvis:base,body:torso};
    root.userData.pose=(t,walk=0,air=false,shot=0,idx=0,jet=false,surf=false,special=0,vertical=0,landing=0,emote='auto',cue='',travel,combo24=0)=>{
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
    const originalRags=root.userData.pose;
    const plant= support70(base,legs);
    const threadPivot=bone(arms[0].hand,0,-.07,.013);
    const filaments=bone(threadPivot);
    cyl(filaments,0,.495,0,.006,.010,.99,aura,'y',true,7);
    const sparks=[];
    for(let k=0;k<4;k++){
      const light=bone(threadPivot);sparks.push(light);
      ell(light,0,0,0,.018,.034,.018,k===2?lemon:aura,0,0,0,true,8)
    }
    const lineQ=new T.Quaternion(),axis=new V(0,1,0),lineDir=new V();
    root.userData.pose=(...args)=>{
      const lab=root.userData.lab||{}, {i,u}=lab;
      base.position.x=base.position.z=0;
      base.rotation.y=0;threadPivot.visible=false;
      if(![0,6,7,9].includes(i)){
        originalRags(...args);
        if(!args[2])plant();
        return
      }
      const G=(a,b,c,d)=>windowed(u,a,b,c,d),W=PI*2*u;
      const idle=i===0,wave=i===6,joy=i===7,loose=i===9;
      const fold=idle?G(.093,.2,.244,.282):0;
      const nod=idle?G(.012,.047,.066,.096):0;
      const jolt=idle?G(.252,.282,.296,.347):0;
      const heard=idle?G(.346,.44,.481,.548):0;
      const listen=idle?G(.495,.568,.64,.732):0;
      const footCheck=idle?G(.745,.807,.884,.963):0;
      const twitch=footCheck*sin(98*u);
      const hello=wave?G(.095,.309,.646,.921):0;
      const flap=hello*sin(W*3.71-.28);
      const catchUp=wave?G(.535,.635,.78,.976):0;
      const first=joy?G(.119,.251,.31,.448):0;
      const second=joy?G(.451,.567,.631,.797):0;
      const throwArms=joy?G(.056,.22,.701,.883):0;
      const skip=first+second;
      const kneeDip=joy?G(.013,.086,.114,.204)+.68*G(.353,.436,.467,.559)+G(.681,.777,.811,.957):0;
      const sway=second-first;
      const tug=loose?G(.056,.192,.265,.369)+G(.366,.539,.7,.83):0;
      const slack=loose?G(.217,.301,.394,.499)+G(.74,.835,.864,.99):0;
      const hang=loose?G(.411,.566,.646,.811):0;
      const pull=loose?G(.011,.16,.709,.834):0;
      const topple=loose?G(.809,.858,.887,.978):0;
      originalRags(8*u,0,false,0,-1,false,false,0,0,0,'ready','cloth',0);
      const dip=.81*fold+.45*nod+.71*slack+.83*kneeDip;
      const tip=-.14*hello+.18*footCheck+.14*sway-.08*hang;
      torso.rotation.x+=-.27*dip+.142*jolt+.117*tug-.075*footCheck;
      torso.rotation.y+=.124*heard-.128*listen+.185*sway+.215*hello-.27*tug;
      torso.rotation.z+=tip-.081*fold+.16*listen-.07*heard-.205*tug-.092*topple;
      head.rotation.set(.095+.031*cos(4*W)-.302*fold-.233*nod+.331*jolt-.31*footCheck
          +.143*hello+.116*skip+.297*tug-.226*slack,
        -.109+.048*sin(W*3)+.537*heard-.655*listen-.136*footCheck+.281*hello
           +.136*sway+.392*tug-.206*topple,
        -.135+.094*sin(2*W)+.297*fold-.202*jolt-.414*heard+.571*listen-.133*footCheck
           +.323*hello-.147*flap-.392*sway+.231*tug-.212*slack);
      head.position.y-=.035*dip-.027*skip;
      for(const [j,eye] of peepers.entries()){
        let s=j===1?1:-1;
        const shut=Math.max(.72*fold,.55*nod,hello*(j?.09:.69),.33*twitch,.59*kneeDip,.51*topple,
            idle?.42*G(.694,.7,.703,.718):0);
        eye.scale.set(1-.081*shut+.061*jolt,1-shut+.114*jolt,.995-.095*shut);
        eye.rotation.z+=s*(-.22*fold+.167*hello+.28*listen+.34*joy*sin(W*2)+.17*tug);
        glowEyes[j].visible=throwArms>.72||hang>.68;
        glowEyes[j].scale.setScalar(1+.122*sin(W*7+j));
      }
      for(const [s,tail] of tails){
        tail.rotation.z+=s*(.31*jolt+.283*skip+.397*hang+.09*flap)-.093*listen+.19*slack;
        tail.rotation.x+=.371*fold-.26*skip+.367*slack+.12*flap
      }
      for(const {s,hip,knee,foot} of legs){
        const lifted=(s<0?first:second)+.482*hang;
        const kick=s<0?footCheck*.75+.19*twitch:.57*hello;
        hip.rotation.x+=.413*dip+.824*lifted+.534*kick;
        hip.rotation.z+=s*(.39*lifted+.115*hang+.091*kick);
        knee.rotation.x-=.849*dip+1.066*lifted+.947*kick;
        foot.rotation.x+=.436*dip-.147*lifted-.125*kick-.21*hang;
        if(s<0)foot.rotation.z+=.18*twitch;
      }
      for(const {s,shoulder,elbow,hand} of arms){
        const lead=s<0,hi=lead?hello:catchUp*.72;
        const lazy=lead?flap:catchUp*sin(W*3.71-1.24);
        const yanked=lead?tug:0;
        shoulder.rotation.set(.033+.108*sin(3*W+s)+.25*dip+.307*hi+.098*lazy-.092*tug+.173*skip,
          0,s*(.354+.047*cos(5*W+s)+1.15*hi+.18*lazy+1.44*throwArms+.291*skip+.381*s*sway
            +.17*footCheck+1.385*yanked+.463*jolt+.207*hang),'ZXY');
        elbow.rotation.set(.19+.09*s+.089*sin(4*W-.58)+.263*dip+.176*hi+.241*yanked+.139*skip,
          0,s*(.406*hi+.553*lazy-.14*throwArms+.167*skip+.507*yanked),'ZXY');
        hand.rotation.set(-.171-.18*hi-.37*slack+.337*hang-.239*skip,0,s*(.193*sin(4*W-.31)+.75*hi*sin(W*3.71-1.42)-.381*yanked+.054*skip));
      }
      plant(1,.117*skip+.233*hang);
      if(pull>.002){
        threadPivot.visible=true;
        const {shoulder,elbow,hand}=arms[0];
        lineQ.copy(torso.quaternion).multiply(shoulder.quaternion).multiply(elbow.quaternion).multiply(hand.quaternion).invert();
        lineDir.set(-.12+.075*sin(2*W),1,.07).normalize();
        threadPivot.quaternion.copy(lineQ).multiply(tempQ.setFromUnitVectors(axis,lineDir));
        const extent=(1.045-.39*tug-.215*hang)*pull;
        filaments.scale.y=extent;
        sparks.forEach((o,k)=>{const phase=(u*3+k/4)%1;o.position.y=phase*extent;
          o.rotation.z=phase*4;o.scale.setScalar(pull*sin(PI*phase))});
      }
    };
    root.userData.pose(0);finish(root);dyeKit(root,dye);return root
  }

// Each themed case is also the flight pack. The only shared hardware
// is a pair of low-profile turbine collars under its bottom edge.
function compactJet63(body,s){
  const x=s*.153,z=.209;
  cyl(body,x,.077,z,.054,.051,.054,navy,'y',false,20);
  cyl(body,x,.055,z,.051,.056,.036,steel,'y',false,20);
  cyl(body,x,.047,z,.057,.057,.009,sun,'y',false,20);
  cyl(body,x,.029,z,.054,.061,.022,ink,'y',false,20);
  cyl(body,x,.017,z,.047,.043,.012,cyan,'y',true,20)
}

  // Set trick.target to 0 or 1 from the wardrobe. Play-dead can freeze
  // the model clock temporarily. Resume the last visible state on return.
  function motion65(trick,length){
    let start=trick.amount,target=trick.amount,last=0,age=length;
    trick.target=target;
    return t=>{
      const elapsed=Math.max(0,Math.min(.1,t-last));last=t;
      if(trick.target!==target){
        start=trick.amount;target=trick.target;age=0
      }
      if(age<length){
        age=Math.min(length,age+elapsed);
        trick.amount=age===length?target:start+(target-start)*(.5-.5*cos(PI*age/length))
      }
    }
  }
  // One head per cockpit, retaining the shared materials and visor display.
  // Capture moving sockets once on mount. The cockpit supplies the head tilt.
  function bindPilot65(root,head,dest){
    const pairs=[];
    function pair(a,b){
      for(let i=0;i<a.children.length;i++){
        const s=a.children[i],d=b.children[i];if(!d)continue;
        pairs.push([s,d]);
        if(s.children.length)pair(s,d)
      }
    }
    pair(head,dest);
    return t=>{
      root.userData.status.empty=false;root.userData.lab=null;
      root.userData.pose(t,0,false,0,-1,false,false,0,0,0,'auto','pilot');
      for(const [s,d] of pairs){
        d.position.copy(s.position);d.quaternion.copy(s.quaternion);
        d.scale.copy(s.scale);d.visible=s.visible
      }
    }
  }

  const kit71={bone,box,cyl,rod,ell,hoop,star,put,finish,dyeKit,setDye:v=>{activeDye=v}};
 let makeNightfall75;
// Nightfall. An articulated vinyl figure, with a lacquered crescent on the headband.
(()=>{
'use strict';
const T=THREE,{sin,cos,PI,sqrt,min,max,atan2}=Math,F=2*PI,H=PI/2;
const {bone:G,box:B,cyl:C,ell:E,rod:R,hoop:O,put,finish}=kit71;
const V=(...p)=>new T.Vector3(...p),sat=x=>min(1,max(0,x)),smooth=x=>(x=sat(x))*x*(3-2*x),mix=(a,b,x)=>a+(b-a)*x;
const ink=0x090c1c,navy=0x171b36,blue=0x272e56,indigo=0x394373,glint=0x6879aa,steel=0x9bb6dc,
 gold=0xffb627,light=0xffed89,red=0xf1253e,dark=0x8a1231,orange=0xff6049,silk=0x434874,ash=0x15152b;
const sides=[-1,1];
// Custom turned and oval mouldings. Each profile runs from the foot to the crown.
function mold(g,c,rows,N=28){
 const a=[],ind=[];
 for(let j=0;j<rows.length;j++){
  const [y,w,d,z=0]=rows[j];
  for(let k=0;k<N;k++){
    let t=F*k/N;a.push(sin(t)*w,y,-cos(t)*d+z)
    if(j){let i=(j-1)*N+k,l=(j-1)*N+(k+1)%N;ind.push(i,i+N,l,l,i+N,l+N)}
  }
 }
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(a,3));geo.setIndex(ind);geo.computeVertexNormals();put(g,geo,c,0,0,0)
}
function badge(g,x,y,z,r){
 let b=G(g,x,y,z);b.scale.setScalar(r);
 C(b,0,0,0,1,1,.26,gold,'z',false,24);C(b,0,0,-.15,.826,.826,.156,ink,'z',false,24);
 C(b,0,0,-.245,.65,.65,.077,light,'z',false,24);C(b,-.187,.191,-.291,.526,.526,.037,ink,'z',false,24);
 B(b,-.299,.239,-.339,.244,.244,.058,.03,red,0,0,.785)
}
function face72(g,suit){
 const pad=document.createElement('canvas');pad.width=768;pad.height=256;
 const tx=new T.CanvasTexture(pad);tx.colorSpace=T.SRGBColorSpace;
 const cx=pad.getContext('2d'),geo=new T.PlaneGeometry(1,1,46,16),vs=geo.attributes.position;
 for(let j=0;j<vs.count;j++){
  const a=-vs.getX(j)*1.98,b=vs.getY(j)+.5,k=a*a;
  const y=mix(-.058-.024*Math.sin(Math.abs(a)*PI)+.039*k,.068-.009*k,b),f=sqrt(1-((y-.03)/.29)**2);
  vs.setXYZ(j,-.228*sin(a)*f,y,-.226*cos(a)*f)
 }
 geo.computeVertexNormals();
 const strip=new T.Mesh(geo,new T.MeshBasicMaterial({map:tx,side:T.DoubleSide}));g.add(strip);
 let key='';
 return (x,y,blink,grin)=>{
  const next=[x,y,blink,grin].map(k=>Math.round(k*24)).join(',');
  if(next===key)return;key=next;
  const grd=cx.createLinearGradient(0,0,0,256);
  for(const [t,c] of [[0,'#8c452f'],[.3,'#e4864c'],[.64,'#ffc079'],[1,'#f59963']])grd.addColorStop(t,c);
  cx.fillStyle=grd;cx.fillRect(0,0,768,256);
  function oval(x,y,w,h,c){cx.fillStyle=c;cx.beginPath();cx.ellipse(x,y,w,h,0,0,F);cx.fill()}
  function path(p,c){cx.fillStyle=c;cx.fill(new Path2D(p))}
  for(const s of sides){
   cx.save();cx.translate(384+176*s,132);cx.scale(s,1);
   for(let k=0;k<3;k++){cx.strokeStyle='#c15d3e';cx.lineWidth=6;cx.beginPath();cx.moveTo(81+k*23,63);cx.lineTo(92+k*23,46);cx.stroke()}
   cx.save();cx.translate(0,19);cx.scale(1,max(.06,1-blink));
   oval(0,0,97,92,'#201126');oval(0,1,85,78,'#fff8db');
   let dx=-s*x*15,dy=5-y*14;
   oval(dx,dy,66,75,'#29162c');oval(dx,dy+12,56,58,suit===1?'#008992':suit===2?'#1a8569':'#b74918');oval(dx,dy+24,53,45,suit===1?'#1cfff1':suit===2?'#89ffca':'#ff9b20');
   oval(dx,dy-5,45,57,'#151428');oval(dx,dy+58,18,6,suit===1||suit===2?'#cbfff3':'#ffec94');
   oval(dx-27*s,dy-26,21,20,'#fff');oval(dx+17*s,dy+13,9,9,'#fffbda');cx.restore();
   cx.save();cx.translate(0,-19*grin-8*blink);cx.rotate(grin*.095);
   path('M-126 -28 Q0 -61 117 -113 Q151 -116 154 -86 Q44 -39 -104 -1 Q-121 -4 -126 -28','#24182c');
   cx.restore();cx.restore()
  }
  tx.needsUpdate=true
 }
}
function hood(head,suit){
 mold(head,navy,[[-.213,0,0],[-.204,.071,.061,.008],[-.179,.121,.114,.009],[-.14,.164,.152,.009],[-.091,.197,.182,.009],[-.044,.214,.201,.009],[0,.22,.211,.009],[.048,.215,.208,.009],[.081,.204,.197,.009],[.122,.184,.184],[.153,.159,.159],[.182,.127,.126],[.209,.08,.079],[.222,.039,.039],[.226,0,0]],40);
 const stripe=G(head);stripe.rotation.z=.052;
 mold(stripe,dark,[[.049,.205,.207],[.055,.226,.227],[.124,.201,.201],[.133,.17,.173]]);
 mold(stripe,red,[[.059,.226,.228],[.066,.23,.23],[.126,.201,.202],[.13,.182,.191]]);
 if(!suit)badge(stripe,0,.095,-.222,.048);
 const mouth=G(head);mouth.rotation.x=-.039;
 mold(mouth,ink,[[-.208,.063,.059],[-.177,.125,.142],[-.136,.182,.19],[-.085,.214,.213],[-.069,.224,.223],[-.062,.219,.221],[-.051,.195,.19]]);
 for(let s of sides){
  E(head,s*.193,-.02,-.074,.049,.088,.065,navy,0,-s*.32,0,false,18);
  E(head,s*.213,-.016,-.062,.031,.063,.054,ink);
  C(head,s*.24,-.012,-.062,.034,.034,.014,gold,'x');
  C(head,s*.249,-.012,-.062,.024,.024,.009,navy,'x',false,6);
  for(let k=0;k<3;k++){
   let x=s*(.056+.029*k);
   B(mouth,x,-.118+k*.005,-.201+.012*k,.012,.043,.012,.005,blue,-.33,-s*.35,-s*.23)
  }
 }
 const tails=[];
 if(suit===1)return [face72(head,suit),tails];
 E(head,0,.084,.213,.069,.052,.053,dark);
 for(let s of sides){
  let k=G(head,0,.085,.216);tails.push(k);
  B(k,0,0,.091,.054,.023,.192,.011,red);B(k,0,0,.16,.055,.024,.014,.004,gold)
 }
 return [face72(head,suit),tails]
}
function katana(g,drawn,mantis=false){
 C(g,0,0,0,.026,.026,.268,ink);
 C(g,0,-.132,0,.034,.034,.033,gold);
 for(let k=-3;k<=3;k++)C(g,0,k*.031,0,.027,.027,.014,mantis?(k%2?green74:deep74):k%2?dark:red);
 C(g,0,.115,0,.038,.038,.031,steel);C(g,0,.131,0,.083,.083,.026,gold,'y',false,8);
 C(g,0,.145,0,.066,.066,.012,ink,'y',false,8);C(g,0,.168,0,.031,.031,.044,gold);
 if(!drawn)return;
 const q=new T.Shape();
 q.moveTo(-.034,.169);q.quadraticCurveTo(-.05,.621,-.106,.916);q.quadraticCurveTo(-.042,.87,-.018,.788);
 q.quadraticCurveTo(.036,.436,.034,.169);q.closePath();
 put(g,new T.ExtrudeGeometry(q,{depth:.018,bevelSegments:2,bevelThickness:.005,bevelSize:.006}),mantis?foam74:0xc9e5ff,0,0,-.009);
 for(const s of sides){
  const l=new T.Shape();l.moveTo(-.034,.189);l.quadraticCurveTo(-.048,.61,-.091,.88);l.quadraticCurveTo(-.021,.79,.009,.189);l.closePath();
  const geo=new T.ShapeGeometry(l);
  if(s<0){const a=geo.index.array;for(let k=0;k<a.length;k+=3)[a[k],a[k+1]]=[a[k+1],a[k]];geo.computeVertexNormals()}
  put(g,geo,mantis?green74:0x6693c5,0,0,s*.015);
  if(mantis)for(let j=0;j<2;j++)B(g,0,.218+j*.039,s*.019,.062,.011,.006,.002,gold,0,0,.36)
 }
}
function shuriken(g){
 C(g,0,0,0,.064,.064,.03,ink,'z',false,8);O(g,0,0,0,.034,.012,gold);
 for(let k=0;k<4;k++){
  let p=G(g);p.rotation.z=H*k+.19;
  const s=new T.Shape();s.moveTo(-.042,.041);s.lineTo(.019,.163);s.lineTo(.027,.083);s.lineTo(.056,.034);s.closePath();
  put(p,new T.ExtrudeGeometry(s,{depth:.017,bevelThickness:.003,bevelSegments:1,bevelSize:.003}),steel,0,0,-.008);
  B(p,.004,.067,-.013,.021,.041,.006,.003,red,0,0,.3)
 }
}
function joint(g,s,r){
 E(g,0,0,0,r,r,r,ink,0,0,0,false,16);
 C(g,s*r*.77,0,0,r*.714,r*.714,r*.63,blue,'x');
 C(g,s*r*1.066,0,0,r*.522,r*.522,r*.12,gold,'x');
 C(g,s*r*1.14,0,0,r*.241,r*.241,r*.063,ash,'x',false,6);
}
function limbs(hips,torso,s,mantis=false){
 const blue=mantis?deep74:0x272e56,navy=mantis?0x101d32:0x171b36,
       indigo=mantis?green74:0x394373,silk=mantis?green74:0x434874,red=mantis?green74:0xf1253e;
 const hip=G(hips,s*.101,0),knee=G(hip,0,-.362),foot=G(knee,0,-.347);
 joint(hip,s,.075);
 C(hip,0,-.175,0,.077,.057,.277,navy);
 C(hip,0,-.114,0,.082,.078,.041,blue);C(hip,0,-.161,0,.078,.075,.027,ink);
 B(hip,s*.067,-.137,0,.05,.121,.111,.019,mantis?green74:blue);
 B(hip,s*.096,-.108,0,.018,.055,.109,.007,ink);
 B(hip,s*.105,-.12,0,.008,.021,.033,.004,gold);
 joint(knee,s,.061);
 B(knee,0,0,-.052,.107,.123,.05,.023,blue,-.07);
 if(!mantis)B(knee,0,-.012,-.08,.05,.012,.008,.002,steel);
 C(knee,0,-.19,0,.062,.052,.26,navy);
 C(knee,0,-.112,0,.073,.068,.075,blue);
 C(knee,0,-.088,0,.075,.073,.023,red);
 B(knee,0,-.191,-.048,.088,.192,.041,.017,blue);
 if(!mantis)for(let j=0;j<3;j++)B(knee,0,-.15-.039*j,-.07,.054,.017,.007,.002,silk,0,0,-s*.24);
 C(knee,0,-.289,0,.059,.059,.033,ink);C(knee,0,-.315,0,.061,.061,.019,gold);
 joint(foot,s,.053);
 B(foot,0,-.029,-.039,.14,.095,.226,.039,navy);
 B(foot,0,-.063,-.055,.16,.055,.262,.026,ink);
 B(foot,0,-.039,-.136,.158,.063,.113,.03,mantis?green74:blue);
 B(foot,0,-.036,-.172,.014,.051,.051,.006,ink);
 B(foot,0,-.006,-.082,.13,.035,.036,.009,red,.31);
 const arm=G(torso,s*.204,.427),elbow=G(arm,0,-.247),wrist=G(elbow,0,-.217),hand=G(wrist,0,-.062);
 joint(arm,s,.075);E(arm,0,-.043,0,.079,.085,.076,blue);
 C(arm,0,-.132,0,.061,.052,.171,navy);
 C(arm,0,-.102,0,.077,.072,.037,red);
 C(arm,0,-.192,0,.055,.053,.02,ink);
 joint(elbow,s,.053);
 C(elbow,0,-.113,0,.061,.054,.136,mantis?green74:blue);
 C(elbow,0,-.111,0,.065,.057,.028,ink);
 B(elbow,0,-.114,-.055,.068,.087,.032,.013,silk);
 B(elbow,0,-.114,-.072,.043,.043,.007,.002,gold,0,0,.785);
 C(elbow,0,-.184,0,.056,.056,.024,gold);
 // The wrist pin sits inside both the cuff and the heel of the glove.
 // Local -Y follows the forearm, -Z is the index finger side and
 // -s*X is the palm. The handle runs through the fist along -Z.
 C(elbow,0,-.204,0,.05,.046,.028,ink);
 E(wrist,0,0,0,.045,.045,.045,ink,0,0,0,false,18);
 C(wrist,0,-.013,0,.046,.049,.032,navy);
 C(wrist,0,-.021,0,.049,.049,.012,dark);
 B(hand,s*.016,.012,0,.078,.077,.116,.033,navy);
 B(hand,s*.044,.007,0,.034,.065,.104,.014,blue);
 B(hand,s*.061,.012,-.002,.006,.035,.035,.003,ink,.785);
 B(hand,s*.065,.012,-.002,.004,.022,.022,.002,gold,.785);
 const fingers=[];
 for(let j=0;j<4;j++){
   const z=(j-1.5)*.031,h=1-[.01,0,.032,.088][j];
   const f=G(hand,s*.037,-.015,z);fingers.push(f);
   f.scale.set(h,h,1);
   // Knuckle, middle curl and a fingertip folded up into the palm.
   B(f,0,-.017,0,.036,.056,.031,.015,ink);
   E(f,s*.013,-.012,0,.012,.023,.014,indigo);
   const m=G(f,0,-.035,0);f.userData.mid=m;
   B(m,0,-.022,0,.034,.065,.03,.014,navy);
   const tip=G(m,0,-.046,0);f.userData.tip=tip;
   B(tip,0,-.018,0,.032,.059,.029,.014,ink);
 }
 const thumb=G(hand,-s*.017,.028,-.04);
 E(thumb,-s*.013,-.013,-.002,.026,.031,.023,navy,0,0,-s*.71);
 B(thumb,-s*.027,-.036,.006,.04,.055,.039,.018,blue,-.49,0,-s*.22);
 B(thumb,-s*.023,-.057,.025,.038,.046,.035,.017,navy,-1.03,0,s*.11);
 return {s,hip,knee,foot,arm,elbow,wrist,hand,fingers,thumb}
}
// Two-link IK in the upper joint's frame. Feet are solved in hip space,
// the wrist in the torso. No rotation feeds into the next sample.
const down=V(0,-1,0),baked74=[];
// Cubic keys with smooth extrema and carried velocity through the crossing.
function phrase74(frames,t){
 let j=0;while(j<frames.length-2&&frames[j+1][0]<t)j++;
 const a=frames[Math.max(0,j-1)],b=frames[j],c=frames[j+1],d=frames[Math.min(j+2,frames.length-1)];
 const dt=c[0]-b[0],v=sat((t-b[0])/dt),w=smooth(v),r=[];
 for(let k=1;k<b.length;k++){
  const u=c[k]-b[k],m=b[k]-a[k],n=d[k]-c[k];
  const l=m*u<=0?0:2*u*m/(u*(b[0]-a[0])/dt+m);
  const h=n*u<=0?0:2*u*n/(u*(d[0]-c[0])/dt+n);
  r.push(mix(b[k],c[k],w)+v*(1-v)*((1-v)*l-v*h))
 }
 return r
}
// displacement, drop, forward drive, ribcage pitch, ribcage yaw, bank, spot
const trunk74=[
 [0,     0,.045,0, -.147,-.168, .017, .10],
 [.071,.051,.098,.018, -.06,-.67, .125,.54],
 [.109,.039,.078,.032, -.066,-.531,.14,.416],
 [.168,-.013,.128,.102, -.278,.308,-.08,-.31],
 [.24,-.075,.163,.135, -.389,1.023,-.181,-.772],
 [.295,-.087,.122,.108,-.283,.932,-.142,-.765],
 [.36,-.07,.152,.074,-.276,1.034,-.18,-.757],
 [.436,-.009,.092,.112,-.208,.192,-.035,-.237],
 [.511,.057,.055,.047,-.071,-.684,.143,.539],
 [.57,.071,.113,.005,-.20,-.76,.106,.449],
 [.636,.026,.121,.013,-.328,-.45,.11,.52],
 [.69,.006,.056,.046,-.138,-.083,.097,.704],
 [.754,-.035,.055,.089,-.105,.452,-.042,.623],
 [.786,-.048,.12,.107,-.287,.823,-.117,.334],
 [.849,-.08,.181,.122,-.389,1.093,-.2,-.86],
 [.907,-.057,.125,.081,-.268,.714,-.11,-.675],
 [.969,-.006,.054,.007,-.14,-.103,.022,.078],
 [1,     0,.045,0, -.147,-.168,.017,.10]
];
// Right wrist in the chest frame, roll of forearm, wrist hinge, offhand.
const draw74=[
 [0,    .333,.129,-.298,-.575,-.24,  -.215,.29,-.227],
 [.078,.505,.492,-.156,-.87,.115,  -.122,.312,-.378],
 [.105,.478,.556,-.167,-.835,.062, -.13,.327,-.375],
 [.168,.288,.153,-.392,-.314,-.536,-.248,.227,-.18],
 [.232,-.029,.119,-.376,.864,-.364, -.436,.087,.08],
 [.295,-.001,.174,-.315,.875,-.236, -.353,.086,.144],
 [.369,-.103,.117,-.288,.868,-.286, -.267,.241,.179],
 [.436,.209,.181,-.403,-.064,-.487,-.322,.204,-.014],
 [.513,.565,.564,-.181,-.772,.109, -.276,.298,-.225],
 [.57,.503,.441,-.104,-.839,.073,-.089,.296,-.276],
 [.645,.385,.296,-.192,-.846,-.104, -.137,.221,-.261],
 [.716,.406,.292,-.237,-1.36,-.378,-.237,.246,-.226],
 [.786,.284,.228,-.434,-.564,-.452, -.35,.188,.158],
 [.853,-.106,.176,-.309,.816,-.312, -.44,.141,.187],
 [.93,.223,.088,-.302,-.012,-.38, -.278,.191,-.104],
 [1,    .333,.129,-.298,-.575,-.24,  -.215,.29,-.227]
];

function solve(a,b,target,l,m,bend){
 let v=target.sub(a.position),d=max(.04,min(l+m-.0001,v.length()));
 // Ease into the elbow stop as the toy reaches the end of a cut.
 if(l<.26&&d>l+m-.082)d=l+m-.082*Math.exp((l+m-.082-v.length())/.082);
 v.normalize();
 const x=(l*l-m*m+d*d)/(2*d),z=sqrt(max(.000001,l*l-x*x));
 const pt=bend.addScaledVector(v,-bend.dot(v)).normalize().multiplyScalar(z).addScaledVector(v,x);
 const dir=v.multiplyScalar(d).sub(pt).normalize();
 a.quaternion.setFromUnitVectors(down,pt.normalize());
 b.quaternion.copy(a.quaternion).invert().multiply(new T.Quaternion().setFromUnitVectors(down,dir))
}
function ribbons(g){
 let links=[],p=g;
 for(let j=0;j<5;j++){
  const a=G(p,0,0,j?.132:0);links.push(a);
  B(a,0,0,.064,.112-j*.006,.033,.157,.012,j===4?dark:red);
  B(a,-.039+j*.003,0,.066,.011,.035,.144,.005,j===4?light:orange);
  p=a
 }
 return links
}

// Same pivot graph, palette-specific coverings hung directly on the bones.
const green74=0x00a98e,deep74=0x075455,ice74=0x51f6d9,foam74=0xa6ffe8;
function plate(g,p,t,b,c,x=0,y=0,z=0,a=0,d=0,f=0,l=false){
 const sh=new T.Shape();for(let i=0;i<p.length;i+=2)sh[i?'lineTo':'moveTo'](p[i],p[i+1]);sh.closePath();
 const geo=new T.ExtrudeGeometry(sh,{depth:t,bevelEnabled:!!b,bevelThickness:b,bevelSize:b,bevelSegments:2,curveSegments:1});geo.translate(0,0,-t/2);
 put(g,geo,c,x,y,z,a,d,f,l)
}

function mask74(neck){
 const head=G(neck,0,-.029);head.scale.set(1.026,.97,.938);
 const bone=G,ell=E,rod=R,cyl=C,box=B,eyes=[],ties=[];
 const rubber=0x16243a,deep=0x054048,jade=green74,surf=0x24dac1,beam=foam74,
    amber=0xffca32,ivory=0xfffacb;
function hinge(g,s,y,r=.07){
 cyl(g,0,y,0,r,r,r*2.17,rubber,'x');
 cyl(g,s*r,y,0,r*.82,r*.82,r*.41,ink,'x');
 cyl(g,s*r*1.26,y,0,r*.638,r*.638,r*.16,gold,'x',false,8);
 cyl(g,s*r*1.37,y,0,r*.346,r*.346,r*.11,deep,'x',false,6);
 box(g,s*r*1.45,y,0,.006,r*.16,r*.375,.001,surf,.57,0,0,true)
}
 // A flattened, pointed cowl folds down around the cheeks. The visor is split at the bridge.
 box(head,0,.023,.01,.392,.29,.309,.11,ink);
 ell(head,0,.102,.022,.192,.114,.162,deep,0,0,0,false,22);
 for(const s of sides){
   const f=bone(head,0,0,-.172);f.rotation.y=-s*.27;
   const P=(p,c,z,w=.018,b=.005,l=false)=>plate(f,p.map((x,i)=>i%2?x:s*x),w,b,c,0,0,z,0,0,0,l);
   P([.004,.101,.154,.156,.206,.08,.182,-.047,.052,-.141,.006,-.089],ink,.005,.05,.014);
   P([.013,.085,.153,.121,.183,.079,.153,-.009,.063,-.059,.013,-.041],0x071225,-.032,.022,.007);
   const eye=bone(f,s*.094,.021,-.052),pupil=bone(eye,0,0,-.01);
   plate(eye,[-.07,-.015,-.045,-.046,.015,-.037,.058,.008,.075,.059,.023,.049].map((x,i)=>i%2?x:s*x),.007,.004,amber,0,0,0,0,0,0,true);
   ell(pupil,0,.001,-.002,.014,.035,.006,ink,0,0,-s*.2,true);
   ell(pupil,.009,.018,-.01,.008,.01,.005,ivory,0,0,0,true);
   P([.014,.076,.157,.165,.22,.112,.194,.077,.159,.102,.023,.031],jade,-.043,.026);
   P([.026,.061,.163,.131,.149,.112,.048,.052],surf,-.063,.004,.003);
   P([.001,.094,.092,.181,.173,.15,.072,.094,.005,.042],deep,-.033,.035);
   P([.196,.057,.216,.019,.165,-.067,.109,-.11,.135,-.035,.168,-.008],jade,-.024,.042);
   P([.163,-.029,.197,.021,.181,-.025,.138,-.072],gold,-.054,.008,.002);
   P([.009,-.039,.099,-.046,.121,-.094,.063,-.16,.016,-.127],deep,-.039,.034);
   for(let k=0;k<3;k++)box(f,s*(.047+k*.023),-.101+.013*k,-.063,.012,.044-.003*k,.009,.002,surf,0,0,-s*.49);
   // Hinged, bent feelers swept to the rear. Narrow fins keep a low silhouette.
   const ear=bone(head,.154*s,.143,.001);
   hinge(ear,s,0,.039);
   rod(ear,[0,0,0],[.061*s,.094,.086],.024,jade,.016);
   rod(ear,[.061*s,.094,.086],[.098*s,.135,.176],.017,surf,.009);
   ell(ear,.061*s,.094,.086,.023,.022,.023,gold);
   ell(ear,.098*s,.135,.176,.013,.014,.023,beam,0,0,0,true);
   eyes.push({s,pupil,eye,ear});
   for(let j=0;j<3;j++)box(head,s*(.138-.042*j),.122+.024*j,.026,.086,.09,.235,.034,j?deep:jade,-.13,0,-s*.51);
   plate(head,[.08,.157,.164,.156,.197,.018,.172,-.081,.116,-.146,.136,.023].map((x,i)=>i%2?x:s*x),.06,.009,deep,0,0,.103);
   box(head,.183*s,.018,.004,.06,.165,.183,.026,rubber,.19,0,.071*s);
   
   cyl(head,.209*s,.024,.014,.061,.061,.028,deep,'x',false,8);
   cyl(head,.226*s,.024,.014,.041,.041,.017,gold,'x',false,6);
   cyl(head,.237*s,.024,.014,.027,.027,.012,jade,'x',false,6);
   cyl(head,.245*s,.024,.014,.013,.013,.01,beam,'x',true,6)
 }
 plate(head,[-.041,.133,0,.193,.041,.133,0,.037],.111,.005,jade,0,.003,-.144,-.29);
 plate(head,[-.019,.129,0,.161,.019,.129,0,.076],.018,.004,gold,0,.002,-.209,-.27);
 plate(head,[-.062,-.068,0,.013,.062,-.068,0,-.145],.039,.008,ink,0,0,-.219);
 plate(head,[-.04,-.065,0,-.003,.04,-.065,0,-.124],.023,.004,jade,0,0,-.251);
 plate(head,[-.013,-.052,0,-.023,.013,-.052,0,-.105],.005,.002,surf,0,0,-.268);
 plate(head,[-.108,.139,.108,.139,.084,-.012,0,-.088,-.084,-.012],.026,.008,rubber,0,0,.165);
 for(let j=0;j<3;j++){
   plate(head,[-.061,.014,0,-.005,.061,.014,.046,-.009,0,-.025,-.046,-.009],.009,.003,j===1?surf:jade,0,.102-j*.044,.187)
 }

 E(neck,0,-.142,.014,.131,.065,.115,ink,0,0,0,false,22);
 const animate=(x,y,blink,grin)=>{
   for(const {eye,pupil,ear,s} of eyes){
     eye.scale.y=max(.039,(1-.148*grin)*(1-blink));
     pupil.position.set(-.017*x,.006*y-.002*grin,-.01);
     ear.rotation.set(.064+.048*y+.093*s*x+.123*blink+neck.rotation.x*.49,
          -.042*x+.048*y,-s*(.057+.053*y+.061*grin)+.046*x);
   }
 };
 return [animate,ties]
}
function jacket74(torso){
 for(const s of sides){
   const p=G(torso,0,.355,-.119);p.rotation.y=-s*.23;
   const part=(xy,c,z,d,b=.004)=>plate(p,xy.map((q,k)=>k%2?q:s*q),d,b,c,0,0,z);
   part([.008,.03,.137,.091,.177,.065,.167,-.007,.017,-.079],deep74,0,.048,.009);
   part([.014,.047,.136,.088,.175,.062,.149,.023,.021,-.033],green74,-.03,.027);
   part([.036,.018,.151,.061,.124,.031,.046,-.002],ice74,-.048,.005,.001);
   part([.039,-.028,.138,.017,.132,.001,.047,-.046],gold,-.033,.006,.001);
   const back=G(torso,s*.102,.343,.084);
   back.rotation.y=s*.3;back.rotation.z=s*.076;
   B(back,0,0,0,.089,.161,.031,.014,deep74);
   for(let j=0;j<3;j++)B(back,0,.048-.041*j,.016,.062,.017,.014,.004,j===1?green74:ice74,0,0,s*.32);
 }
 const gem=G(torso,0,.329,-.172);
 plate(gem,[-.047,.009,0,.071,.047,.009,0,-.058],.017,.004,ink);
 plate(gem,[-.038,.009,0,.057,.038,.009,0,-.045],.009,.004,gold,0,0,-.016);
 plate(gem,[-.025,.009,0,.041,.025,.009,0,-.028],.005,.002,deep74,0,0,-.029);
 E(gem,0,.008,-.034,.01,.021,.005,foam74,0,0,0,true)
}
function plates74({s,hip,knee,arm,elbow}){
 const hand=(p)=>p.map((q,k)=>k%2?q:s*q);
 // Small caps rotate with the shoulder. No extra shoulder joint.
 plate(arm,hand([-.049,.042,.022,.071,.086,.015,.062,-.045,-.026,-.035]),.128,.009,deep74);
 plate(arm,hand([-.038,.047,.019,.068,.084,.016,.064,-.02,-.019,-.011]),.141,.005,green74);
 for(const v of sides){
  B(arm,s*.048,.009,v*.077,.047,.012,.009,.003,gold,0,0,-s*.49)
 }
 C(arm,s*.08,0,0,.045,.045,.024,deep74,'x',false,10);
 C(arm,s*.093,0,0,.03,.03,.008,gold,'x',false,10);
 C(arm,s*.098,0,0,.019,.019,.005,ink,'x',false,6);
 C(arm,s*.102,0,0,.009,.009,.004,ice74,'x',true,6);
 B(hip,s*.078,-.183,.009,.014,.049,.074,.006,green74);
 C(hip,0,-.224,0,.069,.067,.017,gold);
 plate(knee,[-.051,.008,0,.044,.05,.008,.034,-.144,0,-.234,-.034,-.142],.019,.005,green74,0,0,-.075,-.063);
 plate(knee,[-.029,-.031,0,.009,.029,-.031,0,-.143],.008,.003,ice74,0,0,-.094,-.063);
 plate(knee,[-.029,-.014,0,.008,.029,-.014,0,-.036],.007,.001,gold,0,0,-.105);
 // A folded, short forearm edge points back toward the elbow.
 plate(elbow,hand([.041,-.061,.084,-.008,.077,-.104,.049,-.164]),.053,.004,deep74);
 R(elbow,[s*.082,-.025,0],[s*.073,-.102,0],.006,ice74,.011)
}
// Keep the earlier outfits' silhouettes and materials on Nightfall's shorter
// cowl and narrower shoulders. Ornament roots always follow their own pivot.
function outfit75({head,torso,hips,arms,ronin,fox,brush}){
 const ivory=0xfff8df,rouge=0xe43726,wrap=fox?0xffedc7:0xd9efcc;
 if(ronin){
   // Tapered kabuto shell and a stepped set of lames covering the nape.
   mold(head,ink,[[.117,.199,.201],[.134,.228,.223],[.157,.197,.194],[.193,.164,.158],[.221,.113,.108],[.239,.034,.034],[.244,0,0]],36);
   mold(head,gold,[[.117,.201,.201],[.124,.232,.229],[.138,.234,.229],[.147,.21,.211]],36);
   C(head,0,.237,0,.035,.045,.024,gold);
   B(head,0,.254,0,.037,.018,.037,.006,red,0,.78);
   for(let i=0;i<3;i++){
     const q=.227+i*.005,y=.127-.079*i;
     // Each arc has a rolled bottom lip. Arc ends stay outside the eye strip.
     const shell=(r0,r1,a,b,c)=>{
       const v=[],index=[],n=30;
       for(let k=0;k<=n;k++){
         const t=1.063+(F-2.126)*k/n;
         const z=.008,yf=.028*(1+cos(t));
         v.push(r0*sin(t),a+yf,z-.982*r0*cos(t),r1*sin(t),b+yf,z-.982*r1*cos(t));
         let j=k*2;if(k)index.push(j-2,j-1,j,j,j-1,j+1);
       }
       const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(v,3));geo.setIndex(index);geo.computeVertexNormals();put(head,geo,c,0,0,0)
     };
     shell(q+.033,q,y-.11,y,i%2?blue:navy);
     shell(q+.036,q+.032,y-.111,y-.095,gold);
     shell(q+.009,q+.036,y-.106,y-.111,ink);
     for(const s of sides){
       R(head,[s*(q+.034)*.875,y-.068,-(q+.034)*.477+.008],[s*q*.875,y+.042,-q*.477+.008],.006,gold);
       E(head,s*(q+.022)*.943,y-.015,-q*.349,.008,.008,.008,red);
       for(const a of [.32,.84]){
         const x=s*(q+.022)*sin(a),z=.008+(q+.022)*.982*cos(a);
         B(head,x,y-.047,z,.015,.033,.009,.004,red,0,s*a,s*.18)
       }
     }
   }
   for(const s of sides){
     const horn=[[.002*s,.118,-.224],[.074*s,.131,-.222],[.142*s,.17,-.202],[.203*s,.241,-.17],[.235*s,.318,-.142]];
     const radii=[.023,.031,.026,.016,.0015];
     for(let k=0;k<4;k++){
       R(head,horn[k],horn[k+1],radii[k],gold,radii[k+1],false,12);
       if(k)E(head,...horn[k],radii[k],radii[k],radii[k],gold);
     }
   }
   badge(head,0,.127,-.245,.051);
   for(let j=0;j<3;j++){
     B(torso,0,.239+j*.069,-.107-j*.014,.241+.036*j,.079,.063,.016,j===1?blue:navy);
     B(torso,0,.214+j*.069,-.142-j*.014,.224+.036*j,.011,.011,.003,gold);
     for(const s of sides)C(torso,s*(.092+.016*j),.249+j*.069,-.14-j*.014,.009,.009,.01,j===1?gold:red,'z',false,8)
   }
   B(torso,0,.337,-.178,.079,.079,.014,.005,gold,0,0,.785);
   B(torso,0,.337,-.188,.055,.055,.012,.004,red,0,0,.785);
   B(torso,0,.337,-.197,.024,.024,.01,.003,ink,0,0,.785);
 }else{
   // Foxfire. A curved saddle beneath the fox ears seats the lacquer mask
   // against the sloping forehead. Raised enamel front and back.
   const mask=G(head,0,.176,-.181);mask.rotation.x=.397;mask.scale.setScalar(.566);
   const face=(xy,c,z,w=.009,b=.002)=>plate(mask,xy,w,b,c,0,0,z);
   const rim=[0,-.15,.076,-.113,.201,-.091,.27,-.058,.317,.005,.279,.028,.31,.141,.294,.307,.276,.312,.104,.146,0,.163];
   for(let j=rim.length-4;j>0;j-=2)rim.push(-rim[j],rim[j+1]);
   face(rim,0x762445,.02,.067,.01);
   face(rim,ivory,-.018,.038,.01);
   for(const s of sides){
     const mark=(xy,c,z=-.052)=>face(xy.map((a,j)=>j%2?a:a*s),c,z);
     mark([.148,.125,.273,.267,.259,.074,.207,.112],rouge);
     mark([.193,.136,.259,.221,.239,.128],gold,-.063);
     mark([.053,-.009,.127,.069,.202,.081,.135,.045],rouge);
     mark([.039,-.035,.118,-.045,.161,-.028,.217,.022,.198,.008,.12,.016],ink);
     mark([.102,-.008,.136,.003,.128,-.025,.108,-.028],gold,-.064);
     mark([.155,-.071,.232,-.018,.288,-.009,.241,-.042],rouge);
     mark([.178,-.084,.252,-.053,.224,-.076],rouge);
     mark([.161,.134,.272,.25,.259,.076],rouge,.068);
     mark([.204,.11,.267,.19,.241,.099],gold,.08);
     R(head,[.192*s,.118,-.1],[.21*s,.036,-.13],.008,gold);
     E(head,.21*s,.036,-.13,.021,.022,.021,red);
     E(head,.21*s,-.003,-.13,.023,.023,.023,gold);
     for(let j=-1;j<=1;j++)R(head,[.21*s+.006*j,-.02,-.13],[.21*s+.018*j,-.082+.011*j,-.125],.006,red,.011)
   }
   face([0,.134,.035,.08,0,.004,-.035,.08],rouge,-.052);
   face([0,.102,.013,.074,0,.037,-.013,.074],gold,-.064);
   E(mask,0,-.092,-.053,.063,.043,.041,ivory,0,0,0,false,20);
   E(mask,0,-.096,-.088,.034,.02,.017,ink);
   for(const s of sides){
     B(torso,s*.064,.334,-.115,.089,.253,.033,.013,blue,.09,.03*s,-s*.65);
     B(torso,s*.07,.338,-.135,.031,.261,.016,.006,wrap,.09,.03*s,-s*.65);
     B(torso,s*.052,.34,-.143,.011,.234,.009,.003,gold,.09,.03*s,-s*.65)
   }
   E(torso,0,.269,-.157,.048,.049,.043,gold);
   O(torso,0,.267,-.157,.047,.005,0xb05a28,'y');
   C(torso,0,.255,-.197,.009,.009,.008,ink,'z');
   const radius=[.032,.067,.092,.071,.003],length=[.127,.118,.096,.113];
   let parent=G(hips,-.041,.013,.121);
   for(let j=0;j<4;j++){
     const seg=G(parent,0,0,j?length[j-1]:0),color=j>1?wrap:red;
     brush.push(seg);
     R(seg,[0,0,0],[0,0,length[j]],radius[j],color,radius[j+1],false,16);
     if(j)E(seg,0,0,0,radius[j],radius[j],.049,color,0,0,0,false,18);
     parent=seg
   }
 }
 for(const {s,hip,knee,arm,elbow,foot} of arms){
   for(let j=0;j<3;j++)C(elbow,0,-.082-.03*j,0,.067-j*.002,.067-j*.002,.026,wrap);
   C(elbow,0,-.163,0,.068,.063,.022,red);
   B(elbow,s*.059,-.11,0,.022,.087,.081,.009,blue);
   B(elbow,s*.073,-.11,0,.012,.044,.044,.004,gold,.785);
   B(knee,0,-.009,-.088,.041,.041,.012,.003,ronin?gold:wrap,0,0,.785);
   if(ronin){
     for(let j=0;j<3;j++){
       const x=s*(.043+j*.021),y=.031-.045*j;
       B(arm,x,y,0,.109,.064,.182,.012,j===1?blue:navy,0,0,-s*.16);
       B(arm,x,y-.019,0,.11,.011,.187,.005,gold,0,0,-s*.16);
       for(const k of sides)C(arm,x+.024*k,y+.009,-.092,.007,.007,.008,red,'z',false,8)
     }
     for(let j=0;j<2;j++){
       B(hip,s*.021,-.032-.063*j,0,.145,.072,.172,.013,j?blue:navy,0,0,.06*s);
       B(hip,s*.021,-.056-.063*j,0,.15,.012,.175,.004,gold,0,0,.06*s)
     }
     C(knee,0,-.257,0,.068,.067,.024,blue);
     B(foot,0,-.055,-.058,.159,.016,.265,.007,gold)
   }else{
     for(let j=0;j<2;j++){
       const points=[.004,.044,.069,.051,.133,.078,.112,.008,.075,-.008,.016,-.028].map((x,i)=>i%2?x:s*x);
       plate(arm,points,.131,.009,j?gold:wrap,0,.012-j*.054,0);
       for(const face of sides){
         plate(arm,[s*.049,.038,s*.109,.059,s*.084,.019],.006,.001,red,0,.012-j*.054,.078*face)
       }
     }
   }
 }
}

makeNightfall75=(skin=0)=>{
 const mantis=skin===3,ronin=skin===1,fox=skin===2;
 const {setDye,dyeKit}=kit71;
 const tint=ronin?0x00ba95:fox?0xfb5826:red;
 const map=ronin?{[red]:tint,[navy]:0x123743,[blue]:0x176057,[indigo]:0x47998d,[silk]:0x47998d,[dark]:0x064c51,[orange]:0x8ffff1,[steel]:0xd9efcc,0xc9e5ff:0xe5fff7,0x6693c5:0x48aba5}:fox?{[red]:tint,[navy]:0x381e50,[blue]:0x622755,[indigo]:0xad5578,[silk]:0x9a2541,[dark]:0x9a2541,[orange]:0xffc28c,[steel]:0xffedc7,0xc9e5ff:0xfff2dc,0x6693c5:0xed8259}:{};
 setDye({tint,map});
 const root=G(),hips=G(root,0,.774),torso=G(hips),head=root.userData.head=G(torso,0,.751);
 const [look,knots]=mantis?mask74(head):hood(head,skin);
 B(hips,0,.012,0,.302,.161,.196,.058,ink);
 E(hips,0,.112,0,.131,.128,.094,blue);
 mold(torso,navy,[[.111,.115,.084],[.174,.12,.084],[.257,.153,.097],[.378,.19,.118],[.421,.181,.11],[.475,.109,.09],[.48,.02,.02]]);
 C(torso,0,.51,0,.075,.074,.112,ink);
 if(mantis)C(torso,0,.574,0,.089,.092,.108,ink);
 if(!mantis&&!ronin&&!fox)for(const s of sides){
  B(torso,s*.073,.374,-.087,.156,.134,.074,.031,blue,-.053,-s*.227,s*.11);
  B(torso,s*.081,.389,-.126,.107,.014,.017,.006,indigo,0,-s*.21,.11*s);
  B(torso,s*.071,.297,-.114,.061,.396,.032,.012,ink,.083,-s*.07,-s*.46);
  B(torso,s*.13,.421,-.126,.066,.061,.026,.007,gold,0,0,-s*.46);
  B(torso,s*.13,.421,-.139,.049,.036,.012,.004,ink,0,0,-s*.46);
 }
 for(let j=0;j<2;j++)B(torso,0,.188+.055*j,-.078,.167+j*.021,.048,.059,.016,blue);
 if(mantis)jacket74(torso);else if(!ronin&&!fox)badge(torso,0,.295,-.139,.054);
 B(hips,0,.09,0,.338,.087,.225,.037,navy);
 B(hips,0,.088,0,.344,.062,.232,.03,mantis?deep74:dark);
 B(hips,0,.089,-.116,.122,.073,.033,.012,gold);
 B(hips,0,.089,-.135,.094,.051,.016,.004,ink);
 B(hips,0,.089,-.147,.034,.034,.009,.004,mantis?ice74:red,0,0,.785);
 for(const s of sides){
   B(hips,s*.129,.068,.066,.104,.117,.111,.018,blue);
   B(hips,s*.129,.067,.124,.054,.069,.02,.006,navy);
   B(hips,s*.129,.065,.136,.026,.026,.009,.004,gold)
 }
 const harness=G(torso,0,.33,.104);harness.rotation.z=-.781;
 B(harness,0,0,0,.083,.404,.043,.013,mantis?deep74:blue);
 B(harness,0,.124,.022,.092,.079,.021,.005,gold);
 B(harness,0,.124,.034,.065,.047,.007,.003,ink);
 const scabbard=G(torso,0,.222,.151);scabbard.rotation.z=.81;
 C(scabbard,0,0,0,.044,.032,.676,ink);C(scabbard,0,-.314,0,.041,.04,.063,gold);
 for(let n=0;n<3;n++)C(scabbard,0,.193+n*.034,0,.048,.048,.018,red);
 if(mantis)B(scabbard,0,-.132,.039,.027,.325,.014,.004,green74);
 C(scabbard,0,.318,0,.052,.052,.04,gold);
 C(scabbard,0,.339,0,.039,.039,.004,ink);
 C(scabbard,0,.044,0,.048,.048,.069,navy);
 C(scabbard,0,.012,0,.049,.049,.014,gold);
 C(scabbard,0,.082,0,.049,.049,.014,gold);
 const hilt=G(scabbard,0,.474);hilt.rotation.z=PI;katana(hilt,false,mantis);
 for(let k=0;k<3;k++){
  const s=G(torso,0,.488+.027*k,0);s.rotation.z=.115*(k===1?1:-1);
  E(s,0,0,0,.169-k*.008,.054,.139-k*.005,k===1?dark:red,0,0,0,false,25)
 }
 const cloth=G(torso,.116,.514,.1);cloth.rotation.y=.825;cloth.rotation.z=1.27;
 const tie=G(torso,.104,.488,.116);
 const ribbon=ribbons(tie);tie.scale.setScalar(.641);
 const tail=ribbons(cloth),arms=sides.map(s=>limbs(hips,torso,s,mantis));
 if(mantis)arms.forEach(plates74);
 const brush=[];
 if(ronin||fox)outfit75({head,torso,hips,arms,ronin,fox,brush});
 const right=arms[1],blade=G(right.hand,-.001,-.009,.002);blade.rotation.x=-H;katana(blade,true,mantis);
 const star=G(right.hand,-.029,-.019,-.078);star.rotation.y=H;shuriken(star);
 const release=V(),releaseOrientation=new T.Quaternion();
 const stars=[-2,-1,0,1,2].map(s=>{let a=G(root);shuriken(a);return a});
 const bomb=G(root);E(bomb,0,0,0,.077,.077,.077,0x673acc);O(bomb,0,0,0,.074,.008,gold,'y');C(bomb,0,.07,0,.03,.03,.036,ink);
 const fog=Array.from({length:13},(_,k)=>{
  const p=G(root);E(p,0,0,0,.219,.202,.21,[0x6254ab,0xaba3ef,0x524189][k%3],0,0,0,false,12);return p
 });
 root.userData.palms=arms.map(l=>l.hand);
 setDye(null);finish(root);dyeKit(root,tint);
// Sample in actor space, once. Seeking, backwards scrubbing and side-by-side
// comparisons all use precisely the same sweep, independent of frame rate.
 const trail=G(root);
 let bake74=false;
 const trace74=(()=>{
   const n=17,tab=new T.BufferGeometry(),step=186,buf=new Float32Array((n+1)*12),c=[],idx=[];
   const mint=typeof mantis!=='undefined'&&mantis;
   for(let j=0;j<=n;j++){
     const v=1-j/n,o=j*4;
     c.push(1,.988,.84,v*.86, mint?.62:.52,1,1,v*.76, mint?.031:.051,mint?.94:.564,mint?.58:1,v*.39, .032,.27,1,0);
     if(j<n)for(let k=0;k<3;k++)idx.push(o+k,o+k+4,o+k+1,o+k+1,o+k+4,o+k+5)
   }
   tab.setAttribute('position',new T.BufferAttribute(buf,3).setUsage(T.DynamicDrawUsage));
   tab.setAttribute('color',new T.Float32BufferAttribute(c,4));tab.setIndex(idx);
   const mat=new T.MeshBasicMaterial({color:0xffffff,side:T.DoubleSide,transparent:true,depthWrite:false,vertexColors:true});
   const line=new T.Mesh(tab,mat);line.frustumCulled=false;line.renderOrder=2;
   trail.add(line);trail.visible=false;
   const local=new T.Matrix4(),now=V(),out=V(),pt=V(),tip0=V(),shiftTip=V();
   let phase=0;
   const at=(p,g)=>{const a=p*step,j=Math.min(step-1,Math.floor(a));return g.copy(baked74[j]).lerp(baked74[j+1],a-j)};
   function sample74(){
     blade.updateWorldMatrix(true,false);
     local.copy(root.matrixWorld).invert().multiply(blade.matrixWorld);
     return V(-.093,.9,0).applyMatrix4(local)
   }
   function attach(){
     if(!trail.visible||!baked74.length)return;
     out.copy(sample74());now.set(0,.179,0).applyMatrix4(local);
     at(phase,tip0);shiftTip.subVectors(out,tip0);
     let k=0;
     for(let j=0;j<=n;j++){
       const s=j/n,v=1-s;at(max(0,phase-.051*s),pt).addScaledVector(shiftTip,v);
       const w=(.86-.47*s)*v;
       for(const h of [0,.033,.167,.417]){
          const z=h*w;buf[k++]=mix(pt.x,now.x,z);buf[k++]=mix(pt.y,now.y,z);buf[k++]=mix(pt.z,now.z,z)
       }
     }
     tab.attributes.position.needsUpdate=true
   }
   function paint(u,weight){
     phase=u;
     trail.visible=weight>.005;
     if(trail.visible){mat.opacity=weight;attach()}
   }
   function make(){
     if(baked74.length)return;
     bake74=true;
     for(let k=0;k<=step;k++){root.userData.play(4,k/step);baked74.push(sample74())}
     bake74=false
   }
   return {attach,paint,make}
 })();
 root.userData.fight={arms,hips,torso,head,star,stars,bomb,fog,hilt,blade,trail,attach:trace74.attach};
 root.userData.play=(i,u)=>{
  const w=u*F,t=sin(w),motion=i===1||i===2,run=i===2?1:0;
  const e=(a,b)=>smooth((u-a)/(b-a)),gate=(a,b,c,d)=>e(a,b)*(1-e(c,d));
  const watch=i===0,ready=i===10||i===4,attack=i===4,joy=i===7,bow=i===6,throwing=i===5,smoke=i===8,step=i===9;
  const bend=bow?gate(.19,.36,.59,.82):0,seal=joy?gate(.267,.434,.749,.941):step?gate(.046,.126,.197,.267):0;
  const jump=i===3?max(0,sin((u-.155)/.627*PI)):0,air=jump*jump*(2-jump);
  const prep=i===3?gate(.012,.091,.135,.241)+gate(.736,.805,.856,.989):0;
  const v=step?gate(.18,.295,.464,.594)-.716*gate(.54,.686,.787,.934):0,flash=step?gate(.2,.345,.421,.495)+gate(.578,.671,.751,.839):0;
  const load=attack?gate(.015,.108,.125,.215)+gate(.301,.388,.407,.48)+gate(.571,.664,.701,.821):0;
  const sweep=attack?gate(.111,.218,.265,.37)-gate(.373,.488,.555,.646)+gate(.648,.801,.872,.99):0;
  const strike=Math.abs(sweep),turn=attack?F*e(.59,.852):0;
  const toss=throwing?gate(.191,.364,.394,.657):0,draw=throwing?gate(.009,.142,.164,.262):0;
  const prime=smoke?gate(.028,.217,.254,.359):0,slam=smoke?gate(.266,.398,.557,.827):0;
  const bounce=joy?gate(.037,.127,.182,.286):0;
  const lookX=watch?gate(.099,.122,.294,.338)-gate(.299,.326,.57,.59):.34*t;
  const check=watch?gate(.128,.224,.303,.425)-gate(.334,.424,.579,.683):0;
  const shift=watch?gate(.166,.279,.342,.483)-gate(.386,.51,.623,.758):0;
  const cut74=ready?phrase74(trunk74,attack?u:0):null;
  const grip74=ready?phrase74(draw74,attack?u:0):null;
  const leap74=attack?gate(.601,.706,.712,.833):0;
  const spin74=attack?F*e(.575,.823):0;
  const low=.14*prep+.069*load+.093*strike+.112*slam+.108*flash+.046*seal;
  // Toe-forward is local -Z. Each phase starts with contact, pushes back
  // along +Z while loaded, then swings toward -Z on the unloaded leg.
  const stride=root.userData.stride=motion?(run?1.92:.95):0;
  const gait=w+(run?.577:-.137),side=sin(w+(run?.19:-.164));
  const sway=motion?(run?.017:.037)*side:0;
  // Walk softly on the balls of the feet, absorbing the step at the hips.
  // During the sprint, load the ankle before launching into a tucked heel recovery.
  const y=motion?(run?.643-.055*cos(2*w-1.96):.671-.017*cos(2*w-.51)):.777-.013*ready-.01*shift*shift+.007*sin(w*2)-low;
  hips.position.set(.026*shift+.058*sweep+.522*v+sway,y+.681*air+.156*bounce,-.151*flash-.084*strike);
  hips.rotation.y=turn;
  if(torso.rotation.order!=="XYZ")torso.rotation.order="XYZ";
  torso.rotation.set(-.057-.92*bend-.26*prep-.215*air-.156*motion-.28*run-.221*load-.127*strike-.46*slam-.476*flash+.028*sin(w*2),
     -.113+.25*shift+.206*motion*t+.967*sweep-.61*load+.38*toss-.298*draw,.032*sin(w*2)-.093*run*t-.173*flash+.093*bend);
  head.rotation.set(.045-.153*bend+.115*motion+.251*run+.213*air+.074*cos(2*w)+.15*load+.263*flash-.046*seal,
     .184+.59*check-.114*motion*t-.649*sweep+.277*load-.184*toss,-.058+.097*shift+.063*air-.07*seal);
  if(motion){
    const swayTurn=(run?-.168:.253)-(run?.115:.167)*cos(gait-.057);
    torso.rotation.set((run?-.79:-.455)+.024*sin(2*w-.97),swayTurn,-(run?.098:.051)*side);
    head.quaternion.copy(torso.quaternion).invert().multiply(new T.Quaternion().setFromEuler(
      new T.Euler((run?-.086:-.062)+.009*sin(2*w-.97),run?.03*sin(w):.145*sin(w-.67),-.028*side)
    ));
  }else if(i===3){
    torso.rotation.x-=.207*air+.108*prep;
    torso.rotation.y+=.34*air;
    torso.rotation.z+=.138*air;
    head.rotation.x+=.225*air+.108*prep;
    head.rotation.y-=.328*air;
    head.rotation.z-=.167*air;
  }
  if(ready){
   const [slide,drop,drive,pitch,yaw,bank,spot]=cut74;
   hips.position.set(slide,.758-drop+.20*leap74,-drive);
   hips.rotation.y=spin74;
   torso.rotation.set(pitch+.013*sin(2*w),yaw,bank,'YXZ');
   head.rotation.set(-pitch*.648+.031*cos(w),spot,-bank*.63-.036);
  }else{torso.rotation.order='XYZ'}
  // Flare from the side, stop at the release, counterbalance with the left.
  if(throwing||smoke){
   const coil=smoke?prime:draw,extend=smoke?slam:toss;
   hips.position.x+=.061*coil-.064*extend;
   hips.position.z+=.045*coil-.095*extend;
   hips.position.y-=.091*coil+(smoke?.084:.107)*extend;
   torso.rotation.x-=.123*coil+(smoke?.219:.24)*extend;
   torso.rotation.y+=-.41*coil+(smoke?.372:.567)*extend;
   torso.rotation.z+=.141*coil-.102*extend;
   head.rotation.y+=.377*coil-(smoke?.268:.546)*extend;
   head.rotation.x+=.069*coil+.148*extend;
   head.rotation.z-=.071*coil-.044*extend
  }
  const blink=watch?gate(.067,.078,.082,.098)+gate(.37,.386,.39,.408)+gate(.775,.788,.791,.806):motion||ready||smoke||throwing?0:max(bend,gate(.09,.115,.124,.141));
  if(!bake74)look(ready?-.38*sin(w):lookX,.453*cos(w*2),blink,.33*shift+seal);
  function stepCurve(p,keys){
    let j=0;while(j<keys.length-2&&keys[j+1][0]<p)j++;
    const [a,A,dA=0]=keys[j],[b,B,dB=0]=keys[j+1],h=b-a,t=sat((p-a)/h);
    return mix(A,B,smooth(t))+h*t*(1-t)*((1-t)*dA-t*dB)
  }
  for(const l of arms){
    const {s,hip,knee,foot,arm,elbow,wrist,hand,fingers}=l;
    let footY=.094-y+(s>0?.211:.109)*air+.042*bounce;
    let footZ=-.067*s+s*(ready?-.102:0)+s*.092*strike+(s>0?.18:-.29)*air+flash*.196*s;
    let footX=(.159+.075*ready+.106*flash+.074*strike)*s,pitch=-.361*air;
    if(motion){
      const p=(u+(s<0?.5:0))%1,duty=run?.34:.57,start=run?-.253:-.246;
      // A constant plant speed allows the floor to move without skating.
      const z=p<=duty?start+stride*p:stepCurve(p,run?
        [[duty,start+stride*duty,stride],[.469,.585],[.68,.132,-3.8],[.904,-.341],[1,start,stride]]:
        [[duty,start+stride*duty,stride],[.649,.346],[.817,-.021,-2.77],[.949,-.276],[1,start,stride]]);
      pitch=stepCurve(p,run?
        [[0,-.125],[.08,0],[.182,0],[.34,-.943,-5.4],[.476,-1.366],[.681,-.65,4.84],[.895,.048],[1,-.125]]:
        [[0,-.217],[.124,0],[.421,0],[.57,-.457,-3.57],[.691,-.746],[.814,-.393,3.68],[.974,-.212],[1,-.217]]);
      const lift=p<=duty?0:stepCurve(p,run?
        [[duty,0],[.474,.241,1.57],[.575,.325],[.688,.228,-.94],[.83,.136,-.589],[1,0]]:
        [[duty,0],[.687,.065],[.816,.104],[.908,.063,-.85],[1,0]]);
      // Roll over the actual curved heel/toe of the rounded sole.
      const pivot=pitch<0?-.16:.05;
      footY=.028+.0645*cos(pitch)+pivot*sin(pitch)+lift-y;
      footZ=z+pivot*(1-cos(pitch))+.0645*sin(pitch)+.026*pitch;
      footX=s*(run?.097:.122)-sway;
    }
    if(i===3){
      // One knee folds toward the lead shoulder while the rear heel tucks back.
      footZ+=(s>0?.391:.143)*air;
      footX+=s*(.076*air+.032*prep);
      footY+=(s>0?.151:.31)*air;
      pitch-=(s>0?.673:.29)*air
    }
    if(ready){
      const lunge=attack?gate(.076,.17,.5,.617)+gate(.705,.811,.897,.994):0;
      footX=s*.202+(s>0?.046*lunge:0)-cut74[0]*(1-leap74);
      footZ=-s*.171-(s>0?.044*lunge:0)+cut74[2]*(1-leap74);
      const rise=attack?gate(.034,.103,.107,.17)*.069*(s===1)+.05*gate(.5,.543,.564,.611)*(s===1)+.041*gate(.883,.92,.934,.984)*(s===1):0;
      footY=.094-(.758-cut74[1])+rise+leap74*(s===1?.193:.084);
      pitch=-(s===1?.354:.583)*leap74
    }
    if(throwing||smoke){
      const gather=smoke?prime:draw,cast=smoke?slam:toss;
      footY=.094-hips.position.y+.068*(s===1)*(throwing?gate(.105,.182,.201,.313):gate(.123,.22,.26,.381));
      footX=s*(.159+.073*gather+.126*cast)-hips.position.x;
      footZ=-s*(.067-.056*gather+.144*cast)-hips.position.z;
    }
    solve(hip,knee,V(footX,footY,footZ),.362,.347,V((motion?.048:.14)*s,0,-1));
    foot.quaternion.copy(hip.quaternion).multiply(knee.quaternion).invert().multiply(new T.Quaternion().setFromEuler(new T.Euler(pitch,motion?0:-s*.16,0)));
    const pump=motion?s*cos(gait):0,front=max(0,-pump),r=s===1?1:0;
    let px=s*(.29+.014*cos(w*2)+.064*air+.066*load),py=.056+.019*sin(2*w)+.069*shift*r+.102*air+.164*bounce;
    let pz=-.159+.114*prep+.216*air-.08*shift*r;
    if(motion){
      if(run){
        // Stream the hands past the sash. The shoulders drive the swing,
        // one open blade hand high, one trailing just over the hip.
        px=s*(.351+.018*pump+.042*r);
        py=.081+.046*pump+.046*r+.011*sin(2*w);
        pz=.238+.105*pump+.055*r;
      }else if(s<0){
        px=-.149+.045*front;
        py=.454-.032*pump+.016*sin(2*w);
        pz=-.294+.043*pump;
      }else{
        px=.317+.09*pump;
        py=.103-.037*pump+.021*sin(2*w);
        pz=.004+.149*pump;
      }
    }else if(i===3){
      px=mix(px,r?.411:-.17,air);py=mix(py,r?.075:.466,air);pz=mix(pz,r?.32:-.301,air);
      px+=s*.102*prep+(r?.104*sin(PI*air):0);pz+=.152*prep;
    }
    if(ready){
      if(r){
       px=.331-.324*sweep+.139*load;py=.128+.381*load+.123*strike+.227*max(0,-sweep);pz=-.293-.193*strike+.114*load;
      }else{
       px=-.24-.167*strike;py=.234-.124*strike;pz=-.237+.347*strike
      }
    }
    if(r){
      px+=.083*draw-.371*toss;py+=.536*draw+.276*toss+.397*prime-.016*slam;pz+=.157*draw-.34*toss-.178*prime-.087*slam;
    }
    px=mix(px,s*.048,seal);py=mix(py,s===1?.356:.284,seal);pz=mix(pz,s===1?-.324:-.244,seal);
    px=mix(px,s*.154,bend);py=mix(py,.148,bend);pz=mix(pz,-.299,bend);
    if(ready){
      const pos=r?0:5;px=grip74[pos];py=grip74[pos+1]+.006*sin(w*2);pz=grip74[pos+2]
    }
    if(throwing||smoke){
      const gather=smoke?prime:draw,cast=smoke?slam:toss;
      if(!r){
       px=mix(mix(px,-.084,gather),-.451,cast);
       py=mix(mix(py,.341,gather),.121,cast);
       pz=mix(mix(pz,-.333,gather),.119,cast);
      }else{
       px+=.091*gather-.078*cast;
       py-=.122*gather+.062*cast;
       pz-=.108*gather+.052*cast;
      }
    }
    solve(arm,elbow,V(px,py,pz),.247,.217,ready&&!r?V(-.963,-.229,.351):V(.585*s,-.686,.59));
    // Turn the vambrace with the radius. A little bend at the socket
    // finishes the motion without detaching the hand from its axis.
    const sword=r&&ready;
    const twist=sword?grip74[3]:s*(-.109-.224*seal-.22*bend-.31*toss*r-.112*front);
    elbow.rotateY(twist);
    const flex=sword?grip74[4]:.025-.13*seal-.171*bend-.108*r*toss;
    wrist.rotation.set(flex,0,s*(sword?.037:-.036-.057*seal));
    const spread=Math.max(seal,toss*r,ready&&!r?.58-.19*strike:0),cup=smoke&&r?1-slam:0;
    for(let j=0;j<4;j++){
      const f=fingers[j],open=(j<2?spread:.0)+.33*cup;
      f.rotation.set((1.5-j)*open*.099,0,s*(open*.083-.064));
      f.userData.mid.rotation.z=-s*1.449*(1-open);
      f.userData.tip.rotation.z=-s*(1.45+.037*j)*(1-open);
    }
    l.thumb.rotation.set(.25*spread,0,-s*(.223*spread+.48*cup));
    if(motion||i===3){
      const amount=motion?1:air;
      const edge=!!run||r;
      // Keep the knuckles in the forearm frame. A light wrist roll lets the
      // front two fingers open into a seal, or flatten into a running hand.
      elbow.rotateY((edge?.343:1.754)*s*amount);
      wrist.rotation.x+=amount*(edge?-.077:.355);
      for(let j=0;j<4;j++){
        let f=fingers[j],a=amount*(run?.964-.03*j:edge?.69-.096*j:j<2?.951:.063);
        f.rotation.x=a*(1.5-j)*.067;
        f.rotation.z+=s*a*.106;
        f.userData.mid.rotation.z*=1-a;
        f.userData.tip.rotation.z*=1-a
      }
      l.thumb.rotation.z-=s*.352*amount;
    }
  }
  blade.visible=ready;hilt.visible=!ready;
  if(bake74)return;
  trace74.paint(u,attack?gate(.118,.153,.202,.258)+gate(.391,.428,.473,.516)+gate(.649,.734,.813,.87):0);
  const gust=.235*motion+.448*run+.449*air+.729*strike+.852*flash;
  tail.forEach((a,j)=>{a.rotation.set(.131*cos(w*(motion?2:3)-j*.765)+.036+(j?0:.24-.313*gust),.08*sin(w*2-j*.561)+.022,j?.024:.225*gust)});
  cloth.rotation.set(.193-.26*gust+.066*sin(w*2),.837-.584*gust,1.26);
  if(attack){
   cloth.rotation.y+=.47*gate(.08,.161,.19,.326)-.39*gate(.34,.436,.475,.56)+.732*gate(.599,.724,.812,.96);
   cloth.rotation.x-=.193*leap74
  }
  tie.rotation.set(.752-.599*gust+.096*cos(w*2),.615-.376*gust,.581);
  ribbon.forEach((a,j)=>a.rotation.set(-.032+.127*sin(w*3-j*.812),.032+.074*cos(w*3-j*.474),.04));
  knots.forEach((k,j)=>k.rotation.set(.076+.239*j+.141*sin(w*3+j)-.278*gust,.564+.174*j,.32));
  if(motion||i===3){
    const active=motion?1:air;
    cloth.rotation.x=mix(cloth.rotation.x,-torso.rotation.x+(run?-.241:.014)+.053*cos(2*w),active);
    cloth.rotation.y=mix(cloth.rotation.y,run?.025+.067*sin(w):.376+.093*sin(w),active);
    cloth.rotation.z=mix(cloth.rotation.z,.35,active);
    tie.rotation.x=mix(tie.rotation.x,-torso.rotation.x+(run?-.042:.157),active);
    tie.rotation.y=mix(tie.rotation.y,run?-.045:.285,active);
    tail.forEach((a,j)=>{a.rotation.x=mix(a.rotation.x,(run?.093:.064)*cos(2*w-j*.886)+.014,active)});
    knots.forEach((k,j)=>{k.rotation.x+=(.077+.17*run)*active});
  }
  for(let j=0;j<brush.length;j++){
    const a=w*(motion?1:watch?3:2)-.49*j;
    brush[j].rotation.set((j?-.28:.53)+.066*cos(2*a)-.101*run-.136*air-.096*flash,
     (j?.176:-.815)+(.109+run*.139)*sin(a)-sweep*.29,.057*sin(2*a))
  }
  star.visible=throwing&&(u<.286||u>.862);
  star.scale.setScalar(u<=.286?1:e(.862,.963));
  bomb.visible=smoke&&(u<.4||u>.899);
  bomb.scale.setScalar(u<.4?1:e(.899,.988));
  if(bomb.visible){
    right.hand.updateWorldMatrix(true,false);
    const p=V(-.064,-.049,-.028);right.hand.localToWorld(p);root.worldToLocal(p);
    bomb.position.copy(p).lerp(V(.045,.076,-.34),u<.4?e(.332,.4):0);
  }
  stars.forEach((a,j)=>{
    const q=sat((u-.286)/.381),s=j-2;
    a.visible=throwing&&q<1&&(q>0||u===.286);
    a.position.copy(release).add(V(s*.435*q-release.x*q,.096*q+.14*sin(q*PI)+.058*s*q,-1.88*q));
    a.rotation.set(.293,.091*s,q*F*2+j);
    if(q<.14)a.quaternion.slerp(releaseOrientation,1-smooth(q/.14));
    a.scale.setScalar((1-smooth((q-.74)/.26))*(s===0?1:smooth(q/.082)))
  });
  fog.forEach((a,j)=>{
    const q=sat((u-.389-.006*j)/.471),z=F*(j/13);
    a.visible=smoke&&q>0&&q<1;
    a.position.set((.128+.636*q)*sin(z+.58*q),.116+q*(.647+.214*(j%4)),(.149+.521*q)*cos(z+.58*q)-.277*(1-q));
    a.scale.setScalar((.733+.166*(j%4))*sin(PI*q))
  })
 };
 // Cache the exact local release even when a scrub jumps over that frame.
 trace74.make();
 root.userData.play(5,.286);root.updateMatrixWorld(true);
 star.getWorldPosition(release);star.getWorldQuaternion(releaseOrientation);
 root.userData.play(0,0);
 return root
}
})();

  // Nightfall's wrist pin runs down local -Y. The grip runs through the
  // fingers on local -Z. Align both before solving either elbow.
  function grips75(root){
    const d=root.userData,f=d.fight,L=f.arms[0],R=f.arms[1];
    const v=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),q=()=>new T.Quaternion(),H=Math.PI*.5;
    const xAxis=v(1),yAxis=v(0,1),down=v(0,-1,0),center=v(-.004,-.021,0);
    const lengths=[.710,.699,.678,.643,.668,.663,.654,.645,.671,.671];
    const mag=[.026,.013,.012,.019,.030,.044,.018,.022,.024,.053];
    const localGrip=q().setFromAxisAngle(yAxis,.295).multiply(q().setFromAxisAngle(xAxis,H+.224));
    const single=q().setFromAxisAngle(xAxis,H+.214),oneHand=single.clone().invert(),twoHands=localGrip.clone().invert();
    const localBrace=q().setFromAxisAngle(yAxis,-.553).multiply(q().setFromAxisAngle(xAxis,H+.129));
    const rack=bone(R.hand,center.x,center.y,center.z);
    rack.quaternion.copy(oneHand);
    const bank=guns(rack,2,true);
    for(const g of bank.groups.splice(10))rack.remove(g);
    const forward=[-.110,-.026,-.120],pads=[];
    // A narrow rubber heel lengthens the handles. Larger toys also get a
    // vertical foregrip, connected to the receiver by a two-piece yoke.
    bank.groups.forEach((g,i)=>{
      const s=lengths[i];
      g.scale.setScalar(s);
      g.position.set(0,.183*s,-.032*s);
      box(g,0,-.187,.031,.084,.166,.081,.017,0x16213e,.191);
      box(g,0,-.273,.014,.093,.024,.089,.010,0x435476,.191);
      if(i>=4){
        const b=bone(g,forward[0]/s,forward[1]/s-.183,forward[2]/s+.032);
        b.quaternion.copy(localBrace).multiply(localGrip.clone().invert());
        cyl(b,0,.014,0,.044,.044,.234,0x13213c,'y',false,12);
        cyl(b,0,-.107,0,.053,.053,.028,0xffbd2a,'y',false,12);
        rod(g,[b.position.x,b.position.y+.116,b.position.z],[-.083,-.066,b.position.z+.028],.050,0x2b395a,.057);
        rod(g,[b.position.x,b.position.y+.088,b.position.z],[-.083,-.066,b.position.z+.028],.036,0x2b395a,.044);
        pads[i]=b;
      }
      g.visible=false
    });
    const muzzle=d.muzzle=bone(rack),rot=q(),tmp=q(),dir=v(),axis=v(),pole=v(),up=v();
    const torso=q(),inv=q(),aimQ=q(),aimTurn=q(),before=q(),sights=q(),A=v(),B=v(),at=v(),offset=v();
    const rw=center.clone();rw.y-=.062;
    const lw=rw.clone();lw.x*=-1;
    const relSingle=rw.clone().applyQuaternion(single).negate(),relR=rw.applyQuaternion(localGrip).negate(),relL=lw.applyQuaternion(localBrace).negate().add(v(...forward));
    const tilt=new T.Euler(),pairs=[[B,L],[A,R],[B,L]];
    function solve(arm,target,handRot){
      const {arm:a,elbow:b,wrist:c,fingers,thumb,s}=arm;
      dir.copy(target).sub(a.position);
      const range=Math.max(.027,Math.min(.4639,dir.length()));
      dir.normalize();
      const bend=(.247*.247-.217*.217+range*range)/(2*range);
      pole.set(s*(s<0?.73:handRot===single?.115:.316),-1,.18).applyQuaternion(inv);
      pole.addScaledVector(dir,-pole.dot(dir)).normalize();
      axis.copy(dir).multiplyScalar(bend).addScaledVector(pole,Math.sqrt(Math.max(0,.247*.247-bend*bend)));
      dir.multiplyScalar(range).sub(axis).normalize();
      a.quaternion.setFromUnitVectors(down,axis.normalize());
      // Twist the forearm along its pin, leaving the remaining flex to the wrist.
      rot.copy(sights).multiply(handRot);
      up.copy(down).applyQuaternion(rot);
      tmp.setFromUnitVectors(up,dir).multiply(rot);
      b.quaternion.copy(a.quaternion).invert().multiply(tmp);
      c.quaternion.copy(tmp).invert().multiply(rot);
      thumb.rotation.set(.03,0,-s*.027);
      for(let j=0;j<4;j++){
        const finger=fingers[j], trigger=s>0&&j===0;
        finger.rotation.set(0,0,-s*(trigger?.024:.046));
        finger.userData.mid.rotation.set(0,0,-s*(trigger?.78:1.34));
        finger.userData.tip.rotation.set(0,0,-s*(trigger?1.40:1.49+.028*j))
      }
    }
    finish(rack);rack.visible=false;
    d.grip75=(gun,recoil=0,aim=1,t=0)=>{
      if(!(rack.visible=gun>=0&&gun<10))return;
      d.muzzle=muzzle;
      const two=gun>=4;
      rack.quaternion.copy(two?twoHands:oneHand);
      for(let i=0;i<10;i++)bank.groups[i].visible=i===gun;
      const shot=Math.max(0,Math.min(1,recoil)),carry=1-Math.max(0,Math.min(1,aim)),kick=mag[gun]*shot;
      if(gun===7)bank.rotor.rotation.z=t*4+shot*1.7;
      if(gun===9){bank.ball.rotation.z=t*4;bank.ball.position.z=-.643-.086*shot}
      const scale=lengths[gun],g=bank.groups[gun];
      muzzle.position.copy(g.position);muzzle.position.z+=scale*(bank.tips[gun]+.078-(gun===9?.086*shot:0));
      torso.copy(f.hips.quaternion).multiply(f.torso.quaternion);
      inv.copy(torso).invert();
      // The barrel is level in actor space while the chest continues to turn.
      aimQ.setFromEuler(tilt.set(-carry*(two?.231:.502)+kick*.86,carry*(two?.157:-.13),-.091*carry,'YXZ'));
      let lean=Math.max(0,-up.set(0,1,0).applyQuaternion(torso).z);
      // Brace a long barrel below the hood without tipping the line of sight.
      if(two&&lean>.227){
         const correction=aimTurn.setFromAxisAngle(xAxis,(lean-.227)*(gun===5?.602:.423));
         const prev=before.copy(f.torso.quaternion);
         f.torso.quaternion.premultiply(correction);
         f.head.quaternion.premultiply(tmp.copy(f.torso.quaternion).invert().multiply(prev));
         torso.copy(f.hips.quaternion).multiply(f.torso.quaternion);
         inv.copy(torso).invert();
         lean=Math.max(0,-up.set(0,1,0).applyQuaternion(torso).z)
      }
      sights.copy(inv).multiply(aimQ);
      const wide=(gun===2||gun===3);
      at.set(two?.127:wide?.277:.210,-(two?(gun===5?.185:.159):.136)-.122*lean-.053*carry+.38*kick,
        -(two?.319:.412)+.042*lean+carry*(two?.031:.104)+kick);
      at.applyQuaternion(inv);at.y+=.427;
      A.copy(two?relR:relSingle).applyQuaternion(sights).add(at);
      B.copy(relL).applyQuaternion(sights).add(at);
      // Move the entire weapon into reach without moving either wrist pin.
      if(two){
        for(const [p,part] of pairs){
          offset.copy(p).sub(part.arm.position);
          const len=offset.length();
          if(len>.455){
            offset.multiplyScalar(.455/len-1);A.add(offset);B.add(offset)
          }
        }
      }
      solve(R,A,two?localGrip:single);
      if(two)solve(L,B,localBrace)
    }
  }

// Nightfall uses a smaller helmet and longer limbs than the first Kage.
function fit75(root,skin){
 const d=root.userData,f=d.fight,{hips,torso,head,arms}=f;
 d.joints=d.swimRig={body:torso,pelvis:hips,arms,legs:arms,head};
 d.status=d.status||{empty:false};
 head.name='PilotHead';
 // The eyes are drawn onto the curved hood texture. Mantis blinks using
 // the moving panels. Keep the legacy blink pivot out of either mechanism.
 const marker=bone(head);marker.name='PilotEyes';
 const jade=skin===1,fox=skin===2,mantis=skin===3;
 const rim=jade?0x06c992:fox?0xff7429:mantis?0x04c695:0xf52640;
 const ice=jade||mantis?0x93ffef:0xffde93;
 // Seat the hood on a short neck plug. Retain the actual head size in Bolt.
 d.bindPilot65=clone=>{
   const pairs=[];
   const pair=(a,b)=>a.children.forEach((v,j)=>{
     const x=b.children[j];if(!x)return;
     if(!v.isMesh)pairs.push([v,x]);
     pair(v,x)
   });
   pair(head,clone);
   const collar=bone(clone);
   cyl(collar,0,-.25,0,.109,.155,.261,0x131c36,'y',false,20);
   cyl(collar,0,-.241,0,.172,.164,.039,0x0c112a,'y',false,24);
   cyl(collar,0,-.215,0,.162,.179,.034,rim,'y',false,24);
   cyl(collar,0,-.193,0,.143,.163,.017,0xffbd39,'y',false,24);
   finish(collar);
   return t=>{
     d.play(0,t/8%1);
     for(const [src,dst] of pairs){
       dst.position.copy(src.position);dst.quaternion.copy(src.quaternion);
       dst.scale.copy(src.scale);dst.visible=src.visible
     }
   }
 };
 // Slim thrusters nested in the belt pouches. Keep the scabbard unobstructed.
 const vents=arms.map(({s})=>{
   const vent=bone(hips,s*.135,.036,.088);
   cyl(vent,0,.004,0,.048,.053,.063,0x141831);
   cyl(vent,0,-.026,0,.051,.055,.018,0x8a97af);
   cyl(vent,0,-.034,0,.047,.048,.012,0x0e1531);
   const flame=bone(vent,0,-.037,0);
   flame.rotation.set(-.846,0,s*.355);
   cyl(flame,0,-.179,0,.045,.004,.37,rim,'y',true,12);
   cyl(flame,0,-.081,0,.054,.008,.18,ice,'y',true,12);
   for(let j=0;j<3;j++)ell(flame,s*.039,-.159-.077*j,.012*j,.011,.033,.012,ice,0,0,0,true,8);
   finish(vent);flame.visible=false;return flame
 });
 // Two-link solves keep boot soles planted on the grip tape and hands
 // on the saddle rail while knees and elbows absorb motion.
 const pt=(...p)=>new T.Vector3(...p),down=pt(0,-1,0);
 function solve(a,b,target,l,m,bend){
   const v=target.sub(a.position),dist=Math.min(l+m-.00001,Math.max(.04,v.length()));
   v.normalize();
   const along=(l*l-m*m+dist*dist)/(2*dist);
   const p=bend.addScaledVector(v,-bend.dot(v)).normalize().multiplyScalar(Math.sqrt(Math.max(.000001,l*l-along*along))).addScaledVector(v,along);
   const aft=v.multiplyScalar(dist).sub(p).normalize();
   a.quaternion.setFromUnitVectors(down,p.normalize());
   b.quaternion.copy(a.quaternion).invert().multiply(new T.Quaternion().setFromUnitVectors(down,aft))
 }
 function plant({s,hip,knee,foot},x,y,z,yaw,bank=0){
   const target=pt(x,y,z).sub(hips.position).applyQuaternion(hips.quaternion.clone().invert());
   solve(hip,knee,target,.362,.347,pt(s*.46,0,-1));
   foot.quaternion.copy(hips.quaternion).multiply(hip.quaternion).multiply(knee.quaternion).invert().multiply(new T.Quaternion().setFromEuler(new T.Euler(0,yaw,bank)))
 }
 d.saddle75=(t,roar,land)=>{
   hips.position.set(0,.132,.059);
   hips.rotation.set(0,0,0);torso.rotation.set(-.319+.391*roar-.127*land,0,0);
   head.rotation.set(.249-.306*roar,.116*sin(t*2),-.042*sin(t*2));
   for(const l of arms){
     const {s,arm,elbow,wrist}=l;
     plant(l,s*.668,.103,-.091,-.81*s,s*.156);
     const target=pt(s*(.365+.2*roar),.215+.555*roar,-.438+.345*roar).sub(hips.position).applyQuaternion(torso.quaternion.clone().invert());
     solve(arm,elbow,target,.247,.279,pt(.87*s,-1,.17));
     wrist.rotation.set(0,0,0)
   }
 };
 // During Freeze the generic toy code lowers Kage, so solve the matching
 // crouch on the new legs. Apply the correction before returning to play.
 d.settleSuit=u=>{
   hips.position.set(-.035*u,.746-.005*u,.012*u);
   hips.rotation.set(0,0,0);
   torso.rotation.set(-.109-.268*u,-.292*u,.031*u);
   head.rotation.set(.103+.115*u,.272*u,-.072*u);
   for(const l of arms){
     const {s,arm,elbow,wrist}=l;
     plant(l,s*(.164+.092*u),.091+.21*u,-s*(.074+.168*u),-s*(.157+.17*u));
     const target=pt(s*(.303-.172*u),.067+(s===1?.295:.187)*u,-.139-.214*u);
     solve(arm,elbow,target,.247,.279,pt(.78*s,-1,.17));
     wrist.rotation.set(.021+.32*u,0,0)
   }
   return 0
 };
 d.fit75=(t=0,walk=0,air=false,shot=0,idx=0,jet=false,surf=false,special=0,vertical=0,landing=0,emote='auto',cue='')=>{
   const tools=!!d.lab;
   vents.forEach((v,j)=>{v.visible=!!jet&&!surf&&!tools;v.scale.y=.87+.128*sin(34*t+PI*j)});
   if(tools)return;
   if(idx<0||cue==='pilot'||cue==='hold'){
     d.play(0,t/8%1);
     if(!surf)return
   }
   if(surf){
     const lean=sin(3.4*t);
     const strike=d.kage75?.action;
     const spin=strike?.i===4&&strike.beat===2?hips.rotation.y:0;
     hips.position.set(.033*lean,.628+.018*cos(4*t),0);
     hips.rotation.set(0,0,0);
     if(!shot&&!f.blade.visible&&!strike){
       torso.rotation.set(-.26,.263,.059*lean);
       head.rotation.set(.207,-.203,-.043*lean);
       for(const {s,arm,elbow,wrist} of arms){
         arm.rotation.set(.239*s,0,s*(1.132+.166*lean));elbow.rotation.set(.399,0,0);wrist.rotation.set(-.164,0,s*.064)
       }
     }
     for(const l of arms)plant(l,.134*l.s,.10,-.245*l.s,-.53*l.s)
     if(spin){hips.rotation.y=spin;hips.position.y+=.107*Math.sin(spin*.5)**2}
   }else if(jet&&!special){
     for(const {s,hip,knee,foot} of arms){
       hip.rotation.set(.177*s+.042*sin(8*t),.083*s,s*.161);
       knee.rotation.set(-.441-.227*s,0,0);
       foot.rotation.set(-.292,0,-s*.051)
     }
   }
 };
}


// Nightfall and the three fitted suits. Preserve Kage's original roster number.
function buildKage(skin=0){
 const o=makeNightfall75(skin),d=o.userData,f=d.fight;
  d.physical=[f.hips,f.torso,f.head];
 d.lower=[];
 for(const arm of f.arms){
   d.physical.push(arm.arm,arm.elbow,arm.wrist,arm.thumb);
   for(const finger of arm.fingers)d.physical.push(finger,finger.userData.mid,finger.userData.tip);
   d.lower.push(arm.hip,arm.knee,arm.foot)
 }
 const addChildren=o=>o.traverse(x=>{if(x.isGroup&&!d.physical.includes(x))d.physical.push(x)});
 for(const o of f.torso.children)if(o.isGroup&&!f.arms.some(k=>k.arm===o))addChildren(o);
 d.physical.push(...d.lower);

 grips75(o);d.tip75=d.muzzle;fit75(o,skin);
 const h=d.kage75={phase:0,idle:0,tag:'',hold:0,action:null,last:-1,sight:0,draw:0};
 const stops74=[0,.295,.57,1],contacts74=[.168,.436,.786];
function snapshot74(list){return list.map(x=>[x,x.position.clone(),x.quaternion.clone()])}
function dissolve74(a,t){
 for(let j=0;j<a.length;j++){const [x,p,r]=a[j];x.position.lerp(p,t);x.quaternion.slerp(r,t)}
}
function ease74(x){x=clamp(x,0,1);return x*x*(3-2*x)}

 d.abort75=()=>{Object.assign(h,{tag:'',action:null,hold:0,blend:null,stepBlend:null,sight:0,last:-1,draw:0})};
 d.wind75=(gun,beat,dir,stamp,length)=>{
   const i=gun===10?4:gun===11?5:8;
   const duration=i===4?length:i===5?Math.min(.5,fireWait):.74;
   const left=i===4?stops74[beat]:0,right=i===4?stops74[beat+1]:1;
   const contact=i===4?contacts74[beat]:i===5?.286:.4;
   if(!beat&&h.tag==='hit'+i)h.tag='restart';
   h.action={gun,i,beat,left,right,duration,started:stamp,contact,dir:dir.clone(),done:false,zone:underMode};
   h.hold=0
 };
 d.pose=function(t=0,walkSpeed=0,air=false,recoil=0,idx=-1,jetting=false,board=false,power=0,vy=0,land=0,mood='auto',cue='',stride=0,beat=0){
   const special=d.lab;
   const dt=h.last<0?1/60:clamp(t-h.last,0,.068);h.last=t;
   if(special||idx<0){
     d.grip75(-1,0,0,t);
     f.blade.scale.setScalar(1);
     d.play(special?.i||0,special?.u||0);
     d.fit75(...arguments);
     h.tag='pose';h.draw=0;h.hold=0;h.blend=h.stepBlend=null;
     return
   }
   const speed=walkSpeed>0?Math.hypot(vel.x,vel.z):0;
   const moving=speed>.44&&!board,fly=air;
   if(h.action&&(h.action.zone!==underMode||time-h.action.started>h.action.duration+.12||frozen18()||railRide||(ride&&ride.i!==2)))h.action=null;
   const a=h.action;
    h.rush=moving&&(sprint10>.38||speed>13);
 if(moving)h.phase=(h.phase+dt*min(h.rush?3.08:2.04,speed*(h.rush?.147:.18)))%1;
 const mv=h.rush?2:1;
 h.idle=moving||fly||a?0:(h.idle+dt)%8;
 let clip=fly?3:moving?mv:0;
 let u=fly?.155+.627*clamp(.5-vy/27.1,0,1):moving?h.phase:h.idle/8;
 let tag=fly?'flight':moving?h.rush?'sprint':'walk':'idle';
 const linking=!a&&!boostAction&&idx===10&&key24===42&&combo24<2&&time<=link24&&h.hold>=time;
 const striking=a&&a.i===4,drawn=idx===10&&h.hold>time;
 if(a){
   clip=a.i;u=mix(a.left,a.right,clamp((time-a.started)/a.duration,0,1));tag='hit'+clip;
 }else if(power>0){
   tag='shadow';clip=9;u=power;
 }else if(linking){tag='hit4';clip=4;u=stops74[combo24+1]
 }else if(drawn){tag='guard';clip=10;u=h.idle/4%1}
 const feet=fly?'air':moving?mv:0;
 if(h.tag===tag&&feet!==h.feet&&(a||linking||tag==='guard')){
   h.stepBlend=snapshot74(d.lower);h.stepOrigin=f.hips.position.clone();h.stepAge=0
 }
 h.feet=feet;
 if(h.tag!==tag){
   h.stepBlend=null;
   h.blend=h.tag?snapshot74(d.physical):null;h.blendAge=0;
   h.length=a?.076:tag==='flight'?.085:h.tag==='flight'?.128:tag==='guard'?.12:.16;
   h.tag=tag
 }
 // Combine movement with the attack above the belt. Keep the turning hips
 // of the finisher and let the game's vertical physics drive the jump.
 f.blade.scale.setScalar(1);
 let gait=null,bodyHeight=0;
 const replace=(a||linking||tag==='guard')&&(moving||fly);
 if(replace){
   d.play(fly?3:mv,fly?.155+.627*clamp(.5-vy/27.1,0,1):h.phase);
   gait=snapshot74(d.lower);
   bodyHeight=fly?.738:f.hips.position.y
 }
 d.play(clip,u);
 if(gait){
   const wt=striking&&a.beat===2&&!fly?1-ease74((u-.572)/.081)*ease74((.899-u)/.086):1;
   dissolve74(gait,wt);
   f.hips.position.y=mix(f.hips.position.y,bodyHeight,wt);
   f.hips.position.x*=mix(1,.46,wt);f.hips.position.z*=mix(1,.43,wt)
 }
 if(clip===3)f.hips.position.y=.738;
 if(clip===9){f.hips.position.x=0;f.hips.position.z=0}
 if(h.stepBlend){
   h.stepAge+=dt;
   const old=1-ease74(h.stepAge/.093);
   dissolve74(h.stepBlend,old);f.hips.position.lerp(h.stepOrigin,old);
   if(!old)h.stepBlend=null
 }
 if(h.blend){
   h.blendAge+=dt;const t=ease74(h.blendAge/h.length);
   dissolve74(h.blend,1-t);if(t===1)h.blend=null
 }
 // The inspector preloads the next prop for seamless loops. During play,
 // hand off to one physical projectile only and avoid a second copy on recovery.
 if(clip===5&&u>=.286)f.star.visible=false;
 if(clip===8&&u>=.4)f.bomb.visible=false;
 const unsheathed=!!(striking||linking||tag==='guard');
 h.draw=clamp((h.draw||0)+(unsheathed?dt/.079:-dt/.101),0,1);
 const reach=ease74(h.draw);
 f.blade.visible=reach>.001;
 f.blade.scale.setScalar(Math.max(.001,reach));
 f.hilt.visible=reach<.5;
 if(clip===5||clip===8){
   const carried=clip===5?f.star:f.bomb;
   carried.scale.multiplyScalar(1-reach);
   if(reach>.58)carried.visible=false
 }
 for(const star of f.stars)star.visible=false;
 for(const mist of f.fog)mist.visible=false;
 

   d.fit75(...arguments);
   if(f.trail.visible)f.attach?.();
   const weaponOn=!a&&power<=0&&idx>=0&&idx<10;
   h.sight=mix(h.sight,weaponOn&&(aimTimer>0||recoil>0||pointer.fire||keys.KeyR)?1:0,1-Math.exp(-dt*21));
   d.grip75(weaponOn?idx:-1,recoil,h.sight,t);
   if(weaponOn)d.muzzle=d.tip75;else d.muzzle=(a?.gun??idx)===10?f.blade:(a?.gun??idx)===12?f.bomb:f.star;
   if(a&&u>=a.contact&&!a.done){
     a.done=true;
     const p=player.clone();p.y+=board?1.01:1.12;
     const from=d.muzzle.getWorldPosition(new T.Vector3());
     signatureFire(a.gun-4,p,a.dir,from,a.beat)
   }
   if(a&&time-a.started>=a.duration-1e-7){
     h.action=null;
     if(striking&&idx===10)h.hold=time+(moving?.45:.83)
   }
 };
 d.muzzle=f.star;
 d.pose(0);return o
}

// Astro would rather chase a glint on the ceiling than stand still.
const actAstro71=(()=>{
 const T=THREE,{cos,sin,PI,min,max,acos}=Math,tau=2*PI;
 const sat=x=>max(0,min(1,x)),ease=x=>(x=sat(x))*x*(3-2*x),mix=(x,y,r)=>x+(y-x)*r;

 return function astroAct71(o,skin){
   const d=o.userData,j=d.joints,stock=d.pose;
   const {body,head,pelvis,legs,arms,display,gloves,fabric,jets}=j;
   const wish=bone(pelvis),gem=bone(wish);
   const star=(g,r,z,c)=>{
     const path=new T.Shape();
     for(let k=0;k<10;k++){
       const a=k*PI/5,v=k%2?.47*r:r;
       path[k?'lineTo':'moveTo'](v*sin(a),v*cos(a))
     }
     path.closePath();
     const geo=new T.ExtrudeGeometry(path,{depth:r*.23,bevelEnabled:true,bevelSegments:2,bevelThickness:r*.065,bevelSize:r*.058});
     put(g,geo,c,0,0,z-r*.115,0,0,0,true)
   };
   star(gem,.121,0,0xffac18);star(gem,.095,-.011,0xfff588);star(gem,.095,.011,0xfff588);
   const fireflies=Array.from({length:7},(_,i)=>{
     const g=bone(wish);ell(g,0,0,0,.013,.017,.013,i%2?0xffec89:0xfffcdb,0,0,0,true,8);return g
   });finish(wish);wish.visible=false;
   const heel=new T.Quaternion(),rot=new T.Euler();
   d.pose=(...a)=>{
     wish.visible=false;pelvis.rotation.set(0,0,0);pelvis.position.x=pelvis.position.z=0;
     const {i,u}=d.lab||{};
     if(![0,6,7,9].includes(i)){stock(...a);return}
     const t=u*({0:12,6:3,7:3.6,9:4})[i],v=tau*u;
     stock(skin?t:0,0,false,0,-1,false,false,0,0,0,'ready','',0,0);
     const e=(l,r)=>ease((t-l)/(r-l)),p=(l,r,f,g)=>e(l,r)*(1-e(f,g));
     let breath=sin(v*(i===0?5:2)),bob=0,yaw=0,tilt=0,up=0,look=0,peep=0;
     let bend=.07-.035*breath,lift=0,hop=0,liftOff=0,dip=0,turn=0;
     let hello=0,shy=0,star=0,snap=0,study=0,sway=0,smile=0,shine=0,blink=0,anticipate=0;
     if(i===0){
       // Screen goes first, then helmet, then the chest catches up.
       const first=p(.56,.93,1.97,2.48),other=p(2.16,2.73,4.23,4.96);
       look=p(.28,.46,1.77,2.14)-p(1.94,2.24,4.09,4.71);
       yaw=.54*first-.68*other;
       peep=p(.7,1.22,1.86,2.28)+p(2.77,3.2,4.32,4.85);
       tilt=-.21*first+.26*other-.105*p(3.45,3.64,3.75,4.27);
       up=.26*peep+.136*other;
       sway=-.16*p(.93,1.35,1.94,2.52)+.18*p(2.56,3.2,4.12,4.99);
       shine=p(3.12,3.45,3.99,4.36);
       study=p(5.87,6.47,8.09,8.8);
       snap=p(7.06,7.14,7.19,7.49)+p(7.52,7.61,7.68,8.1);
       up+=-.364*p(5.55,6.23,7.95,8.67)+.102*snap;
       look+=.76*p(5.44,5.74,7.9,8.55);
       yaw+=.441*p(5.7,6.22,7.86,8.62);
       tilt-=.159*study;peep+=study;
       const ready=p(9.14,9.62,9.65,9.93);
       bend+=.7*ready+.56*p(10.52,10.68,10.77,11.14);
       hop=p(9.66,10.03,10.23,10.68);
       lift=.135*hop;liftOff=p(9.6,9.73,10.24,10.52);
       tilt+=.17*hop;smile=hop;up+=.133*hop-.084*ready;
       blink=p(.06,.118,.154,.224)+p(4.91,4.99,5.03,5.13)+p(9.47,9.54,9.61,9.76)+p(10.56,10.64,10.68,10.8)
     }else if(i===6){
       // An excited double wave, both hands trying to get noticed.
       shy=p(.07,.32,.35,.61)+.59*p(2.39,2.55,2.58,2.85);
       hello=p(.32,.684,2.13,2.6);
       sway=.17*hello*sin((t-.51)*7.74);
       tilt=.143*shy-.178*hello+.6*sway;
       yaw=-.138*hello;up=-.13*shy+.095*hello;
       bend+=.83*shy+hello*(.27+.244*cos((t-.51)*15.48));
       smile=p(.48,.66,1.25,1.57);blink=p(.14,.21,.29,.37)
     }else if(i===7){
       // Wind up, launch, one weightless turn, and plant the moon boots.
       anticipate=p(.02,.405,.428,.655);
       dip=p(1.69,1.906,1.933,2.21);
       liftOff=p(.382,.58,1.38,1.77);
       hop=p(.45,.839,1.409,1.875);
       lift=.604*p(.446,1.015,1.2,1.873);
       turn=tau*(e(.567,1.665)-e(3.7,3.9));if(t>1.665)turn=0;
       shine=p(.446,.685,1.47,1.89);smile=p(1.91,2.17,2.78,3.242);
       study=p(1.95,2.26,2.54,3.18);
       bend+=1.21*anticipate+1.19*dip;
       up=-.13*anticipate+.153*hop-.14*dip+.12*study;
       tilt=.132*study-.12*hop;
       blink=p(.224,.32,.401,.58)+p(1.75,1.83,1.935,2.06)
     }else{
       // Project a miniature star from the open glove and follow its drift.
       star=p(.14,.662,3.22,3.86);
       const glide=p(.875,1.75,2.065,2.92);
       const materialize=p(.588,.92,2.92,3.243);
       const glint=sin((t-.91)*10)*materialize;
       wish.visible=materialize>.0001;
       wish.position.set(-.523-.186*glide,.422+.612*glide+.032*glint,-.403+.298*glide);
       wish.scale.setScalar(materialize*(1+.09*cos(t*7)));
       gem.rotation.set(.18*sin(t*4),tau*e(.96,2.77),.28*sin(t*3));
       fireflies.forEach((a,k)=>{
         let z=2.93*t+k*tau/7,rad=.151+.035*sin(t*9+k);
         a.position.set(rad*cos(z),rad*sin(z),.058*sin(z*2));
         a.scale.setScalar(.68+.52*cos(z*3))
       });
       yaw=.59*p(.127,.61,3,3.685)+.227*glide;
       up=-.21*star+.642*p(.839,1.67,1.96,2.811);look=star;
       tilt=-.17*star+.239*glide;shine=glide;peep=star;smile=p(2.97,3.22,3.36,3.74);
       blink=p(.43,.52,.56,.66);sway=-.138*star
     }
     body.rotation.set(.014*breath-.152*(bend-.07)+.135*hop,yaw*.346+.083*cos(v)*hello,sway);
     head.rotation.set(.023*breath+up,yaw*.738,tilt-.63*sway+.018*breath);
     pelvis.rotation.y=turn;
     const ang=.197+1.033*bend,top=acos(min(1,(.201+.168*cos(ang))/Math.sqrt(.201**2+.168**2+2*.201*.168*cos(ang))));
     pelvis.position.y=.154+.201*cos(top)+.168*cos(ang-top)+lift;
     for(const {s,hip,knee,foot} of legs){
       hip.rotation.set(top+.08*hop+s*(i===7?.575:.315)*hop,0,.08*s);
       knee.rotation.set(-ang-(s===1?.52:.77)*hop,0,0);
       heel.copy(hip.quaternion).multiply(knee.quaternion).invert();
       foot.quaternion.copy(heel).multiply(heel.setFromEuler(rot.set(-.27*hop,-s*.086,0)))
     }
     for(let k=0;k<2;k++){
       const {arm,elbow,hand,s}=arms[k];
       const flap=hello*(.165*sin(14*t+s*.94)+.105*sin(7*t));
       const reach=study*(s<0?1:0),open=star*(s<0?1:0);
       const joy=i===7?hop:0;
       const salute=i===6?p(.29+k*.081,.684+k*.095,2.05+k*.083,2.5+k*.1):0;
       const liftArm=salute*1.65+flap+joy*(s<0?1.68:1.097);
       arm.rotation.set(-.197-.10*s-.044*breath+.49*reach+.351*open-.63*anticipate+.14*salute,
          0,s*(.326+.034*breath+liftArm+open*.47+.191*peep+.31*hop+.18*shy+.15*dip),'ZXY');
       elbow.rotation.set(.53+.097*s+.88*reach-.242*snap*reach+.57*open-.225*salute-.18*joy+.56*shy,
         0,s*(.39*salute+.114*hop-.31*reach),'ZXY');
       hand.rotation.set(.288*open,-.13*s*hello,s*(.315*sin(14*t+.39+s*.94))*salute);
       gloves[k].pose(max(salute,open,.79*joy,.25*hop),false,0,0);
       jets[k].visible=liftOff>.01;
       jets[k].scale.y=liftOff*(i===7?1.24:.76)*(.97+.12*cos(t*42+k));
       jets[k].rotation.set(-.42-.11*hop,0,s*.275)
     }
     display.face(shine>.51?'stars':smile>.44?'joy':hello>.6?'wink':peep>.42?'curious':'ready',blink,look*1.6,-up*2.3);
     if(skin<2)display.aerial.rotation.set(.213+.17*hop+.125*hello+.086*sin(v*5)-.14*tilt,.05*cos(v*2),-.341+tilt*.29+.105*breath+.1*snap);
     if(!skin)fabric.links.forEach((l,k)=>l.rotation.set((k===0?.288:.112)+.061*sin(v*(i===0?8:3)-k)-.241*hop,.11*sin(v*(i===0?4:2)-k*.82)+(k?.111:-.94)+.194*hop,k?-.061:.225+.081*breath+.092*hello))
   };
   return o
 };
})();

  // Six accessories use the same trigger pivot and sight line as the shared toys.
  function newKit71(hand,index,groups,tips){
    const pilot=index===3,orange=0xff7222,signal=0xffba13,blue=0x275af6,teal=0x0cc2b8,
      ice=0x95fdff,ink=0x172542,navy=0x213c70,cream=0xfff3d9,violet=0x7a4ad7;
    let spinner,coil,flash;
    for(let n=0;n<3;n++){
      const id=(pilot?0:3)+n,hue=pilot?orange:blue;
      const g=bone(hand,0,.086,0);
      groups.push(g);
      box(g,0,-.083,-.021,.099,.206,.094,.021,ink,.17);
      box(g,0,0,-.106,.192,.167,.347,.039,hue);
      box(g,0,0,.056,.212,.179,.078,.028,ink);
      box(g,0,.005,.095,.148,.092,.019,.008,pilot?teal:blue);
      for(let j=-1;j<=1;j++)box(g,j*.039,.004,.107,.024,.052,.012,.005,ice,0,0,0,true);
      function barrel(z,r,h,c,lit=false,steps=16,r2=r){cyl(g,0,0,z,r,r2,h,c,'z',lit,steps)}
      if(id===0){
        // Sweep the fins back behind a bright cockpit and tapered nose.
        barrel(-.324,.089,.326,cream,false,18);
        barrel(-.504,.089,.124,orange,false,18,.053);
        barrel(-.566,.057,.036,ink);barrel(-.587,.038,.012,ice,true);
        ell(g,0,.072,-.38,.057,.046,.105,0x40c3ff,-.21);
        box(g,0,.101,-.123,.03,.13,.117,.014,cream,.55);
        for(const s of [-1,1]){
          box(g,.12*s,.009,-.262,.243,.04,.13,.019,cream,0,s*.551);
          box(g,.208*s,.01,-.209,.064,.045,.138,.017,orange,0,s*.551);
          box(g,.206*s,.049,-.19,.029,.096,.098,.012,orange,.28,s*.31);
          cyl(g,s*.097,.006,-.092,.058,.058,.019,cream,'x');
          star(g,s*.108,.006,-.092,.047,orange,'x',s)
        }
        tips.push(-.598)
      }else if(id===1){
        box(g,0,0,-.245,.239,.226,.241,.053,teal);
        for(const s of [-1,1]){
          box(g,.12*s,0,-.251,.012,.132,.041,.006,cream);
          box(g,.12*s,0,-.251,.014,.041,.132,.006,cream)
        }
        barrel(-.408,.114,.141,signal);
        barrel(-.493,.134,.063,ink);
        barrel(-.527,.095,.012,teal);
        barrel(-.539,.071,.019,0xff6845,true);
        box(g,0,.119,-.174,.091,.031,.065,.014,cream);
        tips.push(-.55)
      }else if(id===2){
        barrel(-.319,.092,.242,0x167598,false,24,.171);
        barrel(-.427,.175,.082,teal,false,24);
        hoop(g,0,0,-.467,.161,.022,ice);
        barrel(-.47,.145,.014,navy,false,24);
        spinner=bone(g,0,0,-.49);
        for(let j=0;j<3;j++){
          const a=j*PI*2/3;
          ell(spinner,.076*sin(a),.076*cos(a),0,.039,.062,.017,ice,-.31,0,-a-.37)
        }
        cyl(spinner,0,0,-.013,.049,.044,.052,signal,'z');
        cyl(spinner,0,0,-.043,.031,.03,.013,cream,'z');
        tips.push(-.547)
      }else if(id===3){
        barrel(-.277,.121,.135,navy,false,8);
        barrel(-.319,.129,.047,0x25e8fb,true,8);
        for(const s of [-1,1]){
          box(g,0,s*.088,-.421,.133,.089,.227,.026,signal);
          box(g,0,s*.088,-.541,.106,.067,.047,.014,ink);
          box(g,0,s*.084,-.572,.068,.047,.021,.01,ice,0,0,0,true);
          rod(g,[s*.105,.061,-.221],[s*.105,-.003,-.154],.016,ice,.016,true);
          rod(g,[s*.105,-.003,-.154],[s*.105,-.003,-.219],.016,ice,.016,true);
          rod(g,[s*.105,-.003,-.219],[s*.105,-.075,-.14],.016,ice,.016,true)
        }
        flash=bone(g,0,0,-.578);
        let from=[0,.085,0];
        for(const to of [[-.027,.018,-.041],[.027,.006,-.029],[0,-.085,0]]){
          rod(flash,from,to,.01,0x29fbff,.011,true);from=to
        }
        tips.push(-.614)
      }else if(id===4){
        barrel(-.266,.116,.159,navy,false,8);
        barrel(-.341,.149,.081,signal,false,6);
        barrel(-.414,.11,.109,blue,false,8);
        coil=bone(g,0,0,-.489);
        cyl(coil,0,0,0,.147,.147,.083,0xffcb20,'z',false,6);
        cyl(coil,0,0,-.045,.095,.095,.032,ink,'z',false,12);
        cyl(coil,0,0,-.069,.06,.06,.025,0xf28d16,'z',false,6);
        cyl(coil,0,0,-.084,.036,.036,.009,0xffee9c,'z',true,6);
        for(const s of [-1,1]){
          cyl(g,.104*s,0,-.172,.066,.066,.034,signal,'x',false,6);
          cyl(g,.125*s,0,-.172,.036,.036,.018,ink,'x',false,8)
        }
        tips.push(-.585)
      }else{
        barrel(-.362,.142,.384,0x42388c,false,12);
        barrel(-.219,.151,.047,navy,false,12);
        barrel(-.481,.153,.089,violet,false,12);
        for(const s of [-1,1]){
          cyl(g,.133*s,0,-.347,.104,.104,.076,violet,'x');
          cyl(g,.174*s,0,-.347,.071,.071,.023,ink,'x');
          cyl(g,.187*s,0,-.347,.052,.052,.018,ice,'x',true)
        }
        barrel(-.548,.159,.068,signal,false,12);
        barrel(-.59,.118,.044,ink);barrel(-.614,.078,.019,0xba86ff,true);
        barrel(-.624,.052,.011,ice,true);
        tips.push(-.635)
      }
    }
    return (t,idx,shot)=>{
      if(pilot){if(idx===12)spinner.rotation.z=5*t+shot*4}
      else{
        if(idx===10){flash.visible=true;flash.rotation.y=sin(34*t)*.37;flash.scale.x=1+shot}
        if(idx===11)coil.rotation.z=-shot*1.047
      }
    }
  }

// Ripcord • wind-up rescue glider. Made for the Tiny Mayhem figure bench.
const newRipcord71=(function(){
 const T=THREE,{bone:B,box:X,cyl:C,ell:E,put,finish,hoop:O,star,rod:R}=kit71;
 const {PI,cos,sin,min,max,abs}=Math,H=PI/2,V=(...p)=>new T.Vector3(...p);
 const sat=n=>min(1,max(n,0)),smooth=n=>sat(n)**2*(3-2*sat(n)),mix=(a,b,t)=>a+(b-a)*t;
 const suit=0xfa521d,flame=0xcb2e21,cream=0xffeed0,snow=0xfffcf6,ink=0x0a1a30,marine=0x095060,mint=0x14c6bc,gold=0xffbf21,steel=0x8ba6a9,amber=0xff8f1e,skin=0xcb7049,shade=0xa44e34,hair=0x411d32,curl=0x602536,chestnut=0x8e3831;
 const sides=[-1,1];
 function stripe(g,path,r,col,lit=false){
    const t=new T.CatmullRomCurve3(path.map(a=>V(...a)));
    put(g,new T.TubeGeometry(t,path.length*4,r,8,false),col,0,0,0,0,0,0,lit)
 }
 function shape(g,pts,z,d,bev,c,lit=false){
   const poly=new T.Shape(pts.map(p=>new T.Vector2(...p)));poly.closePath();
   const geo=new T.ExtrudeGeometry(poly,{depth:d,bevelEnabled:!!bev,bevelThickness:bev,bevelSize:bev,bevelSegments:2});
   put(g,geo,c,0,0,z-d*.5,0,0,0,lit)
 }
 // Rounded sections sculpt the curved toy shell, face and flight jacket.
 function mold(g,keys,color,power=.88,N=36){
   const a=[],n=[],param=t=>{
     const i=min(keys.length-2,Math.floor(t)),w=t-i;
     return keys[i].map((b,k)=>{
       const p=keys[max(0,i-1)][k],c=keys[i+1][k],e=keys[min(i+2,keys.length-1)][k];
       return b+.5*w*(c-p+w*(2*p-5*b+4*c-e+w*(3*(b-c)+e-p)))
     })
   },pow=x=>Math.sign(x)*Math.pow(abs(x),power);
   for(let i=0;i<=(keys.length-1)*3;i++){
     const [y,w,d,z]=param(i/3);
     for(let j=0;j<N;j++){
       const l=2*PI*j/N,k=j+i*N,p=(j+1)%N+i*N;
       a.push(pow(sin(l))*w,y,z+pow(cos(l))*d);
       if(i)n.push(k-N,p-N,p,k-N,p,k)
     }
   }
   const geo=new T.BufferGeometry();
   geo.setIndex(n);geo.setAttribute('position',new T.Float32BufferAttribute(a,3));geo.computeVertexNormals();
   put(g,geo,color,0,0,0);
   return (x,y,side=1)=>{
     let lo=0,hi=keys.length-1;
     for(let i=0;i<16;i++){
       const mid=(lo+hi)/2;
       if(param(mid)[0]>y)hi=mid;else lo=mid
     }
     const [,w,d,z]=param(lo);
     return z+side*d*Math.pow(max(0,1-(abs(x)/w)**(2/power)),power/2);
   }
 }
 const fwd=(p,x=0,y=0,z=0)=>{const g=B(p,x,y,z);g.rotation.y=PI;return g};
 function portrait(parent){
   const h=fwd(parent,0,0,-.023);
   const surface=mold(h,[[-.232,.004,.006,.096],[-.222,.082,.072,.091],[-.191,.139,.132,.062],[-.133,.202,.191,.035],[-.076,.233,.212,.022],[-.01,.246,.22,.012],[.1,.25,.219,.004],[.207,.206,.17,0],[.262,.104,.122,0],[.277,.006,.008,0]],skin,.89,54);
   const sticker=(p,shape,z,col,rings=6,segments=18)=>{
     let verts=shape.getPoints(segments),xyz=[],idx=[],ctr=new T.Vector2();
     for(const pt of verts)ctr.add(pt);ctr.multiplyScalar(1/verts.length);
     if(T.ShapeUtils.isClockWise(verts))verts.reverse();
     const n=verts.length;
     for(let k=0;k<=rings;k++)for(let j=0;j<n;j++){
       const {x,y}=ctr.clone().lerp(verts[j],k/rings),l=k*n+j,v=k*n+(1+j)%n;
       xyz.push(x,y,surface(x,y)+z);
       if(k)idx.push(l-n,l,v,l-n,v,v-n)
     }
     const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3));geo.setIndex(idx);geo.computeVertexNormals();
     put(p,geo,col,0,0,0,0,0,0,true)
   };
   const oval=(p,x,y,w,d,z,col)=>{
     let shape=new T.Shape();shape.absellipse(x,y,w,d,0,PI*2);sticker(p,shape,z,col,w<.018?1:w<.037?3:6,w<.018?8:17)
   };
   const line=(p,points,r,col,z=.004)=>stripe(p,points.map(([x,y])=>[x,y,surface(x,y)+z]),r,col,true);
   const painted=[];
   for(let s of sides){
     const open=B(h),shut=B(h),iris=B(open),arch=B(h);painted.push({s,open,shut,iris,arch});
     const X=.112*s;
     oval(open,X,-.034,.068,.064,.003,cream);
     oval(iris,.104*s,-.034,.051,.062,.005,ink);
     oval(iris,.104*s,-.043,.046,.052,.007,0xb3481f);
     oval(iris,.104*s,-.029,.038,.049,.009,0x211933);
     oval(iris,.104*s-.015,-.005,.016,.016,.011,snow);
     oval(iris,.104*s+.017,-.055,.007,.007,.011,0xffeb8c);
     line(open,[[.042*s,-.032],[.062*s,.011],[.116*s,.033],[.166*s,.013],[.191*s,.026]],.009,0x27152c,.010);
     for(const [x,y] of [[.042,-.032],[.191,.026]])oval(open,x*s,y,.009,.009,.011,0x27152c);
     line(shut,[[.048*s,-.052],[.078*s,-.03],[.123*s,-.022],[.16*s,-.032],[.19*s,-.026]],.009,0x42132a);
     let points=[[.044*s,.053],[.116*s,.073+.006*s],[.152*s,.065+.006*s]];
     line(arch,points,.0098,hair,.002);
     const last=points.at(-1),first=points[0];
     for(const [x,y] of [first,last])oval(arch,x,y,.01,.0098,.004,hair);
     oval(h,.167*s,-.103,.029,.012,.005,0xe46a46);
     for(let j=0;j<3;j++)oval(h,s*(.13+j*.023),-.107+.009*(j%2),.004,.004,.008,0x9c4533)
   }
   E(h,0,-.086,.234,.024,.019,.023,skin,0,0,0,false,18);
   const smileArt=B(h),yell=B(h);let mouth=new T.Shape();mouth.moveTo(-.085,-.138);mouth.quadraticCurveTo(.019,-.154,.095,-.117);mouth.bezierCurveTo(.058,-.185,-.03,-.18,-.085,-.138);
   sticker(smileArt,mouth,.006,0x791e27);
   const smile=new T.Shape();smile.moveTo(-.065,-.141);smile.quadraticCurveTo(.012,-.15,.076,-.125);smile.bezierCurveTo(.06,-.146,-.029,-.163,-.065,-.141);
   sticker(smileArt,smile,.009,cream,4,14);
   // The painted cheer swaps in at the open vowel of each call.
   let laugh=new T.Shape();
   laugh.moveTo(-.078,-.126);laugh.quadraticCurveTo(.009,-.142,.084,-.117);
   laugh.bezierCurveTo(.046,-.216,-.048,-.202,-.078,-.126);
   sticker(yell,laugh,.006,0x691b31);
   let tongue=new T.Shape();
   tongue.moveTo(-.031,-.169);tongue.quadraticCurveTo(.012,-.147,.048,-.163);
   tongue.quadraticCurveTo(.014,-.193,-.031,-.169);
   sticker(yell,tongue,.009,0xf56361);
   const tooth=new T.Shape();tooth.moveTo(-.065,-.129);tooth.quadraticCurveTo(.012,-.14,.074,-.122);
   tooth.bezierCurveTo(.06,-.145,-.029,-.153,-.065,-.129);sticker(yell,tooth,.009,cream,4,14);
   // High sculpted ponytail with layered molded locks.
   E(h,0,.062,-.063,.283,.269,.244,hair,0,0,0,false,36);
   E(h,.008,.19,-.011,.266,.162,.236,curl,0,0,0,false,36);
   E(h,-.049,.178,.156,.228,.088,.104,curl,.25,.11,.25,false,30);
   E(h,.164,.136,.151,.106,.079,.084,hair,0,.18,-.65,false,22);
   const t=B(h,0,.174,-.186);
   // The ponytail swings around an anchored brass clip. 
   t.scale.set(1,.91,.895);
   E(h,0,.218,-.243,.125,.093,.094,gold,0,0,0,false,24);
   E(t,0,.051,-.064,.11,.093,.108,gold);
   // A single curved piece, with a tapered flick and fine grooves in the vinyl.
   const tuft=B(t);tuft.rotation.z=-.174;
   const lock=mold(tuft,[[-.177,.003,.003,-.331],[-.166,.031,.026,-.308],[-.099,.091,.074,-.272],[-.023,.119,.093,-.251],[.047,.138,.108,-.208],[.103,.136,.124,-.184],[.179,.109,.088,-.152],[.209,.053,.046,-.148],[.217,.002,.002,-.15]],curl,.92,28);
   // Small sculpted channels follow the back of the injection-molded part.
   for(const side of sides){
     const path=[];
     for(let j=0;j<=12;j++){
       const q=j/12,y=.199-q*(side>0?.344:.298),x=side*(.014+.053*sin(PI*q*.94));
       path.push([x,y,lock(x,y,-1)+.003+.009*(2*q-1)**8])
     }
     stripe(tuft,path,.008,side>0?hair:chestnut)
   }
   for(const s of sides){
     E(h,s*.215,.051,.091,.066,.159,.113,hair,0,0,s*.14,false,24);
     E(h,s*.223,.122,.132,.043,.123,.088,curl,.043,0,s*.32,false,24);
     E(h,.27*s,.013,.005,.045,.106,.102,marine);
     C(h,.291*s,.011,.001,.085,.085,.046,ink,'x',false,22);
     C(h,.316*s,.011,.001,.071,.071,.019,gold,'x',false,22);
     C(h,.328*s,.011,.001,.055,.055,.01,marine,'x',false,22);
     star(h,.334*s,.011,.001,.036,cream,'x',s);
     E(h,.27*s,-.069,.014,.024,.023,.022,gold);
     stripe(h,[[s*.169,.16,.171],[s*.252,.144,.119],[s*.262,.12,-.032],[s*.218,.11,-.196],[s*.086,.101,-.285],[0,.101,-.301]],.031,marine);
     X(h,.278*s,.129,.069,.056,.071,.033,.011,gold,.2,s*.092,0);
     X(h,.282*s,.125,.021,.049,.071,.018,.008,gold,.2,s*.092,0);
     if(s===1)X(h,0,.103,-.33,.083,.07,.037,.013,marine);
     if(s===1)X(h,0,.103,-.351,.046,.046,.01,.005,gold);
     
   }
   const mic=[[-.286,-.043,.018],[-.289,-.108,.087],[-.236,-.132,.159],[-.148,-.14,.202]];
   stripe(h,mic,.012,ink);E(h,-.131,-.14,.216,.039,.022,.024,marine);
   E(h,-.117,-.135,.234,.009,.009,.007,mint,0,0,0,true);
   // Twin sky-blue safety lenses inset into the amber goggle rim.
   const specs=B(h,0,.178,.237);specs.rotation.x=-.305;
   X(specs,0,.012,.035,.15,.04,.06,.016,gold);
   X(specs,0,.014,.061,.039,.041,.018,.006,amber);
   for(const s of sides){
     const lens=B(specs,s*.12,0,-.027);lens.rotation.y=s*.32;lens.rotation.z=s*.053;
     X(lens,0,0,-.01,.224,.165,.081,.039,ink);
     X(lens,0,0,.019,.211,.151,.071,.034,gold);
     X(lens,0,0,.04,.176,.119,.046,.022,marine);
     X(lens,0,0,.051,.153,.095,.032,.015,0x05798e);
     // Recessed aqua lenses. The gradient is baked into the curved glass itself.
     const dome=new T.PlaneGeometry(.143,.084,12,8),attr=dome.attributes.position;
     for(let i=0;i<attr.count;i++){
       const a=attr.getX(i)/.0715,b=attr.getY(i)/.042;
       attr.setXYZ(i,a*.0715*(1-.092*b**6),b*.042*(1-.136*a**8),.0676+.0045*(1-a*a)*(1-b*b))
     }
     dome.computeVertexNormals();
     put(lens,dome,0xffffff,0,0,0);
     const rgb=lens.__chunks[0].rgb,sky=new T.Color(0x51e6ef),deep=new T.Color(0x00699a);
     for(let i=0,j=rgb.length-attr.count*3;i<attr.count;i++,j+=3)deep.clone().lerp(sky,(.5-attr.getY(i)/.084)**1.4).toArray(rgb,j);
     X(lens,-.013,0,.072,.021,.066,.003,.001,0x7cfaff,0,0,-.53,true);
     X(lens,.022,.01,.072,.007,.043,.003,.001,0xd7ffff,0,0,-.53,true);
     E(lens,-.048,.023,.071,.009,.006,.002,0xd4ffff,0,0,0,true,8);
   }
   return {t,painted,smileArt,yell}
 }
 function wing(gear,s){
   const hinge=B(gear,s*.114,.067,.083),wing=B(hinge),outer=B(wing,s*.721,-.127,0);
   const cut=(a,z,d,c,bev=.004)=>shape(wing,a.map(([x,y])=>[x*s,y]),z,d,bev,c);
   const flap=(a,z,d,c,bev=.004)=>shape(outer,a.map(([x,y])=>[(x-.721)*s,y+.127]),z,d,bev,c);
   cut([[0,.081],[.717,-.08],[.679,-.349],[.18,-.298],[0,-.232]],0,.039,marine,.009);
   cut([[.025,.054],[.705,-.1],[.664,-.317],[.193,-.268],[.025,-.207]],0,.06,suit);
   cut([[.126,.009],[.332,-.03],[.567,-.302],[.36,-.28]],0,.073,cream);
   cut([[.421,-.049],[.477,-.063],[.661,-.312],[.617,-.306]],0,.073,gold);
   flap([[.743,-.088],[1.178,-.318],[1.216,-.414],[1.048,-.419],[.702,-.352]],0,.039,marine,.009);
   flap([[.755,-.12],[1.162,-.327],[1.177,-.389],[1.023,-.393],[.72,-.321]],0,.059,suit);
   flap([[.767,-.146],[1.114,-.323],[1.16,-.377],[.797,-.309]],0,.071,mint);
   flap([[.867,-.354],[1.023,-.394],[1.141,-.389],[1.019,-.344]],0,.071,cream);
   R(wing,[s*.034,.074,0],[s*.724,-.079,0],.033,ink,.025,false,12);
   R(outer,[s*.012,.043,0],[s*.471,-.187,0],.025,gold,.016,false,12);
   C(wing,s*.721,-.127,0,.062,.062,.107,ink,'z');
   for(let k of sides){
      C(wing,s*.721,-.127,k*.056,.044,.044,.013,gold,'z');
      C(wing,s*.721,-.127,k*.064,.029,.029,.012,marine,'z');
      X(wing,s*.721,-.127,k*.071,.036,.009,.004,.001,cream,0,0,s*.57)
   }
   X(outer,.471*s,-.215,.016,.058,.124,.094,.019,marine,-.055,.01,s*.33);
   E(outer,s*.48,-.18,.035,.024,.037,.053,s<0?0xff5b52:0xa2fffd,0,0,0,true);
   return {hinge,wing,outer,s}
 }
 return function(){
  const root=commonRig71(3,0),d=root.userData,J=d.joints,{body,head,pelvis,arms,legs,motion:m}=J,base=d.pose;
  const {t:pony,painted,smileArt,yell}=portrait(head);
  activeDye={tint:suit,map:{}};
  head.position.set(0,.703,-.014);
  body.position.y=.021;
  E(pelvis,0,.002,0,.168,.105,.116,suit,0,0,0,false,24);
  C(body,0,.448,0,.081,.077,.211,skin,'y',false,22);
  // Molded flight suit. Functional suspenders wrap over the shoulders to the glider pack.
  mold(body,[[.026,.123,.084,0],[.077,.134,.102,0],[.124,.129,.102,0],[.224,.159,.125,-.009],[.3,.187,.145,-.012],[.359,.199,.117,.003],[.404,.161,.096,.003],[.418,.087,.077,.001]],suit,.81);
  O(body,0,.426,.002,.112,.043,cream,'y');
  O(body,0,.455,.002,.107,.019,cream,'y');
  X(body,0,.214,-.125,.048,.266,.029,.009,flame,-.247);
  X(body,0,.215,-.137,.013,.261,.015,.006,cream,-.247);
  for(let s of sides){
    const strap=[[s*.076,.074,-.089],[s*.098,.159,-.1],[s*.123,.274,-.136],[s*.146,.363,-.095],[s*.133,.397,.015],[s*.094,.351,.118]];
    for(let j=0;j<strap.length-1;j++){
      const a=V(...strap[j]),b=V(...strap[j+1]),dir=b.clone().sub(a);
      let mid=a.clone().add(b).multiplyScalar(.5),q=new T.Quaternion().setFromUnitVectors(V(0,1,0),dir.normalize());
      X(body,...mid,.064,b.distanceTo(a)+.021,.031,.01,marine,q)
    }
    X(body,s*.116,.252,-.14,.076,.063,.042,.011,gold,0,0,-.2*s);
    X(body,s*.116,.253,-.153,.052,.039,.026,.009,ink,0,0,-.2*s);
    X(body,s*.116,.253,-.169,.014,.041,.013,.004,gold,0,0,-.2*s);
    X(body,s*.118,.14,-.101,.091,.087,.073,.012,marine,0,-s*.22,0);
    X(body,s*.118,.157,-.139,.092,.037,.014,.004,cream,0,-s*.22,0);
    E(body,s*.118,.151,-.15,.009,.009,.008,gold);
  }
  X(body,0,.316,-.154,.074,.064,.044,.012,marine);
  X(body,0,.316,-.177,.051,.016,.006,.002,cream);
  X(body,0,.316,-.177,.016,.05,.006,.002,cream);
  X(pelvis,0,.073,0,.342,.082,.241,.039,ink);
  X(pelvis,0,.071,-.129,.116,.075,.041,.012,gold);
  X(pelvis,0,.071,-.15,.077,.044,.016,.007,marine);
  X(pelvis,0,.071,-.159,.048,.018,.006,.002,gold);
  const pack=B(body,0,.248,.131),wings=sides.map(s=>wing(pack,s));
  X(pack,0,0,.05,.336,.392,.155,.052,marine);
  X(pack,0,.041,.135,.276,.256,.09,.032,cream);
  X(pack,0,.054,.176,.243,.213,.044,.019,suit);
  for(const s of sides){
    X(pack,s*.118,-.129,.099,.065,.13,.121,.019,ink);
    X(pack,s*.12,-.177,.115,.064,.038,.094,.011,gold);
    X(pack,s*.093,.183,.096,.039,.047,.061,.012,gold);
    // Winged rescue medallion doubles as the mechanical release.
    for(let j=0;j<3;j++)X(pack,s*(.083-j*.003),.079-j*.026,.202,.069-j*.009,.016,.011,.004,j?cream:gold,0,0,s*.328)
    C(pack,.143*s,.059,.071,.044,.044,.072,ink,'x',false,12);
    C(pack,.178*s,.059,.071,.032,.032,.012,gold,'x',false,12);
  }
  C(pack,0,.041,.197,.063,.063,.024,gold,'z',false,24);
  C(pack,0,.041,.207,.053,.053,.017,marine,'z',false,24);
  X(pack,0,.041,.217,.065,.021,.012,.005,cream);
  X(pack,0,.041,.217,.021,.065,.012,.005,cream);
  X(pack,0,-.122,.143,.142,.058,.036,.014,ink);
  // The rider sees the radio acknowledge the call through the pack lights.
  const lamps=[];
  for(let i=-1;i<=1;i++){
    X(pack,.036*i,-.122,.163,.023,.029,.008,.003,mint,0,0,0,true);
    const lamp=B(pack,.036*i,-.122,.168);
    X(lamp,0,0,.001,.023,.029,.003,.001,gold,0,0,0,true);
    lamps.push(lamp)
  }
  const pin=(o,s,a,y,z,r)=>{
    C(o,a*s,y,z,r,r,.014,ink,'x');C(o,(a+.008)*s,y,z,r*.68,r*.68,.014,steel,'x');
    X(o,s*(a+.016),y,z,.003,r,.008,.001,marine,.51);
  };
  for(const a of arms){
   const {arm,elbow,hand,s}=a;
   arm.position.set(s*.224,.342,0);elbow.position.y=-.231;hand.position.y=-.197;
   E(arm,0,-.023,0,.087,.092,.097,suit,0,0,0,false,20);
   C(arm,0,-.126,0,.083,.072,.143,suit);
   C(arm,0,-.148,0,.082,.079,.039,cream);
   C(arm,0,-.185,0,.079,.076,.033,gold);
   C(arm,s*.079,-.057,0,.058,.058,.026,marine,'x',false,18);
   C(arm,s*.091,-.057,0,.047,.047,.009,cream,'x',false,18);
   C(arm,s*.097,-.057,0,.041,.041,.008,suit,'x',false,20);
   X(arm,s*.102,-.057,0,.01,.058,.018,.004,cream);X(arm,s*.102,-.057,0,.01,.018,.058,.004,cream);
   E(elbow,0,0,0,.067,.065,.065,marine);
   pin(elbow,s,.063,0,0,.034);
   C(elbow,0,-.086,0,.069,.059,.124,cream);
   C(elbow,0,-.155,0,.077,.072,.073,marine);
   C(elbow,0,-.135,0,.08,.08,.021,gold);
   X(elbow,0,-.15,-.073,.092,.062,.028,.013,ink);
   X(elbow,0,-.151,-.088,.056,.026,.009,.004,mint,0,0,0,true);
   E(elbow,0,-.195,0,.051,.046,.055,ink);
   const glove=a.glove=B(hand);
   X(glove,0,-.036,.026,.141,.1,.09,.042,marine);
   X(glove,0,-.041,.069,.103,.063,.028,.012,ink);
   X(glove,0,-.041,.084,.049,.017,.008,.004,gold);
   const curl=a.curl=B(glove,0,-.073,.034),tips=a.tips=B(curl,0,-.072,0);
   for(let j=-1.5;j<=1.5;j++){
     X(curl,j*.037,-.031,0,.037,.091-.012*(abs(j)-.5),.051,.018,marine);
     E(tips,j*.037,-.021+.008*(abs(j)-.5),0,.02,.039,.027,ink);
   }
   const thumb=a.thumb=B(glove,s*.06,-.024,.01);
   E(thumb,s*.008,-.036,0,.03,.057,.031,marine)
  }
  for(const {s,hip,knee,foot} of legs){
   hip.position.set(s*.093,-.017,.002);knee.position.y=-.269;foot.position.y=-.234;
   E(hip,0,-.051,0,.091,.116,.093,suit);
   C(hip,0,-.139,0,.092,.073,.174,suit);
   C(hip,0,-.115,0,.098,.095,.047,marine);
   X(hip,s*.078,-.129,0,.064,.126,.14,.018,marine);
   X(hip,s*.107,-.096,0,.028,.05,.142,.01,cream);
   C(hip,s*.121,-.109,0,.011,.011,.011,gold,'x');
   E(knee,0,0,0,.077,.072,.072,ink);
   pin(knee,s,.073,0,0,.036);
   X(knee,0,-.006,-.06,.125,.129,.073,.033,cream);
   X(knee,0,-.009,-.091,.078,.029,.016,.006,marine);
   C(knee,0,-.15,.006,.082,.068,.187,marine);
   C(knee,0,-.074,.006,.092,.087,.045,ink);
   C(knee,0,-.083,.006,.093,.092,.022,gold);
   X(knee,0,-.16,-.052,.121,.127,.046,.021,cream);
   X(knee,0,-.147,-.076,.103,.02,.012,.005,flame);
   X(foot,0,-.084,-.041,.191,.066,.294,.028,ink);
   X(foot,0,-.052,-.04,.188,.042,.293,.019,gold);
   X(foot,0,-.019,-.038,.176,.116,.271,.045,marine);
   X(foot,0,-.025,-.125,.172,.091,.12,.039,ink);
   X(foot,0,.037,-.071,.134,.045,.052,.016,cream,.32);
   X(foot,0,-.008,.076,.145,.062,.054,.018,suit);
   for(let j=0;j<5;j++)X(foot,0,-.119,-.134+.047*j,.145,.006,.021,.003,marine);
   C(foot,0,-.12,-.043,.034,.034,.008,ink,'y');
   C(foot,0,-.124,-.043,.019,.019,.006,steel,'y');
  }
  activeDye=null;finish(root);dyeKit(root,suit);
  // The longer shins and narrower hip axle change contact height. Fit a boot
  // to the deck with a small flight interval when both knees tuck in.
  const p=new T.Vector3(),q=new T.Quaternion();
  const sole=(a)=>{
    const {hip,knee,foot}=a;
    q.copy(hip.quaternion);
    let y=hip.position.y+p.copy(knee.position).applyQuaternion(q).y;
    q.multiply(knee.quaternion);y+=p.copy(foot.position).applyQuaternion(q).y;
    q.multiply(foot.quaternion);
    let lowest=Infinity;
    for(const x of [-.067,.067])for(const z of [-.16,.078])lowest=min(lowest,y+p.set(x,-.089,z).applyQuaternion(q).y-.028);
    return lowest
  };
  const toe=new T.Euler();
  // A rescue pilot often sees the next landing place before she finishes the
  // current manoeuvre. Eye, head, jacket, then the loose tail follow that line.
  function cues(i,u){
   const h=(a,b,c,f)=>smooth((u-a)/(b-a))*(1-smooth((u-c)/(f-c)));
   const pulse=(peak,w)=>smooth(1-abs(u-peak)/w);
   const quiet=i===0,hello=i===6,cheer=i===7,show=i===9;
   const tau=2*PI,breath=sin(tau*u*(quiet?4:1)),rock=sin(tau*u*(quiet?2:1));
   const listen=quiet?h(.047,.105,.298,.344):0,copy=quiet?pulse(.253,.02)+.62*pulse(.29,.019):0;
   const track=quiet?h(.372,.459,.576,.64):0,lean=quiet?h(.683,.754,.848,.928):0;
   const glance=quiet?h(.011,.042,.132,.179)-h(.156,.194,.301,.365)+.87*track-.63*lean:0;
   const spot=hello?h(.012,.08,.44,.64):0,wave=hello?h(.128,.281,.682,.91):0;
   const fan=wave*sin(tau*(u-.255)*5),flick=wave*sin(tau*(u-.283)*5);
   const swing=cheer?h(.181,.291,.414,.609):0;
   const spring=cheer?h(.026,.158,.169,.225)+.75*h(.394,.471,.485,.635):0;
   const towards=cheer?h(.495,.609,.758,.927):0;
   const flight=sat((u-.21)/.253),jump=cheer?4*flight*(1-flight):0;
   for(let k=0;k<3;k++){
     const delay=k*.009;
     lamps[k].visible=quiet&&(pulse(.026+delay,.012)>.15||pulse(.082+delay,.012)>.15||copy>.38);
   }
   const spread=cheer?h(.186,.314,.566,.823):show?h(.143,.315,.752,.922):0;
   const glide=show?h(.018,.21,.793,.967):0,bank=show?h(.099,.264,.325,.482)-.91*h(.345,.47,.63,.764)+.6*h(.658,.787,.795,.909):0;
   const turn=show?tau*smooth((u-.377)/.323):0;
   const win=cheer?h(.2,.304,.424,.608):0;
   const wince=cheer?h(.093,.135,.178,.222)+h(.32,.361,.408,.449):0;
   const wink=hello?h(.304,.333,.449,.486):cheer?h(.613,.649,.74,.796):0;
   const blink=quiet?max(pulse(.174,.009),pulse(.338,.008),pulse(.608,.009),pulse(.896,.01)):show?h(.387,.414,.47,.492):0;
   const aim=quiet?h(.026,.067,.136,.194)-h(.161,.221,.295,.355)+track-.73*lean:0;
   yell.visible=(hello&&u>.217&&u<.49)||(cheer&&u>.233&&u<.564)||(quiet&&(u>.242&&u<.264||u>.28&&u<.298))||(show&&u>.367&&u<.714);
   smileArt.visible=!yell.visible;
   const targetX=glance*.009+.01*spot+.006*bank;
   const targetY=.007*track-.005*lean+.003*spot+.004*win;
   const brow=.012*listen+.006*track+.008*spot+.005*glide+.01*win-.005*spring;
   for(const {s,open,shut,iris,arch} of painted){
     const closed=blink>.45||wince>.5||(s===-1&&wink>.45);
     shut.visible=closed;open.visible=!closed;
     iris.rotation.y=targetX*4;
     iris.rotation.x=-targetY*4;
     const lift=brow+.009*wink*s-.005*copy+(s===-1?.005*track:0);
     arch.position.set(0,lift,-.24*lift);
   }
   // Put her weight over the support boot. During the spin the planted
   // boot's contact is the centre of the turn, not the pelvis.
   const dx=.019+.014*rock+.044*listen-.067*track-.063*wave-.035*lean-.115*glide-.07*towards;
   const support=-.152;
   const x=support+(dx-support)*cos(turn)-.042*sin(turn),z=.042-(dx-support)*sin(turn)-.042*cos(turn);
   pelvis.rotation.y=turn;
   const height=.622+.007*breath-.021*listen-.019*track-.033*lean-.029*spot+.015*wave-.121*spring+.014*towards-.025*glide;
   pelvis.position.set(x,height+.292*jump,z);
   for(const {s,hip,knee,foot} of legs){
     const free=s===1;
     const kick=free?.241*glide+.082*wave+.144*jump:.038*jump;
     const y=height-.017-.133-kick;
     const side=.152*s-dx-.093*s+(free?.117*glide:0);
     const back=-.042*s-.002+(free?.23*glide+.11*wave+.202*jump:-.111*jump);
     const l2=side*side+y*y+back*back;
     const b=-Math.acos(min(1,max(-1,(l2-.269**2-.234**2)/(2*.269*.234))));
     const a=Math.atan2(-.234*sin(b),.269+.234*cos(b))-Math.atan2(back,Math.hypot(side,y));
     hip.rotation.set(a,0,Math.atan2(side,y),'ZXY');knee.rotation.set(b,0,0);
     foot.quaternion.copy(hip.quaternion).multiply(knee.quaternion).invert().multiply(q.setFromEuler(toe.set(free?-.65*glide-.33*wave-.49*jump:-.081*jump,-s*.142,0)));
   }
   body.rotation.set(-.021+.025*breath-.129*listen-.142*track-.18*lean-.091*spot+.072*wave-.271*spring+.049*jump-.113*towards-.319*glide,
      .146+.173*aim+.181*spot-.296*wave-.33*spring+.38*win-.41*towards+.215*bank,
      -.021+.048*rock+.127*listen-.119*track-.154*lean-.215*wave+.042*fan+.194*win-.13*towards+.482*bank);
   head.rotation.set(.032+.024*breath-.094*listen-.16*copy+.46*track-.096*lean+.13*spot-.075*wave+.243*win+.131*towards+.21*glide,
      -.111+.394*aim+.219*spot-.295*wave-.091*towards-.389*bank,
      .059-.038*rock-.33*listen+.097*track+.255*lean+.205*spot+.109*wave+.134*wink-.308*win+.221*towards-.139*bank);
   // Stage the call, overhead runway signal, fist pump and wing balance
   // with separate elbow and wrist timing. No aiming overrides here.
   for(const {s,arm,elbow,hand,glove,curl,tips,thumb} of arms){
     const left=s===1;
     const radio=left?listen:0;
     const high=left?wave:0,tilt=left?fan:0,flicker=left?flick:0;
     const up=left?win:0;
     const ready=left?0:listen+wave;
     const horizontal=glide+(left?0:swing);
     const flat=max(.74*radio,high,glide,.7*track,.82*swing*(left?0:1),.38*lean);
     let ax=left?-.345:-.106,az=left?.58:.349,bx=left?.751:.526,bz=left?-.43:0;
     ax+=.065*breath-.185*ready-.367*spring+.124*track+.341*lean-.316*towards;
     az+=.037*rock+.19*ready+.108*spring+.285*track+.109*lean+.282*towards;
     bx+=.047*rock+.489*ready+.263*spring+.446*towards;
     bz+=-.25*ready;
     const air=max(high,up,horizontal);
     ax=mix(ax,.066+.144*high-.094*horizontal,air);
     az=mix(az,1.646+.126*bank*s+.521*high+.721*up+.143*tilt,air);
     bx=mix(bx,.142+.137*high,air);
     bz=mix(bz,.061+.545*high+.188*tilt+.164*up,air);
     const reach=.07*radio;
     arm.rotation.set(mix(ax,.019,radio),0,s*mix(az,1.831,radio),'ZXY');
     // Carry the glove with the earpiece while she turns to answer.
     elbow.rotation.set(mix(bx,.049+1.24*head.rotation.y,radio),0,s*mix(bz,1.698+.17*head.rotation.z,radio),'ZXY');
     hand.rotation.set(.07*glide,.15*high*s,s*(-.211*glide+.318*flicker+.154*tilt-.036*radio));
     glove.rotation.set(.062+reach,s*(1.62*(1-flat)+1.51*radio+1.45*glide),0);
     curl.rotation.x=1.44*(1-flat);tips.rotation.x=1.31*(1-flat);
     thumb.rotation.set(.84-.61*flat,s*.22,s*(-.64+flat*1.46),'ZXY')
   }
   pony.rotation.set(.103+.083*breath+.19*copy+.204*wave+.112*fan+.38*spring-.162*jump+.489*glide,
      -.259*glance+.223*wave+.124*rock+.484*bank-.186*win,.11*listen+.174*bank+.125*flick);
   return spread;
  }
  d.pose=function(...args){
   pelvis.rotation.set(0,0,0);pelvis.position.x=pelvis.position.z=0;
   base(...args);
   const {t,run,wave,shot,free,pride,air,climb,fall,crouch,phase,step,blink,mood,breath}=m;
   const {i=-1,u=0,inGame=false}=d.lab||{};
   const e=(a,b)=>smooth((u-a)/(b-a)),hold=(a,b,c,f)=>e(a,b)*(1-e(c,f));
   const gliding=i===8,fly=gliding?hold(.145,.292,.685,.835):0;
   const open=gliding?hold(.108,.252,.72,.864):0;
   const bank=fly*sin((u-.5)*PI*5.7),coil=gliding?hold(.013,.1,.108,.17)+hold(.803,.854,.863,.995):0;
   const moving=max(fly,open),idle=(1-run)*(air?0:1)*(1-wave)*(1-pride)*(1-moving)*(1-crouch);
   const stance=idle*(free?1:.33);
   const tuck=air?sat(climb):0;
   const drift=sin(t*2.5);
   // The arms tuck in during the sprint. A flare of the wrists precedes deployment.
   body.rotation.y=mix(body.rotation.y+.157*stance+.063*run*cos(phase),.072*bank,fly);
   body.rotation.z=mix(body.rotation.z-.045*stance-.047*run*sin(phase),0,fly);
   body.rotation.x=mix(body.rotation.x-.163*run-.11*coil,-.994+.031*bank,fly);
   head.rotation.y=mix(head.rotation.y-.119*stance-.043*run*cos(phase),-.23*bank,fly);
   head.rotation.z=mix(head.rotation.z+.038*stance+.026*wave,-.24*bank,fly);
   head.rotation.x=mix(head.rotation.x+.106*run+.043*coil,.872-.098*bank,fly);
   pelvis.rotation.z=.412*bank;
   for(const {s,hip,knee,foot} of legs){
      hip.rotation.x+=.047*stance*s+.088*run+.107*run*cos(phase+s*.12)*s+.125*tuck*s;
      hip.rotation.z+=s*(.039*stance+.039*run);
      knee.rotation.x-=.124*run;
      foot.rotation.x+=.042*run-.047*stance*s;
      hip.rotation.x+=.626*coil;knee.rotation.x-=1.23*coil;foot.rotation.x+=.609*coil;
      hip.rotation.x=mix(hip.rotation.x,-.836+s*(.193+.098*bank),fly);
      knee.rotation.x=mix(knee.rotation.x,-.335-s*.153,fly);
      foot.rotation.x=mix(foot.rotation.x,.193-.075*s,fly)
   }
   // Pelvis height is based on the shoe support point; keep the jump trajectory on the player root.
   let contact=.011-min(...legs.map(sole));
   // One stance window per leg, then a free ballistic phase rather than
   // forcing the rising foot to drag its toes back along the floor.
   const ramp=smooth((run-.43)/.57),stride=step*2%1;
   let bound=.581+.067*holdAt(stride,.22,.618,.64,.956);
   function holdAt(x,a,b,c,f){return smooth((x-a)/(b-a))*(1-smooth((x-c)/(f-c)))}
   const deck=contact+ramp*(.5*(bound-contact+Math.sqrt((bound-contact)**2+.00006)));
   let y=air?.65:deck+.153*max(0,1-((m.cycle-.63)/.27)**2)*(m.cue==='cheer');
   let lift=inGame?0:.69*sin(PI*sat((u-.127)/.723));
   pelvis.position.y=gliding?mix(y,.694,fly)+lift:y;
   for(const {s,arm,elbow,hand,glove,curl,tips,thumb} of arms){
      const grip=!free&&s===1,handOpen=s<0?wave:0,flat=max(handOpen,open*.87,pride*.62,fall*.35);
      if(!grip){
        // Counter the extra torso pitch. Keep the upper arm under the glider,
        // and let the forearm trail the shoulder as the hand changes direction.
        const pump=s*m.counter,follow=s*sin(phase+.1);
        arm.rotation.x+=run*(.495-.34*pump+.042*follow)-(s===1?.281:0)*stance-.51*coil;
        elbow.rotation.x+=run*(.235-.175*pump+.105*follow)+(s===1?.42:.095)*stance;
        arm.rotation.z+=s*((s===1?.13:.059)*stance-.105*run+.157*wave);
        elbow.rotation.z+=s*(-.325*(s===1?1:0)*stance+.126*run);
        arm.rotation.z=mix(arm.rotation.z,s*(1.328+.13*bank*s),moving);
        arm.rotation.x=mix(arm.rotation.x,-.173+.121*s*bank,fly);
        elbow.rotation.x=mix(elbow.rotation.x,.158,fly);
        elbow.rotation.z=mix(elbow.rotation.z,.106*s,fly);
        hand.rotation.x+=.207*moving;
        glove.rotation.set(.046+fly*.241,s*(1.685*(1-flat)+fly*1.21),0);
        glove.position.set(0,-.006,-.012);
      }else{
        arm.rotation.z-=.026;arm.rotation.x+=.078+.043*shot;
        glove.rotation.set(H,H,0);glove.position.set(.018,-.058,-.003);
      }
      curl.rotation.x=grip?1.36:1.44*(1-flat);tips.rotation.x=1.31*(1-flat);
      thumb.rotation.set(.84-.61*flat,s*.22,s*(-.64+flat*1.46),'ZXY')
   }
   J.reaim();
   for(const lamp of lamps)lamp.visible=false;
   smileArt.visible=true;yell.visible=false;
   for(const {s,open,shut,iris,arch} of painted){
     iris.rotation.set(0,0,0);arch.position.set(0,0,0);
     const closed=(blink>.57&&wave<.35)||s<0&&mood==='wink'||coil>.87;
     shut.visible=closed;open.visible=!closed
   }
   pony.rotation.set(.103+.089*breath+.185*run+.122*run*sin(phase*2-.31)+.079*fall+.121*wave+.254*fly,
     .12*drift+.232*run*sin(phase-.45)+.303*bank,.176*bank-.161*run*cos(phase));
   const prop=free&&(i===0||i===6||i===7||i===9)?cues(i,u):open;
   for(const {hinge,wing,outer,s} of wings){
      const open=prop;
      // Tip halves rotate back around the brass pivots as the spars telescope.
      const spread=smooth(open/.86),latch=smooth((open-.24)/.76);
      hinge.rotation.z=-s*(1-spread)*1.361;
      hinge.rotation.y=-s*.111*open;
      wing.scale.set(.31+.69*spread,.201+.799*spread,.56+.44*open);
      hinge.position.z=.069+.065*open;
      outer.rotation.z=s*(1-latch)*2.872;
      outer.position.z=.105*(1-smooth((latch-.64)/.36));
   }
  };
  d.pose(0,0,false,0,-1);return root;
 };
})();

// AXLE  —  socket-built scarab. Stock gameplay input, independent stride and punch rig.
const newAxle71=(()=>{
'use strict';
const {bone,box,cyl,rod,ell,hoop,put,finish}=kit71;
const {sin,cos,max,min,sqrt,acos,atan2,PI}=Math,T=THREE,H=PI/2,tau=2*PI;
const sides=[-1,1],ink=0x091329,graphite=0x232c44,black=0x080e22,steel=0x677d9b,chrome=0xbddeec,navy=0x0b298a,blue=0x1748ea,sky=0x2a86ff,gold=0xffb707,amber=0xdb6407,yellow=0xffdf38,cyan=0x11efff,ice=0xbfffff;
const sat=v=>min(1,max(0,v)),mix=(a,b,p)=>a+(b-a)*p,smooth=v=>(v=sat(v))*v*(3-2*v);
function plate(g,s,c,z,t,b,p,ry=0,rx=0,lit=false,x=0,y=0){
 const shape=new T.Shape();
 for(let i=0;i<p.length;i+=2)shape[i?'lineTo':'moveTo'](s*p[i],p[i+1]);
 shape.closePath();
 const geo=new T.ExtrudeGeometry(shape,{depth:t,bevelEnabled:!!b,bevelSize:b,bevelThickness:b,bevelSegments:1,curveSegments:2,steps:1});
 geo.translate(0,0,-t/2);
 put(g,geo,c,x,y,z,rx,s*ry,0,lit)
}
// Coaxial bushing, sunk hex key and cross-slot.
function axle(g,x,y,z,s,R,paint=gold,axis='x',lit=false){
 function layer(o,r,h,c,n=12,on=false){
   cyl(g,x+(axis==='x'?o*s:0),y,z+(axis==='z'?o*s:0),r,r,h,c,axis,on,n)
 }
 layer(0,R,.033,ink,14);layer(.018,R*.80,.023,paint,8);
 layer(.032,R*.54,.007,graphite,12);
 for(let k=0;k<2;k++){
   let m=R*(k?.68:.21),n=R*(k?.21:.68);
   box(g,x+(axis==='x'?s*.037:0),y,z+(axis==='z'?s*.037:0),axis==='x'?.004:m,n,axis==='x'?m:.004,0,lit?cyan:black,0,0,0,lit)
 }
}
function ringPin(g,x,y,z,c,r,axis='x'){
 hoop(g,x,y,z,r*.77,r*.241,c,axis)
}
function helmet(head){
 const glints=[];
 // Split crown. Negative space below the prongs carries through into the face.
 box(head,0,.004,.017,.454,.385,.408,.112,graphite);
 box(head,0,.032,-.08,.485,.302,.294,.092,black);
 box(head,0,.107,.047,.46,.237,.363,.078,navy);
 plate(head,1,navy,-.157,.112,.02,[-.24,.074,-.233,.143,-.134,.205,.134,.205,.233,.143,.24,.074,.074,.111,0,.045,-.074,.111]);
 for(const s of sides){
  // Radial mask petals bevel back towards the ear.
  plate(head,s,blue,-.245,.06,.018,[.031,.05,.062,.174,.10,.211,.218,.165,.258,.08,.201,.094,.079,.035],-.29);
  plate(head,s,sky,-.294,.019,.003,[.084,.133,.126,.183,.198,.148,.126,.157],-.29);
  plate(head,s,black,-.263,.042,.012,[.017,.006,.24,.093,.232,-.026,.147,-.109,.063,-.095],-.31);
  const eye=bone(head,0,-.012,0);glints.push(eye);
  plate(eye,s,0x0480d1,-.293,.013,.004,[.036,.016,.216,.082,.197,.005,.113,-.043,.066,-.034],-.31,0,true);
  plate(eye,s,cyan,-.304,.006,.002,[.041,.012,.211,.077,.191,.008,.116,-.03,.075,-.024],-.31,0,true);
  plate(eye,s,ice,-.31,.003,.001,[.056,.01,.196,.061,.171,.023,.098,-.011],-.31,0,true);
  plate(eye,s,0xffffff,-.314,.002,0,[.149,.039,.196,.061,.171,.023,.145,.015],-.31,0,true);
  // Cheek flanges lock under a faceted respirator.
  plate(head,s,blue,-.247,.077,.014,[.112,-.091,.2,-.031,.245,.019,.246,-.076,.134,-.192,.063,-.172],-.334);
  plate(head,s,gold,-.301,.021,.005,[.115,-.108,.203,-.059,.181,-.093,.125,-.145],-.334);
  plate(head,s,navy,-.272,.036,.008,[.027,-.157,.117,-.099,.14,-.117,.088,-.204,.044,-.194],-.30);
  box(head,s*.22,.033,.037,.123,.278,.289,.057,blue,.18);
  axle(head,s*.275,-.022,-.015,s,.103,gold,'x',true);
  box(head,.163*s,.096,.141,.133,.209,.155,.042,blue,.26,0,.19*s);
  box(head,.122*s,.021,.209,.18,.267,.07,.032,blue,.2,.29*s);
  // Swept stabilizer blades.
  plate(head,s,navy,.105,.051,.012,[.223,.04,.24,.139,.324,.224,.315,.103,.264,-.019],-.26);
  plate(head,s,gold,.14,.026,.006,[.241,.065,.301,.177,.294,.116,.249,.017],-.26);
  for(let j=0;j<3;j++)box(head,s*.124,.085-j*.046,.259-.007*j,.11,.021,.026,.007,j===0?cyan:navy,.17,.21*s,.20*s,j===0);
  // Top ridge flanks the central horn rail.
  box(head,.081*s,.198,.006,.109,.054,.291,.021,blue,-.042,0,-.2*s);
 }
 // A gold fork, shaped as a socket wrench. A hex bolt forms its eye.
 plate(head,1,amber,-.232,.127,.012,[-.05,.042,-.059,.224,-.127,.323,-.111,.412,-.052,.376,-.053,.331,0,.29,.053,.331,.052,.376,.111,.412,.127,.323,.059,.224,.05,.042,0,.0],0,-.13);
 plate(head,1,gold,-.301,.028,.009,[-.036,.053,-.045,.234,-.116,.333,-.106,.413,-.063,.381,-.06,.324,0,.28,.06,.324,.063,.381,.106,.413,.116,.333,.045,.234,.036,.053,0,.016],0,-.13);
 // Stepped metal inlay carries over the crest, legible from the chase camera.
 for(const s of sides){
  plate(head,s,0xffe86e,-.328,.008,.001,[.010,.244,.083,.329,.085,.38,.101,.39,.109,.335,.027,.241],0,-.13);
  plate(head,s,gold,-.154,.015,.003,[.009,.230,.067,.32,.063,.361,.102,.388,.114,.328,.033,.212],0,-.13);
 }
 axle(head,0,.155,-.341,-1,.055,yellow,'z',true);
 box(head,0,.217,-.102,.085,.07,.318,.024,amber,-.13);
 box(head,0,.245,-.038,.084,.045,.418,.014,gold,-.086);
 box(head,0,.244,.16,.083,.071,.118,.018,gold,.49);
 box(head,0,.128,.207,.075,.225,.078,.023,gold,.036);
 plate(head,1,graphite,-.264,.068,.013,[-.086,-.082,0,.012,.086,-.082,.054,-.181,-.054,-.181]);
 for(let j=0;j<3;j++){
  box(head,0,-.082-j*.033,-.313,.126-.017*j,.024,.012,.002,ink);
  box(head,0,-.080-j*.033,-.318,.112-.017*j,.011,.015,.004,j===2?cyan:chrome,0,0,0,j===2)
 }
 plate(head,1,sky,-.301,.017,.005,[0,.022,.038,-.055,0,-.037,-.038,-.055]);
 axle(head,0,-.04,.212,1,.086,steel,'z',true);
 return glints
}
function chassis(pelvis,body){
 const shells=[];
 box(pelvis,0,.012,0,.323,.123,.217,.041,graphite);
 box(pelvis,0,.017,-.085,.259,.103,.109,.024,navy);
 box(pelvis,0,.018,-.147,.114,.057,.03,.011,gold);
 box(pelvis,0,.017,-.165,.071,.023,.014,.004,ink);
 cyl(body,0,.127,0,.108,.098,.23,ink);
 for(let j=0;j<3;j++)cyl(body,0,.07+j*.046,0,.123+j*.008,.115+j*.007,.029,steel,'y',false,10);
 box(body,0,.295,0,.39,.242,.263,.058,graphite);
 box(body,0,.349,.003,.578,.103,.177,.033,ink);
 cyl(body,0,.439,.004,.103,.114,.137,ink);
 cyl(body,0,.431,.004,.127,.127,.035,gold);
 cyl(body,0,.476,.004,.108,.108,.017,steel);
 cyl(body,0,.493,.004,.103,.103,.013,cyan,'y',true);
 ell(body,0,.501,0,.091,.09,.091,steel);
 for(const s of sides){
  rod(body,[s*.09,.041,.02],[s*.193,.24,.006],.032,gold);
  rod(body,[s*.091,.042,-.081],[s*.138,.234,-.064],.016,chrome);
  plate(body,s,blue,-.141,.081,.015,[.021,.347,.213,.424,.256,.381,.208,.242,.109,.14,.032,.206],-.18);
  plate(body,s,navy,-.196,.025,.009,[.026,.292,.183,.259,.106,.16,.032,.192],-.18);
  plate(body,s,gold,-.199,.014,.006,[.064,.303,.214,.391,.202,.334,.089,.267],-.18);
  plate(body,s,sky,-.192,.024,.006,[.022,.355,.214,.424,.154,.377,.054,.327],-.18);
  const pod=bone(body,s*.04,.395,.122);shells.push(pod);
  // Wing cases. Bright yellow stripes remain legible from behind.
  plate(pod,s,navy,.05,.085,.021,[.004,-.003,.111,.039,.195,-.004,.147,-.216,.037,-.286,.004,-.167]);
  plate(pod,s,blue,.105,.037,.015,[.021,-.009,.106,.021,.165,-.017,.128,-.2,.046,-.252,.021,-.17]);
  plate(pod,s,gold,.132,.014,.005,[.022,-.13,.155,-.041,.147,-.092,.022,-.184]);
  plate(pod,s,sky,.137,.009,.002,[.023,-.016,.108,.009,.156,-.018,.13,-.022,.108,-.012,.028,-.035]);
  plate(pod,s,cyan,.135,.009,.001,[.034,-.065,.124,-.025,.11,-.059,.034,-.10],0,0,true);
  plate(pod,s,navy,.135,.01,.002,[.034,-.19,.131,-.12,.125,-.174,.082,-.175,.044,-.21]);
  axle(pod,s*.085,-.193,.135,1,.027,steel,'z',true)
 }
 // Segmented spine and integral chevron latch below the two shell hinges.
 box(pelvis,0,.012,.103,.211,.082,.041,.016,navy);
 for(let j=0;j<3;j++)box(body,0,.217+.033*j,.148,.072-j*.009,.015,.036,.005,j===2?cyan:steel,0,0,0,j===2);
 for(const s of sides)plate(pelvis,s,gold,.128,.012,.002,[0,.018,.075,.04,.063,.012,0,-.014]);
 cyl(body,0,.263,-.17,.123,.116,.114,ink,'z',false,10);
 hoop(body,0,.263,-.227,.09,.023,gold);
 const turbine=bone(body,0,.263,-.236);
 for(let j=0;j<6;j++){
  const t=tau*j/6;
  // Six swept vanes rotate around the fixed axle.
  const v=[.036,-.004,.065,-.020,.071,.002,.06,.027,.052,.008,.038,.007];
  for(let a=0;a<v.length;a+=2){
    const x=v[a],y=v[a+1];
    v[a]=x*cos(t)-y*sin(t);v[a+1]=x*sin(t)+y*cos(t)
  }
  plate(turbine,1,cyan,0,.009,.001,v,0,0,true)
 }
 cyl(body,0,.263,-.243,.035,.035,.023,chrome,'z',false,6);
 cyl(body,0,.263,-.256,.026,.026,.013,sky,'z',true,6);
 cyl(body,0,.263,-.264,.019,.019,.010,ice,'z',true,6);
 axle(body,0,.351,.214,1,.076,gold,'z',true);
 return {shells,turbine}
}
function legKit({hip,knee,foot,s}){
 hip.position.set(s*.148,-.012,.003);knee.position.y=-.226;foot.position.y=-.224;
 ell(hip,0,0,0,.078,.078,.078,steel);
 // Open lattice, reinforced by a through-axle.
 for(const z of [-1,1]){
  box(hip,0,-.103,.054*z,.108,.17,.042,.018,graphite);
  box(hip,.042*s,-.112,.057*z,.036,.124,.033,.011,z>0?steel:gold)
 }
 ringPin(hip,0,-.113,0,graphite,.05);
 cyl(hip,0,-.198,0,.073,.078,.138,navy,'x');
 axle(knee,.072*s,0,0,s,.058);
 box(knee,0,0,-.046,.133,.129,.106,.038,gold,.143);
 box(knee,0,-.003,-.101,.084,.029,.02,.006,ink);
 cyl(knee,0,-.122,.01,.086,.066,.177,graphite);
 cyl(knee,0,-.176,.01,.093,.093,.028,navy,'y',false,10);
 cyl(knee,0,-.199,.01,.085,.085,.019,gold,'y',false,10);
 box(knee,0,-.13,.074,.079,.105,.038,.011,blue);
 for(const j of [-1,1])box(knee,0,-.128+.023*j,.094,.053,.012,.016,.004,j===-1?ink:cyan,0,0,0,j===1);
 box(knee,0,-.121,-.017,.168,.138,.154,.034,blue);
 box(knee,0,-.121,-.09,.065,.127,.024,.009,sky);
 for(const j of [-1,1])rod(knee,[j*.047,-.03,.063],[j*.047,-.193,.063],.016,chrome);
 axle(knee,.077*s,-.117,.01,s,.044,steel);
 ell(knee,0,-.221,0,.067,.067,.067,steel);
 box(foot,0,-.079,-.041,.236,.065,.356,.022,ink);
 box(foot,0,-.037,-.046,.207,.094,.31,.032,navy);
 box(foot,0,-.024,-.128,.212,.087,.18,.027,blue,-.206);
 box(foot,0,-.045,-.204,.174,.036,.041,.011,gold);
 axle(foot,s*.088,-.02,.015,s,.059,steel);
 for(const j of [-1,1])box(foot,.059*j,-.069,-.227,.04,.074,.032,.01,graphite);
 box(foot,0,-.032,.107,.15,.071,.05,.013,blue);
 box(foot,0,-.023,.136,.094,.024,.011,.004,cyan,0,0,0,true);
 for(let j=-2;j<=2;j++)box(foot,0,-.11,j*.061-.036,.187,.012,.03,.005,steel);
}
function handKit(hand,s){
 const palm=bone(hand),digits=[],thumb=bone(palm,s*.079,-.016,.018);
 box(palm,0,-.052,.028,.183,.129,.113,.031,ink);
 box(palm,0,-.044,.077,.152,.099,.049,.02,blue);
 box(palm,0,-.044,.102,.078,.026,.009,.003,cyan,0,0,0,true);
 box(thumb,0,-.04,0,.057,.107,.065,.019,graphite);
 box(thumb,0,-.084,-.008,.057,.052,.069,.014,gold);
 for(const j of [-1,0,1]){
  const digit=bone(palm,j*.061,-.089,.036),tip=bone(digit,0,-.074,0);
  box(digit,0,-.028,.002,.063,.094,.072,.016,steel);
  box(digit,0,-.019,.032,.057,.06,.019,.006,gold);
  box(tip,0,-.021,0,.059,.084,.056,.012,graphite);
  digits.push({digit,tip,j})
 }
 return (f,armed)=>{
   palm.rotation.set(armed?H:.09*f,armed?H:s*1.55*f,0);
   palm.position.set(armed?.014:0,armed?-.055:-.009,armed?-.004:0);
   palm.scale.set(armed?.69:1,1,1);
   thumb.rotation.set(.33+f*.63,s*f*.32,s*(.78-1.61*f),'ZXY');
   for(const {digit,tip,j} of digits){digit.rotation.set(f*1.401,0,j*(1-f)*.27);tip.rotation.x=f*1.36}
 }
}
function armKit({arm,elbow,hand,s}){
 arm.position.set(s*.303,.353,.004);elbow.position.y=-.272;hand.position.y=-.278;
 ell(arm,0,0,0,.103,.103,.103,steel);
 const pod=bone(arm);
 box(pod,0,.001,0,.226,.167,.266,.058,navy);
 box(pod,.006*s,.039,-.011,.249,.155,.303,.046,blue);
 box(pod,.006*s,.098,-.01,.172,.057,.291,.022,gold);
 box(pod,.008*s,.087,-.15,.111,.02,.015,.005,navy);
 box(pod,.008*s,.074,.144,.132,.023,.015,.005,gold);
 for(let j of [-1,1]){
   box(pod,.03*j,.127,-.043,.029,.007,.097,.003,graphite,0,s*.27);
 }
 axle(pod,s*.121,.023,-.018,s,.078,gold,'x',true);
 for(const j of [-1,1])box(pod,.008*s,.036,.139*j,.121,.039,.026,.011,sky);
 for(const k of [-1,1]){
  box(arm,0,-.163,k*.058,.113,.212,.043,.015,graphite);
  box(arm,0,-.162,k*.08,.065,.117,.014,.006,k===1?gold:blue)
 }
 ringPin(arm,0,-.167,0,steel,.053);
 ell(elbow,0,0,0,.082,.082,.082,ink);
 axle(elbow,.071*s,-.009,0,s,.061,steel);
 const piston=bone(elbow,0,-.064,0),vault=bone(elbow,0,-.143,0);
 cyl(piston,0,-.062,0,.049,.049,.14,chrome);
 cyl(piston,0,-.03,0,.058,.058,.076,steel);
 for(let j=0;j<4;j++)cyl(piston,0,-.008-.014*j,0,.06,.06,.007,j===3?cyan:ink,'y',j===3,10);
 for(const j of [-1,1])cyl(piston,0,-.062,.071*j,.018,.018,.135,gold);
 // Three sliding segments expand the right forearm in the power strike.
 cyl(vault,0,0,0,.102,.12,.179,navy,'y',false,8);
 box(vault,s*.066,0,.006,.128,.191,.181,.03,blue);
 box(vault,s*.111,.002,.006,.06,.135,.11,.02,navy);
 for(let j=-1;j<=1;j++)box(vault,.141*s,.003+j*.035,.005,.014,.02,.074,.005,j===1?yellow:cyan,0,0,0,true);
 for(let j of [-1,1]){
   box(vault,0,.01,j*.097,.119,.152,.04,.012,blue);
   // A molded arrow keeps the gauntlet readable in a side-on strike.
   plate(vault,1,sky,j*.12,.012,.003,[-.042,.041,0,.011,.042,.041,.042,.002,0,-.028,-.042,.002]);
 }
 cyl(vault,0,-.087,0,.136,.14,.047,gold,'y',false,12);
 cyl(vault,0,-.114,0,.117,.103,.028,graphite,'y',false,10);
 ell(hand,0,0,0,.075,.075,.075,steel);
 const fist=handKit(hand,s);
 // A flush rotating contact closes over the wrist gasket as the piston charges.
 const live=s===1?bone(vault,0,-.102,0):null;
 if(live){
   cyl(live,0,0,0,.142,.141,.013,cyan,'y',true,12);
   for(let j=0;j<4;j++){
      const a=j*H;
      box(live,.14*cos(a),0,-.14*sin(a),.008,.019,.044,0,ink,0,a)
   }
 }
 const collar=bone(elbow,0,-.104,0);
 cyl(collar,0,0,0,.078,.078,.058,graphite,'y',false,8);
 cyl(collar,0,-.004,0,.083,.083,.027,cyan,'y',true,8);
 cyl(collar,0,-.034,0,.074,.074,.024,steel,'y',false,8);
 return {pod,piston,vault,fist,collar,live}
}
return ()=>{
 const root=commonRig71(4,0),d=root.userData,stock=d.pose,J=d.joints;
 const {pelvis,body,head,legs,arms,motion:m}=J;
  activeDye={tint:blue,map:{}};
  head.position.set(0,.704,-.024);
 const gaze=helmet(head),{shells,turbine}=chassis(pelvis,body);
 legs.forEach(legKit);
 const gloves=arms.map(armKit);
 const rings=[0,1].map(j=>{
   const r=bone(root);r.name="Impact rays";
   hoop(r,0,0,0,1,j?.023:.049,j?ice:cyan,'z',true);
   if(j===0)for(let k=0;k<8;k++){
     let a=tau*k/8;
     rod(r,[1.09*cos(a),1.09*sin(a),0],[1.45*cos(a),1.45*sin(a),0],.052,yellow,.001,true)
   }
   return r
 });
 activeDye=null;finish(root);dyeKit(root,blue);
 for(const r of rings){r.children[0].material=r.children[0].material.clone();r.children[0].material.transparent=true;r.children[0].material.depthWrite=false}
 // Servo choreography is a pure function of clip time. The same gestures can
 // play on a turntable, in the room or under frame-by-frame inspection.
 const fore=new T.Quaternion(),angle=new T.Euler(),sole=new T.Quaternion();
 function character(i,u){
   const rise=(a,b)=>smooth((u-a)/(b-a));
   const pulse=(a,b,c,d)=>rise(a,b)*(1-rise(c,d));
   const beat=x=>pulse(x-.008,x,x+.003,x+.015);
   const scan=i===0,bump=i===6,win=i===7,sleep=i===9;
   const breath=sin(tau*u*(scan?4:1));
   const lock=scan?pulse(.036,.064,.185,.211):0;
   const sweep=scan?pulse(.204,.24,.339,.394):0;
   const track=scan?pulse(.069,.138,.175,.223)-pulse(.237,.284,.347,.421):0;
   const test=scan?pulse(.456,.546,.724,.816):0;
   const inspect=scan?pulse(.417,.485,.746,.821):0;
   const ratchet=scan?pulse(.551,.564,.587,.616)+pulse(.636,.649,.674,.711):0;
   const skyward=scan?pulse(.861,.882,.931,.974):0;
   const nod=bump?pulse(.021,.096,.122,.213)+pulse(.47,.52,.537,.622):0;
   const wind=bump?pulse(.087,.212,.232,.379):0;
   const offer=bump?pulse(.226,.403,.72,.89):0;
   const tap=bump?pulse(.49,.527,.538,.607):0;
   const wink=bump?pulse(.487,.536,.615,.69):0;
   const open=win?pulse(.026,.146,.168,.243)+.43*pulse(.263,.331,.342,.413):0;
   const meet=win?pulse(.16,.249,.264,.334)+pulse(.339,.418,.438,.55):0;
   const clang=win?pulse(.225,.249,.26,.31)+pulse(.394,.418,.443,.506):0;
   const launch=win?pulse(.431,.525,.539,.637):0;
   const flex=win?pulse(.507,.662,.862,.976):0;
   const surge=win?pulse(.629,.668,.68,.747)+.82*pulse(.763,.788,.802,.844):0;
   const drowse=sleep?.33*pulse(.018,.129,.141,.205)+.69*pulse(.192,.316,.357,.408):0;
   const slump=sleep?pulse(.33,.482,.699,.756):0;
   const doze=sleep?pulse(.412,.507,.68,.721):0;
   const twitch=sleep?pulse(.552,.567,.578,.611):0;
   const start=sleep?pulse(.695,.752,.768,.843):0;
   const recoil=sleep?pulse(.761,.81,.823,.897):0;
   const embarrassed=sleep?pulse(.81,.86,.899,.986):0;
   const dip=.014*test+.045*nod+.022*offer+.04*clang+.115*launch+.018*open+.036*drowse+.103*slump-.009*start+.057*recoil;
   const shift=.042*track+.027*inspect-.045*offer+.032*wind+.052*slump+.014*flex;
   const floor=.541+.006*breath-dip+.008*flex;
   pelvis.position.set(shift,floor,0);
   for(const {s,hip,knee,foot} of legs){
     // Keep both soles at their original anchors while the hips shift.
     const y=floor-.129,x=.047*s-shift,z=.064*s,hyp=sqrt(x*x+y*y),l=min(.45,sqrt(z*z+hyp*hyp));
     const h=acos(min(1,(l*l+.226**2-.224**2)/(.452*l)))-atan2(z,hyp);
     const k=-acos(min(1,max(-1,(l*l-.226**2-.224**2)/(2*.226*.224))));
     hip.rotation.set(h,0,atan2(x,y),'ZXY');knee.rotation.set(k,0,0);
     foot.quaternion.copy(hip.quaternion).multiply(knee.quaternion).invert().multiply(sole.setFromEuler(angle.set(0,-s*.157,0)));
   }
   const yaw=.158-.32*track-.242*test-.164*wind+.272*offer-.158*(open+meet+flex+launch)+.139*embarrassed;
   body.rotation.set(-.077+.019*breath-.044*track-.126*inspect-.234*nod+.105*wind-.113*offer+.057*tap+.205*open-.112*meet-.208*launch+.17*flex-.134*drowse-.342*slump+.235*start-.124*recoil,
      yaw,-.038*track+.032*test-.057*offer+.046*flex-.126*slump+.037*recoil,'YXZ');
   head.rotation.set(.078+.013*breath+.081*lock-.156*sweep-.267*inspect+.044*ratchet+.34*skyward-.125*nod-.104*wind+.088*offer-.15*meet-.09*launch+.095*surge-.31*drowse-.187*slump+.087*twitch+.12*start-.16*recoil,
      -yaw*.88-.86*lock+.76*sweep-.57*inspect+.473*skyward+.095*offer+.17*flex+.235*slump-.07*start+.509*embarrassed,
      -.051*lock+.086*sweep+.133*inspect-.117*skyward+.13*wind-.15*wink+.052*flex-.125*slump+.032*twitch+.161*embarrassed);
   let spin=scan?u+.5*rise(.55,.638)+.5*rise(.64,.76):bump?u:win?rise(.036,.244)+rise(.267,.415)+2*rise(.498,.937):.5*rise(0,.44)+1.5*rise(.693,.934);
   turbine.rotation.z=-tau*spin;
   turbine.position.z=-.236-.008*(ratchet+offer+clang+flex);
   for(let j=0;j<2;j++){
     const {arm,elbow,hand,s}=arms[j],{pod,piston,vault,fist,collar,live}=gloves[j],right=s===1;
     const watch=right?inspect:0,service=right?test:0,extend=right?offer:0;
     const blink=scan?max(beat(.033),beat(.353),beat(.751),beat(.84)):bump?pulse(.047,.083,.106,.17):0;
     const shade=max(blink*.89,wink*(right?.98:.12),.38*sweep,.25*lock,.22*inspect,.49*clang,.3*launch,.81*drowse,.97*doze,.47*recoil);
     gaze[j].scale.y=1-shade;
     gaze[j].rotation.z=s*.304*shade;
     gaze[j].position.y=-.012-.0395*shade;
     const shell=.113+.04*breath+.097*(right?lock:sweep)+.307*watch+.22*ratchet+.228*extend+.355*open+.174*clang+.67*flex+.15*surge+.28*start-.176*slump+.091*twitch;
     shells[j].rotation.set(.24*shell+.16*flex,-s*.21*shell,s*shell);
     const spread=.338+.036*breath+.049*track*s+.173*watch+.102*wind-.127*extend+.238*offer*(1-extend)+.896*open-.122*meet+.112*launch+1.19*flex+.045*surge+.107*slump+.837*start-.03*recoil;
     const pitch=-.378+.138*s+.028*breath+.305*service-.257*wind+.566*extend-.315*offer*(1-extend)+.595*open+.955*meet-.195*launch+.523*flex+.443*slump+.544*start-.234*recoil;
     const foreX=.33+.285*s+.051*breath+.078*track*s+.047*test+.16*nod-.115*drowse+.26*slump+.036*twitch+.46*recoil;
     arm.rotation.set(pitch,0,s*spread,'ZXY');
     // Forearm is oriented in chest space so its telescoping axis reads clearly.
     let tip=mix(foreX,1.815+.125*ratchet,service);
     tip=mix(tip,right?1.125:.24,wind);
     tip=mix(tip,right?1.966-.09*tap:.347,offer);
     tip=mix(tip,1.07,open);
     tip=mix(tip,1.94,meet);
     tip=mix(tip,.26,launch);
     tip=mix(tip,2.937+.117*surge,flex);
     tip=mix(tip,1.714,start);
     const cross=.207-.04*breath-.047*track*s-.747*service-.553*extend+.532*open-.917*meet-.45*flex+.447*start+.081*slump;
     fore.setFromEuler(angle.set(tip,0,s*cross,'XYZ'));
     elbow.quaternion.copy(arm.quaternion).invert().multiply(fore);
     hand.rotation.set(.068*ratchet*service,0,-s*(.18*service+.093*flex));
     pod.rotation.z=-arm.rotation.z*.675;
     pod.rotation.x=-arm.rotation.x*.72;
     pod.position.x=s*(.004+.034*flex+.016*open+.012*offer);
     const power=right?.285*ratchet+.19*extend+.17*flex:.12*flex;
     const stroke=(.04596+.00408*rise(.28,.374))*meet+.081*service+.073*service*ratchet+.141*extend-.074*tap*extend+.066*flex+.028*surge+.038*start;
     if(live){
       const level=max(service,extend,flex,start);
       live.visible=level>.11;
       live.position.y=-.105+.016*level;
       live.rotation.y=tau*(.25*service+.25*extend+.25*flex);
       live.scale.y=.1+level;
     }
     piston.scale.y=1+stroke/.124;collar.position.y=-.104-stroke*.46;
     vault.position.y=-.143-stroke;hand.position.y=-.278-stroke;
     vault.scale.set(1+.36*power,1+.1*power,1+.36*power);hand.scale.setScalar(1+.41*power);
     fist(1-.51*service*(1-ratchet)-.31*slump-.94*start,false);
   }
   for(const r of rings)r.visible=false;
 }
 // Work in local coordinates so foot planting survives the bedroom's turns.
 d.pose=(...args)=>{
   stock(...args);
   const lab=d.lab;
   if(m.free&&lab&&(lab.i===0||lab.i===6||lab.i===7||lab.i===9)){
     character(lab.i,lab.u);return
   }
   const {phase,t,free,run,air,blink,pride,breathe,crouch,peep,brace23}=m;
   const wave=d.lab?.i===8?0:m.wave;
   const u=d.lab?.i===8?d.lab.u:0;
   const ease=(a,b)=>smooth((u-a)/(b-a)),hold=(a,b,c,e)=>ease(a,b)*(1-ease(c,e));
   const prep=hold(.027,.214,.345,.466),drive=hold(.327,.462,.592,.853);
   const slide=hold(.387,.485,.547,.716),load=hold(.069,.261,.554,.781);
   const recoil=sin((u-.482)*48)*hold(.468,.508,.55,.703);
   const labJump=d.lab?.i===3&&!d.lab.inGame;
   const launch=labJump?smooth((d.lab.u-.156)/.073)*(1-smooth((d.lab.u-.716)/.074)):1;
   const airborne=air?launch:0;
   const idle=(1-run)*(1-airborne)*(1-wave)*(1-pride);
   const pogo=d.lab?.i===7?max(0,1-((t-.637)/.265)**2):0;
   const settle=sin(phase)*run;
   // Heavy powered stride with a short double-support phase.
   const sw=cos(phase),stride=sin(phase);
   const reach=.238*run;
   const gait=s=>.064*s*(1-run)+s*reach*sw;
   const legHeight=sqrt(.448**2-(reach*sw)**2-.047**2);
   let floor=.546-.066*crouch-.067*prep-.042*drive+.006*idle*breathe;
   floor=mix(floor,.129+legHeight+.027*stride*stride,run);
   pelvis.position.set(0,floor+.086*pogo,0);
   for(const {s,hip,knee,foot} of legs){
    if(airborne===1)continue;
    const liftPose=airborne?[hip,knee,foot].map(j=>j.quaternion.clone()):null;
    let back=s*stride;
    const swing=max(0,back)*run;
    let dy=floor-.012-.117-.18*swing;
    const dz=gait(s),dx=.047*s;
    let len=min(.45,sqrt(dy*dy+dx*dx+dz*dz));
    let h=acos(min(1,(len*len+.226**2-.224**2)/(.452*len)))-atan2(dz,sqrt(dy*dy+dx*dx));
    let k=-acos(min(1,max(-1,(len*len-.226**2-.224**2)/(2*.226*.224))));
    const f=atan2(dx,dy);
    hip.rotation.set(h,0,f,'ZXY');knee.rotation.set(k,0,0);
    foot.quaternion.copy(hip.quaternion).multiply(knee.quaternion).invert().multiply(new T.Quaternion().setFromEuler(new T.Euler(-.47*swing,-s*.157,0)));
    if(liftPose)[hip,knee,foot].forEach((j,k)=>j.quaternion.slerp(liftPose[k],airborne));
   }
   body.rotation.order='YXZ';
   if(d.lab?.i===8){
    body.rotation.set(.01,0,0);head.rotation.set(.01,0,0);
    for(const {arm,elbow,hand} of arms){arm.rotation.set(0,0,0);elbow.rotation.set(0,0,0);hand.rotation.set(0,0,0)}
   }
   if(air&&labJump){
      body.rotation.x=mix(.008+.036*cos(t*PI)-.215*crouch,body.rotation.x,launch);
      body.rotation.z=mix(.029*breathe,body.rotation.z,launch);
      head.rotation.x=mix(.019+.038*breathe-.066*crouch,head.rotation.x,launch);
      head.rotation.z=mix(-.085*cos(t*PI),head.rotation.z,launch)
   }
   body.rotation.x+=-.077-.053*run+.168*prep-.21*drive-.05*recoil+.012*breathe;
   body.rotation.y=.158*idle+.273*sw*run-.86*prep+.66*drive+.13*brace23+.02*recoil;
   body.rotation.z+=.051*settle-.05*prep-.096*drive;
   head.rotation.x+=.06-.106*prep+.204*drive-.037*recoil;
   head.rotation.y=-.81*body.rotation.y+.15*peep*(1-load)+.074*sin(t*2.41)*idle*(1-load);
   head.rotation.z=head.rotation.z*.44+.05*wave+.05*recoil;
   // The vanes wind forward through impact and coast to a stop.
   turbine.rotation.z=-.77*t-tau*(.24*ease(.054,.341)+.76*ease(.303,.867));
   turbine.position.z=-.236-.01*load;
   for(let j=0;j<2;j++){
    let {s,arm,elbow,hand}=arms[j],armed=!free&&s===1;
    const {pod,piston,vault,fist,collar,live}=gloves[j];
    // Optical shutters track the rake of the mask. One deliberate wink in the greeting.
    const wink=s===1&&m.cue==='wave'?smooth((t-.96)/.107)*(1-smooth((t-1.22)/.16)):0;
    const shut=max((m.cue==='wave'||u)?0:blink||0,wink);
    const narrow=max(.85*shut,.22*load,.065*(m.shot||0));
    gaze[j].scale.y=1-narrow;
    gaze[j].rotation.z=s*.304*narrow;
    gaze[j].position.y=-.012-.0395*narrow;
    const guard=s===-1?1:0;
    const keep=max(wave*guard,pride,airborne);
    if(!armed){
      // Let the resting offset fade out. A short shoulder drive and a delayed
      // elbow keep both heavy gauntlets below the shoulder on recovery.
      const powerStep=s*sw,lag=s*stride;
      arm.rotation.x=mix(mix(-.38+.132*s+.042*breathe,-.102+.743*powerStep+.069*lag,run),arm.rotation.x,keep);
      arm.rotation.z=mix(s*(.335+.037*breathe+.095*run),arm.rotation.z,keep);
      elbow.rotation.x=mix(mix(.66+.147*s,1.157+.142*powerStep+.14*lag,run),elbow.rotation.x,keep);
    }else{
      arm.rotation.z-=.096;elbow.rotation.x+=.061
    }
    if(u){
      const turn=max(prep,drive);
      if(s===1){
       arm.rotation.x=mix(arm.rotation.x,-.95,prep);
       arm.rotation.z=mix(arm.rotation.z,.88,prep);
       elbow.rotation.x=mix(elbow.rotation.x,1.78,prep);
       arm.rotation.x=mix(arm.rotation.x,1.64+.061*recoil,drive);
       arm.rotation.z=mix(arm.rotation.z,.44,drive);
       elbow.rotation.x=mix(elbow.rotation.x,.128,drive);
       const q=new T.Quaternion().setFromEuler(new T.Euler(H+.028*recoil,0,0));
       elbow.quaternion.slerp(body.quaternion.clone().multiply(arm.quaternion).invert().multiply(q),drive);
      }else{
       arm.rotation.x+=.46*prep-1.08*drive;
       arm.rotation.z-=.24*turn;
       elbow.rotation.x+=.85*prep+.32*drive;
      }
    }
    pod.rotation.z=-arm.rotation.z*.66;
    pod.rotation.x=-arm.rotation.x*.72;
    pod.position.x=s*(.004+.032*keep+.025*drive);
    const power=s===1?load:0,push=s===1?slide:0,stroke=.581*push;
    if(live){
      const energize=hold(.137,.31,.541,.711);
      live.visible=energize>.07;
      live.position.y=-.105+.016*energize;
      live.rotation.y=tau*.25*ease(.132,.55);
      live.scale.y=.1+energize;
    }
    piston.scale.y=1+stroke/.124;collar.position.y=-.104-stroke*.46;
    vault.position.y=-.143-stroke;hand.position.y=-.278-stroke;
    vault.scale.set(1+.36*power,1+.1*power,1+.36*power);
    hand.scale.setScalar(1+.41*power);
    fist(armed?1:1-.99*wave*guard,armed);
    shells[j].rotation.set(-.13*drive+.33*load+.089*run,.23*s*load,s*(.115+.41*load+.11*run+.04*sin(t*4)));
   }
   J.reaim();
   for(let j=0;j<2;j++){
     let v=(u-.486-.025*j)/.141,o=rings[j];
     o.visible=v>0&&v<1;
     if(!o.visible)continue;
     o.position.set(-.041,.79,-1.435-.192*v);
     o.children[0].material.opacity=1-smooth((v-.29)/.71);
     o.scale.setScalar(.085+.35*smooth(v));
     o.scale.z=.91;
     o.rotation.z=.96*v;
   }
 };
 d.pose(0,0,false,0,-1);
 return root
}
})();

  function buildHero(index=0,skin=0){
    if(index===3)return newRipcord71();
    if(index===4)return newAxle71();
    return commonRig71(index,skin)
  }
  function commonRig71(index,skin){
    const bare=index===3||index===4;
    if(index===1)return buildRags(skin);
    if(index===2)return buildKage(skin);
    const pip=index===1,bram=index===2,astro=!pip&&!bram;
    const outfit=astro?(skin===3?costume3():skin===4?costume4():skin===5?costume5():skin===6?costume6():skin===7?costume7():skin===8?costume8():null):null;
    const compact=!!outfit;
    const tint=outfit?outfit.tint:pip?(skin?0xc063f5:0x13c7ad):bram?(skin?0x167abe:0x7742c7):(skin===2?0x10aecb:skin?0x2855cd:red);
    const trim=pip?(skin?0xffc741:0xff8412):bram?(skin?0xd8f7ff:sun):sun;
    const panel=bram?(skin?0x62e7ff:0xf34326):pip?(skin?0x622f8c:0x177d83):0x11285f;
    activeDye={tint,map:outfit?outfit.map:skin===2?{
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
    if(!bare){
    {
      display=astroHelmet(head,eyes,skin,outfit);
      if(skin===2){for(let s of [-1,1])wings.push(sharkFlipper(body,s))}
      else if(skin===1){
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
      flightSuit(body,skin,compact,outfit?.honeyTrim);
    }
    }
    for(let s of [-1,1]){
      const hip=bone(pelvis,s*(bram?.171:.122),-.012,.006),knee=bone(hip,0,-.201),foot=bone(knee,0,-.168);
      legs.push({s,hip,knee,foot});
      if(!bare){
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
      }
      const arm=bone(body,s*(bram?.301:.251),.302),elbow=bone(arm,0,-.203),hand=bone(elbow,0,-.187);
      arms.push({s,arm,elbow,hand});
      if(bare){
        const jet=bone(body,s*(index===3?.134:.155),.071,.20);
        cyl(jet,0,-.115,0,.047,.003,.259,cyan,'y',true,9);
        cyl(jet,0,-.070,0,.045,.002,.184,0xe2ffff,'y',true,9);
        jet.rotation.x=-.44;jets.push(jet);continue
      }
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
        if(!compact)afterburner(body,x);
        else if(skin!==7)compactJet63(body,s);
      }else{
        cyl(body,x,.107,.206,.054,.064,.124,panel);
        cyl(body,x,.047,.206,.067,.074,.035,trim);
      }
      const plume=bone(body,compact&&skin!==7?s*.153:x,compact&&skin!==7?.015:.032,compact?(skin===7?.188:.209):astro?.247:.206);
      if(compact){plume.scale.x=plume.scale.z=.7}
      plume.rotation.x=compact?-.21:-.33;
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
    if(!bare){
    if(!outfit?.honeyTrim){
    cyl(body,0,.378,0,.231,.218,.112,orange);
    hoop(body,0,.411,0,.216,.043,sun,'y');
    }
    if(astro)fabric=muffler(body);
    if(outfit){
      if(!outfit.scarf)fabric.links[0].parent.visible=false;
      outfit.suit(body,pelvis,arms,legs,fabric)
      root.userData.limitWings63=skin===3;
      root.userData.settleSuit=outfit.settle
      root.userData.stowSuit=outfit.stow;
      if(outfit.dial)root.userData.dial=outfit.dial;
      if(outfit.trick)root.userData.trick=outfit.trick;
    }
    // When the toy rolls onto its back the scarf has to fall to the
    // side, and the rigid wings need to splay before touching the floor.
    if(!outfit)root.userData.settleSuit=u=>{
      const lead=fabric.links[0],v=u*u*(3-2*u);
      lead.rotation.y+=(-1.57-lead.rotation.y)*v;
      lead.rotation.x*=1-v;lead.rotation.z*=1-v;
      fabric.short.rotation.y+=(-1.7-fabric.short.rotation.y)*v;
      for(let i=1;i<fabric.links.length;i++)fabric.links[i].rotation.y*=1-v;
      for(const wing of wings)wing.rotation.y*=1-v;
      return (skin===1?-.017:-.045)*u
    }
    }
    activeDye=null;
    const right=arms[1].hand,loadout=guns(right,index);
    const muzzle=root.userData.muzzle=bone(right);
    const animateSuit=outfit?.trick?motion65(outfit.trick,skin===7?.44:.84):null;
    if(compact||bare)root.userData.bindPilot65=dest=>bindPilot65(root,head,dest);
    const motion={};
    function reaim(){
      if(!motion.free)right.quaternion.copy(pelvis.quaternion).multiply(body.quaternion)
        .multiply(arms[1].arm.quaternion).multiply(arms[1].elbow.quaternion)
        .invert().multiply(arms[1].aimQ);
    }
    Object.defineProperty(root.userData,'joints',{value:{head,eyes,pelvis,body,arms,legs,loadout,motion,reaim,display,fabric,gloves,jets}});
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
        const wave=greeting?hold(story,1.74,2.19,3.12,3.57)*rest:0;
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
        if(bare)Object.assign(motion,{phase,step,free,run,wave,pride,shot,stride,counter,air,jet,burst,cycle,wind,fall,climb,crouch,brace23,recover23,twist24,mood,blink,peep,idx,breathe,breath,lookUp,surf,walk,cue,landing,vertical,t});
        else{
        display.face(mood,emote==='auto'&&mood==='ready'?blink:0,peep,climb-.84*fall+lookUp);
        if(outfit){}else if(skin===2)display.aerial.rotation.set(.018+.104*run+.169*burst+.042*sin(phase-.63)*run,.12*stride*run,.043*breath+.126*wave*wind);
        else display.aerial.rotation.set(.13+.36*run+.12*lift+.59*burst+.11*sin(phase-.63)*run+.28*crouch,
          .03+.06*breath,-.34+.052*sin(2*cycle*PI)+.121*wave*wind+.13*stride*run+.076*jetOn*sin(t*31));
        display.bars.forEach((bar,j)=>{bar.scale.y=jet||burst>.03?.67+.31*sin(29*t-j*1.46):1;bar.visible=!heroStatus.empty||j===0});
        }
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
            if(skin===1 && shoulder<-.605)shoulder=-.605-.214*(1-Math.exp((shoulder+.605)*4.673));
            arm.rotation.set(shoulder,0,s*spread,'ZXY');
            elbow.rotation.set(elbowX,0,s*side,'ZXY');
            if(!armed)hand.rotation.set(.065*wave,s<0?.064*wave:0,s<0?-wave*(.072+.197*wind):0);
          }
        }else{
          left.arm.rotation.order=left.elbow.rotation.order='ZXY';
          left.elbow.rotation.z=0;left.hand.rotation.set(0,0,0);
          arms[1].elbow.rotation.z=0;arms[1].hand.rotation.set(0,0,0)
        }
        if(!bare){
        gloves[0].pose(smooth((wave-.12)/.74),false,run,counter);
        gloves[1].pose(0,!free,run,counter);
        const rush=Math.max(surf?.74:0,run,jetOn*.58,burst,.3*lift);
        fabric.links.forEach((link,j)=>{
          const lag=t*PI*2+.91*stride*run-j*1.12,windy=.058+.104*rush;
          link.rotation.set((j===0?.30-.484*rush+.184*fall+.637*burst+.204*jetOn: .14-.14*rush)+windy*sin(lag)-.102*wave+.116*brace23-.079*recover23,
            (j===0?-.95+.621*rush:.105)+.095*sin(lag*.5+j*.15),j?-.054:.213+.126*sin(cycle*PI))
        });
        fabric.short.rotation.set(.546-.631*rush+.59*burst+.095*sin(3*cycle*PI),-1.14+.508*rush,.371);
        if(skin===1){
          // The aviator streams his scarf over the backpack, clear of the hinge.
          fabric.links[0].rotation.set(-.08+.045*sin(cycle*PI),-.071,.037);
          fabric.links[1].rotation.x=.21-.36*rush+.11*sin(cycle*PI);
          fabric.links[1].rotation.y=-.127+.064*rush;
          fabric.short.rotation.set(-.016+.041*sin(cycle*PI),-.258,.16)
        }
        for(let n=0;n<jets.length;n++)jets[n].rotation.set(-.61+.245*burst,0,(n===0?-1:1)*(.27+.05*sin(t*21)));
        if(skin){
          fabric.links[0].rotation.x-=.255;
          fabric.short.rotation.x-=.35
        }
        if(animateSuit)animateSuit(t);
        if(outfit)outfit.pose({t,cue,run,air,shot,jet,burst,wave,pride,rush,cycle,stride,climb,fall,vertical,landing,surf,walk,wind,head,body,arms,legs,fabric});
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
    head.name="PilotHead";eyes.name="PilotEyes";finish(root);return bare?root:(dyeKit(root,tint),actAstro71(root,skin));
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
      g.userData.sync65=hero.userData.bindPilot65?.(head);
      pilot.clear();pilot.add(head);pilot.scale.setScalar([.79,.67,.922,.78,.81][i]);
      pilot.position.y=[1.57,1.57,1.699,1.63,1.64][i];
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
      if(ridden)g.userData.sync65?.(t);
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


