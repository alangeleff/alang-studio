'use strict';
function* yard37(h){
 const bell=h.num===25,air=h.num===26,velvet=h.num===28;
 if(!bell&&!air&&!velvet)return;
 const X=h.backX??(bell?20:air?0:-27),S=[-1,1],rand=seed8(113*h.num);
 h.gardenName=bell?'The quilt garden':air?'Kite meadow':'Firefly arbor';
 h.room(-2,h.gardenName);
 view56(h.live,'side',h.num);for(const a of h.parts)a.live.traverse(o=>{if(o.geometry?.parameters?.radius===350&&o.material?.uniforms?.ray46)o.scale.setScalar(1.59)});yield;
 let {g,live,box,shade,action,tick}=h,oak=0x9a5637,um=0x5f3741,cream=0xffebb7,
 gold=0xf3b142,blue=0x225066,red=0xce3635,teal=0x176e68,white=0xfff3d0,light=flat(0xffe294),
 dark=bell?0x154848:air?0x223953:0x302343,wall=bell?0xc76445:air?0x6eaac3:0x86588b,
 trim=bell?0xffffe0:air?0xffeab6:0xfcd99b,roof=bell?0x2d4c65:air?0xc1523a:0x3b2d59,
 wood=bell?0xcd8550:air?0x508f87:0x645064;
 const B=(x,y,z,w,a,d,k,hard=false,r=0)=>{
   if(hard)box(x,y,z,w,a,d);
   return r?roundBox(g,x,y,z,w,a,d,k,r):cube(g,x,y,z,w,a,d,k)
 },C=(x,y,z,r,a,k,hard=false,r2=r,n=16)=>{
   if(hard)box(x,y,z,r*1.74,a,r*1.74);
   return cyl(g,x,y,z,r,a,k,n,r2)
 },oval=(q,x,y,z,w,v,d,k,n=9)=>{let o=mesh(q,unit27(n,Math.max(4,n>>1)),k,x,y,z);o.scale.set(w,v,d);return o},
 O=(...a)=>oval(g,...a),
 rod=(a,b,r,c)=>rod12(g,a,b,r,c),
 model=(q,x,y,z)=>{const o=batch(q);o.position.set(x,y,z);live.add(o);return o},
 sparks=(x,y,z,c=gold,n=10)=>spark(h.world(x,y,z),n,c,5),
 small=(x,y,z,w,a,k)=>panel25(g,0,x,y,z,w,.25,a,k);
 // Extend the yard slightly below the grade behind the fence.
 mesh(g,new T.PlaneGeometry(296,168.45),lawnPaint25(6,3.4),0,0,-210.775).rotation.x=-pi*.5;
 box(0,-2,-210.775,296,4,168.45);
 B(0,-2,-336,566,1.84,132,0x77aa51);
 const horizon=[[-192,-253,1.05,1.09],[184,-182,.92,.78],[-155,-328,1.12,1.09],
   [153,-340,1.09,1.02],[-42,-346,1,.74],[36,-386,1.16,1.27]];
 for(let i=-2;i<=2;i++){
   const x=105*i,z=-373-rand()*43,H=48+rand()*29;
   B(x,H/2-1,z,93,H,65,[0xe9a38a,0xd89578,0x93b9ae,0xcad7a2,0x87a2be][i+2]);
   for(let j=-1;j<=1;j++){
     panel25(g,8,x+j*28,H-15,z+32.7,16,18,0,0xffe6c1,0);
     B(x+j*28,H-15,z+32.97,.92,18,.4,cream)
   }
   for(let s of S)panel25(g,5,x,H+8,z+17*s,99,3,39.1,i%2?0xb56441:0x58627a).rotation.x=s*.48
 }
 const tree=(x,z,s)=>{
   horizon.push([x,z,s,s*1.11]);box(x,18*s,z,8*s,36*s,8*s);shade(x,.003,z,73*s,59*s,.49);
   for(let j=0;j<5;j++){
     const a=2.4*j;
     rod([x,4*s,z],[x+7.4*s*sin(a),.02,z+7.4*s*cos(a)],.69*s,0x805432)
   }
 };
 h.room(-3,'Siding');g=h.g;live=h.live;
 // Use the house's daylight, but retain the dark roof line after dusk.
 B(0,50.94,-126.95,296,102.14,.78,wall,true);
 for(let j=0;j<30;j++)B(0,2+j*3.36,-127.44,295.84,.39,.39,bell?0xb35342:velvet?0x6f4873:0x5795b5);
 for(let s of S)B(146*s,51,-127.66,2.7,102,1.64,trim);
 for(let y of [1.68,50.18,100]){
   B(0,y,-127.89,295.53,2.94,1.52,velvet?dark:trim);
   B(0,y+1.39,-128.12,295.65,.43,1.84,velvet?gold:dark)
 }
 panel25(g,5,0,110.15,-131,301,3.82,29,roof).rotation.x=-.44;
 B(0,102.71,-144.63,300.85,2.09,2.41,trim);
 B(0,101.52,-144.98,300.61,.61,2.62,dark);
 for(let j=-7;j<=7;j++){
    B(20*j,100,-136,1.76,1.55,16.3,dark);
    B(20*j,99.76,-144,2.09,1.44,1.73,trim)
 }
 for(let x of (bell?[-82,83]:air?[0]:[-102,59,115]))peak17(g,x,-130,velvet?50:air?96:88,104,velvet?30:21,29,roof,wall,trim);
 for(let s of S){
   for(let level of [0,52]){
     for(let d of velvet?[68,118]:bell?[57,109]:[63,116]){
       const x=s*d,y=23.38+level,w=(d<76?25:20.5);
       if(abs(x-X)<28&&!level)continue;
       pane17(g,x,y,-128.56,w,23,velvet||d>76?dark:0,trim);
       box(x,y-12.5,-129.66,w+4,1.69,3.28)
     }
   }
 }
 if(air)for(let x of [-26,26])pane17(g,x,25,-128.56,12,27,0,trim);
 if(!velvet){pane17(g,0,76,-128.56,27,23,0,trim);box(0,63.5,-129.66,31,1.69,3.28)}
 else{
   C(-18,77,-128.9,14,2,trim,false,14,36).rotation.x=pi/2;
   C(-18,77,-130.01,12.6,1,dark,false,12.6,36).rotation.x=pi/2;
   for(let j=0;j<8;j++){
     const u=j*pi/4;O(-18+8*sin(u),77+8*cos(u),-130.8,2.68,2.68,.27,j%2?light:0x36b4ba,14)
   }
   O(-18,77,-130.78,4,4,.46,light,18);O(-16.91,77.58,-131,3.5,3.5,.61,dark,18)
 }
 yield;
 // Weather seals, threshold, kicker, sash, brass pull and a welcome mat.
 const door=bell?teal:air?red:0x492639;
 B(X,18.41,-128.68,19.16,36.82,1.64,door);
 B(X,25.18,-129.66,15.32,17.54,.48,trim);
 panel25(g,velvet?13:9,X,25.18,-129.98,14.46,16.76,0);
 for(let d of S){
  B(X+d*2.51,25.18,-130.06,.43,16.7,.45,trim);
  B(X+d*10.37,18.71,-128.66,1.54,37.42,3.43,trim,true);
  B(X+d*3.85,8.45,-129.69,6.95,11.25,.56,dark);
  B(X+d*3.85,8.45,-129.98,5.87,10.14,.42,door)
 }
 B(X,25.18,-130.21,15,.58,.42,trim);
 B(X,37.76,-129.12,24,2.26,3.54,trim);
 B(X,39.11,-129.51,24.56,.55,3.76,dark);
 O(X+7.89,16.17,-130.57,.91,.91,.88,gold,14);B(X,1,-129.74,18.52,1.36,.64,gold);
 box(X,18.56,-128.68,19.47,37.12,1.62);
 const landing=(x,z,w,d,n,m,k)=>{
   const W=w/n,D=d/m;
   for(let j=0;j<n;j++)for(let i=0;i<m;i++)
      small(x-w/2+(j+.5)*W,.027,z-d/2+(i+.5)*D,W-.053,D-.053,k);
   box(x,-.24,z,w,.78,d)
 };
 landing(X,-146.31,velvet?132:bell?96:66,36,velvet?11:bell?8:6,3,velvet?0xb99a90:bell?0xf6c798:0xffdbb2);
 B(X,.214,-135.22,16,.126,8,dark,true);
 B(X,.297,-135.22,15,.068,7,bell?0xe7a04d:air?0x2576a0:0x82274d);
 for(let i=-2;i<=2;i++)B(X, .36,-135.22+i*1.21,14,.063,.19,trim);
 for(let d of S){
   const x=X+d*16.78;
   B(x,26,-129.67,2.44,4.24,1.13,dark);
   B(x,26,-132,2,3.64,2.48,light);
   B(x,28.14,-131.19,3.14,.79,5.98,dark);B(x,23.89,-132,2.83,.78,3.14,dark);
   for(let s of S)B(x+1.04*s,26,-133.24,.25,3.88,.25,dark)
 }
 if(velvet){
   B(X,44.84,-145.4,136,2.83,36,roof,true);
   B(X,43.04,-163.26,135.89,1.33,1.57,gold);
   for(let j of [-60,-24,24,60]){
     const x=X+j;
     C(x,22,-160,1.39,43.93,trim,true);
     for(let y of [2.07,40.14]){C(x,y,-160,2.16,3.84,dark);C(x,y+.37,-160,2.32,.69,gold)}
     for(let k of S)rod([x,34,-160],[x+8*k,43,-160],.77,trim)
   }
 }else if(air){
   for(let j=-4;j<=4;j++){
     const x=X+j*4;
     B(x,40.51,-138.81,3.98,1,19.41,j%2?red:white).rotation.x=-.21;
     B(x,37.67,-148,3.95,1.91,.77,j%2?red:white)
   }
   box(X,38.1,-147.4,35.9,2.1,1.67);
   for(let s of S)rod([X+s*16,28,-129],[X+s*16,38,-148],.46,dark)
 }else{
   peak17(g,X,-136.61,44,39.91,9.53,20.41,dark,teal,cream);
   for(let s of S){
     B(X+s*20.25,21.12,-143,2.21,38.24,2.21,cream,true);
     B(X+s*20.25,2.06,-143,3.05,4.12,3.05,teal);
     rod([X+s*20.25,32,-143],[X+s*13,40,-143],.87,teal)
   }
   box(X,41,-143,43,1,4)
 }
 yield;
 // Fence stiles and rails sit proud of the pales. One collider per run.
 h.room(-4,"Planting");g=h.g;live=h.live;
 const fence=(x,z,len,yaw)=>{
   const q=group(g,x,0,z);q.rotation.y=yaw;
   const side=!!yaw,H=bell?25:air?22:29,n=Math.ceil(len/19),L=len/n;
   cube(q,0,H/2,0,len,H,1.16,wood);
   for(let j=0;j<4*n;j++)cube(q,-len/2+(j+.5)*L/4,H/2,.624,.19,H-.12,.16,bell?oak:dark);
   for(let j=0;j<n;j++){
     const u=-len/2+(j+.48)*L;
     cube(q,u,H*.53,1.04,1.86,H*1.06,1.82,velvet?cream:wood);
     cube(q,u,H*1.06,1.04,2.49,.78,2.33,velvet?gold:cream)
   }
   for(let y of [2.17,H-2.14])cube(q,0,y,.96,len,1.04,.53,velvet?dark:cream);
   if(velvet)for(let j=0;j<n;j++)for(let s of S){
     cube(q,-len/2+(j+.48)*L+s*L*.22,H-6,.89,L*.41,.57,.39,trim).rotation.z=.48*s
   }
   box(x,H*.5,z,side?2.67:len,H,side?len:2.67)
 };
 box(0,81,-295.5,302,166,1);
 for(let t of S)box(t*148.3,81,-211,1,166,170);
 fence(0,-294,294,0);fence(-147,-210.8,165.04,pi/2);fence(147,-210.8,165.04,-pi/2);
 const vgeo=new T.BufferGeometry();
 vgeo.setAttribute('position',new T.Float32BufferAttribute([0,0,0,-.96,.17,.39,0,.38,.48,.96,.17,.39,0,-.18,1],3));vgeo.setIndex([0,1,2,0,2,3,1,4,2,3,2,4]);vgeo.computeVertexNormals();
 const leaf=(q,x,y,z,a,r,L,w,k)=>{const m=mesh(q,vgeo,k,x,y,z);m.scale.set(w,L*.63,L);m.rotation.set(-r,a,0,'YXZ');return m};
 function posy(x,z,size,k){
   const m=group(g,x,0,z);m.scale.setScalar(size);
   rod12(m,[0,.12,0],[.23,3.05,-.17],.073,0x44834a);
   for(let j=0;j<6;j++)leaf(m,0,.09,0,j*2.399,.39+.61*(j%2),2.1,.59,j%2?0x448646:0x68a445);
   let f=group(m,.23,3.04,-.17);f.rotation.set(.55+rand()*.88,rand()*5,0);
   for(let i=0;i<7;i++)leaf(f,0,0,0,i*tau/7,.12,.98,.41,k);
   oval(f,0,.13,0,.44,.27,.44,gold)
 }
 function border(x,z,W,D,k){
   const n=Math.ceil(max(W,D)/3.6);shade(x,.005,z,W+13,D+14,.56);
   for(let j=0;j<n;j++){
     let a=(j+.5)/n-.5;
     posy(x+a*W+rand()*2,z+a*D+rand()*2,.82+rand()*.59,j%4===1?cream:k)
   }
 }
 for(let s of S){
   border(140*s,-230,1,87,bell?0xff9a3b:air?0xe96152:0xc46fd2);
   border(s*80,-287,73,2,velvet?0xf37272:air?cream:0xf97873);yield
 }
 // Stones lie along the route from the landing, edged with short clumps.
 function stone(x,z,y,w,d,angle){
   const p=C(x,y-.36,z,w/2,.72,velvet?0xe9bc99:air?0xeedabe:0xd8ab83,false,w/2,18);
   p.scale.z*=d/w;p.rotation.y=angle;
   shade(x,.003,z,w*1.6,d*1.5,.32)
 }
 for(let j=0;j<155;j++){
   const x=-140+280*rand(),z=-278+104*rand();
   if(abs(x-X)<19||velvet&&x>-82&&x<28&&z< -202||air&&abs(x)<74||bell&&x<0&&z< -209)continue;
   for(let i=0;i<4;i++)leaf(g,x,.01,z,i*2.39,1.03,.32+.65*rand(),.14,i%3?0x589733:0x7ca233)
 }
 yield;
 // A block-print quilt on Bell's long pulley line. The little front loop
 // carries Elsie's lost sock like a gondola between the two baskets.
 if(bell){
   tree(-108,-167,.84);tree(117,-247,.93);
   for(let i=0;i<6;i++)stone(X-i*i*.89,-170.3-i*9.12,.102+i*.006,15.45,8.31,.19*sin(i));
   border(-113,-184,38,4,0xf26951);
   for(let x of [-123,19]){
     B(x,18.7,-244,1.79,33.4,1.78,teal,true);
     B(x,34,-244,2.25,1.58,15.3,teal,true);
     B(x,2.6,-244,2.42,5.2,2.39,oak,true);
     for(let s of S)rod([x,29,-244],[x,34,-244+s*6],.41,oak);
     for(let z of [-249,-238]){
       C(x,33.54,z,1.96,.77,um).rotation.x=pi/2;
       C(x,33.54,z+.45,1.31,.22,gold).rotation.x=pi/2;
       O(x,33.54,z+.8,.44,.44,.34,blue)
     }
   }
   for(let i=0;i<20;i++){
     const coords=n=>[-123+7.1*n,32.43-3.04*sin(n*pi/20),-249];
     rod(coords(i),coords(i+1),.119,cream)
   }
   rod([-123,34.88,-238],[19,34.88,-238],.114,cream);
   rod([-123,32.21,-238],[19,32.21,-238],.098,um);
   const cloths=[[-103,24,15,0xf7a347],[-68,32,25,0xc74635],[-36,19,24,0x26928b],[-6,23,16,0x46878e]];
   for(let [x,W,H,col] of cloths){
     let top=32.43-3.04*sin((x+123)*pi/142);
     B(x,top-H/2,-249,W,H,.36,col,true);B(x,top-H+1.51,-248.72,W-.1,1.76,.28,cream);
     for(let s of S){
       let dx=x+s*(W/2-.91),Y=32.43-3.04*sin((dx+123)*pi/142);
       if(Y-top>.16)B(dx,(Y+top)*.5,-249,1.28,Y-top+.59,.21,col);
       B(dx,Y+.36,-248.79,.54,1.64,.49,oak).rotation.z=.12*s
     }
     if(col===0xc74635){
       const art=tex(512,384,(c,w,v)=>{
         const colors=['#e7a947','#297471','#724058','#fbebc2','#d45a45'];
         c.fillStyle='#ffdd95';c.fillRect(0,0,w,v);
         for(let j=0;j<4;j++)for(let k=0;k<3;k++){
          let x=128*j,y=128*k;c.fillStyle=colors[(j+2*k)%5];c.fillRect(x+2,y+2,124,124);
          c.fillStyle=colors[(j+2*k+2)%5];
          c.beginPath();for(let i=0;i<16;i++){
           let u=i*pi/8,r=i%2?24:60;c.lineTo(x+64+r*cos(u),y+64+r*sin(u))
          }c.fill();c.fillStyle=colors[(j+2*k+1)%5];c.beginPath();c.arc(x+64,y+64,13,0,tau);c.fill()
         }
       });
       mesh(g,new T.PlaneGeometry(30,21),new T.MeshLambertMaterial({map:art}),x,top-11,-248.7)
     }else for(let k=0;k<3;k++)B(x,top-1.49-.88*k,-248.69,W-.23,.48,.29,cream);
     shade(x,.001,-249,W*1.4,20,.44)
   }
   for(let s of S){
     const x=-52+s*67.5;
     // Wicker laundry basket with cut-out handholds.
     B(x,.41,-232,12.1,.68,8.42,oak,true);
     for(let d of S){
       B(x,3.65,-232+d*4,12,6.1,.56,0xd29857,true);
       B(x+d*5.95,2.82,-232,.67,4.73,8.31,0xd29857,true);
       B(x+d*5.95,6.6,-232,.92,.79,8.62,oak,true);
       for(let k of S)B(x+d*5.95,5.73,-232+k*3,.61,1.52,2.14,0xd29857,true);
       for(let j=0;j<7;j++)B(x,1.29+.83*j,-232+d*4.27,11.99,.19,.17,j%2?0xf5bf75:oak);
       for(let j=0;j<9;j++)B(x-5.17+1.29*j,3.7,-232+d*4.47,.24,6.23,.17,0xe8a854)
     }
     for(let n=0;n<3;n++)B(x,4.76+n*1.13,-232,10.71-n*.13,1.13,6.95-n*.12,[0xe7615e,cream,teal][n],true,.45);
     shade(x,.01,-232,22,15,.59);
     for(let d of S)rod([x+.31*d,32.03,-238],[x+.31*d,1.26,-238],.061,cream);
     C(x,1.34,-238,.49,1.62,teal,true);
     O(x,2.34,-238,.66,.61,.66,red)
   }
   const sock=new T.Group();
   roundBox(sock,0,.14,0,4.42,.79,2.94,red,.32);
   roundBox(sock,-1.2,1.16,0,1.92,2.26,2.9,red,.38);
   roundBox(sock,-1.25,2.36,0,2.07,.61,3.05,white,.19);
   roundBox(sock,1.54,.2,0,1.73,.91,3.02,cream,.4);
   for(let d of S)rod12(sock,[-1.25,2.5,d],[-.22,3.69,0],.079,gold);
   const seat=model(sock,15.5,.3,-238);
   const tie=cyl(live,15.5,18,-238,.069,1,cream,7);
   let passenger=0,sign=1;
   for(let s of S){
     const x=-52+s*67.5;
     action(x,1,-240.8,'Ride the sock',()=>{
       if(ride)return h.toast('Clothesline express','The sock only fits a toy.');
       sign=s;passenger=time;seat.position.set(x,.3,-238);
       h.jump(x,.93,-238,-s*pi/2);pitch=.13;lookTime=12;
       sfx('shop.winder')
     },4.2,()=>!passenger)
   }
   action(-111,1,-228,'Look under the wash',()=>h.say('Elsie’s school project','“Can one sock carry a mouse? Yes. Can it carry two? Also yes. Next time, give them a brake.” There is a small, tooth-shaped bite in the red cord.'),3.71);
   function tieSock(){
     const mid=seat.position.y+3.66,H=32.21-mid;
     tie.scale.y=H;tie.position.set(seat.position.x-.22,mid+H*.5,-238);
   }
   tieSock();
   tick((dt,t,p)=>{
     if(!passenger)return;
     const o=seat.position,u=(t-passenger)/8.25;
     if(p.z> -143||hypot(p.x-o.x,p.z-o.z)>4||jumpQueue>0||vel.y>6.4||ride){passenger=0;o.y=.3;o.x=15.5;tieSock();return}
     const v=clamp((u-.199)/.61,0,1),Y=clamp(min(u,1-u)*5,0,1);
     o.set(-52+sign*67.5*cos(v*pi),.3+26.24*sin(Y*pi*.5)-2.67*sin(v*pi),-238);
     tieSock();player.copy(h.world(o.x+.68,o.y+.665,o.z));vel.set(0,0,0);grounded=false;
     if(u>=1){
       passenger=0;h.jump(-52-sign*67.5,.08,-241.38,pi);
       h.toast('Special delivery','One sock. No missing passengers.');sfx('chirp:whistle')
     }
   });
   yield;
   // The right hand side is Bell's kitchen plot and potting table.
   for(let z of [-196,-240]){
     B(71,2.82,z,42,5.64,22,oak,true,.29);B(71,5.64,z,40,.38,20,0x744435);
     for(let s of S){
       B(71,5.77,z+10.62*s,43.27,.83,1.39,wood);
       B(71+20.62*s,5.77,z,1.39,.83,19.74,wood);
       for(let k of S)B(71+19.73*k,2.97,z+11*s,1.92,6.06,1.44,teal)
     }
     for(let i=0;i<12;i++){
       const x=55+6.4*(i%6),Z=z+5*(i<6?1:-1);
       for(let j=0;j<7;j++)leaf(g,x,5.8,Z,j*2.4,.45+j*.167,2.9+rand()*1.7,1.06,j%2?0x4a924a:0x71b04d);
       if(z===-240)for(let k=0;k<3;k++)O(x+k*.67,7.77+k*.41,Z+1,.76,.71,.78,red)
     }
     box(71,5.88,z,42,.55,22);shade(71,.01,z,70,36,.42)
   }
   B(102,15.48,-148,37,1.05,14,teal,true);
   for(let s of S)for(let k of S)B(102+16.81*s,7.59,-148+5.43*k,1.56,15.18,1.47,teal,true);
   for(let j=0;j<3;j++){
     let x=92+j*7.93;
     C(x,18,-148,3.05,4.01,0xd36541,true,2.1);C(x,19.57,-148,3.37,1.45,0xe78556);C(x,20.27,-148,2.83,.31,um);
     for(let n=0;n<6;n++)leaf(g,x,20.31,-148,n*2.4,.53+.7*rand(),4.1,1.43,n%2?0x318049:0x5ea34c)
   }
   shade(102,0,-148,52,28,.52)
 }
 // Jules flies from the lawn. A row of orange trees leaves a
 // clear approach through the middle of the meadow for the tethered kite.
 if(air){
   tree(-122,-256,.69);
   const bark=0x72432a,orange=0xf39c1c;
   for(let i=0;i<8;i++){
     let q=i/7;
     stone(-80*q,-168-13*sin(q*pi),.134,11.8,8.25,.07*sin(i*1.53));
   }
   for(let z of [-179,-226,-266]){
     C(111,.06,z,14,.24,0x976445);
     C(111,8.63,z,1.17,17.26,bark,true,1.74);
     shade(111,.01,z,55,43,.54);
     for(let k=0;k<5;k++){
       let a=2.398*k,x=111+7.5*sin(a),v=z+6.82*cos(a),y=22+3*sin(a*4);
       rod([111,9,z],[x,y,v],.79,bark);
       O(x,y,v,7.56,7.42,7.9,k%2?0x5c9835:0x549140,16);
       for(let n=0;n<10;n++){
         const u=a+sin(11*n)*1.14,b=n*.22-1.08,
          p=x+7.81*sin(u)*cos(b),q=v+7.81*cos(u)*cos(b);
         if(n%2||n===0){
           O(p,y+7.23*sin(b),q,.82,.84,.83,n%2?orange:gold,11);
           leaf(g,p,y+.7+7.23*sin(b),q,u,.41,1.54,.51,teal)
         }else leaf(g,p,y+7.27*sin(b),q,u,.99,3.09,.89,0x6ba340)
       }
     }
     O(111,26.37,z,9.62,9.48,9.14,0x699b3a,17);box(111,23,z,19.5,18,19.5);
     for(let i=0;i<6;i++){
       const a=2.4*i;
       O(111+11*sin(a),1,z+11*cos(a),.79,.84,.85,orange)
     }
     yield
   }
   // Bench with two mugs and Jules' carbon-paper flight log.
   B(-114,7.54,-161,42,1.4,11.25,teal,true,.31);
   for(let s of S){
     for(let u of S)B(-114+18.5*s,3.84,-161+4.33*u,1.42,7.68,1.42,bark,true);
     B(-114+18.5*s,14.65,-156.3,1.53,13.76,1.51,teal,true);
   }
   for(let j=0;j<4;j++)B(-114,12.64+j*2.46,-156.12,42,2.28,1.05,teal,true,.19);
   shade(-114,.01,-161,65,21,.59);
   for(let dx of [-1,1]){
     C(-114+14.8*dx,9.2,-162,1.19,1.9,dx>0?cream:red,true,1.1);
     C(-114+14.8*dx,10.21,-162,1.07,.18,um);
     ring(g,-114+13.53*dx,9.22,-162,.58,.154,dx>0?cream:red)
   }
   B(-114,8.58,-162,12.81,.65,6.82,blue,true,.21);
   for(let s of S)B(-114+s*3.1,8.99,-162,6.11,.41,6.36,white).rotation.z=-.059*s;
   for(let j=0;j<5;j++)B(-117,9.24,-164+.87*j,4.56,.068,.13,0x64899f).rotation.z=.06;
   for(let j=0;j<2;j++)B(-86+(j?0:6.97),1.97+j*1.64,-161,6.92,3.93+j*3.31,8.2,j?um:oak,true,.35);
   // Jules’ paper instructions.
   action(-114,9.41,-163,'Open Jules’ log',()=>h.say('Winds from the east','“A clean start. A loop from the oranges to the picnic cloth. For a passenger smaller than an orange, take off from the red spool.”'),4.9);
   // A long weather sock rotates on the high bearing at the open end.
   const mast=-36,mz=-274;
   C(mast,26,mz,.57,52,cream,true,.83);
   C(mast,3.1,mz,1.32,6.2,red,true);C(mast,1,mz,3.84,2,cream,true);
   for(let j=1;j<6;j++)C(mast,8*j,mz,.91,2,red);
   const whirligig=new T.Group();
   rod12(whirligig,[0,0,0],[4,2.34,0],.18,blue);rod12(whirligig,[0,0,0],[4,-2.34,0],.18,blue);
   for(let j=0;j<6;j++){
     let x=4+j*2.71,r=2.59-j*.28;
     cyl(whirligig,x+1.35,-.16*j,0,r-.28,2.74,j%2?white:red,16,r).rotation.z=-pi/2-.059
   }
   const windsock=model(whirligig,mast,51.33,mz);
   tick((dt,t,p)=>{if(p.z<-126)windsock.rotation.y=.38*sin(.67*t)+.09*cos(2*t)});
   // Picnic basket, blue checked cloth and the Sunday oranges.
   const picnic=tex(128,128,(q,w,d)=>{
     q.fillStyle='#f9eed4';q.fillRect(0,0,128,128);
     q.fillStyle='#3577a699';for(let j=0;j<8;j++){q.fillRect(16*j,0,7,128);q.fillRect(0,16*j,128,7)}
   });
   mesh(g,new T.PlaneGeometry(34,31),new T.MeshLambertMaterial({map:picnic}),-98,.099,-207).rotation.x=-pi/2;
   B(-103,2.89,-211,11.42,5.91,7.8,oak,true,.76);
   for(let j=0;j<6;j++)B(-103,1.01+.79*j,-211,11.6,.3,7.98,wood);
   B(-103,5.93,-211,11.85,.91,8.13,bark,true,.32);
   for(let s of S)B(-103+3.37*s,3.33,-211,1.41,6.24,8.37,cream);
   for(let s of S)B(-103+2.03*s,7.17,-211,.53,1.63,.49,bark);
   B(-103,7.97,-211,4.58,.49,.51,bark);
   for(let j=0;j<4;j++)O(-99+j*2.6,.97,-200+2.7*sin(j*2),.88,.89,.8,orange);
   yield;
   // A paper kite on a tether. Heading never overrides a drag in flight.
   const fabric=new T.Group();
   for(let d of S)for(let m of S){
     const f=new T.BufferGeometry();
     f.setAttribute('position',new T.Float32BufferAttribute([0,0,0,8*d,-.13,0,0,0,m<0?-6:13],3));
     // Keep the two faces independent. Sharing vertices would cancel
     // their normals, turning both sides of the paper black.
     f.setIndex([0,1,2,0,2,1]);const paper=f.toNonIndexed();
     paper.computeVertexNormals();mesh(fabric,paper,m*d<0?red:white);
   }
   rod12(fabric,[0,.14,-6],[0,.14,13],.14,bark);
   rod12(fabric,[-8,.091,0],[8,.091,0],.12,bark);
   for(let j=0;j<5;j++){
     rod12(fabric,[.17*j,.01,13+1.7*j],[.17*(j+1),.01,14.7+1.7*j],.047,blue);
     if(j%2===0)for(let d of S)cube(fabric,.17*j+d*.42,.11,14+1.7*j,.96,.17,.76,j===2?red:blue).rotation.y=d*.6
   }
   const kite=model(fabric,0,.267,-203.1);
   const string=cyl(live,0,0,0,.069,1,cream,7),a=V(-3,1.09,-186.1),unit=V(0,1,0),v=V();
   C(-3,1,-186.1,1.24,1.94,red,true);
   for(let y of [.25,1.98])C(-3,y,-186.1,1.66,.48,oak);
   let flight=-1;
   function cord(){
     v.subVectors(kite.position,a);string.position.copy(a).lerp(kite.position,.5);
     string.scale.y=v.length();string.quaternion.setFromUnitVectors(unit,v.normalize())
   }
   cord();
   const send=()=>{
     if(ride)return h.toast('Airmail','Try a toy passenger on foot.');
     h.jump(0,.76,-203.1,0);pitch=-.13;lookTime=12;flight=time;sfx('chirp:whistle')
   };
   action(-3,1,-186.1,'Catch the updraft',send,5.14,()=>flight<0);
   action(0,.67,-203,'Fly with the kite',send,6.69,()=>flight<0);
   tick((dt,t,p)=>{
     if(flight<0)return;
     if(p.z> -142||jumpQueue>0||vel.y>6||ride||hypot(p.x-kite.position.x,p.z-kite.position.z)>6){
       flight=-1;kite.position.set(0,.267,-203.1);kite.rotation.set(0,0,0);cord();return
     }
     const u=clamp((t-flight)/11,0,1),a=sin(pi*u),r=sin(tau*u);
     kite.position.set(65*r*a,.267+45*a,-203.1-64*a*a);
     kite.rotation.z=.24*r;kite.rotation.y=.52*sin(4*pi*u);cord();
     player.copy(h.world(kite.position.x,kite.position.y+.37,kite.position.z));vel.set(0,0,0);grounded=false;
     if(u>=1){
       flight=-1;h.jump(0,.16,-194,pi);sfx('chirp:whistle');
       h.toast('Safe landing','Jules has pencilled in a second passenger.')
     }
   })
 }
 // In June's garden the old foyer lamps hang in an iron summerhouse.
 // Three paper lanterns on the lawn each have a perforated star. Open
 // their lids and guide the pinpricks of light back to the old chandelier.
 if(velvet){
   const ink=0x402742,copper=0xba6749,pink=0xec7480,purple=0x904479,burgundy=0xa7324d,
   darkLeaf=0x17644a,leafGreen=0x40924d;
   tree(118,-241,.93);tree(-111,-258,.74);tree(98,-169,.68);
   const cx=-27,cz=-240;
   const polar=(j,R)=>[cx+R*sin(j*pi*.25),cz+R*cos(j*pi*.25)];
   for(let j=0;j<8;j++){
     let [x,z]=polar(j+.5,31);
     C(x,18.91,z,.77,37.82,dark,true);
     C(x,2.14,z,1.62,4.28,copper,true);C(x,36.09,z,1.67,3.15,copper);
     for(let y of [5.1,6.2,32.5,33.41])C(x,y,z,1.11,.53,gold);
     for(let k=0;k<8;k++){
       let a=1.41*k+.63*j;
       let u=x+1.16*sin(a),v=z+1.16*cos(a),y=9.12+2.89*k;
       rod([u,y,v],[x+1.16*sin(a+1.41),y+2.89,z+1.16*cos(a+1.41)],.11,darkLeaf);
       for(let d of S)leaf(g,u,y,v,a+d*.47,.42,2.85,.95,k%2?darkLeaf:leafGreen);
       if(k%3===2)O(u+1.6*sin(a),y+1.01,v+1.6*cos(a),1.11,.98,1.12,k===2?pink:burgundy)
     }
     let [u,v]=polar(j+1.5,31);
     rod([x,37,z],[u,37,v],.74,copper);
     for(let n=0;n<2;n++){
       let [A,Y,D]=[x,29,z];
       for(let k=1;k<13;k++){
         const y=29+7.81*sin(pi*k/12)-n*.67,p=x+(u-x)*k/12,q=z+(v-z)*k/12;
         rod([A,Y,D],[p,y,q],n?.178:.48,n?gold:ink);
         A=p;D=q;Y=y
       }
     }
     let t=polar(j+.5,33.67),m=polar(j+.5,20.37);
     rod([t[0],37,t[1]],[m[0],44.51,m[1]],.64,copper);
     rod([m[0],44.51,m[1]],[cx,50,cz],.71,copper);
     if(j%2)yield
   }
   // The octagonal roof has a real underside, with a brass lantern finial.
   const oct=(y,r,a,R,k)=>{
     const shape=new T.CylinderGeometry(r,R,a,8);shape.userData.finished27=1;
     const q=mesh(g,shape,k,cx,y,cz);q.rotation.y=pi/8;return q
   };
   oct(40.83,20.52,7.66,33.61,0x405460);
   oct(47.29,1.51,5.26,20.54,0x3b5762);
   oct(37,34.22,1.19,34.22,ink);
   C(cx,51.63,cz,1.01,6.11,copper);O(cx,54.18,cz,1.19,2.34,1.19,gold);
   box(cx,37.8,cz,57.19,2.33,57.19);
   oct(-.31,33.68,1.03,33.68,0xe5b091);
   oct(-.16,31,1,31,ink);oct(-.12,29.64,1.16,29.64,0xd09472);
   box(cx,.1,cz,56.46,.71,56.46);shade(cx,.014,cz,102,98,.54);
   for(let i=0;i<8;i++){
     const [x,z]=polar(i,12);
     let diamond=B(x,.51,z,5.1,.12,5.1,i%2?cream:teal);
     diamond.rotation.y=pi/4+i*pi*.25
   }
   const litCount=()=>[0,1,2].reduce((s,j)=>s+(h.get('lampGarden'+j)?1:0),0);
   // Pendant and three lamps over the table can all be seen from outside.
   C(cx,34.77,cz,.18,3.63,gold);
   const bulbs=[];
   for(let i=0;i<3;i++){
     const [x,z]=polar(i*8/3,6.23);
     rod([cx,33.19,cz],[x,33.19,z],.24,copper);
     C(x,32.93,z,1.26,.84,ink);C(x,29.77,z,1.51,.42,ink);
     bulbs.push(oval(live,x,31.26,z,1.22,1.58,1.22,flat(0xffff9d),15));
     O(x,31.26,z,1.13,1.48,1.13,0x88504d,15)
   }
   C(cx,6.12,cz,1.04,12.24,copper,true);
   C(cx,.91,cz,4.81,.85,ink,true);C(cx,12.53,cz,10.1,1.04,teal,true);
   C(cx,13.08,cz,9.36,.16,cream);
   C(cx,14.31,cz,1.56,2.41,burgundy,true,1.87);C(cx,15.64,cz,1.24,.33,gold);
   for(let k=0;k<5;k++)leaf(g,cx,15.86,cz,k*2.4,.87,2.36,1.17,k%2?darkLeaf:leafGreen);
   for(let d of S){
      const x=cx+16.71*d;
      C(x,7.76,cz,4.21,.93,burgundy,true);
      for(let s of S){
        for(let n of S)B(x+s*2.54,3.97,cz+n*2.46,.53,7.11,.53,dark,true);
        C(x+3.13*d,12.66,cz+s*2.47,.32,10.28,copper)
      }
      B(x+3.31*d,14.47,cz,.75,5.4,6.17,teal,true,.29)
   }
   // A clipped walk leads to the gazebo. Smaller pavers branch toward
   // the reading seat and two buried lanterns.
   landing(cx,-187.16,20.42,45.36,2,5,0xe6baa1);
   for(let k=1;k<8;k++)stone(cx+12*k,-186-8.26*sin(k*.78),.12,10.45,12.84,cos(k*.72)*.33);
   for(let k=1;k<=5;k++)stone(cx-12*k,-184.5-2.1*k,.12,11.24,12.82,-.17);
   for(let [x,z,L] of [[-71,-168,41],[11,-168,33],[-78,-210,31],[19,-216,48],[61,-268,38]]){
     B(x,1.82,z,L,3.64,6.1,copper,true,.58);
     B(x,3.28,z,L+1.48,.95,6.82,trim,true,.43);
     B(x,3.85,z,L-.74,.22,5.83,um);
     shade(x,.05,z,L*1.37,17,.44);
     for(let i=0;i<L-2;i+=3.91){
       const u=x-L*.5+1.84+i,v=z+sin(i)*1.7,y=7+sin(i*3);
       for(let j=0;j<4;j++)leaf(g,u,3.76,v,j*2.4,.56+.18*j,3.41,1.43,j%2?darkLeaf:leafGreen);
       O(u,y,v,1.41,1.39,1.46,i%3>1?burgundy:pink);
       O(u+.67,y+.61,v+.67,.82,.94,.82,i%3>1?pink:cream)
     }
   }
   // A low wrought-iron reading bench in the shade. A paperback lies open.
   for(let s of S){
      B(68+s*15.73,3.72,-229,1.41,7.44,8.04,copper,true);
      B(68+s*15.73,11,-233,1.43,11.64,1.42,ink,true)
   }
   for(let j=0;j<5;j++)B(68,7.62,-233+2.11*j,38,1.22,2.01,teal,true,.35);
   for(let y of [12,15.18])B(68,y,-233.32,38,2.76,1.12,teal,true,.26);
   for(let s of S){
     B(71+s*1.54,8.67,-229,3.08,.67,4.26,cream).rotation.z=.13*s;
     B(71+s*1.54,8.39,-229,3.31,.41,4.52,burgundy).rotation.z=.13*s
   }
   shade(68,.016,-229,59,19,.51);
   action(69,1.48,-228,'Look under the seat',()=>h.say('The garden show','Nell has drawn a map in chalk on the bottom of the seat. “One by my book. One behind the roses. One by the summerhouse. Open the stars and let the lights back out.”'),4.82);
   const glows=[];
   for(const [i,[x,z]] of [[62,-221],[-83,-174.4],[-15,-205]].entries()){
     const key='lampGarden'+i;
     C(x,1.43,z,1.16,2.76,[purple,teal,burgundy][i],true,1.42,18);
     C(x,.27,z,1.49,.47,gold);C(x,2.83,z,1.39,.32,gold);C(x,2.98,z,1,.12,ink);
     for(let s=0;s<4;s++){
       const p=group(g,x,1.64,z);p.rotation.y=s*pi*.5;
       for(let j=0;j<4;j++)cube(p,0,0,1.35+j*.012,.13,1.13,.12,light).rotation.z=j*pi/4
     }
     const flies=new T.Group();oval(flies,0,0,0,.231,.253,.34,flat(0xfffe73));
     for(let a of S)oval(flies,.25*a,.16,-.11,.119,.046,.24,flat(0xfff9cf)).rotation.y=-a*.54;
     const bug=model(flies,x,3.21,z);
     glows.push({x,z,key,bug,start:-100,cap:cyl(live,x,3.16,z,1.47,.31,gold,18)});
     action(x,1.47,z,'Open the paper star',()=>{
       h.set(key);glows[i].start=time;sparks(x,3,z,0xfff865);sfx('pop');save();
       h.toast(litCount()===3?'Garden lights':'A borrowed light',litCount()===3?'All three lights found their way home.':'Follow the firefly to the summerhouse.')
     },3.52,()=>!h.get(key))
   }
   tick((dt,t,p)=>{
     if(p.z> -124)return;
     for(let j=0;j<3;j++){
       let a=glows[j],b=bulbs[j],f=a.bug,away=h.get(a.key),u=clamp((t-a.start)/4.2,0,1),q=u*u*(3-2*u);
       b.visible=!!away&&u===1;a.cap.visible=!away;f.visible=!!away;
       if(away){
         f.position.set(a.x+(b.position.x-a.x)*q+4.1*q*sin(2*t+j),3.49+22*q+1.76*sin(3*t+j),a.z+(b.position.z-a.z)*q+3.1*q*cos(2*t+j));
         f.rotation.y=2*t
       }
     }
   })
 }
 forest25.skyline(live,horizon)
}

// Household floor play. All local objects belong to this loaded address.
// Targets plug into ordinary blasts, signatures, thrown toys and the Rex.
