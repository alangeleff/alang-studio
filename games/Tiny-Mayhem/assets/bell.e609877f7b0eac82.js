'use strict';
function* bellsRooms26(h){
 const ink=0x19293f,blue=0x367eba,aqua=0x61dbd4,mint=0x94e4c6,teal=0x107d7f,
       red=0xd83538,poppy=0xff6353,gold=0xffba33,cream=0xffefd3,white=0xfffbf2,
       plum=0x713e74,orchid=0xb26bba,pink=0xff96a8,green=0x428754,leaf=0x92be42,
       walnut=0x734335,oak=0xb96c3d,honey=0xe9a756,brass=0xd19036,cocoa=0x4b3134,
       silver=0xb8d5d3,steel=0x637e8c,rubber=0x293043,black=0x191e30;
 const light=flat(0xffec9d),ice=flat(0x89ffed),berry=flat(0xff5372),sides=[-1,1],rng=seed8(25476),
       paint=[poppy,teal,honey,blue,cream,red,aqua,mint,gold,plum],pick=()=>paint[~~(rng()*paint.length)];
 const flags=(name)=>!!h.get(name),take=(name,title,n=440)=>h.win(name,title,n);
 // A single little print shop for concert posters, checkerboard flags,
 // woven rugs, cereal cartons, keepsakes and the blueprint.
 const sheet=new T.MeshLambertMaterial({map:tex(1024,1024,c=>{
  function box(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
  function circle(x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,tau);c.fill()}
  function poly(points,color,line=0){c.beginPath();for(let i=0;i<points.length;i+=2)c[i?'lineTo':'moveTo'](points[i],points[i+1]);if(line){c.strokeStyle=color;c.lineWidth=line;c.stroke()}else{c.fillStyle=color;c.closePath();c.fill()}}
  function star(x,y,w,col){let p=[];for(let j=0;j<10;j++){let a=j*pi/5,t=w*(j%2?.44:1);p.push(x+t*sin(a),y-t*cos(a))}poly(p,col)}
  const navy='#182839',snow='#fff2c8',cherry='#f34b3a',sun='#ffbe27',sky='#46d9ce';
  const dice=seed8(7003);
  function text(s,x,y,n,k=navy){c.font='bold '+n+'px Georgia,serif';c.fillStyle=k;c.fillText(s,x,y,220)}
  for(let i=0;i<25;i++){
   c.save();c.translate(204.8*(i%5),204.8*Math.floor(i/5));c.scale(.8,.8);c.beginPath();c.rect(0,0,256,256);c.clip();
   let C=[navy,'#f8edc2','#19487a','#2c4276','#246d70','#be4538','#28316a','#b44355','#ef8941','#193951','#e26959','#4cb891','#275379','#fc9241','#fbede9','#d9799c'][i]||snow;
   box(0,0,256,256,C);
   if(i===0){
    for(let k=0;k<6;k++)for(let l=0;l<6;l++)if((k+l)%2===0)box(k*256/6,l*256/6,43,43,snow)
   }else if(i===1||i===2||i===8||i===12){
    const chalk=i===1||i===2,draw=i===1?'#705842':snow;
    if(chalk)for(let k=7;k<256;k+=15){box(k,0,1,256,'#4a98cb4a');box(0,k,256,1,'#4a98cb4a')}
    else{
     circle(148,95,59,sun);
     poly([-10,147,49,63,86,109,152,73,180,99,239,53,288,164,273,285,-3,287],'#4b4d84');
     poly([-10,159,63,97,139,152,195,113,280,145,270,268,0,269],'#17436d');
     poly([0,205,256,139,256,256,0,256],navy);box(18,18,220,4,snow);
     for(let j=0;j<4;j++)box(0,184+j*19,256,4,cherry)
    }
    if(i!==12){
     let outline=[16,168,25,123,66,113,91,75,151,71,179,121,222,130,241,164,16,168];
     poly(outline,chalk?C:cherry);poly(outline,draw,4);
     poly([75,112,99,81,144,78,159,115],chalk?'#68c6dd89':navy);
     box(21,137,202,6,draw);box(173,116,61,11,draw);circle(221,138,11,sun);
     for(let x of [63,185]){circle(x,165,28,draw);circle(x,165,20,navy);circle(x,165,10,sun)}
     if(i===8)circle(137,98,4.1,sun);
     if(chalk){star(39,57,16,sun);poly([162,48,198,48,230,108,216,99,230,108,231,93],draw,3);for(let k=0;k<4;k++)box(22,208+8*k,60+51*rng(),2,draw)}
    }
   }else if(i===3||i===6){
    for(let k=0;k<144;k++)circle(rng()*256,rng()*256,rng()*1.67,snow);
    circle(124,128,65,i===6?'#6f5baa':'#dd8054');
    c.save();c.translate(128,127);c.rotate(-.38);c.strokeStyle=snow;c.lineWidth=10;c.beginPath();c.ellipse(0,0,106,17,0,0,tau);c.stroke();c.restore();star(207,51,17,sun);star(49,168,12,sky)
   }else if(i===4||i===5||i===7||i===15){
    for(let k=0;k<7;k++)for(let d=0;d<4;d++){c.rotate(pi/2);c.translate(0,-256);box(4,k*2+6,248,1.5,k%3?'#ffd774ac':snow)}
    for(let x=32;x<246;x+=24)for(let y=32;y<244;y+=24){
     let odd=((x+y)/24)%2>1;
     if(i===15){circle(x,y,8,odd?'#ffdf99':'#ffc3ad');circle(x,y,4,C)}
     else if(i===7)star(x,y,odd?5:9,odd?sun:snow);
     else {poly([x-10,y,x,y-11,x+10,y,x,y+11],odd?snow:i===4?sky:sun);circle(x,y,5,C)}
    }
    for(let j=0;j<256;j+=2)box(j,0,.7,256,'#220e2b3b')
   }else if(i===9){
    for(let j=0;j<12;j++){let a=j*pi/6;circle(128+98*sin(a),128+98*cos(a),j%3?4:7,snow)}
    poly([77,82,128,128,186,69],snow,9);circle(128,128,11,sun);poly([128,128,175,158],cherry,3)
   }else if(i===10||i===11){
    // A pair of 8 mm frames. Dad and Elsie face the track as the sun goes down.
    let dusk=c.createLinearGradient(0,0,0,205);
    dusk.addColorStop(0,i===10?'#425173':'#193560');dusk.addColorStop(.67,i===10?'#fb936d':'#b16479');dusk.addColorStop(1,'#ffd472');
    box(0,0,256,256,dusk);circle(179,116+(i-10)*22,43,snow);
    poly([0,148,38,115,94,146,126,128,174,154,243,112,270,148,270,256,0,256],'#514361');
    for(let x of [34,213]){box(x,85,4,86,navy);box(x-16,77,36,14,navy);for(let j=0;j<4;j++)circle(x-10+8*j,84,3,snow)}
    box(0,172,256,84,'#3f3447');box(0,185,256,4,sun);
    for(let [x,y,d] of [[77,87,1],[143,144,.63]]){
     c.save();c.translate(x,y);c.scale(d,d);
     circle(0,0,25,navy);box(-12,9,24,33,navy);
     if(d<1){circle(-23,1,14,navy);poly([-24,3,-37,28,-31,33,-13,6],navy)}
     else {box(-23,-12,61,7,navy);box(-19,-26,39,19,navy)}
     poly([-38,47,-15,30,12,30,39,41,46,170,-42,174],navy);
     poly([28,49,59,34,73,-15+(i-10)*21],navy,17);circle(73,-15+(i-10)*21,11,navy);c.restore()
    }
    box(0,205,256,12,'#624454');box(0,201,256,4,'#da876a');
    for(let x of [1,240]){box(x,0,17,256,navy);for(let y=12;y<256;y+=37)box(x+4,y,9,14,snow)}
    if(i===11)for(let y=0;y<256;y+=5)box(0,y,256,2,'#91cdd418')
   }else if(i===16||i===23){
    // The morning paper and the handwritten recipe on its reverse.
    let press=i===23;
    text(press?'The Finch Post':'Sunday pancakes',17,43,press?31:25);
    box(14,53,228,4,cherry);
    if(press){
     text('DUSK DERBY',18,90,31);box(17,102,96,70,navy);circle(88,126,14,sun);
     for(let x of [39,69,93]){box(x,143,3,27,snow);poly([x,143,x+16,148,x,154],cherry)}
     for(let x of [16,127])for(let y=x===16?182:105;y<244;y+=7)box(x,y,64+36*dice(),3,navy);
     c.strokeStyle='#bf6721ac';c.lineWidth=4;c.beginPath();c.arc(196,98,39,.2,5.86);c.stroke()
    }else{
     for(let j=0;j<6;j++){box(17,77+j*27,220,1,'#75adbb');box(26,69+j*27,111*dice()+65,4,'#9f7054')}
     for(let j=0;j<4;j++) {circle(198,191-j*11,30,'#b36932');circle(198,186-j*11,29,sun)}
     box(183,137,25,20,snow)
    }
   }else if(i===17){
    box(0,0,256,256,'#183658');
    for(let n=0;n<5;n++){
     c.beginPath();c.arc(128,128,26+22*n,0,tau);c.lineWidth=1.4;c.strokeStyle='#71b4c1';c.stroke();
     let a=n*pi/5;poly([128+114*sin(a),128+114*cos(a),128-114*sin(a),128-114*cos(a)],'#71b4c1',1)
    }
    for(let n=0;n<188;n++)circle(dice()*256,dice()*256,dice()*1.55,snow);
    const pts=[41,135,76,86,92,142,151,150,184,92,205,130];
    poly(pts,sun,2);for(let n=0;n<pts.length;n+=2)star(pts[n],pts[n+1],9,snow);
    text('N',119,22,15,sun)
   }else if(i===18){
    for(let x=0;x<256;x+=32){box(x,0,16,256,'#c04a5088');box(0,x,256,16,'#bd3a4088')}
    for(let y=0;y<256;y+=6)for(let x of [16,237])box(x,y,3,4,navy);
    for(let j=0;j<256;j+=24)box(82,j,3,14,'#bd533e')
   }else if(i===19||i===20){
    let calico=[cherry,navy,'#e69740','#408888',snow,'#b23742'];
    for(let j=0;j<6;j++)for(let k=0;k<6;k++){
     let x=j*43,y=k*43;
     box(x,y,44,44,calico[(j+k*2)%6]);
     if((j+k)%3)poly([x,y,x+43,y,x+43,y+43],calico[(j+k*2+2)%6]);else star(x+21,y+21,15,(k+j)%2?snow:sun)
    }
    if(i===19){
      for(let x of [70,190]){box(x-11,0,22,256,navy);for(let y=3;y<256;y+=23)box(x-1,y,2,12,snow)}
      for(let j=0;j<6;j++)for(let k=0;k<2;k++)box(119+j*4,105+k*5+j%2*5,4,5,j%2?navy:snow)
    }
    for(let j=0;j<256;j+=3){box(j,0,.8,256,'#39082044');box(0,j,256,.7,'#ffeec744')}
   }else if(i===21){
    box(0,0,256,256,'#d58b4c');
    for(let j=0;j<5;j++){
     box(0,51*j,256,50,j%2?'#dc9556':'#e39e5d');
     box(0,51*j,256,1,'#9c633b');
     for(let k=0;k<26;k++){
      let y=51*j+dice()*43,x=dice()*280-112;
      c.beginPath();c.moveTo(x,y);c.bezierCurveTo(x+41,y+5,x+118,y-4,x+147,y+3);
      c.strokeStyle=k%2?'#fff6d32a':'#813d2722';c.lineWidth=.5+dice()*1.5;c.stroke()
     }
    }
   }else if(i===22){
    box(0,0,256,256,'#223746');
    for(let y=0;y<256;y+=3)box(0,y,256,1,'#98d3e123');
    poly([2,0,100,0,212,256,168,256],'#a1dfe311');poly([133,0,151,0,255,240,255,256,245,256],'#98d7f814')
   }else if(i===24){
    box(0,0,256,256,'#f7da97');
    for(let j=0;j<6;j++){
     c.save();c.translate(51+(j%3)*76,68+(j>2?98:0));c.rotate(-.58+.22*j);
     for(let k of [-1,1])for(let n=0;n<5;n++)poly([0,-21+n*13,20*k,-38+12*n,19*k,-25+12*n,0,-14+13*n],j%2?'#277664':'#ae5842');
     box(-1,-32,2,80,navy);c.restore()
    }
    text('Finch Lane   •   pressed leaves',20,235,15)
   }else if(i===13){
    box(0,37,256,19,cherry);box(0,194,256,18,snow);circle(128,127,78,navy);star(128,128,72,sun);circle(128,128,24,snow)
   }else{
    for(let j=12;j<256;j+=21)for(let k=12;k<256;k+=21){circle(j,k,4,'#ef969e');circle(j,k,1.7,cherry)}
   }
   c.restore()
  }
 })});sheet.map.anisotropy=2;
 yield;
 const sphere=new T.SphereGeometry(1,20,12),small=new T.SphereGeometry(1,12,8),bead=new T.SphereGeometry(1,8,6);
 function pointTask(id,update){h.tasks.find(a=>a.id===id).route=update}
 // One pool texture, merged with the other lamp pools in each room.
 const lamplight=new T.MeshBasicMaterial({map:tex(64,64,ctx=>{
   let q=ctx.createRadialGradient(32,32,2,32,32,32);
   q.addColorStop(0,'rgba(255,206,89,.39)');q.addColorStop(.45,'rgba(255,159,54,.19)');q.addColorStop(1,'rgba(255,122,22,0)');
   ctx.fillStyle=q;ctx.fillRect(0,0,64,64)
 }),transparent:true,blending:T.AdditiveBlending,depthWrite:false});
 function furnish(i,title){
   h.room(i,title);
   const g=h.g,live=h.live,s=i%2?-1:1,t=(i&2)?-1:1,base=i<4?0:52,X=x=>s*(x-150),Z=z=>t*(z-125),Y=y=>base+y;
   function col(x,y,z,w,a,d){h.box(X(x),Y(y),Z(z),w,a,d)}
   // A grouped prop is authored around its contact point (support, wall,
   // bolt). Its geometry, printed art and collision volumes use the SAME
   // transform. This only runs at build time, before static meshes batch.
   function props30(cx,cy,cz,r,make,ox=cx,oy=cy,oz=cz){
    const pt=(u,v,w)=>[ox+r*(u-cx),oy+r*(v-cy),oz+r*(w-cz)];
    make({
     b:(u,v,w,A,B,D,C,hit,R=0)=>b(...pt(u,v,w),r*A,r*B,r*D,C,hit,r*R),
     c:(u,v,w,R,H,C,n,r2=R)=>c(...pt(u,v,w),r*R,r*H,C,n,r*r2),
     o:(u,v,w,A,B,D,...a)=>o(...pt(u,v,w),r*A,r*B,r*D,...a),
     col:(u,v,w,A,B,D)=>col(...pt(u,v,w),r*A,r*B,r*D),
     rod:(u,v,w,a,l,d,R,C,n,r2=R)=>rod(...pt(u,v,w),...pt(a,l,d),R*r,C,n,r2*r),
     art:(u,v,w,A,B,...a)=>art(...pt(u,v,w),r*A,r*B,...a),
     loop29:(u,v,w,R,T,C)=>loop29(...pt(u,v,w),r*R,r*T,C),
     ring:(u,v,w,R,tube,C)=>{const [a,l,d]=pt(u,v,w);return mesh(g,new T.TorusGeometry(r*R,r*tube,6,16),C,X(a),Y(l),Z(d))}
    })
   }
   function b(x,y,z,w,a,d,c,hit=false,r=0){
    if(hit)col(x,y,z,w,a,d);return r?roundBox(g,X(x),Y(y),Z(z),w,a,d,c,r):cube(g,X(x),Y(y),Z(z),w,a,d,c)
   }
   function c(x,y,z,r,a,k,n=12,r2=r){
    let size=Math.max(r,r2),segments=size>=7?36:size>=4?28:size>=2?22:size>=1?16:size>.5?12:8;
    return cyl(g,X(x),Y(y),Z(z),r,a,k,Math.max(n,segments),r2)
   }
   function o(x,y,z,rx,ry,rz,k,lod=0){
    let size=Math.max(rx,ry,rz),m=mesh(g,size<.46?bead:size>2.4||!lod&&size>1.3?sphere:small,k,X(x),Y(y),Z(z));m.scale.set(rx,ry,rz);return m
   }
   function rod(x,y,z,u,v,w,r,k,n=7,r2=r){
    let a=V(X(x),Y(y),Z(z)),d=V(X(u),Y(v),Z(w)).sub(a);
    let m=cyl(g,...a.addScaledVector(d,.5).toArray(),r2,d.length(),k,Math.max(n,r+r2>5?26:r+r2>1?13:7),r);
    m.quaternion.setFromUnitVectors(up,d.normalize());return m
   }
   function art(x,y,z,w,a,tile,ori='wall'){
    if((tile===10||tile===11)&&w>10&&z!==24.41){
     if(i===1)tile=tile===10?16:24;
     if(i===2&&ori==='end')tile=12;
     if(i===3)tile=24;
     if(i===5)tile=17;
     if(i===6)tile=19;
     if(i===7)tile=tile===10?1:20;
    }
    if(i===7&&tile===14)tile=19;
    const geom=new T.PlaneGeometry(w,a),uv=geom.attributes.uv;
    for(let k=0;k<uv.count;k++)uv.setXY(k,((tile%5)*256+4+248*uv.getX(k))/1280,1-((Math.floor(tile/5)+1)*256-4-248*uv.getY(k))/1280);
    let m=mesh(g,geom,sheet,X(x),Y(y),Z(z));m.rotation.order='YXZ';
    if(ori==='floor')m.rotation.x=-pi/2;
    else if(ori==='end')m.rotation.y=t>0?pi:0;
    else if(ori==='side'||ori==='inner')m.rotation.y=s*(ori==='side'?1:-1)*pi/2;
    else m.rotation.y=t>0?0:pi;
    return m
   }
   function framed(x,y,z,w,a,k,ori='wall'){
    const [along,cross]=blueprints28[h.role][i];
    // Compare finished edges, including the casing, against the same span as the collider.
    const [p,u,span]=ori==='inner'?[z,64,along]:ori==='end'?[x,56,cross]:ori==='side'?[z,56,36]:[x,55,36];
    if((span&&abs(p-u)<(span+w)/2+4.15)||(i===2&&ori==='end')||y+a*.5>=46.6)return;
    if(ori==='inner'&&along===16){
     // x and z here are measured from the outside corner towards the hall.
     const half=along/2,wings=i===4?2:1;
     for(let d of wings===2?[-1,1]:[i===6?-1:1]){
      let center=64+d*(half+along/(2*wings));
      if(abs(z-center)<(along/wings+w)*.5+1.5)return
     }
    }
    if(ori==='inner')x=109.66;else if(ori==='end')z=110.66;else if(ori==='wall')z=1.36;
    let side=ori==='side'||ori==='inner',m=ori==='inner'||ori==='end'?-1:1;
    for(let [n,j,u] of [[0,0,walnut],[.42,1.16,gold],[.78,1.64,cream]])b(x+(side?n*m:0),y,z+(side?0:n*m),side?.43:w-j,a-j,side?w-j:.43,u);
    art(x+(side?1.05*m:0),y,z+(side?0:1.05*m),w-2.56,a-2.56,k,ori)
   }
   function spot(x,y,z,txt,fn,r,ok){return h.action(X(x),Y(y),Z(z),txt,fn,r,ok)}
   function goal(id,txt,clue,x,y,z,ok){h.task(id,txt,clue,X(x),Y(y),Z(z),ok)}
   function pad(x,z,n=36,y=.12){h.pad(X(x),Y(y),Z(z),n)}
   function sparkAt(x,y,z,k=gold){const p=h.world(X(x),Y(y),Z(z));spark(p,17,k,5);wave(p,k,4)}
   function prize(x,y,z,type='gift',k=red,hit){h.breakable(X(x),Y(y),Z(z),type,k,hit)}
   function shade(x,z,w,a,y=0){h.shade(X(x),Y(y+.093),Z(z),w,a,.52)}
   function rug(x,z,w,a,k){art(x,.077,z,w,a,k,'floor')}
   function body(x,y,z,fn){
    let q=new T.Group();fn(q);let m=batch(q);m.position.set(X(x),Y(y),Z(z));live.add(m);return m
   }
   function warm(x,y,z,w=13,d=w){
    mesh(g,new T.PlaneGeometry(w,d),lamplight,X(x),Y(y+.044),Z(z)).rotation.x=-pi/2
   }
   function loop29(x,y,z,r,tube,color){
    mesh(g,new T.TorusGeometry(r,tube,5,r>4?32:20),color,X(x),Y(y),Z(z)).rotation.x=pi/2
   }
   function pendant(x,z,y,metal){
    rod(x,y+3.22,z,x,49.44,z,.15,walnut);
    c(x,49.76,z,1.58,.57,metal);c(x,49.29,z,1.34,.45,brass,16,.74);
    c(x,y+3.43,z,.81,1.42,metal);c(x,y+1.49,z,.94,2.96,metal,20,3.74);
    c(x,y+.04,z,3.81,.38,brass);c(x,y-.21,z,3.57,.17,light);o(x,y-.17,z,1.26,.92,1.26,light,1)
   }
   function table(x,z,w,d,y,k=oak){
    shade(x,z,w+11,d+13);
    b(x,y-1,z,w,2,d,k,true,.62);
    b(x,y-2.34,z,w-3,.84,d-3,walnut,true);
    if(k===honey||k===oak)art(x,y+.025,z,w-1.37,d-1.37,21,'floor');
    for(let j of sides){
     b(x,y-1.19,z+j*(d*.5-.04),w-1.34,.18,.14,brass);
     b(x+j*(w*.5-.04),y-1.19,z,.14,.18,d-1.34,brass)
    }
    for(let j of sides)for(let l of sides){
      let u=x+(w*.5-2.45)*j,v=z+(d*.5-2.47)*l;
      b(u,(y-2.54)*.5,v,2.63,y-2.54,2.63,k,true);b(u,y-2.97,v,2.89,.49,2.89,walnut);b(u,.68,v,2.85,1.36,2.85,brass);shade(u,v,7,7)
    }
   }
   function stool(x,z,y,k=teal){
     const r=4.1;
     shade(x,z,13,12);
     for(let j of sides)for(let l of sides){
      rod(x+j*3.07,.02,z+3.07*l,x+j*2.45,y-1.27,z+2.45*l,.38,honey);
      c(x+j*3.07,.22,z+3.07*l,.41,.44,walnut)
     }
     c(x,y-1.21,z,r,.62,walnut,24);
     c(x,y-.46,z,r+.18,.93,k,26);
     loop29(x,y-.64,z,r+.16,.068,honey);
     if(y>5)for(let j of sides){
      b(x+j*2.88,2.54,z,.37,.38,5.76,oak);b(x,2.58,z+j*2.88,5.76,.38,.37,oak)
     }
     col(x,y*.5,z,7.4,y,7.4)
   }
   function crate(x,z,w,y=0,k=red){
    let a=w*.72;b(x,y+a*.5,z,w,a,w*.86,k,true,.24);
    b(x,y+a-.53,z,w+.4,1.06,w*.86+.4,cream);
    for(let j of sides){
     b(x,y+a*.55,z+j*.435*w,w*.49,1.44,.17,brass);
     b(x,y+a*.55,z+j*(.435*w+.1),w*.44,1.14,.08,cream);
     b(x,y+a*.55,z+j*(.435*w+.15),w*.31,.21,.08,walnut);
     b(x+j*(.5*w+.033),y+a*.62,z,.17,.69,w*.31,walnut)
    }
    b(x,y+.32,z,w+.32,.47,w*.86+.32,walnut);
    if(!y)shade(x,z,w*1.68,w*1.49);return y+a
   }
   function boxes(x,z,n=3,w=8,y=0){for(let j=0;j<n;j++)y=crate(x,z,w,y,paint[(i+j*2)%paint.length]);return y}
   function books(x,y,z,n=4,d=8){
    d*=.67;
    for(let j=0;j<n;j++){
      let k=pick(),a=rng()*.33-.16;
      let H=y+.35+j*.61, dz=d*.348;
      b(x,H,z,d,.59,d*.71,k,true).rotation.y=a;
      for(let l of sides){
       let ux=x+l*.5*s*d*cos(a),uz=z-l*.5*t*d*sin(a);
       b(ux,H,uz,.071,.396,d*.61,cream).rotation.y=a
      }
      b(x-s*dz*sin(a),H,z-t*dz*cos(a),d-.17,.404,.139,cream).rotation.y=a;
      b(x+s*dz*sin(a),H,z+t*dz*cos(a),d,.53,.13,k).rotation.y=a;
      b(x+s*(dz+.074)*sin(a),H,z+t*(dz+.074)*cos(a),d*.43,.144,.054,honey).rotation.y=a
    }
    return y+n*.61
   }
   function shelf(x,z,w,a,n=4,k=oak){
    const towardRoom=z<56?1:-1;
    z=towardRoom===1?6.53:105.47;
    const depth=d=>z+towardRoom*d;
    shade(x,z,w+18,19);
    for(let j of sides)b(x+(w-1)*.5*j,a/2,z,1,a,9,k);
    b(x,a/2,depth(-3.99),w-1,a,1.01,walnut);
    for(let side of sides){
     b(x+side*(w/2-.41),a/2,depth(4.9),1.21,a,.91,k);
     for(let y of [1.5,a-1.61])b(x+side*(w/2-.41),y,depth(5.39),.81,.83,.18,brass)
    }
    b(x,a-.88,depth(4.62),w+1.14,.41,1,walnut);
    b(x,a-.15,depth(.11),w+1.55,.68,9.91,k);
    b(x,.55,z,w+1.21,1.1,9.82,walnut);
    for(let j=0;j<=n;j++){
     let y=.51+(a-1)*j/n;
     b(x,y,z,w+.88,.98,9.7,k);
     b(x,y,depth(4.875),w+.75,.24,.15,j===n?brass:honey);
     if(j===n)continue;
     let u=x-w/2+1.2;
     while(u<x+w*.5-3){
       let r=.72+.87*rng(),hh=(a-1)/n*(.43+.31*rng());
       let dz=3.41+.33*cos(u*6.29);
       b(u+r/2,y+.49+hh*.5,depth(dz-1.831),r-.11,hh,3.68,pick());
       if(rng()<.67)b(u+r/2,y+.49+.68*hh,depth(dz+.044),r-.24,.31,.132,cream);
       if(Math.floor(u)%3===2){
         b(u+r/2,y+.49+.29*hh,depth(dz+.049),r-.19,.16,.14,brass);
         b(u+r/2,y+.49+.87*hh,depth(dz+.049),r-.19,.16,.14,brass)
       }
       u+=r
     }
    }
    col(x,a/2,z,w+.81,a+.16,9.81)
   }
   function plant(x,y,z,r,k=teal,flower=false){
    c(x,y+r*.56,z,r,1.12*r,k,12,r*.69);c(x,y+r*1.07,z,r*1.09,.27*r,k);c(x,y+r*1.21,z,.97*r,.05*r,cocoa);
    col(x,y+r*.61,z,r*1.64,r*1.22,r*1.64);
    for(let j=0;j<7;j++){
      let a=j*2.4,bend=.4+rng()*.68,dir=V(s*sin(a)*bend,.83+rng()*.68,t*cos(a)*bend);
      const baseY=y+r*1.18,len=r*(.74+rng()*.53);
      let m=o(x+dir.x*s*r*.67,baseY+dir.y*r*.52,z+dir.z*t*r*.67,.41*r,len,.13*r,j%2?green:leaf,1);
      m.quaternion.setFromUnitVectors(up,dir.normalize())
    }
    if(flower&&i===7){
     rod(x,y+r,z,x,y+4*r,z,r*.084,green);
     for(let j=0;j<8;j++){let a=tau*j/8;o(x+r*.84*sin(a),y+4*r+r*.84*cos(a),z,.41*r,.61*r,.23*r,j%2?gold:0xffcf43,1).rotation.z=-s*a}
     o(x,y+4*r,z+r*.23,.67*r,.67*r,.32*r,cocoa)
    }else if(flower){
     for(let j of [-1,0,1]){
      const u=x+j*.53*r,v=z+.27*r*cos(3*j),Y0=y+(j?2.9+.33*j:3.42)*r,F=min(1.15,r*.285);
      rod(x,y+1.22*r,z,u,Y0,v,.086,green);
      for(let d=0;d<7;d++){
       let a=tau*d/7;
       o(u+F*.61*sin(a),Y0+F*.61*cos(a),v,F*.24,F*.46,F*.129,(d+j)%2?gold:0xffd550,1).rotation.z=-s*a
      }
      o(u,Y0,v+.18*t,.41*F,.41*F,.22*F,cocoa,1)
     }
    }
    if(y===0)shade(x,z,4*r,4*r)
   }
   function lamp(x,y,z,k){
    props30(x,y,z,.76,({b,c,o,rod})=>{
    c(x,y+.43,z,2.13,.86,brass,14);c(x,y+4.25,z,.25,7.3,brass,8);
    c(x,y+8.36,z,2.42,4.61,k,12,3.89);c(x,y+6,z,3.82,.19,light);
    o(x,y+10.82,z,.56,.72,.56,brass);
    c(x,y+1.07,z,1.38,.55,k,12,2);c(x,y+1.54,z,.45,.54,brass,12,.94);
    c(x,y+10.55,z,2.55,.36,brass);c(x,y+6.18,z,3.95,.21,honey);
    o(x,y+6.01,z,.89,.72,.89,light);
    for(let j=0;j<12;j++){
     let a=j*pi/6;rod(x+3.9*sin(a),y+6.2,z+3.9*cos(a),x+2.5*sin(a),y+10.52,z+2.5*cos(a),.085,brass)
    }
    rod(x-1.62,y+6,z,x-1.62,y+3.2,z,.069,brass);o(x-1.62,y+3.1,z,.24,.3,.24,brass);
   });
   warm(x,y,z,8,8)
   }
   function cup(x,y,z,k,r=scale30.mm(43.5)){
    // 87 mm at the lip. The existing interaction padding is independent.
    c(x,y+.125,z,r*.74,.25,k,20);
    c(x,y+r*1.23,z,r,1.87*r,k,24,.84*r);c(x,y+2.17*r,z,r*.89,.029,cocoa,24);
    mesh(g,new T.TorusGeometry(r*.538,.124*r,7,20),k,X(x+r),Y(y+1.27*r),Z(z));
    loop29(x,y+2.17*r,z,.95*r,.052*r,cream);
    c(x,y+.47*r,z,.89*r,.14*r,cream,22);
    for(let j of [-1,1])c(x+j*.324*r,y+2.2*r,z+.23*r,j===1?.118:.065,.02,0xd0a581);
    col(x,y+r*1.08,z,1.63*r,2.16*r,1.63*r)
   }
   function play(x,y,z,k=gold){
    c(x,y+.32,z,1.23,.61,ink,12);c(x,y+.73,z,.86,.32,k,14);starStamp(g,X(x),Y(y+.92),Z(z),.62,cream,true)
   }
   if(i===0){
    // Second set of hands: Dad's safety glasses are still by the blueprint.
    pendant(52,58,39,teal);warm(52,7.28,58,29,15);
    props30(44.36,19.07,16.4,.365,({b,c,rod,loop29})=>{
    for(let u of [42.37,46.35]){
      loop29(u,19.37,16.4,1.78,.21,rubber);
      c(u,19.25,16.4,1.56,.27,silver);
      let x=44.36+(u-44.36)*1.81;
      rod(x,19.37,16.4,x,19.35,11.44,.16,rubber);rod(x,19.35,11.44,x,19.17,10.67,.19,poppy)
    }
    b(44.36,19.48,16.47,1,.32,.42,black);
   });
   b(44,19.148,23.07,6.41,.191,.81,honey);
    for(let j=0;j<17;j++)b(41+j*.374,19.267,22.86,.043,.052,j%4?.21:.37,walnut);
    // Galvanised vise handles, scale markings, sockets and chipped paint tins.
    for(let x of [32,61]){
     b(x,18.83,26.72,8.79,1.45,1.24,steel);
     c(x,17.12,29.07,.86,.83,steel).rotation.x=pi/2;
     rod(x,14.32,29.48,x,18.54,29.48,.19,cream);
     for(let y of [14.32,18.54])o(x,y,29.48,.33,.36,.34,silver)
    }
    for(let j=0;j<5;j++){
     let x=81+4*j;
     c(x,18.53,11,1.66,.23,silver);c(x,21.89,11,1.68,.23,silver);
     b(x,20.41,12.6,1.11,1.61,.17,cream);
     b(x,20.64,12.7,.74,.21,.07,ink);
     b(x,22.68,11.43,.28,.21,.26,silver)
    }
    for(let j=0;j<5;j++){
     let x=12.72+j*1.6;
     props30(x,19,20,.6,({c})=>{
    c(x,19.51+.09*j,20,.72,.91+.18*j,steel);c(x,20.001+.09*j,20,.43,.11,ink)
   });
   
    }
    // Coiled air hose and compressor under the bench. No change to the tire route.
    for(let j=0;j<3;j++)loop29(28,.42+.63*j,18.83,5.35+.21*j,.39,red);
    rod(33.53,1.66,18.83,36.74,.46,18,.37,red);rod(36.74,.46,18,38.12,.46,19.71,.41,silver);
    rod(21,3.2,10,32.5,3.2,10,2.49,teal);
    for(let x of [21,32.5]){o(x,3.2,10,1.24,2.48,2.48,teal);b(x,.74,10,1.13,1.48,4.1,ink)}
    b(26,6.74,10,6.21,2.38,4.13,ink,false,.51);
    col(26.66,3.89,10,13.31,7.84,4.68);shade(26,11,24,17);
    c(31,6.79,10,1.38,.88,silver).rotation.x=pi/2;c(31,6.79,10.5,1.13,.31,cream).rotation.x=pi/2;
    rod(31,6.79,10.71,31.63,7.46,10.71,.11,red);rod(31,5.29,10,31,6.13,10,.24,brass);
    for(let j of sides){
     c(52,4.27,58+j*6.93,.89,.41,silver).rotation.x=pi/2;
     for(let u of [37,67])b(u,4.23,58+j*5,1.13,3.92,1.32,gold)
    }
   }else if(i===1){
    pendant(62,64,37,red);warm(62,13.84,64,32);
    // Two place settings face the chairs. The same piece of cloth is also
    // sewn into the oven towel. Each fork is roughly 20 cm long.
    for(let j of [-1,1]){
     let x=62+12.8*j,z=65+1.27*j;
     art(x,13.856,z,8.95,10.2,18,'floor');
     b(x,13.88,z,8.27,.027,9.5,cream);
     for(let d of sides){
      const u=z+d*j*3.37;
      rod(x+j*2.03,13.983,u,x-j*.64,13.983,u,.096,silver);
      o(x+j*1.84,13.985,u,.41,.075,.15,silver,1);
      if(d<0){
       b(x-j*.74,13.99,u,.4,.115,.52,silver);
       for(let k of [-.21,-.07,.07,.21])b(x-j*1.26,13.99,u+k,.72,.099,.071,silver)
      }else b(x-j*1.04,13.99,u,1.49,.1,.29,silver,false,.047)
     }
     loop29(x,14.148,z,2.46,.046,0x38837b);
     c(x,14.02,z,2.56,.24,cream,30,2.09);c(x,14.133,z,2.25,.056,white,28);
     for(let n=0;n<3;n++){
      let u=x+.035*sin(n*3),v=z+.065*cos(n*2);
      c(u,14.247+.207*n,v,1.63,.209,n===1?oak:0xd4893b,24);
      loop29(u,14.218+.207*n,v,1.602,.063,0xf9c16b)
     }
     o(x-.26,14.779,z+.07,1.29,.048,1.37,0x9e4a1c);
     o(x-1.59,14.52,z+.08,.086,.29,.2,0xa45221,1);
     b(x,14.913,z,.74,.201,.65,gold,false,.081).rotation.y=.29;
     col(x,14.37,z,3.22,1.03,3.22);
     for(let n=0;n<7;n++){
      let theta=n*.24+j*.78;
      o(x+2*cos(theta),14.338,z+2*sin(theta),.183,.172,.18,n%2?plum:0x3d3463,1)
     }
    }
    // Glazed maple jug and a half-used bottle of hot sauce.
    props30(63,13.8,53,.55,({c,col,ring})=>{
     c(63,16.4,53,1.72,5.11,0x983b2e,16,2.13);c(63,19.26,53,.79,.91,0x7c482a,14,1.74);
     c(63,20.11,53,.73,1.07,0x864027);c(63,20.94,53,1.07,.73,red);
     c(63,16.03,53,1.92,2.67,cream,16,2.11);col(63,17.32,53,3.65,7.11,3.65);
     ring(61.31,17.98,53,1.27,.31,walnut)
    },63,13.858,60);
    props30(28,15.71,14,.423,({b,c})=>{
     c(28,18.17,14,1.13,4.94,red,14,1.4);c(28,21.34,14,.47,1.59,red,12,1.14);
     c(28,22.55,14,.55,.87,green);b(28,18.3,15.22,1.02,2.72,.18,cream)
    });
    // Separate pull-down oven, a folded tea towel and red enamel stockpot.
    props30(10,15.71,42,.572,({rod,b})=>{
    for(let j of sides){
     rod(10,19.17,42+j*3.19,10,19.17,42+j*4.74,.37,black);
     b(10,19.17,42+j*4.65,2.1,.66,.68,ink)
    }
   },10.3,16.17,42.3);
   b(21.26,8.96,45.33,.91,11.4,15.13,steel);
    b(21.86,7.76,45.33,.61,8.32,13.46,ink);
    art(22.21,7.51,45.33,11.78,6.62,22,'side');
    for(let j=0;j<4;j++)c(22.18,13.41,40.08+j*3.51,.79,.94,j?cream:red).rotation.z=pi/2;
    for(let u of [39.51,51.2])b(22.83,11.4,u,1.48,.52,.47,silver);
    rod(23.52,11.4,39.34,23.52,11.4,51.37,.32,silver);
    b(23.83,8.66,47.34,.34,6.35,5.63,cream);art(24.04,8.66,47.34,5.56,6.3,18,'side');
    col(22,7.8,45.33,2.88,13.64,14.94);
    // Frosted blue sugar bowl, stack of plates & drainer.
    props30(15,15.71,27,.575,({c,loop29})=>{
    for(let j=0;j<4;j++){c(15,16.03+j*.77,27,4.42,.55,cream,20,3.77);loop29(15,16.27+j*.77,27,4.34,.12,teal)}
   });
   props30(21.51,15.71,13,.453,({o,c})=>{
    c(21.51,17.2,13,2.69,2.91,blue,20,2.12);o(21.51,18.74,13,2.66,1.01,2.66,blue);c(21.51,20,13,.65,.83,gold);
   });
   for(let j=0;j<7;j++)b(53.86,15.88,8.12+j*1.72,3.47,.24,.4,silver);
   }else if(i===2){
    // The familiar stitched blanket has fallen over one arm.
    b(75,16.68,71.71,5.6,.86,9.24,red,false,.38);
    art(75,17.14,71.71,4.91,8.49,20,'floor');
    b(77.83,11.83,71.71,.71,10.14,9.24,red,false,.32);
    art(78.22,11.83,71.71,8.58,9.59,20,'side');
    for(let j=0;j<10;j++)b(77.96,6.33,67.72+j*.87,.27,1.41+.41*cos(j*2),.24,honey);
    // Vinyl LP, paper sleeve, stacked tapes and reels behind the control plate.
    props30(16,0,62,.51,({c,art,loop29})=>{
    art(15,.12,62,12.4,12.4,12,'floor').rotation.y=.21;
    c(18,.22,62.2,5.37,.18,rubber);c(18,.34,62.2,1.98,.14,red);c(18,.42,62.2,.47,.12,cream);
    for(let r of [2.69,3.46,4.21,4.81])loop29(18,.31,62.2,r,.044,0x444053);
   });
   props30(76,0,17,.57,({b,col})=>{
    for(let j=0;j<5;j++){
     let x=65+j*2.32;
     b(x,2.1,17,2.12,4.2,7.28,black);
     b(x,2.42,20.69,1.79,3.52,.19,[cream,poppy,honey,cream,silver][j]);
     b(x,3.36,20.81,1.22,.29,.09,ink)
    }
    col(69.5,2.11,17,11.5,4.21,7.28);
    b(84,2.35,17,15.2,4.7,10.44,ink,true,.52);b(84,2.58,22.29,13.72,3.4,.22,steel);
    b(81.96,2.64,22.44,8.56,1.23,.21,black);b(89.22,2.68,22.46,1.4,1.16,.19,ice);
   });
   // Popcorn in an old enamel bowl on the low coffee table.
    c(56.5,8.53,57.36,2.86,2.35,red,18,1.85);loop29(56.5,9.75,57.36,2.83,.14,cream);
    c(56.5,9.66,57.36,2.69,.2,honey);col(56.5,8.61,57.36,4.72,2.56,4.72);
    for(let j=0;j<19;j++){
     let r=2.25*Math.sqrt(j/19),a=2.4*j;
     o(56.5+r*sin(a),10.01-r*.089,57.36+r*cos(a),.285,.282,.29,j%4?cream:0xffdb81,1)
    }
    for(let [x,z] of [[51,58],[54,59.21],[60.31,58.14]])o(x,7.61,z,.263,.228,.23,cream,1)
   }else if(i===3){
    // The plant press, trowel and a trail of soil leading to the potting bench.
    art(83,15.09,97.6,10.2,7.26,24,'floor').rotation.y=-.21;
    props30(90,15.07,96,.607,({rod,o})=>{
    rod(90,15.46,93,90,15.46,97.36,.27,silver);rod(90,15.48,97.36,90,15.48,100.82,.53,oak);
    o(90,15.37,92.38,1.11,.23,2.11,silver,1);
   });
   for(let j=0;j<12;j++){
     let x=81+4*sin(j*1.73),z=90-j*.96;
     o(x,.16,z,.34,.19,.26,j%2?cocoa:walnut)
    }
    // Woven swing back, arm supports and two-point rope suspension.
    for(let j of sides){
      const z=49+13*j;
      for(let x of [79.56,89.5]){
       rod(85,31.88,49+17*j,x,13.09,z,.19,cream);
       b(x,10.76,z,.88,4.81,1.18,oak)
      }
      for(let y of [9.33,12.31,13.41])b(79.56,y,z,1.08,.41,1.42,teal)
    }
    for(let y of [11.3,13.32,15.34,17.36])b(90.13,y,49,.38,.64,26.81,oak);
    // Hanging baskets above the long potting steps, out of jump range.
    for(let [x,y,z] of [[8.67,32,63],[12.5,36,42]]){
      c(x,y,z,4.56,4.88,teal,22,2.41);c(x,y+2.37,z,4.88,.63,honey);
      c(x,y+2.74,z,4.56,.14,cocoa);
      for(let j=0;j<3;j++){
       let a=j*tau/3;
       rod(x+4.71*sin(a),y+2.37,z+4.71*cos(a),x,47,z,.12,brass)
      }
      rod(x,46.89,z,x,49.91,z,.2,brass);
      for(let j=0;j<9;j++){
       let a=2.4*j,dx=sin(a),dz=cos(a);
       let m=o(x+3.91*dx,y+3.11+sin(3*j),z+3.91*dz,1.34,2.68,.45,j%2?leaf:green,1);
       m.quaternion.setFromUnitVectors(up,V(s*dx,.57,t*dz).normalize())
      }
      col(x,y,z,7.31,5.42,7.31)
    }
    // A daisy dropped onto the picnic mat.
    props30(42,.1,97,.41,({rod,o})=>{
    rod(42,.21,97,45,.19,94,.14,green);for(let j=0;j<7;j++){
      let a=j*tau/7;o(42+1.27*cos(a),.26,97+1.27*sin(a),.77,.21,.54,white,1).rotation.y=-a*s*t
    }o(42,.39,97,.68,.27,.71,gold,1)
   });
   
   }

   if(i===4){
    // Work lights above the circuit. Shaded inspection strips illuminate the secondary course.
    for(let x of [27,83])pendant(x,55,39,teal);
    for(let [x,z] of [[86,53],[77,31],[38,31],[26,53],[40,76],[70,76]]){
      b(x,6.42,z,6.82,.32,1.66,steel);
      b(x,6.19,z,6.43,.27,1.19,light);
      warm(x,.04,z,17,15)
    }
    // Two handmade starting controllers at the broad clear corners of the board.
    for(let [x,z,k] of [[22.5,25,red],[87,86,teal]]){
      props30(x,9.46,z,.496,({b,c,o,rod})=>{
    b(x,10.41,z,8.21,1.94,7.03,k,true,.72);b(x,11.49,z,6,.37,5.14,ink);
      c(x,11.92,z,1.39,.68,rubber);rod(x,12,z,x+.63,14.42,z,.39,silver);
      o(x+.63,14.58,z,1.34,1.41,1.34,k);
      for(let j of sides)c(x+2.57*j,11.77,z+1.87,.42,.24,cream);
      let dz=x>55?1:-1;
      rod(x,10.17,z+dz*3.42,x,9.74,z+dz*5.8,.18,black);
      rod(x,9.74,z+dz*5.8,x,9.59,z+dz*6.59,.18,rubber)
   });
   
    }
    // Infield flags and service tents clear of the live lanes.
    for(let x of [46,64]){
      let z=x===46?43:67;
      for(let j of sides)for(let k of sides)rod(x+j*3.8,9.46,z+k*2.41,x+j*3.8,14.41,z+k*2.41,.16,silver);
      for(let n=0;n<7;n++){
       b(x-4.11+n*1.37,14.41,z,1.36,.33,6.87,n%2?cream:x===46?red:teal);
       for(let j of sides)b(x-4.11+n*1.37,13.91,z+j*3.33,1.36,.98,.35,n%2?cream:x===46?red:teal)
      }
      col(x,14.4,z,9.42,.31,6.94)
    }
   }else if(i===5){
    // Reading chair. Its low seat is turned towards the telescope, leaving a
    // passage along both sides and access to the books at its foot.
    let x=14,z=54,velvet=0x514b87;
    for(let u of sides)for(let v of sides)b(x+6.53*u,2.01,z+7.71*v,1.81,4,1.81,walnut,true);
    b(x,4.63,z,18.94,3.45,20.97,velvet,true,1.11);
    b(x+1.76,7.52,z,15.51,3.78,15.77,0x7166a6,true,1.57);
    b(x-7.14,13.27,z,5.37,16.52,20.67,velvet,true,2.2);
    b(x-4.23,14.84,z,3.47,11,15.92,0x7166a6,true,1.68);
    for(let j of sides){
     b(x+1.1,9.67,z+j*9.03,16.34,6.74,4.23,velvet,true,1.92);
     rod(x-5.41,12.65,z+j*9.03,x+7.82,12.65,z+j*9.03,1.63,0x69589a,13);
     for(let u of [16.36,18.38])o(11.49,u,54+3.11*j,.27,.31,.31,brass)
    }
    b(x-.94,12.82,z,3.14,7.7,8.92,honey,true,1.46).rotation.z=s*.29;
    b(18.49,9.61,54,6.88,.46,8.41,ink);art(18.49,9.88,54,6.4,7.94,17,'floor');
    shade(x,z,29,36);
    // Small finder scope, rack gear and knurled focus wheel.
    rod(44,25.04,52,44,27.62,52,2.2,steel);
    for(let u of [34,45])rod(44,31.08-(u-34)*.27,u,49,31.08-(u-34)*.27,u,.39,brass);
    rod(49,32.43,29,49,27.58,47,.98,blue,12,.68);
    rod(49,32.43,29,49,32.83,27.6,1.11,brass);
    rod(49,32.83,27.6,49,32.95,27.12,.97,ice);
    rod(40.11,23.36,64,47.89,23.36,64,.37,brass);
    for(let u of [40.11,47.89]){
      rod(u-.41,23.36,64,u+.41,23.36,64,1.49,ink);
      rod(u-.53,23.36,64,u+.53,23.36,64,.76,gold)
    }
    // Pencil stubs and brass dividers by the paper ephemeris.
    props30(90,14.71,14,.562,({c,rod})=>{
    for(let j of sides)rod(90,14.97,11,90+j*2.13,14.97,17,.14,brass);
    c(90,15.04,11,.47,.43,brass);rod(92,14.91,20,97,14.91,19,.27,poppy)
   });
   
   }else if(i===6){
    // Walnut headboard rails and a patchwork foot-end. Leave the crawlway open.
    for(let j of sides){
     let x=31+j*16;
     for(let z of [11,65])for(let y of [2,7,11,30.9]){
      c(x,y,z,1.26,.61,honey);c(x,y+.44,z,1.19,.21,brass)
     }
     b(x+j*1.49,12.77,47,.58,3.21,30.9,red,false,.21);
     art(x+j*1.81,12.77,47,30.4,2.81,20,j>0?'side':'inner')
    }
    b(31,19.67,11.48,28,3.1,.64,oak,false,.25);
    for(let j=0;j<6;j++)b(19.4+4.6*j,19.77,11.91,2.89,1.43,.26,j%2?brass:honey);
    // Little cars on the road quilt. The matching teal one never finished its lap.
    for(let [x,z,k] of [[23.33,34,teal],[23.33,42,red],[39.21,56,blue]]){
     props30(x,14.24,z,.351,({b,c})=>{
    b(x,14.87,z,3.01,1.04,5.1,k,false,.49);b(x,15.62,z-.31,2.52,1.16,2.31,ink,false,.46);
     b(x,16.21,z-.31,2.16,.39,2.12,k,false,.16);
     for(let j of sides)for(let v of sides)c(x+j*1.51,14.81,z+v*1.46,.57,.37,black).rotation.z=pi/2
   });
   
    }
    c(64.88,6.29,27.69,.32,.32,ink).rotation.x=pi/2;
    b(64.88,5.91,27.71,.34,.57,.26,ink);
    rod(64.88,5.84,27.8,64.18,4.76,27.88,.14,red);
    // Elsie's folded paper pennant template and box of colored pencils.
    props30(99,15.04,87,.497,({c,rod})=>{
    c(99,16.74,87,1.63,3.47,mint);
    for(let j=0;j<6;j++){
     let a=j*2.4;let u=99+1.62*sin(a),v=87+1.62*cos(a),l=21.54+sin(j*3);
     rod(99+sin(a),18.1,87+cos(a),u,l,v,.162,paint[j],6);rod(u,l,v,u+.11*sin(a),l+.61,v+.11*cos(a),.162,honey,6,.04)
    }
   });
   art(84.17,15.06,93.36,6.88,5.58,0,'floor').rotation.y=.19;
    // Loose stitches and a red scarf on Buttons, unbroken route to the missing eye.
    c(31,2.86,58,1.44,.57,red);b(30.17,2.1,59.28,.63,1.68,.3,poppy,false,.14);
    for(let j of sides)o(31+1.56*j,2,58.7,.72,1.17,.74,honey,1).rotation.z=-s*j*.56
   }else if(i===7){
    pendant(55,53,39.2,teal)
   }
   return {X,Y,Z,g,live,s,t,b,c,o,col,rod,art,framed,spot,goal,pad,sparkAt,prize,shade,rug,body,table,stool,boxes,crate,books,shelf,plant,lamp,cup,play,props30}
 }
 function racer(q,body,glow=false){
  roundBox(q,0,1.42,0,8.65,1.67,3.74,body,.51);
  roundBox(q,-.8,2.49,0,3.86,1.63,3.2,ink,.48);
  roundBox(q,-.83,3.23,0,3.83,.43,3.26,body,.21);
  cube(q,-.77,3.47,0,3.81,.05,.61,cream);
  cube(q,2.57,2.28,0,2.92,.06,.62,cream);
  for(let z of sides){
   cube(q,.12,1.38,z*1.88,7.8,.28,.08,cream);cube(q,-1.15,2.64,z*1.618,.18,.89,.11,body);
   cube(q,-3.58,2.58,z*1.17,.31,.97,.25,steel);
   for(let x of [-2.73,2.71]){
    for(let [r,d,u,k] of [[1.05,.85,1.87,black],[.67,.2,2.34,cream],[.39,.18,2.46,red],[.19,.13,2.56,gold]]){
     cyl(q,x,1.08,z*u,r,d,k,r>.5?20:12).rotation.x=pi*.5
    }
   }
   cyl(q,4.31,1.51,z*1.08,.39,.36,glow?light:gold,9).rotation.z=pi*.5;
   cube(q,-4.31,1.57,z*1.22,.16,.39,.62,poppy)
  }
  cube(q,-3.77,3.1,0,.98,.32,4.16,body);cube(q,0,.81,0,8.94,.37,3.71,silver);
  cube(q,4.43,1.28,0,.14,.5,1.17,rubber)
 }
 function key(q){
  for(let j of sides)mesh(q,new T.TorusGeometry(.58,.171,6,12),gold,.57*j,.61,0);
  cube(q,0,-.48,0,.33,1.58,.41,gold);cube(q,.29,-1.05,0,.76,.29,.42,gold);
  cube(q,.21,-.59,0,.46,.2,.42,gold)
 }
 function wind(m,x,y,z,k=.8){
   let top=m.position.y;
   h.tick((dt,t,p)=>{if(abs(p.x-x)>105||abs(p.z-z)>110||abs(p.y-y)>47)return;
     m.rotation.y=t*k;m.position.y=top+.24*sin(t*2.54)})
 }
 // 1. A pencil drawing was left on Elsie's bench. A real roadster waits on the lift.
 {
  const {X,Y,Z,g,live,b,c,o,col,rod,art,framed,spot,goal,pad,sparkAt,prize,shade,rug,body,table,stool,boxes,books,shelf,lamp,cup,props30,play}=furnish(0,'Race workshop');
  rug(51,59,60,47,4);framed(20,27,2.67,26,23,8);
  framed(108.84,28,29,23,28,2,'inner');framed(86,37,109.7,23,15,12,'end');
  // A pegboard on the solid wall, a row of hand tools and a red metal chest.
  b(91.5,27.3,3,31,25,1.12,walnut);art(91.5,27.3,3.64,30,23.6,14);
  for(let j=0;j<6;j++){
   let x=79.5+j*4.7,y=33.7-1.63*(j%3);
   props30(x,y,3.66,j<3?.61:.422,({b,c,rod})=>{
   rod(x,y,4.43,x,y-7.6,4.44,.45,steel,7);
   if(j<3){
     for(let k of sides)rod(x,y-.5,4.43,x+1.18*k,y+1.28,4.43,.61,silver,6);
     c(x,y-7.62,4.43,1.05,.54,steel,12).rotation.x=pi/2
   }else{
     b(x,y-6.77,4.43,1.68,4.56,1.45,j%2?poppy:teal,false,.45);
     b(x,y+1.12,4.43,.83,2.27,.46,silver)
   }
   });
  }
  b(91,8.86,10.2,28,17.7,14.1,red,true,.82);
  b(91,17.89,10.2,29,1,14.78,rubber,true);
  for(let j=0;j<5;j++){
   b(91,2.14+j*3.13,17.44,26,2.77,.4,poppy);
   b(91,2.81+j*3.13,17.93,20,.46,.65,silver)
  }
  for(let j=0;j<5;j++){
   let x=81+j*4;
   c(x,20.28,11,1.61,3.79,pick());c(x,22.25,11,1.29,.44,cream);c(x,22.62,11,.37,.43,ink,7)
  }
  shade(91,10,40,24);
  // Realistic tyre stacks make a staircase that works with the basic jump.
  function tires(x,z,n){
   for(let j=0;j<n;j++){
     c(x,j*3.61+1.81,z,5.5,3.44,rubber,17);c(x,j*3.61+.5,z,5.57,.32,black,17);c(x,j*3.61+2.87,z,5.57,.25,black,17)
   }
   c(x,3.61*n-.027,z,4.02,.11,steel,16);c(x,3.61*n+.055,z,2.53,.09,ink,15);
   col(x,n*1.805,z,9.4,n*3.61,9.4);shade(x,z,18,18)
  }
  for(let j=1;j<=5;j++)tires(16.2,88.7-j*11.13,j);
  table(40,16,61,21,19,honey);
  lamp(15,19,10,teal);cup(24,19,13,cream);books(64,19,12,3);
  art(34,19.08,20.7,10,9,1,'floor');art(55,19.07,17.5,9.74,11,2,'floor');
  rod(31,19.21,24,34,19.21,24.46,.083,gold,6);rod(34,19.21,24.46,34.28,19.21,24.5,.084,honey,6,.017);
  for(let j of [32,61]){b(j,17.7,27.74,9,3,2,blue,true);c(j,16.2,28,.4,4.5,silver)}
  stool(69,36,10,red);pad(47,33,36);
  let sketch=body(34,21.4,21,q=>starStamp(q,0,0,0,.88,light));wind(sketch,X(34),Y(21),Z(21));
  sketch.visible=!flags('sketch');
  goal('sketch','For Flick','Look for a pencilled car on the workbench. The stack of tires goes up like stairs.',34,20,21);
  spot(34,19.9,21,'Read the sketch',()=>{
    sketch.visible=false;take('sketch','For Flick');
    h.say('A pencilled sketch','Elsie drew a racer with a headlamp big enough to light the whole street. “For Flick.” Its lens is upstairs by the telescope. Its motor needs the spare spring from her alarm clock.')
  });
  // Scissor lift, wood blocks, working headlights.
  b(52,1.22,58,34,2.44,17,ink,true,.64);
  for(let j of sides)for(let d of sides)rod(52+10*j,2.21,58+d*6,52-10*j,6.32,58+d*6,.89,red);
  b(52,6.52,58,35,1.16,18,steel,true);b(52,7.17,58,34,.17,17,ink);
  for(let j of sides)b(52,7.29,58+7.1*j,34,.16,.75,gold);shade(52,58,44,27)
  const model=body(52,7.35,58,q=>racer(q,poppy));model.scale.setScalar(2.16);
  col(52,9.76,58,18.77,4.91,8.75);col(50.3,13.4,58,8.23,2.62,6.53);
  const lamps=body(61.76,10.61,58,q=>{for(let j of sides)cyl(q,0,0,j*2.33,.81,.3,light,12).rotation.z=pi/2});
  lamps.visible=flags('build');play(68,7.17,58);
  goal('build','The firefly special','Bring the lens and clock spring to the gold switch on the car lift. Find the pencilled plan first.',68,8,58,()=>flags('sketch'));
  spot(68,8.5,58,'Test the headlights',()=>{
    if(flags('build'))return h.say('Night shift','Flick takes the little red car out at sundown. You can race it upstairs in the Slot car club.');
    if(!flags('sketch'))return h.say('Two empty sockets','The headlamp has no glass. Something is missing from the motor. Has Elsie left any drawings on her workbench?');
    if(!flags('lens')||!flags('spring'))return h.say('Two empty sockets',!flags('lens')?'No glass yet. Try the brass telescope in the Stargazer’s den upstairs.':'We need the spare spring hidden inside the alarm clock. Look beside Elsie’s bed.');
    lamps.visible=true;sparkAt(62,11,58);take('build','The firefly special',850);h.say('The firefly special','Two golden beams light up the workbench. The slot track upstairs has a starting gate with Flick’s name on it. Can you outrun his car?')
  },4.2);
  boxes(74,55,1,6);boxes(10,97,3,10);boxes(23,99,2,9);
  shelf(88,102,29,26,3,teal);
  for(let j=0;j<5;j++)prize(39+j*5,.095,83,j%2?'block':'can',pick());
  prize(15,18.1,33,'gift',gold);prize(90,0,82,'balloon',red);
  yield
 }
 // 2. A sunlit 1950s breakfast nook with a working spring-loaded toaster.
 {
  const {X,Y,Z,g,live,b,c,o,col,rod,art,framed,spot,goal,pad,sparkAt,prize,shade,rug,body,table,stool,boxes,books,shelf,lamp,cup,props30,plant,play}=furnish(1,'Breakfast kitchen');
  rug(63,63,56,58,5);
  // Tall icebox with chrome pulls and snapshots held up by magnets.
  b(89,16.99,10.3,16.41,33.95,14.11,teal,true,1.23);
  for(let j=0;j<2;j++){
    let y=j?27.68:11.71;
    b(89,y,17.91,16.18,j?11.39:20.27,1.89,mint,true,.83);
    for(let d of sides)b(83.14,j?25.94+d*1.71:18.17+d*1.79,19.18,.54,.46,.97,silver,false,.17);
    rod(83.14,j?24.04:16.2,19.59,83.14,j?27.84:20.15,19.59,.216,silver,14);
    art(89+2*j,13+j*13,18.94,3.31,3.82,10+j);
    o(89+2*j,14.63+j*13,19.09,.34,.34,.22,j?red:gold,1)
  }
  b(89,.73,10.68,16.28,1.41,15.51,ink);shade(89,10,25,25);
  for(let u of [84,86.49,88.98,91.47,93.96])b(u,.79,18.5,1.81,.14,.14,silver);
  framed(109,28,29,17,22,13,'inner');framed(108.83,23,90,19,21,10,'inner');
  function unit(x,z,side,blank=false){
   b(x,7.33,z,16.21,14.65,16.21,teal,true);
   b(x,15.1,z,16.38,1.21,16.38,cream,true);
   if(blank)return;
   for(let j of sides){
    b(x+(side?8.13:3.79*j),7.89,z+(side?3.79*j:8.13),side?.42:7.13,12.14,side?7.13:.42,mint);
    b(x+(side?8.33:3.79*j),7.89,z+(side?3.79*j:8.33),side?.15:5.66,10.1,side?5.66:.15,0x6dbfa8);
    b(x+(side?8.43:3.79*j),7.89,z+(side?3.79*j:8.43),side?.14:5.31,9.61,side?5.31:.14,0x89d9bb);
    o(x+(side?8.69:1.44*j),10,z+(side?1.44*j:8.69),.38,.38,.38,brass,1)
   }
  }
  unit(12.43,12.43,false,true);
  for(let j=1;j<=3;j++)unit(12.43+j*16.45,12.43,false);
  for(let j=1;j<=4;j++)unit(12.43,12.43+j*16.45,true,j===2);
  // Narrow service chases below the window boards, with solid worktops above.
  b(35.43,7.31,3.21,66.02,14.6,2.19,teal,true);
  b(3.21,7.31,46.19,2.19,14.6,83.36,teal,true);
  b(35.9,15.1,3.11,68.1,1.21,2.24,cream,true);
  b(3.11,15.1,45.28,2.24,1.21,82.02,cream,true);
  shade(35,14,85,26);shade(14,57,26,79);
  b(42,15.86,13,19.44,.23,13.22,steel);
  b(42,16.04,13,17.21,.21,11.62,ink);
  for(let j of sides){b(42+7.86*j,16.27,13,1.57,.51,11.7,silver);b(42,16.27,13+5.13*j,16.83,.51,1.42,silver)}
  b(42,16.16,13,14,.25,8.34,steel);
  c(42,16.32,13,1.49,.11,ink);
  rod(42,16,7.9,42,21.38,7.9,.244,silver,12);rod(42,21.38,7.9,42,21.38,12,.244,silver,12);c(42,20.9,12,.29,1.18,silver);
  for(let j of sides){c(42+j*3,16.77,7.74,.51,1.22,silver);c(42+j*3,17.38,7.74,.37,.12,j>0?red:blue,14)}
  plant(60,15.71,14,3.74,red);framed(18,30,2.68,20,14,11);
  for(let j=0;j<4;j++){let x=14+3.7*(j%2?1:-1),z=46+3.7*(j<2?1:-1);c(x,15.88,z,3,.22,black);c(x,16.04,z,2.2,.16,steel)}
  props30(10,15.71,42,.572,({c,o})=>{
    c(10,18.3,42,3.46,4.63,red,15);c(10,20.78,42,3.65,.49,silver);o(10,21.32,42,.89,.61,.89,black,1);
   },10.3,16.17,42.3);
   for(let j=0;j<3;j++){
    props30(11,15.71,54,.619,({b,art})=>{
    b(11,20.35,54+j*4.25,6,9.28,3.81,[honey,mint,red][j],true);
    art(14.06,20.45,54+j*4.25,3.41,6.87,13,'side')
   });
   
  }
  // A broad tabletop with pancakes, a berry bowl, half-read paper and six cans.
  table(62,64,40,35,13.8,honey);
  for(let [x,z] of [[33,66],[89,68],[73,90]]){
    stool(x,z,8.34,teal);if(z>78){for(let d of sides)b(x+d*2.48,12.47,z+3.26,.59,9.92,.65,walnut,true);
     b(x,15.43,z+3.33,7.31,3.82,.81,teal,true,.37);b(x,17.28,z+3.33,7.74,.57,.97,mint,false,.22)}
  }
  cup(74.8,13.828,57.97,red,.81);cup(49.2,13.828,56.4,teal);
  art(51,13.891,72.55,6.87,6.73,23,'floor');
  // The fruit bowl gives the cutlery a recognisable scale at floor height.
  c(62,14.77,68.5,2.48,1.86,teal,24,1.52);
  mesh(g,new T.TorusGeometry(2.46,.074,5,24),honey,X(62),Y(15.68),Z(68.5)).rotation.x=pi/2;
  c(62,15.67,68.5,2.29,.12,ink);
  col(62,15.05,68.5,4.47,2.49,4.47);
  for(let j=0;j<7;j++){
   const x=62+sin(j*2.4)*1.57*sqrt(j/6),z=68.5+cos(j*2.4)*1.57*sqrt(j/6),y=16.64-j*.145;
   o(x,y,z,.79,.71,.74,j%2?red:gold);
   rod(x,y+.52,z,x+.09,y+1.016,z,.049,walnut,6);
   o(x-.16,y+.73,z,.19,.074,.39,green,1).rotation.y=j
  }
  for(let j=0;j<6;j++){
   const x=47+5.97*j,id='tin'+j;
   prize(x,13.83,78,'can',j%2?gold:poppy,()=>{
    let n=h.get('cans')|0;if(n&1<<j)return;
    n|=1<<j;h.set('cans',n);
    if(n===63){sparkAt(62,16,78);take('pantry','Tin can diner',640)}
    else h.toast('Tin can diner',n.toString(2).replace(/0/g,'').length+' of 6 knocked down')
   })
  }
  goal('pantry','Tin can diner','Knock down all six tins in a row on the breakfast table.',62,15,78);
  // Pop up toast gently lifts a standing toy, then launches it.
  const tx=12.52,tz=77.5;
  b(tx,17.49,tz,5.78,3.56,3.64,poppy,true,.62);
  b(tx,16.12,tz,5.83,.42,3.72,steel,false,.17);
  b(tx,19.23,tz,5.13,.23,3.12,silver,true,.11);
  for(let d of sides)b(tx,19.36,tz+d*.64,3.31,.11,.56,ink);
  b(15.43,17.75,tz,.14,1.94,.26,ink);
  b(15.77,18.42,tz,.94,.25,.79,ink,true,.09);
  for(let j=0;j<3;j++)o(tx-1.09+j*.69,17.38,tz+1.84,.22,.22,.138,j===1?light:cream);
  c(tx+1.32,17.18,tz+1.81,.47,.34,steel,20).rotation.x=pi/2;
  b(tx+1.32,17.38,tz+2,.055,.26,.045,ink);
  rod(9.72,16.06,tz,6,15.86,76,.1,ink);
  rod(6,15.86,76,3,16.11,76,.1,ink);
  rod(3,16.11,76,1.65,18.8,78,.1,ink);
  b(1.49,19,78,.31,2.12,1.59,cream);o(1.88,18.8,78,.4,.34,.34,ink);
  const toast=body(tx,19.36,tz,q=>{
   for(let d of sides){
    roundBox(q,0,0,d*.64,2.51,.97,.392,oak,.186);
    roundBox(q,0,-.01,d*.64,2.26,.73,.398,0xffcd70,.141)
   }
  });
  col(tx,19.58,tz,2.41,.54,1.56);
  boxes(27,94,1,5.7);pad(27,77.5,40);pad(53,38,31);
  let launch=-9;
  spot(12.52,20.66,77.5,'Pop toast',()=>{
   launch=time;vel.y=38;grounded=false;sfx('pad');sparkAt(12.52,20.31,77.5)
  },3.9);
  h.tick(()=>toast.position.y=19.36+Math.max(0,sin(clamp((time-launch)*6.31,0,pi)))*1.07);
  // A recipe written by hand is tucked up on the narrow cookery shelf.
  b(19,33.48,104.82,29,1.04,11.23,honey,true,.21);b(15.7,33.57,96.46,12.9,.86,5.49,honey,true,.17);for(let u of [11,20.4]){b(u,33.08,99.17,.71,.27,2.73,walnut);rod(u,32.91,96.54,u,32.91,102.5,.11,brass)};
  for(let u of [9,29]){b(u,29.25,110.01,.71,7.51,1.36,walnut);rod(u,25.76,109.41,u,32.96,100.05,.36,walnut)}
  for(let j of [0,1]){
   let x=24+j*6.34;props30(x,34,104,.51,({c,b,o})=>{
    c(x,37.33,104,3,6.71,j?teal:poppy);c(x,40.86,104,3.18,.67,cream);
   o(x,41.65,104,.87,.91,.87,gold);b(x,37,101,3.67,2.61,.22,cream)
   });
   
  }
  books(10,34,106,3,7);
  let card=body(15.7,35.13,102,q=>{
   roundBox(q,0,0,0,5.23,3.52,.29,cream,.14);
   for(let n=0;n<4;n++)cube(q,-.33,.97-.59*n,.18,2.5+.73*cos(n*3),.24,.12,n?cocoa:red);
   mesh(q,small,red,1.67,-.57,.23).scale.set(.54,.52,.22)
  });card.scale.setScalar(.65);card.visible=!flags('recipe');card.rotation.set(-.22,pi,0,'YXZ');
  goal('brunch','The secret ingredient',()=>flags('recipe')?'Read the clipping over the breakfast table’s newspaper.':'Use the pad beside the red toaster. Pop the toast to reach the cookbooks on the high wall shelf.',15.7,34.3,100);
  pointTask('brunch',()=>flags('recipe')?h.world(X(51),14,Z(71)):h.world(X(15.7),34,Z(100)));
  spot(15.7,35,100,'Take the recipe',()=>{
   card.visible=false;h.set('recipe');sparkAt(15.7,35,100);
   h.say('Granddad’s recipe','“A drop of hot sauce on the last pancake. Don’t tell Elsie!” The clipping has been torn out of the newspaper on the breakfast table.')
  },4.3,()=>!flags('recipe'));
  spot(51,14.71,71,'Match the torn page',()=>{take('brunch','The secret ingredient',685);
    h.say('An ink-stained corner','The edges line up. In the margin Elsie wrote “I know. I put in two.” There’s a little ring of syrup around the date of the derby.')
  },4.32,()=>flags('recipe')&&!flags('brunch'));
  boxes(92,96,3,9);boxes(80,98,2,8);prize(87,.08,39,'gift',aqua);prize(32,.07,27,'balloon',gold);
  yield
 }
 // 3. A stolen frame of home video and a very well-used sofa.
 {
  const {X,Y,Z,g,live,b,c,o,col,rod,art,framed,spot,goal,pad,sparkAt,prize,shade,rug,body,table,stool,boxes,books,shelf,lamp,cup,props30,plant,play}=furnish(2,'Family lounge');
  rug(50,57,69,80,5);shelf(18,8,26,29,4,walnut);
  table(76,16,41,16,8.13,walnut);
  // CRT, bunny ears, a pair of speakers and a row of worn tapes.
  const frames=[];
  props30(76,8.13,16,.638,({b,c,o,art,rod})=>{
  b(76,19,16,31.3,21.66,13.6,walnut,true,1.6);
  b(76,19,22.86,30.21,20.16,1.84,oak,false,.72);
  b(73,19,23.98,21.37,16.3,.79,rubber,false,.36);
  for(let j of sides){
   rod(76,29.9,16,76+j*8.22,40.41,16,.22,steel,7);o(76+j*8.22,40.41,16,.38,.38,.38,silver,1);
   c(87.5,23+j*1.64,24.3,1.36,1.21,brass,14).rotation.x=pi/2;
   c(87.5,23+j*1.64,25.01,.89,.36,ink,9).rotation.x=pi/2;
  }
  for(let j=0;j<8;j++)b(87.45,12+.83*j,23.86,5,.49,.61,ink);
  art(73,19,24.39,19.99,14.41,22);
  for(let j of [10,11,8]){
   let p=art(73,19,24.41,20.01,14.4,j);live.add(p);p.visible=false;frames.push(p)
  }
  });
  for(let j of sides){
   let x=76+j*26;
   props30(x,0,16,.728,({b,c,o})=>{
   b(x,9,16,9.7,18,11,ink,true,.45);
   for(let y of [5.69,13.34]){
    c(x,y,21.67,3.26,.81,steel,14).rotation.x=pi/2;
    c(x,y,22.15,2.83,.4,rubber,14).rotation.x=pi/2;
    o(x,y,22.26,1.05,1.05,.58,cream,1)
   }
   });
   shade(x,16,13.4,16)
  }
  let channel=h.get('memory')?2:-1,next=0;
  if(channel>=0)frames[channel].visible=true;
  play(76,.1,29);
  const tape=body(40,.59,74.5,q=>{
   roundBox(q,0,0,0,4.71,1,2.8,black,.23);
   for(let j of sides)cyl(q,j*1.13,.536,.21,.65,.13,cream,12);
   cube(q,0,.57,-.96,3.6,.15,.38,poppy)
  });tape.scale.set(.723,.564,.669);tape.position.y=.37;tape.visible=!flags('vhs');
  goal('memory','The missing frame','An old tape slipped beneath the couch. Put it in the television by the window.',40,.81,74.5);
  pointTask('memory',()=>flags('vhs')?h.world(X(76),.96,Z(29)):h.world(X(40),.92,Z(74.5)));
  spot(40,.92,74.5,'Pull out a tape',()=>{
   tape.visible=false;h.set('vhs');sparkAt(40,.82,74.5);h.say('Our first derby','One reel is wound almost to the end. A bit of masking tape on the spine says “Do NOT record over this, Dad!”')
  },3.53,()=>!flags('vhs'));
  spot(76,.96,29,'Play the home movie',()=>{
   if(!flags('vhs'))return h.say('An empty tape deck','One black tape is missing. The remote is on the sofa. Could the tape have fallen through the cushions?');
   channel=0;next=time+1.83;frames.forEach((e,j)=>e.visible=j===0);sfx('shop.winder');
   h.toast('Derby day','Watch the screen. Someone else was there.')
  });
  h.tick((dt,now,p)=>{
   if(next&&time>=next&&p.x<-39&&p.z>13&&p.y<50){
    frames[channel].visible=false;channel++;frames[channel].visible=true;
    if(channel===2){
      next=0;take('memory','The missing frame',590);
      h.say('One frame later','The little car is driving itself. Elsie and her dad are both waving from the stands. There’s a pinpoint of gold behind the wheel.')
    }else next=time+2.25
   }
  });
  // A usable gap runs all the way under the sofa.
  for(let x of [33,74])for(let z of [68.5,81.5])b(x,2.51,z,2.4,5,2.4,walnut,true);
  b(53.5,6.7,74.5,48,3.6,19,teal,true,1.62);shade(53.5,74.5,61,36);
  b(53.5,14.31,82.5,48,12.2,5,teal,true,1.72);
  for(let j=0;j<3;j++){
    let x=40.5+13*j;
    b(x,9.83,72,12.83,3.18,15.7,0x2c9b98,true,1.26);
    b(x,15.81,78.83,12.93,9.2,4.27,0x2c9b98,true,1.79);
    for(let k of sides)o(x+k*3,16.84,76.75,.4,.39,.27,teal,1)
  }
  for(let j of sides){
   b(53.5+j*21.47,11.96,73.5,5,9.18,18.4,teal,true,1.53);
   // Throw pillows rest on the seats and lean back into the tufted cushions.
   b(53.5+j*15.2,14.67,74.72,6.47,7,3.11,j>0?gold:poppy,true,1.41).rotation.set(-.24,0,j*.17)
  }
  props30(53,11.42,71.5,.495,({b})=>{
    b(53,11.93,71.5,2.1,.88,5.74,ink,true,.35);
  for(let j=0;j<4;j++)for(let k of sides)b(53+k*.47,12.46,70+j*1.01,.58,.17,.49,j?poppy:cream);
   });
   table(53,53,30,17,7.34,honey);cup(62,7.34,55,red);books(45,7.34,52,3,8);
  b(54,7.52,50,6.5,.36,7.87,cream);art(54,7.73,50,6.1,7.3,8,'floor');
  stool(80.5,57,3.76,teal);table(89,90,15,14,13,walnut);lamp(89,13,90,red);plant(35,0,17,6.29,honey);
  framed(109,28,29,20,24,10,'inner');framed(109,29,91,23,18,11,'inner');
  framed(23,24,109.67,19,21,8,'end');framed(85,31,109.65,20,14,10,'end');
  // Working gramophone with flared brass horn.
  table(13,84,16,28,13,oak);
  b(13,14.19,86,9.42,2.38,9.38,walnut,true,.31);
  b(13,15.42,86,9.51,.21,9.43,oak,true);
  c(13,15.66,86,2.92,.21,black,30);c(13,15.79,86,.85,.07,poppy,20);
  rod(9.41,15.48,82.51,9.41,18.54,82.51,.43,brass);
  rod(9.41,18.47,82.51,13.47,21.68,82.51,.44,brass,16,1.05);
  rod(13.47,21.68,82.51,16.87,24.09,82.51,1.06,brass,20,3.48);
  rod(16.87,24.09,82.51,17.23,24.34,82.51,3.63,gold,22);
  rod(17.23,24.34,82.51,17.31,24.39,82.51,3.41,walnut,22);
  let disk=body(13,15.79,86,q=>cube(q,1.53,0,0,.87,.068,.21,cream));
  play(14,13,95);
  let spin=flags('gram');
  const arm=body(9.42,15.52,89.54,q=>{
    cyl(q,0,.57,0,.57,1.21,brass,12);
    cube(q,1.83,1.23,1.66,.37,.33,4.97,brass).rotation.y=.84;
    cyl(q,3.72,.86,3.29,.16,.83,silver,8)
  });
  arm.scale.setScalar(.64);arm.visible=flags('gram');
  goal('gram','A groove in time',()=>flags('fell')?'Take the needle to the turntable by the sofa.':'The gramophone lost its needle. Search the red pincushion on the sewing table, then wind the record in the lounge.',14,14,95);
  pointTask('gram',()=>flags('fell')?h.world(X(14),14,Z(95)):h.world(82,66.14,71));
  spot(14,14,95,'Wind the turntable',()=>{
    if(!flags('fell'))return h.say('An empty tonearm','“We borrowed the needle for the sewing machine. Check the red pincushion on the table in the loft!”');
    arm.visible=true;spin=!spin;sfx(spin?'carousel.wind':'button');
    if(!flags('gram')){take('gram','A groove in time',645);h.say('A tiny voice','The record crackles. “Lap number nine. You can do it, Elsie.” Her father recorded the entire race.');return}
    h.toast('Turntable',spin?'A speck of dust dances on the needle.':'The platter winds down.')
  });
  h.tick((dt)=>{if(spin)disk.rotation.y+=dt*4.6});
  pad(13,103,32);
  boxes(25.2,96,1,5.9);pad(25,72,32);pad(55,31,42);
  for(let j=0;j<3;j++)prize(7+j*5,0,33,'block',pick());
  prize(64,29.89,16,'gift',mint);prize(65,7.4,48,'can',aqua);prize(24,0,61,'balloon',poppy);yield
 }
 // 4. Bright bird room. Three mechanical fireflies are sleeping among the plants.
 {
  const {X,Y,Z,g,live,b,c,o,col,rod,art,framed,spot,goal,pad,sparkAt,prize,shade,rug,body,table,stool,boxes,books,shelf,lamp,cup,props30,plant,play}=furnish(3,'Sunroom');
  rug(56,49,53,57,4);
  framed(19,28,2.73,24,17,12);framed(109,27,93,19,25,11,'inner');
  // Tiered greenhouse staging. Each step is under five toy-units higher.
  for(let j=0;j<5;j++){
   const z=82-j*13,y=4.05+j*4.06;
   b(28,y*.5,z,2.05,y,11.7,oak,true);b(7,y*.5,z,1.81,y,11.7,oak,true);
   b(18.5,y-.83,z,25,1.66,12.85,honey,true);
   b(18.5,y-.46,z+5.64,25,1.04,1.67,teal);
   plant(13,y,z,3.53,j%2?teal:poppy,j%2===0);
   shade(17,z,34,31)
  }
  table(53,14.5,42,16,20.32,teal);
  for(let j=0;j<3;j++)plant(39+9.2*j,20.32,13,3.2,[gold,orchid,teal][j],j===2);
  pad(36,28,38);boxes(90,14,2,10);plant(92,14.4,14,4.25,blue);
  // Swing for two on a bentwood frame.
  for(let j of sides){
   let z=49+17*j;
   for(let d of sides)rod(85+d*11,.27,z,85,32,z,.87,walnut);
   rod(85,30.86,z,85,32.96,z,.42,brass);
   b(84,12.81,49+j*13,14,.87,1.31,honey);
   b(84,10.33,49+j*13,12,.71,1,teal)
  }
  rod(85,32,29,85,32,69,.92,oak);
  b(85,8.2,49,14,1.52,29,oak,true);
  for(let j=0;j<6;j++)b(91,13.49,37.5+j*4.57,1.64,9,4.12,honey,true);
  b(84,10,49,12,2.17,25,mint,true,.9);shade(85,49,26,44);pad(69,56,30);
  // A stately copper birdcage, open at the front.
  let x=48,z=48;
  c(x,1,z,12.31,2,teal,22);c(x,2.27,z,11.19,.57,brass,22);col(x,1.24,z,20,2.48,20);
  for(let j=0;j<21;j++){
   let a=j*tau/21,dx=sin(a),dz=cos(a);
   if(dz>.74)continue;
   rod(x+10*dx,2.57,z+10*dz,x+10*dx,24,z+10*dz,.21,brass,5);
   rod(x+10*dx,24,z+10*dz,x,31,z,.26,gold,5);
   col(x+10*dx,13,z+10*dz,.77,22,.77)
  }
  for(let y of [3,24])mesh(g,new T.TorusGeometry(10,.45,7,36),gold,X(x),Y(y),Z(z)).rotation.x=pi*.5;
  c(x,30.2,z,2.52,1.96,teal);mesh(g,new T.TorusGeometry(2.55,.39,7,24),brass,X(x),Y(33),Z(z));
  rod(x-10,11,z,x+10,11,z,.62,oak,8);col(x,11,z,19.4,1.14,1.2);
  // Slatted walkway makes the perch a forgiving landing even at walking speed.
  for(let j=0;j<5;j++)b(x,11,z-2.02+j*1.75,13.7,1.14,1.62,j%2?oak:honey,true,.18);
  for(let d of sides){
   rod(x+6*d,10.14,z-2.8,x+6*d,10.14,z+5.81,.37,walnut);
   rod(x+6*d,10.14,z+5.48,x+7*d,24,z+6.87,.13,brass)
  }
  const flight=[];
  for(let j of sides){
   let bird=body(x+4*j,13.46,z,q=>{
    function egg(x,y,z,w,a,d,k){mesh(q,sphere,k,x,y,z).scale.set(w,a,d)}
    egg(0,0,0,1.8,2.23,1.48,j>0?teal:poppy);
    egg(0,2.07,0,1.42,1.5,1.4,j>0?aqua:gold);
    for(let k of sides){mesh(q,small,ink,k*.64,2.46,1.25).scale.set(.22,.26,.21);
      egg(k*1.52,.15,0,.52,1.43,1.37,j>0?blue:red)}
    mesh(q,small,honey,0,1.9,1.56).scale.set(.41,.28,.46);
    cyl(q,0,-.11,-1.45,.14,.65,gold,8).rotation.x=pi/2;
    mesh(q,new T.TorusGeometry(.47,.16,5,14),gold,0,-.11,-1.75);
    for(let d of sides){cube(q,d*.56,-1.97,.31,.35,.32,.79,gold);roundBox(q,d*.33,-.62,-1.85,.63,1.1,2.33,teal,.31)}
   });
   bird.rotation.y=pi;flight.push(bird)
  }
  const started=[null,null];
  const names=['Sparks','Minty'];
  for(let j=0;j<2;j++){
   const u=x+(j?4:-4),dest=j?80:35;
   spot(u,12.29,z,'Wind '+names[j],()=>{
     if(!flags('lights'))return h.say(names[j],'A wind-up bird. Three tiny fireflies are painted on its belly. Maybe the birds need light to see their way home.');
     started[j]=time;h.set('bird'+j);sparkAt(u,13,z);
     sfx('chirp:whistle');if(flags('bird'+(1-j)))take('birds','Flight of the clockbirds',635);
     else h.toast(names[j]+' flies!','Wind the other bird to reunite the pair.')
   },5.1,()=>!flags('bird'+j));
   h.tick((dt,now,p)=>{
    if(!flags('bird'+j))return;
    const m=flight[j];
    let a=started[j]===null?1:clamp((now-started[j])/4.8,0,1);
    // Leave through the front of the cage first, then climb clear of the drink table.
    let t=clamp((a-.31)/.69,0,1),ease=t*t*(3-2*t);
    m.position.set(X(mix(u,dest,ease)),Y(mix(13.46,24+j*3,ease)+7*sin(pi*t)),Z(mix(z,67,clamp(a/.31,0,1))+ease*17));
    m.rotation.y=pi*.5*(1+j*2)*ease+pi*(1-ease)+sin(now*1.34+j)*.16*a;
    m.rotation.z=sin(8*a*pi)*.22
   })
  }
  // A single sunroom roost. Uprights sit outside the table and chair footprints.
  for(let a of [28,87]){
    rod(a,a===28?4.06:.11,84,a,a===28?22:25,84,.55,brass,11);
    c(a,a===28?4.45:.39,84,2.12,.78,brass);col(a,10.68,84,1.16,21.36,1.16)
  }
  rod(28,21.78,84,39,21.78,84,.4,walnut);rod(87,24.8,84,76,24.8,84,.4,walnut);
  goal('birds','Flight of the clockbirds','After winding the fireflies, use the spring pad in front of the cage. Land on the perch between the two birds and turn their keys.',48,12,48,()=>flags('lights'));
  pointTask('birds',()=>h.world(X(flags('bird0')?52:44),12,Z(48)));
  shade(x,z,36,36);pad(48,63,28);
  // Potting bench, boots, compost bin and a chequered picnic throw.
  table(86,95,34,17,15,oak);cup(74,15,95,blue);plant(96,15,95,4.77,red,true);
  for(let a of [0,1]){c(80+a*5,17,90,1.8,4,teal);c(80+a*5,19,90,1.35,.45,brass)}
  stool(96,78,8,green);pad(71,82,34);plant(14,0,99,6.63,honey,true);
  rug(36,94,21,17,7);boxes(32,94,1,7);
  for(let j=0;j<4;j++)prize(46+j*4,.11,81,j===0?'gift':'block',pick());
  prize(26,20.31,26,'can',gold);prize(81,0,18,'balloon',poppy);
  goal('lights','A flock of sparks','Turn the tiny handles on three sleeping fireflies. One likes daisies, one likes swings, one likes tea.',49,4,46);
  for(let [j,u,v,w] of [[0,24,20.29,30],[1,82,11.09,46],[2,40,.14,92]]){
   const m=body(u,v+1.12,w,q=>{
    mesh(q,small,ink,0,0,0).scale.set(.73,.69,.84);mesh(q,small,gold,0,0,-.81).scale.set(.68,.64,.91);
    for(let d of sides){mesh(q,small,aqua,1.05*d,.44,-.36).scale.set(.85,.19,.48);mesh(q,small,cream,d*.32,.22,.72).scale.setScalar(.17)}
    cyl(q,0,.93,0,.11,.73,brass,5);cube(q,0,1.29,0,.89,.19,.19,brass)
   });
   const flag='fly'+j;let start=flags(flag)?-99:null;
   spot(u,v+1.18,w,'Wind the firefly',()=>{
    start=time;h.set(flag);sparkAt(u,v+1,w);sfx('shop.winder');
    const n=[0,1,2].filter(n=>flags('fly'+n)).length;
    if(n===3)take('lights','A flock of sparks',650);else h.toast('A flock of sparks',n+' of 3 are back near the birds')
   },3.46,()=>!flags(flag));
   h.tick((dt,now)=>{
    if(start===null)return;
    let f=clamp((now-start)/3,0,1),a=now*.8+j*2.094;
    m.position.set(X(mix(u,x+6*cos(a),f)),Y(mix(v+1.2,18.24+3*sin(a*2),f)+sin(f*pi)*10),Z(mix(w,z+5*sin(a),f)));
    m.rotation.y=-a+.64
   })
  }
  cup(39,.08,99,cream);yield
 }
 // 5. Elsie's tabletop speedway. The glowing arches are judged in order,
 // so jumping across the infield does not register a lap.
 {
  const {X,Y,Z,g,live,b,c,o,col,rod,art,framed,spot,goal,pad,sparkAt,prize,shade,rug,body,table,stool,boxes,books,shelf,lamp,cup,props30,play}=furnish(4,'Slot car club');
  const sx=55,sz=55,rx=32,rz=28,top=9.35;
  table(sx,sz,81,74,top,teal);
  b(sx,top+.04,sz,80,.07,73,0x61a269);
  function loop(r1,r2,y,k){
   const p=[],ix=[];
   for(let j=0;j<=72;j++){
    let a=tau*j/72,l=j*2;
    for(let r of [r1,r2])p.push(X(sx+sin(a)*(rx+r)),Y(y),Z(sz+cos(a)*(rz+r)));
    if(j)ix.push(l-2,l-1,l,l,l-1,l+1)
   }
   let geom=new T.BufferGeometry();geom.setAttribute('position',new T.Float32BufferAttribute(p,3));geom.setIndex(ix);geom.computeVertexNormals();
   mesh(g,geom,k)
  }
  loop(-7.47,7.47,top+.103,cream);loop(-6.83,6.83,top+.126,rubber);
  loop(-4.21,-3.77,top+.152,black);loop(-2.18,-1.89,top+.173,gold);
  for(let j=0;j<72;j++){
   let a=tau*j/72;
   if(j%2)for(let k of sides){
    let r=k*6.56;
    b(sx+(rx+r)*sin(a),top+.213,sz+(rz+r)*cos(a),2.61,.13,1,red).rotation.y=a
   }
   if(j%3===1)b(sx+(rx+2.25)*sin(a),top+.168,sz+(rz+2.25)*cos(a),2.4,.061,.3,white).rotation.y=a
  }
  let arches=[];
  for(let j=0;j<8;j++){
    const a=j*tau/8,u=sin(a),v=cos(a);
    for(let k of sides){
     let x=sx+u*(rx+7*k),z=sz+v*(rz+7*k);
     c(x,top+5,z,.42,9.9,cream,8);c(x,top+.91,z,.89,1.72,j?teal:red,8);
     col(x,top+5,z,.81,10,.81)
    }
    let x=sx+rx*u,z=sz+rz*v;
    b(x,top+10,z,1.06,2.76,15.31,j?ink:red).rotation.y=a;
    let lamp=body(x,top+10,z,q=>{
     for(let k=-2;k<=2;k++)cube(q,0,0,k*2.58,1.27,1.99,1.86,light)
    });lamp.rotation.y=a;lamp.visible=false;
    arches.push([x,z,lamp]);
    if(!(j%2))col(x,top+10,z,j%4?15:1,2.76,j%4?1:15)
  }
  art(55,top+.261,84,3.78,10.97,0,'floor');
  // Inside the tabletop is a second circuit just tall enough for a toy.
  // The live plate points the way to the next turn.
  const pits=[[86,53],[77,31],[38,31],[26,53],[40,76],[70,76]],strip=body(55,.13,54,q=>{
    for(let k=0;k<pits.length;k++){
      let [x,z]=pits[k],[u,v]=pits[(k+1)%pits.length];
      let len=hypot(u-x,v-z);
      for(let j of sides)cube(q,(x+u)*.5-55+j*(v-z)/len*4,0,(z+v)*.5-54-j*(u-x)/len*4,.42,.11,len+1.84,gold).rotation.y=atan2(u-x,v-z)
    }
  });
  // Signal discs sit just proud of the wood, so fast toys roll straight over.
  const lamps=pits.map(([u,v],j)=>{
    c(u,.18,v,3.32,.33,ink,20);c(u,.36,v,2.74,.13,j?teal:red,20);
    for(let d of sides)for(let n of sides)c(u+1.99*d,.42,v+2.05*n,.17,.15,silver,7);
    let m=body(u,.62,v,q=>{mesh(q,new T.TorusGeometry(2.89,.29,6,20),ice).rotation.x=pi/2;
      starStamp(q,0,0,0,1.78,light,true)});m.visible=false;return m
  });
  for(let [u,v] of [[31,44],[31,63],[53,36],[65,71],[80,58]]){
    c(u,.17,v,1.48,.31,black);c(u,1.41,v,.24,2.29,poppy,14,1.05);c(u,1.61,v,.54,.51,cream,14,.76)
  }
  let run=0,expiry=0,best=h.get('pacetime');
  goal('pit','Pit lane after dark',()=>run?'Run across every glowing plate and cross back over the red one.':'Sprint under the slot-car table. Start on the glowing plate and power the pit lane in 20 seconds.',86,.73,53);
  pointTask('pit',()=>h.world(X(pits[run%6][0]),Y(.7),Z(pits[run%6][1])));
  let delay=0,atFinish=false;
  h.tick((dt,now,p)=>{
    if(now<delay)return;
    if(run&&now>expiry){run=0;h.toast('The pit lights went out','Try the red switch again.') }
    if(atFinish){if(hypot(p.x-X(86),p.z-Z(53))<5)return;atFinish=false}
    let goal=run%6;
    for(let j=0;j<6;j++)lamps[j].visible=j===goal;
    if(p.y<Y(-.25)||p.y>Y(4))return;
    let [u,v]=pits[goal];if(hypot(p.x-X(u),p.z-Z(v))>3.3)return;
    lamps[goal].visible=false;sparkAt(u,1.3,v,aqua);
    if(!run){expiry=now+20;sfx('chirp:whistle');h.toast('Pit lane after dark','Find the next plate. 20 seconds!')}
    else if(run<6){sfx('button');h.toast(run+' / 6 plates',Math.ceil(expiry-now)+' seconds left')}
    if(run===6){
     let elapsed=20-(expiry-now);if(!best||elapsed<best){best=elapsed;h.set('pacetime',best)}
     take('pit','Pit lane after dark',685);sfx('chirp:whistle');
     h.toast('Pit crew ready!',elapsed.toFixed(1)+'s   •   Best '+Number(best).toFixed(1)+'s');
     run=0;delay=now+2.2;atFinish=true;return
    }
    run++
  });
  // Winner's podium and a little audience of painted wooden peg people.
  b(55,top+1.05,55,22,2.1,15,black,true);
  for(let j=-1;j<=1;j++){
   let y=top+(j?3.85:6.11),x=55+j*6.82;
   b(x,(y+top+2)*.5,55,6.71,y-top-2,13,j?red:gold,true);
   for(let u of [-2,1.56]){
    c(x+u,y+1.35,55,1.15,2.62,pick(),8,1.45);
    o(x+u,y+3.5,55,1.44,1.44,1.44,cream);
    for(let d of sides)o(x+u+.53*d,y+3.61,56.21,.21,.22,.19,ink,1)
   }
  }
  shade(55,55,31,26,top+.22);
  // Trophies rest on a low built-in console beside the race table.
  table(90,10,33,11,10.66,walnut);
  for(let j=0;j<5;j++){
    let x=77.23+j*6.36;
    let y=10.66,h=1.31+2.91*(1-Math.abs(j-2)*.45);
    b(x,y+.69,10,4.77,1.38,4.76,ink,true,.21);b(x,y+.75,12.46,2.92,.76,.2,brass);
    c(x,y+1.5,10,1.37,.51,brass);
    c(x,y+1.61+.5*h,10,.62,h,brass,9);c(x,y+3.21+h,10,2.11,3.41,j%2?silver:gold,12,.65);
    c(x,y+4.91+h,10,1.84,.14,walnut);
    for(let k of sides)mesh(g,new T.TorusGeometry(1.02,.16,6,16),j%2?silver:gold,X(x+2.05*k),Y(y+3.89+h),Z(10))
  }
  framed(18,26,2.68,21,22,8);framed(89,31,2.7,26,14,0);framed(109,28,30,21,26,12,'inner');
  framed(109,31,85,24,14,0,'inner');framed(23,25,109.72,23,22,2,'end');
  boxes(7,95,4,9);boxes(17,98,2,8);boxes(26,98,1,6);
  for(let j=0;j<4;j++)prize(14+j*4,0,10,'block',pick());
  prize(92,0,97,'balloon',red);prize(32,top+.12,50,'gift',gold);
  pad(58,99,28);pad(101,81,27);
  const redCar=body(55,top+.22,79,q=>racer(q,poppy,true));
  redCar.scale.setScalar(.68);
  let start=null,gate=0;
  play(49,top+.19,86);
  const pace=24;
  function drive(a){
    redCar.position.x=X(sx+sin(a)*(rx-4));redCar.position.z=Z(sz+cos(a)*(rz-4));
    redCar.rotation.y=atan2(sin(a)*(rz-4),cos(a)*(rx-4))
  }
  function idle(){
    start=null;gate=0;
    for(const [, ,lamp] of arches)lamp.visible=false;
    drive(0)
  }
  redCar.visible=flags('build');
  goal('lap','Outrun Flick','Start on the gold switch. Follow the lit arches around the table before Flick closes the lap.',49,top+1.5,86,()=>flags('build'));
  spot(49,top+1.3,86,'Race Flick',()=>{
    if(!flags('build'))return h.say('A missing car','Flick’s car is still on the lift in the Race workshop downstairs. A drawing on the bench tells you how to get it going.');
    idle();gate=1;start=time;arches[1][2].visible=true;
    sfx('chirp:whistle');h.toast('Race Flick','Run through all eight lit arches in 24 seconds.')
  },4.25,()=>start===null);
  h.tick((dt,now,p)=>{
   redCar.visible=flags('build');
   if(start===null)return;
   let f=(now-start)/pace;drive(f*tau);
   if(f>1||abs(p.x-X(sx))>56||abs(p.z-Z(sz))>57||p.y<Y(0)-.3){
    idle();h.toast('Flick crossed first','Try again at the gold switch.');return
   }
   const [x,z,lamp]=arches[gate%8];
   if(hypot(p.x-X(x),p.z-Z(z))<7.6&&p.y>=Y(top)-.3&&p.y<Y(top)+8.44){
    lamp.visible=false;sparkAt(x,top+2,z,aqua);sfx('ivory'+gate);
    if(gate===8){
     idle();take('lap','Outrun Flick',950);
     h.toast('Photo finish!',(f*pace).toFixed(1)+' seconds. Flick wants a rematch.');return
    }
    h.toast('Gate '+gate+' / 8',Math.ceil((1-f)*pace)+' seconds left');gate++;arches[gate%8][2].visible=true
   }
  });
  yield
 }
 // 6. Brass telescope, a working orrery and a lost lens in a star chart.
 {
  const {X,Y,Z,g,live,b,c,o,col,rod,art,framed,spot,goal,pad,sparkAt,prize,shade,rug,body,table,stool,boxes,books,shelf,lamp,cup,props30,plant,play}=furnish(5,'Stargazer’s den');
  rug(49,54,57,75,6);
  framed(20,28,2.65,22,26,6);framed(109,26,33,22,27,3,'inner');framed(80,28,109.61,20,16,10,'end');
  // Telescope rotates the star on the orrery. The little drum can be climbed.
  let x=44,z=52;
  for(let k=0;k<3;k++){
    let a=k*tau/3,u=sin(a),v=cos(a);
    rod(x+2*u,24.61,z+2*v,x+17*u,.47,z+17*v,1.14,walnut,8,1.48);
    c(x+17*u,1,z+17*v,1.84,2,steel,8);shade(x+17*u,z+17*v,8,8)
  }
  c(x,22.7,z,5.5,5,brass,16);c(x,19.83,z,9.38,1.52,ink,18);c(x,19.23,z,9.83,.39,silver,20);
  col(x,19.79,z,15.21,1.58,15.21);col(x,22.8,z,8.36,5.2,8.31);
  rod(x,22.7,69,x,35.2,23,2.64,honey,16,4.37);
  rod(x,35.2,23,x,35.85,21,4.8,ink,16);rod(x,35.85,21,x,36.06,20.41,4.03,ice,16);
  for(let k of [0,1,3,6]){
   let z=24+k*5;
   rod(x,35.1-k*1.36,z,x,34.69-k*1.36,z+1.26,4.61-k*.17,brass,16)
  }
  rod(x,22.7,69,x,22.45,71.6,1.22,rubber,12);
  table(46,77,21,10,17.77,teal);pad(35,84,34);play(44,17.77,76);
  // Three breakable calibration targets under the brass stars.
  const stars=[];
  for(let [j,u,v] of [[0,83,38],[1,85,62],[2,83,88]]){
    let y=8+j*4;
    c(u,y*.5,v,3.68,y,blue,10,5.32);c(u,y-.47,v,5.31,1,gold,14);
    col(u,y*.5,v,8.2,y,8.2);shade(u,v,19,19);
    let lightStar=body(u,y+7.3,v,q=>starStamp(q,0,0,0,2.09,light));
    lightStar.visible=flags('aim'+j);stars.push(lightStar);
    prize(u,y+.063,v,'can',gold,()=>{
     if(flags('aim'+j))return;
     h.set('aim'+j);lightStar.visible=true;
     let n=stars.filter(a=>a.visible).length;
     h.toast('Three bright stars',n===3?'The telescope is ready. Check its eyepiece.':n+' of 3 stars shining');sfx('ivory'+(j+2))
    });
    pad(u-10,v,34)
  }

  const orrery=body(76,41,59,q=>{
   mesh(q,sphere,light,0,0,0).scale.setScalar(4.69);
   for(let j=0;j<4;j++){
    let a=j*2.21,u=(10+5*j)*sin(a),v=(10+5*j)*cos(a),y=3*sin(a);
    let shaft=cyl(q,u*.5,y*.5,v*.5,.19,hypot(u,y,v),brass,6);
    shaft.quaternion.setFromUnitVectors(up,V(u,y,v).normalize());
    mesh(q,sphere,[red,blue,mint,orchid][j],u,y,v).scale.setScalar(1.7+j*.48);
    if(j===3)mesh(q,new T.TorusGeometry(4.72,.41,7,30),gold,u,y,v).rotation.x=1.24
   }
  });
  orrery.scale.setScalar(.69);c(76,45.5,59,.26,9,brass,9);
  h.tick((dt,now,p)=>{
   if(p.y<46||p.x<9||p.z>10)return;
   orrery.rotation.y=now*.28;for(let m of stars)m.rotation.y=now*2.2
  });
  shelf(18,101,25,31,4,blue);
  table(90,14.3,26,16,14.64,walnut);lamp(98,14.64,11,aqua);art(89,14.71,15,11,9,17,'floor');cup(80,14.64,17,gold);
  stool(92,29,7.81,orchid);books(20,0,28,5);books(11,0,34,3);plant(13,0,77,4.35,mint);
  prize(12,0,18,'gift',blue);prize(13,0,86,'balloon',orchid);
  goal('lens','Three bright stars','Shoot the three golden cans on the blue pillars upstairs. Climb to the telescope eyepiece and unclip the spare lens.',44,18.82,76);
  spot(44,18.83,76,'Peer into the telescope',()=>{
   if(stars.some(m=>!m.visible))return h.say('A dark sky','To light the stars, knock the golden cans off all three blue columns.');
   if(flags('lens'))return h.say('Through the telescope','You can see the porch light at No. 26. A tiny plane is moving behind a curtain. Someone else is still awake.');
   sparkAt(44,20,76,aqua);take('lens','Three bright stars',610);
   h.say('A pocket-sized sun','The telescope turns toward a pale yellow star. A tiny spare lens slides out of the eyepiece. It fits the headlight on the red racer downstairs.')
  });yield
 }
 // 7. Elsie's room. The bedspread is a road quilt. The wardrobe's missing
 // back board leads to the matching wardrobe in the sewing loft.
 {
  const {X,Y,Z,g,live,b,c,o,col,rod,art,framed,spot,goal,pad,sparkAt,prize,shade,rug,body,table,stool,boxes,books,shelf,lamp,cup,props30,plant,play}=furnish(6,'Elsie’s room');
  rug(56,54,69,79,7);
  // Spindle bed and hanging stars.
  b(31,8.25,38,34,3.21,56,oak,true,1.1);shade(31,38,52,72);
  b(31,11.33,38,33.8,3.4,55.6,cream,true,1.51);
  b(31,13.41,45,34.7,1.52,40.87,red,true,.69);art(31,14.22,45,33,39,19,'floor');
  b(31,14.14,28,35,1.89,5.32,poppy,true,.87);
  b(31,14.91,10,32,14.2,2.6,honey,true,.74);
  for(let j of sides){
   b(31+7.88*j,14.68,18,14.77,3.39,9.87,white,true,1.58).rotation.y=j*.114;
   for(let k of sides){
    const x=31+16*j,z=38+27*k;
    c(x,16.5,z,1.06,33,walnut,12);o(x,33.99,z,1.87,1.87,1.87,gold);col(x,17,z,2.22,34,2.22);shade(x,z,7,7)
   }
   rod(31+j*16,32.46,11,31+j*16,32.46,65,.67,oak);
   rod(15,32.46,38+j*27,47,32.46,38+j*27,.64,oak)
  }
  for(let j=0;j<9;j++){
   let x=17+j*3.41,y=26+2*cos(j*1.7);
   rod(x,32.3,65,x,y,65,.08,gold,4);starStamp(g,X(x),Y(y),Z(65),1.32,j%2?cream:gold)
  }
  // Alarm clock on the bedside drawer, with a keyhole and a loose spring.
  b(65,6.36,19,19,12.7,15,teal,true,.61);
  b(65,13.14,19,20,1.24,16,cream,true,.5);
  for(let j=0;j<3;j++){
   b(65,2.56+3.73*j,26.68,17,3.21,.59,mint);
   o(65,2.56+j*3.73,27.08,.64,.6,.51,brass,1)
  }
  shade(65,19,28,25);
  // A twin-bell travel alarm. Feet sit on the drawer, the keyhole
  // is on the back and a loose coil rests on a repair slip beside it.
  const ax=66.5,az=20.42,ay=15.34;
  for(let [r,z,d,k] of [[1.31,0,1.08,poppy],[1.285,.54,.145,brass],[1.207,.64,.12,cream]])
    c(ax,ay,az+z,r,d,k,32).rotation.x=pi/2;
  art(ax,ay,az+.718,1.91,1.91,9);
  col(ax,ay,az,2.53,2.74,1.34);
  for(let d of sides){
   rod(ax+d*.68,ay-.99,az,ax+d*.96,13.76,az,.091,brass,9);
   rod(ax+d*.58,ay+.89,az,ax+d*.92,ay+1.51,az,.075,brass,9);
   o(ax+d*1.01,ay+1.43,az,.54,.32,.44,red).rotation.z=-d*.48;
   o(ax+d*1.12,ay+1.66,az,.105,.104,.098,brass)
  }
  rod(ax,ay+1.23,az,ax,ay+1.68,az,.065,steel,9);
  b(ax,ay+1.69,az,.41,.22,.28,brass,false,.09);
  b(69,13.81,22.22,2.39,.05,1.88,cream).rotation.y=.12;
  let token=body(69,14.14,22.2,q=>{
   for(let i=0;i<6;i++)mesh(q,new T.TorusGeometry(.236,.041,5,14),silver,i*.11-.28,0,0).rotation.y=1.396
  });
  token.visible=!flags('spring');
  goal('spring','A minute to midnight','Fit the brass key from the Sewing loft into the alarm by the bed. Check behind Elsie’s clothes for a shortcut.',68,15,23);
  spot(68,15,23,'Check the alarm clock',()=>{
    if(flags('spring'))return h.say('A quiet clock','A note in Elsie’s handwriting says “Next time, wake me up AFTER breakfast.”');
    if(!flags('key'))return h.say('A very small lock','A red thread is caught in the keyhole. The matching key must be somewhere in the Sewing loft. The back of this wardrobe is loose.');
    token.visible=false;sfx('shop.winder');sparkAt(69,16.2,23);take('spring','A minute to midnight',660);
    h.say('One spare spring','The clock strikes once. Out pops a spare spring with a tiny racing flag drawn on the tag. Now the race car can run without batteries.')
  },4.12);
  // Slippers, reading corner and a stuffed bear under the bed.
  pad(55,33,33);pad(34,74,30);stool(65,37,7.31,cream);
  for(let j of sides){
    props30(54,0,46,.411,({o,col})=>{
    o(54,1,46+3.33*j,5.22,.91,2.18,pink);o(52,1.62,46+3.33*j,3.29,1.36,2.14,poppy);
    col(54,1.05,46+3.33*j,8.71,2.12,3.94)
   });
   
  }
  shelf(22,101,30,32,4,teal);books(36,0,86,4);boxes(12,81,3);boxes(21,81,2);
  framed(109,26,92,23,19,11,'inner');framed(84,30,109.67,22,18,8,'end');
  table(91,89,24,16,15,walnut);lamp(83,15,85,poppy);books(93,15,91,2,9);stool(84,74,8.24,mint);plant(75,0,99,4.32,teal);
  b(92,17.2,11,25,34.3,1.1,walnut,true);
  for(let j of sides)b(92+j*12.55,17.2,19,1.37,34.3,17,oak,true);
  b(92,34.9,19,27,1.92,18,honey,true);b(92,1.03,19,25,2,17,honey,true);
  rod(79.5,30.71,19,104.5,30.71,19,.52,brass);
  for(let j=0;j<6;j++){
   let x=82+j*3.9;
   b(x,19.54,20,3.87,18.58+3*sin(j*4),11,pick(),true,1.16);
   rod(x,25,19,x,31,19,.23,steel)
  }
  b(92,5,11.7,9.32,6.32,.43,black);
  spot(92,3,15,'Slip behind the coats',()=>h.jump(65,52.12,31,pi),4.2);
  for(let j of sides){
   o(31+j*1.14,4.86,58,.76,.86,.59,honey,1);o(31+j*1.37,.83,58,1.02,.8,1.41,honey,1)
  }
  o(30.34,4.16,59.07,.24,.26,.24,ink);
  o(31,1.81,58,1.62,1.85,1.49,oak);o(31,3.92,58,1.63,1.36,1.26,honey);o(31,3.6,59,.69,.6,.49,cream);o(31,3.83,59.53,.29,.18,.19,ink,1);
  for(let j=0;j<6;j++)o(31.66+.232*sin(j*pi/3),4.15+.232*cos(j*pi/3),59.142,.05,.05,.05,cocoa,1);
  const eye=body(31.66,4.15,59.21,q=>{
    cyl(q,0,0,0,.24,.091,aqua,18).rotation.x=pi/2;
    for(let j of sides)for(let k of sides){let bead=mesh(q,small,ink,.078*j,.078*k,-.05);bead.scale.setScalar(.04)}
  });
  eye.visible=flags('buttons');
  goal('buttons','Somebody’s missing a button',()=>!flags('bear')?'Talk to Buttons beneath the patchwork bed.':!flags('pearl')?'Try the little wardrobe passage. The blue button is hiding along the sewing table edge.':'Fasten the blue eye on your friend under the bed.',31,1.72,61);
  pointTask('buttons',()=>flags('bear')&&!flags('pearl')?h.world(108,66.18,65):h.world(X(31),Y(1.72),Z(61)));
  spot(31,1.66,61,'Listen to the bear',()=>{
   if(flags('buttons'))return h.say('Buttons','“Two eyes again! Look at all those stars. Elsie made each one by hand.”');
   if(!flags('pearl')){h.set('bear');return h.say('Buttons','“Elsie and I hide here when it thunders. On the last big boom my blue eye popped off. She left it on the sewing table. Try the loose panel behind her coats.”')}
   eye.visible=true;sparkAt(31,4,59,aqua);take('buttons','Somebody’s missing a button',635);
   h.say('A familiar face','“Elsie was the one hiding here that night. I thought she needed a hug, so I put my arms around her. That was the very first time I could move.”')
  });
  prize(43,14.27,50,'gift',pink);prize(26,0,89,'balloon',blue);prize(87,15,92,'can',red);yield
 }
 // 8. The sewing loft. The missing key turns with a bobbin until the red
 // thread is cut. A motor, treadle, flywheel and needle all move together.
 {
  const {X,Y,Z,g,live,b,c,o,col,rod,art,framed,spot,goal,pad,sparkAt,prize,shade,rug,body,table,stool,boxes,books,shelf,lamp,cup,plant,play}=furnish(7,'Sewing loft');
  rug(55,55,53,47,15);
  framed(109,23,30,24,25,11,'inner');framed(49,23,109.63,20,18,10,'end');framed(19,24,2.56,18,15,18);
  // Bell's loft. Right-handed patterns are laid out as viewed from the chair.
  // A maker works facing local -Z. Keeping the room coordinates unscaled
  // lets both the physics and the mission markers use the same dimensions.
  const S=scale30,cm=n=>S.cm(n),mm=n=>S.mm(n),Y0=cm(S.worktop),deskX=55.5,deskZ=54,
   deskW=cm(188),deskD=cm(95),rear=deskZ-deskD/2,near=deskZ+deskD/2,
   left=deskX-deskW/2,right=deskX+deskW/2,top=Y0+.047;
  const tire=0x1c383d,petrol=0x156867,linen=0xf6dfb4,saffron=0xf3a539,berryRed=0xb42338;
  function loop(x,y,z,r,w,k,a=pi/2,d=0,n=18){
   const m=mesh(g,new T.TorusGeometry(r,w,5,n),k,X(x),Y(y),Z(z));m.rotation.set(a,d,0);return m
  }
  function hem(x,y,z,dx,dz,n,k){for(let j=0;j<n;j++)b(x+j*dx,y,z+j*dz,dx?abs(dx)*.58:.029,.022,dz?abs(dz)*.58:.029,k)}
  function trace(points,r,k){
   for(let j=1;j<points.length;j++)rod(...points[j-1],...points[j],r,k,6)
  }
  function cloth(x,y,z,w,d,k,tile,thick=.068){
   b(x,y+thick/2,z,w,thick,d,k,false,Math.min(thick*.4,.14));
   art(x,y+thick+.012,z,w-.09,d-.09,tile,'floor');
   return y+thick+.012
  }
  function spindle(x,y,z,k,sz=1){
   const r=cm(S.spool[0]/2)*sz,H=cm(S.spool[1])*sz;
   c(x,y+.5*H,z,r*.892,H*.89,k,14);
   for(let a of [.05,.95])c(x,y+a*H,z,r,.104*H,cream,16);
   for(let j=0;j<4;j++)c(x,y+H*(.19+.194*j),z,r*.91,H*.025,j%2?walnut:cream,12);
   c(x,y+1.012*H,z,r*.35,.022,tire,10);
   return H
  }
  // Natural oak worktop with a shallow drawer bank at the left. The knee
  // opening and the chair are sized independently of the toy's jump.
  shade(deskX,deskZ,deskW+10,deskD+8);
  b(deskX,Y0-.42,deskZ,deskW,.84,deskD,honey,true,.18);
  art(deskX,Y0+.018,deskZ,deskW-.34,deskD-.34,21,'floor');
  for(let f of sides){
   b(deskX,Y0-.59,deskZ+f*(deskD/2-.01),deskW-.51,.09,.063,walnut);
   b(right-1.34,(Y0-.84)/2,deskZ+f*(deskD/2-1.55),1.17,Y0-.84,1.17,oak,true,.112);
   b(right-1.34,.62,deskZ+f*(deskD/2-1.55),1.21,1.24,1.21,brass,false,.084)
  }
  b(deskX,Y0-1.94,rear+1.42,deskW-2,2.24,1.11,walnut,true);
  b(left+4.82,(Y0-.84)/2,deskZ,8.01,Y0-.84,deskD-2.2,petrol,true,.21);
  for(let j=0;j<4;j++){
   const pitch33=(Y0-1.41)/4;let y=.36+pitch33*(j+.5),u=left+4.82;
   b(u,y,near-1.01,7.54,pitch33-.14,.49,j===3?0x428882:0x287975,false,.134);
   b(u,y,near-.74,5.9,2.06,.094,petrol);
   for(let f of sides)b(u+f*.91,y+.12,near-.52,.18,.17,.47,brass);
   rod(u-.98,y+.12,near-.31,u+.98,y+.12,near-.31,.126,gold,10)
  }
  // Bentwood chair, pulled back from the pedal. The rung and seat are
  // solid for climbing without introducing steps shaped like large notions.
  const seat=cm(S.chair),chairX=56.84,chairZ=71.1;
  shade(chairX,chairZ,15.7,14);
  for(let j of sides){
   let x=chairX+j*3.12;
   for(let k of sides){
    rod(x+j*.47,.12,chairZ+k*3.28,x,seat-.79,chairZ+k*2.88,.395,walnut,12,.49);
    col(x+j*.2,(seat-1)/2,chairZ+k*3.07,.81,seat-1,.81)
   }
   rod(x,seat-.7,chairZ+2.98,x,16.5,chairZ+3.74,.434,oak,12);
   col(x,12.3,chairZ+3.4,.82,8.63,1.15)
  }
  b(chairX,seat-1.23,chairZ,8.06,.84,7.67,walnut,true,.32);
  b(chairX,seat-.49,chairZ,7.92,.98,7.52,teal,true,.45);
  b(chairX,16.57,chairZ+3.81,7.56,1.81,.99,walnut,true,.33);
  b(chairX,16.64,chairZ+3.29,5.72,.24,.11,honey);
  for(let j=-2;j<=2;j++)rod(chairX+j,seat-.4,chairZ+3.31,chairX+j*1.19,16.29,chairZ+3.78,.18,oak);
  col(chairX,12.08,chairZ+3.61,6.26,7.87,.58);
  b(chairX,2.6,chairZ+3.14,6.54,.51,.54,oak,true);
  // The mending basket by the chair doubles as the first foothold.
  // Bent wicker bands wrap a lined, lidded basket, 35 by 26 by 21 cm.
  const bx=46.65,bz=70.85,bw=cm(35),bd=cm(26),bh=cm(21);
  shade(bx,bz,bw+6,bd+6);
  b(bx,bh*.45,bz,bw,bh*.9,bd,oak,true,.23);
  for(let j=0;j<6;j++)b(bx,.33+j*.514,bz,bw+.046,.282,bd+.046,honey,false,.126);
  b(bx,bh-.26,bz,bw+.19,.52,bd+.19,petrol,true,.2);
  art(bx,bh+.012,bz,bw-.31,bd-.28,19,'floor');
  for(let t of sides){
   for(let j of sides){
    b(bx+t*1.93,1.73,bz+j*(bd/2+.04),.31,3.32,.101,walnut);
    b(bx+t*(bw/2+.044),1.73,bz+j*1.26,.11,3.32,.29,walnut)
   }
   b(bx+t*1.93,bh+.044,bz,.31,.048,bd+.12,walnut);
   b(bx+t*1.93,bh-.57,bz+bd/2+.107,.55,.54,.104,brass);
   b(bx+t*1.93,bh-.57,bz+bd/2+.169,.33,.31,.034,walnut)
  }
  rod(bx-.86,2.55,bz+bd/2+.2,bx+.86,2.55,bz+bd/2+.2,.14,walnut,10);
  for(let t of sides)c(bx+t*.84,2.55,bz+bd/2+.16,.21,.34,brass,10);
  // Cast-enamel domestic machine. All parts, including the animated carriage,
  // are anchored to the same 396 × 315 × 160 mm body envelope.
  const [W,H,D]=S.machine.map(cm),mx=57.88,mz=56.81,bed=top+.754,armY=top+H-1.06;
  const edge=mx-W/2,far=mx+W/2,needleX=edge+1.07,face=mz+D/2;
  b(mx,top+.137,mz,W,.27,D,ink,true,.118);
  b(mx,top+.31,mz,W-.08,.152,D-.038,brass);
  b(mx,top+.53,mz,W-.13,.437,D-.09,petrol,true,.174);
  b(far-1.15,top+2.76,mz,1.89,4.31,D-.38,teal,true,.34);
  b(far-1.28,top+1.01,mz,2.23,.7,D-.24,petrol,true,.27);
  b(mx-.25,armY,mz,W-.72,1.97,D-.31,teal,true,.425);
  b(needleX,top+3.68,mz,1.58,2.05,D-.67,teal,true,.33);
  b(needleX,top+2.72,mz,1.32,.26,D-.81,petrol);
  // Gold piping, reverse lever and stitch selector on the front panel.
  b(mx-.36,armY+.04,face-.14,W-1.22,.55,.071,tire);
  for(let j of sides)b(mx-.36,armY+.04+j*.31,face-.102,W-1.23,.055,.037,brass);
  for(let j=0;j<10;j++)b(mx-.74+.218*j,armY+.052,face-.072,.047,j%3?.16:.29,.034,cream);
  for(let [x,y,r,k] of [[needleX,armY,.35,brass],[far-1.27,top+2.83,.668,cream],[far-1.27,armY,.24,poppy]]){
   rod(x,y,face-.31,x,y,face+.11,r,k,20);
   rod(x,y,face+.12,x,y,face+.18,r*.72,petrol,20);
   b(x,y+r*.34,face+.195,.067,r*.41,.06,cream)
  }
  for(let j=0;j<8;j++)b(far-1.27+.51*sin(j*pi/4),top+2.83+.51*cos(j*pi/4),face+.125,.065,.07,.057,brass);
  b(far-1.25,top+1.69,face-.08,.86,.19,.25,brass,false,.08);
  for(let j=0;j<5;j++)b(far-.195,top+1.7+j*.18,mz,.081,.061,1.53,tire);
  const fly=body(far-.11,armY-.18,mz,q=>{
   cyl(q,0,0,0,1.08,.44,tire,28).rotation.z=pi/2;
   mesh(q,new T.TorusGeometry(.914,.101,6,26),brass,-.249,0,0).rotation.y=pi/2;
   cyl(q,-.3,0,0,.26,.21,cream,14).rotation.z=pi/2;
   for(let j=0;j<4;j++)cube(q,-.244,0,0,.083,1.82,.105,brass).rotation.x=j*pi/4
  });
  const pinX=mx+.79,threadTop=top+H;
  c(pinX,threadTop+.42,mz,.051,1.13,silver);
  spindle(pinX,threadTop-.064,mz,red,.92);
  trace([[pinX-.228,threadTop+.55,mz],[needleX+.33,threadTop+.29,mz],[needleX-.41,threadTop-.37,face-.19],[needleX-.41,top+3.43,face-.19],[needleX,top+2.29,mz+.094]],.026,red);
  c(needleX+.33,threadTop+.06,mz,.08,.524,brass);
  b(needleX,bed+.012,mz,1.5,.061,1.75,steel);
  c(needleX,top+2.47,mz,.136,.443,silver);
  b(needleX,bed+.13,mz+.15,.48,.09,.68,silver,false,.04);
  const needle=body(needleX,bed+.871,mz,q=>{
   cyl(q,0,.281,0,.082,.98,silver,10);cyl(q,0,-.44,0,.028,.51,silver,8)
  });
  const feed=body(needleX,top+2.29,mz+.094,q=>cyl(q,0,-.5,0,.021,1,red,6));
  feed.scale.y=1.39;
  // The cloth steps over the lip of the machine and lies flat on the desk.
  cloth(needleX,bed+.045,mz+.61,1.98,1.68,cream,18,.046);
  b(needleX,top+.465,mz+1.73,1.98,.059,1.011,linen).rotation.x=-.834;
  const keyY=cloth(needleX,top,mz+3.12,2.56,2.12,cream,18);
  hem(needleX-.91,keyY+.016,mz+2.22,0,.156,12,berryRed);
  // A foot controller on the floor, with a cable tucked up the inside leg.
  const px=59,pz=58.3;
  const pedal=body(px,.39,pz,q=>{
   roundBox(q,0,0,0,2.15,.61,3.47,ink,.21);
   for(let i=-3;i<=3;i++)cube(q,0,.327,i*.333,1.85,.12,.14,steel)
  });
  col(px,.42,pz,2.16,.83,3.51);shade(px,pz,4.76,6.4);
  trace([[px,.26,pz-1.44],[60,.122,54],[64,.122,51],[right-1.91,.121,rear+1.36],[right-1.91,Y0-1.45,rear+1.36],[right-1.91,Y0-1.45,rear-.18],[right-1.91,Y0+.26,rear-.18],[right-1.99,Y0+.28,rear+1.66],[66,top+.08,52],[far-.34,top+.33,mz-1.02]],.068,rubber);
  yield;
  // The merest flash of light catches on the small metal and pearl parts.
  // Nothing is enlarged or hovering. The usable radius is separate from the mesh.
  function glint30(x,y,z,k,test){
   let m=body(x,y,z,q=>{
    const mat=flat(k);
    for(let j of sides)cube(q,0,0,0,j>0?.99:.087,j>0?.087:1.38,.061,mat)
   });
   m.visible=false;
   h.tick((dt,now,p)=>{
    if(p.y<52||abs(p.x-X(x))>23||abs(p.z-Z(z))>23||!test()){m.visible=false;return}
    let a=(now*1.53+x)%pi;
    m.visible=a<1.41;
    if(m.visible){m.scale.setScalar(.46*sin(pi*a/1.41));m.quaternion.copy(camera.quaternion);m.rotateZ(.63*a)}
   })
  }
  // Cotton tape, 18 mm wide, folded over the edge and hanging to the drawer.
  const tapeW=mm(18);
  b(49.12,top+.029,61.96,17.1,.052,tapeW,gold);
  b(40.68,top+.031,(near+61.96)/2,tapeW,.053,near-61.96+.092,gold);
  b(40.68,Y0-3.61,near+.039,tapeW,7.39,.063,gold);
  b(40.68,Y0-7.25,near+.04,tapeW+.023,.213,.093,brass);
  for(let j=0;j<48;j++)b(40.81+j*cm(2),top+.064,61.91,.025,.02,j%5?.094:.194,ink);
  for(let j=0;j<20;j++)b(40.73,Y0-.183-j*cm(2),near+.081,j%5?.093:.191,.026,.018,ink);
  // Green cutting mat, paper pattern with two darts, and the tailor's shears.
  b(45.47,top+.042,51.18,11.86,.083,9.01,0x217468,false,.04);
  for(let j=0;j<13;j++)b(40.07+cm(5)*j,top+.091,51.18,.018,.02,8.47,0x69afa0);
  for(let j=0;j<10;j++)b(45.47,top+.092,47.13+cm(5)*j,11.28,.02,.018,0x69afa0);
  const shape=new T.Shape();
  for(let [j,[u,v]] of [[0,0],[.96,.12],[1.57,.73],[2.86,.79],[2.68,1.81],[3.6,2.21],[3.47,5.26],[2.45,5.32],[2.19,4.11],[2.04,5.35],[0,5.38]].entries())shape[j?'lineTo':'moveTo'](u,v);
  shape.closePath();
  const paper=mesh(g,new T.ShapeGeometry(shape),linen,X(45.24),Y(top+.135),Z(48.37));
  paper.rotation.x=-pi/2;
  // Front face of the paper lies flat, pointing up.
  trace([[44.52,top+.155,50.63],[44.52,top+.155,52.41]],.017,walnut);
  hem(45.09,top+.15,48.77,0,.19,26,red);
  trace([[43.71,top+.156,49.86],[43.71,top+.156,52.92],[43.48,top+.156,52.55]],.02,walnut);
  for(let j of sides){
   let l=loop(48.95+j*.427,top+.246,51.95,.384,.089,berryRed);l.scale.y=1.32;
   rod(48.95+j*.39,top+.235,51.49,48.95-j*.51,top+.174,48.66,.108,silver,7,.026)
  }
  c(48.95,top+.289,50.38,.123,.12,brass);
  const swatch=cloth(42.74,top,58.78,5.91,3.67,teal,20,.19);
  b(42.13,swatch+.026,59.87,2.33,.051,1.29,ink,false,.024);
  hem(41.21,swatch+.065,59.46,.19,0,10,linen);
  const eyeY=swatch+.061;
  // Small components stay part of the static room batch, except the missing eye.
  function stud(q,x,y,z,d,paint){
   const r=d/2;
   cyl(q,x,y+.043,z,r,.075,paint,18);
   mesh(q,new T.TorusGeometry(r*.814,.019,5,18),paint,x,y+.081,z).rotation.x=pi/2;
   for(let j of sides)for(let k of sides)cyl(q,x+r*.287*j,y+.087,z+r*.287*k,r*.146,.015,ink,7)
  }
  let pearl=body(42,eyeY,60,q=>stud(q,0,0,0,.48,aqua));
  pearl.visible=!flags('pearl');
  glint30(42,eyeY+.168,60,0x8bffff,()=>pearl.visible);
  spot(42,top+.69,60,'Take the blue button',()=>{
   h.set('pearl');pearl.visible=false;sparkAt(42,eyeY+.16,60,aqua);
   h.toast('One little button','There’s a tuft of bear fur in the thread.')
  },3.68,()=>!flags('pearl'));
  // A used notions tray at the far corner. A few loose shirt buttons
  // have rolled off the card. The empty spaces line up with the jacket.
  const tray=68.68,tz=48.71;
  b(tray,top+.128,tz,5.47,.255,3.37,oak,false,.12);
  for(let j of sides)b(tray,top+.407,tz+j*1.614,5.39,.61,.14,honey,false,.052);
  for(let j of [-1,0,1])b(tray+2.62*j,top+.407,tz,.142,.61,3.33,honey,false,.046);
  for(let j=0;j<9;j++)spindle(tray-.49-j%3*.78,top+.25,tz-.96+Math.floor(j/3)*.95,paint[j]);
  for(let j=0;j<15;j++)stud(g,X(tray+.48+j%4*.55),Y(top+.252),Z(tz-1.11+Math.floor(j/4)*.69),mm(j%2?S.buttonMM:21),paint[(j+3)%9]);
  for(let j=0;j<5;j++)stud(g,X(63.95+sin(j)*.62),Y(top),Z(57.58+j*.59),mm(j%2?S.buttonMM:19),paint[j]);
  spindle(64.05,top,51.41,orchid);spindle(64.83,top,51.17,poppy,.88);
  // Piped strawberry cushion with inset seams, felt leaves and glass-headed pins.
  const tomatoX=68.79,tomatoZ=52.92,R=cm(4.3),pin=mm(34);
  shade(tomatoX,tomatoZ,2.6,2.46,top-.049);
  o(tomatoX,top+.434,tomatoZ,.74,.45,.74,berryRed);
  for(let j=0;j<7;j++){
   let a=j*tau/7,u=sin(a),v=cos(a);
   o(tomatoX+.337*u,top+.43,tomatoZ+.337*v,.43,.424,.428,red,1);
   o(tomatoX+.191*u,top+.84,tomatoZ+.191*v,.112,.054,.271,green,1).rotation.y=a;
   let x=tomatoX+.41*u,z=tomatoZ+.41*v,y=top+.736,
    tip=[x+pin*.322*u,y+pin*(.63+.13*sin(j*2)),z+pin*.322*v];
   rod(x,y,z,...tip,.014,silver,5);o(...tip,.058,.063,.058,[gold,ice,cream,blue][j%4],1)
  }
  c(tomatoX,top+.926,tomatoZ,.071,.179,green,8);
  const silverNeedle=body(68,top+.053,54,q=>{
   cyl(q,0,0,0,.036,1.02,silver,9,.008).rotation.z=pi/2;
   const eye=mesh(q,new T.TorusGeometry(.046,.023,5,12),gold,-.496,0,0);
   eye.rotation.x=pi/2;eye.scale.x=1.66
  });
  silverNeedle.rotation.y=-.31;silverNeedle.visible=!flags('fell');
  glint30(68,top+.15,54,0xfff6d0,()=>silverNeedle.visible);
  spot(68,top+.67,54,'Take the silver needle',()=>{
    h.set('fell');silverNeedle.visible=false;sparkAt(68,top+.22,54);
    h.toast('Tiny silver needle','Try the record player in the lounge.')
  },3.83,()=>!flags('fell'));
  // A running stitch releases the little winding key. It stays on the cloth
  // when revisiting the room, including with a partially completed older save.
  const brassKey=body(needleX,keyY+.104,59.94,key);
  brassKey.scale.setScalar(.344);brassKey.rotation.set(-pi/2,.42,0,'YXZ');
  brassKey.visible=flags('machine')&&!flags('key');
  glint30(needleX,keyY+.246,59.94,0xffdc56,()=>brassKey.visible);
  let turning=-99;
  spot(px,1.05,pz,'Push the treadle',()=>{
   turning=time;sfx('shop.winder');sparkAt(px,1.05,pz,gold);
   if(flags('key'))return;
   h.set('machine');brassKey.visible=true;
   h.toast('A loose bobbin','Something fell onto the fabric beside the needle.')
  },3.58);
  h.tick((dt,now)=>{
   let age=now-turning;
   if(age>5)return;
   let spin=clamp(1-age/5,0,1);
   fly.rotation.x+=dt*14*spin;needle.position.y=Y(bed+.871)+sin(fly.rotation.x*2)*.149*spin;
   feed.scale.y=1.39-sin(fly.rotation.x*2)*.149*spin;
   pedal.rotation.x=.061*cos(fly.rotation.x)*spin;
   brassKey.position.y=Y(keyY+.104)+max(0,1-age*2)*.87
  });
  goal('key','The tailor’s trick','Press the foot pedal under the sewing table. Check the fabric by the needle for a little brass key.',px,1.05,pz);
  pointTask('key',()=>flags('machine')?h.world(X(needleX),Y(top+.78),Z(59.94)):h.world(X(px),Y(1.05),Z(pz)));
  spot(needleX,top+.78,59.94,'Untangle the brass key',()=>{
   brassKey.visible=false;take('key','The tailor’s trick',480);
   h.say('A loose bobbin','The key was tied to a red thread. The clock face stamped into its handle matches the alarm in Elsie’s room.')
  },3.82,()=>flags('machine')&&!flags('key'));
  yield;
  // No spools as furniture. A nested set of fabric boxes gives the child
  // another climbing route and leaves a clear stretch of open table to land on.
  function bin(x,z,w,d,H,k,base=0){
   if(base===0)shade(x,z,w+5,d+5);
   b(x,base+H*.5,z,w,H,d,k,true,.11);
   b(x,base+H-.38,z,w+.18,.72,d+.17,linen,true,.08);
   b(x,base+H*.56,z+d/2+.04,2.76,1.21,.088,brass);
   b(x,base+H*.56,z+d/2+.11,2.39,.85,.078,cream);
   b(x,base+H*.56,z+d/2+.16,1.43,.16,.052,walnut);
   return base+H
  }
  for(let j=0;j<3;j++){
   let n=0;
   for(let k=0;k<=j;k++)n=bin(77.33,66.49-j*8.82,7.63,8.34,3.53,[teal,plum,berryRed][j-k],n)
  }
  pad(30,47,35);pad(83,47,35);
  // Two different work heights. The iron is on its heel at the square end.
  const ix=21,iz=30,iy=cm(87);
  shade(ix,iz,32,14);
  for(let j of sides){
   const leg=j*2.39;
   rod(ix-8.4*j,.47,iz+leg,ix+6.52*j,iy-.81,iz+leg,.316,steel,12);
   rod(ix-8.4*j,.43,iz-3.66,ix-8.4*j,.43,iz+3.66,.414,ink,12);
   for(let n=0;n<8;n++)col(ix+j*(-7.43+1.83*n),1.39+n*1.79,iz+leg,2.08,2.11,.61)
  }
  rod(ix-.95,7.67,iz-2.91,ix-.95,7.67,iz+2.91,.37,brass,12);
  b(ix+1.59,iy-.53,iz,18.63,1.06,7.32,0x357d82,true,.45);
  o(ix-7.3,iy-.472,iz,5.08,.54,3.64,0x357d82);col(ix-9.22,iy-.52,iz,4.87,1.02,5.21);
  for(let k=0;k<2;k++)cloth(ix-4.41,iy+.01+k*.473,iz,7.04,5.92,[poppy,cream][k],k?18:19,.44);
  const ironX=ix+7.19;
  b(ironX,iy+.28,iz,2.6,.56,2.75,petrol,true,.19);
  b(ironX+.84,iy+1.65,iz,.37,3.23,2.63,steel,true,.17);
  o(ironX+.84,iy+3.21,iz,.189,1.64,1.31,steel);
  b(ironX+.153,iy+1.67,iz,1.19,2.63,2.53,cream,true,.39);
  o(ironX+.216,iy+2.88,iz,.576,1.49,1.25,cream);
  trace([[ironX-.42,iy+.77,iz],[ironX-1.58,iy+.81,iz],[ironX-1.51,iy+3.34,iz],[ironX+.11,iy+4.03,iz]],.244,petrol);
  trace([[ironX-.71,iy+.21,iz],[ironX-1.84,iy+.129,iz+1],[ironX-2.31,iy+.112,iz+2.32],[ironX-2.31,iy+.09,iz+3.68],[ironX-2.31,iy-1.43,iz+3.98],[ironX-2.29,iy-6.65,iz+3.81]],.087,ink);
  b(ironX-2.29,iy-6.9,iz+3.81,.72,.75,.48,ink,false,.097);
  for(let j of sides)c(ironX-2.29+.171*j,iy-7.56,iz+3.81,.068,.68,silver,8);
  // A half-finished racing jacket on a wooden dress form. An elliptical
  // lathe follows shoulders, waist and hips. Its stand is sized for an adult.
  const formX=23,formZ=91,fy=cm(79);
  const coat=group(g,X(formX),Y(0),Z(formZ));coat.rotation.y=-.55;
  shade(formX,formZ,15,15);
  c(formX,.43,formZ,4.11,.86,walnut,22,4.64);
  c(formX,.94,formZ,2.54,.29,brass,22,3.79);
  c(formX,fy/2+.34,formZ,.35,fy,walnut);
  c(formX,fy-.45,formZ,.72,1.39,brass);
  col(formX,.56,formZ,7.04,1.1,7.04);col(formX,7.5,formZ,.9,14.8,.9);
  col(formX,fy+5.65,formZ,7.72,11.3,6.23);
  function profile(points,k,depth=.69){
   const geo=new T.LatheGeometry(points.map(([r,y])=>new T.Vector2(r,y)),24);
   const m=mesh(coat,geo,k);m.scale.z=depth;return m
  }
  profile([[0,fy],[3.12,fy],[3.48,fy+.36],[3.48,fy+1.12],[2.44,fy+3.55],[3.43,fy+6.83],[3.91,fy+9.01],[3.65,fy+9.68],[1.29,fy+10.72],[1.23,fy+11.41],[0,fy+11.43]],teal);
  for(let [y,r,k,d] of [[.45,3.51,cream,.63],[.66,3.55,red,.21],[10.58,1.43,red,.49],[11.01,1.38,linen,.68],[11.94,1.52,brass,.28]]){
   cyl(coat,0,fy+y,0,r,d,k,24).scale.z=.7
  }
  cyl(coat,0,fy+11.5,0,1.16,.96,honey,20).scale.z=.74;
  ball(coat,0,fy+12.62,0,.62,walnut);
  for(let j of sides){
   const sleeve=cyl(coat,j*4.36,fy+6.24,0,1.23,6.74,linen,14,.99);sleeve.rotation.z=j*.26;
   for(let [n,k] of [[0,red],[.35,teal]])cyl(coat,j*(5.25-.08*n),fy+2.91+n,0,1.06,.355,k,14).rotation.z=j*.26;
   const lapel=cube(coat,j*.787,fy+9.41,2.01,.48,3.14,.38,cream);lapel.rotation.set(-.45,0,-j*.47);
   col(formX-j*3.81,fy+6.29,formZ-j*2.26,2.51,6.6,2.6)
  }
  for(let [y,z] of [[1.46,2.36],[2.69,1.986],[3.96,1.86],[5.34,2.134],[6.72,2.41],[8.09,2.589]]){
   ball(coat,0,fy+y,z,.157,gold)
  }
  // Narrow bolt bin in the corner, fabrics with cardboard cores, selvages and ties.
  shade(46,101,27,17);
  b(46,4.1,101,19.9,8.2,8.22,oak,true,.24);
  b(46,8.06,101,19.96,.46,8.44,walnut);
  b(46,8.35,101,19.12,.2,7.55,cocoa);
  for(let j=0;j<6;j++){
   const x=38.4+j*3.03,H=cm(102)+2.24*sin(j*2),k=[mint,red,linen,plum,teal,honey][j];
   c(x,(H+8.42)*.5,101,1.42,H-8.42,k,16);col(x,(H+8.4)*.5,101,2.61,H-8.4,2.53);
   c(x,H+.08,101,.56,.3,oak,12);c(x,H+.24,101,.35,.034,cocoa,12);
   c(x,11.73,101,1.48,.77,cream,16);c(x,11.74,101,1.5,.16,walnut,16);
   b(x-.44,(H+8.42)*.5,99.66,.18,H-8.42,.1,linen)
  }
  // Fitted fabric cupboard. Its missing backing lines up with Elsie's wardrobe shortcut.
  const sx=86;
  for(let j of sides){
   b(sx+10.16*j,3.54,109.86,11.14,7.08,.91,walnut,true);
   b(sx+15.46*j,16.52,103.74,1.08,33.04,12.6,oak,true);
   b(sx+j*13.19,2.94,102.26,4.24,5.88,8.94,petrol,true,.15)
  }
  b(sx,20.06,109.86,31.8,25.96,.91,walnut,true);
  b(sx,3.54,110.22,9.28,7.08,.18,black);
  for(let j=0;j<5;j++){
    const y=7.48+j*6.32;
    b(sx,y,103.52,31.58,.75,12.36,honey,true);
    if(j===4)continue;
    for(let k of sides){
      const x=sx+7.38*k;
      for(let n=0;n<4;n++){
       let zz=103.06+.23*sin(j*2+n),yy=y+1.005+n*1.206;
       b(x,yy,zz,13.29-.24*n,1.216,9.31,paint[(n+j*2+k+10)%10],false,.29);
       b(x,yy,zz-4.658,11.93,.059,.04,cream)
      }
      col(x,y+2.81,103.06,13.16,4.86,9.15);
      b(x,y+2.84,97.98,1.43,4.91,.21,cream);
      b(x,y+2.84,97.84,1.21,1.24,.102,honey);
      b(x,y+2.84,97.76,.79,.17,.084,walnut)
    }
  }
  shade(sx,103,42,20);
  spot(86,1.01,103,'Crawl behind the quilts',()=>h.jump(-58,54.17,107,0),4.1);
  // Sewing scraps, an unfinished toy road and a forgotten parcel at floor scale.
  boxes(101,16,3,9);boxes(92,17,2,7);plant(8,0,75,3.41,orchid,true);
  for(let j=0;j<6;j++)prize(37+j*2.19,.07,36+cos(j*.91),'block',paint[(j+1)%8]);
  prize(32,0,99,'gift',pink);prize(11,0,17,'balloon',gold);
  yield
  // Use the same, fully posed adult mesh as Finch Lane. Add #scale before
  // entering Bell's house to inspect the proportions without enabling AI.
  let reference30=false;
  try{reference30=location.hash==='#scale'||parent.location.hash==='#scale'}catch{}
  if(reference30&&!tour31){
   const rig=walkModel32(live,false,0);
   // walkModel32 already stands at the approved height.
   rig.obj.position.set(X(66.72),Y(.022),Z(69.57));
   rig.obj.rotation.y=.47;
   const pose={cycle:0,speed:0,stage:0,focus:V(),grab:false,wave:0};
   rig.pose(pose,0);h.scaleRig30=rig;
   h.tick((dt,now,p)=>{if(p.y>45&&p.x>35&&p.z>8)rig.pose(pose,now)})
  }

 }
}

// No. 26 • a retired mail pilot's house. All the paper, fabric and
// instrument illustrations share one print sheet, also in offline play.
function airPrint26(){
 const draw=seed8(26881);
 const map=tex(1024,1024,(c,w,h)=>{
  const N='#163456',R='#d94b3e',Y='#ffd05a',C='#fff2d1',A='#397e96',J='#77c1af';
  const rect=(x,y,w,h,k)=>{c.fillStyle=k;c.fillRect(x,y,w,h)};
  const line=(p,col,w=2)=>{c.beginPath();for(let i=0;i<p.length;i+=2)c[i?'lineTo':'moveTo'](p[i],p[i+1]);c.lineWidth=w;c.strokeStyle=col;c.stroke()};
  const circ=(x,y,r,k)=>{c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=k;c.fill()};
  function type(t,x,y,k,n){c.fillStyle=k;c.textAlign='center';c.font=n+'px Lilita, sans-serif';c.fillText(t,x,y,225)}
  function plane(x,y,s,a,color){
   c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);c.fillStyle=color;c.beginPath();
   for(let [u,v] of [[0,-42],[5,-33],[6,-10],[44,5],[44,11],[5,6],[3,26],[17,31],[17,36],[0,34],[-17,36],[-17,31],[-3,26],[-5,6],[-44,11],[-44,5],[-6,-10],[-5,-33]])c.lineTo(u,v);
   c.closePath();c.fill();c.restore()
  }
  for(let i=0;i<16;i++){
   c.save();c.translate(256*(i%4),256*(i>>2));c.beginPath();c.rect(0,0,256,256);c.clip();
   rect(0,0,256,256,C);
   if(i===0||i===1){
    const k=i?R:A;rect(0,0,256,256,k);
    for(let j=4;j<27;j+=6){c.strokeStyle=j===10?Y:C;c.lineWidth=j%2?2:3;c.strokeRect(j,j,256-2*j,256-2*j)}
    for(let y=0;y<7;y++)for(let x=0;x<7;x++){
     c.save();c.translate(44+x*28,44+y*28);c.rotate(.786);rect(-8,-8,16,16,(x+y)%2?C:i?Y:J);rect(-5,-5,10,10,k);c.restore()
    }
    for(let [u,v] of [[55,N],[51,C],[46,k],[43,N]])circ(128,128,u,v);
    plane(128,128,.82,.78,Y)
   }else if(i===2||i===5||i===7){
    rect(0,0,256,256,i===2?'#5599ab':i===5?'#193761':'#30648b');
    for(let j=0;j<257;j+=16){line([0,j,256,j],'#f2ffff31',1);line([j,0,j,256],'#f2ffff31',1)}
    if(i===2){
     for(let [x,y] of [[20,26],[190,137],[4,229],[241,14]])for(let k=0;k<23;k++)circ(x+draw()*87-43,y+draw()*98-49,10+draw()*37,[J,'#bed288','#d2d783'][k%3]);
     c.setLineDash([8,6]);line([41,74,100,113,153,97,216,174],R,5);c.setLineDash([]);
     circ(41,74,8,N);circ(41,74,4,C);circ(216,174,7,N);circ(216,174,4,Y);plane(133,103,.69,1.41,C)
    }else if(i===5){
     for(let j=0;j<155;j++)circ(draw()*256,draw()*256,.5+draw()*1.28,C);
     let a=[25,147,69,116,114,131,128,173,185,157,234,79];
     line(a,'#89d6e0',2);for(let j=0;j<a.length;j+=2){circ(a[j],a[j+1],6,Y);circ(a[j],a[j+1],3,C)}
     type('VEGA',76,92,C,15);type('N',126,30,Y,20)
    }else{
     plane(128,113,2.06,.11,C);plane(128,113,1.86,.11,'#6097b6');
     for(let j=0;j<5;j++)line([12,218+j*5,50+j*8,218+j*5],C,1);
     type('MK. 04',186,235,C,20)
    }
   }else if([3,6,8,14].includes(i)){
    let gr=c.createLinearGradient(0,0,0,244);gr.addColorStop(0,i===8?'#5d416f':i===14?'#337260':'#318bb3');gr.addColorStop(1,i===8?'#ff955a':'#fff1ba');c.fillStyle=gr;c.fillRect(0,0,256,256);
    circ(172,96,50,Y);
    for(let k=0;k<6;k++){let x=draw()*278,y=draw()*142+49;for(let j=-2;j<=2;j++)circ(x+j*11,y,23-abs(j)*5,C)}
    if(i!==6)for(let q=0;q<3;q++)for(let j=0;j<6;j++){
     let x=j*57-12,y=130+q*44+draw()*29;
     c.beginPath();c.moveTo(x-64,256);c.lineTo(x,y);c.lineTo(x+72,256);c.fillStyle=[J,A,N][q];c.fill()
    }
    if(i===3){type('FLY NORTH',128,48,C,37);plane(108,112,1.49,.99,R)}
    if(i===14){for(let j=0;j<18;j++)line([j*17,256,j*17,150+draw()*83],'#34553b',4);for(let j=0;j<32;j++)circ(draw()*256,135+draw()*107,4+draw()*11,[Y,R,C][j%3])}
   }else if(i===4||i===9){
    for(let j=-1;j<13;j++)for(let k of [0,244]){rect(j*20,k,14,12,j%2?R:A);rect(k,j*20,12,14,j%2?R:A)}
    if(i===4){line([10,14,128,148,245,14],N,4);line([10,244,100,129],N,3);line([246,244,156,129],N,3);circ(128,139,23,R);plane(128,139,.39,.49,C)}
    else{rect(183,23,45,52,R);plane(205,49,.42,.3,C);for(let j=0;j<8;j++)line([35,85+j*17,108+draw()*116,85+j*17],A,4);type('Maisie',78,57,N,28)}
   }else if(i===10){
    for(let j=1;j<=12;j++)type(''+j,128+98*sin(j*pi/6),137-98*cos(j*pi/6),N,26);
    line([72,82,128,128,169,39],N,7);line([127,107,129,211],R,2);circ(128,128,10,R)
   }else if(i===11){
    rect(0,0,256,256,N);rect(10,10,236,36,Y);type('DEPARTURES',128,36,N,24);
    ['SEABIRD','FINCH','EVERGREEN','BUTTERCUP','NORTHSTAR','HOME'].forEach((s,j)=>{rect(12,53+j*32,232,27,'#274766');type(s,89,73+j*32,C,19);type(['8.25','9.10','9.58','11.30','?','18.05'][j],205,73+j*32,j===4?'#ff8165':Y,19)})
   }else if(i===12){
    for(let j=0;j<256;j+=32){rect(j,0,16,256,'#ea403e55');rect(0,j,256,16,'#ea403e55')}
   }else if(i===13){
    rect(0,0,256,256,N);
    for(let j=0;j<5;j++){
     let x=j<3?48+j*80:87+(j-3)*80,y=j<3?74:171;
     circ(x,y,37,'#a6c0c0');circ(x,y,33,'#172637');
     for(let k=-5;k<=5;k++)circ(x+26*sin(k*.42),y-26*cos(k*.42),2,C);
     line([x,y,x+21*sin(j*5),y-21*cos(j*5)],Y,4);circ(x,y,4,R)
    }
    for(let j=0;j<8;j++)rect(38+j*24,226,16,8,j%3?J:R)
   }else{
    rect(0,0,256,256,'#ca8751');
    for(let j=0;j<170;j++)rect(draw()*256-26,draw()*256,8+draw()*67,draw()*2,j%2?'#823c334a':'#ffe6aa55');
    for(let j=0;j<256;j+=32)rect(0,j,256,1.6,'#77433170')
   }
   for(let n=0;n<1160;n++)rect(draw()*256,draw()*256,1+draw()*2,1.4,n%2?'#edf4ff21':'#3615371a');
   c.restore()
  }
 });
 return new T.MeshLambertMaterial({map})
}
