'use strict';
function* airRooms26(h){
 const sheet=airPrint26(),N=0x193651,M=0x397389,J=0x5aa590,G=0xffbc42,C=0xffefc1,W=0xfff8e7,R=0xde4236,P=0xf0886d,B=0x885038,O=0xc78246,D=0x513038,K=0x343643,S=0xb795b8,H=0xcce4dc,A=0x8bc5dd,
 tones=[R,M,J,C,P,G],both=[-1,1],rng=seed8(2660373),eGeo=new T.SphereGeometry(1,16,10),bigGeo=new T.SphereGeometry(1,26,16),petal=new T.SphereGeometry(1,10,7);
 const won=id=>h.get('am'+id),tag=(id,v=1)=>h.set('am'+id,v),win=(id,n,p)=>h.win('am'+id,n,p);
 const room=(i,name)=>{
  h.room(i,name);
  let sx=(i&1)?1:-1,sz=(i&2)?1:-1,Y=i>=4?52:0,g=h.g,live=h.live;
  let X=x=>sx*(40+x),Z=z=>sz*(13+z),pt=(x,y,z)=>[X(x),Y+y,Z(z)];
  const collide=(x,y,z,w,a,d)=>h.box(...pt(x,y,z),w,a,d);
  function b(x,y,z,w,a,d,c,solid=false,r=0){
   if(solid)collide(x,y,z,w,a,d);
   return r?roundBox(g,...pt(x,y,z),w,a,d,c,r):cube(g,...pt(x,y,z),w,a,d,c)
  }
  const c=(x,y,z,r,a,k,n=12,r2=r)=>cyl(g,...pt(x,y,z),r,a,k,n<5?n:max(n,max(r,r2)>3?28:max(r,r2)>1?20:12),r2);
  function e(x,y,z,w,a,d,k){
   const o=mesh(g,max(w,a,d)>3?bigGeo:eGeo,k,...pt(x,y,z));o.scale.set(w,a,d);return o
  }
  function line(x,y,z,u,v,t,r,col,n=7){
   let a=V(...pt(x,y,z)),b=V(...pt(u,v,t)),q=cyl(g,...a.clone().lerp(b,.5).toArray(),r,a.distanceTo(b),col,n);
   q.quaternion.setFromUnitVectors(up,b.sub(a).normalize());return q
  }
  function print(k,x,y,z,w,a,face=0){
   let geom=k===10?new T.CircleGeometry(w*.5,40):new T.PlaneGeometry(w,a),uv=geom.attributes.uv;
   for(let j=0;j<uv.count;j++)uv.setXY(j,(k%4+.019+.962*uv.getX(j))*.25,1-((k>>2)+.981-.962*uv.getY(j))*.25);
   const p=mesh(g,geom,sheet,...pt(x,y,z));
   if(face===1)p.rotation.x=-pi*.5;
   else p.rotation.y=face===2?-sx*pi*.5:face===3?sx*pi*.5:face===4?(sz===1?0:pi):(sz===1?pi:0);
   return p
  }
  const shade=(x,z,w,d,y=0)=>h.shade(...pt(x,y,z),w,d,.57),
   act=(x,y,z,title,f,r=4.1,test)=>h.action(...pt(x,y,z),title,f,r,test),
   task=(id,t,txt,x,y,z,test)=>h.task('am'+id,t,txt,...pt(x,y,z),test),
   pad=(x,z,l=32,y=0)=>h.pad(...pt(x,y,z),l),
   br=(x,y,z,k='can',col=R,fn)=>h.breakable(...pt(x,y,z),k,col,fn),
   run=(tick)=>h.tick((dt,t,p)=>tick(dt,t,p.x*sx-40,p.y-Y,p.z*sz-13)),
   pack=(q,x,y,z)=>{const f=batch(q);f.position.set(...pt(x,y,z));live.add(f);return f};
  function rug(x,z,w,d,k=i%2){b(x,.019,z,w+.25,.033,d+.25,N);print(k,x,.051,z,w,d,1)}
  function art(x,y,z,k,w=18,a=21,flip=false){
   const span=flip?blueprints28[h.role][i][1]:([2,6].includes(i)?0:36);
   if(span&&abs(x-(flip?54:55))<(w+span)*.5+4.76)return;
   if(flip&&z<4)z=1.38;else if(!flip&&z>106)z=110.62;
   b(x,y,z,w+1.3,a+1.3,.6,D);b(x,y,z+(flip?.36:-.36),w+.7,a+.7,.18,G);
   print(k,x,y,z+(flip?.51:-.51),w,a,flip?4:0)
  }
  function table(x,z,w,d,h=13,k=B,y=0){
   shade(x,z,w+10,d+8,y);
   for(let s of both)for(let j of both){
    let X=x+s*(w*.5-1.63),Z=z+j*(d*.5-1.6);
    b(X,y+h*.5-.75,Z,1.76,h-1.5,1.76,k,true);b(X,y+.47,Z,1.82,.94,1.82,G)
   }
   b(x,y+h-1.54,z,w-.6,1.36,d-.55,k);b(x,y+h-.69,z,w,1.38,d,O,true,.33);
   print(15,x,y+h+.034,z,w-.57,d-.57,1)
  }
  function casebox(x,z,w=11,d=8,h=4,k=R,y=0){
   if(!y)shade(x,z,w+4,d+4);
   b(x,y+h*.5,z,w,h,d,k,true,.4);b(x,y+h*.62,z,w+.12,.33,d+.14,D);
   for(let s of both)b(x+s*w*.33,y+h*.5,z,w*.077,h+.081,d+.16,C);
   b(x,y+h*.55,z-d*.5-.23,w*.33,.58,.65,G)
  }
  function desk(x,z,w,d,a,k=J){
   shade(x,z,w+7,d+8);b(x,a*.5,z,w,a,d,k,true);
   b(x,.6,z,w+.1,1.2,d+.14,D);b(x,a-.66,z,w+.78,1.33,d+.61,C,false,.23);
   let n=Math.ceil(w/12),front=z<40?1:-1;
   for(let j=0;j<n;j++)for(let m=0;m<3;m++){
    let u=x-w*.5+w*(j+.5)/n,v=.99+(a-2.5)*(m+.5)/3;
    b(u,v,z+front*(d*.5+.19),w/n-.55,(a-2.5)/3-.38,.41,k===J?0x499883:k===B?O:M);
    b(u,v+.3,z+front*(d*.5+.56),3,.39,.7,G)
   }
  }
  function cup(x,y,z,k=R){
   const r=scale30.mm(44),h=scale30.mm(95);
   c(x,y+h/2,z,r,h,k,20,r*.81);
   c(x,y+h,z,r*.9,.027,D,20);
   mesh(g,new T.TorusGeometry(r*.946,.048,5,22),C,...pt(x,y+h,z)).rotation.x=pi/2;
   const q=mesh(g,new T.TorusGeometry(.46,.105,6,16),k,...pt(x+.788,y+h*.51,z));q.scale.y=1.21;
   collide(x,y+h/2,z,r*1.68,h,r*1.68)
  }
  function book(x,y,z,k,w=6,d=8){
   b(x,y+.35,z,w,.63,d,k);b(x,y+.35,z-.06,w-.3,.44,d,C);
   b(x-w*.5+.14,y+.35,z,.31,.69,d,k)
  }
  function pot(x,y,z,r=3){
   c(x,y+1.9,z,r,3.8,P,12,r*.72);c(x,y+3.72,z,r*1.04,.82,R);c(x,y+4.15,z,r*.94,.12,D);
   if(y===0){collide(x,2,z,r*1.71,4,r*1.71);shade(x,z,3*r,3*r)}
   for(let j=0;j<6;j++){
    let a=j*2.4,s=2.76+.28*(j%3),u=x+sin(a)*s,v=z+cos(a)*s;
    line(x,y+4,z,u,y+8+j%4,v,.14,J,5);
    e(u,y+8+j%4,v,1.13,2.73,1.23,[J,0x347e60,0x84b84a][j%3]).rotation.z=.93*sin(a)
   }
  }
  function lamp(x,y,z,k=R){
   c(x,y+.22,z,2.97,.42,N);c(x,y+4.37,z,.3,8.2,G,8);
   c(x,y+8.16,z,2.97,4.2,k,16,4.31);c(x,y+6.01,z,3.92,.17,flat(0xfff3ad),16);
   c(x,y+10.34,z,.65,.34,G,8)
  }
  function mail(x,y,z,k=4,w=6){
   b(x,y+.069,z,w,.14,w*.68,C);print(k,x,y+.16,z,w,w*.68,1)
  }
  function parcel(x,z,k=O,y=0){
   b(x,y+2.11,z,7.85,4.22,6.68,k,true);b(x,y+2.13,z,1.42,4.33,6.74,C);b(x,y+2.15,z,7.91,4.33,.84,C);
   print(4,x,y+2.05,z-3.41,3.15,2.12)
  }
  function tiny(x,y,z,tint=R){
   let q=new T.Group();
   function o(x,y,z,w,a,d,k){let m=mesh(q,eGeo,k,x,y,z);m.scale.set(w,a,d)}
   for(let d of both){o(.76*d,1.89,0,.76,.77,.33,P);o(.52*d,.28,.55,.41,.27,.54,D)}
   o(0,.81,0,.85,.81,.73,tint);o(0,1.56,.35,.91,.81,.72,B);o(0,1.45,.88,.54,.42,.66,C);
   for(let d of both)o(.37*d,1.77,1,.113,.15,.14,N);
   o(0,1.53,1.51,.16,.13,.14,N);cube(q,0,2.27,.54,1.92,.26,1.2,tint);
   let obj=pack(q,x,y,z);obj.rotation.y=sz===1?pi:0;return obj
  }
  return {sx,sz,Y,X,Z,g,live,pt,b,c,e,line,print,rug,art,shade,act,task,pad,br,run,pack,table,casebox,desk,cup,book,pot,lamp,mail,parcel,tiny,collide}
 };
 yield;
 // Breakfast. Buttered toast, the jam maker's shelves, two extremely different
 // tea cups and the great red double oven with a climbable towel rail.
 {
  const {b,c,e,collide,line,print,rug,art,shade,act,task,pad,br,run,table,casebox,desk,cup,pot,lamp,mail,parcel,pack,sz,g}=room(0,'Morning kitchen');
  rug(51,51,43,32,1);table(56,61,39,22,13.8);
  print(12,56,13.884,61,11,21.3,1);
  for(let s of both){
   const x=56+s*12,z=61+s*18;
   const seat=scale30.cm(45),at=61+s*6;
   table(x,z,8.46,8.58,seat,J);
   for(let j of both)b(x+3*j,seat+3.67,z+s*3.78,.55,8,.62,J,true);
   b(x,seat+6.47,z+s*3.78,8.46,3.23,1.05,J,true,.34);
   b(x,seat+6.47,z+s*3.78-s*.55,7.3,.35,.16,C);
   c(x,14,at,2.21,.25,W,24);c(x,14.16,at,1.92,.12,M,24);
   b(x,14.43,at,2.04,.42,2.09,B,false,.16);b(x,14.58,at,1.77,.26,1.82,0xffd584,false,.11);
   b(x+.19,14.79,at,.82,.19,.61,G,false,.058).rotation.y=.42;
   cup(x+s*3.91,13.85,at,s<0?R:M)
  }
  c(56,14.46,62,2.62,1.23,C,20,1.66);c(56,15,62,2.38,.19,D,20);
  for(let j=0;j<5;j++)e(56+1.32*sin(j*tau/5),15.52,62+1.32*cos(j*tau/5),.686,.69,.7,[R,G,0x89c14c][j%3]);
  e(56,16.22,62,.72,.69,.68,R);
  desk(56,98,62,14,15.7);pot(81,15.7,100,1.95);
  b(51,15.84,98,15,.21,9.4,M);b(51,16,98,13.76,.17,8.16,N);
  line(52,16,103,52,21,103,.53,G);line(52,21,103,52,21,99,.5,G);line(52,21,99,52,20,99,.5,G);
  for(let s of both)c(52+3*s,16.67,103,.91,1.41,s<0?R:M);
  for(let j=0;j<4;j++)c(64,15.9+j*.322,98,2.21,.346,j%2?C:W,22);
  for(let j=0;j<3;j++){c(31+4*j,17.8,101,1.68,4.2,[R,G,N][j]);c(31+4*j,19.98,101,1.79,.61,C)}
  // Enamel fridge and magnets with a postcard from the coast.
  b(13,16,96,19,32,20,R,true,1.74);
  for(let [y,k] of [[10,19],[25.4,11]]){b(13,y,85.97,18.87,k,1.54,P,false,.75);b(20,y,84.81,.92,k*.56,1.13,C,false,.4)}
  b(13,1,85.3,15,1.32,.6,N);for(let j=-4;j<5;j++)b(13+j*1.48,1,84.91,.53,1.03,.32,B);
  for(let j=0;j<7;j++)e(7.4+1.4*j,23+3*sin(j*3.98),84.79,.8,.8,.44,tones[j%6]);
  print(8,12,11.8,85.11,8,7.4).rotation.z=.16;
  shade(13,96,28,27);
  b(56,7.84,106.4,62,15.68,2.8,J,true);
  b(56,15,106.4,62.7,1.39,2.9,C,true,.18);
  b(96,8.08,106.9,18,16.16,3.78,C,true);
  b(13,11,107.65,18,22,3.3,B,true);
  // Baking corner
  b(96,8.1,96,18,16.2,18,C,true,.49);
  print(13,96,13.73,86.91,15.52,3.04);
  b(96,6.15,86.78,15.67,9.37,.64,K);b(96,10.04,86.16,15,.58,1.22,N);
  for(let s of both)for(let t of both)c(96+s*4.24,16.26,96+t*4.22,3.15,.25,K,14);
  c(95,17.42,94,3,2.35,R,14);c(95,18.74,94,3.3,.51,P);c(95,19.39,94,.71,.82,N);
  for(let s of both)b(95+s*3.5,18,94,2,.51,.84,K);
  for(let j=0;j<3;j++){
   const y=10+j*9;
   b(102,y,21,10,1.02,29,O,true,.2);
   for(let k=0;k<5;k++){
    let z=9+k*6,v=scale30.cm(13+j*2.2);
    c(102,y+.51+v*.5,z,.864,v,tones[(k+j)%6]);c(102,y+.589+v,z,.907,.19,G);
    c(102,y+.49+v*.5,z,.878,1.14,W)
   }
  }
  b(102,37,21,10,1.02,29,O,true);
  for(let z of [7,18,35.1]){
   b(107.38,21.36,z,1.74,32.26,1.3,B,true);
   for(let y of [10,19,28,37])line(98,y-.52,z,107,y-2.5,z,.34,G)
  }
 art(88,25,2.24,14,21,25,true);
  for(let j=0;j<3;j++)parcel(16,14+j*7.1,[O,J,C][j]);
  br(16,4.22,14,'gift',R);br(16,4.22,21.1,'can',G);br(16,4.22,28.2,'can',J);
  br(65,13.89,54,'gift',G);br(85,0,63,'block',J);br(86,0,66,'can',R);br(89,0,62,'can',G);
  pad(30,62,34);pad(75,84,35);
  // Bell-shaped tea infuser with separate movable lid.
  c(70,18.21,96,2.63,5.06,R,14);c(70,18.51,96,2.69,2.12,C);c(70,16,96,2.65,.33,G);
  collide(70,18.21,96,4.77,5.02,4.77);
  let q=new T.Group();
  cyl(q,0,0,0,2.81,.67,N,14);cyl(q,0,.78,0,.77,.93,G,10);
  const lid=pack(q,70,21.08,96);
  run((dt,t)=>{lid.position.y=won('tea')?24.18+.12*sin(t*2):21.08+.15*max(0,sin(t*3))});
  act(70,17,93,'Open the tea caddy',()=>{
   tag('tea');h.say('A very small order','A tin of lemon tea. The tag reads “For Quill, night librarian. Please deliver to the big atlas upstairs.”')
  },4.9,()=>!won('tea'));
  // Biscuit tunnel between the box stacks.
  b(14,3.1,69,4.21,6.2,1.76,G,true,.091);b(14,3.1,68.1,3.98,5.94,.12,C);print(14,14,3.1,68.02,3.61,5.37);
  b(12.1,1.24,36,6.1,2.48,8.65,C,true,.3);b(12.1,2.57,36,6.5,.44,9,R,true);
  for(let j=0;j<3;j++){c(23+j*3.6, .32,34-j,1.63,.62,O,9);for(let k=0;k<3;k++)c(23+3.6*j+.77*sin(k*2.18),.66,34-j+.83*cos(k*2.18),.25,.15,D,6)}
  // Keep the inner doorway clear: the cereal tin sits off its centreline.
 }
 yield;
 // Potted citrus trees, trestles of living orchids, a brass rain chain and flower mill.
 {
  const {b,c,e,collide,line,print,rug,art,shade,act,task,pad,br,run,table,desk,pot,pack,g,pt}=room(1,'Winter garden');
  function orange(x,z,k){
   c(x,4,z,7,8,0xc9653b,16,5.28);c(x,7.7,z,7.32,1.28,P,16);c(x,8.42,z,6.63,.29,D,16);
   shade(x,z,29,28);collide(x,4.26,z,11.83,8.53,11.83);
   c(x,16,z,.91,18,B,10,1.67);collide(x,16.2,z,2.23,17,2.23);
   for(let j=0;j<7;j++){
    let a=j*2.454+k,r=5.64+2*cos(j),u=x+sin(a)*r,v=z+cos(a)*r,y=20+j*2;
    line(x,14+j*1.6,z,u,y,v,.6,B);
    e(u,y,v,5.56,5.18,5.06,[J,0x499254,0x92b944][j%3]);
    e(u+sin(a)*3.81,y-1.84,v+cos(a)*3.81,1.51,1.56,1.5,0xf29426);
    if(j%2===0)collide(u,y,v,7,7,7)
   }
  }
  orange(90,90,0);orange(18,87,1.4);art(90,26,2.21,14,20,23,true);
  rug(54,40,24,36,0);desk(51,96,43,12,13,J);b(51,6.5,104.8,43,13,5.6,J,true);b(51,12.37,104.8,43.7,1.34,5.6,C,true);
  for(let j=0;j<3;j++)pot(36+j*14,13,96);
  for(let j=0;j<3;j++){
   const u=12+j*7.7,v=16+j*1.73;pot(u,0,v,2.2);
   b(u,7.4,v,4.3,1.93,.62,C);b(u,5.75,v,.36,4,.35,B)
  }
  // A hanging chair. Pinstriped ivory and emerald awning.
  const x=91,z=34;
  for(let s of both){
   line(x+s*11,0,z-7,x+s*11,28,z,.65,B);line(x+s*11,0,z+7,x+s*11,28,z,.65,B);
   line(x+s*10.2,9,z,x+s*10.2,28,z,.21,G);collide(x+s*11,12,z,1.59,24,4.3);
  }
  line(x-12,28,z,x+12,28,z,.82,B);
  for(let j=-4;j<=4;j++)b(x+j*3.32,28.7,z,3.34,.86,19.7,j%2?J:C).rotation.x=.14;
  b(x,7.31,z,21,2.22,11,C,true,.9);b(x,12,z+4.7,21,9.91,1.77,J,true,.77);
  b(x-6,10,z+2,6,4.68,2.74,G,true,.89).rotation.z=.18;
  shade(x,z,32,21);
  // The sprinkler has been obstructed. Three blue cans, not a button sequence.
  c(53,.84,70,12,1.68,J,28,11.1);c(53,1.86,70,11.7,.68,C,28);c(53,2.54,70,11.2,.76,D,28);
  collide(53,1.46,70,18,2.92,18);shade(53,70,32,31);
  c(53,5,70,1.44,5.34,G,12);c(53,7.68,70,3.57,.74,M);
  const targets=[[28,0,42],[58,13,92],[95,8.42,33]];
  task('garden','April showers','Blast the blue cans clogging three copper pipes. Look by the citrus pots, on the potting bench and on the swing.',28,1,42);
  targets.forEach(([x,y,z],j)=>{
   c(x,y+.19,z,1.82,.38,0xcd8247,12);
   line(x,y+.21,z,x+3.72,y+.21,z,.32,O);line(x+3.72,y+.21,z,x+3.72,max(.26,y-1.6),z,.31,O);
   br(x,y+.35,z,'can',0x26bfff,()=>{
    if(won('garden')||won('valve'+j))return;
    tag('valve'+j);
    let num=targets.filter((a,n)=>won('valve'+n)).length;
    if(num===3)win('garden','April showers',560);else h.toast('Water pressure',num+' of 3 blue cans cleared')
   })
  });
  let flower=new T.Group();
  for(let j=0;j<8;j++){
   let a=2.4*j,r=5.1+1.31*sin(j*1.91),u=sin(a)*r,v=cos(a)*r,y=9+4.22*sin(a*4.67);
   cyl(flower,u,y/2,v,.21,y,J,7);
   for(let k=0;k<6;k++){
    let q=k*tau/6,o=mesh(flower,petal,j%2?R:G,u+1.37*sin(q),y+.24,v+1.37*cos(q));
    o.scale.set(.85,.38,1.43);o.rotation.y=q
   }
   cyl(flower,u,y+.33,v,.89,.87,j%2?G:O,8)
  }
  const blooms=pack(flower,53,2.92,70);blooms.scale.y=won('garden')?1:.029;
  let spray=new T.Group();for(let j=0;j<24;j++){
   let a=j*2.4,r=2+(j%7)*.87;
   let m=mesh(spray,petal,0x6adcfb,sin(a)*r,10-r*1.57,cos(a)*r);m.scale.set(.2,.39,.19)
  }
  const drops=pack(spray,53,8,70);
  run((dt,t)=>{drops.visible=!!won('garden');if(drops.visible){
    drops.rotation.y=t*1.21;blooms.scale.y=min(1,blooms.scale.y+dt*.56);drops.position.y=8+sin(t*7)*.43
   }});
  pad(44,85,32);pad(77,26,27);br(89,0,66,'gift',P);br(93,0,63,'balloon',G);br(25,0,60,'block',J)
 }
 yield;
 let express=0;
 // A home furnished with souvenirs, numbered steamer trunks, velvet couches,
 // a miniature railway terminus and a mellow bakelite radio.
 {
  const {b,c,e,collide,line,print,rug,art,shade,act,task,pad,br,run,table,casebox,desk,cup,book,pot,lamp,mail,parcel,tiny,pack}=room(2,'Departure lounge');
  rug(58,58,55,41,1);art(89,25,2.1,11,24,22,true);art(17,28,109,8,23,17);
  for(let s of both){
   const x=58+s*23;
   shade(x,59,26,55);b(x,4,59,14,6.4,42,M,true,1.04);b(x+5.61*s,11.7,59,3.51,15.42,42,N,true,1.42);
   for(let u of both){b(x,7.76,59+u*19,15,8.05,4.11,N,true,1.53);b(x+4*s,4.22,59+u*17,1.6,8.42,1.62,B,true)}
   for(let j=-1;j<=1;j++){
    b(x-s,8.04,59+11*j,11.5,2.32,10.97,A,true,.83);
    b(x+3.72*s,13.78,59+11*j,3,9.6,11.12,M,true,1).rotation.z=.15*s;
    if(j===s)b(x+.29*s,12.62,59+11*j,3,7.8,8.74,s===1?G:P,true,1.04).rotation.z= -.45*s
   }
  }
  table(58,57,17,24,7.5);cup(53,7.58,63,M);book(60,7.56,55,J);book(60,8.23,55,G);mail(60,8.91,55);
  desk(52,99.82,44,18.64,8.1,B);b(52,15.2,97,28,14.2,10,O,true,1.31);
  b(52,15.2,91.91,25.9,11.1,.8,D,false,.71);
  for(let j=-3;j<=3;j++)b(45+.97*j,15.26,91.17,.52,8.36,.48,O);
  b(57.31,17.8,91.19,10.86,3.18,.56,G);
  for(let j=-5;j<=5;j++)b(57.31+.88*j,18.38,90.82,.19,j%2?.71:1.48,.2,N);
  for(let j of both)c(57.21+j*3.33,12.91,90.42,1.67,1.52,C,12).rotation.x=pi/2;
  line(61,21.6,99,70,35,99,.22,N);e(70,35,99,.58,.58,.58,G);lamp(35,8.1,95,J);
  const light=mesh(new T.Group(),eGeo,flat(0xffe969));light.scale.set(1.71,.8,.82);
  const dial=pack(light.parent,51,14.75,90.91);
  run((dt,t)=>{dial.visible=!!won('radio');if(dial.visible)dial.scale.setScalar(.65+.22*sin(15*t))});
  task('radio','Northstar calling',()=>won('fuse')?'Install the brass fuse in the lounge radio.':'The lounge radio needs a fuse. The dispatch office keeps spares above its pigeonholes.',52,9,90);
  act(52,9.2,90.5,'Tune the radio',()=>{
   if(!won('fuse'))return h.say('A scratch on the dial','“No power. Borrow the spare fuse above the sorting boxes in Dispatch.” Someone tiny signed it with an inky paw.');
   win('radio','Northstar calling',530);h.say('Northstar calling','“Mayday! I can see home, but the landing lights are out.” A mouse squeaks. “Try our signal lamp in the weather room. I left the lens under the big bed.”')
  },5.34);
  casebox(21,88,12,8,4,N);casebox(21,98,10,9,7,O);pad(62,84,30);pot(94,0,93);
  // The travel piano. Step on three broad ivory keys to bring the clockwork birds out.
  shade(19,19,35,28);b(19,10,12.93,29,20,21.14,D,true,.47);b(19,20.48,12.93,30,1.1,21.88,O,true,.33);
  b(19,12.9,24,23,10,1.61,B);b(19,7.21,27,28,1.2,8,D,true);print(9,19,14,25,8.5,6,4);
  for(let j=0;j<14;j++){
   b(6+2*j,8,28,1.91,.54,6.84,W);
   if([0,1,3,4,5].includes(j%7))b(6.98+2*j,8.61,26,.92,.96,4,K)
  }
  collide(19,8.12,28,28,.65,7);casebox(13,36,11,7,4,R);pad(38,24,28);
  let songbirds=[];
  for(let j=0;j<3;j++){
   const x=8+j*11,k=[G,R,J][j];
   c(x,8.39,29.54,.79,.18,k);
   let q=new T.Group();ball(q,0,1,0,1.26,k);ball(q,0,2.44,.39,.97,k);
   for(let s of both)ball(q,.4*s,2.56,1.22,.17,N);
   cyl(q,0,2.27,1.79,.02,.93,G,6,.42).rotation.x=pi/2;
   const bird=pack(q,x,20.9,18);bird.visible=!!won('bird'+j);songbirds.push(bird)
  }
  task('birds','Birds on the keys','Find the piano and jump across all three inset jewels on the white keys.',19,9,29);
  run((dt,t,x,y,z)=>{
   for(let j=0;j<3;j++){
    let bird=songbirds[j];
    if(!bird.visible&&abs(x-8-j*11)<1.57&&abs(z-29.54)<2.27&&abs(y-8.44)<.42){
     bird.visible=true;tag('bird'+j);
     if(songbirds.every(o=>o.visible))win('birds','Birds on the keys',460);else h.toast('A new voice','Another tiny bird popped out!')
    }
    if(bird.visible){bird.position.y=20.99+max(0,sin(t*4+j))*1.1;bird.rotation.y=.37*sin(t*2+j)}
   }
  });
  // Red trunk with a waiting baggage clerk.
  casebox(14,68,13,10,4.1,R);casebox(14,78,11,8,3.4,C);
  const clerk=tiny(14,4.17,68,N);run((dt,t)=>{clerk.rotation.y=pi+.23*sin(t*2.7)});
  act(14,2,61.9,'Give Porter the parcel',()=>{
   if(won('express'))return h.say('Porter','“You saved my connection. A package for a mouse used to take weeks!”');
   if(express>time){express=0;win('express','Last connection',620)}
   else h.say('Porter','“I cannot miss the last flight! My package is still at the blue trolley in the dispatch office across the hall.”')
  },5);
  br(26,8.1,27,'can',R);br(52,7.57,50,'can',J);br(23,0,52,'gift',G);br(94,0,66,'balloon',G);br(97,0,62,'balloon',P)
 }
 yield;
 // The sorting den. A long writing bureau, stamp collection and working belt.
 {
  const {b,c,e,collide,line,print,rug,art,shade,act,task,pad,br,run,table,casebox,desk,cup,book,pot,lamp,mail,parcel,tiny,pack,X,Y,Z}=room(3,'Dispatch office');
  rug(54,55,42,32,0);art(22,28,2.09,3,18,24,true);art(88,29,2.1,2,25,21,true);
  // Thirty pigeonholes, some with red thread, bundles of envelopes and snapshots.
  shade(18,101,38,27);b(18,13,101.42,32.4,26,15.84,B,true);
  for(let j=0;j<5;j++)for(let k=0;k<6;k++){
   let x=4.86+5.29*k,y=3.06+j*4.94;
   b(x,y,93.4,4.83,4.57,.38,D);
   let n=(k*7+j*3)%5;
   if(n<3){b(x,y-.4,92.79,4,2.71,1.11,[C,W,H][n]);print(4,x,y-.4,92.19,3.97,2.71)}
   if(n===4){b(x,y-1.03,92.46,4.4,2.36,2.21,O);b(x,y-1.11,91.31,2,.65,.13,C)}
  }
  b(18,26.48,101.42,33.4,1.11,16.71,O,true,.37);lamp(11,27.05,98,M);parcel(29.5,101,O,27.08);
  pad(21,84,41);
  // Fuse resting in a hinged brass case.
  b(22,27.49,97,6.41,.76,4.9,N);b(22,29.24,99.32,6.41,4.12,.44,N);
  const tube=new T.Group();
  cyl(tube,0,0,0,.71,3.91,0x83dfea,12).rotation.z=pi/2;
  for(let j of both)cyl(tube,j*1.82,0,0,.82,.82,G,12).rotation.z=pi/2;
  const fuse=pack(tube,22,28.9,96);run((dt,t)=>{fuse.visible=!won('fuse');fuse.position.y=29.03+.27*sin(t*3.67)});
  act(22,28.11,96,'Pick up the fuse',()=>{tag('fuse');h.toast('Spare fuse','For the lounge radio across the hall.')},4.67,()=>!won('fuse'));
  const paperY=scale30.cm(76),seatY=scale30.cm(45);
  table(73,83,34.8,15.6,paperY);
  table(72,68,9.7,8.98,seatY-.76,N);
  b(72,seatY+3.3,64.08,9.54,8.83,1.35,M,true,.48);
  b(72,seatY-.38,68,9.54,.76,8.56,M,true,.29);
  lamp(86, paperY+.04,86,J);cup(59,paperY+.03,80,M);mail(64,paperY+.05,84,9,5.1);
  // A portable typewriter with a red carriage return and a carbon copy.
  b(73,paperY+.65,82,7.24,1.24,6.21,N,true,.25);
  b(73,paperY+2.28,83.62,7.24,2.02,2.9,M,true,.23);
  c(73,paperY+3.15,83.19,.53,8.51,K,14).rotation.z=pi/2;
  b(73,paperY+4.52,83.82,3.71,4.26,.161,W);print(9,73,paperY+4.52,83.73,3.67,4.18);
  b(69.55,paperY+3.62,83.25,1.81,.23,.3,R);
  for(let j=0;j<3;j++)for(let k=0;k<8;k++)c(70.5+.715*k,paperY+1.35+j*.156,79.59+j*.77,.254,.23+.3*j,C,8);
  b(73,paperY+1.4,79.03,3.12,.28,.34,C);
  pad(47,82,33);mail(77,.08,68);mail(81,.09,60,4,4.1);
  act(73,paperY+2,80,'Read the carbon copy',()=>h.say('From the desk of W. Finch','“The little plane keeps flying after the spring runs down. I have seen it change direction to follow a voice. If I tell anyone, they will take it away.”'));
  // Motorized routing table with a delivery cart waiting at its end.
  b(78,4.63,23,44,1.62,13,M,true,.49);b(78,5.44,23,42,.64,10.1,K,true);
  for(let s of both)for(let d of both)b(78+s*19,2.28,23+d*4.8,1.34,4.56,1.37,N,true);
  for(let i=0;i<21;i++)c(58+i*2,5.97,23,.71,10.2,A,7).rotation.x=pi/2;
  collide(78,6.03,23,42,1.27,10.2);shade(78,23,50,19);
  let rose=0,pressed=-20;
  // Timing the parcels matters. The press turns green only while the pink parcel is in the arch.
  for(let side of both)b(78,9.44,23+5.82*side,2,10,1.22,N,true);
  b(78,14.28,23,2.03,1.28,12.73,M,true);
  b(78,3.76,32,8,7.52,5,M,true,.44);b(78,4.32,34.52,5.71,3.46,.28,N);
  c(78,4.31,35.08,1.43,1.12,R).rotation.x=pi/2;
  let plunger=new T.Group(),ready=new T.Group();
  cyl(plunger,0,1.71,0,.48,3.52,G,16);cube(plunger,0,0,0,3.56,.77,3.63,N);
  for(let j of both)cyl(ready,j*2.04,0,0,.54,.41,flat(0x7df75d),14).rotation.x=pi/2;
  const stamp=pack(plunger,78,11.51,23),lamps=pack(ready,78,5.29,34.71);
  task('postmark','Special delivery','Watch the belt in Dispatch. Press the red button as the PINK parcel passes between the pillars. Look for green lights.',78,3.75,36);
  act(78,3.75,36,'Stamp the parcel',()=>{
    if(time-pressed<.5)return;
    pressed=time;
    if(abs(rose-78)<3.9)win('postmark','Special delivery',470);
    else h.toast('Missed the mark','Press when the two green lights come on.')
  },5.6,()=>!won('postmark'));
  for(let j=0;j<2;j++){
   let q=new T.Group();
   cube(q,0,1.28,0,5.5,2.56,4.2,j?O:P);cube(q,0,1.32,0,1.41,2.68,4.29,C);
   cube(q,0,2.7,0,3.12,.12,1.66,W);
   let obj=pack(q,58,6.72,23);
   run((dt,t)=>{let d=(t*.146+j*.5)%1;obj.position.x=X(96-36*d);if(!j){rose=96-36*d;stamp.position.y=11.51-1.75*sin(pi*min(1,(t-pressed)*2));lamps.visible=won("postmark")||abs(rose-78)<3.9}obj.scale.setScalar(min(1,d*14,(1-d)*14))})
  }
  // A short time trial at floor level, with a direct route across the hall.
  b(43,1.61,27,13,1.12,9,M,true,.4);b(49,5,27,1.43,8.41,9,M,true,.47);
  for(let i of both)for(let k of both)c(43+4.8*i,1,27+4.24*k,1.14,.53,K,10).rotation.x=pi/2;
  let q=new T.Group();cube(q,0,1.81,0,6.31,3.61,5.8,R);cube(q,0,1.79,0,1.33,3.67,5.91,W);cube(q,0,1.84,0,6.4,3.66,.82,C);
  let cargo=pack(q,42,2.2,27),last=0;
  task('express','Last connection',()=>express>time?'Deliver to Porter beside the lounge’s red trunk, across the hall.':'Start at the blue luggage cart. Rush the parcel to Porter in the lounge within 24 seconds.',42,2.44,27);
  act(42,2.44,27,'Start express mail',()=>{express=time+24;h.toast('24 seconds • Depart!','Across the hall, red trunk, tiny porter.')},5.8,()=>express===0&&!won('express'));
  run((dt,t)=>{
   cargo.visible=!won('express')&&!express;
   if(!express)return;
   let left=Math.ceil(express-t);
   if(left<=0){express=0;h.toast('Back at Dispatch','The cart is ready for another run.')}
   else if(left!==last&&(left===14||left===7||left===3))h.toast(left+' seconds left','Porter waits by the red trunk.');
   last=left
  });
  for(let j=0;j<3;j++){parcel(13+8*j,13,tones[j]);parcel(13+8*j,21,O);mail(13+8*j,4.24,21,4,4)}
  parcel(17,17,C,4.22);parcel(25,17,J,4.22);
  for(let j=0;j<4;j++){br(90+j*3.6,0,48,'can',tones[j]);br(10+j*3.91,0,68,'block',tones[3-j])}
  br(36,0,71,'balloon',R);br(37,0,69,'balloon',G);pot(95,0,96)
 }
 yield;
 // The flight library has book stairs, an enormous atlas and a miniature
 // lantern behind its return slot. Quill trades a night pass for a tin of tea.
 {
  const {b,c,e,collide,line,print,rug,art,shade,act,task,pad,br,run,table,casebox,desk,cup,book,pot,lamp,mail,parcel,tiny,pack,pt}=room(4,'Flight library');
  function shelf(x,z,w,num){
   let height=7*num+1,front=z<54?1:-1;
   shade(x,z,w+4,19);b(x,height*.5,z-front*4,w,height,.82,D,true);
   for(let s of both)b(x+s*(w/2-.62),height*.5,z,1.24,height,9,B,true);
   for(let j=0;j<=num;j++){
    b(x,j*7+.48,z,w+1.21,.96,10.5,O,true);
    b(x,j*7+.53,z+front*5.39,w+.8,.49,.33,G);
    if(j===num)continue;
    let prev=x-w/2+1.3;
    while(prev<x+w/2-3){
     let wid=1.13+rng()*2.03,h=4.21+rng()*1.69,k=tones[Math.floor(rng()*6)];
     if(prev+wid>x+w/2-1.18)break;
     let mid=prev+wid*.5,y=7*j+1;
     b(mid,y+h/2,z,wid-.11,h,7.8,k);
     b(mid,y+h-.9,z+front*3.96,wid-.21,.21,.16,0xf5cb76);
     if(wid>2.3)b(mid,y+1.79,z+front*3.96,wid*.69,1.31,.15,C);
     prev+=wid
    }
    collide(x,7*j+3.6,z,w-2.4,5.5,7.92)
   }
  }
  shelf(19,104,28,5);shelf(91,104,29,5);shelf(20,7.22,28,3);
  art(21,35,2.17,2,21,15,true);art(91,28,2.19,8,19,19,true);
  rug(59,58,67,51,0);table(62,62,42,22,15);lamp(78,15,66,M);cup(47,15,68);
  b(61,15.61,62,21,1.18,14,B,true,.31);
  for(let j of both)b(61+4.98*j,16.37,62,9.89,.89,13.29,C,true);
  print(2,61,16.88,62,19.4,12.81,1);
  b(61,16.93,62,.22,.09,13.16,B);b(57,17,57,.74,.19,7.61,R);
  const quill=tiny(67,16.9,59,J);
  run((dt,t)=>{quill.rotation.y=-.31+.28*sin(t*1.8);quill.position.y=68.92+abs(sin(t*3))*.07});
  task('library','Tea for Quill',()=>won('tea')?'Deliver lemon tea to Quill on the large atlas in the upstairs library.':'Look in the red caddy by the sink downstairs. Take the tea to Quill, keeper of the big atlas.',67,18,59);
  act(67,17.82,59,'Talk to Quill',()=>{
   if(won('library'))return h.say('Quill','“The bookmark fits the drawer under the bed. Ever noticed the tiny mail tubes behind the big books?”');
   if(!won('tea'))return h.say('Quill','“You can borrow my brass bookmark. First, would you bring my lemon tea from the red tin on the kitchen counter?”');
   win('library','Tea for Quill',490);h.say('Quill','“Thank you! Take my brass bookmark. The drawer under the bed is stuck, but the bookmark will slip into the catch.”')
  },4.71);
  // Flight of atlases as a second route to Quill.
  for(let i=0;i<6;i++){
   let x=15+4*i,y=2.1+i*2.15,z=57+1.1*i;
   b(x,y*.5,z,4.3,y,12.2,tones[i],true);
   b(x,y*.51,z,4.42,.85*y,11.87,C);b(x,y-.06,z,4.55,.27,12.64,tones[i]);shade(x,z,6.2,15)
  }
  b(38.99,6.79,61,3.38,13.58,11.45,N,true);b(38.99,7,60.9,3.43,11.8,11.4,C);
  pad(63,45,34);pad(21,91,47);
  for(let j of both){book(84,0,36+9*j,M);book(84,.69,36+9*j,N);book(84,1.4,36+9*j,P)}
  pot(94,0,79);casebox(88,20,15,8,6,J);
  // Brass globe with a map and meridian.
  c(89,6.46,20,3.7,.94,B);c(89,9,20,.41,5,G);
  e(89,15,20,5.43,5.43,5.43,M);e(87,16.5,15.6,2,1.4,1.18,J);e(91.32,13.2,15.68,1.76,2.36,1.05,J);
  const ring=mesh(new T.Group(),new T.TorusGeometry(6.26,.24,8,42),G);
  ring.rotation.y=.92;pack(ring.parent,89,15,20);
  c(54,3.23,104,3.8,6.46,N);c(54,6.77,104,4.22,.79,G);collide(54,3.53,104,6,7,6);
  print(4,54,4.7,100.05,3.86,2.44);
  act(54,3.5,100,'Ride the book return',()=>h.jump(113,53.1,62,pi),4.5,()=>!!won('library'));
  br(54,16.95,65,'can',G);br(94,0,50,'block',P);br(41,0,91,'gift',M);br(44,0,93,'gift',J);
  br(11,35.97,100,'balloon',R);br(29,35.97,100,'gift',G)
 }
 yield;
 // A home-built, climbable airport tower. The signal and wind instruments work independently.
 {
  const {b,c,e,collide,line,print,rug,art,shade,act,task,pad,br,run,table,casebox,desk,cup,book,pot,lamp,mail,parcel,tiny,pack,pt,g}=room(5,'Weather room');
  rug(53,58,56,51,0);art(21,26,2.26,5,24,24,true);art(88,26,2.26,8,21,17,true);
  const x=59,z=68;
  // Enamel beacons, striped tower shaft, inset portholes and an octagonal glazed cab.
  shade(x,z,44,43);
  b(x,1,z,23,2,23,N,true,.7);b(x,2.35,z,19,.74,19,O,true,.3);
  for(let j=0;j<5;j++){
    let y=2.72+j*3.61,r=7.62-.42*j;
    c(x,y+1.805,z,r-.42,3.61,j%2?R:C,32,r);
    collide(x,y+1.805,z,r*1.67,3.61,r*1.67);
    if(j%2===0)for(let a of [0,pi*.5,pi,pi*1.5]){
     let p=sin(a),q=cos(a);
     line(x+p*(r-.62),y+1.8,z+q*(r-.62),x+p*r,y+1.8,z+q*r,1.32,G,18);
     line(x+p*r,y+1.8,z+q*r,x+p*(r+.09),y+1.8,z+q*(r+.09),1.02,N,18)
    }
  }
  b(x,20.87,z,28,1.32,28,M,true,.6);b(x,21.74,z,28.24,.54,28.24,G,true,.17);
  // Rail at the rear. Clear approaches to the catwalk on either flank.
  for(let s of both){
   for(let k=-3;k<=3;k++)line(x+k*4.48,22,z+s*13.56,x+k*4.48,24.74,z+s*13.56,.15,C);
   line(x-13.67,24.74,z+s*13.56,x+13.67,24.74,z+s*13.56,.18,G);
   collide(x,23.37,z+s*13.56,27.18,2.74,.31)
  }
  c(x,23,z,7.37,2.01,M,8,7.02);
  c(x,27.6,z,9.44,7.21,0x397294,8,7.29);
  for(let j=0;j<8;j++){
   let a=j*pi/4,p=sin(a),q=cos(a);
   line(x+p*7.29,23.8,z+q*7.29,x+p*9.44,31.2,z+q*9.44,.33,C);
   line(x+p*7.87,26,z+q*7.87,x+p*6.32+q*3.69,26,z+q*6.32-p*3.69,.12,A)
  }
  collide(x,26.65,z,14.05,9.31,14.05);
  c(x,31.46,z,10.49,.91,N,8);c(x,32.28,z,6.92,.82,C,8,10.3);
  collide(x,31.86,z,17.44,1.67,17.44);
  c(x,33.54,z,4.83,1.75,R,28);c(x,34.5,z,4.99,.45,G);
  c(x,36.62,z,3.29,3.99,M,28);c(x,38.88,z,4.44,.55,N);c(x,39.73,z,1.69,1.15,R,28,4.28);
  c(x,42.64,z,.16,4.91,G);e(x,45,z,.68,.66,.68,flat(0xff6254));collide(x,36.49,z,7.83,7.56,7.83);
  // Cup anemometer, driven by the crank at the far side of the gallery.
  let spinner=new T.Group();
  c(x-12.48,25.17,z,.26,6.38,N);c(x-12.48,22.3,z,1.56,.6,R);
  for(let j=0;j<3;j++){
   let a=j*tau/3;
   cube(spinner,1.22*sin(a),0,1.22*cos(a),.23,.28,2.52,G).rotation.y=a;
   let spoon=mesh(spinner,new T.SphereGeometry(1,16,10,0,pi),[R,C,M][j],2.44*sin(a),0,2.44*cos(a));
   spoon.rotation.y=a-pi/2;
   let inside=mesh(spinner,new T.SphereGeometry(.95,16,10,0,pi),D,2.44*sin(a),0,2.44*cos(a));
   inside.scale.x=-1;inside.rotation.y=spoon.rotation.y;
  }
  const rotor=pack(spinner,x-12.48,28.22,z);
  pad(82,68,39);
  b(70.3,23,68,2.72,2,3,M,true,.26);
  c(70.3,24.21,68,1.02,.42,R);
  task('wind','Test pilot',()=>won('spin')?'Cross the gold walkway around the cabin. Release the wind cups on the opposite side.':'Bounce onto the weather tower. Turn the red crank on its gold walkway.',70.3,23.1,68);
  act(70.3,23.1,68,'Turn the crank',()=>{tag('spin');h.toast('Still stuck','Unclip the little wind cups across the walkway.')},4.3,()=>!won('spin'));
  act(46.52,23,68,'Free the wind cups',()=>{win('wind','Test pilot',530)},4.65,()=>!!won('spin')&&!won('wind'));
  run((dt,t)=>{rotor.rotation.y+=dt*(won('wind')?4.1:won('spin')?1.9*sin(t*9):0)});
  table(52,35,31,16,15,B);print(5,48,15.06,36,13,11,1);
  b(61,15.32,38,8.1,.62,8.1,N);c(61,16.04,38,2.26,.88,R);
  const stage=new T.Group();
  for(let s of both){
    cyl(stage,s*3.46,0,0,1.72,.89,G,22).rotation.z=pi/2;
    cyl(stage,s*3.93,0,0,1.44,.25,flat(0xfff1a4),22).rotation.z=pi/2;
    for(let j=0;j<13;j++){
     const dot=mesh(stage,petal,flat(0xfff7c4),s*(4.4+j*1.39),.31*sin(j*4),.31*cos(j*4));
     dot.scale.setScalar(.42-j*.024)
    }
  }
  const beacon=pack(stage,x,36.67,z);
  run((dt,t)=>{beacon.visible=!!won('vega');if(beacon.visible)beacon.rotation.y=t*1.23});
  act(61,16.84,38,'Focus the beacon',()=>{
    if(!won('radio'))return h.say('A silent receiver','The dial barely flickers. The aerial wire runs downstairs to the lounge radio.');
    if(!won('lens'))return h.say('Missing lens','A note from Quill says the lens rolled into a locked drawer under the bed. Quill keeps a brass bookmark that opens it.');
    win('vega','Bring them home',620);h.say('The signal returns','“The storm passed! Is that my red biplane?” Our model plane in the hangar can fly again.')
  },4.3);
  task('vega','Bring them home',()=>!won('radio')?'Repair the downstairs radio first.':!won('lens')?'Borrow a bookmark from Quill to open the blue drawer in the Cloud bedroom.':'Focus the beacon at the red button below the control tower.',61,16.8,38);
  pad(47,21,34);casebox(28,41,11,8,4,R);casebox(28,32,9,8,7,B);
  desk(33,100.15,41,15.3,14,M);lamp(18,14,97,G);print(5,39,14.08,99,14,10,1);
  b(27,18,98,10,8,8,N,true,.48);print(13,27,18,93.9,9.47,6.93);
  pad(32,87,33);
  // A fabric windsock secured to a weighted tripod on the open side of the tower.
  for(let j=0;j<3;j++)line(89+6.7*sin(tau*j/3),.29,88+6.7*cos(tau*j/3),89,8,88,.49,N);
  c(89,14,88,.48,28,N);collide(89,14,88,1,28,1);
  for(let j=0;j<5;j++){
   let o=c(89,27.9-.71*j,86-j*3.76,3.59-.42*j,3.84,j%2?C:R,22,3.17-.42*j);
   o.rotation.x=1.39
  }
  for(let j=0;j<3;j++){
   let x=15+2*j,z=66+7*j;
   parcel(x,z,O);br(x,4.22,z,'can',[M,R,G][j])
  }
  br(96,0,23,'gift',P);br(12,0,29,'balloon',G);br(94,0,51,'block',N);
  br(20,0,46,'gift',S);br(93,0,58,'block',J)
 }
 yield;
 // Above the lounge, Jules has turned a quilt and a blanket fort into a
 // miniature archipelago. The bookmark fits the jammed blue drawer.
 {
  const {b,c,e,collide,line,print,rug,art,shade,act,task,pad,br,run,table,casebox,desk,cup,book,pot,lamp,mail,parcel,tiny,pack,pt}=room(6,'Cloud bedroom');
  rug(58,45,62,54,0);art(25,25,2.3,6,23,18,true);art(90,25,109.4,3,22,25);
  shade(58,80,57,58);b(58,10.61,105.3,38,21.22,9.3,M,true,.8);
  for(let j=-3;j<=3;j++)b(58+5*j,15.1,100.33,4.64,9.68,.84,A,false,.39);
  for(let s of both)for(let d of both){
   b(58+s*15.8,4.42,80+d*19.3,2.6,8.84,2.68,O,true);
   if(d===1){c(58+s*17.66,12,102,1.54,24,C);e(58+s*17.66,24.19,102,2,2,2,G)}
  }
  art(53,34,109.42,2,28,15);
  b(58,6.82,80,35,2.12,43,M,true,.41);b(58,9.41,80,34.86,3.23,42.7,W,true,1.13);
  b(58,11.46,74,35.17,1.44,30.6,M,true,.6);
  for(let j=-3;j<4;j++)for(let k=0;k<5;k++){
   const x=58+4.91*j,z=62+k*5.87;
   b(x,12.23,z,4.88,.21,5.82,[A,M,S,P,J][(j+7+k*3)%5]);
   if(!((j+k)%4))print(6,x,12.39,z,4.72,5.72,1)
  }
  for(let j of both)b(58+j*8.91,12.1,94,15.22,3.63,8.6,C,true,1.56);
  // Storage drawer pulled partway out from the side.
  b(79,2.37,78,12.74,4.74,19,A,true,.29);
  b(85.39,2.43,78,1.02,4.86,19.33,M,true);b(86.18,2.66,78,.92,.72,4.7,G);
  c(82,5.12,78,2.34,.77,G,18);
  const q=new T.Group();cyl(q,0,0,0,1.92,.61,0x91efff,18);
  const glass=pack(q,82,5.82,78);
  run((dt,t)=>{glass.visible=!won('lens');glass.position.y=58+.14*sin(t*2.7)});
  act(87,1.8,78,'Free the lens',()=>{
   if(!won('library'))return h.say('Blue drawer','The drawer is jammed. A thin brass bookmark might slip through. Ask Quill in the library.');
   tag('lens');h.toast('Beacon lens','It fits the control tower in the weather room.')
  },5.4,()=>!won('lens'));
  desk(29.5,103.5,13.9,11.68,10,B);lamp(26,10,104,J);
  const rClock=scale30.cm(7);
  c(33,11.62,100,rClock,1.04,R,24).rotation.x=pi/2;
  print(10,33,11.62,99.45,2*rClock-.18,2*rClock-.18);
  for(let j of both){
   line(33+.56*j,10.75,100,33+.74*j,10,100,.095,G);
   line(33+.48*j,12.65,100,33+.81*j,13,100,.072,G);
   e(33+.83*j,13.02,100,.62,.283,.453,G).rotation.z=.36*j
  }
  collide(33,11.48,100,2.42,2.96,1.06);
  book(20,0,72,N);book(20,.71,72,C);book(20,1.4,72,R);
  const bunny=tiny(58,12.45,67,G);run((dt,t)=>bunny.rotation.y=pi+.29*sin(t*1.61));
  act(58,13.43,67,'Talk to Pipkin',()=>{
   if(won('bear'))return h.say('Pipkin','“Watch closely when the propeller turns. A little red plane flying all by itself!”');
   if(won('pin')){win('bear','Wings for Pipkin',470);h.say('Pipkin','“For me? Wings at last. I promise to send you postcards from every cloud!”');return}
   h.say('Pipkin','“I had a pair of gold pilot wings. I last saw them inside a golden present. Could be under the bed, by the tent, or in the wardrobe.”')
  });
  task('bear','Wings for Pipkin',()=>won('pin')?'Take the gold wings to Pipkin on the quilt.':'A golden package in the Cloud bedroom holds a pair of wings for Pipkin. Check beneath the furniture.',58,13.4,67);
  // Low, playable crawl space under the bed, open from the foot.
  for(let [x,z] of [[57,86],[16,28],[94,11]])br(x,0,z,'gift',G,()=>{
   if(won('pin'))return;
   if(x===57){tag('pin');h.toast('Gold wings','Take them to Pipkin on the quilt.')}
   else h.toast('Only crumbs','The mice left a trail under the quilt.')
  });
  for(let j=0;j<5;j++)c(56+1.57*sin(j*2.1),.17,55+j*5.4,.73,.24,O,7);
  // striped camping tent and reading corner, open on the gable ends
  for(let j of both){
   b(17+5.71*j,7.82,34,.81,19.38,16.81,j===1?P:R).rotation.z=-.625*j;
   for(let k=-1;k<=1;k++)b(17+5.72*j,7.9,34+k*5.7,.91,19.38,1.29,W).rotation.z=-.625*j;
   collide(17+10*j,2.44,34,2,4.88,16.67);
   collide(17+6.15*j,8.39,34,3.12,7,16.67)
  }
  b(17,15.29,34,1.38,1.34,18.9,O,true);
  b(17,.63,36,9,1.26,8.2,J,true,.5);mail(17,1.32,35);
  // Open wardrobe and the route up via suitcases.
  b(94,15.5,2.65,21,31,1.38,D,true);b(94,30.67,9.7,21,1.36,14,O,true);
  for(let s of both)b(94+9.94*s,15.5,9.7,1.21,31,14,B,true);
  line(85,27,9.7,102,27,9.7,.36,G);
  for(let j=-2;j<=2;j++){
   let x=94+j*3.4;
   b(x,19.91,9.7,2.84,13.68,8,tones[j+2],true,.76);
   b(x,20.74,13.77,.21,10,.21,G);e(x,25.52,13.84,.37,.47,.23,N);
   for(let s of both)b(x+s*.79,15,13.73,.98,1.49,.22,[C,N,C,N,R][j+2],false,.11)
  }
  casebox(98.4,52,14,9,4,J);casebox(87.5,52,7.13,8,7,P);casebox(78.6,52,9,9,9.6,N);
  pad(44,48,30);pad(99,24,44);
  for(let j=0;j<3;j++)br(87.1+6.9*j,31.35,15.2,'balloon',tones[j]);
  // Ceiling weather balloon with wicker basket.
  const ballo=new T.Group();
  // One continuous, subtly scalloped envelope, with tapered panels and a wicker gondola.
  const fabric=new T.SphereGeometry(1,64,24),apos=fabric.attributes.position,colors=new Float32Array(apos.count*3);
  for(let j=0;j<apos.count;j++){
   const u=j%65,a=u*pi/32,y=apos.getY(j),radius=6.18*(1+.23*y)*(.99+.012*cos(a*16));
   apos.setXYZ(j,apos.getX(j)*radius,7.93*y,apos.getZ(j)*radius);
   new T.Color(y<-.87?M:y>.94?G:cos(a*8)>0?C:R).toArray(colors,3*j)
  }
  fabric.setAttribute('color',new T.BufferAttribute(colors,3));fabric.computeVertexNormals();
  mesh(ballo,fabric,0xffffff);cyl(ballo,0,-7.32,0,2.08,.77,G,24,1.67);
  for(let k=0;k<4;k++)cube(ballo,0,-11.12+k*.72,0,4.21,.16,4.25,k===3?N:B);
  cube(ballo,0,-10,0,4.14,2.66,4.18,O);for(let s of both)for(let j of both)cyl(ballo,1.84*s,-7.41,1.85*j,.14,4.31,N,6);
  cyl(ballo,0,10.4,0,.089,5.25,N,7);
  const airship=pack(ballo,41,37,25);
  let rope=new T.Group();cyl(rope,0,0,0,.089,1,N,8);
  const cord=pack(rope,41,48,25);
  const lowered=()=>won('lower')&&!won('airmail');
  airship.position.y=52+(lowered()?13:37);
  run((dt,t)=>{
   const tgt=52+(lowered()?13:37);
   airship.position.y+=(tgt-airship.position.y)*min(1,dt*2.1);airship.rotation.y=.36*sin(t*.93);
   cord.scale.y=max(.05,89.1-airship.position.y);
   cord.position.y=102-cord.scale.y*.5
  });
  // A letter under the tent pillow, a ceiling pulley, and a basket that actually comes down.
  line(41,49.4,25,94,49.4,10,.14,N);line(94,49.4,10,94,32,10,.14,G);
  c(94,31.91,10,1.33,1.11,M);e(94,32.58,10,1.21,.57,.99,R);
  task('airmail','Letters to the clouds',()=>!won('tent')?'Read the folded note hidden inside the striped tent.':!won('lower')?'Use the pulley on top of the wardrobe to lower the balloon.':'Slip the letter into the low basket before the balloon takes off.',17,2.17,35);
  act(17,2.17,35,'Unfold the note',()=>{tag('tent');h.say('Jules, age seven','“Dear Cloud People, could you send a little rain? The orange trees are thirsty.” A tiny sketch shows a rope above the wardrobe.')},3.31,()=>!won('tent'));
  act(94,32.6,10,'Lower the balloon',()=>{tag('lower');h.toast('Basket coming down','Carry the letter to the striped balloon.')},4.24,()=>!!won('tent')&&!won('lower'));
  act(41,2,25,'Post the letter',()=>{win('airmail','Letters to the clouds',585)},4.44,()=>lowered()&&airship.position.y<65.5)

 }
 yield;
 // The model hangar. The biplane leaves its stand, banks across the runway
 // and flies a loop, all within the room's physical bounds.
 {
  const {b,c,e,collide,line,print,rug,art,shade,act,task,pad,br,run,table,casebox,desk,cup,book,pot,lamp,mail,parcel,tiny,pack,pt,X,Z,Y}=room(7,'Model hangar');
  // Racing pennants, blueprint board, trays of spares and a model strip.
  art(22,30,2.12,7,28,22,true);art(93,24,109,3,21,28);
  b(56,.089,59,24,.178,80,K);for(let s of both)b(56+s*11.18,.204,59,.56,.08,79,C);
  for(let i=0;i<10;i++)b(56,.214,26+7.4*i,.83,.07,3.71,G);
  for(let j=0;j<5;j++)b(48+j*4,.22,21,2.2,.081,2.34,C);
  for(let j=0;j<7;j++){
   let x=12+12*j,z=20,y=38.67+5*(j-3)**2/9;
   if(j<6)line(x,y,z,x+12,38.67+5*(j-2)**2/9,z,.11,D);
   c(x,y-2.48,z,2.63,5.15,tones[j%6],3,.1)
  }
  line(12,43.67,20,1,46,20,.11,D);line(84,43.67,20,109,46,20,.11,D);
  // Lights follow the winding key.
  let lamps=new T.Group();
  for(let j=0;j<7;j++)for(let s of both){
    let x=s*13.06,z=(j-3)*11;
    c(56+x,.42,59+z,.76,.84,N,8);
    cyl(lamps,x,.89,z,.54,.8,G,8)
  }
  const lit=pack(lamps,56,0,59);lit.visible=!!won('flight');
  table(21,80,29,19,14,B);print(7,20,14.061,80,16,13,1);lamp(10,14,84,R);cup(33,14.03,81,M);
  mail(29,14.04,75,9,7);act(29,15.1,75,'The unsent letter',()=>{
   tag('note');h.say('The unsent letter','“Dear Maisie, I finally finished the little red plane. You were right. With a paperclip on its nose, it flew right out of the window.” A tiny key falls out of the fold.')
  },4.64);
  pad(27,63,32);
  for(let i=0;i<3;i++)casebox(26,42-i*9,12,8,3.7+i*3.4,tones[2-i]);
  desk(22,9.69,29,14,13.19,M);
  for(let j=0;j<3;j++){c(13+j*8,14.3,10,2.77,2.22,[R,J,C][j]);c(13+j*8,15.47,10,2.84,.26,G)}
  for(let j=0;j<4;j++){
   parcel(81+8.85*(j%2),30+7.41*(j>>1),j%2?C:O);br(81+8.85*(j%2),4.23,30+7.41*(j>>1),'block',tones[j])
  }
  // A seated gear train, model dolly and wind-up crank.
  c(56,.83,14,4.2,1.5,M,14);collide(56,.75,14,6.68,1.5,6.68);
  c(56,2.34,14,1,1.64,G,12);b(56,3.47,14,6.94,.54,.88,G);
  for(let s of both)e(56+s*2.8,4,14,1.14,1.22,.67,G);
  let body=new T.Group(),cockpit=mesh(body,new T.SphereGeometry(1,32,20),R);
  cockpit.scale.set(2.05,2.22,9.41);cube(body,0,2.06,-.7,2.21,.81,3.52,N);cube(body,0,2.56,1,2.47,.96,.64,A);
  for(let s of both){
   roundBox(body,0,s*2.99,2.04,26,.59,5.71,G,.29);
   for(let j of both){
    cube(body,s*9.74,0,2.11+j*1.81,.29,6.12,.31,N);
    cube(body,j*11.54,s*2.99,2.09,1.31,.66,5.79,R);
   }
   cyl(body,2.43*s,-4.38,2,1.12,.56,K,20).rotation.z=pi/2;
   cyl(body,2.43*s,-4.38,2,.57,.68,C,18).rotation.z=pi/2;
   cyl(body,s*2.43,-3.58,2,.13,2.41,N,6)
  }
  cube(body,0,1.67,-7.11,.65,4.71,4.4,R);cube(body,0,0,-7.18,9.83,.57,4.11,R);
  for(let side of both)cube(body,side*.38,2.15,-7.11,.23,.47,3.49,C);
  cyl(body,0,0,8.52,1.68,1.61,N,24).rotation.x=pi/2;
  ball(body,0,0,9.6,1.04,G);const craft=pack(body,56,5.68,30);
  const prop=roundBox(craft,0,0,9.55,.71,9.61,.48,N,.23);prop.rotation.z=.59;
  let started=-100;
  run((dt,t)=>{
   let age=t-started;
   lit.visible=!!won('flight');prop.rotation.z+=dt*(age>=28?.23:27);
   if(age>=28){craft.position.set(...pt(56,5.68,30));craft.rotation.set(0,0,0);return}
   let u=clamp(age/28,0,1),a=tau*2*u,q=sin(pi*u),x=56-27*q*sin(a),y=5.68+24*q,z=59-29*cos(a);
   let dx=-27*(cos(pi*u)*.25*sin(a)+q*cos(a)),dz=29*sin(a),angle=atan2(dx,dz);
   craft.position.set(...pt(x,y,z));craft.rotation.set(-.21*cos(pi*u),angle*min(1,q*6),.31*sin(a),'YXZ')
  });
  // Slalom course. Chase a white strobe around the outside of the practice runway.
  let stage=0,deadline=0;
  const gates=[[37,25],[37,56],[40,100],[75,94],[78.7,58],[71.5,23]],marks=[];
  for(let j=0;j<gates.length;j++){
    let [x,z]=gates[j],q=new T.Group();
    c(x,.16,z,2.48,.32,N);c(x,.39,z,2.27,.19,j?M:R);c(x,.53,z,1.66,.12,C);
    cyl(q,0,0,0,2.22,.14,flat(0xffdc31),24);
    for(let k=0;k<3;k++)cube(q,0,1.07+k*.78,0,1.82-.5*k,.36,.72,flat(0xfff7b7));
    marks.push(pack(q,x,.68,z))
  }
  task('slalom','Runway relay',()=>!stage?'Start at the red timing disc beside the model plane. Chase the flashing discs in order.':'Run through each flashing marker. Dash along the runway!',37,1,25);
  h.tasks[h.tasks.length-1].route=()=>h.world(...pt(gates[stage][0],1,gates[stage][1]));
  act(37,1,25,'Start the relay',()=>{stage=1;deadline=time+25;h.toast('Runway relay','25 seconds! Follow the yellow lights.')},4.63,()=>!stage);
  run((dt,t,x,y,z)=>{
   if(stage){
    if(t>deadline){stage=0;h.toast('Time is up','Try the red timing disc again.')}
    else if(abs(y)<3&&Math.hypot(x-gates[stage][0],z-gates[stage][1])<4.33){
     if(++stage===gates.length){
      stage=0;if(!win('slalom','Runway relay',630))h.toast('Relay complete',(25-deadline+t).toFixed(1)+' seconds')
     }else h.toast('Gate '+(stage-1)+' of 5',Math.ceil(deadline-t)+' seconds left')
    }
   }
   for(let j=0;j<marks.length;j++){let m=marks[j];m.visible=j===stage&&(stage>0||!won('slalom'));if(m.visible)m.scale.y=1.34+.44*sin(t*7)}
  });
  // A second access route with an incentive to return to the library.
  b(73,2.9,55,5,5.8,4.72,B,true);b(73,6.19,55,5.72,.72,5.41,G);
  print(4,73,3.44,52.56,3.71,2.4);
  act(73,2.6,51.01,'Return to the library',()=>h.jump(-94,52.22,-108,pi),4.4,()=>!!won('library'));
  act(56,3.38,14,'Wind the biplane',()=>{
   if(!won('note'))return h.say('An empty socket','The tiny winding key is missing. Search the pilot’s writing desk beside the runway.');
   if(!won('vega'))return h.say('No signal','The red plane has power, but no way to find home. Light the beacon in the upstairs weather room.');
   started=time;win('flight','Flight zero',850)
  },5.91,()=>time-started>28);
  task('flight','Flight zero',()=>!won('note')?'Find the unsent letter on the worktable beside the runway.':!won('vega')?'Light the weather beacon before winding the model plane.':'Spin the brass key at the head of the runway and watch the red biplane take off.',56,3.38,14);
  task('cargo','Safe landing','Burst the three red balloons hovering over the tall luggage rack. Leave the others for the crew.',94,14.3,78);
  // Double-deck rolling luggage rack. The open sides make the cargo visible from the runway.
  shade(94,75,28,22);
  for(let s of both)for(let d of both){
   const x=94+8*s,z=75+6.5*d;
   c(x,1.07,z,1.07,.9,K).rotation.z=pi/2;c(x,1.07,z,.53,1.02,G).rotation.z=pi/2;
   c(x,7.28,z,.48,10.88,M)
  }
  b(94,2.49,75,18.5,1.26,15.84,M,true,.42);
  b(94,12.37,75,18.5,1.26,15.84,J,true,.42);
  for(let s of both)collide(94+8*s,6.7,75,1.1,11.1,14);
  casebox(94,75,12.8,11,3.85,G,3.12);
  casebox(94,75,11,9.3,3.41,N,7.08);
  pad(77,80,31);
  for(let j=0;j<5;j++)br(87+j*3.48,13.04,j%2?77:73,'balloon',j%2?G:R,()=>{
   if(j%2){if(!won('cargo'))h.toast('Ballast loose','Look for red balloons over the luggage.');return}
   if(won('flag'+j))return;
   tag('flag'+j);let k=[0,2,4].filter(n=>won('flag'+n)).length;
   if(k===3)win('cargo','Safe landing',460);else h.toast('Red balloons',k+' of 3 cleared')
  });
 }

 // Pinning a lead follows its prerequisites as they change, even if the
 // player did part of another character's errand in a previous visit.
 const aim={
   noteTent:[-57,54.17,48],pulley:[-134,84.6,23],basket:[-81,54,38],
   crank:[110.3,75.1,-81],rotor:[86.52,75,-81],
   fuse:[62,28.1,109],radio:[-92,9.2,103.5],tea:[-110,17,-106],library:[-107,69.8,-72],
   lens:[-127,53.8,91],vega:[101,68.8,-51],note:[69,67.1,88],flight:[96,55.38,27],
   cart:[82,2.44,40],porter:[-54,2,74.9],bear:[-98,65.43,80],crumbs:[-96,52.2,68],
   pot:[68,1.35,-55],bench:[98,14.35,-105],swing:[135,9.77,-46]
 };
 const radio=()=>won('fuse')?'radio':'fuse',library=()=>won('tea')?'library':'tea',
       beam=()=>!won('radio')?radio():won('lens')?'vega':won('library')?'lens':library();
 const next={amairmail:()=>!won('tent')?'noteTent':won('lower')?'basket':'pulley',amwind:()=>won("spin")?"rotor":"crank",amradio:radio,amlibrary:library,amvega:beam,
   amflight:()=>!won('note')?'note':won('vega')?'flight':beam(),
   amexpress:()=>express>time?'porter':'cart',
   ambear:()=>won('pin')?'bear':'crumbs',
   amgarden:()=>!won('valve0')?'pot':!won('valve1')?'bench':'swing'};
 const leads=Object.fromEntries(h.tasks.filter(a=>next[a.id]).map(a=>[a.id,a]));
 h.tick(()=>{
   const task=leads[h.pin];
   if(!task)return;
   const k=next[task.id]();if(task.following===k)return;
   task.following=k;task.p.copy(h.world(...aim[k]))
 })
}

// Buttercup Court. A family and its home move together if their lot is shuffled.
// Each resident curates a different miniature world inside a working shadow theatre.
