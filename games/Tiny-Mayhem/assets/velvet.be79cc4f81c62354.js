'use strict';
function picture36(h){
 const film=tex(640,400,()=>{}),c=film.image.getContext('2d');
 film.minFilter=T.LinearFilter;film.generateMipmaps=false;film.anisotropy=1;
 mesh(h.live,new T.PlaneGeometry(59.7,37.35),new T.MeshBasicMaterial({map:film}),-134.22,27.54,69).rotation.y=pi/2;
 const night='#201633',g='#ffcd6a',iv='#fff2bd',rose='#d44152',pine='#116069',two=[-1,1];
 const dot=(k,x,y,w,r=w,a=0)=>{c.fillStyle=k;c.beginPath();c.ellipse(x,y,w,r,a,0,tau);c.fill()},
 b=(k,x,y,w,d)=>{c.fillStyle=k;c.fillRect(x,y,w,d)},
 poly=(k,...p)=>{c.fillStyle=k;c.beginPath();for(let i=0;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.fill()},
 print=(s,y,size,k=iv)=>{c.fillStyle=k;c.font=size+'px Lilita, sans-serif';c.textAlign='center';c.fillText(s,320,y,551)},
 diamond=(x,y,r,k)=>poly(k,x,y-r*1.6,x+.21*r,y-.27*r,x+r,y,x+.21*r,y+.27*r,x,y+1.6*r,x-.21*r,y+.27*r,x-r,y,x-.21*r,y-.27*r),
 ease=u=>{u=Math.max(0,Math.min(u,1));return u*u*(3-2*u)};
 const nightSky=c.createLinearGradient(0,0,0,400);
 nightSky.addColorStop(0,night);nightSky.addColorStop(.46,'#454173');nightSky.addColorStop(.8,'#f08068');nightSky.addColorStop(1,'#ffc36b');
 function iris(u){
   dot(night,0,-2,42,53);dot(pine,0,2,36,46);
   for(const d of two){
     dot(g,19*d,48,11,5);dot(night,37*d,5,13,32,d*(.18+u*1.1));
     poly(night,d*48,-69,d*40,-24,d*7,-46)
   }
   dot(night,0,-24,49,36);
   for(const d of two){
     dot(iv,d*19,-23,21,23);dot(night,d*18,-24,13);dot(iv,d*18+4,-28,4);
     poly(rose,0,11,d*18,1,d*18,19);dot(g,0,11,5);
     for(let j=0;j<2;j++)dot(g,d*(6+j*11),24+6*j,3,4)
   }
   poly(g,-7,-12,7,-12,0,-2)
 }
 function fox(u){
   c.save();c.translate(25,35);c.rotate(u*.64);dot('#da4e30',22,-22,18,44,.72);poly(iv,32,-56,57,-69,56,-40,41,-33);c.restore();
   dot(night,0,16,29,37);dot(iv,0,12,17,30);
   for(let d of two){
    poly('#eb5b36',d*43,-76,d*40,-23,d*5,-37);
    poly(night,d*37,-62,d*35,-28,d*15,-39);
    dot(night,d*12,48,10,6)
   }
   dot('#ed653a',0,-22,43,33);
   for(let d of two){
     poly(iv,d*49,-21,d*12,-13,0,0,0,11,d*34,-1);
     dot(night,d*16,-26,4,7)
   }
   dot(night,0,-5,7,5);b(pine,-28,8,56,11);poly(pine,-16,12,-42,30,-24,31,-12,16)
 }
 function bat(u,bright){
   for(let d of two){
     c.save();c.scale(d,1);c.rotate(u*.55);
     c.fillStyle=night;c.beginPath();c.moveTo(8,3);c.quadraticCurveTo(34,-46,81,-32);c.quadraticCurveTo(53,-14,74,8);c.quadraticCurveTo(44,-2,45,23);c.quadraticCurveTo(24,11,10,38);c.fill();c.restore();
     poly(night,d*31,-49,d*26,-5,d*4,-13);
     if(bright)poly('#c86b87',d*26,-37,d*24,-17,d*13,-14)
   }
   dot(night,0,11,24,32);dot(night,0,-5,33,26);
   for(let d of two){dot(g,d*13,-6,4,6);if(bright)poly(rose,0,20,d*14,13,d*13,28)}
   if(bright){dot(iv,0,20,4);poly(iv,-6,4,-2,10,0,4,5,11,7,4)}
 }
 let last='';
 return function(s,extra,ready){
   const still=s<0,f=still?-1:Math.floor(s*12),key=f+'-'+Number(extra)+'-'+Number(ready);
   if(last===key)return;last=key;
   const t=still?0:f/12, wave=sin(t*4),rise=ease((t-5.3)/2),bow=Math.pow(Math.max(0,sin((t-10.4)*2.3)),4);
   b(nightSky,0,0,640,400);
   for(let j=0;j<53;j++){
     let x=24+j*137%592,y=14+(j*71)%221;
     diamond(x,y,2+(j%4)+sin(t*3+j),j%2?g:iv)
   }
   if(!still){
     let y=240-146*ease(t/3.8)+12*bow;
     b(g,319,0,2,y);dot('#ffca5c',320,y,69);dot(iv,320,y,63);
     c.save();c.translate(320,y);c.rotate(.12*wave+bow*.36);
     dot('#ffbc75',284-320,9,10,6);dot('#ffbc75',36,9,10,6);
     for(let d of two)dot(night,d*22,-5,4.2,8-6*bow);
     c.lineWidth=4;c.strokeStyle=night;c.beginPath();c.arc(0,5,13,.32,2.83);c.stroke();c.restore()
   }
   for(let j=0;j<7;j++){
     let x=((j*163+t*13+70)%820)-90,y=171+j*23%67;
     dot('#f3a578',x,y,68,6);dot('#f3a578',x-10,y-7,24,11);dot('#f3a578',x+12,y,29,13)
   }
   if(!still&&t<4.5){
    for(let j=0;j<93;j++)b('#ffeab899',j*151%640,355-((j*227+t*130)%390),2,11)
   }
   for(let j=0;j<14;j++){
     let x=49*j-25,y=279+sin(j*3.9)*23;
     b('#54304c',x,y,50,90);poly('#54304c',x-4,y+2,x+25,y-29,x+54,y+2);b('#54304c',x+9,y-28,7,23);
     for(let u=1;u<=3;u++)b((u+j)%3?g:night,x+11*u,y+10,7,13)
   }
   dot(night,320,424,429,120);
   for(let d of two){
     c.save();c.translate(320+d*(still?169:143+(1-ease((t-(d>0?.97:0))/2.5))*248),267+(still?0:5*wave*d+16*bow));c.rotate(d*(still?-.1:wave*.09+bow*.39));c.scale(1,1-.3*bow);if(d<0)iris(still?0:wave);else fox(still?.1:wave);c.restore()
   }
   if(still){
     dot(night,320,119,238,89);print('N E L L   &   J U N E',71,19,g);print('THE FOURTH',123,54);print('SHADOW',183,79,g);
     dot(g,320,265,51);dot(iv,320,265,46);
     c.save();c.translate(320,266);c.scale(.88,.88);bat(.2,extra);c.restore();
     print(extra?'A  F U L L  H O U S E':ready?'R E A D Y   T O   R O L L':'S U N D A Y   M A T I N E E',362,21)
   }else{
     c.save();c.translate(320+130*sin(t*2)*(1-rise),440-214*rise+wave*13+bow*24);
     c.rotate(.16*wave+bow*.44);c.scale(1.15,1.15);
     bat(sin(7*t),extra);c.restore();
     if(t>8.2){
       b(night,40,320,560,59);print(t<10.4?'IRIS    •    FOX    •    MOON':extra?'…  A N D    D U S K  !':'A seat for one more?',361,t<10.4?26:34,g)
       if(!extra&&t>=10.4)for(let d of two)diamond(320+d*191,349,11,g)
     }
   }
   for(let d of two){
    c.save();c.translate(d<0?0:640,0);c.scale(-d,1);
    c.fillStyle='#872343';c.beginPath();c.moveTo(0,0);c.lineTo(still?157:115,0);c.quadraticCurveTo(130,97,38,236);c.lineTo(60,400);c.lineTo(0,400);c.fill();
    for(let i=1;i<4;i++)poly('#b93648',i*29,0,i*38,0,i*10,244);
    b(g,0,233,47,9);dot(g,41,252,4,12);
    c.restore()
   }
   c.strokeStyle=g;c.lineWidth=3;c.strokeRect(9,9,622,382);c.lineWidth=1;c.strokeRect(14,14,612,372);
   for(let x of [28,612])for(let y of [28,372])diamond(x,y,8,iv);
   film.needsUpdate=true
 }
}

// The morning after a picture show, Marlow checks the mirror for Nell's
// animal drawings. A small stool gives Nell the height to reach the taps.
function* bath36(h){
 const {B,D,R,U,J,G,W,Y,F,P,Mint,S,b,c,e,rod,shade}=h.pieces36;
 const glaze=0xfff5df,slip=0xf1dcc1,pool=0x9cdbce,ocean=0x225460,pale=0xffda96;
 const box=(x,y,z,w,a,d,k,solid=false,r=0)=>b(x,52+y,z,w,a,d,k,solid,r);
 const tube=(x,y,z,r,a,k,q=r)=>c(x,52+y,z,r,a,k,q);
 const dot=(x,y,z,w,a,d,k)=>e(x,52+y,z,w,a,d,k);
 const line=(a,q,r,k)=>rod([a[0],a[1]+52,a[2]],[q[0],q[1]+52,q[2]],r,k);
 // A fitted linen press faces the gallery. Brass knobs and towel edges face in.
 const X=53;
 box(X,16.4,-11.28,18.1,32.8,.46,D,true);
 for(let s of S)box(X+8.49*s,16.45,-8.14,.85,32.9,6.63,ocean,true);
 for(let a of [.73,11.54,18.35,25.16,32.52]){
   box(X,a,-8.12,17.39,.73,6.85,J,true);
   box(X,a,-4.64,17.47,.24,.185,G)
 }
 box(X,33.25,-8.12,18.62,.76,7.57,ocean,true,.13);
 for(let s of S){
   let x=X+4.01*s;
   box(x,6.14,-4.94,7.84,9.89,.81,J,true,.11);
   box(x,6.06,-4.46,6.4,8.65,.19,ocean);
   box(x,6.06,-4.31,5.86,8.03,.19,J);
   dot(X+s*1.11,8.94,-3.97,.38,.38,.45,G);
   for(let i=0;i<3;i++){
     const cx=x+sin(i*2.38)*.23;
     for(let j=0;j<(i===2&&s>0?2:3);j++){
       const y=12.756+6.81*i+1.631*j,k=[P,W,Mint,slip,R][(i+j+(s>0?2:0))%5];
       box(cx,y,-8,6.53,1.627,5.54,k,true,.42);
       for(let p of [-.24,.24])box(cx+s*(1.93+p),y,-5.22,.19,1.27,.071,pale)
     }
   }
 }
 shade(X,52,-7.83,23.84,11.22);
 yield;
 // The hinge is on the far side of the threshold. The open leaf parks
 // against the left wall. The entire swing clears the step and basin.
 box(88,42.58,0,1.84,14.84,24,0x94405a,true);
 for(let [z,d] of [[-10.5,3],[9.23,5.54]])box(88,17.61,z,1.84,35.22,d,0x94405a,true);
 for(let z of [-8.92,6.37]){
   box(88,17.54,z,2.57,35.08,.82,D,true);
   for(let s of S){
     box(88+s*1.17,17.42,z, .63,34.84,1.71,U);
     box(88+s*1.53,17.42,z,.154,34.84,.29,Y)
   }
 }
 box(88,35.34,-1.28,3.07,1.23,17.93,D,true);
 box(88,35.62,-1.28,3.19,.27,18.41,G);
 box(88,.095,-1.25,2.64,.19,14.42,G,true);
 box(96.59,17.28,-8.69,14.44,34.23,.89,J,true,.11);
 for(let s of S){
   for(let y of [8.12,24.67]){
     box(96.6,y,-8.69+.493*s,11.66,12.77,.22,ocean);
     box(96.6,y,-8.69+.611*s,10.93,12.04,.16,G);
     box(96.6,y,-8.69+.711*s,10.71,11.78,.13,J)
   }
   box(102.46,16.28,-8.69+.818*s,1.31,3.9,.34,D);
   dot(102.46,16.8,-8.69+1.44*s,.64,.65,.78,G)
 }
 for(let y of [3,17,31])tube(89.38,y,-8.65,.228,2.64,G);
 yield;
 // Vitreous floor tiles, a double green border and little brass rosettes.
 const t=tex(768,320,(u,w,H)=>{
   const rect=(x,y,a,d,k)=>{u.fillStyle=k;u.fillRect(x,y,a,d)};
   rect(0,0,w,H,'#b69d84');
   for(let i=0;i<24;i++)for(let j=0;j<10;j++){
     const edge=i===0||i===23||j===0||j===9;
     rect(i*32+.66,j*32+.66,30.68,30.68,edge?'#2e7375':(i+j)%3?'#ffeacd':'#fce3b5');
     if(i&&j){
       u.save();u.translate(32*i,32*j);u.rotate(pi/4);
       rect(-5,-5,10,10,'#1d4f59');rect(-2,-2,4,4,'#fbc672');u.restore()
     }
   }
   for(let a of [11,18]){u.strokeStyle='#f5c876';u.lineWidth=2;u.strokeRect(a,a,w-2*a,H-2*a)}
 });
 mesh(h.g,new T.PlaneGeometry(59.68,23.55),new T.MeshLambertMaterial({map:t}),119.51,52.091,0).rotation.x=-pi/2;
 h.box(119.51,52.026,0,59.68,.132,23.55);
 for(let s of S){
    box(119.52,9.86,s*11.64,59.42,19.46,.44,pool);
    box(119.52,1.18,s*11.28,59.42,2.15,.49,ocean);
    for(let i=1;i<6;i++)box(119.52,.67+i*3.16,s*11.397,59.42,.057,.065,0x72b9b0);
    for(let i=1;i<12;i++)box(89.81+i*4.955,10.68,s*11.383,.071,16.91,.052,0x72b9b0);
    for(let [y,k,a] of [[19.33,J,1.26],[18.38,G,.345],[20.02,W,.42]])box(119.52,y,s*11.19,59.42,a,.59,k)
 }
 // A dry fluted pedestal basin. The rim curves continuously into the
 // hollow, leaving a brass stopper at the lowest point.
 const sink=116.2;
 shade(sink,52.13,7,13,10);
 tube(sink,.56,7.43,2.28,.94,glaze,2.51);
 tube(sink,6.1,7.43,1.34,10.19,glaze,1.84);
 for(let i=0;i<10;i++){
   let a=i*tau/10;
   line([sink+1.74*sin(a),1,7.43+1.74*cos(a)],[sink+1.28*sin(a),10.7,7.43+1.28*cos(a)],.184,slip)
 }
 h.box(sink,57.74,7.43,3.16,11.31,3.19);
 const profile=[[0,10.53],[.38,10.57],[.69,11.53],[.93,12.79],[1,13.87],[1,14.47],[.961,14.72],[.858,14.72],[.801,14.41],[.653,13.28],[.33,12.39],[.1,12.22],[0,12.22]];
 const bowl=mesh(h.g,new T.LatheGeometry(profile.map(v=>new T.Vector2(...v)),36),glaze,sink,52,7.05);bowl.scale.set(5.22,1,3.29);
 h.box(sink,64.84,7.05,9.8,4.23,6.38);
 tube(sink,12.29,7.05,.544,.12,G);
 box(sink,14.13,10.05,9.44,1.14,2.35,glaze,true,.33);
 line([sink,14.68,10.24],[sink,17.26,10.24],.196,G);
 line([sink,17.26,10.24],[sink,17.26,8.4],.191,G);
 line([sink,17.26,8.4],[sink,16.66,8.4],.21,G);
 for(let s of S){
   let x=sink+2.12*s;tube(x,15.24,10.23,.29,1.1,G);
   box(x,15.91,10.23,1.35,.21,.38,G,false,.086);
   tube(x,16.04,10.23,.242,.12,s===1?R:J)
 }
 box(sink-3.56,14.96,9.69,1.31,.49,.77,P,false,.17);
 yield;
 // A low oak step, its rubber feet and the fluted mirror from the Palace.
 const z=2.43;
 for(let s of S)for(let f of S){
    const x=sink+s*2.66,Z=z+f*1.39;
    box(x,1.89,Z,.71,3.38,.82,Mint,true,.077);
    tube(x,.32,Z,.537,.46,D)
 }
 box(sink,3.47,z,6.94,.72,4.38,J,true,.19);
 box(sink,3.88,z,6.44,.15,3.92,W,false,.08);
 for(let d of [-1,1])box(sink+d*2.83,3.98,z,.19,.08,3.53,G);
 shade(sink,52.104,z,9.2,6.38);
 const mirror=(z,r,k)=>{
   const p=cyl(h.g,sink,80.42,z,r,.25,k,48);
   p.scale.x*=.82;p.rotation.x=pi*.5
 };
 mirror(11.13,8.29,ocean);mirror(10.91,7.94,G);mirror(10.72,7.45,0x497587);mirror(10.56,7.27,0x96c7cf);
 const glint=tex(192,256,(u,w,H)=>{
   const sky=u.createLinearGradient(0,0,w,H);sky.addColorStop(0,'#c8f2ee');sky.addColorStop(1,'#789bb2');
   u.fillStyle=sky;u.fillRect(0,0,w,H);u.fillStyle='#f3ffe557';
   for(let x of [131,172]){let a=x===131?29:9;u.beginPath();u.moveTo(x,0);u.lineTo(x+a,0);u.lineTo(x+a-162,H);u.lineTo(x-162,H);u.fill()}
 });
 const gleam=mesh(h.g,new T.CircleGeometry(1,48),new T.MeshLambertMaterial({map:glint}),sink,80.42,10.397);
 gleam.scale.set(5.87,7.19,1);gleam.rotation.y=pi;
 for(let s of S){
    let x=sink+7.6*s;
    box(x,27.9,11.01,1.21,7.01,1.52,D,false,.19);
    for(let y of [25,30.8])tube(x,y,9.8,1.04,.721,G);
    tube(x,27.9,9.8,.893,5.16,F)
 }
 for(let i=-3;i<=3;i++)box(sink+i*.94,36.31,11.38,.64,4.17-abs(i)*.9,.86,G);
 // Soap writing only shows for a few seconds after a spray.
 const words=tex(256,320,(u,w,H)=>{
   u.fillStyle='#fffad8';u.fillRect(0,0,w,H);
   u.textAlign='center';u.font='28px Lilita, sans-serif';u.fillStyle='#356877';u.fillText('GOOD NIGHT',128,193);
   u.fillText('MR FOX',128,226);
   u.fillStyle='#c24c38';u.beginPath();u.moveTo(53,64);u.lineTo(111,91);u.lineTo(145,91);u.lineTo(203,64);u.lineTo(183,137);u.lineTo(128,160);u.lineTo(73,137);u.fill();
   for(let s of S){u.fillStyle='#fff0ca';u.beginPath();u.arc(128+s*27,121,11,0,tau);u.fill()}
   u.fillStyle='#302536';u.beginPath();u.arc(128,146,9,0,tau);u.fill()
 });
 const fog=mesh(h.live,new T.CircleGeometry(1,36),new T.MeshBasicMaterial({map:words,transparent:true,opacity:0,depthWrite:false}),sink,80.42,10.328);
 fog.rotation.y=pi;fog.scale.set(5.73,7.03,1);fog.visible=false;
 dot(sink+3.67,15.62,9.8,.65,.89,.59,R);
 tube(sink+3.67,16.62,9.8,.29,.49,G);
 // A bubble wand left on the step. The toothed ring and its stem are
 // within reach of the toy even though the taps are far overhead.
 ring(h.g,sink+1.88,56.053,z+.97,.446,.064,R).rotation.x=pi/2;
 box(sink+1.88,4.052,z-.54,.166,.127,2.184,R,false,.056);
 box(sink+1.88,4.063,z-1.58,.48,.147,.46,R,false,.071);
 const foam=new T.InstancedMesh(new T.SphereGeometry(1,16,10),new T.MeshPhongMaterial({
   color:0x8beeff,transparent:true,opacity:.48,depthWrite:false,shininess:32,specular:0xffffff
 }),9),stamp=new T.Object3D();
 foam.frustumCulled=false;foam.visible=false;h.live.add(foam);
 let start=-99;
 h.action(sink,4.56+52,z,'Mist the mirror',()=>{
   start=time;sfx('drip8');
   h.toast('Nell’s soap drawing','“Good night, Mr Fox.” She leaves the tap off so he stays until morning.')
 },2.96);
 h.tick((dt,t)=>{
   const age=t-start,k=age-1.12;
   foam.visible=age>=0&&age<2.68;
   if(foam.visible){
     foam.count=0;
     for(let i=0;i<9;i++){
       const f=(age-.096*i)/(1.12+.16*(i%3));
       if(f<=0||f>=1)continue;
       stamp.position.set(sink+1.88*(1-f)+2.71*f*sin(6*f+i*2.4),
         56.12+(23.84+3.34*cos(2*i))*f,3.4-2.53*sin(f*pi)+6.58*f*f);
       stamp.scale.setScalar(min(1,f*9,(1-f)*14)*(.26+.113*(i%4)));stamp.updateMatrix();
       foam.setMatrixAt(foam.count++,stamp.matrix)
     }
     foam.instanceMatrix.needsUpdate=true
   }
   fog.visible=k>=0&&k<10;
   if(fog.visible)fog.material.opacity=.9*min(1,k*2.6,(10-k)*.53)
 });
 yield;
 // Closed porcelain seat against the right wall keeps the window in reach.
 const wc=135.39;
 shade(wc,52.13,6.52,11.6,14.3);
 box(wc,10.77,9.45,6.96,7.39,3.32,glaze,true,.61);
 box(wc,14.56,9.45,7.28,.71,3.68,slip,true,.27);
 tube(wc,14.98,9.3,.48,.132,G);
 dot(wc,2.57,6.24,2.03,2.51,3.38,glaze);
 dot(wc,4.72,5.16,3.16,2.29,4.37,glaze);
 h.box(wc,55.36,5.41,5.74,6.56,8.07);
 dot(wc,6.83,4.87,3.22,.411,4.03,slip);
 dot(wc,7.19,4.87,3.24,.33,4.04,Mint);
 h.box(wc,59.05,4.87,5.93,.77,7.75);
 for(let s of S)tube(wc+s*1.86,7.03,8.14,.29,1.08,G);
 for(let x of [126.7,129.12])line([x,9.12,11.45],[x,9.12,9.93],.148,G);
 line([126.54,9.12,9.93],[129.24,9.12,9.93],.118,G);
 tube(127.91,9.12,9.93,.884,1.82,glaze).rotation.z=pi/2;
 box(127.91,8.33,9.03,1.76,1.67,.065,glaze);
 // Towel folded over a solid brass bar. Keep the door sweep clear.
 for(let s of S)line([125+s*4.83,16.5,-11.44],[125+s*4.83,16.5,-10.62],.233,G);
 line([119.92,16.5,-10.62],[130.08,16.5,-10.62],.18,G);
 box(125,11.95,-10.33,7.36,9.73,.43,W,true,.19);
 for(let y of [7.84,8.37])box(125,y,-10.093,7.15,.267,.082,R);
 yield
}

// Velvet House. A retired projectionist kept the damaged seats and lamps
// when the Palace closed. Her granddaughter Nell still stages Sunday shows.
function pieces36(h){
 const D=0x331c31,B=0x231d37,R=0xb12e49,U=0x6d2441,J=0x166364,G=0xe3a243,
 W=0xffedc1,A=0xffbb62,P=0xe98969,Mint=0x54b5ab,M=0x87523e,Y=0xf8cc7c,
 F=flat(0xffecae),S=[-1,1];
 const b=(x,y,z,w,a,d,c,solid=false,r=0)=>{
   if(solid)h.box(x,y,z,w,a,d);
   return r?roundBox(h.g,x,y,z,w,a,d,c,r):cube(h.g,x,y,z,w,a,d,c)
 },c=(x,y,z,r,a,k,q=r)=>cyl(h.g,x,y,z,r,a,k,20,q),
 e=(x,y,z,w,a,d,k,p=h.g)=>{const m=mesh(p,unit27(14,9),k,x,y,z);m.scale.set(w,a,d);return m},
 rod=(...r)=>rod12(h.g,...r),shade=(x,y,z,w,d)=>h.shade(x,y+.053,z,w,d,.59),
 show=(p,x,y,z)=>{const o=batch(p);h.live.add(o);o.position.set(x,y,z);return o},
 glow=(x,y,z,count=14,col=G)=>spark(h.world(x,y,z),count,col,5);
 // Six ink plates share a single sampler in the entire house.
 const sheet=tex(1024,1024,(v,w,H)=>{
  const fill=(col,x,y,w,d)=>{v.fillStyle=col;v.fillRect(x,y,w,d)},
  dot=(col,x,y,r)=>{v.fillStyle=col;v.beginPath();v.arc(x,y,r,0,tau);v.fill()},
  path=(col,...p)=>{v.fillStyle=col;v.beginPath();for(let j=0;j<p.length;j+=2)v.lineTo(p[j],p[j+1]);v.fill()},
  text=(t,y,f,k='#fff2bc')=>{v.fillStyle=k;v.font=f+'px Lilita, sans-serif';v.fillText(t,172,y,300)};
  v.textAlign='center';
  for(let i=0;i<6;i++){
    v.save();v.translate(i%3*340,(i>2?512:0));v.beginPath();v.rect(0,0,340,512);v.clip();
    let dark='#281930',ink=['#24254d','#9d2541','#145064','#453056','#e6a74d','#6b2444'][i],gold='#ffcb6d',cream='#fff0bc';
    fill(ink,0,0,340,512);
    if(i===5){
      for(let j=-5;j<6;j++)for(let r=-7;r<8;r++){
       v.save();v.translate(169+j*36,256+r*37);v.rotate(pi/4);fill('#932f46',-12,-12,24,24);fill('#e7a069',-3,-3,6,6);v.restore()
      }
    }else if(i===4){
      fill(cream,21,21,298,470);
      text('PALACE',87,60,dark);text('ADMIT ONE',144,45,dark);dot('#a32844',170,253,88);text('04',287,100);text('SUNDAY',403,58,dark);
      for(let j=0;j<14;j++)fill(dark,23+22*j,444,10,5)
    }else{
      const lit=i===2?'#ffa467':gold;
      for(let j=0;j<28;j++){let u=tau*j/28;path('#fff2bc14',171,219,171+540*cos(u),219+540*sin(u),171+540*cos(u+.107),219+540*sin(u+.107))}
      dot(lit,171,219,119);dot(cream,171,219,109);
      text(['ONE MORE','THE LITTLE','THE NIGHT','AFTER'][i],70,44);
      if(i===0||i===3){
       dot(dark,168,234,86);path(dark,85,224,72,114,163,180,268,112,251,241);
       for(let s of S){dot(lit,168+38*s,217,37);dot(ink,168+38*s,217,26);dot(cream,158+38*s,207,8)}
       path('#e25835',151,249,185,249,168,275);
      }else if(i===1){
        path('#dd4124',170,307,80,222,90,112,139,175,201,175,260,112,259,231);path(cream,91,223,169,257,252,221,170,308);
        for(let s of S)dot(dark,170+37*s,215,9);dot(dark,170,279,14)
      }else{
        for(let u of S){v.save();v.translate(170,214);v.scale(u,1);path(dark,0,0,52,-52,149,-42,113,-27,87,5,43,9,0,64);v.restore()}
        dot(dark,170,212,25);for(let s of S)dot(cream,170+9*s,208,4)
      }
      for(let j=0;j<14;j++){
       const y=289+25*sin(23*j);
       fill(dark,26*j,y,28,375-y);
       fill(lit,26*j+7,y+7,6,11)
      }
      text(['SHADOW','RED FOX','EXPRESS','DARK'][i],420,58);text('T H E   P A L A C E',466,21)
    }
    for(let d of [10,18]){v.strokeStyle=gold;v.lineWidth=d===10?5:2;v.strokeRect(d,d,340-2*d,512-2*d)}
    v.restore()
  }
 });
 const paper=new T.MeshLambertMaterial({map:sheet});
 const art=(id,x,y,z,w,a,ang=0,lay=false,p=h.g)=>{
   const geo=new T.PlaneGeometry(w,a),uv=geo.attributes.uv;
   for(let j=0;j<4;j++)uv.setXY(j,(id%3*340+3+334*uv.getX(j))/1024,(id>2?0:.5)+.003+.494*uv.getY(j));
   const o=mesh(p,geo,paper,x,y,z);o.rotation.order='YXZ';o.rotation.y=ang;if(lay)o.rotation.x=-pi/2;return o
 };
 const frame=(i,x,y,z,w,a,ang=0)=>{
   const dx=sin(ang),dz=cos(ang);
   for(const [f,r,k] of [[0,2.1,D],[.41,1.54,G],[.63,.96,B]])b(x+f*dx,y,z+f*dz,w+r,a+r,f===0?.78:.29,k).rotation.y=ang;
   art(i,x+.81*dx,y,z+.81*dz,w,a,ang)
 };
 const ticket=(x,y,z,angle=0)=>art(4,x,y,z,1.12,2.7,angle,true);
 const table=(x,y,z,w,d,H=13.06,col=M)=>{
   b(x,y+H-.52,z,w,1.04,d,col,true,.24);b(x,y+H-1.92,z,w-1.35,1.82,d-1.42,D);
   for(let s of S)for(let t of S){
     const X=x+s*(w/2-1.2),Z=z+t*(d/2-1.18);
     b(X,y+(H-1)/2,Z,1.37,H-1,1.37,D,true,.13);c(X,y+1,Z,.98,1.6,G)
   }shade(x,y,z,w*1.4,d*1.5)
 };
 const tin=(x,y,z,r,col,solid=true)=>{
   c(x,y+.44,z,r,.86,col);c(x,y+.92,z,r+.067,.18,G);
   c(x,y+1.058,z,r*.81,.12,col);c(x,y+1.147,z,r*.37,.095,W);
   if(solid)h.box(x,y+.54,z,1.7*r,1.07,1.7*r)
 };
 const reel=(q,x,y,z,r,col)=>{
   for(let s of S){
     const Z=z+s*r*.183;
     cyl(q,x,y,Z,r,r*.086,col,24).rotation.x=pi/2;
     for(let j=0;j<6;j++){
       let a=tau*j/6;
       cyl(q,x+r*.614*sin(a),y+r*.614*cos(a),Z+s*r*.052,.203*r,.04*r,D,12).rotation.x=pi/2
     }
     cyl(q,x,y,Z+s*.13*r,r*.19,r*.24,G,12).rotation.x=pi/2
   }
   cyl(q,x,y,z,r*.87,.32*r,B,20).rotation.x=pi/2
 };
 return {D,B,R,U,J,G,W,A,P,Mint,M,Y,F,S,b,c,e,rod,shade,show,glow,art,frame,ticket,table,tin,reel}
}
function* lantern36(h){
 const {D,B,R,U,J,G,W,A,P,Mint,M,Y,F,S,b,c,e,rod,shade,show,glow,art,frame,ticket,table,tin,reel}=h.pieces36=pieces36(h);
 // Brass-and-opaline petal shade. The rose on the facade is its companion.
 c(0,101.57,59,4.21,.96,G);c(0,93.3,59,.41,16.68,D);
 for(let [y,r,a,k] of [[87,3,3.1,G],[83,7,5,J],[79,10.3,4,U],[75,9.14,5,F],[72,7.23,2,G],[70,5,2.47,F],[68,1.65,2.41,G]]){
   c(0,y,59,r,a,k);c(0,y+a/2,59,r+.18,.32,G)
 }
 for(let j=0;j<16;j++){
   let a=j*pi/8,u=sin(a),v=cos(a);
   rod([2*u,88,59+2*v],[10.23*u,79.4,59+10.23*v],.142,G);
   rod([10.23*u,79.4,59+10.23*v],[7*u,72,59+7*v],.128,D);
   e(u*9.85,78,59+v*9.85,1.75,3.32,1.75,j%2?Mint:F)
 }
 h.box(0,76,59,16.4,15,16.4);
 for(let [z,r,k] of [[123.57,16.2,D],[123.13,15.43,G],[122.84,14.73,B]]){
   c(0,76,z,r,.5,k).rotation.x=pi/2
 }
 for(let j=0;j<8;j++){
   let a=tau*j/8,u=sin(a),v=cos(a);
   for(let [z,r,k] of [[122.45,3.67,G],[122.16,3.34,j%2?flat(0xffae60):flat(0x67dbcc)]]){
     c(u*9.16,76+9.16*v,z,r,.41,k).rotation.x=pi/2
   }
   rod([4*sin(a+.394),76+4*cos(a+.394),122.37],[14.36*sin(a+.394),76+14.36*cos(a+.394),122.37],.152,G)
 }
 c(0,76,122.16,5.08,.41,F).rotation.x=pi/2;c(1.29,77.11,121.84,4.19,.32,B).rotation.x=pi/2;
 // A narrow mosaic band and square piers frame the rotunda. The clear
 // arch at the back gives an immediate view of the offset stair.
 for(let z of [25,93]){
   for(let s of S){
     const x=29.44*s;
     c(x,24.4,z,1.72,49.2,J);h.box(x,24.41,z,3.49,49,3.49);
     for(let [y,r,H,k] of [[1.39,2.41,2.78,D],[3.04,2.12,.64,G],[4,1.84,1.08,R],[42,1.84,.84,G],[43.68,2.39,2.72,D],[45.49,3.22,1.16,G]]){
       c(x,y,z,r,H,k)
     }
     for(let i=0;i<6;i++){
       let t=i*pi/3;
       c(x+1.74*sin(t),23,z+1.74*cos(t),.105,37.4,Y)
     }
   }
   for(let [y,H,d,k] of [[48,4,3.3,U],[46.13,.72,3.48,G],[49.7,.55,3.7,D]])b(0,y,z,76,H,d,k);
   for(let j=-11;j<=11;j++)e(j*2.5,47.75,z+1.81,.38,.38,.34,F);
   yield
 }
 for(let r of [15.6,14.91,14.1,12.7,11.88]){
   c(0,.063+(16-r)*.025,59,r,.034,[J,G,B,G,U][[15.6,14.91,14.1,12.7,11.88].indexOf(r)])
 }
 for(let i=0;i<8;i++){
   const a=tau*i/8,x=8.94*sin(a),z=59+8.94*cos(a);
   c(x,.201,z,2.44,.045,i%2?P:Mint);c(x,.237,z,1.73,.038,B);
   b(x,.268,z,1.36,.04,1.36,G).rotation.y=pi/4
 }
 h.box(0,.079,59,23.8,.17,23.8);c(0,.22,59,4.95,.087,Y);c(1.41,.278,60.1,4.31,.06,U);
 for(let s of S){
   frame(s>0?1:3,37.52*s,25,110,12.9,19.43,-s*pi/2);
   frame(s>0?2:0,37.53*s,76,110,14,20.87,-s*pi/2)
 }
 // Playbills, folded seats and a little brass return slot.
 for(let [z,n] of [[-106,2],[-30,1]])frame(n,-37.46,22,z,14.4,21.6,pi/2);
 for(let i=0;i<4;i++){
    let x=-5.42+i*6.15;
    b(x,5.49,-120,5.82,10.81,1.48,D,true,.42);b(x,7,-118.98,5.23,7.1,1.04,U,false,.31);
    b(x,3.87,-116.3,5.67,1.1,5.47,J,true,.46);b(x,1.9,-116.6,.83,3.68,3,D);
    b(x,9.18,-118.36,1.61,.75,.141,G)
 }
 for(let j=0;j<3;j++)ticket(8+j*.91,.087,-111.1+j*.4,.41+j*.32);
 for(let k of [0,52]){
    for(let s of S){
      const X=s*30;
      c(X,k+44,1,.21,11.98,G);c(X,k+38,1,2.58,1.22,G);e(X,k+36.55,1,2.76,2.15,2.76,F)
    }
 }
 yield
}

items16({
  dry36:['Rain peas','A thimble of peas that sat in a folded umbrella. Tip them into a rain drum.','gear'],
  neg36:['A torn ending','Two paper wings, but only one casts a shadow. Take the strip to the light table.','tape'],
  cut36:['The fourth shadow','A repaired loop of film. A red splice goes through the projector first.','tape']
});
function* velvet36(h){
 const {D,B,R,U,J,G,W,A,P,Mint,M,Y,F,S,b,c,e,rod,shade,show,glow,art,frame,ticket,table,tin,reel}=h.pieces36;
 const {get,set,task,action,say,win,tick}=h;
 const ids=['lamp36','rain36','storm36','wing36','reel36','cast36'],names=['Before the light','The inside-out sky','Make it pour','Paper surgery','The fourth shadow','Room for one more'];
 const next=()=>ids.find(id=>!get(id)),award=(j,n=475)=>{
    const track=h.pin===ids[j]||(!h.pin&&h.roomPin==null&&j===0);if(!win(ids[j],names[j],n))return;
    if(track){pin26(h,next()||null);save()}
 };
 function job(j,hint,p){
   task(ids[j],names[j],hint,...p(),()=>j===0||!!get(ids[j-1]));
   h.tasks[h.tasks.length-1].route=()=>h.world(...p())
 }
 const note=(name,body,label='Close',go,item)=>talk16(name,body,{action:label,go,item});
 const flit=(name,body,action,go,item)=>talk16(name,body,{action,go,item,face:'owl'});
 const movieAt=[-54,1,67];
 h.firstUnfinished36=()=>h.tasks.findIndex(q=>q.id===next());
 let start=-500,showing=false,peal=-30,lit=-20;
 job(0,()=>get('velStub')?'A moth is tapping under a teal cup at the stage. Find the left-hand arch in the lantern hall.':'Nell left her folded playbill on the red runner by the entrance.',()=>get('velStub')?[-126,1,45]:[-3,1,94]);
 job(1,'Lux heard peas rattling in the red umbrella. Check the lost property bench under the high end of the long staircase.',()=>[-132,1,-3]);
 job(2,()=>get('pour36')?(get('foley36')?'Reach into the open thunder box beneath the silver sheet.':'Work the bellows by the galvanized thunder sheet while the drum spins.'):'The sound room is at the back of the house, through the arch beside the washhouse. Fill its drum with the peas.',()=>get('foley36')?[-118,1,-101]:get('pour36')?[-105,1,-94]:[-73,1,-82]);
 job(3,()=>get('paper36')?'Take the trunk steps onto the light table in the puppet studio. Turn the paper hinge into a splice.':'Cross the balcony along the film strip. Climb again toward the rose window and turn right into the attic. Look inside the folded wings of the paper crane.',()=>get('paper36')?[-104,118,40]:[-126,105,90]);
 job(4,()=>get('loop36')?'Walk down either aisle to the foot of the parlor. Turn the little floor switch below the balcony.':'On the dress circle, put the red splice into the projector by the rail. Look over the seats to see the stage.',()=>get('loop36')?movieAt:[-56,53,78]);
 job(5,()=>get('sign36')?'Sneak backstage and slip the invitation into the gap behind the gold moon.':'Find the fourth ticket. Look under the last seat with a gold star, in the row nearest the door.',()=>get('sign36')?[-144,1,75]:[-69,1,89]);
 h.sunday34=()=>{
    const id=next(),n=ids.filter(k=>!!get(k)).length,index=h.tasks.findIndex(o=>o.id===id);
    return '<button class="bill36" '+(id?'data-act="visitQuest'+index+'"':'disabled')+'><svg viewBox="0 0 56 56" width="49" height="49"><circle cx="28" cy="28" r="25" fill="#ffce67"/><path d="M32 11a18 18 0 1 0 13 26A18 18 0 0 1 32 11" fill="#461f3c"/><path d="m38 14 1.8 5.8L46 22l-6.2 2L38 30l-2-6-6.2-2 6.2-2z" fill="#fff4cf"/></svg><span>The Fourth Shadow<small>'+(!id?'Full house  •  Replay in the parlor':(h.pin===id?'Tracking   •   ':'Follow   •   ')+names[ids.indexOf(id)])+'</small></span><strong>'+n+'/6</strong></button>'
 };
 // Fine creases in a playbill lead from the door to the left arch.
 ticket(-2.8,.137,94,.34);art(0,-3,.154,93.73,2.85,4.18,-.37,true);
 action(-3,1,94,'Unfold the playbill',()=>note('The Fourth Shadow','“A Sunday show by Nell and June. One owl. One fox. One moon.” Someone has drawn a fourth shadow on the back. Beside it, a moth with an arrow pointing to the stage.',get('lamp36')?'Fold it up':'Follow the moth',()=>{
   set('velStub');if(!get('lamp36')){h.roomPin=null;pin26(h,ids[0])}save()
 }),5);
 // The bench beneath the coat hooks is where Nana kept things left behind
 // in the stalls on the very last evening. A hat, a single glove and a parasol.
 table(-130,0,-6,30,9.81,7.74,M);
 b(-130,8.56,-6,29.8,1.74,9.81,J,true,.69);
 b(-130,28.23,-11.51,30,3,1.12,D);
 for(let i=0;i<6;i++){
    const x=-142+4.96*i;
    rod([x,28,-11],[x,26.92,-8.4],.2,G);rod([x,26.92,-8.4],[x,27.8,-8.04],.174,G);e(x,27.84,-8,.34,.31,.31,Y)
 }
 for(let j=0;j<2;j++){
    const x=-117-j*4.96;
    b(x,20,-8.55,3.57,15.54,1.2,j?P:Mint,false,.59);
    for(let k=0;k<3;k++)b(x,13.45+k*.68,-7.96,3.4,.22,.18,W)
 }
 c(-137,9.88,-6.1,4.37,.72,U);c(-137,11.43,-6.1,3.04,3.21,R,3.63);c(-137,10.69,-6.1,3.38,.68,Mint);
 for(let j=0;j<5;j++)e(-129.74+j*.57,9.64,-4.96,.34,.23,1.06+.37*sin(j),G);
 b(-128.53,9.71,-6.39,2.92,.51,2.86,G,false,.18);
 // Collapsed umbrella on its side under the cushion. The hook is one continuous bend.
 rod([-138,1.42,-5.4],[-120,1.42,-5.4],.218,G);
 c(-131.4,1.57,-5.4,1.73,12.3,R,.35).rotation.z=-pi/2;
 for(let d of S)rod([-137.2,1.58,-5.4],[-125.4,1.62+d*1.11,-4.1],.087,U);
 c(-129,1.52,-5.4,1.37,.86,Y).rotation.z=pi/2;ring(h.g,-119.51,1.49,-5.4,1.11,.253,M).rotation.x=pi/2;
 const peas=new T.Group();for(let i=0;i<9;i++)e(.12*i,.29*sin(i),.53*cos(i*2.1),.23,.23,.23,i%2?Mint:G,peas);
 const spill=show(peas,-130.2,.41,-2.95);tick(()=>spill.visible=!get('rain36'));
 action(-132,1,-3,'Shake the umbrella',()=>{
   if(!get('lamp36'))return say('The rain that fell up','Dry little peas bounce out. A label on the handle reads “Property of the sound room.” Something is tapping in the parlor.');
   if(get('rain36'))return say('The lost property book','Three umbrellas came in that Sunday. Four went out. Nana has underlined the four twice.');
   note('Dry rain','“When it rains indoors, we use peas. When it rains outdoors, we use this.” The loop of a red film leader is caught in the folds.', 'Gather the peas',()=>{
     give16('dry36');award(1)
   })
 },4.24);
 // Brass splices follow the balcony, clear of both stair wells.
 for(let j=0;j<29;j++){
    const x=-110+3.84*j,z=19.81+1.52*sin(j*.32);
    b(x,52.076,z,3.75,.03,1.52,B).rotation.y=-.123*cos(j*.32);
    b(x,52.105,z,2.94,.025,1.07,j%3?U:J).rotation.y=-.123*cos(j*.32);
    for(let k of S)b(x,52.12,z+.55*k,.5,.034,.19,W)
 }
 for(let j=0;j<4;j++)tin(-104+j*.12,52+1.22*j,28.14,3.46,j%2?J:R);
 // A concrete, unlabelled toy route. A teacup rides the cord of an old
 // service lift through an unused cupboard in the blind corner.
 for(let Y0 of [0,52]){
   const x=24,z=-108;
   b(x,Y0+17.2,z-5,14,34.4,1.2,D,true);b(x,Y0+32,z,14.4,4.2,11.2,M,true,.36);
   for(let k of S){
     b(x+6.38*k,Y0+15,z,1.34,30,11.2,M,true);b(x+6.38*k,Y0+15,z+5.6,1.58,30,.22,G);
     rod([x+k*3.9,Y0+.14,z],[x+k*3.9,Y0+30,z],.122,G)
   }
   for(let j=0;j<3;j++)b(x,Y0+11+7.44*j,z,11.9,7.35,10.6,j%2?U:R,true,.36);
   b(x,Y0+.42,z,11.12,.84,9.6,G,true);
   c(x,Y0+1.65,z,2.12,1.92,W,1.45);c(x,Y0+2.63,z,2.07,.11,D);ring(h.g,x+1.98,Y0+1.62,z,.85,.19,W);
   action(x,Y0+1.1,z+4.3,Y0?'Ride down with the tea':'Ride up in the cup',()=>{
     if(ride)return h.toast('Their handle is too narrow','Hop off and try on foot.');
     h.jump(x,52-Y0+.08,z+8.48,pi);sfx('shop.winder');
     if(!Y0)set('upCup');
     else if(get('upCup'))win('cup36','Room service')
   },4.3)
 }
 task('cup36','Room service','A hidden dumbwaiter runs from the back hall to the gallery. Take the china lift up and back.',24,1,-103);
 yield;
 // Sound effects room. Nell and June put three kinds of weather on wheels.
 h.room(0,'Storm workshop');
 art(5,-92,.065,-62,71,79,.5*pi,true);
 for(let k=0;k<4;k++){
   let x=-139+k*8.4;
   frame(k,x,25,-14.49,6.33,11.34,pi)
 }
 for(let x of [-132,-58]){
   b(x,23.8,-120,24,47.6,3,J,true);
   for(let j=0;j<7;j++)c(x-10.18+j*3.4,23.7,-117.92,1.72,46,j%2?J:0x277877);
   b(x,45.86,-116.2,25.8,2.48,2.11,G)
 }
 // The drum is a little translucent rattler with wooden hoops, a winding
 // knob and an inclined feed chute that even a toy can reach from the rug.
 const drum=new T.Group();
 for(let k of S){
   cyl(drum,0,0,6.37*k,8.11,1.14,M,28).rotation.x=pi/2;
   cyl(drum,0,0,7.01*k,7.02,.32,W,28).rotation.x=pi/2;
   cyl(drum,0,0,7.29*k,2.66,.43,J,24).rotation.x=pi/2;
   for(let j=0;j<8;j++){
     const u=j*tau/8;
     rod12(drum,[2*cos(u),2*sin(u),k*7.28],[6.7*cos(u),6.7*sin(u),k*7.28],.19,G)
   }
 }
 for(let j=0;j<16;j++){
   let a=tau*j/16;
   cube(drum,7.57*sin(a),7.57*cos(a),0,3.09,.73,12.28,j%2?R:U).rotation.z=-a
 }
 const wheel=show(drum,-73,11.76,-94);
 h.box(-73,11.76,-94,15.92,15.8,14.7);
 for(let k of S){
   b(-73,1.12,-94+k*7.7,16,1.94,1.52,D,true,.43);
   rod([-79,1,-94+k*7.7],[-73,11.76,-94+k*7.7],.69,G);
   rod([-67,1,-94+k*7.7],[-73,11.76,-94+k*7.7],.69,G);
   e(-73,11.76,-94+k*8,.96,.96,.96,D)
 }
 c(-73,2.19,-83,2.24,3.71,G,.94);c(-73,4.1,-83,2.01,.12,B);
 rod([-73,1,-83],[-73,10.41,-86],.571,J);shade(-73,0,-93,30,27);
 h.box(-73,2,-83,3.78,4,3.78);
 action(-73,1.22,-80.67,'Fill the rain drum',()=>{
   if(!get('rain36'))return say('A recipe for rain','“Six handfuls of dry peas. One slow turn. Do NOT let Nell leave the lid off again.” A red umbrella is sketched in the margin.');
   if(get('pour36')){peal=time;sfx('carousel.wind');return h.toast('Indoor showers','The drum rolls again.')}
   take16('dry36');set('pour36');peal=time;sfx('carousel.wind');glow(-73,3,-83);
   say('A thin patter','The lost peas skitter across the hide. A latch clicks beneath the silver thunder sheet. The foot bellows should do the rest.')
 },4.27);
 b(-117,1,-108,32,2,14,D,true,.25);
 b(-117,5.41,-109.4,30,7.14,10,J,true);
 for(let k of S)b(-117+k*14,22,-111,1.26,35,1.22,M,true);
 b(-117,39,-111,30,1.64,1.64,G);
 const tinSheet=new T.Group();
 for(let j=0;j<19;j++){
    const x=(j-9)*1.34;
    cube(tinSheet,x,-12,.34*sin(j),1.38,23.77,.49,j%3?0x88a1b6:0xd7dcca).rotation.y=-.214*cos(j)
 }
 for(let k of S)rod([-117+k*8,39,-111],[-117+k*8,36.26,-111],.19,D);
 const thunder=show(tinSheet,-117,36.2,-111);
 for(let y of [1,1.65,2.31])b(-105,y,-94,7.44,.54,6.4,y===1?D:R,true,.24);
 b(-105,2.79,-94,7.67,.43,6.63,M,true,.16);
 for(let j=-2;j<=2;j++)b(-105+j,3.03,-94,.39,.115,5.14,G);
 rod([-105,1,-94],[-110,5,-105],.32,B);b(-118,5.27,-104.27,9.6,5.64,.49,B);
 const cover=new T.Group();cube(cover,0,2.74,0,9.74,5.51,.48,M);ball(cover,0,4.4,.31,.44,G);
 const flap=show(cover,-118,2.53,-103.89);
 const scrap=new T.Group();reel(scrap,0,0,0,2,G);const core=show(scrap,-118,4.88,-103.21);
 action(-105,2.98,-94,'Stamp the bellows',()=>{
    lit=time;sfx('floor8');glow(-105,3.2,-94,16,Mint);
    h.marlow42?.hear(h.world(-105,2.98,-94),3.3,'slate');
    if(!get('pour36'))return h.toast('A dry storm','Try the rain drum by the window first.');
    set('foley36');h.toast('Something came loose','Check the brass spool under the thunder sheet.')
 },5);
 action(-118,2.1,-101,'Catch the loose spool',()=>note('Written in grease pencil','“Hold this up to the light. The wing tore before we even turned the handle. So how did it wave?” Nell has circled the broken frame.','Pocket the strip',()=>{
   give16('neg36');award(2)
 }),5,()=>get('foley36')&&!get('storm36'));
 tick((dt,t)=>{
   if(get('pour36'))wheel.rotation.z-=dt*(t-peal<3?4:.61);
   const u=max(0,1-(t-lit)/2);
   thunder.rotation.x=.19*u*sin(t*25);
   flap.rotation.x=get('foley36')?1.5:0;core.visible=!!get('foley36')&&!get('storm36')
 });
 // Three surfaces to walk on. The Foley desk records the actual run, then
 // the two little boots retrace it when you turn the playback lever.
 const traces=[[-129,-69,0x886b5c],[-105,-49,0x7ba699],[-73,-41,0xba7943]];
 let trace=0,was=-1,playing=-20,beat42=-1;
 const shoe=new T.Group();for(let s of S){
   roundBox(shoe,s*1.04,.35,.15,1.66,.68,3.12,D,.16);
   roundBox(shoe,s*1.04,.94,.24,1.6,.63,2.91,R,.25);cyl(shoe,s*1.04,1.59,-.34,.78,1.47,R,14);cyl(shoe,s*1.04,2.4,-.34,.82,.26,G,18)
 }
 const pair=show(shoe,-50,.17,-33);
 for(const [i,[x,z,col]] of traces.entries()){
   b(x,.17,z,19,.34,15,D,true);
   for(let j=0;j<11;j++)b(x-8+j*1.6,.435,z,1.49,.31,13.52,col);
   h.box(x,.34,z,18,.47,13.5);
   for(let k of S)for(let j of S)e(x+8.87*k,.46,z+7*j,.23,.22,.23,G);
   if(i===0)for(let j=0;j<27;j++)e(x+7*sin(3.4*j),.59,z+5*cos(j*.47),.63,.32,.56,j%2?A:M);
   if(i===1)for(let k of S)b(x,.63,z+4.4*k,17.99,.13,.5,Y);
   if(i===2)for(let k of S)for(let j=0;j<4;j++)b(x+k*5,.63,z-4.5+j*3,3,.12,.51,M)
 }
 b(-47,2.31,-33,4.43,4.62,8.87,J,true,.37);c(-47,5.26,-33,1.37,1.34,R);
 let recorded=[];
 tick((dt,t,p)=>{
   const i=traces.findIndex(([x,z])=>abs(p.x-x)<9&&abs(p.z-z)<7&&p.y<1.16);
   if(i!==was&&i>=0){
     sfx(['click8','shop.winder','pad'][i]);trace|=1<<i;glow(p.x,p.y,p.z,6);
     if(!recorded.includes(i))recorded.push(i);
     if(!get('feet36'))h.toast(['Gravel','Kitchen tile','Hollow boards'][i],recorded.length+' / 3 sounds recorded')
   }was=i;
   const f=(t-playing)*.78;
   if(f>=0&&f<3){
     const a=traces[recorded[Math.floor(f)]];
     if(beat42!==Math.floor(f)){
       beat42=Math.floor(f);
       h.marlow42?.hear(h.world(a[0],.8,a[1]),4.7,'foley');
       sfx(['click8','shop.winder','pad'][recorded[beat42]])
     }
     pair.position.set(a[0]-6+12*(f%1),.65+abs(sin(f*pi*4)),a[1]);pair.rotation.y=pi*.5;pair.rotation.z=.16*sin(f*pi*4)
   }else{pair.position.set(-51,.08,-33);pair.rotation.y=pair.rotation.z=0}
 });
 action(-50,1,-33,'Play the footsteps',()=>{
   if(trace!==7)return say('Somebody’s footsteps','“Run over gravel, tiles and floorboards. Push red to hear the invisible man.” Three trays lie across the studio floor. They remember the order you ran.');
   playing=time;beat42=-1;sfx('carousel.wind');win('feet36','The invisible man')
 },4.8);
 task('feet36','The invisible man','Cross all three sound trays on foot in one visit. Play them back at the red plunger by the boots.',-50,1,-33);
 yield;
 // The west room was opened to its plaster ceiling when the Palace closed.
 // Its old dining chairs still carry seat numbers. The narrow strip behind
 // the linen leads under the veranda, alongside Dusk's hiding place.
 h.room(2,'Shadow parlor');
 b(-137.83,32.7,69,2.6,65.4,66,D,true);
 for(let s of S){
   const z=69+34*s;
   b(-137.24,33.72,z,5.4,67.46,5,G,true);
   for(let j=0;j<4;j++){
     let zz=z+s*(1.27+j*2.61);
     c(-133.89,24.7,zz,2.09,49.46,j%2?0x912244:R);
     c(-133.85,16.33,zz,2.21,1.44,G)
   }
   h.box(-134,24.7,z+s*5.12,4.12,49.44,12.68);
   for(let j=0;j<13;j++)e(-134.16,7+3.45*j,z,.52,.51,.51,F);
   for(let j=0;j<3;j++)b(-135.17,26.2,z-s*(1+j*.93),1.46,52.37,.74,j===1?R:G);
 }
 for(let j=0;j<4;j++)b(-135,6.81+13.25*j,69,1.2,1.39,64,j===0?G:D);
 b(-135.31,27.73,69,1.44,39.81,62.01,B);
 for(let y of [8.23,46.86])b(-134.32,y,69,1.71,1.18,60.83,G);
 for(let j=0;j<19;j++){
   const z=69+3.54*(j-9);
   e(-132.95,46.99,z,1.26,1+.59*cos(j*.74),2.14,U);
   e(-131.86,47.31,z,.31,.31,.31,F)
 }
 // Ornamental fan above the screen. Its little owl watches from the arch.
 for(let j=0;j<17;j++){
   const a=pi*j/16;
   rod([-135.91,51,69],[-135.91,50+13.21*sin(a),69+27*cos(a)],.29,j%2?Y:G)
 }
 for(let [x,r,k] of [[-135.21,7,G],[-134.84,6.4,J],[-134.33,5.84,W]]){
   c(x,53.51,69,r,.48,k).rotation.z=pi/2
 }
 for(let d of S){e(-133.97,54,69+2.56*d,.36,2.32,2.32,B);e(-133.52,54.22,69+2.56*d,.23,.83,.83,F)}
 e(-133.63,51.71,69,.37,1.24,.77,G);
 // Staggered cabaret seating. Two side aisles and a central aisle. Each
 // of the two rows is high enough to crawl underneath.
 art(5,-94,.085,69,82,104,pi/2,true);
 for(let x of [-94,-69])for(let d of S)for(let j=0;j<2;j++){
   const z=69+d*(10+j*10);
   b(x,7.36,z,9.43,2.49,9.37,x===-94?R:U,true,1.08);
   b(x+4.43,12.95,z,1.83,16.42,9.49,D,true,.85);
   b(x+3.31,13.3,z,1.29,13.61,8.52,R,false,.61);
   for(let k of S){
     b(x+.61,4.27,z+k*4,1.08,8.37,1.16,D,true);
     b(x,1.06,z+k*4,7.14,1.15,1.21,M,true);
     b(x,9.6,z+4.47*k,1.01,4.6,.93,M);
     b(x+.08,11.74,z+k*4.47,8.45,1.05,1.14,D,true,.43);
     e(x+5.51,18.41,z+3.55*k,.19,.28,.28,G)
   }
   b(x+5.46,17.32,z,.21,1.87,2.71,G);
   if(d===1&&j===1&&x===-69)starStamp(h.g,x+5.67,17.32,z,.79,B).rotation.y=pi/2;
   else for(let k=0;k<j+1;k++)b(x+5.59,17.32,z-.35*j+k*.68,.14,.96,.37,B);
   shade(x,.117,z,15.22,13.94)
 }
 for(let z of [29,105]){tin(-58,.11,z,3.11,J);tin(-58,1.32,z,3.04,R)}
 ticket(-69,.18,89,.29);ticket(-71,.17,87,-.48);
 // Box fronts and small footlights, away from the projection path.
 for(let z of [35,103]){
   for(let j=0;j<11;j++){
     const x=-144+7.36*j;
     b(x,49.41,z,7.38,4.33,2.13,U);b(x,47.18,z,7.41,.46,2.21,G);
     e(x,48.84,z-(z-69)*.034,.46,.46,.46,F)
   }
 }
 for(let s of S){
   for(let x of [-118,-81]){
     c(x,24.1,69+s*36.06,1.09,48.19,D);
     h.box(x,24,69+s*36.06,2.23,48,2.23);
     for(let j of [1.34,43.39,45.58,46.84])c(x,j,69+s*36.06,1.61,1.16,G)
   }
 }
 // Lux is a matchbox-sized moth with a spool body, a brass monocle and
 // butterfly fasteners. His wings really fold into his sides under the cup.
 const L=group(h.live,-125,1.03,45),blinker=new T.Group();
 e(0,0,0,.54,.74,.54,Y,blinker);e(0,.59,.14,.69,.57,.58,D,blinker);
 let wings=[];
 for(let d of S){
   e(d*.28,.65,.68,.121,.181,.082,F,blinker);
   rod12(blinker,[d*.24,.96,.14],[d*.53,1.4,0],.039,D);e(d*.53,1.4,0,.097,.1,.097,G,blinker);
   let v=new T.Group();e(d*.76,.26,0,.89,.53,.136,Mint,v).rotation.z=.59*d;e(.62*d,-.24,0,.64,.39,.118,R,v).rotation.z=-.3*d;
   e(d*1.02,.43,.121,.21,.218,.06,Y,v);
   let m=batch(v);L.add(m);wings.push(m)
 }
 ring(blinker,.279,.651,.727,.252,.034,G);L.add(batch(blinker));
 const cup=group(h.live,-126,.109,45);
 cyl(cup,0,1.65,0,1.47,3.14,J,24,2.45);cyl(cup,0,.22,0,2.53,.32,Y,24);
 ring(cup,-2.42,1.83,0,1.08,.238,W);cyl(cup,0,3.25,0,1.54,.22,W,20);
 const edge=h.box(-126,1.74,45,4.37,3.41,4.37);
 tick((dt,t,p)=>{
   const free=get('lamp36');
   L.visible=!!free;cup.rotation.z=free?0:.042*sin(7*t);
   const june=h.marlow42;
   if(june?.enabled&&june.p.y<27&&hypot(june.p.x+122,june.p.z-46)<49){
     cup.rotation.z=0;wings[0].rotation.y=.28;wings[1].rotation.y=-.28;return
   }
   if(free){
     L.position.set(-122+.74*sin(1.54*t),2.51+.45*sin(4*t),46.45+.55*cos(1.54*t));
     L.rotation.y=atan2(p.x-L.position.x,p.z-L.position.z);
     wings[0].rotation.y=.47+.6*sin(24*t);wings[1].rotation.y=-wings[0].rotation.y
   }
 });
 action(-123,1,45,'Tip the rattling cup',()=>{
   award(0);set('velStub');glow(-125,1,45,24);
   flit('Lux, the lamp keeper','I told Nell a shadow was moving on its own. She put a cup over me to save me from the dark! Nana tucked the ending inside her thunder box. It opens when it rains. I lost the rain.','Where did it go?',()=>flit('Lux','Into a red umbrella, of course. Go past the stairs, then left to the end of the passage. Feel under Nana’s lost property bench.'))
 },5.7,()=>!get('lamp36'));
 action(-122,2,46,'Talk to Lux',()=>flit('Lux',get('cast36')?'Dusk has asked to be paid in mosquitoes. Does a moth have to sign that cheque?':get('reel36')?'Wait. Dusk never got a ticket. Look for the seat with the star.':get('rain36')?'Nana repaired films upstairs by laying both ends across the light. Look for the red paper bird.':'Check the umbrella under the lost property bench. Rain is quite heavy when it comes in peas.'),4.55,()=>get('lamp36'));
 // Slip between the masonry and the hanging screen.
 b(-144,.47,101,7,.85,7,D,true);for(let j=0;j<5;j++)b(-144,.989,98.21+j*1.4,6.76,.31,1.22,M);
 b(-144,1.26,101,1.43,.36,1.49,G);
 action(-142,1.43,101,'Under the veranda',()=>outside26(true),4.16);
 h.side=[-143,.08,94,0];
 // A strip of film rolled through the slot from below. Dusk's pawprint
 // is stamped into the emulsion.
 for(let j=0;j<9;j++){
   const z=75+2.6*j,x=-143+.76*sin(j*.62);
   b(x,.078,z,1.42,.09,2.61,B);b(x,.141,z,1.02,.056,2.08,j%2?R:J)
 }
 frame(2,-148.48,4.58,74,3.14,3.83,pi/2);
 action(-69,1,89,'Check the star seat',()=>{
   if(!get('reel36'))return say('Seat four','Somebody chewed two holes in this ticket. On the back, Nell has written “Save for the last one to bow.”');
   note('Two tiny bite marks','There are four names in Nell’s handwriting. Iris, Fox, Moon… and Dusk. Someone folded the last name underneath.','Open the fourth ticket',()=>set('sign36'))
 },3.6,()=>!get('sign36'));
 action(-144,1,75,'Slip the ticket through',()=>{
   if(!get('sign36'))return say('A nibble in the wall','Someone underneath has been nibbling a seat number into the lining. Four tiny holes in the shape of a star.');
   note('A whisper through the floor','“You mean she knew it was me? I thought I was spoiling it.” A pair of ears pokes through the lining. The ticket disappears.','Give Dusk his bow',()=>{
     award(5,1000);play(true)
   })
 },4.1,()=>!get('cast36'));
 // A heel-operated footswitch from an old slide projector.
 b(-54,.52,67,5.62,.81,6,B,true,.39);c(-54,1.21,67,1.69,.76,G);c(-54,1.69,67,1.42,.21,R);
 for(let j=0;j<4;j++)rod([-54+j*3,.26,67+1.72*j],[-51+j*3,.26,68.72+1.72*j],.148,D);
 action(-54,1.37,67,'Run the picture',()=>{
   if(!get('loop36'))return say('The parlor',get('lamp36')?'The brass projector is up on the dress circle. Thread the repaired loop through the gate first.':'The projector is upstairs on the balcony. The final loop is missing. A moth keeps tapping on a teal cup at the left side of the stage.');
   award(4,800);play(!!get('cast36'))
 },4.11);
 const film=picture36(h);let encore=false,viewX=0,watch=false,angle=.432;
 function play(extra){
   encore=extra;start=time;showing=true;h.screening42?.();
   if(!ride){
     viewX=camera.aspect<1.29?-78:-102;angle=viewX===-78?.342:.478;
     h.jump(viewX,.13,69,-pi/2);pitch=angle;lookTime=16.4;watch=true;
     h.lens36=3.10;cameraStep(.02,true);
   }
   sfx('carousel.wind')
 }
 tick((dt,t,p)=>{
   if(showing&&t-start>15){showing=false;h.toast(encore?'A full house':'The last name is folded over',encore?'Nell saved him a seat.':'Check the seat marked with a star.',6)}
   if(!showing||ride||abs(p.x-viewX)>.3||abs(p.z-69)>.3||p.y>.85||abs(yaw+pi/2)>.05||abs(pitch-angle)>.05||pointer.fire||keys.KeyR)watch=false;
   if(!watch&&h.lens36)h.lens36=max(0,h.lens36-dt*9.5);
   film(showing?t-start:-1,encore||!!get('cast36'),!!get('loop36'))
 });
 // Three spring-loaded confectionery boxes operate as a little shooting
 // gallery. The labels fold when hit. They can also be pressed by hand.
 for(let j=0;j<3;j++){
   const x=[-58,-102,-118][j],z=[109,24,115][j],y=.05;
   const k='candy'+j;
   const m=new T.Group();
   roundBox(m,0,1.31,0,2.56,2.61,1.93,[J,U,R][j],.167);
   for(let a of [-1,1])for(let i=0;i<3;i++)cube(m,(i-1)*.77,1.24,a*.974,.32,2.31,.056,W);
   for(let i=0;i<5;i++)e(.74*cos(i*1.27),2.69,.58*sin(i*1.27),.49,.52,.43,i%2?Y:W,m);
   target(m,x,y,z,1.65,k,'Pop the paper corn',()=>{
     const count=[0,1,2].filter(i=>get('candy'+i)).length;
     if(count===3)win('candy36','Matinee snacks');else h.toast('Paper corn',count+' / 3 boxes folded')
   })
 }
 function target(m,x,y,z,r,k,label,hit){
   if(get(k))return;
   const o=h.breakable(x,y,z,'block',Y);
   o.obj.removeFromParent();o.obj=show(m,x,y,z);o.r=r;o.center.y=y+r*.73;
   o.hit=()=>{
     if(!o.alive||get(k))return;o.alive=false;o.obj.visible=false;o.state=2;o.until=Infinity;set(k);glow(x,y+1,z,15,Y);sfx('pop');point(65);hit()
   };
   action(x,y+1,z,label,()=>o.hit(),3.52,()=>o.alive)
 }
 task('candy36','Matinee snacks','Three striped paper cartons stand around the parlor walls. Pop them with your toy or press them flat.',-58,1,109);
 yield;
 h.room(6,'Dress circle');
 // June's old cinema had a painted night ceiling. She rescued its curved
 // copper ribs and the brass lamps, Nell drew new constellations on silk.
 const vault=tex(768,640,(v,w,d)=>{
   v.translate(w/2,d/2);
   let ink=v.createRadialGradient(0,0,43,0,0,412);
   ink.addColorStop(0,'#1b6071');ink.addColorStop(.62,'#1f395d');ink.addColorStop(1,'#210e34');
   v.fillStyle=ink;v.fillRect(-384,-320,768,640);
   function line(k,u,x,z,X,Z){v.beginPath();v.lineWidth=u;v.strokeStyle=k;v.moveTo(x,z);v.lineTo(X,Z);v.stroke()}
   function gleam(x,z,r){
     v.fillStyle='#ffe6a1';v.beginPath();
     for(let j=0;j<8;j++){const a=pi*j/4;v.lineTo(x+r*(j%2?.27:1)*cos(a),z+r*(j%2?.33:1.41)*sin(a))}
     v.fill()
   }
   for(let j=0;j<280;j++)gleam(735*((j*.482713)%1)-367,609*((j*.69837)%1)-305,1+(j%4));
   for(let r of [76,85,248,254,287,291]){
     v.beginPath();v.lineWidth=r%2?2:4;v.strokeStyle='#cb9953';v.arc(0,0,r,0,tau);v.stroke()
   }
   for(let j=0;j<32;j++){
     let u=cos(j*pi/16),s=sin(j*pi/16);
     line('#e3b16d',1.8,85*u,85*s,110*u,110*s);gleam(272*u,272*s,j%2?4:8);
     line('#f8cc80',3,u*28,s*28,u*65,s*65)
   }
   for(let trace of [[[-118,-73],[-143,-141],[-83,-114],[-24,-143],[32,-111],[114,-150],[101,-75],[46,-31],[1,-50],[-68,-38],[-118,-73]],[[-211,52],[-146,91],[-101,76],[-98,131],[-81,167],[-123,204],[23,183],[78,120],[91,67],[136,87],[195,42],[165,131]]]){
     let [x,z]=trace[0];
     for(let [X,Z] of trace){line('#fcc472',2,x,z,X,Z);gleam(X,Z,8);x=X;z=Z}
   }
 });
 mesh(h.g,new T.PlaneGeometry(82,67),new T.MeshBasicMaterial({map:vault}),-107.5,101.56,69).rotation.x=pi/2;
 for(let k of S){
   b(-107.5,99.44,69+k*34,82.7,5.05,1.42,D);
   b(-107.5,96.89,69+k*34,82.7,.31,1.45,G);
   for(let j=0;j<3;j++)b(-107.5,99.22-j*1.8,69+k*(34.54+j*1.61),82.4,1.66,2.47,j===1?G:U)
 }
 for(let x of [-146,-69]){
   for(let k of S){
     const rib=(u,y,f)=>[x,y,69+k*u];
     let p=rib(0,99.46);
     for(let i=1;i<=9;i++){
       let a=pi*i/18,n=rib(34*sin(a),87.5+11.96*cos(a));
       rod(p,n,.83,M);rod([p[0],p[1]-.65,p[2]],[n[0],n[1]-.65,n[2]],.36,G);
       if(i%2)e(x,n[1]-1.5,n[2],.82,.93,.82,F);p=n
     }
     b(x,69.84,69+k*34,1.72,35.84,1.72,D,true);
     for(let y of [54.13,84.6,86.83])b(x,y,69+k*34,2.26,.82,2.26,G)
   }
 }

 // The front of this booth is cantilevered over the opening. The lamp
 // throws a cone below the rail. Its moving gate is well clear of the path.
 b(-63.38,58.37,69,5.26,12.72,15.27,D,true,.34);
 for(let j=0;j<3;j++){
    b(-60.66,54.38+j*3.74,69,.28,3.46,14.42,J);
    b(-60.41,54.59+j*3.74,69,.33,.46,4.1,G)
 }
 b(-63.51,65.08,69,6.23,.96,16.3,M,true,.16);
 b(-63.34,69.16,69,6.1,7.72,10.97,J,true,.66);
 for(let j=0;j<5;j++)b(-60.21,68.04+j*.69,70,.19,.26,6.87,D);
 const reels=[];
 for(let d of S){
   rod([-63,71,69],[-63,77.1,69+5.67*d],.56,D);
   const p=new T.Group();reel(p,0,0,0,4.62,G);
   let m=show(p,-62.98,77.2,69+5.67*d);m.rotation.order='YXZ';m.rotation.y=pi/2;reels.push(m);
   h.box(-63,77.2,69+5.67*d,2.74,8.41,8.57)
 }
 for(let j=0;j<3;j++)c(-66.7-j*1.67,70.9,69,j===2?1.54:1.94,1.86,[D,G,B][j]).rotation.z=pi/2;
 e(-71.09,70.82,69,.48,1.57,1.57,F);
 const beamOrigin=V(-71.55,70.8,69),beamEnd=V(-133.9,27.5,69);
 const beam=mesh(h.live,new T.CylinderGeometry(.91,19,beamOrigin.distanceTo(beamEnd),22,1,true),new T.MeshBasicMaterial({color:0xffde99,transparent:true,opacity:.063,depthWrite:false,side:T.DoubleSide}));
 beam.position.copy(beamOrigin).lerp(beamEnd,.5);beam.quaternion.setFromUnitVectors(up,beamOrigin.clone().sub(beamEnd).normalize());
 tick((dt,t)=>{beam.visible=showing;beam.material.opacity=.061+sin(t*89)*.004;if(showing)for(let r of reels)r.rotation.z+=1.8*dt});
 for(let k of S){
   rod([-62.6,65.2,75.21+k*.25],[-60.11,53.84,78+k*.31],.094,D);
 }
 e(-60,53.84,78,.86,.68,.86,R);
 action(-58.21,53,78,'Thread the red loop',()=>{
   if(!get('wing36'))return say('On the machine','“Splice first, red side out. No loose ends in the gate.” Follow the film strip to the attic stairs.');
   note('The dress circle','A little red tongue fits the empty gate perfectly. The lamp hums. There’s a foot switch downstairs between the last row and the hall.','Thread the loop',()=>{
     take16('cut36');set('loop36');save();h.toast('Ready for a showing','Take the foot switch downstairs.');sfx('carousel.wind');glow(-61,55,78,21)
   })
 },4.6,()=>!get('loop36'));
 // Three finger-sized mattes. Two surround the old house view, one hides
 // behind a pile of prints and one is still tucked into the programme rack.
 const hidden=[[-115,53,24],[-111,53,112],[-76,53,109.6]];
 for(let i=0;i<3;i++){
   const [x,y,z]=hidden[i];
   for(let j=0;j<3;j++)tin(x+4.53,y-1+1.22*j,z+(i?-.61*j:3+.61*j),3.83,[J,R,D][j]);
   let q=new T.Group();
   for(let a of S){cube(q,a*.87,.93,0,.23,1.8,.34,G);cube(q,0,.93+.77*a,0,1.56,.27,.38,Y)}
   target(q,x,y-.91,z,1.1,'matte36'+i,'Frame the moon',()=>{
      const k=hidden.filter((_,j)=>get('matte36'+j)).length;
      if(k===3)win('silver36','Silver borders');else h.toast('An empty frame',k+' / 3')
   })
 }
 task('silver36','Silver borders','Look down beside the film tins on both arms of the balcony. Find or tag the three little metal frames.',-111,53,112);
 for(let j=0;j<2;j++){
   let z=j?113:24;
   table(-139.3,52,z,15.82,8.76,12,J);
   for(let i=0;i<2;i++)for(let k=0;k<=i+1;k++)tin(-143+7.41*i,64+1.22*k,z,3.5,[R,B,J][k]);
   frame(j?3:1,-148.57,78,z,14.11,21.17,pi/2);
 }
 // The slatted lookout in the round tower contains a flipbook.
 table(-95,52,132.44,24.5,8.35,8.12);
 for(let i=0;i<3;i++){
   b(-96+i*.21,60.45+i*.59,131.3,5.16,.6,6.42,[J,Y,D][i],true,.13);
   art(i,-96+i*.21,60.78+i*.59,131.3,4.89,6.19,pi,true)
 }
 for(let j=0;j<2;j++)b(-92,53.59+j*1.51,123.77+j*2.76,9.1,3.15+3.01*j,3.27,M,true,.32);
 action(-95,61,131,'Fan the flipbook',()=>say('Eight pencil drawings','A fox jumps into Nell’s arms, page by page. On the blank back cover a shadow jumps after it. Someone circled it twice.'),4);
 yield;
 h.room(4,'Puppet studio');
 { const baseG=h.g,baseL=h.live,ob=h.box,osh=h.shade,op=h.pad;
 h.g=group(baseG,0,52,136);h.live=group(baseL,0,52,136);
 h.box=(x,y,z,...r)=>ob(x,y+52,z+136,...r);
 h.shade=(x,y,z,w,d,a=.52)=>yShade11(baseG,x,y+52,z+136,w,d,a);
 h.pad=(x,y,z,lift=37)=>{let m=pad(6000+x,y+52,6136+z,'jump',0,h.g,x,y,z);m.lift=lift;return m};
 const action=(x,y,z,...r)=>h.action(x,y+52,z+136,...r),task=(i,n,d,x,y,z,...r)=>h.task(i,n,d,x,y+52,z+136,...r),glow=(x,y,z,n=12,c=G)=>spark(h.world(x,y+52,z+136),n,c,5);

 // A paper workshop and a deeper red-lit developing recess screened by
 // two offset walls. The little cutout owl has a counterweighted wing.
 art(5,-77,52.083,-67,51,65,.1,true);
 table(-104,52,-100,53.4,19.83,13.04,J);
 b(-104,65.37,-100,20.72,.64,15.33,D,true,.2);
 b(-104,65.78,-100,19.63,.32,14.17,F,true,.15);
 for(let j=-5;j<=5;j++){
    b(-104+1.57*j,65.98,-100,.033,.022,13.52,0xe8ce96);
    b(-104,65.98,-100+1.13*j,19.2,.026,.034,0xe8ce96)
 }
 for(let j=0;j<10;j++){
   const x=-111.28+j*1.62;
   b(x,66.036,-97.1,1.61,.052,2,B);b(x,66.08,-97.1,1.38,.042,1.47,j%2?U:J);
   for(let k of S)b(x,66.096,-97.1+.85*k,.37,.045,.13,W)
 }
 // Copy stand with a lens facing down into the light box.
 c(-104,76.3,-108,1.02,22.58,D);
 rod([-104,86.5,-108],[-104,86.5,-100],.8,M);
 b(-104,85.04,-100,8.15,4.21,5.66,D,true,.59);c(-104,81.83,-100,1.74,2.34,G);c(-104,80.54,-100,1.43,.47,B);
 for(let j=0;j<6;j++){
   let x=-87+1.01*j;
   b(x,65.3,-99,.64,.52,5.27,[R,G,Mint,J,U,P][j],false,.18);
   c(x,65.3,-96.01,.36,.72,W,.04).rotation.x=pi/2
 }
 tin(-123,65.04,-99,4.15,J);tin(-123,66.26,-99,4.08,R);
 // Intentional climb. The upper trunk meets the table, the spring is offset.
 for(let i=0;i<4;i++){
   let x=-99,z=-72.45-5.02*i,H=3.17*(i+1);
   b(x,52+H*.5,z,10.45,H,5,[J,R,B,M][i],true,.27);
   b(x,52+H-.69,z,10.54,1.08,5.05,G);
   b(x,52+H-1.78,z+2.54,2.21,.61,.21,Y)
 }
 h.pad(-122,52.05,-82,31);
 shade(-99,52,-79,17,27);
 // Props hang from a timber clothes horse. The apron pocket holds a folded bird.
 b(-125,53,-52,30,1.87,5,D,true,.31);
 for(let k of S)c(-125+k*12.79,65,-52,.49,26.4,G);
 rod([-138,78,-52],[-112,78,-52],.59,G);
 for(let j=0;j<3;j++){
   let x=-133+j*8;
   ring(h.g,x,77.1,-52,1.02,.21,G);
   b(x,68.14,-52,7.18,16.51,1.85,[R,J,W][j],true,.74);
   for(let k of S)rod([x+k*1.41,76,-52],[x+k*3.48,71,-52],.53,Y);
   b(x,65,-50.92,4.9,3.64,.54,j===0?Y:P,false,.41)
 }
 const bird=new T.Group();
 for(let d of S){cube(bird,d*.82,1.37,0,2.31,.11,1.92,P).rotation.z=d*.66}
 cube(bird,0,.86,0,1.78,1.08,2.41,R).rotation.x=-.33;rod12(bird,[0,1,.75],[0,2.44,1.59],.24,R);
 e(0,2.46,1.67,.48,.38,.43,R,bird);e(.23,2.57,2,.1,.081,.1,B,bird);
 const fold=show(bird,-126,52.08,-45.82);tick(()=>fold.visible=!get('paper36'));
 action(-126,53,-46,'Unfold the paper bird',()=>{
   if(!get('storm36'))return say('A bird with a patch','One wing is held on with a red hinge. Nell’s note says “Spare for the rain scene in case it tears.”');
   note('A tiny repair','Its wing is held together with two strips of red tape. Nell has left the ends folded over. A perfect hinge for the torn frame.', 'Peel the spare strip',()=>set('paper36'))
 },3.82,()=>!get('paper36'));
 action(-104,66.7,-96,'Splice the wing',()=>{
   if(!get('paper36'))return say('A light under the paper','A strip of green leader reads “Mend with the spare hinge from the red paper bird.”');
   note('The missing frame','Hold the edges together in the light. Look carefully. The shadow has two pointed ears and a bite out of one wing.','Press down the hinge',()=>{
     take16('neg36');give16('cut36');award(3,675);glow(-104,66,-96,18,Mint)
   })
 },4.5,()=>!get('wing36'));
 // A small hand-cranked shadow tester with two wooden stops.
 const board=-47.38;
 b(board,66.5,-68,2.63,29,37.54,D,true,.42);
 b(board-1.43,69,-68,.44,21.48,34.66,F);
 for(let z of [-86,-50])b(board-2.02,56.01,z,10,8,3,J,true,.36);
 let shift=0;const puppet=new T.Group();
 e(0,0,0,.43,3.62,3.46,U,puppet);e(0,2.56,0,.5,2.72,4.31,B,puppet);
 for(let d of S){e(-.4,2.56,1.81*d,.14,1.14,1.14,Y,puppet);e(-.54,2.62,d*1.81,.12,.52,.53,D,puppet)}
 rod12(puppet,[0,-3,0],[0,-15,0],.21,D);
 const dummy=show(puppet,-50.21,68,-68);
 const stick=group(h.live,-54,54.1,-68);cube(stick,0,1.99,0,1.15,4.17,1.22,G);ball(stick,0,4,0,1.52,R);
 b(-54,53.04,-68,4.81,2.09,4.81,J,true,.49);
 const stops=S.map((d,i)=>{
   ring(h.g,-49.29,69,-68+d*9.5,5.13,.25,U).rotation.y=pi/2;
   const jewel=ball(h.live,-49.44,62.91,-68+d*9.5,.81,Mint);
   jewel.visible=!!get('owlEnd'+i);return jewel
 });
 tick((dt,t)=>{
   shift=sin(t*1.68);dummy.rotation.x=.13*shift;dummy.position.z=-68+9.5*shift;
   dummy.position.y=67.66+1.2*shift*shift;stick.rotation.x=.82*shift
 });
 action(-59.5,54.36,-68,'Catch the shadow',()=>{
   sfx('shop.winder');
   const i=shift<0?0:1;
   if(abs(shift)<.78)return h.toast('Keep watching','Press when the owl reaches a painted circle.');
   if(get('owlEnd'+i))return h.toast('One down','Wait for the other circle.');
   set('owlEnd'+i);save();stops[i].visible=true;glow(-50,63,-68+S[i]*9.5,12,Mint);
   if(get('owlEnd'+(1-i)))win('owl36','Double exposure');
   else h.toast('Hold that pose','Now catch the owl at the other end.')
 },7.77,()=>!get('owl36'));
 task('owl36','Double exposure','Try the brass lever in the puppet studio. Catch the moving owl in each of the two circles.',-56,53,-68);
 frame(3,-67,75.28,-12.56,15.48,23.23,pi);
 frame(1,-130,75.28,-12.56,15.48,23.23,pi);
 h.g=baseG;h.live=baseL;h.box=ob;h.shade=osh;h.pad=op;
 }
 yield
}

// No. 28, the private wing. Nell keeps drawing a little red fox on
// everything she and Nana touch, even on the paper around their biscuits.
function* east36(h){
 const C=0xfff0ce,S=0xffc459,E=0xeb6441,R=0xbe3049,J=0x2d817b,L=0x83bfa4,N=0x232342,A=0x674069,
 P=0xee9f87,Teal=0x4694ad,O=0xb56b42,D=0x613448,K=0x38263a,G=0xe6a341,M=0xe3b781,W=0xfff9e6,
 both=[-1,1],{get,set,box,action,say,win,toast:notify}=h;
 let g,live;
 function room(i,label){h.room(i,label);g=h.g;live=h.live}
 const b=(x,y,z,w,a,d,c,hard=false,r=0)=>{
  if(hard)box(x,y,z,w,a,d);
  return r?roundBox(g,x,y,z,w,a,d,c,r):cube(g,x,y,z,w,a,d,c)
 },d=(x,y,z,w,a,c,r=w)=>cyl(g,x,y,z,w,a,c,20,r),
 e=(u,x,y,z,w,a,f,c)=>{let o=mesh(u,unit27(14,9),c,x,y,z);o.scale.set(w,a,f);return o},
 rod=(...v)=>rod12(g,...v),glint=(x,y,z,c=G)=>spark(h.world(x,y,z),17,c,4),
 show=(u,x,y,z)=>{const m=batch(u);live.add(m);m.position.set(x,y,z);return m},
 shadow=(x,y,z,w,a)=>h.shade(x,y+.024,z,w,a,.57),draw=(key,title,hint,pos)=>{
   h.task('e36'+key,title,hint,...pos());
   h.tasks[h.tasks.length-1].route=()=>h.world(...pos())
 };
 function claim(k,t,n=425){return win('e36'+k,t,n)}
 const won=k=>!!get('e36'+k);
 // One painted sheet. These are Nell's
 // cutouts, Nana's biscuit sleeves, a handwoven rug and the view from the cinema.
 const art=new T.MeshLambertMaterial({map:tex(1024,1024,(ctx)=>{
  const rnd=seed8(286),ink='#28203e',violet='#6c385a',honey='#fbbb55',paper='#fff0cb',red='#ec5737',blue='#287876',sage='#7abbad';
  function rect(x,y,w,a,c){ctx.fillStyle=c;ctx.fillRect(x,y,w,a)}
  function oval(x,y,w,a,c){ctx.beginPath();ctx.ellipse(x,y,w,a,0,0,tau);ctx.fillStyle=c;ctx.fill()}
  function shape(q,c){ctx.beginPath();for(let k=0;k<q.length;k+=2)ctx[k?'lineTo':'moveTo'](q[k],q[k+1]);ctx.fillStyle=c;ctx.fill()}
  function title(s,y,size,c){ctx.textAlign='center';ctx.font='bold '+size+'px Nun,sans-serif';ctx.fillStyle=c;ctx.fillText(s,256,y)}
  function fox(x,y,s){
   ctx.save();ctx.translate(x,y);ctx.scale(s,s);
   shape([-12,8,-31,-7,-51,-3,-70,-18,-62,12,-43,24,-26,28],red);shape([-70,-18,-65,3,-55,1,-54,-5],paper);
   shape([-27,33,-19,-9,11,-17,20,33],red);shape([-12,32,2,1,13,32],paper);
   shape([-25,-12,-34,-45,-14,-34,6,-35,24,-50,21,-13,-3,1],red);
   shape([-25,-14,-16,-14,-5,-9,9,-17,21,-13,-3,1],paper);
   oval(-4,-3,4,3,ink);oval(-16,-20,2.4,3,ink);oval(7,-21,2.4,3,ink);
   ctx.restore()
  }
  for(let n=0;n<8;n++){
   ctx.save();ctx.translate((n%2)*512,(n>>1)*256);ctx.beginPath();ctx.rect(0,0,512,256);ctx.clip();
   let col=[ink,blue,ink,paper,paper,paper,'#833246','#236965'][n];rect(0,0,512,256,col);
   if(n<3){
    for(let i=0;i<100;i++)oval(rnd()*512,rnd()*130,1+rnd(),1.1,honey);
    oval(380,74,48,48,honey);if(n!==2)oval(367,59,44,44,col);
    for(let i=0;i<2;i++){
     let q=[0,256];for(let x=-8;x<548;x+=12)q.push(x,132+38*i+14*sin(x*.017+i*2)+rnd()*8);
     shape(q.concat(512,256),[n===1?sage:violet,n===1?ink:blue][i])
    }
    for(let x of [11,57,99,405,469,505])shape([x-24,215,x,76+sin(x)*44,x+24,215],ink);
    if(n===0){
     rect(154,105,151,91,red);rect(163,97,134,11,paper);
     for(let i=0;i<3;i++){rect(184+34*i,150,20,46,ink);rect(191+34*i,155,5,32,honey)}
     rect(141,115,178,28,honey);rect(145,119,170,20,ink);
     ctx.fillStyle=paper;ctx.font='bold 18px Nun,sans-serif';ctx.textAlign='center';ctx.fillText('T H E   V E L V E T',230,136);
     for(let j=0;j<4;j++)rect(88+82*j,204+j*9,66-j*6,4,'#ffe8ad99')
    }else{
      fox(150,181,1.32);
      shape([251,93,207,55,215,81,232,95,215,105,253,99,300,112,275,92,305,67],paper);
      if(n===2){rect(0,218,512,38,ink);title('FOX  AND  THE  FEATHER',245,23,honey)}
    }
   }else if(n===3){
    rect(9,9,494,238,red);rect(15,15,482,226,paper);
    for(let i=0;i<6;i++)for(let j of [44,459]){
      oval(j,38+36*i,12,12,honey);oval(j-4,34+36*i,9,9,paper)
    }
    title('M A R L O W ’ S',78,25,red);title('GINGER MOONS',144,40,ink);title('BREAK  IN  TWO',200,22,blue)
   }else if(n===4){
    for(let i=0;i<7;i++)rect(12,32+i*34,488,2,'#abcacf');
    fox(152,151,1.58);oval(353,82,31,31,honey);
    for(let j of [0,1])shape([240+j*53,180,220+j*53,119,245+j*53,130,267+j*53,118,259+j*53,180],j?blue:ink);
    title('N + J',219,22,violet)
   }else if(n===5){
    rect(12,12,488,232,violet);rect(19,19,474,218,paper);
    for(let i=0;i<14;i++)for(let y of [32,224])oval(47+32*i,y,5,5,red);
    title('A D M I T    T W O',104,38,ink);title('MATINÉE   •   ROW  C',161,25,red)
   }else{
    for(let k=0;k<3;k++){ctx.strokeStyle=[paper,honey,paper][k];ctx.lineWidth=[3,6,2][k];ctx.strokeRect(7+9*k,7+9*k,498-18*k,242-18*k)}
    for(let i=0;i<13;i++)for(let j=0;j<5;j++){
      let x=52+i*34,y=46+41*j;
      shape([x-12,y,x,y-16,x+12,y,x,y+16],(i+j)%2?honey:paper);
      shape([x-9,y,x,y-12,x+9,y,x,y+12],(i+j)%2?col:ink);
      oval(x,y,3,3,paper)
    }
   }
   for(let j=0;j<800;j++)rect(rnd()*512,rnd()*256,2+rnd()*8,1,rnd()>.5?'#fff3d72e':'#14233b28');
   ctx.restore()
  }
 })});
 function paint(n,x,y,z,w,a,ang=0,lay=false,p=g){
   let geo=new T.PlaneGeometry(w,a),u=geo.attributes.uv;
   for(let i=0;i<u.count;i++)u.setXY(i,((n&1)+.01+.98*u.getX(i))/2,1-((n>>1)+.99-.98*u.getY(i))/4);
   let m=mesh(p,geo,art,x,y,z);m.rotation.set(lay?-pi/2:0,ang,0,'YXZ');return m
 }
 function frame(n,x,y,z,w,side=1){
   let a=w*.57;
   b(x,y,z,w,a,.74,K);b(x,y,z+side*.39,w-.72,a-.72,.21,M);
   paint(n,x,y,z+side*.554,w-1.56,a-1.53,side===1?0:pi)
 }
 function rug(n,x,y,z,w,a){
   b(x,y+.061,z,w,.088,a,n===6?A:J,true);
   paint(n,x,y+.124,z,w-.13,a-.14,0,true)
 }
 function leaf(x,y,z,r,k,j){
   const o=e(g,x,y,z,.47*r,1.36*r,.28*r,k);
   o.rotation.order='YXZ';o.rotation.y=j;o.rotation.z=.75;return o
 }
 function vase(x,y,z,c,m=1){
   d(x,y+1.3*m,z,1.75*m,2.6*m,c,1.25*m);d(x,y+2.57*m,z,1.86*m,.23*m,S);
   box(x,y+1.33*m,z,2.92*m,2.66*m,2.92*m);
   for(let i=0;i<7;i++){
     const a=i*2.4,X=x+1.7*m*cos(a),Z=z+1.7*m*sin(a),Y=y+(3.8+1.7*(i%3))*m;
     rod([x,y+2.3*m,z],[X,Y,Z],.071*m,J);
     leaf(X-.34*m,Y-.97*m,Z,m,L,-a);
     for(let j=0;j<5;j++)e(g,X+.57*m*cos(j*1.257),Y+.57*m*sin(j*1.257),Z,.46*m,.46*m,.32*m,i%2?P:C);
     e(g,X,Y,Z+.21*m,.41*m,.41*m,.37*m,S)
   }
 }
 function lamp(x,y,z,hgt,c,sz=1){
   d(x,y+.25,z,2.26*sz,.5,D);d(x,y+.55,z,1.92*sz,.24,G);
   d(x,y+hgt/2,z,.18*sz,hgt,G);d(x,y+hgt-1.67*sz,z,2.19*sz,3.9*sz,c,3.39*sz);
   for(let j of [-1,1])d(x,y+hgt-1.67*sz+1.96*sz*j,z,(2.82-j*.6)*sz,.15,G);
   box(x,y+hgt*.5,z,1.37*sz,hgt,1.37*sz);
   box(x,y+hgt-1.6*sz,z,5.74*sz,4*sz,5.74*sz)
 }
 function pendant(x,z,Y){
   d(x,Y+49.67,z,2.4,.63,K);d(x,Y+44,z,.14,11,G);
   d(x,Y+39.5,z,1.12,1.84,O);d(x,Y+37.16,z,1.34,3.62,J,5.44);
   d(x,Y+35.3,z,5.48,.25,G);e(g,x,Y+35.1,z,4.55,.61,4.55,flat(0xffea99));
 }
 function desk(x,y,z,w,a,hgt,c){
   for(let i of both)for(let j of both){
    let X=x+i*(w*.5-1.41),Z=z+j*(a*.5-1.41);
    b(X,y+hgt*.5,Z,1.24,hgt,1.24,c,true,.22);b(X,y+.59,Z,1.28,1.14,1.28,D);
    b(X,y+hgt-2.3,Z,1.46,1.86,1.46,G)
   }
   b(x,y+hgt-.56,z,w,1.12,a,c,true,.33);b(x,y+hgt-1.31,z,w-.72,.43,a-.71,D,true)
 }
 function stool(x,y,z,c,a=7.7){
   for(let i of both)for(let j of both)rod([x+2.7*i,y,z+2.7*j],[x+1.94*i,y+a-.54,z+1.94*j],.42,O);
   d(x,y+a-1.13,z,3.72,.79,O);d(x,y+a-.59,z,3.84,1.16,c);
   box(x,y+a-.88,z,6.88,1.76,6.88);shadow(x,y,z,13,11)
 }
 function book(x,y,z,w,c,a=0){
   b(x,y+.44,z,w,.72,w*.68,C,true).rotation.y=a;
   for(let s of both)b(x,y+.44+s*.39,z,w+.23,.121,w*.71,c).rotation.y=a;
   for(let s of both)b(x-w*.32*cos(a)-s*.36*sin(a),y+.94,z+w*.32*sin(a)-s*.36*cos(a),.26,.055,w*.44,G).rotation.y=a
 }
 function biscuits(q,x,y,z,c){
   cyl(q,x,y+.27,z,1.49,.53,c,24);
   cyl(q,x,y+.57,z,1.34,.14,S,24);
   for(let j=0;j<10;j++)cyl(q,x+sin(j*tau/10)*1.08,y+.65,z+cos(j*tau/10)*1.08,.089,.057,O,10);
   starStamp(q,x,y+.67,z,.77,C,true)
 }
 // Break actual burnt biscuits. Each hit remains broken in this save.
 function crumb(x,y,z,j){
   const id='e36crumb'+j;
   if(get(id))return;
   let o;
   const shatter=()=>{
    if(get(id))return;
    o.alive=false;o.state=2;o.obj.visible=false;o.until=Infinity;
    set(id);glint(x,y+.6,z,O);sfx('pop');
    let n=0;for(let l=0;l<3;l++)n+=!!get('e36crumb'+l);
    if(n===3)claim('batch','Burnt to a crisp');
    else notify('Ginger dust',n+' of 3 burnt biscuits')
   };
   o=h.breakable(x,y,z,'block',O,shatter);
   o.obj.removeFromParent();let q=new T.Group();biscuits(q,0,0,0,D);o.obj=show(q,x,y,z);o.r=1.39;o.center.y=y+.49;
   action(x,y+.78,z,'Stomp the biscuit',shatter,3.21,()=>!get(id))
 }
 function ticket(p,x,y,z,a){
   cube(p,x,y+.044,z,4.22,.08,2.28,C).rotation.y=a;
   paint(5,x,y+.109,z,4.13,2.19,a,true,p)
 }
 yield;
 // The whole house eats down here after a screening. Point the panels
 // toward +Z. The low window seat ends before the first cupboard.
 room(1,'Marmalade kitchen');
 const ctr=16.03;
 for(let [x,w,co] of [[59,33,J],[130,33,L]]){
   yield;
   b(x,7.58,-116.5,w-1.29,15.16,11.53,co,true,.35);
   b(x,15.43,-116.3,w,1.2,12.5,C,true,.24);
   for(let j=0;j<3;j++){
     const u=x+10.42*(j-1);
     b(u,8,-110.6,9.88,13.52,.51,j%2?J:co);
     b(u,8,-110.31,8.8,11.9,.13,co);
     for(let r of both)b(u+r*3.72,8,-110.2,.17,10.68,.15,C);
     b(u,12.6,-109.99,3.22,.42,.62,G,false,.15);
     const ux=x+(x>100?1.52:-1.52)+9.04*(j-1);
     b(ux,29.6,-119.8,8.98,16.8,6.22,j%2?J:co,true);
     b(ux,29.6,-116.59,8.27,15.91,.45,C);
     b(ux,29.6,-116.25,7.1,14.23,.24,j%2?J:L);
     b(ux,23.84,-115.97,2.84,.38,.59,G,false,.14)
   }
   b(x+(x>100?1.52:-1.52),38.29,-119.8,27.52,.67,6.49,D);
   shadow(x,0,-116,w+18,22)
 }
 // A step-stool reaches the worktop. One misplaced biscuit has rolled beneath.
 b(94.65,4.06,-117.45,36.83,8.12,9.44,J,true);
 b(94.65,8.49,-117.54,36.75,1.17,9.85,E,true,.47);
 for(let s of both)b(94.65+s*8.99,4.32,-112.64,16.88,6.42,.3,L);
 for(let x of [88,101])b(x,4.44,-112.27,2.34,.42,.36,G);
 for(let j=0;j<4;j++){
   let z=-91.5-j*4.72,a=3.96+j*3.88;
   b(62,a-.5,z,9,.99,4.71,j%2?M:O,true,.18);
   for(let s of both)b(62+3.66*s,(a-.8)*.5,z,.76,a-.8,3.62,J,true)
 }
 // Range, followed by a rounded icebox. The sink is empty.
 b(141,7.5,-99,13,15,18,J,true,.6);b(141,15.49,-99,13.49,1.03,18.65,C,true);
 b(134.38,7.21,-99,.48,9.1,14.01,D);
 b(134.09,7.21,-99,.22,7.13,12.4,K);
 b(133.86,11.46,-99,.62,.59,12.44,G,false,.26);
 for(let j of [-1,0,1]){let u=d(134,13.58,-99+j*4.72,.622,1.17,R);u.rotation.z=pi/2}
 for(let i of both)for(let j of both){d(141+2.88*i,16.1,-99+4.29*j,2.38,.2,K);d(141+2.88*i,16.25,-99+4.29*j,1.62,.21,D)}
 b(141.5,36,-99,9.1,14.4,7.94,J,true,.54);
 b(141.5,28.72,-99,10.82,3.81,17.35,L,true,.41);
 b(141.41,26.52,-99,10.47,.58,16.81,C,true);
 for(let j of both)b(140,16.17+j*7.82,-28.14,13.32,15.48,15.4,E,true,1.02);
 for(let j of both)b(132.91,16.17+5*j,-23,.89,6.48,.94,C,false,.41);
 for(let j=0;j<6;j++)b(133.24,26+sin(j*5)*2.9,-28.3+cos(j*5)*4.3,.44,1.24,1.23,[S,Teal,J][j%3],false,.24);
 b(132.86,13.88,-29.6,.14,5.4,7.78,W);paint(4,132.74,13.88,-29.6,7.37,5.14,-pi/2);
 for(let j of both)b(140,.48,-28.14+j*5,11,.95,1.79,D);
 // A copper kettle and two enamel cups. A blue cover over the recipe book.
 function teacup(x,y,z,c){
   d(x,y+.15,z,1.48,.24,C);d(x,y+1.03,z,.94,1.73,c,.73);
   d(x,y+1.92,z,.94,.096,W);d(x,y+1.98,z,.8,.066,D);
   ring(g,x+.96,y+1.19,z,.53,.145,c)
 }
 d(125,16.26,-115,.99,.51,D);e(g,125,17.93,-115,2.54,1.89,2.52,E);d(125,19.43,-115,1.69,.26,G);
 d(125,19.77,-115,.45,.4,D);ring(g,125,19.19,-115,2,.23,K);
 rod([123.51,17.9,-115],[121.81,19.41,-115],.56,G);
 for(let j=0;j<3;j++){d(50+4.1*j,17.74,-117.6,1.66,3.42,[J,E,C][j]);d(50+4.1*j,19.56,-117.6,1.73,.34,D)}
 book(69,16.04,-115,7.62,J,.22);paint(3,69,17.04,-115,6.91,4.22,.22,true);
 // Corner family table. The broad curved bench hugs the garden window.
 yield;
 rug(7,116,0,-65,49,32);
 b(141,3.48,-68,10,6.9,37.23,J,true);
 for(let i=-1;i<=1;i++)b(141,7.44,-68+i*12.1,10.14,1.27,12.06,S,true,.46);
 desk(119,0,-66,20,30,13.1,O);stool(101,0,-67,L);stool(119,0,-44,E);
 pendant(119,-66,0);
 const biscuitSpot=[[128,.8,-75],[113,.8,-63],[130,.8,-39]];
 for(let k=0;k<3;k++)crumb(biscuitSpot[k][0],.16,biscuitSpot[k][2],k);
 draw('batch','Burnt to a crisp','Smash the three fallen biscuits by the window table and icebox.',()=>biscuitSpot.find((p,i)=>!get('e36crumb'+i))||biscuitSpot[0]);
 for(let i of both)teacup(122+2*i,13.1,-66+8*i,i<0?E:J);
 d(118,13.31,-66,4.69,.39,C);for(let j=0;j<3;j++)biscuits(g,118+2*cos(j*tau/3),13.55,-66+2*sin(j*tau/3),O);
 function paper(x,y,z,key,note,body){
   const id='e36'+key;
   let m=new T.Group();
   cube(m,0,.046,0,4.2,.081,2.68,C);paint(3,0,.113,0,4.11,2.59,0,true,m);
   const v=show(m,x,y,z);v.rotation.y=.15;v.visible=!get(id);
   action(x,y+.45,z,note,()=>{set(id);v.visible=false;
    if(get('e36left')&&get('e36right')){claim('wax','The writing underneath',515);say('Both wrappers','“Nell, leave the kitchen light on for me. I’m taking the long way home.”  There’s a sooty owl claw where a signature ought to be.')}
    else say('On the wax paper',body)
   },3.67,()=>!get(id))
 }
 paper(114.11,13.11,-56,'right','Pick up the wrapper','“…the long way home.” The other half was wrapped round the recipe book.');
 paper(61,16.03,-112.4,'left','Unfold the wax paper','“Nell, leave the kitchen light on…” A torn corner of this note is sitting on the breakfast table.');
 draw('wax','The writing underneath',()=>get('e36left')?'Use the stool beside the breakfast table to get the other half.':'Take the green steps to the recipe book. Turn over the folded wrapper.',()=>get('e36left')?[114,13.5,-56]:[61,16.6,-112.4]);
 // A pantry backed onto the cross-passage.
 for(let x of [114,125]){
  b(x,14.75,-15.76,10.93,29.45,3.4,J,true);
  for(let j=0;j<5;j++){
   let z=-19.43; b(x,2.21+j*5.76,z,10.84,1.08,4.27,C,true);
   for(let k=-1;k<=1;k++){d(x+k*2.75,4.33+j*5.76,z+.45,1.16,3.14,[E,C,L][(j+k+1)%3]);d(x+k*2.75,6+j*5.76,z+.45,1.22,.34,D)}
  }
 }
 h.pad(104,.115,-58,29);
 stool(93.18,0,-67,S,3.78);yield;
 // A small enamel basin rests on a side cart. Keep its rim and underside solid.
 desk(54,0,-28,20,13,11.8,J);
 d(54,12.11,-28,3.25,.62,L);
 ring(g,54,12.86,-28,3.06,.62,C).rotation.x=pi/2;
 d(54,12.46,-28,2.53,.23,J);
 d(54,12.62,-28,.68,.16,K);
 vase(48,11.8,-27.4,E,.84);
 // The sitting room. The railway curves round the hearth rug. A model platform
 // lets even an unarmed toy send the late train back to the picture house.
 room(3,'The fireside');
 yield;
 // Bolection moulding and scalloped mantel over a cold iron-and-tile insert.
 const fx=126;
 b(fx,25,16.94,31.21,49.8,5.37,D,true);
 for(let j of both){
  b(fx+j*13.11,12.61,21.47,5.98,25.21,5.43,J,true);
  for(let i=0;i<5;i++){
   b(fx+j*13.11,3.02+i*4.68,24.28,4.72,4.37,.32,L);
   b(fx+j*13.11,3.02+i*4.68,24.53,2.39,2.39,.19,C).rotation.z=.785;
   b(fx+j*13.11,3.02+i*4.68,24.67,1.41,1.41,.14,J).rotation.z=.785
  }
 }
 b(fx,.76,22.68,34,1.52,13.2,K,true,.31);
 b(fx,20.8,21.67,20.55,8.24,5.31,K,true);
 b(fx,9,19.82,20.23,15.66,.41,N);
 for(let i=-4;i<=4;i++)b(fx+2.01*i,5.36,25.33,.37,7.43,.45,K);
 for(let y of [2.81,8.68])b(fx,y,25.35,17.01,.47,.54,D);
 box(fx,5.4,25.36,17,7.7,.56);
 for(let j of both){let t=d(fx,4.13,22.4+j*1.11,1.29,13,O);t.rotation.z=1.57+.21*j}
 for(let [y,w,c] of [[24,33.55,O],[25,35.17,D],[25.91,36.22,G]])b(fx,y,20.3,w,1,11.51,c,true,.29);
 frame(0,fx,37.46,20.04,26);
 for(let j of both){
  d(fx+14*j,28.53,23,1.68,4.28,C,1.15);
  d(fx+14*j,30.83,23,1.58,.43,G)
 }
 // A stuffed wine-red settee has pockets of theatrical flyers.
 rug(6,119,0,52,51,37);
 for(let j of both)for(let i of both)d(119+14.6*j,1.93,69+4.72*i,.91,3.86,O,1.21);
 b(119,4.63,69,34.72,2.58,13.45,A,true,.86);
 b(119,10.4,74.83,34.82,12.21,3.47,R,true,1.47);
 for(let i of both){
   b(119+i*7.21,7.12,67.25,14.27,2.96,11.4,R,true,1.25);
   b(119+i*15.93,8.33,68.82,3.64,7.54,14.6,R,true,1.52);
   let p=b(119+10.84*i,12.02,70.21,5.92,6.21,2.94,i<0?S:Teal,false,1.11);
   p.rotation.z=.28*i;
   e(g,p.position.x,12.11,68.77,.43,.43,.11,C);
   for(let j=0;j<3;j++)e(g,119+i*(2.4+4.17*j),13.33,73.1,.26,.26,.22,P)
 }
 shadow(119,0,70,57,23);
 desk(116,.12,47,23,12,7.36,O);
 book(113,7.49,46.85,8.4,R,-.17);ticket(g,112.25,8.46,47,-.16);
 teacup(123,7.48,47,J);lamp(141,0,83.5,26.57,flat(0xffe9af),1.21);
 // Two built-in shelves with toy-sized walkable lips.
 for(let x of [62,127]){
   yield;
   b(x,15.54,123.3,26,31.08,1.19,O,true);
   for(let j of both)b(x+12.78*j,15.53,120.39,1.09,31.06,7.21,D,true);
   for(let j=0;j<5;j++){
     b(x,1.18+7.35*j,120.40,26.62,1.06,7.76,O,true);
     if(j<4){
      let end=x-11.81;
      for(let i=0;i<11;i++){
        const w=1.06+abs(cos(i*3.45+1.67*j)),hh=3.16+2.79*abs(sin(i*1.37+j*.82+x));
        end+=w;
        b(end-w/2,1.71+j*7.35+hh*.5,119.76,w-.048,hh,4.55,[A,C,Teal,R,J,S][(i+j)%6]);
        b(end-w/2,1.71+j*7.35+hh*.73,117.43,w-.22,.29,.16,G)
      }
      box(x-11.81+(end-x+11.81)*.5,4.16+7.35*j,119.76,end-x+11.81,4.9,4.55);
     }
   }
   vase(x,31.12,120.26,x===127?L:C,1.2)
 }
 
 // A little card station underneath the west table, safe from the draught.
 const railX=73,railZ=81,rx=20,rz=16;
 for(let j of [-1,1]){
  const ring36=mesh(g,new T.TorusGeometry(1,.013,6,80),O,railX,.39,railZ);
  ring36.rotation.x=pi/2;ring36.scale.set(rx+.69*j,rz+.69*j,11)
 }
 for(let j=0;j<39;j++){
  let a=j*tau/39;b(railX+rx*sin(a),.19,railZ+rz*cos(a),.88,.28,3.24,D).rotation.y=a
 }
 b(73,.8,102,19,1.6,6.38,O,true,.18);
 for(let j of both)b(73+j*7.88,5.42,104,.46,7.65,.46,J,true);
 b(73,9.31,103.41,18.92,.44,4.21,J,true);
 b(73,7.66,104,9.2,2.26,.32,J);
 for(let j=0;j<3;j++)b(70+j*3,7.66,103.74,1.34,1.39,.23,S).rotation.z=.78;
 const train=new T.Group();
 roundBox(train,0,.81,0,4.44,.63,2.04,R,.15);
 cube(train,-1.26,1.89,0,1.47,1.75,1.76,J);
 cube(train,-1.26,2.87,0,1.87,.33,2.04,G);
 for(let s of both){
   cube(train,-1.26,2.09,.89*s,.81,.91,.09,C);
   for(let x of [-1.28,1.23])cyl(train,x,.63,.91*s,.57,.32,K,14).rotation.x=pi/2
 }
 cyl(train,.68,1.57,0,.75,2.44,J,16).rotation.z=pi/2;
 cyl(train,1.19,2.31,0,.41,1.4,K,14);cyl(train,1.19,2.97,0,.53,.24,G,14);
 const car=show(train,73,.46,97);
 const signal=group(live,79.54,2.47,100.91);
 d(79.54,2.13,100.91,.32,1.16,K);
 cyl(signal,0,1.36,0,.123,2.67,G,10);
 e(signal,0,2.71,0,.62,.62,.62,R);
 const lamp36=e(live,76.83,2.36,101.43,.722,.722,.722,flat(0xffcc34));
 let running=false,angle=0;
 function setTrain(){
  car.position.set(railX+rx*sin(angle),.47,railZ+rz*cos(angle));
  car.rotation.y=atan2(rz*sin(angle),rx*cos(angle));
  signal.rotation.z=running?.78:0;
  lamp36.visible=running&&abs(sin(angle/2))<.279
 }
 setTrain();
 h.tick((dt,t,p)=>{if(running&&p.y<49){angle=(angle+dt*.92)%tau;setTrain()}});
 action(79.54,2.72,100.91,'Pull the signal',()=>{
   if(!running){angle=.66;running=true;setTrain();sfx('chirp:whistle');return notify('Last train','Pull again when the station light comes on.')}
   if(!lamp36.visible){sfx('button');return notify('Out on the bend','Wait for the yellow light.')}
   running=false;angle=0;setTrain();glint(73,2.2,97);sfx('chirp:whistle');
   claim('train','Last train home',515);
   say('The night shift','A scrap of film lies in the cab. Someone used to send the evening reels around this track, one inch at a time.')
 },4.49);
 draw('train','Last train home',()=>running?'Brake at the ticket platform. Pull the signal when the yellow lamp shines.':'Pull the little signal at the wooden station to start the train.',()=>[79.54,2.72,100.91]);
 // The unlit grate is the home of a tiny field mouse. Its shadow is painted
 // on a wooden toy. Take the ticket to the matching seat in the rug.
 const stray=new T.Group();ticket(stray,0,0,0,-.23);
 const stub=show(stray,119,.11,69);stub.visible=!won('stub')&&!get('e36ticket');
 action(119,1,69,'Read the ticket',()=>{
  set('e36ticket');stub.visible=false;
  say('Row C • Pair of seats','A mouse has pencilled “I can’t see past their hats” in the corner. Two seats drawn in yellow. “Look on the hearth if you need us.”')
 },3.43,()=>stub.visible);
 const q=new T.Group();
 for(let x of [-1.51,1.51]){
   cube(q,x,.32,0,2.6,.34,2.2,S);roundBox(q,x,1.41,-1,2.71,2.22,.56,S,.25);
   for(let k of [-1,1])cyl(q,x+1.03*k,.21,.82,.17,.42,D,10)
 }
 const seats=show(q,126,1.52,27.46);
 const twin=new T.Group();
 for(let x of [-1.5,1.5]){
   e(twin,x,1.29,0,.74,.83,.66,L);e(twin,x,2.27,0,.82,.78,.76,C);
   for(let j of both){
    e(twin,x+.63*j,2.94,-.04,.43,.44,.26,C);e(twin,x+.33*j,2.3,.71,.102,.16,.111,K)
   }
   e(twin,x,2.08,.77,.18,.16,.13,R)
 }
 const twins=show(twin,126,1.52,27.46);twins.visible=won('stub');
 action(126,2.35,27.46,'Seat the twins',()=>{
   twins.visible=true;claim('stub','The best seats');
   say('Two little voices','“Keep your hat on, Nana. We’ve found the front row!”')
 },3.93,()=>get('e36ticket')&&!won('stub'));
 draw('stub','The best seats',()=>get('e36ticket')?'There are two yellow chairs on the cold hearth.':'The lost ticket slipped down between the cushions and landed under the red sofa.',()=>get('e36ticket')?[126,2.35,27.46]:[119,1,69]);
 yield;
 // Nana's bedroom. A 148 × 200 cm bed, a matched pair of nightstands,
 // cosmetics, worn leather luggage and an illuminated dressing table.
 room(5,'Marlow’s room');
 const y=52;
 function bed(x,z,w,len,way,c,blanket){
   const foot=z-way*len/2;
   shadow(x,y,z,w*1.53,len*1.35);
   for(let j of both)for(let k of both)d(x+j*(w/2-1.1),y+2,z+k*(len/2-1.1),.77,4,D);
   b(x,y+4.61,z,w+.56,2.3,len+.41,O,true,.61);
   b(x,y+7.45,z,w,3.4,len,C,true,1.02);
   b(x,y+9.47,z-way*len*.116,w+.22,.78,len*.74,blanket,true,.33);
   for(let j=0;j<5;j++)b(x,y+9.89,z-way*len*(.29+j*.034),w-.43,.09,.62,j%2?G:c);
   b(x,y+9.66,z+way*len*.216,w+.44,1.34,3.42,c,true,.62);
   b(x,y+10.24,z+way*(len/2+.73),w+1.6,20.48,1.64,D,true,.74);
   b(x,y+14.6,z+way*(len/2-.15),w+.54,10.84,.76,c,false,.34);
   for(let j=0;j<7;j++)e(g,x+(j-3)*w*.131,y+17.48,z+way*(len/2-.6),.25,.25,.21,G);
   for(let s of both){
    b(x+s*w*.24,y+10.26,z+way*len*.363,w*.451,2.22,6.1,W,true,1.08);
    b(x+s*.49*w,y+6.78,foot,.89,13.33,1.23,O,true,.32);e(g,x+s*.49*w,y+13.47,foot,.84,.93,.84,G)
   }
 }
 function drawers(x,a,z,w,hgt,len,c,f=1,n=3){
   b(x,a+hgt*.5,z,w,hgt,len,c,true,.35);
   b(x,a+hgt-.44,z,w+.57,.88,len+.6,O,true,.25);
   for(let j=0;j<n;j++){
    let hh=(hgt-1.82)/n,Y=a+1+hh*(j+.5);
    b(x,Y,z+f*(len/2+.13),w-.91,hh-.33,.41,c===D?O:M);
    b(x,Y,z+f*(len/2+.38),w-1.71,hh-.98,.22,c);
    for(let s of both)e(g,x+s*w*.32,Y,z+f*(len/2+.73),.38,.38,.42,G)
   }
   shadow(x,a,z,w+7,len+7)
 }
 rug(6,76,y,-92,58,35);
 bed(69,-101,25.53,34.5,-1,A,R);
 drawers(49,y,-111,10.88,9.86,9.31,D,1,2);
 lamp(49,y+9.86,-111,10.58,flat(0xffda8a),.73);
 drawers(108,y, -20.84,17.72,14.75,10.66,J,-1);
 vase(108,66.76,-21.1,C,.96);
 frame(0,59,84,-123.58,23.4);
 frame(1,64,82,-14.42,29,-1);
 drawers(64,y,-21.84,31,13.1,11.53,O,-1,4);
 book(64,65.15,-21.42,9.18,Teal,.11);
 book(64,66.1,-21.42,8.11,D,-.14);
 for(let j=0;j<3;j++){
   d(137,52.41,-111+j*9,.44,.84,O);
   b(136.5,70.41,-111+j*9,16.73,35.15,8.94,D,true);
   b(127.93,70.41,-111+j*9,.68,32.91,8.32,O);
   b(127.52,70.41,-111+j*9,.21,31.8,7.29,D);
   e(g,126.94,68.25,-113.17+j*9,.61,.49,.52,G)
 }
 b(136.57,88.46,-102,17.88,1.18,28.12,O,true,.24);
 // A magnetic catch on the overnight case. A metal pin slipped into
 // the spectacle case when Marlow came home on the last tram.
 function suitcase(x,z,w,ht,c){
  b(x,y+ht/2,z,w,ht,9.41,c,true,.66);
  b(x,y+ht*.68,z,w+.2,.35,9.49,D);
  for(let j of both){
   b(x+j*w*.316,y+ht*.5,z,.84,ht+.22,9.69,M);
   b(x+j*w*.316,y+ht*.68,z+4.97,1.21,1.63,.35,G)
  }
  b(x,y+ht*.65,z+5.01,3.86,1.21,.54,K,false,.25);
 }
 suitcase(67,-76,18,6.1,R);suitcase(83,-75,11,3.1,L);
 // Mirror and tall side lights.
 desk(131,52,-22,24,11,13.13,D);
 stool(132,52,-36,R);
 stool(124,52,-40,Teal,3.83);
 e(g,131,76.43,-17.57,9.88,10.83,.92,D);
 e(g,131,76.43,-18.14,9.26,10.23,.62,G);
 e(g,131,76.43,-18.43,8.88,9.86,.54,0x91abb9);
 box(131,76.43,-17.93,18.9,20.99,1.71);
 for(let k of both){
  b(131+10.11*k,74.93,-17.82,1.26,19.6,1.32,O);
  for(let j=0;j<5;j++)e(g,131+10.11*k,68.14+3.56*j,-18.63,.86,.86,.86,flat(0xffdb99))
 }
 for(let j=0;j<3;j++){
   const X=135.6+2.07*j,Z=-22.4+.92*cos(1.4*j);
   d(X,66,Z,.87,1.72,[L,P,A][j]);d(X,67.36,Z,.38,1.02,G);e(g,X,68,Z,.58,.61,.6,C)
 }
 b(126,65.48,-23,6.01,.48,2.91,J,false,.22);
 for(let j of both){ring(g,126+j*1.29,65.85,-23,.99,.112,M).rotation.x=pi/2}
 b(126,65.86,-23,1.22,.16,.16,G);
 const pin36=new T.Group();
 for(let j of both)cube(pin36,.02,.03,j*.13,2.28,.091,.093,K);
 e(pin36,-1.14,0,0,.17,.09,.16,G);
 const pin=show(pin36,126,65.96,-23.51);pin.visible=!get('e36pin');
 action(126,66,-23.5,'Take the hairpin',()=>{
   set('e36pin');pin.visible=false;say('Nana’s travel trick','A straightened pin and an old theatre pass. On the back, “Push through the hole in the red case. The catch sticks in the cold.”')
 },3.81,()=>!get('e36pin'));
 const badge=new T.Group();
 cyl(badge,0,0,0,1.09,.24,G,24);cyl(badge,0,.135,0,.88,.12,A,24);starStamp(badge,0,.22,0,.74,S,true);
 const star=show(badge,67,58.33,-76);star.visible=won('pass');
 action(67,56,-70.97,'Check the latch',()=>{
  if(!get('e36pin'))return say('A hole in the clasp','A fleck of black paint in a pin-sized hole. Nana’s hairbrush and spare pins are on the dressing table.');
  claim('pass','The midnight usher',530);star.visible=true;
  say('A polished name badge','“June Marlow • Junior Usher.” Thirty years of ticket stubs, from her first day to her last night in the projection booth. Her very first one is for the film she shows Nell every birthday.')
 },4.32,()=>!won('pass'));
 draw('pass','The midnight usher',()=>get('e36pin')?'Press the pin into the red case by the bed.':'Climb the two stools. Take the bent pin by Nana’s glasses.',()=>get('e36pin')?[67,56,-71]:[126,66,-23.51]);
 // A butterfly follows the camera toy. Keep it near you all the way to the sill.
 const moth=new T.Group();e(moth,0,0,0,.32,.39,.67,O);
 for(let s of both){
   e(moth,.69*s,.25,-.31,.61,.13,.69,Teal).rotation.z=.4*s;
   e(moth,.51*s,.12,.37,.49,.11,.47,C);
   e(moth,.92*s,.49,-.49,.16,.105,.16,R)
 }
 const moth36=show(moth,99,54,-110);
 let lead=false;
 if(won('moth'))moth36.position.set(145,63.94,-67);
 action(99,53.64,-110,'Offer a hand',()=>{
   lead=true;notify('A little lost','Lead her across to the other window. Let her catch up.')
 },4.71,()=>!lead&&!won('moth'));
 h.tick((dt,t,p)=>{
   if(won('moth'))return;
   let v=moth36.position;
   moth36.rotation.z=.27*sin(t*13);
   if(!lead){v.y=53.55+.26*cos(t*2);return}
   if(p.x<40||p.z> -13||p.y<50){
    lead=false;v.set(99,54,-110);return
   }
   let target=V(p.x,p.y+2.51+.42*sin(t*4),p.z);
   if(hypot(p.x-145,p.z+67)<9)target.set(145,63.94,-67);
   let length=target.distanceTo(v);moth36.rotation.y=atan2(v.x-target.x,v.z-target.z);
   v.lerp(target,min(1,12.5*dt/max(length,.1)));
   if(hypot(v.x-145,v.z+67)<1.31&&v.y>63.3){lead=false;claim('moth','A light sleeper');glint(145,64,-67)}
 });
 draw('moth','A light sleeper',()=>lead?'Stand by the other window until the butterfly reaches the sill.':'A little butterfly flutters at the low window by the bed. Offer a hand.',()=>lead?[145,54,-67]:[99,53.6,-110]);
 // A quiet place to read opposite the bed.
 for(let j of both){
   b(106+7.13*j,59.17,-85,2,10.16,12.5,J,true,.97);
   for(let k of both)d(106+7.13*j,54.1,-85+5.23*k,.67,4.2,O);
 }
 b(106,63,-90.47,15.91,15.94,2.48,J,true,1.1);
 b(106,58.64,-84,12.28,2.52,10.87,L,true,.93);
 b(106,64.19,-87.13,9.76,7.31,2.38,S,false,1.05);
 lamp(117,52,-89,23.4,C);
 yield;
 // Nell's room doubles as a lending library. A town of empty cereal boxes
 // has a crawl-through bridge, a little night bus and a book of paper trees.
 room(7,'Nell’s bookshop');
 const Q=52;
 rug(7,92,52,74,67,52);
 bed(129,103,18,32,1,Teal,J);
 for(let i of both){
  const X=129+i*10.8;
  d(X,70.63,119,.58,37.26,O);
  d(X,70.63,86,.58,37.26,O);
  b(X,89.36,102.5,1.17,.78,34.16,O);
  for(let j=0;j<5;j++){
    let z=117-j*1.58;
    d(X,78.04,z,.94,22.11,j%2?L:J);
    d(X,66.38,z,.94,1.21,C);
    d(X,65.07,z,.95,1.33,S)
  }
 }
 for(let z of [86,119])b(129,89.45,z,22.72,.72,1.18,O);
 for(let j=0;j<10;j++){
   let x=119+j*2.23;
   b(x,90.09,102.53,2.24,.63,34.21,j%2?J:L);
   e(g,x,89.38,85.71,1.17,1.82,.47,j%2?J:L);
 }
 // The library steps and the paper puppet kept in Nell's pillowcase.
 for(let j=0;j<3;j++){
  let a=3.38+3.26*j;
  b(129,Q+a*.5,73+j*5.12,10,a,5.09,j===0?R:O,true,.23);
  b(129,Q+a-.64,70.35+j*5.12,9.34,.52,.16,G)
 }
 const hare=group(g,132,63.63,102.48);
 e(hare,0,1.77,0,1.32,1.84,1.28,P);
 e(hare,0,4.19,0,1.72,1.62,1.66,W);
 for(let j of both){
   e(hare,j*.8,6.48,0,.56,1.63,.59,W).rotation.z=-j*.23;
   e(hare,j*.8,6.48,-.44,.29,1.16,.2,P).rotation.z=-j*.23;
   e(hare,j*.63,4.31,-1.51,.18,.19,.18,K);
   e(hare,j*1.26,.61,-.48,.71,.67,1.04,W);
   e(hare,j*1.5,1.88,0,.56,1.11,.55,W).rotation.z=j*.34
 }
 e(hare,0,3.88,-1.59,.33,.19,.17,R);
 // Nell traced the same fox on the library flag and on her bedside drawer.
 drawers(58,52,114.62,28.1,11.03,12.22,Teal,-1,2);
 frame(2,58,78,123.58,24,-1);
 lamp(51,63.1,115,9.44,flat(0xffedb3),.8);
 d(67,65.17,115,1.6,4.06,S);
 for(let j=0;j<7;j++){
   let a=7.3+1.27*cos(j);
   d(67+1.04*sin(j*2.2),63.15+a*.5,115+1.02*cos(j*2.2),.27,a,[R,J,A,P,Teal,C,G][j]);
   d(67+1.04*sin(j*2.2),63.68+a,115+1.02*cos(j*2.2),.04,1.08,M,.271)
 }
 yield;
 // Craft table and illustrated pop-up book. The paper owl perches in
 // a cut-out tree when both wings have been returned.
 desk(86,52,25,41.86,17.93,13.05,Teal);
 frame(4,93,81.76,14.42,33.4);
 stool(99,52,40,S);stool(108,52,41.5,L,3.92);
 const bookX=84;
 b(bookX,65.31,25.54,13.83,.54,8.72,R,true,.17);
 for(let s of both){
  b(bookX+3.33*s,65.81,25.54,6.59,.68,8.41,C,true,.21);
  paint(s<0?2:1,bookX+3.33*s,66.188,25.54,6.51,8.26,0,true);
  const x=bookX+s*5.41;
  b(x,68.29,22.98,.42,4.44,.24,D);
  for(let j=0;j<3;j++)b(x,69.41+j*.88,23+j*.04,2.41-j*.46,2.41-j*.46,.23,J).rotation.z=.785;
 }
 const owl=new T.Group();
 e(owl,0,0,0,1.07,1.33,.14,A);e(owl,0,.92,0,1.26,.92,.19,N);
 for(let s of both){
   cube(owl,s*.81,1.54,-.12,.77,.77,.14,N).rotation.z=.78;
   e(owl,s*.52,.97,.19,.48,.48,.08,S);e(owl,s*.52,.97,.27,.23,.23,.08,K);
   e(owl,s*1.61,.47,-.09,1.31,.58,.09,P).rotation.z=.51*s
 }
 cube(owl,0,.49,.36,.35,.35,.12,E).rotation.z=.785;
 const cutout=show(owl,84,67.48,24);
 cutout.visible=won('book');
 // The cover is the real clue. A flat shadow remains in the spine even after it folds up.
 e(g,84,66.21,25.02,1,.056,1.79,N);
 for(let j=0;j<4;j++)b(72+j*1.01,65.45,25,.63,.68,5.61,[E,J,R,S][j],false,.17).rotation.y=-.13;
 for(let j=0;j<3;j++)book(101,65.06+j*.99,22,7.53,[A,E,J][j],.12-j*.12);
 // Motorway of the book kingdom. Its bridge leaves a genuine four-high passage.
 const blocks=[[66,64,10,11,9,R],[80,64,11,16,9,J],[104,70,11,12,10,Teal],[104,90,11,8,9,E],[89,93,11,12,9,A],[63,92,11,9,10,J]];
 for(let [x,z,w,H,a,k] of blocks){
   const Y=52.14,sgn=z<76?1:-1;
   b(x,Y+H*.5,z,w,H,a,k,true);
   b(x,Y+H+.22,z,w+.31,.46,a+.32,O,true);
   for(let j of both){
    b(x+j*(w*.5-.21),Y+H*.5,z+sgn*(a*.5+.06),.31,H,.16,M);
    for(let i=0;i<2;i++){
      const u=x+j*w*.24,v=Y+H*(.29+i*.43),wz=z+sgn*(a*.5+.08);
      b(u,v,wz,2.18,2.69,.19,K);
      b(u,v,wz+.14*sgn,1.73,2.31,.14,i===1?S:L)
    }
   }
   b(x,Y+H+.47,z,.9,.064,a-.1,M);
   for(let side of both){
    for(let j of both){
     let u=x+side*(w*.5+.035),v=z+2.31*j;
     b(u,Y+H*.59,v,.12,H*.39,2.23,C);
     b(u+.088*side,Y+H*.59,v,.129,H*.33,1.8,j===1?J:A);
     b(u+.17*side,Y+H*.59,v,.086,.24,1.94,C)
    }
    b(x+side*w*.33,Y+H*.51,z-sgn*(a*.5+.04),.62,H*.91,.13,M);
    b(x,Y+H*.51,z-sgn*(a*.5+.14),3.1,3.1,.19,S).rotation.z=pi*.25
   }
   if(k===R||k===J){
    let x0=x-2.72;
    d(x0,Y+H+2.98,z,.102,5.1,D);
    b(x0+1.31,Y+H+4.51,z,2.72,1.83,.15,k===R?C:S)
   }
 }
 b(76.01,58.43,92.5,15.13,1.18,7.1,O,true);
 b(76.01,59.12,92.5,15.11,.33,6.88,R,true);
 for(let x of [70,82])for(let z of [89.96,95.22])b(x,55.16,z,.92,6.04,.91,C,true);
 for(let z of [89.12,95.88]){
  b(76,60.31,z,15.18,.32,.24,C);
  for(let j=0;j<8;j++)b(69+j*2,59.91,z,.16,.88,.18,G)
 }
 // An illustrated ribbon from the pillow and a wing hidden under the cardboard bridge.
 function scrap(x,a,z,id,k,note){
   const q=new T.Group();e(q,0,.18,0,1.52,.122,.59,P);
   for(let j=0;j<3;j++)e(q,-.82,.2,(j-1)*.36,.81,.13,.18,C);
   const m=show(q,x,a,z);m.rotation.y=-.61;m.visible=!get(id);
   action(x,a+.51,z,'Recover the paper wing',()=>{
    set(id);m.visible=false;glint(x,a,z);
    if(get('e36north')&&get('e36south'))notify('Two wings','Fit them to Nell’s book on the craft table.');
    else say(k,note)
   },3.66,()=>m.visible)
 }
 scrap(125.11,63.43,114,'e36north','A rabbit’s promise','“I hid the other wing in the town. Wait beneath the red bridge. No buses after bedtime.”');
 scrap(76,52.19,92.61,'e36south','Next stop','“The other wing went to sleep in the pillowcase.” A strand of pink fur clings to it.');
 action(84,66.93,27.13,'Open the pop-up book',()=>{
   if(!get('e36north')||!get('e36south'))return say('Fox and the Feather','Two little paper hinges. Both wings are missing. The rabbit in bed is guarding one. The other belongs to the town.');
   if(!won('book')){claim('book','Paper flight',650);cutout.visible=true}
   else glint(84,68,24);
   say('Fox and the Feather','“Fox ran after Owl all night, until the moon went down. In the morning she found a perfect little owl shadow asleep beside her.”  The drawing has four sets of feet.')
 },4.52);
 draw('book','Paper flight',()=>!get('e36north')?'Check the pillow by Nell’s toy rabbit. Climb the little steps.':!get('e36south')?'Look under the red bridge in Nell’s cardboard town.':'Return the wings to the open book. Two stools lead to the craft table.',()=>!get('e36north')?[125.11,64,114]:!get('e36south')?[76,53,92.61]:[84,66.93,27.13]);
 // The roof is a moving platform. Two physical bus stops with a pull-bell
 // inside the same action button. Each waits for the player to acknowledge it.
 const busModel=new T.Group();
 roundBox(busModel,0,.93,0,2.37,1.26,4.91,R,.21);
 roundBox(busModel,0,2.08,0,2.08,1.21,4.21,J,.19);
 cube(busModel,0,2.81,0,2.32,.34,4.47,S);
 for(let k of both){
   cube(busModel,0,2.11,k*2.11,1.83,.81,.11,C);
   for(let j of [-1,0,1])cube(busModel,k*1.05,2.11,j*1.32,.06,.87,1.17,C);
   for(let a of both){
    cyl(busModel,k*1.13,.54,a*1.38,.51,.31,K,14).rotation.z=pi/2;
    e(busModel,k*.7,1.02,a*2.46,.19,.19,.08,C)
   }
 }
 const bus=show(busModel,76,52.16,81);
 let travelling=false,lap=0,station=0,stopped=false;
 // Return riders to the foot of the platform at the end of each circuit.
 const stopNames=['Rabbit Corner','Fox Hill'];
 const rideStops=[.218,.649];


 const trail=new T.CatmullRomCurve3([[76,81],[76,93],[76,101],[85,104],[99,104],[114,93],[114,74],[110,56],[93,53],[90,65],[87,73],[76,76]].map(a=>V(a[0],52.16,a[1])),true,'centripetal');
 const button=action(76,53,81,'Catch the bus',()=>{
   if(ride||travelling)return;
   travelling=true;lap=0;station=0;stopped=false;vel.set(0,0,0);sfx('chirp:whistle');notify('One trip round town','Ring the bell at both stops. Jump to get off early.')
 },3.82,()=>!travelling);
 const route=trail.getLength();
 const buzz=action(76,55.3,81,'Ring the bus bell',()=>{
   if(!travelling||!stopped)return;
   station++;stopped=false;sfx('chirp:whistle');spark(player,12,S,4);
   notify(station===1?'Next stop':'Last stop',station===1?'Fox Hill':'Back to the bookshop')
 },3.48,()=>travelling&&stopped);
 for(let j=0;j<2;j++){
   const site=trail.getPointAt(rideStops[j]);
   let x=site.x,z=site.z+(j===0?4.4:-4.1);
   d(x,52.51,z,.71,.92,D);d(x,55.66,z,.14,6.96,O);
   box(x,55.66,z,.61,6.96,.61);
   for(let k=0;k<3;k++)cyl(g,x,59.23,z,1.62-.23*k,.39+.15*k,[J,C,j?E:R][k],22).rotation.x=pi/2;
   for(let side of both)starStamp(g,x,59.23,z+.335*side,.79,S).rotation.y=side<0?pi:0
 }
 function moveBus(){
   const p=trail.getPointAt(lap),w=trail.getTangentAt(lap);
   bus.position.copy(p);bus.rotation.y=atan2(w.x,w.z);
   button.p.copy(h.world(p.x,53.23,p.z));buzz.p.copy(h.world(p.x,55.3,p.z))
 }
 moveBus();
 h.tick((dt,t,p)=>{
  if(cutout.visible){cutout.position.y=68.63+.85*sin(1.58*t);cutout.rotation.z=.14*sin(t*2.4)}
  if(!travelling)return;
  if(jumpQueue>0||vel.y>6||ride||p.y<51.5||hypot(p.x-bus.position.x,p.z-bus.position.z)>5){
    travelling=false;lap=0;moveBus();return
  }
  if(!stopped){
   lap=min(1,lap+dt*11/route);
   if(station<2&&lap>=rideStops[station]){
    stopped=true;lap=rideStops[station];sfx('button');notify(stopNames[station],'Ring the bus bell to leave.')
   }
  }
  moveBus();
  let q=bus.position;
  player.copy(h.world(q.x,q.y+2.99,q.z));vel.set(0,0,0);grounded=true;
  if(lap>=1){
   player.copy(h.world(80,52.16,81));travelling=false;claim('bus','One trip round town',480);lap=0;moveBus();sfx('chirp:whistle')
  }
 });
 draw('bus','One trip round town',()=>travelling?'Ring the bell at both stops. Jump to get off.':'Ride the red bus. Ring the bell at both stops in the cardboard town.',()=>travelling?bus.position.toArray():[76,53,81]);
 yield;
}


function* shellVelvet37(h){
 const {g,live,air}=h,v36=h.velvet36,bell=h.role==='racer',sky34=h.role==='pilot',court=h.plan>=2,random=seed8(91381+(h.plan||0)*17);
 const cream=0xffefd2,bone=0xfae4bf,navy=0x233a51,brass=0xecaf45,bronze=0xa8652d,white=0xfff9e6,
  honey=air?0xce8453:0xce8750,dark=v36?0x422036:air?0x483148:0x66342a,oak=air?0x914e3a:0x9b5838,black=0x24172e,
  heroColor=v36?0x822844:court?family26[h.role][2]:air?0x245694:0x12746b,
  accent=v36?0xf4ae54:court?family26[h.role][4]:air?0xe45242:0xf5aa33,
  light=flat(0xffed99),glass=flat(0xfff0ce),glass2=flat(0xfffce8),
  walls=(bell?[0x89b7a8,0xffdf94,0xf4d8a4,0xe3e9c5,0x943c39,0x2c3960,0xe9987d,0xbda5b4]:air?[0xffe3aa,0x8ac6a7,0xe8886b,0xffe9c7,0xbd8155,0x163c70,0x72b2e5,0x8bcbe3]:
         [0x9ad4c0,0xffce66,0xf8d9ab,0xece9cf,0xbf3842,0x2c356b,0xfc9480,0xae95c4])
         .concat(court?(air?0xb0dfe1:0xf7bcb6):air?0x83bed6:bell?0xffe3ac:0xf2c486),
  trim=(bell?[0x773924,0x287470,0x7d3a24,0x366344,0x613323,0x6d422b,0x86422f,0x8e4e37]:air?[0xca8a44,0x347552,0x1b6276,0x2c4780,0x69372c,0x295297,0xef765c,0x326487]:
        [0xdc473d,0x209382,0xa36137,0x4b8a65,0x35394a,0x4776ad,0xef7661,0x73558d]).concat(bell?0x743724:heroColor);
 if(v36){
   walls.splice(0,9,0x518b8f,0xffd595,0x463552,0xe19478,0x597890,0xac849a,0x453150,0xf5ac94,0x923955);
   trim.splice(0,9,0x225367,0x446862,0x301e3c,0x783337,0x284363,0x67394a,0x361e3f,0x265761,0x53263e)
 }
 const windows=[],lights=[],sunspots=[];
 const b=(x,y,z,w,t,d,c,solid=false)=>{if(solid)h.box(x,y,z,w,t,d);return cube(g,x,y,z,w,t,d,c)};
 const cylY=(x,y,z,r,t,c,n=10,r2=r)=>cyl(g,x,y,z,r,t,c,n,r2);
 const orb=(x,y,z,w,t,d,c)=>{let o=mesh(g,orbGeo,c,x,y,z);o.scale.set(w,t,d);return o};
 const orbGeo=new T.SphereGeometry(1,8,5);
 const beam=(u,v,t,c)=>{let D=V(...v).sub(V(...u)),O=V(...u).add(V(...v)).multiplyScalar(.5),o=b(O.x,O.y,O.z,t,D.length(),t,c);o.quaternion.setFromUnitVectors(up,D.normalize());return o};
 const atlas=tex(1536,1536,(c,w,H)=>{
  const S=w/4,css=n=>'#'+n.toString(16).padStart(6,'0'),rect=(x,y,w,h,t)=>{c.fillStyle=t;c.fillRect(x,y,w,h)},
  oval=(x,y,w,h,t)=>{c.fillStyle=t;c.beginPath();c.ellipse(x,y,w,h,0,0,tau);c.fill()},
  line=(x,y,a,b,t,k)=>{c.strokeStyle=t;c.lineWidth=k;c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.stroke()},
  star=(x,y,k,C)=>{c.save();c.translate(x,y);c.beginPath();for(let j=0;j<8;j++){let r=j%2?.32*k:k;c.lineTo(r*sin(j*pi/4),r*cos(j*pi/4))}c.fillStyle=C;c.fill();c.restore()};
  for(let i=0;i<16;i++){
   c.save();c.translate(i%4*S,(i>>2)*S);c.beginPath();c.rect(0,0,S,S);c.clip();
   if(i<8||i===12){
    let C=new T.Color(walls[i===12?8:i]);
    if(court)C.lerp(new T.Color(heroColor),i===5?.045:.145);
    rect(0,0,S,S,'#'+C.getHexString());
    for(let x=0;x<S;x+=24){
     rect(x,0,1.1,S,'#2811330e');rect(x+1.1,0,1.6,S,'#fffad132');
     rect(x+3,0,10,S,i===6&&!air?'#fff8dd40':'#fff6dc0c')
    }
    if(court){
     // Household prints are resolved once, at atlas creation.
     for(let a=0;a<6;a++)for(let j=0;j<6;j++){
      const x=16+64*a+(j%2?24:0),y=31+64*j,H='#fff4cd68',D='#39172d22';
      c.save();c.translate(x,y);c.rotate(((a+j)%2?1:-1)*.246);
      if(h.role==='tea'){
       for(let k=0;k<5;k++){c.rotate(tau/5);oval(0,-7,4.5,7,H)}oval(0,0,3.78,3.78,D);
      }else if(h.role==='bakery'){
       line(0,8,2,-9,D,1.8);
       for(let k=0;k<3;k++)for(let d of [-1,1]){c.save();c.translate(4*d,k*6-8);c.rotate(d*.7);oval(0,0,2.41,5.23,H);c.restore()}
      }else if(h.role==='clock'){
       c.beginPath();c.arc(0,0,9,0,tau);c.strokeStyle=H;c.lineWidth=2;c.stroke();
       for(let k=0;k<8;k++){c.rotate(pi/4);rect(-2,-13,4,3.6,D)}
      }else if(h.role==='nursery'){
       c.rotate(pi/4);rect(-7,-7,14,14,H);line(-7,-7,8,8,D,2);line(6,6,17,13,H,2)
      }else{
       rect(-11,-8,22,10,H);rect(-9,-14,8,7,D);for(let d of [-1,1])oval(7*d,4,3.51,3.51,D)
      }
      c.restore()
     }
    }else if(v36){
      for(let j=-1;j<7;j++)for(let k=0;k<7;k++){
        const x=k*64+(j%2?32:0),y=j*64+22;
        const gold=i===12||i===2||i===6;
        for(let l=-3;l<=3;l++)line(x,y+17,x+6*l,y-11-6*cos(.48*l),gold?'#ffd27a36':'#ffefae49',1.22);
        oval(x,y+16,2.38,2.34,'#ffcb6f88');
        if(i===6||i===7||i===3)star(x,y-24,3.08,'#fff2ce93');
        for(let a of [-1,1])line(x,y+16,x+32*a,y-16,'#2a112014',1.3)
      }
      for(let y of [7,14,367])rect(0,y,S,1.88,'#ffd17d92')
    }else if(bell&&[1,2,3,7,12].includes(i)){
     // Woven linen and a frieze of copper poppies in the public rooms.
     const pat=seed8(28001+i);
     for(let n=0;n<2250;n++)rect(S*pat(),S*pat(),1+7*pat(),.91,n%2?'#40152b0e':'#fffbe519');
     for(let y of [51,56,102])rect(0,y,S,2,'#5a422429');
     for(let n=0;n<8;n++){
      c.save();c.translate(24+48*n,78);
      let C=i===3?'#ac533180':i===7?'#8f454b86':'#b65e3c88';
      for(let f of [-1,1]){
       c.save();c.scale(f,1);line(0,23,0,-4,'#4e5d313f',2);
       line(0,18,24,-6,'#4d523639',2);
       c.translate(10,9);c.rotate(.72);oval(0,0,3,10,'#4c674742');c.restore();
       oval(f*5,-5,4.7,5.6,C)
      }
      oval(0,-9,4.9,6.3,'#b8784791');oval(0,-3,3.3,3.3,'#88412daa');
      c.restore()
     }
    }else if(sky34&&i===12){
     for(let j=0;j<8;j++){
      const x=j*48;
      c.save();c.translate(x+24,38);
      for(let s of [-1,1])for(let l=0;l<3;l++)line(s*3,1-4*l,s*(15+4*l),-3-4*l,'#fffcdebc',2.1);
      oval(0,-4,4,4,'#ad733f');star(0,-4,3.7,'#ffe990');c.restore()
     }
     for(let k of [8,58]){rect(0,k,S,3,'#36507480');rect(0,k+3,S,2,'#ffe4ad')}
    }else if(i===5&&!air){
     for(let j=0;j<89;j++){
      let x=S*random(),y=S*random();star(x,y,1.5+random()*5,j%4?'#fce5a294':'#f8fbffc9')
     }
     let stars=[[51,223],[98,191],[174,215],[211,149],[273,144],[298,189],[221,192],[211,149]];
     for(let j=0;j<stars.length;j++){
      let [x,y]=stars[j],p=stars[j-1];if(p)line(...p,x,y,'#ddf1ff55',1.5);star(x,y,8,'#ffefac')
     }
    }else if(air&&i===6){
     for(let y=48;y<S;y+=94)for(let x=11+(y%4)*31;x<S;x+=129){
      oval(x,y,50,13,'#ffffff68');oval(x+6,y-11,23,20,'#ffffff68');oval(x-16,y-5,17,11,'#ffffff57')
     }
    }else if((air&&i===0)||(!air&&i===4)){
     let A=air?'#ae5b2829':'#3c19392e';
     for(let j=0;j<S;j+=48){rect(0,j,S,23,A);rect(j,0,23,S,A)}
    }else if(i===3&&air){
     for(let x=-60;x<S;x+=48)for(let y of [9,324]){
      line(x,y+50,x+22,y,'#bb363bbb',13);line(x+24,y+50,x+46,y,'#1865a5aa',13)
     }
    }else if(i!==6){
     for(let x=0;x<S;x+=48)for(let y=0;y<S;y+=96){
      let Y=y+(x%96?49:0);star(x+11,Y,8,'#ffffdc50');
      if(i===12||i===3||i===1){
       line(x+11,Y,x+59,Y+48,'#6c45351f',1.9);line(x+11,Y,x+59,Y-48,'#fffcec4a',2.2);
       oval(x+8,Y-3,2.9,6.9,'#fffbd440');oval(x+15,Y+2,3.7,7.3,'#81432124')
      }
     }
    }
    let m=c.createLinearGradient(0,0,0,S);
    for(let [a,k] of [[0,.39],[.1,0],[.47,0],[.83,.086],[1,.29]])m.addColorStop(a,'rgba(42,20,42,'+k+')');
    rect(0,0,S,S,m);
   }else if(i>=8&&i<=11){
    const stone=i===10;
    rect(0,0,S,S,stone?'#9a9998':'#754737');
    for(let j=0;j<(stone?9:22);j++){
     const dh=S/(stone?9:22),x0=stone?0:-112*random();
     for(let x=x0;x<S;x+=stone?dh:123){
      let y=j*dh,dx=stone?dh:123,C=stone?['#f1d4a1','#ffecca','#ffefd8'][j%2+((x/dh|0)%2)]:[
       ['#e4a465','#ecac6a','#d98e56','#e69c5a'],
       ['#aa5833','#c46e39','#b56137','#ce854f'],
       [],['#f2be83','#f0c393','#f6cf9c','#efb87d']
      ][i-8][random()*4|0];
      rect(x,y,dx-.94,dh-.91,C);rect(x,y,dx-.62,1.14,'#fff6be62');
      if(stone){
       if((j+Math.round(x/dh))%2){star(x+dh*.5,y+dh*.5,dh*.44,'#c6713439');star(x+dh*.5,y+dh*.5,dh*.17,'#27827c68')}
      }else{
       for(let q=0;q<13;q++)rect(x+random()*dx*.51,y+1+random()*(dh-2),random()*dx*.48,.26+random()*.65,q%2?'#95412328':'#ffffee3d');
       if(random()>.84){oval(x+44,y+6,10,1.83,'#84481b36');oval(x+44,y+5.86,5,.96,'#63351433')}
      }
     }
    }
   }else if(v36&&i===13){
    rect(0,0,S,S,'#5b213b');rect(8,8,S-16,S-16,'#c98949');rect(14,14,S-28,S-28,'#a42344');
    for(let i=0;i<14;i++)for(let x of [24,360])rect(x-6,19+25.8*i,12,15,'#ffcd78');
    for(let j=0;j<9;j++)for(let k=0;k<7;k++)star(52+k*46,34+j*41,8,'#f2ab6044');
    for(let r of [100,87,80])oval(192,192,r,r,[100,80].includes(r)?'#ffcc75':'#472043');
    oval(222,171,72,72,'#472043');star(226,171,42,'#fff4d3')
   }else if(i===13){
    rect(0,0,S,S,css(heroColor));
    for(let j=0;j<S;j+=6)rect(j,0,2,S,'#0000290e');
    for(let j=0;j<S;j+=54)for(let k=0;k<S;k+=54){star(j+27,k+27,18,'#fff1ad23');star(j+27,k+27,6,'#ffe3b962')}
    for(let [n,width,col] of [[2,15,'#2810236c'],[15,9,css(brass)],[29,2.4,css(white)],[37,3.6,css(brass)]]){
     c.strokeStyle=col;c.lineWidth=width;c.strokeRect(n,n,S-2*n,S-2*n)
    }
    star(192,192,115,'#ffcf6154');star(192,192,64,'#fff7ce99')
   }else{
    let m=c.createLinearGradient(0,0,0,S);m.addColorStop(0,i===14?'#3761a1':'#ad486d');m.addColorStop(.63,i===14?'#feecae':'#fec281');m.addColorStop(1,'#3d8875');rect(0,0,S,S,m);
    oval(136,164,69,69,'#fff8cb');
    for(let j=0;j<6;j++)oval(j*85,351-random()*81,127,96,'#498B87');
    for(let j=0;j<6;j++)oval(j*85,389-random()*65,127,95,'#214958');
    for(let j=0;j<22;j++)star(random()*S,random()*160,3+random()*6,'#fff3c3ce');
    if(court){
      const warm='#ffe4a8',dark='#232f50',rose='#ca4059',lake='#187879',ice='#f3f9ed';
      if(h.role==='train'){
       for(let i=0;i<2;i++){rect(20,239+i*9,349,5,dark);for(let j=0;j<12;j++)rect(20+j*31,251,5,7,warm)}
       rect(24,171,96,53,rose);rect(27,138,84,40,lake);rect(18,131,98,10,dark);
       rect(141,163,180,62,dark);rect(138,100,69,108,lake);rect(126,91,91,14,rose);
       for(let x of [154,177])rect(x,113,17,36,ice);rect(267,124,28,46,dark);rect(258,120,46,14,dark);
       for(let k=0;k<3;k++)oval(263-26*k,102-19*k,16+k*7,14+k*3,'#fff2cdad');
       for(let x of [47,94,171,229,285]){oval(x,219,22,21,dark);oval(x,219,14,14,warm);oval(x,219,6,6,rose)}
       oval(326,179,11,13,ice)
      }else if(h.role==='bakery'){
       oval(192,250,131,14,warm);
       for(let i=0;i<3;i++){
        rect(80+i*19,204-51*i,224-i*38,49,['#d65348','#ed9542','#e66474'][i]);
        for(let j=0;j<10-i*2;j++)oval(93+i*19+22*j,208-i*51,14,12+(j%2)*7,ice);
        rect(80+i*19,199-i*51,224-i*38,15,ice)
       }
       oval(188,84,21,22,rose);line(188,71,202,49,dark,5);oval(214,49,15,7,lake)
      }else if(h.role==='tea'){
       oval(199,251,132,19,warm);oval(275,179,52,56,lake);oval(275,179,37,38,'#ffcc8e');
       c.fillStyle=lake;c.beginPath();c.moveTo(147,206);c.quadraticCurveTo(36,188,47,108);c.lineTo(74,105);c.quadraticCurveTo(69,152,141,136);c.fill();
       oval(177,176,89,75,lake);rect(118,104,118,11,dark);oval(177,96,59,10,lake);oval(177,83,13,12,warm);
       for(let i=0;i<6;i++){let a=tau*i/6;oval(174+21*sin(a),176+20*cos(a),12,11,ice)}oval(174,176,11,11,rose)
      }else if(h.role==='clock'){
       oval(176,173,106,99,dark);oval(176,173,96,90,warm);oval(176,173,85,81,lake);
       for(let i=0;i<12;i++)oval(176+73*cos(i*pi/6),173+69*sin(i*pi/6),4,4,ice);
       line(176,173,212,126,ice,8);line(176,173,136,151,warm,10);oval(176,173,10,10,rose);
       for(let i=0;i<5;i++)star(297+22*sin(i),72+i*34,13,warm)
      }else{
       c.strokeStyle=ice;c.lineWidth=3;c.beginPath();c.moveTo(200,198);c.bezierCurveTo(270,243,125,216,103,304);c.stroke();
       for(let [x,y,k] of [[107,144,rose],[293,144,lake],[200,63,dark],[200,236,warm]]){
        c.fillStyle=k;c.beginPath();c.moveTo(x,y);c.lineTo(200,y===144?61:144);c.lineTo(x===200?(y<100?108:293):200,y===144?236:144);c.fill()
       }
       line(107,144,293,144,ice,3);line(200,62,200,236,ice,3);star(200,144,24,ice)
      }
    }else if(air){
     c.save();c.translate(202,163);c.rotate(-.27);rect(-126,-19,212,38,'#ac2e36');rect(-127,-62,23,56,'#e34832');
     oval(85,0,31,21,'#ffd353');rect(-36,-68,61,72,'#e34938');rect(-53,2,75,73,'#ff7452');
     oval(8,-16,15,17,'#2a446a');star(-83,1,13,'#fff9d6');c.restore()
    }else{
     oval(190,231,162,17,'#47313e');rect(56,169,267,47,'#ab243d');rect(60,170,258,12,'#fc8151');rect(114,126,116,49,'#c63a33');rect(123,134,99,37,'#2f4e6c');
     for(let x of [107,265]){oval(x,215,32,32,'#262437');oval(x,215,22,22,'#fff0b0');oval(x,215,13,13,'#265363')}
     oval(313,178,14,12,'#fff7bd');star(175,197,18,'#fff0ca')
    }
   }
   for(let j=0;j<540;j++)rect(S*random(),S*random(),.84,3*random(),j%2?'#27184511':'#fffbd31a');
   c.restore()
  }
 });atlas.anisotropy=2;
 const paper=new T.MeshLambertMaterial({map:atlas});
 function sheet(x,y,z,w,d,yaw,id,horizontal=false,s0=0,s1=1,t0=0,t1=1){
  const geo=new T.PlaneGeometry(w,d),uv=geo.attributes.uv;
  for(let j=0;j<4;j++)uv.setXY(j,((id%4)+.006+.988*mix(s0,s1,uv.getX(j)))/4,1-((id>>2)+.994-.988*mix(t0,t1,uv.getY(j)))/4);
  const o=mesh(g,geo,paper,x,y,z);o.rotation.order='YXZ';o.rotation.y=yaw;if(horizontal)o.rotation.x=-pi/2;return o
 }
 yield;
 const floorMat=air?11:8;
 function floor(x0,x1,z0,z1,y,solid=true,material=floorMat){
  let x=(x0+x1)*.5,z=(z0+z1)*.5,w=x1-x0,d=z1-z0;
  if(solid)b(x,y-1,z,w,2,d,cream,true);
  sheet(x,y+.017,z,w,d,0,material,true,0,min(1,w/108),0,min(1,d/110))
 }
 function facade(x,z,a,y,id){
  const si=Math.round(sin(a)),co=Math.round(cos(a)),A=abs(si);
  const X=(u,v)=>x+u*co+v*si,Z=(u,v)=>z-u*si+v*co;
  const rect=(u,t,v,w,H,d,c,solid=false)=>b(X(u,v),y+t,Z(u,v),A?d:w,H,A?w:d,c,solid);
  const art=(u,t,v,w,h,index)=>sheet(X(u,v),y+t,Z(u,v),w,h,a,index);
  const spots=(u,t,v,w,ht,amt)=>lights.push([X(u,v),y+t,Z(u,v),w,ht,amt,[1,.62,.3],a]);
  let k=id===8?12:id,top=trim[id],wood=bell&&[0,2,5,8].includes(id),panelColor=wood?(id===5?0x614237:0xa05a37):id===5?0x345584:id===4&&!air?0x425568:cream;
  function fill(u0,u1,sill=0,ceil=50,bare=true){
   if(u1<=u0||ceil<=sill)return;
   let u=(u0+u1)/2,w=u1-u0,H=ceil-sill;
   if(bare)rect(u,(ceil+sill)/2,0,w,H,2,id===5?0x355383:bone,true);
   if(ceil>8.21){
    const lo=max(8.21,sill);
    // Aligned motif origins on both sides of every door or window, even
    // where a stretch of wallpaper is interrupted by a header.
    const edge=111;
    for(let l=u0;l<u1-.004;){
     let start=l-edge*Math.floor((l+.00001)/edge),end=min(edge-start,u1-l);
     if(end<=0)break;
     sheet(X(l+end*.5,1.042),(lo+ceil)/2+y,Z(l+end*.5,1.042),end,ceil-lo,a,k,false,start/edge,(start+end)/edge,(lo-8.21)/41.79,(ceil-8.21)/41.79);l+=end
    }
   }
   if(!sill){
    rect(u,4.24,1.06,w,8.48,.143,panelColor);rect(u,.77,1.274,w,1.54,.44,wood?0x552c24:id===5?navy:bone);
    rect(u,8.51,1.253,w,.76,.55,top);rect(u,7.88,1.172,w,.35,.32,brass);
    const n=Math.max(1,Math.round(w/7.5));
    for(let m=1;m<n;m++)rect(u0+m*w/n,4.66,1.178,.32,6.15,.14,wood?0x7d4028:id===5?0x6384a6:white)
   }
   if(ceil===50){
    if(wood){
     rect(u,44.16,1.27,w,.78,.58,top);rect(u,43.7,1.34,w,.18,.33,honey)
    }
    rect(u,48.91,1.27,w,2.18,.61,wood?dark:cream);rect(u,47.62,1.154,w,.411,.32,top)}
  }
  function door(u,secondFace=false,width=22){
   if(width===16){
    const d=width/2;
    for(let f of [-1,1]){
     if(!secondFace){
      rect(u+f*(d+.44),18,1.59,.88,36,1.59,dark,true);
      rect(u+f*(d-.075),17.94,1.35,.15,35.88,.33,oak)
     }
     rect(u+f*(d+1),18.12,1.62,1.88,36.24,.94,cream);
     rect(u+f*(d+1.72),18,2.14,.25,36,.22,top);
     rect(u+f*(d+1.13),1.58,1.7,2.07,3.16,1.21,top);
     rect(u+f*(d+1.11),36.93,1.72,2.25,2.08,1.19,top);
     orb(X(u+f*(d+1.11),2.33),y+36.93,Z(u+f*(d+1.11),2.33),.39,.39,.39,brass)
    }
    rect(u,36.33,1.53,width+.03,.67,1.68,oak);
    rect(u,37.26,1.62,width,1.16,.96,cream);
    rect(u,38.14,1.57,width+5.41,.67,1.38,top);
    rect(u,38.63,1.56,width+6.27,.32,.96,brass);
    return
   }
   for(let s of [-1,1]){
    if(!secondFace)rect(u+11.685*s,17.99,0,1.51,35.98,2.58,dark);
    rect(u+12.13*s,18.47,1.51,2,36.94,.87,cream);
    rect(u+12.61*s,18,1.97,.37,36,.24,top);
    rect(u+12.37*s,1.63,1.68,2.54,3.25,.93,top);
    rect(u+12.12*s,37.07,1.66,2.44,2.21,1.09,top);
    orb(X(u+12.12*s,2.22),y+37.07,Z(u+12.12*s,2.22),.58,.58,.58,brass)
   }
   rect(u,36.48,1.25,22.08,1.06,1.21,oak);
   rect(u,37.51,1.381,22,1.1,.86,cream);
   rect(u,38.39,1.52,28.4,.72,1.31,top);
   rect(u,39,1.27,29.32,.51,.95,brass)
  }
  function lamp(u,t){
   rect(u,t,1.62,2.05,4.8,1.19,top);
   rect(u,t-.68,2.81,.47,.43,3.34,brass);
   const x0=X(u,3.77),z0=Z(u,3.77);
   cylY(x0,y+t+1.03,z0,1.05,2.81,glass,8,1.62);
   cylY(x0,y+t-.4,z0,1.67,.34,brass,8);
   cylY(x0,y+t+2.49,z0,1.08,.26,brass,8);
   spots(u,t+1.14,4.14,10.52,13.58,.27)
  }
  function join(u0,u1,mirror,center,width){
   if(!width){fill(u0,u1,0,50,!mirror);return}
   if(width>22){
    const l=center-width/2,r=center+width/2;
    const curve=v36||sky34||h.role==='tea'||h.role==='clock'||h.role==='nursery'||h.role==='racer'&&width>40;
    const rise=curve?Math.min(8,width*.17):0,H=41.8-rise;
    fill(u0,l,0,50,!mirror);fill(r,u1,0,50,!mirror);fill(l,r,41.8,50,!mirror);
    // Twin engaged jambs and an uninterrupted cased opening. The top follows
    // an elliptical segment, including a stepped head collider above eye level.
    for(let u of [l,r]){
     if(!mirror)rect(u,H/2,0,1.09,H,3.72,dark,true);
     rect(u,H/2,1.88,2.54,H,.62,cream);
     rect(u,2.26,2.05,3.02,4.52,1.19,top);
     rect(u,H-.86,1.98,3.79,1.81,.96,top);
     for(let v of [-1,1])rect(u+v*.768,H*.525,2.235,.23,H-6,.26,honey)
    }
    const steps=curve?20:1;
    for(let j=0;j<steps;j++){
     let at=t=>curve?[center-.5*width*cos(t*pi),H+rise*sin(t*pi)]:[l+t*width,H],
      [al,yl]=at(j/steps),[ar,yr]=at((j+1)/steps),u=(al+ar)/2;
     if(curve&&!mirror){
      let y0=(yl+yr)/2;
      if(41.81-y0>.001)rect(u,(41.81+y0)/2,0,ar-al,41.81-y0,2,cream,true)
     }
     let ang=atan2(yr-yl,ar-al);
     for(let [v,d,w,t,col] of [[1.44,1.52,2.31,.22,top],[2.228,.177,.318,.85,brass]]){
       let jamb=rect(u,(yl+yr)/2+t,v,hypot(ar-al,yr-yl)+.154,w,d,col);
       if(A)jamb.rotation.x=si*ang;else jamb.rotation.z=co*ang
     }
    }
    if(curve)rect(center,42.28,2.27,2.62,3.42,.46,cream);
    return
   }
   // One collider, shared by the independently finished faces. The opening
   // in the solid includes only the passage, not the two wooden casings.
   const d=width*.5;
   fill(u0,center-d,0,50,!mirror);fill(center+d,u1,0,50,!mirror);fill(center-d,center+d,36,50,!mirror);
   door(center,mirror,width);
   if(!bell&&id===8&&wantsLamp(u0,u1))lamp(center+19,24)
  }
  function wantsLamp(u0,u1){return u1-u0>70}
  function windowAt(u0,u1,u,width=36){
   const p=width/2;
   fill(u0,u-p);fill(u+p,u1);fill(u-p,u+p,0,11);fill(u-p,u+p,39);
   // A real opening and a camera/physics stop hidden inside the glazing.
   const paneX=X(u,0),paneZ=Z(u,0);
   h.box(paneX,y+25,paneZ,A?.48:width,28,A?width:.48);
   for(let s of [-1,1]){
    rect(u+p*s,25,.34,1.27,28.1,3.52,white);
    rect(u+(p+1.12)*s,25,1.26,1.11,28.7,.84,top);
    const x=X(u+(p+.38)*s,2.71),z=Z(u+(p+.38)*s,2.71);
    for(let j=0;j<4;j++){
     let cx=u+s*(p-1.44+j*.94);
     rect(cx,26.45,2.45+.34*(j%2),1.12,29.16,.56,j%2?top:panelColor);
     rect(cx,21.21,2.88+.27*(j%2),1.06,.94,.7,brass)
    }
    orb(x,y+41.44,z,.79,.79,.79,brass)
   }
   rect(u,10.54,1,width+6,1.18,6,cream,true);
   rect(u,9.67,1.39,width+2,.65,1.49,top);
   rect(u,39.16,1.23,width+3,1.52,2.55,cream);
   rect(u,40.07,1.27,width+3.85,.62,1.71,top);
   rect(u,41.47,2.47,width+7.6,.48,.42,brass);
   rect(u,25,.73,.61,28,.84,cream);
   rect(u,26.2,.86,width,.71,.88,cream);
   rect(u,36.96,.86,width,.34,.64,cream);
   windows.push([X(u,2.42),y+38.2,Z(u,2.42),a,width-3.25,38,40]);
   sunspots.push([X(u,1.5),y,Z(u,1.5),a,width-3.25]);
   if(id===8){
    let at=X(u+7,2.56),zt=Z(u+7,2.56);
    cylY(at,y+12.38,zt,1.62,2.43,accent,10,1.17);
    cylY(at,y+13.32,zt,1.78,.56,bone);
    for(let j=0;j<7;j++){
     let xx=X(u+7+1.1*cos(j*1.91),2.78+.8*sin(j*2.12)),zz=Z(u+7+1.1*cos(j*1.91),2.78+.8*sin(j*2.12));
     orb(xx,y+14.77+j%3*.63,zz,1.13,1.75,.9,j%2?0x46925a:0x83bc43).rotation.z=.7*sin(j)
    }
   }
  }
  function frame(u,t,w,mode){
   rect(u,t,1.62,w+2.75,w*.73+2.73,1,dark);rect(u,t,2.21,w+1.72,w*.73+1.52,.25,brass);
   rect(u,t,2.43,w+.99,w*.73+.84,.25,cream);
   art(u,t,2.67,w,w*.73,mode)
  }
  return {fill,windowAt,join,lamp,frame,rect,spots,door}
 }
 // Finished quarter-sawn oak. One texture for a door, beam or a whole run of shelves.
 const stained29=!court?new T.MeshLambertMaterial({map:tex(256,512,(ctx,W,H)=>{
  const rng=seed8(90397);ctx.fillStyle='#884830';ctx.fillRect(0,0,W,H);
  for(let i=0;i<390;i++){
   let x=W*rng(),n=2+6*rng(),k=rng()*tau;
   ctx.beginPath();ctx.moveTo(x,0);for(let y=0;y<=H;y+=16)ctx.lineTo(x+n*sin(y*.011+k)+3*sin(y*.034+k),y);
   ctx.lineWidth=.25+2.08*rng();ctx.strokeStyle=i%2?'#ffbf6311':'#210e2414';ctx.stroke()
  }
  for(let i=0;i<7300;i++){ctx.fillStyle=i%2?'#4700150f':'#ffdfbb15';ctx.fillRect(W*rng(),H*rng(),.67,5*rng())}
 })}):null;
 // Both bedroom doors run toward the bath, on the inside of each bedroom.
 // Recess the gallery-side pulls and stand the track off the casing so that
 // the wider brass details clear both jambs as the doors open.
 function slide41(first,y,x,z,park,full,side){
   const panel=new T.Group();
   for(const o of g.children.slice(first)){
     panel.add(o);o.position.x-=side?x:park;o.position.y-=y;o.position.z-=side?park:z
   }
   const leaf=batch(panel);live.add(leaf);
   const axis=side?'z':'x',start=side?z:x,
      extent=(full+abs(start-park)),depth=1.28,
      edgeBox=h.box(side?x:(start+park)/2,y+18,side?(start+park)/2:z,side?depth:extent,35.74,side?extent:depth);
   edgeBox.door39=true;
   const place=u=>{
     const m=mix(start,park,u);
     leaf.position.set(side?x:m,y,side?m:z);
     edgeBox[axis]=m+6000;
     edgeBox[axis+1]=edgeBox.box.min[axis]=m+6000-full/2;
     edgeBox[axis+2]=edgeBox.box.max[axis]=m+6000+full/2
   };
   place(1);
   (h.slides39??=[]).push({x,y,z,park,full,axis,start,side,place,leaf,edgeBox,u:1,motion:0,hold:0,snd:-1})
 }
 function roomDoor30(s,f,y,id,span){
  const paired=id===4;
  for(let hand of paired?[1,-1]:[air||id===6?-1:1]){
   const axis=41.4, offset=1.06, angleZ=f*hand, pin=61*f-angleZ*span/2;
   const X=v=>s*(axis+offset+v),Z=t=>pin-angleZ*t;
   const panel=(t,a,v,w,H,d,k,solid=false)=>b(X(v),y+a,Z(t),d,H,w,k,solid);
   const size=span/(paired?2:1),mid=size*.5,stile=paired?.86:1.2,wood=stained29,
    paint=air?(id===3?0x224568:0x418eab):id===0?0x2c695c:id===5?0x2b4755:id===4?0x772e28:id===6?0x984633:0x814e35;
   b(X(0),y+37.54,53*f,1.51,1.26,34.6,wood);
   b(X(.42),y+37.59,53*f,.83,.41,34.52,brass);
   const first=g.children.length;
   panel(mid,17.96,0,size+.19,35.52,.76,wood);
   for(let v of [-1,1]){
    for(let t of [.15+stile/2,size-.15-stile/2])panel(t,17.96,v*.394,stile,35.47,.082,wood);
    for(let [a,h] of [[1.67,2.91],[15.64,2.27],[34.67,2.06]])panel(mid,a,v*.397,size-.32-2*stile,h,.091,wood)
   }
   const glass=id===0||id===5||paired||air&&id===3;
   for(let [a,H,n] of [[8.79,11.21,paired?1:2],[25.2,16.72,paired?1:glass?3:2]]){
    const w=(size-2*stile-.36)/n,glazed=glass&&a>20;
    for(let j=0;j<n;j++){
     let u=.18+stile+(j+.5)*w;
     panel(u,a,-.418,w-.19,H,.069,dark);
     panel(u,a,-.472,w-.62,H-.44,.051,paint);
     panel(u,a,-.528,w-1.03,H-.92,.048,glazed?0xf5d5a4:wood);
     if(glazed){
       for(let s of [-1,1])panel(u,a+s*5.64,-.593,w-.92,.23,.073,dark);
       b(X(-.62),y+a,Z(u),.103,1.51,1.51,brass).rotation.x=pi/4;
       b(X(-.69),y+a,Z(u),.061,.94,.94,paint).rotation.x=pi/4
     }
     panel(u,a,.417,w-.19,H,.085,dark);
     panel(u,a,.476,w-.62,H-.44,.067,paint);
     panel(u,a,.531,w-1.03,H-.92,.064,glazed?(id===0?0xf3c786:id===5?0x91baac:0xf5d5a4):wood);
     if(glazed){
      for(let sign of [-1,1])panel(u,a+sign*5.64,.596,w-.92,.23,.08,dark);
      b(X(.62),y+a,Z(u),.12,1.51,1.51,brass).rotation.x=pi/4;
      b(X(.69),y+a,Z(u),.07,.94,.94,paint).rotation.x=pi/4
     }
    }
   }
   for(let t of [2,14]){
      panel(t,36.28,0,.71,1.95,.41,bronze);
      cylY(X(.92),y+37.5,Z(t),.58,.39,brass,12).rotation.z=pi/2
   }
   // Shallow recessed pull against the jamb. Knob on the room side.
   let latch=size-1.36;
   for(let v of [-1,1]){
    panel(latch,16.08,v*.552,1.28,3.93,.176,bronze);
    panel(latch,16.09,v*.676,1.09,3.74,.104,brass);
    panel(latch,15.29,v*.756,.19,.74,.076,dark);
    orb(X(v*.793),y+15.49,Z(latch),.094,.24,.24,black);
    if(v<0){panel(latch,17,-.759,.47,1.49,.08,dark);continue}
    panel(latch,16.89,v*.89,.32,.35,.45,bronze);
    orb(X(v*1.21),y+16.89,Z(latch),.45,.54,.54,brass)
   }
   // A brass ticket lozenge repeats the crescent and star on June's playbill.
   for(let v of [-1,1]){
     const h0=15.64;
     b(X(v*.501),y+h0,Z(mid),.142,2.51,2.51,bronze).rotation.x=pi/4;
     b(X(v*.594),y+h0,Z(mid),.13,2.08,2.08,brass).rotation.x=pi/4;
     b(X(v*.673),y+h0,Z(mid),.102,1.79,1.79,paint).rotation.x=pi/4;
     if(f<0){
       cylY(X(v*.748),y+h0,Z(mid),.761,.113,brass,18).rotation.z=pi/2;
       cylY(X(v*.803),y+h0+.143,Z(mid+v*.19),.622,.081,paint,18).rotation.z=pi/2
     }else{
       for(let d of [-1,1])b(X(v*(d>0?.778:.749)),y+h0,Z(mid),.087,.61,1.36,brass).rotation.x=d*pi/3;
       b(X(v*.825),y+h0,Z(mid),.072,.62,1.33,brass)
     }
   }
   slide41(first,y,X(0),61*f,Z(mid),16.19,true)
  }
 }
 const lift30=scale30.cm(scale30.rail)-12.35;
 function rail(x0,z0,x1,z1,y=52){
  const cross=z0===z1,L=abs(x1-x0)+abs(z1-z0),x=(x0+x1)*.5,z=(z0+z1)*.5;
  const W=cross?L:1.42,D=cross?1.42:L;
  h.box(x,y+6.17+lift30/2,z,W+(cross?.92:0),12.34+lift30,D+(cross?0:.92));
  for(let [a,w,t,c] of [[.71,1.31,1.49,heroColor],[1.55,.33,1.57,brass],[10.51+lift30,.42,1.32,brass],[11.59+lift30,1.52,1.57,dark]]){
   b(x,y+a,z,cross?L:t,w,cross?t:L,c)
  }
  const N=max(1,Math.ceil(L/2.86));
  for(let i=1;i<N;i++){
   const a=mix(x0,x1,i/N),d=mix(z0,z1,i/N),wide=i%6===0;
   let t=wide?1.23:.66;
   b(a,y+6.1+lift30/2,d,t,9.02+lift30,t,wide?dark:heroColor);
   if(wide||i%2===1)b(a,y+6.17+lift30/2,d,t+.25,wide?1.41:.78,t+.25,brass)
  }
 }
 const posts=new Set();
 function post(x,y,z){
  let k=x+','+y+','+z;if(posts.has(k))return;posts.add(k);
  b(x,y+6.32+lift30/2,z,1.84,12.64+lift30,1.84,heroColor,true);
  b(x,y+1.53,z,2.02,3.06,2.02,dark);
  for(let k of [3.16,10.51+lift30])b(x,y+k,z,1.98,.46,1.98,brass);
  b(x,y+12.41+lift30,z,2.35,.84,2.35,dark);
  cylY(x,y+13.3+lift30,z,.83,.89,brass,9,1.09);orb(x,y+14.39+lift30,z,1.23,1.29,1.23,glass)
 }
 function flight(x,base,z,direction,width,len,rise,count){
  const z1=z+len*direction,run=width*.62;
  const f=h.stair(x,base,z,0,direction,width,len,rise,count,run,.121);
  const step=len/count,dy=rise/count,H=12.37+lift30;
  const incline=(dx,offset,w,t,c)=>{
   let o=b(x+dx,base+rise*.5+offset,(z+z1)/2,w,t,hypot(rise,len),c);o.rotation.x=-direction*atan2(rise,len)
  };
  incline(0,-2.26,width,.96,dark);
  incline(0,.048,run,.119,heroColor);
  for(let s of [-1,1]){
   let dx=s*width*.5;
   for(let [v,k] of [[.44,.18],[.92,.34]])incline(s*(run/2-v),.153,k,.056,brass);
   incline(dx,-.94,1.41,3.35,dark);incline(dx,1.04,1.38,.38,brass);
   incline(dx,11.62+lift30,1.64,1.31,dark);incline(dx,10.66+lift30,1.44,.32,brass);
   post(x+dx,base,z);post(x+dx,base+rise,z1)
  }
  for(let i=0;i<count;i++){
   let u=z+direction*step*(i+.5),y=base+dy*i;
   b(x,y-.13,u,width,.26,step,honey);
   b(x,y+.5*dy-.13,u+direction*(step/2-.145),width-.19,dy,.29,bone);
   b(x,y-.34,u-direction*(step/2-.22),width-.26,.26,.44,oak);
   const tread=h.box(x,y-.98,u,width,1.96,step);
   if(tread)tread.flight10=f;
   for(let s of [-1,1]){
    let xx=x+s*width*.5;
    h.box(xx,y+(dy+H-2.4)*.5,u,1.42,H+dy+2.4,step+.042);
    if(count<=18){
     // Paired spindles per tread follow the same pitch as their rail.
     for(let q of [-.25,.25]){
      b(xx,y+dy*(.5+q)+5.83+lift30/2,u+q*direction*step,.61,10.46+lift30,.61,heroColor);
      b(xx,y+dy*(.5+q)+6.27+lift30/2,u+q*direction*step,.86,.84,.86,brass)
     }
     continue
    }
    b(xx,y+dy*.5+5.83+lift30/2,u,.68,10.46+lift30,.68,heroColor);
    b(xx,y+dy*.5+6.27+lift30/2,u,.94,.89,.94,brass);
    if(!(i%5))b(xx,y+dy*.5+4.39,u,.85,5.18,.85,honey)
   }
  }
 }
// No. 28. A through-house music hall, copper oriel, fly gallery and attic.
// Cuts in each slab are the exact stair runs and the two overhead voids.
 const S=[-1,1],teal=0x205963,copper=0xc46a47,plum=0x4f203a,ink=0x291d35,verd=0x32746b;
 const slot=(x0,x1,z0,z1,y,tile=8)=>floor(x0,x1,z0,z1,y,true,tile);
 function story(y,x0,x1,z0,z1,holes,tile){
   // Equal edges give a continuous collision skin. No two finish layers share area.
   const edges=[...new Set([z0,z1,...holes.flatMap(p=>p.slice(2))])].sort((a,b)=>a-b);
   for(let i=0;i<edges.length-1;i++){
     const a=edges[i],w=edges[i+1];let l=x0;
     for(const [x,X,z,Z] of holes.filter(h=>h[2]<=a&&h[3]>=w).sort((a,b)=>a[0]-b[0])){
       if(x>l)slot(l,x,a,w,y,tile);l=X
     }
     if(l<x1)slot(l,x1,a,w,y,tile)
   }
 }
 function edge(x,z,X,Z,y=52){
   rail(x,z,X,Z,y);post(x,y,z);post(X,y,Z);
   const long=x!==X;
   b((x+X)/2,y-1.26,(z+Z)/2,long?abs(x-X):1.83,2.59,long?1.83:abs(z-Z),plum);
   b((x+X)/2,y-2.29,(z+Z)/2,long?abs(x-X):1.93,.28,long?1.93:abs(z-Z),brass)
 }
 function cross(x,X,z,y,l,r,center,width){
    facade(0,z,0,y,l).join(x,X,false,center,width);
    facade(0,z,pi,y,r).join(-X,-x,true,-center,width)
 }
 function along(x,z,Z,y,l,r,center,width){
    facade(x,0,pi/2,y,l).join(-Z,-z,false,-center,width);
    facade(x,0,-pi/2,y,r).join(z,Z,true,center,width)
 }
 function stub(x,z,X,Z,y,H=48.6,k=dark){
   const len=hypot(X-x,Z-z),a=atan2(z-Z,X-x);
   for(const [a0,dh,w,C] of [[H*.5,H,1.27,k],[1.6,3.2,1.55,oak],[6.14,.57,1.58,brass],[H-.94,1.85,1.76,plum]]){
     b((X+x)/2,y+a0,(z+Z)/2,len,dh,w,C).rotation.y=a
   }
   const n=Math.ceil(len/1.25);
   for(let j=0;j<n;j++)h.box(mix(x,X,(j+.5)/n),y+H/2,mix(z,Z,(j+.5)/n),1.87,H,1.87)
 }
 function jamb(x,y,z,height=50){
   b(x,y+height*.5,z,2.76,height,2.78,teal,true);
   for(let [h0,w,H,C] of [[2,3.85,4,dark],[4.31,3.64,.58,brass],[height-3,3.62,1.47,brass],[height-1.11,4.12,2.2,dark]])b(x,y+h0,z,w,H,w,C);
   for(let a of S)b(x+a*.74,y+height*.5,z, .16,height-10,2.89,brass)
 }
 function doorBack(x){
   const wall=facade(0,-125,0,0,8);
   wall.join(-39,39,false,x,18);
   wall.rect(x,17.94,0,17.99,35.95,1.58,teal,true);
   for(let d of S){
     wall.rect(x+d*3.95,8.19,.93,6.83,12.4,.46,verd);
     wall.rect(x+d*3.95,8.19,1.21,6.12,11.63,.23,teal);
     for(let y of [21.6,29.46])wall.rect(x+d*3.83,y,.96,7.1,7.12,.3,glass);
   }
   wall.rect(x+6.55,16.3,1.17,1.84,4.4,.49,bronze);
   orb(x+6.55,16.89,-123.12,.77,.78,.93,brass);
   sheet(x,.091,-116,22,10,0,13,true)
 }
 // The apron projects beyond the old facade. Interior corners close on two
 // 45 degree facets, leaving a real lookout on both storeys.
 for(let y of [0,52]){
   const a=-96;
   slot(-116,-76,125,135,y,9);
   for(let i=0;i<10;i++)slot(a-20+i,a+20-i,135+i,136+i,y,9);
   if(y)b(a,y+51,135.24,40,2,20.48,cream,true);
   // Four narrow glazed screens, with slatted shutters and fluted stiles.
   for(let d of S){
     const x=a+20*d;
     b(x,y+25,130,1.82,50,10,plum,true);
     stub(x,135,a+10*d,145,y,50,teal);
     jamb(x,y,125);jamb(x,y,135);jamb(a+10*d,y,145);
     const A=d*pi/4;
     for(let j=-3;j<=3;j++){
       const u=a+14*d,z=139.13;
       b(u,y+25+3.17*j,z,11.47,3.09,1.22,j===-2?glass:plum).rotation.y=A
     }
     for(let Y of [13,37])b(a+14*d,y+Y,139.14,11.89,.73,1.7,brass).rotation.y=A;
   }
   b(a,y+25,145,20,50,1.52,teal,true);
   b(a,y+25,144,17,27,.69,ink);
   for(let j=-4;j<=4;j++)b(a,y+25+2.61*j,143.45,15.79,2.48,.57,j===-2?glass:plum).rotation.x=.18;
   for(let Y of [12.59,37.25])b(a,y+Y,143.12,18.41,.62,1.38,brass);
   b(a,y+11.42,142.69,18.71,.92,2.63,cream,true);
   for(let k of S)b(a+8.63*k,y+25,143.36,1.07,25,1.23,oak);
   yield
 }
 // One uninterrupted floor connects the kitchen, fireside and front of house.
 b(0,-1,0,302,2,252,honey,true);
 for(const [x,X,z,Z,i] of [[-150,-39,-125,-13,10],[-150,-39,-13,13,8],[-150,-39,13,125,9],[-39,33,-125,-70,10],[-39,33,-70,125,8],[33,150,-125,-13,10],[33,150,-13,125,8]])floor(x,X,z,Z,0,false,i);
 sheet(0,.061,87,20,64,0,13,true);
 story(52,-150,150,-125,125,[[-150,-84,-125,-31],[-114,-30,-11,9],[-150,-66,35,103]],9);
 // Centre of the loft stair is +2. Approach it from the shallow music landing.
 story(104,-150,24,9,125,[[-8,12,9,93]],8);
 b(87.5,103,0,127,2,250,cream,true);
 b(-63,103,-58,174,2,134,cream,true);
 b(-63,155,67,174,2,116,0x54334b,true);
 for(let [x,z,w,d] of [[-116.75,-125,66.47,1.93],[-150,-78,1.92,94.09],[-150,69,1.92,67.99],[-76,129.9,1.68,9.8],[-116,129.9,1.68,9.8]])b(x,51,z,w,2.03,d,plum);
 // Opening frames.
 edge(-84,-125,-84,-31);edge(-149,-31,-84,-31);
 edge(-114,-11,-30,-11);edge(-114,9,-30,9);edge(-30,-11,-30,9);
 edge(-149,35,-66,35);edge(-149,103,-66,103);edge(-66,35,-66,103);
 edge(-8,9,-8,93,104);edge(12,9,12,93,104);
 b(2,102.75,9,20,2.49,1.91,plum);
 yield;
 for(let y of [0,52]){
   const left=id=>facade(-150,0,pi/2,y,id),right=id=>facade(150,0,-pi/2,y,id);
   left(y?6:2).fill(-125,-13);left(8).fill(-13,13);
   left(0).windowAt(13,125,68,34);
   right(y?5:1).windowAt(-125,-13,-70,32);
   if(!y)right(8).fill(-13,13);
   else{
     floor(150,169,-13,13,52,true,10);
     b(159.5,103,0,19,2,26,cream,true);
     facade(169,0,-pi/2,52,0).fill(-13,13);
     facade(0,-13,0,52,0).fill(150,169);
     facade(0,13,pi,52,0).fill(-169,-150)
   }
   right(y?7:3).windowAt(13,125,64,31);
   facade(0,-125,0,y,0).windowAt(-150,-39,-95,31);
   facade(0,-125,0,y,y?5:1).windowAt(39,150,95,32);
   if(y)facade(0,-125,0,y,8).windowAt(-39,39,0,31);else doorBack(-27);
   const front=facade(0,125,pi,y,8);
   front.fill(116,150);front.fill(40,76);
   if(y)front.fill(-40,40);
   else{front.fill(-40,-11);front.fill(11,40);front.fill(-11,11,36)}
   facade(0,125,pi,y,y?7:3).windowAt(-150,-40,-94,25);
   if(y===0){
     front.door(0);threshold43(h,true,0,0,124.5,36);
     for(const d of S)front.lamp(d*17.6,25);
     h.box(0,18,122.76,20,36,1.86);
   }
   yield
 }
 // The rain room stands open above the high end of the staircase.
 cross(-149,-38,-13,0,8,0,-94,0);
 along(-39,-125,-14,0,8,0,-55,26);
 // Rear service entrance and laundry. The lift is in the south-east corner.
 cross(-39,33,-70,0,8,8,-19,26);
 along(33,-125,-70,0,1,8,-90,24);
 // Free-standing chimney and pantry. Walk all around the west end of it.
 cross(99,149,13,0,3,3,0,0);
 cross(99,149,-13,0,1,1,0,0);
 // The last bay has its own window bench, shutters above the settle.
 // The plaster fireplace is open to the stair hall and the dining table.
 along(-37,12,124,0,8,2,67,62);
 // Upper sleeping wing with framed doors, bath beyond the linen press.
 for(let f of S){
   along(39,f>0?13:-124,f>0?124:-13,52,f>0?7:5,8,f*61,16);
   roomDoor30(1,f,52,f>0?7:5,16);
   cross(39,149,f*13,52,f>0?7:8,f>0?8:5,0,0)
 }
 yield;
 // Open stair, running across the building. Both glazed sides of the bridge
 // land on the narrow catwalk at the west wall.
 const stairs=h.stair(-30,0,-1,-1,0,20,84,52,18,12.8,.095);
 for(let i=0;i<18;i++){
   const x=-30-(i+.5)*84/18,y=i*52/18;
   b(x,y-.17,-1,84/18,.34,20,oak);b(x-2.15,y+1.28,-1,.36,2.9,19.78,bone);
   b(x+2.1,y-.44,-1,.46,.18,19.92,brass);
   h.box(x,y-.93,-1,84/18,1.86,20).flight10=stairs;
   for(let d of S){
      h.box(x,y+8.6,-1+d*10,4.69,20,1.31);
      for(let k of [-1,1]){
        b(x+k*1.165,y+9.16-k*.716,-1+d*10,.69,16.03,.69,teal);
        b(x+k*1.165,y+9.62-k*.716,-1+d*10,.93,1.19,.93,brass)
      }
   }
 }
 for(let d of S){
   for(let [y,k,w,co] of [[-2.1,2.7,1.33,dark],[16.39,1.13,1.47,plum],[15.58,.34,1.36,brass]]){
     b(-72,26+y,-1+d*10,hypot(52,84),k,w,co).rotation.z=-atan2(52,84)
   }
   post(-30,0,-1+10*d);post(-114,52,-1+10*d)
 }
 b(-72,26.04,-1,hypot(52,84),.18,12.77,heroColor).rotation.z=-atan2(52,84);
 for(let d of S)b(-72,26.16,-1+d*5.83,hypot(52,84),.16,.32,brass).rotation.z=-atan2(52,84);
 flight(2,52,9,1,20,84,52,18);
 b(2,49.27,9.49,24,1.68,3.71,plum);
 b(2,48.24,9.49,24.13,.39,3.89,brass);
 for(let i=-3;i<=3;i++){
    b(2+i*3.21,47.92,9.49,2.05,.37,2.4,dark);
    orb(2+i*3.21,47.71,9.49,.61,.32,.61,glass)
 }
 yield;
 // The gables. A north light over the copy stand, tall dormers at the front
 // and two king-post trusses along the roof ridge.
 facade(-150,0,pi/2,104,4).windowAt(-125,-9,-71,26);
 facade(24,0,-pi/2,104,4).windowAt(9,125,72,22);
 facade(0,9,0,104,4).windowAt(-150,24,-102,34);
 facade(0,125,pi,104,4).windowAt(-24,150,96,28);
 along(-39,10,124,104,8,4,94,27);
 for(let [x,x2] of [[-149,-40],[-38,23]]){
   const w=(x2-x)/2,m=(x2+x)/2;
   for(let d of S){
     const wid=hypot(w,11.9),angle=atan2(11.9,w);
     b(m+d*w*.5,148,67,wid,1.14,114,0x96583d).rotation.z=-angle*d;
     for(let z of [21,65,112]){
       b(m+d*w*.5,146, z,wid,1.76,1.94,dark).rotation.z=-angle*d;
       b(m+d*w*.5,144.83,z,wid,.43,2.01,brass).rotation.z=-angle*d;
       if(d>0)b(m,148.27,z,1.92,8.35,1.92,teal)
     }
   }
   b(m,152.17,67,2.64,2.31,114,plum)
 }
 lights.push([0,39,66,32,28,.43,[1,.54,.25]]);
 // Lighting on the two landings.
 for(let [x,y,z] of [[-127,52,1],[-60,52,-65],[31,0,14],[75,0,-29],[32,52,95],[-94,0,-32],[-23,0,-102]]){
   cylY(x,y+46,z,.15,8,bronze);cylY(x,y+42.1,z,2.86,1.16,teal,16,1.71);
   orb(x,y+40.61,z,2.34,2.1,2.34,glass);lights.push([x,y+40,z,18,14,.27,[1,.6,.26]])
 }
 // Through the glazing are several layers of a model neighbourhood with real
 // depth. Grass, road, trees, fences and roofs share the shell's local frame.
 const dome=mesh(live,new T.SphereGeometry(350,36,18),skyMat25(night)),origin=h.world(0,0,0);
 dome.renderOrder=11;dome.frustumCulled=false;
 h.tick(()=>{dome.material.uniforms.dusk.value=+night;dome.position.copy(camera.position).sub(origin)});
 b(0,-3,0,880,4,860,0x98c153);
 const farLeaf=[0x88bb4c,0x52a04e,0x3a8a51,0x62a476],facades=court?[0xec86a6,0xf0ba56,0x9dd5c5,0xe89886]:[0xe5a15d,0x8bbcb0,0xbfe1d3,0xedc987];
 for(let wall=0;wall<4;wall++){
  if(!h.court&&wall===0)continue;
  const a=pi*.5*wall,si=Math.round(sin(a)),co=Math.round(cos(a)),D=wall%2?150:125;
  let xt=(u,d)=>co*u-si*(D+d),zt=(u,d)=>-si*u-co*(D+d);
  const panel=(u,y,d,w,ht,t,c)=>b(xt(u,d),y,zt(u,d),si?t:w,ht,si?w:t,c);
  let grove=[];
  const gate43=wall===2;
  for(const sign of gate43?[-1,1]:[0]){
    panel(sign*106,7.5,33,sign?140:352,17,1,0xd98f55);
    panel(sign*106,15.86,33,sign?140:352,1.06,1.24,0xffcd89);
  }
  for(let j=-8;j<=8;j++)if(!gate43||abs(j)>1)panel(j*22,8.55,33,1.41,18,1.54,0xe9ad72);
  if(wall===2){
   panel(0,-.55,105,480,1,47,0x697587);panel(0,-.27,75,475,.86,13,bone);
   for(let j=-9;j<=9;j++)panel(18*j,.019,105,9,.14,.91,white)
  }
  for(let j=-2;j<=2;j++){
   const u=j*111+14,s=.73+.25*random(),v=wall*211+j,x=xt(u-43,72),z=zt(u-43,72);
   grove.push([x,z,s,.87+.32*random()]);
   for(let f=0;f<3;f++){
     const dx=gate43&&j===0?(f===0?43:-38-f*7):u-14+f*11;
     orb(xt(dx,45),9+random()*7,zt(dx,45),13,10+random()*11,13,farLeaf[(f+wall)%4])
   }
   let clev=60+25*random(),d=189+random()*18;
   panel(u,clev/2,d,91,clev,76,facades[(j+wall+2)%4]);
   for(let k of [-1,1]){
    let roof=panel(u+24*k,clev+9,d,57,3.1,83,air?0x775874:0x865041);
    if(si)roof.rotation.x=-k*si*.42;else roof.rotation.z=-k*co*.42;
    for(let m of [.25,.7]){
     panel(u+k*23,clev*m,d-38.6,21,19,1.6,white);
     const pane=panel(u+k*23,clev*m,d-39.56,18,16,.51,0x6591b0);
     if((j*2+k+wall+(m>.5?2:0))%3===0)pane46(g,pane,29);
     panel(u+k*23,clev*m,d-39.86,.87,16,.53,cream);
     panel(u+k*23,clev*m,d-39.86,18,.87,.62,cream)
    }
   }
   panel(u+22,clev+14,d,8,27,9,0xc05f4b)
  }
  forest25.skyline(live,grove);
  yield
 }

 h.pieces36=pieces36(h);yield* finishVelvet37(h);yield* bath36(h);
 dayRoom25(live,windows,lights)
}
function* finishVelvet37(h){
 const {D,B,R,U,J,G,W,A,P,Mint,M,Y,F,S,b,c,e,rod,shade,show,glow,art,frame,ticket,table,tin,reel}=h.pieces36;
 const {action}=h;
 // The copper-windowed tower has a dark reading corner at street level.
 for(let j=-2;j<=2;j++){
    const z=139.46-.43*j*j;
    b(-96+5.56*j,3.3,z,5.55,6.6,6.74,J,true,.22);
    b(-96+5.56*j,7.04,z,5.51,.96,6.76,j%2?R:U,true,.27);
    b(-96+5.56*j,10.26,z+2.62,5.45,5.38,1.26,R,false,.62)
 }
 for(let j=0;j<3;j++){
   b(-99+.63*j,7.82+j*.56,138.51,5.61,.54,4.39,[D,Mint,J][j],true,.12);
   art(j,-99+.63*j,8.12+j*.56,138.51,5.33,4.01,pi/2,true);
 }
 for(let j=0;j<2;j++)b(-105,1.45+j*1.56,128+4*j,9,2.92+j*3.12,4.12,M,true,.24);
 action(-97,8.9,138,'Lift the corner',()=>h.say('In the margin','“She gives the best seat to whoever sweeps up.” A little brush is sketched beside a creature with wings. There’s another book just above you.'),4.97);
 // Washhouse beside the deep back porch. Two 60 cm front loaders, a deep
 // china sink and soap flakes. The old pulley runs all the way to the landing.
 for(let i=0;i<2;i++){
   const x=-4+10.77*i;
   b(x,7.34,-118.51,10.48,14.69,10.5,W,true,.56);
   b(x,12.78,-113.04,9.93,2.53,.54,J,false,.28);
   for(let k=0;k<3;k++)e(x-3.07+k*1.43,12.8,-112.72,.38,.41,.17,k?Y:P);
   for(const [z,r,col] of [[-112.78,1.01,D],[-112.57,.81,W]])c(x+2.98,12.85,z,r,.35,col).rotation.x=pi/2;
   c(x,6.29,-113.07,4.18,.61,Mint).rotation.x=pi/2;
   ring(h.g,x,6.29,-112.65,3.61,.466,M);
   e(x,6.29,-112.64,3.47,3.47,.39,B);
   const p=group(h.live,x,6.29,-112.26);
   for(let k=0;k<5;k++){
     let u=pi+k*.56+.42;
     e(1.84*cos(u),1.81*sin(u),.04*k,1.12,.86,.24,[R,W,Y,Mint,P][k],p)
   }
   e(x-1.66,8.07,-112.18,.44,.89,.093,F).rotation.z=-.58;
   let began=-22;
   h.tick((dt,t)=>{if(t-began<6)p.rotation.z=12.56637*(1-cos((t-began)*pi/6))});
   h.action(x,2.31,-110.24,i?'Tumble the socks':'Start the wash',()=>{
      began=time;sfx('shop.winder');glow(x,6,-111,7,Mint);h.toast(i?'One red sock':'Spin cycle',i?'So that’s why her gloves are pink.':'A button taps on the glass.')
   },4.83)
 }
 b(1.35,15.41,-118.25,21.81,1.18,11.08,M,true,.26);
 b(1.35,26.24,-121.05,21.74,1.07,4.32,J,true,.21);
 for(let j=0;j<6;j++){
   const X=-7+3.31*j;
   c(X,28.98,-120.9,1.21,4.47,[J,Mint,P,Y,R,W][j]);
   c(X,31.6,-120.9,.68,.81,D);
   b(X,28.98,-119.71,1.26,1.45,.12,W)
 }
 for(let j=0;j<3;j++)b(-3,16.61+j*1.18,-117.61,8.67,1.2,5.76,j===1?P:W,true,.44);
 // Drying rack on the short side wall, tucked behind the back door swing.
 b(10,31.4,-71.86,32,2.18,1.86,D);
 for(let i=0;i<4;i++){
   const x=-.5+7*i;
   rod([x,31.39,-72],[x,31.39,-75],.23,G);
   for(let j=0;j<5;j++)b(x-2+j,23.16,-74.51+.23*cos(j*2),1.06,15.1,.48,[P,J,W,Mint][i]);
   b(x,16.5,-75.03,5.01,.39,.16,G);
 }
 // The freestanding chimney has a generous, open-ended recess for the logs.
 b(124,.81,0,47,1.55,22.76,D,true);
 for(let i=0;i<2;i++)b(123,15.36,i?11.22:-11.22,46,30.3,1.54,M,true);
 for(let j=0;j<4;j++)for(let k=0;k<3;k++){
   const z=-6.75+j*4.51,y=3.84+k*4.23;
   c(116,y,z,2.11,28,M).rotation.z=pi/2;
   c(101.89,y,z,1.78,.31,Y).rotation.z=pi/2;
   c(101.68,y,z,.82,.32,D).rotation.z=pi/2
 }
 h.box(116,7.97,0,28.47,13,17.75);
 b(124,32.47,0,48,35.05,22.05,D,true);
 // Women in the projection booth used these keys to signal a cut. The
 // console overlooks the actual thunder machine, a floor below the rail.
 b(-52,62.36,-105,39,20.71,11,J,true,.56);
 b(-52,73.12,-105,40.31,1.24,11.52,D,true,.21);
 for(let i=0;i<19;i++){
    const x=-68.21+1.8*i,H=8.13+11*abs(cos(.32*i));
    c(x,73.74+H*.5,-107,.77,H,Y);c(x,73.82+H,-107,.84,.61,G);
    b(x,76.31,-106.28,1.08,.83,.21,D)
 }
 b(-52,64.41,-97.25,38.2,1.38,5.07,D,true);
 for(let j=0;j<25;j++){
   let x=-69.28+1.44*j;
   b(x,65.39,-97.01,1.39,.57,4.23,W);
   if(![2,6].includes(j%7)&&j<24)b(x+.72,65.89,-97.91,.68,.53,2.38,B)
 }
 table(-52,52,-86,21,8,7.44,M);
 b(-52,60.09,-86,21.33,1.51,8.29,U,true,.44);
 for(let j=0;j<3;j++)b(-64,53.03+j*.99,-80.63,7.3,2.03+j*1.92,4.51,j===2?J:D,true,.46);
 for(let j=0;j<8;j++)b(-65+j*3.33,52.92,-96,2.1,.87,5.41,M,true,.19);
 h.action(-54,53,-94,'Read the pedals',()=>h.say('The house organ','June scratched the cues on the wood. “Drum for rain. Sheet for thunder. Leave room at the end for one more bow.” Below you, a tiny pair of boots taps back.'),5);
 // A brass crescent in the front door's fanlight. Match the one on the lane.
 for(let [z,r,k] of [[123.57,16.2,D],[123.13,15.43,G],[122.84,14.73,B]])c(0,76,z,r,.5,k).rotation.x=pi/2;
 for(let j=0;j<8;j++){
    let a=tau*j/8,u=sin(a),v=cos(a);
    for(let [z,r,k] of [[122.45,3.67,G],[122.16,3.34,j%2?flat(0xffae60):flat(0x67dbcc)]])c(u*9.16,76+9.16*v,z,r,.41,k).rotation.x=pi/2
 }
 c(0,76,122.16,5.08,.41,F).rotation.x=pi/2;c(1.29,77.11,121.84,4.19,.32,B).rotation.x=pi/2;
 // Curved theatre foyer. The four heavy piers carry a segmented drum above
// the centre of the carpet. The aisle, the stairs and the train stay clear.
{
 const X=0,Z=66,N=32;
 const around=(r,j)=>[X+r*cos(tau*j/N),Z+r*sin(tau*j/N)];
 for(let j=0;j<N;j++){
   let a=(j+.5)*tau/N;
   for(let [r,y,H,w,k] of [[31.4,47.84,4.28,2.23,D],[31.4,45.52,.58,2.53,G],[31.4,44.88,.74,2.62,U],[28.96,49.15,1.44,2.87,J]]){
      let [x,z]=around(r,j+.5);
      b(x,y,z,2*r*Math.sin(pi/N)+.032,H,w,k).rotation.y=-a-pi/2
   }
   let [x,z]=around(31.33,j);
   e(x,44.43,z,.68,.84,.68,j%4===0?A:F);
 }
 for(let j of [4,12,20,28]){
   let [x,z]=around(31.4,j);
   for(let [y,r,l,k,r2] of [[2,2.22,4,D],[4.44,2.31,.86,G],[5.28,1.91,.85,D],[24.75,1.63,38.15,J,1.63],[41.27,1.71,.48,G],[42.89,2.11,2.39,U,1.63],[44.33,2.48,.72,G]]){
     c(x,y,z,r,l,k,r2||r)
   }
   h.box(x,22,z,3.42,44,3.42);shade(x,0,z,8,8);
   for(let t=0;t<8;t++)c(x+1.67*cos(t*pi/4),23.5,z+1.67*sin(t*pi/4),.119,35.46,Y)
 }
 // Painted plaster rose and opaline pendant.
 for(let [y,r,l,k] of [[49.61,16,.62,U],[49.23,13,.29,G],[48.97,12,.33,D],[48.36,5.76,1.02,J],[47.64,3.11,.62,G],[44.37,.34,6.15,D],[41.26,5.21,.7,G],[40.54,5.56,.79,J],[39.91,5.32,.45,G],[36.34,1.41,.46,G]])c(X,y,Z,r,l,k);
 e(X,39.89,Z,5.14,3.51,5.14,F);
 for(let j=0;j<16;j++){
    let a=tau*j/16;
    e(8.62*cos(a),48.73,Z+8.62*sin(a),2.6,.32,1.17,j%2?Y:Mint).rotation.y=-a
 }
 // A twin line of brass tacks curves from the theatre toward the hearth.
 for(let j=0;j<48;j++){
   if(j%24>=10&&j%24<=14)continue;
   let [x,z]=around(26,j*32/48);
   c(x,.086,z,.46,.064,G)
 }
 // The entrance to the family rooms folds around two angled cheeks, with
 // a curtain hung between the piers. Both sides show stitched velvet panels.
 for(let d of S){
   const x=35.6,z=66+35*d;
   const a=d*.61,q=group(h.g,x,0,z);q.rotation.y=a;
   for(let [y,H,w,col] of [[24.9,49.78,2,D],[2,4.01,2.41,M],[5.03,1.1,2.66,G],[44.6,1.03,2.83,G],[46.88,3.55,3.14,D]]){
     cube(q,0,y,0,w,H,24.32,col)
   }
   for(let i=-5;i<=5;i++){
     let l=i*2.04;cyl(q,0,24.45,l,1.63,38.05,i%2?R:U,12);
     h.box(x+l*sin(a),24.76,z+l*cos(a),3.1,49.5,3.1)
   }
   for(let i of [-1,1])cyl(q,0,22.1,11.82*i,1.86,44.2,M,14);
   cube(q,0,17.28,0,3.59,1.24,24.19,G)
 }
 b(29.07,46.8,66,2.45,6.34,50.52,D);
 b(29.04,43.73,66,2.83,.57,50.89,G);
 for(let j=-8;j<=8;j++)e(29,43.16,66+j*2.85,1.46,1+2.38*abs(sin(j*.36)),1.93,j%2?U:R);
 yield
}
// Bathing bay. The shower has a low step, a floor drain and working spray.
// The head and controls face the room, far enough from the household towels.
{
 b(158.84,52.41,0,17.38,.81,23.6,J,true,.11);
 for(let i=0;i<5;i++)for(let j=0;j<7;j++)b(151.93+3.39*i,52.935,-9.84+3.28*j,3.34,.23,3.21,(j+i)%2?Mint:W);
 b(150.39,53.04,0,1.11,1.47,23.51,W,true,.18);
 c(158.64,53.16,0,1.36,.17,D);
 for(let i=-2;i<=2;i++)b(158.64+i*.428,53.27,0,.19,.094,2.3-.16*i*i,G);
 for(let s of S){
   b(166.83,70,4*s,1.3,3.27,3.23,J);
   c(165.7,70,4*s,.99,1.58,G).rotation.z=pi/2;
   b(164.7,70,4*s,.43,.47,2.61,s>0?R:Mint)
 }
 rod([166.38,69,0],[166.38,89.2,0],.32,G);
 rod([166.38,89.2,0],[158.7,89.2,0],.32,G);
 c(158.7,88.64,0,.72,1.68,G);
 c(158.7,87.59,0,3.62,1.38,J,1.41);
 c(158.7,86.81,0,3.71,.41,G);
 c(158.7,86.51,0,3.41,.21,D);
 for(let s of S)for(let j=0;j<3;j++){
   let z=s*(10.59-j*1.41);
   c(150.32,72.75,z,1.24,33.71,j%2?J:Mint);
   ring(h.g,150.33,90.42,z,.84,.132,G).rotation.y=pi*.5;
   c(150.32,58.45,z,1.27,.57,W)
 }
 rod([150.31,90.47,-12],[150.31,90.47,12],.22,G);
 const drip=group(h.live,158.7,53.3,0),geo=new T.BufferGeometry(),drops=new Float32Array(210);
 geo.setAttribute('position',new T.BufferAttribute(drops,3));let end=-1;
 const shower=new T.Points(geo,new T.PointsMaterial({color:0xa8f5ff,size:.31}));shower.frustumCulled=false;drip.add(shower);drip.visible=false;
 h.action(158.6,54.39,0,'Pull the shower cord',()=>{end=time+5;glow(158.75,53.44,0,14,Mint);h.toast('April showers','The little copper drain sings back.');sfx('pop')},5.8);
 rod([156.4,90.6,6.82],[156.4,55.02,6.82],.096,Y);ring(h.g,156.4,55.39,6.82,.77,.21,G);
 h.tick((dt,t)=>{if(!(drip.visible=t<end))return;
    for(let i=0;i<70;i++){
      let k=i*3,l=(i*.6181+t*1.53)%1,r=(1.13+(i%6)*.36)*(1+.43*l);
      drops[k]=r*cos(i*2.76);drops[k+1]=33.03*(1-l*l);drops[k+2]=r*sin(i*2.76)
    }geo.attributes.position.needsUpdate=true
 })
}

 // A spline of floor studs leads to the inner stage arch.
 for(let j=0;j<=22;j++){
   let a=pi*j/44;
   c(-37+37*cos(a),.101,91-24*sin(a),.39,.056,G)
 }
 for(let row of [0,1]){
    const seat=(u,y,v,w,H,d,k,solid=false,r=0)=>row
       ?b(25+v,y,123.4-u,d,H,w,k,solid,r)
       :b(-35.38+u,y,111.33+v,w,H,d,k,solid,r);
    for(let i of S){
       let v=i*5.12;
       seat(.88,7.11,v,1.74,14.16,9.93,D,true,.36);
       seat(1.84,10.49,v,1.44,6.28,9.12,U,false,.63);
       seat(1.99,10.69,v,1.39,5.61,8.43,R,false,.6);
       seat(1.22,13.94,v,1.31,.42,9.34,G,false,.16);
       for(let j of [-1,0,1])seat(2.72,11.39,v+j*2.33,.19,.33,.33,Y,false,.08);
       seat(4.52,6.63,v,6.66,1.67,8.68,R,true,.6);
       seat(4.47,5.56,v,6.23,.55,8.25,D,true,.22);
       seat(4.52,2.67,v,3.08,5.31,2.07,J,true);
       seat(4.48,.33,v,5.08,.63,5.14,D,true,.17)
    }
    for(let j of [-1,0,1]){
       const v=j*10.12;
       seat(4.13,7.13,v,1.31,4.37,1.09,J,true);
       seat(4.38,9.47,v,6.13,.74,1.22,M,true,.3);
       seat(4.38,9.16,v,5.86,.22,1.03,G)
    }
 }
 ticket(-31.37,7.512,116.26,.61);
 for(let i=0;i<3;i++)frame(i,-35.56,23,104.4+7.04*i,4.8,7.49,pi/2);
 yield
}
